// What each item gives its owner, read from the item's own values in the game files (knowledge/game/items.txt),
// and what answers each of those effects. Used for the COUNTERED BY section of every item tooltip
// (shop items, neutral trinkets and neutral enhancements).
//
// Counter items are derived from game values where a value says it plainly (armor reduction, healing reduction,
// mana burn, magic resistance); otherwise listed by hand below and checked in test/notes.test.ts.
import { existsSync, readFileSync } from "node:fs";
import { parseKV, type KV } from "./kv.js";
import type { CounterHow } from "./counters.js";

export type EffectKind =
  | "invisibility"
  | "illusions"
  | "channel"
  | "healing"
  | "evasion"
  | "magic_resist"
  | "armor"
  | "spell_damage"
  | "attack"
  | "movement"
  | "mana"
  | "escape"
  | "summons"
  | "targeted_debuff"
  | "area_debuff";

/** Value names that give the owner each effect. Only positive values count (some enhancements have penalties). */
export const KIND_KEYS: Record<EffectKind, string[]> = {
  invisibility: ["windwalk_duration", "fade_time"],
  illusions: ["images_count"],
  channel: ["tooltip_channel_time", "tp_channel_time"],
  healing: [
    "bonus_health_regen", "health_regen", "bonus_regen", "hp_regen", "bonus_hp_regen", "aura_health_regen", "aura_health_regen_pct",
    "lifesteal_percent", "lifesteal", "attack_lifesteal", "spell_lifesteal", "lifesteal_aura", "unholy_lifesteal_percent",
    "heal_amount", "hp_regen_amp", "heal_amp", "health_restore", "hp_restore", "heal_increase_passive", "replenish_health", "missing_health_regen",
    "health_restoration", "max_health_regen", "restore_per_charge", "regen_boost",
  ],
  evasion: ["bonus_evasion", "evasion"],
  magic_resist: ["bonus_magical_armor", "magic_resistance", "magic_resistance_aura", "bonus_spell_resist", "bonus_magic_resistance", "magic_resist", "magic_res", "barrier_block", "magic_block", "magic_damage_block"],
  armor: ["bonus_armor", "armor", "armor_aura", "aura_positive_armor", "bonus_aoe_armor", "unholy_bonus_armor", "damage_block_melee", "block_damage_melee", "block_amount"],
  spell_damage: ["spell_amp", "bonus_spell_damage", "bonus_spell_amp", "bonus_damage_pct"],
  attack: ["bonus_damage", "bonus_attack_speed", "crit_chance", "bash_chance_melee", "cleave_damage_percent", "chain_chance", "attack_damage", "damage_aura",
    "attack_speed", "base_attack_damage", "base_damage", "bat_reduce", "bonus_chance", "proc_chance", "crit_multiplier", "bonus_max_damage", "counter_damage"],
  movement: ["bonus_movement_speed", "bonus_movement", "movement_speed_percent_bonus", "phase_movement_speed", "bonus_movement_speed_pct", "bonus_movespeed", "aura_movement_speed",
    "movement_speed", "movespeed", "movespeed_pct", "feather_movespeed", "bonus_movement_speed_active"],
  mana: ["bonus_mana", "bonus_mana_regen", "mana_regen", "aura_mana_regen", "mana_regen_aura", "mana_regen_multiplier", "bonus_max_mana_percentage", "bonus_mp_regen", "mp_regen",
    "max_mana", "max_mana_pct", "mana_restore", "mana_pct"],
  escape: ["blink_range", "push_length", "leap_distance"],
  targeted_debuff: [],
  area_debuff: [],
  summons: ["summon_duration"],
};

/** Small flat bonuses aren't worth a counter line (a Bracer's regen, Phase Boots' armor, plain boots' speed).
 *  Values below these minimums don't count. Percent-based and active effects count at any size. */
const MINIMUM: Record<string, number> = {
  ...Object.fromEntries(["bonus_health_regen", "health_regen", "bonus_regen", "hp_regen", "bonus_hp_regen", "aura_health_regen"].map((k) => [k, 5])),
  ...Object.fromEntries(["bonus_armor", "armor"].map((k) => [k, 5])),
  ...Object.fromEntries(["bonus_movement_speed", "bonus_movement", "movement_speed", "movespeed", "bonus_movespeed"].map((k) => [k, 60])),
};
const FLAT_REGEN = new Set(Object.keys(MINIMUM));

