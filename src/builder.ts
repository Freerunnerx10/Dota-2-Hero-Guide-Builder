import type { Constants } from "./constants.js";
import { POSITION_LABELS, type D2PTBuild } from "./d2pt.js";
import { CAT_STARTING, ROLE, type Guide, type ItemCategory } from "./guide.js";
import { HERO_OVERVIEW } from "./ability-notes.js";
import { recentChangeLines } from "./liquipedia.js";
import { abilityTooltip, itemTooltip, pct, statLine } from "./describe.js";

interface Notes {
  main: string;
  alt: string;
  talents: string[];
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const ABILITY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 16, 18];
const TALENT_LEVELS = [10, 15, 20, 25];
const EARLY_END = 12;
const MID_END = 35;
const SUPER_BLINKS: Record<string, string> = {
  str: "item_overwhelming_blink",
  agi: "item_swift_blink",
  int: "item_arcane_blink",
};
const ROLE_FOR: Record<string, string> = {
  "pos 1": ROLE.core,
  "pos 2": ROLE.core,
  "pos 3": ROLE.offlane,
  "pos 4": ROLE.support,
  "pos 5": ROLE.support,
};

export interface BuilderOptions {
  coreThreshold: number;
  situationalFloor: number;
  maxSituational: number;
  neutralsPerTier: number;
  lateStaples: boolean;
  mmr: string;
}
export const defaultOptions: BuilderOptions = {
  coreThreshold: 0.5,
  situationalFloor: 0.15,
  maxSituational: 8,
  neutralsPerTier: 2,
  lateStaples: true,
  mmr: "10,000+",
};

interface PoolEntry {
  name: string;
  pr: number;
  winRate: number;
  avgMinute: number;
}

const winRate = (b: D2PTBuild) =>
  b.win_rate ?? (b.num_matches ? (b.num_wins ?? 0) / b.num_matches : 0);

// Plausible unix-timestamp-like id, unique per hero+position+slot.
function stableId(heroId: number, position: string, slot: number): number {
  return 1_600_000_000 + heroId * 1000 + Number(position.split(" ")[1]) * 100 + slot;
}

export function buildGuide(
  c: Constants,
  build: D2PTBuild,
  slot: number,
  patch: string,
  opt: BuilderOptions = defaultOptions,
): Guide {
  const bd = build.build_data;
  const heroName = c.hero(build.hero_id).localized_name;
  const posLabel = POSITION_LABELS[build.position] ?? build.position;
  const notes: Notes = { main: "", alt: "", talents: [] };
  const title = `${heroName} ${posLabel} · Pos ${build.position.split(" ")[1]} · ${pct(winRate(build))} WR`;

  const g: Guide = {
    hero: c.heroShortName(build.hero_id),
    title,
    overview: "",
    role: ROLE_FOR[build.position] ?? "",
    gameplayVersion: patch,
    itemCategories: [],
    abilityOrder: new Map(),
    itemTooltips: new Map(),
    abilityTooltips: new Map(),
    id: stableId(build.hero_id, build.position, slot),
  };

  addItems(c, g, bd, build.hero_id, opt);
  addNeutrals(c, g, bd, opt);
  addAbilities(c, g, bd, notes);

  g.overview = [
    title,
    `SOURCE: Dota2ProTracker — most played build in ${opt.mmr} MMR pubs, last 8 days. ${build.num_matches ?? "?"} matches · ${pct(winRate(build))} win rate.`,
    "",
    "HOW TO READ",
    "- Starting Items and Early / Mid / Late Game are CORE items: bought in 50%+ of games, in purchase order.",
    "- Categories ending in 'Situational' are conditional. Hover an item to see what it does and when to buy it.",
    "",
    "SKILL ORDER",
    notes.main,
    notes.alt,
    HERO_OVERVIEW[g.hero] ?? "",
    "",
    "TALENTS (the pick most players take, and the other option)",
    ...notes.talents,
    ...(recentChangeLines(g.hero, patch).length ? ["", ...recentChangeLines(g.hero, patch)] : []),
    build.updated_at ? `\nData updated: ${build.updated_at.slice(0, 10)}` : "",
  ].join("\n");
  return g;
}

