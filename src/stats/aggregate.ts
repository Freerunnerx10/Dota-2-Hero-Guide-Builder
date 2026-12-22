// Turns raw STRATZ and OpenDota data into BuildStats. Pure functions (no network), so they can be tested.

import { kitsFromInventories, kitsFromRates, type Kits } from "../starting-kit.js";
import type { NeutralTier, Talent } from "../game-data.js";
import type { StratzHero } from "./stratz.js";
import type { Benchmarks, BuildStats, LaneStats, ItemStat, MatchRecord, NeutralPair, NeutralStat, SkillOrder, TalentStat, Unit } from "./types.js";

export interface AggContext {
  itemName(id: number): string | undefined;
  abilityName(id: number): string | undefined;
  isBuildItem(item: string): boolean;
  talents: Talent[]; // this hero's talents
  neutralTiers: NeutralTier[];
  pool: string; // hero's enhancement pool: strength / agility / intelligence / universal
  hasSpiritBear: boolean;
  /** Shop price of an item (for fitting the starting items into the starting gold); missing = 0. */
  itemCost?(item: string): number;
}

export interface AggMeta {
  heroId: number;
  position: number;
  bracketLabel: string;
  windowDays: number;
  pulledAt: string;
}

const MIN_SAMPLES = 5; // fewer parsed matches than this = not enough to call a skill order or neutral pick
/** Analysed OpenDota games needed before its exact starting kit is preferred over STRATZ's starting purchases. */
const OD_SKILL_GAMES = 50;
const PREFIX = 10; // main vs alternative skill order compared on the first 10 skill points
const MIN_ALT_SHARE = 0.05;
const SECONDS_IF_ABOVE = 120; // STRATZ purchase "time": treated as seconds if values look like seconds

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const winShare = (rs: MatchRecord[]) => (rs.length ? rs.filter((r) => r.win).length / rs.length : 0);

export function aggregate(meta: AggMeta, stratz: StratzHero | undefined, records: MatchRecord[], ctx: AggContext): BuildStats | undefined {
  const useStratz = !!stratz && stratz.matchCount > 0;
  if (!useStratz && !records.length) return undefined;
  const parsed = records.filter((r) => r.parsed);
  const matches = useStratz ? stratz!.matchCount : records.length;
  const winRate = useStratz ? stratz!.winCount / stratz!.matchCount : winShare(records);
  const bear = ctx.hasSpiritBear ? bearShares(records, ctx) : new Map<string, number>();
  const unitOf = (item: string): Unit => ((bear.get(item) ?? 0) > 0.5 ? "spirit_bear" : "hero");

  const odItems = itemsFromRecords(parsed, ctx, unitOf);
  const items = useStratz ? mergeItems(itemsFromStratz(stratz!, ctx, unitOf), odItems, parsed.filter((r) => r.purchases).length) : odItems;
  if (ctx.hasSpiritBear) addBearOnlyItems(items, records, ctx);

  const sources = [useStratz ? "STRATZ" : "", records.length ? "OpenDota" : ""].filter(Boolean);
  return {
    heroId: meta.heroId,
    position: meta.position,
    sources,
    bracketLabel: meta.bracketLabel,
    windowDays: meta.windowDays,
    pulledAt: meta.pulledAt,
    matches,
    winRate,
    ...startingKits(parsed, stratz, ctx),
    startingItems: startingItems(parsed, stratz, ctx),
    items,
    skillOrders: (() => {
      // STRATZ's order whenever it can be built; OpenDota only for heroes it can't build (e.g. Invoker) or no STRATZ.
      const st = useStratz ? skillOrderFromStratz(stratz!, ctx) : undefined;
      return st ? [st] : skillOrders(parsed, ctx);
    })(),
    talents: useStratz ? fillTalentTiers(talentsFromStratz(stratz!, ctx), talentsFromRecords(parsed, ctx)) : talentsFromRecords(parsed, ctx),
    neutrals: neutralsFromRecords(parsed, ctx).length ? neutralsFromRecords(parsed, ctx) : neutralsFromStratz(stratz, ctx),
    neutralPairs: neutralPairsFromRecords(parsed, ctx),
    benchmarks: benchmarksFromRecords(records),
    lanes: stratz ? lanesFromStratz(stratz) : undefined,
    trend: stratz ? trendFromStratz(stratz) : undefined,
    samples: { stratzMatches: useStratz ? stratz!.matchCount : 0, openDotaMatches: records.length, parsedMatches: parsed.length },
  };
}

