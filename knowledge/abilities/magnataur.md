# Magnus

Wiki page last edited 2026-10-05.

## Shockwave (`magnataur_shockwave`)

Magnus sends out a wave of force, damaging enemy units in a line, pulling them towards him, and slowing them for a brief period.

Wiki notes:
- Hit enemies are pulled towards the center of the Shockwave and towards the cast location.
-   The further enemies are from the center of the shockwave, the stronger the pull force is towards its center than towards the cast location.
-   Pulled enemies destroy trees in their path.
- Shockwave first applies the pull debuff, the movement speed slow debuff, and then the damage.
-   Applies the slow and damage to Roshan, but does not pull him.
- The particle effects and a sound effect start playing at the beginning of the cast.
- The slow of multiple casts does not stack, it only refreshes the duration.
-   An enemy may only be hit by one of the shockwaves upon traveling outwards, and once again upon returning.

## Empower (`magnataur_empower`)

When cast on an ally, grants them bonus damage and cleave on attack.   Empower is always on Magnus with 30% larger bonus.

Official notes:
- The bonus damage is based only on base damage and damage from primary attributes.
- Cleave damage goes through spell immunity.
- Ranged units cannot Cleave.

Wiki notes:
-   Can be cast on Couriers but does nothing.
- Grants regular flat bonus attack damage based on the affected unit's main attack damage. Does not further increase bonus attack damage.
-   The unit's current main attack damage is periodically checked and the bonuses are adapted instantly.
- Grants cleave if the affected hero's range type is melee.
- Grants the following bonuses when self-cast:
- Cleave damage has the following properties:
-   It counts as spell damage. However, it has the following flags:
-     No-spell-lifesteal flag, preventing its damage from utilizing spell lifesteal.
-     No-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
-   Cleave damage depends on the attack damage value of the cleaving unit, not on how much their primary attack target took. It is reduced by damage block.
- The complete cleave area is shaped like an isocseles trapezoid in front of the attacking unit.
-   Multiple sources of cleave fully stack and work independently.
-   Does not cleave upon attacking wards, buildings or allied units. Couriers, wards and buildings are unaffected by cleave.
-   Despite the visual effect, the cleave damage is applied instantly in the whole area.

## Skewer (`magnataur_skewer`)

Magnus rushes forward, goring enemy units on his massive tusk. Heroes hit on the way will be dragged to the destination, then damaged and affected by slowed movement speed. The damage is increased based on distance traveled.

Official notes:
- Skewer is interrupted if Magnus is stunned, hexed or banished.

Wiki notes:
-   While charging, he is fully disabled and prevented from acting.
-   When targeting beyond the max skewer distance, Magnus charges for the max distance towards the targeted point.
-   Enemy heroes then land 200 range away in front of Magnus at the end of the charge.
-   Skewer does not affect the same enemy hero again per cast.
-   Treat illusions, clones and creep-heroes as heroes.
- Skewer can only be interrupted by death or by other forced movement sources.
-   Only when Magnus' charge is interrupted, the enemy heroes are no longer dragged.
-   When interrupted, the slow and damage are applied prematurely at the unit's current location.
- Can charge through and drag enemy heroes over impassable terrain.
- Skewer first applies the movement speed slow debuff, then the damage.

## Horn Toss (`magnataur_horn_toss`)

Magnus tosses any enemies in front of him, launching them to his rear. Enemies take damage, spend 0.6 seconds in the air, and are stunned while in the air and an additional amount of time after landing.

Wiki notes:
-   This means it affects units in front of Magnus, and to his left and right up to a certain degree.
- Enemies are always tossed at a location between 180 ‒ 210 range behind Magnus, varying based on where they were in front of him.
-   Affected enemies destroy trees within 200 radius upon landing.
- The damage is applied upon cast, while the movement speed slow is applied upon landing. However, the toss modifier itself applies the slow as well.
-   Applies the damage and debuff to Roshan, but does not toss him.

## Solid Core (`magnataur_solid_core`)

Magnus has increased slow resistance and suffers less knockback from enemy's abilities and items.
