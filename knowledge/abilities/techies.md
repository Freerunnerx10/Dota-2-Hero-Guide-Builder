# Techies

Wiki page last edited 2026-05-06.

## Sticky Bomb (`techies_sticky_bomb`)

Lobs a Sticky Bomb towards the target area. If it lands next to an enemy hero, the bomb will stick to it, slowing its movement speed. After a few seconds the bomb will explode, dealing damage in an area around the detonation and applying a secondary slow for 3 seconds.

Wiki notes:
-   If the bomb enters a Chronosphere before reaching the targeted point, it instantly disappears.
-   Destroys trees within ≈100 radius upon landing.
- Once Sticky Bomb reaches the area, it searches for enemy heroes. Treats illusions, clones and creep-heroes as heroes.
-   This search happens only once upon landing, it does not continuously search for enemies.
-   Can detect invisible heroes and heroes inside the Fog of War, but not invulnerable or hidden heroes.
-   If a valid target is found, the bomb starts moving towards the target after a 0.1-second delay.
-   Sticky Bomb moves at an initial speed of 500, and accelerates at a rate of 2000 distance per second until reaching the target. There is no max acceleration speed for Sticky Mine.
-   Once it starts moving, the latching cannot be prevented in any way except death.
- The bomb latches when it comes within 100 range of the target and keeps that distance throughout.
-   Once latched, it cannot be removed in any way, not even by death.
-   Although the latch slow debuff is dispellable, doing so does not remove the bomb.
- Multiple bombs may latch onto the same target, with each having independent explosion delays.
-   However, multiple instances of the movement speed slow debuff does not stack. The status buff icon just shows how many bombs are currently latched.
- If the bomb could not find any hero, it stays at the targeted location.
-   The bomb does not move around, the circling animation has no influence on the bomb's actual position.
- The damage is sourced to Techies, and not to the Sticky Bomb.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
- The explosion first applies the damage, then the slow debuff.
- The ability does not provide any vision or True Sight.
-   However, the bomb itself has radius ground vision at all times.
- The bombs can be selected by with .
-   Although the bombs have Pinpoint Detonate, it cannot be used.

## Reactive Tazer (`techies_reactive_tazer`)

Techies trigger an electric charge on the target ally, giving them bonus movement speed for a short period of time. Enemies attacking the target take damage and are temporarily disarmed and get a Basic Dispel.<br><br>At the end of the effect or if detonated early with the sub-ability, the charge explodes, disarming all enemies within the radius and dealing damage.

Wiki notes:
-   If the attacking unit turns invisible, the particle beam draws towards its current location. However, the particle impact effects appear at their last known location.
- The debuff is not applied on the attacking unit in the following conditions:
-   Instant attack sources that cannot proc attack modifiers (e.g. Split Shot before learning the talent, Flak Cannon and etc.).
-   Attacks from buildings, wards and allies.
- [Shard] automatically targets self.
-   Cannot be cast on Couriers.
-   Reactive Tazer can now trigger on attacks or damage sourced from enemies, including wards.
-     Neither deal damage nor disarm enemies when the affected ally is invulnerable or hidden.
-     However, the end-of-effect component still fully applies regardless.
-   Acquiring Aghanim's Shard immediately updates already existing Reactive Tazer buffs, causing them to deal damage upon expiring.

## Blast Off! (`techies_suicide`)

Techies hurtle themselves into the enemy's midst, detonating charges upon impact which deal massive area of effect damage and stun enemies. Upon landing, the assault deals Techies non-lethal damage equal to a percentage of their current health.

Official notes:
- The self-damage Techies receive from this blast is pure and non-lethal.
- This ability destroys trees.

Wiki notes:
-   The complete area is shaped like a cone.
- Leaps in an arc up to 281.108 range high, so that other units can pass below them.
- Can be interrupted by forced movement sources and Chronosphere during the leap, but is not interrupted by any other disables.
-   When interrupted, the ability does nothing.
- The self-damage is never lethal, so it cannot be used to deny oneself.
-   This damage has a flag set so that most forms of generic damage manipulation are ignored.
-   However, it is not considered HP Removal, it can be mitigated by damage-negation sources (e.g. Aphotic Shield) and invulnerability.
- The explosion first applies the debuff, the area damage, then the self-damage.
-   The self-damage and area damage is dealt upon landing.

## M.A.D. (`techies_mutually_assured_destruction`)

Techies gain a percentage of their mana pool as bonus mana regeneration.<br><br>When Techies die, they leave behind a barrel that explodes after 1.5s, damaging enemies in an area around it. Damage is based on Techies' max mana.

