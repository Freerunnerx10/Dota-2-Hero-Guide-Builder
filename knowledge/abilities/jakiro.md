# Jakiro

Wiki page last edited 2024-10-31.

## Dual Breath (`jakiro_dual_breath`)

An icy blast followed by a wave of fire launches out in a path in front of Jakiro. The ice slows enemies, while the fire delivers damage over time.

Official notes:
- Can hit units up to 1025 range away.
- Has a 0.2 second interval between each breath.
- Does not trigger spell block or spell reflect.

Wiki notes:
-   The complete area of both breaths is shaped like a cone.
- The icy breath first deals 0 damage to affected units, then applies its movement speed and attack speed slow.
-   Successive casts reapplies the icy breath and update the slow values based on its current values.
- The fiery breath is released 0.2 seconds after the icy breath is released.
-   This means it is possible for enemies to be hit by only one of the breaths, by getting in or out of range of the second breath.
-   Jakiro cannot move until both waves are released but can use items and abilities, and turn a little bit between the first and the second breath.
- The first damage instance of the fiery breath deals 0 damage.
-   Successive casts neither stack nor update the damage values of the current instance but refreshes its duration. It also continues ticking with the same intervals as the first cast.
- The 0-damage instance from both the icy and the fiery breath fully proc on-damage effects, such as Corrosive Skin, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).

## Ice Path (`jakiro_ice_path`)

Creates a path of ice that stuns and damages enemies that touch it.

Official notes:
- It takes 0.2 seconds for the path to reach its full extent.
- The stun is removed once Ice Path is destroyed.

Wiki notes:
-   The stun duration is independent of the path duration. However, the stun duration expires as soon as the path disappears.
-   Enemies may only be stunned once per cast, so if dispelled, they cannot get stunned by it again.
-   Ice Path first applies the debuff, then the damage.

## Liquid Fire (`jakiro_liquid_fire`)

Jakiro burns his enemies in an area of effect with fire added to his attack, while slowing their attacks. Shares a cooldown with Liquid Frost.

Official notes:
- Works on both units and buildings.

Wiki notes:
- Applies Liquid Fire around and on the target regardless of whether the attack missed or is disjointed.
-   However, when the target turns invisible, invulnerable, or hidden before impact, Liquid Fire is not applied at all.
- Successive casts do not stack but refresh its debuff duration. It also continues ticking with the same intervals as the first cast.
-   However, the attack speed slow values are updated upon successive casts, but not the damage values.
- The attack first applies the debuff, then its own attack damage.
- Fully affects buildings. Does not affect allied units or wards.
- When off cooldown, the fire head's mouth drools fire, visible to everyone.
- [Shard] Liquid Frost has a higher priority than Liquid Fire in the group of active attack modifiers, and it will be cast instead of Liquid Fire in the following situations:
-   With both on, Jakiro's auto-attack applies Liquid Frost.
-   16px Manual cast with 16px Autocast on.
- [Shard] Jakiro may cast both Liquid Fire and Liquid Frost when fulfilling the following conditions:
-   16px Autocast on with 16px Manual cast.
-   When Jakiro has ≤ 8 , including ability and item modifiers in total, exceeding this number of modifiers will result in Jakiro always casting Liquid Frost regardless.

## Liquid Frost (`jakiro_liquid_ice`)

Jakiro chill his enemies with ice added to his attack, slowing movement for 5 seconds and increasing damage taken from Jakiro's attacks and abilities. This effect does not apply to buildings. Shares a cooldown with Liquid Fire.

Wiki notes:
- Liquid Frost's cast range can only be further increased by attack range bonuses of the same range as the caster. However, it is not affected by cast range bonus.
- Applies Liquid Frost around and on the target regardless of whether the attack misses or is disjointed or not.
-   However, when the target turns spell immune or invulnerable before impact, Liquid Frost is not applied at all.
- Successive casts do not stack but refresh the debuff.
- The attack first applies the debuff, then its own attack damage.
- Fully affects buildings. Does not affect allied units or wards.
- When off cooldown, the ice head's mouth glows and releases light blue smoke, visible to everyone.
- Has a higher priority than Liquid Fire in the group of active attack modifiers, and it will be cast instead of Liquid Fire in the following situations:
-   With both on, Jakiro's auto-attack applies Liquid Frost.
-   16px Manual cast with 16px Autocast on.
- Jakiro may cast both Liquid Fire and Liquid Frost when fulfilling the following conditions:
-   16px Autocast on with 16px Manual cast.
-   When Jakiro has ≤ 8 , including ability and item modifiers in total, exceeding this number of modifiers will result in Jakiro always casting Liquid Frost regardless.

## Double Trouble (`jakiro_double_trouble`)

Jakiro's attacks launch an attack from each head, but deal less damage each.

Official notes:
- The second attack ignores Damage Block.

## Macropyre (`jakiro_macropyre`)

Jakiro exhales a wide line of lasting flames, which deals damage per second to any enemy units caught in the fire.

Official notes:
- Units hit by Macropyre will continue to be affected after they leave the area for 1 additional seconds.

Wiki notes:
-   Successive debuffs do not stack but refresh its debuff duration and continue damaging with the same intervals and damage values as the first cast.
- Both the damage per second and movement speed slow components are provided by two independent auras.
-   The ice walls are always created in the same formation, on top of the increased path width, and applies movement speed slow to affected units.
- [Scepter] The piercing debuff immunity upgrade is determined if Jakiro has Aghanim's Scepter equipped, and not upon cast. Therefore, it instantly updates the current damage instances' damage type.
-   Fully affect Couriers.
-   The ability upgrade also changes Macropyre's sound effect and it is now audible through the Fog of War.
- Jakiro's fun/alternate name was "Double Dragon", referring to the video game franchise developed by "Technos Japan".
- <sm2>vo_jakiro_jak_deny_12.mp3</sm2> "Burninated." is a reference to Trogdor the Burninator, a character that first appeared in episode 58 of the "Strong Bad e-mail" show on the website HomestarRunner.com.
- The line "With fire and ice" is possibly a reference to a famous poem by Robert Frost, titled "Fire and Ice".
