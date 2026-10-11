# Meepo

Wiki page last edited 2025-12-02.

## Earthbind (`meepo_earthbind`)

Tosses a net at the target point, rooting down all enemy units in an area around it.

Official notes:
- Affects invisible units, revealing them.
- Does not work on Debuff Immune units or Roshan.

Wiki notes:
- Roots the targets, preventing them from moving and casting certain mobility abilities.
-   Provides True Sight and shared vision over the targets.
- The net provides 300 radius flying vision around itself as it travels. This vision does not last.
- Fully affects invisible units and units inside the Fog of War.
- [Scepter] MegaMeepo now grants an additional Earthbind net per Meepo Clone stacked.
-   Attacks against the affected target have absolute accuracy, which prevents its attacks from being missed (i.e. evasion or blind effects).

## Poof (`meepo_poof`)

Drawing mystical energies from the earth, a Meepo can teleport to another Meepo or itself after channeling for 1.5 seconds, damaging the enemy in both the departure and arrival locations. <br><br>If the ability is in alt-cast state, all Meepos will also cast Poof to the target. When cast on the ground, all Meepos except the selected one will Poof to the closest location.

Official notes:
- Can be cast through the minimap.
- Can teleport to Meepo illusions.

Wiki notes:
- Upon leveling Poof for the first time, it has disabled by default, activating Alt-Cast on one Meepo changes the ability's functionality on all Meepos.
- With Alt-Cast disabled:
-   automatically targets self.
-   To Poof to invulnerable or hidden targets, it has to be unit-targeted to Poof to the target.
-   When ground-targeted, the Meepo closest to the target point is chosen upon the completion of the ability's cast point, which can be the same Meepo who casts Poof.
- With Alt-Cast activated:
-   Neither can Poof to invulnerable nor hidden targets.
-   Unit-targeting a specific Meepo will cause all Meepos to cast Poof on the targeted Meepo, if able.
-   When ground-targeted, all Meepos except the casting Meepo will Poof to the Meepo nearest to the targeted location, if able. This interrupts the casting Meepo's actions even though it does not Poof.
- Does not disjoint projectiles.
- Poof deals its damage once at the cast location and once at the destination point.
-   The damage from Poof stacks, so enemies within the cast location and destination point effectively take double the damage.
- Can deal up to the following amount of damage (before reductions) when a certain number of Meepos casts it at the same spot:

## Ransack (`meepo_ransack`)

Steals health from the enemy with each strike and heals all other Meepos for that amount.<br><br>Reduced to <span class="GameplayVariable">60%</span> against creeps.

Official notes:
- Amount healed is amplified by Health Restoration Amplification

Wiki notes:
- Treat Couriers and illusions as heroes, and creep-heroes as creeps.
- The bonus damage is applied as pure spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- Heals all Meepos, including the attacking Meepo, excluding illusions, by a set amount.
-   Always heals for the full amount per attack, regardless of how much damage the target actually takes.
-   The heal counts as lifesteal, so that it is affected by lifesteal manipulation, but not by heal manipulation.
- Does not work against Roshan and on allies.

## Dig (`meepo_petrify`)

Digs into the ground for a short duration, dispelling Meepo and causing him to become invulnerable and untargetable for 3s. Restores 25%% of his max health over that duration.<br><br>DISPEL TYPE: Basic Dispel

Wiki notes:
-   This ability is granted to all Meepo Clones.
- Applies a basic dispel on the caster upon cast.
- Stuns the caster for the duration, and turns them invulnerable and hidden.
- Restores health in the form of health regeneration.

## MegaMeepo (`meepo_megameepo`)

Primary Meepo mounts all other Meepos in a 600 radius around him on top of his shoulders. While in this form, he gains 40% of the other Meepo stats and can Fling them at enemies, dealing damage and slowing them.  When cast, Earthbind generates additional nets and Poof deals 50% more damage for each Meepo on top.

Wiki notes:
-   MegaMeepo and the MegaMeepo Fling sub-ability is only granted to the Meepo Prima and not to any of the Meepo Clones.
- All Meepo Clones within the radius travel to the Meepo Prime at a speed of 900 upon cast.
-   Hidden and invulnerable Meepo Clones do not travel to the Meepo Prime.
-   Does not disjoint already traveling Meepo Clones upon cast.
- Grants the Meepo Clones invulnerability and turns them hidden while traveling to the Meepo Prime.
- Periodically moves all Meepo Clones stacked to the Meepo Prime's current position. This affects the following things:
-   Upon MegaMeepo ending in any way, the Meepo Clones reappear at Meepo Prime's current location.
-   Every aura the Meepo Clones have is now bestowed around the Meepo Prime.
-   Relocate and Recall cause the affected Meepo Clone to be selectively removed from the MegaMeepo stack and reappear.
-     This neither changes the MegaMeepo stacked height nor the Meepo Clone's stacked position.
- The Meepo Prime still wields its weapon and its always placed at the bottom of the MegaMeepo stack.
-   Other Meepo Clones, except the highest Meepo Clone, visually raises their hands up visually carrying the other Meepo Clones above them on the stack.
- Grants the Meepo Prime bonus based on the current highest attribute value from base attributes and attributes gained from levels, and from the number of Meepo Clones stacked. This can be defined as:
-   This affects the following things:
- The Meepo Prime keeps the health and mana percentages upon losing MegaMeepo form.

## Divided We Stand (`meepo_divided_we_stand`)

Meepo summons another Meepo, which levels up and shares items and experience with the main Meepo. Ability cooldowns are independent, but items share cooldowns between Meepos, except Teleport Scrolls. <br><br>Damage, attack speed, health, mana, regeneration, mana burn, and proc chance bonuses from items are distributed equally among the amount of Meepos, making them 50/66/75/80% less effective.<br><br>If any Meepo dies, they all die.

Wiki notes:
- Upon leveling, the Meepo Clones always spawn with full health and mana next to Meepo Prime, even when leveling from a clone.
- The Meepo Prime and his clones are each represented by an icon with health and mana bars for each on the top left corner of the screen.
-   When a Meepo is selected, its icon becomes brighter. When a Meepo takes damage, its icon blinks red.
- The seconds min respawn time does not apply if Meepo is forced killed when any of its Meepo Clones die to neutral creeps.
- Meepo Clones benefit from all talents bonuses, and from any attributes increasing sources.
-   However, they do not benefit from other stats from item bonuses (damage, health, armor, etc.).
-   When Meepo Prime loses attributes (e.g. to Decay or Glaives of Wisdom), the Meepo Clones' attributes adapt.
-   However, Meepo Clones themselves are still independently subjected to attribute loss. The other Meepo Clones do not adapt to any of the other clones losing attributes.
- Stacks multiplicatively with other magic resistance sources.
- When Meepo respawns with Reincarnation, all Meepo Clones respawn next to the Meepo Prime, and not at their death location.

## Geomancy (`meepo_geomancy`)

Meepo grants stacking bonuses to himself and his clones based on their terrain.  Each Meepo grants his bonus to the other Meepos.<br><br>If there is a tree within 250 range, he receives 1 HP regen.<br><br>If he is standing on dirt, he receives 2% bonus movement speed.<br><br>If he is in the water, his attacks slow the target by 2% for 2 seconds.

Official notes:
- Dirt includes any terrain that is not water.
