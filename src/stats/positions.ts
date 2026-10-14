// Estimate positions 1-5 for one team from OpenDota's lane data. OpenDota gives lane_role
// (1 safe, 2 mid, 3 off, 4 jungle) but not core vs support, so within a lane the richer hero is the core:
// safe lane richer = 1, poorer = 5; mid = 2; off lane richer = 3, poorer = 4. Anything else by net worth.

export interface LanePlayer {
  hero_id: number;
  lane_role?: number | null;
  is_roaming?: boolean | null;
  net_worth?: number | null;
  gold_t?: number[] | null;
}

const worth = (p: LanePlayer) => p.net_worth ?? p.gold_t?.at(-1) ?? 0;

export function estimatePositions(team: LanePlayer[]): Map<number, number> {
  const pos = new Map<number, number>();
  const free = new Set([1, 2, 3, 4, 5]);
  const assign = (p: LanePlayer, n: number) => {
    if (free.has(n) && !pos.has(p.hero_id)) {
      pos.set(p.hero_id, n);
      free.delete(n);
    }
  };
  const lane = (n: number) => team.filter((p) => p.lane_role === n && !p.is_roaming).sort((a, b) => worth(b) - worth(a));
  const mid = lane(2);
  if (mid.length === 1) assign(mid[0], 2);
  const safe = lane(1);
  if (safe.length === 2) (assign(safe[0], 1), assign(safe[1], 5));
  const off = lane(3);
  if (off.length === 2) (assign(off[0], 3), assign(off[1], 4));
  if (safe.length === 1) assign(safe[0], 1);
  if (off.length === 1) assign(off[0], 3);
  const rest = team.filter((p) => !pos.has(p.hero_id)).sort((a, b) => worth(b) - worth(a));
  const left = [...free].sort((a, b) => a - b);
  rest.forEach((p, i) => left[i] !== undefined && pos.set(p.hero_id, left[i]));
  return pos;
}