function itemName(c: Constants, id: number) {
  return c.itemName(id);
}

function addItems(c: Constants, g: Guide, bd: any, heroId: number, opt: BuilderOptions) {
  const starting = startingInventory(c, bd);
  if (starting.length) g.itemCategories.push({ title: CAT_STARTING, items: starting });
  for (const e of bd.starting_items ?? []) {
    const n = itemName(c, e.raw_item_id);
    if (n && starting.includes(n))
      g.itemTooltips.set(n, itemTooltip(c, g.hero, n, "STARTING", e.pr >= 0.005 ? `in ${pct(e.pr)} of starting inventories` : "standard start"));
  }

  const pool = progressionPool(c, bd);
  const phases: [string, (m: number) => boolean][] = [
    [`Early Game (0-${EARLY_END} min)`, (m) => m < EARLY_END],
    [`Mid Game (${EARLY_END}-${MID_END} min)`, (m) => m >= EARLY_END && m < MID_END],
    [`Late Game (${MID_END}+ min)`, (m) => m >= MID_END],
  ];
  for (const [label, inPhase] of phases) {
    const entries = pool.filter((e) => inPhase(e.avgMinute));
    const core = entries.filter((e) => e.pr >= opt.coreThreshold).sort((a, b) => a.avgMinute - b.avgMinute);
    const sit = entries
      .filter((e) => e.pr >= opt.situationalFloor && e.pr < opt.coreThreshold)
      .sort((a, b) => b.pr - a.pr)
      .slice(0, opt.maxSituational);
    if (core.length) g.itemCategories.push({ title: label, items: core.map((e) => e.name) });
    if (sit.length)
      g.itemCategories.push({ title: `${label.split(" (")[0]} — Situational`, items: sit.map((e) => e.name) });
    for (const e of core) g.itemTooltips.set(e.name, itemTooltip(c, g.hero, e.name, "CORE", statLine(e)));
    for (const e of sit) g.itemTooltips.set(e.name, itemTooltip(c, g.hero, e.name, "SITUATIONAL", statLine(e)));
  }

  for (const n of starting) if (!g.itemTooltips.has(n)) g.itemTooltips.set(n, itemTooltip(c, g.hero, n, "STARTING", "standard start"));
  ensureBoots(c, g, pool);
  if (opt.lateStaples) addLateStaples(c, g, pool, heroId);
}

function startingInventory(c: Constants, bd: any): string[] {
  const inv = bd.starting_items_new ?? [];
  const names: (string | undefined)[] = inv.length
    ? (inv[0][0] as number[]).map((i) => itemName(c, i))
    : (bd.starting_items ?? []).filter((e: any) => (e.pr ?? 0) >= 0.4).map((e: any) => itemName(c, e.raw_item_id));
  return names.filter((n): n is string => !!n);
}

function progressionPool(c: Constants, bd: any): PoolEntry[] {
  const merged = new Map<number, any>();
  for (const key of ["anchor_items", "anchor_items2", "items_mid_late"])
    for (const e of bd[key] ?? []) {
      const cur = merged.get(e.raw_item_id);
      if (!cur || (e.count ?? 0) > (cur.count ?? 0)) merged.set(e.raw_item_id, e);
    }
  const pool: PoolEntry[] = [];
  for (const [id, e] of merged) {
    const name = itemName(c, id);
    if (!name || e.avg_minute == null) continue;
    pool.push({ name, pr: e.pr ?? 0, winRate: e.win_rate ?? 0, avgMinute: e.avg_minute });
  }
  return pool;
}

const BOOTS = new Set([
  "item_boots", "item_power_treads", "item_phase_boots", "item_arcane_boots", "item_tranquil_boots",
  "item_guardian_greaves", "item_boots_of_bearing", "item_travel_boots", "item_travel_boots_2", "item_wraith_pact",
]);

