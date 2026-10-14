// What each hero brings that items can answer, and which items answer it.
// Every ability named in HERO_TAGS is checked against the current game data by test/notes.test.ts.

export type CounterTag =
  | "invisibility"
  | "evasion"
  | "heavy_healing"
  | "magic_burst"
  | "physical_burst"
  | "targeted_disable"
  | "big_disable"
  | "mobility"
  | "strong_passive"
  | "defensive_saves"
  | "illusions"
  | "summons"
  | "channeling";

export const TAG_LABEL: Record<CounterTag, string> = {
  invisibility: "invisibility",
  evasion: "evasion",
  heavy_healing: "healing",
  magic_burst: "magic damage",
  physical_burst: "physical damage",
  targeted_disable: "targeted disable",
  big_disable: "big disable",
  mobility: "mobility",
  strong_passive: "passive",
  defensive_saves: "save items",
  illusions: "illusions",
  summons: "summons",
  channeling: "channeled spell",
};

/** Items that answer each tag, with the reason shown in tooltips. Keys are internal item names. */
export const ITEM_COUNTERS: { item: string; tag: CounterTag; reason: string }[] = [
  { item: "item_dust", tag: "invisibility", reason: "Reveals invisible enemies in an area for a short time. Cheap answer for a fight or gank." },
  { item: "item_ward_sentry", tag: "invisibility", reason: "Gives true sight in an area. Place on paths and fight areas the invisible hero uses." },
  { item: "item_gem", tag: "invisibility", reason: "Permanent true sight around the carrier. Drops on death, so give it to a hero who dies rarely." },
  { item: "item_monkey_king_bar", tag: "evasion", reason: "Most attacks pierce evasion." },
  { item: "item_bloodthorn", tag: "evasion", reason: "Silences, and attacks on the silenced target have True Strike." },
  { item: "item_spirit_vessel", tag: "heavy_healing", reason: "Reduces healing and regeneration on the target." },
  { item: "item_skadi", tag: "heavy_healing", reason: "Attacks reduce the target's health restoration and slow it." },
  { item: "item_shivas_guard", tag: "physical_burst", reason: "Armor plus an aura that lowers enemy attack speed." },
  { item: "item_black_king_bar", tag: "magic_burst", reason: "Spell immunity and magic resistance block most magic damage." },
  { item: "item_black_king_bar", tag: "big_disable", reason: "Spell immunity stops most stuns and disables during the fight." },
  { item: "item_pipe", tag: "magic_burst", reason: "Team-wide magic damage barrier. Best when several enemies deal magic damage." },
  { item: "item_glimmer_cape", tag: "magic_burst", reason: "Invisibility and a magic damage barrier on an ally." },
  { item: "item_ghost", tag: "physical_burst", reason: "Makes the target immune to attacks for a short time." },
  { item: "item_solar_crest", tag: "physical_burst", reason: "Gives an ally armor and a barrier that absorbs physical damage." },
  { item: "item_heavens_halberd", tag: "physical_burst", reason: "Disarms an enemy right-clicker for several seconds." },
  { item: "item_blade_mail", tag: "physical_burst", reason: "Returns damage to attackers, punishing heroes who focus you." },
  { item: "item_sphere", tag: "targeted_disable", reason: "Blocks one targeted spell every few seconds." },
  { item: "item_lotus_orb", tag: "targeted_disable", reason: "Reflects targeted spells and applies a basic dispel." },
  { item: "item_orchid", tag: "mobility", reason: "Silence stops escape spells before they can be cast." },
  { item: "item_sheepstick", tag: "mobility", reason: "Hex stops spells and items, including escapes." },
  { item: "item_rod_of_atos", tag: "mobility", reason: "Roots the target so it cannot walk or blink away." },
  { item: "item_abyssal_blade", tag: "mobility", reason: "Stun that goes through spell immunity." },
  { item: "item_silver_edge", tag: "strong_passive", reason: "Applies Break, turning off the target's passive abilities." },
  { item: "item_nullifier", tag: "defensive_saves", reason: "Dispels the target and stops them using items like Ghost Scepter, Eul's or Glimmer." },
  { item: "item_mjollnir", tag: "illusions", reason: "Chain lightning hits many illusions at once." },
  { item: "item_radiance", tag: "illusions", reason: "Constant burn damage wears down illusions around you." },
  { item: "item_bfury", tag: "illusions", reason: "Cleave damages groups of illusions (melee heroes only)." },
  { item: "item_orchid", tag: "channeling", reason: "Silence interrupts a channeled spell." },
  { item: "item_bloodthorn", tag: "channeling", reason: "Silence interrupts a channeled spell." },
  { item: "item_sheepstick", tag: "channeling", reason: "Hex interrupts a channeled spell." },
  { item: "item_abyssal_blade", tag: "channeling", reason: "The stun interrupts a channel, even through debuff immunity." },
  { item: "item_cyclone", tag: "channeling", reason: "Cast on the enemy, the cyclone interrupts the channel." },
  { item: "item_mjollnir", tag: "summons", reason: "Chain lightning clears groups of summoned units." },
  { item: "item_radiance", tag: "summons", reason: "Constant burn damage clears summoned units." },
  { item: "item_bfury", tag: "summons", reason: "Cleave clears groups of summoned units (melee heroes only)." },
];

