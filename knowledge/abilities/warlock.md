# Warlock

Wiki page last edited 2024-11-21.

## Fatal Bonds (`warlock_fatal_bonds`)

Binds several visible enemy units together, causing a percentage of the damage dealt to one of them to be felt by the others.

Official notes:
- The shared damage type is the same as the type of damage inflicted.
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
- When cast multiple times, it searches and prioritizes enemies that were not debuffed by the previous cast, and then it searches for the next closest units.
-   The debuff can still stack on the same units if no other previously bonded units are nearby.
-   Can bond units inside the Fog of War, but cannot bond invisible units.
-     The bond can only bounce to untargetable units from Shadow Realm and Shadows.
-   Does not affect Roshan at all.
-   Successive casts of Fatal Bonds fully stack and work independently from each other.
- Damage shared is the same type as the source damage.
-   Shares all 3 damage types, but not from HP Removal effects (e.g. Sunder).
-   Therefore, the shared damage interacts with every on-damage effects (i.e. disabling Blink Dagger).
-   Shared physical damage and magical damage is still affected by damage block and magic resistance respectively, and interacts with their respective damage barrier types.
-   It is also fully affected by outgoing damage manipulation sourced to Warlock.
-   Instant kill effects in the form of HP Removal (e.g. Sacred Arrow on creeps) share an instance of 0 damage to all affected targets.
-     Fully procs on-damage effects, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Fatal Bonds' damage has the no-reflection flag, preventing its damage from interacting with other sources of damage with the same flag.
- Spreads the full damage value before the affected enemy targets actually take the damage.
-   This means that the damage spreads before all manipulations, so that it may only be affected by incoming damage manipulation the affected targets have.
-   This also means it shares damage instances that exceeded the targets' current health and killed them.
-   The shared damage is always sourced to Warlock. Therefore, if a unit dies to the damage done by Fatal Bonds, Warlock gets credited for the kill.
- The distance between the bonded units does not matter. Once bonded, they always spread and/or receive the spread damage.
- Non-player-controlled units are not aggro'd by the damage.
-   Neutral creeps do not react to the damage.
- Only dying enemy units affected by Fatal Bonds spawn Minor Imps, regardless how the kill was made. This includes the following:
-   Reincarnation sources.
-   Being killed by neutral creeps.
- Does not spawn Imps from enemies dying to the following sources:
-   Being denied or denying oneself.
-   Forced Kill sources.
- Minor Imps are uncontrollable. However, they can be boosted by allied abilities or auras.
-   Minor Imps continue chasing their target even when the target turns invisible and untargetable.
-   seconds after reaching its target, Eldritch Explosion based on its current level is passively applied.
-   Minor Imps only attack the nearest building and do not explode, if there are no other valid targets.
- Despite being uncontrollable, they can be Dominated. However, the Minor Imp continues its attempt to move to the last known location of its set target.
- Each Minor Imp spawned has its own duration.
-   They use the same model as Warlock Golem and have a smaller model size.

## Shadow Word (`warlock_shadow_word`)

Warlock whispers an incantation, casting a spell on a unit that makes it deal damage to nearby enemy units and heal nearby ally units. Target Unit will also heal or be damaged depending on whether they are ally or enemy.

Wiki notes:
- Can be cast on ally Couriers.
-   The debuff duration on enemies is not affected by status resistance sources.
-   Always heals for the full amount per instance, regardless of how much damage the target actually takes.
- Successive casts of Shadow Word fully stack and work independently from each other.
- The first sound is played when the target is an ally, and the second sound when it is an enemy.
-   centers the radius around Warlock.
-   Can target invisible units and units inside the Fog of War.

## Upheaval (`warlock_upheaval`)

CHANNELED - A powerful slowing and damaging current that grows stronger as it's channeled. Lasts up to 10/12/14/16 seconds. Enemies are slowed for 1 second after leaving the area or the spell ends.

Official notes:
- The slow increase is based on length of the channel, not the duration an enemy was standing in the area.

Wiki notes:
-   Both the debuff and buff values are applied and/or refreshed in the same intervals.
- Upheaval's ability values stop increasing at the last 0.1-second of the channeling. <!-- All calculations factors the last missing 0.1s tick for ability notes -->
-     Learning the talent immediately updates the current instance.
-   For how much damage Upheaval deals per increased second, please refer to the chart below.
- Successive damage per second debuffs of Upheaval fully stack and work independently from each other.
-   However, successive debuffs applied update its movement speed slow values and refreshes its duration.
-   Fatal Bonds Minor Imp notes fully apply.
-     Does not require Fatal Bonds to be learned to spawn Minor Imps.

## Eldritch Summoning (`warlock_eldritch_summoning`)

Whenever an enemy unit dies while afflicted by one or more of Warlock's abilities, a minor imp is summoned that lasts for 15 seconds and explodes on death. Imps will automatically seek out nearby units, favoring fatally bonded heroes, and will explode when reaching their prey.

Official notes:
- Minor imps do not explode if killed by enemy heroes.

## Chaotic Offering (`warlock_rain_of_chaos`)

Summons a Golem from the depths, stunning enemies for 0.8 seconds. The Golem lives 60 seconds, takes reduced damage from spells, has increased Slow Resistance, has Permanent Immolation and Flaming Fists on attack.

Official notes:
- This ability destroys trees in its area of effect.

Wiki notes:
-   They are considered as both creep-heroes and ancient creeps, making them interact differently with several abilities.
- Successive casts of Chaotic Offering do not replace any of the currently active Warlock Golems from a previous cast.
- The visual effects and sounds during the effect delay are visible and audible to everyone.
-   It also plays a sound effect during the cast time, which is audible to everyone as well.
- Does not affect enemy Couriers.
-   Does not trigger when Warlock has Reincarnation.
-   The passive cast do not trigger the cooldown, work while on cooldown, and do not cost mana.
-   The Golem lasts its full duration, it is not bound to Warlock's death timer and does not disappear when he respawns.
-   Chaotic Offering notes and all of Warlock Golem's talents fully apply.
-   The Aghanim's Scepter upgrades are not applied to this on-death passive cast.
- In DotA, Warlock's ultimate is named "Rain of Chaos" and the summoned unit was called an Infernal, a hulking golem with green-colored flames. Both names were changed in the transition to Dota 2 to avoid copyright conflicts.
- Warlock is related to Disruptor and Axe, as he comes from the Oglodi race.
- <sm2>vo_warlock_warl_death_11.mp3</sm2> "Just for that, I'm unfiending you." when killed is probably a play on "Unfriending you" an action in the popular social network Facebook where a person removes another from their friend list.
- <sm2>vo_warlock_warl_respawn_11.mp3</sm2> "Bloodied but unbowed" when respawning is a reference to William Ernest Henley's poem "Invictus".<ref>"Invictus", by William Ernest Henley.</ref>
- Fatal Bonds' sound effect is based on this <sm2>vo_warlock_warl_incant_24.mp3</sm2> otherwise unused voice line.
- In DotA, Fatal Bonds used to share the same icon as Veil of Discord.
- <sm2>vo_warlock_warl_respawn_07.mp3</sm2> "Dark interval"'", which is likely a reference to the song of the same name featured in the credits of Half-Life 2: Episode 2, another game by Valve. It is also a reference to the metaphor "interval of darkness" that the Vortigaunts of the Half-Life series use for death, which is implied to be temporary for them, hence the word "interval" to describe the period of death that comes after their reincarnation.<ref>[https://youtu.be/yQLRS5o6vtU?t=151 All-Knowing Vortigaunt quote].</ref>
