# Faceless Void

Wiki page last edited 2026-06-04.

## Time Walk (`faceless_void_time_walk`)

Rushes to a target location while backtracking any damage taken the last 2 seconds.

Official notes:
- Faceless Void is invulnerable while using Time Walk.

Wiki notes:
- Time Walk moves Faceless Void with a speed of 3000.
- Faceless Void turns invulnerable during Time Walk.
-   Heals from all 3 damage types, including damage from allies, but not from heals and HP Removal sources (e.g. Sunder etc.).
- Does not disjoint projectiles upon cast.
- Does not travel the full distance, when targeting closer than the max distance.
- Does not dispel status buffs and debuffs.
-   Neither affect ability cooldowns nor restore mana.
-   Does not perform instant attacks to trigger the Time Lock. Instead, the is applied on enemies, which makes Time Lock trigger on them.
-     This means Time Lock applied this way cannot proc more than once, and it does not affect Couriers.
-     Despite not performing instant attacks, for melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
-   Dispelling this debuff does not remove the Time Lock stun, but it prevents the Time Lock instant attack from occurring.
-   Fully affects hidden or ethereal units and units in the Fog of War at the landing destination, but not invisible units.
-   If Time Lock is not leveled, it is not applied.

## Time Dilation (`faceless_void_time_dilation`)

Faceless Void envelops nearby enemies with time dilating fields to slow cooldown progression of their abilities. Each enveloped enemy gains one Time Dilation stack when applied, and one stack per ability they have on cooldown. Each stack deals damage per second and slows movement and attack speed. The duration is paused while affected by Chronosphere.

Official notes:
- Does not affect item cooldowns.
- Number of stacks can change during the effect. Casting an ability will provide a stack if it goes on cooldown. If an ability cooldown ends during Time Dilation, a stack will be removed.

Wiki notes:
-   Affects cooldowns of passive abilities as well, but not item ability cooldowns.
-   Abilities affected by Time Dilation can still be reset (e.g. Refresher Orb).
- The debuff applied has no stack limit, and the number of stacks can be seen on the status buff icon.
-   Each ability on cooldown adds a stack. Also counts the cooldown of the following hidden/acquired abilities:
-     Abilities acquired via Devour.
-     Spirit Form abilities.
-     Previously Invoked abilities.
-     Abilities acquired from the Morphed targeted.
-     Abilities acquired via Spell Steal.
-     Losing already granted abilities by Aghanim's Scepter (e.g. putting item in backpack, selling, etc.).
-   Time Dilation's debuff value does not include acquired abilities on cooldown and already lost, as they are not hidden, but removed.
-   Also, it does not include abilities that are unaffected by cooldown manipulation.
- The debuff checks all cooldowns continuously and adapts the slow and damage values and stack count immediately.
-   Successive casts do not stack but refresh the duration.
-   Also refreshes the debuff duration for enemy units affected by Chronosphere, effectively extending the duration at most for seconds.
- Can deal up to the following amount of damage (before reductions) with a certain amount of ability cooldowns, considering the cooldowns are present for the entire duration:
- Deals 0 damage to units affected if they don't have any abilities on cooldown.
-   Fully procs on-damage effects if no abilities are on cooldown, such as Corrosive Skin, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Cos Has a cast backswing of 0.7 with equipped.

## Time Lock (`faceless_void_time_lock`)

Adds the chance for an attack to lock an enemy unit in time while attacking it a second time.

Official notes:
- Does not stack with Skull Basher.

Wiki notes:
-   The bash from Skull Basher and Abyssal Blade is innately disabled for Faceless Void, even if Time Lock isn't leveled up.
- The proccing attack first applies the debuff, then its own damage.
-   This instant attack can proc any attack modifiers and on-hit effects normally, including Time Lock itself. They do not have True Strike, but ignore disarms.
-   If the caster is a ranged hero, the instant attacks use their attack projectile.
-   Cleave effects are based on Faceless Void's position and not the position of the image of him that appears.
-   Death does not prevent the proccing attack from applying Time Lock on the affected target.
-   Fully works with spell damage amplification and spell lifesteal, but not affected or considered by anything that works with attack damage.
-   Time Lock first applies the spell damage, then the instant attack.
- The bash duration treats illusions, creep-heroes, Roshan and Couriers as heroes.
- The instant attack and spell damage is independent of the stun debuff and happens even if it gets dispelled.
- Time Lock works against Couriers, but not against wards and buildings.
- Time Lock uses pseudo-random distribution.

## Reverse Time Walk (`faceless_void_time_walk_reverse`)

Available for 1.5 seconds after landing Time Walk. If used in this period, you will reverse your time walk back to your previous cast location. Does not affect health or proc scepter hits.

Wiki notes:
- This sub-ability stays inactive until Time Walk is cast and turns inactive again once the reversal time window pass.
-   Cooldown resetting sources (e.g. Refresher Orb) immediately turns this sub-ability inactive.
- Upon cast, moves Faceless Void back to where he was as he cast Time Walk, using the same travel speed.
- Neither disjoint projectiles, nor reverse anything else.

## Distortion Field (`faceless_void_distortion_field`)

Enemy Attack Projectiles targetting Faceless Void or allied heroes within a 1200 radius of him get slowed by 40%, when they get  within 500 distance of their target.

## Chronosphere (`faceless_void_chronosphere`)

Creates a blister in spacetime, trapping all units caught in its sphere of influence and causes you to move very quickly inside it. Only Faceless Void and any units he controls are unaffected. Invisible enemies in the sphere will be revealed.

Official notes:
- Pauses all units and buildings, friendly or enemy, except those owned by Faceless Void.
- Faceless Void is never affected by Chronospheres with any owner.

Wiki notes:
- Does not affect Couriers, hidden units and invulnerable heroes or clones (e.g. Wukong's Command or Parting Shot). All other invulnerable units are fully affected.
-   Does not affect Nimbus from casting Lightning Bolt.
-   Instantly destroy Homing Missiles and Beetles latched before Chronosphere.
-     However, Beetles that are still traveling can latch on to units within the Chronosphere without being destroyed.
-   Instantly causes already latched Phantoms to return to their caster, and freezes traveling Phantoms.
-   Instantly unperch units on trees with Tree Dance.
- Affected units are stunned within the radius.
-   When other units are moved into the effect radius, they are also affected for the remaining duration.
-   Only enemies' abilities' cooldowns, including the charge replenish time, are paused for the duration.
- Grants Faceless Void and his player-controlled units haste and phased movement while in the Chronosphere.
-   Faceless Void and all illusions based on him, regardless of faction, are innately immune to Chronosphere's disable.
-   However, the haste and phased movement is only provided to the caster and their units.
-   Chronosphere reveals Proximity Mines and units affected by the following abilities:
-     Blur, Disguise and Solitary Disguise.
- Cancels most sources of forced movement upon applying the disabling debuff on a unit.
- Most abilities or items can move units out of Chronosphere, except the following:
-   Force Boots, Force Staff, Hurricane Pike, Psychic Headband, Geomagnetic Grip, Dispose Telekinesis, Firesnap Cookie and Snowball.
- Despite its visual effects, the effective area is a cylinder and not a sphere.
-   Therefore, it unperches Tree Dance targets on trees.
- Cos Has a cast backswing of 0.6 with equipped.
-   The talent also affects all player-controlled units of Faceless Void while inside the Chronosphere.
