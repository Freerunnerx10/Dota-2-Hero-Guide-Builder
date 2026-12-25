// Source-neutral build statistics for one hero at one position. Filled from STRATZ and OpenDota
// (see collect.ts) and turned into a guide by builder.ts.

export type Unit = "hero" | "spirit_bear";

export interface ItemStat {
  item: string; // internal name, e.g. item_blink
  pr: number; // share of matches it was bought in (0..1)
  winRate: number;
  avgMinute?: number; // typical purchase time
  unit: Unit; // Lone Druid: whether it usually ends up on the Spirit Bear
  /** Win rate when bought by the typical minute vs later (STRATZ), when the gap is meaningful. */
  timing?: { by: number; early: number; late: number };
  /** Set by the builder: pr is the share of games that reached late game, not of all games. */
  longGames?: boolean;
}

export interface SkillOrder {
  sequence: string[]; // ability names in the order skill points go in (talents excluded)
  pr: number;
  winRate: number;
  /** Built from STRATZ's first-skilled / maxed levels (OpenDota had too few analysed games). */
  fromStratz?: boolean;
  /** Borrowed from this position of the same hero, which has enough games (this position had none). */
  fromPosition?: number;
}

export interface TalentStat {
  name: string;
  level: number;
  pr: number;
  winRate: number;
  /** Borrowed from this position of the same hero (this position had no data for the level). */
  fromPosition?: number;
}

export interface NeutralStat {
  tier: number;
  kind: "trinket" | "enhancement";
  item: string;
  pr: number;
  winRate: number;
  /** Games behind the win rate (picks of this item). Older saved stats lack it. */
  games?: number;
  /** From all heroes in this position (the hero itself had no picks for this tier): shown as "popular with Pos N". */
  pooled?: boolean;
}

/** How a hero does against one opponent (STRATZ, all positions, the bracket used for stats). */
export interface Matchup {
  heroId: number;
  games: number;
  winRate: number;
  /** STRATZ's advantage score: positive means this hero does better than expected against that opponent. */
  advantage: number;
}

/** A neutral item and enhancement picked together at a tier. */
export interface NeutralPair {
  tier: number;
  trinket: string;
  enhancement: string;
  /** Share of this tier's picks that were this pair. */
  pr: number;
  winRate: number;
  /** Games behind the win rate. Older saved stats lack it. */
  games?: number;
  pooled?: boolean;
}

export interface BuildStats {
  heroId: number;
  position: number; // 1..5
  sources: string[]; // e.g. ["STRATZ", "OpenDota"]
  bracketLabel: string; // e.g. "Divine/Immortal"
  /** Rank bracket of the matchup win rates (always the main bracket), when it differs from bracketLabel. */
  matchupsBracket?: string;
  windowDays: number;
  pulledAt: string; // ISO time
  matches: number;
  winRate: number;
  startingInventory: string[]; // the most common opening that fits the starting gold
  /** A different opening players use instead (e.g. Boots start vs regen start), when one is common. */
  startingAlt?: string[];
  /** Share of games using startingAlt, when known (OpenDota kits only; STRATZ counts items, not kits). */
  startingAltShare?: number;
  startingItems: { item: string; pr: number; winRate: number }[];
  items: ItemStat[];
  skillOrders: SkillOrder[];
  /** Win rate in this position this patch and last patch (STRATZ, all ranks). */
  trend?: { now: number; nowGames: number; before: number; beforeGames: number };
  /** Lane results in this position. */
  lanes?: LaneStats;
  /** Win rate by game length, for the hero (all positions). */
  powerCurve?: PowerCurve;
  /** Gold, experience and last-hit targets for this hero and position (OpenDota, Divine+). */
  benchmarks?: Benchmarks;
  /** Most common neutral item + enhancement pair per tier (OpenDota analysed games). */
  neutralPairs?: NeutralPair[];
  /** Best and worst opponents by win rate (STRATZ). */
  matchups?: { best: Matchup[]; worst: Matchup[]; allies?: Matchup[] };
  talents: TalentStat[];
  neutrals: NeutralStat[];
  samples: { stratzMatches: number; openDotaMatches: number; parsedMatches: number };
  carriedOver?: string[]; // sections reused from the previous pull because this one had too little data
}

/** One hero's data from one OpenDota match. */
export interface MatchRecord {
  matchId: number;
  startTime: number;
  win: boolean;
  parsed: boolean;
  position: number;
  purchases: { time: number; item: string }[] | null; // purchase_log (parsed matches)
  skillPoints: number[] | null; // ability_upgrades_arr (parsed matches)
  neutralHistory: { time: number; trinket?: string; enhancement?: string }[] | null;
  heroItems: number[]; // final inventory item ids
  bearItems: number[] | null; // Spirit Bear's final inventory (Lone Druid)
  /** Farm and experience (every match has these; lh10 only analysed ones). */
  gpm?: number;
  xpm?: number;
  lastHits?: number;
  duration?: number;
  lh10?: number;
}

/** Lane results in this position (STRATZ): overall shares, plus the hardest and easiest opponents and best partners. */
export interface LaneStats {
  games: number;
  win: number;
  draw: number;
  loss: number;
  /** Lane opponents, hardest first: share of lanes lost against them. */
  hardest: { heroId: number; games: number; loss: number; win: number }[];
  easiest: { heroId: number; games: number; loss: number; win: number }[];
  /** Lane partners, best first: share of lanes won together. */
  partners: { heroId: number; games: number; win: number; loss: number }[];
}

/** Win rate by game length (OpenDota, all positions): under 25 minutes, 25-40, over 40. */
export interface PowerCurve {
  early: { winRate: number; games: number };
  mid: { winRate: number; games: number };
  late: { winRate: number; games: number };
}

/** What players of this hero in this position reach: middle game (p50) and a good game (p75). */
export interface Benchmarks {
  games: number;
  gpm: [number, number];
  xpm: [number, number];
  lhPerMin: [number, number];
  /** Last hits at 10 minutes, from analysed games (only with 10+ of them). */
  lh10?: [number, number];
  lh10Games?: number;
}
