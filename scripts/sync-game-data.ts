import { mkdir, writeFile } from "node:fs/promises";
import { getJson, getText } from "../src/http.js";
import { parseKV, type KV } from "../src/kv.js";
import { writeIfChanged } from "../src/files.js";

// Pulls the current game files from the dotabuff/d2vpkr mirror, which tracks each client build, and writes:
//   knowledge/game/items.json      items actually in the game (shop / neutral / other)
//   knowledge/game/neutrals.json   neutral tiers: trinkets and the enhancement pools per primary attribute
//   knowledge/game/ids.json        Valve numeric ids for abilities and items (used by STRATZ and OpenDota)
//   knowledge/game/patch.json      current patch name and Valve's patch notes for recent patches
const BASE = "https://raw.githubusercontent.com/dotabuff/d2vpkr/master/dota";
const opts = { ttlMs: 0, delayMs: 300 };

const [itemsTxt, neutralTxt, inf, idsTxt, notesTxt, locTxt] = await Promise.all([
  getText(`${BASE}/scripts/npc/items.txt`, "game_items", opts),
  getText(`${BASE}/scripts/npc/neutral_items.txt`, "game_neutral", opts),
  getText(`${BASE}/steam.inf`, "game_steam_inf", opts),
  getText(`${BASE}/scripts/npc/npc_ability_ids.txt`, "game_ability_ids", opts),
  getText(`${BASE}/resource/localization/patchnotes/patchnotes_english.txt`, "game_patchnotes", opts),
  getText(`${BASE}/resource/localization/abilities_english.txt`, "game_loc_abilities", opts),
]);

const info = Object.fromEntries(inf.split(/\r?\n/).map((l) => l.split("=")).filter((p) => p.length === 2));
const items = parseKV(itemsTxt).DOTAAbilities as KV;
const tiers = ((parseKV(neutralTxt).neutral_items as KV)?.neutral_tiers ?? {}) as KV;

// A tier's trinkets: a flat "items" list (7.41), or since 7.42 "item_pools" (pool_a..pool_d, one offered from each).
const trinketsOf = (def: KV): string[] => [
  ...Object.keys((def.items ?? {}) as KV),
  ...Object.values((def.item_pools ?? {}) as KV).flatMap((pool) => Object.keys(((pool as KV).items ?? {}) as KV)),
];
const neutralTier = new Map<string, number>();
for (const [tier, def] of Object.entries(tiers)) for (const key of trinketsOf(def as KV)) neutralTier.set(key, Number(tier));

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
await writeIfChanged("knowledge/game/items.json", JSON.stringify(summary, null, 1));
// The raw item file: item-effects.ts reads each item's values from it (WHAT IT DOES numbers, COUNTERED BY).
await writeIfChanged("knowledge/game/items.txt", itemsTxt);
await writeIfChanged("knowledge/game/neutral_items.txt", neutralTxt);
await writeIfChanged("knowledge/game/steam.inf", inf);
const count = (s: Source) => Object.values(out).filter((i) => i.source === s).length;
console.log(`Client ${info.ClientVersion} (${info.VersionDate}): ${count("shop")} shop, ${count("neutral")} neutral, ${count("other")} not obtainable normally.`);
console.log("iron_talon ->", out.item_iron_talon?.source, "| quelling_blade builds into:", Object.entries(out).filter(([, v]) => v.source !== "other" && v.components?.includes("item_quelling_blade")).map(([k]) => k).join(", "));

