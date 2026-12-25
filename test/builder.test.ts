import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { buildGuide, footerLine } from "../src/builder.js";
import { Constants } from "../src/constants.js";
import { renderGuide } from "../src/guide.js";
import { readGuide } from "../src/install.js";
import type { BuildStats } from "../src/stats/types.js";

const c = await Constants.load();
const BH = "axe_battle_hunger", CH = "axe_counter_helix", BC = "axe_berserkers_call", CB = "axe_culling_blade";

/** The numbers on the published Axe Pos 3 guide (output/guides/axe_1600002300.build). */
const axe: BuildStats = {
  heroId: 2, position: 3, sources: ["STRATZ", "OpenDota"], bracketLabel: "Divine/Immortal", windowDays: 8,
  pulledAt: "2026-10-14T05:00:00Z", matches: 9419, winRate: 0.49,
  startingInventory: ["item_ring_of_protection", "item_gauntlets", "item_gauntlets", "item_branches", "item_tango"],
  startingItems: [{ item: "item_gauntlets", pr: 0.03, winRate: 0.5 }],
  items: [
    { item: "item_magic_wand", pr: 0.62, winRate: 0.5, avgMinute: 6, unit: "hero" },
    { item: "item_phase_boots", pr: 0.96, winRate: 0.49, avgMinute: 7, unit: "hero" },
    { item: "item_blade_mail", pr: 0.58, winRate: 0.5, avgMinute: 16, unit: "hero" },
    { item: "item_blink", pr: 0.8, winRate: 0.51, avgMinute: 17, unit: "hero" },
    { item: "item_lotus_orb", pr: 0.2, winRate: 0.55, avgMinute: 24, unit: "hero" },
  ],
  skillOrders: [
    { sequence: [BH, CH, CH, BC, CH, CB, CH, BC, BC, BC, CB, BH, BH, BH, CB], pr: 0.8, winRate: 0.49 },
    { sequence: [BH, CH, BC, CH, CH, CB, CH, BC, BC, BC], pr: 0.07, winRate: 0.52 },
  ],
  talents: [
    { name: "special_bonus_unique_axe_8", level: 10, pr: 0.84, winRate: 0.49 },
    { name: "special_bonus_unique_axe_culling_blade_speed_duration", level: 10, pr: 0.16, winRate: 0.48 },
    { name: "special_bonus_unique_axe", level: 15, pr: 0.82, winRate: 0.53 },
    { name: "special_bonus_unique_axe_7", level: 15, pr: 0.18, winRate: 0.46 },
    { name: "special_bonus_unique_axe_4", level: 20, pr: 0.58, winRate: 0.58 },
    { name: "special_bonus_strength_15", level: 20, pr: 0.42, winRate: 0.59 },
    { name: "special_bonus_unique_axe_2", level: 25, pr: 0.81, winRate: 0.62 },
    { name: "special_bonus_unique_axe_5", level: 25, pr: 0.19, winRate: 0.7 },
  ],
  neutrals: [
    { tier: 1, kind: "trinket", item: "item_chipped_vest", pr: 0.4, winRate: 0.52, games: 40 },
    { tier: 1, kind: "enhancement", item: "item_enhancement_mystical", pr: 0.7, winRate: 0.5 }, // not offered to strength heroes
    { tier: 1, kind: "enhancement", item: "item_enhancement_brawny", pr: 0.6, winRate: 0.53, games: 12 },
  ],
  samples: { stratzMatches: 9419, openDotaMatches: 40, parsedMatches: 25 },
};

test("Axe overview keeps the published skill order and talent lines", async () => {
  const published = readGuide("axe.build", await readFile("output/guides/axe_1600002300.build", "utf8"))!;
  const g = buildGuide(c, axe, 0, "7.41f", undefined, new Date("2026-10-14T05:12:00Z"));
  const lines = g.overview.split("\n");
  const want = published.text.split("\n");
  // The skill line is laid out on 7.40's skill levels (1-14, then 18), so it differs from the older published guide.
  assert.ok(lines.includes("1. Battle Hunger | 2. Counter Helix | 3. Counter Helix | 4. Berserker's Call | 5. Counter Helix | 6. Culling Blade | 7. Counter Helix | 8. Berserker's Call | 9. Berserker's Call | 10. Berserker's Call | 11. Battle Hunger | 12. Culling Blade | 13. Battle Hunger | 14. Battle Hunger | 18. Culling Blade"));
  for (const prefix of ["ALTERNATIVE ORDER", "Level 10:", "Level 15:", "Level 20:", "Level 25:"]) {
    const a = lines.find((l) => l.startsWith(prefix));
    const b = want.find((l) => l.startsWith(prefix));
    // Talent values come from the current game files and change with patches (7.42: +85 -> +70 AoE).
    const values = (l?: string) => l?.replace(/^(Level \d+: )[+-]?\d+/, "$1N");
    assert.equal(values(a), values(b), prefix);
  }
  assert.equal(g.title, published.title);
  assert.equal(lines.at(-1), "Guide and data updated: 14/10/2026 05:12 UTC");
  assert.ok(g.overview.includes("SOURCE: STRATZ (items, talents) and OpenDota (skill order, neutral items) — most played build in Divine/Immortal pubs, last 8 days. 9419 matches · 49% win rate."));
  assert.ok(g.overview.includes("YOUR JOB (Pos 3 Offlane)"));
  assert.ok(g.overview.includes("PLAYSTYLE\n- Berserker's Call forces nearby enemies"));
  assert.ok(g.overview.includes("- Berserker's Call (big disable): Black King Bar"));
  // Brawny's win rate comes from 12 games, under MIN_WR_GAMES, so only its pick rate is shown.
  assert.ok(g.overview.includes("Tier 1 (0:00): Chipped Vest (40%, 52% WR) + Brawny (60%)"), "only enhancements Axe can get");
});

