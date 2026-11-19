// Hand-written notes that a new patch may have made wrong. check-notes only catches names that no longer exist; an
// ability that still exists but works differently (7.42: Juggernaut's Scepter no longer gives Swiftslash) needs a
// person to read the note again. This lists each note next to Valve's patch notes for what it talks about, until
// knowledge/notes-reviewed.json says the notes were reviewed for the current patch.
import { existsSync, readFileSync } from "node:fs";
import { ABILITY_DETAILS } from "./ability-notes.js";
import type { FeedHero } from "./hero-feed.js";
import { HERO_NOTES } from "./hero-notes.js";
import { HERO_ITEM_NOTES } from "./item-pairs.js";
import { ITEM_NOTES } from "./item-notes.js";
import type { PatchData } from "./game-data.js";
import { ABILITY_USE } from "./knowledge.js";
import { BUY_IF } from "./situational.js";

export const REVIEWED_FILE = "knowledge/notes-reviewed.json";

export interface NoteToReview {
  /** Where the note lives, e.g. "Juggernaut · playstyle (src/hero-notes.ts)". */
  where: string;
  note: string;
  /** Valve's patch notes about what the note mentions. */
  changes: string[];
}

/** The patch the notes were last reviewed for ("" if never). */
export function reviewedPatch(file = REVIEWED_FILE): string {
  return existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")).patch ?? "") : "";
}

export function notesToReview(patch: PatchData | undefined, feed: Record<string, FeedHero>): NoteToReview[] {
  const current = patch?.current ?? "";
  const lines = patch?.patches[current] ?? [];
  if (!lines.length) return [];
  const byHero = new Map<string, typeof lines>();
  const byItem = new Map<string, string[]>();
  // Number tweaks ("increased from 3 to 4") don't make a note wrong: notes leave numbers to the game text. What does
  // is a change in how something works ("now", "no longer", "removed", "replaced", recipe changes).
  const NUMBERS_ONLY = /^[^.]*\b(increased|decreased|reduced|rescaled|changed)\b[^.]*\bfrom\b[^.]*\bto\b[^.]*$|^Total cost|^Recipe cost/i;
  for (const l of lines.filter((x) => !NUMBERS_ONLY.test(x.text) && !/_Title$|^Recipe changed$/.test(x.sub + x.text))) {
    if (l.kind === "hero") byHero.set(l.owner, [...(byHero.get(l.owner) ?? []), l]);
    if (l.kind === "item") byItem.set(l.owner.replace(/^item_/, ""), [...(byItem.get(l.owner.replace(/^item_/, "")) ?? []), l.text]);
  }
  const out: NoteToReview[] = [];
  const heroName = (h: string) => feed[h]?.title ?? h;

  for (const [hero, notes] of Object.entries(HERO_NOTES)) {
    const changed = byHero.get(hero);
    if (!changed) continue;
    const abilities = feed[hero]?.abilities ?? [];
    for (const n of notes) {
      // Patch lines about an ability this note names, plus hero-wide lines (removed abilities, Scepter/Shard moves).
      const named = abilities.filter((a) => a.title && n.text.includes(a.title)).map((a) => a.name);
      const hits = changed.filter((l) => named.includes(l.sub) || (l.sub === "hero" && abilities.some((a) => a.title && l.text.includes(a.title) && n.text.includes(a.title))));
      if (hits.length) out.push({ where: `${heroName(hero)} · ${n.section} (src/hero-notes.ts)`, note: n.text, changes: [...new Set(hits.map((l) => l.text))] });
    }
  }
  const abilityNote = (key: string, file: string, text: string) => {
    const hero = Object.keys(feed).find((h) => feed[h].abilities.some((a) => a.name === key));
    const hits = hero ? (byHero.get(hero) ?? []).filter((l) => l.sub === key) : [];
    if (hits.length) out.push({ where: `${heroName(hero!)} · ${feed[hero!].abilities.find((a) => a.name === key)?.title ?? key} (${file})`, note: text, changes: hits.map((l) => l.text) });
  };
  for (const [key, d] of Object.entries(ABILITY_DETAILS)) abilityNote(key, "src/ability-notes.ts", [d.use, ...(d.notes ?? [])].join(" "));
  for (const [key, text] of Object.entries(ABILITY_USE)) if (!ABILITY_DETAILS[key]) abilityNote(key, "src/knowledge.ts", text);

  const itemNote = (key: string, file: string, text: string) => {
    const hits = byItem.get(key.replace(/^item_/, ""));
    if (hits) out.push({ where: `${key.replace(/^item_/, "").replace(/_/g, " ")} (${file})`, note: text, changes: hits });
  };
  for (const [key, n] of Object.entries(ITEM_NOTES)) itemNote(key, "src/item-notes.ts", (Array.isArray(n) ? n : Object.values(n)).filter(Boolean).join(" "));
  for (const [key, text] of Object.entries(BUY_IF)) itemNote(key, "src/situational.ts", text);
  for (const [hero, m] of Object.entries(HERO_ITEM_NOTES)) for (const [key, text] of Object.entries(m)) itemNote(key, `src/item-pairs.ts, ${heroName(hero)}`, text);
  return out;
}

/** Markdown for the daily summary; "" when the notes were reviewed for this patch or nothing needs a look. */
export function notesReviewMarkdown(patch: PatchData | undefined, feed: Record<string, FeedHero>, reviewed = reviewedPatch(), limit = 60): string {
  const current = patch?.current ?? "";
  if (!current || reviewed === current) return "";
  const list = notesToReview(patch, feed);
  if (!list.length) return "";
  const shown = list.slice(0, limit).map((r) => `- **${r.where}**: ${r.note}\n  - ${current}: ${r.changes.slice(0, 4).join("; ")}`);
  return [
    `### Notes to review for ${current}`,
    `${list.length} hand-written notes talk about things ${current} changed. Check each still matches the game, fix the ones that don't, then set \`"patch": "${current}"\` in ${REVIEWED_FILE}.`,
    "",
    ...shown,
    ...(list.length > limit ? [`- …and ${list.length - limit} more (run \`npm run patch-watch\` for the full list).`] : []),
    "",
  ].join("\n");
}
