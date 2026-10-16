import { mkdir, writeFile } from "node:fs/promises";
import { getJson, getText } from "../src/http.js";
import { writeIfChanged } from "../src/files.js";

// Compares OpenDota's ability text with the game's own localization (current client) and stores the
// game description plus the official notes for every hero ability: knowledge/game/abilities.json.
const BASE = "https://raw.githubusercontent.com/dotabuff/d2vpkr/master/dota";
const OD = "https://api.opendota.com/api/constants";
const week = { ttlMs: 7 * 24 * 3600 * 1000, delayMs: 300 };

type OdAb = { dname?: string; desc?: string; attrib?: { key: string; value: string | string[] }[] };
const [loc, heroAbilities, odAbilities] = await Promise.all([
  getText(`${BASE}/resource/localization/abilities_english.txt`, "game_abilities_english", { ttlMs: 0, delayMs: 300 }),
  getJson<Record<string, { abilities: string[] }>>(`${OD}/hero_abilities`, "od_hero_abilities", week),
  getJson<Record<string, OdAb>>(`${OD}/abilities`, "od_abilities", week),
]);

interface Entry { name?: string; description?: string; notes: string[] }
const entries = new Map<string, Entry>();
const re = /^\s*"DOTA_Tooltip_ability_([A-Za-z0-9_]+?)(_Description|_Note\d+|_Lore)?"\s+"(.*)"\s*$/;
for (const line of loc.split(/\r?\n/)) {
  const m = line.match(re);
  if (!m) continue;
  const [, key, suffix, raw] = m;
  const text = raw.replace(/\\n/g, "\n").replace(/\\"/g, '"');
  const e = entries.get(key) ?? { notes: [] };
  if (!suffix) e.name = text;
  else if (suffix === "_Description") e.description = text;
  else if (suffix.startsWith("_Note")) e.notes[Number(suffix.slice(5))] = text;
  entries.set(key, e);
}

const fill = (s: string, ab?: OdAb) =>
  s.replace(/%([a-z0-9_]+)%/gi, (m, k: string) => {
    const a = ab?.attrib?.find((x) => x.key === k);
    return a ? (Array.isArray(a.value) ? a.value.join("/") : String(a.value)) : m;
  }).replace(/%%/g, "%");

const norm = (s = "") => new Set(s.toLowerCase().replace(/<[^>]+>|%[^%]*%|[^a-z ]/g, " ").split(/\s+/).filter((w) => w.length > 3));
const similarity = (a: string, b: string) => {
  const x = norm(a), y = norm(b);
  if (!x.size || !y.size) return 1;
  let hit = 0;
  for (const w of x) if (y.has(w)) hit++;
  return hit / Math.max(x.size, y.size);
};

const out: Record<string, { name?: string; description: string; notes: string[]; odMatches: boolean }> = {};
const stale: string[] = [];
let total = 0;
for (const hero of Object.values(heroAbilities))
  for (const ab of hero.abilities) {
    if (typeof ab !== "string" || !ab || ab.startsWith("generic") || ab.startsWith("special_bonus") || out[ab]) continue;
    const e = entries.get(ab);
    if (!e?.description) continue;
    total++;
    const description = fill(e.description, odAbilities[ab]);
    const odMatches = similarity(description, odAbilities[ab]?.desc ?? "") >= 0.6;
    if (!odMatches) stale.push(ab);
    out[ab] = {
      name: e.name,
      description,
      notes: e.notes.filter(Boolean).map((n) => fill(n, odAbilities[ab])),
      odMatches,
    };
  }

await mkdir("knowledge/game", { recursive: true });
await writeIfChanged("knowledge/game/abilities.json", JSON.stringify({ fetchedAt: new Date().toISOString(), abilities: out }, null, 1));
console.log(`Stored ${total} hero abilities from the game localization.`);
console.log(`OpenDota text differs from the game text for ${stale.length}: ${stale.slice(0, 40).join(" ")}`);
