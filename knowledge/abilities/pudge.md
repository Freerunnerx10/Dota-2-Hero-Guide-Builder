# Pudge

Wiki page last edited 2026-06-04.

## Meat Hook (`pudge_meat_hook`)

Launches a bloody hook toward a unit or location. The hook will snag the first unit it encounters, dragging the unit back to Pudge, killing it if it's a non-ancient creep and dealing damage if it is an enemy otherwise.

Official notes:
- Interrupts channeling spells of the primary target if it's an enemy.
- Meat Hook hits invisible units.
- Meat Hook can go through trees, cliffs, buildings, ancient units and Roshan.
- Meat Hook can drag friendly units, but they won't be damaged.
- Meat Hook can hit and drag runes to Pudge, refunding the Hook's mana cost.

Wiki notes:
- The ability's sound effects are audible to everyone and even through the Fog of War.
- Pudge receives the upon cast, which disables Pudge.
-   The duration is based on the max distance, including cast range bonuses. It does not matter how far the hook actually travels.
-   Upon latching on a unit, Meat Hook no longer self-disables.
-   The search radius is centered around the hook's tip. Getting close to other parts of the hook has no effect.
- Can only affect units while extending, not while retracting. Fully affects invisible units.
-   Cannot hit ancient creeps, invulnerable or hidden units.
-   The hook flies through impassable terrain and trees. It also can drag units over them.
- Meat Hook first applies its damage, then the disable.
-   If the hook collides with a unit that is not a hero, strong illusion, clone or creep-hero, it instantly kills it in the form of HP Removal.
-   The damage dealt can be defined as expr <code>100% × CurrentHP</code>
- Hooked enemies are fully disabled for the entire pull duration.
-   Allies are not disabled. They can act freely while being pulled by the hook.
- When the hook hits a unit, it provides a 4-second 500 radius flying vision at the unit's location upon hit.
- When the hook returns back but the snagged unit does not return together with hook (eg: teleporting when dragging), the snagged unit will be automatically teleported to the hook launch location.
-   However, if the snagged unit is still affected by Forced movement or upward movement when the hook returns back, the teleport will not apply.
- Runes can be hooked as well. A successful rune hook instantly restores the mana cost.

## Rot (`pudge_rot`)

A toxic cloud that deals intense damage and slows movement--harming not only enemy units but Pudge himself.

Official notes:
- Using Rot doesn't interrupt channeling.
- Rot hits invisible units.
- If Pudge is silenced, he can't deactivate Rot if it's activated.
- Rot self-damage is non-lethal.

Wiki notes:
- The self-damage is never lethal, so it cannot be used to deny oneself.
- The area damage and self-damage are independent of each other, so when the self-damage is blocked, the area damage is still applied.
-   When an enemy leaves the area, the lingering debuff continues slowing and damaging until expiring.
-   When Rot is , the lingering debuff only slows, but stops dealing damage.
-   The time intervals are set for the whole game when Rot is toggled the first time.
- If toggled , Rot continues working even when silenced, disabled, or hidden.
- Leveling up Rot while already toggled on immediately updates the damage.
-   The slow on already debuffed enemies is not updated.
-   However, new enemies entering its area get slowed based on its current level.
- [Scepter] Rot's debuff now also applies heal reduction, health regeneration reduction, lifesteal reduction, and spell lifesteal reduction.
-   Immediately updates the damage when Aghanim's Scepter is acquired while toggled , but not the radius.

## Meat Shield (`pudge_flesh_heap`)

Pudge covers himself with a layer of flesh that blocks damage of any type taken from any source.

## Flesh Heap (`pudge_innate_graft_flesh`)

Pudge's skin thickens permanently every time he kills an enemy Hero, gaining 1.6 bonus Strength for each stack.

Official notes:
- Enemy Heroes that die within 450 of Pudge grant a stack regardless of its killer.

