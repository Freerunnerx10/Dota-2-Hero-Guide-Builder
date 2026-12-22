// Beginner notes shown in the guide overview: what each position does, and how to play each hero.
// Written for 7.41f from the game's own ability text. Checked by test/notes.test.ts:
// a note must not name another hero's ability, and must say when an ability needs Aghanim's.

export const ROLE_NOTES: Record<number, string[]> = {
  1: [
    "Early on your job is last hits: farm the safe lane and stay alive. Your Pos 5 protects you.",
    "Join fights once your core items are done; until then farm lanes and jungle camps near your towers.",
    "Late game you are the team's main damage: stay with the team for objectives and keep gold for buyback.",
  ],
  2: [
    "Win the mid lane: last hit, deny the enemy's creeps, and take the runes on your side.",
    "After your first key item, move to other lanes to get kills and help take towers.",
    "You set the pace in the mid game: join fights early rather than farming alone.",
  ],
  3: [
    "Pressure the enemy carry in lane. Surviving and denying them farm matters more than your own last hits.",
    "You usually start fights and take hits first: buy items that let you go in and survive.",
    "Push towers when the enemy carry is farming elsewhere.",
  ],
  4: [
    "Help your offlaner win lane, then look for kills in other lanes once yours is safe.",
    "Carry Smoke of Deceit and Dust when you can, and ward with your Pos 5.",
    "Spend gold on items that win fights and save allies rather than on farming.",
  ],
  5: [
    "Protect your carry in lane: keep them healthy, pull camps, and harass the enemy offlaner.",
    "You buy most of the wards and sentries: keep vision up all game.",
    "Stand behind your cores in fights and use your spells and items to save them.",
  ],
};

export interface HeroNote {
  section: "playstyle" | "laning" | "item" | "ability";
  /** Ability display name (section "ability") or item internal name without item_ (section "item"). */
  ref?: string;
  text: string;
}

