# Treant Protector

Wiki page last edited 2024-11-21.

## Nature's Grasp (`treant_natures_grasp`)

Creates vines towards the target location. Vines slow down and deal damage to enemies that walk through. Does 35% less damage to creeps.

Wiki notes:
-   If a tree is within the radius of any thicket, all thickets deal increased damage.
-   Checks for trees once upon creation of the path. Trees created or destroyed after the thickets' creation are ignored.
-   There are two different modifiers used — the is used by regular thickets, while the is used by thickets buffed by trees.
-   Both of these modifiers stack with each other but do not stack with multiple of themselves.
- Treats creep-heroes as creeps.
- Successive debuffs do not update the damage values but refresh their duration.

## Leech Seed (`treant_leech_seed`)

Treant's attack plants a life-sapping seed in an enemy unit. That unit takes additional magic damage, is rooted and disarmed for a short duration, and emits 2 healing pulses to up to 5 nearby allies of Treant Protector based on the damage dealt by the attack.

Wiki notes:
-   Healing projectiles cannot target invulnerable or hidden units, but airborne projectiles still heal them.
-   Always heals for the full amount per instance, regardless of how much damage the target actually takes.
- The debuff persists through death, so even when the target dies, Leech Seed continues pulsing.
- If the target turns invisible while Leech Seed is still active, the pulses continue coming from its current actual position, making it possible to track the target.
- Sapling Facet allows Leech Seed to be cast at the target location, instead of an unit, planting a tree that generates both the damage and healing pulses.
-   The tree is instantly regrown if destroyed.
-   Tree may impair vision through fog of war and block units pathways. It also increases damage from Nature's Grasp when touching a tree.
-   Since it's Point Target and not Single Unit Target, the tree doesn't damage only the targeted unit, but generates damaging pulses to every Unit on its area of effect, dealing reduced damage to creeps.
-   With both Cast Range and Area of Effect, pulses can damage/heal enemies/allies up to 1200 distance towards the angle it's been cast.

## Living Armor (`treant_living_armor`)

Infuses the target hero or structure with a protective coating which heals the target and blocks damage from player-controlled sources. Each time this spell blocks damage, the block amount is decreased. If the damage block is decreased to 0, the buff is removed early.

Official notes:
- Instances of damage less than 20 are ignored.

Wiki notes:
-   Although creeps can be directly targeted, ground-targeting excludes creeps.
-   Treats creep-heroes as heroes.
-   automatically targets self.
-   Fully affects ally Couriers.
- Can be cast on buildings, but not on wards.
-   Cannot target invulnerable and hidden units.
-   ground-targets the ability and centers the radius around Treant Protector.

## Eyes In The Forest (`treant_eyes_in_the_forest`)

Treant Protector enchants a tree, which grants him unobstructed vision in that location. The eyes last for 360 seconds and are invisible, but are destroyed if their host tree is destroyed or if they are attacked directly.

Official notes:
- Being entangled by Overgrowth through enchanted trees from Eyes in the Forest does damage.
- If the enemy has True Sight, they will be able to see which trees are enchanted.

Wiki notes:
-   The set tree respawn time is innate to Treant Protector, and requires Eyes In The Forest to be unlocked.
-   Acquiring Aghanim's Scepter causes destroyed trees on the map to respawn immediately.
- There is no limit on how many enchanted trees can be up at one time, and the enchantment lasts until the tree is destroyed.
-   A single tree can be enchanted multiple times. However, this provides no gameplay benefit.
- Enchanted trees have distinct icons on the minimap. It is colored green/ if Treant Protector is an ally.
-   Except for the following True Sight sources: Rocket Flare, Gem of True Sight's Reveal and Seer Stone's Reveal.
- The sound effect upon cast is audible to allies only.
-   Overgrowth notes fully apply.
-   Multiple overlapping Overgrowth radius do not stack.
- When losing Aghanim's Scepter, the enchanted trees still provide vision, and the enchantment is not removed.
-   However, Overgrowth no longer root enemies around the enchanted trees anymore.

## Nature's Guise (`treant_natures_guise`)

Grants bonus movement speed when near trees. Treant Protector additionally has Tree Walking if he has not taken damage for 2.75 seconds. While Tree Walking, Nature's Guise can be activated to grant Treant invisibility until he attacks or is no longer near a tree.

Official notes:
- While affected by Nature's Guise, Treant can move unobstructed through other trees.
- Vines from Nature's Grasp are considered trees for this ability.
- While Tree Walking, taking damage does not disable the active ability or Tree Walking.

Wiki notes:
- Nature's Guise is disabled when taking damage greater than 0 (after reductions), while not already affected by it.
-   Only damage from player-controlled sources, including allies, and Roshan can disable Nature's Guise.
-   As long as Treant Protector is within the tree search radius, taking damage does not disable any of the passive bonuses.
-   Trees include allied Nature's Guise vines, regular trees and planted trees.
- Tree-walking does not grant phased movement.
- [Shard] Attacks now root the target whenever the ability is off cooldown, preventing them from moving and casting certain mobility abilities.
-   The first damage instance is dealt after a quarter of the root duration is over, and not immediately upon placing the debuff.
-   Provides True Sight over the target.
-   This means the invisibility is not lost instantly upon getting out of range of a tree, and may not be lost at all when coming within range of a tree again.
-   Casting abilities do not break the invisibility.
-   However, attacking breaks the invisibility, regardless of whether the attack actually landed or not.
-   Nature's Guise uses the cooldown system to indicate its fade delay for its invisibility. It has visual purposes only.

## Overgrowth (`treant_overgrowth`)

Summons an overgrowth of vines and branches around Treant that deal damage to afflicted enemies and prevent them from moving, blinking, going invisible, or attacking.

Official notes:
- Works on Debuff Immune units, but if units gain debuff immunity after the effect starts, they'll break free.

Wiki notes:
-   Provides True Sight over the targets, but does not affect already invisible targets.
- Forces a stop command onto affected units upon placing the debuff, canceling ability casts, and interrupting channeling abilities.
-   Since this only happens once upon placing the debuff, it does not prevent other channeling abilities after the debuff is placed.
-   Multiple overlapping Overgrowth radius do not stack.
- Treant Protector has "Riki was here" carved into his side (near the left-handed runes on his belt).
- Treant Protector's appearance, name, and voice are based heavily on Treebeard, the eldest of the Ent race, who appears in the "Lord of the Rings" books and movies.
- <sm2>vo_treant_treant_levelup_01.mp3</sm2> "They say my bark is worse than my bite. I wonder what that means." is a reference to the speaking tree "Grandmother Willow" from Pocahontas.
- "You were nasty, brutal, and most of all short", in reply to killing Pugna, is a reference to the 1651 book, Leviathan by Thomas Hobbes.
