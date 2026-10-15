// Checks the hand-written data against the current game: hero notes, counter tags, ability counters and item lists.
// Run by `npm test` and by every update (scripts/check-notes.ts), so a patch that removes or renames an ability or
// item is reported before guides are published. Each problem is one line of plain text.
import { existsSync, readFileSync } from "node:fs";
import { ABILITY_COUNTERS, HERO_TAGS, ITEM_COUNTERED_BY, ITEM_COUNTERS } from "./counters.js";
import { loadHeroFeed, type FeedHero } from "./hero-feed.js";
import { HERO_NOTES } from "./hero-notes.js";
import { KIND_COUNTERS } from "./item-effects.js";
import { ROLE_ITEMS } from "./role-items.js";
import { INVOKER_RECIPES, ORB_NAME, type Orb } from "./invoker.js";

/** Ability names too generic to count as "another hero's ability" when they appear in a note. */
const GENERIC = new Set(["Blink", "Stolen Spell", "Invoked Spell", "Devoured Ability", "Return", "Hex"]);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

type Items = Record<string, { source: string; obsolete?: boolean }>;
/** Each hero's ability names when the notes last passed this check. Lets the check spot names a patch removed. */
export type Baseline = Record<string, string[]>;
export const BASELINE_FILE = "knowledge/game/notes-baseline.json";

export function loadBaseline(file = BASELINE_FILE): Baseline | undefined {
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).heroes : undefined;
}

export function baselineFrom(feed: Record<string, FeedHero>): Baseline {
  return Object.fromEntries(Object.entries(feed).map(([h, f]) => [h, f.abilities.map((a) => a.title).sort()]));
}

export function loadItems(file = "knowledge/game/items.json"): Items {
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).items : {};
}

