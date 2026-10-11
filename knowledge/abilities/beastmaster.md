# Beastmaster

Wiki page last edited 2026-05-05.

## Wild Axes (`beastmaster_wild_axes`)

Beastmaster sends his axes flying and calls them home again, slicing through enemy units and trees along their path.  Each axe can hit an enemy once, and amplifies subsequent damage from Beastmaster and his units.

Official notes:
- This ability destroys trees.

Wiki notes:
-   Upon returning, their speed periodically adapts based on their distance to Beastmaster and the remaining travel time.
-   The axes fly in arcs, so that the axe coming from Beastmaster's left hand travels back toward his right hand, and vice versa.
- The axes first apply the debuff, then the damage. This means they effectively amplify their own damage as well.
-   Uses one on hit targets for all stacks. The debuff has a number on it, showing the number of stacks.
-   Since the axes work separately, one of the axes always benefits from 2 stacks of the debuff, if both hit.
-   Successive hits on the same unit fully refresh the whole stack's duration.
- Applies generic incoming damage amplification on affected enemy units. Stacks additively with other sources of generic incoming damage manipulation.
-   Affects all damage types the targets receive from Beastmaster, including from all his abilities, and damage from all of his player-controlled units.
-   Does not amplify the following damage sources:
-     Damage flagged as HP removal.
-     Damage sources from allies.

## Summon Razorback (`beastmaster_summon_razorback`)

Beastmaster calls forth a Boar to aid in the battlefield. The Boar has a passive poison attack that slows attack and movement speeds.

## Summon Raptors (`beastmaster_summon_raptor`)

Beastmaster summons 2 hawks that circle around Beastmaster and dive-bombs at enemies with a base attack rate of every 4s, damaging and rooting them. Attack rate increases with the Hawk's attack speed. Prioritizes heroes. 

## Inner Beast (`beastmaster_inner_beast`)

Untaps the inner fury of Beastmaster and units he controls, passively increasing their attack speed.

Official notes:
- Break disables the passive attack speed bonus.

## Drums of Slom (`beastmaster_drums_of_slom`)

Attacks from Beastmaster or a nearby unit he controls will cause him bang his drum, dealing damage to nearby units and healing Beastmaster and units under his control for a portion of the damage dealt. Every attack decreases the interval between drum hits down to a minimum of 0.5s between hits after 20 attacks. If no attacks are made, the intervals gradually increase.<br><br>Using Primal Roar counts as 10 attacks.

Wiki notes:
- Grants stacks in the following conditions:
-   Beastmaster's attacks, including instant attack sources.
-   Beastmaster's player-controlled unit(s)' attacks within 1200 radius, except ward-type units.
-   Primal Roar
- Does not grant stacks from other spell damage sources of Beastmaster.
- Deals damage and heals in the same interval upon proc.
-   The procced pulse(s) do not stop even when Beastmaster is disabled.
- The healing value is based on the damage dealt, damage manipulation sources (e.g. amplifying damage with Wild Axes) fully affects the healing value.
-   However, the damage applied to illusions are not amplified by the illusion's incoming damage manipulation values.
-   The healing value itself can still be subjected to heal manipulation despite the floating values shown.
- Treats illusions and clones as heroes.
-   Does not affect ancient creeps.

## Primal Roar (`beastmaster_primal_roar`)

Beastmaster lets loose a deafening roar that stuns, and shoves open a path to its target. All units in the path of the roar are damaged, while units shoved aside by the roar have their movement and attack speed slowed. Additionally, Beastmaster and his units gain 40% movement speed for 2 seconds.

Wiki notes:
-   Affected units are fully disabled during the knockback.
- Can be cast on Couriers to stun and damage them.
-   They are also affected by the knockback as secondary targets.
-   Units hit by the knockback destroy trees within 100 radius and are made to face toward the direction they are getting pushed.
- The knockback and slow have a dynamic range, based on the distance between Beastmaster and the primary target.
-   For every 2 distance between Beastmaster and the target upon cast, the knockback range increases by 1.
- When an enemy is perfectly aligned with Beastmaster and his Primal Roar target, it does not get knocked aside.
-   However, the slow and damage are still applied, and the target is still disabled for the knockback duration.
- On the primary target, the roar first applies the debuff, then the damage.
-   On secondary targets, the roar first applies the damage, then the debuff.
- The movement speed bonus only affects Beastmaster and his units. Other nearby allies are not buffed.
