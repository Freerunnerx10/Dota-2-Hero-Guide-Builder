import { readdirSync, readFileSync } from "node:fs";

// Compact view of a hero's abilities for writing guide notes: official description, notes, Shard/Scepter, top wiki notes.
type Ab = { name: string; title: string; desc: string; notes: string[]; shard: string; scepter: string; grantedByShard: boolean };
const feed = JSON.parse(readFileSync("knowledge/game/heroes.json", "utf8")).heroes as Record<string, { abilities: Ab[] }>;
const wiki = JSON.parse(readFileSync("knowledge/wiki/heroes.json", "utf8")).heroes as Record<string, { abilities: { name: string; notes: string[] }[] }>;
const used = new Set<string>();
for (const f of readdirSync("output/guides"))
  for (const m of readFileSync(`output/guides/${f}`, "utf8").matchAll(/\n\t\t\t"\d+"\t\t"([a-z0-9_]+)"/g)) used.add(m[1]);
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

for (const key of process.argv.slice(2)) {
  console.log(`\n# ${key}`);
  for (const a of feed[key]?.abilities ?? []) {
    if (!used.has(a.name) && !a.grantedByShard) continue;
    console.log(`\n## ${a.name} | ${a.title}${a.grantedByShard ? " [shard-granted]" : ""}\n${clip(a.desc, 260)}`);
    for (const n of a.notes.slice(0, 3)) console.log(`  [note] ${clip(n, 120)}`);
    if (a.shard) console.log(`  [shard] ${clip(a.shard, 110)}`);
    if (a.scepter) console.log(`  [scepter] ${clip(a.scepter, 110)}`);
    const w = wiki[key]?.abilities.find((x) => x.name.toLowerCase() === a.title.toLowerCase());
    for (const n of (w?.notes ?? []).filter((x) => !x.startsWith(" ") && !/Shard|Scepter|Talent/.test(x)).slice(0, 3)) console.log(`  [wiki] ${clip(n, 120)}`);
  }
}
