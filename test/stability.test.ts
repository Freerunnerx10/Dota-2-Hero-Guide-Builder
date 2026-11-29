// Guides shouldn't jump around between daily updates: buffers around the lines, and "only update when the advice changes".
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildGuide, defaultOptions } from "../src/builder.js";
import { Constants } from "../src/constants.js";
import { renderGuide } from "../src/guide.js";
import { installGuides } from "../src/install.js";
import { adviceDiffers, readPrevious } from "../src/stability.js";
import { SAMPLE_AXE } from "../scripts/sample-guide.js";
import type { BuildStats } from "../src/stats/types.js";

const c = await Constants.load();
const at = new Date("2026-10-14T05:00:00Z");
const withItem = (s: BuildStats, item: string, pr: number): BuildStats => ({ ...s, items: s.items.map((e) => (e.item === item ? { ...e, pr } : e)) });
const groupOf = (s: BuildStats, item: string, prevText?: string) =>
  buildGuide(c, s, 0, "7.41f", { ...defaultOptions, previous: prevText ? readPrevious(prevText) : undefined }, at)
    .itemCategories.find((x) => x.items.includes(item))?.title;

test("an item near the 50% core line doesn't flip back and forth", async () => {
  const before = renderGuide(buildGuide(c, SAMPLE_AXE, 0, "7.41f", undefined, at)); // Blade Mail core at 58%
  assert.equal(await groupOf(SAMPLE_AXE, "item_blade_mail", before), "Mid Game (12-35 min)");
  // Drops to 47%: still core, because it was core and hasn't fallen below 45%.
  assert.equal(await groupOf(withItem(SAMPLE_AXE, "item_blade_mail", 0.47), "item_blade_mail", before), "Mid Game (12-35 min)");
  // Drops to 43%: clearly below the line, so it moves to situational.
  assert.equal(await groupOf(withItem(SAMPLE_AXE, "item_blade_mail", 0.43), "item_blade_mail", before), "Mid Game — Situational");
  // A situational item (Lotus Orb, 20%) rising to 52% isn't promoted until it clears 55%.
  assert.equal(await groupOf(withItem(SAMPLE_AXE, "item_lotus_orb", 0.52), "item_lotus_orb", before), "Mid Game — Situational");
  assert.equal(await groupOf(withItem(SAMPLE_AXE, "item_lotus_orb", 0.56), "item_lotus_orb", before), "Mid Game (12-35 min)");
  // Without an installed guide, the plain 50% line applies.
  assert.equal(await groupOf(withItem(SAMPLE_AXE, "item_lotus_orb", 0.52), "item_lotus_orb"), "Mid Game (12-35 min)");
});

test("skill order and talents keep the installed pick while it is still close", async () => {
  const [a, b] = SAMPLE_AXE.skillOrders;
  const close: BuildStats = { ...SAMPLE_AXE, skillOrders: [{ ...b, pr: 0.4 }, { ...a, pr: 0.37 }] }; // b now slightly ahead
  const before = renderGuide(buildGuide(c, SAMPLE_AXE, 0, "7.41f", undefined, at)); // installed with order a
  const g = buildGuide(c, close, 0, "7.41f", { ...defaultOptions, previous: readPrevious(before) }, at);
  assert.equal(g.abilityOrder.get(2), a.sequence[1], "keeps the installed order");
  const fresh = buildGuide(c, close, 0, "7.41f", undefined, at);
  assert.equal(fresh.abilityOrder.get(2), b.sequence[1], "a new guide takes the most popular order");

  const talents = (x: number, y: number): BuildStats => ({
    ...SAMPLE_AXE,
    talents: SAMPLE_AXE.talents.map((t) => (t.name === "special_bonus_unique_axe_4" ? { ...t, pr: x } : t.name === "special_bonus_strength_15" ? { ...t, pr: y } : t)),
  });
  const kept = buildGuide(c, talents(0.47, 0.53), 0, "7.41f", { ...defaultOptions, previous: readPrevious(before) }, at);
  assert.equal(kept.abilityOrder.get(20), "special_bonus_unique_axe_4", "within 10 points: keep");
  const switched = buildGuide(c, talents(0.4, 0.6), 0, "7.41f", { ...defaultOptions, previous: readPrevious(before) }, at);
  assert.equal(switched.abilityOrder.get(20), "special_bonus_strength_15", "20 points behind: switch");
});

