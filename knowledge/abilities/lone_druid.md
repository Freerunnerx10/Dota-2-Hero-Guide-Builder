# Lone Druid

Wiki page last edited 2025-07-06.

## Entangle (`lone_druid_entangle`)

Allows Lone Druid to Entangle enemies once they gain 5 stacks. Entangled enemies are rooted and take damage over time.<br><br>When cast, applies 2 stacks to each enemy hero in the area and 5 stacks to enemy creeps. Also empowers Lone Druid for 10s, making him apply 1 stack with each attack on enemy heroes. Enemies cannot gain stacks while Entangled.<br><br>Leveling this ability also levels Spirit Bear's Entangling Claws ability.

Official notes:
- Rooted units can't use Blink abilities and are revealed if they are invisible.
- Lone Druid's Empowered Buff and enemy stack counter debuff cannot be dispelled.
- Entangled debuff is dispellable.
- Creeps can't gain stacks from either Lone Druid's or Spirit Bear's attacks, and are Entangled only on cast.
- Roshan is affected as if he were a hero.

## Spirit Link (`lone_druid_spirit_link`)

Links Lone Druid and the Spirit Bear, increasing their movement speed as well as sharing a percentage of their lifesteal with each other.

Official notes:
- Break disables the shared lifesteal.

Wiki notes:
-   The buff cannot be dispelled and is granted to both Lone Druid and the Spirit Bear even on death.
- Uses lifesteal, but instead of healing Spirit Bear, it heals the Spirit Bear's owner instead.
-   The lifesteal is affected by lifesteal amplification, but only if the amplification source is on Lone Druid.
-   These shared armor values are truncated despite the HUD supporting armor values up to two decimal points.
-   The armor shared is not capped at 0 armor, meaning the shared armor value can be a negative value.
- The visual effect upon leveling up only appears when the Spirit Bear is within 1500 range of Lone Druid.
- [Scepter] Adds an active component to Spirit Link, granting all ability bonuses to the targeted ally hero instead of the Spirit Bear.
-   Cannot be cast on the Spirit Bear.
-   Treat creep-heroes, illusions, clones as heroes.
- Attacks from Lone Druid now heals the target using lifesteal.
-   The lifesteal is also affected by lifesteal amplification, but only if the amplification source is on the affected target.
- Successive casts on different targets refresh the buff duration and link Lone Druid to the new target.
-   The previous target is still linked to Lone Druid, but Lone Druid is no longer connected to the previous target.
-   Therefore, attacks from the previous target still heal Lone Druid, but not the other way around.
- Lone Druid and the Spirit Bear are automatically linked back when either all the linked target(s) or Lone Druid is dead.
-   Upon Lone Druid's death, only the buff on the first targeted ally will be dispelled.
- Spirit Bear All ability effects are granted by a status buff instead for the Spirit Bear.
-   [Scepter] The fountain fear is determined if the Spirit Bear has Aghanim's Scepter equipped when Lone Druid casts Spirit Link on an ally hero.
-     If the Spirit Bear does not have Aghanim's Scepter equipped, Spirit Link mutes and fears the Spirit Bear back to its fountain.
-     Equipping Aghanim's Scepter after getting feared does not dispel the fear.
-     Neither fears nor mutes the Spirit Bear if Spirit Link is cast before Resummoning the Spirit Bear.

## Savage Roar (`lone_druid_savage_roar`)

Lone Druid and the Spirit Bear roar fiercely causing nearby enemies to flee towards their base in terror. Their movement speed is increased by 20%%.

Official notes:
- An entangled hero will not be able to move.
- Cooldown is shared with Spirit Bear.

