import { test } from "node:test";
import assert from "node:assert/strict";
import { aggregate, enhancementOptions, skillOrders, type AggContext } from "../src/stats/aggregate.js";
import { estimatePositions } from "../src/stats/positions.js";
import type { MatchRecord } from "../src/stats/types.js";

const ITEMS: Record<number, string> = { 1: "item_blink", 2: "item_tango", 3: "item_phase_boots", 4: "item_ogre_axe", 5: "item_black_king_bar", 6: "item_maelstrom", 7: "item_quelling_blade" };
const ABIL: Record<number, string> = { 10: "axe_battle_hunger", 11: "axe_counter_helix", 12: "axe_berserkers_call", 13: "axe_culling_blade", 20: "special_bonus_unique_axe_8", 21: "special_bonus_unique_axe_culling_blade_speed_duration" };
const ctx = (over: Partial<AggContext> = {}): AggContext => ({
  itemName: (id) => ITEMS[id],
  abilityName: (id) => ABIL[id],
  isBuildItem: (i) => !["item_tango", "item_ogre_axe"].includes(i),
  talents: [
    { name: "special_bonus_unique_axe_culling_blade_speed_duration", level: 10, title: "+3s" },
    { name: "special_bonus_unique_axe_8", level: 10, title: "+8%" },
  ],
  neutralTiers: [
    { tier: 1, startTime: "0:00", trinketOptions: 4, enhancementOptions: 4, trinkets: ["item_occult_bracelet"], enhancements: { global: { item_enhancement_vital: 1 }, strength: { item_enhancement_brawny: 1 }, intelligence: { item_enhancement_mystical: 1 } } },
    { tier: 2, startTime: "15:00", trinketOptions: 5, enhancementOptions: 5, trinkets: ["item_essence_ring"], enhancements: { global: {}, strength: { item_enhancement_tough: 2 } } },
  ],
  pool: "strength",
  hasSpiritBear: false,
  ...over,
});
const meta = { heroId: 2, position: 3, bracketLabel: "Divine/Immortal", windowDays: 8, pulledAt: "2026-10-14T00:00:00Z" };

const MAIN = [10, 11, 11, 12, 11, 13, 11, 12, 12, 20, 12, 13, 10];
const ALT = [10, 11, 12, 11, 11, 13, 11, 12, 12, 20, 12, 13, 10];
function rec(i: number, over: Partial<MatchRecord> = {}): MatchRecord {
  return {
    matchId: i, startTime: 0, win: i % 2 === 0, parsed: true, position: 3,
    purchases: [{ time: -60, item: "item_tango" }, { time: -50, item: "item_quelling_blade" }, { time: 400, item: "item_phase_boots" }, { time: 900, item: "item_ogre_axe" }, { time: 1000, item: "item_blink" }],
    skillPoints: i < 3 ? ALT : MAIN,
    neutralHistory: [{ time: 60, trinket: "item_occult_bracelet", enhancement: "item_enhancement_brawny" }, { time: 920, trinket: "item_essence_ring", enhancement: "item_enhancement_mystical" }],
    heroItems: [1, 3], bearItems: null,
    ...over,
  };
}

test("OpenDota-only: items, starting inventory, skill orders, talents, neutrals", () => {
  const s = aggregate(meta, undefined, Array.from({ length: 12 }, (_, i) => rec(i)), ctx())!;
  assert.deepEqual(s.sources, ["OpenDota"]);
  assert.equal(s.matches, 12);
  assert.deepEqual(s.startingInventory, ["item_tango", "item_quelling_blade"]);
  assert.deepEqual(s.items.map((i) => i.item).sort(), ["item_blink", "item_phase_boots"], "consumables and basic parts dropped");
  assert.equal(Math.round(s.items.find((i) => i.item === "item_blink")!.avgMinute!), 17);
  assert.equal(s.skillOrders.length, 2);
  assert.equal(s.skillOrders[0].sequence.slice(0, 3).join(","), "axe_battle_hunger,axe_counter_helix,axe_counter_helix");
  assert.equal(s.skillOrders[1].pr, 3 / 12);
  assert.ok(!s.skillOrders[0].sequence.some((x) => x.startsWith("special_bonus")), "talents not in skill order");
  assert.deepEqual(s.talents.map((t) => [t.name, t.pr]), [["special_bonus_unique_axe_8", 1]]);
  const t1 = s.neutrals.filter((n) => n.tier === 1).map((n) => n.item).sort();
  assert.deepEqual(t1, ["item_enhancement_brawny", "item_occult_bracelet"]);
  assert.ok(!s.neutrals.some((n) => n.item === "item_enhancement_mystical"), "an enhancement Axe can't be offered is never counted");
});

