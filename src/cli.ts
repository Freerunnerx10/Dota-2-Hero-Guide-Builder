import { existsSync, readdirSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { buildGuide, defaultOptions } from "./builder.js";
import { Constants } from "./constants.js";
import { heroBuilds, heroesList, POSITIONS } from "./d2pt.js";
import { guideFilename, renderGuide } from "./guide.js";

const HELP = `Usage: npm start -- [hero ...] [options]
  --all-heroes           generate every hero
  --positions 1,2        positions to include (default: all the hero plays)
  --top-builds N         guides per hero+position (default 1)
  --min-matches N        skip combos with fewer recent matches (default 30)
  --min-share F          skip positions below this share of the hero's games (default 0.1)
  --patch 7.41f          patch label (default: meta.config.json, else OpenDota's newest)
  --out DIR              output dir (default output/guides)
  --install              copy into Steam userdata guides folder
  --guides-dir DIR       explicit Steam guides folder (needed with several accounts)
  --replace              with --install, remove previously generated guides first`;

function steamGuidesDir(): string | undefined {
  const roots = [
    "C:\\Program Files (x86)\\Steam",
    "C:\\Program Files\\Steam",
    join(process.env.HOME ?? "", ".steam/steam"),
    join(process.env.HOME ?? "", "Library/Application Support/Steam"),
  ];
  for (const r of roots) {
    const ud = join(r, "userdata");
    if (!existsSync(ud)) continue;
    const accounts = readdirSync(ud).filter((d) => /^\d+$/.test(d) && d !== "0");
    if (accounts.length === 1) return join(ud, accounts[0], "570", "remote", "guides");
  }
}

async function main() {
  const args = process.argv.slice(2);
  const flag = (n: string) => args.includes(`--${n}`);
  const val = (n: string) => {
    const i = args.indexOf(`--${n}`);
    return i >= 0 ? args[i + 1] : undefined;
  };
  if (flag("help") || !args.length) return console.log(HELP);

  const valueFlags = new Set(["positions", "top-builds", "min-matches", "min-share", "patch", "out", "guides-dir"]);
  const heroQueries: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      if (valueFlags.has(args[i].slice(2))) i++;
    } else heroQueries.push(args[i]);
  }

  const c = await Constants.load();
  const cfg = existsSync("meta.config.json") ? JSON.parse(await readFile("meta.config.json", "utf8")) : {};
  const patch = val("patch") ?? cfg.patch ?? c.latestPatch();
  const options = { ...defaultOptions, ...(cfg.mmr ? { mmr: cfg.mmr as string } : {}) };
  const topBuilds = +(val("top-builds") ?? 1);
  const minMatches = +(val("min-matches") ?? 30);
  const minShare = +(val("min-share") ?? 0.1);
  const wantedPos = val("positions")?.split(",").map((p) => `pos ${p.trim()}`);
  const positions = POSITIONS.filter((p) => !wantedPos || wantedPos.includes(p));

  let heroIds: number[];
  if (flag("all-heroes")) heroIds = c.allHeroIds();
  else {
    heroIds = heroQueries.map((q) => {
      const h = c.heroByName(q);
      if (!h) throw new Error(`Unknown hero: ${q}`);
      return h.id;
    });
  }

  const outDir = val("out") ?? "output/guides";
  await mkdir(outDir, { recursive: true });
  const written: string[] = [];
  const known = new Set((await heroesList()).map((h) => h.hero_id));

  for (const id of heroIds) {
    if (!known.has(id)) continue;
    const perPos: { pos: string; builds: Awaited<ReturnType<typeof heroBuilds>> }[] = [];
    for (const pos of positions) {
      try {
        perPos.push({ pos, builds: await heroBuilds(id, pos) });
      } catch (e) {
        if (e instanceof Error && e.message.includes("403")) throw e;
      }
    }
    // Skip off-meta positions: keep those with a real share of the hero's games.
    const total = perPos.reduce((s, p) => s + (p.builds[0]?.num_matches ?? 0), 0);
    for (const { pos, builds: all } of perPos) {
      const share = total ? (all[0]?.num_matches ?? 0) / total : 0;
      if (share < minShare) continue;
      const builds = all.filter((b) => (b.num_matches ?? 0) >= minMatches).slice(0, topBuilds);
      for (const [slot, b] of builds.entries()) {
        const g = buildGuide(c, b, slot, patch, options);
        const gone = g.itemCategories.flatMap((cat) => cat.items).filter((i) => !c.isCurrent(i));
        if (gone.length) console.warn(`  warning: ${g.hero} ${pos} lists items not in the current game: ${gone.join(", ")}`);
        const file = join(outDir, guideFilename(g));
        await writeFile(file, renderGuide(g));
        written.push(file);
      }
    }
    console.log(`done: ${c.hero(id).localized_name}`);
  }
  console.log(`Wrote ${written.length} guides to ${outDir} (patch ${patch})`);

  if (flag("install")) {
    const dest = val("guides-dir") ?? steamGuidesDir();
    if (!dest) throw new Error("Could not auto-detect the Steam guides folder; pass --guides-dir.");
    await mkdir(dest, { recursive: true });
    if (flag("replace")) {
      const prefixes = new Set(heroIds.map((i) => `${c.heroShortName(i)}_`));
      for (const f of await readdir(dest)) {
        if (!f.endsWith(".build") || ![...prefixes].some((p) => f.startsWith(p))) continue;
        // Only remove guides this tool generated (Overview contains the Dota2ProTracker source line).
        if ((await readFile(join(dest, f), "utf8")).includes("SOURCE: Dota2ProTracker")) await unlink(join(dest, f));
      }
    }
    for (const f of await readdir(outDir)) if (f.endsWith(".build")) await copyFile(join(outDir, f), join(dest, f));
    console.log(`Installed to ${dest}. Close Dota 2 before installing; restart it to see the guides.`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
