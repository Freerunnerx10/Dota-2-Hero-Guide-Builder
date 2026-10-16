// After a game update: what changed since the last run (Valve's patch notes plus a check of item costs and
// components, ability text, cooldowns, mana costs and talents), so you know which guides moved.
// Reads the synced knowledge/game files; stores a fingerprint in knowledge/game/fingerprint.json.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { loadGameData, loadPatch, loadTalents } from "../src/game-data.js";
import { loadHeroFeed } from "../src/hero-feed.js";
import { writeIfChanged } from "../src/files.js";

const FILE = "knowledge/game/fingerprint.json";
const hash = (v: unknown) => createHash("sha1").update(JSON.stringify(v)).digest("hex").slice(0, 12);

const game = loadGameData();
const feed = loadHeroFeed() ?? {};
const talents = loadTalents();
const patch = loadPatch();

const entries: Record<string, string> = {};
for (const [key, it] of Object.entries(game?.items ?? {})) if (it.source !== "other") entries[`item:${key}`] = hash([it.cost, it.components, it.neutralTier]);
for (const [hero, h] of Object.entries(feed)) {
  for (const a of h.abilities) entries[`ability:${hero}:${a.name}`] = hash([a.desc, a.cooldown, a.mana, a.shard, a.scepter]);
  entries[`talents:${hero}`] = hash(talents[hero] ?? []);
}

const prev = existsSync(FILE) ? (JSON.parse(readFileSync(FILE, "utf8")) as { clientVersion: string; patch: string; entries: Record<string, string> }) : undefined;
await writeIfChanged(FILE, JSON.stringify({ clientVersion: game?.clientVersion ?? "", patch: patch?.current ?? "", entries }, null, 1));

console.log(`Patch ${patch?.current ?? "?"}, client ${game?.clientVersion ?? "?"}.`);
if (!prev) {
  console.log("First run: baseline saved. Changes are reported from the next game update.");
} else {
  const changed = new Set<string>();
  for (const k of new Set([...Object.keys(prev.entries), ...Object.keys(entries)])) if (prev.entries[k] !== entries[k]) changed.add(k);
  const heroes = new Set([...changed].filter((k) => !k.startsWith("item:")).map((k) => k.split(":")[1]));
  const items = [...changed].filter((k) => k.startsWith("item:")).map((k) => k.slice(10));
  console.log(prev.clientVersion === game?.clientVersion ? "Same client build as last run." : `Client ${prev.clientVersion} -> ${game?.clientVersion}.`);
  console.log(`Heroes changed (${heroes.size}): ${[...heroes].sort().join(", ") || "none"}`);
  console.log(`Items changed (${items.length}): ${items.sort().join(", ") || "none"}`);
  if (prev.patch && prev.patch !== patch?.current) console.log(`New patch: ${prev.patch} -> ${patch?.current}. Guide titles will show ${patch?.current}.`);
}
const notes = patch?.patches[patch.current] ?? [];
const heroNotes = new Set(notes.filter((n) => n.kind === "hero").map((n) => n.owner));
console.log(`Valve's ${patch?.current} notes: ${notes.length} lines, ${heroNotes.size} heroes. Guides show each hero's lines under RECENT CHANGES.`);
