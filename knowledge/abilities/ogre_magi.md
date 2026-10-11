# Ogre Magi

Wiki page last edited 2026-10-05.

## Fireblast (`ogre_magi_fireblast`)

Blasts an enemy unit with a wave of fire, dealing damage and stunning the target.

Official notes:
- When Multicast, Fireblast hits the same target each time with a 0.6 seconds interval.

Wiki notes:
- Can stun and deal up to the following amount of damage (before reductions) per Multicast level:
-   Multicast notes fully apply.
-   These procs do not trigger the cooldown and work while on cooldown, and do not cost mana. Therefore, they do not proc on-cast effects either.
-   The procs use pseudo-random distribution.

## Ignite (`ogre_magi_ignite`)

Drenches the target and another random unit in volatile chemicals, causing it to burst into flames. The target is in immense pain, taking damage and moving more slowly.

Official notes:
- Multicast makes this spell have a chance to cast multiple times at random enemy units in a 1400 area of effect.
- Ignite hitting an already affected unit adds to the burn duration.

Wiki notes:
- The second projectile only targets enemies that do not have the Ignite debuff yet.
- If multiple enemies that are not ignited yet are within range, it chooses the closer target for the second projectile.
-   Cannot target invisible, invulnerable, or hidden units, or units inside the Fog of War.
-     Can target secondary untargetable units from Shadows and Shadow Realm.
-   Prioritizes units without the Ignite debuff.
-   Cannot target invisible, invulnerable, or hidden units, or units inside the Fog of War.
-   If there are multiple valid targets, the next multicasted Ignite in a single multicast sequence will not target the same target as the last Ignite.
-   Can hit the same unit multiple times.
- The debuff from Ignite does not stack with itself.
-   However, successive instances increase the duration of the existing debuff, instead of refreshing it.
- Deals damage in 1-second intervals, starting immediately as the debuff is placed.
-   When Multicast onto the same target, each projectile applies a damage tick on impact.
-   However, the tick timer gets reset on each impact as well, so that all but 1 of the ticks on impact get canceled out, resulting in an average up to:
- With Multicast, it can up to the following damage instances and total damage:

## Bloodlust (`ogre_magi_bloodlust`)

Incites a frenzy in a friendly unit, increasing its movement speed and attack speed. Gives bonus attack speed if cast on Ogre himself. Can be cast on towers.

Official notes:
- When multicast, nearby allies will be selected randomly in an 700 area of effect to receive Bloodlust.

Wiki notes:
- Can be cast on any ally, including buildings and invulnerable allies.
-   Cannot be cast on wards and attached type units.
-   automatically targets self.
-   Buildings are not affected when multicast.
- Increase the targets' model size by 25% for its duration. This has no impact on its collision size.
- With , Ogre Magi automatically casts this ability on the closest random ally hero or Towers, without priorities, that does not have the Bloodlust buff on.
-   Treats clones and creep-heroes as heroes, illusions as creeps.
-   Interrupts Ogre Magi's current orders and queued commands. Does not auto-cast while channeling.
-   Does not automatically target the following units:
-     Spell immune creep-heroes and summons.
-     Couriers.
-     Lane creeps.
- Fully affects Couriers.

## Unrefined Fireblast (`ogre_magi_unrefined_fireblast`)

Blasts an enemy unit with a wave of fire, dealing 150 + 1.5x Ogre's Strength in damage and stunning the target. Its mana cost is 35% of Ogre Magi's current mana.

Official notes:
- When Multicast, Unrefined Fireblast hits the same target each time with a 0.6 seconds interval.

Wiki notes:
-   Therefore, this ability can be cast even with 0 mana.
-   The mana cost tooltip displays the momentary mana cost based on the current mana, and updates whenever the tooltip is called.
- Unrefined Fireblast first applies the damage, then the debuff.

## Fire Shield (`ogre_magi_smash`)

Creates a shield around the target ally, absorbing a percentage of the damage of next 3 attacks from enemy heroes. When damage is absorbed, a fireball is launched at the attacker. Can be cast on towers.

Official notes:
- When multicast, nearby allies will be selected randomly in an 1000 area of effect to receive Fire Shield.

Wiki notes:
- Can be cast on any ally, including buildings, excluding wards.
-   Cannot be cast on invulnerable units. However, Multicast can target invulnerable units.
-   automatically targets self.
-   Treats clones and creep-heroes as heroes, illusions as creeps.
-   Does not automatically target the following units:
-     Spell immune creep-heroes and summons.
-     Couriers, but can be manually targeted.
-     Lane creeps.
- Fire Shield only reacts on attack damage greater than 0 (after reductions), the damage reduction component only applies to the attack damage received from attacks it reacts to.
-   Can only trigger when an enemy unit lands an attack, including instant attacks, regardless of distance. Does not trigger on missed attacks.
- Applies generic incoming damage reduction on the affected target. Stacks additively with other sources of generic incoming damage manipulation.
-   Affects only hero-based attack damage of all damage types the affected target recieves.
-   Treats attack damage from clones and illusions as heroes, and creep-heroes as creeps.
-   Does not reduce the following damage sources:
-     Spell damage.
-     Damage flagged as HP removal.
-     Cleave sources.
- The fireballs travel at a speed of 1400.
- The damage of the fireballs is sourced to Ogre Magi, and not the buffed unit.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
- The number of remaining attacks is visualized by the visual effect, with one fire orb orbiting the unit for each remaining instance.
-   A number on the status buff shows the remaining charges as well.
- Successive casts on the same target refresh the duration and reset the number of attack instances.

## Multicast (`ogre_magi_multicast`)

Enables Ogre Magi to cast his abilities and items multiple times with each use. Each point of Strength adds to Multicast chance. Every 16 Strength adds 1%.

Official notes:
- Only targeted abilities and items have a chance to be multicast.
- Targeted abilities and items apply to additional enemies and neutrals in an AoE around Ogre. Fireblast and Unrefined Fireblast hit the same target multiple times.

Wiki notes:
-   Only procs if the targeted unit is an enemy, even for items that can target allies or trees.
-   Multicast items only target enemies, even when the item itself can target allies by default.
-   Cannot affect the same unit again per item ability cast.
-   The item's notes and targeting restriction fully apply (e.g. Items that can only target creeps cannot Multicast on enemy heroes.).
- Does not proc for Helm of the Dominator-based and Urn of Shadows-based items.
-   Visually proc for Urn of Shadows-based items, but its ability effects are not multiplied by Multicast.
- Multicast is resolved in a single roll, rolling from the highest chance to the lowest. This results in the following distribution for each level:
- Ally Couriers are not valid targets for Bloodlust and Fire Shield Multicasts.
- "[https://www.youtube.com/watch?v=q9g3cZBDMWs Ding Ding Ding M*****!!]" refers to Ogre Magi's Immortal item . At the game's final moments before the fountain's destruction, Ogre Magi of Alliance relied on Multicast to kill EG's last hero in the game, Batrider and turned the game in favor of them. LD, who was the caster of the game, was shouting out of his lungs and gave the game one of the most iconic voicelines.
