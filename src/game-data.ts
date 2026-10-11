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
