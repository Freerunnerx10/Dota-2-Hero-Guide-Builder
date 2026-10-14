// Common item options for each position, shown as their own groups ("Offlane Items — Laning", "— Mid Game") and
// used to fill "Super Late & Turbo — Situational". These are role staples a player in that position picks from by
// matchup; the hero's own stats decide the order (items this hero actually buys come first).
// All keys are checked to be shop items by test/notes.test.ts.

export interface RolePool {
  /** Short role name used in category titles, e.g. "Offlane Items — Laning". */
  name: string;
  laning: string[];
  mid: string[];
  late: string[];
}

export const ROLE_ITEMS: Record<number, RolePool> = {
  1: {
    name: "Carry",
    laning: ["item_quelling_blade", "item_magic_wand", "item_wraith_band", "item_bracer", "item_falcon_blade", "item_orb_of_corrosion", "item_mask_of_madness"],
    mid: ["item_bfury", "item_maelstrom", "item_manta", "item_black_king_bar", "item_desolator", "item_sange_and_yasha", "item_echo_sabre", "item_hand_of_midas"],
    late: ["item_butterfly", "item_satanic", "item_skadi", "item_monkey_king_bar", "item_abyssal_blade", "item_silver_edge", "item_greater_crit", "item_disperser"],
  },
  2: {
    name: "Mid",
    laning: ["item_bottle", "item_magic_wand", "item_null_talisman", "item_wraith_band", "item_bracer", "item_infused_raindrop", "item_falcon_blade"],
    mid: ["item_blink", "item_black_king_bar", "item_orchid", "item_cyclone", "item_kaya", "item_witch_blade", "item_maelstrom", "item_hand_of_midas"],
    late: ["item_sheepstick", "item_bloodthorn", "item_octarine_core", "item_refresher", "item_ethereal_blade", "item_skadi", "item_devastator", "item_mage_slayer"],
  },
  3: {
    name: "Offlane",
    laning: ["item_magic_wand", "item_bracer", "item_soul_ring", "item_orb_of_corrosion", "item_helm_of_iron_will", "item_ring_of_health", "item_infused_raindrop"],
    mid: ["item_vanguard", "item_crimson_guard", "item_pipe", "item_blade_mail", "item_blink", "item_black_king_bar", "item_lotus_orb", "item_heavens_halberd", "item_spirit_vessel"],
    late: ["item_shivas_guard", "item_assault", "item_heart", "item_refresher", "item_overwhelming_blink", "item_octarine_core", "item_abyssal_blade", "item_nullifier"],
  },
  4: {
    name: "Soft Support",
    laning: ["item_wind_lace", "item_magic_stick", "item_blood_grenade", "item_orb_of_venom", "item_smoke_of_deceit", "item_ward_observer", "item_ward_sentry", "item_dust"],
    mid: ["item_blink", "item_force_staff", "item_glimmer_cape", "item_spirit_vessel", "item_urn_of_shadows", "item_solar_crest", "item_rod_of_atos", "item_cyclone", "item_aether_lens"],
    late: ["item_sheepstick", "item_aeon_disk", "item_octarine_core", "item_lotus_orb", "item_ethereal_blade", "item_wind_waker", "item_refresher", "item_gungir"],
  },
  5: {
    name: "Hard Support",
    laning: ["item_ward_observer", "item_ward_sentry", "item_dust", "item_smoke_of_deceit", "item_blood_grenade", "item_magic_stick", "item_wind_lace"],
    mid: ["item_arcane_boots", "item_tranquil_boots", "item_glimmer_cape", "item_force_staff", "item_mekansm", "item_holy_locket", "item_pavise", "item_cyclone", "item_gem"],
    late: ["item_guardian_greaves", "item_boots_of_bearing", "item_lotus_orb", "item_aeon_disk", "item_sheepstick", "item_wind_waker", "item_refresher", "item_pipe"],
  },
};

/** Items only melee heroes get full value from. */
export const MELEE_ONLY = new Set(["item_bfury"]);
