# Earth Spirit

Wiki page last edited 2026-07-06.

## Boulder Smash (`earth_spirit_boulder_smash`)

Earth Spirit smashes the target enemy or ally, sending them in the direction he is facing. If Earth Spirit targets an area, he will smash the nearest unit in a 200 radius, prioritizing Stone Remnants. The travelling unit or Remnant damages all enemy units it hits.  If an enemy is hit by a Stone Remnant, they are also slowed. Stone Remnants travel further than other units.

Wiki notes:
-   Has the following stone priorities within range: an Enchanted Remnant ➤ Stone Remnant ➤ the closest unit.
-   Cast range bonuses affect the search range of nearby units or remnants to be smashed, as well as the cast range for smashing distant units or remnants.
- When there are no valid targets near Earth Spirit or at the targeted point, the ability is not cast.
- Smashing a distant remnant:
-   Any remnant he meets on the way is ignored. Only the closest remnant to the targeted point is smashed.
-   Upon reaching the remnant, he smashes it toward the direction he approached it from.
- Smashing a nearby remnant:
-   Boulder Smash has a default cast range of 2000. This range allows him to aim the Stone Remnant precisely.
-   When targeting beyond 2000 range, he walks up until the point is within range. If there is a remnant nearby, he smashes it.
- Smashing a distant unit:
-   To do this, the unit must be directly targeted.
-   Cannot be cast on allies who have from Earth Spirit.
- Smashing a nearby unit:
-   To do this, the ground must be targeted.
-   There must not be a Stone Remnant between Earth Spirit and the targeted point.
-   Boulder Smash has a default cast range of 2000. This allows him to aim the unit to the targeted point precisely.
-   When targeting units beyond 2000 range, he walks up until the point is within range. If there is a unit nearby, he smashes it toward the direction of the targeted point.
-   Cannot be cast on allies who have from Earth Spirit.
- Boulder Smash first applies the damage, then the knockback debuff. Smashed remnants first apply the damage, then the slow debuff.
-   The movement speed slow is applied to all enemy units within the radius of a smashed remnant. A smashed unit is neither slowed nor applies slow on other units.
- Damage is applied to all enemy units within the radius of a smashed Stone Remnant or smashed unit.
-   The smashed enemy is damaged instantly upon cast.
-   Smashed allies are not damaged.
-   Treats illusions and creep-heroes as creeps.
- Smashed units are not disabled during the knockback, and are able to act freely during it. Does not interrupt channeling abilities.
- Cannot be cast on ancient creeps.
- Can move units and Stone Remnants over impassable terrain.
- Destroys trees within 100 radius of which the targeted units or Stone Remnant collide during the knockback.
- [Scepter] When Earth Spirit is enchanted by Enchant Remnant, Boulder Smash turns into a non-targeted ability with an instant cast time, and automatically self-casts upon cast.

## Rolling Boulder (`earth_spirit_rolling_boulder`)

Earth Spirit gathers himself into a boulder and, after a 0.6s delay, rolls toward the target location, dealing 60/70/80/90 + 100% STR damage and stunning enemy units. He will stop if he collides with an enemy hero or is stunned. If he rolls over a Stone Remnant, he will travel further and faster, and stun enemies for longer.

Official notes:
- Rolling over a Stone Remnant will destroy the Remnant.
- The boulder has a radius of 160.
- Earth Spirit is untargetable and invulnerable while rolling.

