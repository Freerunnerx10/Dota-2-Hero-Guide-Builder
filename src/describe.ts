import type { Constants, OdAbility } from "./constants.js";
import { existsSync, readFileSync } from "node:fs";
import { gameValue } from "./item-effects.js";
import { ABILITY_USE, CORE_WHY, NEUTRAL_USE } from "./knowledge.js";
import { ABILITY_DETAILS } from "./ability-notes.js";
import { ITEM_NOTES } from "./item-notes.js";
import { HERO_ITEM_NOTES, PAIRS } from "./item-pairs.js";
import { BUY_IF, generic } from "./situational.js";

const clean = (s = "") => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const clip = (s: string, n = 260) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const joinVals = (v?: string[] | string | number) => (Array.isArray(v) ? v.join("/") : String(v ?? ""));
export const pct = (x = 0) => `${Math.round(x * 100)}%`;
/** Win rates from fewer games than this are left out: a handful of games can show 75% or 20% by chance. */
export const MIN_WR_GAMES = 30;
/** ", N% WR" when `games` is known and at least MIN_WR_GAMES, else "". */
export const wrPart = (winRate: number, games?: number) => (games != null && games >= MIN_WR_GAMES ? `, ${pct(winRate)} WR` : "");

export interface Stats {
  pr: number;
  winRate: number;
  avgMinute?: number;
  /** pr counts only the games long enough to reach late game (late items, see `lateGamesOnly` in builder.ts). */
  longGames?: boolean;
}

export function statLine(s: Stats): string {
  return `${pct(s.pr)} picked${s.longGames ? " in games past 35 min" : ""} · ${pct(s.winRate)} WR${s.avgMinute != null ? ` · avg min ${Math.round(s.avgMinute)}` : ""}`;
}

// Layout: header, blank line, WHAT IT DOES (one fact per line), blank line, USE/BUY section.
function tooltip(header: string, what: string[], useLabel: string, use: string): string {
  return `${header}\n\nWHAT IT DOES\n${what.join("\n")}\n\n${useLabel}\n${use}`;
}

const sentences = (s: string, n = 2, max = 190) => clip((clean(s).match(/[^.!?]+[.!?]+/g) ?? [clean(s)]).slice(0, n).join(" ").trim(), max);

let itemTextCache: Record<string, { name?: string; sections: { type: string; title: string; text: string }[] }> | undefined;
function gameItemText() {
  if (!itemTextCache) {
    const file = "knowledge/game/item-text.json";
    itemTextCache = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).items : {};
  }
  return itemTextCache!;
}

/** An item's display name: OpenDota's, else the game's own (new items OpenDota hasn't listed yet), else from its id. */
export function itemName(c: Constants, item: string): string {
  const id = item.startsWith("item_") ? item : `item_${item}`;
  return c.item(id)?.dname ?? gameItemText()[id]?.name ?? id.replace(/^item_/, "").replace(/_/g, " ").replace(/\b\w/g, (x) => x.toUpperCase());
}

/**
 * One stat line, e.g. display "- {value}% Intelligence" + values ["-9"] -> "-9% Intelligence".
 * The sign comes from the value when it has one (penalties are stored as negative numbers), else from the display.
 */
export function formatStat(display: string, values: string[]): string {
  const m = /^([+-])?\s*\{value\}(.*)$/.exec(display);
  if (!m) return display.replace("{value}", values.join(" / ")).replace(/^\+\s+/, "+").replace(/\s+/g, " ");
  const negative = values.some((v) => v.startsWith("-"));
  const sign = negative ? "-" : (m[1] ?? "");
  return `${sign}${values.map((v) => v.replace(/^[+-]/, "")).join(" / ")}${m[2]}`.replace(/\s+/g, " ");
}