test("item groups, talents in the ability order, and tooltips", () => {
  const g = buildGuide(c, axe, 0, "7.41f");
  const cats = Object.fromEntries(g.itemCategories.map((x) => [x.title, x.items]));
  assert.deepEqual(cats["Early Game (0-12 min)"], ["item_boots", "item_magic_wand", "item_phase_boots"], "Boots of Speed listed first: it is the first step to core Phase Boots");
  assert.match(g.itemTooltips.get("item_boots")!, /^BUILD STEP · buy it first.*then upgrade it into Phase Boots/);
  assert.deepEqual(cats["Mid Game (12-35 min)"], ["item_blade_mail", "item_blink"]);
  assert.deepEqual(cats["Mid Game — Situational"].slice(0, 2), ["item_pers", "item_lotus_orb"], "the hero's own picks first (Perseverance listed as the step to Lotus Orb), then the role's");
  assert.match(g.itemTooltips.get("item_pers")!, /^BUILD STEP · buy it on the way to Lotus Orb/);
  assert.ok(cats["Neutral Tier 1 — Enchantment"]?.includes("item_enhancement_brawny"));
  assert.equal(g.abilityOrder.get(27), "special_bonus_unique_axe_8", "level 10 talent at key 27 (7.40 layout)");
  assert.ok(!g.abilityOrder.get(10)?.startsWith("special_bonus"), "level 10 is a skill point");
  assert.equal(g.abilityOrder.get(30), "special_bonus_unique_axe_2");
  assert.ok(g.itemTooltips.get("item_blink")!.includes("ON AXE"), "hero item note");
  assert.ok(g.itemTooltips.get("item_lotus_orb")!.includes("GOOD AGAINST"), "counter section");
});

test("Lone Druid gets Spirit Bear groups", () => {
  const ld: BuildStats = { ...axe, heroId: 80, position: 1, talents: [], neutrals: [], skillOrders: [],
    items: [
      { item: "item_phase_boots", pr: 0.9, winRate: 0.5, avgMinute: 5, unit: "hero" },
      { item: "item_maelstrom", pr: 0.7, winRate: 0.52, avgMinute: 13, unit: "spirit_bear" },
      { item: "item_basher", pr: 0.3, winRate: 0.55, unit: "spirit_bear" },
    ] };
  const g = buildGuide(c, ld, 0, "7.41f");
  const cats = Object.fromEntries(g.itemCategories.map((x) => [x.title, x.items]));
  // Each phase: the bear's group, then Lone Druid's. Items with no purchase time go in "Spirit Bear — Situational (any time)".
  assert.deepEqual(cats["Spirit Bear — Mid Game (12-35 min)"], ["item_maelstrom"]);
  assert.deepEqual(cats["Lone Druid — Early Game (0-12 min)"], ["item_boots", "item_phase_boots"]);
  assert.deepEqual(cats["Spirit Bear — Situational (any time)"], ["item_basher"]);
  const titles = g.itemCategories.map((x) => x.title);
  assert.ok(titles.indexOf("Lone Druid — Early Game (0-12 min)") < titles.indexOf("Spirit Bear — Mid Game (12-35 min)"));
  assert.ok(g.overview.includes("Not enough recent games to call a skill order yet."));
});

test("rendered guide reads back as the same hero and position", () => {
  const g = buildGuide(c, axe, 0, "7.41f");
  const back = readGuide("x", renderGuide(g))!;
  assert.equal(back.hero, "axe");
  assert.equal(back.position, 3);
});

test("footer uses UK date order", () => {
  assert.equal(footerLine(new Date("2026-03-04T09:05:00Z")), "Guide and data updated: 04/03/2026 09:05 UTC");
});

test("skill and item tooltips show what they counter and what counters them", () => {
  const g = buildGuide(c, axe, 0, "7.41f");
  const call = g.abilityTooltips.get(BC)!;
  assert.match(call, /COUNTERED BY\n- Black King Bar: /);
  assert.match(call, /- Heroes: .*Ursa \(Enrage\)/);
  const helix = g.abilityTooltips.get(CH)!;
  assert.match(helix, /COUNTERS\n- Illusions: .*Phantom Lancer/);
  assert.match(helix, /COUNTERED BY\n- Silver Edge: /);
  const blink = g.itemTooltips.get("item_blink")!;
  assert.match(blink, /COUNTERED BY\n- Items: Rod of Atos, Scythe of Vyse, Abyssal Blade\n- Heroes: /);
  const lotus = g.itemTooltips.get("item_lotus_orb")!;
  assert.match(lotus, /GOOD AGAINST/);
  assert.match(lotus, /COUNTERED BY/);
});

