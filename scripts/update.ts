// One command to bring every guide in your Steam guides folder up to date. Close Dota 2 first.
//   npm run update                 full run
//   npm run update -- --dry-run    show what would change, write nothing
//   options: --no-pull (reuse last stats), --skip-sync (don't refresh game data), --allow-dota-running
import { spawnSync, execSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";

const args = process.argv.slice(2);
const has = (f: string) => args.includes(`--${f}`);
const step = (n: number, t: string) => console.log(`\n=== ${n}. ${t} ===`);
const run = (script: string, extra: string[] = []) => {
  const r = spawnSync("npx", ["tsx", script, ...extra], { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) throw new Error(`${script} failed (exit ${r.status}).`);
};

function dotaRunning(): boolean {
  try {
    if (process.platform === "win32") return execSync('tasklist /FI "IMAGENAME eq dota2.exe"').toString().toLowerCase().includes("dota2.exe");
    return spawnSync("pgrep", ["-x", "dota2"]).status === 0;
  } catch {
    return false;
  }
}

const stale = (file: string, days: number) => !existsSync(file) || Date.now() - statSync(file).mtimeMs > days * 86400000;
/** Like run(), but a failure is a warning: the update carries on with the previous data. */
const tryRun = (script: string, extra: string[] = []) => {
  try {
    run(script, extra);
    return true;
  } catch (e) {
    console.warn(`  warning: ${e instanceof Error ? e.message : e} Carrying on with the previous data.`);
    return false;
  }
};
/** The game client version from the last game data refresh (changes with every game update). */
const clientVersion = () => {
  try {
    return String(JSON.parse(readFileSync("knowledge/game/items.json", "utf8")).clientVersion ?? "");
  } catch {
    return "";
  }
};

try {
  step(1, "Checking Dota 2 is closed");
  if (dotaRunning() && !has("allow-dota-running") && !has("dry-run")) throw new Error("Dota 2 is running. Close it and run this again.");
  console.log("OK");

  step(2, "Game data");
  if (has("skip-sync")) console.log("Skipped (--skip-sync).");
  else {
    const before = clientVersion();
    run("scripts/sync-game-data.ts");
    run("scripts/sync-talents.ts");
    const after = clientVersion();
    if (before && after && before !== after) {
      // A game update: refresh all cached game text now rather than when the week-long caches expire.
      console.log(`Game updated (client ${before} -> ${after}): refreshing hero ability text and item/ability descriptions.`);
      tryRun("scripts/sync-hero-feed.ts", ["--force"]);
      tryRun("scripts/refresh-game-text.ts");
    } else if (stale("knowledge/game/heroes.json", 7)) tryRun("scripts/sync-hero-feed.ts");
  }

  step(3, "What changed in the game");
  run("scripts/patch-watch.ts");

  step(4, "Checking hand-written notes against the game");
  run("scripts/check-notes.ts");

  step(5, "Stats and guides");
  run("src/cli.ts", ["--installed", "--install", ...(has("dry-run") ? ["--dry-run"] : []), ...(has("no-pull") ? ["--no-pull"] : [])]);
} catch (e) {
  console.error(`\nStopped: ${e instanceof Error ? e.message : e}`);
  process.exit(1);
}