// --- Items ------------------------------------------------------------------------------------------------
function itemsFromStratz(s: StratzHero, ctx: AggContext, unitOf: (i: string) => Unit): ItemStat[] {
  const total = s.matchCount;
  const seconds = s.purchases.some((e) => e.time > SECONDS_IF_ABOVE);
  const by = new Map<string, { m: number; w: number; t: number; rows: { min: number; m: number; w: number }[] }>();
  for (const e of s.purchases) {
    const item = ctx.itemName(e.itemId);
    if (!item || !ctx.isBuildItem(item)) continue;
    const cur = by.get(item) ?? { m: 0, w: 0, t: 0, rows: [] };
    const min = seconds ? e.time / 60 : e.time;
    cur.m += e.matchCount ?? 0;
    cur.w += e.winCount ?? 0;
    cur.t += min * (e.matchCount ?? 0);
    cur.rows.push({ min, m: e.matchCount ?? 0, w: e.winCount ?? 0 });
    by.set(item, cur);
  }
  return [...by].filter(([, v]) => v.m > 0).map(([item, v]) => ({
    item,
    pr: v.m / total, // may be over 1; mergeItems rescales
    winRate: v.w / v.m,
    avgMinute: v.t / v.m,
    unit: unitOf(item),
    ...(itemTiming(v.rows) ? { timing: itemTiming(v.rows)! } : {}),
  }));
}

/** Games needed on each side of the split before an item's timing is shown, and the gap that's worth saying. */
const TIMING_GAMES = 150;
const TIMING_GAP = 0.04;

/**
 * Win rate when an item is bought by its typical minute (the minute by which half the copies are bought) versus
 * later. Undefined when either side is small or the gap is under 4 points.
 */
export function itemTiming(rows: { min: number; m: number; w: number }[]): { by: number; early: number; late: number } | undefined {
  const sorted = [...rows].sort((a, b) => a.min - b.min);
  const total = sorted.reduce((a, r) => a + r.m, 0);
  let acc = 0;
  let by = sorted[0]?.min ?? 0;
  for (const r of sorted) {
    acc += r.m;
    by = r.min;
    if (acc >= total / 2) break;
  }
  const early = sorted.filter((r) => r.min <= by);
  const late = sorted.filter((r) => r.min > by);
  const games = (xs: typeof rows) => xs.reduce((a, r) => a + r.m, 0);
  const wr = (xs: typeof rows) => xs.reduce((a, r) => a + r.w, 0) / games(xs);
  if (games(early) < TIMING_GAMES || games(late) < TIMING_GAMES) return undefined;
  const t = { by: Math.round(by), early: wr(early), late: wr(late) };
  return Math.abs(t.early - t.late) >= TIMING_GAP ? t : undefined;
}

/**
 * STRATZ's purchase table covers only a set of popular items (no boots, for example), and its counts run higher
 * than its game count (about 1.4x for Axe Pos 3 in October 2026, reason unknown). So:
 * - pick rates are rescaled by how STRATZ compares with OpenDota on the items both have (the median ratio), or,
 *   with too little OpenDota data, just enough that no item goes over 100%;
 * - items only OpenDota has are added from OpenDota.
 * STRATZ's win rates and purchase minutes are kept as they are.
 */
/** OpenDota games a hero/position needs before its item rates may rescale STRATZ's (fewer swing too much). */
export const RESCALE_GAMES = 30;

/** Games an item seen only by OpenDota needs before it's added to STRATZ's list. */
export const OD_ONLY_GAMES = 20;

export function mergeItems(stratz: ItemStat[], od: ItemStat[], odMatches: number): ItemStat[] {
  const odBy = new Map(od.map((i) => [i.item, i]));
  // With a handful of OpenDota games an item's rate can be far off, and a high ratio pushes every STRATZ item under
  // the core line: on 21/11 (172 OpenDota matches over 635 hero/positions) only 26% of guides kept core items.
  const ratios = (odMatches >= RESCALE_GAMES ? stratz : [])
    .map((s) => ({ s, o: odBy.get(s.item) }))
    .filter((x) => x.o && x.o.pr * odMatches >= 2 * MIN_SAMPLES)
    .map((x) => x.s.pr / x.o!.pr)
    .sort((a, b) => a - b);
  const top = Math.max(1, ...stratz.map((s) => s.pr));
  const scale = Math.max(top, ratios.length >= 3 ? ratios[Math.floor(ratios.length / 2)] : 1);
  const have = new Set(stratz.map((s) => s.item));
  // Items only OpenDota saw need OD_ONLY_GAMES games: with ~40 analysed games one lucky item showed as
  // "28% picked, 100% WR" (Ristul's Devotion on Abaddon Pos 3, 29/11/2026).
  return [...stratz.map((s) => ({ ...s, pr: s.pr / scale })), ...od.filter((o) => !have.has(o.item) && (!stratz.length || o.pr * odMatches >= OD_ONLY_GAMES))];
}