test("only real advice changes count", () => {
  const old = renderGuide(buildGuide(c, SAMPLE_AXE, 0, "7.41f", undefined, at));
  const rebuild = (s: BuildStats, when = at) => renderGuide(buildGuide(c, s, 0, "7.41f", undefined, when));
  assert.equal(adviceDiffers(old, rebuild(SAMPLE_AXE, new Date("2026-10-15T05:00:00Z"))), false, "only the date");
  assert.equal(adviceDiffers(old, rebuild({ ...SAMPLE_AXE, matches: 11000 })), false, "match count");
  assert.equal(adviceDiffers(old, rebuild(withItem(SAMPLE_AXE, "item_phase_boots", 0.93))), false, "96% -> 93% picked");
  assert.equal(adviceDiffers(old, rebuild(withItem(SAMPLE_AXE, "item_phase_boots", 0.88))), true, "96% -> 88% picked");
  assert.equal(adviceDiffers(old, rebuild(withItem(SAMPLE_AXE, "item_lotus_orb", 0.6))), true, "item changes group");
  assert.equal(adviceDiffers(old, old.replace("1200 units", "1100 units")), true, "a game value (patch) always counts");
});

test("install keeps guides whose advice didn't change, and rewrites the rest", async () => {
  const dir = await mkdtemp(join(tmpdir(), "stable-"));
  const g1 = buildGuide(c, SAMPLE_AXE, 0, "7.41f", undefined, at);
  await installGuides([g1], dir, { now: 1_760_000_000 });
  const file = (await readdir(dir))[0];
  const drift = buildGuide(c, withItem(SAMPLE_AXE, "item_phase_boots", 0.94), 0, "7.41f", undefined, new Date("2026-10-15T05:00:00Z"));
  assert.equal((await installGuides([drift], dir, { now: 1_760_086_400 }))[0].status, "unchanged");
  assert.equal((await installGuides([drift], dir, { now: 1_760_086_400, force: true }))[0].status, "updated", "--force-update");
  const real = buildGuide(c, withItem(SAMPLE_AXE, "item_lotus_orb", 0.6), 0, "7.41f", undefined, new Date("2026-10-16T05:00:00Z"));
  assert.equal((await installGuides([real], dir, { now: 1_760_172_800 }))[0].status, "updated");
  assert.match(await readFile(join(dir, file), "utf8"), /Guide and data updated: 16\/10\/2026/);
});

test("build plan minutes count as stat minutes, not as a new guide", () => {
  const g = (min: number) => `"guidedata"\n{\n\t"Overview"\t\t"BUILD PLAN\n- Next: Blink Dagger (about ${min} min): jump in."\n}\n`;
  assert.equal(adviceDiffers(g(19), g(21)), false);
  assert.equal(adviceDiffers(g(19), g(23)), true);
});

test("a new group order counts as a change, even for groups that are otherwise noisy", () => {
  const g = (...titles: string[]) => `"guidedata"\n{\n${titles.map((t) => `\t\t\t"${t}"\n\t\t\t{\n\t\t\t\t"item"\t\t"item_tango"\n\t\t\t}\n`).join("")}}\n`;
  assert.equal(adviceDiffers(g("Losing Lane — Regen & Survival", "Offlane Items — Laning"), g("Offlane Items — Laning", "Losing Lane — Regen & Survival")), true);
  assert.equal(adviceDiffers(g("Losing Lane — Regen & Survival", "Offlane Items — Laning"), g("Losing Lane — Regen & Survival")), false, "a noisy group coming and going alone doesn't");
});
