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

export interface PositionNote { heroId: number; position: number; share: number; matches: number }

export function positionReport(
  installed: { heroId: number; position: number }[],
  stats: Map<string, BuildStats>,
  minMatches: (s: BuildStats) => number,
): { newPositions: PositionNote[]; fading: PositionNote[] } {
  const newPositions: PositionNote[] = [];
  const fading: PositionNote[] = [];
  for (const heroId of [...new Set(installed.map((t) => t.heroId))]) {
    const all = [1, 2, 3, 4, 5].map((p) => stats.get(statsKey(heroId, p))).filter((s): s is BuildStats => !!s);
    const total = all.reduce((n, s) => n + s.matches, 0);
    if (!total) continue;
    const have = new Set(installed.filter((t) => t.heroId === heroId).map((t) => t.position));
    for (const s of all) {
      const share = s.matches / total;
      const note = { heroId, position: s.position, share, matches: s.matches };
      if (!have.has(s.position) && share >= NEW_POSITION_SHARE && s.matches >= minMatches(s)) newPositions.push(note);
      if (have.has(s.position) && share < FADING_POSITION_SHARE) fading.push(note);
    }
  }
  const order = (a: PositionNote, b: PositionNote) => b.share - a.share;
  return { newPositions: newPositions.sort(order), fading: fading.sort((a, b) => a.share - b.share) };
}