Wiki notes:
- Flesh Heap negates a portion of damage (after all reductions), causing several on-damage effects to not trigger if reduced to 0.
-   Does not negate damage on units affected by the following abilities:
-     Aphotic Shield, Defense Matrix, Refraction and Resonant Pulse.
- Successive casts do not stack but refresh the duration.
-   The number of stacks and amount of granted can be seen on the status buff icon.
- Grants a stack in the following conditions as long as Pudge or the owner of the ability is alive:
-   To gain a stack from outside the kill radius, Pudge has to be credited for the kill. Other player-controlled units do not count.
-   When Meepo or its Meepo Clones is instantly killed due to either the Prime or any one of its clones dying.
- Does not grant a stack in the following conditions:
-   If the dying hero has Reincarnation.
-   From killing illusions and the Tempest Double.
- Leveling up the ability immediately updates all stacks to its new values.

## Dismember (`pudge_dismember`)

CHANNELED - Pudge chows down on an enemy unit, disabling it and dealing damage over time. Damage is increased by Pudge's Strength and heals him for the total amount. Pudge pulls the unit at a rate of 75 units, up to a minimum of 125 range.

Official notes:
- If a unit becomes invisible while Dismembered, it will still be under the effects of Dismember.

Wiki notes:
-   Provides True Sight over the target upon cast.
-   Does not provide True Sight if the affected target turns invisible while Dismember is channeling, this does not interrupt the channeling as well.
-   Provides 200 radius ground vision over the affected target upon cast:
-     This vision does not follow the affected target and its duration is independent of the channeling time.
-   If the target turns invulnerable or hidden, the channeling stops instantly.
- Treats clones and illusions as heroes.
-   Treats Couriers as creeps and can be cast on enemy Couriers.
- Treats creep-heroes partly as heroes, and partly as creeps.
-   Uses the hero duration for creep-heroes, but uses the non-hero amount of ticks for them.
-   However, the damage per instance is calculated to match the total damage a hero would take instead.
- Dismember deals a fixed amount of intervals spread evenly over its full duration, with the first tick happening immediately upon cast.
-   Always heals for the full amount per instance, regardless of how much damage the target actually takes.
- Pudge's Dismember responses are Global and audible to everyone, even through the Fog of War.
- [Shard] Dismember can now be cast on ally heroes.
-   Treat clones and illusions as heroes, and creep-heroes as creeps.
-   Cannot be cast on allies who have from Pudge.
-   Disjoints projectiles and applies a strong dispel on the ally target upon cast.
-   The allied hero is invulnerable, hidden and spell immune while swallowed.
-   Therefore, the following abilities are dispelled upon being swallowed, despite only being dispellable by death:
-     Shallow Grave, Tether, Battle Trance and Duel.
-   Only one hero may be swallowed at a time. However, Pudge may cast Dismember on an enemy target while swallowing an ally hero at the same time.
- [Shard] During Dismember, the allied hero is periodically moved to Pudge's current position and prevented from acting, with the exception of toggling Bulwark .
-   Their auras are effectively bestowed around Pudge until Ejected.
-   The periodic movement gets interrupted by teleport effects, without the ally getting ejected. They stay swallowed at the location they got teleported to.
-   Pudge receives the upon cast, which creates the visual indicator above him, visible to allies only.
- During The International 2015, Dendi wore a Pudge costume while playing in the All-Star Match.
- Pudge's line upon landing a hook on an enemy <sm2>vo_pudge_pud_ability_hook_04.mp3</sm2> <sm2>vo_pudge_pud_ability_hook_06.mp3</sm2><sm2>vo_pudge_pud_ability_hook_08.mp3</sm2> "Get over here!" is a reference to the character "Scorpion" from the "Mortal Kombat" franchise, who uses the same line upon hitting his enemy with a similar hook ability.
- <sm2>vo_pudge_pud_rival_20.mp3</sm2> "Keep calm and carrion!" is a play on the "World War 2 British Propaganda phrase Keep calm and carry on".
- The reason Pudge's voice lines are done in a Cockney accent might be the popular rhyming slang term that stands for "look"; "butcher's hook", incidentally representing Pudge's signature move.
- Most of Pudge's Dismember cast lines (<sm2>vo_pudge_pud_ability_devour_15.mp3</sm2> "Fresh meat!") are a reference to "The Butcher" from "Diablo", a title from "Blizzard Entertainment", who also says <sm2>Diablo_Butcher_Fresh_Meat_sound.wav</sm2> "Fresh Meat" as the player meets it the first time.<ref>https://www.youtube.com/watch?v=8wYyCISNkEI&t=28s</ref>
-   In DotA 1, the exact same sound is used by Pudge upon casting Dismember.
