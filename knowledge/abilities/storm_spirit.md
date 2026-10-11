# Storm Spirit

Wiki page last edited 2026-04-29.

## Static Remnant (`storm_spirit_static_remnant`)

Creates an explosively charged image of Storm Spirit that walks to the target position and lasts for 12 seconds. Will detonate and deal damage if an enemy unit comes near it.

Official notes:
- Remnants take 0.75 second to materialize after the spell is cast.
- Remnants grant unobstructed vision for their duration.
- The explosion actually hits units in a 300 radius, but will only be triggered in 235.
- Can be self-cast to cast in place.

Wiki notes:
- When a remnant expires, it still explodes and deals damage around it.
-   Remnant can be triggered by invisible units and deal damage to them.
- Checks for enemies and neutrals in 0.1-seconds intervals, beginning instantly upon cast.
- The remnants are visible on the minimap with the same color as or units, not the color of the player.
- Remnants provide 500 radius flying vision at their location for its duration or until exploding.

## Electric Vortex (`storm_spirit_electric_vortex`)

A vortex that pulls an enemy unit to Storm Spirit's location.

Wiki notes:
- If the affected unit gets affected by another source of horizontal forced movement, it stops pulling and continues as soon as the other source expires.
-   This means, unlike other forced movement effects, Electric Vortex is not canceled by them but is temporarily stopped instead.
- If the target gets moved more than 1200 range away from the original cast location, the link breaks immediately.
- Successive casts on the same target refresh the pull duration, and reset the pull distance, but do not update the pull location.
-   Does not target invisible, invulnerable or hidden units or units in the Fog of War within the radius.
-   Still triggers Overload upon cast while no enemies are within range.

## Overload (`storm_spirit_overload`)

Casting a spell creates an electrical charge, which is released in a burst on Storm's next attack, dealing damage and slowing nearby enemies.

Official notes:
- Using items doesn't trigger Overload.
- Overload charges do not stack.

Wiki notes:
- The bonus damage is dealt in a separate damage instance, and counts as spell damage.
-   This means it is not affected or considered by anything that works with attack damage.
-   This also means that it fully works with spell damage amplification and spell lifesteal.
- The slow and damage are applied to all enemy units within the radius around the attacked target.
-   On the primary target, the attack first applies the debuff, then its own damage.
-   On secondary targets, it first applies the damage, then the debuff.
- The charge is released upon successfully hitting a target. If the attack misses or is disjointed, nothing happens.
- Each attack checks for the buff on Storm Spirit upon successfully hitting the target. If the buff is present, the charge is released.
-   This means when Storm Spirit gains the buff while an attack projectile is flying, that attack still releases the charge when it hits.
- Attacking buildings or allies do not release the charge. However, attacking wards does.
- [Shard] Adds an active component to Overload, with the passive effects still present.
-   Interrupts Storm Spirit's channeling abilities upon cast.
-   Triggers Overload upon cast as well, and fully stack with it on the same attack.
-   The buff is only placed on ally heroes. Neither places the buff on invulnerable nor hidden units.
-     Treats clones and creep-heroes as heroes, and illusions as creeps.
-   Attacking buildings now consumes a charge, but it does nothing.
- [Shard] The Overload values for the buff are set upon cast, and do not update if it gets leveled up after cast.
-   The Overload effects applied by an ally are credited to that ally, and not to Storm Spirit.
-   Successive casts refresh the buff duration and reset the charges. The number of charges is visible on the buff icon.
-   The bouncing projectiles travel at the same speed as the leading attack projectile and can be further increased by other attack projectile speed bonuses.
- Does not perform instant attacks. The projectiles deal regular spell damage.
-   This means they do not trigger any attack modifier or on-hit effects and ignore evasion.
-   However, it is still affected by damage block sources and Bulwark, but not Resonant Pulse.
-   No-spell-lifesteal flag, preventing their damage from utilizing spell lifesteal.
-   No-spell-amplification flag, preventing their damage from being amplified with spell damage amplification.
- The bouncing projectiles deal damage based on the damage amount calculated for the leading attack. Attack damage amount is calculated upon attack begin.
-   This means it works with critical strike and quell, since these are included in the initial damage calculations.
-   This also means that it does not matter how much damage the attack actually did to the target since that part is being calculated on projectile hit.
-   It also means that other conditional attack damage bonuses (i.e. Javelin damage proc) are not included, since these happen later in the calculations as well.
-   The bouncing projectiles all apply Ovearload's area damage and slow.

## Ball Lightning (`storm_spirit_ball_lightning`)

Storm Spirit becomes volatile electricity, charging across the battlefield until he depletes his mana or reaches his target. The activation mana cost is 25+7.5% of his total mana pool, and the cost per 100 units traveled is 10+0.65%% of his total mana pool.  Damage is expressed in damage per 100 units traveled.

Official notes:
- Abilities and items can be used while traveling.
- This ability will destroy trees.
- Storm Spirit is invulnerable during Ball Lightning.

Wiki notes:
-   automatically casts it on Storm Spirit's current location.
- Storm Spirit is invulnerable and can turn, attack, and cast abilities during Ball Lightning.
- Successive casts while traveling have no effect but are still registered as cast, proccing on-cast effects. The activation mana cost gets refunded.
- Ball Lightning deals damage around Storm Spirit as he travels. An enemy may only be damaged once per cast.
-     Fully procs on damage effects, such as Corrosive Skin, except for abilities which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
-   Ball Lightning stops immediately upon Storm Sprit's death, when running out of mana while traveling, when reaching its destination, and being affected by other forced movement sources.
- The mana cost displayed in the ability's tooltip is based on Storm Spirit's mana, showing how much it costs to initially cast Ball Lightning.
- This is how much damage Ball Lightning can deal around Storm Spirit at certain travel distances (before reductions):
-   The distance counter does not accumulate the leftover moved distance from the previous cast.
-   These remnants created are independent of the cooldown, do not cost mana, and do not trigger on-cast effects.
- Storm Spirit, like Brewmaster, Earth Spirit and Ember Spirit, was a Pandaren in DotA. He was re-skinned to avoid copyright issues with "Blizzard Entertainment", since [http://www.wowwiki.com/Pandaren Pandaren] is a race in the "Warcraft" Universe.
- <sm2>vo_stormspirit_ss_attack_10.mp3</sm2> "I'll spirit you away!", as well as him muttering "Spirit... Away..." when he dies may be a reference to the film "Spirited Away".
- Storm Spirit's speech is very similar to Ninjor, a character from the Power Rangers franchise, whose voice acting is largely based on the character Dudley Do-Right, from the Dudley Do-Right Show.
- Eul's Scepter of Divinity has an equivalent in Heroes of Newerth called "Stormspirit".
- Ball lightning is an unexplained and potentially dangerous atmospheric electrical phenomenon. The term refers to reports of luminous, spherical objects that vary from pea-sized to several meters in diameter. Though usually associated with thunderstorms, the phenomenon lasts considerably longer than the split-second flash of a lightning bolt.
- "I'll save this till it's five o'clock somewhere" is a reference to the song "It's Five O' Clock Somewhere" by Alan Jackson.

## Galvanized (`storm_spirit_galvanized`)

Storm Spirit gains a charge of 0.2 mana regeneration per kill, and a charge every %level_divisor% levels. Loses 2 charges per death. Additionally every time he gains a charge he also gains 0.1 Mana Regen permanently.

Official notes:
- Break disables the gaining of new stacks from kills.
