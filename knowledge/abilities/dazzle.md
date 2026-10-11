# Dazzle

Wiki page last edited 2026-05-05.

## Poison Touch (`dazzle_poison_touch`)

Releases a cone of poison that strikes multiple enemy units. Deals damage over time and slows the targets. Anytime the targets get attacked by Dazzle, the debuff duration is refreshed and slow is increased.

Official notes:
- The damage is not reduced by damage block abilities.

Wiki notes:
- Poison Touch's projectiles travel at a speed of 1300.
-   The complete area is shaped like a cone in front of Dazzle.
-   The area starts in front of Dazzle, and not at the primary target's position.
- Targets within the cone area are not chosen randomly. It chooses the closest valid targets to the primary target within the cone.
- The duration, damage, and movement speed slow values are updated and refreshed to the current ability level whenever Dazzle successfully lands an attack on the debuffed unit, missed attacks do not refresh it. This has no stack limit.
-   Only the caster's attacks can refresh and extend the duration of all current applied Poison Touch debuffs. Attacks from other player-controlled units do not refresh the debuff.
-   Poison Touch of different sources are independent of each other.
- Successive casts of Poison Touch fully stack with each instance having its independent damage intervals, movement speed slow, and duration.
-   The Ability Upgrade is determined if the caster has Aghanim's Shard upon projectile hit.
-   Both the hex and Poison Touch debuff are independent of each other but applied at the same time.
-   Hex instantly destroys illusions.
-     Treat strong illusions as heroes.
-   Poison Touch first applies its main debuff, then the hex debuff.
-   Grants Dazzle attack range bonus as long as he attacks the affected unit, regardless of its source.
-   Does not work against illusions.

## Shallow Grave (`dazzle_shallow_grave`)

An ally blessed with Shallow Grave, no matter how close to death, cannot die while under its protection. Healing on that ally is also amplified for the duration based on the hero's HP.

Official notes:
- HP cannot go below 1 while under the effects of Shallow Grave, but Axe's Culling Blade will still kill the hero.

Wiki notes:
-   This means the target cannot die to any incoming damage instances, not even damage flagged as HP removal.
-   However, it does not manipulate the value of the incoming damage instance and fully procs on-damage effects.
- Shallow Grave prevents the target from dying to the following sources:
-   Ice Blast's kill threshold.
-   False Promise's delayed damage.
-   Instant Kill sources applied to illusions.
- Does not protect the targets against the following sources:
-   Culling Blade's kill threshold.
-   Wraith Delay expiring.
-   Forced Kill sources applied to the target, while affected by Shallow Grave.
- Shallow Grave can be dispelled by the following sources, despite being dispellable only by death:
-   Supernova
-   Dismember
- Treats clones, illusions and creep-heroes as heroes.
- The halo ability effect appears at 190/240/300/350 range above the affected target, indicating its remaining duration, and it hits the ground right when the effect expires.
- Grants incoming heal amplification.
-   Neither grants health regen amplification, lifesteal amplification or spell lifesteal amplification.
-   All healing the target receives is amplified, regardless of the source.
-   The health percentage is checked periodically and the effects are adapted instantly.
-   Therefore, this healing is not affected by Shallow Grave's own heal amplification.
-   Successive buffs of multiple Shallow Grave do not instantly apply the heal.

## Shadow Wave (`dazzle_shadow_wave`)

Sends out a bolt of power that arcs between allies, healing them while damaging any enemy units standing nearby.  Dazzle is always healed by Shadow Wave.

Official notes:
- Prioritizes allied heroes over creeps.
- If enemies are near multiple allied units affected by Shadow Wave, they will take multiple instances of damage.

Wiki notes:
-   The lower the health of the unit, the higher their priority. This means the lowest health units get healed first.
-   If multiple units meet the same criteria (e.g. when only full health non-hero units are within range), it chooses between them randomly.
-   Fully heal and consider invulnerable allies and ally Couriers as valid targets.
-   automatically targets self.
-   The damage radius is centered around each healed unit. An enemy unit can get damaged by all healed units per cast.
- Shadow Wave first applies the heal on affected allies, then the damage on affected enemies.
- [Scepter] Adds enemy unit-targeting functionality and can now target enemies following the same priority and other ability notes as above.
-   Can instant attack and bounce to invisible enemies and enemies in the Fog of War.
- [Scepter] The heal and damage multiplier now applies whenever Shadow Wave hits an enemy unit.
-   When Shadow Wave hits an enemy unit, it now applies the increased damage on affected enemies, the increased heal on affected allies, the heal on affected allies, the damage on affected enemies, then the instant attack on all hit enemies.
- [Scepter] Dazzle now also instantly attacks all enemy units affected by Shadow Wave.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, but completely ignore disarms.
-     Does not attack wards and Undying Zombies.
-   For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.

## Weave (`dazzle_innate_weave`)

Dazzle's abilities apply Weave to both allies and enemies they affect, increasing allied armor and reducing enemy armor. Multiple instances of this effect stack.

## Nothl Projection (`dazzle_nothl_projection`)

Dazzle departs his body, traveling through the Nothl Realm as an invulnerable spirit that can cast spells, attack, and use items, leaving his body behind in the world with a visible tether. While active, Dazzle's basic abilities are empowered: Poison Touch hexes enemies, Shallow Grave heals upon expiration, and Shadow Wave has a shorter cooldown. The effect can be ended early, and Dazzle returns to the body at the end.

Official notes:
- Dazzle's Soul cannot attack buildings.

## End Projection (`dazzle_nothl_projection_end`)

Ends Dazzle's sojourn in the Nothl Realm and returns his spirit to his body.
