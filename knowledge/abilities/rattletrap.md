# Clockwerk

Wiki page last edited 2026-07-06.

## Battery Assault (`rattletrap_battery_assault`)

Discharges high-powered shrapnel at random nearby enemy units, dealing minor magical damage and ministun.

Official notes:
- Remains active if Clockwerk is disabled.

Wiki notes:
- Remains active even when Clockwerk is disabled.
-   Treats illusions and creep-heroes as heroes.
-   The current instance must expire first for the ability values to be updated.
- Each shrapnel first applies the damage, then the debuff.
- Hits units in the Fog of War, but not invisible, invulnerable and hidden units.

## Power Cogs (`rattletrap_power_cogs`)

Forms a ring of energized cogs around Clockwerk, trapping any units that are near. Enemies outside the trap that touch a cog are knocked back, losing health and mana. Once a cog has delivered a shock, it will power down. Damage is increased by 50% of the mana burned.<br><br> Cogs can be destroyed by enemy attacks, but Clockwerk can push them up to 1000 distance away with one hit. Clockwerk can move through the cogs freely, disabling them as he passes over.

Official notes:
- Cogs can shock invisible units.

Wiki notes:
-   All cogs are placed at a 164.5 range distance from each other. Together with their bound radius, the gap between the cogs is 4.5.
-   This means that any unit trapped within the center of the circle cannot move out unless it has unobstructed movement or its bound radius is ≤ 4.5.
-   The cogs only shock units that have mana (e.g. Ranged Creep), units without mana are not shocked (e.g. Roshan).
-   Does not shock units who are already under the effect of forced movement sources, except for Force Staff and Hurricane Pike.
-   The shock does not require vision and can hit invisible enemies, or enemies in the Fog of War.
- Knocks units back into the direction they approach the cog from.
-   Destroys trees enemies come in contact with during the knockback.
-   Affected enemies are fully disabled during the knockback.
-   Therefore, the shock first applies the knockback, the damage, and then the mana loss.
- Although the cogs deliver the shocks, all effects (knockback, damage, and mana loss) are sourced to the caster, not the cog.
- Non-player-controlled units (i.e. lane creeps) do not try to path around the cogs, but simply walk against them as if they are not there.
-   This effectively causes them to get stuck, until they change directions (e.g. when being aggro'd), or until the cogs expire.
- The cogs can also be attacked and destroyed or denied by allies, taking the same amount of attacks as enemies. Only Clockwerk can destroy them in one hit.
-   By default, the debuff does nothing but create particle effects on enemies within.
-   Treats illusions, clones, and creep-heroes as heroes.
- The aura grants a magical damage barrier on the affected targets that absorbs magical damage values, causing several on-damage effects to not trigger within its capacity.
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Has a higher priority than universal damage barriers in the group of damage barriers.
-   However, when combined with other damage-negating sources (e.g. Refraction), Power Cogs does not absorb any damage until the damage-negation sources expire.
-   The aura first applies the basic dispel, then grants debuff immunity. The aura effects are also reapplied upon reentry.
-   Stacks multiplicatively with other magic resistance sources.

## Rocket Flare (`rattletrap_rocket_flare`)

Fires a global range flare that explodes over a given area. Upon impact, enemies in the area take damage and are briefly slowed. Rocket flare provides vision over the impact area for 6 seconds.

Wiki notes:
- Rocket Flare first applies the damage, then the movement speed slow.
-   Successive debuff does not stack but refreshes its duration.
-     Immediately updates all of Clockwerk's currently flying rockets. However, it does not add True Sight to rockets that already reached their targeted point and exploded.
-     Does not reveal Enchanted Trees.
- The projectile can be seen on the minimap. It appears green to allies and red to enemies.
-   Enemies require vision over the area to see it.
- The projectile blocks neutral creeps camps.
-     Does not reset the ability's cooldown if cast before Overclocking is active.
- [Shard] While Jetpack is active, Rocket Flare can be cast without facing the targeted area.

## Overclocking (`rattletrap_overclocking`)

Supercharges Clockwerks abilities:<br><br><b>Battery Assault</b>: Increased radius and affects all enemies in its range.<br><b>Power Cogs</b>: Radius increased, and Clockwerk's armor while near Power Cogs is increased.<br><b>Rocket Flares</b>: Increased damage, vision and slow duration, and fire additional rockets to either side of the target.<br><b>Hookshot</b>: Stun radius and duration increased.<br><b>Jetpack</b>: Moves faster.<br><br>Clockwerk's movement and attack speed becomes slowed to a crawl after the duration runs out.

Wiki notes:
- Interrupts Clockwerk's channeling abilities upon cast.
- The slow at the end of the duration cannot be avoided in any way. It is applied even when invulnerable or hidden.
-   The slow duration is unaffected by status resistance.
- Successive casts only increase the buff duration.

## Jetpack (`rattletrap_jetpack`)

Clockwerk activates a jetpack, gaining flying movement, flying vision, and bonus movement speed. Clockwerk has a severely-limited turn rate during this time and cannot attack. Jetpack can be toggled on and off for the duration of the buff.

Wiki notes:
- Upon cast, the following ability effects are applied on Clockwerk while the ability is active:
-   Clockwerk is disarmed and ascends 260 units above the z-axis.
-   Does not need to turn to cast abilities or items within its cast range, this is not limited to only Clockwerk's abilities.
- Clockwerk is not disabled while Jetpack is active.
- Clockwerk turns for a maximum of 1 second per issued move order. This means a single move order does not cause him to fly in a circle around the targeted point.
-   Clockwerk's final path and direction pre-move order depends on a vector from his position to the targeted point, which is always parallel with the path.
- Casting Hookshot dispels Jetpack if it latches on a target and starts pulling. Does not end it if it misses.
- The flight speed equals Clockwerk's current movement speed.

## Hookshot (`rattletrap_hookshot`)

Fires a grappling device rapidly at the target location.  If the hook hits a unit, Clockwerk launches himself into the target, stunning and dealing damage to everyone in a 175 radius around the hit target. Any enemies Clockwerk collides with along the way are damaged and stunned.

Official notes:
- Hookshot will latch and take Clockwerk to allies, but not damage or disable them.

Wiki notes:
-   The effective area for the hook travel distance is half of a sphere and not a flat circle. Therefore, the hook may latch onto units on the z-axis as well.
- As soon as the hook latches on a unit, Clockwerk is pulled towards the unit at the same speed as the hook itself.
-   Clockwerk gets pulled towards the latched unit's current location, and not towards the original location where the hook latched on it.
-   This means when the target moves or gets moved, Clockwerk's trajectory adapts immediately.
-   Clockwerk is silenced and disarmed during the pull. However, item abilities can be used.
-   The pull gets canceled when Clockwerk gets affected by other forced movement sources.
- The area damage and stun around Clockwerk always happens, regardless of whether the hook latched on an ally or enemy.
- When latching on an ally, the ally is not disabled and can act freely. It is not interrupted either.
-   This means if Clockwerk does not reach it, it is stunned for the full duration.
-   This can happen when either the pull gets canceled, or when the target gets moved too far away during the pull.
- The latched enemy is also hit by the stun and area damage.
- Hookshot first applies the debuff, then the damage.
- Fully ignores Couriers, wards, buildings and hidden units.
-   Can latch on invulnerable or invisible units.
- [Shard] While Jetpack is active, Hookshot can be cast without facing the targeted area.
- One of Clockwerk's death animations is a reference to the movie "Terminator 2: Judgment Day".
- An old competitive strategy that was used in DotA was sending a Rocket Flare over to the enemy fountain, and having Nature's Prophet teleport to the enemy base and snipe the Courier. This tactic has long been discontinued due to triggers being implemented to stop it.
- <sm2>vo_rattletrap_ratt_death_05.mp3</sm2> "I'm lost... like gears in the rain." (death line) is a reference to the movie "Blade Runner".
- <sm2>vo_rattletrap_ratt_spawn_02.mp3</sm2> "Some assembly required" (spawn line) is a reference to a song of the same name composed by Mike Morasky, for the game Portal 2, another game made by Valve.
- <sm2>vo_rattletrap_ratt_respawn_16.mp3</sm2> "I'm the six million gold piece man!" (respawn line) is a reference to the American television series "The Six Million Dollar Man".
- <sm2>vo_rattletrap_ratt_move_24.mp3</sm2> "The turtle wins the race" (move line) is a reference to one of Zeno's Paradoxes named Achilles and the tortoise.

## Armor Power (`rattletrap_armor_power`)

Clockwerk's outgoing damage increases by 0.25% per point of armor. Clockwerk can consume Chainmails to permanently gain +4 armor per Chainmail consumed. Can stack. Self-cast to consume.

## Jetpack Toggle (`rattletrap_jetpack_toggle`)

Toggles Jetpack on and off.
