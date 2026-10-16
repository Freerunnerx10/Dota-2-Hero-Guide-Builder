// STRATZ GraphQL: match count and win rate, starting items, item purchase timings, talents and neutral
// trinkets for one hero at one position and rank bracket. Free token from stratz.com/api (2,000 requests/hour).
// A token may be used from at most 2 IP addresses every 15 minutes (HTTP 403 otherwise). Each GitHub Actions run has
// a new IP, so several runs close together (e.g. repeated check runs) hit this; one daily build plus the PC is fine.
//
// The query was written without access to the live API. `npm run check-sources` compares every field and
// argument used here with STRATZ's live schema and lists what it actually offers if anything differs.

import { postJson } from "../http.js";

const URL = "https://api.stratz.com/graphql";
const DELAY_MS = 2000; // ~1,800/hour, under the default 2,000/hour

export const USED_FIELDS: Record<string, string[]> = {
  stats: ["heroIds", "bracketBasicIds", "positionIds"],
  itemStartingPurchase: ["heroId", "bracketBasicIds", "positionIds"],
  itemFullPurchase: ["heroId", "bracketBasicIds", "positionIds"],
  itemBootPurchase: ["heroId", "bracketBasicIds", "positionIds"],
  talent: ["heroId", "bracketBasicIds", "positionIds"],
  abilityMinLevel: ["heroId", "bracketBasicIds", "positionIds"],
  abilityMaxLevel: ["heroId", "bracketBasicIds", "positionIds"],
  itemNeutral: ["heroId", "bracketBasicIds", "positionIds"],
};

const HERO_QUERY = `
query HeroBuild($heroId: Short!, $brackets: [RankBracketBasicEnum], $positions: [MatchPlayerPositionType]) {
  heroStats {
    stats(heroIds: [$heroId], bracketBasicIds: $brackets, positionIds: $positions) { matchCount winCount }
    itemStartingPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId instance matchCount winCount wasGiven }
    itemFullPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions, matchLimit: 1) { itemId instance time matchCount winCount }
    itemBootPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId instance timeAverage matchCount winCount }
    talent(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { abilityId matchCount winCount }
    abilityMinLevel(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { abilityId level matchCount winCount }
    abilityMaxLevel(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { abilityId level matchCount winCount }
    itemNeutral(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId equippedMatchCount equippedMatchWinCount }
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
}

/* eslint-disable @typescript-eslint/no-explicit-any */
async function gql(token: string, query: string, variables: Record<string, unknown> = {}): Promise<any> {
  const body = await postJson<any>(URL, { query, variables }, { Authorization: `Bearer ${token}`, "User-Agent": "STRATZ_API" }, DELAY_MS);
  if (body.errors?.length) throw new Error("STRATZ: " + body.errors.map((e: any) => e.message).join("; "));
  return body.data;
}

export async function fetchHero(token: string, heroId: number, position: number, bracket: string): Promise<StratzHero> {
  const hs = (await gql(token, HERO_QUERY, { heroId, brackets: [bracket], positions: [`POSITION_${position}`] })).heroStats;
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

/** A few real rows for Axe Pos 3, to check how STRATZ splits its numbers (rows per week/time, item copies). */
export async function sampleHero(token: string): Promise<string[]> {
  // Checks for widening what STRATZ supplies (Axe Pos 3, Divine/Immortal). Each line is one finding.
  const out: string[] = [];
  const hs = async (body: string) => (await gql(token, `{ heroStats { ${body} } }`)).heroStats;
  const F = "heroId: 2, bracketBasicIds: [DIVINE_IMMORTAL], positionIds: [POSITION_3]";
  const fieldsOf = async (type: string) => ((await gql(token, `query($n: String!) { __type(name: $n) { fields { name type { ${TYPE_REF} } } } }`, { n: type })).__type?.fields ?? []) as any[];
  const scalar = (f: any) => /^(Int|Short|Long|Byte|Float|Boolean|String|ID|Decimal|DateTime)$/.test(named(f.type) ?? "") || f.type?.kind === "ENUM" || f.type?.ofType?.kind === "ENUM";
  const total = (await hs(`stats(heroIds: [2], bracketBasicIds: [DIVINE_IMMORTAL], positionIds: [POSITION_3]) { week matchCount }`)).stats;
  out.push(`games: ${JSON.stringify(total)}`);
  const week = total?.[0]?.week;
  // 3. Neutral items: default, with the current week, and without a bracket.
  for (const [label, args] of [["default", F], [`week ${week}`, `${F}, week: ${week}`], ["no bracket", "heroId: 2, positionIds: [POSITION_3]"]] as const) {
    try {
      const r = (await hs(`itemNeutral(${args}) { itemId matchCount equippedMatchCount equippedMatchWinCount }`)).itemNeutral ?? [];
      out.push(`itemNeutral ${label}: ${r.length} rows; ${JSON.stringify(r.slice(0, 8))}`);
    } catch (e) {
      out.push(`itemNeutral ${label}: ${e instanceof Error ? e.message : e}`);
    }
  }
  // 1. How many items itemFullPurchase returns with different matchLimit values.
  for (const ml of [undefined, 0, 1, 10, 50]) {
    try {
      const r = (await hs(`itemFullPurchase(${F}${ml === undefined ? "" : `, matchLimit: ${ml}`}) { itemId instance matchCount }`)).itemFullPurchase ?? [];
      const first = r.filter((x: any) => (x.instance ?? 0) === 0);
      out.push(`itemFullPurchase matchLimit=${ml ?? "default"}: ${new Set(first.map((x: any) => x.itemId)).size} items, ${r.length} rows; item ids ${JSON.stringify([...new Set(first.map((x: any) => x.itemId))].sort((a: any, b: any) => a - b))}`);
    } catch (e) {
      out.push(`itemFullPurchase matchLimit=${ml}: ${e instanceof Error ? e.message : e}`);
    }
  }
  // 2. Skill data: abilityMinLevel / abilityMaxLevel.
  for (const name of ["abilityMinLevel", "abilityMaxLevel"]) {
    try {
      const all = (await gql(token, `{ __type(name: "HeroStatsQuery") { fields { name type { ${TYPE_REF} } } } }`)).__type.fields;
      const type = named(all.find((f: any) => f.name === name).type)!;
      const fields = (await fieldsOf(type)).filter(scalar).map((f: any) => f.name);
      const r = (await hs(`${name}(${F}) { ${fields.join(" ")} }`))[name] ?? [];
      out.push(`${name} (${type}: ${fields.join(", ")}): ${r.length} rows; ${JSON.stringify(r.slice(0, 4))}`);
    } catch (e) {
      out.push(`${name}: ${e instanceof Error ? e.message : e}`);
    }
  }
  return out;
}
