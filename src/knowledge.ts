// Curated hero knowledge: "USE IT FOR" notes per ability. Add a hero's abilities here as guides are researched.
// Abilities not listed fall back to a keyword-derived hint (see describe.ts).

export const ABILITY_USE: Record<string, string> = {
  // Abaddon
  abaddon_death_coil:
    "Poke enemies in lane or heal an ally, at the cost of some of your own health. Use it to finish kills or top up a teammate. Do not spam it at low health.",
  abaddon_aphotic_shield:
    "Put it on an ally (or yourself) just before a disable lands: it removes debuffs and absorbs damage, then explodes on nearby enemies. Your best save and your best way to protect a carry.",
  abaddon_frostmourne:
    "Passive curse on attack: slows the target and damages it over time, and lets allies attack it faster. Great for catching runners and for supporting right-click teammates.",
  abaddon_borrowed_time:
    "Turns damage into healing. It triggers on its own when you are low, so you can commit to fights; you can also use it early to survive a focus. Use it to stay in a fight that would kill anyone else.",
  // Alchemist
  alchemist_acid_spray:
    "Area of acid that damages and cuts armor. Your main farming and fighting tool: cast it on waves and camps, and on towers or Roshan to speed up killing.",
  alchemist_unstable_concoction:
    "Brew, then throw it to stun and damage. The longer you hold it, the longer the stun, but if you hold it too long it blows up on you. Use it to lock down a key target or to farm camps.",
  alchemist_corrosive_weaponry:
    "Passive that stacks slow and weakens enemy attack damage as you hit them. Makes your right-click fights safer.",
  alchemist_chemical_rage:
    "Faster attacks, more speed and regeneration. Use it for fast farming and to start fights.",
  // Ancient Apparition
  ancient_apparition_cold_feet:
    "Damage over time that freezes the target if it doesn't walk out. Good for locking down a target in a fight or forcing them to move.",
  ancient_apparition_ice_vortex:
    "Slowing area that also makes enemies take more magic damage. Cast it in fights, over objectives, or to block a path.",
  ancient_apparition_chilling_touch:
    "Autocast attack with extra range, damage and slow. Use it for lane harassment and to clear waves.",
  ancient_apparition_ice_blast:
    "Global ultimate that stops healing and kills low-health targets. Release it to finish off heroes and to stop regeneration and heals in fights.",
  // Anti-Mage
  antimage_mana_break:
    "Passive: your attacks burn mana and deal damage based on it. Strong on heroes who depend on mana; makes farming and trading with casters easy.",
  antimage_blink:
    "Short teleport. Use it to farm between camps quickly, to escape, and to jump on a target at the start of a fight.",
  antimage_counterspell:
    "Passive magic resistance, and an active that reflects targeted spells. Press it in time to block a disable such as Hex, or to bounce a damage spell back.",
  antimage_mana_void:
    "Ultimate: damage based on missing mana, with a small stun. Use it on a target that has used lots of mana, or on a group to finish a fight.",
  // Arc Warden
  arc_warden_flux:
    "Damage and slow on a lone enemy. Use it to win lane trades and to slow a target while you chase.",
  arc_warden_magnetic_field:
    "Area that grants attack speed and protects allies from physical attacks. Use it to defend a tower or push a building.",
  arc_warden_spark_wraith:
    "Delayed area damage that homes in on enemies. Cast it ahead of a target's path to harass, or on creep camps to farm.",
  arc_warden_tempest_double:
    "Creates a copy of you with your items. Use it to farm two places at once, to push, and to fight in team fights with double the damage.",
  // Axe
  axe_berserkers_call:
    "Taunts nearby enemies and gives you armor. Your initiation: blink in and cast it so enemies must attack you, which sets up your team to fight.",
  axe_battle_hunger:
    "Damage over time and slow until the target kills a unit. Use it to harass in lane, to slow a runner, or to farm creeps.",
  axe_counter_helix:
    "Passive spin that damages nearby enemies when you are attacked. Fights near you are very costly for the enemy, and it also clears creep waves while you farm.",
  axe_culling_blade:
    "Instant kill on low-health enemies; kills reset its cooldown and speed up allies. Use it to finish heroes in a fight and then jump to the next one.",
  // Sven
  sven_storm_bolt:
    "Your only reliable disable. Stun the key target to start a fight, catch someone running, or finish a kill. Strong for ganks; too mana-hungry to farm with early.",
  sven_great_cleave:
    "Passive splash damage. Your main farming tool: hit the middle creep of a wave or camp to damage all of them. In fights it hits every hero around your target.",
  sven_warcry:
    "Armor and move speed for you and nearby allies. Cast it before you jump in to survive burst, to chase someone down, or to escape and run away.",
  sven_gods_strength:
    "Big damage boost. Pop it when a fight starts, to take Roshan, or to take down towers quickly. Pair it with Black King Bar so you can attack without being disabled.",
};

// Neutral item use-cases, keyed by internal item name.
export const NEUTRAL_USE: Record<string, string> = {
  item_possessed_mask: "Early sustain for farming lanes and jungle; strong on right-click carries.",
  item_weighted_dice: "Gold and mana gambling for supports or low-farm heroes; weak if you need power now.",
  item_defiant_shell: "Spell-block/armor tank. Good to survive lanes and early fights vs physical damage.",
  item_pogo_stick: "Escape/mobility tool; lets you dodge disables or close distance.",
  item_serrated_shiv: "Pierces and slows via attacks; helps carries catch runners and burst targets.",
  item_gunpowder_gauntlets: "Extra damage on attack and splash; good for farming and cleaving into waves.",
  item_giant_maul: "Big attack-damage steroid for right-click carries to burst targets down.",
  item_flayers_bota: "Mobility/speed boots effect; helps chase and rotate faster.",
  item_desolator_2: "Armor reduction and damage; speeds up killing towers and tanky heroes.",
  item_divine_regalia: "Late-game stats and survivability; a strong pick when you have a full inventory.",
};

// Why a core item matters, for items that don't have a "buy vs" line in situational.ts.
export const CORE_WHY: Record<string, string> = {
  item_quelling_blade: "Last-hit creeps more reliably in lane and cut trees; also lets you jungle early.",
  item_tango: "Regen while laning or farming; heals more if you eat a tree when you're hurt.",
  item_branches: "Cheap stats and a plantable tree; 2 Iron Branches upgrade a Magic Stick into a Magic Wand.",
  item_magic_stick: "Burst heal in fights; gets charges as enemies cast spells. Becomes a Magic Wand.",
  item_faerie_fire: "Emergency heal when you're low in lane, e.g. after a gank or harass.",
  item_black_king_bar: "Core: spell immunity so you stay in fights and keep hitting. Use it to avoid being locked down.",
  item_power_treads: "Standard boots for right-click carries: attack speed and move speed, with attribute switching.",
  item_lifesteal: "Sustain from attacks: lets you farm and trade without going back.",
  item_mask_of_madness: "Short burst of attack speed and move speed for early fights and chasing.",
  item_echo_sabre: "Double hit and slow: bursts targets and catches runners.",
  item_blink: "Mobility to jump into the enemy team; the core engage item.",
  item_lesser_crit: "Critical hits for burst damage on tanks and towers.",
  item_greater_crit: "Stronger critical hits; takes down big targets and Roshan quickly.",
  item_harpoon: "Pull-in and damage tool; helps stick to slippery targets.",
};