function itemWhat(c: Constants, name: string): string[] {
  const info = c.item(name);
  if (!info) return ["No description available."];
  // Numbers come from the current game files when the item has that value; OpenDota only supplies the wording,
  // since its copy can lag a patch (e.g. enhancement values).
  const stats = (info.attrib ?? [])
    .filter((a) => a.display)
    .map((a) => ({ a, values: gameValue(name, a.key) ?? (a.value ?? "").split(/\s*\/\s*/).filter(Boolean) }))
    .filter(({ values }) => values.length && values.some((v) => Number(v) !== 0))
    .slice(0, 5)
    .map(({ a, values }) => formatStat(a.display!, values));
  // The game's own description with current numbers (knowledge/game/item-text.json); OpenDota's only as a fallback.
  const own = gameItemText()[name]?.sections;
  const lines = own?.length
    ? own.slice(0, 2).map((x) => (x.type ? `${x.type} - ${x.title}: ${sentences(x.text)}` : sentences(x.text)))
    : (info.abilities ?? []).slice(0, 2).map((a) => `${a.type.toUpperCase()} - ${a.title}: ${sentences(a.description)}`);
  if (stats.length) lines.unshift(`Stats: ${stats.join(", ")}`);
  return lines.length ? lines : ["Stat item."];
}

/** What the Shard or Scepter changes for this hero, from the official hero data. */
function upgradeText(c: Constants, hero: string, key: string): string {
  const isShard = key === "aghanims_shard";
  const isScepter = key === "ultimate_scepter" || key === "ultimate_scepter_2";
  if (!isShard && !isScepter) return "";
  const lines: string[] = [];
  for (const a of c.heroFeed(hero)?.abilities ?? []) {
    const granted = isShard ? a.grantedByShard : a.grantedByScepter;
    const text = isShard ? a.shard : a.scepter;
    if (granted) lines.push(`- Adds ${a.title}: ${clip(a.desc, 200)}`);
    else if (text) lines.push(`- ${a.title}: ${clip(text, 220)}`);
  }
  return lines.join("\n");
}

/**
 * One short reason to buy an item on this hero, for the overview's BUILD PLAN: the hero's own note about the item,
 * what Aghanim's Scepter or Shard changes (from the game data), or the item's general use. "" when there is none.
 */
export function itemReason(c: Constants, hero: string, name: string, heroNote?: string): string {
  const key = name.replace(/^item_/, "");
  const first = (t: string) => (t.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? t).trim();
  const own = HERO_ITEM_NOTES[hero]?.[key] || heroNote;
  if (own) return first(own);
  if (key === "ultimate_scepter" || key === "aghanims_shard") {
    const shard = key === "aghanims_shard";
    const a = (c.heroFeed(hero)?.abilities ?? []).find((x) => (shard ? x.grantedByShard || x.shard : x.grantedByScepter || x.scepter));
    if (a) {
      if (shard ? a.grantedByShard : a.grantedByScepter) return `Adds ${a.title}.`;
      const text = first(shard ? a.shard : a.scepter);
      return text.startsWith(a.title) ? text : `${a.title}: ${text}`;
    }
  }
  return first(ITEM_NOTES[key]?.[0] || CORE_WHY[name] || "");
}

export type ItemKind = "STARTING" | "CORE" | "MOST BOUGHT" | "BUILD STEP" | "SITUATIONAL" | "STAPLE" | "BOOTS" | "NEUTRAL" | "ROLE" | "LOSING LANE";

/** When to buy each "Losing Lane" item (the regen and survival group). */
const LOSING_LANE_WHEN: Record<string, string> = {
  item_flask: "You keep losing health in lane faster than you can get it back. Use it out of the fight: damage from enemy heroes cancels it.",
  item_clarity: "You keep running out of mana in lane. Use it out of the fight: damage from enemy heroes cancels it.",
  item_enchanted_mango: "You need a little health regen, or mana for one more spell, right away.",
  item_magic_stick: "The enemy lane casts a lot of spells: it charges from their casts and gives back health and mana in one go.",
  item_magic_wand: "The enemy lane casts a lot of spells: it charges from their casts and gives back health and mana in one go.",
  item_bracer: "You're being pushed around in lane: cheap stats make you tankier and hit harder.",
  item_wraith_band: "You're being pushed around in lane: cheap stats make you tankier and hit harder.",
  item_null_talisman: "You're being pushed around in lane: cheap stats make you tankier and give more mana.",
  item_infused_raindrop: "The enemy lane deals a lot of magic damage with spells: it blocks part of each big hit.",
};

