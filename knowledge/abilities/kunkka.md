# Kunkka

Wiki page last edited 2026-05-04.

## Torrent (`kunkka_torrent`)

Summons a rising torrent that, after a short delay, hurls enemy units into the sky, stunning, dealing damage and slowing movement speed.

Official notes:
- The initial bubble effect is only visible to allies and provides vision in fog of war.
- Units tossed in the air will be stunned and still able to be attacked.

Wiki notes:
-   After the total delay, the damage and movement speed slow is also applied to enemy units entering the torrent radius.
-   An ally-only visual indicator appears at the location, showing the Torrent's radius.
- After casting, an ally-only visual effect appears at the targeted area and a sound effect plays for the delay period.
- Torrent can be cast without having to face toward the targeted area, as long as the targeted area is within the cast range.
- Provides 350 radius ground vision over the targeted area upon cast for 3.13 seconds.
- The affected units are stunned, moved upwards, and can still be attacked.
-   While in the air, other units may pass below the affected units.
-   Both the stun and knock-up debuff are not affected by status resistance.
- Torrent first applies its damage, then the movement speed slow.

## Tidebringer (`kunkka_tidebringer`)

Kunkka's legendary sword grants increased damage and cleaves a large area of effect in front of him for a single strike.

Wiki notes:
-   Despite being an active ability, Tidebringer can trigger while silenced, if set to Autocast.
- Tidebringer's cast range can only be further increased by attack range bonuses of the same range type as the caster. However, it is not affected by cast range bonuses.
-   Both Autocast and manually casting it use Kunkka's current attack range.
- Grants unique flat conditional bonus attack damage and cleave damage whenever the ability goes off cooldown, and the ability bonuses are removed when the ability goes on cooldown.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Kunkka's attack damage upon his attack point.
-   The attack damage bonus is considered by critical strike and lifesteal, and it can be reduced only by flat reductions (e.g. damage block).
- Cleave damage has the following properties:
-   It counts as spell damage. However, it has the following flags:
-     No-spell-lifesteal flag, preventing its damage from utilizing spell lifesteal.
-     No-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
-   Cleave damage depends on the attack damage value of the cleaving unit, not on how much their primary attack target took. It is reduced by damage block.
- The complete cleave area is shaped like an isosceles trapezoid in front of the attacking unit.
-   Multiple sources of cleave fully stack and work independently.
-   Does not cleave upon attacking wards, buildings or allied units. Couriers, wards and buildings are unaffected by cleave.
-   Despite the visual effect, the cleave damage is applied instantly in the whole area.
- The particle effects on hit enemies are visible on invisible enemies and through the Fog of War.
- Plays an audio effect when going off cooldown, audible to the player only.
- When off cooldown, Kunkka's weapons emit particle effects, visible to allies and enemies.
-   The attack first applies the movement speed debuff, then the cleave damage.

## X Marks the Spot (`kunkka_x_marks_the_spot`)

Targets a friendly or enemy Hero, marks their position with an X, and returns them to it after several seconds.  Kunkka can trigger the return at any time during the duration. Lasts twice as long on allied heroes.

Official notes:
- Interrupts channeling spells.

Wiki notes:
-   Cannot be cast on allies who have from Kunkka.
- The target is given a stop command as soon as it is teleported back, effectively canceling channeling abilities.
- Does not disjoint projectiles for the target upon getting teleported back.
- Marks the target's current location with a red X. This X is visible to enemies only when they have vision over the unit, or the X itself.
- Can be also cast on clones, illusions and creep-heroes.
- The affected unit leaves behind a red dotted line while walking, showing which direction it went.
-   These lines stop drawing for the enemies if the unit is not visible. However, already-drawn lines stay visible.
-   Once the unit turns visible again, a straight line of red lines is drawn towards their last known location.
-   These red lines ignore the actual path the unit took. They simply draw from its current to its previously last known location.
- Multiple instances of X Marks the Spot on the same target do not stack. Only the duration gets visually refreshed.
- Despite the visual effects, the target does not return to the X after dying and respawning during it.
- When the target is invulnerable or hidden, it does not get returned to the X, causing the ability to get wasted.
- Provides 400 radius ground vision around the X mark for 5.94 seconds.