/** Keyed by short hero name. ability = the ability responsible (display name), if any. */
export const HERO_TAGS: Record<string, { tag: CounterTag; ability?: string }[]> = {
  abaddon: [{ tag: "heavy_healing", ability: "Mist Coil" }, { tag: "heavy_healing", ability: "Borrowed Time" }], // Abaddon
  abyssal_underlord: [{ tag: "big_disable", ability: "Pit of Malice" }, { tag: "mobility", ability: "Fiend's Gate" }], // Underlord
  alchemist: [{ tag: "heavy_healing", ability: "Chemical Rage" }, { tag: "targeted_disable", ability: "Unstable Concoction" }, { tag: "physical_burst" }], // Alchemist
  ancient_apparition: [{ tag: "targeted_disable", ability: "Cold Feet" }, { tag: "magic_burst", ability: "Ice Blast" }], // Ancient Apparition
  antimage: [{ tag: "mobility", ability: "Blink" }, { tag: "strong_passive", ability: "Mana Break" }, { tag: "physical_burst" }], // Anti-Mage
  arc_warden: [{ tag: "magic_burst", ability: "Spark Wraith" }], // Arc Warden
  axe: [{ tag: "big_disable", ability: "Berserker's Call" }, { tag: "strong_passive", ability: "Counter Helix" }], // Axe
  bane: [{ tag: "targeted_disable", ability: "Fiend's Grip" }, { tag: "targeted_disable", ability: "Nightmare" }, { tag: "channeling", ability: "Fiend's Grip" }], // Bane
  batrider: [{ tag: "targeted_disable", ability: "Flaming Lasso" }, { tag: "mobility", ability: "Firefly" }], // Batrider
  beastmaster: [{ tag: "big_disable", ability: "Primal Roar" }, { tag: "summons", ability: "Summon Raptors" }, { tag: "summons", ability: "Summon Razorback" }], // Beastmaster
  bloodseeker: [{ tag: "targeted_disable", ability: "Rupture" }, { tag: "heavy_healing", ability: "Sanguivore" }, { tag: "physical_burst" }], // Bloodseeker
  bounty_hunter: [{ tag: "invisibility", ability: "Shadow Walk" }], // Bounty Hunter
  brewmaster: [{ tag: "evasion", ability: "Drunken Brawler" }, { tag: "summons", ability: "Primal Split" }], // Brewmaster
  bristleback: [{ tag: "strong_passive", ability: "Bristleback" }], // Bristleback
  broodmother: [{ tag: "summons", ability: "Spawn Spiderlings" }, { tag: "mobility", ability: "Spin Web" }, { tag: "physical_burst" }], // Broodmother
  centaur: [{ tag: "big_disable", ability: "Hoof Stomp" }, { tag: "strong_passive", ability: "Retaliate" }], // Centaur Warrunner
  chaos_knight: [{ tag: "illusions", ability: "Phantasm" }, { tag: "targeted_disable", ability: "Chaos Bolt" }, { tag: "physical_burst", ability: "Chaos Strike" }], // Chaos Knight
  chen: [{ tag: "summons", ability: "Holy Persuasion" }, { tag: "heavy_healing", ability: "Hand of God" }], // Chen
  clinkz: [{ tag: "invisibility", ability: "Skeleton Walk" }, { tag: "summons", ability: "Burning Army" }, { tag: "physical_burst" }], // Clinkz
  crystal_maiden: [{ tag: "targeted_disable", ability: "Frostbite" }, { tag: "magic_burst", ability: "Freezing Field" }, { tag: "channeling", ability: "Freezing Field" }], // Crystal Maiden
  dark_seer: [{ tag: "big_disable", ability: "Vacuum" }, { tag: "illusions", ability: "Wall of Replica" }], // Dark Seer
  dark_willow: [{ tag: "targeted_disable", ability: "Cursed Crown" }, { tag: "big_disable", ability: "Terrorize" }, { tag: "mobility", ability: "Shadow Realm" }], // Dark Willow
  dawnbreaker: [{ tag: "heavy_healing", ability: "Luminosity" }, { tag: "mobility", ability: "Solar Guardian" }, { tag: "channeling", ability: "Solar Guardian" }], // Dawnbreaker
  dazzle: [{ tag: "heavy_healing", ability: "Shadow Wave" }], // Dazzle
  death_prophet: [{ tag: "big_disable", ability: "Silence" }, { tag: "heavy_healing", ability: "Spirit Siphon" }], // Death Prophet
  disruptor: [{ tag: "big_disable", ability: "Static Storm" }, { tag: "big_disable", ability: "Kinetic Field" }], // Disruptor
  doom_bringer: [{ tag: "targeted_disable", ability: "Doom" }], // Doom
  dragon_knight: [{ tag: "targeted_disable", ability: "Dragon Tail" }, { tag: "heavy_healing", ability: "Dragon Blood" }, { tag: "physical_burst", ability: "Elder Dragon Form" }], // Dragon Knight
  drow_ranger: [{ tag: "strong_passive", ability: "Marksmanship" }, { tag: "physical_burst", ability: "Marksmanship" }, { tag: "channeling", ability: "Multishot" }], // Drow Ranger
  earth_spirit: [{ tag: "mobility", ability: "Rolling Boulder" }], // Earth Spirit
  earthshaker: [{ tag: "big_disable", ability: "Echo Slam" }, { tag: "big_disable", ability: "Fissure" }], // Earthshaker
  elder_titan: [{ tag: "big_disable", ability: "Echo Stomp" }, { tag: "channeling", ability: "Echo Stomp" }], // Elder Titan
  ember_spirit: [{ tag: "mobility", ability: "Fire Remnant" }], // Ember Spirit
  enchantress: [{ tag: "summons", ability: "Enchant" }, { tag: "heavy_healing", ability: "Nature's Attendants" }, { tag: "strong_passive", ability: "Untouchable" }], // Enchantress
  enigma: [{ tag: "big_disable", ability: "Black Hole" }, { tag: "summons", ability: "Demonic Summoning" }, { tag: "channeling", ability: "Black Hole" }], // Enigma
  faceless_void: [{ tag: "big_disable", ability: "Chronosphere" }, { tag: "mobility", ability: "Time Walk" }, { tag: "strong_passive", ability: "Time Lock" }, { tag: "physical_burst" }], // Faceless Void
  furion: [{ tag: "summons", ability: "Nature's Call" }, { tag: "mobility", ability: "Teleportation" }], // Nature's Prophet
  grimstroke: [{ tag: "targeted_disable", ability: "Phantom's Embrace" }], // Grimstroke
  gyrocopter: [{ tag: "physical_burst", ability: "Flak Cannon" }, { tag: "magic_burst", ability: "Rocket Barrage" }], // Gyrocopter
  hoodwink: [{ tag: "evasion", ability: "Scurry" }, { tag: "mobility", ability: "Scurry" }], // Hoodwink
  huskar: [{ tag: "heavy_healing", ability: "Berserker's Blood" }, { tag: "strong_passive", ability: "Berserker's Blood" }, { tag: "magic_burst", ability: "Burning Spear" }], // Huskar
  invoker: [{ tag: "invisibility", ability: "Ghost Walk" }, { tag: "big_disable", ability: "Tornado" }, { tag: "magic_burst" }], // Invoker
  jakiro: [{ tag: "big_disable", ability: "Ice Path" }, { tag: "magic_burst", ability: "Macropyre" }], // Jakiro
  juggernaut: [{ tag: "heavy_healing", ability: "Healing Ward" }, { tag: "physical_burst", ability: "Omnislash" }], // Juggernaut
  keeper_of_the_light: [{ tag: "magic_burst", ability: "Illuminate" }, { tag: "channeling", ability: "Illuminate" }], // Keeper of the Light
  kez: [{ tag: "mobility", ability: "Grappling Claw" }, { tag: "physical_burst" }], // Kez
  kunkka: [{ tag: "big_disable", ability: "Torrent" }, { tag: "physical_burst", ability: "Tidebringer" }], // Kunkka
  largo: [{ tag: "heavy_healing", ability: "Island Elixir" }, { tag: "targeted_disable", ability: "Catchy Lick" }], // Largo
  legion_commander: [{ tag: "targeted_disable", ability: "Duel" }, { tag: "physical_burst", ability: "Duel" }, { tag: "heavy_healing", ability: "Moment of Courage" }], // Legion Commander
  leshrac: [{ tag: "magic_burst", ability: "Pulse Nova" }], // Leshrac
  lich: [{ tag: "magic_burst", ability: "Chain Frost" }, { tag: "targeted_disable", ability: "Sinister Gaze" }, { tag: "channeling", ability: "Sinister Gaze" }], // Lich
  life_stealer: [{ tag: "heavy_healing", ability: "Feast" }, { tag: "strong_passive", ability: "Feast" }], // Lifestealer
  lina: [{ tag: "magic_burst", ability: "Laguna Blade" }, { tag: "magic_burst", ability: "Dragon Slave" }], // Lina
  lion: [{ tag: "targeted_disable", ability: "Hex" }, { tag: "targeted_disable", ability: "Earth Spike" }, { tag: "magic_burst", ability: "Finger of Death" }, { tag: "channeling", ability: "Mana Drain" }], // Lion
  lone_druid: [{ tag: "summons", ability: "Summon Spirit Bear" }, { tag: "physical_burst" }], // Lone Druid
  luna: [{ tag: "physical_burst", ability: "Moon Glaives" }, { tag: "magic_burst", ability: "Eclipse" }], // Luna
  lycan: [{ tag: "summons", ability: "Summon Wolves" }, { tag: "physical_burst", ability: "Shapeshift" }, { tag: "mobility", ability: "Shapeshift" }], // Lycan
  magnataur: [{ tag: "big_disable", ability: "Reverse Polarity" }, { tag: "physical_burst", ability: "Empower" }], // Magnus
  marci: [{ tag: "physical_burst", ability: "Unleash" }, { tag: "mobility", ability: "Rebound" }], // Marci
  mars: [{ tag: "big_disable", ability: "Arena Of Blood" }], // Mars
  medusa: [{ tag: "big_disable", ability: "Stone Gaze" }, { tag: "magic_burst", ability: "Mystic Snake" }], // Medusa
  meepo: [{ tag: "summons", ability: "Divided We Stand" }, { tag: "big_disable", ability: "Earthbind" }, { tag: "mobility", ability: "Poof" }, { tag: "channeling", ability: "Poof" }], // Meepo
  mirana: [{ tag: "invisibility", ability: "Moonlight Shadow" }, { tag: "targeted_disable", ability: "Sacred Arrow" }, { tag: "mobility", ability: "Leap" }], // Mirana
  monkey_king: [{ tag: "mobility", ability: "Tree Dance" }, { tag: "physical_burst", ability: "Jingu Mastery" }, { tag: "heavy_healing", ability: "Jingu Mastery" }], // Monkey King
  morphling: [{ tag: "mobility", ability: "Waveform" }, { tag: "physical_burst" }], // Morphling
  muerta: [{ tag: "magic_burst", ability: "Pierce the Veil" }, { tag: "targeted_disable", ability: "Dead Shot" }], // Muerta
  naga_siren: [{ tag: "illusions", ability: "Mirror Image" }, { tag: "big_disable", ability: "Song of the Siren" }, { tag: "targeted_disable", ability: "Ensnare" }], // Naga Siren
  necrolyte: [{ tag: "heavy_healing", ability: "Death Pulse" }, { tag: "magic_burst", ability: "Reaper's Scythe" }], // Necrophos
  nevermore: [{ tag: "magic_burst", ability: "Requiem of Souls" }, { tag: "physical_burst", ability: "Necromastery" }], // Shadow Fiend
  night_stalker: [{ tag: "targeted_disable", ability: "Crippling Fear" }], // Night Stalker
  nyx_assassin: [{ tag: "invisibility", ability: "Vendetta" }, { tag: "magic_burst", ability: "Mind Flare" }], // Nyx Assassin
  obsidian_destroyer: [{ tag: "magic_burst", ability: "Sanity's Eclipse" }, { tag: "targeted_disable", ability: "Astral Imprisonment" }], // Outworld Devourer
  ogre_magi: [{ tag: "targeted_disable", ability: "Fireblast" }], // Ogre Magi
  omniknight: [{ tag: "heavy_healing", ability: "Purification" }], // Omniknight
  oracle: [{ tag: "heavy_healing", ability: "False Promise" }, { tag: "heavy_healing", ability: "Purifying Flames" }, { tag: "channeling", ability: "Fortune's End" }], // Oracle
  pangolier: [{ tag: "mobility", ability: "Rolling Thunder" }, { tag: "mobility", ability: "Swashbuckle" }], // Pangolier
  phantom_assassin: [{ tag: "evasion", ability: "Blur" }, { tag: "physical_burst", ability: "Coup de Grace" }, { tag: "strong_passive", ability: "Coup de Grace" }, { tag: "mobility", ability: "Phantom Strike" }], // Phantom Assassin
  phantom_lancer: [{ tag: "illusions", ability: "Juxtapose" }, { tag: "illusions", ability: "Doppelganger" }, { tag: "mobility", ability: "Doppelganger" }], // Phantom Lancer
  phoenix: [{ tag: "heavy_healing", ability: "Sun Ray" }, { tag: "big_disable", ability: "Supernova" }, { tag: "mobility", ability: "Icarus Dive" }], // Phoenix
  primal_beast: [{ tag: "targeted_disable", ability: "Pulverize" }, { tag: "mobility", ability: "Onslaught" }, { tag: "channeling", ability: "Pulverize" }], // Primal Beast
  puck: [{ tag: "mobility", ability: "Illusory Orb" }, { tag: "mobility", ability: "Phase Shift" }, { tag: "big_disable", ability: "Dream Coil" }], // Puck
  pudge: [{ tag: "targeted_disable", ability: "Dismember" }, { tag: "targeted_disable", ability: "Meat Hook" }, { tag: "channeling", ability: "Dismember" }], // Pudge
  pugna: [{ tag: "magic_burst", ability: "Nether Blast" }, { tag: "heavy_healing", ability: "Life Drain" }, { tag: "channeling", ability: "Life Drain" }], // Pugna
  queenofpain: [{ tag: "mobility", ability: "Blink" }, { tag: "magic_burst", ability: "Sonic Wave" }, { tag: "magic_burst", ability: "Scream Of Pain" }], // Queen of Pain
  rattletrap: [{ tag: "mobility", ability: "Hookshot" }, { tag: "big_disable", ability: "Power Cogs" }], // Clockwerk
  razor: [{ tag: "physical_burst", ability: "Static Link" }], // Razor
  riki: [{ tag: "invisibility", ability: "Cloak and Dagger" }, { tag: "mobility", ability: "Blink Strike" }, { tag: "channeling", ability: "Tricks of the Trade" }], // Riki
  ringmaster: [{ tag: "big_disable", ability: "Wheel of Wonder" }, { tag: "big_disable", ability: "Tame the Beasts" }, { tag: "channeling", ability: "Tame the Beasts" }], // Ring Master
  rubick: [{ tag: "targeted_disable", ability: "Telekinesis" }], // Rubick
  sand_king: [{ tag: "invisibility", ability: "Sand Storm" }, { tag: "big_disable", ability: "Burrowstrike" }, { tag: "magic_burst", ability: "Epicenter" }], // Sand King
  shadow_demon: [{ tag: "targeted_disable", ability: "Disruption" }], // Shadow Demon
  shadow_shaman: [{ tag: "targeted_disable", ability: "Hex" }, { tag: "targeted_disable", ability: "Shackles" }, { tag: "summons", ability: "Mass Serpent Ward" }, { tag: "channeling", ability: "Shackles" }], // Shadow Shaman
  shredder: [{ tag: "mobility", ability: "Timber Chain" }, { tag: "magic_burst", ability: "Chakram" }], // Timbersaw
  silencer: [{ tag: "big_disable", ability: "Global Silence" }, { tag: "targeted_disable", ability: "Last Word" }], // Silencer
  skeleton_king: [{ tag: "targeted_disable", ability: "Wraithfire Blast" }, { tag: "heavy_healing", ability: "Vampiric Spirit" }, { tag: "physical_burst", ability: "Mortal Strike" }], // Wraith King
  skywrath_mage: [{ tag: "magic_burst", ability: "Mystic Flare" }, { tag: "magic_burst", ability: "Arcane Bolt" }], // Skywrath Mage
  slardar: [{ tag: "big_disable", ability: "Slithereen Crush" }, { tag: "physical_burst", ability: "Bash of the Deep" }], // Slardar
  slark: [{ tag: "mobility", ability: "Pounce" }, { tag: "heavy_healing", ability: "Shadow Dance" }, { tag: "strong_passive", ability: "Essence Shift" }], // Slark
  snapfire: [{ tag: "magic_burst", ability: "Mortimer Kisses" }], // Snapfire
  sniper: [{ tag: "physical_burst", ability: "Headshot" }], // Sniper
  spectre: [{ tag: "physical_burst", ability: "Desolate" }, { tag: "mobility", ability: "Haunt" }, { tag: "strong_passive", ability: "Dispersion" }, { tag: "illusions", ability: "Haunt" }], // Spectre
  spirit_breaker: [{ tag: "mobility", ability: "Charge of Darkness" }, { tag: "targeted_disable", ability: "Nether Strike" }, { tag: "strong_passive", ability: "Greater Bash" }], // Spirit Breaker
  storm_spirit: [{ tag: "mobility", ability: "Ball Lightning" }, { tag: "magic_burst", ability: "Ball Lightning" }, { tag: "targeted_disable", ability: "Electric Vortex" }], // Storm Spirit
  sven: [{ tag: "physical_burst", ability: "God's Strength" }, { tag: "big_disable", ability: "Storm Hammer" }], // Sven
  techies: [{ tag: "invisibility", ability: "Proximity Mines" }, { tag: "magic_burst", ability: "Blast Off!" }], // Techies
  templar_assassin: [{ tag: "invisibility", ability: "Meld" }, { tag: "physical_burst", ability: "Psi Blades" }], // Templar Assassin
  terrorblade: [{ tag: "illusions", ability: "Conjure Image" }, { tag: "physical_burst", ability: "Metamorphosis" }], // Terrorblade
  tidehunter: [{ tag: "big_disable", ability: "Ravage" }, { tag: "strong_passive", ability: "Kraken Shell" }], // Tidehunter
  tinker: [{ tag: "magic_burst", ability: "Laser" }, { tag: "channeling", ability: "Rearm" }], // Tinker
  tiny: [{ tag: "magic_burst", ability: "Avalanche" }, { tag: "physical_burst", ability: "Grow" }], // Tiny
  treant: [{ tag: "invisibility", ability: "Nature's Guise" }, { tag: "heavy_healing", ability: "Living Armor" }, { tag: "big_disable", ability: "Overgrowth" }], // Treant Protector
  troll_warlord: [{ tag: "physical_burst", ability: "Battle Trance" }, { tag: "heavy_healing", ability: "Battle Trance" }, { tag: "strong_passive", ability: "Fervor" }], // Troll Warlord
  tusk: [{ tag: "targeted_disable", ability: "Walrus PUNCH!" }, { tag: "mobility", ability: "Snowball" }], // Tusk
  undying: [{ tag: "heavy_healing", ability: "Soul Rip" }, { tag: "summons", ability: "Tombstone" }], // Undying
  ursa: [{ tag: "physical_burst", ability: "Enrage" }, { tag: "strong_passive", ability: "Fury Swipes" }], // Ursa
  vengefulspirit: [{ tag: "targeted_disable", ability: "Magic Missile" }, { tag: "mobility", ability: "Nether Swap" }], // Vengeful Spirit
  venomancer: [{ tag: "summons", ability: "Plague Ward" }, { tag: "magic_burst", ability: "Noxious Plague" }], // Venomancer
  viper: [{ tag: "strong_passive", ability: "Corrosive Skin" }], // Viper
  visage: [{ tag: "summons", ability: "Summon Familiars" }, { tag: "magic_burst", ability: "Soul Assumption" }], // Visage
  void_spirit: [{ tag: "mobility", ability: "Astral Step" }, { tag: "mobility", ability: "Dissimilate" }], // Void Spirit
  warlock: [{ tag: "summons", ability: "Chaotic Offering" }, { tag: "big_disable", ability: "Chaotic Offering" }, { tag: "heavy_healing", ability: "Shadow Word" }, { tag: "channeling", ability: "Upheaval" }], // Warlock
  weaver: [{ tag: "invisibility", ability: "Shukuchi" }, { tag: "heavy_healing", ability: "Time Lapse" }, { tag: "physical_burst", ability: "Geminate Attack" }], // Weaver
  windrunner: [{ tag: "evasion", ability: "Windrun" }, { tag: "targeted_disable", ability: "Shackleshot" }, { tag: "physical_burst", ability: "Focus Fire" }, { tag: "channeling", ability: "Powershot" }], // Windranger
  winter_wyvern: [{ tag: "big_disable", ability: "Winter's Curse" }, { tag: "heavy_healing", ability: "Cold Embrace" }], // Winter Wyvern
  wisp: [{ tag: "heavy_healing", ability: "Tether" }, { tag: "mobility", ability: "Relocate" }], // Io
  witch_doctor: [{ tag: "targeted_disable", ability: "Paralyzing Cask" }, { tag: "heavy_healing", ability: "Voodoo Restoration" }, { tag: "magic_burst", ability: "Maledict" }, { tag: "channeling", ability: "Death Ward" }], // Witch Doctor
  zuus: [{ tag: "magic_burst", ability: "Thundergod's Wrath" }, { tag: "magic_burst", ability: "Lightning Bolt" }], // Zeus
};

