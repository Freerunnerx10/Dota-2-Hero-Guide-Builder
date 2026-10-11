# Outworld Devourer

Wiki page last edited 2026-06-04.

## Arcane Orb (`obsidian_destroyer_arcane_orb`)

Adds extra pure damage to Outworld Destroyer's attacks, based on his remaining mana pool.

Official notes:
- The damage is calculated after the mana cost is spent.

Wiki notes:
-   Both and manually casting it uses Outworld Destroyer's current attack range.
- The bonus damage is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- Arcane Orb first deals the spell damage, then the attack damage, but still depends on the attack hitting the target.
- Checks Outworld Destroyer's mana upon projectile hit, so increasing or decreasing the mana pool while the projectile flies does affect its damage.

## Astral Imprisonment (`obsidian_destroyer_astral_imprisonment`)

Steals a percentage of the target's max mana and places them into an astral prison. The hidden unit is invulnerable and disabled. When the astral prison implodes, it deals damage to the target.

Official notes:
- Imprisoned units can still be hit by Sanity's Eclipse.
- Max mana steal does not increase Outworld Destroyer's current mana values or directly reduce the victim's mana values.

Wiki notes:
-   Cannot be cast on allies who have from Outworld Destroyer.
-   automatically targets self.
- Targeted allies are imprisoned without any of the other effects being applied to them.
- Upon cast, Astral Imprisonment first steals the max mana of the affected enemy hero, then applies its damage at the end of the imprisonment duration.
-   Treats the Spirit Bear, clones and illusions as heroes, creep-heroes as creeps.
-   The same applies when the target(s) gain their mana back while Outworld Destroyer loses its mana upon the buff duration expiring. Only their max mana value is increased, the current mana value stays unchanged.
-   Vice versa, it temporarily increases Outworld Destroyer's max mana by the same amount and keeps its current mana values per cast.
- Each cast places a new buff/debuff on both Outworld Destroyer and the target. This means their durations are independent of each other.
-   The on both Outworld Destroyer and its targets shows how much max mana they gained or lost.
-   Upon death, the dying hero's max mana restores back to its normal values, while Outworld Destroyer keeps the max mana bonus values for the remaining duration.
- Always steals for the full amount per instance, regardless of how much max mana the target actually loses.
- The red ring expanding at the center of the visual effects indicates a fixed 4-second duration. The red ring is visible to allies only.

## Objurgation (`obsidian_destroyer_objurgation`)

Increases Outworld Destroyer's maximum mana. When cast, protects Outworld Destroyer with an all damage barrier equal to a flat amount and a percentage of his maximum mana.

## Essence Flux (`obsidian_destroyer_equilibrium`)

Passively grants a chance to restore a percentage of your max mana each time you cast an ability. Restores less mana from spells that modify attacks.

Wiki notes:
-   Can restore mana from any active abilities, including Toggleable Abilities, Sub Abilities and ablities which can not trigger on-cast effect.
- Does not proc on any item abilities.
- Essence Flux uses pseudo-random distribution.
- [Scepter] Essence Flux first applies a strong dispel upon activation, then applies the buff.
- Essence Flux trigger condition is shown below:
-   Essence Flux can be activated by any damage, includeing damage flagged as HP Removal. But health setting and instantly killing can not activate.
- When triggering moment, Essence Flux actually applies a 100% Terminal Damage Block, it loacted after almost all Damage Manipulation, causing several on-damage effects to not trigger.
-   The Terminal Damage Block can affect any damage, including damage flagged as HP Removal. But can not affect health setting and instantly killing.
-   Fully absorbs damage values of all damage types, causing several on-damage effects to not trigger within its capacity.
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Universal damage barrier has the lowest priority in the group of damage barriers, its capacity is depleted last when combined with other damage-type barriers.
-   However, when combined with other higher-priority damage-negating sources (e.g. Refraction), Essence Flux does not absorb any damage until the damage-negation sources expire.
-   The stack limit duration has the following properties:
-     The duration is set upon cast and is always 1 second less than the cooldown.
-     Cannot be reset by cooldown resetting sources.
-     Can be extended by Time Dilation.

## Sanity's Eclipse (`obsidian_destroyer_sanity_eclipse`)

Unleashes a psychic blast that deals damage to enemies based on the difference between your max mana and the target's max mana. Sanity's Eclipse can hit units trapped by Astral Imprisonment.

Wiki notes:
-   Fully affects units under the effect of Astral Imprisonment as well, regardless of factions, but not other invulnerable or hidden units.
-   However, the Mana Allergy debuff is not applied on hidden units.
- The damage multiplier is based on the mana of Outworld Destroyer and hit enemies, not the current mana.
-   Fully affects units without mana as well, treat units without mana as if they have 0 mana.
- The Mana Allergy heal triggers on each mana cast event from abilities. This includes the following sources:
-   Flat mana cost sources from abilities and item abilities.
-   Mana cost over time sources (e.g. Chakram), the heal triggers on every single instance of mana.
-   Heals for 0 hp when units affected cast abilities with 0-mana cost.
- The Mana Allergy heal does not trigger on the following sources:
-   On mana loss caused by abilities that removes mana offensively (e.g. Mana Break).
-   Fully ignores abilities that do not trigger on-cast effects. Therefore, it will not trigger any heal instance even if these abilities cost mana.
- Mana Allergy self-heals per enemy ability cast based on its original mana cost, regardless of distance.
-   Mana cost reduction sources do not affect the self-healing values.
-   Fully self-heals even when Outworld Destroyer is invulnerable or hidden.
- expr
- Outworld Destroyer was originally called "Obsidian Destroyer" in DotA. Obsidian Destroyer was based on two units in "Warcraft III: Frozen Throne"; the [http://classic.battle.net/war3/undead/units/obsidianstatue.shtml Obsidian Statue], and its alternate form, the [http://classic.battle.net/war3/undead/units/destroyer.shtml Destroyer].
-   Outworld Destroyer was originally added to Dota 2 with his current name, but was changed to "Outworld Demolisher" before the patch left the Test Client. However, due to community outcry, it was changed to "Outworld Devourer" as he arrived on the Main Client. This name was used up until 7.28, where it was changed again to the original Dota 2 iteration of "Outworld Destroyer".
-   Due to the many name changes Outworld Destroyer went through, he gained many humorous community names such as "Outworld Developer", "Outsourced Developer" and "Outhouse Decorator".
- Outworld Destroyer has lines for carrying two, three or even four Aghanim's Scepter. The reason for this is because in Dota 1 early development Aghanim's Scepter was made using Mystic Staff and Soul Booster giving 500 mana and 30 , which helped Outworld Destroyer tremendously.