## Tidal Wave (`kunkka_tidal_wave`)

Releases a Tidal Wave that spawns behind Kunkka. Deals damage and drags enemies along it. Enemies cannot attack while being dragged.

Wiki notes:
-   Cast range increasing sources affects the wave travel distance, but not the wave spawn location.
- Moves hit enemies a fixed 600 distance from where they originally were, towards the direction the wave is traveling.
-   Enemies are only disarmed during the knockback. They cannot attack, but can still turn and cast abilities and items. Do not interrupt the enemy's channeling abilities.
- Destroys trees within 100 radius enemies come in contact with while being moved by the wave.
- The wave first applies the damage, then the debuff.
- Provides 200 radius ground vision around the affected targets for 2 seconds.

## Ghostship (`kunkka_ghostship`)

Summons a ghostly ship that sails through the battle before smashing apart, damaging and stunning all enemies caught near the wreckage.<br><br>Allied heroes touched by the Ghostship are given a 2x strong swig of The Admiral's Rum.

Official notes:
- Actual area of effect of ship's collision is larger than the boat itself.
- The boat has a movement speed of 650.

Wiki notes:
-   An ally-only visual indicator appears at the location, showing the ship's destination point and radius.
- Upon impact, Ghostship first applies the damage, then the debuff.
-   Movement speed bonus.
-     Stacks multiplicatively with all other sources of incoming damage manipulation.
-   Treats ally heroes and clones as heroes, illusions and creep-heroes as creeps.
-   Neither accumulates damage nor reduces damage from damage flagged as HP removal.
-   The health cost counts as setting health and is non-lethal.
- The Rum Hangover buff has the lowest priority among all damage negation sources. Generally, it does not reduce damage when other damage negation sources are active.
- Successive The Admiral's Rum buffs do not stack but refreshes the duration instead, effectively delaying the Rum Hangover buff from being applied.
- Both The Admiral's Rum buff and the Rum Hangover buff do not interact with each other and work independently of each other.
- Ghostship provides 300 radius flying vision around itself as it travels. This vision does not last.
-   Ghostship's spawn location is set upon cast and does not adapt to the caster's current position as they spawn.
- Kunkka was named in honour of the [http://steamcommunity.com/id/kendricklim/myworkshopfiles?appid=570 artist] who made numerous pieces of loading screen art for DotA and Dota 2.<ref>http://kunkka.deviantart.com</ref>
- Kunkka's official alternate/fun names were "Daelin Proudmoore", "CoCo", and "Captain Obvious". Daelin Proudmoore was a campaign boss in Warcraft III: The Frozen Throne; his hero model is borrowed by Kunkka in DotA.
-   From 6.55-6.59d, his title were used to be "Admiral Proudmoore", which is also the title of Daelin Proudmoore in Warcraft III as well. The name "Proudmoore" would be removed from his title starting on 6.60 due to it being more of a character's last name rather than actual title name.
- In his DotA biography, it is stated that some people called him "Jack Sparrow," but it was never seen as his name in-game. Jack Sparrow is the name of the main character in the Pirates of the Carribean movie franchise.
- His rival hero taunts against Slardar, Death Prophet, and Doom, and his allied lines for Windranger and Ancient Apparition, all come from Samuel Taylor Coleridge's poem, "[http://www.ram.org/contrib/rime_ancient_mariner.html The Rime of the Ancient Mariner]".
- His battle begin line <sm2>vo_kunkka_kunk_battlebegins_02.mp3</sm2> "Rough seas ahead, crew. Strap me to the mizzen when I give the word." is likely a reference to The Odyssey, where Odysseus commands his crew to strap him to the mast so he could hear the Sirens sing.
- Jon St. John, Kunkka's voice actor, originally suggested to Valve to base Kunkka's voice on the voice he used for Varian Wrynn from World of Warcraft.
-   The final voice is based on a "bad impression" of Captain Picard, a character from the Star Trek universe.<ref>[https://youtu.be/G7FdVdbChfI?t=3049 VŌC Podcast: Jon St. John briefly explains Kunkka's voice acting]</ref>

## Return (`kunkka_return`)

Returns the marked hero to the X.

Wiki notes:
- Despite being a sub-ability, Return procs all on-cast effects like a regular ability.
