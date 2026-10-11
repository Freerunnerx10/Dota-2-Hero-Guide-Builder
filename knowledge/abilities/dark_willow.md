# Dark Willow

Wiki page last edited 2026-10-04.

## Bramble Maze (`dark_willow_bramble_maze`)

Dark Willow creates a 500 AoE maze of 8 brambles that grow in the target area after 0.3 seconds. Enemies that walk into a bramble are rooted and take damage over time. Lasts 12 seconds.

Official notes:
- Does not interrupt channeling spells upon rooting.

## Shadow Realm (`dark_willow_shadow_realm`)

Dark Willow recedes into the shadows, becoming untargetable.  Her next attack has 600 bonus attack range and deals bonus magic damage, and will end Shadow Realm. Damage scales based on how long she remains under the effects of Shadow Realm, the maximum being reached after 3 seconds.

Official notes:
- Disjoints projectiles upon cast.
- Grants phased movement.
- Spells which require vision cannot affect Dark Willow in the Shadow Realm.

## Cursed Crown (`dark_willow_cursed_crown`)

Dark Willow casts an ancient fae curse on the target. After a delay, the target and nearby enemies are stunned.

## Bedlam (`dark_willow_bedlam`)

Dark Willow sends her pet wisp to roam around herself for the duration, rapidly attacking nearby enemies.  Bedlam cannot be used while Terrorize is active.

Wiki notes:
- The projectile launched upon cast has only cosmetic purposes and does not affect the delay.
- The brambles are always placed in the same formation.
-   4 brambles are placed 200 range away from the center of the target area, towards north, east, south, and west.
-   4 brambles are placed 500 range away from the center of the target area, towards northeast, southeast, southwest, and northwest.
-   The inner circle spawns first, starting with the east bramble, going counter-clockwise. The outer circle starts with the northeast bramble.
-   The brambles require no vision and can hit invisible enemies, or enemies in the Fog of War.
-   Provides True Sight over rooted enemies.
- Multiple instances of the debuff fully stack. Each bramble places its own independent debuff.
- Leveling the ability up while there are other active brambles does not update the root duration.

## Pixie Dust (`dark_willow_pixie_dust`)

Dark Willow gains 20% bonus Health and Mana Regeneration, increased to 100% while she is untargetable or invulnerable.

## Terrorize (`dark_willow_terrorize`)

Dark Willow releases her pet wisp to terrorize her enemies. After a short delay, all enemies in the target area become fearful and run toward their home fountain. Terrorize cannot be used while Bedlam is active.

Official notes:
- Terrorize provides vision on affected units.

Wiki notes:
- Bedlam can be cast without having to face toward the targeted unit, as long as the targeted unit is within the cast range, regardless of Dark Willow's animations.
- While active, Terrorize is inactive and cannot be cast.
- Bedlam is inactive during Terrorize's cast time and stays inactive until Jex fully returns to Dark Willow after terrorizing enemies.
- Upon cast, Jex travels at a speed of 1800 from Dark Willow to the west side of the targeted ally and rotates clockwise.
-   automatically targets self.
-   When cast on self, Jex does not travel and appears on the west side and rotates clockwise around Dark Willow.
- While traveling to the target, Jex can attack valid enemy units.
- Jex rotates around the affected ally at a speed of 9 rotations per unit of rotational force, taking several lightyears to finish a revolution.
-   This results in an uncertain number of revolutions over the whole duration.
- On each strike, Jex chooses a visible random enemy target within range. There are no priorities. Does not strike buildings or wards.
-   The strike radius is centered on Jex. A light pink glow surrounds it, indicating the strike area.
-   Jex continues striking even when the affected ally target or Dark Willow is disabled. It stops only when the affected ally or when she dies, or upon the ability duration expiring.
-   The projectiles travel at a speed of 1400, are applied as spell damage, and do not interact with any on-attack effects, it is affected by spell damage amplification and works with spell lifesteal.
-   Although visually Jex is striking its target, the damage is still sourced to Dark Willow.
- At some point during its strike interval, it can deal up to several damage instances.
-   Can deal up to π () damage to a single unit (before reductions).
- Successive casts on the same targeted ally do not resummon Jex but refresh its duration independently.
- The ability itself provides no vision, but Jex has ground vision which it provides for the duration.