export function itemTooltip(c: Constants, hero: string, name: string, kind: ItemKind, statText: string): string {
  const key = name.replace(/^item_/, "");
  const note = ITEM_NOTES[key];
  const use = note?.[0] || CORE_WHY[name] || NEUTRAL_USE[name] || "";
  const vs = note?.[1] || BUY_IF[name] || "";
  const conditional = kind === "SITUATIONAL" || kind === "STAPLE" || kind === "BOOTS" || kind === "ROLE" || kind === "LOSING LANE";
  const sections = [`${kind} · ${statText}`, `WHAT IT DOES\n${itemWhat(c, name).join("\n")}`];
  if (use) sections.push(`USE IT FOR\n${use}`);
  if (conditional) sections.push(`BUY IT WHEN\n${(kind === "LOSING LANE" && LOSING_LANE_WHEN[name]) || vs || generic}`);
  else if (kind === "CORE" && !use) sections.push("WHY\nCore on this hero. Buy it in the order shown.");
  const upgrade = upgradeText(c, hero, key);
  if (upgrade) sections.push(`ON ${hero.replace(/_/g, " ").toUpperCase()}\n${upgrade}`);
  const onHero = HERO_ITEM_NOTES[hero]?.[key];
  if (onHero) sections.push(`ON ${hero.replace(/_/g, " ").toUpperCase()}\n${onHero}`);
  const pairs = PAIRS[key];
  if (pairs?.length) sections.push(`PAIRS WITH\n${pairs.map((p) => `- ${p}`).join("\n")}`);
  const into = c.buildsInto(name).slice(0, 4);
  if (into.length && kind !== "NEUTRAL") sections.push(`BUILDS INTO\n${into.join(", ")}`);
  return sections.join("\n\n");
}
function deriveUse(a: OdAbility): string {
  const text = `${a.desc ?? ""}`.toLowerCase();
  const behavior = joinVals(a.behavior).toLowerCase();
  if (/stun|root|hex|silence|disarm|sleep|fear|taunt/.test(text)) return "Disable. Use it to start a fight, catch a target, or interrupt a cast.";
  if (/slow/.test(text)) return "Slows enemies. Use it to chase, kite, or stop a runner.";
  if (/heal|restore|regenerat/.test(text)) return "Sustain. Use it to heal in fights or recover while farming.";
  if (behavior.includes("passive")) return "Always active. Build your attack and farming patterns around it.";
  if (/armor|move speed|attack speed|bonus damage/.test(text)) return "Buff. Cast it before a fight or chase.";
  if (a.dmg_type) return "Damage. Use it to burst targets, finish kills, or clear waves when mana allows.";
  return "See the description for how to use it.";
}

export function abilityTooltip(c: Constants, name: string, header: string): string {
  const a = c.ability(name);
  const f = c.feedAbility(name);
  if (!a && !f) return `${header}\n\nWHAT IT DOES\nNo description available.`;
  // OpenDota's copy can hold "undefined" for a skill with no cooldown or mana cost.
  const real = (x: string) => (/^(undefined|null|0)?$/i.test(x.trim()) || /undefined|NaN/.test(x) ? "" : x);
  const cooldown = real(f?.cooldown || (a?.cd ? joinVals(a.cd) : ""));
  const mana = real(f?.mana || (a?.mc ? joinVals(a.mc) : ""));
  const facts = [
    cooldown ? `Cooldown: ${cooldown}s` : "",
    mana ? `Mana: ${mana}` : "",
    a?.dmg != null && a.dmg !== "" && joinVals(a.dmg) !== "0" ? `Damage: ${joinVals(a.dmg)}${a.dmg_type ? ` (${a.dmg_type})` : ""}` : "",
    joinVals(a?.bkbpierce as unknown as string).trim() ? `Pierces BKB: ${joinVals(a?.bkbpierce as unknown as string).trim()}` : "",
  ].filter(Boolean);
  const detail = ABILITY_DETAILS[name];
  const desc = f?.desc || a?.desc || "";
  const fallbackUse = a ? deriveUse(a) : "See the description for how to use it.";
  let out = tooltip(header, [sentences(desc, 4, 420), ...facts], "USE IT FOR", detail?.use ?? ABILITY_USE[name] ?? fallbackUse);
  const notes = detail?.notes ?? (f?.notes ?? []).slice(0, 3);
  if (notes.length) out += `\n\nGOOD TO KNOW\n${notes.map((n) => `- ${n}`).join("\n")}`;
  if (f?.shard) out += `\n\nAGHANIM'S SHARD\n${clip(f.shard, 240)}`;
  if (f?.scepter) out += `\n\nAGHANIM'S SCEPTER\n${clip(f.scepter, 240)}`;
  return out;
}