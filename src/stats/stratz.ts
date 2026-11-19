// STRATZ GraphQL: match count and win rate, starting items, item purchase timings, talents and neutral
// trinkets for one hero at one position and rank bracket. Free token from stratz.com/api (2,000 requests/hour).
// A token may be used from at most 2 IP addresses every 15 minutes (HTTP 403 otherwise). Each GitHub Actions run has
// a new IP, so several runs close together (e.g. repeated check runs) hit this; one daily build plus the PC is fine.
//
// The query was written without access to the live API. `npm run check-sources` compares every field and
// argument used here with STRATZ's live schema and lists what it actually offers if anything differs.

import { postJson } from "../http.js";
import type { Matchup } from "./types.js";

const URL = "https://api.stratz.com/graphql";
const DELAY_MS = 2000; // ~1,800/hour, under the default 2,000/hour

// Fields and arguments this tool uses (checked against the live schema by check-sources).
export const USED_FIELDS: Record<string, string[]> = {
  stats: ["heroIds", "bracketBasicIds", "positionIds", "week"],
  itemStartingPurchase: ["heroId", "bracketBasicIds", "positionIds", "week"],
  itemFullPurchase: ["heroId", "bracketBasicIds", "positionIds", "week"],
  itemBootPurchase: ["heroId", "bracketBasicIds", "positionIds", "week"],
  talent: ["heroId", "bracketBasicIds", "positionIds", "week"],
  abilityMinLevel: ["heroId", "bracketBasicIds", "positionIds", "week"],
  abilityMaxLevel: ["heroId", "bracketBasicIds", "positionIds", "week"],
  itemNeutral: ["heroId", "bracketBasicIds", "positionIds", "week"],
  heroVsHeroMatchup: ["heroId", "bracketBasicIds", "take"],
  laneOutcome: ["heroId", "bracketBasicIds", "positionIds", "isWith"],
  matchUp: ["heroId", "bracketBasicIds", "take"],
  winGameVersion: ["heroIds", "positionIds", "take"],
};

/** The build query. `week` (a time in STRATZ's Thursday-to-Thursday week) picks the week; without it STRATZ uses its latest full week. */
const heroQuery = (week: boolean) => `
query HeroBuild($heroId: Short!, $brackets: [RankBracketBasicEnum], $positions: [MatchPlayerPositionType]${week ? ", $week: Long" : ""}) {
  heroStats {
    stats(heroIds: [$heroId], bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { matchCount winCount }
    itemStartingPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { itemId instance matchCount winCount wasGiven }
    itemFullPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}, matchLimit: 1) { itemId instance time matchCount winCount }
    itemBootPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { itemId instance timeAverage matchCount winCount }
    talent(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { abilityId matchCount winCount }
    abilityMinLevel(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { abilityId level matchCount winCount }
    abilityMaxLevel(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { abilityId level matchCount winCount }
    itemNeutral(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions${week ? ", week: $week" : ""}) { itemId equippedMatchCount equippedMatchWinCount }
    lanesVs: laneOutcome(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions, isWith: false) { heroId2 matchCount winCount drawCount lossCount }
    lanesWith: laneOutcome(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions, isWith: true) { heroId2 matchCount winCount drawCount lossCount }
    patches: winGameVersion(heroIds: [$heroId], positionIds: $positions, take: 2) { gameVersionId winCount matchCount }
  }
}`;

