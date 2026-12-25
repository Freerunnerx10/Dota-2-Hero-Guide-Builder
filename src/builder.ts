import type { Constants } from "./constants.js";
import { fitGold, STARTING_GOLD } from "./starting-kit.js";
import { CAT_STARTING, ROLE, type Guide, type ItemCategory } from "./guide.js";
import { HERO_OVERVIEW } from "./ability-notes.js";
import { recentChangeLines } from "./patch-notes.js";
import { abilityTooltip, itemName, itemReason, itemTooltip, MIN_WR_GAMES, pct, statLine, wrPart } from "./describe.js";
import { HERO_NOTES, ROLE_NOTES } from "./hero-notes.js";
import { HERO_ITEM_NOTES } from "./item-pairs.js";
import { fitsHero, ITEM_FIT, ROLE_ITEMS } from "./role-items.js";
import { buildItemFilter } from "./stats/collect.js";
import { bar, DEFAULT_BUFFERS, type Buffers, type PreviousGuide } from "./stability.js";
import { INVOKER_RECIPES, invokerOverview, ORB_NAME, spellsUsing, type Orb } from "./invoker.js";
import { fitOverview, fitTooltip, type OverviewBlock } from "./limits.js";
import { counterItemsFor, gameValue, itemEffects, KIND_COUNTERS, onlyStats } from "./item-effects.js";
import { ABILITY_COUNTERS as ALL_ABILITY_COUNTERS, HERO_TAGS as ALL_HERO_TAGS, ITEM_COUNTERED_BY, ITEM_COUNTERS, TAG_ANSWERS, TAG_LABEL, type CounterHow } from "./counters.js";
import { enhancementOptions } from "./stats/aggregate.js";
import { contextFor } from "./stats/collect.js";
import type { BuildStats, ItemStat } from "./stats/types.js";

interface Notes {
  main: string;
  alt: string;
  talents: string[];
}

/**
 * Levels the guide gives a skill point to. Since 7.40 talents have their own talent points, so every level from 1
 * gives a skill point: the 3 basics are maxed by 14 and the ultimate takes 6, 12 and 18 (15 to 17 and 19 to 22 get the
 * Attribute Bonus, see addAttributeBonus). The old layout skipped 10 and 15 for talents, so the game had nothing to
 * highlight for the skill point at those levels (owner's report, 22/12/2026).
 */
const ABILITY_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18];
const TALENT_LEVELS = [10, 15, 20, 25];
/**
 * Where a talent tier goes in AbilityOrder: keys 27 to 30 for the level 10/15/20/25 tiers, out of the way of the
 * skill points (the layout other guide tools write since 7.40; e.g. darvels/metagrid's ValveGuideSerializer).
 */
export const talentKey = (tier: number) => 27 + TALENT_LEVELS.indexOf(tier);
/** The talent tier (10/15/20/25) an AbilityOrder key holds, for both the new (27-30) and the old (10/15/...) layout. */
export const talentTierOf = (key: number) => (key >= 27 && key <= 30 ? TALENT_LEVELS[key - 27] : TALENT_LEVELS.includes(key) ? key : undefined);
/** The talent an installed guide picked for a tier, whichever layout it was written in. */
const previousTalent = (prev: Map<number, string> | undefined, tier: number) =>
  prev?.get(talentKey(tier)) ?? (isTalent(prev?.get(tier)) ? prev!.get(tier) : undefined);
/** The Attribute Bonus (+2 all attributes): an ordinary skill point since 7.40, not a talent. */
export const ATTRIBUTE_BONUS = "special_bonus_attributes";
/** A talent (special_bonus_*), not the Attribute Bonus. */
export const isTalent = (name?: string) => !!name && name.startsWith("special_bonus") && name !== ATTRIBUTE_BONUS;
/** Skill points the abilities can't take go to the Attribute Bonus: 7 levels, all taken by level 22 (Valve's 7.40 notes). */
const ATTRIBUTE_LEVELS = 7;
const LAST_SKILL_LEVEL = 22;
const EARLY_END = 12;
const MID_END = 35;
const SUPER_BLINKS: Record<string, string> = {
  str: "item_overwhelming_blink",
  agi: "item_swift_blink",
  int: "item_arcane_blink",
};
/**
 * Counter data limited to abilities the hero still has in the current game data, so a guide never names an ability
 * a patch removed or renamed (and never claims a removed Aghanim's upgrade). scripts/check-notes.ts reports what was
 * dropped so the data can be fixed. Set once per loaded game data by liveData(c).
 */
let HERO_TAGS: typeof ALL_HERO_TAGS = ALL_HERO_TAGS;
let ABILITY_COUNTERS: typeof ALL_ABILITY_COUNTERS = ALL_ABILITY_COUNTERS;
let liveFor: Constants | undefined;
function liveData(c: Constants) {
  if (liveFor === c) return;
  liveFor = c;
  const ability = (hero: string, title: string) => c.heroFeed(hero)?.abilities.find((a) => a.title === title);
  const hasFeed = (hero: string) => !!c.heroFeed(hero);
  HERO_TAGS = Object.fromEntries(
    Object.entries(ALL_HERO_TAGS).map(([h, tags]) => [h, tags.filter((t) => !t.ability || !hasFeed(h) || !!ability(h, t.ability))]),
  );
  ABILITY_COUNTERS = ALL_ABILITY_COUNTERS.filter((a) => {
    if (!hasFeed(a.hero)) return true;
    const ab = ability(a.hero, a.ability);
    if (!ab) return false;
    const granted = ab.grantedByScepter ? "Scepter" : ab.grantedByShard ? "Shard" : undefined;
    if (granted) return a.needs === granted;
    return a.needs === "Scepter" ? !!ab.scepter : a.needs === "Shard" ? !!ab.shard : true;
  });
}

export const POSITION_LABELS: Record<number, string> = { 1: "Carry", 2: "Mid", 3: "Offlane", 4: "Soft Support", 5: "Hard Support" };
const ROLE_FOR: Record<number, string> = { 1: ROLE.core, 2: ROLE.core, 3: ROLE.offlane, 4: ROLE.support, 5: ROLE.support };
const SOURCE_DETAIL: Record<string, string> = {
  "STRATZ+OpenDota": "STRATZ (items, talents) and OpenDota (skill order, neutral items)",
};
const MAX_GOOD_AGAINST = 8;
const MAX_COUNTER_HEROES = 6;
const MAX_EFFECT_KINDS = 3;
const MAX_KIND_ITEMS = 5;
const MAX_KIND_HEROES = 3;

export interface BuilderOptions {
  coreThreshold: number;
  situationalFloor: number;
  maxSituational: number;
  neutralsPerTier: number;
  lateStaples: boolean;
  /** Show the COUNTERED BY section in the overview (items enemies may buy against this hero). */
  countersInOverview: boolean;
  /** Show the MATCHUPS section in the overview (strong/weak against, from the counter data). */
  matchupsInOverview: boolean;
  /** Fewer games reach the late game, so late items qualify as situational at a lower pick rate. */
  lateSituationalFloor: number;
  /** Items per role group ("Offlane Items — Laning" etc.) and in "Super Late & Turbo — Situational". */
  roleItemsPerGroup: number;
  /** What the installed guide shows now; with it, the buffers below keep items and picks from flipping daily. */
  previous?: PreviousGuide;
  /** Margins around the lines (core 50%, situational floor, role 2%, skill order, talents). */
  buffers: Buffers;
  /** Optional cap on tooltip length; trailing sections (counters first) are dropped to fit. Unset = no cap. */
  maxTooltipChars?: number;
}
export const defaultOptions: BuilderOptions = {
  coreThreshold: 0.5,
  situationalFloor: 0.15,
  maxSituational: 8,
  neutralsPerTier: 2,
  lateStaples: true,
  countersInOverview: true,
  matchupsInOverview: true,
  lateSituationalFloor: 0.08,
  roleItemsPerGroup: 6,
  buffers: DEFAULT_BUFFERS,
};
const MAX_MATCHUPS = 5;

// Plausible unix-timestamp-like id, unique per hero+position+slot.
function stableId(heroId: number, position: number, slot: number): number {
  return 1_600_000_000 + heroId * 1000 + position * 100 + slot;
}

/** "Guide and data updated: 14/10/2026 05:12 UTC" */
export function footerLine(when = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `Guide and data updated: ${p(when.getUTCDate())}/${p(when.getUTCMonth() + 1)}/${when.getUTCFullYear()} ${p(when.getUTCHours())}:${p(when.getUTCMinutes())} UTC`;
}

export function buildGuide(c: Constants, stats: BuildStats, slot: number, patch: string, opt: BuilderOptions = defaultOptions, now = new Date()): Guide {
  liveData(c);
  const heroId = stats.heroId;
  const heroName = c.hero(heroId).localized_name;
  const posLabel = POSITION_LABELS[stats.position] ?? `Pos ${stats.position}`;
  const notes: Notes = { main: "", alt: "", talents: [] };
  const title = `${heroName} ${posLabel} · Pos ${stats.position} · ${pct(stats.winRate)} WR`;

  const g: Guide = {
    hero: c.heroShortName(heroId),
    title,
    overview: "",
    role: ROLE_FOR[stats.position] ?? "",
    gameplayVersion: patch,
    itemCategories: [],
    abilityOrder: new Map(),
    itemTooltips: new Map(),
    abilityTooltips: new Map(),
    id: stableId(heroId, stats.position, slot),
  };

  addItems(c, g, stats, opt);
  const neutralLines = addNeutrals(c, g, stats, opt);
  addAbilities(c, g, stats, notes, opt);
  addNoteTooltips(c, g);
  addCounterTooltips(c, g);
  const invokerLines = g.hero === "invoker" ? addInvoker(c, g, stats) : [];

  const source = stats.skillOrders[0]?.fromStratz && stats.sources.includes("STRATZ")
    ? "STRATZ (items, talents, skill order) and OpenDota (neutral items)"
    : SOURCE_DETAIL[stats.sources.join("+")] ?? stats.sources.join(" and ");
  const section = (heading: string, lines: string[]) => (lines.length ? ["", heading, ...lines] : []);
  // Priority: Infinity = never dropped; otherwise lower numbers are dropped first if the overview is over Steam's limit.
  const blocks: OverviewBlock[] = [
    { name: "header", priority: Infinity, lines: [
      title,
      `SOURCE: ${source} — most played build in ${stats.bracketLabel} pubs, last ${stats.windowDays} days. ${stats.matches} matches · ${pct(stats.winRate)} win rate.`,
    ] },
    { name: "how to read", priority: 4, lines: [
      "",
      "HOW TO READ",
      `- Starting Items: the most common opening that fits your ${STARTING_GOLD} starting gold.`,
      ...(g.itemCategories.some((cat) => cat.title === CAT_STARTING_ALT) ? ["- 'Alternative Start' is a different opening: buy it instead of the Starting Items, not as well."] : []),
      "- Early / Mid / Late Game are CORE items: bought in 50%+ of games, in purchase order. When no item reaches that at a stage, it shows the most-bought ones instead. Late Game and Super Late numbers count only games that last past 35 minutes.",
      "- Categories ending in 'Situational' are conditional. Hover an item to see what it does and when to buy it.",
      `- '${ROLE_ITEMS[stats.position]?.name ?? "Role"} Items — Laning' are common lane picks for this position, and Losing Lane is what to buy if the lane goes badly. Mid Game — Situational ends with this position's common mid game picks: choose by matchup.`,
      ...(c.neutrals.some((t) => t.pools?.length) ? ["- Neutral Tier groups: the game offers one item from each of its 4 item groups, and your options are fixed when the game starts: see them in the shop's Neutrals tab. Each tier has three rows: Best (the 4 items players pick most), Other Items (the rest, in order, for when none of the best is offered to you) and Enchantment (best first; hover it for why). Take the highest-listed item you're offered."] : []),
    ] },
    { name: "build plan", priority: 9, lines: section("BUILD PLAN (the core items, in order)", buildPlanLines(c, g, stats)) },
    { name: "your job", priority: 9, lines: section(`YOUR JOB (Pos ${stats.position} ${posLabel})`, (ROLE_NOTES[stats.position] ?? []).map((l) => `- ${l}`)) },
    { name: "playstyle", priority: 10, lines: section("PLAYSTYLE", heroNoteLines(g.hero, "playstyle")) },
    { name: "laning", priority: 8, lines: section("LANING", heroNoteLines(g.hero, "laning")) },
    { name: "item notes", priority: 6, lines: section("ITEMS", heroNoteLines(g.hero, "item")) },
    { name: "skill order", priority: Infinity, lines: [
      "",
      "SKILL ORDER",
      notes.main || "Not enough recent games to call a skill order yet.",
      ...(notes.alt ? [notes.alt] : []),
      ...(HERO_OVERVIEW[g.hero] ? [HERO_OVERVIEW[g.hero]] : []),
    ] },
    { name: "innate", priority: 8, lines: section("INNATE (every hero has one; no skill point needed)", innateLines(c, g)) },
    { name: "invoker", priority: 8, lines: section("INVOKER: BUILD AND SPELLS", invokerLines) },
    { name: "spirit bear", priority: 8, lines: g.hero === "lone_druid" ? section("SPIRIT BEAR", bearOverview(c)) : [] },
    { name: "lane", priority: 7, lines: section(`LANE (Pos ${stats.position}, ${stats.bracketLabel})`, laneLines(c, stats)) },
    { name: "trend", priority: 4, lines: section(`WIN RATE THIS PATCH (Pos ${stats.position}, all ranks)`, trendLines(stats)) },
    { name: "game length", priority: 7, lines: section("GAME LENGTH (win rate of this hero, all positions)", gameLengthLines(stats)) },
    { name: "targets", priority: 7, lines: section("TARGETS (what players of this hero in this role reach: a typical game / a good game)", targetLines(stats)) },
    { name: "talents", priority: 7, lines: section("TALENTS (the pick most players take, and the other option)", notes.talents) },
    { name: "neutral items", priority: 5, lines: section("NEUTRAL ITEMS (per tier: trinket + enhancement)", neutralLines) },
    { name: "countered by", priority: 3, lines: opt.countersInOverview ? section("COUNTERED BY (items enemies may buy against you)", counteredBy(c, g.hero)) : [] },
    { name: "matchups", priority: 2, lines: !opt.matchupsInOverview ? [] : stats.matchups?.best.length || stats.matchups?.worst.length
      ? section("MATCHUPS (win rates)", winRateMatchupLines(c, g.hero, stats.matchups!, stats.matchupsBracket ?? stats.bracketLabel))
      : section("MATCHUPS (from what each hero's skills do, not win rates)", matchupLines(c, g.hero)) },
    { name: "recent changes", priority: 1, lines: recentChangeLines(c, g.hero, patch).length ? ["", ...recentChangeLines(c, g.hero, patch)] : [] },
    { name: "footer", priority: Infinity, lines: ["", footerLine(now)] },
  ];
  const fitted = fitOverview(blocks);
  g.overview = fitted.text;
  g.dropped = fitted.dropped;
  if (opt.maxTooltipChars) {
    for (const m of [g.itemTooltips, g.abilityTooltips]) for (const [k, v] of m) m.set(k, fitTooltip(v, opt.maxTooltipChars));
  }
  return g;
}

