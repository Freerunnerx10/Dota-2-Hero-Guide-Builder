// Invoker: which orbs a build levels (e.g. "Quas-Exort"), the orb recipe for each invoked spell, and which spells
// suit the build. Recipes aren't in the game files; each one is checked against the spell's own description
// (every orb in a recipe must be named there) by src/validate.ts.

export type Orb = "Q" | "W" | "E";
export const ORB_NAME: Record<Orb, string> = { Q: "Quas", W: "Wex", E: "Exort" };
const ORB_ABILITY: Record<string, Orb> = { invoker_quas: "Q", invoker_wex: "W", invoker_exort: "E" };

/** Spell title (as in the game data) -> the three orbs to invoke it. Order doesn't matter in game. */
export const INVOKER_RECIPES: Record<string, string> = {
  "Cold Snap": "QQQ",
  "Ghost Walk": "QQW",
  "Ice Wall": "QQE",
  "E.M.P.": "WWW",
  Tornado: "WWQ",
  Alacrity: "WWE",
  "Sun Strike": "EEE",
  "Forge Spirit": "EEQ",
  "Chaos Meteor": "EEW",
  "Deafening Blast": "QWE",
};

/** Orb points in a skill order (up to the given level count), most first. */
export function orbPoints(sequence: string[], levels = 15): [Orb, number][] {
  const n: Record<Orb, number> = { Q: 0, W: 0, E: 0 };
  const first: Record<Orb, number> = { Q: 99, W: 99, E: 99 };
  sequence.slice(0, levels).forEach((ab, i) => {
    const o = ORB_ABILITY[ab];
    if (!o) return;
    n[o]++;
    first[o] = Math.min(first[o], i);
  });
  return (Object.keys(n) as Orb[]).map((o) => [o, n[o]] as [Orb, number]).sort((a, b) => b[1] - a[1] || first[a[0]] - first[b[0]]);
}

/** "Quas-Exort" for the two orbs a skill order levels most (named in Quas, Wex, Exort order, as players say it). */
export function buildName(sequence: string[]): string | undefined {
  const pts = orbPoints(sequence);
  if (!pts[0][1]) return undefined;
  const two = pts.filter(([, n]) => n > 0).slice(0, 2).map(([o]) => o);
  return (["Q", "W", "E"] as Orb[]).filter((o) => two.includes(o)).map((o) => ORB_NAME[o]).join("-");
}

/** "Exort, then Quas": the orbs in the order the skill order puts most points into them. */
export function pointsOrder(sequence: string[]): string {
  return orbPoints(sequence).filter(([, n]) => n > 0).slice(0, 2).map(([o]) => ORB_NAME[o]).join(", then ");
}

const recipeText = (r: string) => r.split("").join(" ");

/** Spells made only from the build's two main orbs, then the rest. */
export function spellsFor(sequence: string[], available: Set<string>): { fits: string[]; others: string[] } {
  const pts = orbPoints(sequence);
  const main = new Set(pts.filter(([, k]) => k > 0).slice(0, 2).map(([o]) => o));
  const fits: string[] = [];
  const others: string[] = [];
  for (const [spell, recipe] of Object.entries(INVOKER_RECIPES)) {
    if (!available.has(spell)) continue;
    const line = `${spell} (${recipeText(recipe)})`;
    (recipe.split("").every((o) => main.has(o as Orb)) ? fits : others).push(line);
  }
  return { fits, others };
}

/** Overview lines for Invoker. */
export function invokerOverview(main: string[], alt: { sequence: string[]; pr: number } | undefined, available: Set<string>, pct: (x: number) => string): string[] {
  const name = buildName(main);
  if (!name) return [];
  const { fits, others } = spellsFor(main, available);
  const altName = alt ? buildName(alt.sequence) : undefined;
  return [
    `Build: ${name} (most skill points go into ${pointsOrder(main)}).${altName && altName !== name ? ` Other common build: ${altName} (${pct(alt!.pr)} of games).` : ""}`,
    "Invoke a spell by pressing three orbs, then Invoke (Q = Quas, W = Wex, E = Exort; the order doesn't matter).",
    ...(fits.length ? [`Best spells for this build: ${fits.join(", ")}.`] : []),
    ...(others.length ? [`Other spells: ${others.join(", ")}.`] : []),
  ];
}

/** Lines for an orb's tooltip: the spells that use it. */
export function spellsUsing(orb: Orb, available: Set<string>): string[] {
  return Object.entries(INVOKER_RECIPES)
    .filter(([spell, r]) => available.has(spell) && r.includes(orb))
    .map(([spell, r]) => `${spell} (${recipeText(r)})`);
}
