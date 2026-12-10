// Which positions each hero is played in now, compared with the guides you have:
//  - new: a position with no guide that is now played often enough to deserve one
//  - fading: a guide whose position the hero has mostly stopped being played in
// Shares are of the hero's games across all five positions in the current stats pull.
import { statsKey } from "./stats/collect.js";
import type { BuildStats } from "./stats/types.js";

/** A position needs this share of the hero's games to be suggested (5 points above the usual 10% line, so it doesn't flicker). */
export const NEW_POSITION_SHARE = 0.15;
/** Below this share, an existing guide is reported as fading. */
export const FADING_POSITION_SHARE = 0.05;

/** `newHero`: the hero has no guide at all yet (e.g. a hero added to the game). */
export interface PositionNote { heroId: number; position: number; share: number; matches: number; newHero?: boolean }

/**
 * `otherHeroes`: heroes with no guide installed (minus any the owner skips); their positions played in
 * NEW_POSITION_SHARE of their games come back as new positions marked `newHero`, so a new hero is picked up too.
 */
export function positionReport(
  installed: { heroId: number; position: number }[],
  stats: Map<string, BuildStats>,
  minMatches: (s: BuildStats) => number,
  otherHeroes: number[] = [],
): { newPositions: PositionNote[]; fading: PositionNote[] } {
  const newPositions: PositionNote[] = [];
  const fading: PositionNote[] = [];
  const mine = new Set(installed.map((t) => t.heroId));
  for (const heroId of [...mine, ...otherHeroes.filter((h) => !mine.has(h))]) {
    const all = [1, 2, 3, 4, 5].map((p) => stats.get(statsKey(heroId, p))).filter((s): s is BuildStats => !!s);
    const total = all.reduce((n, s) => n + s.matches, 0);
    if (!total) continue;
    const have = new Set(installed.filter((t) => t.heroId === heroId).map((t) => t.position));
    for (const s of all) {
      const share = s.matches / total;
      const note: PositionNote = { heroId, position: s.position, share, matches: s.matches, ...(mine.has(heroId) ? {} : { newHero: true }) };
      if (!have.has(s.position) && share >= NEW_POSITION_SHARE && s.matches >= minMatches(s)) newPositions.push(note);
      if (have.has(s.position) && share < FADING_POSITION_SHARE) fading.push(note);
    }
  }
  const order = (a: PositionNote, b: PositionNote) => b.share - a.share;
  return { newPositions: newPositions.sort(order), fading: fading.sort((a, b) => a.share - b.share) };
}