// ---------------------------------------------------------------------------
// Neutral tiers: trinkets you can pick, and the enhancement pool for each primary attribute.
// A hero is offered enhancements from "global" plus its own attribute's pool, at the listed level.
const neutralOut = Object.entries(tiers)
  .map(([tier, raw]) => {
    const def = raw as KV;
    const enh: Record<string, Record<string, number>> = {};
    for (const [pool, entries] of Object.entries((def.enhancements ?? {}) as KV))
      enh[pool] = Object.fromEntries(Object.entries(entries as KV).map(([k, v]) => [k, Number(v)]));
    return {
      tier: Number(tier),
      startTime: str(def.start_time) ?? "",
      trinketOptions: Number(str(def.trinket_options) ?? 0),
      enhancementOptions: Number(str(def.enhancement_options) ?? 0),
      trinkets: trinketsOf(def as KV),
      // Since 7.42: the game offers one random trinket from each pool, so two trinkets of one pool never show together.
      ...(def.item_pools ? { pools: Object.values(def.item_pools as KV).map((pool) => Object.keys(((pool as KV).items ?? {}) as KV)) } : {}),
      enhancements: enh,
    };
  })
  .sort((a, b) => a.tier - b.tier);
await writeIfChanged("knowledge/game/neutrals.json", JSON.stringify({ clientVersion: info.ClientVersion, tiers: neutralOut }, null, 1));
console.log(`Neutral tiers: ${neutralOut.map((t) => `T${t.tier} ${t.trinkets.length} trinkets`).join(", ")}`);

// Item descriptions in the game's own words, with the numbers filled in from the current values
// ("Active: Arctic Blast — deals 225 magical damage…"). Tooltips use these over OpenDota's copy, which can lag a patch.
{
  const tokens = new Map<string, string>();
  // "\n" line breaks become spaces before parsing (the KeyValues reader would turn them into a bare "n").
  const loc = parseKV(locTxt.replace(/\\n/g, " "));
  for (const [k, v] of Object.entries(((loc.lang as KV)?.Tokens ?? {}) as KV)) if (typeof v === "string") tokens.set(k.toLowerCase(), v);
  const num = (v: string) => (/^-?\d+(\.\d+)?$/.test(v) ? String(+v) : v);
  // Names match without case ("%abilitycooldown%"); top-level values (AbilityHealthCost, AbilityCharges…) count too.
  const valueOf = (def: KV, key: string): string | undefined => {
    const find = (o: KV) => Object.entries(o).find(([k]) => k.toLowerCase() === key.toLowerCase())?.[1];
    const v = find((def.AbilityValues ?? {}) as KV) ?? find(def);
    const raw = typeof v === "string" ? v : typeof v?.value === "string" ? v.value : undefined;
    return raw?.trim() && /^[-+\d.\s]+$/.test(raw.trim()) ? raw.trim().split(/\s+/).map(num).join(" / ") : undefined;
  };
  const itemText: Record<string, { name: string; sections: { type: string; title: string; text: string }[] }> = {};
  let unresolved = 0;
  for (const [key, def] of Object.entries(items)) {
    if (typeof def === "string" || !key.startsWith("item_") || key.startsWith("item_recipe_")) continue;
    const raw = tokens.get(`dota_tooltip_ability_${key}_description`);
    if (!raw) continue;
    const filled = raw
      // A value the game files don't have is left out rather than shown as "%name%".
      .replace(/%([A-Za-z0-9_]+)%/g, (m, k: string) => valueOf(def, k) ?? (unresolved++, "\u0000"))
      .replace(/\s*\u0000\s*/g, " ")
      .replace(/%%/g, "%")
      .replace(/<br\s*\/?>/gi, " ");
    const sections: { type: string; title: string; text: string }[] = [];
    const parts = filled.split(/<h1>(.*?)<\/h1>/i);
    for (let i = 1; i < parts.length; i += 2) {
      const [type, ...title] = parts[i].split(":");
      const text = parts[i + 1].replace(/<[^>]+>/g, "").replace(/Dispel Type:.*$/i, "").replace(/\s+/g, " ").trim();
      if (text) sections.push({ type: type.trim().toUpperCase(), title: title.join(":").trim(), text });
    }
    if (!sections.length) {
      const text = filled.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      if (text) sections.push({ type: "", title: "", text });
    }
    itemText[key] = { name: tokens.get(`dota_tooltip_ability_${key}`) ?? key, sections };
  }
  await writeIfChanged("knowledge/game/item-text.json", JSON.stringify({ clientVersion: info.ClientVersion, items: itemText }, null, 1));
  console.log(`Item descriptions: ${Object.keys(itemText).length} from the game's own text (${unresolved} placeholders without a value).`);
}