function itemsFromRecords(parsed: MatchRecord[], ctx: AggContext, unitOf: (i: string) => Unit): ItemStat[] {
  const withLog = parsed.filter((r) => r.purchases);
  if (withLog.length < MIN_SAMPLES) return [];
  const by = new Map<string, { times: number[]; wins: number }>();
  for (const r of withLog) {
    const first = new Map<string, number>();
    for (const p of r.purchases!) if (p.time > 0 && ctx.isBuildItem(p.item) && !first.has(p.item)) first.set(p.item, p.time);
    for (const [item, t] of first) {
      const cur = by.get(item) ?? { times: [], wins: 0 };
      cur.times.push(t / 60);
      if (r.win) cur.wins++;
      by.set(item, cur);
    }
  }
  return [...by].map(([item, v]) => ({
    item,
    pr: v.times.length / withLog.length,
    winRate: v.wins / v.times.length,
    avgMinute: mean(v.times),
    unit: unitOf(item),
  }));
}

/** Lone Druid: share of each item's final copies that sat on the Spirit Bear rather than the hero. */
export function bearShares(records: MatchRecord[], ctx: AggContext): Map<string, number> {
  const bear = new Map<string, number>();
  const hero = new Map<string, number>();
  for (const r of records) {
    if (!r.bearItems) continue;
    for (const id of new Set(r.bearItems)) {
      const n = ctx.itemName(id);
      if (n) bear.set(n, (bear.get(n) ?? 0) + 1);
    }
    for (const id of new Set(r.heroItems)) {
      const n = ctx.itemName(id);
      if (n) hero.set(n, (hero.get(n) ?? 0) + 1);
    }
  }
  const out = new Map<string, number>();
  for (const n of new Set([...bear.keys(), ...hero.keys()])) out.set(n, (bear.get(n) ?? 0) / ((bear.get(n) ?? 0) + (hero.get(n) ?? 0)));
  return out;
}

/** Items seen on the bear that no purchase data covers (bear purchases may not be logged against the player). */
function addBearOnlyItems(items: ItemStat[], records: MatchRecord[], ctx: AggContext) {
  const withBear = records.filter((r) => r.bearItems);
  if (withBear.length < MIN_SAMPLES) return;
  const have = new Set(items.map((i) => i.item));
  const count = new Map<string, { n: number; w: number }>();
  for (const r of withBear)
    for (const id of new Set(r.bearItems!)) {
      const n = ctx.itemName(id);
      if (!n || have.has(n) || !ctx.isBuildItem(n)) continue;
      const cur = count.get(n) ?? { n: 0, w: 0 };
      cur.n++;
      if (r.win) cur.w++;
      count.set(n, cur);
    }
  for (const [item, v] of count) items.push({ item, pr: v.n / withBear.length, winRate: v.w / v.n, unit: "spirit_bear" });
}

// --- Starting items ---------------------------------------------------------------------------------------
function startingKits(parsed: MatchRecord[], s: StratzHero | undefined, ctx: AggContext): Pick<BuildStats, "startingInventory" | "startingAlt" | "startingAltShare"> {
  const kits = startingKitsOf(parsed, s, ctx);
  if (!kits) return { startingInventory: [] };
  return { startingInventory: kits.main, ...(kits.alt ? { startingAlt: kits.alt } : {}), ...(kits.altShare ? { startingAltShare: kits.altShare } : {}) };
}

