// OpenDota: recent high-rank public matches, then each match's details. Used for what STRATZ doesn't give:
// skill order, neutral trinket + enhancement per tier, starting inventories, and the Spirit Bear's items.
//
// Free use is 60 requests/minute and 3,000 per day (requests above that are charged when using a key),
// so this is frugal: the public match feed is scanned once for all heroes, each match is fetched once and
// used for every wanted hero in it, match details are cached for 30 days, and a run stops at maxRequests.

import { cacheAgeMs, cachePath, dropCache, getJson, isCached, postJson } from "../http.js";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { estimatePositions, type LanePlayer } from "./positions.js";
import type { MatchRecord, PowerCurve } from "./types.js";

const API = "https://api.opendota.com/api";
const DAY = 24 * 3600 * 1000;

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface OpenDotaOptions {
  perHero: number; // matches wanted per hero
  /** Heroes that need more analysed games (skill order or talents STRATZ can't supply), and how many. */
  priority?: Set<number>;
  perHeroPriority?: number;
  sinceUnix: number; // ignore older matches
  minRank: number; // average rank tier of the match (OpenDota caps this at 75 = Divine 5)
  maxRequests: number; // network requests allowed this run (cache hits are free)
  maxFeedPages: number;
  /** Unanalysed matches to ask OpenDota to analyse after the pull (each counts as 10 requests); 0 = none. */
  parseRequests?: number;
  apiKey?: string;
  log?: (s: string) => void;
}

export interface OpenDotaResult {
  records: Map<number, MatchRecord[]>; // hero id -> records
  requests: number;
  matchesFetched: number;
  budgetHit: boolean;
  /** Matches sent for analysis this run. */
  parseRequested?: number;
}

const teamOf = (t: number[] | string) => (Array.isArray(t) ? t : String(t).split(",").map(Number));
const ITEM_SLOTS = ["item_0", "item_1", "item_2", "item_3", "item_4", "item_5"];
const withItem = (k?: string) => (!k ? undefined : k.startsWith("item_") ? k : `item_${k}`);

export function toRecord(match: any, p: any, position: number): MatchRecord {
  const radiant = p.isRadiant ?? p.player_slot < 128;
  const bear = (p.additional_units ?? []).find((u: any) => String(u.unitname).includes("spirit_bear"));
  return {
    matchId: match.match_id,
    startTime: match.start_time,
    win: radiant === match.radiant_win,
    parsed: match.version != null,
    position,
    purchases: Array.isArray(p.purchase_log) ? p.purchase_log.map((x: any) => ({ time: x.time, item: withItem(x.key)! })) : null,
    skillPoints: Array.isArray(p.ability_upgrades_arr) ? p.ability_upgrades_arr : null,
    neutralHistory: Array.isArray(p.neutral_item_history)
      ? p.neutral_item_history.map((h: any) => ({ time: h.time, trinket: withItem(h.item_neutral), enhancement: withItem(h.item_neutral_enhancement) }))
      : null,
    heroItems: ITEM_SLOTS.map((s) => Number(p[s] ?? 0)).filter((x) => x > 0),
    bearItems: bear ? ITEM_SLOTS.map((s) => Number(bear[s] ?? 0)).filter((x) => x > 0) : null,
    gpm: typeof p.gold_per_min === "number" ? p.gold_per_min : undefined,
    xpm: typeof p.xp_per_min === "number" ? p.xp_per_min : undefined,
    lastHits: typeof p.last_hits === "number" ? p.last_hits : undefined,
    duration: typeof match.duration === "number" ? match.duration : undefined,
    lh10: Array.isArray(p.lh_t) && p.lh_t.length > 10 ? p.lh_t[10] : undefined,
  };
}

/** OpenDota requests that may fail in a row before a run stops asking. */
export const OD_GIVE_UP = 5;

/**
 * OpenDota's per-minute limit (HTTP 429, "minute rate limit exceeded") is shared by everyone on the same IP, so a
 * GitHub runner can hit it even at our own pace. On a 429, wait a minute and try again, up to `maxWaits` times per
 * run (`state` is shared across calls); other errors are thrown straight away. The 21/11 build gave up after five
 * 429s with 172 matches.
 */
export async function waitOnRateLimit<T>(fn: () => Promise<T>, log: (s: string) => void, state: { waits: number }, maxWaits = 8, waitMs = 60_000): Promise<T> {
  for (;;) {
    try {
      return await fn();
    } catch (e) {
      if (!/HTTP 429/.test(String(e instanceof Error ? e.message : e)) || state.waits >= maxWaits) throw e;
      state.waits++;
      log(`  OpenDota minute limit reached; waiting ${Math.round(waitMs / 1000)}s (${state.waits}/${maxWaits}).`);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}
export const odRateState = { waits: 0 };

const clean = (e: unknown) => (e instanceof Error ? e.message : String(e)).replace(/api_key=[^&\s]+/g, "api_key=***").slice(0, 160);

/** Fetches a feed page, retrying a failure twice (after 10 and 30 seconds). */
export async function feedPage<T>(fn: () => Promise<T>, log: (s: string) => void, waits = [10_000, 30_000]): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (e) {
      if (attempt >= waits.length) throw e;
      log(`  OpenDota feed page failed (${clean(e)}); retrying in ${waits[attempt] / 1000}s`);
      await new Promise((r) => setTimeout(r, waits[attempt]));
    }
  }
}

