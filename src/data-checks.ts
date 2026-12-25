// Sanity checks that stop a run when the game data or the build output looks wrong, instead of producing bad
// guides quietly. Patch 7.42 changed the layout of neutral_items.txt and the daily build read no neutral items at
// all, yet reported success (19/11/2026). Each check returns problems in plain English; empty = all good.
import type { GameData, NeutralTier, Talent } from "./game-data.js";

export interface GameSnapshot {
  items?: GameData;
  neutrals: NeutralTier[];
  talents: Record<string, Talent[]>;
  /** Hero short names in the dota2.com hero feed. */
  feedHeroes: string[];
  /** Item ids known to the game (ids.json). */
  itemIds: number;
  /** Items with the game's own description (item-text.json). */
  itemTexts: number;
  patch?: string;
}

const shopCount = (g?: GameData) => Object.values(g?.items ?? {}).filter((i) => i.source === "shop" && !i.obsolete).length;

/** Problems with freshly synced game data. `prev` is the last committed copy, to catch a sudden drop. */
export function checkGameData(now: GameSnapshot, prev?: GameSnapshot): string[] {
  const out: string[] = [];
  if (!now.patch) out.push("No current patch name in patch.json (the patch notes file may have changed layout).");

  const shop = shopCount(now.items);
  if (shop < 120) out.push(`Only ${shop} shop items in items.json (expected about 190). The game's items.txt may have changed layout.`);
  const prevShop = shopCount(prev?.items);
  if (prevShop && shop < prevShop * 0.85) out.push(`Shop items dropped from ${prevShop} to ${shop}. A patch can remove a few, not this many.`);

  if (now.neutrals.length < 3) out.push(`Only ${now.neutrals.length} neutral tiers (expected 4 or 5). neutral_items.txt may have changed layout.`);
  for (const t of now.neutrals) {
    if (t.trinkets.length < 4) out.push(`Neutral Tier ${t.tier} has ${t.trinkets.length} items (expected about 12). neutral_items.txt may have changed layout.`);
    const pools = Object.entries(t.enhancements ?? {}).filter(([pool]) => pool !== "global");
    if (!pools.length || pools.some(([, p]) => !Object.keys(p ?? {}).length))
      out.push(`Neutral Tier ${t.tier} is missing enhancements for some attributes.`);
  }

  const heroes = Object.keys(now.talents).length;
  if (heroes < 110) out.push(`Talents for only ${heroes} heroes (expected about 127).`);
  const short = Object.entries(now.talents).filter(([, t]) => t.length < 8).map(([h]) => h);
  if (short.length > 3) out.push(`${short.length} heroes have fewer than 8 talents: ${short.slice(0, 10).join(", ")}.`);

  if (now.feedHeroes.length < heroes - 3) out.push(`The hero feed has ${now.feedHeroes.length} heroes but talents have ${heroes}.`);
  if (now.itemIds < 300) out.push(`Only ${now.itemIds} item ids (expected 600+).`);
  if (now.itemTexts < 200) out.push(`Only ${now.itemTexts} item descriptions (expected about 300).`);
  if (prev?.itemTexts && now.itemTexts < prev.itemTexts * 0.85) out.push(`Item descriptions dropped from ${prev.itemTexts} to ${now.itemTexts}.`);
  return out;
}

export interface BuiltGuide {
  name: string;
  text: string;
}

export interface StatsOutcome {
  tried: number;
  ok: number;
  error?: string;
}

/** Problems with a finished build: the guides it wrote, yesterday's count and STRATZ's outcome. */
/** The hero's current talents (knowledge/game/talents.json), to check each guide's talent picks. */
export type HeroTalents = Record<string, { name: string; level: number }[]>;

/**
 * Skill order problems the game can't follow, so it highlights nothing at that level: a talent the hero doesn't
 * have at that level (e.g. replaced by a patch), or a skill taken too early (level k of a skill needs hero level
 * 2k-1) or more than 4 times. Invoker's orbs go higher, so he is skipped for the count.
 */