function startingKitsOf(parsed: MatchRecord[], s: StratzHero | undefined, ctx: AggContext): Kits | undefined {
  const cost = (i: string) => ctx.itemCost?.(i) ?? 0;
  // STRATZ (thousands of games) unless OpenDota has plenty of analysed games of its own.
  if (s?.matchCount && s.starting.length && parsed.length < OD_SKILL_GAMES) {
    const fromStratz = stratzStartingKits(s, ctx);
    if (fromStratz?.main.length) return fromStratz;
  }
  const inventories = parsed
    .filter((r) => r.purchases)
    .map((r) => r.purchases!.filter((p) => p.time <= 0).map((p) => p.item))
    .filter((inv) => inv.length);
  if (inventories.length >= MIN_SAMPLES) {
    const kits = kitsFromInventories(inventories, cost);
    if (kits) return kits;
  }
  if (!s?.matchCount) return undefined;
  return stratzStartingKits(s, ctx);
}

/**
 * Openings from STRATZ's starting purchases: one entry per copy (instance 1 = a second Tango), each with its own
 * share of games, fitted into the starting gold (see starting-kit.ts).
 */
function stratzStartingKits(s: StratzHero, ctx: AggContext): Kits | undefined {
  const rates = s.starting
    .filter((x) => !x.wasGiven)
    .sort((a, b) => (a.instance ?? 0) - (b.instance ?? 0) || b.matchCount - a.matchCount)
    .map((x) => ({ item: ctx.itemName(x.itemId) ?? "", pr: Math.min(1, x.matchCount / s.matchCount) }))
    .filter((x) => x.item);
  return rates.length ? kitsFromRates(rates, (i) => ctx.itemCost?.(i) ?? 0) : undefined;
}

function startingItems(parsed: MatchRecord[], s: StratzHero | undefined, ctx: AggContext) {
  if (s?.matchCount && s.starting.length)
    return s.starting
      .filter((x) => !x.wasGiven && x.matchCount && (x.instance ?? 0) === 0)
      .map((x) => ({ item: ctx.itemName(x.itemId) ?? "", pr: Math.min(1, x.matchCount / s.matchCount), winRate: x.winCount / x.matchCount }))
      .filter((x) => x.item);
  const withLog = parsed.filter((r) => r.purchases);
  const by = new Map<string, { n: number; w: number }>();
  for (const r of withLog)
    for (const item of new Set(r.purchases!.filter((p) => p.time <= 0).map((p) => p.item))) {
      const cur = by.get(item) ?? { n: 0, w: 0 };
      cur.n++;
      if (r.win) cur.w++;
      by.set(item, cur);
    }
  return [...by].map(([item, v]) => ({ item, pr: v.n / Math.max(1, withLog.length), winRate: v.w / v.n }));
}

// --- Skills and talents -----------------------------------------------------------------------------------
export function skillOrders(parsed: MatchRecord[], ctx: AggContext): SkillOrder[] {
  const talentNames = new Set(ctx.talents.map((t) => t.name));
  const seqs = parsed
    .filter((r) => r.skillPoints?.length)
    .map((r) => ({
      skills: r.skillPoints!.map((id) => ctx.abilityName(id)).filter((n): n is string => !!n && !n.startsWith("special_bonus") && !talentNames.has(n)),
      win: r.win,
    }))
    .filter((x) => x.skills.length >= PREFIX);
  if (seqs.length < MIN_SAMPLES) return [];
  const groups = new Map<string, typeof seqs>();
  for (const s of seqs) {
    const k = s.skills.slice(0, PREFIX).join("|");
    groups.set(k, [...(groups.get(k) ?? []), s]);
  }
  const ranked = [...groups.values()].sort((a, b) => b.length - a.length).slice(0, 2);
  const out: SkillOrder[] = [];
  for (const [i, group] of ranked.entries()) {
    if (i === 1 && group.length / seqs.length < MIN_ALT_SHARE) break;
    const len = Math.max(...group.map((g) => g.skills.length));
    const sequence: string[] = [];
    for (let k = 0; k < len; k++) {
      const votes = new Map<string, number>();
      let reached = 0;
      for (const g of group)
        if (g.skills[k]) {
          reached++;
          votes.set(g.skills[k], (votes.get(g.skills[k]) ?? 0) + 1);
        }
      if (reached * 2 < group.length) break; // most games ended before this point
      sequence.push([...votes].sort((a, b) => b[1] - a[1])[0][0]);
    }
    out.push({ sequence, pr: group.length / seqs.length, winRate: group.filter((g) => g.win).length / group.length });
  }
  return out;
}

