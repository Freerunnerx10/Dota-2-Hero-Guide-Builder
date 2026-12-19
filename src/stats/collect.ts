// Pulls stats for a set of hero+position targets from STRATZ (per target) and OpenDota (shared across
// targets), and aggregates them into BuildStats. Saves the result to knowledge/stats/latest.json so guides
// can be rebuilt later without pulling again.

import { existsSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import type { Constants } from "../constants.js";
import { aggregate, fillNeutrals, fillPairs, neutralPairsFromRecords, neutralsFromRecords, skillOrderFromStratz, type AggContext } from "./aggregate.js";
import { collectOpenDota, fetchPowerCurve, OD_GIVE_UP, odRateState, waitOnRateLimit } from "./opendota.js";
import { fetchHero, fetchMatchups, type StratzHero } from "./stratz.js";
import type { BuildStats, MatchRecord, NeutralPair, NeutralStat, TalentStat } from "./types.js";

export const STATS_FILE = "knowledge/stats/latest.json";
export const statsKey = (heroId: number, position: number) => `${heroId}:${position}`;

export interface CollectOptions {
  stratzToken?: string;
  openDotaKey?: string;
  stratzBracket: string;
  bracketLabel: string;
  /** Used for a position with fewer than `thinGames` games in the main bracket. */
  wideBrackets: string[];
  wideLabel: string;
  thinGames: number;
  /** Analysed OpenDota games wanted for a hero whose skill order or talents STRATZ can't supply. */
  perHeroPriority: number;
  windowDays: number;
  perHero: number;
  maxRequests: number;
  maxFeedPages: number;
  /** Unanalysed matches to send to OpenDota for analysis after each pull (each costs 10 of the 3,000 daily requests). */
  parseRequests: number;
  minRank: number;
  log: (s: string) => void;
}

export const defaultCollectOptions: CollectOptions = {
  stratzToken: process.env.STRATZ_TOKEN,
  openDotaKey: process.env.OPENDOTA_API_KEY,
  stratzBracket: "DIVINE_IMMORTAL",
  bracketLabel: "Divine/Immortal",
  wideBrackets: ["LEGEND_ANCIENT", "DIVINE_IMMORTAL"],
  wideLabel: "Ancient to Immortal",
  thinGames: 500,
  perHeroPriority: 60,
  windowDays: 8,
  perHero: 25,
  maxRequests: 1500,
  maxFeedPages: 60,
  parseRequests: 100,
  minRank: 75,
  log: console.log,
};

const CONSUMABLES = new Set([
  "item_tango", "item_flask", "item_clarity", "item_faerie_fire", "item_enchanted_mango", "item_smoke_of_deceit", "item_dust",
  "item_ward_observer", "item_ward_sentry", "item_ward_dispenser", "item_tpscroll", "item_tome_of_knowledge", "item_blood_grenade",
  "item_cheese", "item_aegis", "item_refresher_shard", "item_courier", "item_famango", "item_great_famango", "item_greater_famango",
]);
// Basic parts that players still buy and keep as items in their own right.
const KEEP_BASIC = new Set(["item_boots", "item_blink", "item_quelling_blade", "item_magic_stick", "item_wind_lace", "item_infused_raindrop", "item_orb_of_venom", "item_blight_stone"]);

export function buildItemFilter(c: Constants): (item: string) => boolean {
  const items = c.game?.items;
  if (!items) return (i) => !CONSUMABLES.has(i) && !i.startsWith("item_recipe_");
  const isPart = new Set<string>();
  for (const v of Object.values(items)) if (v.source === "shop" && !v.obsolete) for (const p of v.components ?? []) isPart.add(p);
  return (item) => {
    const g = items[item];
    if (!g || g.source !== "shop" || CONSUMABLES.has(item)) return false;
    const basicPart = !g.components?.length && isPart.has(item);
    return !basicPart || KEEP_BASIC.has(item);
  };
}

export function contextFor(c: Constants, heroId: number): AggContext {
  return {
    itemName: (id) => c.itemName(id),
    abilityName: (id) => c.abilityName(id),
    isBuildItem: buildItemFilter(c),
    talents: c.talents(c.heroShortName(heroId)),
    neutralTiers: c.neutrals,
    pool: c.attributePool(heroId),
    hasSpiritBear: c.heroShortName(heroId) === "lone_druid",
    itemCost: (item) => c.game?.items?.[item]?.cost ?? 0,
  };
}

const WEEK = 7 * 86400;
/**
 * The STRATZ week to ask for. STRATZ's hero stats come per week (Thursday 00:00 UTC to Thursday, counted from
 * 1970). Normally the last full week; its default was that on 19/11/2026 but the week in progress on 19/12/2026. When the current patch came out during that week or the one in progress,
 * the default week is mostly the old patch, so ask for the first week that starts after the patch came out (which
 * may still be in progress), or, if that hasn't started, the week in progress.
 */
export function stratzWeekFor(patchStart: number | undefined, now: number): number {
  const current = Math.floor(now / WEEK);
  const lastFull = (current - 1) * WEEK + 3600; // an hour into the week, to be clearly inside it
  // STRATZ's default isn't always the last full week: on Saturday 19/12/2026 it served the week in progress (about
  // 180,000 games in all against 1,170,000 the day before), and 42 positions fell under the line. So the last full
  // week is asked for by number.
  if (!patchStart) return lastFull;
  const patchWeek = Math.floor(patchStart / WEEK);
  if (patchWeek < current - 1) return lastFull; // the last full week is already all current patch
  return Math.min(patchWeek + 1, current) * WEEK + 3600;
}

export async function collectStats(c: Constants, targets: { heroId: number; position: number }[], opt: CollectOptions = defaultCollectOptions) {
  const log = opt.log;
  const pulledAt = new Date().toISOString();
  const stratz = new Map<string, StratzHero>();

  const outcome: StratzOutcome = { tried: 0, ok: 0, failed: 0 };
  const matchups = new Map<number, NonNullable<BuildStats["matchups"]>>();
  const widened = new Set<string>();
  const priority = new Set<number>();
  const week = stratzWeekFor(c.patchStart(), Date.now() / 1000);
  if (opt.stratzToken) log(`STRATZ: asking for the week from ${new Date((week - 3600) * 1000).toISOString().slice(0, 10)}.`);
  if (opt.stratzToken) {
    log(`STRATZ: ${targets.length} hero/position pulls (about ${Math.ceil((targets.length * 2) / 60)} min).`);
    for (const t of targets) {
      outcome.tried++;
      try {
        let h = await withRetry(() => fetchHero(opt.stratzToken!, t.heroId, t.position, opt.stratzBracket, week), log);
        // Nothing for the new patch's week yet: STRATZ's latest full week (the old patch) is better than nothing.
        if (week && !h.matchCount) h = await withRetry(() => fetchHero(opt.stratzToken!, t.heroId, t.position, opt.stratzBracket), log);
        outcome.ok++;
        // Few games in the main bracket: use Ancient and above for this position (more games, still high rank).
        if (h.matchCount < opt.thinGames && opt.wideBrackets.length) {
          try {
            const wide = await withRetry(() => fetchHero(opt.stratzToken!, t.heroId, t.position, opt.wideBrackets, week && h.matchCount ? week : undefined), log);
            if (wide.matchCount > h.matchCount) (h = wide), widened.add(statsKey(t.heroId, t.position));
          } catch {
            /* keep the main bracket's data */
          }
        }
        stratz.set(statsKey(t.heroId, t.position), h);
        // Skill order or talents STRATZ can't supply: get more OpenDota games for this hero.
        const ctx = contextFor(c, t.heroId);
        const tiers = new Set(h.talents.map((x) => ctx.talents.find((tt) => tt.name === ctx.abilityName(x.abilityId))?.level).filter(Boolean));
        if (!skillOrderFromStratz(h, ctx) || tiers.size < 4) priority.add(t.heroId);
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        outcome.failed++;
        outcome.error ??= msg;
        log(`  STRATZ ${c.hero(t.heroId)?.localized_name} pos ${t.position}: ${msg}`);
        // Every request so far failed: STRATZ is unreachable or the query is wrong. Don't spend 20 minutes on it.
        if (!outcome.ok && outcome.failed >= STRATZ_GIVE_UP) {
          log(`STRATZ: the first ${STRATZ_GIVE_UP} requests all failed; skipping STRATZ for this run. First error: ${outcome.error}`);
          break;
        }
      }
    }
    // Best and worst opponents, once per hero (not per position).
    if (outcome.ok)
      for (const heroId of new Set(targets.map((t) => t.heroId))) {
        try {
          matchups.set(heroId, await withRetry(() => fetchMatchups(opt.stratzToken!, heroId, opt.stratzBracket), log));
        } catch (e) {
          log(`  STRATZ matchups ${c.hero(heroId)?.localized_name}: ${e instanceof Error ? e.message : e}`);
        }
      }
  } else {
    outcome.error = "STRATZ_TOKEN not set";
    log("STRATZ_TOKEN not set: using OpenDota only (smaller samples).");
  }

  // OpenDota games from the current patch only: after a patch, older games teach removed items and old talents.
  const windowStart = Math.floor(Date.now() / 1000) - opt.windowDays * 86400;
  const patchStart = c.patchStart();
  const since = Math.max(windowStart, patchStart ?? 0);
  if (patchStart && patchStart > windowStart) log(`OpenDota: only games since patch ${c.latestPatch()} came out (${new Date(patchStart * 1000).toISOString().slice(0, 16).replace("T", " ")} UTC).`);

  const wanted = new Map<number, Set<number>>();
  for (const t of targets) wanted.set(t.heroId, (wanted.get(t.heroId) ?? new Set()).add(t.position));
  const od = await collectOpenDota(wanted, {
    perHero: opt.perHero,
    priority,
    perHeroPriority: opt.perHeroPriority,
    sinceUnix: since,
    minRank: opt.minRank,
    maxRequests: opt.maxRequests,
    maxFeedPages: opt.maxFeedPages,
    parseRequests: opt.parseRequests,
    apiKey: opt.openDotaKey,
    log,
  });

  // Win rate by game length, once per hero (best-effort: a failure keeps last pull's).
  const curves = new Map<number, BuildStats["powerCurve"]>();
  let curveFails = 0;
  for (const heroId of new Set(targets.map((t) => t.heroId))) {
    if (curveFails >= OD_GIVE_UP) break; // OpenDota down: keep last pull's game-length data
    try {
      curves.set(heroId, await waitOnRateLimit(() => fetchPowerCurve(heroId, opt.openDotaKey), log, odRateState));
      curveFails = 0;
    } catch (e) {
      curveFails++;
      log(`  OpenDota durations ${c.hero(heroId)?.localized_name}: ${(e instanceof Error ? e.message : String(e)).replace(/api_key=[^&\s]+/g, "api_key=***")}`);
    }
  }

  const previous = loadStats();
  const out = new Map<string, BuildStats>();
  // Neutral picks of every hero in each position: a hero with no picks for a tier gets what its position picks.
  const byPosition = new Map<number, MatchRecord[]>();
  for (const recs of od.records.values())
    for (const r of recs) if (r.parsed && r.neutralHistory?.length) byPosition.set(r.position, [...(byPosition.get(r.position) ?? []), r]);
  const pooledCache = new Map<string, NeutralStat[]>();
  const pairCache = new Map<string, NeutralPair[]>();
  const pooledPairsFor = (heroId: number, position: number) => {
    const ctx = contextFor(c, heroId);
    const key = `${position}|${ctx.pool}`;
    if (!pairCache.has(key)) pairCache.set(key, neutralPairsFromRecords(byPosition.get(position) ?? [], ctx));
    return pairCache.get(key)!;
  };
  const pooledFor = (heroId: number, position: number) => {
    const ctx = contextFor(c, heroId);
    const key = `${position}|${ctx.pool}`;
    if (!pooledCache.has(key)) pooledCache.set(key, neutralsFromRecords(byPosition.get(position) ?? [], ctx));
    return pooledCache.get(key)!;
  };
  for (const t of targets) {
    const records = (od.records.get(t.heroId) ?? []).filter((r) => r.position === t.position);
    const s = aggregate(
      { heroId: t.heroId, position: t.position, bracketLabel: widened.has(statsKey(t.heroId, t.position)) ? opt.wideLabel : opt.bracketLabel, windowDays: opt.windowDays, pulledAt },
      stratz.get(statsKey(t.heroId, t.position)),
      records,
      contextFor(c, t.heroId),
    );
    if (s) {
      const kept = carryOver(s, previous.get(statsKey(t.heroId, t.position)));
      const old = previous.get(statsKey(t.heroId, t.position));
      out.set(statsKey(t.heroId, t.position), {
        ...kept,
        neutrals: fillNeutrals(kept.neutrals.filter((n) => !n.pooled), pooledFor(t.heroId, t.position)),
        neutralPairs: fillPairs((kept.neutralPairs ?? []).filter((p) => !p.pooled), pooledPairsFor(t.heroId, t.position)),
        matchups: matchups.get(t.heroId) ?? old?.matchups,
        matchupsBracket: opt.bracketLabel,
        powerCurve: curves.get(t.heroId) ?? old?.powerCurve,
      });
    }
  }
  borrowSkillOrders(out);
  borrowTalents(out);
  await saveStats(out, STATS_FILE, outcome);
  return out;
}

/** Talent levels a hero/position has no data for take the same hero's other positions' picks (most games first). */
export function borrowTalents(out: Map<string, BuildStats>) {
  for (const s of out.values()) {
    const own = s.talents.filter((t) => !t.fromPosition);
    const have = new Set(own.map((t) => t.level));
    const donors = [...out.values()].filter((o) => o.heroId === s.heroId && o.position !== s.position).sort((a, b) => b.matches - a.matches);
    const borrowed: TalentStat[] = [];
    for (const d of donors)
      for (const t of d.talents.filter((x) => !x.fromPosition && !have.has(x.level))) borrowed.push({ ...t, fromPosition: d.position });
    for (const t of borrowed) have.add(t.level);
    // Keep only the first donor's picks per level.
    const firstDonor = new Map<number, number>();
    for (const t of borrowed) if (!firstDonor.has(t.level)) firstDonor.set(t.level, t.fromPosition!);
    s.talents = [...own, ...borrowed.filter((t) => firstDonor.get(t.level) === t.fromPosition)].sort((a, b) => a.level - b.level || b.pr - a.pr);
  }
}

/** A hero/position with no skill order of its own takes the order of the same hero's position with the most games. */
export function borrowSkillOrders(out: Map<string, BuildStats>) {
  for (const s of out.values()) {
    if (s.skillOrders.length && !s.skillOrders[0].fromPosition) continue;
    const donor = [...out.values()]
      .filter((o) => o.heroId === s.heroId && o.position !== s.position && o.skillOrders.length && !o.skillOrders[0].fromPosition)
      .sort((a, b) => b.matches - a.matches)[0];
    if (donor) s.skillOrders = [{ ...donor.skillOrders[0], fromPosition: donor.position }];
  }
}

/** STRATZ errors worth waiting out (busy database, rate limit, server hiccup); anything else fails at once. */
export const RETRYABLE = /capacity|temporarily unavailable|retry in a moment|HTTP (429|500|502|503|504)\b|timed out/i;

/** Runs a request, retrying a busy or briefly failing STRATZ up to twice (after 10 and 30 seconds). */
export async function withRetry<T>(fn: () => Promise<T>, log: (s: string) => void = () => {}, waits = [10_000, 30_000]): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (attempt >= waits.length || !RETRYABLE.test(msg)) throw e;
      log(`  STRATZ busy (${msg.slice(0, 80)}); retrying in ${waits[attempt] / 1000}s`);
      await new Promise((r) => setTimeout(r, waits[attempt]));
    }
  }
}