/** Keyed by the guide's short hero name (e.g. skeleton_king for Wraith King). */
export const HERO_NOTES: Record<string, HeroNote[]> = {
  // Abaddon
  abaddon: [
    { section: "playstyle", text: "Aphotic Shield removes debuffs from an ally and absorbs damage, then bursts around them: cast it on whoever the enemy is focusing, including to break stuns and silences." },
    { section: "playstyle", text: "Mist Coil heals an ally or damages an enemy but costs you some health; Borrowed Time turns all damage into healing and triggers on its own when you drop low." },
    { section: "laning", text: "Mist Coil and Aphotic Shield keep your lane partner healthy; hit the enemy with Curse of Avernus when your partner can follow up." },
  ],
  // Underlord
  abyssal_underlord: [
    { section: "playstyle", text: "Pit of Malice roots enemies that walk into it: cast it on groups at the start of a fight." },
    { section: "playstyle", text: "Fiend's Gate opens two portals your team can use to teleport: use it to bring allies into a fight or to escape." },
    { section: "playstyle", text: "Firestorm burns an area: use it to farm and push creep waves." },
  ],
  // Alchemist
  alchemist: [
    { section: "playstyle", text: "Start brewing Unstable Concoction before you reach the enemy: the longer it brews, the longer the stun, but throw it before it explodes on you." },
    { section: "playstyle", text: "Acid Spray lowers enemy armour in an area: stand in it to farm faster and fight in it." },
    { section: "playstyle", text: "Chemical Rage makes you attack faster, run faster and regenerate quickly; turn it on when a fight starts or when you need to escape." },
  ],
  // Ancient Apparition
  ancient_apparition: [
    { section: "playstyle", text: "Ice Blast can be cast anywhere on the map. Enemies hit can't be healed until it wears off, and it kills enemies below a health threshold. Use it at the start of fights to stop enemy healing." },
    { section: "playstyle", text: "Cold Feet stuns an enemy who doesn't move far enough away from where it was cast; combine it with your team's slows and stuns." },
    { section: "laning", text: "Chilling Touch gives your attack extra range and damage: use it to harass the enemy from a safe distance." },
  ],
  // Anti-Mage
  antimage: [
    { section: "playstyle", text: "You are a farming carry: use Blink to move between creep waves and camps quickly, and to escape." },
    { section: "playstyle", text: "Mana Break burns enemy mana with every hit, and Mana Void deals damage based on how much mana the target is missing. Burn the enemy's mana first, then finish with Mana Void." },
    { section: "playstyle", text: "Counterspell blocks and reflects targeted spells; activate it just before an enemy's key spell lands." },
  ],
  // Arc Warden
  arc_warden: [
    { section: "playstyle", text: "Tempest Double creates a copy of you that can use your spells and items: use it to farm a second lane, push towers or double your damage in fights." },
    { section: "playstyle", text: "Magnetic Field makes allies inside it dodge attacks from outside it: drop it under yourself when right-click heroes attack." },
    { section: "laning", text: "Flux only damages an enemy with no other enemy units near them: use it on heroes standing alone." },
  ],
  // Axe
  axe: [
    { section: "playstyle", text: "Berserker's Call forces nearby enemies to attack you while you gain armour, and Counter Helix spins each time you're hit. Blink in, Call as many enemies as you can, and let them hit you." },
    { section: "playstyle", text: "Culling Blade instantly kills an enemy below a health threshold. Killing a hero resets its cooldown and speeds up your team, so look for the next low target." },
    { section: "laning", text: "Battle Hunger damages and slows an enemy over time; keep it on the enemy carry to stop them farming freely." },
    { section: "item", ref: "blink", text: "Axe's key item: Blink Dagger + Berserker's Call starts most of your fights." },
  ],
  // Bane
  bane: [
    { section: "playstyle", text: "Fiend's Grip is channelled: it disables one enemy for a long time. Use it on the most dangerous enemy, from a spot where you won't be stunned." },
    { section: "playstyle", text: "Nightmare puts a hero to sleep; it wakes when damaged, so use it to remove one enemy from a fight or to save an ally." },
    { section: "laning", text: "Brain Sap damages and heals you: use it to win trades in lane." },
  ],
  // Batrider
  batrider: [
    { section: "playstyle", text: "Flaming Lasso drags one enemy hero behind you. Blink in, lasso the enemy, and pull them towards your team." },
    { section: "playstyle", text: "Sticky Napalm stacks up to 20 times and boosts your damage on enemies in it; spam it before and during fights." },
    { section: "playstyle", text: "Firefly lets you fly over trees and cliffs and sets the ground on fire: use it to chase or escape." },
  ],
  // Beastmaster
  beastmaster: [
    { section: "playstyle", text: "Primal Roar stuns one enemy and pushes others aside: use it on the most dangerous enemy at the start of a fight." },
    { section: "playstyle", text: "Your Boar and Raptors add damage and slows; keep them with you to push towers and fight." },
    { section: "laning", text: "Wild Axes hit going out and coming back and make enemies take more damage from you: use them to harass and to farm." },
  ],
  // Bloodseeker
  bloodseeker: [
    { section: "playstyle", text: "Rupture damages an enemy based on how far they move: cast it on an escaping or mobile hero." },
    { section: "playstyle", text: "Thirst makes you faster when enemy heroes are hurt and shows you heroes on very low health: hunt them down." },
    { section: "playstyle", text: "Blood Rite silences and damages after a short delay: cast it where enemies will still be standing, for example on a stunned or rooted enemy." },
  ],
  // Bounty Hunter
  bounty_hunter: [
    { section: "playstyle", text: "Shadow Walk makes you invisible; breaking it with an attack stuns the target. Use it to scout, to gank and to escape." },
    { section: "playstyle", text: "Track enemy heroes: it shows them, makes them take more damage, and gives you and your allies bonus gold when they die." },
    { section: "laning", text: "Jinada steals gold and adds damage to your next hit; use it on enemy heroes in lane." },
  ],
  // Brewmaster
  brewmaster: [
    { section: "playstyle", text: "Primal Split turns you into three warriors with their own abilities. If any of them survive to the end, you come back. Use it to start or turn fights." },
    { section: "playstyle", text: "Casting abilities powers up your Drunken Brawler stance for a few seconds: cast Thunder Clap or Cinder Brew before you start hitting." },
    { section: "playstyle", text: "Cinder Brew makes enemies burn when they take magic or pure damage: follow it with Thunder Clap." },
  ],
  // Bristleback
  bristleback: [
    { section: "playstyle", text: "Turn your back to the enemy: Bristleback reduces damage from behind and side, and releases Quill Spray when you take enough damage from behind." },
    { section: "playstyle", text: "Quill Spray deals more damage each time it hits the same enemy: keep spamming it in fights and to farm." },
    { section: "playstyle", text: "Every spell you cast stacks Warpath, making you faster and stronger: cast Quill Spray and Viscous Nasal Goo often." },
  ],
  // Broodmother
  broodmother: [
    { section: "playstyle", text: "Spin Web gives you speed and free movement inside it: fight and farm inside your webs, and spread them through the map." },
    { section: "playstyle", text: "Spawn Spiderlings hatches spiders when the target dies: use it on creeps to build an army that pushes lanes." },
    { section: "playstyle", text: "Insatiable Hunger adds damage and lifesteal for you and your Spiderlings: turn it on when fighting." },
  ],
  // Centaur Warrunner
  centaur: [
    { section: "playstyle", text: "Hoof Stomp stuns everyone around you after a short wind-up: walk into the middle of the enemy team before it lands." },
    { section: "playstyle", text: "Stampede makes your whole team run at max speed through units: use it to start a fight together or to escape." },
    { section: "playstyle", text: "Retaliate hurts enemies who attack you, so right-click heroes take damage when they hit you." },
  ],
  // Chaos Knight
  chaos_knight: [
    { section: "playstyle", text: "Chaos Bolt stuns for a random time and Reality Rift pulls you and the enemy together: Reality Rift first, then Chaos Bolt." },
    { section: "playstyle", text: "Phantasm creates illusions of you that deal strong damage but take a lot of damage: use it as a fight starts and attack the same target." },
    { section: "playstyle", text: "Chaos Strike gives you and your illusions critical hits with lifesteal." },
  ],
  // Chen
  chen: [
    { section: "playstyle", text: "Holy Persuasion takes control of creeps; use them to stack camps, push lanes and fight." },
    { section: "playstyle", text: "Hand of God heals every allied hero on the map: save it for a teamfight or to save allies anywhere." },
    { section: "laning", text: "Penitence slows an enemy and makes your allies attack them faster: use it to secure kills." },
  ],
  // Clinkz
  clinkz: [
    { section: "playstyle", text: "Skeleton Walk makes you invisible and leaves Skeleton Archers when it ends: walk up to a target, then attack with your archers next to you." },
    { section: "playstyle", text: "Strafe boosts attack speed and range for you and nearby Skeleton Archers: turn it on as you start attacking." },
    { section: "playstyle", text: "Death Pact eats a creep or skeleton to heal and gain health; use it before fights." },
  ],
  // Crystal Maiden
  crystal_maiden: [
    { section: "playstyle", text: "Arcane Aura gives your whole team mana regeneration: you make allies' spells sustainable." },
    { section: "playstyle", text: "Frostbite roots and disarms one enemy, and Crystal Nova slows an area. Combine them to catch enemies for your team." },
    { section: "playstyle", text: "Freezing Field is channelled and deals huge area damage. Use it when enemies are disabled or can't reach you, ideally with a Black King Bar or from behind your team." },
  ],
  // Dark Seer
  dark_seer: [
    { section: "playstyle", text: "Vacuum pulls enemies together, then Wall of Replica creates enemy copies that fight for you: Vacuum into Wall is your main fight starter." },
    { section: "playstyle", text: "Ion Shell damages enemies around the target: put it on your own creeps or allies to farm and push." },
    { section: "playstyle", text: "Surge gives a big burst of speed: use it on yourself or an ally to chase or escape." },
  ],
  // Dark Willow
  dark_willow: [
    { section: "playstyle", text: "Shadow Realm makes you untargetable; your next attack from it deals bonus damage from long range. Use it to dodge spells and escape." },
    { section: "playstyle", text: "Cursed Crown stuns the target and nearby enemies after a delay: follow it with Bramble Maze so they can't walk out." },
    { section: "playstyle", text: "Terrorize makes enemies in an area run home: use it to break up enemy fights or save your team." },
  ],
  // Dawnbreaker
  dawnbreaker: [
    { section: "playstyle", text: "Solar Guardian is channelled: fly to any allied hero on the map, healing allies and damaging enemies. Use it to join fights across the map." },
    { section: "playstyle", text: "Celestial Hammer flies out and can pull you to it: throw it, then recall to jump into or out of a fight." },
    { section: "playstyle", text: "Luminosity's charged hit heals allies around you: keep attacking in fights." },
  ],
  // Dazzle
  dazzle: [
    { section: "playstyle", text: "Shallow Grave stops an ally from dying for a few seconds: cast it on an ally about to die, then heal them with Shadow Wave." },
    { section: "playstyle", text: "Shadow Wave bounces between allies to heal them and damages enemies near them. Dazzle is always healed too." },
    { section: "laning", text: "Poison Touch slows and damages enemies in a cone; attacking them refreshes it." },
  ],
  // Death Prophet
  death_prophet: [
    { section: "playstyle", text: "Exorcism releases spirits that damage enemies and buildings: use it to take towers quickly and in fights." },
    { section: "playstyle", text: "Silence stops enemies in an area from casting spells; use it at the start of a fight." },
    { section: "playstyle", text: "Spirit Siphon drains health from enemies to you; use it to stay alive in fights." },
  ],
  // Disruptor
  disruptor: [
    { section: "playstyle", text: "Kinetic Field traps enemies inside a barrier; Static Storm silences and damages everyone inside. Cast Field, then Storm on the same spot." },
    { section: "playstyle", text: "Glimpse sends an enemy back to where they were 4 seconds ago: use it on heroes who blinked or ran away." },
    { section: "laning", text: "Thunder Strike damages repeatedly and gives vision of the target: use it to harass and to see invisible-capable heroes." },
  ],
  // Doom
  doom_bringer: [
    { section: "playstyle", text: "Doom stops an enemy casting spells or healing, and removes their buffs: use it on the most dangerous enemy hero." },
    { section: "playstyle", text: "Devour eats a creep for gold and can copy its abilities: use it on cooldown to farm and pick up useful creep abilities." },
    { section: "playstyle", text: "Scorched Earth gives you speed and regeneration while burning enemies near you: use it to chase and to farm." },
  ],
  // Dragon Knight
  dragon_knight: [
    { section: "playstyle", text: "Dragon Tail stuns one enemy: use it to start fights or stop an escaping hero." },
    { section: "playstyle", text: "Elder Dragon Form gives you a ranged attack with splash damage: use it to fight and to take towers." },
    { section: "playstyle", text: "Dragon Blood makes you very tanky: you can stand in front of your team." },
  ],
  // Drow Ranger
  drow_ranger: [
    { section: "playstyle", text: "Marksmanship gives your attacks armour-piercing power, but it turns off when an enemy hero is within 300 range: keep your distance." },
    { section: "playstyle", text: "Gust silences and pushes back nearby enemies and reveals invisible heroes: use it when enemies jump on you." },
    { section: "playstyle", text: "Multishot is channelled and hits many enemies with Frost Arrows: use it on groups and creep waves." },
  ],
  // Earth Spirit
  earth_spirit: [
    { section: "playstyle", text: "Your spells work with Stone Remnants: place a remnant, then Boulder Smash it into enemies, Rolling Boulder through it to go further, or Geomagnetic Grip it back to silence enemies on its path." },
    { section: "playstyle", text: "Rolling Boulder stuns the first enemy hero it reaches: use it to start fights and to escape." },
    { section: "playstyle", text: "Magnetize damages enemies around you; remnants near magnetized heroes explode and refresh it, so drop remnants among them." },
  ],
  // Earthshaker
  earthshaker: [
    { section: "playstyle", text: "Echo Slam is stronger the more enemies are near: Blink into the middle of the enemy team, then Echo Slam." },
    { section: "playstyle", text: "Aftershock stuns enemies around you every time you cast a spell, so each spell you cast next to enemies also stuns them." },
    { section: "playstyle", text: "Fissure creates a wall of stone and stuns along its line: use it to block an escape route or split the enemy team." },
  ],
  // Elder Titan
  elder_titan: [
    { section: "playstyle", text: "Natural Order removes enemy base armour and magic resistance around you and your Astral Spirit, so your team's damage hits harder near you." },
    { section: "playstyle", text: "Echo Stomp is channelled and knocks enemies unconscious: send your Astral Spirit into the enemy, then stomp so both hit." },
    { section: "playstyle", text: "Earth Splitter damages based on maximum health and slows after a delay: aim it where enemies will be in 3 seconds, or onto disabled enemies." },
  ],
  // Ember Spirit
  ember_spirit: [
    { section: "playstyle", text: "Fire Remnant lets you jump to remnants you've sent out: send one ahead, fight, then jump away when in danger." },
    { section: "playstyle", text: "Sleight of Fist attacks every enemy in an area and returns you to where you started; it also dodges spells while you dash." },
    { section: "playstyle", text: "Searing Chains roots nearby enemies: cast it during or just after Sleight of Fist so you're next to them." },
  ],
  // Enchantress
  enchantress: [
    { section: "playstyle", text: "Impetus deals more damage the further away the target is: keep your distance and attack from range." },
    { section: "playstyle", text: "Enchant takes control of a creep, or slows and dispels an enemy hero: take big neutral creeps early to farm and push." },
    { section: "playstyle", text: "Nature's Attendants heals you and allies around you: use it to stay in lane and in long fights." },
  ],
  // Enigma
  enigma: [
    { section: "playstyle", text: "Black Hole is channelled and holds every enemy inside: Blink in and cast it when several enemies stand close together, then let your team's area damage hit them." },
    { section: "playstyle", text: "Midnight Pulse deals damage based on enemies' current health: cast it before Black Hole." },
    { section: "playstyle", text: "Demonic Summoning creates eidolons that multiply as they attack: use them to farm the jungle and push towers." },
  ],
  // Faceless Void
  faceless_void: [
    { section: "playstyle", text: "Chronosphere freezes everyone inside except you and your units: catch several enemies, then attack them while they can't move." },
    { section: "playstyle", text: "Time Walk moves you to a spot and undoes the damage you took in the last 2 seconds: use it to jump in or to escape and recover health." },
    { section: "playstyle", text: "Time Lock adds a chance to lock an enemy in time on each attack." },
  ],
  // Nature's Prophet
  furion: [
    { section: "playstyle", text: "Teleportation takes you anywhere on the map: farm a lane far away, join fights or push undefended towers." },
    { section: "playstyle", text: "Nature's Call turns trees into Treants: use them to push towers and farm." },
    { section: "playstyle", text: "Sprout traps an enemy in trees: use it to stop an escape, or on yourself to block a chasing enemy." },
  ],
  // Grimstroke
  grimstroke: [
    { section: "playstyle", text: "Soulbind ties an enemy to the nearest ally of theirs: any single-target spell on one also hits the other. Bind two enemies, then hit them with your team's disables." },
    { section: "playstyle", text: "Phantom's Embrace silences and damages the target; if the enemy doesn't kill the phantom, it deals heavy damage and resets its cooldown." },
    { section: "playstyle", text: "Ink Swell speeds up an ally and stuns enemies around them after 3 seconds: cast it on an ally running into the enemy team." },
  ],
  // Gyrocopter
  gyrocopter: [
    { section: "playstyle", text: "Flak Cannon makes your attacks hit every enemy around you for a number of attacks: use it to farm creep waves and in fights." },
    { section: "playstyle", text: "Rocket Barrage damages nearby enemies for 3 seconds: use it when enemies are close." },
    { section: "playstyle", text: "Homing Missile stuns its target when it lands, but enemies can destroy it on the way: use it on heroes who can't easily hit it." },
  ],
  // Hoodwink
  hoodwink: [
    { section: "playstyle", text: "Bushwhack stuns enemies that are near a tree: throw it when enemies stand by trees." },
    { section: "playstyle", text: "Sharpshooter charges up a big shot that breaks and slows the target: fire it from the trees after a disable, at full charge." },
    { section: "playstyle", text: "Scurry makes you faster and lets you walk through units and trees: use it to escape or to chase." },
  ],
  // Huskar
  huskar: [
    { section: "playstyle", text: "Berserker's Blood gives you more attack speed, magic resistance and regeneration the lower your health is: you're strongest when low, so fight close to the edge." },
    { section: "playstyle", text: "Burning Spear costs you health with every attack but stacks damage on the enemy; it doesn't use mana." },
    { section: "playstyle", text: "Life Break leaps to an enemy and takes a percentage of their current health; you're debuff immune while leaping. Use it to start fights." },
  ],
  // Invoker
  invoker: [
    { section: "playstyle", text: "Invoke combines your three orbs (Quas, Wex, Exort) into one of ten spells: learn the combinations before playing ranked games." },
    { section: "playstyle", text: "Common fight combo: Tornado to lift enemies, then Chaos Meteor or Sun Strike timed for when they land." },
    { section: "playstyle", text: "Ghost Walk makes you invisible and slows nearby enemies: it's your escape." },
  ],
  // Jakiro
  jakiro: [
    { section: "playstyle", text: "Ice Path stuns every enemy it touches: use it to start fights or block a narrow path." },
    { section: "playstyle", text: "Macropyre leaves a long line of fire: cast it along the enemy team or down a lane during fights and pushes." },
    { section: "laning", text: "Dual Breath slows and burns enemies in a line, and Liquid Fire adds area damage to your attacks; both are good for pushing towers." },
  ],
  // Juggernaut
  juggernaut: [
    { section: "playstyle", text: "Blade Fury makes you debuff immune and damages enemies around you: use it to farm, to escape, or to remove disables (it applies a basic dispel when it starts and when it ends)." },
    { section: "playstyle", text: "Omnislash makes you invulnerable while you slash nearby enemies: use it when the target has no allies nearby to share the slashes." },
    { section: "playstyle", text: "Healing Ward heals all nearby allies based on their max health: drop it before or during fights." },
  ],
  // Keeper of the Light
  keeper_of_the_light: [
    { section: "playstyle", text: "Illuminate is channelled: charge it longer for more damage, then release a wave that clears creeps and hits heroes." },
    { section: "playstyle", text: "Chakra Magic restores mana and reduces cooldowns: use it on yourself or on an ally who spends a lot of mana." },
    { section: "playstyle", text: "Blinding Light knocks back enemies and makes them miss attacks: use it to save an ally being hit." },
  ],
  // Kez
  kez: [
    { section: "playstyle", text: "Switch Discipline swaps between Katana and Sai, each with its own abilities: switching lets you chain abilities from both weapons." },
    { section: "playstyle", text: "Grappling Claw pulls you to a tree or enemy and attacks them on arrival: use it to reach targets or escape over trees." },
    { section: "playstyle", text: "Raven's Veil makes you invisible and faster after marking nearby enemies: use it to reposition or escape." },
  ],
  // Kunkka
  kunkka: [
    { section: "playstyle", text: "X Marks the Spot returns an enemy to where they were: mark them, hit them with Torrent at the mark, then bring them back into it." },
    { section: "playstyle", text: "Tidebringer makes one attack cleave a large area: use it on creep waves to farm and to hit heroes behind creeps." },
    { section: "playstyle", text: "Ghostship stuns everyone where it crashes and gives allies it touches Admiral's Rum, delaying some of the damage they take." },
  ],
  // Largo
  largo: [
    { section: "playstyle", text: "Catchy Lick pulls an enemy towards you or an ally away from danger, and dispels: use it to set up kills or save allies." },
    { section: "playstyle", text: "Amphibian Rhapsody disarms you and turns your skills into songs that only work if played on the beat: missing a beat loses stacks, so skip a song rather than mistime it." },
    { section: "playstyle", text: "You have no hard stun or escape: stay behind your team and keep your songs going in long fights." },
  ],
  // Legion Commander
  legion_commander: [
    { section: "playstyle", text: "Duel forces you and an enemy hero to attack each other; winning gives you permanent bonus damage. Duel heroes you can beat, often after Blink and Press The Attack." },
    { section: "playstyle", text: "Press The Attack removes disables from an ally and heals them: use it on yourself before Duel or to save an ally." },
    { section: "playstyle", text: "Overwhelming Odds deals more damage the more enemies are in the area: use it on creep waves and grouped enemies." },
  ],
  // Leshrac
  leshrac: [
    { section: "playstyle", text: "Pulse Nova drains your mana every second while damaging enemies around you: turn it on in fights and turn it off when farming is done." },
    { section: "playstyle", text: "Diabolic Edict deals pure damage that is stronger when few targets are around: stand next to a tower to take it down fast." },
    { section: "playstyle", text: "Split Earth stuns after a short delay: cast it on stunned or slowed enemies, or where they will be." },
  ],
  // Lich
  lich: [
    { section: "playstyle", text: "Chain Frost bounces between enemies and gets stronger with each bounce: cast it when enemies stand close together and no creeps are around to absorb bounces." },
    { section: "playstyle", text: "Frost Shield reduces attack damage on an ally and slows enemies near them: use it on whoever is being hit." },
    { section: "laning", text: "Frost Blast damages and slows: use it to harass and to set up kills in lane." },
  ],
  // Lifestealer
  life_stealer: [
    { section: "playstyle", text: "Rage makes you debuff immune: turn it on when the enemy tries to disable you." },
    { section: "playstyle", text: "Feast heals you based on the target's max health: you're strongest against high-health heroes." },
    { section: "playstyle", text: "Infest hides you inside a unit and heals you; burst out to damage enemies around it. Infest an ally to travel with them into a fight." },
  ],
  // Lina
  lina: [
    { section: "playstyle", text: "Light Strike Array stuns after a short delay: cast it where the enemy will be, or after another stun, then follow with Dragon Slave." },
    { section: "playstyle", text: "Laguna Blade deals massive damage to one enemy: save it to finish a hero." },
    { section: "playstyle", text: "Every spell you land gives Fiery Soul stacks (attack and movement speed): cast spells often to stay fast." },
  ],
  // Lion
  lion: [
    { section: "playstyle", text: "Hex turns an enemy into a harmless critter: use it on the most dangerous enemy or one about to escape." },
    { section: "playstyle", text: "Earth Spike stuns everything in a line: line it up to hit several enemies." },
    { section: "playstyle", text: "Finger of Death deals huge damage to one target: save it to finish a hero after your stuns." },
  ],
  // Lone Druid
  lone_druid: [
    { section: "playstyle", text: "Your Spirit Bear does most of the fighting. Keep it within 1100 range of you, or it can't attack." },
    { section: "playstyle", text: "If the Spirit Bear dies you lose 20% of your max health: pull it back when it's low." },
    { section: "playstyle", text: "Entangle: hitting enemies builds stacks, and at 5 stacks they're rooted. Use it to stop enemies running away." },
    { section: "playstyle", text: "Savage Roar makes nearby enemies run towards their base: use it to escape or break up a fight." },
    { section: "item", text: "Most damage items go on the Spirit Bear; Lone Druid himself carries movement and support items." },
  ],
  // Luna
  luna: [
    { section: "playstyle", text: "Moon Glaives make your attacks bounce between enemies: you farm creep waves and fight groups very well." },
    { section: "playstyle", text: "Eclipse hits random nearby enemies many times with Lucent Beam: use it when few enemies and creeps are around, so beams focus on heroes." },
    { section: "laning", text: "Lucent Beam damages and briefly stuns: use it to last hit, harass, or interrupt an enemy." },
  ],
  // Lycan
  lycan: [
    { section: "playstyle", text: "Summon Wolves gives you units for farming, pushing and scouting; at level 3 they become permanently invisible." },
    { section: "playstyle", text: "Shapeshift makes you move very fast and gives you critical hits: use it to chase, to escape, or to split-push and leave." },
    { section: "playstyle", text: "Howl lowers enemy armour and damage near you and your wolves, and at night it covers the whole map." },
  ],
  // Magnus
  magnataur: [
    { section: "playstyle", text: "Reverse Polarity pulls every enemy in front of you into one spot and stuns them: Blink in so most of the enemy team is in front of you." },
    { section: "playstyle", text: "Skewer drags enemies with you: after Reverse Polarity, Skewer them towards your team or tower." },
    { section: "playstyle", text: "Empower gives an ally bonus damage and cleave: keep it on your carry, especially early when they farm." },
  ],
  // Marci
  marci: [
    { section: "playstyle", text: "Rebound jumps to an ally and then springs off them to stun enemies where you land: use it to reach enemies or to escape through an ally." },
    { section: "playstyle", text: "Dispose throws a unit behind you: grab an enemy and throw them towards your team or tower, or throw an ally out of danger." },
    { section: "playstyle", text: "Unleash gives you fast combo strikes that slow and end in a damaging pulse: use it once the enemy is disabled or can't escape." },
  ],
  // Mars
  mars: [
    { section: "playstyle", text: "Arena Of Blood traps enemies inside: cast it on several enemies so your team can fight them where they can't run." },
    { section: "playstyle", text: "Spear of Mars pushes the first hero it hits and stuns them against a tree, building, cliff or the Arena wall: aim with something behind the target." },
    { section: "playstyle", text: "Bulwark blocks attacks from the front and sides: face the enemy right-click heroes." },
  ],
  // Medusa
  medusa: [
    { section: "playstyle", text: "Split Shot makes your attacks hit several enemies at once: you farm creep waves and fight groups well." },
    { section: "playstyle", text: "Stone Gaze turns enemies who look at you to stone: turn it on when enemies jump on you." },
    { section: "playstyle", text: "Mystic Snake jumps between enemies and gives you mana back; you depend on mana, so use it on creep waves and heroes." },
  ],
  // Meepo
  meepo: [
    { section: "playstyle", text: "Divided We Stand gives you extra Meepos; if any one Meepo dies, they all die. Never leave a clone alone in danger." },
    { section: "playstyle", text: "Poof teleports a Meepo to another Meepo and damages enemies at both ends: use it to farm several camps at once and to gather all Meepos onto one target." },
    { section: "playstyle", text: "Earthbind roots enemies in an area: throw it first, then Poof all Meepos onto the rooted target." },
  ],
  // Mirana
  mirana: [
    { section: "playstyle", text: "Sacred Arrow stuns longer the further it travels: shoot it from long range or from the fog." },
    { section: "playstyle", text: "Moonlight Shadow makes your whole team invisible and faster: use it to start a fight together or to save the team." },
    { section: "playstyle", text: "Leap jumps you forward and gives you speed: use it to escape or to reach a target." },
  ],
  // Monkey King
  monkey_king: [
    { section: "playstyle", text: "Tree Dance lets you jump between trees; while perched you can channel Primal Spring to land on enemies. If your tree is cut down, you are stunned." },
    { section: "playstyle", text: "Jingu Mastery: hit the same enemy hero 4 times to get charged attacks with bonus damage and lifesteal." },
    { section: "playstyle", text: "Wukong's Command creates soldiers that attack enemy heroes while you stay inside the ring: cast it where the fight will happen." },
  ],
  // Morphling
  morphling: [
    { section: "playstyle", text: "Attribute Shift moves points between strength and agility: shift to strength to survive, to agility for more damage." },
    { section: "playstyle", text: "Waveform makes you invulnerable while you surge forward: use it to escape, dodge spells, or close the distance." },
    { section: "playstyle", text: "Adaptive Strike stuns and knocks back based on your stats: use it to stop an enemy or finish them." },
  ],
  // Muerta
  muerta: [
    { section: "playstyle", text: "Pierce the Veil makes you ethereal and turns your attacks into magic damage: physical attacks can't hurt you, but magic still can." },
    { section: "playstyle", text: "Dead Shot can bounce off a tree or unit and make heroes behind it run away in fear: aim through the first target towards enemies." },
    { section: "playstyle", text: "The Calling slows and silences enemies inside: cast it on a group before your attacks." },
  ],
  // Naga Siren
  naga_siren: [
    { section: "playstyle", text: "Song of the Siren puts every nearby enemy to sleep and they can't be attacked: use it to stop an enemy fight, then reset your team. You can end it early." },
    { section: "playstyle", text: "Mirror Image creates illusions: use them to farm several places at once and push lanes." },
    { section: "playstyle", text: "Ensnare roots one enemy, even one affected by Song of the Siren: use it to stop an escape." },
  ],
  // Necrophos
  necrolyte: [
    { section: "playstyle", text: "Reaper's Scythe deals more damage the more health the target is missing: cast it on a hurt hero to finish them." },
    { section: "playstyle", text: "Death Pulse damages enemies and heals allies around you: spam it in fights and in lane." },
    { section: "playstyle", text: "Ghost Shroud stops enemies hitting you with attacks and slows them, but you take more magic damage: use it against right-click heroes." },
  ],
  // Shadow Fiend
  nevermore: [
    { section: "playstyle", text: "Your three Shadowrazes hit at different distances: learn the ranges to farm creep waves and hit heroes." },
    { section: "playstyle", text: "Requiem of Souls releases your collected souls as damaging lines and makes enemies near you run away: Blink into the enemy team, then cast it." },
    { section: "playstyle", text: "Presence of the Dark Lord lowers the armour and magic resistance of enemies around you, making your attacks and spells stronger." },
  ],
  // Night Stalker
  night_stalker: [
    { section: "playstyle", text: "You're much stronger at night: Void lasts longer and mini-stuns, Crippling Fear lasts longer. Plan fights and ganks for night time." },
    { section: "playstyle", text: "Dark Ascension makes it night immediately and gives you flying vision: use it to start fights or ganks." },
    { section: "playstyle", text: "Crippling Fear silences enemies around you while they stay near you: run into the middle of them." },
  ],
  // Nyx Assassin
  nyx_assassin: [
    { section: "playstyle", text: "Vendetta makes you invisible and your next attack deals huge damage and breaks the target's passives: use it to reach and start on a target." },
    { section: "playstyle", text: "Spiked Carapace reflects damage and stuns whoever hits you: turn it on when enemies are about to attack or cast a spell on you." },
    { section: "playstyle", text: "Impale stuns enemies in a line: use it right after Vendetta to lock down your target." },
  ],
  // Outworld Devourer
  obsidian_destroyer: [
    { section: "playstyle", text: "Astral Imprisonment removes a hero from the fight for a few seconds and damages them when it ends: use it on an enemy, or on an ally to save them." },
    { section: "playstyle", text: "Arcane Orb adds pure damage based on your mana: build mana and intelligence items." },
    { section: "playstyle", text: "Sanity's Eclipse deals damage based on the difference between your max mana and the target's: it's strongest against low-mana heroes." },
  ],
  // Ogre Magi
  ogre_magi: [
    { section: "playstyle", text: "Multicast can repeat your spells and items: Fireblast can stun several times, Bloodlust can hit several allies." },
    { section: "playstyle", text: "Bloodlust gives an ally attack and movement speed; you can also cast it on towers. Keep it on your carry." },
    { section: "playstyle", text: "Your mana comes from strength (Dumb Luck), so strength items also give you mana." },
  ],
  // Omniknight
  omniknight: [
    { section: "playstyle", text: "Repel makes an ally debuff immune with magic resistance: cast it on an ally being disabled." },
    { section: "playstyle", text: "Guardian Angel makes nearby allies immune to physical damage: use it when enemy right-click heroes attack your team." },
    { section: "playstyle", text: "Purification heals an ally and damages enemies around them: use it to save allies and in lane." },
  ],
  // Oracle
  oracle: [
    { section: "playstyle", text: "False Promise delays all damage and healing on an ally until it ends, and removes most disables: cast it on an ally about to die, then heal them." },
    { section: "playstyle", text: "Purifying Flames deals damage then heals more than it dealt: on allies, use it with False Promise or Fate's Edict; on enemies, use it to finish them." },
    { section: "playstyle", text: "Fate's Edict disarms the target and makes them immune to magic damage: use it on an enemy right-clicker, or on an ally hit by magic." },
  ],
  // Pangolier
  pangolier: [
    { section: "playstyle", text: "Rolling Thunder makes you a debuff-immune rolling ball that knocks back and stuns enemies: use it to start fights, especially through narrow paths." },
    { section: "playstyle", text: "Swashbuckle dashes you along a line and slashes enemies: use it to reposition and to escape." },
    { section: "playstyle", text: "Shield Crash gives you a damage barrier when it hits an enemy hero: use it in fights to survive." },
  ],
  // Phantom Assassin
  phantom_assassin: [
    { section: "playstyle", text: "Blur makes you hard to see until you get near enemy heroes or towers: use it to move around the map unseen and reach targets." },
    { section: "playstyle", text: "Phantom Strike jumps you to a unit and boosts your attack speed: use it to reach enemies or to escape to an ally or creep." },
    { section: "playstyle", text: "Coup de Grace gives your attacks a chance of a huge critical hit, and Stifling Dagger has a bonus chance: you burst down targets quickly." },
  ],
  // Phantom Lancer
  phantom_lancer: [
    { section: "playstyle", text: "Juxtapose creates illusions as you attack: the more you hit, the more illusions you have." },
    { section: "playstyle", text: "Doppelganger hides you briefly, then reappears with illusions around you: use it to dodge spells and confuse enemies." },
    { section: "playstyle", text: "Enemies with area damage kill your illusions quickly: fight away from it where you can." },
  ],
  // Phoenix
  phoenix: [
    { section: "playstyle", text: "Supernova turns you into a sun that damages and then stuns everyone around it; if enemy heroes destroy it, you die. Use it in the middle of fights when enemies are distracted." },
    { section: "playstyle", text: "Icarus Dive dashes forward and back, slowing and burning enemies: use it to start fights or escape, but it costs health." },
    { section: "playstyle", text: "Sun Ray damages enemies and heals allies along the beam: keep it on fights for heavy healing and damage." },
  ],
  // Primal Beast
  primal_beast: [
    { section: "playstyle", text: "Onslaught charges you forward and stuns the enemies you hit: charge longer to travel further." },
    { section: "playstyle", text: "Pulverize is channelled: grab one enemy and slam them repeatedly, damaging enemies around them too." },
    { section: "playstyle", text: "Trample damages enemies as you move, but disarms you: run around and through the enemy team." },
  ],
  // Puck
  puck: [
    { section: "playstyle", text: "Illusory Orb flies along a path and Ethereal Jaunt teleports you to it: throw it, then jump to escape or to reach enemies." },
    { section: "playstyle", text: "Phase Shift makes you immune for a short moment: use it to dodge spells and attacks." },
    { section: "playstyle", text: "Dream Coil ties enemies to a spot and stuns them if they move too far: cast it on a group at the start of a fight." },
  ],
  // Pudge
  pudge: [
    { section: "playstyle", text: "Meat Hook pulls the first unit it hits: aim it at an enemy hero with no creeps in between, ideally from the fog." },
    { section: "playstyle", text: "Dismember is channelled: disable and damage one enemy, usually right after a successful hook." },
    { section: "playstyle", text: "Rot damages you too: turn it on near enemies and turn it off when you don't need it." },
  ],
  // Pugna
  pugna: [
    { section: "playstyle", text: "Nether Blast damages enemies and buildings: you can take towers very quickly." },
    { section: "playstyle", text: "Decrepify makes a unit unable to attack or be attacked: use it on an ally to save them from right-click heroes, or on an enemy carry; enemies take extra magic damage." },
    { section: "playstyle", text: "Nether Ward punishes enemies who cast spells near it: place it where fights happen." },
  ],
  // Queen of Pain
  queenofpain: [
    { section: "playstyle", text: "Blink is your escape and way into fights: blink in, Scream Of Pain, then blink out." },
    { section: "playstyle", text: "Sonic Wave deals heavy damage to all enemies in a cone: aim it so it hits the whole team." },
    { section: "laning", text: "Shadow Strike deals damage over time and slows: use it to harass and to chase." },
  ],
  // Clockwerk
  rattletrap: [
    { section: "playstyle", text: "Hookshot launches you at the first unit hit and stuns everyone around it: aim it at a hero with no creeps in the way." },
    { section: "playstyle", text: "Power Cogs trap an enemy with you: hook or walk in, then cast Cogs so they can't escape." },
    { section: "playstyle", text: "Rocket Flare has global range: use it to scout, finish low enemies or harass from anywhere." },
  ],
  // Razor
  razor: [
    { section: "playstyle", text: "Static Link steals attack damage from an enemy hero: link the enemy carry so they lose damage and you gain it." },
    { section: "playstyle", text: "Plasma Field hits enemies twice, and deals more damage further from you: use it to farm creep waves and to harass." },
    { section: "playstyle", text: "Eye of the Storm strikes the lowest-health enemy repeatedly and reduces armour: use it when fighting and pushing towers." },
  ],
  // Riki
  riki: [
    { section: "playstyle", text: "Cloak and Dagger keeps you invisible until you attack: approach your target unseen and pick fights with heroes that have no detection." },
    { section: "playstyle", text: "Smoke Screen silences enemies and makes them miss: throw it as the fight starts." },
    { section: "playstyle", text: "Blink Strike teleports you behind a unit: use it to reach a target or escape to an ally or creep." },
  ],
  // Ring Master
  ringmaster: [
    { section: "playstyle", text: "Wheel of Wonder pulls in and mesmerises enemy heroes who face it, then explodes: roll it into the enemy team to start or turn a fight." },
    { section: "playstyle", text: "Escape Act boxes you or an ally: they become untargetable and faster but can't act. Use it to save someone being focused." },
    { section: "playstyle", text: "Tame the Beasts makes enemies flee in fear: channel longer for more damage and a longer fear, but a smaller area." },
  ],
  // Rubick
  rubick: [
    { section: "playstyle", text: "Spell Steal copies the last spell an enemy cast: watch for big ultimates and steal them to use against the enemy." },
    { section: "playstyle", text: "Telekinesis lifts an enemy and drops them to stun those nearby; you can choose where they land, e.g. into your team." },
    { section: "laning", text: "Fade Bolt bounces between enemies and reduces their damage: use it to harass and to weaken enemy attacks." },
  ],
  // Sand King
  sand_king: [
    { section: "playstyle", text: "Burrowstrike stuns enemies in a line as you tunnel: use it to start a fight and to escape." },
    { section: "playstyle", text: "Epicenter sends out damaging pulses after a short cast: start it before you jump in (Blink or Burrowstrike) so it hits the enemy team." },
    { section: "playstyle", text: "Sand Storm makes you invisible while you stay inside it: use it to farm and to confuse enemies." },
  ],
  // Shadow Demon
  shadow_demon: [
    { section: "playstyle", text: "Disruption banishes a unit briefly and creates two illusions of it under your control: use it on an enemy to delay them, or on an ally to save them." },
    { section: "playstyle", text: "Shadow Poison stacks on enemies: build several stacks, then release them for big damage." },
    { section: "playstyle", text: "Demonic Purge removes buffs from an enemy and slows them: use it on enemies relying on buffs or save items." },
  ],
  // Shadow Shaman
  shadow_shaman: [
    { section: "playstyle", text: "Hex and Shackles both disable an enemy for a long time: use one after the other on the most dangerous enemy." },
    { section: "playstyle", text: "Mass Serpent Ward summons wards that attack enemies and buildings: use them to take towers quickly or to trap an enemy." },
    { section: "playstyle", text: "Fowl Play saves you once from lethal damage by turning you into a chicken: it gives you a second chance when caught." },
  ],
  // Timbersaw
  shredder: [
    { section: "playstyle", text: "Timber Chain pulls you to a tree and damages enemies on the way: you need trees nearby to move and escape." },
    { section: "playstyle", text: "Reactive Armor gives you more armour and regeneration each time you're attacked: you're very hard to kill for right-click heroes." },
    { section: "playstyle", text: "Chakram spins in place, damaging and slowing enemies: put it on a creep wave to farm or on enemies in a fight, and recall it to get mana back." },
  ],
  // Silencer
  silencer: [
    { section: "playstyle", text: "Global Silence stops every enemy hero casting spells: use it as a teamfight starts." },
    { section: "playstyle", text: "Glaives of Wisdom steal intelligence with each hit and add damage: keep them on in fights." },
    { section: "laning", text: "Arcane Curse damages and slows enemies in an area and lasts longer if they cast spells: use it to harass in lane." },
  ],
  // Wraith King
  skeleton_king: [
    { section: "playstyle", text: "Reincarnation brings you back to life after you die, so enemies have to kill you twice. Fight aggressively when it's ready; be careful when it's on cooldown." },
    { section: "playstyle", text: "Wraithfire Blast is your only stun: use it to start a fight or stop an enemy escaping." },
    { section: "playstyle", text: "Bone Guard stores charges as you kill creeps and heroes. Activate it to summon skeletons that push a lane or add damage in a fight." },
    { section: "laning", text: "Vampiric Spirit heals you as you attack, so you can stay in lane longer than most carries." },
  ],
  // Skywrath Mage
  skywrath_mage: [
    { section: "playstyle", text: "Ancient Seal silences an enemy and makes them take extra spell damage: cast it first, then the rest of your spells." },
    { section: "playstyle", text: "Mystic Flare deals massive damage split between heroes in the area: best on a single hero who can't move." },
    { section: "laning", text: "Arcane Bolt is cheap and has a short cooldown: use it often to harass." },
  ],
  // Slardar
  slardar: [
    { section: "playstyle", text: "Slithereen Crush stuns enemies around you and leaves a puddle; standing in puddles or the river makes you stronger." },
    { section: "playstyle", text: "Corrosive Haze lowers an enemy's armour and reveals them, even when invisible: put it on your target before a fight." },
    { section: "playstyle", text: "Guardian Sprint makes you faster and slow-resistant: use it to reach enemies, then Crush them." },
  ],
  // Slark
  slark: [
    { section: "playstyle", text: "Dark Pact removes most debuffs from you and damages enemies around you: use it to break stuns and silences." },
    { section: "playstyle", text: "Pounce leaps forward and leashes the first hero hit so they can't run far: use it to catch enemies or escape." },
    { section: "playstyle", text: "Shadow Dance hides you and gives speed and regeneration when you're not seen: use it to heal back up mid-fight." },
  ],
  // Snapfire
  snapfire: [
    { section: "playstyle", text: "Firesnap Cookie makes a unit hop and stun enemies where it lands: feed it to yourself to escape or to an ally to jump them into a fight." },
    { section: "playstyle", text: "Mortimer Kisses launches firespit at a distance: aim it at grouped enemies or at a narrow path they must use." },
    { section: "laning", text: "Scatterblast deals more damage and slows more at point blank: use it up close." },
  ],
  // Sniper
  sniper: [
    { section: "playstyle", text: "You have very long attack range: stay at the back of your team and attack from safety." },
    { section: "playstyle", text: "Shrapnel slows and damages an area and reveals it: use it to slow escaping enemies and to see into the fog." },
    { section: "playstyle", text: "Assassinate is a long-range shot to finish low enemies; killing a hero with it refreshes it." },
  ],
  // Spectre
  spectre: [
    { section: "playstyle", text: "Haunt sends illusions to every enemy hero; Reality teleports you to one of them. Use it to join fights anywhere on the map." },
    { section: "playstyle", text: "Dispersion reflects part of the damage you take onto enemies near you: you're hard to kill in long fights." },
    { section: "playstyle", text: "Spectral Dagger leaves a path that makes you faster: use it to chase and to escape." },
  ],
  // Spirit Breaker
  spirit_breaker: [
    { section: "playstyle", text: "Charge of Darkness runs you to an enemy anywhere on the map and bashes them: use it to gank lone heroes." },
    { section: "playstyle", text: "Greater Bash gives your attacks a chance to stun and knock back, and its damage grows with your movement speed." },
    { section: "playstyle", text: "Nether Strike teleports you to an enemy and bashes them: use it to catch heroes or to follow up a charge." },
  ],
  // Storm Spirit
  storm_spirit: [
    { section: "playstyle", text: "Ball Lightning moves you anywhere in a straight line but uses a lot of mana: you need mana items to keep using it." },
    { section: "playstyle", text: "Electric Vortex pulls one enemy to you: use it to stop an escape or start a gank." },
    { section: "playstyle", text: "Overload adds damage and a slow to your next attack after every spell: cast a spell, then attack." },
  ],
  // Sven
  sven: [
    { section: "playstyle", text: "Storm Hammer stuns an area around the target: use it to start a fight or hold an enemy." },
    { section: "playstyle", text: "God's Strength gives a big damage boost: turn it on when you start attacking heroes." },
    { section: "playstyle", text: "Great Cleave hits all enemies near your target: you farm creep waves fast and hit groups hard." },
  ],
  // Techies
  techies: [
    { section: "playstyle", text: "Proximity Mines are invisible and can't be seen with true sight, only when an enemy stands close: place them on paths enemies use, near runes and in the jungle." },
    { section: "playstyle", text: "Blast Off! jumps you into enemies, stunning and dealing big area damage, at the cost of some of your own health." },
    { section: "playstyle", text: "Reactive Tazer speeds up an ally and disarms enemies who attack them: use it to save an ally being hit." },
  ],
  // Templar Assassin
  templar_assassin: [
    { section: "playstyle", text: "Refraction blocks a number of damage instances and adds damage to your attacks: turn it on before fighting or when taking hits." },
    { section: "playstyle", text: "Meld makes you invisible while standing still; attacking out of it deals bonus damage and lowers armour. Use it to dodge projectiles and start your attack." },
    { section: "playstyle", text: "Psionic Traps are invisible: place them around the map for vision and to slow enemies when you trigger them." },
  ],
  // Terrorblade
  terrorblade: [
    { section: "playstyle", text: "Sunder swaps a percentage of health between you and a target hero: use it when you're low and the target is healthy, to swing a fight." },
    { section: "playstyle", text: "Metamorphosis gives you and your nearby illusions a ranged attack: use it to fight and push towers." },
    { section: "playstyle", text: "Conjure Image creates illusions that deal damage: use them to farm and push lanes." },
  ],
  // Tidehunter
  tidehunter: [
    { section: "playstyle", text: "Ravage stuns every enemy around you: Blink into the enemy team and cast it." },
    { section: "playstyle", text: "Kraken Shell blocks attack damage and removes debuffs when you take enough damage: you can stand in front of your team." },
    { section: "playstyle", text: "Anchor Smash hits enemies around you and reduces their attack damage: use it to farm and to weaken enemy carries." },
  ],
  // Tinker
  tinker: [
    { section: "playstyle", text: "Rearm resets your abilities' cooldowns: cast your spells, Rearm, and cast them again." },
    { section: "playstyle", text: "Keen Conveyance teleports you to buildings (and later units and heroes): push a lane, then teleport back to safety." },
    { section: "playstyle", text: "Laser blinds an enemy so their attacks miss: use it on right-click heroes chasing you or your team." },
  ],
  // Tiny
  tiny: [
    { section: "playstyle", text: "Avalanche stuns and damages an area, and Toss throws the nearest unit at a target: Avalanche first, then Toss the enemy onto it." },
    { section: "playstyle", text: "Grow gives you more damage, movement speed and armour, but slower attacks: your attacks hit hard." },
    { section: "playstyle", text: "Tree Grab gives your attacks bonus range, damage and splash for a few attacks: use it to farm and push." },
  ],
  // Treant Protector
  treant: [
    { section: "playstyle", text: "Living Armor heals and blocks damage on any allied hero or building, from anywhere on the map: use it to save allies and towers." },
    { section: "playstyle", text: "Overgrowth roots enemies around you so they can't move, blink or turn invisible: use it as a fight starts." },
    { section: "playstyle", text: "Nature's Guise lets you walk through trees and become invisible near them: use it to move around unseen and gank." },
  ],
  // Troll Warlord
  troll_warlord: [
    { section: "playstyle", text: "Battle Trance makes you unable to die for its duration while you keep attacking the nearest enemy: use it to win fights you'd otherwise lose." },
    { section: "playstyle", text: "Fervor stacks attack speed while you keep hitting the same target: don't switch targets unless you need to." },
    { section: "playstyle", text: "Battle Stance switches between ranged and melee: melee for fighting, ranged to harass." },
  ],
  // Tusk
  tusk: [
    { section: "playstyle", text: "Snowball rolls you at an enemy and stuns everyone it hits; you can pick up allies on the way to bring them with you." },
    { section: "playstyle", text: "Ice Shards create a wall that blocks movement: use them to block an enemy's escape route." },
    { section: "playstyle", text: "Walrus PUNCH! is a huge critical hit that launches the target into the air: finish your combo with it." },
  ],
  // Undying
  undying: [
    { section: "playstyle", text: "Tombstone spawns zombies next to enemies around it: place it in the middle of fights." },
    { section: "playstyle", text: "Decay steals strength from enemy heroes: use it often to weaken enemies and grow tankier." },
    { section: "playstyle", text: "Soul Rip heals an ally or damages an enemy based on how many units are nearby: use it to save allies in fights." },
  ],
  // Ursa
  ursa: [
    { section: "playstyle", text: "Fury Swipes adds damage each time you hit the same target: stay on one target, and fight Roshan early." },
    { section: "playstyle", text: "Enrage reduces damage you take and removes debuffs: turn it on when focused or disabled." },
    { section: "playstyle", text: "Earthshock leaps you forward and slows enemies: use it to reach targets." },
  ],
  // Vengeful Spirit
  vengefulspirit: [
    { section: "playstyle", text: "Nether Swap swaps places with any hero: pull an enemy into your team, or swap an ally out of danger." },
    { section: "playstyle", text: "Magic Missile stuns: use it to start kills or interrupt." },
    { section: "playstyle", text: "Vengeance Aura increases nearby allies' damage: stay near your cores." },
  ],
  // Venomancer
  venomancer: [
    { section: "playstyle", text: "Plague Wards attack enemies and buildings and are immune to magic: place them in lane and around fights." },
    { section: "playstyle", text: "Noxious Plague damages based on max health and spreads your poisons to nearby enemies when it ends: use it on an enemy in the middle of their team." },
    { section: "laning", text: "Venomous Gale slows and poisons enemies in a line: use it to harass and to chase." },
  ],
  // Viper
  viper: [
    { section: "playstyle", text: "Poison Attack slows and lowers magic resistance with each hit: harass heroes in lane." },
    { section: "playstyle", text: "Viper Strike slows an enemy heavily and turns off their passives: use it on the enemy you want to kill." },
    { section: "playstyle", text: "Corrosive Skin damages and slows enemies who hit you: you win trades against right-click heroes." },
  ],
  // Visage
  visage: [
    { section: "playstyle", text: "Summon Familiars gives you flying units that stun with Stone Form: use them to start fights and catch enemies." },
    { section: "playstyle", text: "Soul Assumption gathers charges when heroes nearby take damage: release it at full charge for big damage." },
    { section: "playstyle", text: "Gravekeeper's Cloak blocks damage in layers: you and your Familiars survive longer when close together." },
  ],
  // Void Spirit
  void_spirit: [
    { section: "playstyle", text: "Astral Step moves you through enemies and slows them, then the mark detonates: use it to start fights and escape." },
    { section: "playstyle", text: "Dissimilate lets you pick a portal to reappear from, damaging enemies there; you can't be hit while inside, so use it to dodge." },
    { section: "playstyle", text: "Resonant Pulse gives you a shield and damages enemies around you: cast it when enemy heroes are next to you." },
  ],
  // Warlock
  warlock: [
    { section: "playstyle", text: "Chaotic Offering summons a Golem that stuns where it lands: drop it on the enemy team at the start of a fight." },
    { section: "playstyle", text: "Fatal Bonds links several enemies so damage on one is shared: cast it before your team's damage." },
    { section: "playstyle", text: "Shadow Word heals an ally (or damages an enemy) over time: use it in lane and in fights." },
  ],
  // Weaver
  weaver: [
    { section: "playstyle", text: "Shukuchi makes you invisible and fast and damages enemies you pass through: use it to farm, chase and escape." },
    { section: "playstyle", text: "Time Lapse sends you back to where you were 5 seconds ago with the health and mana you had then: use it to escape or to undo damage." },
    { section: "playstyle", text: "Geminate Attack fires two attacks at once: you deal steady damage from range." },
  ],
  // Windranger
  windrunner: [
    { section: "playstyle", text: "Shackleshot stuns longer if the target is lined up with a tree or another enemy behind them: position so something is behind your target." },
    { section: "playstyle", text: "Windrun makes you faster and dodge physical attacks: use it to escape right-click heroes or to chase." },
    { section: "playstyle", text: "Focus Fire gives you a big attack speed boost against one target or building: use it on a disabled hero or a tower." },
  ],
  // Winter Wyvern
  winter_wyvern: [
    { section: "playstyle", text: "Cold Embrace saves an ally: it heals them and blocks all physical damage, but they can't act while frozen and magic damage still gets through." },
    { section: "playstyle", text: "Winter's Curse freezes one enemy and makes the enemies around it attack their frozen ally. Cast it on an enemy in the middle of a group." },
    { section: "playstyle", text: "Splinter Blast: target a unit standing next to enemy heroes. The target itself isn't hurt; everything around it is damaged and slowed." },
    { section: "ability", ref: "Arctic Burn", text: "Lets you fly over trees and cliffs, and your attacks take a percentage of the enemy's current health. Use it to chase or escape over terrain." },
  ],
  // Io
  wisp: [
    { section: "playstyle", text: "Tether links you to an ally: your heals and Overcharge bonuses are shared with them. Tether to your strongest core and stay with them." },
    { section: "playstyle", text: "Relocate teleports you and your tethered ally anywhere on the map and brings you back after a few seconds: use it to join fights or gank together." },
    { section: "playstyle", text: "Spirits circle around you and explode on enemy heroes: move closer or further with Spirits In and Spirits Out to hit them." },
  ],
  // Witch Doctor
  witch_doctor: [
    { section: "playstyle", text: "Paralyzing Cask bounces between enemies and stuns each one it hits; throw it when enemies stand close together or next to their creeps." },
    { section: "playstyle", text: "Maledict deals more damage the more health the enemy loses after it lands: cast it just before your team's damage." },
    { section: "playstyle", text: "Death Ward is channelled, so any stun stops it. Cast it from a safe spot, or after the enemy has used their stuns." },
    { section: "ability", ref: "Voodoo Restoration", text: "Heals allies around you but costs mana every second: turn it off when nobody needs healing." },
  ],
  // Zeus
  zuus: [
    { section: "playstyle", text: "Your spells do the damage. Arc Lightning clears creep waves and harasses; Lightning Bolt mini-stuns and gives true sight around its target, so it reveals invisible heroes." },
    { section: "playstyle", text: "Thundergod's Wrath hits every enemy hero on the map: use it to finish low enemies anywhere or to reveal invisible heroes." },
    { section: "playstyle", text: "Heavenly Jump is your escape, and it slows the nearest enemy. Keep it ready rather than using it to chase." },
    { section: "ability", ref: "Nimbus", text: "Needs Aghanim's Scepter. Places a cloud anywhere on the map that keeps casting Lightning Bolt: good for defending towers and chasing." },
  ],
};
