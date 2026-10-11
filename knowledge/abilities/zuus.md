# Zeus

Wiki page last edited 2026-06-29.

## Arc Lightning (`zuus_arc_lightning`)

Hurls a bolt of lightning that leaps through nearby enemy units that deal damage.

Wiki notes:
- Does not bounce on invisible units or units in the Fog of War.
- Can never hit the same unit twice per cast.
- The health as damage is dealt together with the base damage as a single spell damage instance.
- The is required for the lightning to jump.

## Lightning Bolt (`zuus_lightning_bolt`)

Calls down a bolt of lightning to strike an enemy unit, causing damage and a mini-stun. When cast, Lightning Bolt briefly provides unobstructed vision and True Sight around the target in a 600 radius. Can be cast on the ground, affecting the closest enemy hero in 325 range.

Official notes:
- You can interrupt channeling spells and items with this ability.

Wiki notes:
- When ground-targeted, Lightning Bolt searches for any enemy unit within its area. Chooses the closest target to the center.
-   Prioritizes heroes, including illusions, clones, and creep-heroes.
-   It does not require any vision or True Sight to hit invisible or enemies in the Fog of War.
-   When cast this way, the vision, and True Sight is always centered on the targeted point, regardless of hitting a unit.
- The lightning particles and sound effects during the cast time are visible and audible to everyone.
-   Lightning Bolt now hits every enemy unit within the search radius.
-   Does not hit invulnerable or hidden enemies, but still hits invisible enemies and enemies inside the Fog of War.
-   [Scepter] Does not upgrade the Lightning Bolts of Nimbus.
-   The reveal aura is still created where his cursor points, not at every hit unit's location.

## Heavenly Jump (`zuus_heavenly_jump`)

Zeus performs a Heavenly Jump, leaping forward and shocking the closest visible nearby enemy (prioritizing heroes), dealing damage as well as reducing their movement and attack speed. Zeus gets 900 unobstructed vision around him for 3 seconds.

Wiki notes:
- Always leaps towards the direction Zeus is facing while locking his facing angle during the leap.
- During Leap, Zeus can attack, use items, and cast abilities.
-   However, he cannot turn, so targeted abilities and items may only be used in the direction he is facing.
-   Casting Heavenly Jump while already leaping has no effect, wasting the mana and cooldown.
-   This vision is stationary and does not follow Zeus.
-   Can target any unit, but prioritizes heroes, including illusions, clones, and creep-heroes.
-   Does not target invulnerable, invisible, or hidden enemies.
-     The buff is applied instantly upon cast, not upon landing.
-     The buff of successive casts does not stack but refreshes its duration.

## Nimbus (`zuus_cloud`)

Creates a storm cloud anywhere on the map that automatically casts Lightning Bolt on nearby enemies.

Official notes:
- Grants 125 gold if destroyed by an enemy hero.
- Affects the closest enemy unit with strikes from Zeus's current level of Lightning Bolt.
- Towers and creeps do half damage to the Nimbus.

Wiki notes:
- Treats attacks from clones as heroes, and attacks from creep-heroes and illusions as creeps.
- Casts a regular unit-targeted Lightning Bolt based on its current level on the closest valid enemy target.
-   Fully applies the stun while providing vision and True Sight around the target.
-   Lightning Bolt notes fully apply. If it is not learned, nothing happens.
- The damage source is the Nimbus itself, meaning certain on-damage effects react on the Nimbus rather than on Zeus (e.g. Blade Mail).
-   This also means that damage manipulation sources on Zeus do not affect the Nimbus' bolt damage either.
- Starts striking immediately upon cast if an enemy is within the radius.
-   Also strikes immediately when the last strike was longer than an interval ago and an enemy enters the area.
-   Always strikes the closest valid target. There are no priorities. Cannot target wards or buildings.
-   The Nimbus can strike invisible units and units inside the Fog of War.
-   The strike interval is not affected by any cooldown reduction and cooldown reset sources.
- The visual effects on the ground that mark the Nimbus' radius are visible to everyone.

## Lightning Hands (`zuus_lightning_hands`)

Zeus gains bonus attack speed and his attacks create Arc Lightnings that deal a percentage of its damage. Can be toggled off to stop this effect.

