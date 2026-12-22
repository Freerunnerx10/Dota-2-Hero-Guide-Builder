// One command to bring every guide in your Steam guides folder up to date. Close Dota 2 first.
//   npm run update                 full run
//   npm run update -- --dry-run    show what would change, write nothing
//   options: --no-pull (reuse last stats), --skip-sync (don't refresh game data), --allow-dota-running,
//            --add-new-positions, --force-update, --min-change N, --guides-dir DIR (passed to the guide builder),
//            --cloud (use the stats from the daily cloud build instead of pulling them here)
import { spawnSync, execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const has = (f: string) => args.includes(`--${f}`);
const step = (n: number, t: string) => console.log(`\n=== ${n}. ${t} ===`);
// Runs a script with this Node and the project's own tsx, without a shell (no npx.cmd on Windows, so arguments
// such as folder paths with spaces are passed safely and Node doesn't warn about shell arguments).
const TSX_CLI = fileURLToPath(new URL("../node_modules/tsx/dist/cli.mjs", import.meta.url));
const run = (script: string, extra: string[] = []) => {
  const r = spawnSync(process.execPath, [TSX_CLI, script, ...extra], { stdio: "inherit" });
  if (r.status !== 0) throw new Error(`${script} failed (exit ${r.status}).`);
};

// maxBuffer: the stats file is several MB, over spawnSync's 1 MB default.
const git = (...a: string[]) => spawnSync("git", a, { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
let cloudFetched = false;
/** Fetches the "data" branch written by the daily cloud build (once per run); it is then FETCH_HEAD. */
function fetchCloud() {
  if (cloudFetched) return;
  const fetched = git("fetch", "--depth", "1", "origin", "data");
  if (fetched.status !== 0) throw new Error(`Could not fetch the cloud build (git fetch origin data): ${fetched.stderr.trim() || "is git installed and the repo cloned?"}`);
  cloudFetched = true;
}

/**
 * Copies the game data the daily cloud build used (knowledge/game) so guides built here match the cloud build:
 * the same hero skill text, items and talents. Returns false when the cloud build has none yet (older builds).
 */
function useCloudGameData(): boolean {
  fetchCloud();
  const listed = git("ls-tree", "--name-only", "FETCH_HEAD", "knowledge/game/");
  const files = listed.status === 0 ? listed.stdout.split("\n").map((l) => l.trim()).filter(Boolean) : [];
  if (!files.length) return false;
  mkdirSync("knowledge/game", { recursive: true });
  for (const f of files) {
    const shown = spawnSync("git", ["show", `FETCH_HEAD:${f}`], { maxBuffer: 512 * 1024 * 1024 });
    if (shown.status !== 0) throw new Error(`Could not read ${f} from the cloud build.`);
    writeFileSync(f, shown.stdout);
  }
  console.log(`Using the cloud build's game data (${files.length} files: hero skill text, items, talents, neutral items).`);
  return true;
}

/** Copies knowledge/stats/latest.json from the "data" branch written by the daily cloud build. */
function useCloudStats() {
  fetchCloud();
  const shown = git("show", "FETCH_HEAD:knowledge/stats/latest.json");
  if (shown.error) throw new Error(`Could not read the cloud build's stats: ${shown.error.message}`);
  if (shown.status !== 0) throw new Error(`The cloud build has no stats yet (${shown.stderr.trim() || "git show failed"}). Run the daily build once from GitHub's Actions tab.`);
  mkdirSync("knowledge/stats", { recursive: true });
  writeFileSync("knowledge/stats/latest.json", shown.stdout);
  const pulled = Object.values<{ pulledAt?: string }>(JSON.parse(shown.stdout).stats ?? {}).map((s) => s.pulledAt).filter(Boolean).sort().at(-1);
  const ageDays = pulled ? (Date.now() - Date.parse(pulled)) / 86400000 : Infinity;
  console.log(`Using the cloud build's stats${pulled ? ` from ${pulled.slice(0, 16).replace("T", " ")} UTC` : ""}.`);
  if (ageDays > 2) console.warn("  warning: those stats are over 2 days old. Check the daily build on GitHub's Actions tab.");
}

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

console.log(`Dota 2 Guide Builder v${JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version}`);
try {
  step(1, "Checking Dota 2 is closed");
  if (dotaRunning() && !has("allow-dota-running") && !has("dry-run")) throw new Error("Dota 2 is running. Close it and run this again.");
  console.log("OK");

  step(2, "Game data");
  if (has("skip-sync")) console.log("Skipped (--skip-sync).");
  else if (has("cloud") && useCloudGameData()) {
    // Same game data as the cloud build, so nothing to sync here.
  } else {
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

  if (!has("skip-sync")) run("scripts/check-game-data.ts"); // stops here if a game file changed layout and nothing was read

  step(3, "What changed in the game");
  run("scripts/patch-watch.ts");

  step(4, "Checking hand-written notes against the game");
  run("scripts/check-notes.ts");

  step(5, "Stats and guides");
  // --cloud: take today's stats from the daily build on GitHub (the "data" branch) instead of pulling them here.
  if (has("cloud")) {
    useCloudStats();
    if (!has("no-pull")) args.push("--no-pull");
  }

  // Options passed through to the guide builder (see npm start -- --help).
  const passOn = ["dry-run", "no-pull", "add-new-positions", "force-update"].filter(has).map((f) => `--${f}`);
  for (const opt of ["min-change", "guides-dir"]) {
    const i = args.indexOf(`--${opt}`);
    if (i >= 0 && args[i + 1]) passOn.push(`--${opt}`, args[i + 1]);
  }
  run("src/cli.ts", ["--installed", "--install", ...passOn]);
} catch (e) {
  console.error(`\nStopped: ${e instanceof Error ? e.message : e}`);
  process.exit(1);
}