export interface StratzHero {
  matchCount: number;
  winCount: number;
  /** One row per copy, numbered from 0: instance 1 is a second copy of the same item (e.g. two Gauntlets of Strength). */
  starting: { itemId: number; instance?: number; matchCount: number; winCount: number; wasGiven?: boolean }[];
  /** First copy of each item only, one row per item and purchase minute. Covers a limited set of items (no boots,
   *  for example) and its counts run higher than matchCount, so aggregate.ts checks them against OpenDota. */
  purchases: { itemId: number; time: number; matchCount: number; winCount: number }[];
  talents: { abilityId: number; matchCount: number; winCount: number }[];
  /** Hero level at which each ability got its first point (one row per ability and level). */
  firstLevels?: { abilityId: number; level: number; matchCount: number; winCount: number }[];
  /** Hero level at which each ability was maxed. */
  maxLevels?: { abilityId: number; level: number; matchCount: number; winCount: number }[];
  neutrals: { itemId: number; matchCount: number; winCount: number }[];
  /** Lane results against each lane opponent (vs) and with each lane partner (with). */
  lanesVs?: LaneRow[];
  lanesWith?: LaneRow[];
  /** Win rate in this position for the latest patches (all ranks), newest first. */
  patches?: { gameVersionId: number; winCount: number; matchCount: number }[];
}
export interface LaneRow {
  heroId2: number;
  matchCount: number;
  winCount: number;
  drawCount: number;
  lossCount: number;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
async function gql(token: string, query: string, variables: Record<string, unknown> = {}): Promise<any> {
  const body = await postJson<any>(URL, { query, variables }, { Authorization: `Bearer ${token}`, "User-Agent": "STRATZ_API" }, DELAY_MS);
  if (body.errors?.length) throw new Error("STRATZ: " + body.errors.map((e: any) => e.message).join("; "));
  return body.data;
}

export async function fetchHero(token: string, heroId: number, position: number, bracket: string | string[], week?: number): Promise<StratzHero> {
  const vars = { heroId, brackets: Array.isArray(bracket) ? bracket : [bracket], positions: [`POSITION_${position}`], ...(week ? { week } : {}) };
  const hs = (await gql(token, heroQuery(!!week), vars)).heroStats;
  const totals = (hs.stats ?? []).reduce((a: any, s: any) => ({ m: a.m + (s.matchCount ?? 0), w: a.w + (s.winCount ?? 0) }), { m: 0, w: 0 });
  // A flat list of rows (item, purchase minute, games, wins). Copies are numbered from 0; later copies of an item
  // (instance 1+) are left out so they don't count the same game twice.
  const events = (hs.itemFullPurchase ?? []).filter((x: any) => (x.instance ?? 0) === 0);
  // Boots aren't in itemFullPurchase; they have their own list (one row per boots item, average purchase time in
  // seconds). Its counts run high like itemFullPurchase's, so they go through the same rescaling in mergeItems.
  for (const b of hs.itemBootPurchase ?? [])
    if ((b.instance ?? 0) === 0) events.push({ itemId: b.itemId, time: (b.timeAverage ?? 0) / 60, matchCount: b.matchCount, winCount: b.winCount });
  return {
    matchCount: totals.m,
    winCount: totals.w,
    starting: hs.itemStartingPurchase ?? [],
    purchases: events,
    talents: hs.talent ?? [],
    firstLevels: hs.abilityMinLevel ?? [],
    maxLevels: hs.abilityMaxLevel ?? [],
    neutrals: (hs.itemNeutral ?? []).map((n: any) => ({ itemId: n.itemId, matchCount: n.equippedMatchCount, winCount: n.equippedMatchWinCount })),
    lanesVs: hs.lanesVs ?? [],
    lanesWith: hs.lanesWith ?? [],
    patches: [...(hs.patches ?? [])].sort((a: any, b: any) => b.gameVersionId - a.gameVersionId),
  };
}

/** Opponents this hero has played at least this many games against before a matchup counts. */
const MATCHUP_MIN_GAMES = 100;

/** Best and worst opponents for a hero (all positions) in a bracket, by STRATZ's advantage score. */
export async function fetchMatchups(token: string, heroId: number, bracket: string, take = 5): Promise<{ best: Matchup[]; worst: Matchup[]; allies: Matchup[] }> {
  const q = `query($h: Short!, $b: [RankBracketBasicEnum]) { heroStats { heroVsHeroMatchup(heroId: $h, bracketBasicIds: $b, take: 40) {
    advantage { vs { heroId2 matchCount winCount synergy } }
    disadvantage { vs { heroId2 matchCount winCount synergy } }
  }
  matchUp(heroId: $h, bracketBasicIds: $b, take: 40) { with { heroId2 matchCount winCount synergy } } } }`;
  const d = (await gql(token, q, { h: heroId, b: [bracket] })).heroStats;
  const m = d.heroVsHeroMatchup;
  const rows = (list: any[] | undefined, key: "vs" | "with" = "vs"): Matchup[] =>
    (list?.[0]?.[key] ?? [])
      .filter((r: any) => r.matchCount >= MATCHUP_MIN_GAMES && r.heroId2 !== heroId)
      .map((r: any) => ({ heroId: r.heroId2, games: r.matchCount, winRate: r.winCount / r.matchCount, advantage: r.synergy }));
  return {
    best: rows(m.advantage).filter((r) => r.advantage > 0).sort((a, b) => b.advantage - a.advantage).slice(0, take),
    worst: rows(m.disadvantage).filter((r) => r.advantage < 0).sort((a, b) => a.advantage - b.advantage).slice(0, take),
    // Allies: heroes this hero wins most with (STRATZ synergy above what both heroes' own win rates predict).
    allies: rows(d.matchUp, "with").filter((r) => r.advantage > 0).sort((a, b) => b.advantage - a.advantage).slice(0, take),
  };
}

/** Compares the fields this tool uses with STRATZ's live schema. Returns problems (empty = all good). */
export async function checkSchema(token: string): Promise<string[]> {
  const d = await gql(token, "{ __schema { queryType { fields { name type { name ofType { name } } } } } }");
  const root = d.__schema.queryType.fields.find((f: any) => f.name === "heroStats");
  if (!root) return ["Root field heroStats not found."];
  const t = await gql(token, "query($n: String!) { __type(name: $n) { fields { name args { name } } } }", { n: root.type.name ?? root.type.ofType?.name });
  const fields: { name: string; args: { name: string }[] }[] = t.__type.fields;
  const problems: string[] = [];
  for (const [field, args] of Object.entries(USED_FIELDS)) {
    const f = fields.find((x) => x.name === field);
    if (!f) {
      problems.push(`heroStats.${field} does not exist. Available: ${fields.map((x) => x.name).join(", ")}`);
      continue;
    }
    for (const a of args) if (!f.args.some((x) => x.name === a)) problems.push(`heroStats.${field} has no argument "${a}". It takes: ${f.args.map((x) => x.name).join(", ")}`);
  }
  if (problems.length) return problems;
  try {
    await fetchHero(token, 2, 3, "DIVINE_IMMORTAL"); // checks the selected sub-fields too
    await fetchMatchups(token, 2, "DIVINE_IMMORTAL");
  } catch (e) {
    // Show what each used field really returns, so the query can be corrected without guessing.
    return [e instanceof Error ? e.message : String(e), ...(await describeFields(token, Object.keys(USED_FIELDS)))];
  }
  return problems;
}

const TYPE_REF = "name kind ofType { name kind ofType { name kind ofType { name kind } } }";
/* eslint-disable @typescript-eslint/no-explicit-any */
const named = (t: any): string | undefined => (t ? t.name ?? named(t.ofType) : undefined);

/** "heroStats.itemFullPurchase returns HeroItemPurchaseType: heroId, time, ..." with one level of nested object types. */
export async function describeFields(token: string, used: string[]): Promise<string[]> {
  const typeOf = async (n: string) => (await gql(token, `query($n: String!) { __type(name: $n) { kind fields { name type { ${TYPE_REF} } } } }`, { n })).__type;
  const root = await gql(token, `{ __schema { queryType { fields { name type { ${TYPE_REF} } } } } }`);
  const hs = await typeOf(named(root.__schema.queryType.fields.find((f: any) => f.name === "heroStats").type)!);
  const out: string[] = [];
  for (const field of used) {
    const f = hs.fields.find((x: any) => x.name === field);
    const tn = f && named(f.type);
    if (!tn) continue;
    const t = await typeOf(tn);
    const list = (t?.fields ?? []).map((x: any) => `${x.name}: ${named(x.type)}`);
    out.push(`heroStats.${field} returns ${tn} { ${list.join(", ")} }`);
    for (const x of t?.fields ?? []) {
      const sub = named(x.type);
      if (!sub || /^(Int|Short|Long|Byte|Float|Boolean|String|ID|Decimal|DateTime)$/.test(sub)) continue;
      const st = await typeOf(sub);
      if (st?.fields) out.push(`  ${tn}.${x.name} is ${sub} { ${st.fields.map((y: any) => `${y.name}: ${named(y.type)}`).join(", ")} }`);
    }
  }
  return out;
}

/**
 * Which time window STRATZ's hero stats cover and how to narrow it to the current patch: every argument (name and
 * type) of the heroStats fields this tool uses, the latest game versions, and Axe Pos 3's match count by default and
 * for each time-like argument.
 */
export async function sampleHero(token: string): Promise<string[]> {
  const out: string[] = [];
  const ARG_TYPE = "name kind ofType { name kind ofType { name kind } }";
  const root = (await gql(token, `{ __type(name: "HeroStatsQuery") { fields { name args { name defaultValue type { ${ARG_TYPE} } } } } }`)).__type.fields as any[];
  for (const field of ["stats"]) {
    const f = root.find((x) => x.name === field);
    if (f) out.push(`args ${field}: ${f.args.map((a: any) => `${a.name}: ${named(a.type)}${a.defaultValue != null ? ` = ${a.defaultValue}` : ""}`).join(", ")}`);
  }
  let latest = 0;
  try {
    const v = (await gql(token, "{ constants { gameVersions { id name asOfDateTime } } }")).constants.gameVersions as any[];
    latest = Math.max(...v.map((x) => x.id));
    out.push(`gameVersions (latest 4): ${JSON.stringify([...v].sort((a, b) => b.id - a.id).slice(0, 4))}`);
  } catch (e) {
    out.push(`gameVersions: ${e instanceof Error ? e.message.slice(0, 300) : e}`);
  }
  const base = "heroIds: [2], positionIds: [POSITION_3], bracketBasicIds: [DIVINE_IMMORTAL]";
  const statsArgs = root.find((x) => x.name === "stats")?.args.map((a: any) => a.name) ?? [];
  const tries: [string, string][] = [["default", base]];
  const now = Math.floor(Date.now() / 1000);
  for (const a of statsArgs) {
    if (/gameVersion/i.test(a)) tries.push([a, `${base}, ${a}: ${/s$/.test(a) ? `[${latest}]` : latest}`]);
    if (/^week$/i.test(a)) for (const days of [0, 8]) tries.push([`${a} ${days}d ago`, `${base}, ${a}: ${now - days * 86400}`]);
  }
  // An item query for the newest week: does STRATZ serve a week that's still in progress, and does it hold the patch's new items?
  tries.push(["itemFullPurchase week now", `heroId: 2, positionIds: [POSITION_3], bracketBasicIds: [DIVINE_IMMORTAL], week: ${now}, matchLimit: 1`]);
  for (const [label, args] of tries) {
    if (label.startsWith("itemFullPurchase")) {
      try {
        const r = (await gql(token, `{ heroStats { itemFullPurchase(${args}) { itemId matchCount } } }`)).heroStats.itemFullPurchase as any[];
        out.push(`${label} -> ${r.length} rows, item ids ${[...new Set(r.map((x) => x.itemId))].sort((a, b) => b - a).slice(0, 12).join(",")}`);
      } catch (e) {
        out.push(`${label}: ${e instanceof Error ? e.message.slice(0, 300) : e}`);
      }
      continue;
    }
    try {
      const r = (await gql(token, `{ heroStats { stats(${args}) { week matchCount winCount } } }`)).heroStats.stats;
      out.push(`stats ${label} (${args}) -> ${JSON.stringify(r).slice(0, 400)}`);
    } catch (e) {
      out.push(`stats ${label}: ${e instanceof Error ? e.message.slice(0, 300) : e}`);
    }
  }
  return out;
}