## Minefield Sign (`techies_minefield_sign`)

Plant a warning sign, causing Proximity Mines within its radius to be invulnerable and deal 15% more damage. Only one sign can exist at a time. Lasts 240 seconds.<br><br>When an enemy Hero walks within 200 units of a minefield sign, the 1000 units area around the sign will become a minefield for 10 seconds, dealing damage to enemy Heroes any time they move within its area. Minefield Sign is destroyed after this effect ends.

Wiki notes:
- Has a minimum cast range of despite having a different value in the game files.
-   Cannot be placed inside the fountain area.
-   The sign is permanently phased and it can be seen by everyone.
-   It neither blocks unit pathing, nor blocks neutral creep camps.
- Enemies can destroy the Minefield Sign within its cast point by attacking it.
-   Planting a second sign causes the previous one to immediately disappear.
-   The Minefield Sign has no death animation, it visually lingers for a few seconds and then sinks into the ground.
-   Grants an invulnerability aura that only affects Proximity Mines,
-   Other ward-type units are not affected.
-   If the unit did not move, or moved a distance greater than 1300 between a check, no damage is applied.
-   If the unit is invulnerable as a check occurs, the value is set to nil, so that it does not take damage on the next check, regardless of distance.
-   Affected units take no damage from abilities with upward movement (e.g. Torrent), except Pulverize.
-   The Minefield Sign is destroyed once the Ability Upgrade effect ends.
-   Acquiring Aghanim's Scepter instantly updates the current active Minefield Sign instance.

## Proximity Mines (`techies_land_mines`)

Plant an invisible mine that cannot be detected by True Sight, but is visible if an enemy is within the active 500 AoE of the mine. Mines detonate if an enemy is standing within the active AoE for 1 seconds dealing damage and temporarily reducing the enemy's Magic Resistance. The explosion deals full damage if the target is within 150 radius and decreases down to 60% on the edge. Deals 30%% damage to buildings.

Official notes:
- Cannot be placed within 350 AoE of another Proximity Mine.
- Proximity Mines do not block neutral creep camps from spawning.
- Mines last until they explode or are destroyed.
- Mines are triggered by invisible units.
- Grants 30 gold if destroyed by an enemy hero.

