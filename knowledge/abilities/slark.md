# Slark

Wiki page last edited 2024-11-21.

## Dark Pact (`slark_dark_pact`)

After a short delay, Slark sacrifices some of his life blood, purging most negative debuffs and dealing damage to enemy units around him and to himself.  Slark only takes 30% of the damage. DISPEL TYPE: Strong Dispel

Official notes:
- 1.5 seconds after cast, a series of 10 pulses separated by 0.1 seconds deal the damage.
- Each pulse also removes debuffs from Slark.
- You can't kill yourself with this skill.
- The pulses stop if Slark dies.

Wiki notes:
-   Applies a strong dispel on Slark in the same intervals, before each of its damage instances.
-   The self-damage is never lethal and it can be reduced or amplified.
-   For enemies, they instantly see and hear the ability effects after the effect delay.
- The visual effects of the damaging pulses are visible even when Slark is invisible, but not in the Fog of War.
- Successive casts during the effect delay cancel the previous cast and starts a new cast.

## Pounce (`slark_pounce`)

Slark leaps forward, leashing and applying Essence Shift stacks to the first hero he connects. That unit can only move a limited distance away from Slark's landing position.

Official notes:
- On cast, Slark leaps forward at a speed of 933.33, stopping when he latches onto an enemy hero or has traveled 700 distance.
- Debuff Immune units cannot be leashed.
- Trees will be destroyed around Slark's landing location.

Wiki notes:
-   Does not disjoint projectiles upon cast.
- Pounce has the following leap mechanics:
-   Always leaps toward the direction Slark is facing. Does not lock Slark's facing angle during the leap.
-   Moves Slark upwards over other units and over impassable terrain.
- Slark can turn and cast abilities and items during Pounce, but cannot attack.
-   Can only latch on heroes and clones. Does not latch on illusions and creep-heroes.
-   Can latch on invisible units, but not on invulnerable or hidden units.
-   When latching on a unit, Slark is automatically ordered to attack the target.
-   Essence Shift notes fully apply. If it is not learned, no stacks are applied.
- Stops the enemy by slowing their movement speed.
-   This effectively causes the target to come to a halt if the leash is stretched too much.
-   The slow is only present when facing away from the center. The target is not slowed when facing toward the center.
-   Since the slow is fluctuating a lot, it is not displayed in the HUD.
- The leashed enemy hero is prevented from casting certain mobility abilities.
-   If cast before getting leashed, the following abilities are not able to break the leash: Skewer, Leap, Pounce, Tree Dance, Primal Spring, Toggle Movement, and an enemy-targeted Hurricane Pike.
-   Every other position changing effect, can break the leash when stretching it beyond the maximum radius.
-   Force Staff, Hurricane Pike, Force Boots, and Psychic Headband do not dispel the Pounce debuff on the target, regardless of the maximum radius.
- When the leash expires while a position-changing effect (e.g. knockback) is ongoing, it instantly cancels the position-changing effect.
-   This goes for the following abilities: Flamebreak, Primal Roar, Power Cogs, Hookshot, Vacuum, Gust, Boulder Smash, Rolling Boulder, Geomagnetic Grip, Deafening Blast, Tether, Blinding Light, Adaptive Strike (Strength), Blast Off!, Charge of Darkness, Greater Bash, Timber Chain, Walrus PUNCH!, Force Staff and Hurricane Pike.
- Destroys trees within 100 radius around Slark upon landing.
- Pounce cannot be cast during Pounce. During the leap, Pounce is on a non-refreshable cooldown which is bound to the leap buff.
- Deals 0 damage to the affected unit.
-   Fully procs on damage effects, such as Corrosive Skin, except for abilities which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Aghanim's Scepter Upgrade:

## Saltwater Shiv (`slark_saltwater_shiv`)

Slark slices the target with his salty shiv, stealing a portion of the target's movement speed, Health Regen and Health Restoration.<br><br>These effects stack independently.

## Depth Shroud (`slark_depth_shroud`)

Creates a cloud at the target location. All allies inside the radius are hidden and affected by Shadow Dance.