/** Effects the values don't show by name, tagged from the item's own description. */
const EXTRA_KINDS: Record<string, EffectKind[]> = {
  item_searing_signet: ["spell_damage"], // ignites enemies hit by big spells: magic damage
  item_conjurers_catalyst: ["spell_damage"], // big spell damage makes the target damage its allies
  item_orb_of_venom: ["spell_damage"], // poison: magical damage over time
  item_cloak_of_flames: ["spell_damage"], // burns nearby enemies
  item_radiance: ["spell_damage"], // Burn: magical damage per second
  // Attack modifiers: they only work through attacks.
  item_blight_stone: ["attack"],
  item_orb_of_corrosion: ["attack"],
  item_orb_of_frost: ["attack"],
  item_desolator_2: ["attack"],
  item_skadi: ["attack"],
  item_diffusal_blade: ["attack", "targeted_debuff"],
  // Cast on one enemy.
  item_rod_of_atos: ["targeted_debuff"],
  item_heavens_halberd: ["targeted_debuff"], // active: the target can't attack
  item_brick: ["targeted_debuff"], // thrown at one enemy
  // 7.42 neutral items, from their descriptions.
  item_vile_phial: ["attack"], // poisons through repeated attacks
  item_mind_breaker: ["attack"], // the next attack silences
  item_heavy_blade: ["attack"], // bonus magical damage on attack
  item_flicker: ["escape"], // short random blink
  item_giants_ring: ["movement"], // walks over any terrain
  item_ethereal_blade: ["targeted_debuff"],
  item_crippling_crossbow: ["targeted_debuff"],
  item_medallion_of_courage: ["targeted_debuff"],
  // Hit enemies in an area.
  item_fallen_sky: ["area_debuff"],
  item_stormcrafter: ["area_debuff"],
  item_rattlecage: ["area_debuff"],
  item_jidi_pollen_bag: ["area_debuff"],
  item_blood_grenade: ["area_debuff"],
};

/** Stat-only values: an item with nothing else has no real counter. */
const STAT_KEYS = new Set([
  "bonus_strength", "bonus_agility", "bonus_intellect", "bonus_all_stats", "bonus_str", "bonus_agi", "bonus_int", "bonus_stats", "bonus_stat",
  "bonus_health", "bonus_hp", "health_bonus", "max_health", "primary_stat", "primary_stat_universal", "all_stats", "strength", "agility",
]);

/** Value names that mean an item does this to enemies. Used to list counter items straight from the game data. */
const COUNTER_KEYS = {
  armor_cut: ["corruption_armor", "aura_negative_armor", "enemy_armor"],
  heal_cut: ["heal_reduction", "restoration_reduction", "restoration_reduction_enemy", "health_regen_loss", "heal_reduce"],
  mana_burn: ["feedback_mana_burn"],
  magic_res_cut: ["active_mres_reduction", "aura_spell_vulnerability"],
} as const;

/** Values whose name matches but that don't give the owner the effect. */
const NOT_OWNER: Record<string, string[]> = {
  item_solar_crest: ["target_armor"],
};

export interface KindCounter {
  label: string;
  /** Hand-picked counter items (checked to exist), added to any derived from COUNTER_KEYS. */
  items: string[];
  derive?: keyof typeof COUNTER_KEYS;
  how: CounterHow[];
  reason: string;
}

export const KIND_COUNTERS: Record<EffectKind, KindCounter> = {
  invisibility: { label: "Invisibility", items: ["item_dust", "item_ward_sentry", "item_gem"], how: ["true_sight"], reason: "Detection reveals the holder." },
  illusions: { label: "Illusions", items: ["item_mjollnir", "item_radiance", "item_bfury", "item_sheepstick"], how: ["kills_illusions", "multi_hit"], reason: "Area damage clears illusions; Hex destroys one instantly." },
  channel: { label: "Channeling", items: ["item_sheepstick", "item_abyssal_blade", "item_cyclone"], how: ["hex"], reason: "Stuns, Hex and Eul's interrupt the channel." },
  healing: { label: "Healing", items: [], derive: "heal_cut", how: ["heal_cut"], reason: "Healing reduction cuts its healing and regeneration." },
  evasion: { label: "Evasion", items: ["item_monkey_king_bar", "item_bloodthorn"], how: ["true_strike"], reason: "These give attacks a chance to pierce evasion (Bloodthorn: always, against the silenced target)." },
  magic_resist: { label: "Magic resistance", items: [], derive: "magic_res_cut", how: [], reason: "Physical damage ignores it; these lower magic resistance." },
  armor: { label: "Armor", items: [], derive: "armor_cut", how: ["armor_cut"], reason: "Armor reduction lowers it; magic damage ignores armor." },
  spell_damage: { label: "Magic damage", items: ["item_black_king_bar", "item_pipe", "item_glimmer_cape", "item_mage_slayer"], how: ["magic_resist"], reason: "Magic resistance and barriers soak magic damage; Mage Slayer also lowers the attacked hero's spell damage." },
  attack: { label: "Right-click damage", items: ["item_heavens_halberd", "item_ghost", "item_butterfly", "item_blade_mail"], how: ["disarm", "physical_block"], reason: "Disarms, evasion and Ghost Scepter stop attacks; Blade Mail returns the damage." },
  movement: { label: "Movement speed", items: ["item_rod_of_atos", "item_gungir", "item_skadi", "item_diffusal_blade", "item_sheepstick"], how: ["root", "leash", "hex"], reason: "Slows, roots and Hex keep a fast hero in place." },
  mana: { label: "Mana", items: [], derive: "mana_burn", how: ["mana_burn"], reason: "Mana burn drains the extra mana." },
  escape: { label: "Escape", items: ["item_sheepstick", "item_nullifier"], how: ["hex"], reason: "Hex and Nullifier stop item use." },
  targeted_debuff: { label: "Cast on you", items: ["item_sphere", "item_black_king_bar"], how: ["spell_reflect", "debuff_immune"], reason: "Linken's Sphere blocks it; Black King Bar makes you immune to its effect." },
  area_debuff: { label: "Area effect", items: ["item_black_king_bar"], how: ["debuff_immune"], reason: "Black King Bar makes you immune to its slow or stun." },
  summons: { label: "Summons", items: ["item_mjollnir", "item_radiance", "item_bfury"], how: ["multi_hit"], reason: "Area damage clears summoned units." },
};

