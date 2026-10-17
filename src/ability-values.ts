// Fills %placeholders% in skill text from the hero feed ("Consume %AbilityHealthCost% health") with the skill's
// numbers from the game files (knowledge/game/ability-values.json, written by scripts/sync-talents.ts).
import { existsSync, readFileSync } from "node:fs";

export type AbilityValues = Record<string, Record<string, string>>;

export function loadAbilityValues(path = "knowledge/game/ability-values.json"): AbilityValues {
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")).abilities as AbilityValues) : {};
}

/**
 * Replaces each %name% with the value. "bonus_name" in Scepter/Shard text is that upgrade's change. The text
 * says which way a value goes ("reduces cooldown by"), so a leading minus is dropped. A placeholder with no
 * value is removed rather than shown.
 */
export function fillVars(text: string, values: Record<string, string> | undefined, which: "scepter" | "shard" | "" = ""): string {
  if (!text.includes("%")) return text;
  const v = values ?? {};
  const look = (name: string): string | undefined => {
    const k = name.toLowerCase();
    if (k.startsWith("bonus_")) {
      for (const w of [which, "scepter", "shard"].filter(Boolean)) if (v[`${k}@${w}`]) return v[`${k}@${w}`];
    }
    if (which && v[`bonus_${k}@${which}`] && !v[k]) return v[`bonus_${k}@${which}`];
    return v[k] ?? v[k.replace(/^bonus_/, "")];
  };
  return text
    .replace(/%([A-Za-z0-9_]+)%/g, (_, name: string) => (look(name) ?? "\u0000").replace(/(^|\/ )-(?=\d)/g, "$1"))
    .replace(/%%/g, "%")
    .replace(/\s*\u0000\s*/g, " ")
    .replace(/ +([.,;:%])/g, "$1")
    .replace(/ {2,}/g, " ")
    .trim();
}