function perTier(entries: { name: string; m: number; w: number }[], ctx: AggContext): TalentStat[] {
  const level = new Map(ctx.talents.map((t) => [t.name, t.level]));
  const tierTotal = new Map<number, number>();
  for (const e of entries) if (level.has(e.name)) tierTotal.set(level.get(e.name)!, (tierTotal.get(level.get(e.name)!) ?? 0) + e.m);
  return entries
    .filter((e) => level.has(e.name) && e.m > 0)
    .map((e) => ({ name: e.name, level: level.get(e.name)!, pr: e.m / tierTotal.get(level.get(e.name)!)!, winRate: e.w / e.m }))
    .sort((a, b) => a.level - b.level || b.pr - a.pr);
}

function talentsFromStratz(s: StratzHero, ctx: AggContext): TalentStat[] {
  const own = perTier(s.talents.map((t) => ({ name: ctx.abilityName(t.abilityId) ?? "", m: t.matchCount, w: t.winCount })), ctx);
  // STRATZ's talent list can miss a tier; its skill-level rows also count talents, so they fill the gap.
  const fromLevels = new Map<string, { m: number; w: number }>();
  for (const r of s.firstLevels ?? []) {
    const name = ctx.abilityName(r.abilityId);
    if (!name?.startsWith("special_bonus")) continue;
    const cur = fromLevels.get(name) ?? { m: 0, w: 0 };
    cur.m += r.matchCount;
    cur.w += r.winCount;
    fromLevels.set(name, cur);
  }
  return fillTalentTiers(own, perTier([...fromLevels].map(([name, v]) => ({ name, ...v })), ctx));
}

/** Adds the tiers `own` lacks from `extra`. */
export function fillTalentTiers(own: TalentStat[], extra: TalentStat[]): TalentStat[] {
  const has = new Set(own.map((t) => t.level));
  return [...own, ...extra.filter((t) => !has.has(t.level))].sort((a, b) => a.level - b.level || b.pr - a.pr);
}

function talentsFromRecords(parsed: MatchRecord[], ctx: AggContext): TalentStat[] {
  const withSkills = parsed.filter((r) => r.skillPoints?.length);
  if (withSkills.length < MIN_SAMPLES) return [];
  const by = new Map<string, { m: number; w: number }>();
  for (const r of withSkills)
    for (const name of new Set(r.skillPoints!.map((id) => ctx.abilityName(id)).filter((n): n is string => !!n))) {
      const cur = by.get(name) ?? { m: 0, w: 0 };
      cur.m++;
      if (r.win) cur.w++;
      by.set(name, cur);
    }
  return perTier([...by].map(([name, v]) => ({ name, ...v })), ctx);
}

// --- Neutral items ----------------------------------------------------------------------------------------
const seconds = (t: string) => {
  const [m, s] = t.split(":").map(Number);
  return (m || 0) * 60 + (s || 0);
};

/** Enhancements this hero can be offered at a tier (global pool + its attribute pool). */
export function enhancementOptions(ctx: AggContext, tier: number): Set<string> {
  const t = ctx.neutralTiers.find((x) => x.tier === tier);
  return new Set([...Object.keys(t?.enhancements.global ?? {}), ...Object.keys(t?.enhancements[ctx.pool] ?? {})]);
}

/** Each game's neutral pick per tier and kind: "tier|kind" -> item. The first pick of each tier counts. */
function picksByTier(r: MatchRecord, ctx: AggContext): Map<string, string> {
  const tiers = [...ctx.neutralTiers].sort((a, b) => a.tier - b.tier);
  const tierAt = (sec: number) => [...tiers].reverse().find((t) => sec >= seconds(t.startTime))?.tier;
  const picked = new Map<string, string>();
  for (const h of [...(r.neutralHistory ?? [])].sort((a, b) => a.time - b.time)) {
    const at = tierAt(h.time);
    for (const [kind, item] of [["trinket", h.trinket], ["enhancement", h.enhancement]] as const) {
      if (!item) continue;
      const valid = (tier: number) =>
        kind === "trinket" ? !!tiers.find((t) => t.tier === tier)?.trinkets.includes(item) : enhancementOptions(ctx, tier).has(item);
      const tier = at !== undefined && valid(at) ? at : tiers.find((t) => valid(t.tier))?.tier;
      if (tier === undefined || picked.has(`${tier}|${kind}`)) continue;
      picked.set(`${tier}|${kind}`, item);
    }
  }
  return picked;
}

