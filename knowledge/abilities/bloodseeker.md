# Bloodseeker

Wiki page last edited 2026-06-29.

## Bloodrage (`bloodseeker_bloodrage`)

Drives Bloodseeker into a bloodthirsty rage which causes him to attack faster and deal more spell damage at the cost of a percentage of his health per second.

Official notes:
- Damage dealt to Bloodseeker is non-lethal.

Wiki notes:
-   automatically targets self.
- Bloodrage has an instant cast time, regardless of the ability's cast animations.
-   The damage is flagged as HP Removal, so it does not trigger any on-damage effects.
-   Does not drain health while invulnerable. Health drain cannot bring the target's health below 1.
- Applies generic outgoing damage amplification on the ally target. Stacks additively with other sources of generic outgoing damage manipulation.
-   Affects spell damage the affected target deals. Does not amplify damage flagged as HP removal.
- Successive casts on the same target neither update the attack speed nor spell damage amplification value but refresh the duration.
- Treats illusions and creep-heroes as heroes.
- [Shard] Bloodseeker's attacks now deal additional pure damage in a separate damage instance, based on the target's health when self-casting Bloodrage.
-   The attack damage bonus is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- The Ability Upgrade also heals Bloodseeker based on the attacked target's health per hit for its duration.
-   Always heal for the full amount per instance, regardless of how much damage the target actually receives (before reductions).
-   Therefore, the healing value is not affected by the following:
-     Damage-negating sources (e.g. Refraction).
-     Damage block sources.
-     Incoming damage manipulation on the affected target.
-   The percentage-based heal per hit is affected by lifesteal manipulation but not heal manipulation
- Does not heal from attacking ward-type units, Roshan and buildings.

## Blood Rite (`bloodseeker_blood_bath`)

Bloodseeker baptizes an area in sacred blood. After 2.9 seconds the ritual completes, causing any enemies caught in the area to take damage and become silenced.

Official notes:
- Total time is a 2.6 second delay plus a 0.3 second cast time.

Wiki notes:
- Blood Rite first applies the damage, then the debuff.
-   The effect delay in the ability description includes the cast point as well.
- Provides a 6-second 600 radius ground vision at the center of the affected area upon cast.

## Thirst (`bloodseeker_thirst`)

Bloodseeker is invigorated by the wounds of his enemies, gaining bonus movement speed when an enemy hero's health falls below 100%%, with the bonuses increasing as their health falls further. If an enemy hero's health falls below 25%, he will also gain vision and True Sight of that hero. Bonuses stack per hero. Unlocks max movement speed for Bloodseeker.

Official notes:
- Not triggered by Illusions.
- Max movement speed bonus occurs when an enemy's health is at or below 25%.
- Effects linger for 4 seconds if a target dies.

Wiki notes:
-   When enemies are revealed by Thirst, a debuff and particle effects are placed on them, which is visible to everyone.
-   Bloodseeker himself also gets a status buff and particle effects and speaks certain lines, making it clear that an enemy is currently being revealed by Thirst.
- Thirst is not triggered by enemy illusions, but is triggered by hero clones.
-   It is not triggered by hidden enemy heroes but does react on invulnerable ones.
-   The bonuses are also granted if the enemy dies, regardless of the health percentage the enemy had right before the killing blow.
-   However, the bonuses do not linger and disappear immediately in the following conditions:
-     If the enemy has Reincarnation.
-     Upon Buyback.
- The healing value is based on the max health of the killed unit(s).
- Despite the ability's description, enemy heroes killed by allies self-heal Bloodseeker for the full amount.
- Self-heals for the following values, and while Blood Mist is active:
- Does not self-heal when killing the following units:
-   Illusions regardless of factions.
-   Wards and buildings.
-   The Tempest Double and Roshan.
-   When Meepo or its Meepo Clones is instantly killed due to either the Prime or any one of its clones dying, including being denied.

## Sanguivore (`bloodseeker_sanguivore`)

Bloodseeker restores some life when he kills a unit, equal to 30 health plus a percentage of the units max health.<br><br>Restores for half values if an ally kills a nearby enemy hero.

Official notes:
- Creeps lifesteal is reduced by 40%.

## Rupture (`bloodseeker_rupture`)

Causes an enemy unit's skin to rupture, dealing initial damage based on its current health. If the unit moves, it takes damage based on the distance moved.

