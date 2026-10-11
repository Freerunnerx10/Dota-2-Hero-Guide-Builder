# Snapfire

Wiki page last edited 2026-06-04.

## Scatterblast (`snapfire_scatterblast`)

Snapfire unloads with a wide blast that damages and slows enemies in a cone. Damage is increased by 30% and Movement Slow, Attack Slow and Slow Duration are increased by 50% for enemies caught at point-blank range.

Wiki notes:
-   The complete area is shaped like a cone.
- Scatterblast's damage is determined upon projectile hit, and not upon cast.
-   It has a custom ability targeting indicator and the damage dealt is determined by two cones, with the darker color cone indicating the point-blank damage distance, and the remaining cone distance.
-   Cast range bonuses only increases the arc length and reduce the angle of the cone. It neither increases the point-blank distance, nor the remaining cone distance.
- Scatterblast first applies the damage, then the movement speed slow.

## Firesnap Cookie (`snapfire_firesnap_cookie`)

Snapfire feeds a potent cookie to Mortimer or an ally, causing them to hop a short distance. The hopping unit stuns and damages enemies in the landing zone.

Official notes:
- The cookie projectile has a speed of 1200.

Wiki notes:
-   Has a + cast animation when cast on self.
- Cannot be cast on allied units that are currently channeling. This includes self-casting.
-   Cannot be cast on invulnerable and hidden units.
-   If the ally starts channeling, turns invulnerable, or is hidden after the projectile launch, the projectile does nothing upon impact.
-   Can target, but has no effect on units affected by Chronosphere and Black Hole, the projectile does nothing on impact.
- During the jump, the target is fully disabled and prevented from acting.
- Can jump over other units and over impassable terrain.
- The area damage and stun are applied upon losing the hop buff. This means if the leap gets interrupted, the effects are applied earlier.
- Destroys trees within 300 radius around the target upon landing.
-   Mortimer Kisses notes fully apply. If it is not learned, no glob is launched.
-   Firesnap Cookie can deal up to the following amount of impact damage and total damage per second (before reductions) per level of Mortimer Kisses, considering its impact damage, and standing within the puddle for the full duration:
- [Shard] The projectile provides 500 radius flying vision as it travels. This vision lingers for 3.5 seconds at the impact area.
- Since Firesnap Cookie, Spit Out and Mortimer Kisses use the same , they do not stack, with the damage from the first applied debuff taking priority.

## Lil' Shredder (`snapfire_lil_shredder`)

Snapfire heats up her mounted turret to rapidly fire 5 attacks dealing fixed damage plus a percentage of her attack damage. Each attack reduces the enemy's armor. Provides bonus attack range for the duration.

Official notes:
- Sets base attack time to 1s for the duration.
- Attack modifiers have a chance to proc on Lil' Shredder attacks.

Wiki notes:
- Sets Snapfire's damage to the given values, attack damage bonuses, and reductions are completely ignored.
-   Leveling up Lil' Shredder or learning the talent does not update the damage of the currently active instance.
- An attack charge is lost whenever an attack is executed, regardless of the outcome. This means missed attacks use up charges as well.
- The number of charges left is visible on the buff icon.
- Lil' Shredder uses a single debuff on the target. Following attacks increase its stack count.
-   A number on the icon reveals the number of stacks. The number is visible to everyone.
-   Since only one debuff is used, each attack resets the duration of the entire stack.
- The armor reduction is applied on any attacked target, including buildings and allies.
- The attacks first place the debuff, then apply their own damage.
-   Since the Lil' Shredder debuff is applied before the damage, the ability's damage benefits from the armor reduction applied.
- Successive casts do not stack but refresh the buff, resetting the number of attacks and updating the attack range bonus.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, and are affected by disarms.
-   The secondary attacks have no target priorities, they choose random valid targets within range, excluding buildings.
-   The secondary attacks' search radius can be further increased by other attack range bonuses.

## Gobble Up (`snapfire_gobble_up`)

Mortimer gobbles up a creep or an allied hero, which he can then spit towards enemies. The unit stays in his belly up to %max_time_in_belly% seconds.

Official notes:
- Snapfire earns the creep's bounty after it has been spat out and died.

Wiki notes:
- Can be cast on any unit, except for enemy heroes, ancient creeps and creep-heroes.
-   Cannot be cast on allies who have from Snapfire.
- Disjoints projectiles for the target unit upon cast.
- The target unit is invulnerable, hidden, silenced, muted, and disarmed while swallowed.
- During Gobble Up, the unit is periodically moved to Snapfire's current position. This periodic movement cannot be interrupted.
-   This means their auras are effectively bestowed around Snapfire until spat out.
-   If the unit is an enemy or neutral creep, Gobble Up changes the targeted creep's owner to Snapfire and instantly kills it in the form of HP Removal when released, this effectively deniesing it.
-   The damage dealt can be defined as expr <code>100% × CurrentHP</code>
-   Treats illusions and clones as heroes.
- Swallowing a unit turns this ability inactive and turns the Spit Out sub-ability active.
-   This ability stays inactive until the unit is released, either by timing out, by using the sub-ability, or upon Snapfire's death.

