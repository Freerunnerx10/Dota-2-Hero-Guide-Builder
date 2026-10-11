# Tidehunter

Wiki page last edited 2024-11-21.

## Gush (`tidehunter_gush`)

Summons a gush of water to damage an enemy unit, reducing their movement speed and armor.

Wiki notes:
- Gush first applies the debuff, then the damage.
- Successive debuffs do not update the armor reduction value but refresh its duration.
-   When unit-targeted, the wave is released toward its direction upon cast. However, it does not home in on the target.
-   The wave fully hits invisible and enemies inside the Fog of War.
-   The second sound is used by the wave.

## Kraken Shell (`tidehunter_kraken_shell`)

Thickens Tidehunter's hide to passively block a portion of any incoming physical attack damage. Reduced block amount versus creeps. The hide also removes negative status effects if the damage taken crosses a threshold. Can be activated to double the block amount at the cost of 40% movement speed. Lasts 4s. DISPEL TYPE: Strong Dispel

Official notes:
- Does not stack with items that provide Damage Block.

Wiki notes:
-   The dispel proc is indicated by a sound effect and water particles on Tidehunter's skin.
-   When Kraken Shell is procced by an ability that first deals its damage and then applies its debuff (e.g. Storm Hammer), Tidehunter is dispelled before the ability's debuff is applied.
- Kraken Shell has an ensured Damage Block. Therefore, Damage Block with a lower value (e.g. the innate ability) will not proc, since the higher damage block value takes priority.
-   The passive damage block is always active and it is independent of the damage threshold for the dispel proc.
-   Does not work against damage from wards sources (e.g. Death Ward etc.).
-   Does not reduce physical damage from abilities, except for these abilities.
- Only damage from player-controlled sources (after reductions) is counted towards the debuff removal.
-   Grants a stack even if the dying hero has Reincarnation.
-   Treats Meepo Clones as heroes.
-     However, the Anchor Smash debuff grants one stack regardless of how many Meepo Clones got the debuff.
-   Treats illusions, creep-heroes and the Tempest Double as creeps.
-   The affected target can be killed or denied by any unit, including neutral creeps and death by self-damage. Tidehunter does not need to be credited for the kill.
-   The number of stacks and amount of damage block bonus granted can be seen on the status buff icon. The current damage block values can be seen in its description.

## Anchor Smash (`tidehunter_anchor_smash`)

Tidehunter swings his mighty anchor to attack and deal bonus damage to nearby enemies and reduce their attack damage. The radius of Anchor Smash is Tidehunter's attack range plus 225 units.

Official notes:
- Anchor Smash works on all Ancient creeps except for Roshan.
- Damage done by Anchor Smashes triggered by Kraken Shell Cleanse is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
-   Affects invisible units and units in the Fog of War.
-   Affects ancient creeps, but not wards and Roshan.
- Reduces the main attack damage of affected units. Bonus attack damage is not reduced.
- Anchor Smash first applies the debuff, then the instant attack.
- The debuff of successive casts does not stack but refreshes the debuff duration.
-     These procs do not trigger the cooldown and work while on cooldown, and do not cost mana. Therefore, they do not proc on-cast effects.
-     The procs use pseudo-random distribution.
-     The affected target(s) effectively takes 2 attacks' worth of damage, plus the attack damage bonus, since Anchor Smash deals damage based on Tidehunter's attack damage.

## Dead in the Water (`tidehunter_dead_in_the_water`)

Tidehunter attaches a heavy anchor to an enemy hero. The hero is leashed while attached to the anchor. Attempting to move more than 350 units away from the anchor forces the hero to 100 move speed, dragging the anchor behind them. The anchor can be destroyed with 4 hero attacks.

Wiki notes:
- The projectile travels at a speed of 1000.
- The Anchor spawns 50-distance in front of Tidehunter.
- Leashes the target to the Anchor, while exposing the target and provides True Sight over the affected target.
- Treats illusions, clones and creep-heroes as heroes.
-   However, it treats attacks from clones as heroes, and attacks from creep-heroes and illusions as creeps.
- Within the chain length, the Anchor always moves with the target, even when the affected target teleports, unless the affected target is dead.
-   Does not move upwards along with the affected target.
-   Chronosphere does not prevent the Anchor from moving.
-   The speed value cannot be altered in any way and it is not based on the affected target's movement speed, hence, movement speed bonuses and reductions do not affect it.
- The Anchor is permanently phased and do not block neutral creep camps.

## Ravage (`tidehunter_ravage`)

Slams the ground, causing tentacles to erupt in all directions, damaging and stunning all nearby enemy units.

Official notes:
- Ravage will hit invisible units.
- Ravage waves move outwards at a speed of 725.

Wiki notes:
- Hit units are knocked up 350 range for the initial 0.5 seconds of the stun.
- While in the air, other units may pass below the affected units.
- The tentacle that hits the target is larger. This visual effect can also be seen in the Fog of War.
-   When Ravage hits invisible and untargetable units, the visual effects below the hit unit are still visible.
- The damage is applied upon landing, not upon getting hit.
-   The damage is applied instantly if the stun is dispelled while in the air.
-   It can be avoided by teleporting (e.g. Blink) towards Tidehunter over the ring shortly after cast.
- The name Leviathan is derived from a sea monster in the Bible. It is also used to refer to any large sea monster or creature.
- Previous designs of Tidehunter had him use a large hook as a weapon. This was later replaced by an anchor based on community feedback for several reasons:
-   To match the theme of Anchor Smash.
-   To add a reference to the model Tidehunter uses in "Warcraft 3" DotA, which also uses a giant anchor as weapon.
-   To add another connection between Tidehunter and Kunkka, the anchor is supposedly stolen from one of Kunkka's flagship, as written in the lore of Anchor Smash.
- <sm2>vo_tidehunter_tide_rival_24.mp3</sm2> "Ha ha ha! Women and children and Kunkka first." is a reference to the "Birkenhead Drill", a historical protocol where women and children's lives would be saved first in the case of a life-threatening situation, typically the sinking of a ship.
- <sm2>vo_tidehunter_tide_death_09.mp3</sm2> "I sleep with the fishes." is a reference to "The Godfather", from the line "Luca Brasi sleeps with the fishes."
- Tidehunter has a different voice line when leveling up for each level.
