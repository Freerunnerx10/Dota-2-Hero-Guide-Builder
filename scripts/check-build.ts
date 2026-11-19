// After a build: stop (exit 1) when the guides look wrong, so the daily build doesn't publish them and you get a
// failed-run alert instead. Usage: check-build.ts <new guides dir> [<previous guides dir>] [<stats file>]
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { checkBuild } from "../src/data-checks.js";

export function runCheckBuild(dir: string, prevDir?: string, statsFile = "knowledge/stats/latest.json"): string[] {
  const list = (d: string) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith(".build")) : []);
  const guides = list(dir).map((name) => ({ name, text: readFileSync(join(dir, name), "utf8") }));
  const stratz = existsSync(statsFile) ? JSON.parse(readFileSync(statsFile, "utf8")).stratz : undefined;
  return checkBuild(guides, prevDir ? list(prevDir).length : 0, stratz, !!process.env.STRATZ_TOKEN);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [dir = "cloud/guides", prev, stats] = process.argv.slice(2);
  const problems = runCheckBuild(dir, prev, stats);
  if (!problems.length) console.log("Build check: guides look right.");
  for (const p of problems) console.log(process.env.GITHUB_ACTIONS ? `::error title=Build check::${p}` : `PROBLEM: ${p}`);
  if (problems.length) process.exit(1);
}