/** Pairs (item + enhancement) picked at the same tier, most common first. Tiers with fewer than 5 pairs are left out. */
export function neutralPairsFromRecords(parsed: MatchRecord[], ctx: AggContext): NeutralPair[] {
  const counts = new Map<string, { tier: number; trinket: string; enhancement: string; n: number; w: number }>();
  const perTier = new Map<number, number>();
  for (const r of parsed.filter((x) => x.neutralHistory?.length)) {
    const picked = picksByTier(r, ctx);
    for (const t of ctx.neutralTiers.map((x) => x.tier)) {
      const trinket = picked.get(`${t}|trinket`);
      const enhancement = picked.get(`${t}|enhancement`);
      if (!trinket || !enhancement) continue;
      const key = `${t}|${trinket}|${enhancement}`;
      const cur = counts.get(key) ?? { tier: t, trinket, enhancement, n: 0, w: 0 };
      cur.n++;
      if (r.win) cur.w++;
      counts.set(key, cur);
      perTier.set(t, (perTier.get(t) ?? 0) + 1);
    }
  }
  return [...counts.values()]
    .filter((x) => (perTier.get(x.tier) ?? 0) >= MIN_SAMPLES)
    .map((x) => ({ tier: x.tier, trinket: x.trinket, enhancement: x.enhancement, pr: x.n / perTier.get(x.tier)!, winRate: x.w / x.n, games: x.n }))
    .sort((a, b) => a.tier - b.tier || b.pr - a.pr);
}

/** This patch's win rate against the last patch's, in this position (both need 1,000+ games). */
export function trendFromStratz(s: StratzHero): BuildStats["trend"] {
  const [now, before] = s.patches ?? [];
  if (!now || !before || now.matchCount < 1000 || before.matchCount < 1000) return undefined;
  return { now: now.winCount / now.matchCount, nowGames: now.matchCount, before: before.winCount / before.matchCount, beforeGames: before.matchCount };
}

/** Lane pairings need this many games to be named. */
const LANE_MIN_GAMES = 50;

/** Overall lane result and the hardest/easiest opponents and best partners, from STRATZ's laneOutcome rows. */
export function lanesFromStratz(s: StratzHero, take = 3): LaneStats | undefined {
  const vs = s.lanesVs ?? [];
  const games = vs.reduce((a, r) => a + r.matchCount, 0);
  if (games < 200) return undefined;
  const sum = (k: "winCount" | "drawCount" | "lossCount") => vs.reduce((a, r) => a + r[k], 0) / games;
  const rated = (rows: typeof vs) =>
    rows
      .filter((r) => r.matchCount >= LANE_MIN_GAMES)
      .map((r) => ({ heroId: r.heroId2, games: r.matchCount, win: r.winCount / r.matchCount, loss: r.lossCount / r.matchCount }));
  const opp = rated(vs);
  return {
    games,
    win: sum("winCount"),
    draw: sum("drawCount"),
    loss: sum("lossCount"),
    hardest: [...opp].sort((a, b) => b.loss - b.win - (a.loss - a.win)).filter((r) => r.loss > r.win).slice(0, take),
    easiest: [...opp].sort((a, b) => b.win - b.loss - (a.win - a.loss)).filter((r) => r.win > r.loss).slice(0, take),
    partners: rated(s.lanesWith ?? []).sort((a, b) => b.win - b.loss - (a.win - a.loss)).filter((r) => r.win > r.loss).slice(0, take),
  };
}

/** Games needed before the guide shows a target. */
const BENCH_GAMES = 10;
const quantile = (xs: number[], q: number) => {
  const s = [...xs].sort((a, b) => a - b);
  const i = (s.length - 1) * q;
  return s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i));
};

/** Middle (p50) and good (p75) gold, experience and last hits per minute; last hits at 10 minutes from analysed games. */
export function benchmarksFromRecords(records: MatchRecord[]): Benchmarks | undefined {
  // Games under 15 minutes (abandons, stomps) would skew per-minute figures.
  const rs = records.filter((r) => r.gpm != null && r.xpm != null && r.lastHits != null && (r.duration ?? 0) >= 900);
  if (rs.length < BENCH_GAMES) return undefined;
  const pair = (xs: number[], round = 0): [number, number] => {
    const f = 10 ** round;
    return [Math.round(quantile(xs, 0.5) * f) / f, Math.round(quantile(xs, 0.75) * f) / f];
  };
  const lh10s = records.map((r) => r.lh10).filter((x): x is number => x != null);
  return {
    games: rs.length,
    gpm: pair(rs.map((r) => r.gpm!)),
    xpm: pair(rs.map((r) => r.xpm!)),
    lhPerMin: pair(rs.map((r) => r.lastHits! / (r.duration! / 60)), 1),
    ...(lh10s.length >= BENCH_GAMES ? { lh10: pair(lh10s), lh10Games: lh10s.length } : {}),
  };
}

