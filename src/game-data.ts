import { existsSync, readFileSync } from "node:fs";

export interface GameItem {
  cost: number;
  source: "shop" | "neutral" | "other";
  neutralTier?: number;
  components?: string[];
  obsolete?: boolean;
}

export interface GameData {
  clientVersion: string;
  versionDate: string;
  items: Record<string, GameItem>;
}

/** Items synced from the game files by `npm run sync-game-data`; undefined if never synced. */
export function loadGameData(path = "knowledge/game/items.json"): GameData | undefined {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as GameData) : undefined;
}

export const isCurrentItem = (g: GameData | undefined, internal: string): boolean => {
  if (!g) return true;
  const it = g.items[internal.startsWith("item_") ? internal : `item_${internal}`];
  return !!it && it.source !== "other";
};

export interface NeutralTier {
  tier: number;
  startTime: string;
  trinketOptions: number;
  enhancementOptions: number;
  trinkets: string[];
  /** Since 7.42: trinket pools; the game offers one random trinket from each (absent for older layouts). */
  pools?: string[][];
  /** pool ("global", "strength", "agility", "intelligence", "universal") -> item -> level */
  enhancements: Record<string, Record<string, number>>;
}

/** Neutral tiers from `npm run sync-game-data`; empty if never synced. */
export function loadNeutrals(path = "knowledge/game/neutrals.json"): NeutralTier[] {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")).tiers as NeutralTier[]) : [];
}

export interface GameIds {
  abilities: Record<string, string>;
  items: Record<string, string>;
}

/** Valve numeric ids from the game files (newer than OpenDota's constants for new heroes). */
export function loadIds(path = "knowledge/game/ids.json"): GameIds {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as GameIds) : { abilities: {}, items: {} };
}

export interface PatchNote {
  kind: "hero" | "item" | "general";
  owner: string;
  sub: string;
  seq: number;
  text: string;
}

export interface PatchData {
  current: string;
  clientVersion: string;
  patches: Record<string, PatchNote[]>;
}

/** Current patch name and recent patch notes from the game files. */
export function loadPatch(path = "knowledge/game/patch.json"): PatchData | undefined {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as PatchData) : undefined;
}

export interface Talent {
  name: string;
  level: number; // 10 / 15 / 20 / 25
  title: string; // e.g. "+8 Battle Hunger Damage Per Second"
}

/** Talents per hero (short name) with resolved names, from `npm run sync-talents`. */
export function loadTalents(path = "knowledge/game/talents.json"): Record<string, Talent[]> {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")).heroes as Record<string, Talent[]>) : {};
}
