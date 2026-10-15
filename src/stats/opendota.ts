// OpenDota: recent high-rank public matches, then each match's details. Used for what STRATZ doesn't give:
// skill order, neutral trinket + enhancement per tier, starting inventories, and the Spirit Bear's items.
//
// Free use is 60 requests/minute and 3,000 per day (requests above that are charged when using a key),
// so this is frugal: the public match feed is scanned once for all heroes, each match is fetched once and
// used for every wanted hero in it, match details are cached for 30 days, and a run stops at maxRequests.

import { getJson, isCached } from "../http.js";
import { estimatePositions, type LanePlayer } from "./positions.js";
import type { MatchRecord } from "./types.js";

const API = "https://api.opendota.com/api";
const DAY = 24 * 3600 * 1000;

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface OpenDotaOptions {
  perHero: number; // matches wanted per hero
  sinceUnix: number; // ignore older matches
  minRank: number; // average rank tier of the match (OpenDota caps this at 75 = Divine 5)
  maxRequests: number; // network requests allowed this run (cache hits are free)
  maxFeedPages: number;
  apiKey?: string;
  log?: (s: string) => void;
}

export interface OpenDotaResult {
  records: Map<number, MatchRecord[]>; // hero id -> records
  requests: number;
  matchesFetched: number;
  budgetHit: boolean;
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
  };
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
  const candidates: { id: number; heroes: number[] }[] = [];
  const seen = new Map<number, number>();
  let before: number | undefined;
  let pages = 0;
  const enough = () => [...wanted.keys()].every((h) => (seen.get(h) ?? 0) >= opt.perHero * 3);
  while (pages < opt.maxFeedPages && requests < opt.maxRequests && !enough()) {
    const q = `${API}/publicMatches?min_rank=${opt.minRank}${before ? `&less_than_match_id=${before}` : ""}${key}`;
    const rows: any[] = await get(q, `od_public_${opt.minRank}_${before ?? "latest"}`, 20 * 60 * 1000);
    pages++;
    if (!rows.length) break;
    let old = false;
    for (const r of rows) {
      if (r.start_time < opt.sinceUnix) old = true;
      const heroes = [...teamOf(r.radiant_team), ...teamOf(r.dire_team)].filter((h) => wanted.has(h));
      if (!heroes.length) continue;
      candidates.push({ id: r.match_id, heroes });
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
  for (const c of candidates) {
    const needs = c.heroes.filter((h) => (parsedCount.get(h) ?? 0) < opt.perHero);
    if (!needs.length) continue;
    if (!isCached(`od_match_${c.id}`) && requests >= opt.maxRequests) {
      budgetHit = true;
      break;
    }
    let match: any;
    try {
      match = await get(`${API}/matches/${c.id}${key ? `?${key.slice(1)}` : ""}`, `od_match_${c.id}`, 30 * DAY);
    } catch (e) {
      log(`  match ${c.id}: ${e instanceof Error ? e.message : e}`);
      continue;
    }
    matchesFetched++;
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
  return { records, requests, matchesFetched, budgetHit };
}
