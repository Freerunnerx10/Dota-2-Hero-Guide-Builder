import { mkdir, writeFile } from "node:fs/promises";
import { getJson } from "../src/http.js";
import { cleanWiki, fetchPages } from "../src/wiki.js";

// Scrapes each hero's Fandom page for ability notes (how abilities work and interact): knowledge/wiki/heroes.json.
// Ability pages on the wiki are maintained much better than item pages, but pageEdited is stored so staleness is visible.
const od = await getJson<Record<string, { localized_name: string; name: string }>>("https://api.opendota.com/api/constants/heroes", "od_heroes", {
  ttlMs: 7 * 24 * 3600 * 1000,
  delayMs: 0,
});
const heroes = Object.values(od);
const wikiTitle = (n: string) => (n === "Ring Master" ? "Ringmaster" : n);
const pages = await fetchPages(heroes.map((h) => wikiTitle(h.localized_name)), "hero");

const label: Record<string, string> = { Shardnotes: "Shard", Aghsnotes: "Scepter", Talnotes: "Talent", Facetnotes: "Facet" };

function abilityBlocks(text: string) {
  const out: { name: string; notes: string[] }[] = [];
  for (const block of text.split("{{Ability\n").slice(1)) {
    const name = block.match(/\|\s*name\s*=\s*(.*)/)?.[1]?.trim();
    const i = block.indexOf("| notes");
    if (!name || i < 0) continue;
    const notes: string[] = [];
    for (const line of block.slice(i).split(/\r?\n/).slice(0)) {
      if (!/^\s*[|*]?\s*\**/.test(line) || !line.trim().startsWith("*")) continue;
      if (/\{\{(#|calc|ValueColor|#expr)/.test(line)) continue; // computed values do not survive scraping
      const tag = line.match(/\{\{cf\|(Shardnotes|Aghsnotes|Talnotes|Facetnotes)\}\}/)?.[1];
      const depth = line.match(/^\s*(\*+)/)![1].length;
      const text = cleanWiki(line.replace(/^\s*\*+/, "").replace(/\{\{cf\|(Shardnotes|Aghsnotes|Talnotes|Facetnotes)\}\}/, ""));
      if (text.length > 3) notes.push(`${"  ".repeat(depth - 1)}${tag ? `[${label[tag]}] ` : ""}${text}`);
    }
    out.push({ name, notes });
  }
  return out;
}

const result: Record<string, unknown> = {};
const missing: string[] = [];
for (const h of heroes) {
  const page = pages.get(wikiTitle(h.localized_name));
  if (!page) {
    missing.push(h.localized_name);
    continue;
  }
  result[h.name.replace("npc_dota_hero_", "")] = {
    title: h.localized_name,
    pageEdited: page.timestamp,
    abilities: abilityBlocks(page.content),
  };
}
await mkdir("knowledge/wiki", { recursive: true });
await writeFile("knowledge/wiki/heroes.json", JSON.stringify({ fetchedAt: new Date().toISOString(), heroes: result }, null, 1));
const edited = Object.values(result as Record<string, { pageEdited: string }>).map((r) => r.pageEdited).sort();
console.log(`Saved ${Object.keys(result).length} hero pages. Oldest edit ${edited[0]}, newest ${edited.at(-1)}. Missing: ${missing.join(", ") || "none"}`);