## Spit Out (`snapfire_spit_creep`)

Mortimer spits out the unit that's in his mouth, causing impact damage and stun in a large area. The glob leaves a pool of firespit based on the current level of Mortimer Kisses, that slows and applies damage over time. Spit Out has a no minimum launch range.

Wiki notes:
- This ability stays inactive until Gobble Up is cast and turns inactive again once the targeted unit is spat out in any way.
- While flying, the unit is stunned, invulnerable and hidden.
-   Upon landing, if the unit is an enemy or neutral creep, it instantly kills it in the form of HP Removal.
-   The damage dealt can be defined as expr <code>100% × CurrentHP</code>
-   Treats illusions and clones as heroes.
- Neither requires Mortimer Kisses to be leveled to be unlocked nor relies on Mortimer Kisses to work, once Aghanim's Scepter is acquired.
-   Multiple instances of the debuff do not stack.
-   Since Firesnap Cookie, Spit Out and Mortimer Kisses use the same , they do not stack, with the damage from the first applied debuff taking priority.
- The impact first applies the damage, then the stun.
- Spit Out has no minimum distance.
- The projectile provides 500 radius flying vision as it travels. This vision lingers for 3.5 seconds at the impact area.
- Destroys trees within 150 radius around the projectile upon landing.

## Mortimer Kisses (`snapfire_mortimer_kisses`)

Snapfire's friend launches a barrage of firespit globs over 5.5 seconds. Globs cause impact damage and create pools of firespit, which slow and apply damage over time. Snapfire has a reduced turn rate for the duration and a minimum launch range of 600. Each glob can be targeted with a right click.

Official notes:
- Can be cancelled by pressing Stop, Hold Position, or using another ability.
- Has a minimum travel time of 0.8 and maximum travel time of 2.

Wiki notes:
- Mortimer Kisses is not a channeling ability. It can only be interrupted in the following conditions:
-   When Snapfire is affected by silence, cyclone, hex, sleep, taunt, or fear sources.
-   When other orders, except for attack and movement orders, are given to Snapfire.
-   Stun sources using the <code>modifier_stunned</code> reliably interrupt Mortimer Kisses.
-   Other disabling sources (e.g. forced movement from enemies) may interrupt Mortimer Kisses only if the disabling duration is greater than the intervals between two launched globs.
- Therefore, neither teleport sources nor being affected by the following abilities cancel Mortimer Kisses.
-   Glimpse, Return or Nether Swap.
-   Firesnap Cookie does not cancel Mortimer Kisses if it was cast by an ally.
- The following effects are applied on Snapfire while Mortimer Kisses are active:
-   Sets Snapfire's movement speed to 0 (has priority over hastes) and disarms Snapfire for its duration, so it cannot move or attack.
-   Attack orders behave like move orders during disarms, on an enemy sets a new location as well.
- The location for the globs can be changed with a move order ( or ).
-   The destination for each glob is marked with a red circle indicator, which is visible to allies only.
-   Although the ability reduces Snapfire's turn rate while active, the globs are launched where the order was targeted, they are not launched based on facing angle.
-   Multiple instances of the debuff do not stack.
-   Since Firesnap Cookie, Spit Out and Mortimer Kisses use the same , they do not stack, with the damage from the first applied debuff taking priority.
- Leveling up Mortimer Kisses does not update the impact damage of already launched globs.
-   However, the lava puddles are updated to apply the debuff with the current value.
-   Already placed debuffs are not updated to the current values.
- Snapfire is likely based on early concepts of a unreleased hero "Mortar Team" developed during the DotA era.
- <sm2>vo_snapfire_snapfire_ability1_08.mp3</sm2> "Say hello to my little friend!" is a reference to Tony Montana's line from the movie "[https://en.wikipedia.org/wiki/Scarface_(1983_film) Scarface]".
-   In a way, this is also a reference to Huskar's line from original DotA, as he used Troll Headhunter's voice lines which contains the same reference as well.
- <sm2>vo_snapfire_snapfire_ability1_13.mp3</sm2> "This here's my boomstick" is a reference to Ash's line from "[https://en.wikipedia.org/wiki/Army_of_Darkness Army of Darkness]".
- <sm2>vo_snapfire_snapfire_spawn_11.mp3</sm2> "I love the smell of black powder in the morning" is a reference to Lieutenant Colonel Bill Kilgore's line from "[https://en.wikipedia.org/wiki/Apocalypse_Now Apocalypse Now ]".
- <sm2>vo_snapfire_snapfire_wheel_all_15.mp3</sm2> "Oh give me a home, where the wildwings roam..." is a reference to the Western folk song "[https://en.wikipedia.org/wiki/Home_on_the_Range Home on the Range]".
- Snapfire's voice actress, "[https://en.wikipedia.org/wiki/Laraine_Newman Laraine Newman]", was a character in the 1993 movie "[https://en.wikipedia.org/wiki/Coneheads_(film) Coneheads]", which explain the responses to Dark Seer as references to said movie.

## Boomstick (`snapfire_boomstick`)

Snapfire deals more damage to nearby enemies.