/** Tiers the hero has no pairs for get the position's pairs, marked pooled. */
export function fillPairs(own: NeutralPair[], pooled: NeutralPair[]): NeutralPair[] {
  const has = new Set(own.map((p) => p.tier));
  return [...own, ...pooled.filter((p) => !has.has(p.tier)).map((p) => ({ ...p, pooled: true }))];
}

export function neutralsFromRecords(parsed: MatchRecord[], ctx: AggContext): NeutralStat[] {
  const tiers = [...ctx.neutralTiers].sort((a, b) => a.tier - b.tier);
  const tierAt = (sec: number) => [...tiers].reverse().find((t) => sec >= seconds(t.startTime))?.tier;
  const withHistory = parsed.filter((r) => r.neutralHistory?.length);
  if (withHistory.length < MIN_SAMPLES) return [];
  const counts = new Map<string, { tier: number; kind: "trinket" | "enhancement"; item: string; n: number; w: number }>();
  const seenTier = new Map<number, number>();
  for (const r of withHistory) {
    const picked = new Map<string, string>(); // "tier|kind" -> item
    for (const h of [...r.neutralHistory!].sort((a, b) => a.time - b.time)) {
      const at = tierAt(h.time);
      for (const [kind, item] of [["trinket", h.trinket], ["enhancement", h.enhancement]] as const) {
        if (!item) continue;
        const valid = (tier: number) =>
          kind === "trinket" ? !!tiers.find((t) => t.tier === tier)?.trinkets.includes(item) : enhancementOptions(ctx, tier).has(item);
        const tier = at !== undefined && valid(at) ? at : tiers.find((t) => valid(t.tier))?.tier;
        if (tier === undefined || picked.has(`${tier}|${kind}`)) continue;
        picked.set(`${tier}|${kind}`, item);
      }
    }
    for (const [k, item] of picked) {
      const [tier, kind] = k.split("|") as [string, "trinket" | "enhancement"];
      const key = `${k}|${item}`;
      const cur = counts.get(key) ?? { tier: Number(tier), kind, item, n: 0, w: 0 };
      cur.n++;
      if (r.win) cur.w++;
      counts.set(key, cur);
    }
    for (const tier of new Set([...picked.keys()].map((k) => Number(k.split("|")[0])))) seenTier.set(tier, (seenTier.get(tier) ?? 0) + 1);
  }
  return [...counts.values()].map((c) => ({ tier: c.tier, kind: c.kind, item: c.item, pr: c.n / Math.max(1, seenTier.get(c.tier) ?? 1), winRate: c.w / c.n, games: c.n }));
}

function neutralsFromStratz(s: StratzHero | undefined, ctx: AggContext): NeutralStat[] {
  if (!s?.neutrals.length) return [];
  const tierOf = new Map<string, number>();
  for (const t of ctx.neutralTiers) for (const i of t.trinkets) tierOf.set(i, t.tier);
  const rows = s.neutrals.map((n) => ({ item: ctx.itemName(n.itemId) ?? "", m: n.matchCount ?? 0, w: n.winCount ?? 0 })).filter((r) => tierOf.has(r.item) && r.m);
  const tierTotal = new Map<number, number>();
  for (const r of rows) tierTotal.set(tierOf.get(r.item)!, (tierTotal.get(tierOf.get(r.item)!) ?? 0) + r.m);
  return rows.map((r) => ({ tier: tierOf.get(r.item)!, kind: "trinket", item: r.item, pr: r.m / tierTotal.get(tierOf.get(r.item)!)!, winRate: r.w / r.m, games: r.m }));
}

// --- Skill order from STRATZ ----------------------------------------------------------------------------------
/** Hero levels that get a skill point in a guide's order (10, 15, 17, 19, 20 and up are talents or attributes). */
/** Skill points since 7.40 (talents have their own points): every level, ultimate at 6/12/18. */
const SKILL_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18];