Wiki notes:
-   When selecting the ability, all own Proximity Mines display a red circle, indicating their trigger radius.
-   The area targeting indicator upon selecting the ability shows this placement radius and not the trigger radius.
-   During this delay, Proximity Mines are visible to the enemies. Once active, they turn invisible.
-   This means quickly entering and leaving the area does not cause them to trigger.
-   Upon entering its trigger radius, the mine emits a sound, warning the enemy that they are within the trigger radius.
-   Both the warning and mine explosion sound is audible to everyone through the Fog of War.
-   Can be triggered by invisible, but not by invulnerable or hidden units.
-   Can be triggered by units with Flying Movement.
-   Proximity Mines cannot be triggered by or affect wards.
-   If the enemy leaves the area or turns invulnerable, the mine turns invisible again, and the detonation delay resets.
-     However, spell immune units will reveal the mines, but not trigger the explosion.
- Despite the ability description, Proximity Mines does not have True Sight immunity against the following sources:
-   Chronosphere
-   Although being able to see Proximity Mines with Reveal, it is not attackable.
-   Towers' True Sight can see, but they do not attack Proximity Mines.
- Proximity Mines only damage and debuff enemies when they are triggered, not when they are destroyed by attacks.
-   The damage source is the mine itself, meaning certain on-damage effects (e.g. Damage Return) react on the mine rather than on Techies.
-   The damage is based on the current level as it detonates, and not as it was placed.
-   Provides a 1-second 300 radius flying vision at its location after detonating.
- Proximity Mines first apply the debuff, then the damage.
- Stacks multiplicatively with other magic resistance sources.
- Proximity Mines do not block neutral creep camps.
- Leveling up ability immediately update Proximity Mines' ability values.
- Before their release, Techies were showcased at the All-Star match of The International 2014, used by Artour "Arteezy" Babaev. He originally picked Sniper, but right before the picking phase ended, his pick got replaced by Techies, fireworks were launched in the arena, Techies' portrait was shown on all screens and this <sm2>weapons_hero_techies_super_explosion.mp3</sm2> sound effect played.
- According to Techies' in-game lip-syncing, Squee is the one sitting on the cart with the rocket launcher, the cigar, and the deeper voice, Spleen is the big one pushing the cart, with the high voice, and Spoon is the one inside the barrel, who rarely ever talks, but has the deepest sounding voice.
- Spoon's design --long nose, revealed half of his fingers-- was largely resembles of Kilroy, the symbol which used by US serviceman during World War II.
- <sm2>vo_techies_tech_rival_11.mp3</sm2> "They're going to have to glue you back together! Yeah, in Hell!" and <sm2>vo_techies_tech_lose_06.mp3</sm2> "We're a sorry buncha losers. You said it" are references to similar lines spoken by the [https://wiki.teamfortress.com/wiki/Demoman Demoman] from "[https://wiki.teamfortress.com/wiki/Main_Page Team Fortress 2]" (as heard [https://wiki.teamfortress.com/w/images/8/8c/Demoman_taunts08.wav?t=20100625221829 "here"] and [https://wiki.teamfortress.com/w/images/0/0e/Demoman_jeers11.wav?t=20100625222741 "here"]).
- The flavor text of Pinpoint Detonate "Kablooey!" is a direct reference to the line "[https://wiki.teamfortress.com/w/images/1/15/Demoman_specialcompleted12.wav?t=20100625221824 Kabloeey!]" spoken by the Demoman from Team Fortress 2.
- Many of their lines also reference Counter-Strike, such as <sm2>vo_techies_tech_lose_03.mp3</sm2> "Counter-Techies Win", <sm2>vo_techies_tech_remotemines_01.mp3</sm2> "Bomb has been planted" or <sm2>vo_techies_tech_failure_02.mp3</sm2> "Bomb has been defused. Darn!".
- <sm2>vo_techies_tech_attack_09.mp3</sm2> "See! Fore!" is a pun on the plastic explosive C-4.
- <sm2>vo_techies_tech_rare_05.mp3</sm2> "Who said we couldn't count to three, huh?" is a reference to a joke about the fact that Valve has not released a single game with the number three in the title (Half-Life 3, Left 4 Dead 3, Portal 3 etc.).
- <sm2>vo_techies_tech_lasthit_02.mp3</sm2> "Continue testing." is a reference to [http://theportalwiki.com/wiki/Glados GLaDOS], a character of Valve's Portal series.
- <sm2>vo_techies_tech_items_15.mp3</sm2> "Claymore! But not that kind of claymore." is a reference to the M18 Claymore mine.
- The gag about Spoon being hidden in a barrel without the other two knowing is a reference to DotA, where only some time after Techies were released did people realize that there were actually three of them instead of two; the third one's feet could barely be seen under the barrel behind the other two (Techies used to be named "Squee and Spleen" and eventually became "Squee, Spleen and Spoon").
-   The name "Spoon" may be a reference to a scene from the movie "Matrix" where a boy bends a spoon with his mind and then says to Neo "Do not try and bend the spoon. That's impossible. Instead, only try to realise the truth", followed by Neo asking: "What truth?" and the boy answering it with "There is no spoon. Then you'll see, that it is not the spoon that bends, it is only yourself."<ref>[http://www.imdb.com/title/tt0133093/quotes Matrix quote "there is no spoon"]</ref>
-   Squee and Spleen think that Spoon died to the explosion in their workshop, so they thought "there is no Spoon" anymore and the voice is only in their heads <sm2>vo_techies_tech_rare_02.mp3</sm2>.
- The names of the original two Techies most likely came from Magic the Gathering. Squee is a legendary goblin from Magic the Gathering lore, while Spleen was probably named after the flavor text on the Goblin Soothsayer card ("I see a great victory and rivers of blood. And . . . hmm, looks like a spleen.")
- There is a hidden "[http://knowyourmeme.com/memes/trollface-coolface-problem trollface]" in Remote Mines' ability icon.
- Squee's design resembles that of the Soldier from Team Fortress 2, as his eyes are covered by a helmet, and he wields what appears to be a rocket launcher.
- <sm2>vo_techies_tech_focuseddetonate_06.mp3</sm2> "Loud noises!" is a reference to Brick Tamland, a character from Anchorman: The Legend of Ron Burgundy.
- Sticky Bomb's slow debuff does not have its own particle system and uses the particle effects of Thunder Clap's slow debuff instead.

## Detonate Tazer (`techies_reactive_tazer_stop`)

Detonate Reactive Tazer immediately.

Wiki notes:
- Interrupts Techies's channeling abilities upon cast.

## Detonate M.A.D. (`techies_focused_detonate`)

Detonate your planted M.A.D.