Wiki notes:
-   Only the first remnant will be used and destroyed when rolling over multiple remnants along its path. For stone-enchanted units, its enchantment will expire.
- The stun is applied to all enemy units in the path, not just the hero it collides with.
-   Fully ignores Couriers and wards.
- Rolling Boulder first applies the damage, then the debuff.
- Upon casting, Earth Spirit first turns into a boulder, while being rooted and disarmed. He cannot move, blink, or attack, but can turn during the effect delay.
-   Grants invulnerability while rolling.
-   Other abilities and items can be used normally while rolling, except for Rolling Boulder, which cannot be re-cast while rolling.
- When colliding with an enemy hero, Earth Spirit will be placed 80 range away from them, on the opposite side he collided into them from.
- Neither collide nor affect invulnerable units and heroes. Fully affects invisible units.
-   Treats illusions and creep-heroes as creeps.
- Can move Earth Spirit over impassable terrain. Destroys trees Earth Spirit collides with while rolling.
- Rolling Boulder is canceled when Earth Spirit is affected by the following disables during the effect delay:
-   Stun, Cyclone, Hex and Sleep sources.
-   Hidden sources, including Enchant Remnant.
-   Fear and Hypnotize sources.
-   Fully-disabling forced movement sources (e.g. Vacuum).
- When affected by taunt sources, Earth Spirit starts attacking the taunting unit once the rolling stops.
- The ability's cooldown starts upon roll completion or when it is canceled.

## Geomagnetic Grip (`earth_spirit_geomagnetic_grip`)

Earth Spirit pulls the target Stone Remnant or Allied Unit. Enemies struck by the gripped target will be silenced.<br><br>Pulled Remnants also deal damage to struck enemies.<br><br>Cast range is reduced when targeting an ally.

Official notes:
- Will not work on a unit inside Chronosphere, Duel, or Black Hole.
- Geomagnetic Grip can also target allied creeps.

Wiki notes:
-   When no stones are within the range, the ability is not cast and nothing happens.
- In order to pull a unit, it has to be unit-targeted. Cannot target allied heroes and creep-heroes.
-   Treats illusions as heroes and creep-heroes as creeps. Fully ignores Couriers.
-     Cannot be cast on allies who have from Earth Spirit.
- Silence is applied to all enemy units within the radius of a pulled unit or remnant.
- Damage is applied to all enemy units within the radius of a pulled Stone Remnant. A pulled unit is not damaged and does no damage.
- Targeted units are not disabled during the pull. They are able to turn, attack, cast abilities, and use items.
-   Geomagnetic Grip does not interrupt the target's channeling abilities.
-   The location at which the affected target ends up is determined upon ability cast, it is not affected by Earth Spirit's current position.
-   Destroys trees within 200 radius around the targeted unit during the pull.
- Geomagnetic Grip does not pull the target if it is affected by Hitch A Ride, Black Hole, Chronosphere, Duel or Flaming Lasso.
-   In the last two cases, it does not even pull the target if it is affected by Enchant Remnant.
- The pulled remnant first applies the debuff, then the damage.
- When cast on allies or remnants affected by Boulder Smash, the smash will be canceled out by Geomagnetic Grip.
- Can move allies and remnants over impassable terrain.

## Stone Remnant (`earth_spirit_stone_caller`)

Call a Stone Remnant to the target location.  Stone Remnants have no vision and are invulnerable, and can be used with Earth Spirit's abilities.  Calling a Stone Remnant consumes a charge, which recharge over time. Stone Remnant has %AbilityCharges% charges.<br><br>Earth Spirit passively gains 2.5% bonus damage per unused Stone Remnant charge, and gains an additional 7.5% bonus damage for 10s when a Stone Remnant is targeted with an ability (does not stack).

Wiki notes:
- places a Stone Remnant 100 range in front of Earth Spirit.
- Remnants cannot be attacked or destroyed by anyone. They may only be destroyed in the following conditions:
-   Expires after its Stone Remnant duration.
-   Rolling Boulder destroys them instantly upon colliding over them.
-   Expires after the Magnetize stone delay duration.
- Stone Remnants can be seen through the Fog of War by all players.
- Enemies can also see and hear the following effects through the Fog of War:
-   Stone Remnants being smashed by Boulder Smash.
-   Stone Remnants being collided by Rolling Boulder to roll farther.
-   Stone Remnants being pulled by Geomagnetic Grip.
- [Scepter] The Stone Remnant cannot expire while affected by Enchant Remnant. However, it gets destroyed once the enchantment expires on it.

## Enchant Remnant (`earth_spirit_petrify`)

