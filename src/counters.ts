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
  | "summons";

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
};

/** Items that answer each tag, with the reason shown in tooltips. Keys are internal item names. */
export const ITEM_COUNTERS: { item: string; tag: CounterTag; reason: string }[] = [
  { item: "item_dust", tag: "invisibility", reason: "Reveals invisible enemies in an area for a short time. Cheap answer for a fight or gank." },
  { item: "item_ward_sentry", tag: "invisibility", reason: "Gives true sight in an area. Place on paths and fight areas the invisible hero uses." },
  { item: "item_gem", tag: "invisibility", reason: "Permanent true sight around the carrier. Drops on death, so give it to a hero who dies rarely." },
  { item: "item_monkey_king_bar", tag: "evasion", reason: "Attacks cannot miss, ignoring evasion." },
  { item: "item_bloodthorn", tag: "evasion", reason: "Silences, and attacks on the silenced target cannot miss." },
  { item: "item_spirit_vessel", tag: "heavy_healing", reason: "Reduces healing and regeneration on the target." },
  { item: "item_shivas_guard", tag: "heavy_healing", reason: "Aura reduces enemy healing and attack speed nearby." },
  { item: "item_shivas_guard", tag: "physical_burst", reason: "Armor plus an aura that slows enemy attack speed." },
  { item: "item_black_king_bar", tag: "magic_burst", reason: "Spell immunity and magic resistance block most magic damage." },
  { item: "item_black_king_bar", tag: "big_disable", reason: "Spell immunity stops most stuns and disables during the fight." },
  { item: "item_pipe", tag: "magic_burst", reason: "Team-wide magic damage barrier. Best when several enemies deal magic damage." },
  { item: "item_glimmer_cape", tag: "magic_burst", reason: "Invisibility and magic resistance on an ally." },
  { item: "item_ghost", tag: "physical_burst", reason: "Makes the target immune to attacks for a short time." },
  { item: "item_solar_crest", tag: "physical_burst", reason: "Armor on an ally; can also make an enemy's attacks miss." },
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
  { item: "item_bfury", tag: "illusions", reason: "Cleave damages groups of illusions." },
  { item: "item_mjollnir", tag: "summons", reason: "Chain lightning clears groups of summoned units." },
  { item: "item_radiance", tag: "summons", reason: "Constant burn damage clears summoned units." },
  { item: "item_bfury", tag: "summons", reason: "Cleave clears groups of summoned units." },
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
  bane: [{ tag: "targeted_disable", ability: "Fiend's Grip" }, { tag: "targeted_disable", ability: "Nightmare" }], // Bane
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
  crystal_maiden: [{ tag: "targeted_disable", ability: "Frostbite" }, { tag: "magic_burst", ability: "Freezing Field" }], // Crystal Maiden
  dark_seer: [{ tag: "big_disable", ability: "Vacuum" }, { tag: "illusions", ability: "Wall of Replica" }], // Dark Seer
  dark_willow: [{ tag: "targeted_disable", ability: "Cursed Crown" }, { tag: "big_disable", ability: "Terrorize" }, { tag: "mobility", ability: "Shadow Realm" }], // Dark Willow
  dawnbreaker: [{ tag: "heavy_healing", ability: "Luminosity" }, { tag: "mobility", ability: "Solar Guardian" }], // Dawnbreaker
  dazzle: [{ tag: "heavy_healing", ability: "Shadow Wave" }], // Dazzle
  death_prophet: [{ tag: "big_disable", ability: "Silence" }, { tag: "heavy_healing", ability: "Spirit Siphon" }], // Death Prophet
  disruptor: [{ tag: "big_disable", ability: "Static Storm" }, { tag: "big_disable", ability: "Kinetic Field" }], // Disruptor
  doom_bringer: [{ tag: "targeted_disable", ability: "Doom" }], // Doom
  dragon_knight: [{ tag: "targeted_disable", ability: "Dragon Tail" }, { tag: "heavy_healing", ability: "Dragon Blood" }, { tag: "physical_burst", ability: "Elder Dragon Form" }], // Dragon Knight
  drow_ranger: [{ tag: "strong_passive", ability: "Marksmanship" }, { tag: "physical_burst", ability: "Marksmanship" }], // Drow Ranger
  earth_spirit: [{ tag: "mobility", ability: "Rolling Boulder" }], // Earth Spirit
  earthshaker: [{ tag: "big_disable", ability: "Echo Slam" }, { tag: "big_disable", ability: "Fissure" }], // Earthshaker
  elder_titan: [{ tag: "big_disable", ability: "Echo Stomp" }], // Elder Titan
  ember_spirit: [{ tag: "mobility", ability: "Fire Remnant" }], // Ember Spirit
  enchantress: [{ tag: "summons", ability: "Enchant" }, { tag: "heavy_healing", ability: "Nature's Attendants" }, { tag: "strong_passive", ability: "Untouchable" }], // Enchantress
  enigma: [{ tag: "big_disable", ability: "Black Hole" }, { tag: "summons", ability: "Demonic Summoning" }], // Enigma
  faceless_void: [{ tag: "big_disable", ability: "Chronosphere" }, { tag: "mobility", ability: "Time Walk" }, { tag: "strong_passive", ability: "Time Lock" }, { tag: "physical_burst" }], // Faceless Void
  furion: [{ tag: "summons", ability: "Nature's Call" }, { tag: "mobility", ability: "Teleportation" }], // Nature's Prophet
  grimstroke: [{ tag: "targeted_disable", ability: "Phantom's Embrace" }], // Grimstroke
  gyrocopter: [{ tag: "physical_burst", ability: "Flak Cannon" }, { tag: "magic_burst", ability: "Rocket Barrage" }], // Gyrocopter
  hoodwink: [{ tag: "evasion", ability: "Scurry" }, { tag: "mobility", ability: "Scurry" }], // Hoodwink
  huskar: [{ tag: "heavy_healing", ability: "Berserker's Blood" }, { tag: "strong_passive", ability: "Berserker's Blood" }, { tag: "magic_burst", ability: "Burning Spear" }], // Huskar
  invoker: [{ tag: "invisibility", ability: "Ghost Walk" }, { tag: "big_disable", ability: "Tornado" }, { tag: "magic_burst" }], // Invoker
  jakiro: [{ tag: "big_disable", ability: "Ice Path" }, { tag: "magic_burst", ability: "Macropyre" }], // Jakiro
  juggernaut: [{ tag: "heavy_healing", ability: "Healing Ward" }, { tag: "physical_burst", ability: "Omnislash" }], // Juggernaut
  keeper_of_the_light: [{ tag: "magic_burst", ability: "Illuminate" }], // Keeper of the Light
  kez: [{ tag: "mobility", ability: "Grappling Claw" }, { tag: "physical_burst" }], // Kez
  kunkka: [{ tag: "big_disable", ability: "Torrent" }, { tag: "physical_burst", ability: "Tidebringer" }], // Kunkka
  largo: [{ tag: "heavy_healing", ability: "Island Elixir" }, { tag: "targeted_disable", ability: "Catchy Lick" }], // Largo
  legion_commander: [{ tag: "targeted_disable", ability: "Duel" }, { tag: "physical_burst", ability: "Duel" }, { tag: "heavy_healing", ability: "Moment of Courage" }], // Legion Commander
  leshrac: [{ tag: "magic_burst", ability: "Pulse Nova" }], // Leshrac
  lich: [{ tag: "magic_burst", ability: "Chain Frost" }, { tag: "targeted_disable", ability: "Sinister Gaze" }], // Lich
  life_stealer: [{ tag: "heavy_healing", ability: "Feast" }, { tag: "strong_passive", ability: "Feast" }], // Lifestealer
  lina: [{ tag: "magic_burst", ability: "Laguna Blade" }, { tag: "magic_burst", ability: "Dragon Slave" }], // Lina
  lion: [{ tag: "targeted_disable", ability: "Hex" }, { tag: "targeted_disable", ability: "Earth Spike" }, { tag: "magic_burst", ability: "Finger of Death" }], // Lion
  lone_druid: [{ tag: "summons", ability: "Summon Spirit Bear" }, { tag: "physical_burst" }], // Lone Druid
  luna: [{ tag: "physical_burst", ability: "Moon Glaives" }, { tag: "magic_burst", ability: "Eclipse" }], // Luna
  lycan: [{ tag: "summons", ability: "Summon Wolves" }, { tag: "physical_burst", ability: "Shapeshift" }, { tag: "mobility", ability: "Shapeshift" }], // Lycan
  magnataur: [{ tag: "big_disable", ability: "Reverse Polarity" }, { tag: "physical_burst", ability: "Empower" }], // Magnus
  marci: [{ tag: "physical_burst", ability: "Unleash" }, { tag: "mobility", ability: "Rebound" }], // Marci
  mars: [{ tag: "big_disable", ability: "Arena Of Blood" }], // Mars
  medusa: [{ tag: "big_disable", ability: "Stone Gaze" }, { tag: "magic_burst", ability: "Mystic Snake" }], // Medusa
  meepo: [{ tag: "summons", ability: "Divided We Stand" }, { tag: "big_disable", ability: "Earthbind" }, { tag: "mobility", ability: "Poof" }], // Meepo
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
  oracle: [{ tag: "heavy_healing", ability: "False Promise" }, { tag: "heavy_healing", ability: "Purifying Flames" }], // Oracle
  pangolier: [{ tag: "mobility", ability: "Rolling Thunder" }, { tag: "mobility", ability: "Swashbuckle" }], // Pangolier
  phantom_assassin: [{ tag: "evasion", ability: "Blur" }, { tag: "physical_burst", ability: "Coup de Grace" }, { tag: "strong_passive", ability: "Coup de Grace" }, { tag: "mobility", ability: "Phantom Strike" }], // Phantom Assassin
  phantom_lancer: [{ tag: "illusions", ability: "Juxtapose" }, { tag: "illusions", ability: "Doppelganger" }, { tag: "mobility", ability: "Doppelganger" }], // Phantom Lancer
  phoenix: [{ tag: "heavy_healing", ability: "Sun Ray" }, { tag: "big_disable", ability: "Supernova" }, { tag: "mobility", ability: "Icarus Dive" }], // Phoenix
  primal_beast: [{ tag: "targeted_disable", ability: "Pulverize" }, { tag: "mobility", ability: "Onslaught" }], // Primal Beast
  puck: [{ tag: "mobility", ability: "Illusory Orb" }, { tag: "mobility", ability: "Phase Shift" }, { tag: "big_disable", ability: "Dream Coil" }], // Puck
  pudge: [{ tag: "targeted_disable", ability: "Dismember" }, { tag: "targeted_disable", ability: "Meat Hook" }], // Pudge
  pugna: [{ tag: "magic_burst", ability: "Nether Blast" }, { tag: "heavy_healing", ability: "Life Drain" }], // Pugna
  queenofpain: [{ tag: "mobility", ability: "Blink" }, { tag: "magic_burst", ability: "Sonic Wave" }, { tag: "magic_burst", ability: "Scream Of Pain" }], // Queen of Pain
  rattletrap: [{ tag: "mobility", ability: "Hookshot" }, { tag: "big_disable", ability: "Power Cogs" }], // Clockwerk
  razor: [{ tag: "physical_burst", ability: "Static Link" }], // Razor
  riki: [{ tag: "invisibility", ability: "Cloak and Dagger" }, { tag: "mobility", ability: "Blink Strike" }], // Riki
  ringmaster: [{ tag: "big_disable", ability: "Wheel of Wonder" }, { tag: "big_disable", ability: "Tame the Beasts" }], // Ring Master
  rubick: [{ tag: "targeted_disable", ability: "Telekinesis" }], // Rubick
  sand_king: [{ tag: "invisibility", ability: "Sand Storm" }, { tag: "big_disable", ability: "Burrowstrike" }, { tag: "magic_burst", ability: "Epicenter" }], // Sand King
  shadow_demon: [{ tag: "targeted_disable", ability: "Disruption" }], // Shadow Demon
  shadow_shaman: [{ tag: "targeted_disable", ability: "Hex" }, { tag: "targeted_disable", ability: "Shackles" }, { tag: "summons", ability: "Mass Serpent Ward" }], // Shadow Shaman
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
  tinker: [{ tag: "magic_burst", ability: "Laser" }], // Tinker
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
  warlock: [{ tag: "summons", ability: "Chaotic Offering" }, { tag: "big_disable", ability: "Chaotic Offering" }, { tag: "heavy_healing", ability: "Shadow Word" }], // Warlock
  weaver: [{ tag: "invisibility", ability: "Shukuchi" }, { tag: "heavy_healing", ability: "Time Lapse" }, { tag: "physical_burst", ability: "Geminate Attack" }], // Weaver
  windrunner: [{ tag: "evasion", ability: "Windrun" }, { tag: "targeted_disable", ability: "Shackleshot" }, { tag: "physical_burst", ability: "Focus Fire" }], // Windranger
  winter_wyvern: [{ tag: "big_disable", ability: "Winter's Curse" }, { tag: "heavy_healing", ability: "Cold Embrace" }], // Winter Wyvern
  wisp: [{ tag: "heavy_healing", ability: "Tether" }, { tag: "mobility", ability: "Relocate" }], // Io
  witch_doctor: [{ tag: "targeted_disable", ability: "Paralyzing Cask" }, { tag: "heavy_healing", ability: "Voodoo Restoration" }, { tag: "magic_burst", ability: "Maledict" }], // Witch Doctor
  zuus: [{ tag: "magic_burst", ability: "Thundergod's Wrath" }, { tag: "magic_burst", ability: "Lightning Bolt" }], // Zeus
};
