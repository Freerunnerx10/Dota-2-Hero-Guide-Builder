// Installs generated guides into the Steam guides folder by UPDATING the guide already there for the same
// hero and position, instead of copying a fresh file over it.
//
// Why: once a guide is published, Dota stores its Workshop link (AssociatedWorkshopItemID) in the local file.
// Overwriting that file with a freshly generated one (Workshop ID 0) breaks the link, so the next publish
// creates a NEW Workshop guide. Updating in place keeps the ID, so publishing from Dota updates the same guide.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { adviceDiffers, refreshDue, type ChangeRule } from "./stability.js";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseKV, type KV } from "./kv.js";
import { guideFilename, NEW_GUIDE_META, renderGuide, type Guide, type GuideMeta } from "./guide.js";

export interface InstalledGuide {
  file: string;
  hero: string;
  position?: number;
  title: string;
  meta: GuideMeta;
  text: string;
}

export type InstallStatus = "updated" | "unchanged" | "new" | "would-update" | "would-create";

export interface InstallResult {
  guide: Guide;
  file: string;
  status: InstallStatus;
  workshopId: string;
  duplicates: string[];
}

const ZERO = NEW_GUIDE_META.workshopId;
const isPublished = (g: InstalledGuide) => !!g.meta.workshopId && !/^0x0+$/i.test(g.meta.workshopId) && g.meta.workshopId !== "0";

/** "… · Pos 3 · …" in the title gives the position. */
export function positionOf(title: string): number | undefined {
  const m = /\bPos\s*([1-5])\b/i.exec(title);
  return m ? Number(m[1]) : undefined;
}

/** Saved choice of guides folder (set once with --guides-dir; not committed). */
export const LOCAL_CONFIG = "local.config.json";
const STEAM_ID64_BASE = 76561197960265728n;

