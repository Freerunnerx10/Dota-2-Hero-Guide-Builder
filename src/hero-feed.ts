import { existsSync, readFileSync } from "node:fs";

export interface FeedAbility {
  name: string;
  title: string;
  desc: string;
  notes: string[];
  shard: string;
  scepter: string;
  cooldown: string;
  mana: string;
  innate: boolean;
  grantedByShard: boolean;
  grantedByScepter: boolean;
}

export interface FeedHero {
  title: string;
  abilities: FeedAbility[];
}

/** Official dota2.com hero data from `npm run sync-hero-feed`; undefined if never synced. */
export function loadHeroFeed(path = "knowledge/game/heroes.json"): Record<string, FeedHero> | undefined {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")).heroes as Record<string, FeedHero>) : undefined;
}