/**
 * The core build in plain words: the laning items, then each mid and late core item with roughly when it's bought
 * and why, then where to look next. Lone Druid has his own Spirit Bear section instead.
 */
export function buildPlanLines(c: Constants, g: Guide, stats: BuildStats): string[] {
  if (g.hero === "lone_druid") return [];
  const name = (i: string) => c.item(i)?.dname ?? i.replace(/^item_/, "").replace(/_/g, " ");
  const minute = new Map(stats.items.map((e) => [e.item, e.avgMinute]));
  const core = (phase: string) => g.itemCategories.find((cat) => CORE_TITLE.test(cat.title) && cat.title.startsWith(phase))?.items ?? [];
  const note = (i: string) => (HERO_NOTES[g.hero] ?? []).find((n) => n.section === "item" && n.ref === i.replace(/^item_/, ""))?.text;
  const step = (i: string) => {
    const m = minute.get(i);
    const why = itemReason(c, g.hero, i, note(i));
    return `${name(i)}${m != null ? ` (about ${Math.round(m)} min)` : ""}${why ? `: ${why}` : ""}`;
  };
  const early = core("Early Game");
  const later = [...core("Mid Game"), ...core("Late Game")];
  if (!early.length && !later.length) return [];
  const lines = early.length ? [`- In lane: ${early.map(name).join(", ")}.`] : [];
  later.forEach((i, k) => lines.push(`- ${k ? "Then" : "Next"}: ${step(i)}`));
  const sit = g.itemCategories.find((cat) => /^(Mid|Late) Game — Situational/.test(cat.title));
  if (sit) lines.push(`- After that: pick from '${sit.title}' by what the game needs (hover an item for when to buy it).`);
  return lines;
}

function heroNoteLines(hero: string, section: string): string[] {
  return (HERO_NOTES[hero] ?? []).filter((n) => n.section === section && !n.ref).map((n) => `- ${n.text}`);
}

interface MatchEdge { answer: string; target: string; weight: number }

/** How decisive an answer is: hard counters (true sight vs invisibility, Break vs passives) rank above general ones. */
const HOW_WEIGHT: Partial<Record<CounterHow, number>> = {
  true_sight: 3, kills_illusions: 3, break: 2.5, heal_cut: 2.5, true_strike: 2.5, dispel_enemy: 2, spell_reflect: 2,
  hex: 2, silence: 1.5, root: 1.5, leash: 1.5, stun: 1.5, debuff_immune: 1.5, dispel_ally: 1.5, dispel_self: 1.5,
};
const TAG_WEIGHT: Partial<Record<keyof typeof TAG_ANSWERS, number>> = {
  invisibility: 2, illusions: 2, heavy_healing: 2, evasion: 2, strong_passive: 2, channeling: 1.5, mobility: 1.5, big_disable: 1.5,
};