export async function collectOpenDota(wanted: Map<number, Set<number>>, opt: OpenDotaOptions): Promise<OpenDotaResult> {
  const log = opt.log ?? (() => {});
  const key = opt.apiKey ? `&api_key=${opt.apiKey}` : "";
  const delayMs = opt.apiKey ? 250 : 1100;
  let requests = 0;
  const get = async (url: string, cacheName: string, ttlMs: number) => {
    if (!isCached(cacheName)) requests++;
    return getJson<any>(url, cacheName, { ttlMs, delayMs });
  };

  // 1. Scan the public match feed once for every wanted hero.
  const candidates: { id: number; heroes: number[]; duration: number }[] = [];
  const seen = new Map<number, number>();
  let before: number | undefined;
  let pages = 0;
  const target = (h: number) => (opt.priority?.has(h) ? Math.max(opt.perHero, opt.perHeroPriority ?? opt.perHero) : opt.perHero);
  const enough = () => [...wanted.keys()].every((h) => (seen.get(h) ?? 0) >= target(h) * 3);
  while (pages < opt.maxFeedPages && requests < opt.maxRequests && !enough()) {
    const q = `${API}/publicMatches?min_rank=${opt.minRank}${before ? `&less_than_match_id=${before}` : ""}${key}`;
    // A page that times out or fails is retried twice; after that the scan stops and the build carries on with the
    // matches found so far (a slow OpenDota once stopped the whole daily build, 28/10/2026).
    let rows: any[];
    try {
      rows = await feedPage(() => get(q, `od_public_${opt.minRank}_${before ?? "latest"}`, 20 * 60 * 1000), log);
    } catch (e) {
      log(`OpenDota: match feed page failed (${clean(e)}); continuing with ${candidates.length} candidate matches.`);
      break;
    }
    pages++;
    if (!rows.length) break;
    let old = false;
    for (const r of rows) {
      if (r.start_time < opt.sinceUnix) old = true;
      const heroes = [...teamOf(r.radiant_team), ...teamOf(r.dire_team)].filter((h) => wanted.has(h));
      if (!heroes.length) continue;
      candidates.push({ id: r.match_id, heroes, duration: Number(r.duration ?? 0) });
      for (const h of heroes) seen.set(h, (seen.get(h) ?? 0) + 1);
    }
    before = Math.min(...rows.map((r) => r.match_id));
    if (old) break;
  }
  log(`OpenDota: scanned ${pages} feed pages, ${candidates.length} candidate matches.`);

  // 2. Fetch matches, newest first, while any of their heroes still needs data.
  const records = new Map<number, MatchRecord[]>([...wanted.keys()].map((h) => [h, []]));
  const parsedCount = new Map<number, number>();
  let matchesFetched = 0;
  let budgetHit = false;
  let failedInRow = 0;
  const unparsed: { id: number; heroes: number[]; duration: number }[] = [];
  const unparsedIds = new Set(readUnparsed());
  for (const c of candidates) {
    const needs = c.heroes.filter((h) => (parsedCount.get(h) ?? 0) < target(h));
    if (!needs.length) continue;
    if (!isCached(`od_match_${c.id}`) && requests >= opt.maxRequests) {
      budgetHit = true;
      break;
    }
    // An unanalysed match may have been analysed since it was saved (e.g. after a parse request): fetch it again.
    if (isCached(`od_match_${c.id}`) && unparsedIds.has(c.id) && (cacheAgeMs(`od_match_${c.id}`) ?? 0) > 12 * 3600 * 1000) dropCache(`od_match_${c.id}`);
    let match: any;
    try {
      match = await waitOnRateLimit(() => get(`${API}/matches/${c.id}${key ? `?${key.slice(1)}` : ""}`, `od_match_${c.id}`, 30 * DAY), log, odRateState);
    } catch (e) {
      log(`  match ${c.id}: ${clean(e)}`);
      // OpenDota down or very slow: stop after several failures in a row rather than wait on every match.
      if (++failedInRow >= OD_GIVE_UP) {
        log(`OpenDota: ${OD_GIVE_UP} match requests failed in a row; using the ${matchesFetched} matches fetched so far.`);
        break;
      }
      continue;
    }
    failedInRow = 0;
    matchesFetched++;
    if (match.version == null) unparsed.push(c);
    for (const heroId of c.heroes) {
      const p = match.players?.find((x: any) => x.hero_id === heroId);
      if (!p) continue;
      const radiant = p.isRadiant ?? p.player_slot < 128;
      const team: LanePlayer[] = match.players.filter((x: any) => (x.isRadiant ?? x.player_slot < 128) === radiant);
      const position = estimatePositions(team).get(heroId);
      if (!position || !wanted.get(heroId)!.has(position)) continue;
      const rec = toRecord(match, p, position);
      records.get(heroId)!.push(rec);
      if (rec.parsed) parsedCount.set(heroId, (parsedCount.get(heroId) ?? 0) + 1);
    }
  }
  log(`OpenDota: ${matchesFetched} matches used, ${requests} network requests${budgetHit ? " (request budget reached)" : ""}.`);

  // 3. Ask OpenDota to analyse unanalysed matches, so later pulls have more skill and neutral item data.
  let parseRequested = 0;
  const wantParses = Math.min(opt.parseRequests ?? 0, Math.floor((DAILY_LIMIT - requests) / PARSE_COST));
  for (const c of pickForParsing(unparsed, parsedCount, wantParses, opt.priority)) {
    try {
      await postJson(`${API}/request/${c.id}${key ? `?${key.slice(1)}` : ""}`, {}, {}, delayMs);
      parseRequested++;
      requests += PARSE_COST;
    } catch (e) {
      log(`  OpenDota analysis request stopped: ${e instanceof Error ? e.message.replace(/api_key=[^&\s]+/g, "api_key=***").slice(0, 160) : e}`);
      break;
    }
  }
  if (parseRequested) {
    log(`OpenDota: asked for ${parseRequested} matches to be analysed (ready for the next pull).`);
    saveUnparsed([...unparsedIds, ...unparsed.map((u) => u.id)]);
  }
  return { records, requests, matchesFetched, budgetHit, parseRequested };
}

