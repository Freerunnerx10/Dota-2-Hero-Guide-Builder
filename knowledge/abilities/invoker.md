# Invoker

Wiki page last edited 2026-09-12.

## Quas (`invoker_quas`)

Allows manipulation of ice elements. Active <font color='#7998b5'>Quas</font> instances imbue Invoker with bonus hp regeneration. Passively grants bonus strength per level of <font color='#7998b5'>Quas</font>.

Official notes:
- Invoker can only have 3 of any instance.
- Will not break invisibility and can be cast while channeling.

Wiki notes:
- Quas can be leveled up 7 times and follow the upgrading restrictions of regular ability level per hero level for ability.
-   This restriction is removed when the hero is at Level|14.
- Invoker can only have up to 3 active instances at any time. The orbs floating above Invoker are visible to everyone.
-   If he already has 3 instances, the oldest instance is replaced.
-   The order of instances can be seen in the HUD as status buff icons, the oldest one being on the left.
- The spell lifesteal bonus value is stored at the moment of the Invoked ability cast and is not changed by swapping the regents after.
-   Stacks additively with other spell lifesteal sources.
-   Does not affect item abilities.
- Grants the following bonuses:

## Wex (`invoker_wex`)

Allows manipulation of storm elements. Active <font color='#d671a9'>Wex</font> instances imbue Invoker with bonus movement and attack speed. Passively grants bonus agility per level of <font color='#d671a9'>Wex</font>.

Official notes:
- Invoker can only have 3 of any instance.
- Will not break invisibility and can be cast while channeling.

Wiki notes:
- Wex can be leveled up 7 times and follow the upgrading restrictions of regular ability level per hero level for ability.
-   This restriction is removed when the hero is at Level|14.
- Invoker can only have up to 3 active instances at any time. The orbs floating above Invoker are visible to everyone.
-   If he already has 3 instances, the oldest instance is replaced.
-   The order of instances can be seen in the HUD as status buff icons, the oldest one being on the left.
- The cooldown reduction bonus value is stored at the moment of the Invoked ability cast and is not changed by swapping the regents after.
-   Stacks multiplicatively with other cooldown reduction sources.
-   Does not affect item abilities.
- Grants the following bonuses:

## Exort (`invoker_exort`)

Allows manipulation of fire elements. Active <font color='#cabe68'>Exort</font> instances imbue Invoker with bonus attack damage. Passively grants bonus intelligence per level of <font color='#cabe68'>Exort</font>.

Official notes:
- Invoker can only have 3 of any instance.
- Will not break invisibility and can be cast while channeling.

Wiki notes:
- Exort can be leveled up 7 times and follow the upgrading restrictions of regular ability level per hero level for ability.
-   This restriction is removed when the hero is at Level|14.
- Invoker can only have up to 3 active instances at any time. The orbs floating above Invoker are visible to everyone.
-   If he already has 3 instances, the oldest instance is replaced.
-   The order of instances can be seen in the HUD as status buff icons, the oldest one being on the left.
- The outgoing spell damage amplification bonus value is stored at the moment of the Invoked ability cast and is not changed by swapping the regents after.
-   Does not affect item abilities.
- Grants the following bonuses:

## Invoked Spell (`invoker_empty1`)

Casting Invoke will replace this slot with one of ten unique spells based on Invoker's currently active <font color='#7998b5'>Quas</font>, <font color='#d671a9'>Wex</font>, and <font color='#cabe68'>Exort</font> buffs.

## Invoked Spell (`invoker_empty2`)

Casting Invoke will replace this slot with one of ten unique spells based on Invoker's currently active <font color='#7998b5'>Quas</font>, <font color='#d671a9'>Wex</font>, and <font color='#cabe68'>Exort</font> buffs.

## Invoke (`invoker_invoke`)

Combines the properties of the elements currently being manipulated to create a new spell for Invoker to use. Invoke cooldown is reduced by 0.3 seconds for each orb level.  Invoker gains a bonus ability point for his orbs at levels %first_ability_level%, %second_ability_level%, and %third_ability_level%.<br><br>Invoker's vast knowledge of magic allows him to choose from Multiple Aghanim's Scepter and Shard options.  The items must be activated before they can be used, and cannot be changed after they are chosen.<br><br> Click the help button to see the list of possible spells.

