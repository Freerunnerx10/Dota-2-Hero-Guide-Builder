import { mkdir, writeFile } from "node:fs/promises";
import { getText } from "../src/http.js";
import { parseKV, type KV } from "../src/kv.js";

// Pulls the current game files (items.txt, neutral_items.txt, steam.inf) from the dotabuff/d2vpkr mirror,
// which tracks each client build, and writes knowledge/game/items.json with what is actually in the game.
const BASE = "https://raw.githubusercontent.com/dotabuff/d2vpkr/master/dota";
const opts = { ttlMs: 0, delayMs: 300 };

const [itemsTxt, neutralTxt, inf] = await Promise.all([
  getText(`${BASE}/scripts/npc/items.txt`, "game_items", opts),
  getText(`${BASE}/scripts/npc/neutral_items.txt`, "game_neutral", opts),
  getText(`${BASE}/steam.inf`, "game_steam_inf", opts),
]);

const info = Object.fromEntries(inf.split(/\r?\n/).map((l) => l.split("=")).filter((p) => p.length === 2));
const items = parseKV(itemsTxt).DOTAAbilities as KV;
const tiers = ((parseKV(neutralTxt).neutral_items as KV)?.neutral_tiers ?? {}) as KV;

const neutralTier = new Map<string, number>();
for (const [tier, def] of Object.entries(tiers))
  for (const key of Object.keys(((def as KV).items ?? {}) as KV)) neutralTier.set(key, Number(tier));

const str = (v: string | KV | undefined) => (typeof v === "string" ? v : undefined);

// Recipe items name the finished item and its components ("a*;b" = a is required N times).
const components = new Map<string, string[]>();
const obsoleteRecipe = new Set<string>();
for (const [key, def] of Object.entries(items)) {
  if (typeof def === "string" || str(def.ItemRecipe) !== "1") continue;
  const result = str(def.ItemResult);
  if (!result) continue;
  if (str(def.IsObsolete) === "1") obsoleteRecipe.add(result);
  const parts: string[] = [];
  for (const req of Object.values((def.ItemRequirements ?? {}) as KV)) {
    for (const p of String(req).split(";")) parts.push(p.replace(/\*$/, ""));
  }
  components.set(result, parts);
  void key;
}

type Source = "shop" | "neutral" | "other";
const out: Record<string, { cost: number; source: Source; neutralTier?: number; components?: string[]; obsolete?: boolean }> = {};
for (const [key, def] of Object.entries(items)) {
  if (typeof def === "string" || !key.startsWith("item_") || key.startsWith("item_recipe_")) continue;
  const cost = Number(str(def.ItemCost) ?? 0);
  const tier = neutralTier.get(key);
  const purchasable =
    str(def.ItemPurchasable) !== "0" && str(def.IsObsolete) !== "1" && (cost > 0 || str(def.ItemQuality) === "consumable");
  const source: Source = tier ? "neutral" : purchasable ? "shop" : "other";
  out[key] = {
    cost,
    source,
    ...(tier ? { neutralTier: tier } : {}),
    ...(components.has(key) ? { components: components.get(key) } : {}),
    ...(obsoleteRecipe.has(key) || str(def.IsObsolete) === "1" ? { obsolete: true } : {}),
  };
}

const summary = {
  clientVersion: info.ClientVersion,
  versionDate: info.VersionDate,
  fetchedAt: new Date().toISOString(),
  source: "dotabuff/d2vpkr (game files)",
  items: out,
};
await mkdir("knowledge/game", { recursive: true });
await writeFile("knowledge/game/items.json", JSON.stringify(summary, null, 1));
const count = (s: Source) => Object.values(out).filter((i) => i.source === s).length;
console.log(`Client ${info.ClientVersion} (${info.VersionDate}): ${count("shop")} shop, ${count("neutral")} neutral, ${count("other")} not obtainable normally.`);
console.log("iron_talon ->", out.item_iron_talon?.source, "| quelling_blade builds into:", Object.entries(out).filter(([, v]) => v.source !== "other" && v.components?.includes("item_quelling_blade")).map(([k]) => k).join(", "));