// Numeric ids (abilities and items) as the game assigns them.
const idRoot = (parseKV(idsTxt).DOTAAbilityIDs ?? {}) as KV;
const abilityIds: Record<string, string> = {};
const itemIds: Record<string, string> = {};
for (const section of Object.values(idRoot)) {
  if (typeof section === "string") continue;
  for (const group of Object.values(section)) {
    if (typeof group === "string") continue;
    for (const [name, id] of Object.entries(group)) {
      if (typeof id !== "string" || !/^\d+$/.test(id)) continue;
      (name.startsWith("item_") ? itemIds : abilityIds)[id] = name;
    }
  }
}
await writeIfChanged("knowledge/game/ids.json", JSON.stringify({ clientVersion: info.ClientVersion, abilities: abilityIds, items: itemIds }));
console.log(`Ids: ${Object.keys(abilityIds).length} abilities, ${Object.keys(itemIds).length} items.`);

// Patch notes: the newest patch name, and per-hero / per-item notes for the most recent patches.
const KEEP_PATCHES = 3;
const od = await getJson<Record<string, { name: string }>>("https://api.opendota.com/api/constants/heroes", "od_heroes", {
  ttlMs: 7 * 24 * 3600 * 1000,
  delayMs: 0,
});
const heroNames = Object.values(od)
  .map((h) => h.name.replace("npc_dota_hero_", ""))
  .sort((a, b) => b.length - a.length);
const patchRe = /^DOTA_Patch_(\d+)_(\d+)([a-z]?)_(.+)$/;
const sortKey = (p: string) => {
  const m = /^(\d+)\.(\d+)([a-z]*)$/.exec(p)!;
  return [Number(m[1]), Number(m[2]), m[3]] as const;
};
const byPatch = new Map<string, { kind: "hero" | "item" | "general"; owner: string; sub: string; seq: number; text: string }[]>();
const tokens = (parseKV(notesTxt).patch ?? {}) as KV;
for (const [key, value] of Object.entries(tokens)) {
  const m = patchRe.exec(key);
  if (!m || typeof value !== "string") continue;
  const text = value.replace(/<[^>]+>/g, "").trim();
  if (!text) continue;
  const patch = `${m[1]}.${m[2]}${m[3]}`;
  const seqMatch = /^(.*?)_(\d+)$/.exec(m[4]);
  const [name, seq] = seqMatch ? [seqMatch[1], Number(seqMatch[2])] : [m[4], 0];
  const list = byPatch.get(patch) ?? byPatch.set(patch, []).get(patch)!;
  if (name.startsWith("item_")) {
    list.push({ kind: "item", owner: name.slice(5), sub: "", seq, text });
    continue;
  }
  const hero = heroNames.find((h) => name === h || name.startsWith(`${h}_`));
  if (hero) list.push({ kind: "hero", owner: hero, sub: name === hero ? "hero" : name.slice(hero.length + 1), seq, text });
  else list.push({ kind: "general", owner: "", sub: name, seq, text });
}
const ordered = [...byPatch.keys()].sort((a, b) => {
  const [x, y] = [sortKey(a), sortKey(b)];
  return x[0] - y[0] || x[1] - y[1] || x[2].localeCompare(y[2]);
});
const recent = ordered.slice(-KEEP_PATCHES);
const patchOut = {
  current: ordered.at(-1) ?? "",
  clientVersion: info.ClientVersion,
  patches: Object.fromEntries(recent.map((p) => [p, byPatch.get(p)!.sort((a, b) => a.owner.localeCompare(b.owner) || a.sub.localeCompare(b.sub) || a.seq - b.seq)])),
};
await writeIfChanged("knowledge/game/patch.json", JSON.stringify(patchOut, null, 1));
console.log(`Current patch: ${patchOut.current} (notes kept for ${recent.join(", ")}).`);