Wiki notes:
- Applies the based on the current level of Shadow Dance on allies within the area.
-   Shadow Dance notes fully apply. If it is not learned, nothing happens upon cast, wasting mana and cooldown.
-   The modifier fully stacks with those of Shadow Dance.
-     However, the attack speed bonus is not doubled when both abilities are active.
- Affects every ally units, including Couriers, except buildings and wards.
-   Does not affect invulnerable or hidden units.

## Essence Shift (`slark_essence_shift`)

Slark steals the life essence of enemy heroes with his attacks, draining 1 of each of their attributes and converting them to bonus 3 Agility. If Slark kills an affected enemy hero, he permanently steals 1 Agility.

Official notes:
- Attributes cannot be dropped below 1.
- Essence Shifted stats are returned to normal on death. The stat return for Slark and for the affected hero are separate.
- To permanently steal Agility, Slark doesn't need to land the killing blow, as long as the enemy hero is killed within Slark's Steal Radius while having the Essence Shift debuff.
- Break disables the gaining of temporary stacks. Does not disable the gaining of permanent stacks.
- Break does not disable the bonuses of existing stacks.

Wiki notes:
-   Effective stats loss per stack:
- Essence Shift cannot reduce any attribute below 0. However, Slark continues to gain agility, even when the attacked hero has no more attributes left to steal.
-   This applies to the temporary steal, as well as the permanent steal.
- Each stack places a new buff on Slark and a new debuff on the affected enemy. This means their durations are independent from each other.
-   The number of stacks and the duration of the last stack can be seen on the status buff icon.
- Upon death, the dying hero's attributes restore back to their normal values, while Slark keeps the bonus agility values for the remaining duration.
- When Slark dies, he loses all temporarily stolen attributes, but the affected enemies do not get theirs back, and vice versa.
- Can temporarily steal attributes from allies and clones, but not from illusions.
- Permanently stolen is removed from the enemy's bonus agility and added to Slark's bonus agility.
- Grants a stack in the following conditions as long as the Essence Shift debuff has not expired:
-   To permanently steal agility outside the steal radius, Slark has to be credited for the kill. Other player-controlled units do not count.
-   Can steal independently from each Meepo Clones as long as it fulfill the conditions above.
-   Can steal agility even when Slark is dead as the kill happens.
- Does not permanently grant a stack in the following conditions:
-   When killing an ally hero with the debuff.
-   If the enemy hero has Reincarnation.
-   From enemy illusions, the Spirit Bear or the Tempest Double.
- The number of stolen agility gained can be seen on the status buff icon.

## Shadow Dance (`slark_shadow_dance`)

When not visible to the enemy team, Slark passively gains bonus movement speed and health regeneration.  If Slark is damaged by a neutral unit, the passive movement and health regeneration bonuses are lost for 2 seconds.<br><br>When activated, Slark hides himself in a cloud of shadows, becoming immune to detection. Attacking, casting spells, and using items will not reveal Slark, but enemies can see the cloud itself.

Wiki notes:
- Upon cast, all passive effects are applied on Slark immediately.
-   Slark turns invisible and cannot be revealed by anything. However, the black cloud created is visible to enemies.
-   Does not grant phased movement.
-   Neither grants the health regeneration nor movement speed bonus when being targeted by an enemy Snowball.
- The invisibility is granted by an aura, however, its buff does not linger.
-   The aura does not affect invulnerable units, so if Slark turns invulnerable during it, he gets revealed.
-   However, the attack speed bonus is not doubled when both abilities are active.
- Slark is named after a rare murloc in "World of Warcraft".
-   His murloc heritage was completely removed in the transition to Dota 2 to avoid copyright issues, since the murlocs are an existing race in the Warcraft universe.
- <sm2>vo_slark_slark_doubdam_02.mp3</sm2> "Met you once, cut you twice." is a reference to the carpentry phrase "measure twice, cut once.".
- <sm2>vo_slark_slark_respawn_08.mp3</sm2> "Griefer madness..." is a reference to the propaganda film Reefer Madness.
-   As well, a griefer is a role a player assumes while in a multiplayer game to deliberately irritate other players.
- Slark's weapon, a shiv, is the traditional prison weapon and is a reference to his backstory.
