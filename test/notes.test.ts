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
    if (items[x]?.source !== "shop" && items[x]?.source !== "neutral") bad.push(`${x} is not in the game`);
  assert.deepEqual(bad, []);
});

test("item effects come from the game values", async () => {
  const { itemEffects, counterItemsFor, KIND_COUNTERS, onlyStats } = await import("../src/item-effects.js");
  const items = (await import("../knowledge/game/items.json", { with: { type: "json" } })).default.items as Record<string, { source: string; cost: number }>;
  const inGame = (i: string) => items[i]?.source === "shop" || items[i]?.source === "neutral";
  const heal = counterItemsFor("healing", inGame, (i) => items[i]?.source === "neutral", (i) => items[i]?.cost ?? 0);
  assert.ok(heal.includes("item_spirit_vessel") && heal.includes("item_skadi"));
  assert.ok(!heal.includes("item_shivas_guard"), "Shiva's Guard has no healing reduction in the game values");
  assert.ok(heal.indexOf("item_spirit_vessel") < heal.indexOf("item_crippling_crossbow"), "shop items before neutral items");
  assert.deepEqual(itemEffects("item_butterfly").slice(0, 2), ["evasion", "attack"]);
  assert.ok(!itemEffects("item_enhancement_vast").includes("armor"), "a negative value is a penalty, not an effect");
  assert.ok(!itemEffects("item_bracer").includes("healing"), "small regen isn't worth countering");
  assert.ok(onlyStats("item_ultimate_orb"));
  const missing = Object.values(KIND_COUNTERS).flatMap((k) => k.items).filter((i) => !inGame(i));
  assert.deepEqual(missing, []);
});

test("role item lists are shop items", async () => {
  const { ROLE_ITEMS } = await import("../src/role-items.js");
  const items = (await import("../knowledge/game/items.json", { with: { type: "json" } })).default.items as Record<string, { source: string; obsolete?: boolean }>;
  const bad = Object.values(ROLE_ITEMS).flatMap((r) => [...r.laning, ...r.mid, ...r.late]).filter((i) => items[i]?.source !== "shop" || items[i]?.obsolete);
  assert.deepEqual(bad, []);
});

test("the update-time check passes on the current data, and catches a patch that removes an ability", async () => {
  const { checkData, allProblems } = await import("../src/validate.js");
  assert.deepEqual(allProblems(checkData()), []);
  const patched = { ...feed, axe: { ...feed.axe, abilities: feed.axe.abilities.filter((a) => a.title !== "Berserker's Call") } };
  const r = checkData(patched);
  assert.ok(r.counters.some((l) => l.includes('"Berserker\'s Call"')), "counter tag flagged");
  assert.ok(r.notes.some((l) => l.startsWith("axe:")), "Axe's notes that name it are flagged");
});