Official notes:
- The arrangement of instances does not matter.
- Invoke will not cost mana or go on cooldown if the only effect is to swap the positions of existing spells.
- Invoke will not break invisibility and can be cast while channeling.

Wiki notes:
- A button is located right above the ability icon. It opens a list that shows the required combination for every invoked ability.
- Interrupts Invoker's channeling abilities upon cast.
- The arrangement of element instances does not matter.
- When already invoked two abilities, invoking a new ability replaces the older one.
- New invoked abilities are always placed in the fourth ability slot.
-   The previously invoked ability is moved to the fifth slot in the process, while the previous ability in the fifth slot is lost.
- When invoking an ability that is already invoked, Invoke does not go on cooldown.
-   If the re-invoked ability was in the fifth ability slot, it moves into the fourth, swapping position with the other invoked ability.
-   The cooldown of previously invoked abilities is saved and is affected by all cooldown reduction sources.
- When not using custom or , the hotkey for the ability in the fourth slot and fifth slot is always and respectively.
-   All invoked abilities have 8 levels by default, but the 8th level can only be unlocked with Aghanim's Scepter.
-   Does not improve the passive bonuses granted by Quas, Wex, and Exort.

## Cold Snap (`invoker_cold_snap`)

Invoker draws the heat from an enemy, chilling them to their very core for a duration based on the level of <font color='#7998b5'>Quas</font>. The enemy will take damage and be briefly frozen. Further damage taken in this state will freeze the enemy again, dealing bonus damage. The enemy can only be frozen so often, but the freeze cooldown decreases based on the level of <font color='#7998b5'>Quas</font>.

Official notes:
- The freeze stun only triggers on damage greater than 10 after reductions.

Wiki notes:
- Cold Snap immediately triggers on the target upon cast, so the next proc can only happen after the trigger cooldown.
- Every time the effect triggers, the target is stunned and damaged.
-   Cold Snap does not trigger on self-inflicted damage, and on damage flagged as HP Removal.
- On each trigger, Cold Snap first applies the damage, then the stun debuff.
- Always heals for the full amount per instance, regardless of how much damage the target actually takes.
-   Does not continue to heal Invoker at full health.
-   The heal value can be affected by lifesteal manipulation source but not heal manipulation.
- expr
-   Damage per proc: <code>0 + (8 × )</code>
-   Self-heal per proc: <code>0 + (13 × )</code>
-   Trigger cooldown: <code>0.83 - (0.03 × )</code>
-   Debuff duration: <code>2.6 + (0.4 × )</code>

## Ghost Walk (`invoker_ghost_walk`)

Invoker manipulates the ice and electrical energies around him, rendering his body invisible and gaining health and mana regen. The elemental imbalance created as a consequence slows nearby enemies based on the level of <font color='#7998b5'>Quas</font>, and slows Invoker as well based on the level of <font color='#d671a9'>Wex</font>.

Official notes:
- The slow effect does not work on Spell Immune enemies.

Wiki notes:
- Does not interrupt Invoker's channeling abilities upon cast.
-   The debuff places some particles on the affected units, indicating Invoker is nearby.
- Invisibility is lost upon reaching the cast point of abilities or items, or reaching Invoker's attack point.
- Grants phased movement while fully invisible, and allows Invoker to path through other units, including wards, but not through buildings.
- Can pick up or drop items without breaking invisibility.
-   Does react on fully negated damage (e.g. Kinetic Field)
-   Does not react on self-damage and damage flagged as HP Removal.
- expr
-   Enemy movement speed slow: <code>15% + (5 × )%</code>
-   Self movement speed change: <code>-20% + (5 × )%</code>
-   Self health regeneration: <code>5 + (5 × )</code>
-   Self mana regeneration: <code>2.5 × </code>

## Tornado (`invoker_tornado`)