// ---------------------------------------------------------------------------
// Hero abilities that answer something, and what beats each item.
// Every ability here is checked against the current game data (test/notes.test.ts); each one's "how"
// is taken from its own 7.41f description (knowledge/game/heroes.json).

/** How an ability or item answers a threat. */
export type CounterHow =
  | "true_sight" // reveals invisible units
  | "true_strike" // attacks can't miss
  | "heal_cut" // stops or reduces healing
  | "magic_resist" // magic resistance / immunity to magic damage
  | "disarm" // stops attacks
  | "physical_block" // blocks physical damage
  | "dispel_ally" // strong dispel on an ally: removes stuns and other disables
  | "dispel_self" // strong dispel on yourself
  | "spell_reflect" // blocks or reflects targeted spells
  | "debuff_immune" // debuff immunity
  | "silence" // stops spells (not items)
  | "root" // stops walking and blinking
  | "hex" // stops spells, items and attacks
  | "leash" // limits how far the target can move
  | "break" // turns off passives
  | "dispel_enemy" // removes an enemy's buffs (Ghost Scepter, Glimmer Cape, Eul's...)
  | "kills_illusions" // destroys illusions instantly
  | "multi_hit" // hits many units at once (illusions, summons)
  | "armor_cut" // reduces enemy armor
  | "mana_burn" // burns enemy mana
  | "stun" // stuns or similar disables (sleep, taunt, fear) that interrupt channeled spells
  | "attack_cut" // makes enemy attacks miss, slower or weaker
  | "damage_reduction" // takes less damage, or can't die for a while
  | "area_damage"; // damages every enemy in an area (clears illusions and summons)

