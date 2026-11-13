import { test } from "node:test";
import assert from "node:assert/strict";
import { fitGold, kitsFromInventories, kitsFromRates } from "../src/starting-kit.js";

const COST: Record<string, number> = { item_boots: 500, item_blood_grenade: 50, item_ward_sentry: 50, item_tango: 90, item_branches: 55, item_wind_lace: 225, item_faerie_fire: 65, item_quelling_blade: 100 };
const cost = (i: string) => COST[i] ?? 0;
const total = (kit: string[]) => kit.reduce((t, i) => t + cost(i), 0);

test("STRATZ rates: Boots start first when Boots is the most picked (Bounty Hunter Pos 4)", () => {
  const k = kitsFromRates(
    [
      { item: "item_boots", pr: 1 },
      { item: "item_blood_grenade", pr: 1 },
      { item: "item_ward_sentry", pr: 0.7 },
      { item: "item_tango", pr: 0.67 },
      { item: "item_branches", pr: 0.41 },
      { item: "item_wind_lace", pr: 0.36 },
      { item: "item_faerie_fire", pr: 0.17 },
    ],
    cost,
  );
  assert.deepEqual(k.main, ["item_boots", "item_blood_grenade", "item_ward_sentry"]);
  assert.deepEqual(k.alt, ["item_blood_grenade", "item_ward_sentry", "item_tango", "item_branches", "item_wind_lace"], "the alternative drops Boots and fills with Wind Lace");
  assert.ok(total(k.main) <= 600 && total(k.alt!) <= 600);
});

test("STRATZ rates: regen start first, Boots start as the alternative (Bounty Hunter Pos 5)", () => {
  const k = kitsFromRates(
    [
      { item: "item_blood_grenade", pr: 1 },
      { item: "item_tango", pr: 0.94 },
      { item: "item_ward_sentry", pr: 0.75 },
      { item: "item_boots", pr: 0.62 },
      { item: "item_branches", pr: 0.62 },
      { item: "item_wind_lace", pr: 0.38 },
    ],
    cost,
  );
  assert.deepEqual(k.main, ["item_blood_grenade", "item_tango", "item_ward_sentry", "item_branches", "item_wind_lace"]);
  assert.deepEqual(k.alt, ["item_boots", "item_blood_grenade", "item_ward_sentry"]);
});

test("STRATZ rates: everything fits, so no alternative", () => {
  const k = kitsFromRates([{ item: "item_tango", pr: 0.9 }, { item: "item_quelling_blade", pr: 0.8 }, { item: "item_branches", pr: 0.6 }, { item: "item_branches", pr: 0.5 }], cost);
  assert.deepEqual(k.main, ["item_tango", "item_quelling_blade", "item_branches", "item_branches"], "second copies count");
  assert.equal(k.alt, undefined);
});

test("OpenDota kits: grouped by their most expensive item; second group shown from 20%", () => {
  const boots = ["item_boots", "item_blood_grenade", "item_ward_sentry"];
  const regen = ["item_blood_grenade", "item_tango", "item_branches", "item_ward_sentry"];
  const k = kitsFromInventories([boots, boots, boots, boots, boots, regen, regen, ["item_blood_grenade", "item_tango", "item_ward_sentry"], boots], cost)!;
  assert.deepEqual(k.main, boots);
  assert.deepEqual(k.alt, regen);
  assert.equal(k.altShare, 3 / 9);
  const one = kitsFromInventories([boots, boots, boots, boots, boots, boots, boots, boots, boots, regen, regen], cost)!;
  assert.equal(one.alt, undefined, "a second opening under 20% is left out");
  assert.equal(kitsFromInventories([[...boots, "item_tango"]], cost), undefined, "kits over the starting gold are ignored");
});

test("fitGold trims a merged list, keeping the given items first", () => {
  const merged = ["item_blood_grenade", "item_boots", "item_ward_sentry", "item_tango", "item_branches"];
  assert.deepEqual(fitGold(merged, cost), ["item_blood_grenade", "item_boots", "item_ward_sentry"]);
  assert.deepEqual(fitGold(merged, cost, ["item_tango", "item_branches"]), ["item_blood_grenade", "item_ward_sentry", "item_tango", "item_branches"]);
});