Unleashes a fast moving tornado that picks up enemy units in its path, suspending them helplessly in the air shortly before allowing them to plummet to their doom. Travels further based on the level of <font color='#d671a9'>Wex</font>. Holds enemies in the air for a duration based on the level of <font color='#7998b5'>Quas</font>. Deals base damage plus added damage based on levels in <font color='#d671a9'>Wex</font>. DISPEL TYPE: Basic Dispel

Official notes:
- Units are invulnerable while affected by Tornado, and the damage is dealt when landing.

Wiki notes:
- Tornado first applies the basic dispel, the cyclone, then the damage on the affected units.
-   Affected units are fully disabled and invulnerable for its duration.
- While cycloned, the affected unit is moved upward with a height of ≈450 and has no collision, other units may pass below the cycloned unit.
- The damage is applied upon losing the Tornado debuff.
-   The same vision is also provided for 1.75 seconds after reaching its final destination.
- Does not lift Roshan, but damages and interrupts his attack orders.
- expr
-   Travel distance: <code>1200 + (300 × )</code>
-   Cyclone duration: <code>1 + (0.2 × )</code>

## E.M.P. (`invoker_emp`)

Invoker builds up a charge of electromagnetic energy at a targeted location which automatically detonates after 2.9 seconds. The detonation covers an area, draining mana based on the level of <font color='#d671a9'>Wex</font>. Deals damage for each point of mana drained.  If EMP drains mana from an enemy hero, Invoker gains 25% of the mana drained.

