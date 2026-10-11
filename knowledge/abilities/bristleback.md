# Bristleback

Wiki page last edited 2026-06-26.

## Viscous Nasal Goo (`bristleback_viscous_nasal_goo`)

Covers a target in snot, causing it to have reduced armor and movement speed for 5 seconds.  Multiple casts stack and refresh the duration.

Wiki notes:
- Places one debuff on the enemy. This debuff gets stronger when it gets refreshed with successive casts.
-   A number on the icon shows how many times the debuff was refreshed, including the first cast.
- Grants 1 Warpath stack upon cast.
- Treats creep-heroes as heroes.

## Quill Spray (`bristleback_quill_spray`)

Sprays enemy units with quills dealing damage in an area of effect around Bristleback.  Deals bonus damage for every time a unit was hit by Quill Spray in the last 14 seconds.

Official notes:
- Quill Spray damage is not reduced by damage block abilities.

Wiki notes:
- Grants 1 Warpath stack upon cast.
- The quills do not form a ring. They affect every enemy within the expanding area of effect, so it cannot be avoided by blinking towards Bristleback.
- The effect is centered at the cast location, it does not follow Bristleback.
- Places one debuff on each hit enemy and a stack debuff on each cast on each hit enemy.
-   The first debuff shows the number of stack debuffs on the status icon. The stack debuffs are hidden.
-   The stacks' durations are independent of each other. Successive casts do not refresh previous stacks' durations.
- Quill Spray checks how many stacks units have first and deals damage based on that, then increases the number of stacks.
-   The first hit only deals the base damage.
- For how much damage Quill Spray deals with a certain amount of stack on each level (before reductions), please refer to the chart below.
- Fully affect Couriers.

## Bristleback (`bristleback_bristleback`)

Bristleback takes less damage if hit on the sides or rear. If Bristleback takes enough damage from the rear, he releases a Quill Spray of the current level.

Official notes:
- Bristleback's rear is considered to be within 70 degrees from the back.
- Bristleback's side is considered to be within 110 degrees from the back.
- Damage done by Quill Sprays released by this ability passively is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
-   Taking damage from the sides shows no effect.
- Applies generic incoming damage reduction on Bristleback. Stacks additively with other sources of generic incoming damage manipulation.
-   Reduces all damage types Bristleback receives, except from damage flagged as HP removal (e.g. Sunder).
- Checks the damage source's current position and compares it to Bristleback's facing angle on each damage instance.
-   This means on damage over time effects (e.g. Liquid Fire), damage of an instance is only reduced when within the reduction angle.
-   Damage from Death Ward, Proximity Mines is reduced when facing away from them since they are their own source.
-   Passive procs do not interrupt Bristleback's channeling abilities.
-   If Quill Spray is not learned, no quills are procced.
-   The damage counter accumulates damage from the 3 damage types, but not from HP Removal sources or from the no-reflection flag (e.g. Blade Mail).
-   The damage counter has no time limit and only resets once a passive spray occurs.
-   Any exceeding damage is accumulated, a single damage instance can trigger multiple passive Quill Spray procs per damage threshold.
-   These sprays are independent of the cooldown, they do not trigger the ability's cooldown and work while on cooldown.
-   They do not cost mana or proc on-cast effects either.
- Grants 1 Warpath stack per passive proc.
- [Scepter] Adds an active component to Bristleback, with the passive effects still present.
-   Upon cast, Bristleback is disarmed and rotates gradually with a turn rate of 5 until its back completely faces the targeted direction.
-   Gets interrupted only when hexed. Other disables like stuns, taunts, cyclones or fear may change the direction sprays are fired at.
-   Keeps spraying when hidden by any source.
- [Scepter] The following effects are applied on Bristleback while the spray is active:
-   Reduces Bristleback's turn rate to 0.
-   While active, all of Bristleback's abilities, including item abilities, do not require facing the target to cast, as long as the target is within the cast range.
- Quill Spray notes fully apply. If it is not learned, no sprays are launched.
-   However, the other ability effects on Bristleback are still applied.

## Hairball (`bristleback_hairball`)

Coughs a quill-packed hairball towards the target location. Erupts at the location, hitting enemies with Viscous Nasal Goo stacks and Quill Spray.

Wiki notes:
- Grants 1 Warpath stack upon cast.
- The hairball travels at a speed of 1200.
-   Enemies in the Fog of War are also hit by the Viscous Nasal Goo as well as the Quill Sprays.
-     Viscous Nasal Goo does not target invisible units.
-   Viscous Nasal Goo projectile will only hit once, but deal 2 stacks on target.
-   Both Viscous Nasal Goo and Quill Spray notes fully apply.
- The Viscous Nasal Goo and Quill Spray released are based on the current level respectively.
-   If neither is leveled, the ball does nothing upon reaching the targeted area.
- Since Quill Spray travels faster than Viscous Nasal Goo, the quills always hit enemies before the goo does, so the quills do not benefit from the armor reduction.

## Warpath (`bristleback_warpath`)

Bristleback works himself up into a fury every time he casts a spell, increasing his movement speed and damage.

Official notes:
- Bristleback's illusions will receive the bonuses.
- Items will not trigger Warpath.
- Break disables the gaining of new stacks.
- Break does not disable the bonuses from existing stacks.

Wiki notes:
- Grants Warpath stacks in the following conditions:
- Bristleback's model size increases and more particles fly around him the more stacks he has.
-   This has no impact on his collision size.
- Grants regular flat bonus attack damage.
- Each stack places a new buff on Bristleback, with each buff duration independent of the other.
-   The number of stacks can be seen on the status buff icon.
- In DotA, Bristleback's hero model was a quillboar, having a much more boar-like appearance. His loss of boar-like features in Dota 2 was likely made to distinguish him from the quillboar race in the "Warcraft" universe. [http://www.wowpedia.org/Quillboar] As well, his hero title shares the name of a large quillboar tribe in "World of Warcraft". [http://www.wowpedia.org/Bristleback_tribe]
-   Beta information revealed that Bristleback's original name was supposedly to be "Bristlebog", probably to avoid conflict with the aforementioned Bristleback tribe in "World of Warcraft".
-   According to an unused voice response, Bristleback was originally designed with tusks.<ref>Bristleback response: <sm2>vo_bristleback_bristle_levelup_02.mp3</sm2> "My tusks just got sharper."</ref>
-   According to Lycan's response <sm2>vo_lycan_lycan_rival_20.mp3</sm2> "A boar is a wolf's natural prey", one of Bristleback's early designs resembled a boar.
- A silhouette of what appears to be Skywrath Mage can be seen in Bristleback's splash artwork, seemingly still having a beta model/texture.

## Prickly (`bristleback_prickly`)

Bristleback has bonus damage and debuff duration amp against enemy heroes that are behind him.
