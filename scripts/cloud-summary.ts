// Compares two folders of built guides (yesterday's and today's) and writes a plain-English summary of what changed
// in each guide's advice: items that moved group, were added or dropped, skill order and talent changes.
// Used by the daily cloud build (.github/workflows/daily-build.yml); the summary shows on the run's page.
//   npx tsx scripts/cloud-summary.ts <previous dir> <new dir> [out.md]
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { Constants } from "../src/constants.js";
import { child, nodes, parseOrdered, str } from "../src/kv-ordered.js";
import { adviceDiffers } from "../src/stability.js";
import { notesReviewMarkdown } from "../src/notes-review.js";

interface Shape { title: string; hero: string; groups: Map<string, string>; order: Map<number, string> }

function shape(text: string): Shape {
  const root = nodes(child(parseOrdered(text), "guidedata"));
  const groups = new Map<string, string>();
  for (const cat of nodes(child(nodes(child(root, "ItemBuild")), "Items")))
    for (const n of nodes(cat.value)) if (!groups.has(str(n.value))) groups.set(str(n.value), cat.key.replace(/^#DOTA_Item_Build_/, "").replace(/_/g, " "));
  const order = new Map(nodes(child(nodes(child(root, "AbilityBuild")), "AbilityOrder")).map((n) => [Number(n.key), str(n.value)] as const));
  return { title: str(child(root, "Title")), hero: str(child(root, "Hero")), groups, order };
}

/** Lines describing how a guide's advice changed. */
export function describeChange(c: Constants, before: string, after: string): string[] {
  const a = shape(before);
  const b = shape(after);
  const item = (i: string) => c.item(i)?.dname ?? i.replace(/^item_(enhancement_)?/, "").replace(/_/g, " ");
  const skill = (s: string) => (s === "special_bonus_attributes" ? "Attribute Bonus" : s.startsWith("special_bonus") ? c.talent(s)?.title ?? s : c.feedAbility(s)?.title ?? c.abilityDisplay(s));
  const lines: string[] = [];
  for (const [i, g] of b.groups) {
    const was = a.groups.get(i);
    if (!was) lines.push(`added ${item(i)} (${g})`);
    else if (was !== g) lines.push(`${item(i)}: ${was} → ${g}`);
  }
  for (const [i, g] of a.groups) if (!b.groups.has(i)) lines.push(`dropped ${item(i)} (was ${g})`);
  const levels = [...new Set([...a.order.keys(), ...b.order.keys()])].sort((x, y) => x - y);
  // Talents sit at keys 27-30 since 7.40 (tiers 10/15/20/25); older guides used the tier level as the key.
  const isTalent = (o: Map<number, string>, l: number) => !!o.get(l)?.startsWith("special_bonus") && o.get(l) !== "special_bonus_attributes";
  const talentAt = (o: Map<number, string>, tier: number) => o.get(27 + [10, 15, 20, 25].indexOf(tier)) ?? (isTalent(o, tier) ? o.get(tier) : undefined);
  const skills = levels.filter((l) => !isTalent(a.order, l) && !isTalent(b.order, l) && a.order.get(l) !== b.order.get(l));
  if (skills.length) lines.push(`skill order changed at level ${skills.join(", ")}`);
  for (const l of [10, 15, 20, 25]) {
    const [x, y] = [talentAt(a.order, l), talentAt(b.order, l)];
    if (x && y && x !== y) lines.push(`level ${l} talent: ${skill(x)} → ${skill(y)}`);
  }
  if (!lines.length) lines.push("text or numbers changed (tooltips, notes or game values)");
  return lines;
}

/** One line about how much data the stats rest on, so a thin day (e.g. no STRATZ) is obvious. */
export function dataLine(statsFile = "knowledge/stats/latest.json"): string {
  if (!existsSync(statsFile)) return "";
  const file = JSON.parse(readFileSync(statsFile, "utf8"));
  const stats = Object.values<{ matches: number; sources: string[] }>(file.stats ?? {});
  if (!stats.length) return "";
  const m = stats.map((x) => x.matches).sort((a, b) => a - b);
  const median = m[Math.floor(m.length / 2)];
  const stratz = stats.some((x) => x.sources.includes("STRATZ"));
  const line = `Data: ${stats.length} hero/positions, a median of ${median.toLocaleString("en-GB")} games each, from ${stratz ? "STRATZ and OpenDota" : "OpenDota only"}.`;
  const run: { tried: number; ok: number; failed: number; error?: string } | undefined = file.stratz;
  const why = run?.error ? `\n> STRATZ: ${run.ok} of ${run.tried} requests worked. First error: \`${run.error.replace(/`/g, "'").slice(0, 400)}\`` : "";
  if (stratz) return run?.failed ? `${line}${why ? `\n${why}` : ""}` : line;
  return `${line}\n\n> **Warning:** no STRATZ data. Guides built from this few games are rough; don't publish them until STRATZ data comes through.${why || "\n> (Is the `STRATZ_TOKEN` secret set, and can GitHub reach STRATZ?)"}`;
}

export async function summarise(prevDir: string, newDir: string): Promise<string> {
  const c = await Constants.load();
  const list = (d: string) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith(".build")) : []);
  const before = new Set(list(prevDir));
  const after = list(newDir);
  const changed: string[] = [];
  const added: string[] = [];
  let same = 0;
  for (const f of after.sort()) {
    const text = readFileSync(join(newDir, f), "utf8");
    const title = shape(text).title;
    if (!before.has(f)) {
      added.push(`- ${title}`);
      continue;
    }
    const old = readFileSync(join(prevDir, f), "utf8");
    if (!adviceDiffers(old, text)) {
      same++;
      continue;
    }
    changed.push(`- **${title}**: ${describeChange(c, old, text).join("; ")}`);
  }
  const removed = [...before].filter((f) => !after.includes(f)).map((f) => `- ${f.replace(/\.build$/, "")}`);
  const date = new Date().toISOString().slice(0, 10);
  const review = notesReviewMarkdown(c.patch, c.feed ?? {});
  return [
    `## Daily guide build, ${date}`,
    "",
    `${after.length} guide${after.length === 1 ? "" : "s"} built: **${changed.length} changed**, ${added.length} new, ${same} unchanged${removed.length ? `, ${removed.length} no longer built` : ""}.`,
    dataLine(),
    before.size ? "" : "_First run: nothing to compare with yet._",
    ...(review ? ["", review] : []),
    ...(changed.length ? ["", "### Changed", ...changed] : []),
    ...(added.length && before.size ? ["", "### New guides (a hero is now played in this position)", ...added] : []),
    ...(removed.length ? ["", "### No longer built (position played too little)", ...removed] : []),
    "",
    "On your PC: close Dota 2, run **Update-Guides-From-Cloud.bat**, check the preview, fully restart Steam, then publish from Dota.",
  ].join("\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [prev, next, out] = process.argv.slice(2);
  const md = await summarise(prev, next);
  if (out) writeFileSync(out, md + "\n");
  console.log(md);
}