function ensureBoots(c: Constants, g: Guide, pool: PoolEntry[]) {
  if (g.itemCategories.some((cat) => cat.items.some((i) => BOOTS.has(i)))) return;
  const ranked = pool.filter((e) => BOOTS.has(e.name)).sort((a, b) => b.pr - a.pr).slice(0, 2);
  const items = ranked.map((e) => e.name);
  for (const e of ranked) g.itemTooltips.set(e.name, itemTooltip(c, g.hero, e.name, "BOOTS", `usually skipped · ${statLine(e)}`));
  if (!items.length) {
    items.push("item_boots");
    g.itemTooltips.set("item_boots", itemTooltip(c, g.hero, "item_boots", "BOOTS", "rarely bought on this build"));
  }
  g.itemCategories.splice(g.itemCategories[0]?.title === CAT_STARTING ? 1 : 0, 0, {
    title: "Boots (usually skipped)",
    items,
  });
}

function addLateStaples(c: Constants, g: Guide, pool: PoolEntry[], heroId: number) {
  const byName = new Map(pool.map((e) => [e.name, e]));
  const wanted = new Set(Object.values(SUPER_BLINKS).filter((b) => byName.has(b)));
  const attr = c.primaryAttr(heroId);
  if (attr in SUPER_BLINKS) wanted.add(SUPER_BLINKS[attr]);
  else {
    wanted.add(SUPER_BLINKS.str);
    wanted.add(SUPER_BLINKS.agi);
  }
  if (c.isMelee(heroId)) wanted.add(SUPER_BLINKS.str);
  const present = new Set(g.itemCategories.flatMap((cat) => cat.items));
  const items: string[] = [];
  for (const name of [
    "item_black_king_bar", "item_aghanims_shard",
    ...Object.values(SUPER_BLINKS).filter((b) => wanted.has(b)),
    "item_ultimate_scepter_2", "item_moon_shard",
  ]) {
    if (present.has(name)) continue;
    items.push(name);
    const e = byName.get(name);
    g.itemTooltips.set(name, itemTooltip(c, g.hero, name, "STAPLE", e ? statLine(e) : "super-late pickup, rarely reached in pubs"));
  }
  if (items.length) g.itemCategories.push({ title: "Super Late & Turbo", items });
}

function addNeutrals(c: Constants, g: Guide, bd: any, opt: BuilderOptions) {
  const tiers = bd.neutral_stats ?? {};
  const items: string[] = [];
  for (const tier of Object.keys(tiers).sort((a, b) => +a - +b)) {
    const ranked = Object.entries<any>(tiers[tier]).sort((a, b) => (b[1].count ?? 0) - (a[1].count ?? 0));
    for (const [id, e] of ranked.slice(0, opt.neutralsPerTier)) {
      const name = e.shortName ? `item_${e.shortName}` : itemName(c, +id);
      if (!name) continue;
      items.push(name);
      g.itemTooltips.set(name, itemTooltip(c, g.hero, name, "NEUTRAL", `Tier ${+tier + 1} · ${pct(e.pick_rate)} picked · ${pct(e.win_rate)} WR`));
    }
  }
  if (items.length) g.itemCategories.push({ title: "Top Neutral Items", items } satisfies ItemCategory);
}

