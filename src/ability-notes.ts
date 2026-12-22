// Per-ability guidance, checked against the current game text and Fandom notes (see knowledge/abilities/*.md).
// use = what to use it for; notes = interactions worth knowing. These override ABILITY_USE in knowledge.ts.

export interface AbilityDetail {
  use: string;
  notes?: string[];
}

export const ABILITY_DETAILS: Record<string, AbilityDetail> = {
  // ===== Abaddon =====
  abaddon_death_coil: {
    use: "Damage and slow an enemy, or heal an ally and speed them up, paid for with your own health. Poke in lane, top up a teammate in a fight, or finish a kill.",
    notes: [
      "The health cost can never kill you.",
      "The cost comes out of Aphotic Shield and other barriers before your health.",
      "Aghanim's Scepter: Mist Coil hits every unit around the target, and you attack each enemy it hits, which can apply Curse of Avernus.",
    ],
  },
  abaddon_aphotic_shield: {
    use: "Put it on an ally (double-tap to self-cast) just before a stun or burst lands. It strips debuffs, absorbs damage, then explodes on nearby enemies.",
    notes: [
      "Strong dispel on cast, so it removes most stuns and debuffs.",
      "The barrier absorbs all damage types; the explosion always deals its full damage, whether the shield breaks or times out.",
      "Recasting on the same unit breaks the old shield (it explodes) and applies a new one.",
      "While Borrowed Time is active the shield does not absorb damage, so you can heal.",
    ],
  },
  abaddon_frostmourne: {
    use: "Curse of Avernus: after several hits on the same target it slows it, damages it over time and gives allies attack speed against it. Great for teams that right-click.",
    notes: ["Hits on the same target build the curse; the hit counter is refreshed by each hit.", "Allies get the attack speed only when they hit the cursed target. You get it as soon as the curse lands."],
  },
  abaddon_borrowed_time: {
    use: "Turns all damage into healing for a few seconds. It triggers on its own when you fall under the health threshold, so you can dive in and stay in the fight.",
    notes: [
      "Strong dispel on cast. Manual cast works while stunned but not while silenced or hexed.",
      "Break stops it from triggering on its own, and instant kills (Culling Blade, Ice Blast) still kill you.",
      "Aphotic Shield absorbs nothing while it is active.",
    ],
  },
  // ===== Alchemist =====
  alchemist_acid_spray: {
    use: "Area of acid that damages and cuts armor. Your main farming and fighting tool: cast it on waves and camps, and on towers or Roshan to speed up kills.",
    notes: ["Armor reduction only applies while enemies stand in the spray."],
  },
  alchemist_unstable_concoction: {
    use: "Brew, then throw it to stun and damage. The longer you brew, the longer the stun and the bigger the damage. Use it to lock down a key target or to farm camps.",
    notes: [
      "You move faster while brewing, and the brew timer above your head is visible to enemies.",
      "Throw it before the timer ends or it blows up on you; you can deny yourself with it.",
      "Each second of brewing also adds a Corrosive Weaponry stack on the target.",
    ],
  },
  alchemist_corrosive_weaponry: {
    use: "Passive that stacks a slow and a base attack damage reduction on enemies you hit. Makes your right-click fights safer.",
    notes: ["Each attack adds 2 stacks.", "It does not affect buildings or Roshan."],
  },
  alchemist_chemical_rage: {
    use: "Faster attacks, more speed and regeneration. Use it for fast farming and to start fights.",
    notes: ["It has a 0.35s transformation time that can dodge projectiles and stuns.", "It applies a basic dispel."],
  },
  // ===== Ancient Apparition =====
  ancient_apparition_cold_feet: {
    use: "Damage over time that freezes the target if it stays put. Use it on targets that cannot leave: rooted, stunned or in a fight.",
    notes: ["The stun only lands if the target stays within range of where it was hit.", "Recasting on a target that already has it does nothing."],
  },
  ancient_apparition_ice_vortex: {
    use: "Slowing area that also makes enemies take more magic damage. Cast it in fights, over objectives or to block a path.",
    notes: ["Overlapping vortexes do not stack; a unit only gets one.", "The magic damage boost stacks multiplicatively with other magic resistance reductions."],
  },
  ancient_apparition_chilling_touch: {
    use: "Autocast attack with extra range, damage and slow. Use it for lane harassment and to clear waves.",
    notes: ["The bonus damage is spell damage, so spell amplification and spell lifesteal apply."],
  },
  ancient_apparition_ice_blast: {
    use: "Global ultimate that stops healing and kills low-health targets. Release it to finish heroes and to stop regeneration and heals in fights.",
    notes: [
      "The tracer's explosion grows the longer it travels (up to a cap), so wait before releasing it for a bigger area.",
      "Affected heroes cannot heal or regenerate and shatter if they die while it is on them.",
      "Release can be cast while silenced.",
    ],
  },
  // ===== Anti-Mage =====
  antimage_mana_break: {
    use: "Passive: your attacks burn mana and deal damage based on it. Strong on heroes who rely on mana; makes farming and trading with casters easy.",
    notes: ["Illusions burn only 25% of the mana."],
  },
  antimage_blink: {
    use: "Short teleport. Use it to farm between camps quickly, escape, and jump on a target at the start of a fight.",
    notes: ["Blink dodges projectiles.", "Targeting a point closer than the max range blinks you only that distance."],
  },
  antimage_counterspell: {
    use: "Passive magic resistance and an active that reflects targeted spells. Press it in time to block a disable such as Hex, or bounce a damage spell back.",
    notes: ["Break disables the passive magic resistance.", "While active it reflects any number of targeted spells.", "Shard: each reflected spell creates an illusion of you."],
  },
  antimage_persectur: {
    use: "Passive slow on enemies who are low on mana. With Mana Break, it makes it very hard for casters to escape.",
    notes: ["Illusions apply the full slow."],
  },
  antimage_mana_void: {
    use: "Ultimate: damage based on missing mana, with a small stun. Use it on a target that has used lots of mana, or on a group to finish a fight.",
    notes: ["Damage is based on the main target's missing mana but hits every enemy in the area, so pick the target with the least mana in the group."],
  },
  // ===== Arc Warden =====
  arc_warden_flux: {
    use: "Damage and slow on a lone enemy. Use it to win lane trades and to slow a target while you chase.",
    notes: ["The damage does not apply if another enemy is near the target."],
  },
  arc_warden_magnetic_field: {
    use: "Area that grants attack speed and protects allies from attacks coming from outside it. Use it to defend a tower, push a building, or hold ground.",
    notes: ["It also pulls runes toward its center.", "Shard: gives magic resistance and applies a slow."],
  },
  arc_warden_spark_wraith: {
    use: "Delayed area damage that homes in on the nearest enemy. Cast it ahead of a target's path to harass, ward a spot, or farm a camp.",
    notes: ["It cannot be disjointed and hits invisible units."],
  },
  arc_warden_tempest_double: {
    use: "Creates a copy of you with your items. Use it to farm two places at once, to push, and to fight with double the damage.",
    notes: [
      "The Double can use your items and spells, except Refresher Orb and most consumables.",
      "It is a clone, so enemy abilities treat it as a hero.",
      "The first cast summons it; later casts heal or revive it.",
    ],
  },
  // ===== Axe =====
  axe_berserkers_call: {
    use: "Taunts nearby enemies and gives you armor. Your initiation: blink in and cast it so enemies must attack you, which sets up your team.",
  },
  axe_battle_hunger: {
    use: "Damage over time and slow until the target kills a unit. Use it to harass in lane, slow a runner or farm creeps.",
    notes: ["The target is only slowed while it faces away from you.", "Destroying a building also removes it."],
  },
  axe_counter_helix: {
    use: "Passive spin that damages nearby enemies when you are attacked. Fights near you are costly for the enemy, and it also clears creep waves while you farm.",
    notes: ["It triggers after a set number of hits, and deals Pure damage."],
  },
  axe_culling_blade: {
    use: "Instant kill on low-health enemies; kills reset its cooldown and speed up allies. Use it to finish heroes and then jump to the next.",
    notes: ["Saves like Shallow Grave do not stop it.", "Killing a hero resets the cooldown and gives nearby allies speed and armor."],
  },
  // ===== Bane =====
  bane_brain_sap: {
    use: "Damage an enemy and heal yourself for the damage dealt. Win lane trades, heal after fights and finish kills.",
  },
  bane_enfeeble: {
    use: "Damage over time that lowers enemy attack damage and cast range. Put it on a right-click carry or a long-range caster to blunt their output.",
    notes: ["Recasting refreshes it; it does not stack."],
  },
  bane_nightmare: {
    use: "Put a hero to sleep, or save an ally. Sleeping units walk where you steer them and wake when damaged. Use it on a lone target or to make the enemy hit each other.",
    notes: ["The target is invulnerable for the first second.", "If a sleeping hero is attacked, the Nightmare passes to the attacker.", "Fiend's Grip on a Nightmared unit wakes it."],
  },
  bane_fiends_grip: {
    use: "Channeled disable that drains health and mana. Hold one target for a kill, or lock a carry out of a fight.",
    notes: ["You keep vision of the target for the whole channel.", "You are vulnerable while channeling."],
  },
  // ===== Batrider =====
  batrider_sticky_napalm: {
    use: "Area that slows and makes your damage stronger on stacked enemies. Spam it before a fight; it amplifies your attacks and spells.",
    notes: ["It stacks up to 20 times; each cast refreshes the whole stack.", "It does not amplify Radiance, Orb of Venom, Urn of Shadows or Spirit Vessel."],
  },
  batrider_flamebreak: {
    use: "Knockback, slow and burn in an area. Push a target away, cancel a jump-in, or add damage before the Lasso.",
    notes: ["Knocked-back units can still act."],
  },
  batrider_firefly: {
    use: "Fast flight that leaves a fire trail. Escape, chase, or cross walls and trees.",
    notes: ["You fly over terrain, but if it ends over impassable terrain you can get stuck.", "The fire stays even if you die."],
  },
  batrider_flaming_lasso: {
    use: "Drag a hero with you; they cannot act while lassoed. Pull a target into your team or out of a fight.",
    notes: ["Blinking or teleporting breaks the lasso.", "Killing the target or Batrider also breaks it. Batrider cannot attack while lassoing."],
  },
  // ===== Beastmaster =====
  beastmaster_wild_axes: {
    use: "Axes that damage and amplify further damage from you and your units. Throw them before a fight; they also cut trees.",
    notes: ["Each axe hits an enemy once."],
  },
  beastmaster_summon_razorback: {
    use: "Summon a Boar with a poison attack that slows. Use it to scout, trade and chase.",
  },
  beastmaster_summon_raptor: {
    use: "Two hawks that dive-bomb and root enemies. Great for pinning heroes in a fight; they prioritize heroes.",
  },
  beastmaster_primal_roar: {
    use: "Stun and shove through the enemy line. Hit the key target so your team can chase; enemies pushed aside are slowed.",
    notes: ["It can also be used to set up a kill on a carry behind the front line."],
  },
  // ===== Bloodseeker =====
  bloodseeker_bloodrage: {
    use: "Attack speed and spell damage at the cost of your HP. Also castable on an ally.",
    notes: ["The damage you take from it is non-lethal."],
  },
  bloodseeker_blood_bath: {
    use: "Delayed damage and silence. Place it where enemies will be, such as on casters or on a target you are chasing.",
    notes: ["It takes about 2.9 seconds to complete."],
  },
  bloodseeker_thirst: {
    use: "Passive move speed and vision as enemy health drops. Hunt wounded heroes.",
    notes: ["Max speed comes when an enemy is at 25% health or lower."],
  },
  bloodseeker_rupture: {
    use: "Damage when the target moves. The best way to stop someone running; pair it with a slow.",
    notes: ["Abilities that move the target upward do not deal Rupture damage."],
  },
  // ===== Bounty Hunter =====
  bounty_hunter_shuriken_toss: {
    use: "Damage and slow that bounces between Tracked heroes. Use it to harass and finish targets.",
    notes: ["The first target does not need to be Tracked."],
  },
  bounty_hunter_jinada: {
    use: "A big hit that steals gold when off cooldown. Line up your first hit from invisibility.",
    notes: ["Cooldown is checked when the attack starts."],
  },
  bounty_hunter_wind_walk: {
    use: "Invisibility; the attack that breaks it stuns. Use it to gank and to escape.",
    notes: ["Missed attacks do not break it."],
  },
  bounty_hunter_track: {
    use: "Reveal a hero, amplify its damage taken and earn a bounty for the team if it dies. Cast it on the hero your team will kill.",
    notes: ["The gold bonus is paid even if the target dies to something else.", "It shows how much gold the target carries."],
  },
  // ===== Brewmaster =====
  brewmaster_thunder_clap: {
    use: "Damage and slow around you. Use it to start fights and to keep enemies from kiting you.",
  },
  brewmaster_cinder_brew: {
    use: "Barrel that slows and drenches enemies. Follow with magic or pure damage to ignite them for bonus damage.",
    notes: ["Recasting only refreshes the duration."],
  },
  brewmaster_drunken_brawler: {
    use: "Passive stances. Casting an ability makes you Brewed Up for a short time, boosting your stance power.",
    notes: ["Each Primal Split brewling gets its own stance."],
  },
  brewmaster_primal_split: {
    use: "Splits you into three elements with their own abilities. Use it to start or survive a fight; you return if any survive.",
    notes: ["Brewmaster is invulnerable and hidden during the split.", "The Earth element carries your auras."],
  },
  // ===== Bristleback =====
  bristleback_viscous_nasal_goo: {
    use: "Armor and slow that stack. Keep it on the target you are fighting to wear down armor.",
    notes: ["Casting it grants a Warpath stack."],
  },
  bristleback_quill_spray: {
    use: "Area damage that grows with each hit on the same unit. Spam it in fights and while farming.",
    notes: ["It is not reduced by damage block.", "Casting it grants a Warpath stack."],
  },
  bristleback_bristleback: {
    use: "Take less damage from the sides and especially the rear. Turn your back to the enemy and fight while retreating.",
    notes: ["Your rear is within 70 degrees of your back; your sides within 110.", "Taking enough rear damage releases a free Quill Spray."],
  },
  bristleback_warpath: {
    use: "Gain damage and speed each time you cast. Keep casting to stack it.",
    notes: ["Items do not trigger Warpath.", "Break stops you gaining new stacks."],
  },
  // ===== Broodmother =====
  broodmother_spin_web: {
    use: "Webs give you speed and free movement; spiderlings use them too. Build a network to move, farm and escape.",
    notes: ["A new web must touch an existing one."],
  },
  broodmother_insatiable_hunger: {
    use: "Lifesteal burst for you and your spiderlings. Use it when fighting a hero.",
  },
  broodmother_incapacitating_bite: {
    use: "Passive: your attacks slow and make enemies miss.",
    notes: ["The miss chance stacks with evasion."],
  },
  broodmother_spawn_spiderlings: {
    use: "Slow and damage; if the target dies within 20 seconds, spiderlings spawn. Use it on creeps to farm and on heroes to chase.",
    notes: ["Units killed by spiderlings spawn more spiderlings."],
  },
  // ===== Centaur Warrunner =====
  centaur_hoof_stomp: {
    use: "Stun after a wind-up. Start fights on clustered enemies or stop a runner.",
    notes: ["You are disarmed during the wind-up but can move."],
  },
  centaur_double_edge: {
    use: "A strong hit that damages you and the target's area. Use it for burst and to clear creeps.",
    notes: ["It cannot kill you.", "It deals magic damage to you and to enemies."],
  },
  centaur_return: {
    use: "Reflects damage to everything that attacks you. Makes you very costly to focus.",
    notes: ["It triggers on hit and also works against towers (half damage)."],
  },
  centaur_stampede: {
    use: "Your team moves at full speed through units; enemies trampled take damage and are slowed. Start a fight, escape or rotate.",
    notes: ["Allies cannot be slowed below the hasted speed.", "Each enemy can only be trampled once."],
  },
  // ===== Chaos Knight =====
  chaos_knight_chaos_bolt: {
    use: "A random stun and damage that are inversely related. Use it to set up a kill or stop a runner.",
    notes: ["The longer the stun, the lower the damage.", "Your illusions copy the cast."],
  },
  chaos_knight_reality_rift: {
    use: "Teleports you, your illusions and the target together and reduces its armor. Pull a runner back or set up illusions.",
    notes: ["The armor debuff is applied on cast."],
  },
  chaos_knight_chaos_strike: {
    use: "Critical hits with bonus lifesteal. Your illusions have it too, so more illusions means more crits.",
  },
  chaos_knight_phantasm: {
    use: "Summons illusions that deal full damage but take a lot. It also dispels you. Use it to dodge a stun and to add damage.",
    notes: ["You are invulnerable for 0.5s when casting.", "Phantasm illusions are strong illusions."],
  },
  // ===== Chen =====
  chen_penitence: {
    use: "Slow an enemy and let your allies attack it faster. Use it on the target your team is hitting.",
  },
  chen_holy_persuasion: {
    use: "Take control of a neutral creep and receive its bounty. Use it to farm and to push with strong creeps.",
    notes: ["Cast it on yourself to bring all your creeps to you after a short delay.", "Going over the unit limit kills the oldest creep.", "With the Shard, ancient creeps can be targeted."],
  },
  chen_divine_favor: {
    use: "Aura that grants regeneration; cast it on allies for armor and better healing. On yourself it buffs all your units.",
  },
  chen_hand_of_god: {
    use: "Heals all allied heroes on the map and your units. Use it to save your team from anywhere.",
    notes: ["It can heal invulnerable and hidden allies."],
  },
  // ===== Clinkz =====
  clinkz_strafe: {
    use: "Attack speed and extra range. Use it to burst and kite.",
    notes: ["Casting it does not break Skeleton Walk invisibility."],
  },
  clinkz_searing_arrows: {
    use: "Autocast extra damage, and your archers fire it too. Use it to harass and push.",
    notes: ["It deals damage to structures."],
  },
  clinkz_death_pact: {
    use: "Eat an enemy creep or your archer to heal and gain max health and damage. Use it as a burst before a fight.",
    notes: ["It does not break Skeleton Walk.", "The bonus health fades after the duration."],
  },
  clinkz_wind_walk: {
    use: "Invisibility that spawns archers when it ends. Use it to gank and escape.",
    notes: ["You have a 0.6s fade time during which you can still act without breaking it."],
  },
  // ===== Crystal Maiden =====
  crystal_maiden_crystal_nova: {
    use: "Area damage and slow. Harass in lane and control fights.",
    notes: ["It gives vision of the area."],
  },
  crystal_maiden_frostbite: {
    use: "Roots and disarms an enemy while damaging it (4x damage to non-ancient creeps). Pin a target or kill creeps.",
    notes: ["It is a root, not a stun, so the target can still cast spells."],
  },
  crystal_maiden_brilliance_aura: {
    use: "Global mana regeneration for allies, more near you. Keeps your casters casting.",
  },
  crystal_maiden_freezing_field: {
    use: "Channeled ultimate with big damage. Make sure you are protected (allies, BKB, Glimmer Cape) before you start.",
    notes: ["The slow lasts 1 second on every enemy in the radius."],
  },
  // ===== Dark Seer =====
  dark_seer_vacuum: {
    use: "Sucks enemies together. Follow with Wall of Replica or an area spell, or use it to interrupt channels.",
    notes: ["It does not affect ancient creeps."],
  },
  dark_seer_ion_shell: {
    use: "Shield on an ally that damages nearby enemies. Great on a tank or on a creep for farming.",
    notes: ["It does not damage the target; recasting replaces the old shell."],
  },
  dark_seer_surge: {
    use: "Speed burst that cannot be slowed. Save an ally or chase.",
  },
  dark_seer_wall_of_replica: {
    use: "A wall that slows, damages and creates illusions of heroes crossing it. Use it after a Vacuum.",
    notes: ["A wall only makes one illusion per player."],
  },
  // ===== Dark Willow =====
  dark_willow_bramble_maze: {
    use: "Roots enemies who walk into the brambles. Use it to zone or block a path.",
    notes: ["Each bramble applies its own root."],
  },
  dark_willow_shadow_realm: {
    use: "Become untargetable and power up your next attack. Dodge spells, then attack from range.",
    notes: ["It disjoints projectiles on cast.", "The damage grows the longer you stay in it."],
  },
  dark_willow_cursed_crown: {
    use: "Delayed area stun. Cast it on a target who will stay put or is already disabled.",
  },
  dark_willow_bedlam: {
    use: "Your wisp attacks nearby enemies rapidly. Use it for burst damage in a fight.",
    notes: ["It cannot be used while Terrorize is active."],
  },
  // ===== Dawnbreaker =====
  dawnbreaker_fire_wreath: {
    use: "Three sweeping hits then a stunning smash. Use it on a target you can reach; you cannot move or turn while casting.",
    notes: ["It is cancelled if you are stunned or hexed during it.", "Cleave does not work with it."],
  },
  dawnbreaker_celestial_hammer: {
    use: "Throw your hammer, then recall to jump to it. Use it to chase, escape and leave a burning trail.",
    notes: ["Starbreaker cannot be cast while the hammer is out."],
  },
  dawnbreaker_luminosity: {
    use: "Passive: empowered attacks heal allies and damage enemies. Attack to trigger it in fights and while farming.",
  },
  dawnbreaker_solar_guardian: {
    use: "Global channeled ultimate: land on an ally; it heals allies and damages enemies in pulses. Save a team or start a fight anywhere.",
    notes: ["The destination is locked once targeted.", "You cannot cancel the channel yourself.", "You are invulnerable when you land."],
  },
  // ===== Dazzle =====
  dazzle_poison_touch: {
    use: "Cone of poison that slows. It strengthens each time you attack the target. Use it to harass and to chase.",
  },
  dazzle_shadow_wave: {
    use: "Heals allies and damages enemies near them. Spam it in fights.",
    notes: ["It prioritizes heroes.", "Enemies near many allies take multiple instances of damage."],
  },
  dazzle_shallow_grave: {
    use: "An ally cannot die while it lasts. Use it on your carry or a key hero.",
    notes: ["Culling Blade still kills a hero under Shallow Grave.", "It also boosts healing on that ally."],
  },
  dazzle_nothl_projection: {
    use: "Leave your body as an invulnerable spirit that can cast and attack, with empowered basic abilities.",
    notes: ["The Soul cannot attack buildings."],
  },
  // ===== Death Prophet =====
  death_prophet_carrion_swarm: {
    use: "Cone nuke. Use it to harass and to clear waves.",
    notes: ["It does not trigger spell block or reflect."],
  },
  death_prophet_silence: {
    use: "Area silence. Drop it on enemy casters or a group about to fight.",
    notes: ["It does not stop items."],
  },
  death_prophet_spirit_siphon: {
    use: "Drains an enemy's health and heals you. Use it on a tanky target or to chase.",
    notes: ["You cannot cast it again on the same target while the link lasts."],
  },
  death_prophet_exorcism: {
    use: "Spirits that damage enemies and heal you. Use it when enemies cannot escape, or to push towers.",
    notes: ["Spirits also hit buildings and cannot be interacted with."],
  },
  // ===== Disruptor =====
  disruptor_thunder_strike: {
    use: "Repeated lightning strikes that slow and damage. Use it on a target or a building.",
    notes: ["It keeps striking after the target dies.", "It hits all enemies inside a Kinetic Field if the target is inside."],
  },
  disruptor_glimpse: {
    use: "Teleports a hero back to where it was 4 seconds ago. Counter blinks and runners, or pull a target back into your team.",
    notes: ["It silences the target when it lands and kills illusions."],
  },
  disruptor_kinetic_field: {
    use: "A barrier enemies cannot pass. Trap a target or split a fight.",
    notes: ["Debuff-immune units can pass through."],
  },
  disruptor_static_storm: {
    use: "Silencing area with growing damage. Pair it with Kinetic Field.",
  },
  // ===== Doom =====
  doom_bringer_infernal_blade: {
    use: "Your attacks burn the target and stun it. Strong for farming and for burst.",
    notes: ["It only works with regular attacks.", "It interrupts channeling."],
  },
  doom_bringer_scorched_earth: {
    use: "Burns enemies around you and gives you speed and regeneration. Use it to farm and chase.",
  },
  doom_bringer_devour: {
    use: "Eat a creep to gain its abilities and gold. This is central to your farm.",
    notes: ["Alt-cast to keep your current abilities.", "It cannot be used on ancient creeps."],
  },
  doom_bringer_doom: {
    use: "Silences the target, stops healing and deals damage over time. Isolate a key hero with it.",
    notes: ["It dispels the target when cast.", "It prevents all health-increasing effects."],
  },
  // ===== Dragon Knight =====
  dragon_knight_breathe_fire: {
    use: "Cone of fire that lowers enemy attack damage. Use it on a carry to blunt them.",
  },
  dragon_knight_dragon_tail: {
    use: "Stun and damage. Use it to start fights or stop a runner.",
  },
  dragon_knight_wyrms_wrath: {
    use: "Passive that adds magic damage and widens your area effects.",
  },
  dragon_knight_elder_dragon_form: {
    use: "Transform into a ranged dragon; each level adds effects. Use it in fights and to push.",
    notes: ["It is cancelled when you die."],
  },
  // ===== Drow Ranger =====
  drow_ranger_frost_arrows: {
    use: "Autocast slow and bonus damage. Use it to chase and to harass.",
  },
  drow_ranger_wave_of_silence: {
    use: "Silence, knockback and reveal invisible units. Push melee heroes away from you.",
    notes: ["The closer the enemy, the further it is pushed."],
  },
  drow_ranger_multishot: {
    use: "Channeled flurry of arrows. Use it to burst a group from range.",
    notes: ["The base arrow damage pierces spell immunity; the Frost Arrows part does not."],
  },
  drow_ranger_marksmanship: {
    use: "Passive: attacks sometimes ignore armor and cannot miss. Stay at range.",
    notes: ["It is disabled when an enemy hero is within 325 range."],
  },
  // ===== Earth Spirit =====
  earth_spirit_boulder_smash: {
    use: "Smash an enemy, ally or Remnant in a direction. Initiate, save an ally, or send a Remnant into enemies.",
  },
  earth_spirit_rolling_boulder: {
    use: "Roll to stun enemies, and roll over a Remnant to speed up. Use it to start a fight or chase.",
    notes: ["You are untargetable and invulnerable while rolling.", "It destroys a Remnant you roll over."],
  },
  earth_spirit_geomagnetic_grip: {
    use: "Pull a Remnant or ally to you; enemies it hits are silenced. Use it to silence a group or pull an ally out.",
    notes: ["It does not work on a unit inside Chronosphere, Duel or Black Hole."],
  },
  earth_spirit_magnetize: {
    use: "Damages nearby enemies; magnetized heroes make Remnants explode and refresh it. Use it after placing Remnants.",
  },
  // ===== Earthshaker =====
  earthshaker_fissure: {
    use: "A ridge of stone that stuns and blocks movement. Split a fight, trap an enemy, or block a retreat.",
    notes: ["It is not blocked by Linken's Sphere.", "Flying and unobstructed units are not blocked."],
  },
  earthshaker_enchant_totem: {
    use: "Empowers your next attack with extra damage and range. Use it before a hit, or jump with Blink and hit.",
    notes: ["The bonus damage uses your base damage and primary attribute damage."],
  },
  earthshaker_aftershock: {
    use: "Passive: casting an ability stuns and damages nearby enemies. Cast several abilities in a row.",
    notes: ["Using items does not trigger it."],
  },
  earthshaker_echo_slam: {
    use: "Shockwave that echoes between enemies; real heroes cause two echoes. Use it on grouped enemies.",
    notes: ["It hits invisible units and units in the fog."],
  },
  // ===== Elder Titan =====
  elder_titan_echo_stomp: {
    use: "Channeled stomp that puts enemies to sleep. Use it from the spirit to catch a target.",
    notes: ["Units hit by both stomps take both damage instances.", "Sleeping units wake when damaged."],
  },
  elder_titan_ancestral_spirit: {
    use: "Send your spirit to damage enemies; it grants damage and speed when it returns. Use it to scout and trade.",
  },
  elder_titan_natural_order: {
    use: "Aura that removes base armor and magic resistance from enemies near you and your spirit. Great vs tanks.",
    notes: ["The magic resistance part is centered on the Astral Spirit."],
  },
  elder_titan_earth_splitter: {
    use: "A crack that damages by maximum health and slows. Use it to hit big targets and groups.",
    notes: ["It pulls units toward the crack when it implodes."],
  },
  // ===== Ember Spirit =====
  ember_spirit_searing_chains: {
    use: "Roots nearby enemies and damages them. Use it to hold a target in range for your combo.",
    notes: ["It does not affect invisible units."],
  },
  ember_spirit_sleight_of_fist: {
    use: "Dash around and attack every enemy in an area, then return. Use it to burst and clear waves.",
    notes: ["Attack modifiers apply normally on each hit."],
  },
  ember_spirit_flame_guard: {
    use: "Fire ring that absorbs magic damage and burns enemies. Use it against magic burst.",
    notes: ["It only absorbs magic damage."],
  },
  ember_spirit_fire_remnant: {
    use: "Send a Fire Remnant, then dash to it. Use it to engage, chase and escape.",
    notes: ["You start with three charges."],
  },
  // ===== Enchantress =====
  enchantress_impetus: {
    use: "Your attacks deal more damage the further away the target is. Attack from max range and kite.",
    notes: ["Distance counts at hit time and is capped at 1750."],
  },
  enchantress_enchant: {
    use: "Slows a hero (and dispels it) or takes control of a creep. Use it on a target to chase, or on a neutral to farm.",
  },
  enchantress_natures_attendants: {
    use: "Wisps heal you and nearby allies over time. Use it for sustain while farming or in fights.",
    notes: ["Units with full health are not selected."],
  },
  enchantress_untouchable: {
    use: "Slows the attack speed of anyone who attacks you. Makes you hard to kill with right-clicks.",
  },
  // ===== Enigma =====
  enigma_malefice: {
    use: "Damage with repeated stuns. Use it on a target to lock it down or to hold a carry.",
  },
  enigma_demonic_conversion: {
    use: "Summons Eidolons that multiply as they attack. Use it to push towers and to farm.",
    notes: ["Attacks on buildings do not count toward multiplying."],
  },
  enigma_midnight_pulse: {
    use: "Area that damages by percentage of current health. Use it on groups and on tanky targets.",
    notes: ["It destroys trees and does not stack."],
  },
  enigma_black_hole: {
    use: "Channeled ultimate that pulls and damages enemies. Cast it on a grouped team, protected by BKB, and have allies follow up.",
  },
  // ===== Clockwerk =====
  rattletrap_power_cogs: {
    use: "Traps enemies near you inside a ring of cogs; enemies who touch a cog from outside are knocked back and lose health and mana. Use it to trap a target with your team or to wall off a fight.",
    notes: ["Cogs can be attacked and destroyed, and shock invisible units."],
  },
  rattletrap_battery_assault: {
    use: "Fires shrapnel at random nearby enemies, with a tiny stun each hit. Use it to interrupt channels and to farm.",
    notes: ["It keeps running even if you are disabled."],
  },
  rattletrap_rocket_flare: {
    use: "Global-range rocket that damages and slows. Use it to scout, to finish runners and to support from far away.",
    notes: ["It gives vision for 6 seconds and blocks neutral camps.", "Shard: you can cast it without facing the target while Jetpack is active."],
  },
  rattletrap_hookshot: {
    use: "Launch a hook; if it hits a unit you are pulled to it, stunning and damaging everyone around it. Use it to start fights from range or to latch onto an ally to escape.",
    notes: ["You can latch onto allies; they are not disabled.", "The area stun always happens."],
  },
  // ===== Faceless Void =====
  faceless_void_time_walk: {
    use: "Rush to a point, invulnerable, and undo the damage you took in the last 2 seconds. Use it to get into Chronosphere range, to escape, or to heal back damage.",
    notes: ["You are invulnerable while moving.", "It does not disjoint projectiles on cast and goes only as far as you target."],
  },
  faceless_void_time_dilation: {
    use: "Slows the cooldowns of enemy abilities and damages them for each ability on cooldown. Cast it after they have used spells.",
    notes: ["It does not affect item cooldowns.", "It deals no damage to enemies with no abilities on cooldown."],
  },
  faceless_void_time_lock: {
    use: "Passive: attacks can strike twice and bash. Attack speed gives more procs.",
    notes: ["It does not stack with Skull Basher."],
  },
  faceless_void_chronosphere: {
    use: "Traps every unit in the area while you move freely. Cast it on the enemy team, ideally right after Time Walk, and attack everyone inside.",
    notes: ["It pauses allies too, except you and units you control.", "It reveals invisible enemies inside."],
  },
  // ===== Grimstroke =====
  grimstroke_dark_artistry: {
    use: "Paint a path that damages and slows. The damage grows with every enemy it hits. Use it to harass in lane and to hit groups.",
    notes: ["Alt-cast for a straight path.", "The damage increase has no cap."],
  },
  grimstroke_ink_creature: {
    use: "Send a phantom that latches on, silences and damages a hero. If it lasts the full duration it deals heavy damage and the cooldown refreshes. Use it to shut down a caster.",
    notes: ["The phantom can be attacked and killed before it reaches the target.", "It falls off if the target turns invisible or spell immune."],
  },
  grimstroke_spirit_walk: {
    use: "Speed and area damage on an ally (or yourself), then a stun. Dive in, escape, or hit enemies near a teammate.",
    notes: ["The stun and damage grow with how many tendril hits landed."],
  },
  grimstroke_soul_chain: {
    use: "Binds an enemy hero to the nearest allied hero so they cannot move apart. Any targeted ability on one also hits the other.",
    notes: ["Bound heroes cannot blink.", "It gives vision of both heroes."],
  },
  // ===== Gyrocopter =====
  gyrocopter_rocket_barrage: {
    use: "Rockets at nearby enemies. Use it to harass in lane, to clear waves and to add damage in fights.",
    notes: ["It cannot hit units you have no vision of.", "Targets are chosen randomly."],
  },
  gyrocopter_homing_missile: {
    use: "A missile that locks on, then stuns. Enemies can destroy it before it lands, so use it from out of reach. Great to start a fight or finish a target.",
    notes: ["Creeps and illusions deal only a quarter of their damage to the missile.", "It follows and hits invisible units."],
  },
  gyrocopter_flak_cannon: {
    use: "Your attacks hit all enemies around you for a few attacks. Use it to farm and in team fights.",
    notes: ["The extra targets get weaker attack effects, but no critical strikes or lifesteal."],
  },
  gyrocopter_call_down: {
    use: "Three missile strikes that slow and damage an area. Use it in team fights and to zone enemies.",
    notes: ["It cannot be stopped once cast, even if you die.", "Each strike lands 500 from the last."],
  },
  // ===== Hoodwink =====
  hoodwink_acorn_shot: {
    use: "A bouncing shot that slows. Use it to harass, and ground-target it to plant a tree for Bushwhack.",
    notes: ["A planted tree lasts 20 seconds.", "Bounces seek units in the fog but not invisible units."],
  },
  hoodwink_bushwhack: {
    use: "Net trap that stuns enemies near a tree, pulling them to it and damaging them. Plant a tree with Acorn Shot first.",
    notes: ["Destroying the tree frees the target.", "It does not hit invisible units."],
  },
  hoodwink_scurry: {
    use: "Speed, phasing and tree-walking. Use it to escape or chase, and to hide in trees.",
  },
  hoodwink_sharpshooter: {
    use: "Charge a bolt that deals heavy damage, break and slow. Hold it for the full charge for max damage.",
    notes: ["You cannot move and are disarmed while charging.", "The charge timer is visible to everyone.", "You can change the aim with move orders."],
  },
  // ===== Huskar =====
  huskar_inner_fire: {
    use: "Knocks nearby enemies away and silences them. Use it to peel for yourself or to break up a fight.",
  },
  huskar_burning_spear: {
    use: "Your attacks burn the target, but each attack costs some health. The burn stacks, so keep attacking one target.",
    notes: ["It cannot kill you.", "The stacks add together with no cap."],
  },
  huskar_berserkers_blood: {
    use: "Passive: attack speed, magic resistance and regeneration grow as your health falls. The lower you are, the stronger you get.",
    notes: ["You get the full bonus below 10% health."],
  },
  huskar_life_break: {
    use: "Leap at a hero, dealing damage based on its current health and slowing it. You are debuff immune during the leap. Use it to engage or finish.",
    notes: ["It cannot be disjointed.", "It costs you a share of your health.", "It applies a basic dispel to you on cast."],
  },
  // ===== Invoker =====
  invoker_quas: {
    use: "Orb that gives regeneration and strength. Use Quas orbs for Cold Snap, Ghost Walk and Ice Wall.",
    notes: ["You can have up to 3 orbs, visible to everyone.", "You can cast it while invisible without breaking invisibility."],
  },
  invoker_wex: {
    use: "Orb that gives move and attack speed and agility. Use Wex orbs for Tornado, EMP and Alacrity.",
    notes: ["You can have up to 3 orbs, visible to everyone.", "You can cast it while invisible without breaking invisibility."],
  },
  invoker_exort: {
    use: "Orb that gives attack damage and intelligence. Use Exort orbs for Sun Strike, Chaos Meteor and Forge Spirit.",
    notes: ["You can have up to 3 orbs, visible to everyone.", "You can cast it while invisible without breaking invisibility."],
  },
  // ===== Io =====
  wisp_spirits: {
    use: "Summon spirits that circle you and explode on heroes. Use them to harass and to zone, and call them in or out to control where they hit.",
    notes: ["They explode together at the end of the duration.", "They do not explode on invulnerable or hidden units."],
  },
  wisp_tether: {
    use: "Link to an ally for speed and to share your healing and mana restoration. Use it to protect a carry and to pull yourself to a fight.",
    notes: ["If the ally is 700 or further away you pull yourself toward them.", "Your movement speed matches the tethered unit's."],
  },
  wisp_overcharge: {
    use: "Attack speed, spell amplification and regeneration for you and your tethered ally. Use it when a fight starts.",
    notes: ["Tethering after you cast it still shares the bonuses."],
  },
  wisp_relocate: {
    use: "Teleport you and a tethered ally anywhere, then return after a delay. Use it to rescue an ally, start a fight or escape.",
    notes: ["Enemies see the destination on the minimap during the delay.", "Being disabled during the delay cancels it."],
  },
  // ===== Jakiro =====
  jakiro_dual_breath: {
    use: "Ice that slows, then fire that burns, in a line. Use it to harass in lane and to slow a group.",
    notes: ["It does not trigger spell block or reflect."],
  },
  jakiro_ice_path: {
    use: "Line of ice that stuns after a short delay. Place it ahead of retreating targets or on top of a group.",
    notes: ["The stun is removed if the path is destroyed."],
  },
  jakiro_liquid_fire: {
    use: "Autocast: your attacks burn an area and slow attack speed, and it works on buildings. Great for pushing.",
    notes: ["It shares its cooldown with Liquid Frost."],
  },
  jakiro_macropyre: {
    use: "A long line of fire that burns everything in it. Place it in a choke or on stunned enemies.",
    notes: ["Units keep burning for 1 second after leaving."],
  },
  // ===== Juggernaut =====
  juggernaut_blade_fury: {
    use: "Spin: you are debuff immune with high magic resistance. Use it to dodge disables, to escape, and to farm.",
    notes: ["You can use items, but you cannot attack while spinning (Aghanim's Scepter lets you attack).", "It applies a basic dispel when it starts and when it ends."],
  },
  juggernaut_healing_ward: {
    use: "A mobile ward that heals nearby allies by percent of max health. Place it behind your team in fights and pushes.",
    notes: ["Multiple wards do not stack.", "Every attack deals 1 damage to the ward."],
  },
  juggernaut_blade_dance: {
    use: "Passive: a chance for critical hits, including during Blade Fury.",
  },
  juggernaut_omni_slash: {
    use: "Leap between nearby enemies and strike them rapidly while invulnerable. Use it to kill an isolated hero or to wreck a group.",
  },
  // ===== Keeper of the Light =====
  keeper_of_the_light_illuminate: {
    use: "Channel to build a wave of light, then release it. The longer you channel, the more damage and vision. Use it to harass, to push, and to scout.",
    notes: ["In Spirit Form a separate spirit channels it and heals allies."],
  },
  keeper_of_the_light_chakra_magic: {
    use: "Restores mana to an ally and cuts the cooldown of their basic abilities. Use it on your core or yourself between fights.",
    notes: ["It does not reduce ultimate cooldowns.", "It is 30% stronger on yourself."],
  },
  keeper_of_the_light_spirit_form: {
    use: "Gain cast range and speed, and let a spirit channel Illuminate to heal allies. Use it in fights.",
    notes: ["It grants Blinding Light on cast."],
  },
  keeper_of_the_light_blinding_light: {
    use: "Knocks enemies out of an area and blinds them. Use it to peel for your team or push enemies off a high ground.",
    notes: ["Knocked-back units can still act.", "Landing units destroy trees nearby."],
  },
  // ===== Kez =====
  kez_echo_slash: {
    use: "Katana: slash forward in a line, slowing and hitting enemies, then slash the same area again after a short delay. Use it to start trades and to clear creeps.",
    notes: ["It destroys trees and does not cleave.", "Using it also puts its Sai partner, Falcon Rush, on cooldown."],
  },
  kez_grappling_claw: {
    use: "Katana: swing to a unit or tree, slowing it and attacking on arrival. Use it to engage, chase or cross terrain.",
    notes: ["Using it also puts its Sai partner, Talon Toss, on cooldown."],
  },
  kez_kazurai_katana: {
    use: "Katana: attacks and abilities apply a stacking damage over time. Activate it to impale a target so it cannot move or turn, and burst its stacks.",
    notes: ["Using it also puts its Sai partner, Shodo Sai, on cooldown."],
  },
  kez_switch_weapons: {
    use: "Innate: switch between Katana and Sai. You deal extra damage on the first Katana hit or ability after switching, and gain speed after switching to Sai.",
    notes: ["Abilities level together with their Sai or Katana partner.", "Using an ability sets its partner on cooldown."],
  },
  kez_raptor_dance: {
    use: "Katana ultimate: after a short uncontrollable wind-up you spin and slash everything around you for damage based on max health, healing you. Use it when you are on top of the enemy team.",
    notes: ["You are invulnerable for 0.2s at the start and get a basic dispel.", "Lifesteal is lower against illusions and does not work on creeps."],
  },
  kez_falcon_rush: {
    use: "Sai: rush at enemy targets to land echoing secondary attacks, with phasing and slow resistance. Use it to chase and to trade.",
    notes: ["It does not work on buildings."],
  },
  kez_talon_toss: {
    use: "Sai: throw a Sai at a target for fixed damage and a silence. Use it to stop a caster.",
    notes: ["The attack has True Strike."],
  },
  kez_shodo_sai: {
    use: "Sai: attacks can crit. Activate it to parry attacks from one direction; parrying a hero stuns it and Marks it, so your next hit on it crits and stuns. Use it when an enemy commits to hit you.",
    notes: ["You are disarmed and locked in facing while parrying.", "You can cancel the parry early."],
  },
  kez_ravens_veil: {
    use: "Sai ultimate: smoke that Marks nearby heroes and reduces their vision, while you gain a basic dispel, speed and invisibility. Use it to ambush or to escape.",
    notes: ["Marked heroes take a guaranteed critical stun on your next hit."],
  },  // ===== Kunkka =====
  kunkka_torrent: {
    use: "Delayed torrent that tosses enemies up, stunning and slowing them. Use it on a target you expect to stay put, or on a group.",
    notes: ["Tossed units can still be attacked.", "The warning effect is only visible to allies."],
  },
  kunkka_tidebringer: {
    use: "A big cleaving strike when off cooldown. Use it on creep waves to farm, and on a group in a fight.",
  },
  kunkka_x_marks_the_spot: {
    use: "Marks a hero's position and drags them back after a few seconds. Use it on an enemy to pull them out of a fight, or on yourself or an ally to escape.",
    notes: ["It lasts twice as long on allies.", "It interrupts channeling when the target returns."],
  },
  kunkka_ghostship: {
    use: "A ship that crashes in, stunning enemies; allies it passes through get a damage-reducing rum. Combine it with X Marks the Spot and Torrent.",
    notes: ["The real area is larger than the ship.", "The Rum Hangover afterward is a small penalty."],
  },
  // ===== Largo =====
  largo_catchy_lick: {
    use: "Pull a unit back a short distance with a basic dispel and damage. Use it to catch runners, pull a rune, or dispel a buff.",
    notes: ["Killing or dispelling a target gives you regeneration.", "You can lick runes."],
  },
  largo_frogstomp: {
    use: "Froglings stomp an area every second, dealing damage and ministuns and slowing. Use it to hold ground and zone.",
  },
  largo_croak_of_genius: {
    use: "A tune for an ally: their items and abilities cost less mana and part of their damage reverberates over 5 seconds. Use it on a core who casts a lot.",
    notes: ["It only echoes damage that spell amplification affects, within 2000 units.", "Each time the ally spends mana the buff shortens by 0.5s (not for you)."],
  },
  largo_encore: {
    use: "Innate: buffs you apply, to yourself or your team, last longer.",
  },
  largo_amphibian_rhapsody: {
    use: "Ultimate: switch your bar to three songs. You are disarmed, but strumming on the beat gives Groovin' stacks for armor and cheaper songs.",
    notes: ["You can use items in this mode.", "Missing a beat loses a stack."],
  },
  largo_song_fight_song: {
    use: "Bullbelly Blitz: damages nearby enemies and boosts nearby allies' spell amplification and attack damage. Use it in a fight.",
  },
  largo_song_double_time: {
    use: "Hotfeet Hustle: movement speed and brief slow resistance for nearby allies. Use it to chase, escape and rotate.",
  },
  largo_song_good_vibrations: {
    use: "Island Elixir: heals nearby friendly heroes. Use it to sustain your team.",
  },  // ===== Legion Commander =====
  legion_commander_overwhelming_odds: {
    use: "Damage and a brief slow to enemies in an area; more enemies means more damage and attack speed for you. Use it in team fights and to clear waves.",
  },
  legion_commander_press_the_attack: {
    use: "Strong dispel on an ally (or yourself) with move speed and regeneration. Use it to save an ally from a disable.",
    notes: ["Winning a Duel also grants it to you."],
  },
  legion_commander_moment_of_courage: {
    use: "Passive: when you are attacked enough, you counterattack with lifesteal. It makes you hard to burst.",
    notes: ["It can proc off attacks from any unit, including towers."],
  },
  legion_commander_duel: {
    use: "Force a hero to fight you alone; neither can use items and the target cannot use abilities. Win it to gain permanent damage. Blink in, then Duel the most dangerous hero.",
    notes: ["It ends if the heroes are pushed 2000 apart.", "The winner gets permanent attack damage."],
  },
  // ===== Leshrac =====
  leshrac_split_earth: {
    use: "Delayed stun and damage in an area. Use it on a target who will stay still, or to finish a fight.",
    notes: ["There is no warning during its 0.35s delay."],
  },
  leshrac_diabolic_edict: {
    use: "Explosions around you deal Pure damage, more when fewer targets are around. Use it to push towers or kill a lone hero.",
    notes: ["The explosions keep going even if you die."],
  },
  leshrac_lightning_storm: {
    use: "A lightning bolt that jumps to nearby enemies and slows. Use it to harass and to clear waves.",
  },
  leshrac_pulse_nova: {
    use: "Toggle pulses that damage everything around you but drain your mana. Use it when farming or fighting at close range.",
    notes: ["It hits invisible units."],
  },
  // ===== Lich =====
  lich_frost_nova: {
    use: "Damaging frost on a target and the area around it, with a slow. Use it to harass and to last-hit.",
  },
  lich_frost_shield: {
    use: "A shield on an ally (or a building) that cuts attack damage and pulses damage and slow around them. Use it on a carry in a fight.",
    notes: ["It can be cast on buildings.", "Spell-immune enemies are not affected by the pulse."],
  },
  lich_sinister_gaze: {
    use: "Channeled: pull an enemy toward you while draining its mana. Use it to hold a hero in place while your team kills it.",
    notes: ["It can only be cancelled if your channel is interrupted."],
  },
  lich_chain_frost: {
    use: "A bouncing orb of frost that gets stronger each bounce, slowing enemies. Use it in a cluster of enemies and creeps.",
    notes: ["It cannot be disjointed.", "It does not bounce onto invisible units."],
  },
  // ===== Lifestealer =====
  life_stealer_rage: {
    use: "Debuff immunity, magic resistance and speed. Use it to break a disable, chase, or dodge a burst.",
    notes: ["It applies a basic dispel on cast."],
  },
  life_stealer_open_wounds: {
    use: "Slow an enemy so you and your team heal off the damage you deal to it. Use it on the target your team is hitting.",
    notes: ["The slow fades in steps over its duration."],
  },
  life_stealer_feast: {
    use: "Passive: attacks deal and heal based on target max health, and you gain permanent max health from kills. Great against tanks.",
    notes: ["Break stops you gaining new stacks."],
  },
  life_stealer_infest: {
    use: "Hide inside a unit and heal, then burst out to damage enemies. Use it to escape, scout, or ambush from an enemy creep or hero.",
    notes: ["While infested your other abilities are hidden."],
  },
  // ===== Lina =====
  lina_dragon_slave: {
    use: "A wave of fire that hits everything in a line. Use it to harass, to clear waves and to chain with Light Strike Array.",
    notes: ["It does not trigger spell block or reflect."],
  },
  lina_light_strike_array: {
    use: "Delayed column of flame that stuns and damages. Use it to set up a kill with Laguna Blade.",
  },
  lina_fiery_soul: {
    use: "Passive: attack and move speed each time a spell hits an enemy, and it stacks. Cast often to keep stacks up.",
    notes: ["Items do not trigger it."],
  },
  lina_laguna_blade: {
    use: "Huge damage on a single target. Use it to finish a hero.",
    notes: ["There is a 0.25s delay before the damage, so a quick save can avoid it."],
  },
  // ===== Lion =====
  lion_impale: {
    use: "A line of spikes that tosses enemies up and stuns them. Use it to start a fight or stop a runner.",
    notes: ["The spikes do not home, so a target can sidestep them."],
  },
  lion_voodoo: {
    use: "Hex: turns an enemy into a frog so it cannot attack or cast. Use it on the most dangerous hero.",
    notes: ["It instantly destroys illusions."],
  },
  lion_mana_drain: {
    use: "Channel to drain an enemy's mana and slow it, or send mana to an ally. Use it to restore your mana.",
    notes: ["It stops heroes from going invisible."],
  },
  lion_finger_of_death: {
    use: "Huge single-target damage. It grows if the target dies. Use it to finish a hero.",
    notes: ["There is a 0.25s delay before the damage.", "It only gains damage if the target dies within 3 seconds."],
  },
  // ===== Lone Druid =====
  lone_druid_entangle: {
    use: "Stacks that root and damage an enemy once it reaches 5 stacks. Use it to hold a hero for you and your bear.",
    notes: ["Rooted units cannot blink and are revealed.", "The stack counter cannot be dispelled."],
  },
  lone_druid_spirit_link: {
    use: "Links you and your Spirit Bear for speed and shared lifesteal. It makes both of you tougher to kill.",
    notes: ["Break stops the shared lifesteal."],
  },
  lone_druid_true_form: {
    use: "Turn into a bear with armor, health and damage. Use it to fight in melee.",
    notes: ["It persists through death."],
  },
  lone_druid_savage_roar: {
    use: "You and your bear scare nearby enemies into running to their base. Use it to break up a fight or escape.",
    notes: ["It shares its cooldown with the bear."],
  },
  // ===== Luna =====
  luna_lucent_beam: {
    use: "Damage and a short stun on an enemy. Use it to harass, last-hit and finish heroes.",
  },
  luna_moon_glaive: {
    use: "Passive: your attacks bounce between enemies. Use it to farm and to hit groups.",
    notes: ["Bounces are full attacks with less damage, but they do not crit or lifesteal."],
  },
  luna_lunar_orbit: {
    use: "Glaives orbit you and damage enemies who touch them. Use it to hold enemies off while you fight.",
  },
  luna_eclipse: {
    use: "Beams of Lucent Beam on random nearby enemies, and it turns day into night. Use it when you are in the middle of a fight.",
    notes: ["It does not work if you have no points in Lucent Beam.", "It stops if you die."],
  },
  // ===== Lycan =====
  lycan_summon_wolves: {
    use: "Summon two wolves who fight for you. Later levels give invisibility and cripple. Use them to push, scout and fight.",
    notes: ["Summoning again replaces your current wolves."],
  },
  lycan_howl: {
    use: "Lower enemy armor and damage around you. It is global at night. Use it to start a fight or push.",
  },
  lycan_feral_impulse: {
    use: "Passive aura that boosts regeneration and damage for you and your units.",
  },
  lycan_shapeshift: {
    use: "Turn into a wolf with critical strikes and speed that cannot be slowed, for you and your units. Use it to chase and to start a fight.",
  },
  // ===== Magnus =====
  magnataur_shockwave: {
    use: "A wave that damages, pulls enemies toward you and slows. Use it to set up Reverse Polarity or hit creep waves.",
  },
  magnataur_empower: {
    use: "Give an ally bonus damage and cleave. Use it on a melee carry, or on yourself.",
    notes: ["It is 30% stronger on you.", "Ranged units cannot cleave."],
  },
  magnataur_skewer: {
    use: "Charge forward and drag enemy heroes with you, then damage and slow them. Use it to pull a target into your team.",
    notes: ["It can drag heroes over impassable terrain."],
  },
  magnataur_reverse_polarity: {
    use: "Ultimate: pulls enemies around you and stuns them. Blink in, then cast it onto the enemy team so your team can follow up.",
  },
  // ===== Marci =====
  marci_grapple: {
    use: "Grab an enemy or ally and throw them behind you, damaging and slowing enemies. Use it to peel or to save an ally.",
  },
  marci_companion_run: {
    use: "Bound off an ally in a chosen direction and stun enemies where you land. Use it to engage, escape or move an ally.",
    notes: ["Your first run can be disjointed.", "Alt-cast brings an ally along."],
  },
  marci_bodyguard: {
    use: "Passive lifesteal and damage; on an ally it shares a barrier and 75% of your bonus. Use it on your carry.",
    notes: ["You cannot cast it on yourself.", "The shared barrier is reduced by damage to either of you."],
  },
  marci_unleash: {
    use: "Ultimate: bursts of rapid strikes that slow, ending in a pulse. Use it to kill a target in melee.",
    notes: ["Each strike in a combo must land within 1 second or the combo ends."],
  },
  // ===== Mars =====
  mars_gods_rebuke: {
    use: "A shield smash that knocks enemies back with a critical hit. Use it to peel or to finish a target.",
    notes: ["Attack modifiers can proc on it."],
  },
  mars_spear: {
    use: "Throw a spear that pins the first hero it hits to a tree, building or cliff. Use it to lock down a target against a wall.",
    notes: ["It can hit invisible units."],
  },
  mars_arena_of_blood: {
    use: "Ultimate: an arena of warriors that blocks enemy movement. Trap a few heroes and fight them inside.",
    notes: ["Enemies inside cannot pass the walls."],
  },
  mars_bulwark: {
    use: "Passive: block part of attacks from the front and sides. Toggle it to hold position and redirect attacks.",
    notes: ["Break disables it."],
  },
  // ===== Medusa =====
  medusa_mystic_snake: {
    use: "A snake that bounces between enemies and returns your mana. Use it for burst and to refill your mana.",
    notes: ["It cannot be disjointed."],
  },
  medusa_gorgon_grasp: {
    use: "Arrows that root enemies in a growing area. Use it to hold a group or to protect yourself.",
  },
  medusa_split_shot: {
    use: "Toggle: your attacks split into extra arrows that deal less damage. Use it to farm and for team fights.",
    notes: ["Extra arrows do not get attack modifiers."],
  },
  medusa_stone_gaze: {
    use: "Enemies looking at you are slowed and, if they stare long enough, turned to stone. Use it in a fight, but make sure no one can burst you.",
    notes: ["The slow only applies while they face you."],
  },
  // ===== Meepo =====
  meepo_earthbind: {
    use: "Net that roots enemies in an area. Use it to start a fight or to hold a target.",
    notes: ["It reveals invisible units."],
  },
  meepo_poof: {
    use: "Channel to teleport to another Meepo, damaging enemies at both ends. Use it to gather your Meepos and to escape.",
    notes: ["You can cast it through the minimap.", "Alt-cast sends all Meepos."],
  },
  meepo_ransack: {
    use: "Passive: attacks steal health and heal all your other Meepos. Great when your Meepos fight together.",
  },
  meepo_divided_we_stand: {
    use: "Create another Meepo who shares items and XP. Use it to farm and gank in more places.",
    notes: ["Items share cooldowns between Meepos."],
  },
  // ===== Mirana =====
  mirana_arrow: {
    use: "A long-range arrow that stuns the first enemy it hits; the further it flies, the longer the stun. Use it to start a fight or catch a runner.",
    notes: ["It can hit invisible units.", "It instantly kills non-hero creeps it hits."],
  },
  mirana_leap: {
    use: "Leap forward with attack and move speed. Use it to chase and to escape.",
  },
  mirana_starfall: {
    use: "Meteors hit nearby enemies, and the nearest enemy is struck again. Use it to clear waves and add damage.",
    notes: ["It cannot hit invisible units."],
  },
  mirana_invis: {
    use: "Turn your team invisible with speed. Use it to gank, escape or push.",
    notes: ["Units affected will not auto-attack."],
  },
  // ===== Monkey King =====
  monkey_king_boundless_strike: {
    use: "A line stun with a critical strike on everything it hits. Use it to start fights and to count hits for Jingu Mastery.",
    notes: ["It adds to your Jingu Mastery hit counter."],
  },
  monkey_king_jingu_mastery: {
    use: "Passive: hit the same hero four times to earn charged attacks with bonus damage and lifesteal. Focus one target.",
    notes: ["Boundless Strike adds to the hit counter.", "Charges cannot be dispelled."],
  },
  monkey_king_tree_dance: {
    use: "Hop between trees to move, scout and escape; perched on a tree you can leap with an attack. Use trees to reposition.",
    notes: ["Taking damage on the ground puts Tree Dance on cooldown.", "If your tree is destroyed you fall and are stunned."],
  },
  monkey_king_wukongs_command: {
    use: "Ultimate: soldiers spread out around you and attack enemy heroes. Stay inside the ring and fight.",
    notes: ["If you leave the area they disperse.", "The soldiers do not copy Basher or Abyssal."],
  },
  // ===== Morphling =====
  morphling_waveform: {
    use: "Surge forward invulnerably, damaging enemies. Use it to escape, chase and dodge spells.",
  },
  morphling_adaptive_strike_agi: {
    use: "Stun and knockback with damage based on your agility. Use it to start a kill.",
  },
  morphling_morph_agi: {
    use: "Toggle to shift strength into agility. Shift to agility for damage, then back to strength when low on health.",
    notes: ["It only converts base attributes, not item bonuses.", "It continues to convert even if you are disabled."],
  },
  // ===== Muerta =====
  muerta_dead_shot: {
    use: "Fire a ricocheting bullet that fears the target. Aim it to bounce off trees onto a target.",
  },
  muerta_the_calling: {
    use: "Summon spirits around you that silence enemies. Use it to stop casters.",
  },
  muerta_gunslinger: {
    use: "Passive: a chance to fire a second shot at another enemy. Good for farming and fighting.",
  },
  muerta_pierce_the_veil: {
    use: "Ultimate: become ethereal with more damage. Use it to fight safely in a team fight.",
  },
  // ===== Naga Siren =====
  naga_siren_mirror_image: {
    use: "Creates illusions of you; you are invulnerable for 0.5s and dispelled on cast. Use it to dodge a stun and to fight with more damage.",
    notes: ["Recasting destroys the old illusions."],
  },
  naga_siren_ensnare: {
    use: "Roots a target in place and prevents blinking. Use it to hold a hero for you and your illusions.",
    notes: ["Your nearby illusions cast a fake Ensnare."],
  },
  naga_siren_rip_tide: {
    use: "Passive: every few attacks you and your illusions deal bonus damage and cut armor. Use it with illusions.",
  },
  // ===== Nature's Prophet =====
  furion_sprout: {
    use: "Traps a unit in a ring of trees. Use it to hold a target or to block an escape route.",
    notes: ["Destroying one tree lets units walk out."],
  },
  furion_teleportation: {
    use: "Teleport to any point on the map. Use it to farm or defend anywhere.",
    notes: ["Mana and cooldown are only spent when the cast completes."],
  },
  furion_force_of_nature: {
    use: "Turns trees in an area into treants. Use it to push, and to farm.",
    notes: ["You need at least one tree in the area."],
  },
  furion_wrath_of_nature: {
    use: "Global damage that bounces to every enemy you can see; each hit adds damage. Use it to finish heroes anywhere on the map.",
    notes: ["It will not hit units out of vision.", "You can cast it through the minimap."],
  },
  // ===== Necrophos =====
  necrolyte_death_pulse: {
    use: "Damages nearby enemies and heals nearby allies. Use it to harass, farm and sustain.",
    notes: ["It cannot be disjointed."],
  },
  necrolyte_ghost_shroud: {
    use: "Become ethereal: you cannot attack or be attacked and enemies are slowed. Your healing is amplified. Use it to dodge physical damage and amplify Death Pulse heals.",
    notes: ["You take extra magic damage in this form."],
  },
  necrolyte_heartstopper_aura: {
    use: "Passive: nearby enemies lose a percentage of their max health over time. Strong against tanky heroes.",
    notes: ["It does not trigger on-damage effects."],
  },
  necrolyte_reapers_scythe: {
    use: "Stuns a hero, then deals damage based on missing health. Use it to finish heroes.",
    notes: ["The damage lands at the end of the stun."],
  },
  // ===== Night Stalker =====
  night_stalker_void: {
    use: "Damage and slow; at night it also ministuns. Use it to catch heroes, especially after dark.",
  },
  night_stalker_crippling_fear: {
    use: "Silences nearby enemies and damages them while they stay close. It lasts longer at night.",
  },
  night_stalker_darkness: {
    use: "Ultimate: brings night, lets you fly and resets your basic abilities. Use it to start a fight with full power.",
    notes: ["It resets the cooldowns of your basic abilities on cast."],
  },
  night_stalker_midnight_feast: {
    use: "Passive: lifesteal and damage when you attack. Use it to sustain in fights.",
  },
  // ===== Nyx Assassin =====
  nyx_assassin_impale: {
    use: "Spikes that stun in a line. Use it to start a fight or hold a target.",
    notes: ["It cannot be blocked by Linken's Sphere."],
  },
  nyx_assassin_jolt: {
    use: "Mind Flare: damage based on the target's max mana, and it burns some of that mana. Use it to burst a mana-heavy hero.",
  },
  nyx_assassin_spiked_carapace: {
    use: "Reflects and negates damage dealt to you and stuns the attackers. Use it when you are about to be hit.",
    notes: ["It only triggers on damage from other player-controlled sources."],
  },
  nyx_assassin_vendetta: {
    use: "Become invisible with speed and deal huge damage on your first attack. Use it to ambush a lone hero.",
    notes: ["The bonus damage is lost if a spell breaks the invisibility."],
  },
  // ===== Outworld Destroyer =====
  obsidian_destroyer_arcane_orb: {
    use: "Your attacks deal extra Pure damage based on your mana. Use it for harass and farming.",
    notes: ["Damage uses your mana after the cost is spent."],
  },
  obsidian_destroyer_astral_imprisonment: {
    use: "Imprison a hero (or ally) so it is invulnerable and disabled, then damaged when it ends. Use it to save an ally or to remove a hero from a fight.",
    notes: ["Imprisoned units can still be hit by Sanity's Eclipse."],
  },
  obsidian_destroyer_objurgation: {
    use: "Passive max mana and an active barrier. Use the barrier to survive a burst.",
  },
  obsidian_destroyer_sanity_eclipse: {
    use: "Ultimate: damage based on the difference between your max mana and the enemies'. Use it on heroes with low max mana.",
    notes: ["It works on units in Astral Imprisonment."],
  },
  // ===== Ogre Magi =====
  ogre_magi_fireblast: {
    use: "Stun and damage a target. Use it to start a fight or stop a runner.",
    notes: ["With Multicast it hits the same target again every 0.6 seconds."],
  },
  ogre_magi_ignite: {
    use: "Burns a target and another random unit, slowing them. Use it to chase and to spread damage.",
    notes: ["Multicast can ignite several units."],
  },
  ogre_magi_bloodlust: {
    use: "Attack and move speed on an ally, a tower or yourself. Use it on your carry.",
    notes: ["It can be cast on towers.", "Multicast gives it to nearby allies."],
  },
  ogre_magi_multicast: {
    use: "Passive: your targeted spells and items sometimes cast multiple times. More strength means more chance.",
    notes: ["Only targeted abilities and items can multicast."],
  },
  // ===== Omniknight =====
  omniknight_purification: {
    use: "Heals an ally instantly and damages nearby enemies. Use it on yourself or a teammate in a fight.",
  },
  omniknight_martyr: {
    use: "Repel: debuff immunity, magic resistance and regeneration. Use it on yourself or an ally to survive a burst or disable.",
    notes: ["Only effects that pierce debuff immunity (like Doom) can dispel it."],
  },
  omniknight_hammer_of_purity: {
    use: "Your attack becomes longer range Pure damage with a slow, and heals you. Use it to harass and chase.",
  },
  omniknight_guardian_angel: {
    use: "Ultimate: nearby allies take no physical damage. Use it to turn a fight against right-click heroes.",
  },
  // ===== Oracle =====
  oracle_fortunes_end: {
    use: "Channeled bolt that damages, roots and dispels enemies in an area (and dispels debuffs from allies). Use it to hold a target or save an ally.",
    notes: ["The root lasts longer the longer you channel.", "It can be cast on invulnerable units."],
  },
  oracle_fates_edict: {
    use: "Disarms an enemy and grants magic immunity to an ally. Use it on a carry attacking your ally, or to save an ally from magic damage.",
    notes: ["It disarms an enemy but does not change its magic resistance."],
  },
  oracle_purifying_flames: {
    use: "Heavy magic damage, followed by healing over time that exceeds the damage. Use it on allies for healing and on enemies for burst.",
    notes: ["It cannot kill an ally.", "Casts stack with themselves."],
  },
  oracle_false_promise: {
    use: "Delays all healing and damage on an ally, with a strong dispel. Use it to save an ally.",
    notes: ["Instant kills like Culling Blade still kill.", "The delayed damage takes effect when it ends."],
  },
  // ===== Shadow Fiend =====
  nevermore_shadowraze1: {
    use: "Raze the ground in front of you; damage grows with your souls and with each Raze already on the target. Use it to harass and to combo with Requiem.",
    notes: ["Shadowraze has three versions at different distances.", "Stacks on the target amplify later Razes."],
  },
  nevermore_frenzy: {
    use: "Feast of Souls: speed and attack speed while you gather souls from nearby enemies. Use it to chase and to collect souls fast.",
    notes: ["Souls from enemies that are still alive are lost when it ends."],
  },
  nevermore_dark_lord: {
    use: "Passive aura that lowers nearby enemies' armor and magic resistance. Makes your whole team's damage stronger.",
    notes: ["It does not affect enemies who cannot see you."],
  },
  nevermore_requiem: {
    use: "Release your souls as lines of energy that damage, fear and slow. Damage depends on how many souls you hold, so collect souls first.",
    notes: ["One line per soul.", "If released on death, fear and slow do not apply."],
  },
  // ===== Phantom Lancer =====
  phantom_lancer_spirit_lance: {
    use: "Damage and slow on a target, and creates an illusion that attacks it. Use it to chase and to build illusions.",
    notes: ["The illusion only spawns when the lance hits."],
  },
  phantom_lancer_doppelwalk: {
    use: "Vanish for a second, then reappear with two extra doppelgangers; it dodges projectiles and dispels debuffs. Use it to escape or to confuse enemies.",
    notes: ["Only one illusion deals full damage; you and your allies can see which."],
  },
  phantom_lancer_phantom_edge: {
    use: "Passive: you rush to targets you are attacking, gaining speed and evasion. Right-click targets to engage.",
    notes: ["It needs a direct attack order; auto-attacks do not trigger it."],
  },
  phantom_lancer_juxtapose: {
    use: "Passive: attacks can make illusions of you that also make more. Attack to snowball your illusions.",
    notes: ["Illusions from illusions last half as long."],
  },
  // ===== Puck =====
  puck_illusory_orb: {
    use: "Launch an orb you can jump to with Ethereal Jaunt. Use it to harass, escape and set up Dream Coil.",
    notes: ["Jaunting to the orb disjoints projectiles.", "The orb gives vision while it travels."],
  },
  puck_phase_shift: {
    use: "Channel into another dimension where you are immune to everything. Use it to dodge a disable or a big spell.",
    notes: ["Any action cancels it.", "You are invulnerable and hidden while it lasts."],
  },
  puck_waning_rift: {
    use: "Teleport to a spot and silence nearby enemies with damage. Use it to start fights and to interrupt casters.",
    notes: ["It does not disjoint projectiles."],
  },
  puck_dream_coil: {
    use: "Latch a coil onto heroes; if they stretch it too far it snaps and stuns. Use it on a group that cannot easily leave.",
    notes: ["It leashes invisible units too.", "Multiple Dream Coils stack."],
  },
  // ===== Pudge =====
  pudge_meat_hook: {
    use: "Throw a hook that drags the first unit it hits to you. Use it to pick off heroes and to start fights.",
    notes: ["It hits invisible units and goes through trees and cliffs.", "It interrupts channeling on enemy heroes."],
  },
  pudge_rot: {
    use: "Toggle a cloud that damages and slows enemies but also hurts you. Use it to chase and to deal damage while you Dismember.",
    notes: ["The self-damage is never lethal.", "If you are silenced you cannot turn it off."],
  },
  pudge_flesh_heap: {
    use: "Passive: block damage and gain strength from hero kills. Makes you tankier as the game goes on.",
  },
  pudge_dismember: {
    use: "Channeled disable that damages and heals you for the total. Use it on the hero you hooked.",
    notes: ["It scales with your strength."],
  },
  // ===== Razor =====
  razor_plasma_field: {
    use: "A wave that damages and slows on the way out and the way back. Use it in fights and to harass in lane.",
    notes: ["Damage and slow are stronger the further from you."],
  },
  razor_static_link: {
    use: "Steal an enemy hero's damage and give it to you while linked. Use it on a carry before trading.",
    notes: ["You can attack while moving with the link.", "It breaks if the distance grows too far."],
  },
  razor_storm_surge: {
    use: "Passive: when attacked (and always when targeted by a spell) forked lightning slows and damages nearby enemies.",
    notes: ["The damage is reflected damage and does not give lifesteal."],
  },
  razor_eye_of_the_storm: {
    use: "A storm that strikes the lowest-health enemy repeatedly, cutting armor. Use it to push and to kill squishy targets.",
    notes: ["It prioritizes heroes linked by Static Link.", "Casts stack."],
  },
  // ===== Sand King =====
  sandking_burrowstrike: {
    use: "Tunnel forward and stun everything above you as you come up. Use it to start a fight or to catch a runner.",
    notes: ["Alt-cast casts it immediately in a direction."],
  },
  sandking_sand_storm: {
    use: "Invisible area that damages enemies; you are invisible inside it. Use it to escape and to dodge projectiles.",
    notes: ["You become visible briefly when you attack or cast."],
  },
  sandking_scorpion_strike: {
    use: "Stinger: attack everything in an area, slowing enemies and applying Caustic Finale. Use it to hit groups.",
  },
  sandking_epicenter: {
    use: "Ultimate: pulses that grow in radius around you, damaging and slowing. Use it when enemies cannot get away.",
    notes: ["Pulses follow you."],
  },
  // ===== Storm Spirit =====
  storm_spirit_static_remnant: {
    use: "Place a charged remnant that detonates when enemies come near. Use it to farm and to harass.",
    notes: ["It explodes when it expires too."],
  },
  storm_spirit_electric_vortex: {
    use: "Pull an enemy to you. Use it to catch a target and set up a kill.",
  },
  storm_spirit_overload: {
    use: "Passive: each spell charges your next attack with damage and a slow. Cast a spell, then attack.",
    notes: ["Items do not trigger it.", "Charges do not stack."],
  },
  storm_spirit_ball_lightning: {
    use: "Travel as lightning, invulnerable, at a mana cost. Use it to engage, escape and chase.",
    notes: ["You can use abilities and items while traveling.", "It destroys trees."],
  },
  // ===== Tiny =====
  tiny_avalanche: {
    use: "A rockslide that damages and stuns. Combine it with Toss.",
  },
  tiny_toss: {
    use: "Throw the nearest unit (even an ally) at a target. Use it to burst a hero or to pull one into your team.",
    notes: ["Allies you toss do not take damage.", "Debuff-immune units cannot be tossed."],
  },
  tiny_tree_grab: {
    use: "Grab a tree for bonus range, damage and splash. Use it to farm and to fight, and throw it for a ranged hit.",
    notes: ["The cooldown only starts when the tree is thrown."],
  },
  tiny_grow: {
    use: "Ultimate: gain size, damage, armor and speed, but lose attack speed. Use it before a fight.",
  },
  // ===== Shadow Shaman =====
  shadow_shaman_ether_shock: {
    use: "Cone of damage on multiple enemies. Use it to harass and to add damage.",
  },
  shadow_shaman_voodoo: {
    use: "Hex: turns an enemy into a chicken so it cannot attack or cast. Use it on the most dangerous hero.",
    notes: ["It instantly destroys illusions."],
  },
  shadow_shaman_shackles: {
    use: "Channeled disable that binds a hero and drains its life. Use it on a lone target with your team nearby to finish it.",
    notes: ["You can be interrupted, so you must be safe."],
  },
  shadow_shaman_mass_serpent_ward: {
    use: "Summon 10 Serpent Wards that attack enemies and buildings. Use it to push towers and to deal damage in a fight.",
    notes: ["The wards are immune to magic."],
  },
  // ===== Slardar =====
  slardar_sprint: {
    use: "Speed, phasing and slow resistance. Use it to engage or to escape.",
    notes: ["It does not interrupt channeling."],
  },
  slardar_slithereen_crush: {
    use: "Stun and damage nearby enemies, leaving a puddle. Use it to start fights and to stop runners.",
  },
  slardar_bash: {
    use: "Passive: your fourth attack bashes. Attack the same target.",
    notes: ["It does not stack with Skull Basher or other bashes."],
  },
  slardar_amplify_damage: {
    use: "Corrosive Haze: reduces armor, reveals invisibility and gives vision of the target. Use it on a hero your team is hitting.",
  },
  // ===== Tidehunter =====
  tidehunter_gush: {
    use: "Damage and slow that reduces armor. Use it to harass and to start trades.",
  },
  tidehunter_kraken_shell: {
    use: "Passive: block damage from attacks and remove debuffs when you take enough damage. Use it to be a tough front line.",
    notes: ["It only blocks physical attacks."],
  },
  tidehunter_anchor_smash: {
    use: "Hit everything around you, dealing bonus damage and reducing their attack damage. Use it in fights and to clear waves.",
  },
  tidehunter_ravage: {
    use: "Ultimate: tentacles stun and damage every nearby enemy. Use it when your team is ready to follow up.",
    notes: ["It hits invisible units."],
  },
  // ===== Riki =====
  riki_smoke_screen: {
    use: "Silence enemies and make them miss. Use it to start a fight or stop a caster.",
    notes: ["It does not stop active items."],
  },
  riki_blink_strike: {
    use: "Teleport behind a unit (ally or enemy), slowing and hitting enemies. Use it to chase and to start a kill.",
  },
  riki_tricks_of_the_trade: {
    use: "Channeled: phase out and strike random enemies from behind with fixed damage. Use it to deal damage safely in a fight.",
    notes: ["You are invulnerable and hidden while it lasts."],
  },
  riki_backstab: {
    use: "Passive: you are invisible until you attack. Attack from behind for bonus damage. Use it to ambush and to escape.",
  },
  // ===== Tinker =====
  tinker_laser: {
    use: "Damage and blind a target. Use it to harass and to disable a carry's right-click.",
  },
  tinker_march_of_the_machines: {
    use: "Robots sweep an area around you to damage enemies. Use it to farm and to push.",
  },
  tinker_deploy_turrets: {
    use: "Deploy three turrets that push enemies and fire missiles. Use it to zone and to push.",
    notes: ["If Tinker is hit, he is pushed too."],
  },
  tinker_rearm: {
    use: "Channeled: reset your abilities and items. Use it to cast your kit again.",
    notes: ["It does not reset some items, such as Rearm itself."],
  },
  // ===== Sniper =====
  sniper_shrapnel: {
    use: "Rain shrapnel on an area; damages and slows. Use it to hold ground and to farm.",
    notes: ["It gives vision of the area and does not damage buildings."],
  },
  sniper_headshot: {
    use: "Passive: attacks can deal bonus damage and knock back, slowing the target. Stay at max range.",
  },
  sniper_take_aim: {
    use: "Passive range, and an active that raises your range and Headshot chance at the cost of speed and vision. Use it to win long-range fights.",
  },
  sniper_assassinate: {
    use: "Lock on to a target and fire after a short delay for big damage and a mini-stun. Use it to finish heroes.",
    notes: ["The crosshair is visible to allies only.", "It refreshes when you kill a hero."],
  },
  // ===== Queen of Pain =====
  queenofpain_shadow_strike: {
    use: "A poisoned dagger that damages over time and slows. Use it to harass and to chase.",
    notes: ["Targets below 25% health can be denied by allies."],
  },
  queenofpain_blink: {
    use: "Short teleport. Use it to engage, escape and dodge projectiles.",
  },
  queenofpain_scream_of_pain: {
    use: "A scream that damages nearby enemies; 25% of the hero damage is reflected to you. Use it to harass and to clear waves.",
  },
  queenofpain_sonic_wave: {
    use: "A huge wave of sound that damages and knocks enemies back. Use it to finish a hero or to push enemies away.",
  },
  // ===== Phantom Assassin =====
  phantom_assassin_stifling_dagger: {
    use: "Throw a dagger that slows and deals attack damage with item effects. Use it to chase and to finish.",
  },
  phantom_assassin_phantom_strike: {
    use: "Teleport to a unit; if it is an enemy you gain attack speed. Use it to engage and to escape.",
  },
  phantom_assassin_immaterial: {
    use: "Passive: gain evasion. Makes you hard to kill with right-click.",
  },
  phantom_assassin_coup_de_grace: {
    use: "Passive: attacks can give you Deadly Focus, guaranteeing a critical hit. Stifling Dagger has a bonus chance to trigger it.",
  },
  // ===== Pugna =====
  pugna_nether_blast: {
    use: "Delayed blast that damages enemies and buildings. Use it to push and to harass.",
    notes: ["The damage is delayed by 0.8s."],
  },
  pugna_decrepify: {
    use: "Banish a unit so it cannot attack or be attacked; enemies take extra magic damage, allies get healed more. Use it to save an ally or to isolate an enemy.",
    notes: ["It can be cast on your Nether Ward."],
  },
  pugna_nether_ward: {
    use: "A ward that damages heroes for casting spells, more for expensive spells. Place it where enemy casters will fight.",
    notes: ["It deals damage before the spell is cast, so a dead caster's spell fails."],
  },
  pugna_life_drain: {
    use: "Channeled: drain an enemy's health to heal yourself, or give health to an ally. Use it to heal in a fight.",
  },
  // ===== Templar Assassin =====
  templar_assassin_refraction: {
    use: "A limited number of damage barriers and bonus damage. Use it before a fight.",
    notes: ["HP removal bypasses it."],
  },
  templar_assassin_meld: {
    use: "Become invisible while still; the first attack deals bonus damage and cuts armor. Use it to ambush.",
    notes: ["Any action except staying still breaks it.", "It does not reduce armor on towers."],
  },
  templar_assassin_psi_blades: {
    use: "Passive: your attacks have more range and split to units behind the target. Position so enemies line up.",
    notes: ["Attack effects like Bash only apply to the main target."],
  },
  templar_assassin_psionic_trap: {
    use: "Place invisible traps; spring them to slow enemies. Use them to hold a choke or to chase.",
    notes: ["Traps last indefinitely."],
  },
  // ===== Spectre =====
  spectre_spectral_dagger: {
    use: "Throw a dagger that damages and slows and leaves a path you can walk with speed and phasing. Use it to chase and to escape.",
    notes: ["The path lets you pass through impassable terrain."],
  },
  spectre_shadow_step: {
    use: "Send an illusion to follow and attack a target; use Reality to teleport to it. Use it to engage from far away.",
  },
  spectre_dispersion: {
    use: "Passive: reflects part of the damage you take to nearby enemies. Makes you strong when focused.",
    notes: ["It reflects all damage types as the same type."],
  },
  spectre_haunt: {
    use: "Ultimate: send illusions at all enemy heroes; use Reality to teleport to one. Use it to start a fight or to join one from anywhere.",
    notes: ["The illusions take extra damage."],
  },
  // ===== Spirit Breaker =====
  spirit_breaker_charge_of_darkness: {
    use: "Charge at an enemy anywhere on the map; everything you pass through is hit by a Greater Bash. Use it to start a fight or to pick off a hero.",
    notes: ["You pass through trees, cliffs and units.", "The cooldown starts when the charge ends."],
  },
  spirit_breaker_bulldoze: {
    use: "Speed and status resistance. Use it while charging or to get through a disable.",
  },
  spirit_breaker_greater_bash: {
    use: "Passive: attacks can stun and knock back, dealing damage based on your move speed. The faster you are the more it hits.",
    notes: ["It does not stack with Skull Basher.", "Break stops the passive chance."],
  },
  spirit_breaker_nether_strike: {
    use: "Ultimate: appear behind a target and Greater Bash it with bonus damage. Use it to kill a hero.",
  },
  // ===== Silencer =====
  silencer_curse_of_the_silent: {
    use: "Area curse that damages and slows; the duration extends when enemies cast. Use it to punish casters.",
  },
  silencer_glaives_of_wisdom: {
    use: "Your attacks steal intelligence and deal bonus damage based on yours. Use it to harass and to farm.",
  },
  silencer_last_word: {
    use: "Enchant a target; if it casts a spell or the timer ends it takes damage and is silenced. Use it on casters.",
  },
  silencer_global_silence: {
    use: "Silences every enemy hero on the map. Use it to start a fight or to stop a team from casting.",
    notes: ["It works on invisible and debuff-immune units, but gaining debuff immunity removes it."],
  },
  // ===== Shadow Demon =====
  shadow_demon_disruption: {
    use: "Banish a unit for a short time; two illusions of it appear when it returns. Use it to save an ally or to remove an enemy.",
    notes: ["It always creates the illusions, even on allies."],
  },
  shadow_demon_shadow_poison: {
    use: "Poison in a line that builds in stacks; release it for big damage. Use it to chip heroes in lane.",
  },
  shadow_demon_disseminate: {
    use: "Whenever the target takes damage, nearby enemies take a portion. Use it on a target your team is hitting.",
  },
  shadow_demon_demonic_purge: {
    use: "Remove an enemy's buffs and slow it; it takes damage at the end. Use it to catch a hero.",
    notes: ["The slow starts at 100% and fades to 20%."],
  },
  // ===== Treant Protector =====
  treant_natures_grasp: {
    use: "Vines that slow and damage enemies who walk through them. Use it to cover retreats and to chase.",
  },
  treant_leech_seed: {
    use: "Attacks plant a seed that damages, roots and disarms, and heals your allies. Use it to hold a hero and sustain.",
  },
  treant_living_armor: {
    use: "Heals a hero or building and blocks damage. Use it on a tower or an ally in a fight.",
    notes: ["Instances of damage below 10 are ignored."],
  },
  treant_overgrowth: {
    use: "Ultimate: vines damage and hold enemies in place, stopping blinks and attacks. Use it when your team is ready.",
    notes: ["It works on debuff-immune units, but gaining immunity afterward breaks it."],
  },
  // ===== Rubick =====
  rubick_telekinesis: {
    use: "Lift an enemy into the air, then throw them. Use it to set up a stun or to move a target.",
    notes: ["The lifted unit is stunned and does not take the landing stun."],
  },
  rubick_fade_bolt: {
    use: "A bolt that jumps between enemies, damaging them and reducing their damage. Use it to weaken a team.",
  },
  rubick_arcane_supremacy: {
    use: "Passive: larger cast range and spell amplification. Makes your stolen spells stronger.",
  },
  rubick_spell_steal: {
    use: "Steal the last spell an enemy cast and use it as your own. Use it right after an enemy casts something good.",
    notes: ["You cannot steal item abilities.", "You steal the Shard version if you have a Shard."],
  },
  // ===== Slark =====
  slark_pounce: {
    use: "Leap forward and leash the first hero you hit. Use it to catch a target.",
    notes: ["Debuff-immune units cannot be leashed."],
  },
  slark_saltwater_shiv: {
    use: "Steal an enemy's movement speed, regeneration and healing. Use it on a target you are chasing.",
  },
  slark_dark_pact: {
    use: "Purge debuffs and pulse damage around you; you only take part of it. Use it to break a disable.",
    notes: ["You cannot kill yourself with it."],
  },
  slark_shadow_dance: {
    use: "Hide yourself when not seen by the enemy; gain speed and regeneration. Use it to escape and to ambush.",
  },
  // ===== Troll Warlord =====
  troll_warlord_whirling_axes_melee: {
    use: "Hurl axes around you to damage and blind enemies. Use it in melee form.",
  },
  troll_warlord_berserkers_rage: {
    use: "Toggle between ranged and melee forms. In melee your attacks can ensnare; in ranged they can maim.",
    notes: ["You can toggle without interrupting channeling."],
  },
  troll_warlord_fervor: {
    use: "Passive: attack speed grows with each hit on the same target. Do not switch targets.",
    notes: ["Break stops new stacks."],
  },
  troll_warlord_battle_trance: {
    use: "Ultimate: you keep attacking the nearest enemy, with lifesteal, speed and status resistance, and you cannot be slowed while attacking. Use it to win a fight.",
    notes: ["You cannot die from damage while it lasts, but Culling Blade still kills."],
  },
  // ===== Timbersaw =====
  shredder_whirling_death: {
    use: "Spin to damage enemies and cut trees; heroes lose primary attribute. Use it to harass and to clear waves.",
    notes: ["It deals bonus damage per tree destroyed."],
  },
  shredder_timber_chain: {
    use: "Fire a chain into a tree and pull yourself to it. Use it to escape, engage and to cross terrain.",
  },
  shredder_reactive_armor: {
    use: "Passive: each time you are attacked you gain regeneration and armor. Stay in melee fights.",
    notes: ["Attacks by heroes count 4 times."],
  },
  shredder_chakram: {
    use: "Throw a saw blade that damages and slows enemies in an area. Use it to hold a group or to push.",
    notes: ["It returns if you run out of mana or move too far."],
  },
  // ===== Tusk =====
  tusk_ice_shards: {
    use: "Launch a ball of ice that damages and then forms a barrier. Use it to block an escape or to trap enemies.",
  },
  tusk_snowball: {
    use: "Roll into a snowball (allies can join) that stuns and damages. Use it to engage with your team.",
    notes: ["It breaks after a maximum of 3 seconds."],
  },
  tusk_tag_team: {
    use: "A debuff aura that makes enemies take bonus physical damage and be slowed when attacked. Use it when your team is attacking.",
  },
  tusk_walrus_punch: {
    use: "A critical strike with true strike that launches the target into the air. Use it on a key target.",
  },
  // ===== Skywrath Mage =====
  skywrath_mage_arcane_bolt: {
    use: "A slow bolt that deals damage based on your intelligence. Use it to harass and to finish.",
  },
  skywrath_mage_concussive_shot: {
    use: "A long-range shot that hits the closest hero and slows. Use it to chase and to harass.",
  },
  skywrath_mage_ancient_seal: {
    use: "Silences a target and makes it take more spell damage. Use it before you burst.",
  },
  skywrath_mage_mystic_flare: {
    use: "Ultimate: damage spread among heroes in the area, so it is better on a single target. Use it on a disabled hero.",
    notes: ["It destroys illusions."],
  },
  // ===== Techies =====
  techies_sticky_bomb: {
    use: "Lob a bomb that sticks to a hero, slowing it, then explodes. Use it to chase and to zone.",
  },
  techies_reactive_tazer: {
    use: "Charge an ally with speed; enemies who attack them are disarmed and dispelled. Use it to save an ally.",
  },
  techies_suicide: {
    use: "Blast Off: leap into enemies, detonating for damage and a stun. Use it to engage.",
    notes: ["The self-damage is non-lethal."],
  },
  techies_land_mines: {
    use: "Plant invisible mines that detonate when enemies stay near. Place them on routes and around objectives.",
    notes: ["They cannot be placed within 350 of another mine."],
  },
  // ===== Terrorblade =====
  terrorblade_conjure_image: {
    use: "Create an illusion of you that deals damage. Use it to push and to fight.",
  },
  terrorblade_metamorphosis: {
    use: "Turn into a demon with a ranged attack; nearby illusions transform too. Use it to fight and to push.",
  },
  terrorblade_sunder: {
    use: "Swap a percentage of health with an enemy hero. Use it to save yourself or to kill a hero.",
  },
  terrorblade_reflection: {
    use: "Creates reflections of enemy heroes that attack them and slow them. Use it to start a fight.",
  },
  // ===== Phoenix =====
  phoenix_icarus_dive: {
    use: "Dive in an arc, damaging and slowing enemies, then return. Use it to engage and to escape.",
    notes: ["You can attack and cast while diving."],
  },
  phoenix_fire_spirits: {
    use: "Summon fire spirits you can launch at an area; they slow enemy attack speed. Use it to harass and to fight.",
  },
  phoenix_sun_ray: {
    use: "Beam that damages enemies and heals allies, at the cost of your health. Use it in fights or to heal a teammate.",
    notes: ["You are rooted and disarmed while it fires.", "It is cancelled if you are stunned or silenced."],
  },
  phoenix_supernova: {
    use: "Ultimate: become a sun that stuns when it explodes. Use it when enemies cannot kill the egg.",
    notes: ["Creeps and illusions deal only a quarter of their damage to the sun."],
  },
  // ===== Pangolier =====
  pangolier_swashbuckle: {
    use: "Dash and slash enemies along a line. Use it to engage and to deal damage.",
    notes: ["It performs instant attacks, so Lucky Shot can proc."],
  },
  pangolier_shield_crash: {
    use: "Jump and slam, damaging enemies and gaining a barrier if you hit a hero. Use it to engage and to absorb damage.",
  },
  pangolier_lucky_shot: {
    use: "Passive: a chance to slow attack speed and reduce armor on any damage you deal.",
  },
  pangolier_gyroshell: {
    use: "Roll into a debuff-immune ball that knocks back and stuns. Use it to initiate and to dodge disables.",
    notes: ["It gives 80% magic resistance while rolling."],
  },
  // ===== Snapfire =====
  snapfire_scatterblast: {
    use: "A wide blast that damages and slows. Stronger at point-blank range.",
  },
  snapfire_firesnap_cookie: {
    use: "Feed a cookie to yourself or an ally; they hop and stun enemies where they land. Use it to engage or escape.",
  },
  snapfire_lil_shredder: {
    use: "Five rapid attacks that reduce armor and give range. Use it to burst a target.",
  },
  snapfire_mortimer_kisses: {
    use: "Ultimate: a barrage of firespit that slows and burns an area. Use it on a group that cannot easily leave.",
  },
  // ===== Ringmaster =====
  ringmaster_tame_the_beasts: {
    use: "Channeled whip: damages and scares enemies; longer channel means more damage and fear but less radius. Use it to clear a crowd.",
  },
  ringmaster_the_box: {
    use: "Pack yourself or an ally into a box that is untargetable but cannot act. Use it to save an ally.",
  },
  ringmaster_impalement: {
    use: "Throw a dagger that damages, slows and makes the target bleed. Use it to poke and to finish.",
  },
  ringmaster_wheel: {
    use: "Ultimate: roll a wheel that knocks enemies aside and damages and slows. Use it to control an area.",
  },
  // ===== Primal Beast =====
  primal_beast_trample: {
    use: "Stomp over everything, damaging enemies for every 140 units you travel; you are disarmed. Use it to chase and to farm.",
  },
  primal_beast_onslaught: {
    use: "Charge up, then run in a direction, stunning enemies on impact. Use it to engage.",
    notes: ["The longer the charge, the farther you go."],
  },
  primal_beast_uproar: {
    use: "Passive: hero damage gives stacks; activate to roar, slow enemies and gain damage and armor. Use it when you have stacks.",
    notes: ["You cannot cast it with no stacks.", "Break stops new stacks."],
  },
  primal_beast_pulverize: {
    use: "Ultimate: grab a hero and slam it repeatedly, damaging and mini-stunning those around. Use it to hold a key target.",
    notes: ["It fully disables the target while channeled."],
  },
  // ===== Vengeful Spirit =====
  vengefulspirit_magic_missile: {
    use: "A missile that stuns and damages. Use it to start a kill or stop a runner.",
  },
  vengefulspirit_wave_of_terror: {
    use: "A wave that lowers enemies' attack damage and armor, and shows the path ahead. Use it to weaken a team before a fight.",
    notes: ["The debuff does not stack; recasting refreshes it."],
  },
  vengefulspirit_command_aura: {
    use: "Passive aura that boosts nearby allies' damage (25% more for you). Stay near your carry.",
    notes: ["Break disables it."],
  },
  vengefulspirit_nether_swap: {
    use: "Swap places with a hero, friend or enemy. Use it to save an ally, to pull an enemy into your team, or to escape.",
    notes: ["It interrupts channeling on the target.", "You and swapped allies get a barrier equal to the damage dealt."],
  },
  // ===== Windranger =====
  windrunner_shackleshot: {
    use: "Shackle a target to an enemy or tree behind it, stunning it. Line up a tree or a second hero first.",
    notes: ["It can stun two enemies at once.", "Without a tree or unit behind, the stun is only 0.6s."],
  },
  windrunner_powershot: {
    use: "Charge a powerful arrow; the longer you charge, the more damage. Use it to poke and to finish.",
    notes: ["It destroys trees and slows enemies along its path."],
  },
  windrunner_windrun: {
    use: "Speed and evasion against physical attacks. Use it to escape and to chase.",
  },
  windrunner_focusfire: {
    use: "Channel extra attack speed on a single target, at lower damage. Use it to kill a hero or a tower.",
    notes: ["You can move while attacking.", "A Hold Position order pauses your attacks."],
  },
  // ===== Zeus =====
  zuus_arc_lightning: {
    use: "Lightning that jumps between enemy units. Use it to harass and to clear waves.",
  },
  zuus_lightning_bolt: {
    use: "Call a bolt on an enemy for damage and a mini-stun with True Sight. Use it to find invisible units and to finish heroes.",
    notes: ["It can interrupt channeling.", "Ground-targeted, it hits the closest enemy hero."],
  },
  zuus_heavenly_jump: {
    use: "Leap forward and shock the nearest enemy, slowing it. Use it to chase and to reposition.",
  },
  zuus_thundergods_wrath: {
    use: "Strike every enemy hero anywhere on the map with True Sight first. Use it to finish heroes and to reveal invisible ones.",
  },
  // ===== Witch Doctor =====
  witch_doctor_paralyzing_cask: {
    use: "A cask that bounces between enemies, stunning and damaging with more damage on each bounce. Use it to start a fight.",
    notes: ["A target can be hit again only if another unit is hit in between."],
  },
  witch_doctor_voodoo_restoration: {
    use: "Toggle healing aura that costs mana each second. Turn it on when allies need healing.",
    notes: ["It heals in 0.33s intervals and can heal spell-immune allies."],
  },
  witch_doctor_maledict: {
    use: "Curses heroes in a small area for damage over time plus bursts based on health lost. Use it on a group before a fight.",
    notes: ["If health goes up above its starting value the burst deals 0."],
  },
  witch_doctor_death_ward: {
    use: "Ultimate: channel a deadly ward that attacks enemy heroes. Use it on a group while your team protects you.",
    notes: ["The ward can be controlled to attack a specific target.", "Interrupting you destroys it, though it lasts 5s after you stop."],
  },
  // ===== Warlock =====
  warlock_fatal_bonds: {
    use: "Bind several enemies; part of the damage one takes is felt by the others. Use it before a fight.",
    notes: ["Shared damage keeps the same type as the source."],
  },
  warlock_shadow_word: {
    use: "Curse a unit: it deals damage to nearby enemies and heals nearby allies. Use it on yourself or an ally to heal, or on an enemy to damage.",
  },
  warlock_upheaval: {
    use: "Channeled slow that grows stronger the longer you channel. Use it to hold enemies in place.",
    notes: ["The slow depends on how long you channeled, not how long the enemy stood there."],
  },
  warlock_rain_of_chaos: {
    use: "Chaotic Offering: summon a Golem that stuns enemies on arrival and fights for you. Use it to start a fight.",
    notes: ["It destroys trees in its area."],
  },
  // ===== Venomancer =====
  venomancer_venomous_gale: {
    use: "A ball of venom that poisons and slows in a line. Use it to harass and to chase.",
    notes: ["It can be lethal.", "Damage over time ticks every 3 seconds."],
  },
  venomancer_snakebite: {
    use: "A snake bites a target, dealing damage and a toxin; if the target attacks while infected it takes the initial damage again. Use it on a carry.",
  },
  venomancer_plague_ward: {
    use: "Summon a plague ward that attacks enemies and structures. Use it to push and to scout.",
    notes: ["The ward is immune to magic."],
  },
  venomancer_noxious_plague: {
    use: "Infect an enemy with a plague that slows and damages by max health; when it ends, debuffs spread to nearby enemies. Use it on a tanky target.",
  },
  // ===== Wraith King =====
  skeleton_king_hellfire_blast: {
    use: "Wraithfire Blast: stun then damage over time and slow; your skeletons attack the target. Use it to start a kill.",
  },
  skeleton_king_bone_guard: {
    use: "Gain charges from kills, then summon skeletons by spending them. Use it before a fight.",
    notes: ["Break stops new charges."],
  },
  skeleton_king_mortal_strike: {
    use: "Passive: a cooldown-based bonus damage on attack. Great for burst on a single target.",
  },
  skeleton_king_reincarnation: {
    use: "Ultimate: come back to life when you die and slow nearby enemies. Dive in and fight knowing you can revive.",
    notes: ["You need enough mana, or you will not revive.", "It triggers before an Aegis."],
  },
  // ===== Viper =====
  viper_poison_attack: {
    use: "Your attacks poison, stacking a slow and magic resistance reduction. Use it to chase and to wear down a target.",
    notes: ["It stacks up to 6 times."],
  },
  viper_nethertoxin: {
    use: "A poison area that does more damage the longer enemies stay and slows their attack speed. Use it to zone.",
    notes: ["Multiple areas do not stack."],
  },
  viper_corrosive_skin: {
    use: "Passive: enemies that damage you take damage and are slowed in attack speed; you gain magic resistance. Makes you hard to attack.",
    notes: ["It triggers on all damage types."],
  },
  viper_viper_strike: {
    use: "Slow, disable passives and poison on a target. Use it to lock down a hero.",
  },
  // ===== Weaver =====
  weaver_the_swarm: {
    use: "Beetles latch on to enemies and reduce their armor. Use it to weaken a hero and to farm.",
    notes: ["Beetles can be killed by attacks; heroes deal double damage to them."],
  },
  weaver_shukuchi: {
    use: "Turn invisible with max speed and damage enemies you pass through. Use it to escape and to chase.",
    notes: ["It disjoints projectiles on cast if the enemy has no True Sight."],
  },
  weaver_geminate_attack: {
    use: "Passive: you attack twice. Attack from range and keep up pressure.",
  },
  weaver_time_lapse: {
    use: "Warp back to where you were 5 seconds ago, regaining health and mana. Use it to escape or to heal.",
    notes: ["It applies a strong dispel and disjoints projectiles."],
  },
  // ===== Ursa =====
  ursa_earthshock: {
    use: "Leap and slam, damaging and slowing nearby enemies. Use it to chase and to start a fight.",
  },
  ursa_overpower: {
    use: "A burst of attack speed and slow resistance for a number of attacks. Use it when you start hitting.",
    notes: ["A missed attack still uses a charge."],
  },
  ursa_fury_swipes: {
    use: "Each attack on the same target adds damage. Stay on one target.",
    notes: ["The bonus is lost if you do not attack the target for a few seconds.", "Break stops new stacks."],
  },
  ursa_enrage: {
    use: "Damage reduction and status resistance with a strong dispel. Use it to survive when focused or disabled.",
  },
  // ===== Undying =====
  undying_decay: {
    use: "Steal strength from heroes in an area and damage them. Use it to harass and to make you tankier.",
    notes: ["The strength lasts a while and stacks.", "It does extra damage to creeps."],
  },
  undying_soul_rip: {
    use: "Rip health from nearby units to heal an ally or hurt an enemy. Use it when many units are around.",
    notes: ["It can heal your Tombstone."],
  },
  undying_tombstone: {
    use: "Summon a tombstone that spawns zombies next to enemies. Use it to hold an area and to start fights.",
    notes: ["The Tombstone is spell immune, but Soul Rip can heal it."],
  },
  undying_flesh_golem: {
    use: "Ultimate: become a golem with strength, speed and attacks that slow and amplify damage. Use it for fights.",
  },
  // ===== Visage =====
  visage_grave_chill: {
    use: "Drain an enemy's move and attack speed and keep it for you and your familiars. Use it on a target you are chasing.",
  },
  visage_soul_assumption: {
    use: "Collect charges when nearby heroes take damage, then release them. Use it after a big hit in a fight.",
    notes: ["You only gain charges from damage between 2 and 3000."],
  },
  visage_gravekeepers_cloak: {
    use: "Passive layers of protection that fall when damaged and recover over time. Makes you tough early in a fight.",
    notes: ["Familiars within 900 range get the protection too.", "Break stops new layers."],
  },
  visage_summon_familiars: {
    use: "Summon two Familiars who can turn to stone to stun enemies. Use them to start a fight.",
    notes: ["Casting again replaces them."],
  },
  // ===== Underlord =====
  abyssal_underlord_firestorm: {
    use: "Waves of fire damage enemies in an area and burn them. Use it to harass and to clear waves.",
  },
  abyssal_underlord_pit_of_malice: {
    use: "A pit that roots and damages enemies who enter, periodically. Use it to hold a target or to block a path.",
  },
  abyssal_underlord_atrophy_aura: {
    use: "Passive aura that lowers nearby enemies' damage and boosts your damage when they die. Great for a team fighting near you.",
    notes: ["Break disables it."],
  },
  abyssal_underlord_dark_portal: {
    use: "Open two portals your team can channel through. Use it to start a fight, to rotate, and to escape.",
    notes: ["Portals must be at least 1500 apart.", "Enemies can also use them, and they see where they open."],
  },
  // ===== Winter Wyvern =====
  winter_wyvern_arctic_burn: {
    use: "Fly with extra attack range and slow enemies with a freezing attack. Use it to chase and to skirmish.",
    notes: ["It lets you fly over terrain.", "The damage and slow can be dispelled."],
  },
  winter_wyvern_splinter_blast: {
    use: "A ball of ice that bursts into splinters around the target, slowing enemies. Use it to hit groups.",
    notes: ["The main target is unaffected; those around it are."],
  },
  winter_wyvern_cold_embrace: {
    use: "Cocoon an ally: they heal each second and take no physical damage. Use it to save an ally from physical attackers.",
  },
  winter_wyvern_winters_curse: {
    use: "Freeze an enemy; its allies are forced to attack it with extra attack speed. Use it on a hero surrounded by enemies.",
    notes: ["If the target dies to its allies you get the kill.", "It only pierces the spell immunity of the primary target."],
  },
  // ===== Void Spirit =====
  void_spirit_aether_remnant: {
    use: "Place a remnant that pulls in enemies who cross its gaze. Use it to trap and to set up Dissimilate.",
    notes: ["Aim the vector direction so enemies walk through its path."],
  },
  void_spirit_dissimilate: {
    use: "Vanish into portals, then reappear in one, damaging enemies. Use it to escape or to engage.",
    notes: ["You are invulnerable and hidden while it lasts.", "A move order picks which portal you reappear in."],
  },
  void_spirit_resonant_pulse: {
    use: "A shield that absorbs physical damage plus a damaging pulse. The shield grows with each hero hit. Use it in fights.",
  },
  void_spirit_astral_step: {
    use: "Rift to a location, attacking everything along the path and marking enemies. Use it to engage and to finish.",
    notes: ["Astral Step attacks do not cleave.", "It does not disjoint projectiles."],
  },
};

// Hero-wide notes added to the overview under the skill order.
export const HERO_OVERVIEW: Record<string, string> = {
  kez: "Kez swaps between Katana and Sai with Switch Discipline. Each Katana ability levels together with its Sai partner (Echo Slash/Falcon Rush, Grappling Claw/Talon Toss, Kazurai Katana/Shodo Sai, Raptor Dance/Raven's Veil), so the order above levels both. Using one puts its partner on cooldown.",
  largo: "Amphibian Rhapsody swaps your ability bar to three songs (Bullbelly Blitz, Hotfeet Hustle, Island Elixir). Songs only work if you strum on the beat, and every good strum builds Groovin' stacks.",
};