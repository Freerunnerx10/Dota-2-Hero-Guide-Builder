// Starting items as a real opening: a set of items a player can actually buy with the starting gold.
// STRATZ counts each starting item on its own, so taking every popular item mixes two different openings (Bounty
// Hunter: Boots + Blood Grenade + Sentry, or Tango + Branches + Wind Lace) into a list nobody can afford.

/** Gold every hero starts with (Liquipedia, Reliable gold: "Every hero starts with 600 Gold"; checked 13/11/2026). */
export const STARTING_GOLD = 600;
/** An item bought at the start in this share of games belongs in the opening, if the gold allows. */
export const KIT_LINE = 0.4;
/** Items at this share fill gold left over after the KIT_LINE items. */
export const KIT_FILL = 0.25;
/** A second opening (OpenDota kits) is shown when this share of games uses it. */
export const ALT_KIT_SHARE = 0.2;
/** Only an item this expensive (Boots of Speed) makes a different opening; swapping a cheap item isn't one. */
export const ALT_KEY_COST = 300;

export interface StartRate {
  item: string;
  pr: number;
}

export interface Kits {
  main: string[];
  alt?: string[];
  /** Share of games using the alternative opening, when known (OpenDota kits). */
  altShare?: number;
}

type Cost = (item: string) => number;

/** Greedy by pick rate: KIT_LINE items that fit, then KIT_FILL items in the gold left. */
function greedy(rates: StartRate[], cost: Cost, gold: number, skip?: StartRate, force?: StartRate): { items: string[]; missed: StartRate[] } {
  let left = gold;
  const items: string[] = [];
  const missed: StartRate[] = [];
  const order = [...(force ? [force] : []), ...rates.filter((r) => r !== force && r !== skip)];
  for (const line of [KIT_LINE, KIT_FILL])
    for (const r of order) {
      if (r !== force && (r.pr < line || (line === KIT_FILL && r.pr >= KIT_LINE))) continue;
      if (line === KIT_FILL && r === force) continue;
      if (cost(r.item) <= left) (items.push(r.item), (left -= cost(r.item)));
      else if (line === KIT_LINE) missed.push(r);
    }
  return { items, missed };
}

/**
 * Openings from per-item rates (STRATZ). `rates` lists one entry per copy (a second Tango is its own entry). The
 * main opening takes items by pick rate while the gold lasts. If a popular item didn't fit, the most expensive
 * popular item splits the two openings: the alternative is the main one without it, or built around it.
 */
export function kitsFromRates(rates: StartRate[], cost: Cost, gold = STARTING_GOLD): Kits {
  const sorted = [...rates].sort((a, b) => b.pr - a.pr);
  const main = greedy(sorted, cost, gold);
  if (!main.missed.length) return { main: main.items };
  const key = sorted.filter((r) => r.pr >= KIT_LINE).sort((a, b) => cost(b.item) - cost(a.item))[0];
  if (cost(key.item) < ALT_KEY_COST) return { main: main.items };
  const alt = main.items.includes(key.item) ? greedy(sorted, cost, gold, key) : greedy(sorted, cost, gold, undefined, key);
  const same = [...alt.items].sort().join() === [...main.items].sort().join();
  return same || !alt.items.length ? { main: main.items } : { main: main.items, alt: alt.items };
}

/**
 * Openings from exact starting inventories (OpenDota analysed games). Kits are grouped by their most expensive
 * item when it costs ALT_KEY_COST or more (Boots kits vs regen kits; all cheaper kits form one group); the biggest group gives the main opening (its most common exact kit), and a
 * second group used in ALT_KIT_SHARE of games gives the alternative.
 */
export function kitsFromInventories(inventories: string[][], cost: Cost, gold = STARTING_GOLD): Kits | undefined {
  const real = inventories.filter((inv) => inv.length && inv.reduce((t, i) => t + cost(i), 0) <= gold);
  if (!real.length) return undefined;
  const keyOf = (inv: string[]) => {
    const top = [...inv].sort((a, b) => cost(b) - cost(a))[0];
    return cost(top) >= ALT_KEY_COST ? top : "";
  };
  const groups = new Map<string, Map<string, { n: number; inv: string[] }>>();
  for (const inv of real) {
    const g = groups.get(keyOf(inv)) ?? new Map();
    const id = [...inv].sort().join(",");
    const cur = g.get(id) ?? { n: 0, inv };
    cur.n++;
    g.set(id, cur);
    groups.set(keyOf(inv), g);
  }
  const ranked = [...groups.values()]
    .map((g) => ({ total: [...g.values()].reduce((t, k) => t + k.n, 0), best: [...g.values()].sort((a, b) => b.n - a.n)[0] }))
    .sort((a, b) => b.total - a.total);
  if (ranked[0].best.n < 2) return undefined;
  const second = ranked[1];
  const altShare = second ? second.total / real.length : 0;
  return second && altShare >= ALT_KIT_SHARE && second.best.n >= 2
    ? { main: ranked[0].best.inv, alt: second.best.inv, altShare }
    : { main: ranked[0].best.inv };
}

/**
 * Trims a list to what the starting gold buys. `first` items are kept before the rest (in their own order); the
 * result keeps the list's order. Lists saved before this check could hold two openings at once.
 */
export function fitGold(items: string[], cost: Cost, first: string[] = [], gold = STARTING_GOLD): string[] {
  const order = [...items.keys()].sort((a, b) => {
    const fa = first.indexOf(items[a]);
    const fb = first.indexOf(items[b]);
    return (fa < 0 ? Infinity : fa) - (fb < 0 ? Infinity : fb) || a - b;
  });
  let left = gold;
  const keep = new Set<number>();
  for (const i of order) if (cost(items[i]) <= left) (keep.add(i), (left -= cost(items[i])));
  return items.filter((_, i) => keep.has(i));
}