Wiki notes:
-   Grants attack range bonus based on the caster's attack range type.
-   Toggling does not disable the attack range bonus.
- Zeus' attacks now passively casts Arc Lightning on the target based on its current level when .
-   Arc Lightning applied by Lightning Hands does not trigger the cooldown and work while on cooldown and does not cost mana.
-   It can be applied even if the ability itself is currently not castable.
-   They do not proc on-cast effects either.
-   Arc Lightning notes fully apply. If it is not learned, it is not passively applied.
-   The passive Arc Lightning trigger when the normal attack impact. For melee unit, this is upon attack point. It does not require the normal attack to actually hit to trigger.
-     In other word, the passive Arc Lightning triggers even if the normal attack misses or the target become attack immune upon attack projectile impacting.
-   Disjointing the normal attack projectile immediately triggers the passive Arc Lightning.
-     As long as the disjointing unit remains valid cast target for Arc Lightning (e.g. not invisible, invulnerable or hidden).
- Illusions' Arc Lightning damage is independent of the illusion's outgoing attack damage manipulation, and it can be defined as:
- Lightning Hands first applies the passive Arc Lightning cast, then the attack damage.

## Thundergod's Wrath (`zuus_thundergods_wrath`)

Strikes all enemy heroes with a bolt of lightning, dealing damage no matter where they may be. Provides True Sight around each hero before they are struck.

Wiki notes:
-   Does not hit invulnerable or hidden enemies.
- Thundergod's Wrath first applies its damage and health as damage in once damage instance, then provides its vision and True Sight.
-   If an invisible enemy is not revealed beforehand, it only applies the vision and True Sight around them, but not the damage.
-   The damage affects enemy heroes on the scoreboard from top to bottom.
- The visual and sound effects during the cast time are visible and audible to everyone.
-   The sound effects upon cast are Global. Enemies can hear it when they have vision over Zeus, or else they can only hear the local hit sound.
-   Shifts the lighting of the whole map for a split second, which is also visible to everyone.
- Zeus was the first hero to be implemented in Dota 2.
- Zeus is based on the Greek mythological god of the same name.
- As suggested by the game's files, Zeus's name was, at one time, Zuus. The possible reason is that "Zuus" is the correct pronunciation of his name "Zeus".
- Zeus' alternate/fun name in DotA was "Merlini", a tribute to a professional DotA player.
- Zeus' title in DotA was "Lord of Olympus".
- Static Field is most likely a reference to the Sorceress' skill of the same name in Diablo II. In Diablo II, the spell also reduced enemies' HP by a percentage within a short radius.
- Zeus' respawn line <sm2>vo_zuus_zuus_respawn_07.mp3</sm2> "To err is human. To respawn, divine." is a reference to Alexander Pope, whose quote is "To err is human; to forgive, divine."
- Zeus' rival line towards Chen, <sm2>vo_zuus_zuus_rival_03.mp3</sm2> "Keep in mind, Chen, godliness is next to deadliness." is a reference to an old and well-known saying "Cleanliness is next to godliness.".
- <sm2>vo_zuus_zuus_rare_05.mp3</sm2> "In Me I Trust.", refers to the national motto of the United States – "In God We Trust".
- <sm2>vo_zuus_zuus_rare_04.mp3</sm2> "If I didn't exist, it would be necessary to invent me.", is a reference to a similar quote by French philosopher Voltaire: "If God did not exist, it would be necessary to invent him."
- When using Bottle, <sm2>vo_zuus_zuus_bottle_02.mp3</sm2> "Nature abhors an empty bottle.", is a reference to the Plenism postulate attributed to Aristotle, which states that nature contains no vacuums because the denser surrounding material continuum would immediately fill the rarity of an incipient void – "Nature abhors a vacuum.".
- <sm2>Vo_zuus_zuus_kill_08.mp3</sm2> "Man proposes, God disposes.", is a reference to a painting by English artist Edwin Landseer with the same name, Man Proposes, God Disposes.

## Static Field (`zuus_static_field`)

Zeus shocks any enemy that he attacks or is hit by his abilities, causing damage equal to a percentage of their current health.