/** OpenDota's free daily request limit; a parse request counts as 10 requests. */
const DAILY_LIMIT = 3000;
const PARSE_COST = 10;
/** Games this long reach the last neutral tier (Tier 4 at 50:00 since 7.42), which has the least data. */
const LONG_GAME = 50 * 60;

/** Which unanalysed matches to send: games with a priority hero first, then long games, then the heroes with the fewest analysed games. */
export function pickForParsing<T extends { id: number; heroes: number[]; duration: number }>(unparsed: T[], parsedCount: Map<number, number>, n: number, priority?: Set<number>): T[] {
  if (n <= 0) return [];
  const need = (c: T) => Math.min(...c.heroes.map((h) => parsedCount.get(h) ?? 0));
  // Games with a hero whose skill order or talents only OpenDota can supply come first, then long games.
  const prio = (c: T) => Number(c.heroes.some((h) => priority?.has(h)));
  return [...unparsed]
    .sort((a, b) => prio(b) - prio(a) || Number(b.duration >= LONG_GAME) - Number(a.duration >= LONG_GAME) || need(a) - need(b) || b.duration - a.duration)
    .slice(0, n);
}

/** Ids of matches seen unanalysed, so their saved copy is re-fetched once it may have been analysed. */
const UNPARSED_CACHE = "od_unparsed_ids";
function readUnparsed(): number[] {
  try {
    return isCached(UNPARSED_CACHE) ? JSON.parse(readFileSync(cachePath(UNPARSED_CACHE), "utf8")) : [];
  } catch {
    return [];
  }
}
function saveUnparsed(ids: number[]) {
  mkdirSync(dirname(cachePath(UNPARSED_CACHE)), { recursive: true });
  writeFileSync(cachePath(UNPARSED_CACHE), JSON.stringify([...new Set(ids)].slice(-5000)));
}

/** Win rate by game length for a hero, from OpenDota's 5-minute duration bins: under 25 minutes, 25-40, over 40. */
export function powerCurveFromBins(bins: { duration_bin: number; games_played: number; wins: number }[]): PowerCurve | undefined {
  const sum = (f: (sec: number) => boolean) => {
    const rows = bins.filter((b) => f(Number(b.duration_bin)));
    const games = rows.reduce((a, b) => a + b.games_played, 0);
    return { games, winRate: games ? rows.reduce((a, b) => a + b.wins, 0) / games : 0 };
  };
  const out = { early: sum((s) => s < 1500), mid: sum((s) => s >= 1500 && s < 2400), late: sum((s) => s >= 2400) };
  return out.early.games >= 100 && out.mid.games >= 100 && out.late.games >= 100 ? out : undefined;
}

export async function fetchPowerCurve(heroId: number, apiKey?: string): Promise<PowerCurve | undefined> {
  const bins = await getJson<any[]>(`${API}/heroes/${heroId}/durations${apiKey ? `?api_key=${apiKey}` : ""}`, `od_durations_${heroId}`, { ttlMs: DAY, delayMs: apiKey ? 250 : 1100 });
  return Array.isArray(bins) ? powerCurveFromBins(bins) : undefined;
}