/** Order the kinds are shown in (most decisive first). */
const KIND_ORDER: EffectKind[] = ["targeted_debuff", "area_debuff", "invisibility", "illusions", "summons", "channel", "escape", "healing", "evasion", "spell_damage", "magic_resist", "armor", "attack", "movement", "mana"];

let cache: KV | undefined;
function itemDefs(): KV {
  if (cache) return cache;
  const file = "knowledge/game/items.txt";
  cache = existsSync(file) ? ((parseKV(readFileSync(file, "utf8")).DOTAAbilities ?? {}) as KV) : {};
  return cache;
}

function values(item: string): KV {
  const def = itemDefs()[item];
  return (def && typeof def !== "string" ? (def.AbilityValues ?? {}) : {}) as KV;
}

function levels(v: string | KV | undefined): number[] {
  const raw = typeof v === "string" ? v : typeof v?.value === "string" ? v.value : "";
  return raw.split(/\s+/).map(Number).filter((x) => !Number.isNaN(x));
}
const nonZero = (v: string | KV | undefined) => levels(v).some((x) => x !== 0);
const positive = (key: string, v: string | KV | undefined) => Math.max(0, ...levels(v)) >= (MINIMUM[key] ?? Number.MIN_VALUE);

/** An item's value from the current game files ("9 12 15" -> ["9", "12", "15"]), or undefined if it has none. */
export function gameValue(item: string, key: string): string[] | undefined {
  const v = values(item)[key];
  const raw = typeof v === "string" ? v : typeof v?.value === "string" ? v.value : undefined;
  return raw?.trim() ? raw.trim().split(/\s+/) : undefined;
}

/** The effects an item gives its owner, in display order. */
export function itemEffects(item: string): EffectKind[] {
  const v = values(item);
  const skip = new Set(NOT_OWNER[item] ?? []);
  const extra = EXTRA_KINDS[item] ?? [];
  return KIND_ORDER.filter((k) => extra.includes(k) || KIND_KEYS[k].some((key) => !skip.has(key) && positive(key, v[key])));
}

/** True when the item's values are only attributes/health (e.g. Gauntlets of Strength, Ultimate Orb). */
export function onlyStats(item: string): boolean {
  const keys = Object.keys(values(item)).filter((k) => nonZero(values(item)[k]));
  return keys.length > 0 && keys.every((k) => STAT_KEYS.has(k) || (FLAT_REGEN.has(k) && !positive(k, values(item)[k])));
}

/** Items in the game (shop or neutral) that do this to enemies, by their game values. */
export function deriveCounterItems(kind: keyof typeof COUNTER_KEYS, inGame: (item: string) => boolean): string[] {
  return Object.keys(itemDefs())
    .filter((k) => k.startsWith("item_") && !k.startsWith("item_recipe_") && inGame(k))
    .filter((k) => COUNTER_KEYS[kind].some((key) => nonZero(values(k)[key])))
    .sort();
}

/** Counter items for a kind: hand-picked first, then derived ones (shop items before neutral items, cheapest first). */
export function counterItemsFor(kind: EffectKind, inGame: (item: string) => boolean, isNeutral: (item: string) => boolean, cost: (item: string) => number): string[] {
  const k = KIND_COUNTERS[kind];
  const derived = (k.derive ? deriveCounterItems(k.derive, inGame) : []).sort((a, b) => Number(isNeutral(a)) - Number(isNeutral(b)) || cost(a) - cost(b));
  return [...new Set([...k.items, ...derived])].filter(inGame);
}
