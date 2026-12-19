// After a build: stop (exit 1) when the guides look wrong, so the daily build doesn't publish them and you get a
// failed-run alert instead. Usage: check-build.ts <new guides dir> [<previous guides dir>] [<stats file>] [<previous stats file>]
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { checkBuild } from "../src/data-checks.js";

/** Every item the current game has: shop items, neutral items and enhancements (from the synced game data). */
function knownItems(): Set<string> | undefined {
  const items = "knowledge/game/items.json";
  if (!existsSync(items)) return undefined;
  const all = JSON.parse(readFileSync(items, "utf8")).items as Record<string, { source: string; obsolete?: boolean }>;
  const known = new Set(Object.entries(all).filter(([, v]) => v.source !== "other" && !v.obsolete).map(([k]) => k));
  const neutrals = "knowledge/game/neutrals.json";
  if (existsSync(neutrals))
    for (const t of JSON.parse(readFileSync(neutrals, "utf8")).tiers ?? []) {
      for (const i of t.trinkets ?? []) known.add(i);
      for (const pool of Object.values(t.enhancements ?? {})) for (const i of Object.keys(pool as object)) known.add(i);
    }
  return known;
}

function heroTalents() {
  const file = "knowledge/game/talents.json";
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).heroes : undefined;
}

/** All games behind a stats file (every hero/position). */
function totalGames(file?: string): number {
  if (!file || !existsSync(file)) return 0;
  const st = JSON.parse(readFileSync(file, "utf8")).stats ?? [];
  return (Array.isArray(st) ? st : Object.values(st)).reduce((t: number, s: { matches?: number }) => t + (s.matches ?? 0), 0);
}

export function runCheckBuild(dir: string, prevDir?: string, statsFile = "knowledge/stats/latest.json", prevStatsFile?: string): string[] {
  const list = (d: string) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith(".build")) : []);
  const guides = list(dir).map((name) => ({ name, text: readFileSync(join(dir, name), "utf8") }));
  const stratz = existsSync(statsFile) ? JSON.parse(readFileSync(statsFile, "utf8")).stratz : undefined;
  const problems = checkBuild(guides, prevDir ? list(prevDir).length : 0, stratz, !!process.env.STRATZ_TOKEN, knownItems(), heroTalents());
  // A sudden fall in games means a partial week or a source problem, not a change in how people play (19/12/2026:
  // about 180,000 games against 1,170,000 the day before).
  const now = totalGames(statsFile);
  const before = totalGames(prevStatsFile);
  if (before && now < before * 0.5) problems.push(`The stats cover ${now.toLocaleString("en-GB")} games, under half of last time's ${before.toLocaleString("en-GB")}. STRATZ may have served a partial week.`);
  return problems;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [dir = "cloud/guides", prev, stats, prevStats] = process.argv.slice(2);
  const problems = runCheckBuild(dir, prev, stats, prevStats);
  if (!problems.length) console.log("Build check: guides look right.");
  for (const p of problems) console.log(process.env.GITHUB_ACTIONS ? `::error title=Build check::${p}` : `PROBLEM: ${p}`);
  if (problems.length) process.exit(1);
}
