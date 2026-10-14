// STRATZ GraphQL: match count and win rate, starting items, item purchase timings, talents and neutral
// trinkets for one hero at one position and rank bracket. Free token from stratz.com/api (2,000 requests/hour).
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
  talent: ["heroId", "bracketBasicIds", "positionIds"],
  itemNeutral: ["heroId", "bracketBasicIds", "positionIds"],
};

const HERO_QUERY = `
query HeroBuild($heroId: Short!, $brackets: [RankBracketBasicEnum], $positions: [MatchPlayerPositionType]) {
  heroStats {
    stats(heroIds: [$heroId], bracketBasicIds: $brackets, positionIds: $positions) { matchCount winCount }
    itemStartingPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId matchCount winCount wasGiven }
    itemFullPurchase(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { events { itemId time matchCount winCount } }
    talent(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { abilityId matchCount winCount }
    itemNeutral(heroId: $heroId, bracketBasicIds: $brackets, positionIds: $positions) { itemId equippedMatchCount equippedMatchWinCount }
  }
}`;

export interface StratzHero {
  matchCount: number;
  winCount: number;
  starting: { itemId: number; matchCount: number; winCount: number; wasGiven?: boolean }[];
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
  const full = hs.itemFullPurchase;
  const events = Array.isArray(full) ? full.flatMap((x: any) => x.events ?? []) : (full?.events ?? []);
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
  if (!problems.length) await fetchHero(token, 2, 3, "DIVINE_IMMORTAL"); // checks the selected sub-fields too
  return problems;
}