test("STRATZ takes over matches, items and talents when present", () => {
  const stratz = {
    matchCount: 1000, winCount: 520,
    starting: [{ itemId: 2, matchCount: 900, winCount: 470 }, { itemId: 7, matchCount: 600, winCount: 300 }],
    purchases: [{ itemId: 1, time: 14, matchCount: 700, winCount: 400 }, { itemId: 5, time: 22, matchCount: 300, winCount: 170 }, { itemId: 4, time: 18, matchCount: 500, winCount: 250 }],
    talents: [{ abilityId: 20, matchCount: 840, winCount: 410 }, { abilityId: 21, matchCount: 160, winCount: 77 }],
    neutrals: [],
  };
  const s = aggregate(meta, stratz, [], ctx())!;
  assert.deepEqual(s.sources, ["STRATZ"]);
  assert.equal(s.winRate, 0.52);
  assert.deepEqual(s.items.map((i) => [i.item, i.pr, i.avgMinute]), [["item_blink", 0.7, 14], ["item_black_king_bar", 0.3, 22]]);
  assert.deepEqual(s.talents.map((t) => [t.name, t.pr]), [["special_bonus_unique_axe_8", 0.84], ["special_bonus_unique_axe_culling_blade_speed_duration", 0.16]]);
  assert.deepEqual(s.startingInventory, ["item_tango", "item_quelling_blade"]);
});

test("STRATZ purchase times in seconds are converted to minutes", () => {
  const stratz = { matchCount: 10, winCount: 5, starting: [], talents: [], neutrals: [], purchases: [{ itemId: 1, time: 840, matchCount: 7, winCount: 4 }] };
  assert.equal(aggregate(meta, stratz, [], ctx())!.items[0].avgMinute, 14);
});

test("Lone Druid: items that end up on the bear are marked as Spirit Bear items", () => {
  const records = Array.from({ length: 8 }, (_, i) => rec(i, { heroItems: [3], bearItems: [6, 7] }));
  const s = aggregate({ ...meta, heroId: 80, position: 1 }, undefined, records, ctx({ hasSpiritBear: true }))!;
  const unit = (i: string) => s.items.find((x) => x.item === i)?.unit;
  assert.equal(unit("item_phase_boots"), "hero");
  assert.equal(unit("item_maelstrom"), "spirit_bear");
});

test("too few parsed matches gives no skill order rather than a guess", () => {
  assert.deepEqual(skillOrders([rec(1), rec(2)], ctx()), []);
});

test("enhancement options follow the hero's attribute pool", () => {
  assert.deepEqual([...enhancementOptions(ctx(), 1)].sort(), ["item_enhancement_brawny", "item_enhancement_vital"]);
});

test("positions from lanes: richer hero in a lane is the core", () => {
  const p = (hero_id: number, lane_role: number, net_worth: number) => ({ hero_id, lane_role, net_worth });
  const pos = estimatePositions([p(1, 1, 20000), p(5, 1, 6000), p(2, 2, 15000), p(3, 3, 12000), p(4, 3, 7000)]);
  assert.deepEqual([1, 2, 3, 4, 5].map((h) => pos.get(h)), [1, 2, 3, 4, 5]);
});

test("positions: new ones worth a guide, and fading ones", async () => {
  const { positionReport } = await import("../src/position-report.js");
  const { statsKey } = await import("../src/stats/collect.js");
  const mk = (heroId: number, position: number, matches: number) => [statsKey(heroId, position), { heroId, position, matches, sources: ["STRATZ"] } as never] as const;
  // Pudge: guides for Pos 3 and Pos 2; now played mostly at 3, a lot at 4, hardly at 2.
  const stats = new Map([mk(14, 3, 600), mk(14, 4, 250), mk(14, 2, 30), mk(14, 5, 120)]);
  const r = positionReport([{ heroId: 14, position: 3 }, { heroId: 14, position: 2 }], stats, () => 30);
  assert.deepEqual(r.newPositions.map((n) => n.position), [4], "Pos 4 is 25%; Pos 5 at 12% is under the 15% bar");
  assert.deepEqual(r.fading.map((n) => n.position), [2], "Pos 2 is 3% of games");
  // A hero with no guides at all (Bex, id 150): its main positions come back as new, marked newHero.
  const withBex = new Map([...stats, mk(150, 2, 400), mk(150, 5, 500), mk(150, 1, 20)]);
  const nb = positionReport([{ heroId: 14, position: 3 }], withBex, () => 30, [150]);
  assert.deepEqual(nb.newPositions.filter((n) => n.heroId === 150).map((n) => [n.position, n.newHero]), [[5, true], [2, true]]);
  assert.ok(!nb.fading.some((n) => n.heroId === 150), "nothing fades for a hero with no guides");
});