Wiki notes:
-   However, if the other would normally not be able to cast it (e.g. while stunned or silenced), the effect does not occur.
-     The current cooldown status is ignored and does not prevent the ability from triggering if still on cooldown.
-     The cooldown always triggers, regardless of any status effects.
- Applies fear on all hit enemies within the radius, forcing them to run towards their fountain, while preventing them from acting.
-   [Shard] Savage Roar now first applies the basic dispel on both Lone Druid and the Spirit Bear upon cast, then it grants allies the attack speed and movement speed bonuses.
- Only affects enemy player-controlled units. Lane and neutral creeps are unaffected.
-   This cooldown can be reset with cooldown resetting sources, but it is not affected by percentage-based cooldown reductions.
-   Shares cooldown with the Spirit Bear's Savage Roar.
- Has a cast backswing of 0.63 while in True Form.
- Spirit Bear If Savage Roar is not leveled, or if the caster does not have this ability, the Spirit Bear will not have this ability.
-   Spirit Bear's Savage Roar has a cast backswing of 0.64.
- Same notes as for Spirit Bear's Demolish apply.
- Although only showing 3 levels in the HUD, the ability still scales up to 4 levels based on Summon Spirit Bear's level.
-   If Summon Spirit Bear is not learned, or if the caster does not have this ability, Lone Druid is unable to use Demolish.
- Stacks multiplicatively with other magic resistance sources.
- Same notes as for Spirit Bear's Entangling Claws apply.
- Although only showing 3 levels in the HUD, the ability still scales up to 4 levels based on Summon Spirit Bear's level.
-   If Summon Spirit Bear is not learned, or if the caster does not have this ability, Lone Druid is unable to use Entangling Claws.

## Summon Spirit Bear (`lone_druid_spirit_bear`)

Summons a powerful Spirit Bear companion that can equip items.<br><br>If the bear moves 1100 distance away from the Lone Druid, it cannot attack.  Lone Druid suffers 20% of his max health as backlash damage if the Spirit Bear dies. Spirit Bear has Demolish, Return, Entangling Claws, Savage Roar, and Spirit Link abilities.

Official notes:
- Most spells interact with the Spirit Bear in the same way as they do with heroes.
- Spirit Bear has 0 base attributes, 0 base armor, and %base_magic_resistance%% base magic resistance. Attributes from buffs or items fully affect the bear as they would for Universal heroes.
- Spirit Bear cannot gain experience. The Spirit Bear levels up when Lone Druid levels up.
- Spirit Bear has its own Aghanim's Scepter and Shard upgrades.
- Spirit Bear receives a copy of Lone Druid's Neutral Item that has an independent cooldown.

Wiki notes:
-   The bonuses are applied immediately and do not require the Spirit Bear to be re-summoned.
-   Grants flat base attack damage. Therefore, it is affected by percentage-based attack damage bonuses or reductions.
-   Grants health, while the current health remains the same flat amount.
-   For how much bonus health and base attack damage Spirit Bear gains each level, please refer to the chart below.
-   [Talent] All Spirit Bear related talents immediately update the current active summon.
- On the first cast of Summon Spirit Bear, the bear is summoned. On every following cast, its total health and mana are just replenished or revived.
-   Since the re-summon is not considered death, buffs and debuffs are neither dispelled, nor projectiles are disjointed.
-   However, leveling this ability is considered killing the current Spirit Bear and reviving it, this affects the following things:
-     Interrups the Spirit Bear's current channeling abilities.
-     Automatically levels up all of the Spirit Bear's abilities.
-     Resets the current cooldown of Entangling Claws.
-     Dispels both buffs and debuffs on the Spirit Bear while disjointing projectiles.
- The backlash damage is dealt as pure damage to Lone Druid sourced from the unit that killed the Spirit Bear.
-   Denying the Spirit Bear causes no backlash damage unless it is killed by neutral creeps.
-   Has no minimum damage threshold, so blocked damage also prevents re-summoning it.
-   Self-damage sources and damage flagged as HP Removal do not trigger the damage cooldown.
-   If the Spirit Bear dies, it can be re-summoned immediately.
-   The cooldown is unaffected by cooldown reduction. However, it is affected by cooldown resetting.
- The Spirit Bear is a , making it interact differently with certain abilities and mechanics.
-   The Spirit Bear has an attribute base and gain of 0 + 0 / / per Lone Druid level.
-   Other abilities that affect the Spirit Bear and not other creep-hero units are stated in their respective ability notes.
- The following mechanics fully affect the Spirit Bear, but not other creep-hero units:
-   Illusion creating sources.
-   The Spirit Bear fully trigger Spell Reflection sources.
-   Attribute increasing sources fully grants its bonuses to the Spirit Bear.
- The Spirit Bear can use every item, except for placing Observer and Sentry Wards.
-   Can activate all runes, except .
-   Transmute grants Lone Druid the gold and experience when the Spirit Bear uses it.
-   For more information about Spirit Bear and its item interactions, please refer to the chart below.
-   Despite the value shown in the HUD, spell damage amplification bonuses fully work for the Spirit Bear. The HUD will always show 0%.
- When the Spirit Bear is range away from Lone Druid, it gets disarmed, turns slightly grey, and uses different animations.
-   Both the grey hue and disarm symbol are visible to allies only. Other animations are visible to everyone.
- Has a cast backswing of 0.57 while in True Form.