export function skillOrderProblems(text: string, talents?: HeroTalents): string[] {
  const hero = /"Hero"\s*"(\w+)"/.exec(text)?.[1] ?? "";
  const body = /"AbilityOrder"\s*\{([^}]*)\}/.exec(text)?.[1] ?? "";
  const out: string[] = [];
  const taken = new Map<string, number>();
  const heroTalents = talents?.[hero];
  for (const [, lvl, ab] of body.matchAll(/"(\d+)"\s+"([a-z0-9_]+)"/g)) {
    const level = Number(lvl);
    if (ab === "special_bonus_attributes") {
      // The Attribute Bonus: a skill point with 7 levels, all taken by level 22.
      const k = (taken.get(ab) ?? 0) + 1;
      taken.set(ab, k);
      if (k > 7 || level > 22) out.push(`level ${level}: Attribute Bonus can't be taken here`);
      continue;
    }
    if (ab.startsWith("special_bonus")) {
      // Talent tiers are stored at keys 27-30 (levels 10/15/20/25) since 7.40; older guides used the level itself.
      const tier = level >= 27 && level <= 30 ? [10, 15, 20, 25][level - 27] : level;
      if (heroTalents?.length && !heroTalents.some((t) => t.name === ab && t.level === tier)) out.push(`level ${tier}: ${ab} isn't a level ${tier} talent of this hero now`);
      continue;
    }
    const k = (taken.get(ab) ?? 0) + 1;
    taken.set(ab, k);
    if (2 * k - 1 > level || (k > 4 && hero !== "invoker")) out.push(`level ${level}: ${ab} can't be at level ${k} yet`);
  }
  return out;
}

export function checkBuild(guides: BuiltGuide[], prevCount: number, stratz?: StatsOutcome, stratzExpected = false, known?: Set<string>, heroTalents?: HeroTalents): string[] {
  const out: string[] = [];
  if (!guides.length) return ["The build wrote no guides."];
  if (prevCount && guides.length < prevCount * 0.9) out.push(`Only ${guides.length} guides built (yesterday ${prevCount}).`);
  if (stratzExpected && stratz && stratz.tried && stratz.ok / stratz.tried < 0.5)
    out.push(`Only ${stratz.ok} of ${stratz.tried} STRATZ requests worked${stratz.error ? ` (first error: ${stratz.error.slice(0, 200)})` : ""}.`);

  const share = (test: (t: string) => boolean) => guides.filter((g) => test(g.text)).length / guides.length;
  const pct = (x: number) => `${Math.round(x * 100)}%`;
  // A neutral tier group holding at least one item that isn't an enhancement.
  const neutral = share((t) => /"Neutral Tier \d[^"]*"\s*\{[^}]*"item"\s+"item_(?!enhancement_)/.test(t));
  if (neutral < 0.9) out.push(`Only ${pct(neutral)} of guides have neutral items in their tier groups.`);
  const levels = (t: string) => (/"AbilityOrder"\s*\{([^}]*)\}/.exec(t)?.[1].match(/"\d+"\s+"[a-z]/g) ?? []).length;
  const skills = share((t) => levels(t) >= 15);
  if (skills < 0.95) out.push(`Only ${pct(skills)} of guides have a full skill order.`);
  const talents = share((t) => (/"AbilityOrder"\s*\{([^}]*)\}/.exec(t)?.[1].match(/special_bonus_(?!attributes")/g) ?? []).length >= 4);
  if (talents < 0.95) out.push(`Only ${pct(talents)} of guides have all 4 talents.`);
  const items = share((t) => /"(Early|Mid) Game[^"]*"\s*\{[^}]*"item"/.test(t));
  if (items < 0.9) out.push(`Only ${pct(items)} of guides have core items.`);
  // Items the current game doesn't have (removed by a patch, or a neutral item no longer offered).
  if (known?.size) {
    const gone = new Map<string, number>();
    for (const g of guides)
      for (const m of new Set([...g.text.matchAll(/"item"\s+"(item_[a-z0-9_]+)"/g)].map((x) => x[1]))) if (!known.has(m)) gone.set(m, (gone.get(m) ?? 0) + 1);
    if (gone.size) out.push(`Guides list items the current game doesn't have: ${[...gone].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([i, n]) => `${i} (${n} guides)`).join(", ")}.`);
  }
  const badSkills = guides.map((g) => ({ name: g.name, problems: skillOrderProblems(g.text, heroTalents) })).filter((x) => x.problems.length);
  if (badSkills.length)
    out.push(`${badSkills.length} guides have skill orders the game can't follow: ${badSkills.slice(0, 5).map((x) => `${x.name} (${x.problems[0]})`).join("; ")}.`);
  return out;
}
