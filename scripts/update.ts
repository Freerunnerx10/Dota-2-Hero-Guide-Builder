// One command to bring every guide in your Steam guides folder up to date. Close Dota 2 first.
//   npm run update                 full run
//   npm run update -- --dry-run    show what would change, write nothing
//   options: --no-pull (reuse last stats), --skip-sync (don't refresh game data), --allow-dota-running
import { spawnSync, execSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";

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

try {
  step(1, "Checking Dota 2 is closed");
  if (dotaRunning() && !has("allow-dota-running") && !has("dry-run")) throw new Error("Dota 2 is running. Close it and run this again.");
  console.log("OK");

  step(2, "Game data");
  if (has("skip-sync")) console.log("Skipped (--skip-sync).");
  else {
    run("scripts/sync-game-data.ts");
    run("scripts/sync-talents.ts");
    if (stale("knowledge/game/heroes.json", 7)) run("scripts/sync-hero-feed.ts");
  }

  step(3, "What changed in the game");
  run("scripts/patch-watch.ts");

  step(4, "Stats and guides");
  run("src/cli.ts", ["--installed", "--install", ...(has("dry-run") ? ["--dry-run"] : []), ...(has("no-pull") ? ["--no-pull"] : [])]);
} catch (e) {
  console.error(`\nStopped: ${e instanceof Error ? e.message : e}`);
  process.exit(1);
}
