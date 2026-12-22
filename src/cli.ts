import { existsSync, readFileSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { buildGuide, defaultOptions, footerLine, POSITION_LABELS } from "./builder.js";
import { writePreviewSite, type DeleteEntry, type PreviewEntry } from "./preview.js";
import { DEFAULT_CHANGE_RULE, readPrevious } from "./stability.js";
import { FADING_POSITION_SHARE as FADING_SHARE, positionReport, type PositionNote } from "./position-report.js";
import { Constants } from "./constants.js";
import { guideFilename, renderGuide, type Guide } from "./guide.js";
import { findSteamGuidesDir, installGuides, saveGuidesDir, scanInstalled, skippedHeroes, skipRules, type InstalledGuide } from "./install.js";
import { collectStats, defaultCollectOptions, loadStats, statsKey } from "./stats/collect.js";
import type { BuildStats } from "./stats/types.js";

const VERSION: string = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const HELP = `Dota 2 Guide Builder v${VERSION}
Usage: npm start -- [hero ...] [options]
  --all-heroes           generate every hero
  --installed            generate the guides already in your Steam guides folder (same heroes and positions)
  --positions 1,2        positions to include (default: all the hero plays)
  --no-pull              use the stats from the last pull (knowledge/stats/latest.json) instead of pulling
  --min-matches N        skip combos with fewer recent matches (default 30; 8 when only OpenDota data)
  --min-share F          skip positions below this share of the hero's games (default 0.1)
  --patch 7.41f          patch label (default: from the game files, else meta.config.json)
  --out DIR              output dir (default output/guides)
  --install              update the guides in your Steam guides folder in place (keeps Workshop IDs)
  --dry-run              with --install: show what would change, write nothing
  --guides-dir DIR       explicit Steam guides folder (needed with several accounts)
  --max-requests N       OpenDota network requests allowed this run (default 1500; free limit is 3000/day)
  --parse-requests N     Unanalysed matches to send to OpenDota for analysis after the pull (default 100; each costs 10 requests; 0 = off)
  --max-tooltip N        cap each item/skill tooltip at N characters (drops trailing sections, counters first)
  --min-change N         with --install: rewrite a guide only if a pick/win rate moved N+ points (default 5)
                         or anything else changed (items, skills, talents, text, game values)
  --add-new-positions    with --installed: also build guides for heroes you have none for (e.g. a new hero; skip some
                         with "skipHeroes" in local.config.json) and for positions a hero is now played in (15%+ of its
                         games) that you have no guide for. Without it they are only listed.
  --force-update         with --install: rewrite every guide, even unchanged ones, and ignore the buffers
                         that keep items in their group (useful right after a big patch or a tool fix)

Stats come from STRATZ (set STRATZ_TOKEN) and OpenDota (optional OPENDOTA_API_KEY).`;

async function main() {
  const args = process.argv.slice(2);
  const flag = (n: string) => args.includes(`--${n}`);
  const val = (n: string) => {
    const i = args.indexOf(`--${n}`);
    return i >= 0 ? args[i + 1] : undefined;
  };
  if (flag("version")) return console.log(`Dota 2 Guide Builder v${VERSION}`);
  if (flag("help") || !args.length) return console.log(HELP);

  const valueFlags = new Set(["positions", "min-matches", "min-share", "patch", "out", "guides-dir", "max-requests", "parse-requests", "max-tooltip", "min-change"]);
  const heroQueries: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      if (valueFlags.has(args[i].slice(2))) i++;
    } else heroQueries.push(args[i]);
  }

  const c = await Constants.load();
  const cfg = existsSync("meta.config.json") ? JSON.parse(await readFile("meta.config.json", "utf8")) : {};
  const patch = val("patch") ?? c.patch?.current ?? cfg.patch ?? c.latestPatch();
  const minShare = +(val("min-share") ?? 0.1);
  const wantedPos = val("positions")?.split(",").map((p) => +p.trim());
  const positions = [1, 2, 3, 4, 5].filter((p) => !wantedPos || wantedPos.includes(p));
  const found = val("guides-dir") ? { dir: val("guides-dir") } : findSteamGuidesDir();
  const guidesDir = found.dir;
  const noGuidesDir = () => new Error(found.problem ?? "Could not find the Steam guides folder; pass --guides-dir.");
  // A folder given by hand is remembered for later runs (unless it's a build folder, as in the cloud build).
  if (val("guides-dir") && /[\\/]570[\\/]remote[\\/]guides[\\/]?$/i.test(val("guides-dir")!)) saveGuidesDir(val("guides-dir")!);

  // Heroes and single positions the owner doesn't want (local.config.json "skipHeroes": "meepo", "antimage:2").
  const skip = skipRules(skippedHeroes(), (n) => {
    const h = c.heroByName(n) ?? c.allHeroIds().map((id) => c.hero(id)).find((x) => c.heroShortName(x.id) === n.toLowerCase());
    return h ? c.heroShortName(h.id) : undefined;
  });
  if (skip.unknown.length) console.warn(`skipHeroes in local.config.json: unknown hero name(s) ${skip.unknown.join(", ")}`);
  // Installed guides to delete by hand (the tool never deletes): shown on the preview page and printed at the end.
  const toDelete: DeleteEntry[] = [];
  const isPublished = (g: InstalledGuide) => !!g.meta.workshopId && !/^0x0+$/i.test(g.meta.workshopId) && g.meta.workshopId !== "0";
  const markDelete = (g: InstalledGuide, reason: string) => {
    if (!toDelete.some((d) => d.file === g.file)) toDelete.push({ file: g.file, hero: g.hero, title: g.title, reason, published: isPublished(g) });
  };

  // Which hero+position guides to make.
  let targets: { heroId: number; position: number }[] = [];
  const fromInstalled = flag("installed");
  const installedAll = fromInstalled && guidesDir ? await scanInstalled(guidesDir) : [];
  if (fromInstalled) {
    if (!guidesDir) throw noGuidesDir();
    const byShort = new Map(c.allHeroIds().map((id) => [c.heroShortName(id), id]));
    for (const g of installedAll) {
      if (skip.skips(g.hero, g.position)) {
        markDelete(g, `On your skip list (skipHeroes in local.config.json), so it is no longer updated.`);
        continue;
      }
      const heroId = byShort.get(g.hero);
      if (heroId && g.position && positions.includes(g.position) && !targets.some((t) => t.heroId === heroId && t.position === g.position))
        targets.push({ heroId, position: g.position });
    }
    console.log(`Found ${targets.length} hero/position guides in ${guidesDir}.`);
  } else {
    const heroIds = flag("all-heroes")
      ? c.allHeroIds()
      : heroQueries.map((q) => {
          const h = c.heroByName(q);
          if (!h) throw new Error(`Unknown hero: ${q}`);
          return h.id;
        });
    targets = heroIds.flatMap((heroId) => positions.map((position) => ({ heroId, position })));
  }
  if (!targets.length) throw new Error("Nothing to build: name heroes, or use --all-heroes or --installed.");

  // With --installed, also look at the other positions of the same heroes, to spot new or fading positions. With
  // --add-new-positions, heroes with no guide at all (a new hero like Bex) are looked at too, minus skipHeroes.
  const installedTargets = fromInstalled ? [...targets] : [];
  const otherHeroes = fromInstalled && flag("add-new-positions")
    ? c.allHeroIds().filter((id) => !targets.some((t) => t.heroId === id) && !skip.heroes.has(c.heroShortName(id)))
    : [];
  const pullTargets = fromInstalled
    ? [...new Set([...targets.map((t) => t.heroId), ...otherHeroes])].flatMap((heroId) => positions.map((position) => ({ heroId, position })))
    : targets;

  // Stats.
  const stats = flag("no-pull")
    ? loadStats()
    : await collectStats(c, pullTargets, { ...defaultCollectOptions, maxRequests: +(val("max-requests") ?? defaultCollectOptions.maxRequests), parseRequests: +(val("parse-requests") ?? defaultCollectOptions.parseRequests) });
  const minMatchesFor = (s: BuildStats) => +(val("min-matches") ?? (s.sources.includes("STRATZ") ? 30 : 8));
  const report = fromInstalled ? positionReport(installedTargets, stats, minMatchesFor, otherHeroes) : { newPositions: [], fading: [] };
  report.newPositions = report.newPositions.filter((n) => !skip.skips(c.heroShortName(n.heroId), n.position));
  const label = (n: PositionNote) => `${c.hero(n.heroId).localized_name} ${POSITION_LABELS[n.position]} (Pos ${n.position}, ${Math.round(n.share * 100)}% of its games${n.newHero ? "; no guides for this hero yet" : ""})`;
  if (report.newPositions.length) {
    console.log(`\nPositions now worth a guide that you don't have (${report.newPositions.length}):`);
    for (const n of report.newPositions) console.log(`  + ${label(n)}`);
    if (flag("add-new-positions")) {
      targets.push(...report.newPositions.map((n) => ({ heroId: n.heroId, position: n.position })));
      console.log("  These are being built (--add-new-positions).");
    } else console.log("  Add --add-new-positions to build them (Update-Guides.bat --add-new-positions).");
  }
  if (report.fading.length) {
    console.log(`\nGuides for positions the hero is rarely played in now (${report.fading.length}); they are still updated, from fewer games:`);
    for (const n of report.fading) console.log(`  - ${label(n)}`);
    for (const n of report.fading)
      for (const g of installedAll.filter((x) => x.hero === c.heroShortName(n.heroId) && x.position === n.position))
        markDelete(g, `Rarely played now: ${POSITION_LABELS[n.position]} is ${(n.share * 100).toFixed(1)}% of this hero's games (under ${Math.round(FADING_SHARE * 100)}%). It is still updated until you delete it, and isn't built again afterwards.`);
  }

  // The installed (or, in the cloud, yesterday's) copy of each guide, so the builder keeps items and picks steady.
  const installed = guidesDir && existsSync(guidesDir) && !flag("force-update") ? await scanInstalled(guidesDir) : [];

  // Keep positions the hero is really played in (not needed for guides you already have). A position that had a
  // guide last time stays until it's under the fading line (FADING_SHARE), so a position near the 10% line
  // doesn't drop out and come back from day to day (68 of 350 cloud guides dropped out at once on 19/12/2026).
  const hadGuide = new Set(installed.map((g) => `${g.hero}:${g.position}`));
  const droppedPositions: string[] = [];
  const chosen: BuildStats[] = [];
  const missing: string[] = [];
  for (const heroId of [...new Set(targets.map((t) => t.heroId))]) {
    const mine = targets.filter((t) => t.heroId === heroId).map((t) => stats.get(statsKey(heroId, t.position))).filter((s): s is BuildStats => !!s);
    const total = mine.reduce((sum, s) => sum + s.matches, 0);
    for (const s of mine) {
      const minMatches = minMatchesFor(s);
      const share = total ? s.matches / total : 1;
      const line = hadGuide.has(`${c.heroShortName(heroId)}:${s.position}`) ? Math.min(minShare, FADING_SHARE) : minShare;
      if (!fromInstalled && (s.matches < minMatches || share < line)) {
        if (hadGuide.has(`${c.heroShortName(heroId)}:${s.position}`)) droppedPositions.push(`${c.hero(heroId).localized_name} Pos ${s.position} (${s.matches} games, ${Math.round(share * 100)}%)`);
        continue;
      }
      chosen.push(s);
    }
    for (const t of targets.filter((t) => t.heroId === heroId && !stats.has(statsKey(heroId, t.position))))
      missing.push(`${c.hero(heroId).localized_name} ${POSITION_LABELS[t.position]}`);
  }
  if (droppedPositions.length) console.warn(`Dropped ${droppedPositions.length} positions that had a guide last time: ${droppedPositions.slice(0, 20).join(", ")}${droppedPositions.length > 20 ? ", …" : ""}`);
  if (missing.length)
    console.warn(`No stats for ${missing.length} hero/positions, so those guides are left as they are: ${missing.slice(0, 8).join(", ")}${missing.length > 8 ? ", …" : ""}`);

  const previousOf = (hero: string, position: number) => {
    const same = installed.filter((g) => g.hero === hero && g.position === position);
    const pick = same.find((g) => !/^0x0+$/i.test(g.meta.workshopId)) ?? same[0];
    return pick ? readPrevious(pick.text) : undefined;
  };
  const outDir = val("out") ?? "output/guides";
  await mkdir(outDir, { recursive: true });
  const guides: Guide[] = [];
  for (const s of chosen) {
    const g = buildGuide(c, s, 0, patch, {
      ...defaultOptions,
      maxTooltipChars: val("max-tooltip") ? +val("max-tooltip")! : undefined,
      previous: previousOf(c.heroShortName(s.heroId), s.position),
    });
    if (g.dropped?.length) console.log(`  ${c.hero(s.heroId).localized_name} pos ${s.position}: overview over Steam's 8000-byte limit, left out: ${g.dropped.join(", ")}`);
    const gone = g.itemCategories.flatMap((cat) => cat.items).filter((i) => !c.isCurrent(i) && !i.startsWith("item_enhancement_"));
    if (gone.length) console.warn(`  warning: ${g.hero} pos ${s.position} lists items not in the current game: ${gone.join(", ")}`);
    if (s.carriedOver?.length) console.log(`  ${c.hero(s.heroId).localized_name} pos ${s.position}: kept last pull's ${s.carriedOver.join(", ")} (too few new games)`);
    await writeFile(join(outDir, guideFilename(g)), renderGuide(g));
    guides.push(g);
  }
  console.log(`Built ${guides.length} guides in ${outDir} (patch ${patch}).`);
  const dropped = new Map(guides.map((g) => [g, g.dropped ?? []]));
  let preview: PreviewEntry[] = guides.map((g) => ({ file: guideFilename(g), text: renderGuide(g), status: "built", dropped: dropped.get(g) }));

  if (flag("install")) {
    if (!guidesDir) throw noGuidesDir();
    const results = await installGuides(guides, guidesDir, {
      dryRun: flag("dry-run"),
      backupDir: "backups",
      force: flag("force-update"),
      changeRule: { ...DEFAULT_CHANGE_RULE, minPoints: +(val("min-change") ?? DEFAULT_CHANGE_RULE.minPoints) },
    });
    const count = (s: string) => results.filter((r) => r.status === s).length;
    for (const r of results) {
      if (r.status !== "unchanged") console.log(`  ${r.status.padEnd(12)} ${r.file}${/^0x0+$/i.test(r.workshopId) ? "" : `  (Workshop ${BigInt(r.workshopId)})`}`);
      if (r.duplicates.length) console.log(`  note: ${r.file} also has copies ${r.duplicates.join(", ")} — left untouched`);
      for (const d of r.duplicates) {
        const g = installedAll.find((x) => x.file === d);
        if (g) markDelete(g, `Duplicate: another copy of this hero and position (${r.file}) is the one being updated.`);
      }
    }
    console.log(
      flag("dry-run")
        ? `Dry run: ${count("would-update")} would update, ${count("would-create")} would be new, ${count("unchanged")} unchanged. Nothing written.`
        : `Updated ${count("updated")}, new ${count("new")}, unchanged ${count("unchanged")} in ${guidesDir}. Backups of changed files are in backups/.`,
    );
    if (!flag("dry-run") && count("updated") + count("new") > 0)
      console.log("Next: fully restart Steam (exit it from the tray icon) so it reads the changed guides, then open Dota 2 > Guides and publish the guides you want on the Workshop.");
    // Preview what is (or, in a dry run, would be) in the Steam folder: the installed file keeps its Workshop id.
    preview = await Promise.all(
      results.map(async (r) => ({
        file: r.file,
        text: flag("dry-run") || !existsSync(join(guidesDir, r.file)) ? renderGuide(r.guide) : await readFile(join(guidesDir, r.file), "utf8"),
        status: r.status,
        dropped: dropped.get(r.guide),
      })),
    );
  }

  if (toDelete.length) {
    console.log(`\nGuides to delete by hand (${toDelete.length}); the preview page lists them with how to do it:`);
    for (const d of toDelete) console.log(`  x ${d.file}  ${d.reason}`);
  }

  if (preview.length || toDelete.length) {
    const when = footerLine().replace("Guide and data updated: ", "");
    const note = flag("install")
      ? `${flag("dry-run") ? "Dry run (nothing written)" : "Last update"}: ${when}. Click a guide to see it as it looks in game.`
      : `Built ${when} into ${outDir}. Click a guide to see it as it looks in game.`;
    const extra = report.newPositions.length && !flag("add-new-positions")
      ? ` New positions worth a guide: ${report.newPositions.map((n) => `${c.hero(n.heroId).localized_name} Pos ${n.position}`).join(", ")} (run with --add-new-positions).`
      : "";
    const index = await writePreviewSite(c, preview, "output/preview", "Guide Previews", note + extra, toDelete);
    console.log(`Preview of every guide: ${index}`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