/** Which kinds of answer deal with each hero tag. */
export const TAG_ANSWERS: Record<CounterTag, CounterHow[]> = {
  invisibility: ["true_sight"],
  evasion: ["true_strike"],
  heavy_healing: ["heal_cut"],
  magic_burst: ["magic_resist", "damage_reduction"],
  physical_burst: ["disarm", "physical_block", "attack_cut", "damage_reduction"],
  targeted_disable: ["spell_reflect", "dispel_ally", "dispel_self"],
  big_disable: ["debuff_immune", "dispel_ally", "dispel_self"],
  mobility: ["silence", "root", "hex", "leash"],
  strong_passive: ["break"],
  defensive_saves: ["dispel_enemy"],
  illusions: ["kills_illusions", "multi_hit", "area_damage"],
  summons: ["multi_hit", "area_damage"],
  channeling: ["stun", "silence", "hex"],
};

/** Hero abilities that answer something. needs = only with Aghanim's Scepter/Shard. */
export const ABILITY_COUNTERS: { hero: string; ability: string; how: CounterHow; needs?: "Scepter" | "Shard"; reason: string }[] = [
  // true sight
  { hero: "zuus", ability: "Lightning Bolt", how: "true_sight", reason: "Gives True Sight around the target for a moment." },
  { hero: "zuus", ability: "Thundergod's Wrath", how: "true_sight", reason: "Gives True Sight around every enemy hero it hits." },
  { hero: "slardar", ability: "Corrosive Haze", how: "true_sight", reason: "Gives True Sight of the target." },
  { hero: "bounty_hunter", ability: "Track", how: "true_sight", reason: "Gives True Sight of the tracked hero." },
  { hero: "bloodseeker", ability: "Thirst", how: "true_sight", reason: "True Sight of enemy heroes below 25% health." },
  { hero: "drow_ranger", ability: "Gust", how: "true_sight", reason: "Reveals invisible enemies it hits." },
  { hero: "meepo", ability: "Earthbind", how: "true_sight", reason: "Reveals invisible units it roots." },
  // true strike
  { hero: "tusk", ability: "Walrus PUNCH!", how: "true_strike", reason: "The punch can't miss." },
  { hero: "monkey_king", ability: "Boundless Strike", how: "true_strike", reason: "The strike can't miss." },
  { hero: "mars", ability: "God's Rebuke", how: "true_strike", reason: "The hit can't miss." },
  { hero: "kez", ability: "Talon Toss", how: "true_strike", reason: "The thrown Sai can't miss." },
  // healing reduction
  { hero: "ancient_apparition", ability: "Ice Blast", how: "heal_cut", reason: "Stops almost all healing and regeneration, and shatters low targets." },
  { hero: "doom_bringer", ability: "Doom", how: "heal_cut", reason: "The target can't heal or cast spells." },
  { hero: "pudge", ability: "Rot", how: "heal_cut", needs: "Scepter", reason: "Reduces enemy health restoration." },
  { hero: "drow_ranger", ability: "Frost Arrows", how: "heal_cut", needs: "Scepter", reason: "Stacks reduce enemy health restoration." },
  { hero: "oracle", ability: "Rain of Destiny", how: "heal_cut", needs: "Shard", reason: "Enemies in the rain receive less healing." },
  // magic resistance
  { hero: "oracle", ability: "Fate's Edict", how: "magic_resist", reason: "Gives an ally 100% magic resistance (but disarms them)." },
  { hero: "antimage", ability: "Counterspell", how: "magic_resist", reason: "Passive magic resistance." },
  { hero: "life_stealer", ability: "Rage", how: "magic_resist", reason: "Extra magic resistance while raging." },
  { hero: "juggernaut", ability: "Blade Fury", how: "magic_resist", reason: "80% magic resistance while spinning." },
  // disarm / physical block
  { hero: "oracle", ability: "Fate's Edict", how: "disarm", reason: "Disarms the target." },
  { hero: "invoker", ability: "Deafening Blast", how: "disarm", reason: "Knocks back and disarms enemies hit." },
  { hero: "treant", ability: "Leech Seed", how: "disarm", reason: "Roots and disarms the target briefly." },
  { hero: "techies", ability: "Reactive Tazer", how: "disarm", reason: "Enemies that attack the ally are disarmed." },
  { hero: "winter_wyvern", ability: "Cold Embrace", how: "physical_block", reason: "The frozen ally takes no physical damage." },
  // dispels that remove disables
  { hero: "abaddon", ability: "Aphotic Shield", how: "dispel_ally", reason: "Strong dispel on the ally, plus a damage barrier." },
  { hero: "oracle", ability: "False Promise", how: "dispel_ally", reason: "Strong dispel on the ally, and delays damage taken." },
  { hero: "legion_commander", ability: "Press The Attack", how: "dispel_ally", reason: "Strong dispel on the ally." },
  { hero: "ursa", ability: "Enrage", how: "dispel_self", reason: "Removes debuffs from Ursa." },
  { hero: "slark", ability: "Dark Pact", how: "dispel_self", reason: "Removes most debuffs from Slark." },
  { hero: "weaver", ability: "Time Lapse", how: "dispel_self", reason: "Removes most debuffs and returns Weaver to where it was 5 seconds ago." },
  { hero: "abaddon", ability: "Borrowed Time", how: "dispel_self", reason: "Removes debuffs and turns damage into healing." },
  { hero: "antimage", ability: "Counterspell", how: "spell_reflect", reason: "When activated, blocks and reflects targeted spells." },
  { hero: "life_stealer", ability: "Rage", how: "debuff_immune", reason: "Debuff immunity while raging." },
  { hero: "juggernaut", ability: "Blade Fury", how: "debuff_immune", reason: "Debuff immunity while spinning." },
  // stop escapes
  { hero: "silencer", ability: "Global Silence", how: "silence", reason: "Silences every enemy on the map." },
  { hero: "silencer", ability: "Last Word", how: "silence", reason: "Silences the target." },
  { hero: "skywrath_mage", ability: "Ancient Seal", how: "silence", reason: "Silences the target." },
  { hero: "drow_ranger", ability: "Gust", how: "silence", reason: "Silences and knocks back enemies hit." },
  { hero: "puck", ability: "Waning Rift", how: "silence", reason: "Silences enemies nearby." },
  { hero: "night_stalker", ability: "Crippling Fear", how: "silence", reason: "Silences enemies near Night Stalker." },
  { hero: "disruptor", ability: "Static Storm", how: "silence", reason: "Silences enemies in the area." },
  { hero: "bloodseeker", ability: "Blood Rite", how: "silence", reason: "Silences enemies in the area after a delay." },
  { hero: "grimstroke", ability: "Phantom's Embrace", how: "silence", reason: "Silences the target while the phantom is attached." },
  { hero: "kez", ability: "Talon Toss", how: "silence", reason: "Silences the target." },
  { hero: "crystal_maiden", ability: "Frostbite", how: "root", reason: "Roots the target." },
  { hero: "meepo", ability: "Earthbind", how: "root", reason: "Roots enemies in an area." },
  { hero: "naga_siren", ability: "Ensnare", how: "root", reason: "Stops the target moving or blinking." },
  { hero: "treant", ability: "Overgrowth", how: "root", reason: "Stops enemies moving, blinking, going invisible or attacking." },
  { hero: "abyssal_underlord", ability: "Pit of Malice", how: "root", reason: "Roots enemies in the pit." },
  { hero: "medusa", ability: "Gorgon's Grasp", how: "root", reason: "Roots and reveals enemies hit." },
  { hero: "dark_willow", ability: "Bramble Maze", how: "root", reason: "Roots enemies that walk into a bramble." },
  { hero: "ember_spirit", ability: "Searing Chains", how: "root", reason: "Holds nearby enemies in place." },
  { hero: "lone_druid", ability: "Entangle", how: "root", reason: "Roots enemies at 5 stacks; rooted enemies can't blink." },
  { hero: "lion", ability: "Hex", how: "hex", reason: "Disables spells and attacks." },
  { hero: "shadow_shaman", ability: "Hex", how: "hex", reason: "Disables spells and attacks." },
  { hero: "slark", ability: "Pounce", how: "leash", reason: "Leashes the hero hit so it can't move far." },
  { hero: "batrider", ability: "Flaming Lasso", how: "leash", reason: "Drags the target; it can't move, attack or use abilities." },
  // break
  { hero: "hoodwink", ability: "Sharpshooter", how: "break", reason: "Applies Break to the hero hit." },
  { hero: "doom_bringer", ability: "Doom", how: "break", needs: "Scepter", reason: "Applies Break." },
  { hero: "naga_siren", ability: "Ensnare", how: "break", needs: "Scepter", reason: "Applies Break." },
  { hero: "shadow_demon", ability: "Demonic Purge", how: "break", needs: "Scepter", reason: "Applies Break." },
  { hero: "phantom_assassin", ability: "Fan of Knives", how: "break", needs: "Scepter", reason: "Applies Break to enemies hit." },
  // dispel enemy buffs
  { hero: "doom_bringer", ability: "Doom", how: "dispel_enemy", reason: "Dispels the target when cast." },
  { hero: "shadow_demon", ability: "Demonic Purge", how: "dispel_enemy", reason: "Keeps removing the target's buffs." },
  { hero: "oracle", ability: "Fortune's End", how: "dispel_enemy", reason: "Removes buffs from enemies in the area." },
  { hero: "enchantress", ability: "Enchant", how: "dispel_enemy", reason: "Dispels an enemy hero." },
  { hero: "winter_wyvern", ability: "Winter's Curse", how: "dispel_enemy", reason: "Dispels the target before freezing it." },
  { hero: "troll_warlord", ability: "Whirling Axes (Ranged)", how: "dispel_enemy", needs: "Scepter", reason: "Dispels enemies hit." },
  { hero: "sven", ability: "Storm Hammer", how: "dispel_enemy", needs: "Scepter", reason: "Basic dispel on the target." },
  // armor reduction and mana burn
  { hero: "slardar", ability: "Corrosive Haze", how: "armor_cut", reason: "Reduces the target's armor." },
  { hero: "dazzle", ability: "Weave", how: "armor_cut", reason: "Dazzle's spells reduce enemy armor." },
  { hero: "templar_assassin", ability: "Meld", how: "armor_cut", reason: "The attack that breaks Meld reduces armor." },
  { hero: "antimage", ability: "Mana Break", how: "mana_burn", reason: "Attacks burn mana." },
  { hero: "nyx_assassin", ability: "Mana Burn", how: "mana_burn", reason: "Nyx's damage burns mana." },
  { hero: "nyx_assassin", ability: "Mind Flare", how: "mana_burn", reason: "Burns part of the target's mana." },
  // stuns and other disables that interrupt channeled spells
  { hero: "antimage", ability: "Mana Void", how: "stun", reason: "Mini-stuns the main target." },
  { hero: "bane", ability: "Nightmare", how: "stun", reason: "Puts the target to sleep." },
  { hero: "bane", ability: "Fiend's Grip", how: "stun", reason: "Disables the target while channeled." },
  { hero: "axe", ability: "Berserker's Call", how: "stun", reason: "Taunts nearby enemies into attacking Axe." },
  { hero: "earthshaker", ability: "Fissure", how: "stun", reason: "Stuns enemies along the line." },
  { hero: "earthshaker", ability: "Aftershock", how: "stun", reason: "Stuns nearby enemies whenever Earthshaker casts a spell." },
  { hero: "mirana", ability: "Sacred Arrow", how: "stun", reason: "Stuns the first enemy hit." },
  { hero: "morphling", ability: "Adaptive Strike", how: "stun", reason: "Can stun the target." },
  { hero: "puck", ability: "Dream Coil", how: "stun", reason: "Stuns when cast and when the coil snaps." },
  { hero: "pudge", ability: "Dismember", how: "stun", reason: "Disables the target while channeled." },
  { hero: "sand_king", ability: "Burrowstrike", how: "stun", reason: "Stuns enemies in the line." },
  { hero: "sven", ability: "Storm Hammer", how: "stun", reason: "Stuns enemies around the target." },
  { hero: "tiny", ability: "Avalanche", how: "stun", reason: "Stuns enemies in the area." },
  { hero: "vengefulspirit", ability: "Magic Missile", how: "stun", reason: "Stuns the target." },
  { hero: "vengefulspirit", ability: "Nether Swap", how: "stun", reason: "Interrupts channeling on the target." },
  { hero: "windrunner", ability: "Shackleshot", how: "stun", reason: "Stuns if the target is next to a tree or another unit." },
  { hero: "zuus", ability: "Lightning Bolt", how: "stun", reason: "Mini-stuns the target." },
  { hero: "kunkka", ability: "Torrent", how: "stun", reason: "Stuns enemies after a short delay." },
  { hero: "kunkka", ability: "Ghostship", how: "stun", reason: "Stuns enemies where the ship crashes." },
  { hero: "lina", ability: "Light Strike Array", how: "stun", reason: "Stuns enemies after a short delay." },
  { hero: "lion", ability: "Earth Spike", how: "stun", reason: "Stuns enemies in a line." },
  { hero: "slardar", ability: "Slithereen Crush", how: "stun", reason: "Stuns nearby enemies." },
  { hero: "tidehunter", ability: "Ravage", how: "stun", reason: "Stuns all nearby enemies." },
  { hero: "witch_doctor", ability: "Paralyzing Cask", how: "stun", reason: "Stuns each enemy it bounces to." },
  { hero: "lich", ability: "Sinister Gaze", how: "stun", reason: "Hypnotizes the target." },
  { hero: "enigma", ability: "Malefice", how: "stun", reason: "Stuns the target several times." },
  { hero: "sniper", ability: "Assassinate", how: "stun", reason: "Mini-stuns the target." },
  { hero: "necrolyte", ability: "Reaper's Scythe", how: "stun", reason: "Stuns the target." },
  { hero: "warlock", ability: "Chaotic Offering", how: "stun", reason: "Stuns enemies where the Golem lands." },
  { hero: "beastmaster", ability: "Primal Roar", how: "stun", reason: "Stuns the target." },
  { hero: "skeleton_king", ability: "Wraithfire Blast", how: "stun", reason: "Stuns the target." },
  { hero: "luna", ability: "Lucent Beam", how: "stun", reason: "Briefly stuns the target." },
  { hero: "dragon_knight", ability: "Dragon Tail", how: "stun", reason: "Stuns the target." },
  { hero: "rattletrap", ability: "Hookshot", how: "stun", reason: "Stuns enemies around the hooked unit." },
  { hero: "leshrac", ability: "Split Earth", how: "stun", reason: "Stuns enemies in the area." },
  { hero: "dark_seer", ability: "Normal Punch", how: "stun", needs: "Scepter", reason: "Stuns the hero hit." },
  { hero: "night_stalker", ability: "Void", how: "stun", reason: "At night, mini-stuns and interrupts channeling." },
  { hero: "bounty_hunter", ability: "Shadow Walk", how: "stun", reason: "The attack that breaks invisibility stuns." },
  { hero: "jakiro", ability: "Ice Path", how: "stun", reason: "Stuns enemies on the path." },
  { hero: "ancient_apparition", ability: "Cold Feet", how: "stun", reason: "Stuns the target if it doesn't move away in time." },
  { hero: "doom_bringer", ability: "Infernal Blade", how: "stun", reason: "Mini-stuns the target." },
  { hero: "spirit_breaker", ability: "Greater Bash", how: "stun", reason: "Attacks can stun." },
  { hero: "gyrocopter", ability: "Homing Missile", how: "stun", reason: "Stuns the target on impact." },
  { hero: "alchemist", ability: "Unstable Concoction", how: "stun", reason: "Stuns enemies around the target." },
  { hero: "chaos_knight", ability: "Chaos Bolt", how: "stun", reason: "Stuns the target." },
  { hero: "ogre_magi", ability: "Fireblast", how: "stun", reason: "Stuns the target." },
  { hero: "ogre_magi", ability: "Unrefined Fireblast", how: "stun", needs: "Scepter", reason: "Stuns the target." },
  { hero: "rubick", ability: "Telekinesis", how: "stun", reason: "Lifts the target, then stuns enemies where it lands." },
  { hero: "nyx_assassin", ability: "Impale", how: "stun", reason: "Stuns enemies in a line." },
  { hero: "visage", ability: "Summon Familiars", how: "stun", reason: "Familiars' Stone Form stuns enemies." },
  { hero: "medusa", ability: "Stone Gaze", how: "stun", reason: "Petrified enemies are stunned." },
  { hero: "centaur", ability: "Hoof Stomp", how: "stun", reason: "Stuns nearby enemies." },
  { hero: "magnataur", ability: "Reverse Polarity", how: "stun", reason: "Stuns all nearby enemies." },
  { hero: "magnataur", ability: "Horn Toss", how: "stun", needs: "Scepter", reason: "Stuns enemies tossed." },
  { hero: "tusk", ability: "Snowball", how: "stun", reason: "Stuns enemies in its path." },
  { hero: "tusk", ability: "Walrus Kick", how: "stun", needs: "Scepter", reason: "Stuns the enemy kicked." },
  { hero: "elder_titan", ability: "Echo Stomp", how: "stun", reason: "Knocks nearby enemies unconscious." },
  { hero: "techies", ability: "Blast Off!", how: "stun", reason: "Stuns enemies where Techies land." },
  { hero: "earth_spirit", ability: "Rolling Boulder", how: "stun", reason: "Stuns enemies hit." },
  { hero: "phoenix", ability: "Supernova", how: "stun", reason: "Stuns nearby enemies when it explodes." },
  { hero: "monkey_king", ability: "Boundless Strike", how: "stun", reason: "Stuns enemies in a line." },
  { hero: "dark_willow", ability: "Cursed Crown", how: "stun", reason: "Stuns the target and nearby enemies after a delay." },
  { hero: "dark_willow", ability: "Terrorize", how: "stun", reason: "Fears enemies in the area." },
  { hero: "pangolier", ability: "Rolling Thunder", how: "stun", reason: "Stuns enemies when they land." },
  { hero: "grimstroke", ability: "Ink Swell", how: "stun", reason: "Stuns enemies around the inked ally." },
  { hero: "hoodwink", ability: "Bushwhack", how: "stun", reason: "Stuns enemies near a tree." },
  { hero: "snapfire", ability: "Firesnap Cookie", how: "stun", reason: "Stuns enemies where the unit lands." },
  { hero: "snapfire", ability: "Spit Out", how: "stun", needs: "Scepter", reason: "Stuns enemies in a large area." },
  { hero: "mars", ability: "Spear of Mars", how: "stun", reason: "Stuns a hero pinned against a tree, building or cliff." },
  { hero: "dawnbreaker", ability: "Starbreaker", how: "stun", reason: "The final strike stuns." },
  { hero: "marci", ability: "Rebound", how: "stun", reason: "Stuns enemies where Marci lands." },
  { hero: "primal_beast", ability: "Onslaught", how: "stun", reason: "Stuns enemies hit." },
  { hero: "primal_beast", ability: "Pulverize", how: "stun", reason: "Disables the target and mini-stuns enemies nearby." },
  { hero: "primal_beast", ability: "Rock Throw", how: "stun", needs: "Shard", reason: "Stuns enemies hit." },
  { hero: "storm_spirit", ability: "Electric Vortex", how: "stun", reason: "Pulls the target, interrupting it." },
  { hero: "invoker", ability: "Cold Snap", how: "stun", reason: "Freezes the target each time it takes damage." },
  { hero: "obsidian_destroyer", ability: "Astral Imprisonment", how: "stun", reason: "Disables the target." },
  { hero: "naga_siren", ability: "Ensnare", how: "stun", reason: "Interrupts the target." },
  { hero: "winter_wyvern", ability: "Winter's Curse", how: "stun", reason: "Freezes the target." },
  { hero: "nevermore", ability: "Requiem of Souls", how: "stun", reason: "Fears enemies hit." },
  { hero: "muerta", ability: "Dead Shot", how: "stun", reason: "Fears heroes hit by the ricochet." },
  { hero: "ringmaster", ability: "Tame the Beasts", how: "stun", reason: "Fears enemies hit." },
  { hero: "viper", ability: "Viper Strike", how: "break", reason: "Disables the target's passives." },
  // more answers, each from the ability's own 7.41f text
  { hero: "riki", ability: "Smoke Screen", how: "attack_cut", reason: "Enemies in the smoke miss attacks." },
  { hero: "tinker", ability: "Laser", how: "attack_cut", reason: "Blinded targets miss all physical attacks." },
  { hero: "keeper_of_the_light", ability: "Blinding Light", how: "attack_cut", reason: "Blinded enemies miss some attacks." },
  { hero: "troll_warlord", ability: "Whirling Axes (Melee)", how: "attack_cut", reason: "Enemies hit miss some attacks." },
  { hero: "broodmother", ability: "Incapacitating Bite", how: "attack_cut", reason: "Bitten enemies sometimes miss attacks." },
  { hero: "arc_warden", ability: "Magnetic Field", how: "attack_cut", reason: "Allies inside evade attacks from outside the field." },
  { hero: "lycan", ability: "Howl", how: "attack_cut", reason: "Lowers enemy attack damage and armor." },
  { hero: "razor", ability: "Static Link", how: "attack_cut", reason: "Steals the target's attack damage." },
  { hero: "enchantress", ability: "Untouchable", how: "attack_cut", reason: "Slows the attacks of enemies hitting her." },
  { hero: "brewmaster", ability: "Thunder Clap", how: "attack_cut", reason: "Slows nearby enemies' attack rate." },
  { hero: "spectre", ability: "Dispersion", how: "damage_reduction", reason: "Takes less damage and reflects part of it." },
  { hero: "bristleback", ability: "Bristleback", how: "damage_reduction", reason: "Takes less damage from the sides and back." },
  { hero: "templar_assassin", ability: "Refraction", how: "damage_reduction", reason: "Avoids a number of damage instances." },
  { hero: "dazzle", ability: "Shallow Grave", how: "damage_reduction", reason: "The ally can't die while it lasts." },
  { hero: "faceless_void", ability: "Time Walk", how: "damage_reduction", reason: "Undoes damage taken in the last 2 seconds." },
  { hero: "omniknight", ability: "Guardian Angel", how: "physical_block", reason: "Allies nearby are immune to physical damage." },
  { hero: "omniknight", ability: "Repel", how: "debuff_immune", reason: "Debuff immunity and magic resistance." },
  { hero: "omniknight", ability: "Repel", how: "magic_resist", reason: "Gives magic resistance." },
  { hero: "huskar", ability: "Berserker's Blood", how: "magic_resist", reason: "Gains magic resistance as he loses health." },
  { hero: "void_spirit", ability: "Resonant Pulse", how: "physical_block", reason: "Shield absorbs physical damage." },
  { hero: "pugna", ability: "Decrepify", how: "disarm", reason: "The target can't attack (or be attacked)." },
  { hero: "pugna", ability: "Decrepify", how: "physical_block", reason: "Cast on an ally, it can't be attacked." },
  { hero: "death_prophet", ability: "Silence", how: "silence", reason: "Silences enemies in the area." },
  { hero: "huskar", ability: "Inner Fire", how: "silence", reason: "Silences and knocks back nearby enemies." },
  { hero: "riki", ability: "Smoke Screen", how: "silence", reason: "Silences enemies in the smoke." },
  { hero: "faceless_void", ability: "Chronosphere", how: "stun", reason: "Traps every enemy inside." },
  { hero: "faceless_void", ability: "Time Lock", how: "stun", reason: "Attacks can lock the target in time." },
  { hero: "largo", ability: "Frogstomp", how: "stun", reason: "Froglings mini-stun enemies in the area." },
  { hero: "void_spirit", ability: "Aether Remnant", how: "stun", reason: "Pulls in an enemy that crosses its gaze." },
  { hero: "keeper_of_the_light", ability: "Will-O-Wisp", how: "stun", needs: "Scepter", reason: "Draws enemies in, interrupting them." },
  { hero: "terrorblade", ability: "Terror Wave", how: "stun", needs: "Scepter", reason: "Fears enemy heroes hit." },
  { hero: "troll_warlord", ability: "Berserker's Rage", how: "root", reason: "Melee attacks can ensnare, stopping movement and mobility spells." },
  { hero: "furion", ability: "Sprout", how: "leash", reason: "Traps the target inside a ring of trees." },
  { hero: "enchantress", ability: "Little Friends", how: "root", needs: "Scepter", reason: "Roots the target." },
  { hero: "tinker", ability: "Warp Flare", how: "root", needs: "Shard", reason: "Teleports and roots the target." },
  { hero: "broodmother", ability: "Spinner's Snare", how: "root", needs: "Scepter", reason: "Heroes crossing a web line are rooted." },
  { hero: "largo", ability: "Catchy Lick", how: "dispel_enemy", reason: "Applies a basic dispel to the enemy licked." },
  { hero: "shredder", ability: "Chakram", how: "area_damage", reason: "Spinning blade damages every enemy around it." },
  { hero: "bristleback", ability: "Quill Spray", how: "area_damage", reason: "Damages every enemy around Bristleback." },
  { hero: "queenofpain", ability: "Scream Of Pain", how: "area_damage", reason: "Damages every enemy around her." },
  { hero: "queenofpain", ability: "Sonic Wave", how: "area_damage", reason: "Heavy damage to every enemy in a wide cone." },
  { hero: "razor", ability: "Plasma Field", how: "area_damage", reason: "Damages every enemy in a ring around Razor." },
  { hero: "wisp", ability: "Spirits", how: "area_damage", reason: "Exploding spirits damage every enemy in the area." },
  { hero: "death_prophet", ability: "Exorcism", how: "area_damage", reason: "Spirits attack nearby enemy units." },
  { hero: "venomancer", ability: "Venomous Gale", how: "area_damage", reason: "Poisons every enemy in a line." },
  { hero: "undying", ability: "Decay", how: "area_damage", reason: "Damages every enemy hero in the area and steals strength." },
  { hero: "clinkz", ability: "Burning Barrage", how: "multi_hit", needs: "Shard", reason: "Arrows hit every enemy in a line." },
  { hero: "furion", ability: "Wrath of Nature", how: "multi_hit", reason: "Bounces between enemies." },
  { hero: "chen", ability: "Hand of God", how: "debuff_immune", needs: "Scepter", reason: "While channeled, nearby allies are debuff immune." },
  { hero: "chen", ability: "Hand of God", how: "magic_resist", needs: "Scepter", reason: "While channeled, nearby allies get 60% magic resistance." },
  { hero: "phantom_lancer", ability: "Spirit Lance", how: "multi_hit", needs: "Scepter", reason: "Bounces once to another enemy." },
  // illusions and summons
  { hero: "lion", ability: "Hex", how: "kills_illusions", reason: "Destroys an illusion instantly." },
  { hero: "shadow_shaman", ability: "Hex", how: "kills_illusions", reason: "Destroys an illusion instantly." },
  { hero: "disruptor", ability: "Glimpse", how: "kills_illusions", reason: "Kills an illusion instantly." },
  { hero: "luna", ability: "Moon Glaives", how: "multi_hit", reason: "Attacks bounce between enemy units." },
  { hero: "medusa", ability: "Split Shot", how: "multi_hit", reason: "Attacks hit several enemies." },
  { hero: "gyrocopter", ability: "Flak Cannon", how: "multi_hit", reason: "Attacks hit every enemy around Gyrocopter." },
  { hero: "kunkka", ability: "Tidebringer", how: "multi_hit", reason: "Cleaves a large area." },
  { hero: "axe", ability: "Counter Helix", how: "multi_hit", reason: "Pure damage to all enemies around Axe." },
  { hero: "ember_spirit", ability: "Sleight of Fist", how: "multi_hit", reason: "Attacks every enemy in the area." },
];