function steamRoots(): string[] {
  const roots: string[] = [];
  if (process.platform === "win32") {
    // Where Steam is really installed (it can be on any drive).
    for (const key of ["HKCU\\Software\\Valve\\Steam", "HKLM\\SOFTWARE\\WOW6432Node\\Valve\\Steam"]) {
      try {
        const out = execFileSync("reg", ["query", key], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
        for (const m of out.matchAll(/^\s*(?:SteamPath|InstallPath)\s+REG_SZ\s+(.+?)\s*$/gm)) roots.push(m[1].replace(/\//g, "\\"));
      } catch {
        /* key missing */
      }
    }
    roots.push("C:\\Program Files (x86)\\Steam", "C:\\Program Files\\Steam");
  }
  const home = process.env.HOME ?? "";
  roots.push(join(home, ".steam/steam"), join(home, ".local/share/Steam"), join(home, "Library/Application Support/Steam"));
  return [...new Set(roots)];
}

/** The account that last signed in to Steam (loginusers.vdf, MostRecent "1"), as a userdata folder name. */
export function mostRecentAccount(root: string): string | undefined {
  const file = join(root, "config", "loginusers.vdf");
  if (!existsSync(file)) return undefined;
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(/"(\d{17})"\s*\{([^}]*)\}/g))
    if (/"MostRecent"\s*"1"/i.test(m[2])) return String(BigInt(m[1]) - STEAM_ID64_BASE);
  return undefined;
}

/** Finds the Steam guides folder, or explains why it couldn't. */
export function findSteamGuidesDir(): { dir?: string; problem?: string } {
  if (process.env.DOTA_GUIDES_DIR) return { dir: process.env.DOTA_GUIDES_DIR };
  if (existsSync(LOCAL_CONFIG)) {
    const saved = JSON.parse(readFileSync(LOCAL_CONFIG, "utf8")).guidesDir;
    if (saved) return { dir: saved };
  }
  const checked: string[] = [];
  const choices: string[] = [];
  for (const r of steamRoots()) {
    const ud = join(r, "userdata");
    if (!existsSync(ud)) {
      checked.push(r);
      continue;
    }
    const guides = (a: string) => join(ud, a, "570", "remote", "guides");
    const accounts = readdirSync(ud).filter((d) => /^\d+$/.test(d) && d !== "0");
    if (accounts.length === 1) return { dir: guides(accounts[0]) };
    // Several accounts: the one that last signed in, if it has played Dota; otherwise the only one with guides.
    const recent = mostRecentAccount(r);
    if (recent && accounts.includes(recent) && existsSync(join(ud, recent, "570"))) return { dir: guides(recent) };
    const withGuides = accounts.filter((a) => existsSync(guides(a)));
    if (withGuides.length === 1) return { dir: guides(withGuides[0]) };
    choices.push(...(withGuides.length ? withGuides : accounts).map(guides));
  }
  if (choices.length)
    return { problem: `Several Steam accounts on this PC. Pick yours once with --guides-dir "<folder>" (it's remembered), one of:\n  ${choices.join("\n  ")}` };
  return { problem: `Steam's userdata folder wasn't found (looked in: ${checked.join("; ")}). Pass --guides-dir "<Steam folder>\\userdata\\<number>\\570\\remote\\guides" once (it's remembered).` };
}

export const steamGuidesDir = (): string | undefined => findSteamGuidesDir().dir;

/**
 * Heroes or single positions the owner doesn't want guides for (local.config.json "skipHeroes"): "meepo" skips the
 * hero, "antimage:2" or "Anti-Mage:2" only that position. --add-new-positions doesn't build them back after their
 * guides were removed on purpose, installed copies are no longer updated, and the preview page lists them to delete.
 */
export function skippedHeroes(): string[] {
  if (!existsSync(LOCAL_CONFIG)) return [];
  const list = JSON.parse(readFileSync(LOCAL_CONFIG, "utf8")).skipHeroes;
  return Array.isArray(list) ? list.map((h: string) => String(h).toLowerCase().replace(/^npc_dota_hero_/, "")) : [];
}

/**
 * Splits skipHeroes entries into whole heroes and single positions ("hero:N"). `shortOf` turns a typed name
 * (short name or "Anti-Mage") into the hero's short name; unknown names are returned so the CLI can warn.
 */
export function skipRules(list: string[], shortOf: (name: string) => string | undefined) {
  const heroes = new Set<string>();
  const positions = new Set<string>();
  const unknown: string[] = [];
  for (const raw of list) {
    const m = /^(.*?)(?:\s*[:#]\s*(?:pos\s*)?([1-5]))?$/i.exec(raw.trim());
    const short = m && shortOf(m[1].trim());
    if (!short) unknown.push(raw);
    else if (m![2]) positions.add(`${short}:${m![2]}`);
    else heroes.add(short);
  }
  return { heroes, positions, unknown, skips: (hero: string, position?: number) => heroes.has(hero) || (position != null && positions.has(`${hero}:${position}`)) };
}

/** Remembers the guides folder for later runs (local.config.json, not committed). */
export function saveGuidesDir(dir: string) {
  const cfg = existsSync(LOCAL_CONFIG) ? JSON.parse(readFileSync(LOCAL_CONFIG, "utf8")) : {};
  if (cfg.guidesDir === dir) return;
  writeFileSync(LOCAL_CONFIG, JSON.stringify({ ...cfg, guidesDir: dir }, null, 2));
}

export function readGuide(file: string, text: string): InstalledGuide | undefined {
  const root = parseKV(text).guidedata as KV | undefined;
  if (!root || typeof root === "string") return undefined;
  const s = (k: string) => (typeof root[k] === "string" ? (root[k] as string) : "");
  const title = s("Title");
  return {
    file,
    hero: s("Hero"),
    position: positionOf(title),
    title,
    meta: {
      workshopId: s("AssociatedWorkshopItemID") || ZERO,
      creatorId: s("OriginalCreatorID") || ZERO,
      timePublished: s("TimePublished") || ZERO,
      revision: Number(s("GuideRevision")) || 1,
    },
    text,
  };
}

export async function scanInstalled(dir: string): Promise<InstalledGuide[]> {
  if (!existsSync(dir)) return [];
  const out: InstalledGuide[] = [];
  for (const f of (await readdir(dir)).filter((x) => x.endsWith(".build"))) {
    const g = readGuide(f, await readFile(join(dir, f), "utf8"));
    if (g) out.push(g);
  }
  return out;
}

/** Guide text without the parts that change on every write (timestamps, revision, ids, footer date). */
export function contentKey(text: string): string {
  return text
    .split(/\r?\n/)
    .filter((l) => !/^\t"(TimeUpdated|GuideRevision|AssociatedWorkshopItemID|OriginalCreatorID|TimePublished)"/.test(l))
    .filter((l) => !/^(Guide and data updated:|Data updated:)/.test(l.trim()))
    .join("\n")
    .trim();
}

/** Picks the installed guide to update for a hero+position: the published one first, then the same filename. */
export function pickExisting(g: Guide, position: number, installed: InstalledGuide[]): { target?: InstalledGuide; duplicates: InstalledGuide[] } {
  const same = installed.filter((x) => x.hero === g.hero && x.position === position);
  const want = guideFilename(g);
  same.sort((a, b) => Number(isPublished(b)) - Number(isPublished(a)) || Number(b.file === want) - Number(a.file === want) || a.file.localeCompare(b.file));
  return { target: same[0], duplicates: same.slice(1) };
}

export interface InstallOptions {
  dryRun?: boolean;
  /** Rewrite every guide, even unchanged ones (default: only guides whose advice changed, see stability.ts). */
  force?: boolean;
  /** What counts as a real change (default: rates move 5+ points, purchase times 3+ minutes). */
  changeRule?: ChangeRule;
  backupDir?: string;
  now?: number; // unix seconds, for tests
}

/** Writes each guide into dest, updating existing guides in place. Never deletes anything. */
export async function installGuides(guides: Guide[], dest: string, opt: InstallOptions = {}): Promise<InstallResult[]> {
  const installed = await scanInstalled(dest);
  const now = opt.now ?? Math.floor(Date.now() / 1000);
  const stamp = new Date(now * 1000).toISOString().replace(/[-:]/g, "").slice(0, 15);
  if (!opt.dryRun) await mkdir(dest, { recursive: true });
  const results: InstallResult[] = [];

  for (const g of guides) {
    const position = positionOf(g.title);
    const { target, duplicates } = position ? pickExisting(g, position, installed) : { target: undefined, duplicates: [] };
    const dupNames = duplicates.map((d) => d.file);

    if (!target) {
      const file = guideFilename(g);
      if (!opt.dryRun) await writeFile(join(dest, file), renderGuide(g, now));
      results.push({ guide: g, file, status: opt.dryRun ? "would-create" : "new", workshopId: ZERO, duplicates: dupNames });
      continue;
    }

    const meta: GuideMeta = { ...target.meta, revision: target.meta.revision + 1 };
    const text = renderGuide(g, now, meta);
    // --force-update rewrites every guide, even one whose new text matches the old.
    // Neutral items and matchups alone don't trigger a rewrite, except once a guide is a week old.
    const same = !opt.force && !adviceDiffers(target.text, text, opt.changeRule, refreshDue(target.text));
    if (same) {
      results.push({ guide: g, file: target.file, status: "unchanged", workshopId: target.meta.workshopId, duplicates: dupNames });
      continue;
    }
    if (!opt.dryRun) {
      if (opt.backupDir) {
        await mkdir(opt.backupDir, { recursive: true });
        await copyFile(join(dest, target.file), join(opt.backupDir, `${target.file}.${stamp}.bak`));
      }
      await writeFile(join(dest, target.file), text);
    }
    results.push({ guide: g, file: target.file, status: opt.dryRun ? "would-update" : "updated", workshopId: target.meta.workshopId, duplicates: dupNames });
  }
  return results;
}
