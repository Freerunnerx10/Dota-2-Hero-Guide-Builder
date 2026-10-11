// Lists the items and abilities used by generated guides, flagging ones with no curated notes.
import { readdirSync, readFileSync } from "node:fs";
import { ABILITY_DETAILS } from "../src/ability-notes.js";
import { ABILITY_USE } from "../src/knowledge.js";
import { ITEM_NOTES } from "../src/item-notes.js";
import { HERO_ITEM_NOTES } from "../src/item-pairs.js";

const dir = "output/guides";
const items: Record<string, Set<string>> = {};
const abilities: Record<string, Set<string>> = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith(".build"))) {
  const t = readFileSync(`${dir}/${f}`, "utf8");
  const hero = f.replace(/_\d+\.build$/, "");
  (items[hero] ??= new Set());
  (abilities[hero] ??= new Set());
  for (const m of t.matchAll(/"item"\t\t"item_([a-z0-9_]+)"/g)) items[hero].add(m[1]);
  for (const m of t.matchAll(/\n\t\t\t"\d+"\t\t"([a-z0-9_]+)"/g)) abilities[hero].add(m[1]);
}
for (const hero of Object.keys(items)) {
  const noItem = [...items[hero]].filter((i) => !ITEM_NOTES[i]);
  const noHeroItem = [...items[hero]].filter((i) => !HERO_ITEM_NOTES[hero]?.[i]);
  const noAbility = [...abilities[hero]].filter((a) => !ABILITY_DETAILS[a] && !ABILITY_USE[a] && !a.startsWith("special_bonus"));
  console.log(`\n# ${hero}\nitems: ${[...items[hero]].join(" ")}\nabilities: ${[...abilities[hero]].join(" ")}`);
  console.log(`items without generic notes: ${noItem.join(" ") || "-"}\nitems without hero notes: ${noHeroItem.length}\nabilities without notes: ${noAbility.join(" ") || "-"}`);
}