/** What beats each item: items that answer it, kinds of hero ability that answer it, and a short reason. */
export const ITEM_COUNTERED_BY: { item: string; items: string[]; how: CounterHow[]; reason: string }[] = [
  { item: "item_invis_sword", items: ["item_dust", "item_ward_sentry", "item_gem"], how: ["true_sight"], reason: "Detection reveals you, and you lose invisibility when you attack or cast." },
  { item: "item_silver_edge", items: ["item_dust", "item_ward_sentry", "item_gem"], how: ["true_sight"], reason: "Detection reveals you, and you lose invisibility when you attack or cast." },
  { item: "item_glimmer_cape", items: ["item_dust", "item_ward_sentry", "item_gem", "item_nullifier"], how: ["true_sight", "dispel_enemy"], reason: "Detection reveals the target; dispels remove the cape's effect." },
  { item: "item_butterfly", items: ["item_monkey_king_bar", "item_bloodthorn"], how: ["true_strike"], reason: "These let attacks pierce its evasion." },
  { item: "item_ghost", items: ["item_nullifier"], how: ["dispel_enemy"], reason: "Magic damage still hits an ethereal hero, and dispels remove the effect." },
  { item: "item_cyclone", items: ["item_nullifier", "item_sheepstick"], how: ["hex"], reason: "Stop them using items before they can cast it on themselves." },
  { item: "item_wind_waker", items: ["item_nullifier", "item_sheepstick"], how: ["hex"], reason: "Stop them using items before they can cast it on themselves." },
  { item: "item_force_staff", items: ["item_nullifier", "item_sheepstick"], how: ["hex"], reason: "Stop them using items before they push away." },
  { item: "item_hurricane_pike", items: ["item_nullifier", "item_sheepstick"], how: ["hex"], reason: "Stop them using items before they push away." },
  { item: "item_blink", items: ["item_rod_of_atos", "item_sheepstick", "item_abyssal_blade"], how: ["root", "hex", "leash"], reason: "Damage puts Blink on a short cooldown; roots, hex and stuns stop it." },
  { item: "item_overwhelming_blink", items: ["item_rod_of_atos", "item_sheepstick", "item_abyssal_blade"], how: ["root", "hex", "leash"], reason: "Damage puts Blink on a short cooldown; roots, hex and stuns stop it." },
  { item: "item_swift_blink", items: ["item_rod_of_atos", "item_sheepstick", "item_abyssal_blade"], how: ["root", "hex", "leash"], reason: "Damage puts Blink on a short cooldown; roots, hex and stuns stop it." },
  { item: "item_arcane_blink", items: ["item_rod_of_atos", "item_sheepstick", "item_abyssal_blade"], how: ["root", "hex", "leash"], reason: "Damage puts Blink on a short cooldown; roots, hex and stuns stop it." },
  { item: "item_black_king_bar", items: ["item_abyssal_blade"], how: [], reason: "Physical attacks still hurt, and some stuns (like Abyssal Blade's) go through debuff immunity. Wait it out before using your disables." },
  { item: "item_sphere", items: [], how: [], reason: "Blocks one targeted spell: pop it with a cheap targeted spell or item first, then use your real disable." },
  { item: "item_lotus_orb", items: ["item_nullifier"], how: ["dispel_enemy"], reason: "Targeted spells cast on the shielded hero are sent back at you (the hero still takes them too): use area spells or wait it out." },
  { item: "item_manta", items: ["item_mjollnir", "item_radiance", "item_bfury", "item_sheepstick"], how: ["kills_illusions", "multi_hit"], reason: "Area damage and illusion-killing spells clear the illusions quickly." },
  { item: "item_blade_mail", items: [], how: [], reason: "Stop attacking the Blade Mail holder while it's active, or you take your own damage back." },
  { item: "item_ward_observer", items: ["item_ward_sentry", "item_gem"], how: [], reason: "True Sight shows the ward so it can be destroyed." },
  { item: "item_ward_sentry", items: ["item_ward_sentry", "item_gem"], how: [], reason: "True Sight shows the ward so it can be destroyed." },
  { item: "item_gem", items: [], how: [], reason: "The Gem drops when its carrier dies: kill the carrier and take it." },
  // Neutral items: weaknesses stated in the item's own description.
  { item: "item_mana_draught", items: [], how: [], reason: "Hitting the hero with an enemy hero's attack cancels the mana restore." },
  { item: "item_pogo_stick", items: [], how: [], reason: "Damage from a player turns it off for a few seconds, so hit the hero before it jumps away." },
  { item: "item_divine_regalia", items: [], how: [], reason: "Dying turns it off for good: focus the holder." },
  { item: "item_riftshadow_prism", items: ["item_mjollnir", "item_radiance", "item_bfury", "item_sheepstick"], how: ["kills_illusions", "multi_hit"], reason: "The illusion takes extra damage: area damage clears it and Hex destroys it." },
  { item: "item_chipped_vest", items: [], how: [], reason: "Only attacks trigger it: spells avoid the returned damage." },
];