/**
 * A typical skill order from STRATZ's per-ability data: the level each ability usually gets its first point and the
 * level it's usually maxed at. For heroes with the standard layout (three basic abilities of 4 levels, an ultimate at
 * 6/12/18). Each basic ability is first taken at its usual level; the rest of the points go to the ability players
 * max first, within the rule that a skill's level can't exceed half the hero's level (rounded up).
 * Returns undefined for other layouts (e.g. Invoker), which keep OpenDota's order or none.
 */
const NOT_A_SKILL = /^(special_bonus|ability_base|generic_hidden|dota_empty)/;

export function skillOrderFromStratz(s: StratzHero, ctx: AggContext): SkillOrder | undefined {
  if (!s.firstLevels?.length || !s.matchCount) return undefined;
  // Abilities learned in most games make the layout (one ultimate, three basics). With few games STRATZ's rows can
  // leave a normal skill under half, so a looser cut is tried before giving up.
  for (const share of [0.5, 0.2]) {
    const order = stratzOrderAt(s, ctx, share);
    if (order) return order;
  }
  return undefined;
}

function stratzOrderAt(s: StratzHero, ctx: AggContext, share: number): SkillOrder | undefined {
  const talentNames = new Set(ctx.talents.map((t) => t.name));
  type A = { name: string; games: number; first: number; maxAt: number; maxShare: number };
  const by = new Map<string, A>();
  const modal = (rows: { level: number; matchCount: number }[]) => rows.reduce((a, b) => (b.matchCount > a.matchCount ? b : a));
  for (const id of new Set((s.firstLevels ?? []).map((r) => r.abilityId))) {
    const name = ctx.abilityName(id);
    // Id 0 ("ability_base") is a placeholder row STRATZ returns in most games, not a skill.
    if (!id || !name || NOT_A_SKILL.test(name) || talentNames.has(name)) continue;
    const rows = (s.firstLevels ?? []).filter((r) => r.abilityId === id);
    const games = rows.reduce((a, r) => a + r.matchCount, 0);
    if (games < s.matchCount * share) continue; // learned in too few games: not a normal skill
    const maxRows = (s.maxLevels ?? []).filter((r) => r.abilityId === id);
    const m = maxRows.length ? modal(maxRows) : undefined;
    by.set(name, { name, games, first: modal(rows).level, maxAt: m?.level ?? 99, maxShare: m ? m.matchCount / games : 0 });
  }
  const all = [...by.values()];
  // The ultimate is first taken at 6 or later; a basic skill can be too (e.g. Midnight Pulse at 10). The one taken
  // earliest from 6 is the ultimate, any later one a basic.
  const late = all.filter((a) => a.first >= 6).sort((a, b) => a.first - b.first);
  if (!late.length || (late.length > 1 && late[1].first === late[0].first)) return undefined;
  const ult = late[0].name;
  const basics = all.filter((a) => a.name !== ult);
  if (basics.length !== 3) return undefined;
  const points = new Map(basics.map((b) => [b.name, 0]));
  const byFirst = [...basics].sort((a, b) => a.first - b.first);
  const byMax = [...basics].sort((a, b) => a.maxAt - b.maxAt || a.first - b.first);
  const sequence: string[] = [];
  for (const level of SKILL_LEVELS) {
    if (level === 6 || level === 12 || level === 18) {
      sequence.push(ult);
      continue;
    }
    const cap = Math.min(4, Math.ceil(level / 2));
    const can = (n: string) => points.get(n)! < cap;
    const pick = byFirst.find((b) => points.get(b.name) === 0 && b.first <= level && can(b.name)) ?? byMax.find((b) => can(b.name));
    if (!pick) return undefined;
    points.set(pick.name, points.get(pick.name)! + 1);
    sequence.push(pick.name);
  }
  return { sequence, pr: byMax[0].maxShare, winRate: s.winCount / s.matchCount, fromStratz: true };
}

/**
 * Fills tiers (and kinds) the hero has no neutral picks for with what players of every hero in the same position
 * pick there. `pooled` is that position's neutrals, worked out with this hero's enhancement options.
 */
export function fillNeutrals(own: NeutralStat[], pooled: NeutralStat[]): NeutralStat[] {
  const has = new Set(own.map((n) => `${n.tier}|${n.kind}`));
  return [...own, ...pooled.filter((n) => !has.has(`${n.tier}|${n.kind}`)).map((n) => ({ ...n, pooled: true }))];
}
