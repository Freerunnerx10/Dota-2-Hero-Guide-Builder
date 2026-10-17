import { mkdir, writeFile } from "node:fs/promises";
import { getText } from "../src/http.js";
import { parseKV, type KV } from "../src/kv.js";
import { writeIfChanged } from "../src/files.js";

// Talent names with their numbers filled in ("+8 Battle Hunger Damage Per Second"), straight from the game files
// (hero files, npc_abilities.txt and the English localisation) via the dotabuff/d2vpkr mirror.
// Stats sources only give talent ids, so guides need these names. Output: knowledge/game/talents.json.
const BASE = "https://raw.githubusercontent.com/dotabuff/d2vpkr/master/dota";
const opts = { ttlMs: 0, delayMs: 150 };
const TIER_LEVELS = [10, 15, 20, 25];

const [heroIndex, genericTxt, locTxt] = await Promise.all([
  getText(`${BASE}/scripts/npc/npc_heroes.txt`, "game_npc_heroes", opts),
  getText(`${BASE}/scripts/npc/npc_abilities.txt`, "game_npc_abilities", opts),
  getText(`${BASE}/resource/localization/abilities_english.txt`, "game_loc_abilities", opts),
]);

const tokens = new Map<string, string>();
const tokenRoot = ((parseKV(locTxt).lang as KV)?.Tokens ?? {}) as KV;
for (const [k, v] of Object.entries(tokenRoot)) if (typeof v === "string") tokens.set(k.toLowerCase(), v);
const generic = (parseKV(genericTxt).DOTAAbilities ?? {}) as KV;

type Values = Map<string, { base?: string; bonuses: Map<string, string> }>;
function valuesOf(def: KV | undefined): Values {
  const out: Values = new Map();
  for (const [name, v] of Object.entries((def?.AbilityValues ?? {}) as KV)) {
    if (typeof v === "string") out.set(name, { base: v, bonuses: new Map() });
    else {
      const bonuses = new Map<string, string>();
      for (const [k, b] of Object.entries(v)) if (k.startsWith("special_bonus") && typeof b === "string") bonuses.set(k, b);
      out.set(name, { base: typeof v.value === "string" ? v.value : undefined, bonuses });
    }
  }
  return out;
}

/** Fill {s:name} from the talent's own values or from the hero ability value the talent modifies. */
function resolve(template: string, talent: string, heroValues: [string, Values][], own: Values): string {
  return template
    .replace(/\{s:(\w+)\}/g, (m, name: string) => {
      const o = own.get(name)?.base;
      if (o) return o.replace(/^\+/, "");
      const stripped = name.startsWith("bonus_") ? name.slice(6) : name;
      for (const [, vals] of heroValues)
        for (const [vname, v] of vals) if (v.bonuses.has(talent) && (vname === stripped || vname === name)) return v.bonuses.get(talent)!.replace(/^[+=x]/, "");
      for (const [, vals] of heroValues) for (const [, v] of vals) if (v.bonuses.has(talent)) return v.bonuses.get(talent)!.replace(/^[+=x]/, "");
      return m;
    })
    .replace(/%%/g, "%")
    // The text often has its own sign in front of a negative value ("-{s:value}" with -20): keep one sign.
    .replace(/(?:--|\+-|-\+)(?=[\d.])/g, "-")
    .trim();
}

/** One skill's values by lower-case name: "AbilityCooldown" -> "20 / 17 / 14", and Scepter/Shard changes as "bonus_<name>@scepter". */
function flatValues(def: KV): Record<string, string> {
  const out: Record<string, string> = {};
  const fmt = (v: string) => v.trim().split(/\s+/).map((x) => (/^-?\d+(\.\d+)?$/.test(x) ? String(+x) : x)).join(" / ");
  for (const [k, v] of Object.entries(def)) if (typeof v === "string" && /^Ability[A-Z]/.test(k) && /^[-+\d.\s]+$/.test(v.trim())) out[k.toLowerCase()] = fmt(v);
  for (const [k, v] of Object.entries((def.AbilityValues ?? {}) as KV)) {
    if (typeof v === "string") out[k.toLowerCase()] = fmt(v);
    else {
      if (typeof v.value === "string") out[k.toLowerCase()] = fmt(v.value);
      for (const [bk, which] of [["special_bonus_scepter", "scepter"], ["special_bonus_shard", "shard"]] as const)
        if (typeof v[bk] === "string") out[`bonus_${k.toLowerCase()}@${which}`] = fmt((v[bk] as string).replace(/^[+=x]/, ""));
    }
  }
  return out;
}
const abilityValues: Record<string, Record<string, string>> = {};

const files = [...heroIndex.matchAll(/#base\s+"heroes\/(npc_dota_hero_[a-z_]+)\.txt"/g)].map((m) => m[1]);
const out: Record<string, { name: string; level: number; title: string }[]> = {};
let unresolved = 0;
for (const file of files) {
  const text = await getText(`${BASE}/scripts/npc/heroes/${file}.txt`, `game_hero_${file}`, opts);
  const heroes = (parseKV(text).DOTAHeroes ?? {}) as KV;
  for (const [hname, raw] of Object.entries(heroes)) {
    if (typeof raw === "string" || !hname.startsWith("npc_dota_hero_") || hname === "npc_dota_hero_base") continue;
    if (raw.Enabled === "0" || typeof raw.HeroID !== "string") continue;
    const defs = (raw.AbilityDefinitions ?? {}) as KV;
    const heroValues: [string, Values][] = Object.entries(defs)
      .filter(([, d]) => typeof d !== "string")
      .map(([k, d]) => [k, valuesOf(d as KV)]);
    const slots = Object.entries(raw)
      .filter(([k, v]) => /^Ability\d+$/.test(k) && typeof v === "string")
      .sort((a, b) => Number(a[0].slice(7)) - Number(b[0].slice(7)))
      .map(([, v]) => v as string)
      .filter((v) => v.startsWith("special_bonus"));
    // Every skill's values, so %placeholders% in the hero feed's text can be filled in (src/ability-values.ts).
    for (const [aname, d] of Object.entries(defs)) if (typeof d !== "string" && !aname.startsWith("special_bonus")) abilityValues[aname] = flatValues(d as KV);
    const short = hname.replace("npc_dota_hero_", "");
    out[short] = slots.map((name, i) => {
      const own = defs[name];
      const def = (own && typeof own !== "string" ? own : generic[name]) as KV | undefined;
      const template = tokens.get(`dota_tooltip_ability_${name}`) ?? name;
      const title = resolve(template, name, heroValues, valuesOf(typeof def === "string" ? undefined : def));
      if (/\{s:/.test(title)) unresolved++;
      return { name, level: TIER_LEVELS[Math.floor(i / 2)] ?? 25, title };
    });
  }
}
await mkdir("knowledge/game", { recursive: true });
await writeIfChanged("knowledge/game/talents.json", JSON.stringify({ fetchedAt: new Date().toISOString(), heroes: out }, null, 1));
await writeIfChanged("knowledge/game/ability-values.json", JSON.stringify({ fetchedAt: new Date().toISOString(), abilities: abilityValues }));
console.log(`Talents for ${Object.keys(out).length} heroes. Unresolved placeholders: ${unresolved}.`);
