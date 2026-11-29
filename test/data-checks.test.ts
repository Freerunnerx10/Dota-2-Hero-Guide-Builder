import { test } from "node:test";
import assert from "node:assert/strict";
import { checkBuild, checkGameData, type GameSnapshot } from "../src/data-checks.js";

const items = (n: number) => ({ clientVersion: "1", items: Object.fromEntries(Array.from({ length: n }, (_, i) => [`item_${i}`, { cost: 100, source: "shop" as const }])) });
const tier = (t: number, trinkets: number) => ({ tier: t, startTime: "0:00", trinketOptions: 5, enhancementOptions: 4, trinkets: Array.from({ length: trinkets }, (_, i) => `item_n${t}_${i}`), enhancements: { global: { item_enhancement_vital: 1 }, strength: { item_enhancement_brawny: 1 }, agility: { item_enhancement_alert: 1 }, intelligence: { item_enhancement_mystical: 1 }, universal: { item_enhancement_alert: 1 } } });
const talents = Object.fromEntries(Array.from({ length: 127 }, (_, i) => [`hero${i}`, Array.from({ length: 8 }, (_, k) => ({ name: `t${k}`, level: 10 + 5 * Math.floor(k / 2), title: "" }))]));
const good: GameSnapshot = { items: items(190) as any, neutrals: [1, 2, 3, 4].map((t) => tier(t, 12)) as any, talents: talents as any, feedHeroes: Object.keys(talents), itemIds: 617, itemTexts: 309, patch: "7.42" };

test("game data check: good data passes", () => {
  assert.deepEqual(checkGameData(good, good), []);
});

test("game data check: catches the 7.42 neutral layout change and sudden drops", () => {
  const p = checkGameData({ ...good, neutrals: [1, 2, 3, 4].map((t) => tier(t, 0)) as any }, good);
  assert.equal(p.length, 4);
  assert.match(p[0], /Neutral Tier 1 has 0 items/);
  assert.match(checkGameData({ ...good, items: items(150) as any }, good).join(), /dropped from 190 to 150/);
  assert.match(checkGameData({ ...good, patch: undefined }).join(), /No current patch/);
});

// A skill order the game can follow: three skills in turn, the ultimate at 6/12/18, talents at 10/15/20/25.
const ORDER: [number, string][] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 25].map((l, _, all) => {
  if ([10, 15, 20, 25].includes(l)) return [l, "special_bonus_x"];
  if ([6, 12, 18].includes(l)) return [l, "axe_culling_blade"];
  const basic = all.filter((x) => x <= l && ![6, 10, 12, 15, 18, 20, 25].includes(x)).length - 1;
  return [l, ["axe_berserkers_call", "axe_battle_hunger", "axe_counter_helix"][basic % 3]];
});
const guide = (neutral: boolean) => ({
  name: "x.build",
  text: `"Early Game (0-12 min)"\n{\n"item"\t\t"item_blink"\n}\n"Neutral Tier 1 (0:00)"\n{\n${neutral ? `"item"\t\t"item_chipped_vest"\n` : ""}"item"\t\t"item_enhancement_brawny"\n}\n"AbilityOrder"\n{\n${ORDER.map(([l, a]) => `"${l}"\t\t"${a}"`).join("\n")}\n}`,
});

test("build check: neutral items, skill orders, talents, counts, STRATZ", () => {
  assert.deepEqual(checkBuild(Array.from({ length: 10 }, () => guide(true)), 10), []);
  assert.match(checkBuild(Array.from({ length: 10 }, () => guide(false)), 10).join(), /0% of guides have neutral items/);
  assert.match(checkBuild([guide(true)], 10).join(), /Only 1 guides built/);
  assert.match(checkBuild([guide(true)], 0, { tried: 100, ok: 3, error: "403" }, true).join(), /Only 3 of 100 STRATZ requests worked/);
  assert.deepEqual(checkBuild([guide(true)], 0, { tried: 100, ok: 3 }, false), [], "no STRATZ token: not a problem");
});

test("build check: items the current game doesn't have", () => {
  const known = new Set(["item_blink", "item_chipped_vest", "item_enhancement_brawny"]);
  assert.deepEqual(checkBuild([guide(true)], 0, undefined, false, known), []);
  assert.match(checkBuild([guide(true)], 0, undefined, false, new Set(["item_blink"])).join(), /item_chipped_vest \(1 guides\)/);
});
