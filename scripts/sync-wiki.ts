import { mkdir, writeFile } from "node:fs/promises";
import { loadGameData } from "../src/game-data.js";
import { getJson } from "../src/http.js";
import { cleanWiki, fetchPages } from "../src/wiki.js";

// Scrapes dota2.fandom.com (MediaWiki API) for every item: infobox, removed/archived status, recent changelog.
// Output: knowledge/wiki/items.json. The game files stay the source of truth for what exists; the wiki adds history.

type OdItem = { dname?: string };
const od = await getJson<Record<string, OdItem>>("https://api.opendota.com/api/constants/items", "od_items", {
  ttlMs: 7 * 24 * 3600 * 1000,
  delayMs: 0,
});
const game = loadGameData();
if (!game) throw new Error("Run `npm run sync-game-data` first.");

const skip = (k: string) => k.startsWith("recipe_") || k.startsWith("river_painter") || k.startsWith("enhancement_") || k.startsWith("tier");
const entries = Object.entries(od).filter(([k, v]) => v.dname && !skip(k));

function infobox(text: string): Record<string, string> {
  const start = text.indexOf("{{Item infobox");
  if (start < 0) return {};
  let depth = 0;
  let end = start;
  for (let i = start; i < text.length - 1; i++) {
    if (text.startsWith("{{", i)) (depth++, i++);
    else if (text.startsWith("}}", i) && --depth === 0) {
      end = i;
      break;
    } else if (text.startsWith("}}", i)) i++;
  }
  const out: Record<string, string> = {};
  for (const line of text.slice(start + 2, end).split(/\r?\n/)) {
    const m = line.match(/^\|\s*([^=]+?)\s*=\s*(.*)$/);
    if (m && m[2].trim()) out[m[1]] = m[2].trim();
  }
  return out;
}

const verKey = (v: string) => {
  const m = v.match(/^(\d+)\.(\d+)([a-z]?)/);
  return m ? Number(m[1]) * 1e6 + Number(m[2]) * 1e3 + (m[3] ? m[3].charCodeAt(0) - 96 : 0) : 0;
};

function changelog(text: string, take = 3) {
  const out: { version: string; changes: string[] }[] = [];
  const parts = text.split("{{VersionTableElement|").slice(1);
  for (const part of parts) {
    const nl = part.indexOf("|");
    const version = part.slice(0, nl).trim();
    const lines = part
      .slice(nl + 1)
      .split(/\r?\n/)
      .map((l) => cleanWiki(l.replace(/^[*:\s]+/, "")))
      .filter((l) => l && l !== "}}");
    out.push({ version, changes: lines });
  }
  return out.sort((a, b) => verKey(b.version) - verKey(a.version)).slice(0, take);
}

const titles = entries.map(([, v]) => v.dname!);
const pages = await fetchPages(titles, "item");
const logs = await fetchPages(titles.map((t) => `${t}/Changelogs`), "log");

const items: Record<string, unknown> = {};
let newest = 0;
let newestLabel = "";
const conflicts: string[] = [];
const noPage: string[] = [];

for (const [key, v] of entries) {
  const gameItem = game.items[`item_${key}`];
  const current = !!gameItem && gameItem.source !== "other";
  const page = pages.get(v.dname!);
  if (!page) {
    if (current) noPage.push(key);
    continue;
  }
  const info = infobox(page.content);
  const removed = /^true$/i.test(info.removed ?? "") || page.content.includes("{{Archived}}");
  const log = logs.get(`${v.dname}/Changelogs`);
  const recent = log ? changelog(log.content) : [];
  if (recent[0] && verKey(recent[0].version) > newest) {
    newest = verKey(recent[0].version);
    newestLabel = `${recent[0].version} (${v.dname})`;
  }
  if (current && removed) conflicts.push(`${key}: game says current, wiki says removed`);
  if (!current && !removed && gameItem) conflicts.push(`${key}: not obtainable in game files, wiki does not mark it removed`);
  items[key] = {
    title: v.dname,
    url: `https://dota2.fandom.com/wiki/${encodeURIComponent(v.dname!.replace(/ /g, "_"))}`,
    pageEdited: page.timestamp,
    removedOnWiki: removed,
    currentInGame: current,
    infobox: info,
    latestChanges: recent,
    changelogEdited: log?.timestamp,
  };
}

await mkdir("knowledge/wiki", { recursive: true });
await writeFile(
  "knowledge/wiki/items.json",
  JSON.stringify(
    { fetchedAt: new Date().toISOString(), gameClient: game.clientVersion, newestItemChangeOnWiki: newestLabel, conflicts, itemsWithoutWikiPage: noPage, items },
    null,
    1,
  ),
);
console.log(`Saved ${Object.keys(items).length} wiki item pages. Newest item change recorded on the wiki: ${newestLabel || "none"}.`);
console.log(`Conflicts with game files: ${conflicts.length}${conflicts.length ? "\n  " + conflicts.slice(0, 25).join("\n  ") : ""}`);
console.log(`Current items with no wiki page: ${noPage.length} ${noPage.slice(0, 15).join(" ")}`);
