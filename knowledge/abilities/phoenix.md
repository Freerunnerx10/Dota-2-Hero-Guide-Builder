# Phoenix

Wiki page last edited 2026-05-06.

## Icarus Dive (`phoenix_icarus_dive`)

Phoenix dives forward in an arc with a fixed distance in the targeted direction, dealing damage over time and slowing the movement speed of any units it comes into contact with, and then orbiting back to its original position. If Phoenix casts Supernova, the dive ends.

Official notes:
- Icarus Dive has a 2 second travel duration, and can be cancelled by casting the ability again while in flight.

Wiki notes:
-   Casting Supernova during Icarus Dive immediately ends the dive.
- Phoenix can attack, cast and channel abilities while diving.
-   However, Sun Ray is inactive during the dive, and cannot be cast.
-   During Icarus Dive, Phoenix does not need to turn to cast targeted abilities or items.
- Icarus Dive does not disjoint projectiles.
- The health as cost counts as setting health.
-   The dive speed is not constant. Phoenix starts at 0, accelerates until halfway through max distance, then slows down towards max distance, then repeats the process on the way back.
- Destroys trees within a 200 radius around Phoenix during the dive.
- Phoenix always dives clockwise, hitting units on the left side of the dive first.
-   Since the minor axis length value is less than its effect radius, units right in the middle of the arc might not be hit.
- Icarus Dive is canceled when Phoenix is stunned, cycloned, hexed, slept or affected by other forced movement sources.
-   Roots and taunts do not cancel it.

## Fire Spirits (`phoenix_fire_spirits`)

Summons 4 fire spirits that circle around Phoenix. Each spirit can be launched independently at a targeted area of effect. Affected enemy units take damage over time and have their attack speed greatly reduced.

Official notes:
- Fire Spirits reveal the area they strike for 1 second.

Wiki notes:
-   Casting Supernova while Fire Spirits is active, immediately removes the Fire Spirit buff.
- The health as cost counts as setting health.
- Interrupts Phoenix's channeling abilities upon cast.

## Sun Ray (`phoenix_sun_ray`)

Phoenix expels a beam of light at the cost of its own health. The beam damages enemies and heals allies for a base amount plus a percentage of their max health. The percentage increases as the beam continues to fire.

Official notes:
- Sun Ray has a width of 130 units, and a length of 1200 units.
- Sun Ray is canceled if Phoenix gets stunned, silenced, cycloned, hexed or slept.
- Phoenix can use items and abilities without canceling Sun Ray.

Wiki notes:
-   Casting Supernova during Sun Ray immediately ends it. Casting Icarus Dive during it does not end it.
-   [Shard] Casting Supernova during Sun Ray no longer ends it, and this ability now becomes castable during Supernova.
- Has 175 non-lingering ground vision around the ray for the duration.
- Sun Ray is canceled if Phoenix gets stunned, silenced, cycloned, feared, hexed or slept. Roots, taunts and forced movement do not cancel it.
-   While affected by the taunts, Phoenix can neither change directions nor use Toggle Movement and Stop Sun Ray.
- Sun Ray sets Phoenix's movement speed to 0 (has priority over hastes) and disarms Phoenix for its duration, so it cannot move or attack.
-   Attack orders behave like move orders during disarms, so a on an enemy sets a new location as well.
- Phoenix can cast and channel abilities during Sun Ray.
-   During Sun Ray, Phoenix does not need to turn to cast targeted abilities or items.
- Stacks additively with other sources of blind.
-   Blind uses pseudo-random distribution.
-   Successive blind debuff on the affected units increase the stack count and fully refreshes the whole stack's duration.
- Does not affect Couriers, ancient creeps or Roshan.

## Toggle Movement (`phoenix_sun_ray_toggle_move`)

Toggles slow forward movement during Sun Ray firing.

Official notes:
- Sun Ray allows Phoenix to move over cliffs and trees.

Wiki notes:
- Interrupts Phoenix's channeling abilities upon cast.
-   The speed value cannot be altered in any way and it is not based on Phoenix's movement speed, hence, movement speed bonuses and reductions do not affect it.
-   Can move Phoenix through impassable terrain, and destroys trees 200 radius around Phoenix in its path.