## True Form (`lone_druid_true_form`)

Lone Druid morphs himself into a raging bear, losing his ranged advantage, but gaining bonus armor, bonus health, and bonus attack damage.

Wiki notes:
-   If Lone Druid dies during the transformation time, the ability's cooldown resets.
-   This causes items that use different values for melee and ranged heroes (e.g. Manta Style) to now treat the caster as a melee hero.
-   Attack range bonuses are not overridden and still work normally.
- Lone Druid gets his and health increased by the given value. This counts as setting health.
-   Upon losing the buff, his current health stays the same and only the max health bonus gets reverted.
- While active, Lone Druid gains Demolish and Entangling Claws based on the same level as the Spirit Bear's abilities:
-   Demolish has a higher building attack damage bonus of for Lone Druid.
-   Entangling Claws has a higher proc chance of for Lone Druid.
- True Form persists through Lone Druid's death. If he dies during it, he respawns in True Form.
- Changes Lone Druid's model and alters his voice.
- The cooldown of an item is bound to the item itself, and not to the unit holding the item. Giving Spirit Bear an item which already is on cooldown, will still be on cooldown in its inventory.
- If the Spirit Bear has an item on cooldown, and then receives the same item again from Lone Druid but off cooldown, the newly received item is usable right away, despite the other one being still on cooldown. Using it puts it on cooldown and restarts the cooldown of the other one (e.g. Lone Druid and Spirit Bear both having Hand of Midas).
-   However, when an item went on cooldown due to a shared cooldown (e.g. Medallion of Courage going on cooldown because of Solar Crest getting used, or when having multiple Faerie Fire), it is not on cooldown when given to the Spirit Bear, since the item itself was not used to proc the cooldown.
- Spirit Bear's Combo Breaker cooldown works completely independently and it is not bound to Lone Druid's.
- Consumables work as if a hero is consuming the item (e.g. Moon Shard).
- Cannot and does not consume Aghanim's Shard.
-   Savage Roar cannot be upgraded this way.
- Cannot pick up Aegis of the Immortal.
- Cannot plant Observer and Sentry Wards.
- Spirit Bear's Avatar duration works completely independently and it is not bound to Lone Druid's.
- Store Rune and Regenerate work as if a hero is using the item.
- Bottle is also refilled when affected by Rejuvenation Aura.
- However, the team chat message displays <code>Lone Druid</code> instead of the <code>Spirit Bear</code> when it uses runes.
- True Sight reveals invisible units when held by Spirit Bear.
- It is dropped when the Spirit Bear dies.
- The item works as if a hero is wielding the item. It is also muted when given to allies.
- It is dropped when the Spirit Bear dies.
- It is possible to swap an Original Rapier between Lone Druid and the Spirit Bear, as it is not muted like how it is for allies. When picked up by an enemy, it turns into a Free Rapier as usual.
- The Spirit Bear can pick up Free Rapiers, and just like heroes, it cannot manually drop a Free Rapier from its inventory.
-   Free Rapiers cannot be swapped between Lone Druid and the Spirit Bear like an Original Rapier.
- The Spirit Bear can activate any rune.
- Lone Druid's original name was "Syllabear", a pun on the name of "Syl-lab-le", one of the developers who worked with Guinsoo. Before retiring, he created this hero.<ref>[http://www.playdota.com/forums/showthread.php?t=199169 Thread on Playdota.com about origins of hero names or titles]</ref> It has now been shortened to "Sylla".
- Lone Druid's design, including sickle and cauldrons, is based on depictions of Celtic druids.
