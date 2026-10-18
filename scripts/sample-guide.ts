// Builds a sample Axe Pos 3 guide without pulling stats, to check the output end to end.
// The numbers are SAMPLE DATA (item lists from the last published Axe guide, made-up pick rates); the guide says so.
//   npm run sample-guide            -> output/sample/axe_sample.build + output/sample/axe_sample.html
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { buildGuide } from "../src/builder.js";
import { Constants } from "../src/constants.js";
import { renderGuide } from "../src/guide.js";
import type { BuildStats } from "../src/stats/types.js";
import { previewHtml } from "../src/preview.js";

const BH = "axe_battle_hunger", CH = "axe_counter_helix", BC = "axe_berserkers_call", CB = "axe_culling_blade";
const item = (name: string, pr: number, winRate: number, avgMinute: number) => ({ item: name, pr, winRate, avgMinute, unit: "hero" as const });

export const SAMPLE_AXE: BuildStats = {
  heroId: 2, position: 3, sources: ["SAMPLE DATA"], bracketLabel: "SAMPLE DATA (not a real stats pull)", windowDays: 8,
  pulledAt: new Date().toISOString(), matches: 9419, winRate: 0.49,
  startingInventory: ["item_ring_of_protection", "item_gauntlets", "item_gauntlets", "item_branches", "item_tango"],
  startingItems: [{ item: "item_gauntlets", pr: 0.6, winRate: 0.5 }],
  items: [
    item("item_magic_wand", 0.62, 0.5, 6),
    item("item_phase_boots", 0.96, 0.49, 7),
    item("item_soul_ring", 0.3, 0.5, 9),
    item("item_blade_mail", 0.58, 0.5, 16),
    item("item_blink", 0.8, 0.51, 17),
    item("item_aghanims_shard", 0.55, 0.52, 21),
    item("item_black_king_bar", 0.5, 0.53, 26),
    item("item_lotus_orb", 0.2, 0.55, 24),
    item("item_ultimate_scepter", 0.25, 0.54, 30),
    item("item_shivas_guard", 0.14, 0.56, 38),
    item("item_assault", 0.1, 0.57, 41),
    item("item_heart", 0.09, 0.55, 43),
    item("item_refresher", 0.05, 0.58, 46),
    // lower pick-rate role items (what an offlaner picks from by matchup)
    item("item_bracer", 0.12, 0.5, 5),
    item("item_helm_of_iron_will", 0.05, 0.5, 8),
    item("item_orb_of_corrosion", 0.04, 0.52, 6),
    item("item_vanguard", 0.12, 0.5, 11),
    item("item_crimson_guard", 0.08, 0.54, 22),
    item("item_pipe", 0.06, 0.55, 24),
    item("item_heavens_halberd", 0.04, 0.56, 27),
    item("item_spirit_vessel", 0.03, 0.53, 20),
    item("item_bfury", 0.005, 0.44, 18),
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
    { tier: 1, kind: "trinket", item: "item_chipped_vest", pr: 0.4, winRate: 0.52 },
    { tier: 1, kind: "trinket", item: "item_polliwog_charm", pr: 0.2, winRate: 0.5 },
    { tier: 1, kind: "enhancement", item: "item_enhancement_brawny", pr: 0.6, winRate: 0.53 },
    { tier: 2, kind: "trinket", item: "item_poor_mans_shield", pr: 0.45, winRate: 0.51 },
    { tier: 2, kind: "enhancement", item: "item_enhancement_tough", pr: 0.5, winRate: 0.52 },
    { tier: 3, kind: "trinket", item: "item_cloak_of_flames", pr: 0.35, winRate: 0.5 },
    { tier: 3, kind: "trinket", item: "item_gunpowder_gauntlets", pr: 0.3, winRate: 0.52 },
    { tier: 4, kind: "trinket", item: "item_conjurers_catalyst", pr: 0.3, winRate: 0.51 },
    { tier: 4, kind: "trinket", item: "item_rattlecage", pr: 0.28, winRate: 0.53 },
    { tier: 5, kind: "trinket", item: "item_dezun_bloodrite", pr: 0.3, winRate: 0.52 },
    { tier: 5, kind: "trinket", item: "item_minotaur_horn", pr: 0.25, winRate: 0.55 },
  ],
  benchmarks: { games: 40, gpm: [470, 540], xpm: [640, 760], lhPerMin: [5.1, 6.3], lh10: [44, 55], lh10Games: 22 },
  neutralPairs: [
    { tier: 1, trinket: "item_chipped_vest", enhancement: "item_enhancement_brawny", pr: 0.31, winRate: 0.54 },
    { tier: 2, trinket: "item_poor_mans_shield", enhancement: "item_enhancement_tough", pr: 0.28, winRate: 0.53, pooled: true },
  ],
  samples: { stratzMatches: 9419, openDotaMatches: 40, parsedMatches: 25 },
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const c = await Constants.load();
  const g = buildGuide(c, SAMPLE_AXE, 0, c.latestPatch());
  const text = renderGuide(g);
  await mkdir("output/sample", { recursive: true });
  await writeFile("output/sample/axe_sample.build", text);
  await writeFile("output/sample/axe_sample.html", previewHtml(c, text, "axe_sample.build"));
  console.log("Wrote output/sample/axe_sample.build and output/sample/axe_sample.html");
  if (g.dropped?.length) console.log(`Overview sections left out (over Steam's limit): ${g.dropped.join(", ")}`);
}
