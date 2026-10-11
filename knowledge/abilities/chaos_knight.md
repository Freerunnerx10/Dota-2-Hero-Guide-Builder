# Chaos Knight

Wiki page last edited 2026-10-05.

## Chaos Bolt (`chaos_knight_chaos_bolt`)

Throws a mysterious bolt of energy at the target unit. It stuns for a random duration and deals random damage.

Official notes:
- The stun duration and damage values dealt are inversely related.
- Nearby illusions will mimic the cast animation.

Wiki notes:
- Stun duration and raw damage values are shown above the target's head upon hit, visible to allies and enemies, with the duration being shown as a rounded integer up to two decimal places.
- Both the damage and stun values are inversely related, the longer the stun is, the less damage it deals, and vice versa.
- The bolt first applies the debuff, then the damage.
- All illusions owned by Chaos Knight within 675 range of the target also cast a fake Chaos Bolt.
-   They play the whole cast animation and release their fake bolt at the same time the real bolt is released.
-   When illusions currently do not have any order and are standing still, they turn to face the target and cast the fake bolt.
-   When illusions are moving or attacking, they continue to do so and do not turn to face the target. They still play the cast animation, overriding their move or attack animations.
-   When canceling the cast, the illusions still play the full cast animation but do not release the fake bolt.
-   The fake bolts do not interact with anything and do not damage or stun the target.
-   Does not spawn an illusion, if the projectile gets disjointed, or the target is invulnerable, hidden or spell immune upon impact.
-   If it is not leveled, or if the caster does not have Phantasm, the illusion does not spawn. Phantasm notes fully apply.
-   The illusion spawned automatically starts attacking the affected enemy.
-   Dispelling the stun or dying does not remove already spawned illusions.
- [Shard] The Phantasm illusion spawns at different distances depending on the caster and affected target's collision size as follows:
-   The illusion spawns 58-distance away from the affected target in the following conditions:
-     If both the caster and the affected target have the same collision size.
-     If the affected target's collision size is while the caster's collision size is or vice versa.
-   The illusion spawns 87-distance away from the affected target only when the target's collision size is greater than the caster's collision size.

## Reality Rift (`chaos_knight_reality_rift`)

Teleports Chaos Knight, any illusions he has, and the target unit to a point along the line between him and the target. The enemy unit has their armor reduced for 6s.

Official notes:
- Chaos Knight and the target unit are made to face each other, and Chaos Knight and his phantasms are issued an attack order against the target.

Wiki notes:
-   Chaos Knight's illusions are also teleported around the target from random angles, with the same distance to it as Chaos Knight.
-   The location is determined at the beginning of the cast.
-   A visual effect while casting denotes the point at which Chaos Knight and his target will land.
-     Also plays a visual effect at the location of any nearby allied illusions while casting, even illusions not actually owned by Chaos Knight.
-     If the enemy has vision of Chaos Knight or the target, these visual effects can be seen through the Fog of War.
-   Chaos Knight and his illusions are made to face his target and are issued an attack order against the target.
- When cast on Roshan, Chaos Knight and his illusions still get moved, but Roshan does not.
- The armor debuff is applied to the target upon cast. Chaos Knight does not need to attack it in order to place the debuff.
- The debuff from successive casts does not stack but refreshes the duration.
- Does not interrupt the target's channeling abilities.

## Chaos Strike (`chaos_knight_chaos_strike`)

Chaos Knight and his illusions' attacks have a chance to deal a critical strike of varying strength with bonus lifesteal. Lifesteal from creeps is reduced.

Wiki notes:
-   Treats clones, illusions, creep-heroes and Roshan as heroes.
- A critical strike proc is determined during Chaos Knight's attack point.
-   When a critical strike procs, Chaos Knight uses a specific attack animation, and particle effects appear on his weapon.
- The proc chances of multiple critical strike sources stack.
-   If two sources of critical strike proc at the same time, the higher multiplier has priority.
- Stacks additively with other lifesteal sources.
- Does not proc against wards, buildings and allies.
- Chaos Strike uses pseudo-random distribution.

## Phantasm (`chaos_knight_phantasm`)

Summons several phantasmal copies of the Chaos Knight from alternate dimensions. The phantasms are illusions that deal 100%% damage, but take 350%% damage. DISPEL TYPE: Basic Dispel