/** How the STRATZ part of a pull went; saved with the stats so the daily summary can say why STRATZ is missing. */
export interface StratzOutcome {
  tried: number;
  ok: number;
  failed: number;
  /** The first error message, if any request failed. */
  error?: string;
}
/** Consecutive failures (with no success) after which a pull stops asking STRATZ. */
export const STRATZ_GIVE_UP = 10;

/** If this pull had too few parsed matches for a section, keep that section from the last pull rather than
 *  emptying it in the guide. The sections reused are listed in carriedOver. */
export function carryOver(s: BuildStats, old: BuildStats | undefined): BuildStats {
  if (!old) return s;
  const kept: string[] = [];
  const out = { ...s };
  if (!s.skillOrders.length && old.skillOrders.length) (out.skillOrders = old.skillOrders), kept.push("skill order");
  if (!s.talents.length && old.talents.length) (out.talents = old.talents), kept.push("talents");
  if (!s.neutrals.length && old.neutrals.length) (out.neutrals = old.neutrals), kept.push("neutral items");
  if (!s.benchmarks && old.benchmarks) (out.benchmarks = old.benchmarks), kept.push("targets");
  if (!s.lanes && old.lanes) out.lanes = old.lanes;
  if (!s.trend && old.trend) out.trend = old.trend;
  if (!s.neutralPairs?.length && old.neutralPairs?.length) (out.neutralPairs = old.neutralPairs), kept.push("neutral pairs");
  if (!s.startingInventory.length && old.startingInventory.length) (out.startingInventory = old.startingInventory), (out.startingAlt = old.startingAlt), (out.startingAltShare = old.startingAltShare), kept.push("starting items");
  if (!s.items.length && old.items.length) (out.items = old.items), kept.push("items");
  return kept.length ? { ...out, carriedOver: kept } : out;
}

/** Merges new stats into the saved file (other heroes' stats are kept). */
export async function saveStats(stats: Map<string, BuildStats>, file = STATS_FILE, stratz?: StratzOutcome) {
  const all = loadStats(file);
  for (const [k, v] of stats) all.set(k, v);
  await mkdir(file.replace(/\/[^/]+$/, ""), { recursive: true });
  await writeFile(file, JSON.stringify({ savedAt: new Date().toISOString(), ...(stratz ? { stratz } : {}), stats: Object.fromEntries(all) }));
}

export function loadStats(file = STATS_FILE): Map<string, BuildStats> {
  if (!existsSync(file)) return new Map();
  return new Map(Object.entries(JSON.parse(readFileSync(file, "utf8")).stats as Record<string, BuildStats>));
}
