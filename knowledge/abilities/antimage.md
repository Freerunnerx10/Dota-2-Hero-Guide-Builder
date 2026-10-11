# Anti-Mage

Wiki page last edited 2026-06-04.

## Mana Break (`antimage_mana_break`)

Burns an opponent's mana on each attack and deals damage equal to a percentage of the mana burnt.

Official notes:
- Mana Break has 25% mana burn effect if caused by illusions.

Wiki notes:
-   Illusions deal a reduced amount of bonus damage, since the bonus damage is based on the mana burned.
- Burned mana as damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Anti-Mage's attack damage.
-   The attack damage bonus values are not considered by the following sources:
-     Critical strike sources.
-     Mana loss manipulation sources, despite burning less mana and the affected target losing less mana.
-   However, it is considered by lifesteal and cleave, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- Mana Break applies the mana burn, the attack damage, and then if the target has no mana left, the movement speed slow debuff.
-   Does not work against allied units when attacking them.
-   Does not apply the movement speed slow to units without mana.
-   Successive movement speed slow debuffs do not stack but refresh its duration.
- Plays a different sound effect when the attacked target is below 50% max mana.
- Fully stacks with other Mana Break sources.

## Blink (`antimage_blink`)

Short distance teleportation that allows Anti-Mage to move in and out of combat.

Official notes:
- You can use Blink to dodge incoming projectiles.

Wiki notes:
- Does not blink for the full distance when targeting closer than the max distance.
-   When targeting beyond the max blink distance, Anti-Mage blinks for the max distance towards the targeted point.
- Cos Has a cast backswing of 0.66 with equipped.

## Counterspell (`antimage_counterspell`)

Passively grants magic resistance. Counterspell may be activated to create an anti-magic shell around Anti-Mage that blocks and reflects any targeted spells.

Official notes:
- Break disables the passive magic resistance.

Wiki notes:
- Stacks multiplicatively with other magic resistance sources.
- There is no limit to how many unit-targeted abilities that can be blocked and reflected while active.
-   Counterspell has the highest priority of all Spell Block and Spell Reflection abilities, which causes Linken's Sphere, Lotus Orb, Mirror Shield and an allied Planar Pocket to not trigger for Anti-Mage while Counterspell is active.
-   However, unlike other spell reflection sources, Counterspell does not reflect Phantom Strike and Blink Strike. They do get blocked still.
-   Does not stack with Soulbind, preventing it from duplicating spells onto a chained ally.
- [Shard] Counterspell now creates an illusion facing the same direction as the caster per reflected unit-targeted ability.
-   The illusion cannot act and is uncontrollable. However, it is not invulnerable and can be attacked and killed normally.
-   The illusion is permanently phased.
-   The illusion has a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- Counterspell is cast simultaneously by the created illusion whenever Anti-Mage casts it.
- The illusion ignores the player's auto-attack settings and is always in auto-attack mode.
-   When no enemies are nearby, the illusion idles in place, only moving when getting aggroed.
- [Shard] The Counterspell-illusion spawns at different distances depending on the caster and affected target's collision size as follows:
-   The illusion spawns 58-distance away from the affected target in the following conditions:
-     If both the caster and the affected target have the same collision size.
-     If the affected target's collision size is while the caster's collision size is or vice versa.
-   The illusion spawns 87-distance away from the affected target only when the target's collision size is greater than the caster's collision size.

## Persecutor (`antimage_persectur`)

Attacks slow enemies based on how much mana they are missing. Min slow at 50% mana, up to max slow at 0% mana. No effect if enemy is above 50% mana.

Official notes:
- Full effect if caused by illusions.

## Mana Void (`antimage_mana_void`)

For each point of mana missing by the target unit, damage is dealt to it and surrounding enemies.  The main target is also mini-stunned.

Official notes:
- Damage is calculated based on the primary target's mana, but applied to all enemies within the area of effect.

Wiki notes:
- The damage is based on the difference between the primary target's and mana and is applied to all enemies within the radius.
-   Casting ability on units without mana applies the stun only.
- Mana Void first applies the debuff, then the damage.
- Plays a sound effect during the cast point, which is audible to everyone.
- Cos Has a cast backswing of 1.23 with equipped.
- In DotA, Anti-Mage's full name and title was "Magina, the Anti-Mage"; in Dota 2, his name was removed for unspecified reasons.
-   In DotA, Anti-Mage has a chance to spawn with "BurNIng" as name, instead of Magina, which is a tribute to the professional DotA player.
- In DotA, Anti-Mage and Terrorblade were brothers.
-   This was to be kept in Dota 2 based on certain responses Anti-Mage made in Terrorblade's presence, but upon Terrorblade's release, these relations were severed and thus the lines went unused.
- In DotA, Anti-Mage was blind, due to the model of the Warcraft III character he used, Illidan Stormrage, who was blind.
- Blink Fragment uses the same ability icon as the Desecrate ability from the now removed Ancient Prowler Shaman.