Official notes:
- Will not affect cycloned units (Tornado or Eul's Scepter of Divinity).

Wiki notes:
- E.M.P. first applies the mana burn, and then the damage.
- The damage dealt and mana restored values are dependent on the amount of mana burned from enemy heroes. E.M.P. neither deals damage nor restore Invoker's mana if the enemy hero had no mana left to burn.
-   Treats illusions and creep-heroes as creeps.
-   Fully affects invisible units and units in the Fog of War, but not invulnerable or hidden units.
- Per affected enemy hero:
-   The effect is provided by an aura and its debuff does not linger.
-   Affects the Tree Dance unit, but does not unperch it.
- Pull affected enemies over impassable terrain, but does not grant unobstructed movement.
-   However, it does not pull affected enemies when they are affected by other disabling forced movement sources.
-   Does not impede affected enemies at all and they can still turn, attack, and cast abilities.
- Successive casts while a previous cast is still active do not affect already pulled enemies.
- expr
-   Mana burned: <code>25 + (75 × )</code>

## Alacrity (`invoker_alacrity`)

Invoker infuses an ally with an immense surge of energy, increasing their attack speed based on the level of <font color='#d671a9'>Wex</font> and their damage based on the level of <font color='#cabe68'>Exort</font>.

Wiki notes:
- automatically targets self.
- Grants regular flat bonus attack damage.
- Leveling up or immediately updates the current Alacrity instance.
- Cannot be cast on Couriers.
- expr

## Chaos Meteor (`invoker_chaos_meteor`)

Invoker pulls a flaming meteor from space onto the targeted location. Upon landing, the meteor rolls forward, constantly dealing damage based on the level of <font color='#cabe68'>Exort</font>, and rolling further based on the level of <font color='#d671a9'>Wex</font>. Units hit by the meteor will also be set on fire for a short time, receiving additional damage based on the level of <font color='#cabe68'>Exort</font>.

Official notes:
- Deals main damage to enemy units under meteor every 0.5 seconds and burns enemies for smaller damage over 3 seconds.
- The meteor moves at a speed of 300.

Wiki notes:
-   Also provides the same vision for 3 seconds after reaching its final destination.
- After landing, the meteor deals its main damage and places the burn debuff to units within its effect radius in 0.5-second intervals, starting immediately upon landing.
-   On each interval, the meteor first applies the damage, then the debuff.
- The following Chaos Meteor damage calculations are all before reductions:
-   The burn debuffs from each interval fully stack and do not refresh each other.
- expr
-   Travel distance: <code>300 + 150 × + (15 × ⌊0.5 × ( + 1)⌋)</code>
-   Travel distance bonus: Level|8 <code>ΣTravelDistance + 15</code>
-   Main damage per interval: <code>30 + (25 × )</code>
-   Main damage per interval bonus: Level|8 <code>ΣMainDamagePerInterval + 15</code>
-   Burn damage per second: <code>5 + (5 × )</code>

## Sun Strike (`invoker_sun_strike`)

Sends a catastrophic ray of fierce energy from the sun at any targeted location, incinerating all enemies standing beneath it once it reaches the earth. Deals damage based on the level of <font color='#cabe68'>Exort</font>, however this damage is spread evenly over all enemies hit.

Official notes:
- Gives vision of the target area before the strike.
- Invoker gains experience with kills made from Sun Strike, even if made from outside of experience range.

Wiki notes:
- The damage is spread evenly among all affected units within the targeted area, including creeps. Unaffected units do not soak up any damage.
-   Does not affect wards, buildings, invulnerable or hidden units.
- This is how much damage Sun Strike deals when hitting a certain amount of units (before reductions).
-   Treat other clones, illusions and creep-heroes as creeps.
-     When Invoker is invulnerable, he is unable to cast abilities on himself, hence being unable to to activate Cataclysm.
-   These Sun Strikes are fully visible and audible to the enemy during its effect delays.
-   For invulnerable targets, although not affecting them, these Sun Strike are now placed next to them, but not for hidden targets.
- expr
-   Damage: <code>150 + (50 × )</code>

## Forge Spirit (`invoker_forge_spirit`)

Invoker forges a spirit embodying the strength of fire and fortitude of ice. Damage and armor are based on the level of <font color='#cabe68'>Exort</font> while attack range, health, and duration are based on the level of <font color='#7998b5'>Quas</font>. The elemental's scorching attack is capable of melting the armor of enemy heroes. The number of spirits spawned is determined by the lower level of <font color='#7998b5'>Quas</font> and <font color='#cabe68'>Exort</font>.

Official notes:
- Casting this ability will replace currently summoned Forged Spirits.

Wiki notes:
- Does not update any values of already summoned Forged Spirit(s) upon leveling Exort and/or Quas.
-   Casting Forge Spirit replaces all existing spirit(s) from a previous cast, no matter who they are owned by (e.g. from Holy Persuasion etc.), creating new ones based on the current level.
-   Forge Spirit has the Melting Strike ability
- The spirit(s) are always summoned next to Invoker at a random position with an 84 distance around him facing to the east.
- expr
-   Spirits attack damage: <code>12 + (10 × )</code>
-   Spirits attack range: <code>235 + (65 × )</code>
-   Spirits max health: <code>200 + (100 × )</code>
-   Spirits max mana: <code>50 + (50 × )</code>
-   Spirits armor: <code>-1 + (1 × )</code>
-   Spirits duration: <code>10 + (10 × )</code>

## Ice Wall (`invoker_ice_wall`)

Generates a wall of solid ice directly in front of Invoker for a duration based on the level of <font color='#7998b5'>Quas</font>. The bitter cold emanating from it greatly slows nearby enemies based on the level of <font color='#7998b5'>Quas</font> and deals damage each second based on the level of <font color='#cabe68'>Exort</font>.

Wiki notes:
- Ice Wall is not a pathing blocker. Any unit can pass through it.
- expr
-   Movement speed slow: <code>0 + (20 × )%</code>
-   Wall duration: <code>1.5 + (1.5 × )</code>

## Deafening Blast (`invoker_deafening_blast`)

Invoker unleashes a mighty sonic wave in front of him, dealing damage to any enemy unit it collides with based on the level of <font color='#cabe68'>Exort</font>. The sheer impact from the blast is enough to knock those enemy units back for a duration based on the level of <font color='#7998b5'>Quas</font>, then disarm their attacks for a duration based on the level of <font color='#d671a9'>Wex</font>.

Wiki notes:
- The complete area is shaped like a cone.
- Applies a non-disabling forced movement, so affected enemies can still use abilities and items during it, and their channeling abilities are not interrupted.
- Deafening Blast first applies the knockback and disarm at the same time, then the damage.
-   Can knock units over impassable terrain.
-   During the knockback, all trees the units collided with are destroyed.
-   Does not knock Roshan back, but damages and disarms him.
- The knockback distance calculation is split up into two sections — the first one-third and the remaining two-thirds intervals.
-     This can be calculated by taking the total intervals and subtracting the number of intervals in the first third.
-   A unit can only be hit by one blast per cast. If an enemy unit stands within the areas of multiple blasts, it is only affected by one.
- expr
-   Knockback duration: <code>0 + (0.2 × )</code>
-   Knockback distance: <math>(6 \times \lfloor \textbf{Quas} \times \tfrac{20}{9} \rfloor)+\big( 6 \sum_{n=1}^{i}(0.98^n) \big)</math> []
-     <code>i</code> represents the number of intervals in the last two-thirds of the knockback.
-     <code>i = ⌊ × 20/3 - (⌊ × 20/9⌋) ⌋</code>
-   Disarm duration: <code>0.5 + (0.75 × )</code>
-   Damage: <code>20 + (40 × )</code>
- In the earliest version of Invoker, the order of instances mattered when Invoke was cast. Invoker, therefore, had access to 27 spells, including most of the 10 still in the game (though with some differences).<ref>[http://www.playdota.com/forums/348720/list-old-dota-heroes/ List: Old DotA Heroes - Playdota]</ref> For more information, see here.
-   If Invoker has <code>m</code> different types of Orbs, and he is able to have <code>n</code> number of instances, the total amount of ability he will be able to Invoke can be defined as:
-   expr <code>C(m+n-1, n)</code>
- There was an easter egg boss fight versus Invoker was added to the 6.49 DotA map to hint at his upcoming release in 6.50.
- Invoker is (or used to be) a Magus like Rubick, who calls him the <sm2>vo_rubick_rubick_rival_01.mp3</sm2> <sm2>vo_rubick_rubick_rival_02.mp3</sm2> <sm2>vo_rubick_rubick_ally_01.mp3</sm2> Arsenal Magus. This title may be a reference to the Old Invoker.
- Invoker's Deafening Blast cast response <sm2>vo_invoker_invo_ability_deafeningblast_06.mp3</sm2> "Sonic boom!" is a reference to the signature move of Guile from the "Street Fighter" fighting game series.
- Invoker (Along with some players and casters) sometimes jokingly refers to his Chaos Meteor as a meatball (<sm2>vo_invoker_invo_ability_chaosmeteor_07.mp3</sm2> "Behold the meatball!"), due to their highly similar appearance.
- When Chaos Meteor is cast, <sm2>vo_invoker_invo_ability_chaosmeteor_06.mp3</sm2> "Gallaron's Abyssal Carnesphere!" Carne is Portuguese, Spanish, Romanian, and Italian for meat, and a sphere is the geometric shape of a ball. So, "carnesphere" is another way of saying "meatball".
- Invoker's preferred style of spellcasting, involving the invocation of mnemonics, is inspired by the magic in Jack Vance's "Dying Earth" series. Further references to Vancian magic are in the alternate names for his spells, which involve verbose invocations such as "Sadron's Protracted Frisson" and "Killing Wall of Koryx.".
- When purchasing Blink Dagger, <sm2>vo_invoker_invo_blink_02.mp3</sm2> "Dagger of the mind." references the "Dagger" monologue from Shakespeare's play, "Macbeth".
- Invoker's respawn line <sm2>vo_invoker_invo_respawn_10.mp3</sm2> "Knowing me... knowing you." references the song by the band Abba, of the same name.<ref>[https://www.youtube.com/watch?v=iUrzicaiRLU Abba - Knowing me, knowing you]</ref>
- Invoker's voice actor, Dennis Bateman, also voices the [https://wiki.teamfortress.com/wiki/Spy Spy from Team Fortress 2]. Invoker's killing response <sm2>vo_invoker_invo_kill_10.mp3</sm2> "You die as you lived: insipid and ignorant." is a reference to this, as the Spy also has 2 similar killing responses: "[https://wiki.teamfortress.com/w/images/a/ab/Spy_DominationScout02.wav?t=20100626000431 You died as you lived: running away!]" and "[https://wiki.teamfortress.com/w/images/6/62/Spy_DominationHeavy05.wav?t=20100625234613 You died as you lived: morbidly obese!]".
- As referenced in the details of his name, Invoker was known as Kael, or Kael'thas Sunstrider, in DotA. Kael'thas is best known as the Lord of the Blood Elves in the "Warcraft" universe.<ref>[http://wowpedia.org/Kael%27thas_Sunstrider Kael'thas, a notable character from the Warcraft universe]</ref> The Invoker of DotA also makes use of his Warcraft 3 model, although Invoker used generic Blood Mage's voice lines instead of Kael's.
-   Skywrath Mage's responses when meeting Invoker may also be related to this, as Dragonus was also a high elf in DotA.
- The first letter of Quas, Wex and Exort refers to the key of a QWERTY keyboard they are by default bound to (, , and ). In lore, they are most likely mnemonics used to Invoke abilities.
- In DotA, Invoker's name is Kael,<ref>[http://www.playdota.com/heroes/invoker Invoker at PlayDota]</ref> based on the WarCraft Blood Elf Mage character, Kael'thas Sunstrider. His fun name is Kal-El, a pun conflating the name Kael with the birth name of Superman.
- In April 2011, a fake DotA 6.72 Chinese changelog<ref>[http://dota.uuu9.com/201104/72591_3.shtml Fake Chinese 6.72 changelog]</ref> referred to Invoker as "卡尔" ("Kael", transliterated as "Kǎ'ěr"). A PlayDota forum member translated the changelog<ref>[http://www.playdota.com/forums/showpost.php?p=2348598&postcount=9 Translation of the 6.72 changelog on PlayDota forums]</ref> with Google Translate, in an attempt to get a quick, rough translation. Google Translate mistakenly translated "卡尔" as "Carl". <!--Google Translate botched a number of other hero names, including "Just back beast", "Giant Sea Man Tooth", and "Crypt compilers".--> PlayDota forum members were at first confused, then entertained by the mistake. IceFrog, the lead developer of DotA and Dota 2, <!--and who speaks Chinese, -->joked "Carl had it coming".<ref>[http://www.playdota.com/forums/showpost.php?p=2348785&postcount=57 IceFrog's comment about Invoker's name]</ref>
- In December 2011, drafts of Invoker's Dota 2 lore referred to him as "Garral" twice, presumably a nod to "Carl". This name was excised upon Invoker's release in January 2012; the lore currently refers to him only as "the Invoker".
- Invoker's voice lines include the name Carl three times. Invoker has a small chance to speak one of these lines when his model is selected:
-   <sm2>vo_invoker_invo_spawn_01.mp3</sm2> "Carl!"
-   <sm2>vo_invoker_invo_rare_04.mp3</sm2> "Throughout the eons I have been known by many names…but my true name of power…is Carl."
-   <sm2>vo_invoker_invo_rare_05.mp3</sm2> "Behold before you, the illustrious, the imperious, ingenious arch-mage… CARL."
- Undying uses the name Carl once, when meeting an allied Invoker on the battlefield, and even then only 5% of the time:
-   <sm2>vo_undying_undying_ally_10.mp3</sm2> "Carl, is that you?"
- Mirana uses the name Carl once, when killing an enemy Invoker, and even then only 5% of the time:
-   <sm2>vo_mirana_mir_rival_16.mp3</sm2> "Carl, meet Sagan." A pun on Carl Sagan. (Mirana's feline mount is named Sagan.)
- In summary, Invoker's real name was meant to be possibly Carl, hence the audio files that Mirana, Undying, and Invoker himself mentioned beforehand. The release of Young Invoker persona has confirmed this, in the item's description, that the real name of Invoker is indeed Carl.
- [https://invokergame.org Invoker Game] – Free browser-based Invoker spell invocation and combo trainer.
