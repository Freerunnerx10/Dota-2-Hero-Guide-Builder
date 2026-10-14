// Checks the hand-written notes and counter tags against the current game data (knowledge/game/heroes.json):
// abilities named must exist on that hero, notes must not name another hero's ability, and an ability that
// needs Aghanim's Scepter/Shard must say so.
import { test } from "node:test";
import assert from "node:assert/strict";
import { HERO_TAGS } from "../src/counters.js";
import { HERO_NOTES } from "../src/hero-notes.js";
import { loadHeroFeed } from "../src/hero-feed.js";

const feed = loadHeroFeed()!;
const own = (hero: string) => new Map((feed[hero]?.abilities ?? []).map((a) => [a.title, a.grantedByScepter ? "Scepter" : a.grantedByShard ? "Shard" : ""]));
const GENERIC = new Set(["Blink", "Stolen Spell", "Invoked Spell", "Devoured Ability", "Return", "Hex"]);

test("every hero has notes and counter tags", () => {
  const missingNotes = Object.keys(feed).filter((h) => !HERO_NOTES[h]);
  const missingTags = Object.keys(feed).filter((h) => !HERO_TAGS[h]);
  assert.deepEqual(missingNotes, []);
  assert.deepEqual(missingTags, []);
});

test("counter tags name abilities the hero has", () => {
  const bad: string[] = [];
  for (const [hero, tags] of Object.entries(HERO_TAGS))
    for (const t of tags) if (t.ability && !own(hero).has(t.ability)) bad.push(`${hero}: ${t.ability}`);
  assert.deepEqual(bad, []);
});

test("notes don't name other heroes' abilities, and mention Aghanim's when needed", () => {
  const foreign = new Map<string, string[]>();
  for (const [hero, h] of Object.entries(feed))
    for (const a of h.abilities) if (a.title.length >= 5 && !GENERIC.has(a.title)) foreign.set(a.title, [...(foreign.get(a.title) ?? []), hero]);
  const bad: string[] = [];
  for (const [hero, notes] of Object.entries(HERO_NOTES)) {
    const mine = own(hero);
    for (const n of notes) {
      let rest = n.text;
      for (const name of [...mine.keys()].sort((a, b) => b.length - a.length)) rest = rest.split(name).join(" ");
      for (const [name, owners] of foreign)
        if (!mine.has(name) && new RegExp(`(?<![\\w'])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w'])`).test(rest))
          bad.push(`${hero}: names "${name}" (${owners.join(", ")})`);
      for (const [name, item] of mine)
        if (item && n.text.includes(name) && !n.text.includes("Aghanim")) bad.push(`${hero}: "${name}" needs Aghanim's ${item}`);
      if (n.section === "ability" && n.ref && !mine.has(n.ref)) bad.push(`${hero}: no ability "${n.ref}"`);
    }
  }
  assert.deepEqual(bad, []);
});

test("ability counters name abilities the hero has, and say when Aghanim's is needed", async () => {
  const { ABILITY_COUNTERS, ITEM_COUNTERED_BY, ITEM_COUNTERS } = await import("../src/counters.js");
  const items = (await import("../knowledge/game/items.json", { with: { type: "json" } })).default.items as Record<string, { source: string }>;
  const bad: string[] = [];
  for (const a of ABILITY_COUNTERS) {
    const mine = own(a.hero);
    if (!mine.has(a.ability)) bad.push(`${a.hero}: no ability "${a.ability}"`);
    else if ((mine.get(a.ability) || undefined) !== a.needs && mine.get(a.ability)) bad.push(`${a.hero}: "${a.ability}" needs Aghanim's ${mine.get(a.ability)}`);
  }
  for (const x of [...ITEM_COUNTERED_BY.flatMap((e) => [e.item, ...e.items]), ...ITEM_COUNTERS.map((e) => e.item)])
    if (items[x]?.source !== "shop") bad.push(`${x} is not a shop item`);
  assert.deepEqual(bad, []);
});