Wiki notes:
-   If the unit's position changes between checks, it takes damage based on the distance.
-   If the unit did not move, or moved a distance greater than 1300 between a check, no damage is applied.
-   If the unit is invulnerable as a check occurs, the value is set to nil, so that it does not take damage on the next check, regardless of distance.
- Despite the ability sound effects, affected units take no damage from abilities with upward movement (e.g. Torrent), except Pulverize.
- Rupture deals the following amount of damage (before reductions) when the affected unit travels certain distances:
- Successive casts on the same target deal the initial damage again, however, the debuff does not stack but refreshes the duration instead.
- Can be cast on Couriers, dealing only its initial damage.
- Cannot be cast on Roshan.
- With Thirst, Bloodseeker is the only hero which can reach the game's absolute movement speed limit of 10,000 movement speed.<ref>[http://i.imgur.com/qsTpoDw.jpg Bloodseeker reaching the movement speed of the game].</ref> However, this is not achievable in a normal match.
- This part of Blood Rite's <sm2>weapons_hero_bloodseeker_blood_rite_cast.mp3</sm2> sound effect makes use of <sm2>vo_bloodseeker_blod_acknow_03.mp3</sm2> this Bloodseeker voice response.
- Alongside the Dawnbreaker, Strygwyr speaks in a Hispanic accent.<ref>[https://youtu.be/G7FdVdbChfI?t=3073 VŌC Podcast: Jon St. John briefly explains Bloodseeker's voice acting]</ref>
- The default equipment and backstory of Bloodseeker likely draw inspiration from the Aztec civilization. His setting of killing for the sake of sacrificing to gods originates from the notorious human sacrifice in the Aztec religious system (despite this practice being intentionally exaggerated by the colonizers). In Aztec mythology, the gods sacrificed their own hearts to ensure the proper functioning of the sun god Tonatiuh. To keep the sun shining on the land of Mexico, the Aztecs would regularly perform human sacrifices, using human flesh and blood to nourish the sun god.
-   His default weapon, crafted from obsidian, further underscores this point: the Aztecs were renowned for their highly advanced obsidian processing techniques, and their warriors' iconic weapon, the Maquahuitl, is a machete featuring obsidian blades attached to both sides of a paddle-like war club.
- Despite the character having an Aztec motif, Strygwyr likely a Welsh-influenced rendering of the Romanian word 'strigoi', meaning poltergeist, often used in folklore in reference to vampires.
- Thirst's trigger response sm2>vo_bloodseeker_blod_ability_thirst_03.mp3</sm2> "Blood is in the air." is most likely a reference to the song "Love is in the air".
- Bloodseeker's respawning response <sm2>vo_bloodseeker_blod_respawn_10.mp3</sm2> "Don't be negative… be positive!" is a reference to the blood types B-Positive and B-Negative.
- Rupture's kill response <sm2>vo_bloodseeker_blod_ability_rupture_04.mp3</sm2> "Lie down… have a cookie." is a reference to blood donation procedures where patients lie down and are given sweet treats to compensate for the sugar loss.
- <sm2>vo_bloodseeker_blod_begin_02.mp3</sm2> "I love the smell of serum in the morning." is a reference to a quote of the movie Apocalypse Now where Lieutenant Colonel Bill Kilgore says "I love the smell of napalm in the Morning."
- <sm2>vo_bloodseeker_blod_death_12.mp3</sm2> "Sangre…sagrada." is spanish for "Sacred/Holy blood".
- Some of his rival responses towards Brewmaster has references to alcohol.
-   His rival voice line <sm2>vo_bloodseeker_blod_rival_06.mp3</sm2> "To drink from this one's blood is to risk blindness." is a reference to alcohol causing blindness. Bloodseeker says this in the context of Brewmaster's blood having so much alcohol content that it replaces most of his blood. As he would sometimes say: <sm2>vo_bloodseeker_blod_rival_17.mp3</sm2> "I think that one had some blood in his alcohol stream."
-   <sm2>vo_bloodseeker_blod_rival_07.mp3</sm2> "The Twins shall drink your blood and eat the worm." is a reference to the mezcal worm often found in bottles of mezcal, a liquor of Mexican origin. This worm is consumed alongside the drink it is found in as a Mexican tradition.
- Blood Mist's slow debuff does not have its own particle system and uses the particle effects of Thunder Clap's slow debuff instead.
