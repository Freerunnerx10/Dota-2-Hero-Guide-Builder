# Mirana

Wiki page last edited 2026-05-04.

## Starstorm (`mirana_starfall`)

Calls down a wave of meteors to damage nearby enemy units. The closest enemy unit to Mirana in a 675 radius will be struck a second time.

Official notes:
- Starstorm is not blocked by Linken's Sphere.
- Starstorm cannot hit invisible units.
- Starstorm will choose a new target for the second meteor if the first died before impact.

Wiki notes:
-   Does not hit invisible, invulnerable, hidden and untargetable units.
- The initial wave does not hit units inside the Fog of War, but the secondary single meteor does.
- The target for the secondary single meteor is set upon cast, it homes in on the target even after the target has moved out of the radius.
-   The second meteor starts falling exactly 0.8 seconds after cast, and also takes 0.57 seconds to hit its target.
-   Starstorm chooses a new target for the second meteor if the set target dies before or because of the first meteor's impact.

## Sacred Arrow (`mirana_arrow`)

Fires a long-range arrow with deadly precision, which stuns and damages the first enemy unit it strikes. The stun duration ranges from 0.01 to 2.6/3.4/4.2/5 seconds, with bonus damage up to 180 added, based on the distance the arrow travels to its target. Instantly kills the first non-ancient creep it hits.

Official notes:
- For every 150 distance the arrow travels, the stun duration upon impact increases by 0.5 seconds, and the bonus damage added increases by 14.
- Sacred Arrow can hit invisible units.
- Starstruck does not apply to the second Starstorm from Aghanim's Scepter.

Wiki notes:
-   This means units within 50 range in front of Mirana cannot be hit, as it does not search for units right behind the arrow.
- The arrow first applies the damage, then the debuff.
- The stun duration displayed above the affected target upon hit is truncated, visible to allies only.
- If the arrow collides with a unit that is not a hero, ancient creep, or creep-hero, it instantly kills it in the form of HP Removal.
-   The damage dealt can be defined as expr <code>100% × CurrentHP</code>
- Fully ignores Couriers, invulnerable and hidden units.
-   The Starstorm applied by the Sacred Arrow does not cost any mana, and is applied even if the ability itself is currently not castable.
-   Starstorm notes fully apply.

## Leap (`mirana_leap`)

Mirana leaps forward into battle, empowering herself with a ferocious roar that grants bonus attack and movement speed. Speed bonus lasts 5 seconds.

Wiki notes:
- Interrupts Mirana's channeling abilities upon cast.
- Always leaps towards the direction Mirana is facing while locking her facing angle during the leap.
-   Moves Mirana upwards over other units and over impassable terrain.
- During Leap, Mirana can attack, use items, and cast abilities, except recasting Leap.
-   However, she cannot turn, so targeted abilities and items may only be used in the direction she is facing.
- The buff is applied instantly upon cast, not upon landing.
- The buff of successive casts does not stack but refreshes its duration.
- [Shard] Upon acquiring the Ability Upgrade, it has disabled by default.
-   With Alt-Cast activated, Leap now has a point-targeted vector-targeting functionality.
-     Upon landing, Mirana releases the wave in the targeted direction. This effectively turns and changes Mirana's facing position.
-     When point-targeted beyond the max leap distance, Mirana leaps forward based on the max distance and releases the wave in front of her regardless of the vector-targeted direction.
-     Leap first applies the damage, then the debuff.
-   When casting Starstorm, all units within range and affected by the Leap debuff will be hit with a secondary meteor.
-     If any enemy unit meets these conditions, a secondary meteor will not also target the closest unit to Mirana.
-     Same as the the main ability, if the secondary targets die before or because of the first meteor's impact, a new target will be chosen. Multiple secondary impacts can be retargeted onto a single unit. Meaning, if a large number of Leap debuffed creeps are killed by the first Starstorm impact, any surviving units can take massive damage.

## Celestial Quiver (`mirana_celestial_quiver`)

When a charge is available, Mirana's next attack will deal bonus magic damage.

## Moonlight Shadow (`mirana_invis`)

Turns Mirana and all allied heroes invisible and grants bonus movement speed. Mirana gains bonus outgoing damage during the duration. If a hero is revealed, invisibility will restore after the fade delay as long as Moonlight Shadow's duration has not expired.

Official notes:
- Units affected will not auto attack enemies.

Wiki notes:
-   As long as the buff is present, the targets will keep turning invisible.
-   During the fade delay, the target can still cast abilities, use items and perform attacks.
-   Attacking, casting abilities, or using items breaks the invisibility and resets the fade delay.
-   Does not grant phased movement.
- Invisibility sources with fade delays use the same and do not stack with other invisibility sources of the same type — the longer duration overrides the shorter one.
- Fully affects invulnerable and hidden ally heroes.
- Treats clones as heroes.
-   Treats illusions, creep-heroes and the Wukong's Command Soldiers as creeps.
-   Evasion uses pseudo-random distribution.
-     Stacks diminishingly with other evasion sources.
-   Does not update the current instance of Moonlight Shadow.
- In the transition from DotA to Dota 2, various aspects of Mirana's character have been changed to avoid reference to Blizzard's intellectual property.<ref>[http://www.playdota.com/heroes/priestess-of-the-moon Mirana in DotA1, different spell names, slightly different title and with last name]</ref>
- Her DotA hero title was "Priestess of the Moon", a class within the "Warcraft" universe. Her title was changed during the beta to her current, "Princess of the Moon". However, her voice lines remained unchanged, referring to herself still as the <sm2>vo_mirana_mir_spawn_03.mp3</sm2><sm2>vo_mirana_mir_spawn_04.mp3</sm2> Priestess.
- Mirana's alternate/fun name in DotA was "[https://en.wikipedia.org/wiki/Jumong_(TV_series) Jumong]", a reference to the South Korean TV series of the same name, which itself is based on the legendary archer.
- The names of two of Mirana's abilities were changed; Starstorm was previously called "Starfall" and Sacred Arrow was called "Elune's Arrow".
- Mirana's surname - "Nightshade" - was also dropped, so that she is known simply as "Mirana".
- Mirana is the tiger of the Multan Fort that killed the king of Mongols (in the Mongol folklore).<ref>[http://www.playdota.com/forums/showthread.php?t=199169 Thread on Playdota.com about origins of hero names or titles]</ref>
- Her mount's name is Sagan. Her response toward Invoker <sm2>vo_mirana_mir_rival_16.mp3</sm2> "Carl meet Sagan." is a pun on Carl Sagan.
- She appears to be wearing the Circlet item, which fits the item lore as being "designed for human princesses".