test("every shop item, neutral trinket and enhancement gets a COUNTERED BY section", async () => {
  const { itemCounteredBy } = await import("../src/builder.js");
  const neut = c.neutrals.flatMap((t) => [...t.trinkets, ...Object.values(t.enhancements).flatMap((p) => Object.keys(p))]);
  const all = [...new Set([...Object.entries(c.game!.items).filter(([, m]) => m.source === "shop" && !m.obsolete).map(([k]) => k), ...neut])];
  const plain = all.filter((i) => /No direct counter\.$/.test(itemCounteredBy(c, i, "axe")));
  for (const i of all) assert.match(itemCounteredBy(c, i, "axe"), /^COUNTERED BY\n/);
  assert.ok(plain.length < all.length * 0.1, `too many items without a counter: ${plain.join(", ")}`);
  assert.match(itemCounteredBy(c, "item_satanic", "axe"), /- Healing: .*Spirit Vessel/);
  assert.match(itemCounteredBy(c, "item_rod_of_atos", "axe"), /Linken's Sphere/);
});

test("matchups for every hero, from what the skills do", async () => {
  const { matchups } = await import("../src/builder.js");
  const { HERO_TAGS } = await import("../src/counters.js");
  const heroes = Object.keys(HERO_TAGS);
  const all = heroes.map((h) => matchups(c, h));
  assert.equal(all.filter((m) => !m.weak.length).length, 0, "every hero has someone whose skills answer theirs");
  assert.ok(all.filter((m) => m.strong.length).length >= heroes.length - 3, "nearly every hero answers someone");
  assert.match(matchups(c, "zuus").strong.join("\n"), /Riki: your Lightning Bolt answers their Cloak and Dagger/);
  assert.match(matchups(c, "riki").weak.join("\n"), /Slardar: their Corrosive Haze answers your Cloak and Dagger/);
  const g = buildGuide(c, axe, 0, "7.41f");
  assert.match(g.overview, /MATCHUPS[^\n]*\n.*\nStrong against:\n- /);
});

test("overview stays under Steam's 8000-byte description limit by dropping low-priority sections", async () => {
  const { fitOverview, fitTooltip, bytes, titleFits } = await import("../src/limits.js");
  const big = (n: number) => ["x".repeat(n)];
  const r = fitOverview([
    { name: "header", priority: Infinity, lines: ["Title"] },
    { name: "matchups", priority: 2, lines: big(5000) },
    { name: "recent changes", priority: 1, lines: big(3000) },
    { name: "playstyle", priority: 10, lines: big(1000) },
    { name: "footer", priority: Infinity, lines: ["Guide and data updated: 14/10/2026 05:12 UTC"] },
  ]);
  assert.deepEqual(r.dropped, ["recent changes"]);
  assert.ok(bytes(r.text) <= 7800 && r.text.endsWith("UTC"));
  assert.equal(fitTooltip("WHAT IT DOES\nx\n\nGOOD AGAINST\ny\n\nCOUNTERED BY\nz", 30), "WHAT IT DOES\nx\n\nGOOD AGAINST\ny");
  const g = buildGuide(c, axe, 0, "7.41f");
  assert.ok(titleFits(g.title));
  assert.ok(bytes(g.overview) <= 7800);
});

test("role item groups, late situational and super-late situational", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const g = buildGuide(c, SAMPLE_AXE, 0, "7.41f");
  const cats = Object.fromEntries(g.itemCategories.map((x) => [x.title, x.items]));
  assert.deepEqual(cats["Offlane Items — Laning"]?.slice(0, 2), ["item_helm_of_iron_will", "item_orb_of_corrosion"], "items Axe players buy, by pick rate (Bracer is in Losing Lane)");
  const losing = cats["Losing Lane — Regen & Survival"];
  assert.deepEqual(losing, ["item_flask", "item_enchanted_mango", "item_bracer", "item_infused_raindrop"], "Strength offlaner: Bracer, no Clarity; Magic Wand is already core");
  const titles = g.itemCategories.map((x) => x.title);
  assert.ok(titles.indexOf("Losing Lane — Regen & Survival") < titles.findIndex((t) => t.startsWith("Mid Game")), "right after the early game");
  assert.match(g.itemTooltips.get("item_flask")!, /^LOSING LANE · /);
  assert.ok(cats["Mid Game — Situational"]?.includes("item_crimson_guard"), "the role's mid game picks join Mid Game — Situational");
  assert.ok(!titles.some((t) => / Items — Mid Game$/.test(t)));
  // No late item is core here, so the most-bought one leads Late Game and the rest are Late Game — Situational.
  assert.deepEqual(cats["Late Game (35+ min)"], ["item_shivas_guard"], "most-bought late item leads when none is core");
  assert.match(g.itemTooltips.get("item_shivas_guard")!, /^MOST BOUGHT · /);
  assert.deepEqual(cats["Late Game — Situational"]?.slice(0, 1), ["item_assault"], "late items at a lower pick-rate bar");
  assert.ok(cats["Super Late & Turbo"]?.length, "always a Super Late & Turbo group");
  assert.ok(cats["Super Late & Turbo — Situational"]?.length);
  const order = ["Late Game (35+ min)", "Late Game — Situational", "Super Late & Turbo", "Super Late & Turbo — Situational"].map((t) => titles.indexOf(t));
  assert.deepEqual([...order].sort((a, b) => a - b), order, "late groups in order");
  const shown = g.itemCategories.filter((x) => !/Starting|Neutral/.test(x.title)).flatMap((x) => x.items);
  assert.deepEqual(shown.filter((x, i) => shown.indexOf(x) !== i), [], "no item in two groups");
  assert.match(g.itemTooltips.get("item_crimson_guard")!, /^ROLE · Offlane option/);
  const support = buildGuide(c, { ...SAMPLE_AXE, heroId: 26, position: 5 }, 0, "7.41f");
  const laning = support.itemCategories.find((x) => x.title === "Hard Support Items — Laning")?.items ?? [];
  assert.ok(laning.includes("item_ward_observer") && laning.includes("item_ward_sentry"), "both kinds of ward together");
  const lionLosing = support.itemCategories.find((x) => x.title === "Losing Lane — Regen & Survival")?.items ?? [];
  assert.ok(lionLosing.includes("item_null_talisman") && lionLosing.includes("item_clarity"), "Intelligence support: Null Talisman and Clarity");
});