## Dying Light (`phoenix_dying_light`)

Phoenix deals 4% of its missing health as magic damage to all enemies in a 400 radius every second.

Official notes:
- Dying Light deals damage while Phoenix is transformed during Supernova.

## Supernova (`phoenix_supernova`)

The Phoenix willingly ends its current life for the chance to be reborn. Transforms into a burning sun that scorches enemies in a huge area. The sun can be destroyed by attacks from enemy Heroes. After 6 seconds the sun explodes, stunning all nearby enemies while restoring Phoenix to full health and mana with refreshed abilities. DISPEL TYPE: Strong Dispel

Wiki notes:
-   Time of Day modifying abilities have the following priorities: Supernova ➤ Eclipse ➤ Dark Ascension.
-   Supernova also dispels certain buffs that are only dispellable by death: Shallow Grave, Fire Spirits etc.
-   If the sun survives, the affected targets' health and mana get replenished at the end of the duration.
-   The health replenished counts as setting health.
-   The mana replenished counts as restoring mana.
-     This can be defined as expr <code>ManaRestored = MaxMana - CurrentMana</code>
- During Supernova, Phoenix is hidden, invulnerable, rooted, muted, and disarmed.
-   All of Phoenix's abilities are also turned inactive during Supernova, so they cannot be cast either.
- Only attacks from heroes can damage the Phoenix Sun.
-   Treats attacks from clones as heroes, and attacks from creep-heroes and illusions as creeps.
-   The source of the damage is the Phoenix, not the sun itself, and fully benefits from spell amplification.
- Destroys trees within a 500-side length rectangular around Phoenix upon cast.
-   The cast range is only for selecting an ally hero within the range. The sun still appears in Phoenix's current location.
-   Treats illusions and clones as heroes.
-     automatically targets self.
-     Cannot be cast on allies who have from Phoenix.
-   The targeted ally is prevented from acting during Supernova, on top of the same effects that are applied to Phoenix during it.
-   If the sun gets destroyed and Phoenix has Reincarnation, the ally is released with its health, mana and cooldowns unaffected.
-   If the sun gets destroyed and the ally inside has Reincarnation, it reincarnates while Phoenix dies.
-   Other Supernova notes fully apply.
- [Shard] Sun Ray now becomes castable during Supernova, and casting Supernova during Sun Ray no longer ends it.
-   However, since Phoenix is also rooted, it can neither move nor use the Toggle Movement sub-ability during it.
-   Phoenix can still turn in place and change the Sun Ray's direction, but the Stop Sun Ray sub-ability cannot be used.
-   If Supernova is cast during Sun Ray, it can immediately be cast again once it ends, due to Supernova refreshing its cooldown upon cast.
-   If Supernova ends during Sun Ray, the ability continues normally, and its sub-abilities become usable again.
- Phoenix's name in DotA was Icarus. It was removed during its port to Dota 2 for unspecified reasons. However, Icarus Dive still makes use of it.
- An easter egg boss fight versus Phoenix was added to the 6.69 DotA map to hint at its upcoming release in 6.70.

## Launch Fire Spirit (`phoenix_launch_fire_spirit`)

Each fire spirit can be launched independently at a targeted area of effect. Affected enemy units take damage over time and have their attack speed greatly reduced.

Official notes:
- Fire Spirits reveal the area they strike for 1 second.

Wiki notes:
- The max amount of charges for Launch Fire Spirit always equals the value given on the status buff.
- The launched spirits travel at a speed of 1000.
- Successive burn damage debuffs on the same unit do not stack but refresh the debuff duration.
- Leveling up the ability does not immediately update the current debuff values.
- During Icarus Dive and Sun Ray, the spirits can be fired in any direction without requiring Phoenix to face that direction.

## Stop Icarus Dive (`phoenix_icarus_dive_stop`)

Immediately cancels the dive.

Wiki notes:
- Interrupts Phoenix's channeling abilities upon cast.

## Stop Sun Ray (`phoenix_sun_ray_stop`)

Immediately stops the Sun Ray.

Wiki notes:
- Interrupts Phoenix's channeling abilities upon cast.
- Phoenix is unable to level Sun Ray up while this sub-ability is active.
