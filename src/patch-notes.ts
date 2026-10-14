import type { Constants } from "./constants.js";

const MAX_LINES = 8;

/** "RECENT CHANGES (7.41f)" lines for a hero, from Valve's own patch notes in the game files. */
export function recentChangeLines(c: Constants, hero: string, patch: string): string[] {
  const notes = (c.patch?.patches[patch] ?? []).filter((n) => n.kind === "hero" && n.owner === hero);
  if (!notes.length) return [];
  const label = (sub: string) => {
    if (sub === "hero") return "Hero";
    if (sub === "talent") return "Talent";
    const key = `${hero}_${sub}`.replace(/_info$/, "");
    for (const k of [sub.replace(/_info$/, ""), key]) {
      const name = c.feedAbility(k)?.title ?? c.ability(k)?.dname;
      if (name) return name;
    }
    return sub.replace(/_/g, " ");
  };
  const lines = notes.slice(0, MAX_LINES).map((n) => `- ${label(n.sub)}: ${n.text}`);
  if (notes.length > MAX_LINES) lines.push(`- …and ${notes.length - MAX_LINES} more in the ${patch} patch notes.`);
  return [`RECENT CHANGES (${patch})`, ...lines];
}