test("role items follow the hero's own stats, then attribute and attack type", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const carry = (heroId: number, extra: { item: string; pr: number }[], matches = 5000) =>
    buildGuide(c, {
      ...SAMPLE_AXE, heroId, position: 1, matches,
      items: [...SAMPLE_AXE.items.filter((e) => e.item !== "item_bfury"), ...extra.map((e) => ({ ...e, winRate: 0.5, avgMinute: 15, unit: "hero" as const }))],
    }, 0, "7.41f").itemCategories.flatMap((x) => x.items);
  // Slark (agi melee): players don't buy Battle Fury, so it isn't offered; Sven players who do, get it.
  assert.ok(!carry(93, []).includes("item_bfury"));
  assert.ok(carry(18, [{ item: "item_bfury", pr: 0.12 }]).includes("item_bfury"));
  assert.ok(!carry(18, [{ item: "item_bfury", pr: 0.01 }]).includes("item_bfury"), "under 2% of games is not an option");
  // Thin stats: Drow (agi, ranged) gets agility picks, never Battle Fury, Echo Sabre, Vanguard or Bracer.
  const thin = buildGuide(c, { ...SAMPLE_AXE, heroId: 6, position: 1, matches: 40, items: [] }, 0, "7.41f").itemCategories.flatMap((x) => x.items);
  for (const no of ["item_bfury", "item_echo_sabre", "item_vanguard", "item_bracer", "item_hand_of_midas"]) assert.ok(!thin.includes(no), no);
  assert.ok(thin.includes("item_wraith_band"));
});

test("guides skip counters for abilities a patch removed", async () => {
  const { abilityCounters, counteredBy, matchups } = await import("../src/builder.js");
  const patched = Object.create(c) as typeof c;
  const orig = c.heroFeed.bind(c);
  patched.heroFeed = (h: string) => {
    const f = orig(h);
    return h === "axe" && f ? { ...f, abilities: f.abilities.filter((a) => a.title !== "Berserker's Call") } : f;
  };
  assert.ok(counteredBy(c, "axe").join("\n").includes("Berserker's Call"));
  assert.ok(!counteredBy(patched, "axe").join("\n").includes("Berserker's Call"));
  assert.ok(!matchups(patched, "axe").strong.join("\n").includes("Berserker's Call"));
  assert.equal(abilityCounters(patched, "axe", "Berserker's Call"), "");
  assert.ok(matchups(c, "axe").strong.join("\n").includes("Berserker's Call"), "the real data is untouched");
});

test("neutral items: one group per tier, the hero's enhancement options, values at each tier", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const { valuesAtLevel } = await import("../src/builder.js");
  const g = buildGuide(c, SAMPLE_AXE, 0, "7.41f");
  const cats = Object.fromEntries(g.itemCategories.map((x) => [x.title, x.items]));
  // Each tier: Best (picked items), Other Items, Enchantment; the first row carries the start time.
  const neutralTitles = Object.keys(cats).filter((t) => t.startsWith("Neutral Tier"));
  for (const [tier, time] of [[1, "0:00"], [2, "15:00"], [3, "30:00"], [4, "50:00"]]) {
    const rows = neutralTitles.filter((t) => t.startsWith(`Neutral Tier ${tier}`));
    assert.ok(rows[0].startsWith(`Neutral Tier ${tier} (${time}) — `), rows[0]);
    assert.equal(rows.at(-1), `Neutral Tier ${tier} — Enchantment`);
  }
  const enchant = (tier: number) => cats[`Neutral Tier ${tier} — Enchantment`];
  // Tier 3 has no enhancement pick data in the sample: Axe (strength) gets his own options, never Mystical.
  assert.ok(enchant(3).includes("item_enhancement_crude"));
  assert.ok(!enchant(3).includes("item_enhancement_mystical"));
  // Tier 4 (the last tier since 7.42): the strength-only enhancement, not the agility one.
  assert.ok(enchant(4).includes("item_enhancement_hulking"));
  assert.ok(!enchant(4).includes("item_enhancement_audacious"));
  assert.match(g.itemTooltips.get("item_enhancement_hulking")!, /WHY\nTier 4: no pick data yet/);
  assert.match(g.overview, /Tier 3 \(30:00\): .*enhancement options: Brawny, Tough, Crude/);
  // Tooltip: the value at the tier shown, not every level at once.
  const brawny = g.itemTooltips.get("item_enhancement_brawny")!;
  assert.match(brawny, /At Tier 1 \(level 1\):\nStats: \+110 Health\n/);
  assert.match(brawny, /later tiers offer stronger versions/);
  assert.equal(valuesAtLevel("Stats: +9 / 12 / 15% Health Restoration, -6 / 9 / 12% Base Attack Time", 2), "Stats: +12% Health Restoration, -9% Base Attack Time");
  assert.equal(valuesAtLevel("Stats: +110 / 150 Health, +0 / 3 Health Regeneration", 1), "Stats: +110 Health");
});

