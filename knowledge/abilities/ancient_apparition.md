# Ancient Apparition

Wiki page last edited 2024-12-05.

## Cold Feet (`ancient_apparition_cold_feet`)

Places a curse on an enemy, dealing damage over time.  If the enemy unit doesn't move outside of the given range from the initial location, it will be stunned and frozen in place after %AbilityDuration% seconds.

Official notes:
- Deals damage every half second.

Wiki notes:
-   This means even when the target moves back within range, it is not frozen or damaged further.
-   Also considers the target's vertical position, getting moved far up enough can stop Cold Feet as well.
- Successive casts on units that already have the Cold Feet modifier do not stack and do nothing.
- The stun is then applied 1 second after the last instance.
-   The break distances are different for each hit enemy. They do not share it.
-   Fully affects invisible enemies and enemies inside the Fog of War.

## Ice Vortex (`ancient_apparition_ice_vortex`)

Creates a vortex of icy energy that slows, deals damage, and increases magic damage done to enemies in its range.

Official notes:
- Provides vision in a small area where it is placed.

Wiki notes:
- Stacks multiplicatively with other magic resistance sources.
- Successive casts of Ice Vortex do not stack. A unit can only be affected by one of them even when multiple of them are overlapping.

## Chilling Touch (`ancient_apparition_chilling_touch`)

Enhances Ancient Apparition's attack with increased range and a burst of magical damage and slow.

Wiki notes:
-   It can only be further increased by attack range bonuses of the same range type as the caster. However, it is not affected by cast range bonuses.
- The bonus damage is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- Debuffs from successive casts fully stack, with each instance creating its own debuff.
- The attacks first apply the debuff, the spell damage, then the attack damage.
- Does not work against allied units, buildings, or wards.

## Bone Chill (`ancient_apparition_bone_chill`)

When Ancient Apparition deals Magic damage to an enemy with his abilities, it is slowed for a short duration. If the target is a Hero, its Strength is also reduced. Multiple instances of this effect stack and have independent durations.

## Ice Blast (`ancient_apparition_ice_blast`)

Launches a tracer toward any location on the battlefield, which must be triggered again to mark the area to be blasted by a damaging explosion of hail. The further the tracer travels, the larger the explosion will be. Enemies caught in the explosion, or who touch the icy ball of hail as it travels, are Frostbitten, taking damage over time and prevented from regenerating or healing. If a Frostbitten unit's health drops below a certain percentage, they will instantly shatter.

Official notes:
- Upon cast, this ability is replaced by Release, used to stop the tracer on the target area.
- The area of effect is 275 + 50*TimeTraveled, capped at 1000.
- Kill will be granted to the source of the damage that triggers the shatter.
- The shatter effect doesn't work on illusions.
- The HP Freeze prevents most kinds of healing, including the fountain, except Sunder, Time Lapse and Supernova.

Wiki notes:
-   The tracer projectile itself is harmless. It neither deals damage nor places the debuff.
-   The tracer is visible to allies only. The initial cast sound is also only audible to allies.
- The tracer provides 500 radius flying vision around itself as it travels. This vision does not last.
- The debuff is only placed on heroes.
-   Treats clones and creep-heroes as heroes, and illusions as creeps.
- The debuff can also be placed on spell immune or invulnerable units, but not on hidden units.
- Unlike the debuff, the explosion damage hits all enemy units, including creeps, excluding buildings and wards.
- The debuff freezes health and prevents the following health increasing effects:
-   Flat current health sources.
-   Percentage-based current health sources.
-   Current health increase from items and/or from health bonus items.
-   Granite Aura
- However, the debuff does not prevent the following sources from increasing health:
-   Setting health sources.
-   health increasing sources.
-   From losing the Whirling Death debuff.
-   From gaining/losing the Decay buff/debuff.
- Units affected by the debuff die instantly when their health drops below the threshold.
-   The debuff checks the unit's health upon taking damage, excluding damage flagged by HP removal.
-   The kill is credited to the source of the damage which brought them below the threshold.
-   However, if it was caused by self-inflicted damage, Ancient Apparition is credited instead.
-   Has a lower priority than Winter's Curse, so if affected by both, Winter's Curse takes priority.
-   Has a higher priority than Reaper's Scythe, so if affected by both, Ice Blast takes priority.
- The following sources prevent affected units from dying while below the kill threshold:
-   Min health (e.g. Shallow Grave).
-   Invulnerability
-   Cold Feet applied by Ice Blast do not cost any mana, and are applied even if the ability itself is not castable.
-   Cold Feet notes fully apply. If it is not leveled, no debuffs are applied.

## Release (`ancient_apparition_ice_blast_release`)

Releases the ice blast to explode at the tracer's current location. Can be cast while silenced.

Wiki notes:
- Upon cast, the tracer stops traveling and marks the total area hit by the explosion once the main projectile reaches its position.
-   The tracer then provides a 4-second 650 radius flying vision at that position.
- The projectile is only released when the sub-ability is cast, or when Ancient Apparition dies while the tracer is still traveling.
- It is not released when the tracer reaches the map boundary. In this case, the ability is wasted.
- Every enemy unit that comes within radius of the projectile as it travels, or is hit by the explosion, gets the .
-   The debuff starts expiring only once outside of the range of the projectile. Getting within range again immediately refreshes the duration.
- The projectile is fully visible to enemies and provides a 3-second 500-radius flying vision as it travels.
-   However unlike the tracer, it is not visible on the minimap.
- Ancient Apparition is unable to level Ice Blast up while this sub-ability is active.
- Kaldr's lore suggests that he is the embodiment of the Heat Death, a theoretical fate of the universe. According to this theory, the universe will achieve thermodynamic equilibrium and will no longer transfer energy. This would result in a universal temperature growing colder and a cessation of processes that require energy consumption, such as life.
- "Kaldr" is old norse and translates to "cold" in English.
- In DotA, Ancient Apparition is one of several heroes with custom models. It utilizes a custom model called [https://www.hiveworkshop.com/threads/icyghost.48095/ "IcyGhost"], created in 2006 by the pseudonymous content creator [https://www.hiveworkshop.com/members/prmosquito.125989/ PrMosquito], from the Hive Workshop community. The Dota 2 counterpart is modeled after the original design.