Official notes:
- Removes most negative buffs from Chaos Knight.
- Chaos Knight is invulnerable for 0.5 seconds when casting, allowing him to dodge stuns and damage.

Wiki notes:
-   Also provides 400 radius flying vision around Chaos Knight upon cast during the split time.
-   The reappear locations are based on Chaos Knight's position upon cast, with one appearing at the cast location, and the others north, east, south, or west from that point.
-     For Chaos Knight, when the number of illusions spawned is ≥ 3, two random illusions may spawn in the same coordinates, and one of them will be pushed -distance away.
- Though the formation is always the same, Chaos Knight and his illusions take a random position in the formation and have all the same facing angle.
-   All Phantasm-based illusions have a expr <code> × Illusion<sub>LVL</sub></code> bounty.
-   The illusions spawn at different distances depending on the caster's collision size as follows:
-     The illusions spawned are 135-distance or 90-distance away if the caster's collision size is or respectively.
- Orders the caster to stop after the split time, canceling all queued orders, and orders given during the split time.
-   Also stops all ongoing targeted orders of other units that have been issued before Phantasm was cast.
- Successive casts replace the Phantasm illusions from the previous cast, no matter under whose control they are, except for the following situations:
-   When the illusion is Enchanted.
-   When the illusion(s) are affected by hidden or invulnerability sources.
- Phantasm illusions are strong illusions, meaning they cannot be instantly killed by abilities that normally kill illusions instantly.
-   Does not affect invulnerable or hidden allies.
-   Treat clones and the Spirit Bear as heroes and creep-heroes as creeps.
-   Applies a basic dispel on affected allied heroes, but does not disjoint projectiles.
-   Neither turn ally heroes invulnerable nor hidden. Therefore, it neither interrupts their current orders nor disjoints projectiles for them.
-   The same illusion formation notes apply to these illusions as well.
- Chaos Strike's ability icon bears a similar appearance to a D20 dice, commonly used in table-top RPG games, where a full 20 usually results in a critical.
- Chaos Knight's lore and responses draw many references to the Four Horsemen of the Apocalypse, and his ultimate is a literalisation of it.
- <sm2>vo_chaos_knight_chaknight_ally_03.mp3</sm2> "Ah, Tidehunter, can I offer you a seabiscuit?" is a reference to Seabiscuit, a famous American racehorse.
- Fitting his theme of randomness, Chaos Knight has the most varying attack damage in the game. His actual damage on attack can be up to 15 more or 15 less than his displayed damage.
- Chaos Knight's actual name in DotA was "Nessaj". This was removed in his transition to Dota 2, likely due to the change in his background story.
- Enigma, Chaos Knight, Keeper of the Light, and Io together represent the four fundamental forces of the universe with Chaos Knight representing the strong interaction, the force that binds quarks to make protons and neutrons. It is also one of the forces present in the detonation of a nuclear bomb, a weapon commonly seen as a tool of widespread death and destruction.
-   Fitting to his theme, the strong force is the most powerful among the four fundamental forces, but its strength is very limited in far distances. Hence his status as a melee strength hero whose role is that of a hard carry. Furthermore, his Reality Rift spell brings an enemy hero into Chaos Knight's effective melee range, just like how the strong force binds quarks together with its strength.
-   The uncertainty principle determines the range of the strong nuclear force. This is the reason why Chaos Knight's abilities and damage are so random.
-     Furthermore, Enigma references the uncertainty principle when killing Chaos Knight: <sm2>vo_enigma_enig_rival_11.mp3</sm2> "Chaos Knight: so limited by uncertainty."
- Chaos Knight's default mount's name is Armageddon.
- One of Chaos Knight's death responses, <sm2>vo_chaos_knight_chaknight_death_10.mp3</sm2> "Armageddon…out of here." may be a reference drawn from the film "Bruce Almighty" where, towards the end of the film the doomsayer (homeless man with handwritten signboard, often with typos) holds a sign "ARMAGEDON OUTA HERE". It works as a cheeky wordplay on "I'mma gettin' out of here"; reflecting on something that doesn't quite cease to be amazing, even while calling for a closure.
- Upon killing Dragon Knight, <sm2>vo_chaos_knight_chaknight_rival_11.mp3</sm2> "You did need a steed, didn't you?", answers to one of his lines when he moves: <sm2>vo_dragon_knight_drag_move_06.mp3</sm2> "I need no steed".