test("item numbers come from the current game files, not OpenDota's copy", async () => {
  const { formatStat } = await import("../src/describe.js");
  assert.equal(formatStat("- {value}% Intelligence", ["-9"]), "-9% Intelligence");
  assert.equal(formatStat("+ {value} Health", ["110", "150"]), "+110 / 150 Health");
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const g = buildGuide(c, { ...SAMPLE_AXE, items: [...SAMPLE_AXE.items] }, 0, "7.41f");
  // Shiva's Guard: 225 damage / -40 attack speed in the 7.41f game files (OpenDota's copy said 260 / -45).
  const shiva = g.itemTooltips.get("item_shivas_guard")!;
  assert.match(shiva, /deals 225 magical damage/);
  assert.match(shiva, /attack speed of all enemies by -40/);
});

test("Invoker: build name, spell recipes, and spells that suit the build", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const { buildName } = await import("../src/invoker.js");
  const Q = "invoker_quas", W = "invoker_wex", E = "invoker_exort", I = "invoker_invoke";
  const qe = [E, Q, E, Q, E, Q, E, Q, E, Q, E, Q, E, Q, I];
  const qw = [Q, W, Q, W, Q, W, Q, W, Q, W, Q, W, Q, W, I];
  assert.equal(buildName(qe), "Quas-Exort");
  assert.equal(buildName(qw), "Quas-Wex");
  const g = buildGuide(c, { ...SAMPLE_AXE, heroId: 74, position: 2, skillOrders: [{ sequence: qe, pr: 0.7, winRate: 0.52 }, { sequence: qw, pr: 0.2, winRate: 0.5 }], talents: [] }, 0, "7.41f");
  assert.match(g.overview, /Build: Quas-Exort \(most skill points go into Exort, then Quas\)\. Other common build: Quas-Wex \(20% of games\)\./);
  assert.match(g.overview, /Best spells for this build: Cold Snap \(Q Q Q\), Ice Wall \(Q Q E\), Sun Strike \(E E E\), Forge Spirit \(E E Q\)\./);
  assert.match(g.abilityTooltips.get(I)!, /SPELLS \(Q = Quas, W = Wex, E = Exort\)\n- Cold Snap: Q Q Q/);
  assert.match(g.abilityTooltips.get(Q)!, /SPELLS USING QUAS\n- Cold Snap \(Q Q Q\)/);
  // Other heroes get no Invoker section.
  assert.ok(!buildGuide(c, SAMPLE_AXE, 0, "7.41f").overview.includes("INVOKER"));
});