test("daily summary says why STRATZ data is missing", async () => {
  const { dataLine } = await import("../scripts/cloud-summary.js");
  const { mkdtempSync, writeFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const file = join(mkdtempSync(join(tmpdir(), "stats-")), "latest.json");
  const stats = { "2:3": { matches: 12, sources: ["OpenDota"] } };
  writeFileSync(file, JSON.stringify({ stratz: { tried: 10, ok: 0, failed: 10, error: "HTTP 403: blocked" }, stats }));
  const line = dataLine(file);
  assert.match(line, /no STRATZ data/);
  assert.match(line, /0 of 10 requests worked\. First error: `HTTP 403: blocked`/);
  writeFileSync(file, JSON.stringify({ stats }));
  assert.match(dataLine(file), /Is the `STRATZ_TOKEN` secret set/, "older stats files without the outcome still get the hint");
});

test("STRATZ item pick rates are checked against OpenDota, and items STRATZ lacks come from OpenDota", async () => {
  const { mergeItems } = await import("../src/stats/aggregate.js");
  const it = (item: string, pr: number) => ({ item, pr, winRate: 0.5, avgMinute: 10, unit: "hero" as const });
  // STRATZ counts run 1.5x high; OpenDota has 40 matches.
  const stratz = [it("item_blink", 1.35), it("item_black_king_bar", 0.75), it("item_blade_mail", 0.6)];
  const od = [it("item_blink", 0.9), it("item_black_king_bar", 0.5), it("item_blade_mail", 0.4), it("item_phase_boots", 0.95)];
  const m = new Map(mergeItems(stratz, od, 40).map((i) => [i.item, i.pr]));
  assert.ok(Math.abs(m.get("item_blink")! - 0.9) < 1e-9);
  assert.ok(Math.abs(m.get("item_black_king_bar")! - 0.5) < 1e-9);
  assert.equal(m.get("item_phase_boots"), 0.95, "boots aren't in STRATZ's purchase table");
  // Too little OpenDota data to compare: only rescaled so nothing is over 100%.
  const thin = new Map(mergeItems(stratz, [], 0).map((i) => [i.item, i.pr]));
  assert.equal(thin.get("item_blink"), 1);
  assert.ok(Math.abs(thin.get("item_black_king_bar")! - 0.75 / 1.35) < 1e-9);
  // A handful of OpenDota games (under RESCALE_GAMES) can't pull every item under the core line.
  const few = new Map(mergeItems(stratz, [it("item_blink", 0.3), it("item_black_king_bar", 0.2), it("item_blade_mail", 0.1)], 10).map((i) => [i.item, i.pr]));
  assert.equal(few.get("item_blink"), 1, "rescaled only so nothing is over 100%");  // An item only OpenDota saw, in 10 of 40 games, is too thin to add.
  const lucky = mergeItems(stratz, [...od, it("item_ristuls_devotion", 0.25)], 40).map((i) => i.item);
  assert.ok(!lucky.includes("item_ristuls_devotion"));
});

test("OpenDota minute limit: wait and retry, other errors straight through", async () => {
  const { waitOnRateLimit } = await import("../src/stats/opendota.js");
  const state = { waits: 0 };
  let calls = 0;
  const got = await waitOnRateLimit(async () => (++calls < 3 ? Promise.reject(new Error("x -> HTTP 429")) : "ok"), () => {}, state, 8, 1);
  assert.equal(got, "ok");
  assert.equal(state.waits, 2);
  await assert.rejects(waitOnRateLimit(() => Promise.reject(new Error("x -> HTTP 500")), () => {}, state, 8, 1), /500/);
  await assert.rejects(waitOnRateLimit(() => Promise.reject(new Error("x -> HTTP 429")), () => {}, { waits: 8 }, 8, 1), /429/, "no waits left");
});

test("skill order from STRATZ first-skilled and maxed levels (Axe's usual build)", async () => {
  const { skillOrderFromStratz } = await import("../src/stats/aggregate.js");
  const NAMES: Record<number, string> = { 10: "axe_battle_hunger", 11: "axe_counter_helix", 12: "axe_berserkers_call", 13: "axe_culling_blade", 20: "special_bonus_unique_axe_8" };
  const row = (abilityId: number, level: number, matchCount: number) => ({ abilityId, level, matchCount, winCount: matchCount / 2 });
  const s = {
    matchCount: 1000, winCount: 500, starting: [], purchases: [], talents: [], neutrals: [],
    firstLevels: [row(10, 1, 900), row(11, 2, 800), row(11, 1, 150), row(12, 4, 700), row(12, 3, 250), row(13, 6, 990), row(20, 10, 800)],
    maxLevels: [row(11, 7, 800), row(12, 11, 600), row(10, 14, 500), row(13, 18, 700)],
  };
  const order = skillOrderFromStratz(s, ctx({ abilityName: (id) => NAMES[id] }));
  assert.ok(order?.fromStratz);
  const [BH, CH, BC, CB] = ["axe_battle_hunger", "axe_counter_helix", "axe_berserkers_call", "axe_culling_blade"];
  // Skill points at every level since 7.40 (talents have their own): levels 1-14, then 18.
  assert.deepEqual(order!.sequence, [BH, CH, CH, BC, CH, CB, CH, BC, BC, BC, BH, CB, BH, BH, CB]);
  // Not the standard layout (e.g. only two basic abilities learned): no order rather than a wrong one.
  assert.equal(skillOrderFromStratz({ ...s, firstLevels: s.firstLevels.filter((r) => r.abilityId !== 12) }, ctx({ abilityName: (id) => NAMES[id] })), undefined);
  // STRATZ's placeholder row (ability id 0, first taken at 16 in most games) isn't a second ultimate.
  assert.ok(skillOrderFromStratz({ ...s, firstLevels: [...s.firstLevels, row(0, 16, 800)] }, ctx({ abilityName: (id) => (id === 0 ? "ability_base" : NAMES[id]) })));
  // A basic skill first taken at level 10 (e.g. Midnight Pulse) isn't a second ultimate; its first point comes at 11.
  const late = skillOrderFromStratz({ ...s, firstLevels: [row(10, 10, 900), row(11, 1, 800), row(12, 2, 700), row(13, 6, 990)] }, ctx({ abilityName: (id) => NAMES[id] }));
  assert.equal(late?.sequence[5], CB);
  assert.equal(late?.sequence.indexOf(BH), 9, "first point at level 10 (the 10th skill point)");
  // Few games: one basic skill's rows add up to under half the games. The order is still found.
  const thin = { ...s, firstLevels: [row(10, 1, 900), row(11, 2, 800), row(12, 4, 300), row(13, 6, 990)] };
  assert.equal(skillOrderFromStratz(thin, ctx({ abilityName: (id) => NAMES[id] }))?.sequence.length, 15);
});

test("a position with no skill order borrows the hero's busiest other position", async () => {
  const { borrowSkillOrders } = await import("../src/stats/collect.js");
  const st = (position: number, matches: number, seq: string[]) => ({ heroId: 2, position, matches, skillOrders: seq.length ? [{ sequence: seq, pr: 0.5, winRate: 0.5 }] : [] }) as any;
  const out = new Map([["2:1", st(1, 100, [])], ["2:3", st(3, 5000, ["a"])], ["2:2", st(2, 300, ["b"])]]);
  borrowSkillOrders(out);
  assert.deepEqual(out.get("2:1")!.skillOrders[0].sequence, ["a"]);
  assert.equal(out.get("2:1")!.skillOrders[0].fromPosition, 3);
  assert.equal(out.get("2:2")!.skillOrders[0].fromPosition, undefined, "a position's own order is kept");
});

test("tiers a hero has no neutral picks for are filled from its position (all heroes)", async () => {
  const { fillNeutrals } = await import("../src/stats/aggregate.js");
  const n = (tier: number, kind: "trinket" | "enhancement", item: string, pr: number) => ({ tier, kind, item, pr, winRate: 0.5 });
  const own = [n(1, "trinket", "item_chipped_vest", 0.4), n(1, "enhancement", "item_enhancement_brawny", 0.6)];
  const pooled = [n(1, "trinket", "item_polliwog_charm", 0.5), n(4, "trinket", "item_rattlecage", 0.3), n(4, "enhancement", "item_enhancement_timeless", 0.7)];
  const out = fillNeutrals(own, pooled);
  assert.deepEqual(out.filter((x) => x.tier === 1).map((x) => x.item), ["item_chipped_vest", "item_enhancement_brawny"], "the hero's own Tier 1 picks win");
  assert.deepEqual(out.filter((x) => x.pooled).map((x) => x.item), ["item_rattlecage", "item_enhancement_timeless"]);
});

test("a busy STRATZ request is retried; other errors aren't", async () => {
  const { withRetry } = await import("../src/stats/collect.js");
  let calls = 0;
  const busy = async () => {
    if (++calls < 3) throw new Error("STRATZ: Statistics are temporarily unavailable - the analytics database is at capacity. Please retry in a moment.");
    return "ok";
  };
  assert.equal(await withRetry(busy, () => {}, [1, 1]), "ok");
  assert.equal(calls, 3);
  calls = 0;
  await assert.rejects(withRetry(async () => { calls++; throw new Error("HTTP 400: Cannot query field"); }, () => {}, [1, 1]));
  assert.equal(calls, 1, "a broken query isn't retried");
});

test("neutral item + enhancement pairs are counted per tier and filled from the position", async () => {
  const { neutralPairsFromRecords, fillPairs } = await import("../src/stats/aggregate.js");
  const recs = Array.from({ length: 12 }, (_, i) =>
    rec(i, { neutralHistory: [{ time: 60, trinket: "item_occult_bracelet", enhancement: i < 8 ? "item_enhancement_brawny" : "item_enhancement_vital" }] }),
  );
  const pairs = neutralPairsFromRecords(recs, ctx());
  assert.deepEqual(pairs.map((p) => [p.tier, p.trinket, p.enhancement, Math.round(p.pr * 100)]), [
    [1, "item_occult_bracelet", "item_enhancement_brawny", 67],
    [1, "item_occult_bracelet", "item_enhancement_vital", 33],
  ]);
  assert.equal(pairs[0].winRate, 4 / 8, "win rate of the games with that pair");
  assert.deepEqual(neutralPairsFromRecords(recs.slice(0, 3), ctx()), [], "too few pairs at a tier: none");
  // Only the default records' Tier 2 pick has an enhancement Axe can't be offered: no Tier 2 pair.
  assert.ok(!neutralPairsFromRecords(Array.from({ length: 12 }, (_, i) => rec(i)), ctx()).some((p) => p.tier === 2));
  const pooled = [{ tier: 1, trinket: "x", enhancement: "y", pr: 0.5, winRate: 0.5 }, { tier: 2, trinket: "item_essence_ring", enhancement: "item_enhancement_tough", pr: 0.4, winRate: 0.6 }];
  const out = fillPairs(pairs, pooled);
  assert.deepEqual(out.filter((p) => p.pooled).map((p) => p.tier), [2], "only tiers the hero lacks come from the position");
});

test("matches sent for analysis: long games first, then heroes with the fewest analysed games", async () => {
  const { pickForParsing } = await import("../src/stats/opendota.js");
  const m = (id: number, heroes: number[], min: number) => ({ id, heroes, duration: min * 60 });
  const parsed = new Map([[1, 20], [2, 0], [3, 5]]);
  const picked = pickForParsing([m(1, [1], 30), m(2, [2], 30), m(3, [1], 65), m(4, [3], 35)], parsed, 3).map((x) => x.id);
  assert.deepEqual(picked, [3, 2, 4]);
  assert.deepEqual(pickForParsing([m(1, [1], 30)], parsed, 0), []);
});

test("%placeholders% in skill text are filled from the game values, or left out", async () => {
  const { fillVars } = await import("../src/ability-values.js");
  const v = { abilitycooldown: "17 / 15 / 13", "bonus_abilitycooldown@shard": "-3", rot_radius: "250", "bonus_rot_radius@scepter": "200", rot_slow: "-14 / -20" };
  assert.equal(fillVars("Cooldown %AbilityCooldown%s.", v), "Cooldown 17 / 15 / 13s.");
  assert.equal(fillVars("Reduces cooldown by %bonus_AbilityCooldown%s.", v, "shard"), "Reduces cooldown by 3s.");
  assert.equal(fillVars("Increases radius by %bonus_rot_radius%.", v, "scepter"), "Increases radius by 200.");
  assert.equal(fillVars("Slows by %rot_slow%%%.", v), "Slows by 14 / 20%.");
  assert.equal(fillVars("Lasts %missing% seconds.", v), "Lasts seconds.");
});

test("a talent tier missing from one source is filled from another", async () => {
  const { fillTalentTiers } = await import("../src/stats/aggregate.js");
  const t = (name: string, level: number, pr: number) => ({ name, level, pr, winRate: 0.5 });
  const out = fillTalentTiers([t("a", 10, 0.6), t("b", 20, 1)], [t("x", 10, 0.9), t("c", 15, 0.7), t("d", 25, 0.5)]);
  assert.deepEqual(out.map((x) => x.name), ["a", "c", "b", "d"]);
});

test("analysis requests go first to games with a hero whose skill data only OpenDota can supply", async () => {
  const { pickForParsing } = await import("../src/stats/opendota.js");
  const m = (id: number, heroes: number[], min: number) => ({ id, heroes, duration: min * 60 });
  const picked = pickForParsing([m(1, [1], 65), m(2, [145], 30), m(3, [2], 30)], new Map(), 2, new Set([145])).map((x) => x.id);
  assert.deepEqual(picked, [2, 1]);
});

test("targets: typical and good gold, experience and last hits from the position's games", async () => {
  const { benchmarksFromRecords } = await import("../src/stats/aggregate.js");
  const recs = Array.from({ length: 12 }, (_, i) => rec(i, { gpm: 400 + i * 10, xpm: 500 + i * 10, lastHits: 200 + i * 10, duration: 2400, lh10: i < 10 ? 40 + i : undefined }));
  const b = benchmarksFromRecords(recs)!;
  assert.equal(b.games, 12);
  assert.deepEqual(b.gpm, [455, 483]);
  assert.equal(b.lh10?.[0], 44.5 > 45 ? 45 : Math.round(44.5));
  assert.equal(benchmarksFromRecords(recs.slice(0, 5)), undefined, "too few games: no targets");
  assert.equal(benchmarksFromRecords(recs.map((r) => ({ ...r, duration: 600 }))), undefined, "very short games don't count");
});

test("power curve: win rate by game length from OpenDota's duration bins (Axe, 18/10/2026)", async () => {
  const { powerCurveFromBins } = await import("../src/stats/opendota.js");
  const { gameLengthLines } = await import("../src/builder.js");
  const bins = [{"duration_bin":5700,"games_played":1,"wins":0},{"duration_bin":3300,"games_played":468,"wins":223},{"duration_bin":1800,"games_played":4695,"wins":2251},{"duration_bin":3900,"games_played":129,"wins":65},{"duration_bin":300,"games_played":50,"wins":24},{"duration_bin":6000,"games_played":2,"wins":1},{"duration_bin":7200,"games_played":1,"wins":1},{"duration_bin":3000,"games_played":831,"wins":434},{"duration_bin":4200,"games_played":61,"wins":29},{"duration_bin":6600,"games_played":1,"wins":1},{"duration_bin":4500,"games_played":37,"wins":17},{"duration_bin":1200,"games_played":2553,"wins":1119},{"duration_bin":2700,"games_played":1197,"wins":630},{"duration_bin":5100,"games_played":10,"wins":6},{"duration_bin":2100,"games_played":3056,"wins":1490},{"duration_bin":5400,"games_played":2,"wins":2},{"duration_bin":900,"games_played":945,"wins":354},{"duration_bin":600,"games_played":229,"wins":77},{"duration_bin":2400,"games_played":2146,"wins":1046},{"duration_bin":3600,"games_played":255,"wins":124},{"duration_bin":1500,"games_played":4777,"wins":2205},{"duration_bin":4800,"games_played":15,"wins":8}];
  const p = powerCurveFromBins(bins)!;
  assert.ok(p.early.winRate < p.late.winRate);
  const lines = gameLengthLines({ powerCurve: p } as any);
  assert.match(lines.at(-1)!, /Wins more often in longer games/);
  assert.equal(powerCurveFromBins(bins.slice(0, 3)), undefined, "too few games in a range: none");
});

test("lane results: overall shares, hardest and easiest opponents, best partners", async () => {
  const { lanesFromStratz } = await import("../src/stats/aggregate.js");
  const row = (heroId2: number, m: number, w: number, d: number, l: number) => ({ heroId2, matchCount: m, winCount: w, drawCount: d, lossCount: l });
  const s: any = {
    lanesVs: [row(7, 296, 72, 73, 151), row(71, 661, 300, 176, 185), row(39, 30, 2, 3, 25)],
    lanesWith: [row(89, 120, 70, 20, 30), row(5, 100, 20, 30, 50)],
  };
  const l = lanesFromStratz(s)!;
  assert.equal(l.games, 987);
  assert.deepEqual(l.hardest.map((r) => r.heroId), [7], "Hero 39 has too few games to name");
  assert.deepEqual(l.easiest.map((r) => r.heroId), [71]);
  assert.deepEqual(l.partners.map((r) => r.heroId), [89]);
  assert.equal(lanesFromStratz({ lanesVs: [row(7, 50, 20, 10, 20)] } as any), undefined, "too few lanes: none");
});

test("item timing: win rate when bought by the usual minute vs later", async () => {
  const { itemTiming } = await import("../src/stats/aggregate.js");
  const rows = [{ min: 12, m: 200, w: 120 }, { min: 13, m: 200, w: 115 }, { min: 15, m: 250, w: 110 }, { min: 18, m: 150, w: 60 }];
  const t = itemTiming(rows)!;
  assert.equal(t.by, 13);
  assert.ok(t.early > 0.58 && t.late < 0.45);
  assert.equal(itemTiming(rows.map((r) => ({ ...r, w: r.m / 2 }))), undefined, "no gap: nothing to say");
  assert.equal(itemTiming(rows.slice(0, 2)), undefined, "nothing bought later: none");
});

test("win-rate trend: this patch against the last, in this position", async () => {
  const { trendFromStratz } = await import("../src/stats/aggregate.js");
  const { trendLines } = await import("../src/builder.js");
  const t = trendFromStratz({ patches: [{ gameVersionId: 181, winCount: 5300, matchCount: 10000 }, { gameVersionId: 180, winCount: 5000, matchCount: 10000 }] } as any)!;
  assert.match(trendLines({ trend: t } as any)[0], /53\.0% win rate this patch \(10000 games\), up from 50\.0% last patch/);
  assert.equal(trendFromStratz({ patches: [{ gameVersionId: 181, winCount: 50, matchCount: 100 }, { gameVersionId: 180, winCount: 5000, matchCount: 10000 }] } as any), undefined, "too few games this patch");
});

test("a failing OpenDota feed page is retried, then given up on", async () => {
  const { feedPage } = await import("../src/stats/opendota.js");
  let calls = 0;
  assert.equal(await feedPage(async () => (++calls < 3 ? Promise.reject(new Error("curl: (28) Connection timed out")) : "ok"), () => {}, [0, 0]), "ok");
  await assert.rejects(feedPage(async () => Promise.reject(new Error("down")), () => {}, [0, 0]));
});

test("STRATZ week: the new patch's week until STRATZ's default week is all current patch", async () => {
  const { stratzWeekFor } = await import("../src/stats/collect.js");
  const W = 7 * 86400;
  const patch = Date.parse("2026-11-18T21:28:07Z") / 1000; // 7.42, in the week of Thu 12/11
  assert.equal(stratzWeekFor(patch, Date.parse("2026-11-19T12:00:00Z") / 1000), 2968 * W + 3600, "week of Thu 19/11, in progress");
  assert.equal(stratzWeekFor(patch, Date.parse("2026-11-25T12:00:00Z") / 1000), 2968 * W + 3600, "still that week");
  assert.equal(stratzWeekFor(patch, Date.parse("2026-11-26T12:00:00Z") / 1000), 2968 * W + 3600, "26/11: the last full week (19-26/11) is all 7.42");
  assert.equal(stratzWeekFor(patch, Date.parse("2026-12-19T07:00:00Z") / 1000), 2971 * W + 3600, "Sat 19/12: the last full week, 10-17/12, not the week in progress");
  assert.equal(stratzWeekFor(Date.parse("2026-11-20T10:00:00Z") / 1000, Date.parse("2026-11-21T10:00:00Z") / 1000), 2968 * W + 3600, "patch inside the week in progress: that week");
  assert.equal(stratzWeekFor(undefined, Date.parse("2026-12-19T07:00:00Z") / 1000), 2971 * W + 3600, "no patch date: still the last full week");
});
