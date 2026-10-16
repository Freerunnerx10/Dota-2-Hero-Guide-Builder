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
  itemNeutral: ["heroId", "bracketBasicIds", "positionIds"],
};

const HERO_QUERY = `
query HeroBuild($heroId: Short!, $brackets: [RankBracketBasicEnum], $positions: [MatchPlayerPositionType]) {
  heroStats {
    stats(heroIds: [$heroId], bracketBasicIds: $brackets, positionIds: $positions) { matchCount winCount }
    itemStartingPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId instance matchCount winCount wasGiven }
    itemFullPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId instance time matchCount winCount }
    itemBootPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId instance timeAverage matchCount winCount }
    talent(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { abilityId matchCount winCount }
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
  const q = `query($b: [RankBracketBasicEnum], $p: [MatchPlayerPositionType]) { heroStats {
    stats(heroIds: [2], bracketBasicIds: $b, positionIds: $p) { week time position matchCount winCount }
    itemStartingPurchase(heroId: 2, bracketBasicIds: $b, positionIds: $p) { itemId instance wasGiven matchCount winCount }
    itemFullPurchase(heroId: 2, bracketBasicIds: $b, positionIds: $p) { itemId instance time matchCount winCount }
    talent(heroId: 2, bracketBasicIds: $b, positionIds: $p) { abilityId time matchCount winCount }
    itemNeutral(heroId: 2, bracketBasicIds: $b, positionIds: $p) { itemId matchCount equippedMatchCount equippedMatchWinCount }
  } }`;
  const hs = (await gql(token, q, { b: ["DIVINE_IMMORTAL"], p: ["POSITION_3"] })).heroStats;
  const rows = (name: string, list: any[], n = 6) => `${name}: ${list.length} rows; ${JSON.stringify(list.slice(0, n))}`;
  const blink = (hs.itemFullPurchase ?? []).filter((x: any) => x.itemId === 1);
  const instances = [...new Set((hs.itemFullPurchase ?? []).map((x: any) => x.instance))].sort();
  // Totals under different filters, to see which window and positions each query really covers.
  const sum = (l: any[] | undefined, f: (x: any) => boolean = () => true) => (l ?? []).filter(f).reduce((a, x) => a + (x.matchCount ?? 0), 0);
  const totals: string[] = [];
  for (const [label, p] of [["pos 3", ["POSITION_3"]], ["pos 2", ["POSITION_2"]], ["no position", null]] as const) {
    const t = (await gql(token, `query($b: [RankBracketBasicEnum], $p: [MatchPlayerPositionType]) { heroStats {
      stats(heroIds: [2], bracketBasicIds: $b, positionIds: $p) { matchCount }
      itemStartingPurchase(heroId: 2, bracketBasicIds: $b, positionIds: $p) { itemId instance matchCount }
      itemFullPurchase(heroId: 2, bracketBasicIds: $b, positionIds: $p) { itemId instance matchCount }
      talent(heroId: 2, bracketBasicIds: $b, positionIds: $p) { matchCount }
    } }`, { b: ["DIVINE_IMMORTAL"], p })).heroStats;
    totals.push(`${label}: stats ${sum(t.stats)}, Tango first copy ${sum(t.itemStartingPurchase, (x) => x.itemId === 44 && x.instance === 0)}, Blink first copy ${sum(t.itemFullPurchase, (x) => x.itemId === 1 && x.instance === 0)}, Phase Boots first copy ${sum(t.itemFullPurchase, (x) => x.itemId === 50 && x.instance === 0)}, all talents ${sum(t.talent)}`);
  }
  // Which weeks each query's rows come from (rows carry a week number), and their totals per week.
  const w = (await gql(token, `query($b: [RankBracketBasicEnum], $p: [MatchPlayerPositionType]) { heroStats {
    stats(heroIds: [2], bracketBasicIds: $b, positionIds: $p) { week matchCount }
    itemStartingPurchase(heroId: 2, bracketBasicIds: $b, positionIds: $p) { week itemId instance matchCount }
    itemFullPurchase(heroId: 2, bracketBasicIds: $b, positionIds: $p) { week itemId instance time matchCount }
    talent(heroId: 2, bracketBasicIds: $b, positionIds: $p) { week matchCount }
    itemNeutral(heroId: 2, bracketBasicIds: $b, positionIds: $p) { week matchCount }
  } }`, { b: ["DIVINE_IMMORTAL"], p: ["POSITION_3"] })).heroStats;
  const byWeek = (l: any[] = []) => JSON.stringify(Object.fromEntries([...new Set(l.map((x) => x.week))].sort().map((wk) => [wk, sum(l, (x) => x.week === wk)])));
  totals.push(`weeks (total games per week): stats ${byWeek(w.stats)}; talents ${byWeek(w.talent)}; starting ${byWeek(w.itemStartingPurchase)}; full purchase ${byWeek(w.itemFullPurchase)}; neutral ${byWeek(w.itemNeutral)}`);
  const ids = [...new Set((w.itemFullPurchase ?? []).map((x: any) => x.itemId))].sort((a: any, b: any) => a - b);
  const times = (w.itemFullPurchase ?? []).map((x: any) => x.time);
  totals.push(`full purchase: item ids ${JSON.stringify(ids)}; time range ${Math.min(...times)}..${Math.max(...times)}`);
  const args = (await gql(token, `{ __type(name: "HeroStatsQuery") { fields { name args { name type { name kind ofType { name kind ofType { name } } } defaultValue } } } }`)).__type;
  const argLines = (args?.fields ?? [])
    .filter((f: any) => f.name in USED_FIELDS)
    .map((f: any) => `${f.name}(${f.args.map((a: any) => `${a.name}: ${named(a.type)}${a.defaultValue ? `=${a.defaultValue}` : ""}`).join(", ")})`);
  // Every heroStats field (to find where boots and other missing items live), and a boots query if one exists.
  const all = (await gql(token, `{ __type(name: "HeroStatsQuery") { fields { name args { name } type { ${TYPE_REF} } } } }`)).__type?.fields ?? [];
  totals.push(`heroStats fields: ${all.map((f: any) => `${f.name}(${f.args.map((a: any) => a.name).join(",")}) -> ${named(f.type)}`).join("; ")}`);
  for (const f of all.filter((x: any) => /boot/i.test(x.name))) {
    try {
      const t = await gql(token, `query($n: String!) { __type(name: $n) { fields { name } } }`, { n: named(f.type) });
      const fields = (t.__type?.fields ?? []).map((x: any) => x.name).filter((n: string) => !/^(item|hero)$/.test(n));
      const r = (await gql(token, `{ heroStats { ${f.name}(heroId: 2, bracketBasicIds: [DIVINE_IMMORTAL], positionIds: [POSITION_3]) { ${fields.join(" ")} } } }`)).heroStats[f.name];
      totals.push(`${f.name}: ${JSON.stringify(Array.isArray(r) ? r.slice(0, 12) : r)}`);
    } catch (e) {
      totals.push(`${f.name}: ${e instanceof Error ? e.message : e}`);
    }
  }
  return [
    ...totals,
    ...(argLines.length ? argLines : ["(heroStats type not named HeroStatsQuery; arguments not listed)"]),
    rows("stats", hs.stats ?? []),
    rows("itemStartingPurchase", hs.itemStartingPurchase ?? [], 10),
    `itemFullPurchase: ${(hs.itemFullPurchase ?? []).length} rows; instances seen ${JSON.stringify(instances)}; Blink Dagger rows ${JSON.stringify(blink.slice(0, 12))}`,
    rows("talent", hs.talent ?? [], 8),
    rows("itemNeutral", hs.itemNeutral ?? [], 6),
  ];
}