test("Lone Druid: Spirit Bear tooltips and overview, from Summon Spirit Bear's own text", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const it = (item: string, pr: number, unit: "hero" | "spirit_bear", m = 15) => ({ item, pr, winRate: 0.52, avgMinute: m, unit });
  const s = { ...SAMPLE_AXE, heroId: 80, position: 1, skillOrders: [], talents: [], items: [
    it("item_magic_wand", 0.6, "hero", 6), it("item_maelstrom", 0.7, "spirit_bear", 14),
    it("item_ultimate_scepter", 0.3, "spirit_bear", 28), it("item_magic_wand", 0.2, "spirit_bear", 9) ] };
  const g = buildGuide(c, s, 0, "7.41f");
  assert.match(g.itemTooltips.get("item_maelstrom")!, /^SPIRIT BEAR · CORE · 70% picked/);
  assert.match(g.itemTooltips.get("item_maelstrom")!, /can't attack while it is more than 1100 away from Lone Druid/);
  assert.match(g.itemTooltips.get("item_ultimate_scepter")!, /its own Aghanim's Scepter and Shard upgrades/);
  // On both: Lone Druid's tooltip, plus the bear's part.
  const wand = g.itemTooltips.get("item_magic_wand")!;
  assert.match(wand, /^CORE · 60% picked/);
  assert.match(wand, /ON THE SPIRIT BEAR\nSituational on the Spirit Bear · 20% picked/);
  assert.match(g.overview, /SPIRIT BEAR\nMost items go on the Spirit Bear[\s\S]*Lone Druid loses 20% of his max health/);
});

test("guide files never contain a double quote or backslash inside a value (Dota hides such guides)", async () => {
  const { esc } = await import("../src/guide.js");
  assert.equal(esc('say "hi" C:\\path'), "say 'hi' C:/path");
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const { buildGuide } = await import("../src/builder.js");
  const { renderGuide } = await import("../src/guide.js");
  const { Constants } = await import("../src/constants.js");
  const c = await Constants.load();
  const text = renderGuide(buildGuide(c, SAMPLE_AXE, 0, c.latestPatch()));
  assert.ok(!text.includes("\\"), "no backslashes anywhere in the file");
  // Every line's quotes must pair up as whole key/value strings (multi-line values open and close once).
  assert.equal((text.match(/"/g) ?? []).length % 2, 0);
});

test("a part of a core item (Magic Stick when Magic Wand is core) is not listed again as an option", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const c = await Constants.load();
  const stats = structuredClone(SAMPLE_AXE);
  stats.items.push({ item: "item_magic_stick", pr: 0.3, winRate: 0.5, avgMinute: 3, unit: "hero" });
  const g = buildGuide(c, stats, 0, c.latestPatch());
  const core = g.itemCategories.filter((x) => /^(Early|Mid|Late) Game \(/.test(x.title)).flatMap((x) => x.items);
  assert.ok(core.includes("item_magic_wand"), "Magic Wand is core in the sample");
  const options = g.itemCategories.filter((x) => /Situational| Items — /.test(x.title)).flatMap((x) => x.items);
  assert.ok(!options.includes("item_magic_stick"));
});

test("MATCHUPS uses win rates when STRATZ has them, with the skill reason where there is one", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const stats = { ...SAMPLE_AXE, matchups: { best: [{ heroId: 32, games: 400, winRate: 0.56, advantage: 4 }], worst: [{ heroId: 104, games: 300, winRate: 0.44, advantage: -5 }] } };
  const g = buildGuide(c, stats, 0, "7.41f");
  assert.match(g.overview, /MATCHUPS \(win rates\)/);
  assert.match(g.overview, /- Riki: 56% WR in 400 matches/);
  assert.match(g.overview, /Weak against:\n- Legion Commander: 44% WR in 300 matches/);
  assert.doesNotMatch(buildGuide(c, SAMPLE_AXE, 0, "7.41f").overview, /MATCHUPS \(win rates\)/, "without the data it falls back to skills");
});

test("starting items stay steady against the installed guide", async () => {
  const { steadyStarting } = await import("../src/builder.js");
  const pr = new Map([["item_tango", 0.9], ["item_branches", 0.9], ["item_magic_stick", 0.41], ["item_circlet", 0.33], ["item_faerie_fire", 0.5]]);
  // Order kept, Circlet stays at 33% though below 40%, Magic Stick at 41% doesn't join, Faerie Fire at 50% does.
  assert.deepEqual(
    steadyStarting(["item_tango", "item_branches", "item_magic_stick", "item_faerie_fire"], ["item_branches", "item_tango", "item_circlet"], pr),
    ["item_branches", "item_tango", "item_circlet", "item_faerie_fire"],
  );
  assert.deepEqual(steadyStarting(["item_tango"], undefined, pr), ["item_tango"], "no installed guide: as computed");
  const cost = (i: string) => ({ item_boots: 500, item_blood_grenade: 50, item_ward_sentry: 50, item_tango: 90, item_branches: 55 })[i] ?? 0;
  const pr2 = new Map([["item_tango", 0.67], ["item_branches", 0.41], ["item_boots", 1], ["item_blood_grenade", 1], ["item_ward_sentry", 0.7]]);
  assert.deepEqual(
    steadyStarting(["item_boots", "item_blood_grenade", "item_ward_sentry"], ["item_blood_grenade", "item_boots", "item_ward_sentry", "item_tango", "item_branches"], pr2, cost),
    ["item_blood_grenade", "item_boots", "item_ward_sentry"],
    "an installed list holding two openings is trimmed to the gold, the new opening first",
  );
});

test("neutral items, matchups and optional groups don't make a guide count as changed on their own", async () => {
  const { adviceDiffers, refreshDue } = await import("../src/stability.js");
  const guide = (neutral: string, sit: string, core: string, rival: string) => `"guidedata"
{
\t"Overview"\t\t"SKILL ORDER
Tier 1 (0:00): ${neutral} (20%, 50% WR)
- ${rival}: 55% WR in 120 matches"
\t"ItemBuild"
\t{
\t\t"Items"
\t\t{
\t\t\t"Early Game (0-12 min)"
\t\t\t{
\t\t\t\t"item"\t\t"${core}"
\t\t\t}
\t\t\t"Mid Game — Situational"
\t\t\t{
\t\t\t\t"item"\t\t"${sit}"
\t\t\t}
\t\t\t"Neutral Tier 1 (0:00)"
\t\t\t{
\t\t\t\t"item"\t\t"${neutral}"
\t\t\t}
\t\t}
\t\t"ItemTooltips"
\t\t{
\t\t\t"${neutral}"\t\t"NEUTRAL · Tier 1 · 20% picked
text"
\t\t\t"${sit}"\t\t"SITUATIONAL · 20% picked
text"
\t\t}
\t}
}`.replace(/\\t/g, "\t");
  const a = guide("item_chipped_vest", "item_sange", "item_phase_boots", "Axe");
  assert.equal(adviceDiffers(a, guide("item_occult_bracelet", "item_yasha", "item_phase_boots", "Lina")), false);
  assert.equal(adviceDiffers(a, guide("item_occult_bracelet", "item_yasha", "item_phase_boots", "Lina"), undefined, true), true, "counted once a week");
  assert.equal(adviceDiffers(a, guide("item_chipped_vest", "item_sange", "item_power_treads", "Axe")), true, "core items count");
  const hex = (d: number) => `"TimeUpdated"\t\t"0x${Math.floor(d / 1000).toString(16).toUpperCase().padStart(16, "0")}"`;
  assert.equal(refreshDue(hex(Date.now() - 2 * 86400e3)), false);
  assert.equal(refreshDue(hex(Date.now() - 8 * 86400e3)), true);
});

test("every talent level gets a talent, even with no pick data", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const stats = structuredClone(SAMPLE_AXE);
  stats.talents = stats.talents.filter((t) => t.level !== 25);
  const g = buildGuide(c, stats, 0, c.latestPatch());
  const t25 = g.abilityOrder.get(30)!;
  assert.ok(t25?.startsWith("special_bonus"), "level 25 still has a talent");
  assert.match(g.abilityTooltips.get(t25)!, /no pick data yet/);
  assert.match(g.overview, /Level 25: .+ \(no pick data yet\)/);
});

test("talent levels a position lacks are borrowed from the hero's busiest other position", async () => {
  const { borrowTalents } = await import("../src/stats/collect.js");
  const t = (name: string, level: number) => ({ name, level, pr: 0.6, winRate: 0.5 });
  const s = (position: number, matches: number, talents: ReturnType<typeof t>[]) => ({ heroId: 74, position, matches, talents }) as any;
  const out = new Map([["74:2", s(2, 7000, [t("a", 10), t("b", 15), t("c", 20)])], ["74:4", s(4, 1200, [t("x", 20), t("y", 25)])], ["74:1", s(1, 50, [t("z", 25)])]]);
  borrowTalents(out);
  const mid = out.get("74:2")!.talents;
  assert.deepEqual(mid.map((x: any) => [x.name, x.fromPosition]), [["a", undefined], ["b", undefined], ["c", undefined], ["y", 4]]);
});

test("MATCHUPS lists the heroes this hero wins most with", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const stats = structuredClone(SAMPLE_AXE);
  stats.matchups = { best: [{ heroId: 1, games: 300, winRate: 0.56, advantage: 2 }], worst: [], allies: [{ heroId: 5, games: 250, winRate: 0.58, advantage: 3 }] };
  const g = buildGuide(c, stats, 0, c.latestPatch());
  assert.match(g.overview, /Good with \(on your team\):\n- Crystal Maiden: 58% WR in 250 matches together/);
});

test("item groups in play order, one Blink upgrade, parts of shown items dropped, and a build plan", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const { groupRank } = await import("../src/builder.js");
  const it = (item: string, pr: number, avgMinute: number) => ({ item, pr, winRate: 0.5, avgMinute, unit: "hero" as const });
  const stats = { ...SAMPLE_AXE, items: [...SAMPLE_AXE.items, it("item_soul_booster", 0.3, 26), it("item_octarine_core", 0.25, 30), it("item_overwhelming_blink", 0.03, 45), it("item_swift_blink", 0.012, 47), it("item_ultimate_scepter_2", 0.004, 50)] };
  const g = buildGuide(c, stats, 0, "7.41f");
  const titles = g.itemCategories.map((x) => x.title);
  const ranks = titles.map(groupRank);
  assert.deepEqual(ranks, [...ranks].sort((a, b) => a - b), `groups out of order: ${titles.join(" | ")}`);
  const at = (re: RegExp) => titles.findIndex((t) => re.test(t));
  assert.ok(at(/ Items — Laning$/) < at(/^Losing Lane/) && at(/^Losing Lane/) < at(/^Early Game \(/), "lane groups sit together before the core");
  const items = g.itemCategories.flatMap((x) => x.items);
  assert.ok(items.includes("item_octarine_core"));
  assert.equal(items.indexOf("item_soul_booster"), items.indexOf("item_octarine_core") - 1, "Soul Booster listed once, straight before Octarine Core");
  assert.match(g.itemTooltips.get("item_soul_booster")!, /^BUILD STEP · buy it on the way to Octarine Core/);
  const superLate = g.itemCategories.find((x) => x.title === "Super Late & Turbo")!.items;
  assert.deepEqual(superLate.filter((i) => /_blink$/.test(i) && i !== "item_blink"), ["item_overwhelming_blink"], "one Blink upgrade, the most bought");
  assert.ok(!superLate.includes("item_moon_shard"), "Moon Shard isn't bought by this hero's players");
  assert.match(g.overview, /BUILD PLAN[^\n]*\n- In lane: [^\n]+\n- Next: Blade Mail \(about \d+ min\): [^\n]+\n- Then: Blink Dagger/);
  assert.match(g.overview, /Aghanim's Shard \(about \d+ min\): Berserker's Call applies/, "no repeated ability name");
});

test("7.42 neutral pools: every item and enchantment of the tier, most picked first", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const tier1 = c.neutrals.find((t) => t.tier === 1)!;
  assert.ok(tier1.pools?.length, "neutrals.json has the trinket pools");
  const [a, b] = tier1.pools![0];
  const other = tier1.pools![1][0];
  const neutrals = [
    { tier: 1, kind: "trinket" as const, item: a, pr: 0.4, winRate: 0.5 },
    { tier: 1, kind: "trinket" as const, item: b, pr: 0.35, winRate: 0.5 },
    { tier: 1, kind: "trinket" as const, item: other, pr: 0.1, winRate: 0.5 },
  ];
  const g = buildGuide(c, { ...SAMPLE_AXE, neutrals, neutralPairs: [] }, 0, "7.41f");
  const t1 = g.itemCategories.filter((x) => x.title.startsWith("Neutral Tier 1")).flatMap((x) => x.items);
  const best = g.itemCategories.find((x) => x.title === "Neutral Tier 1 (0:00) — Best")!.items;
  assert.deepEqual(best, [a, b, other], "Best: the picked items, most picked first (at most 4)");
  const trinkets = t1.filter((i) => !i.startsWith("item_enhancement_"));
  assert.deepEqual(trinkets.slice(0, 3), [a, b, other], "picked items first, most picked first");
  assert.equal(trinkets.length, tier1.trinkets.filter((i) => c.item(i)).length, "then every other item of the tier");
  const enh = t1.filter((i) => i.startsWith("item_enhancement_"));
  assert.ok(enh.length >= 2, "every enchantment the hero can pick at the tier");
  assert.ok(t1.indexOf(enh[0]) > t1.indexOf(trinkets.at(-1)!), "enchantments after the items");
  assert.match(g.itemTooltips.get(a)!, /OFFERED\nThe game offers one random item from each of the 4 item groups/);
});