Earth Spirit temporarily enchants a hero, granting them the properties of a Stone Remnant. After a short duration the remnant shatters, releasing the hero and damaging nearby enemies. < br><br>Can be cast on Stone Remnants. Has a 5 second cooldown when used that way.<br>Has a larger cast range when cast on an ally hero.

Official notes:
- Earth Spirit himself can be targeted by Boulder Smash if he is enchanted.

Wiki notes:
- Enchant Remnant fully disables the affected target and turns it invulnerable and hidden for its duration.
-   It is applied as a debuff on both ally and enemy targets.
-   automatically target self.
-   Cannot be cast on allies who have from Earth Spirit.
- The unit can now interact with Earth Spirit's abilities just like a regular Stone Remnant would.
-   Stone Remnant notes fully apply.
-   Provides True Sight over the target for the full duration.
-   Can be cast on any units, wards, illusions and clones, allied or enemies, except on creep-heroes.
-     For wards and attached units (e.g. Beetle), they are instantly killed after the enchant duration.
- For Boulder Smash:
-   Enchanted heroes are knocked back for distance, slowing and damaging enemies they collide with.
-   If the enchantment expires during Boulder Smash, the unit still moves the full distance but stops applying the movement speed slow.
-   If the enchantment expires while an enemy is being smashed back, they take the damage but are not slowed.
- For Rolling Boulder: Enchanted heroes double the rolling distance, ending the enchantment early. Earth Spirit does not collide with them.
- For Geomagnetic Grip:
-   Enchanted heroes are pulled at a speed of and apply the damage, regardless of alliance.
-   If the enchantment expires during Geomagnetic Grip, it still is pulled at a speed of but stops applying the damage.
- For Stone Remnants:
-   The Stone Remnant cannot expire while affected by Enchant Remnant. However, it gets destroyed once Enchant Remnant expires on it.
- For Magnetize: Enchanted heroes receive, refresh and spread Magnetize when within its stone search radius, doing so effectively refreshes Magnetize twice in a row.
- For Earth Spirit when he is enchanted:
-   Boulder Smash turns into a non-targeted ability and automatically casts on himself when used.
-   Using other abilities while enchanted waits for the enchant duration to expire, then it casts according to the queue.
- The area damage at the end hits all enemies, not just heroes.

## Magnetize (`earth_spirit_magnetize`)

Magnetizes units in a small nearby area, causing them to take damage for a short duration. Magnetized heroes cause nearby Stone Remnants to explode, destroying the remnant and refreshing Magnetize's duration on all nearby enemies. This process can repeat multiple times. If an enemy hero is affected by Geomagnetic Grip or Boulder Smash, all magnetized heroes share the effects.

Wiki notes:
-   If an enemy within the range already was affected by Magnetize, the debuff is refreshed instead.
-   Also spread and/or refreshes Boulder Smash's movement speed slow and Geomagnetic Grip's silence debuffs, with their ability notes fully apply.
- A number is visible above all Magnetized enemies, counting down the duration. This is visible to allies only.
-   Refreshing the duration with a Stone Remnant or Enchanted Remnant also resets the timer.
- The can be placed on and spread from invisible and invulnerable units, but not on or from hidden units and Couriers.
- Like Brewmaster, Storm Spirit and Ember Spirit, Earth Spirit was a Pandaren in DotA. However, he was re-skinned to avoid copyright issues with Blizzard Entertainment, since Pandaren are a race of creatures in the Warcraft Universe.
- Stone Remnant is called "Stone Caller" in DotA, and it summons an actual Rock rather than a Remnant. Its function and mechanics are the same.
-   Stone Remnant is still named Stone Caller in Dota 2's NPC files.
- Earth Spirit's original design included a hat, but this was scrapped before release. It is still visible on his Stone Remnants.
- "Kaolin", is a reference to a type of fine white clay of the same name.
- His lore draws inspiration from the Terracotta Army, a collection of statues depicting Chinese emperor "Qin Shi Huang Di"'s armies.
- <sm2>vo_earth_spirit_earthspi_death_11.mp3</sm2> "The spirit is willing, but the flesh is weak." may be a reference from Matthew 26:41 in the Bible (KJV).