/** Every problem found, grouped by what to fix. Empty lists mean everything matches the current game. */
export function checkData(feed: Record<string, FeedHero> = loadHeroFeed() ?? {}, items: Items = loadItems(), baseline: Baseline | undefined = loadBaseline()) {
  const own = (hero: string) =>
    new Map((feed[hero]?.abilities ?? []).map((a) => [a.title, a.grantedByScepter ? "Scepter" : a.grantedByShard ? "Shard" : ""]));
  const inGame = (i: string) => (items[i]?.source === "shop" || items[i]?.source === "neutral") && !items[i]?.obsolete;

  const missing: string[] = [];
  for (const h of Object.keys(feed)) {
    if (!HERO_NOTES[h]) missing.push(`${feed[h].title}: no hero notes (src/hero-notes.ts)`);
    if (!HERO_TAGS[h]) missing.push(`${feed[h].title}: no counter tags (src/counters.ts HERO_TAGS)`);
  }

  const counters: string[] = [];
  for (const [hero, tags] of Object.entries(HERO_TAGS))
    for (const t of tags) if (t.ability && !own(hero).has(t.ability)) counters.push(`${hero}: counter tag names "${t.ability}", which the hero doesn't have`);
  for (const a of ABILITY_COUNTERS) {
    const ab = feed[a.hero]?.abilities.find((x) => x.title === a.ability);
    if (!ab) {
      counters.push(`${a.hero}: ability counter names "${a.ability}", which the hero doesn't have`);
      continue;
    }
    // An ability Aghanim's grants must say so; "needs" on any other ability means an Aghanim's upgrade, which
    // must exist in that ability's own text.
    const granted = ab.grantedByScepter ? "Scepter" : ab.grantedByShard ? "Shard" : undefined;
    if (granted && a.needs !== granted) counters.push(`${a.hero}: "${a.ability}" is granted by Aghanim's ${granted} (set needs: "${granted}")`);
    if (!granted && a.needs === "Scepter" && !ab.scepter) counters.push(`${a.hero}: "${a.ability}" has no Aghanim's Scepter upgrade any more`);
    if (!granted && a.needs === "Shard" && !ab.shard) counters.push(`${a.hero}: "${a.ability}" has no Aghanim's Shard upgrade any more`);
  }

  // Invoker recipes: each spell must exist, and every orb in its recipe must be named in its description.
  const invoker = feed.invoker?.abilities ?? [];
  if (invoker.length)
    for (const [spell, recipe] of Object.entries(INVOKER_RECIPES)) {
      const ab = invoker.find((a) => a.title === spell);
      if (!ab) counters.push(`invoker: recipe for "${spell}", which Invoker doesn't have (src/invoker.ts)`);
      else for (const o of new Set(recipe.split(""))) if (!ab.desc.includes(ORB_NAME[o as Orb])) counters.push(`invoker: "${spell}" recipe uses ${ORB_NAME[o as Orb]}, which its description doesn't mention`);
    }

  const notes: string[] = [];
  const foreign = new Map<string, string[]>();
  for (const [hero, h] of Object.entries(feed))
    for (const a of h.abilities) if (a.title.length >= 5 && !GENERIC.has(a.title)) foreign.set(a.title, [...(foreign.get(a.title) ?? []), hero]);
  for (const [hero, list] of Object.entries(HERO_NOTES)) {
    if (!feed[hero]) {
      notes.push(`${hero}: hero not in the game data`);
      continue;
    }
    const mine = own(hero);
    for (const n of list) {
      let rest = n.text;
      for (const name of [...mine.keys()].sort((a, b) => b.length - a.length)) rest = rest.split(name).join(" ");
      for (const [name, owners] of foreign)
        if (!mine.has(name) && new RegExp(`(?<![\\w'])${escapeRe(name)}(?![\\w'])`).test(rest))
          notes.push(`${hero}: note names "${name}" (${owners.join(", ")}'s ability): "${n.text.slice(0, 60)}…"`);
      for (const [name, item] of mine)
        if (item && n.text.includes(name) && !n.text.includes("Aghanim")) notes.push(`${hero}: note mentions "${name}" without saying it needs Aghanim's ${item}`);
      if (n.section === "ability" && n.ref && !mine.has(n.ref)) notes.push(`${hero}: skill tip is for "${n.ref}", which the hero doesn't have`);
      // Names the hero had when the notes were last checked, but has no longer (removed or renamed by a patch).
      for (const gone of (baseline?.[hero] ?? []).filter((t) => !mine.has(t) && t.length >= 4))
        if (new RegExp(`(?<![\\w'])${escapeRe(gone)}(?![\\w'])`).test(n.text))
          notes.push(`${hero}: note names "${gone}", which the hero no longer has: "${n.text.slice(0, 60)}…"`);
    }
  }

  const itemLists: string[] = [];
  const check = (where: string, list: string[]) => {
    for (const i of list) if (!inGame(i)) itemLists.push(`${where}: "${i}" is not in the game`);
  };
  check("ITEM_COUNTERS", ITEM_COUNTERS.map((e) => e.item));
  check("ITEM_COUNTERED_BY", ITEM_COUNTERED_BY.flatMap((e) => [e.item, ...e.items]));
  check("KIND_COUNTERS", Object.values(KIND_COUNTERS).flatMap((k) => k.items));
  for (const [pos, r] of Object.entries(ROLE_ITEMS)) check(`ROLE_ITEMS pos ${pos}`, [...r.laning, ...r.mid, ...r.late]);
  // Role lists are shop-only (they're bought, not dropped).
  for (const [pos, r] of Object.entries(ROLE_ITEMS))
    for (const i of [...r.laning, ...r.mid, ...r.late]) if (inGame(i) && items[i]?.source !== "shop") itemLists.push(`ROLE_ITEMS pos ${pos}: "${i}" is not a shop item`);

  return { missing, counters, notes, items: itemLists };
}

/** All problems as one list. */
export const allProblems = (r: ReturnType<typeof checkData>) => [...r.missing, ...r.counters, ...r.notes, ...r.items];