/** Every way one hero's skills answer another's: attacker's ability vs the defender's tagged ability or trait. */
function edges(attacker: string, defender: string): MatchEdge[] {
  const out: MatchEdge[] = [];
  for (const a of ABILITY_COUNTERS.filter((x) => x.hero === attacker))
    for (const t of HERO_TAGS[defender] ?? [])
      if (TAG_ANSWERS[t.tag].includes(a.how)) {
        const answer = `${a.ability}${a.needs ? ` (with Aghanim's ${a.needs})` : ""}`;
        const target = t.ability ?? TAG_LABEL[t.tag];
        const weight = (HOW_WEIGHT[a.how] ?? 1) * (TAG_WEIGHT[t.tag] ?? 1) * (t.ability ? 1 : 0.5) * (a.needs ? 0.5 : 1);
        const same = out.find((e) => e.answer === answer && e.target === target);
        if (same) same.weight = Math.max(same.weight, weight);
        else out.push({ answer, target, weight });
      }
  return out;
}

/** "your Smoke Screen answers their physical damage and Blink" — up to two of the strongest answers. */
function describe(e: MatchEdge[], who: "your" | "their"): string {
  const byAnswer = new Map<string, MatchEdge[]>();
  for (const x of [...e].sort((a, b) => b.weight - a.weight)) byAnswer.set(x.answer, [...(byAnswer.get(x.answer) ?? []), x]);
  const other = who === "your" ? "their" : "your";
  return [...byAnswer]
    .slice(0, 2)
    .map(([answer, xs]) => `${who} ${answer} answers ${other} ${xs.slice(0, 2).map((x) => x.target).join(" and ")}`)
    .join("; ");
}

/** Heroes this hero is strong / weak against, from the counter data (skills only, not items or win rates). */
export function matchups(c: Constants, hero: string): { strong: string[]; weak: string[] } {
  liveData(c);
  const others = Object.keys(HERO_TAGS).filter((h) => h !== hero);
  const rank = (pairs: [string, MatchEdge[]][], who: "your" | "their") =>
    pairs
      .filter(([, e]) => e.length)
      .map(([h, e]) => {
        const best = new Map<string, number>(); // strongest answer to each of the defender's targets
        for (const x of e) best.set(x.target, Math.max(best.get(x.target) ?? 0, x.weight));
        return { h, e, score: [...best.values()].reduce((n, w) => n + w, 0) };
      })
      .sort((a, b) => b.score - a.score || heroTitle(c, a.h).localeCompare(heroTitle(c, b.h)))
      .slice(0, MAX_MATCHUPS)
      .map(({ h, e }) => `- ${heroTitle(c, h)}: ${describe(e, who)}`);
  return {
    strong: rank(others.map((h) => [h, edges(hero, h)]), "your"),
    weak: rank(others.map((h) => [h, edges(h, hero)]), "their"),
  };
}

/** MATCHUPS from STRATZ win rates, with the skill reason (from the counter data) where there is one. */
function winRateMatchupLines(c: Constants, hero: string, all: NonNullable<BuildStats["matchups"]>, bracket: string): string[] {
  liveData(c);
  // A hero newer than the game data on this PC (STRATZ already lists Bex) is left out rather than crashing the run.
  const known = <T extends { heroId: number }>(list: T[] | undefined) => list?.filter((x) => !!c.hero(x.heroId));
  const m = { ...all, best: known(all.best)!, worst: known(all.worst)!, allies: known(all.allies) };
  const line = (x: (typeof m.best)[number], strong: boolean) => {
    const other = c.heroShortName(x.heroId);
    const e = strong ? edges(hero, other) : edges(other, hero);
    return `- ${heroTitle(c, other)}: ${pct(x.winRate)} WR in ${x.games} matches${e.length ? `; ${describe(e, strong ? "your" : "their")}` : ""}`;
  };
  return [
    `Your win rate against each hero in ${bracket} games, all positions. Where a skill explains it, the reason follows.`,
    "Strong against:",
    ...(m.best.length ? m.best.map((x) => line(x, true)) : ["- No hero stands out."]),
    "Weak against:",
    ...(m.worst.length ? m.worst.map((x) => line(x, false)) : ["- No hero stands out."]),
    ...(m.allies?.length ? ["Good with (on your team):", ...m.allies.map((x) => `- ${heroTitle(c, c.heroShortName(x.heroId))}: ${pct(x.winRate)} WR in ${x.games} matches together`)] : []),
  ];
}

function matchupLines(c: Constants, hero: string): string[] {
  const { strong, weak } = matchups(c, hero);
  return [
    "'X answers Y' means that skill stops, reveals or weakens it.",
    "Strong against:",
    ...(strong.length ? strong : ["- No clear edge from your skills alone; items decide these matchups."]),
    "Weak against:",
    ...(weak.length ? weak : ["- No hero's skills directly answer yours; watch for the items in COUNTERED BY."]),
  ];
}

/** "- Cloak and Dagger (invisibility): Dust of Appearance, Sentry Ward, Gem of True Sight" */
export function counteredBy(c: Constants, hero: string): string[] {
  liveData(c);
  const tags = HERO_TAGS[hero] ?? [];
  const lines: string[] = [];
  for (const tag of [...new Set(tags.map((t) => t.tag))]) {
    const items = [...new Set(ITEM_COUNTERS.filter((x) => x.tag === tag).map((x) => c.item(x.item)?.dname ?? x.item))];
    if (!items.length) continue;
    const abilities = tags.filter((t) => t.tag === tag && t.ability).map((t) => t.ability);
    const what = abilities.length ? `${abilities.join(", ")} (${TAG_LABEL[tag]})` : TAG_LABEL[tag].replace(/^./, (x) => x.toUpperCase());
    lines.push(`- ${what}: ${items.join(", ")}`);
  }
  return lines;
}

/** GOOD AGAINST section for an item tooltip: the heroes whose tags this item answers. */
export function goodAgainst(c: Constants, item: string, ownHero: string): string {
  liveData(c);
  const lines: string[] = [];
  for (const counter of ITEM_COUNTERS.filter((x) => x.item === item)) {
    const heroes = Object.entries(HERO_TAGS)
      .filter(([h, tags]) => h !== ownHero && tags.some((t) => t.tag === counter.tag))
      .map(([h]) => c.heroFeed(h)?.title ?? h)
      .sort();
    if (!heroes.length) continue;
    const more = heroes.length - MAX_GOOD_AGAINST;
    lines.push(`- ${TAG_LABEL[counter.tag].replace(/^./, (x) => x.toUpperCase())}: ${heroes.slice(0, MAX_GOOD_AGAINST).join(", ")}${more > 0 ? ` and ${more} more` : ""}. ${counter.reason}`);
  }
  return lines.length ? `GOOD AGAINST\n${lines.join("\n")}` : "";
}

const cap = (s: string) => s.replace(/^./, (x) => x.toUpperCase());
const heroTitle = (c: Constants, h: string) => c.heroFeed(h)?.title ?? h;
function listMore(names: string[], max: number): string {
  const more = names.length - max;
  return `${names.slice(0, max).join(", ")}${more > 0 ? ` and ${more} more` : ""}`;
}

/** "Zeus (Lightning Bolt), Pudge (Rot, Aghanim's Scepter)" for hero abilities of these kinds. */
function counterAbilities(c: Constants, how: CounterHow[], ownHero: string): string[] {
  const byHero = new Map<string, string[]>();
  for (const a of ABILITY_COUNTERS) {
    if (!how.includes(a.how) || a.hero === ownHero) continue;
    const label = `${a.ability}${a.needs ? ` with Aghanim's ${a.needs}` : ""}`;
    const list = byHero.get(a.hero) ?? byHero.set(a.hero, []).get(a.hero)!;
    if (!list.includes(label)) list.push(label);
  }
  return [...byHero].map(([h, abilities]) => `${heroTitle(c, h)} (${abilities.join(", ")})`);
}

/** COUNTERED BY section for one of the hero's abilities: items (with reasons) and enemy hero abilities that answer it. */
export function abilityCounteredBy(c: Constants, hero: string, abilityTitle: string): string {
  liveData(c);
  const tags = [...new Set((HERO_TAGS[hero] ?? []).filter((t) => t.ability === abilityTitle).map((t) => t.tag))];
  const lines: string[] = [];
  const seenItems = new Set<string>();
  for (const tag of tags)
    for (const x of ITEM_COUNTERS.filter((i) => i.tag === tag && !seenItems.has(i.item))) {
      seenItems.add(x.item);
      lines.push(`- ${c.item(x.item)?.dname ?? x.item}: ${x.reason}`);
    }
  const heroes = counterAbilities(c, [...new Set(tags.flatMap((t) => TAG_ANSWERS[t]))], hero);
  if (heroes.length) lines.push(`- Heroes: ${listMore(heroes, MAX_COUNTER_HEROES)}`);
  return lines.length ? `COUNTERED BY\n${lines.join("\n")}` : "";
}

/** COUNTERS section for one of the hero's abilities: which enemy heroes it answers, and why. */
export function abilityCounters(c: Constants, hero: string, abilityTitle: string): string {
  liveData(c);
  const lines: string[] = [];
  for (const a of ABILITY_COUNTERS.filter((x) => x.hero === hero && x.ability === abilityTitle)) {
    const tags = (Object.keys(TAG_ANSWERS) as (keyof typeof TAG_ANSWERS)[]).filter((t) => TAG_ANSWERS[t].includes(a.how));
    for (const tag of tags) {
      const enemies = Object.entries(HERO_TAGS)
        .filter(([h, ts]) => h !== hero && ts.some((t) => t.tag === tag))
        .map(([h]) => heroTitle(c, h))
        .sort();
      if (!enemies.length) continue;
      lines.push(`- ${cap(TAG_LABEL[tag])}: ${listMore(enemies, MAX_GOOD_AGAINST)}.${a.needs ? ` Needs Aghanim's ${a.needs}.` : ""} ${a.reason}`);
    }
  }
  return lines.length ? `COUNTERS\n${lines.join("\n")}` : "";
}

/** COUNTERED BY section for an item tooltip: the hand-written entry for the item (if any), then what answers
 *  each effect the item gives, read from its game values. Every shop item, neutral trinket and enhancement gets one. */
export function itemCounteredBy(c: Constants, item: string, ownHero: string): string {
  liveData(c);
  const inGame = (i: string) => {
    const src = c.game?.items?.[i]?.source;
    return (src === "shop" || src === "neutral") && !c.game?.items?.[i]?.obsolete;
  };
  const name = (i: string) => c.item(i)?.dname ?? i;
  const lines: string[] = [];
  const shown = new Set<string>();
  const entry = ITEM_COUNTERED_BY.find((x) => x.item === item);
  if (entry) {
    entry.items.forEach((i) => shown.add(i));
    const parts = [entry.items.length ? `Items: ${entry.items.map(name).join(", ")}` : "", counterAbilities(c, entry.how, ownHero).length ? `Heroes: ${listMore(counterAbilities(c, entry.how, ownHero), MAX_COUNTER_HEROES)}` : ""].filter(Boolean);
    lines.push(...parts.map((p) => `- ${p}`), entry.reason);
  }
  for (const kind of itemEffects(item).slice(0, MAX_EFFECT_KINDS)) {
    const k = KIND_COUNTERS[kind];
    const items = counterItemsFor(kind, inGame, (i) => c.game?.items?.[i]?.source === "neutral", (i) => c.game?.items?.[i]?.cost ?? 0).filter((i) => i !== item);
    if (items.length && items.every((i) => shown.has(i))) continue; // already covered by the hand-written entry
    items.forEach((i) => shown.add(i));
    const heroes = counterAbilities(c, k.how, ownHero);
    const what = [items.length ? items.slice(0, MAX_KIND_ITEMS).map(name).join(", ") : "", heroes.length ? `heroes: ${listMore(heroes, MAX_KIND_HEROES)}` : ""].filter(Boolean).join("; ");
    lines.push(`- ${k.label}: ${what ? `${what}. ` : ""}${k.reason}`);
  }
  if (!lines.length) lines.push(onlyStats(item) ? "No direct counter: it only gives attributes or health." : "No direct counter.");
  return `COUNTERED BY\n${lines.join("\n")}`;
}

function tip(c: Constants, g: Guide, name: string, kind: Parameters<typeof itemTooltip>[3], statText: string) {
  const key = name.replace(/^item_/, "");
  const sections = [itemTooltip(c, g.hero, name, kind, statText)];
  const heroTip = (HERO_NOTES[g.hero] ?? []).find((n) => n.section === "item" && n.ref === key);
  if (heroTip && !HERO_ITEM_NOTES[g.hero]?.[key]) sections.push(`ON ${g.hero.replace(/_/g, " ").toUpperCase()}\n${heroTip.text}`);
  const extra = goodAgainst(c, name, g.hero);
  if (extra) sections.push(extra);
  const beatenBy = itemCounteredBy(c, name, g.hero);
  if (beatenBy) sections.push(beatenBy);
  g.itemTooltips.set(name, sections.join("\n\n"));
}

/**
 * The top `n` of a list sorted best first, preferring what the installed guide already shows in this group: an
 * installed item stays while its pick rate is within `buffer` of the last item that would otherwise make the cut.
 */
export function stickyTop<T>(sorted: T[], n: number, pr: (x: T) => number, wasHere: (x: T) => boolean | undefined, buffer: number): T[] {
  const fresh = sorted.slice(0, n);
  if (sorted.length <= n || !sorted.some((x) => wasHere(x) !== undefined)) return fresh;
  const cut = pr(fresh[fresh.length - 1]) - buffer;
  const kept = sorted.filter((x) => wasHere(x) && pr(x) >= cut).slice(0, n);
  const picked = new Set([...kept, ...sorted.filter((x) => !kept.includes(x))].slice(0, n));
  return sorted.filter((x) => picked.has(x));
}

/** Core item groups: "Early Game (0-12 min)", or for Lone Druid "Spirit Bear — Early Game (0-12 min)". */
export const CORE_TITLE = /^(?:(?:Spirit Bear|Lone Druid) — )?(Early|Mid|Late) Game \(/;

/** Adds a TIMING section to a core item's tooltip: win rate when bought by its usual minute vs later. */
function addTiming(g: Guide, e: ItemStat) {
  const t = e.timing;
  const text = g.itemTooltips.get(e.item);
  if (!t || !text) return;
  const advice = t.early > t.late ? "Players who get it on time win more often (partly because winning players farm faster): farm efficiently and don't delay it for other items." : "Later buyers do as well or better: don't rush it at the cost of your laning items.";
  g.itemTooltips.set(e.item, `${text}\n\nTIMING\nBought by ${t.by} min: ${pct(t.early)} WR. Later: ${pct(t.late)} WR.\n${advice}`);
}

/**
 * Lone Druid: Lone Druid's own purchases that are really for the Spirit Bear: parts of the bear's items
 * (Maelstrom on the way to the bear's Mjollnir). Basic parts are left alone.
 */
function bearParts(c: Constants, stats: BuildStats, floor: number): Set<string> {
  const items = c.game?.items ?? {};
  const parts = new Set<string>();
  const addParts = (i: string) => {
    for (const p of items[i]?.components ?? []) if (!parts.has(p)) parts.add(p), addParts(p);
  };
  stats.items.filter((e) => e.unit === "spirit_bear" && e.pr >= floor).forEach((e) => addParts(e.item));
  const ownFinal = new Set(stats.items.filter((e) => e.unit === "hero").map((e) => e.item));
  return new Set([...ownFinal].filter((i) => parts.has(i) && (items[i]?.components?.length ?? 0) > 0));
}

/**
 * Starting items, kept steady against the installed guide: installed items stay in their installed order, an
 * installed item still bought in 30%+ of starting inventories stays, and a new item joins (at the end) from 45%.
 * The result always fits the starting gold, the new opening's items first, so a kept item can't add a second
 * opening on top (installed guides from before this check could list two).
 */
export function steadyStarting(now: string[], prev: string[] | undefined, startPr: Map<string, number>, cost: (item: string) => number = () => 0): string[] {
  if (!prev?.length) return fitGold(now, cost);
  const left = [...now];
  const out: string[] = [];
  for (const i of prev) {
    const k = left.indexOf(i);
    if (k >= 0) left.splice(k, 1), out.push(i);
    else if ((startPr.get(i) ?? 0) >= 0.3 && !now.includes(i)) out.push(i);
  }
  // A new item needs a clear 45% (5 points over the 40% line) to join an installed list.
  return fitGold([...out, ...left.filter((i) => (startPr.get(i) ?? 1) >= 0.45 || prev.includes(i))], cost, now);
}

// Not "Starting Items — …": titles with " Items — " are role groups, which other passes filter.
export const CAT_STARTING_ALT = "Alternative Start";

function addItems(c: Constants, g: Guide, stats: BuildStats, opt: BuilderOptions) {
  const cost = (i: string) => c.game?.items?.[i]?.cost ?? 0;
  const startPr = new Map(stats.startingItems.map((e) => [e.item, e.pr]));
  const starting = steadyStarting(stats.startingInventory, opt.previous?.starting, startPr, cost);
  if (starting.length) g.itemCategories.push({ title: CAT_STARTING, items: starting });
  for (const name of new Set(starting)) {
    const e = stats.startingItems.find((x) => x.item === name);
    tip(c, g, name, "STARTING", e && e.pr >= 0.005 ? `in ${pct(e.pr)} of starting inventories` : "standard start");
  }
  // A second opening players use instead of the first (Boots start vs regen start): one or the other, never both.
  const alt = fitGold(stats.startingAlt ?? [], cost);
  if (starting.length && alt.length && [...alt].sort().join() !== [...starting].sort().join()) {
    g.itemCategories.push({ title: CAT_STARTING_ALT, items: alt });
    const share = stats.startingAltShare ? ` (${pct(stats.startingAltShare)} of games)` : "";
    for (const name of new Set(alt.filter((i) => !starting.includes(i)))) {
      const e = stats.startingItems.find((x) => x.item === name);
      tip(c, g, name, "STARTING", `alternative opening${share}, instead of the Starting Items${e && e.pr >= 0.005 ? ` · in ${pct(e.pr)} of starting inventories` : ""}`);
    }
  }

  // Lone Druid: each phase gets a Spirit Bear group and a Lone Druid group, so it's clear what to buy for whom and when.
  const ld = g.hero === "lone_druid";
  const forBear = ld ? bearParts(c, stats, opt.situationalFloor) : new Set<string>();
  const isBear = (e: ItemStat) => e.unit === "spirit_bear" || forBear.has(e.item);
  const pool = lateGamesOnly(stats, stats.items.filter((e) => !isBear(e) && e.avgMinute != null));
  const bearPool = lateGamesOnly(stats, stats.items.filter((e) => isBear(e) && e.avgMinute != null));
  const owners: { prefix: string; pool: ItemStat[]; bear: boolean }[] = ld
    ? [{ prefix: "Spirit Bear — ", pool: bearPool, bear: true }, { prefix: "Lone Druid — ", pool, bear: false }]
    : [{ prefix: "", pool, bear: false }];
  const phases: [string, (m: number) => boolean][] = [
    [`Early Game (0-${EARLY_END} min)`, (m) => m < EARLY_END],
    [`Mid Game (${EARLY_END}-${MID_END} min)`, (m) => m >= EARLY_END && m < MID_END],
    [`Late Game (${MID_END}+ min)`, (m) => m >= MID_END],
  ];
  const bearTips: [ItemStat, "CORE" | "SITUATIONAL"][] = [];
  // An item whose average buy time sits within a few minutes of a phase line keeps the phase it's installed in.
  const phaseIndex = (m: number) => (m < EARLY_END ? 0 : m < MID_END ? 1 : 2);
  const installedPhase = (item: string) => {
    const t = opt.previous?.groupOf.get(item) ?? "";
    return /Early Game/.test(t) ? 0 : /Mid Game/.test(t) ? 1 : /Late Game/.test(t) ? 2 : undefined;
  };
  const phaseOf = (e: ItemStat) => {
    const now = phaseIndex(e.avgMinute!);
    const was = installedPhase(e.item);
    if (was === undefined || Math.abs(was - now) !== 1) return now;
    const line = Math.max(was, now) === 1 ? EARLY_END : MID_END;
    return Math.abs(e.avgMinute! - line) <= opt.buffers.phaseMinutes ? was : now;
  };
  for (const [pi, [phase]] of phases.entries())
  for (const owner of owners) {
    const label = owner.prefix + phase;
    const entries = owner.pool.filter((e) => phaseOf(e) === pi);
    const floor = label.startsWith("Late") ? opt.lateSituationalFloor : opt.situationalFloor;
    // With an installed guide, items keep their group unless they clearly cross the line (see stability.ts).
    const prev = opt.previous;
    const sitTitle = `${label.split(" (")[0]} — Situational`;
    // "Already shown" means shown in this group, so an item doesn't hop between groups on small changes.
    const inGroup = (item: string, title: string) => (prev ? prev.groupOf.get(item) === title : undefined);
    const coreBar = (item: string) => bar(opt.coreThreshold, opt.buffers.core, prev && prev.core.has(item));
    const sitBar = (item: string) => bar(floor, opt.buffers.situational, inGroup(item, sitTitle));
    const core = entries.filter((e) => e.pr >= coreBar(e.item)).sort((a, b) => a.avgMinute! - b.avgMinute!);
    // Late on, a cheap part (Perseverance, Kaya) is a step towards something else, not a late-game choice.
    const lateChoice = (e: ItemStat) => pi < 2 || owner.bear || !isPart(c, e.item);
    const sit = stickyTop(
      entries.filter((e) => e.pr >= sitBar(e.item) && e.pr < coreBar(e.item) && lateChoice(e)).sort((a, b) => b.pr - a.pr),
      opt.maxSituational, (e) => e.pr, (e) => inGroup(e.item, sitTitle), opt.buffers.situational,
    );
    // No core item at this stage (common for supports late on): the most-bought ones lead, so every stage has a main
    // group before its Situational one (owner's request 25/12/2026: "Late Game — Situational" with no "Late Game").
    const top = !core.length && !owner.bear ? sit.splice(0, sit.length >= 4 ? 2 : 1) : [];
    // Late Game: when the usual bar leaves the main or Situational group empty, items bought in LATE_FILL_FLOOR+ of
    // games fill it, so a long game always has a Late Game and a Late Game — Situational group.
    if (pi === 2 && !owner.bear) {
      const used = new Set([...core, ...top, ...sit].map((e) => e.item));
      const spare = entries.filter((e) => !used.has(e.item) && e.pr >= LATE_FILL_FLOOR && lateChoice(e)).sort((a, b) => b.pr - a.pr);
      if (!core.length && !top.length && spare.length) top.push(spare.shift()!);
      if (!sit.length) sit.push(...spare.slice(0, 3));
    }
    if (core.length || top.length) g.itemCategories.push({ title: label, items: [...core, ...top].map((e) => e.item) });
    if (sit.length) g.itemCategories.push({ title: sitTitle, items: sit.map((e) => e.item) });
    for (const e of top) tip(c, g, e.item, "MOST BOUGHT", `most bought at this stage (none is core) · ${statLine(e)}`);
    // Bear tooltips are written after Lone Druid's, so an item both carry keeps his tooltip plus the bear's part.
    for (const e of core) (owner.bear ? bearTips.push([e, "CORE"]) : (tip(c, g, e.item, "CORE", statLine(e)), addTiming(g, e)));
    for (const e of sit) (owner.bear ? bearTips.push([e, "SITUATIONAL"]) : tip(c, g, e.item, "SITUATIONAL", statLine(e)));
  }
  for (const [e, kind] of bearTips) bearTip(c, g, e, kind);

  addLosingLane(c, g, stats, pool);
  if (ld) addBearUntimed(c, g, stats, opt);
  ensureBoots(c, g, pool, opt);
  addRoleItems(c, g, stats, pool, opt);
  if (opt.lateStaples) addLateStaples(c, g, pool, stats.heroId, trustStats(stats, pool));
  addSuperLateSituational(c, g, stats, pool, opt);
  dropPartsOfCore(c, g);
  dropPartsOfShown(c, g, pool);
  dropOrphanBlessing(g);
  addBuildSteps(c, g, pool);
  orderGroups(g);
}

/** A part costing at least this much is a build step worth listing (Mekansm, Drum, Arcane Boots, Tranquil Boots). */
const STEP_MIN_COST = 900;

/**
 * Build steps: a listed item whose recipe needs a big part that isn't listed anywhere gets that part straight before it
 * in the same group (Guardian Greaves needs Mekansm; Boots of Bearing needs Drum of Endurance and Tranquil Boots).
 * Before, parts like these were dropped as "parts of a shown item" or never passed the bars, so the guide skipped a
 * whole item (owner's Winter Wyvern Pos 5 report, 25/12/2026). Boots of Speed is handled by ensureBoots.
 */
function addBuildSteps(c: Constants, g: Guide, pool: ItemStat[]) {
  const byName = new Map(pool.map((e) => [e.item, e]));
  const shown = () => new Set(g.itemCategories.flatMap((cat) => cat.items));
  for (const cat of g.itemCategories) {
    if (groupPhase(cat.title) < 0) continue;
    const out: string[] = [];
    for (const item of cat.items) {
      const listed = shown();
      for (const part of c.components(item)) {
        if (part.startsWith("item_recipe") || listed.has(part) || out.includes(part)) continue;
        if (!c.components(part).length || (c.game?.items?.[part]?.cost ?? 0) < STEP_MIN_COST || !c.isCurrent(part)) continue;
        out.push(part);
        const e = byName.get(part);
        tip(c, g, part, "BUILD STEP", `buy it on the way to ${itemName(c, item)}${e ? ` · ${statLine(e)}` : ""}`);
      }
      out.push(item);
    }
    cat.items = out;
  }
  // Other boots listed as options next to core boots (Tranquil Boots beside core Arcane Boots) are a swap, not a second
  // pair: say so in their tooltip.
  const boots = (i: string) => c.components(i).includes("item_boots");
  const core = g.itemCategories.find((cat) => CORE_TITLE.test(cat.title) && cat.items.some(boots))?.items.find(boots);
  if (!core) return;
  for (const cat of g.itemCategories) {
    if (CORE_TITLE.test(cat.title)) continue;
    for (const i of cat.items) {
      const t = g.itemTooltips.get(i);
      if (i !== core && boots(i) && t) g.itemTooltips.set(i, t.replace(/^([A-Z ]+ · )/, `$1instead of ${itemName(c, core)} · `));
    }
  }
}

/** Phase of an item group: 0 laning/early, 1 mid, 2 late, 3 super late; -1 for groups outside the timeline. */
function groupPhase(title: string): number {
  if (/^Neutral Tier|^Losing Lane|^Boots|^Alternative Start|^#DOTA/.test(title)) return -1;
  return /Super Late/.test(title) ? 3 : /Late Game/.test(title) ? 2 : /Mid Game/.test(title) ? 1 : /Early Game| — Laning/.test(title) ? 0 : -1;
}

/**
 * A situational item that's mostly bought on the way to another item the guide shows at the same time or later
 * (Soul Booster when Octarine Core is listed, Buckler and Ring of Basilius when Vladmir's Offering is) is dropped:
 * players buy it as a step, not as a choice of its own. "Mostly" = it isn't bought in over 1.5x as many games.
 */
function dropPartsOfShown(c: Constants, g: Guide, pool: ItemStat[]) {
  const items = c.game?.items ?? {};
  const pr = new Map(pool.map((e) => [e.item, e.pr]));
  const partsOf = (i: string, out = new Set<string>()): Set<string> => {
    for (const p of items[i]?.components ?? []) if (p && !out.has(p)) out.add(p), partsOf(p, out);
    return out;
  };
  const shown = g.itemCategories.flatMap((cat) => cat.items.map((item) => ({ item, phase: groupPhase(cat.title) }))).filter((x) => x.phase >= 0);
  const drop = new Set<string>();
  for (const cat of g.itemCategories) {
    if (!/Situational/.test(cat.title)) continue;
    const phase = groupPhase(cat.title);
    for (const i of cat.items) {
      const own = pr.get(i) ?? 0;
      if (i === "item_ultimate_scepter") continue; // Scepter is its own buy, not just a step to Blessing
      if (shown.some((w) => w.item !== i && w.phase >= phase && (pr.get(w.item) ?? 0) > 0 && own <= 1.5 * pr.get(w.item)! && partsOf(w.item).has(i))) drop.add(i);
    }
  }
  if (!drop.size) return;
  for (const cat of g.itemCategories) if (/Situational/.test(cat.title)) cat.items = cat.items.filter((i) => !drop.has(i));
  g.itemCategories = g.itemCategories.filter((cat) => cat.items.length);
  const left = new Set(g.itemCategories.flatMap((cat) => cat.items));
  for (const i of drop) if (!left.has(i)) g.itemTooltips.delete(i);
}

/**
 * Item groups in the order you need them: the opening, what to do in lane (the role's laning options, then
 * Losing Lane), then each phase's core and situational items, the super-late groups, and the neutral tiers last. The sort is stable, so Lone Druid's Spirit Bear and
 * Lone Druid groups keep their order within a phase.
 */
export function groupRank(title: string): number {
  if (title === CAT_STARTING) return 0;
  if (title === CAT_STARTING_ALT) return 1;
  if (/^Boots/.test(title)) return 2;
  if (/ Items — Laning$/.test(title)) return 3;
  if (/^Losing Lane/.test(title)) return 4;
  if (/^Neutral Tier (\d)/.test(title)) return 20 + Number(/^Neutral Tier (\d)/.exec(title)![1]);
  if (/^Super Late & Turbo — Situational/.test(title)) return 14;
  if (/^Super Late/.test(title)) return 13;
  if (/Situational \(any time\)/.test(title)) return 12;
  if (/ Items — Mid Game$/.test(title)) return 8;
  if (/Late Game/.test(title)) return 10;
  if (/Mid Game/.test(title)) return 7;
  if (/Early Game/.test(title)) return 5;
  return 15;
}

function orderGroups(g: Guide) {
  g.itemCategories = g.itemCategories.map((cat, k) => ({ cat, k })).sort((a, b) => groupRank(a.cat.title) - groupRank(b.cat.title) || a.k - b.k).map((x) => x.cat);
}

/**
 * An item that only builds into something the core build already buys (Magic Stick when Magic Wand is core) is
 * dropped from the Situational and role groups: you get it on the way, so listing it again as an option is noise.
 */
function dropPartsOfCore(c: Constants, g: Guide) {
  const items = c.game?.items ?? {};
  const parts = new Set<string>();
  const addParts = (i: string) => {
    for (const p of items[i]?.components ?? []) if (!parts.has(p)) parts.add(p), addParts(p);
  };
  for (const cat of g.itemCategories) if (CORE_TITLE.test(cat.title)) cat.items.forEach(addParts);
  if (!parts.size) return;
  for (const cat of g.itemCategories)
    if (/Situational| Items — /.test(cat.title)) cat.items = cat.items.filter((i) => !parts.has(i));
  g.itemCategories = g.itemCategories.filter((cat) => cat.items.length);
  const shown = new Set(g.itemCategories.flatMap((cat) => cat.items));
  for (const i of [...g.itemTooltips.keys()]) if (i.startsWith("item_") && !shown.has(i) && parts.has(i)) g.itemTooltips.delete(i);
}

/**
 * "Losing Lane — Regen & Survival": cheap regen and stat items to stay in a lane that's going badly. Placed right
 * after the early game groups. Items already in the core build are left out.
 */
function addLosingLane(c: Constants, g: Guide, stats: BuildStats, pool: ItemStat[]) {
  const pr = new Map(pool.map((e) => [e.item, e.pr]));
  const attr = c.primaryAttr(stats.heroId);
  const STAT: Record<string, string> = { str: "item_bracer", agi: "item_wraith_band", int: "item_null_talisman" };
  const statItem = STAT[attr] ?? Object.values(STAT).sort((a, b) => (pr.get(b) ?? 0) - (pr.get(a) ?? 0))[0];
  const usesMana = attr === "int" || stats.position >= 4;
  const core = new Set(g.itemCategories.filter((x) => CORE_TITLE.test(x.title)).flatMap((x) => x.items));
  const wand = core.has("item_magic_wand") || core.has("item_magic_stick") ? [] : ["item_magic_wand"];
  const items = ["item_flask", ...(usesMana ? ["item_clarity"] : []), "item_enchanted_mango", ...wand, statItem, "item_infused_raindrop"]
    .filter((i) => c.item(i) && !core.has(i));
  if (!items.length) return;
  const at = g.itemCategories.findIndex((x) => /^(?:.* — )?Mid Game/.test(x.title));
  g.itemCategories.splice(at < 0 ? g.itemCategories.length : at, 0, { title: "Losing Lane — Regen & Survival", items });
  for (const i of items) {
    const e = pool.find((x) => x.item === i);
    tip(c, g, i, "LOSING LANE", `buy these if your lane is going badly${e ? ` · ${statLine(e)}` : ""}`);
  }
  // Listed once: an early situational item that's also a Losing Lane item (Wraith Band, Infused Raindrop) stays here.
  for (const cat of g.itemCategories) if (/^(?:.* — )?Early Game — Situational/.test(cat.title)) cat.items = cat.items.filter((i) => !items.includes(i));
  g.itemCategories = g.itemCategories.filter((cat) => cat.items.length);
}

/** A hero buys an item "regularly" at this share of games; below it, the stats say the hero skips it. */
const ROLE_MIN_PR = 0.02;
/** Enough games and items in the stats to trust "not bought" as a real signal. */
const trustStats = (stats: BuildStats, pool: ItemStat[]) => stats.matches >= 200 && pool.length >= 10;

/**
 * Role options that suit this hero, best first.
 * - Good stats: only items this hero actually buys (>= 2% of games), by pick rate. The role list just limits which
 *   items count as options for the position, so Battle Fury shows on Sven only if Sven players really buy it.
 * - Thin stats: items that suit the hero's attribute and attack type; build-defining items (Battle Fury, Midas,
 *   Radiance...) only if the stats show them.
 * - Items the stats never record (wards, Dust, Smoke and other consumables, basic parts like Ring of Health) are
 *   always judged by attribute and attack type.
 */
function rolePicks(c: Constants, g: Guide, stats: BuildStats, pool: ItemStat[], candidates: string[], max: number, opt: BuilderOptions = defaultOptions, title?: string): string[] {
  const present = new Set(g.itemCategories.flatMap((cat) => cat.items));
  const pr = new Map(pool.map((e) => [e.item, e.pr]));
  const trusted = trustStats(stats, pool);
  const attr = c.primaryAttr(stats.heroId);
  const melee = c.isMelee(stats.heroId);
  const recorded = buildItemFilter(c);
  return candidates
    .filter((i) => !present.has(i) && c.isCurrent(i))
    .filter((i) => {
      const bought = (pr.get(i) ?? 0) >= bar(ROLE_MIN_PR, opt.buffers.role, opt.previous && opt.previous.shown.has(i));
      if (bought) return true;
      if (trusted && recorded(i)) return false; // the stats see this item and the hero rarely buys it
      return !ITEM_FIT[i]?.build && fitsHero(i, attr, melee);
    })
    .map((i, idx) => ({ i, idx, pr: pr.get(i) ?? 0 }))
    .sort((a, b) => b.pr - a.pr || a.idx - b.idx)
    .filter((x, _, all) => stickyTop(all, max, (y) => y.pr, (y) => (opt.previous && title ? opt.previous.groupOf.get(y.i) === title : undefined), opt.buffers.situational).includes(x))
    .map((x) => x.i);
}

function roleTip(c: Constants, g: Guide, item: string, role: string, pool: ItemStat[]) {
  const e = pool.find((x) => x.item === item);
  tip(c, g, item, "ROLE", e ? `${role} option · ${statLine(e)}` : `${role} option · a common pick for this role`);
}

/** A Mid Game — Situational group holds at most this many items once the role's mid game picks are added. */
const MID_SIT_MAX = 10;

/**
 * "Offlane Items — Laning": what a player in this position usually picks from in lane, by matchup. The role's mid
 * game picks go at the end of "Mid Game — Situational" rather than a group of their own, so each phase is one
 * place to look (owner's request, 29/11/2026).
 */
function addRoleItems(c: Constants, g: Guide, stats: BuildStats, pool: ItemStat[], opt: BuilderOptions) {
  const role = ROLE_ITEMS[stats.position];
  if (!role) return;
  const laning = rolePicks(c, g, stats, pool, role.laning, opt.roleItemsPerGroup, opt, `${role.name} Items — Laning`);
  if (laning.length) {
    // Wards go together: show both kinds side by side, even if one is already in the starting items.
    const WARDS = ["item_ward_observer", "item_ward_sentry"];
    const ward = laning.findIndex((i) => WARDS.includes(i));
    if (ward >= 0) for (const w of WARDS) if (!laning.includes(w)) laning.splice(ward + 1, 0, w);
    g.itemCategories.push({ title: `${role.name} Items — Laning`, items: laning });
    for (const i of laning) roleTip(c, g, i, role.name, pool);
  }
  const prefix = g.hero === "lone_druid" ? "Lone Druid — " : "";
  let sit = g.itemCategories.find((cat) => cat.title === `${prefix}Mid Game — Situational`);
  const room = Math.max(3, MID_SIT_MAX - (sit?.items.length ?? 0));
  const mid = rolePicks(c, g, stats, pool, role.mid, Math.min(opt.roleItemsPerGroup, room), opt, `${prefix}Mid Game — Situational`);
  if (!mid.length) return;
  if (!sit) g.itemCategories.push((sit = { title: `${prefix}Mid Game — Situational`, items: [] }));
  sit.items.push(...mid);
  for (const i of mid) roleTip(c, g, i, role.name, pool);
}

const SUPER_LATE_SIT = "Super Late & Turbo — Situational";

/** Late luxury and answer items for very long or Turbo games: late items this hero buys now and then, then role picks. */
function addSuperLateSituational(c: Constants, g: Guide, stats: BuildStats, pool: ItemStat[], opt: BuilderOptions) {
  const role = ROLE_ITEMS[stats.position];
  const fromStats = pool
    .filter((e) => (e.avgMinute ?? 0) >= MID_END && !isPart(c, e.item) && e.pr >= bar(0.03, 0.01, opt.previous ? opt.previous.groupOf.get(e.item) === SUPER_LATE_SIT : undefined) && e.pr < opt.coreThreshold)
    .sort((a, b) => b.pr - a.pr)
    .map((e) => e.item);
  const items = rolePicks(c, g, stats, pool, [...new Set([...fromStats, ...(role?.late ?? [])])], opt.roleItemsPerGroup, opt, SUPER_LATE_SIT);
  // Always a Super Late & Turbo — Situational group (owner's request 25/12/2026): when nothing passes, the position's
  // late options that aren't shown yet, the ones this hero's players buy most first.
  if (!items.length) {
    const shown = new Set(g.itemCategories.flatMap((cat) => cat.items));
    const pr = (i: string) => pool.find((e) => e.item === i)?.pr ?? 0;
    items.push(...(role?.late ?? []).filter((i) => c.isCurrent(i) && !shown.has(i)).sort((a, b) => pr(b) - pr(a)).slice(0, 2));
  }
  if (!items.length) return;
  g.itemCategories.push({ title: SUPER_LATE_SIT, items });
  for (const i of items) roleTip(c, g, i, role?.name ?? "Late", pool);
}

/** Lone Druid: bear items seen only in final inventories (no purchase time) go in one more bear group. */
function addBearUntimed(c: Constants, g: Guide, stats: BuildStats, opt: BuilderOptions) {
  const shown = new Set(g.itemCategories.flatMap((x) => x.items));
  const rest = stats.items
    .filter((e) => e.unit === "spirit_bear" && e.avgMinute == null && e.pr >= opt.situationalFloor && !shown.has(e.item))
    .sort((a, b) => b.pr - a.pr)
    .slice(0, opt.maxSituational);
  if (!rest.length) return;
  g.itemCategories.push({ title: "Spirit Bear — Situational (any time)", items: rest.map((e) => e.item) });
  for (const e of rest) bearTip(c, g, e, e.pr >= opt.coreThreshold ? "CORE" : "SITUATIONAL");
}

/** Facts about the Spirit Bear from Summon Spirit Bear's own description and notes (current game data). */
function bearFacts(c: Constants) {
  const ab = c.heroFeed("lone_druid")?.abilities.find((a) => a.name === "lone_druid_spirit_bear");
  const text = [ab?.desc ?? "", ...(ab?.notes ?? [])].join(" ");
  return {
    leash: /moves (\d+) distance away/.exec(text)?.[1],
    universal: /as they would for Universal heroes/i.test(text),
    ownAghanims: /own Aghanim's Scepter and Shard/i.test(text),
    neutralCopy: /copy of Lone Druid's Neutral Item/i.test(text),
    backlash: /suffers (\d+%) of his max health/.exec(text)?.[1],
  };
}

const ATTRIBUTE_KEYS = ["bonus_strength", "bonus_agility", "bonus_intellect", "bonus_all_stats", "bonus_str", "bonus_agi", "bonus_int"];

/** Tooltip for an item on the Spirit Bear. If Lone Druid also carries it, both are explained in one tooltip. */
function bearTip(c: Constants, g: Guide, e: ItemStat, kind: "CORE" | "SITUATIONAL") {
  const f = bearFacts(c);
  const lines = [`${kind === "CORE" ? "Core" : "Situational"} on the Spirit Bear · ${statLine(e)}`];
  if (ATTRIBUTE_KEYS.some((k) => gameValue(e.item, k)) && f.universal)
    lines.push("Attributes from this item count for the bear the way they do for Universal heroes, so all of them add to its damage.");
  if ((e.item === "item_ultimate_scepter" || e.item === "item_aghanims_shard") && f.ownAghanims)
    lines.push("The Spirit Bear has its own Aghanim's Scepter and Shard upgrades, so it gets them when it carries this.");
  if (f.leash) lines.push(`The bear can't attack while it is more than ${f.leash} away from Lone Druid, so keep them together.`);
  const existing = g.itemTooltips.get(e.item);
  if (existing && !existing.startsWith("SPIRIT BEAR")) {
    // Lone Druid buys it too: keep his tooltip and add the bear's part.
    g.itemTooltips.set(e.item, `${existing}\n\nON THE SPIRIT BEAR\n${lines.join("\n")}`);
    return;
  }
  // Bear-only item: the header says it's for the bear; the facts go first, before WHAT IT DOES.
  tip(c, g, e.item, kind, statLine(e));
  const t = g.itemTooltips.get(e.item)!;
  const facts = lines.slice(1);
  g.itemTooltips.set(e.item, `SPIRIT BEAR · ${t}`.replace(/\n\n(WHAT IT DOES)/, facts.length ? `\n\nON THE SPIRIT BEAR\n${facts.join("\n")}\n\n$1` : "\n\n$1"));
}

/** Overview lines about the Spirit Bear for Lone Druid. */
function bearOverview(c: Constants): string[] {
  const f = bearFacts(c);
  return [
    "Most items go on the Spirit Bear: it carries its own inventory and does most of the fighting. Each phase has a 'Spirit Bear' group and a 'Lone Druid' group: buy the bear's items for the bear and the others for Lone Druid himself.",
    ...(f.leash ? [`The bear can't attack while it is more than ${f.leash} away from Lone Druid.`] : []),
    ...(f.backlash ? [`If the bear dies, Lone Druid loses ${f.backlash} of his max health.`] : []),
    ...(f.universal ? ["Attributes from items count for the bear the way they do for Universal heroes."] : []),
    ...(f.ownAghanims ? ["The bear has its own Aghanim's Scepter and Shard upgrades."] : []),
    ...(f.neutralCopy ? ["The bear gets a copy of Lone Druid's neutral item (with its own cooldown)."] : []),
  ];
}

/** Late items are never rated against fewer than this share of games, so thin game-length data can't inflate them. */
const LATE_REACH_MIN = 0.15;

/**
 * Share of this hero's games that last past MID_END minutes, from OpenDota's game-length data (under 25, 25-40 and
 * 40+ minutes; the 25-40 bin is taken as even). Undefined without enough games.
 */
export function lateReach(stats: BuildStats): number | undefined {
  const p = stats.powerCurve;
  if (!p) return undefined;
  const total = p.early.games + p.mid.games + p.late.games;
  if (total < 300) return undefined;
  const reach = (p.late.games + (p.mid.games * (40 - MID_END)) / 15) / total;
  return Math.min(1, Math.max(LATE_REACH_MIN, reach));
}

/**
 * Items bought after MID_END minutes are rated against the games that last that long, not all games: only about
 * 25-40% of games get there, so a late item every long game buys could never pass the bars (owner's question
 * 25/12/2026: Bane Pos 4 had no Late Game — Situational; Boots of Travel 2% of all games, about 7% of long ones).
 */
function lateGamesOnly(stats: BuildStats, items: ItemStat[]): ItemStat[] {
  const reach = lateReach(stats);
  if (!reach || reach >= 1) return items;
  return items.map((e) => ((e.avgMinute ?? 0) >= MID_END ? { ...e, pr: Math.min(1, e.pr / reach), longGames: true } : e));
}

/** A cheap item that builds into others (Perseverance, Kaya): a part on the way, not a late-game choice. */
const PART_MAX_COST = 2500;
function isPart(c: Constants, item: string): boolean {
  return c.buildsInto(item).length > 0 && (c.game?.items?.[item]?.cost ?? 0) < PART_MAX_COST;
}

/** Late Game items bought in at least this share of games fill an otherwise empty Late Game group. */
const LATE_FILL_FLOOR = 0.02;

/** Boots upgrades bought in at least this share of games go in the Boots group, at most BOOTS_PICK_MAX of them. */
const BOOTS_PICK_MIN = 0.1;
const BOOTS_PICK_MAX = 3;

/**
 * Boots. Players often split between upgrades (Windranger Pos 4: Power Treads 43%, Arcane Boots 25%, Tranquil Boots 6%),
 * so no single pair reaches the core line even though nearly every game buys boots. When no boots are core but boots
 * together are bought in core-line share of games, a "Boots — Pick One" group lists Boots of Speed and the most-bought
 * upgrades (owner's report 25/12/2026). Which items are boots comes from the game's recipes, so new boots are included.
 */
function ensureBoots(c: Constants, g: Guide, pool: ItemStat[], opt: BuilderOptions) {
  const family = new Set(["item_boots", ...c.builtFrom("item_boots")]);
  const coreBoots = g.itemCategories.filter((cat) => CORE_TITLE.test(cat.title) && cat.items.some((i) => family.has(i)));
  if (coreBoots.length) {
    // Upgraded boots are core (Arcane Boots at 13 min): Boots of Speed goes first, in the stage it's bought in (about
    // 6 min), so the guide shows the step (owner's Winter Wyvern report, 25/12/2026). Its own pick rate is low because
    // the stats count each game's final boots.
    const upgrade = coreBoots[0].items.find((i) => family.has(i))!;
    if (upgrade === "item_boots" || coreBoots.some((cat) => cat.items.includes("item_boots"))) return;
    // Listed elsewhere (a Situational group) it would be dropped later as a part of the core upgrade: move it.
    for (const cat of g.itemCategories) cat.items = cat.items.filter((i) => i !== "item_boots");
    g.itemCategories = g.itemCategories.filter((cat) => cat.items.length);
    const e = pool.find((x) => x.item === "item_boots");
    const minute = e?.avgMinute ?? 5;
    const label = minute < EARLY_END ? "Early Game" : minute < MID_END ? "Mid Game" : "Late Game";
    const target = g.itemCategories.find((cat) => CORE_TITLE.test(cat.title) && cat.title.startsWith(label)) ?? coreBoots[0];
    // In buy-time order: before the first item bought later (in the upgrade's own group, before the upgrade at most).
    const when = (i: string) => pool.find((x) => x.item === i)?.avgMinute ?? Infinity;
    let at = target.items.findIndex((i) => when(i) > minute);
    if (at < 0) at = target.items.length;
    if (target === coreBoots[0]) at = Math.min(at, target.items.indexOf(upgrade));
    target.items.splice(at, 0, "item_boots");
    tip(c, g, "item_boots", "BUILD STEP", `buy it first${e ? ` (about ${Math.round(minute)} min)` : ""}, then upgrade it into ${itemName(c, upgrade)}`);
    return;
  }
  // Boots of Speed and the boots built straight from it: about one per game, so their shares add up.
  const firstPair = pool.filter((e) => e.item === "item_boots" || c.components(e.item).includes("item_boots"));
  const share = Math.min(1, firstPair.reduce((sum, e) => sum + e.pr, 0));
  const after = g.itemCategories.filter((cat) => cat.title === CAT_STARTING || cat.title === CAT_STARTING_ALT).length;
  if (firstPair.length && share >= opt.coreThreshold) {
    const ups = pool
      .filter((e) => family.has(e.item) && e.item !== "item_boots" && e.pr >= BOOTS_PICK_MIN)
      .sort((a, b) => b.pr - a.pr)
      .slice(0, BOOTS_PICK_MAX);
    const listed = new Set(["item_boots", ...ups.map((e) => e.item)]);
    for (const cat of g.itemCategories) cat.items = cat.items.filter((i) => !listed.has(i));
    g.itemCategories = g.itemCategories.filter((cat) => cat.items.length);
    tip(c, g, "item_boots", "BOOTS", `boots are bought in about ${pct(share)} of games${ups.length ? "; upgrade them into one of the boots listed next" : ""}`);
    for (const e of ups) tip(c, g, e.item, "BOOTS", `pick one · ${statLine(e)}`);
    g.itemCategories.splice(after, 0, { title: ups.length > 1 ? "Boots — Pick One" : "Boots", items: [...listed] });
    return;
  }
  if (g.itemCategories.some((cat) => cat.items.some((i) => family.has(i)))) return;
  const ranked = pool.filter((e) => family.has(e.item)).sort((a, b) => b.pr - a.pr).slice(0, 2);
  const items = ranked.map((e) => e.item);
  for (const e of ranked) tip(c, g, e.item, "BOOTS", `usually skipped · ${statLine(e)}`);
  // No boots in the stats at all means there's no data, not that players skip them (most heroes buy boots).
  const noData = !items.length;
  if (noData) {
    items.push("item_boots");
    tip(c, g, "item_boots", "BOOTS", "no boots data for this hero and position yet; most heroes buy boots early");
  }
  g.itemCategories.splice(after, 0, { title: noData ? "Boots (no data yet)" : "Boots (usually skipped)", items });
}

/** A Super Late staple is listed when this hero's players buy it in at least this share of games. */
const STAPLE_MIN_PR = 0.01;
/** Aghanim's Blessing is also listed where Aghanim's Scepter is a common buy: the upgrade then matters to many. */
const BLESSING_SCEPTER_PR = 0.2;

/**
 * "Super Late & Turbo": end-game buys for when the game goes long. Each is listed only where this hero's players
 * really buy it (STAPLE_MIN_PR of games); before 22/12/2026 the five were added to every guide, so Aghanim's
 * Blessing showed for heroes that rarely buy Aghanim's Scepter (32 guides had Blessing and no Scepter). With too few
 * games to tell (`trusted` false), only Black King Bar and Aghanim's Shard are added, as the safest late buys.
 */
function addLateStaples(c: Constants, g: Guide, pool: ItemStat[], heroId: number, trusted = true) {
  const byName = new Map(pool.map((e) => [e.item, e]));
  const pr = (i: string) => byName.get(i)?.pr ?? 0;
  // One Blink upgrade, not all three: the one this hero's players buy most.
  const blink = Object.values(SUPER_BLINKS).filter((b) => pr(b) > 0).sort((a, b) => pr(b) - pr(a))[0];
  const present = new Set(g.itemCategories.flatMap((cat) => cat.items));
  const wanted = (name: string) => {
    if (!trusted) return name === "item_black_king_bar" || name === "item_aghanims_shard";
    // Blessing only with Scepter in the guide (dropOrphanBlessing would remove it later and could leave the group empty).
    if (name === "item_ultimate_scepter_2") return present.has("item_ultimate_scepter") && (pr(name) >= STAPLE_MIN_PR || pr("item_ultimate_scepter") >= BLESSING_SCEPTER_PR);
    return pr(name) >= STAPLE_MIN_PR;
  };
  const items: string[] = [];
  for (const name of ["item_black_king_bar", "item_aghanims_shard", ...(blink ? [blink] : []), "item_ultimate_scepter_2", "item_moon_shard"]) {
    if (present.has(name) || !wanted(name)) continue;
    items.push(name);
    const e = byName.get(name);
    const stat = e ? statLine(e) : "super-late pickup, rarely reached in pubs";
    tip(c, g, name, "STAPLE", name === "item_ultimate_scepter_2" ? `${stat} · the upgrade of Aghanim's Scepter: buy it once you have Scepter and need its slot back` : stat);
  }
  // Always a Super Late & Turbo group (owner's request 25/12/2026): with nothing at 1%, the staples this hero's players
  // buy most, else Black King Bar and Aghanim's Shard, which suit nearly every hero in a long game.
  if (!items.length) {
    const fallback = ["item_black_king_bar", "item_aghanims_shard", ...(blink ? [blink] : []), "item_moon_shard", "item_refresher", "item_travel_boots"]
      .filter((n) => !present.has(n)).sort((a, b) => pr(b) - pr(a)).slice(0, 2);
    for (const name of fallback) {
      items.push(name);
      const e = byName.get(name);
      tip(c, g, name, "STAPLE", e && e.pr > 0 ? `${statLine(e)} · rarely needed, for very long games` : "for very long games, where most heroes want it");
    }
  }
  if (items.length) g.itemCategories.push({ title: "Super Late & Turbo", items });
}

/** Aghanim's Blessing is never listed without Aghanim's Scepter somewhere in the guide: it is Scepter's upgrade. */
function dropOrphanBlessing(g: Guide) {
  const all = g.itemCategories.flatMap((cat) => cat.items);
  if (!all.includes("item_ultimate_scepter_2") || all.includes("item_ultimate_scepter")) return;
  for (const cat of g.itemCategories) cat.items = cat.items.filter((i) => i !== "item_ultimate_scepter_2");
  g.itemCategories = g.itemCategories.filter((cat) => cat.items.length);
  g.itemTooltips.delete("item_ultimate_scepter_2");
}

/**
 * Neutral items, one item group per tier: "Neutral Tier 2 (15:00)" with the most-picked trinkets and enhancement.
 * Enhancements are limited to the ones this hero can be offered (the global pool plus its attribute's pool). A tier with
 * no enhancement pick data lists the hero's options from the game files instead. Returns the overview lines.
 */
/** Items in a tier's "Best" group: as many as the game offers (one from each of its 4 item groups). */
const NEUTRAL_BEST = 4;

function addNeutrals(c: Constants, g: Guide, stats: BuildStats, opt: BuilderOptions): string[] {
  const ctx = contextFor(c, stats.heroId);
  const pool = c.attributePool(stats.heroId);
  const lines: string[] = [];
  const name = (i: string) => c.item(i)?.dname ?? i.replace(/^item_(enhancement_)?/, "").replace(/_/g, " ").replace(/\b\w/g, (x) => x.toUpperCase());
  /** enhancement -> tiers it is shown at, with pick data if any */
  const shownEnh = new Map<string, { tier: number; pr?: number; winRate?: number; games?: number; pooled?: boolean }[]>();
  /** item -> "MOST PICKED WITH" lines */
  const bestWith = new Map<string, string[]>();
  /** enchantment -> "WHY" lines, one per tier it's listed at */
  const enhWhy = new Map<string, string[]>();
  for (const t of [...c.neutrals].sort((a, b) => a.tier - b.tier)) {
    const tier = t.tier;
    const options = enhancementOptions(ctx, tier);
    const ranked = (kind: "trinket" | "enhancement") =>
      // Only what the game offers at this tier now: stats carried over from before a patch can hold items it removed
      // or moved (7.42 dropped Essence Ring, Poor Man's Shield, Giant's Maul and others).
      stats.neutrals.filter((n) => n.tier === tier && n.kind === kind && (kind === "trinket" ? t.trinkets?.includes(n.item) : options.has(n.item))).sort((a, b) => b.pr - a.pr);
    // The most common item + enhancement pair at this tier (picked together in the same games).
    // With an installed guide, its picks stay while they're within the neutral buffer of what would replace them.
    const before = opt.previous?.neutrals.get(tier);
    const pairs = (stats.neutralPairs ?? []).filter((p) => p.tier === tier && options.has(p.enhancement) && t.trinkets?.includes(p.trinket));
    const keptPair = before && pairs.find((p) => before.includes(p.trinket) && before.includes(p.enhancement) && p.pr >= (pairs[0]?.pr ?? 0) - opt.buffers.neutral);
    const pair = keptPair || pairs[0];
    // 7.42+: the game offers one random item from each of a tier's item groups (pools), so any item can be the one
    // you're offered. The group lists every item the tier has, most picked first, then the rest; and every
    // enchantment the hero can pick at that tier, most picked first. Take the highest-listed one you're offered
    // (owner's request, 10/12/2026: a Crystal Maiden game offered none of the 4 items the guide listed).
    const poolOf = (i: string) => t.pools?.findIndex((p) => p.includes(i)) ?? -1;
    const picked = ranked("trinket");
    const trinkets = picked;
    const trinketFallback = (t.trinkets ?? []).filter((i) => c.item(i) && !picked.some((n) => n.item === i));
    const enh = ranked("enhancement");
    // Enchantments without pick data: the hero's attribute pool first (it holds the attribute-specific ones).
    const fallback = [...Object.keys(t.enhancements[pool] ?? {}), ...Object.keys(t.enhancements.global ?? {})]
      .filter((i, k, a) => a.indexOf(i) === k && options.has(i) && !enh.some((n) => n.item === i));
    const offered = t.pools?.length ? `the game offers one random item from each of its ${t.pools.length} item groups` : t.trinketOptions ? `the game offers ${t.trinketOptions} of these at random` : "the game offers a few of these at random";
    for (const i of trinketFallback) tip(c, g, i, "NEUTRAL", `Tier ${tier} option · no pick data yet; ${offered}`);
    const posLabel = `Pos ${stats.position} players`;
    for (const n of trinkets) {
      tip(c, g, n.item, "NEUTRAL", `Tier ${tier} · ${n.pooled ? `popular with ${posLabel} (all heroes): ` : ""}${pct(n.pr)} picked${wrDot(n)}`);
    }
    for (const i of [...trinkets.map((n) => n.item), ...trinketFallback]) {
      const mates = t.pools?.[poolOf(i)]?.filter((x) => x !== i && c.item(x)) ?? [];
      if (mates.length) g.itemTooltips.set(i, `${g.itemTooltips.get(i)}\n\nOFFERED\nThe game offers one random item from each of the ${t.pools!.length} item groups. This one shares a group with ${mates.map(name).join(" and ")}, so only one of the ${mates.length + 1} can be offered. Take the highest-listed item in this tier that you are offered.`);
    }
    for (const n of enh) shownEnh.set(n.item, [...(shownEnh.get(n.item) ?? []), { tier, pr: n.pr, winRate: n.winRate, games: n.games, pooled: n.pooled }]);
    for (const i of fallback) shownEnh.set(i, [...(shownEnh.get(i) ?? []), { tier }]);
    const pairShown = pair;
    if (pairShown) {
      const stat = `(${pct(pair!.pr)} of pairs${wrPart(pair!.winRate, pair!.games)}${pair!.pooled ? `, all Pos ${stats.position}` : ""})`;
      for (const [item, other] of [[pair!.trinket, pair!.enhancement], [pair!.enhancement, pair!.trinket]])
        bestWith.set(item, [...(bestWith.get(item) ?? []), `- Tier ${tier}: ${name(other)} ${stat}`]);
    }
    // Three short rows per tier instead of one long mixed one (owner's request, 22/12/2026): the 4 items players
    // pick most ("Best"), every other item of the tier in order ("Other Items", for when none of the best is among
    // your 4 options), and the enchantments best first. Your options are fixed when the game starts (7.42) and shown
    // in the shop's Neutrals tab, so you can plan from the first minute.
    const head = `Neutral Tier ${tier}${t.startTime ? ` (${t.startTime})` : ""}`;
    const top = trinkets.slice(0, NEUTRAL_BEST).map((n) => n.item);
    const others = [...trinkets.slice(NEUTRAL_BEST).map((n) => n.item), ...trinketFallback];
    if (top.length) g.itemCategories.push({ title: `${head} — Best`, items: top } satisfies ItemCategory);
    if (others.length) g.itemCategories.push({ title: top.length ? `Neutral Tier ${tier} — Other Items` : `${head} — Items`, items: others } satisfies ItemCategory);
    const enchants = [...enh.map((n) => n.item), ...fallback];
    if (enchants.length) g.itemCategories.push({ title: `Neutral Tier ${tier} — Enchantment`, items: enchants } satisfies ItemCategory);
    // WHY for each enchantment: its place at this tier and what the hero's players pick instead.
    enh.forEach((n, k) => {
      const next = enh[k + 1];
      const line = k === 0
        ? `Tier ${tier}: first choice. ${n.pooled ? `${posLabel} (all heroes)` : "This hero's players"} pick it in ${pct(n.pr)} of crafts${wrParen(n)}${next ? `, ahead of ${name(next.item)} (${pct(next.pr)})` : ""}.`
        : `Tier ${tier}: option ${k + 1}, picked in ${pct(n.pr)} of crafts${wrParen(n)}. Take it if ${name(enh[0].item)} doesn't suit your game.`;
      enhWhy.set(n.item, [...(enhWhy.get(n.item) ?? []), line]);
    });
    for (const i of fallback) enhWhy.set(i, [...(enhWhy.get(i) ?? []), `Tier ${tier}: no pick data yet. Pick by what you need: see WHAT IT DOES.`]);
    const parts = [
      ...[trinkets[0]].filter(Boolean).map((n) => `${name(n!.item)} (${pct(n!.pr)}${wrPart(n!.winRate, n!.games)}${n!.pooled ? `, all Pos ${stats.position}` : ""})`),
      ...enh.slice(0, 1).map((n) => `${name(n.item)} (${pct(n.pr)}${wrPart(n.winRate, n.games)}${n.pooled ? `, all Pos ${stats.position}` : ""})`),
      ...(!trinkets.length && trinketFallback.length ? [`item options: ${trinketFallback.map(name).join(", ")}`] : []),
      ...(!enh.length && fallback.length ? [`enhancement options: ${fallback.map(name).join(", ")}`] : []),
    ];
    const pairStat = pair ? `(${pct(pair.pr)} of pairs${wrPart(pair.winRate, pair.games)}${pair.pooled ? `, all Pos ${stats.position}` : ""})` : "";
    const sameAsTop = pair && trinkets[0]?.item === pair.trinket && enh[0]?.item === pair.enhancement;
    const best = !pairShown ? "" : sameAsTop ? `; most often picked together ${pairStat}` : `; most picked pair: ${name(pair.trinket)} + ${name(pair.enhancement)} ${pairStat}`;
    if (parts.length) lines.push(`Tier ${tier}${t.startTime ? ` (${t.startTime})` : ""}: ${parts.join(" + ")}${best}`);
  }
  for (const [item, tiers] of shownEnh) enhancementTip(c, g, item, tiers, pool);
  for (const [item, why] of enhWhy) {
    const tipText = g.itemTooltips.get(item);
    if (tipText) g.itemTooltips.set(item, `${tipText}\n\nWHY\n${why.join("\n")}`);
  }
  // "BEST WITH": the item or enhancement most often picked alongside this one.
  for (const [item, notes] of bestWith) {
    const tipText = g.itemTooltips.get(item);
    if (tipText) g.itemTooltips.set(item, `${tipText}\n\nMOST PICKED WITH\n${notes.join("\n")}`);
  }
  return lines;
}

/** The level of an enhancement offered at a tier, for this hero's pools (global or attribute). */
function enhancementLevel(c: Constants, item: string, tier: number, pool: string): number | undefined {
  const t = c.neutrals.find((x) => x.tier === tier);
  return t?.enhancements[pool]?.[item] ?? t?.enhancements.global?.[item];
}

/** Picks one level's value out of "a / b / c / d" lists, and drops stats that are zero at that level. */
export function valuesAtLevel(what: string, level: number): string {
  return what
    .split("\n")
    .map((line) => {
      const picked = line.replace(/([+-]?[\d.]+%?)((?: \/ [+-]?[\d.]+%?)+)/g, (m) => {
        const vals = m.split(" / ");
        let v = vals[Math.min(level, vals.length) - 1];
        if (!/^[+-]/.test(v) && /^[+-]/.test(vals[0])) v = vals[0][0] + v; // keep the sign written on the first value
        if (vals.at(-1)!.endsWith("%") && !v.endsWith("%")) v += "%"; // "9 / 12 / 15%" -> "12%"
        return v;
      });
      // "Stats: +110 Health, +0 Health Regeneration" -> drop the zero parts
      const m = /^(Stats: )(.*)$/.exec(picked);
      if (!m) return picked;
      const kept = m[2].split(", ").filter((p) => !/^[+-]?0(\.0+)?%?\s/.test(p));
      return kept.length ? m[1] + kept.join(", ") : "";
    })
    .filter(Boolean)
    .join("\n");
}

/** " · N% WR" for a neutral pick when enough games back it (MIN_WR_GAMES), else nothing. */
const wrDot = (n: { winRate: number; games?: number }) => (n.games != null && n.games >= MIN_WR_GAMES ? ` · ${pct(n.winRate)} WR` : "");
/** " (N% WR)" for a neutral pick when enough games back it, else nothing. */
const wrParen = (n: { winRate: number; games?: number }) => (n.games != null && n.games >= MIN_WR_GAMES ? ` (${pct(n.winRate)} WR)` : "");

/** Enhancement tooltip: the values at each tier it's shown at, and the tiers that offer stronger versions. */
function enhancementTip(c: Constants, g: Guide, item: string, shown: { tier: number; pr?: number; winRate?: number; games?: number; pooled?: boolean }[], pool: string) {
  const first = shown[0];
  const header =
    first.pr != null
      ? `Tier ${first.tier} enhancement · ${first.pooled ? "popular with this position (all heroes): " : ""}${pct(first.pr)} picked${wrDot({ winRate: first.winRate ?? 0, games: first.games })}`
      : `Tier ${first.tier} enhancement option (no pick data yet)`;
  tip(c, g, item, "NEUTRAL", header);
  const base = g.itemTooltips.get(item)!;
  const m = /WHAT IT DOES\n([\s\S]*?)(\n\n|$)/.exec(base);
  if (!m) return;
  const offered = c.neutrals
    .map((t) => ({ tier: t.tier, level: enhancementLevel(c, item, t.tier, pool) }))
    .filter((x): x is { tier: number; level: number } => x.level != null)
    .sort((a, b) => a.tier - b.tier);
  const perTier = shown
    .map(({ tier }) => ({ tier, level: enhancementLevel(c, item, tier, pool) }))
    .filter((x): x is { tier: number; level: number } => x.level != null)
    .map(({ tier, level }) => `At Tier ${tier} (level ${level}):\n${valuesAtLevel(m[1], level)}`);
  const later = offered.length > 1 ? `\nOffered at ${offered.map((o) => `Tier ${o.tier} (level ${o.level})`).join(", ")}: later tiers offer stronger versions.` : "";
  g.itemTooltips.set(item, base.replace(m[0], `WHAT IT DOES\n${perTier.join("\n") || m[1]}${later}${m[2]}`));
}

/** Sub-skills OpenDota records in skill orders, and the skill they belong to. */
const SUB_SKILL: Record<string, string> = {
  nevermore_shadowraze2: "nevermore_shadowraze1",
  nevermore_shadowraze3: "nevermore_shadowraze1",
  phoenix_launch_fire_spirit: "phoenix_fire_spirits",
  wisp_tether_break: "wisp_tether",
  morphling_morph_replicate: "morphling_replicate",
};

/**
 * Puts each point on the skill the hero actually learns (OpenDota orders can name a sub-skill instead). A name that
 * isn't one of the hero's skills and has no known mapping becomes "", and the builder fills that level as usual.
 */
export function mainSkills(c: Constants, hero: string, sequence: string[]): string[] {
  const own = new Set((c.heroFeed(hero)?.abilities ?? []).map((a) => a.name));
  if (!own.size) return sequence;
  return sequence.map((a) => (own.has(a) ? a : SUB_SKILL[a] && own.has(SUB_SKILL[a]) ? SUB_SKILL[a] : ""));
}

/**
 * Makes the skill order one the game can follow, or it highlights nothing at that level: a skill can reach level k
 * at hero level 2k-1 at the earliest and has 4 levels, the ultimate gets a point at 6, 12 and 18. Stats can break
 * this (Io Pos 2 on 29/11/2026: the ultimate skipped at 12, so Tether got a fifth point at 16); the point goes to
 * the ultimate if it's behind, else the next skill that can take it. Invoker's orbs go past 4, so he's left alone.
 */
export function repairOrder(g: Guide, ult: string | undefined, priority: string[]) {
  if (g.hero === "invoker") return;
  const count = new Map<string, number>();
  for (const level of ABILITY_LEVELS) {
    const ab = g.abilityOrder.get(level);
    if (!ab) continue;
    const legal = (a: string) => {
      const k = (count.get(a) ?? 0) + 1;
      return a === ult ? k <= Math.min(3, Math.floor(level / 6)) : k <= 4 && 2 * k - 1 <= level;
    };
    const pick = legal(ab) ? ab : [...(ult ? [ult] : []), ...priority].find(legal) ?? ab;
    g.abilityOrder.set(level, pick);
    count.set(pick, (count.get(pick) ?? 0) + 1);
  }
}

/** The basic skill this guide maxes first (its 4th point comes earliest), for advice that depends on it. */
function firstMaxed(c: Constants, g: Guide): string | undefined {
  const count = new Map<string, number>();
  for (const level of [...g.abilityOrder.keys()].filter((l) => l <= 22).sort((a, b) => a - b)) {
    const ab = g.abilityOrder.get(level)!;
    if (ab.startsWith("special_bonus")) continue;
    const k = (count.get(ab) ?? 0) + 1;
    count.set(ab, k);
    if (k === 4) return ab;
  }
  return undefined;
}

/**
 * What to do with an innate that hands you a choice. Only for innates whose game text describes the choice; the
 * advice is reasoning from that text and the guide's own skill order, said as a suggestion (no stats record it).
 */
const INNATE_ADVICE: Record<string, (c: Constants, g: Guide) => string[]> = {
  winter_wyvern_eldwurms_edda: (c, g) => {
    const first = firstMaxed(c, g);
    const name = first ? c.feedAbility(first)?.title ?? c.abilityDisplay(first) : undefined;
    return [
      "- The skill level comes straight away, but the intelligence bonus is a share of your intelligence when you consume the book: earlier gives the level sooner, later gives more intelligence.",
      ...(name ? [`- Suggestion: pick ${name}, the skill this guide maxes first.`] : []),
    ];
  },
};

/**
 * The hero's innate abilities, from the game's own text (owner's question 25/12/2026: Winter Wyvern's Eldwurm's
 * Edda wasn't mentioned anywhere). Innates have no skill point, so they don't appear in the skill order.
 */
function innateLines(c: Constants, g: Guide): string[] {
  const out: string[] = [];
  for (const a of c.heroFeed(g.hero)?.abilities ?? []) {
    if (!a.innate || !a.desc) continue;
    out.push(`- ${a.title}: ${a.desc.replace(/\s+/g, " ").trim()}`);
    out.push(...(INNATE_ADVICE[a.name]?.(c, g) ?? []));
  }
  return out;
}

/**
 * Every level up to 22 gives a skill point since 7.40, so the levels the abilities can't take (15-17 and 19-22 for
 * most heroes) get the Attribute Bonus. Before 26/12/2026 they were left empty and the game highlighted nothing
 * there (owner's Winter Wyvern Pos 4 report, 25/12/2026).
 */
function addAttributeBonus(g: Guide) {
  let n = [...g.abilityOrder.values()].filter((a) => a === ATTRIBUTE_BONUS).length;
  for (let level = 1; level <= LAST_SKILL_LEVEL && n < ATTRIBUTE_LEVELS; level++)
    if (!g.abilityOrder.has(level)) (g.abilityOrder.set(level, ATTRIBUTE_BONUS), n++);
}

/**
 * A skill order (one entry per skill point, in order) laid out on ABILITY_LEVELS: the ultimate (the 6th point) at
 * 6, 12 and 18, the other points in order on the rest. Orders saved before 7.40's layout (skill points skipping 10
 * and 15) come out right too. Invoker has no fixed ultimate levels and keeps his order as it is.
 */
export function onLevels(hero: string, seq: string[]): string[] {
  const ult = seq[5];
  if (hero === "invoker" || !ult || seq.filter((a) => a === ult).length > 3) return seq;
  const rest = seq.filter((a) => a !== ult);
  const out: string[] = [];
  for (const level of ABILITY_LEVELS) {
    if (level === 6 || level === 12 || level === 18) out.push(ult);
    else if (rest.length) out.push(rest.shift()!);
  }
  return out;
}

function addAbilities(c: Constants, g: Guide, stats: BuildStats, notes: Notes, opt: BuilderOptions = defaultOptions) {
  // Only orders made of skills the hero has now (a patch can remove or rename one); all of them if none qualify.
  const have = new Set((c.heroFeed(g.hero)?.abilities ?? []).map((a) => a.name));
  const live = stats.skillOrders.filter((o) => !have.size || o.sequence.every((a) => have.has(a)));
  let [main, alt] = (live.length ? live : stats.skillOrders).map((o) => ({ ...o, sequence: mainSkills(c, g.hero, o.sequence) }));
  // No order at all: still explain every skill.
  if (!main?.sequence.length)
    for (const a of c.heroFeed(g.hero)?.abilities ?? [])
      if (!a.innate && !a.grantedByShard && !a.grantedByScepter && !a.name.startsWith("special_bonus")) g.abilityTooltips.set(a.name, abilityTooltip(c, a.name, "ABILITY"));
  // Keep the installed main order while it is still close to the most popular one.
  const prevOrder = opt.previous?.abilityOrder;
  if (main && alt && prevOrder) {
    const follows = (seq: string[]) => seq.length > 0 && onLevels(g.hero, seq).every((ab, i) => prevOrder.get(ABILITY_LEVELS[i]) === ab);
    if (!follows(main.sequence) && follows(alt.sequence) && alt.pr >= main.pr - opt.buffers.skillOrder) [main, alt] = [alt, main];
  }
  if (main?.sequence.length) {
    const prefix = onLevels(g.hero, main.sequence);
    const points = new Map<string, number>();
    const firstSeen = new Map<string, number>();
    prefix.forEach((ab, i) => {
      // Invoker's orbs take a point at every level, so his order runs on consecutive levels.
      const level = g.hero === "invoker" ? i + 1 : ABILITY_LEVELS[i];
      if (level === undefined || level > LAST_SKILL_LEVEL || !ab) return;
      g.abilityOrder.set(level, ab);
      points.set(ab, (points.get(ab) ?? 0) + 1);
      if (!firstSeen.has(ab)) firstSeen.set(ab, level);
    });

    let ult: string | undefined = prefix[5];
    if (ult !== undefined && (points.get(ult) ?? 0) > 3) ult = undefined;
    const priority = [...points.keys()].sort((a, b) => points.get(b)! - points.get(a)! || firstSeen.get(a)! - firstSeen.get(b)!);
    for (const a of c.heroFeed(g.hero)?.abilities ?? [])
      if (!points.has(a.name) && !a.innate && !a.grantedByShard && !a.grantedByScepter && !a.name.startsWith("special_bonus")) {
        priority.push(a.name);
        points.set(a.name, 0);
      }
    for (const level of ABILITY_LEVELS.filter((l) => !g.abilityOrder.has(l))) {
      let pick: string | undefined;
      if (ult !== undefined) {
        const have = points.get(ult) ?? 0;
        if ((have === 1 && level >= 12) || (have === 2 && level >= 18)) pick = ult;
      }
      pick ??= priority.find((a) => a !== ult && (points.get(a) ?? 0) < 4);
      if (pick === undefined) continue;
      g.abilityOrder.set(level, pick);
      points.set(pick, (points.get(pick) ?? 0) + 1);
    }
    repairOrder(g, ult, priority);
    addAttributeBonus(g);

    const display = (internal: string) => c.feedAbility(internal)?.title ?? c.abilityDisplay(internal);
    const levelsOf = new Map<string, number[]>();
    for (const [lvl, ab] of [...g.abilityOrder].sort((a, b) => a[0] - b[0]))
      if (ABILITY_LEVELS.includes(lvl)) levelsOf.set(ab, [...(levelsOf.get(ab) ?? []), lvl]);
    for (const [ab, lvls] of levelsOf) g.abilityTooltips.set(ab, abilityTooltip(c, ab, `ABILITY · skill it at levels ${lvls.join(", ")}`));

    notes.main = ABILITY_LEVELS.filter((l) => g.abilityOrder.has(l))
      .map((l) => `${l}. ${display(g.abilityOrder.get(l)!)}`)
      .join(" | ");
    if (main.fromPosition)
      notes.main = `Too few Pos ${stats.position} games for an order of its own: this is the order players use at Pos ${main.fromPosition}.\n${notes.main}`;

    if (alt) {
      const altNames = alt.sequence.slice(0, 10).filter(Boolean).map(display);
      const mainNames = main.sequence.map(display);
      const i = altNames.findIndex((n, k) => n !== mainNames[k]);
      const diverge =
        i < 0
          ? "It follows the same opening as the main order."
          : `It matches the main order until level ${ABILITY_LEVELS[i]}, where it takes ${altNames[i]} instead of ${mainNames[i]}.`;
      notes.alt = `ALTERNATIVE ORDER (${pct(alt.pr)} of games, ${pct(alt.winRate)} WR): ${altNames.join(" | ")}. ${diverge} Follow the main order by default; switch if the matchup or lane makes the alternative point more useful.`;
    }
  }
  addTalents(c, g, stats, notes, opt);
}

function addTalents(c: Constants, g: Guide, stats: BuildStats, notes: Notes, opt: BuilderOptions = defaultOptions) {
  const title = (name: string) => c.talent(name)?.title ?? c.abilityDisplay(name);
  for (const level of TALENT_LEVELS) {
    // Only talents the hero has now: a talent a patch replaced (7.42: Gyrocopter's level 10 +150 Health became
    // +175, a new talent) can linger in carried-over stats, and the game then highlights nothing at that level.
    const current = new Set(c.talents(g.hero).filter((t) => t.level === level).map((t) => t.name));
    const opts = stats.talents.filter((t) => t.level === level && (!current.size || current.has(t.name))).sort((a, b) => b.pr - a.pr);
    if (!opts.length) {
      // No pick data for this level from any position: keep the installed guide's talent, else the first option,
      // so every level still has a talent picked. The overview and tooltip say there's no pick data.
      const choices = c.talents(g.hero).filter((t) => t.level === level);
      if (!choices.length) continue;
      const installed = choices.find((t) => t.name === previousTalent(opt.previous?.abilityOrder, level));
      const pick = installed ?? choices[0];
      const other = choices.find((t) => t !== pick);
      g.abilityOrder.set(talentKey(level), pick.name);
      g.abilityTooltips.set(pick.name, `TALENT · level ${level} · no pick data yet\n\nWHAT IT DOES\n${pick.title}\n\nOTHER OPTION\n${other?.title ?? "none"}\n\nNo games with this talent level were found, so this is ${installed ? "the talent this guide already showed" : "the first of the two options"}. Pick the one that suits your game.`);
      notes.talents.push(`Level ${level}: ${pick.title} (no pick data yet). Other option: ${other?.title ?? "none"}`);
      continue;
    }
    // Keep the installed talent while it is still close to the most popular one.
    const kept = opts.find((t) => t.name === previousTalent(opt.previous?.abilityOrder, level));
    if (kept && kept !== opts[0] && kept.pr >= opts[0].pr - opt.buffers.talent) opts.splice(opts.indexOf(kept), 1), opts.unshift(kept);
    const [chosen, other] = opts;
    g.abilityOrder.set(talentKey(level), chosen.name);
    const alt = other ? `${title(other.name)} (${pct(other.pr)} picked, ${pct(other.winRate)} WR)` : "none";
    const from = chosen.fromPosition ? ` (from Pos ${chosen.fromPosition} games: this position has no data for this level)` : "";
    g.abilityTooltips.set(
      chosen.name,
      `TALENT · level ${level} · ${pct(chosen.pr)} picked · ${pct(chosen.winRate)} WR${from}\n\nWHAT IT DOES\n${title(chosen.name)}\n\nOTHER OPTION\n${alt}`,
    );
    notes.talents.push(`Level ${level}: ${title(chosen.name)} — ${pct(chosen.pr)} picked, ${pct(chosen.winRate)} WR${from}. Other option: ${alt}`);
  }
}

/** Lane results: overall, hardest/easiest opponents, best partners. Lines start "- Lane ·" (noisy in stability.ts). */
export function laneLines(c: Constants, stats: BuildStats): string[] {
  const l = stats.lanes;
  if (!l) return [];
  const name = (id: number) => c.hero(id)?.localized_name ?? `hero ${id}`;
  const list = (rows: { heroId: number; win: number; loss: number }[], key: "win" | "loss") =>
    rows.map((r) => `${name(r.heroId)} (${key === "loss" ? "lose" : "win"} ${pct(r[key])} of lanes)`).join(", ");
  const lines = [`- Lane · You win ${pct(l.win)}, draw ${pct(l.draw)} and lose ${pct(l.loss)} of lanes.`];
  if (l.hardest.length) lines.push(`- Lane · Hardest lane opponents: ${list(l.hardest, "loss")}`);
  if (l.easiest.length) lines.push(`- Lane · Easiest lane opponents: ${list(l.easiest, "win")}`);
  if (l.partners.length) lines.push(`- Lane · Best lane partners: ${list(l.partners, "win")}`);
  if (l.loss > l.win + 0.05) lines.push("This hero often loses its lane: the 'Losing Lane — Regen & Survival' items help you survive it, and a lost lane isn't a lost game.");
  return lines;
}

/** This patch vs last patch, in this position. Lines start "- Trend ·" (noisy in stability.ts). */
export function trendLines(stats: BuildStats): string[] {
  const t = stats.trend;
  if (!t) return [];
  const one = (x: number) => `${(x * 100).toFixed(1)}%`;
  const d = t.now - t.before;
  const word = d >= 0.015 ? "up" : d <= -0.015 ? "down" : "about the same";
  return [`- Trend · ${one(t.now)} win rate this patch (${t.nowGames} games), ${word} from ${one(t.before)} last patch.`];
}

/** Win rate by game length and what it means. Lines start "- Game length ·" (noisy in stability.ts). */
export function gameLengthLines(stats: BuildStats): string[] {
  const p = stats.powerCurve;
  if (!p) return [];
  const diff = p.late.winRate - p.early.winRate;
  const verdict =
    diff >= 0.04
      ? "Wins more often in longer games: no need to force risky early fights; get your key items and fight when they're done."
      : diff <= -0.04
        ? "Wins more often in shorter games: fight early with your team and try to end before the enemy cores finish their items."
        : "About as strong early as late: play to your lane and items rather than the clock.";
  return [
    `- Game length · Under 25 minutes: ${pct(p.early.winRate)} win rate`,
    `- Game length · 25 to 40 minutes: ${pct(p.mid.winRate)} win rate`,
    `- Game length · Over 40 minutes: ${pct(p.late.winRate)} win rate`,
    verdict,
  ];
}

/** Farm and experience targets, in the hero's own position. Lines start "- Target ·" (stability.ts treats them as noisy). */
export function targetLines(stats: BuildStats): string[] {
  const b = stats.benchmarks;
  if (!b) return [];
  const lines = [
    `- Target · Gold per minute: ${b.gpm[0]} typical, ${b.gpm[1]} good`,
    `- Target · Experience per minute: ${b.xpm[0]} typical, ${b.xpm[1]} good`,
    ...(b.lh10 ? [`- Target · Last hits by 10 minutes: ${b.lh10[0]} typical, ${b.lh10[1]} good`] : []),
    `- Target · Last hits per minute (whole game): ${b.lhPerMin[0]} typical, ${b.lhPerMin[1]} good`,
  ];
  const advice =
    stats.position >= 4
      ? "As a support you're meant to have less: don't take last hits from your cores to reach these. Use them to check you aren't falling far behind."
      : "Behind these after 10 minutes? Spend more time farming lanes and camps between fights.";
  return [...lines, `From ${b.games} recent Divine+ games of this hero in Pos ${stats.position} (OpenDota). ${advice}`];
}

/** Invoker: name the orb build, list spell recipes in the overview and on the orb and Invoke tooltips. */
function addInvoker(c: Constants, g: Guide, stats: BuildStats): string[] {
  const available = new Set((c.heroFeed("invoker")?.abilities ?? []).map((a) => a.title).filter((t) => t in INVOKER_RECIPES));
  const main = ABILITY_LEVELS.map((l) => g.abilityOrder.get(l)).filter((x): x is string => !!x);
  const alt = stats.skillOrders.find((o) => o.sequence.some((ab, i) => ab !== main[i]));
  for (const [ability, orb] of [["invoker_quas", "Q"], ["invoker_wex", "W"], ["invoker_exort", "E"]] as [string, Orb][]) {
    const tip = g.abilityTooltips.get(ability);
    if (tip) g.abilityTooltips.set(ability, `${tip}\n\nSPELLS USING ${ORB_NAME[orb].toUpperCase()}\n${spellsUsing(orb, available).map((x) => `- ${x}`).join("\n")}`);
  }
  const invoke = g.abilityTooltips.get("invoker_invoke");
  if (invoke)
    g.abilityTooltips.set(
      "invoker_invoke",
      `${invoke}\n\nSPELLS (Q = Quas, W = Wex, E = Exort)\n${Object.entries(INVOKER_RECIPES).filter(([s]) => available.has(s)).map(([s, r]) => `- ${s}: ${r.split("").join(" ")}`).join("\n")}`,
    );
  return invokerOverview(main, alt, available, pct);
}

/** Hero notes aimed at one skill go into that skill's tooltip. */
function addNoteTooltips(c: Constants, g: Guide) {
  for (const n of HERO_NOTES[g.hero] ?? []) {
    if (n.section !== "ability" || !n.ref) continue;
    const ability = c.heroFeed(g.hero)?.abilities.find((a) => a.title === n.ref)?.name;
    if (!ability) continue;
    const existing = g.abilityTooltips.get(ability);
    if (existing) g.abilityTooltips.set(ability, `${existing}\n\nTIP\n${n.text}`);
  }
}

/** COUNTERS and COUNTERED BY on each skill tooltip in the build. */
function addCounterTooltips(c: Constants, g: Guide) {
  for (const a of c.heroFeed(g.hero)?.abilities ?? []) {
    const existing = g.abilityTooltips.get(a.name);
    if (!existing) continue;
    const extra = [abilityCounters(c, g.hero, a.title), abilityCounteredBy(c, g.hero, a.title)].filter(Boolean);
    if (extra.length) g.abilityTooltips.set(a.name, [existing, ...extra].join("\n\n"));
  }
}
