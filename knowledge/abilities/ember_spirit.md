# Ember Spirit

Wiki page last edited 2026-05-05.

## Searing Chains (`ember_spirit_searing_chains`)

Ember Spirit unleashes fiery bolas that wrap around nearby enemies, anchoring them in place and dealing damage each second.

Official notes:
- Targets are chosen randomly around Xin.
- Does not affect Debuff Immune or invisible units.

Wiki notes:
-   The units are selected randomly within the search radius. There are no priorities.
- Roots the targets, preventing them from moving and casting certain mobility abilities.
-   Provides True Sight over the targets.
- Does not target invisible units or units inside the Fog of War.
- Successive casts do not update the current debuff instance but refresh the duration instead.
-   The current debuff instance must expire first for the ability values to be updated.

## Sleight of Fist (`ember_spirit_sleight_of_fist`)

Ember Spirit dashes around with blazing speed, attacking all enemies in the targeted area of effect, then returning to his start location.  Deals bonus damage to heroes.

Official notes:
- Targets are determined when the spell is cast.
- A regular attack is done to each target every 0.25 seconds.
- Any attack modifier that Xin has (such as Critical Strike, Bash, Cleave, or Orb effects) will be applied normally on these attacks.
- Abilities and items can be used while Sleight of Fist is active.

Wiki notes:
- Sleight of Fist has the following effects:
-   Disarms and turns Ember Spirit invulnerable and unselectable.
-   Other actions besides attacking can be performed normally during it.
-   It neither has a target limit before marking nor a distance limit after marking all its targets.
-   Ember Spirit cannot recast the ability until the current cast finishes.
- Upon cast, all targets within the area are marked at the same time. A flaming sword appears above them as an indicator, which lasts until they get hit.
-   Units entering the effect radius afterward are neither marked nor attacked.
-   Once a target is marked, it cannot escape regardless of distance.
-   Does not mark invisible or attack immune units.
-   A marked target is fully skipped, when they turn invisible, turn attack immune, or when they die.
-   Fully affects units in the Fog of War, they are also marked upon the cast and get hit as well.
- On each jump, Sleight of Fist positions Ember Spirit 50 range away from his target, on a line between the target and the ability's cast location, then performs an instant attack on each jump against the targets.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike.
-   If Ember Spirit is disarmed by other sources, no instant attack is performed on the jump.
-   Fully ignores Couriers.
-   The instant attacks do not break Disguise when attacking creeps.
- Grants unique flat conditional bonus attack damage against heroes.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Ember Spirit's attack damage upon the instant attacks.
-   The attack damage bonus is considered by critical strike, cleave, and lifesteal, and it can be reduced only by flat reductions (e.g. damage block).
-   Treats illusions and clones as heroes, creep-heroes as creeps.
- After all marked targets have been slashed, Ember Spirit returns to the position he had upon casting Sleight of Fist.
-   That position is marked by a fiery replica of Ember Spirit for the duration.
- Sleight of Fist can only be canceled under the following conditions:
-   Casting Activate Fire Remnant. However, other sources of forced movement do not.
-   Upon Ember Spirit's death.

## Flame Guard (`ember_spirit_flame_guard`)

Ember Spirit surrounds himself with a ring of fire that consumes incoming magic damage, absorbing a percentage of the damage taken. Flame Guard deals damage per second in an area around Ember Spirit while Flame Guard is active. If the shield is broken, the damage is also lost.

Official notes:
- Magic damage reduction is calculated before any reductions.
- The damage lingers for an additional 0.5 seconds after application.

Wiki notes:
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Has a higher priority than universal damage barriers in the group of damage barriers.
-   However, when combined with other damage-negating sources (e.g. Refraction), Flame Guard does not absorb any damage until the damage-negation sources expire.
- Successive casts refresh the buff duration and reset the damage barrier capacity.

## Activate Fire Remnant (`ember_spirit_activate_fire_remnant`)

Select the Fire Remnant to arrive at.

Wiki notes:
-   Ember Spirit is invulnerable while traveling to a Fire Remnant.
- The mana cost of Activate Fire Remnant is always the same, regardless of how many remnants he is traveling to with a single cast.
- Always travels to the Fire Remnant furthest away from the targeted point first.
-   While traveling, Ember Spirit cannot turn but can attack, cast abilities, and use items.
-   Using items still requires Ember Spirit to face his targets.
-   Therefore, while traveling, Fire Remnant does not require facing the target to cast.
- Other forced movement sources cancel the movement of Activate Fire Remnant and remove its invulnerability.
-   However, the remnants still get used up and Ember Spirit is teleported instantly to the last remnant's location once it explodes.
-   Enemies may only be damaged once per remnant, either by Ember Spirit as he travels towards the remnant, or by him upon reaching the remnant.
- Destroys trees Ember Spirit come in contact with within 200 radius while traveling to a remnant.
-   Though at high traveling speeds, some trees may be skipped and not destroyed.

## Immolation (`ember_spirit_immolation`)

Ember Spirit is continuously burning, dealing damage per second to all nearby enemies at all times.

Official notes:
- Break does not disable Immolation for Fire Remnants when upgraded with Aghanim's Shard.

## Fire Remnant (`ember_spirit_fire_remnant`)

Sends a Fire Remnant that runs to the target location at 250% Ember Spirit's speed. Using Activate Fire Remnant, Ember Spirit will dash out to all active Fire Remnants, destroying them and dealing damage in an area and then moving to the nearest Remnant.  Ember Spirit will end at the Remnant closest to the targeted location.

Official notes:
- Starts with 3 charges (maximum).

Wiki notes:
-   Losing the item does not reduce the current number of available charges.
- Fire Remnants move to their targeted location at a speed based on Ember Spirit's current movement speed.
-   The movement speed is set upon cast and does not adapt.
- Every time a Fire Remnant is placed, Ember Spirit gets a status buff, showing the duration of the remnant. The status buff disappears once the Remnant expires or is used.
- Fire Remnants are visible to everyone. They do not grant any vision and cannot be seen when sent into the Fog of War.
- Fire Remnants deal no damage when they expire.
- While traveling with Activate Fire Remnant, Fire Remnant has an instant cast time and does not require facing the target to cast.
-   The fire remnants start dealing damage as soon as they reach their destination.
-   The damage from multiple remnants with overlapping areas does not stack.
-   The damage is sourced to Ember Spirit, and not to the remnants themselves.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
-   Any enemy hero kill, including clones, done by the Fire Remnant's owner.
-   A charge is replenished even if the dying hero has Reincarnation.
- Does not replenish charges when enemies or allies are being denied, killing an illusion or creep-hero unit.
-   The Fire Remnant cast does not use up a charge, lasts its full duration, is not bound to Ember Spirit's death timer, and does not disappear when he respawns.
-   It also triggers with Reincarnation sources.
- Ember Spirit, like Brewmaster, Earth Spirit, and Storm Spirit, was a Pandaren in DotA. However, he was re-skinned to avoid copyright issues with "Blizzard Entertainment", since [http://www.wowwiki.com/Pandaren Pandaren] are a race of creatures in the Warcraft Universe.
- The hat on Ember Spirit's back was originally intended to be worn on his head. This model and positioning can still be seen when using Ember Spirit's Hat, a cosmetic item that was made available via drops when Ember Spirit was released.
- Most of Ember Spirit's responses are exactly four words long, a reference to four-character Chinese idioms known as "chengyu'".
-   According to Xin himself: <sm2>vo_ember_spirit_embr_rare_03.mp3</sm2> "Four words is plenty."
