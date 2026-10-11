import { mkdir, writeFile } from "node:fs/promises";
import { getJson } from "../src/http.js";

// Writes knowledge/abilities/<hero>.md for every hero: current game text, official notes and Fandom notes.
type GameAb = { name?: string; description: string; notes: string[] };
const game = (await import("node:fs")).readFileSync("knowledge/game/abilities.json", "utf8");
const gameAbilities = (JSON.parse(game) as { abilities: Record<string, GameAb> }).abilities;
const wiki = JSON.parse((await import("node:fs")).readFileSync("knowledge/wiki/heroes.json", "utf8")).heroes as Record<
  string,
  { title: string; pageEdited: string; abilities: { name: string; notes: string[] }[] }
>;
const heroAbilities = await getJson<Record<string, { abilities: string[] }>>("https://api.opendota.com/api/constants/hero_abilities", "od_hero_abilities", {
  ttlMs: 7 * 24 * 3600 * 1000,
  delayMs: 0,
});

const only = process.argv.slice(2);
await mkdir("knowledge/abilities", { recursive: true });
let n = 0;
for (const [full, h] of Object.entries(heroAbilities)) {
  const key = full.replace("npc_dota_hero_", "");
  if (only.length && !only.includes(key)) continue;
  const w = wiki[key];
  const lines = [`# ${w?.title ?? key}`, "", w ? `Wiki page last edited ${w.pageEdited.slice(0, 10)}.` : "No wiki page found.", ""];
  for (const ab of h.abilities.filter((a): a is string => typeof a === "string")) {
    const g = gameAbilities[ab];
    if (!g) continue;
    lines.push(`## ${g.name ?? ab} (\`${ab}\`)`, "", g.description.replace(/\n+/g, " "), "");
    if (g.notes.length) lines.push("Official notes:", ...g.notes.map((x) => `- ${x}`), "");
    const wn = w?.abilities.find((a) => a.name.toLowerCase() === (g.name ?? "").toLowerCase())?.notes ?? [];
    if (wn.length) lines.push("Wiki notes:", ...wn.map((x) => `- ${x}`), "");
  }
  await writeFile(`knowledge/abilities/${key}.md`, lines.join("\n"));
  n++;
}
console.log(`Wrote ${n} hero ability files to knowledge/abilities/`);
