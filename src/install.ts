// Installs generated guides into the Steam guides folder by UPDATING the guide already there for the same
// hero and position, instead of copying a fresh file over it.
//
// Why: once a guide is published, Dota stores its Workshop link (AssociatedWorkshopItemID) in the local file.
// Overwriting that file with a freshly generated one (Workshop ID 0) breaks the link, so the next publish
// creates a NEW Workshop guide. Updating in place keeps the ID, so "Publish All" updates the same guide.

import { existsSync, readdirSync } from "node:fs";
import { adviceDiffers, type ChangeRule } from "./stability.js";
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

export function steamGuidesDir(): string | undefined {
  const roots = [
    "C:\\Program Files (x86)\\Steam",
    "C:\\Program Files\\Steam",
    join(process.env.HOME ?? "", ".steam/steam"),
    join(process.env.HOME ?? "", ".local/share/Steam"),
    join(process.env.HOME ?? "", "Library/Application Support/Steam"),
  ];
  for (const r of roots) {
    const ud = join(r, "userdata");
    if (!existsSync(ud)) continue;
    const accounts = readdirSync(ud).filter((d) => /^\d+$/.test(d) && d !== "0");
    if (accounts.length === 1) return join(ud, accounts[0], "570", "remote", "guides");
  }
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
  /** Rewrite guides even when only small stat drift changed (default: keep them, see stability.ts). */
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
    const same = opt.force ? contentKey(text) === contentKey(target.text) : !adviceDiffers(target.text, text, opt.changeRule);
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
