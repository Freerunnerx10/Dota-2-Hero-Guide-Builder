// After syncing game data: stop (exit 1) when it looks wrong, e.g. a game file changed layout and nothing was read.
// Compares with the last committed copy (git) to catch sudden drops. Runs in the daily build and in Update-Guides.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { checkGameData, type GameSnapshot } from "../src/data-checks.js";

const FILES = { items: "knowledge/game/items.json", neutrals: "knowledge/game/neutrals.json", talents: "knowledge/game/talents.json", feed: "knowledge/game/heroes.json", ids: "knowledge/game/ids.json", text: "knowledge/game/item-text.json", patch: "knowledge/game/patch.json" };

/* eslint-disable @typescript-eslint/no-explicit-any */
function snapshot(read: (file: string) => string | undefined): GameSnapshot | undefined {
  const json = (f: string) => {
    const t = read(f);
    return t ? JSON.parse(t) : undefined;
  };
  const items = json(FILES.items);
  if (!items) return undefined;
  const talents = json(FILES.talents)?.heroes ?? {};
  const feed = json(FILES.feed)?.heroes ?? {};
  return {
    items,
    neutrals: json(FILES.neutrals)?.tiers ?? [],
    talents,
    feedHeroes: Array.isArray(feed) ? feed.map((h: any) => h.name ?? h) : Object.keys(feed),
    itemIds: Object.keys(json(FILES.ids)?.items ?? {}).length,
    itemTexts: Object.keys(json(FILES.text)?.items ?? {}).length,
    patch: json(FILES.patch)?.current,
  };
}

export function runCheckGameData(): string[] {
  const now = snapshot((f) => (existsSync(f) ? readFileSync(f, "utf8") : undefined));
  if (!now) return ["knowledge/game/items.json is missing."];
  const prev = snapshot((f) => {
    try {
      return execFileSync("git", ["show", `HEAD:${f}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 });
    } catch {
      return undefined;
    }
  });
  return checkGameData(now, prev);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = runCheckGameData();
  if (!problems.length) console.log("Game data check: looks right.");
  for (const p of problems) console.log(process.env.GITHUB_ACTIONS ? `::error title=Game data check::${p}` : `PROBLEM: ${p}`);
  if (problems.length) process.exit(1);
}