test("skill orders the game can't follow are repaired, and stale talents are never picked", async () => {
  const { repairOrder } = await import("../src/builder.js");
  const { skillOrderProblems } = await import("../src/data-checks.js");
  const levels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18];
  // Io Pos 2 on 29/11/2026: the ultimate skipped at 12, so Tether got a fifth point (here at 14).
  const seq = ["s", "t", "s", "o", "s", "r", "s", "o", "o", "o", "t", "t", "t", "t", "r"].map((x) => ({ s: "wisp_spirits", t: "wisp_tether", o: "wisp_overcharge", r: "wisp_relocate" })[x]!);
  const g = { hero: "wisp", abilityOrder: new Map(levels.map((l, i) => [l, seq[i]])) } as unknown as Parameters<typeof repairOrder>[0];
  const text = () => `"Hero" "wisp"\n"AbilityOrder"\n{\n${[...g.abilityOrder].map(([l, a]) => `"${l}" "${a}"`).join("\n")}\n}`;
  assert.match(skillOrderProblems(text()).join(), /level 14: wisp_tether can't be at level 5/);
  repairOrder(g, "wisp_relocate", ["wisp_spirits", "wisp_overcharge", "wisp_tether"]);
  assert.deepEqual(skillOrderProblems(text()), []);
  assert.equal(g.abilityOrder.get(14), "wisp_relocate");
  // A talent the hero doesn't have at that level (replaced by a patch) is reported.
  assert.match(skillOrderProblems(`"Hero" "axe"\n"AbilityOrder"\n{\n"10" "special_bonus_hp_150"\n}`, { axe: [{ name: "special_bonus_hp_175", level: 10 }] }).join(), /isn't a level 10 talent/);
  // 7.40 layout: talent tiers at keys 27-30.
  assert.deepEqual(skillOrderProblems(`"Hero" "axe"\n"AbilityOrder"\n{\n"27" "special_bonus_hp_175"\n}`, { axe: [{ name: "special_bonus_hp_175", level: 10 }] }), []);
  // Carried-over stats with an old talent: the guide picks a current one.
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const real = c.talents("axe").filter((t) => t.level === 10);
  const stale = buildGuide(c, { ...SAMPLE_AXE, talents: [{ name: "special_bonus_hp_150", level: 10, pr: 0.9, winRate: 0.5 }, { name: real[1].name, level: 10, pr: 0.1, winRate: 0.5 }] }, 0, "7.41f");
  assert.equal(stale.abilityOrder.get(27), real[1].name);
});

test("Aghanim's Blessing only where players buy it or Scepter is common, and never without Scepter", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const it = (item: string, pr: number, avgMinute: number) => ({ item, pr, winRate: 0.5, avgMinute, unit: "hero" as const });
  const without = (s: string) => SAMPLE_AXE.items.filter((x) => x.item !== s);
  const all = (stats: typeof SAMPLE_AXE) => buildGuide(c, stats, 0, "7.41f").itemCategories.flatMap((x) => x.items);
  // Rarely bought, Scepter uncommon: no Blessing.
  const rare = all({ ...SAMPLE_AXE, items: [...without("item_ultimate_scepter"), it("item_ultimate_scepter", 0.08, 30), it("item_ultimate_scepter_2", 0.004, 50)] });
  assert.ok(!rare.includes("item_ultimate_scepter_2"));
  // Scepter a common buy: Blessing listed as its upgrade.
  const common = buildGuide(c, { ...SAMPLE_AXE, items: [...without("item_ultimate_scepter"), it("item_ultimate_scepter", 0.35, 25)] }, 0, "7.41f");
  assert.ok(common.itemCategories.flatMap((x) => x.items).includes("item_ultimate_scepter_2"));
  assert.match(common.itemTooltips.get("item_ultimate_scepter_2")!, /upgrade of Aghanim's Scepter/);
  // Blessing bought but Scepter shown nowhere (e.g. too rare): Blessing left out.
  const orphan = all({ ...SAMPLE_AXE, items: [...without("item_ultimate_scepter"), it("item_ultimate_scepter_2", 0.02, 50)] });
  assert.ok(!orphan.includes("item_ultimate_scepter_2"));
});

test("every level up to 22 has a skill point: the Attribute Bonus takes the ones abilities can't", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const g = buildGuide(c, SAMPLE_AXE, 0, "7.41f");
  for (let level = 1; level <= 22; level++) assert.ok(g.abilityOrder.get(level), `level ${level} has a skill point`);
  assert.equal(g.abilityOrder.get(15), "special_bonus_attributes");
  assert.equal([...g.abilityOrder.values()].filter((a) => a === "special_bonus_attributes").length, 7);
  assert.ok(g.abilityOrder.get(18) && g.abilityOrder.get(18) !== "special_bonus_attributes", "ultimate at 18");
});

test("the overview explains the hero's innate, from the game text", async () => {
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const g = buildGuide(c, SAMPLE_AXE, 0, "7.41f");
  const innate = c.heroFeed("axe")?.abilities.find((a) => a.innate);
  if (innate) assert.match(g.overview, new RegExp(`INNATE[^\\n]*\\n- ${innate.title}: `));
});
