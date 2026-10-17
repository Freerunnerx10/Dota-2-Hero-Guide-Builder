import { fillVars, loadAbilityValues, type AbilityValues } from "./ability-values.js";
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
export function loadHeroFeed(path = "knowledge/game/heroes.json", values: AbilityValues = loadAbilityValues()): Record<string, FeedHero> | undefined {
  if (!existsSync(path)) return undefined;
  const heroes = JSON.parse(readFileSync(path, "utf8")).heroes as Record<string, FeedHero>;
  // The feed's text can carry %placeholders%; fill them from the game files.
  for (const h of Object.values(heroes))
    for (const a of h.abilities) {
      const v = values[a.name];
      a.desc = fillVars(a.desc ?? "", v);
      a.notes = (a.notes ?? []).map((n) => fillVars(n, v));
      a.shard = fillVars(a.shard ?? "", v, "shard");
      a.scepter = fillVars(a.scepter ?? "", v, "scepter");
    }
  return heroes;
}