function addAbilities(c: Constants, g: Guide, bd: any, notes: Notes) {
  const orders: [number[], any][] = bd.abilities_new ?? [];
  if (!orders.length) return;
  const names = new Map<number, string>((bd.abilities ?? []).filter((a: any) => a.name).map((a: any) => [a.ability_id, a.name]));
  const nameOf = (id: number) => names.get(id) ?? c.abilityName(id);

  const [prefix] = orders[0];
  const points = new Map<number, number>();
  const firstSeen = new Map<number, number>();
  prefix.forEach((aid, i) => {
    const level = ABILITY_LEVELS[i];
    if (level === undefined) return;
    const n = nameOf(aid);
    if (n) g.abilityOrder.set(level, n);
    points.set(aid, (points.get(aid) ?? 0) + 1);
    if (!firstSeen.has(aid)) firstSeen.set(aid, level);
  });

  let ult: number | undefined = prefix[5];
  if (ult !== undefined && (points.get(ult) ?? 0) > 3) ult = undefined;

  const priority = [...points.keys()].sort((a, b) => points.get(b)! - points.get(a)! || firstSeen.get(a)! - firstSeen.get(b)!);
  for (const a of bd.abilities ?? [])
    if (a.ability_id != null && !points.has(a.ability_id) && !a.isTalent && !a.isInnate) {
      priority.push(a.ability_id);
      points.set(a.ability_id, 0);
    }

  for (const level of ABILITY_LEVELS.filter((l) => !g.abilityOrder.has(l))) {
    let pick: number | undefined;
    if (ult !== undefined) {
      const have = points.get(ult) ?? 0;
      if ((have === 1 && level >= 12) || (have === 2 && level >= 18)) pick = ult;
    }
    pick ??= priority.find((a) => a !== ult && (points.get(a) ?? 0) < 4);
    if (pick === undefined) continue;
    const n = nameOf(pick);
    if (n) g.abilityOrder.set(level, n);
    points.set(pick, (points.get(pick) ?? 0) + 1);
  }

  const display = (internal: string) => c.abilityDisplay(internal);
  const levelsOf = new Map<string, number[]>();
  for (const [lvl, ab] of [...g.abilityOrder].sort((a, b) => a[0] - b[0]))
    if (ABILITY_LEVELS.includes(lvl)) levelsOf.set(ab, [...(levelsOf.get(ab) ?? []), lvl]);
  for (const [ab, lvls] of levelsOf)
    g.abilityTooltips.set(ab, abilityTooltip(c, ab, `ABILITY · skill it at levels ${lvls.join(", ")}`));

  notes.main = ABILITY_LEVELS.filter((l) => g.abilityOrder.has(l))
    .map((l) => `${l}. ${display(g.abilityOrder.get(l)!)}`)
    .join(" | ");

  addTalents(g, bd, notes);

  if (orders.length > 1) {
    const [alt, stats] = orders[1];
    const altNames = alt.map((a) => display(nameOf(a) ?? ""));
    const mainNames = prefix.map((a) => display(nameOf(a) ?? ""));
    const i = altNames.findIndex((n, k) => n !== mainNames[k]);
    const diverge =
      i < 0
        ? "It follows the same opening as the main order."
        : `It matches the main order until level ${ABILITY_LEVELS[i]}, where it takes ${altNames[i]} instead of ${mainNames[i]}.`;
    notes.alt = `ALTERNATIVE ORDER (${pct(stats?.pr)} of games, ${pct(stats?.win_rate)} WR): ${altNames.join(" | ")}. ${diverge} Follow the main order by default; switch if the matchup or lane makes the alternative point more useful.`;
  }
}

function addTalents(g: Guide, bd: any, notes: Notes) {
  for (const tier of bd.talents ?? []) {
    if (!TALENT_LEVELS.includes(tier.lvl)) continue;
    const { left, right } = tier;
    if (!left && !right) continue;
    let chosen = left ?? right;
    let other = left && right ? right : undefined;
    if (left && right) {
      const pickRight = tier.choice === "rt" || (tier.choice !== "lt" && (right.pick_rate ?? 0) > (left.pick_rate ?? 0));
      [chosen, other] = pickRight ? [right, left] : [left, right];
    }
    g.abilityOrder.set(tier.lvl, chosen.name);
    const alt = other ? `${other.displayName ?? "?"} (${pct(other.pick_rate)} picked, ${pct(other.win_rate)} WR)` : "none";
    g.abilityTooltips.set(
      chosen.name,
      `TALENT · level ${tier.lvl} · ${pct(chosen.pick_rate)} picked · ${pct(chosen.win_rate)} WR\n\nWHAT IT DOES\n${chosen.displayName ?? chosen.name}\n\nOTHER OPTION\n${alt}`,
    );
    notes.talents.push(`Level ${tier.lvl}: ${chosen.displayName ?? chosen.name} — ${pct(chosen.pick_rate)} picked, ${pct(chosen.win_rate)} WR. Other option: ${alt}`);
  }
}
