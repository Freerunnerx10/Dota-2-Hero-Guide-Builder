# Sand King

Wiki page last edited 2026-05-06.

## Burrowstrike (`sandking_burrowstrike`)

Sand King burrows into the ground and tunnels forward, damaging and stunning enemy units above him as he resurfaces. Adds Caustic Finale poison to heroes hit<br><br> Can be put on alt-cast to immediately cast in the desired direction, without walking towards the targeted location.

Official notes:
- Does not trigger spell block or spell reflect.

Wiki notes:
-   The spikes do not travel the full distance when targeting closer than the max range.
- Sand King is teleported instantly towards the targeted point once the spikes reach it.
-   Does not disjoint projectiles upon cast or upon teleporting.
- When unit-targeted, Sand King chases the target until it is within range and casts Burrowstrike toward its direction.
-   The spikes still do not home in on the target, and thus can be evaded. Unit-targeting only determines the direction upon cast.
-   These interactions mainly affect Burrowstrike's Spell Reflection as follows when reflected:
-     When reflected, if the cast range is less than the range between Sand King and the target, the reflected Burrowstrike will be cast on the spot where Sand King originally casts the ability.
-     When the distance between Sand King and the target is equal or greater than the cast range, Burrowstrike will be reflected toward Sand King as a unit-targeted ability. Whether Sand King is hit by Burrowstrike depends on the distance between the two, as well as the Burrowstrike speed.
- Hit units are knocked up 350 range for the initial 0.52 seconds of the stun.
-   While in the air, other units may pass below hit airborne units.
-   The damage is applied upon landing, not upon getting hit.
- Burrowstrike first applies the stun debuff, the Caustic Finale debuff based on its current level, then the damage on all hit heroes.
-   Treats clones as heroes, illusions and creep-heroes as creeps.
-   Caustic Finale notes fully apply. The debuff is applied even if it is not leveled, but does nothing.

## Sand Storm (`sandking_sand_storm`)

Sand King creates a fearsome sandstorm that damages enemy units and grants Sand King Invisibility while he is in it. The effect ends when Sand King leaves the area.

Official notes:
- Sand Storm can be used to dodge projectiles.
- Sand King briefly becomes visible upon attacking or using spells while in Sand Storm. Sand King will become invisible again in 0.7 seconds.

Wiki notes:
-   The visual effects indicating Sand Storm's radius are visible to both allies and enemies.
- While invisible, he can move, turn, pick up or drop items without breaking the invisibility.
-   Does not grant phased movement.
- Attacking, casting abilities, or using items breaks the invisibility and the fade delay takes effect.
-   As long as the aura is present, Sand King will keep turning invisible.
-   During the fade delay, he can still cast abilities, use items and perform attacks.
-   However, since casting Sand Storm applies the invisibility instantly, the fade delay does not take effect when re-casting it within the previous radius.
- Invisibility sources with fade delays use the same and do not stack with other invisibility sources of the same type — the longer duration overrides the shorter one.
-   The aura linger duration does not affect the damage per second component.
-   The spines are created in random locations within the radius, do not have a target priority, and apply both the Burrowstrike and Caustic Finale debuff based on its current level.
-   The spines spawn radius is divided into four 90° segments (0°–90°, 90°–180°, 180°–270°, 270°–360°).
-   The aura linger duration does not affect the spines per interval component as well.
-   If Burrowstrike is not leveled, or if the caster does not have Burrowstrike, it is not applied.
-   Both Burrowstrike and Caustic Finale notes fully apply.
-     Blind uses pseudo-random distribution.
-   Stacks additively with other blind sources and multiplicatively with evasion sources.

## Stinger (`sandking_scorpion_strike`)

Sand King strikes an area, performing an attack on all enemies in the area of effect, dealing extra damage to each. Enemies within an innermost radius of 125 take 40% extra damage. Applies Caustic Finale and a slow to all enemies hit.

## Caustic Finale (`sandking_caustic_finale`)

Sand King's attacks inject a venom that causes enemy units to violently explode when they die that does a flat amount of damage and an additional amount based on the dying units max health.

Wiki notes:
-   This means the unit does not explode in the following conditions:
-     When being denied.
-     Summons and illusions when its duration expires.
-     When killed without a credited source.
-     When Meepo or its Meepo Clones is instantly killed due to either the Prime or any one of its clones dying.
- When an illusion dies with the debuff, only the base damage is applied within the radius, the health as damage is not applied.
- Successive attacks on the same target do not stack and do not update the debuff values, but refresh the duration.
-   All Caustic Finale values are set upon the initial debuff placement.
- The debuff is not placed on allies, buildings, and wards.

## Epicenter (`sandking_epicenter`)

After a cast point of 2 seconds, Sand King sends a disturbance into the earth, causing it to shudder violently. All enemies caught within range will take damage and become slowed. Each subsequent pulse increases the radius of damage dealt.

Official notes:
- The pulses are centered on Sand King, not where he first cast the spell.

Wiki notes:
- The pulses are all centered on and follow Sand King.
- The movement speed and attack speed slow is applied to enemies on each pulse. Successive debuffs on the same unit do not stack but refresh the duration.
-   Each pulse first applies the damage, then the debuff.
- Successive casts of Epicenter fully stack, with each cast creating its own independent instance.
-   Does not interrupt Sand King's channeling abilities upon releasing passive pulses.
-   The pulses are based on Epicenter's current level. If it is not learned, the passive pulses are not released.
- In a very old version of DotA, there was a bug that caused the final pulse of Sand King's Epicenter to deal over 10,000 damage. The only unit that was able to survive this was a super beefed up Pudge that was used to measure the amount of damage dealt by the ability.
- Another old bug involved using Burrowstrike on an allied creep. When Sand King got into Burrowstrike range of that creep, he would move all the way back to the position of the creep where it was first clicked on. Because it only worked on allied creeps, the most common usage of it was to quickly get back to base.
- Gabe Newell has claimed that Sand King is his favorite hero.<ref>http://www.reddit.com/r/IAmA/comments/1zkfmv/wearea_videogame_developer_aua/cfug07z</ref>
- Sand King's responses contain several cultural references:
-   <sm2>vo_sandking_skg_rare_01.mp3</sm2> "Like the sands through an hourglass, these are the days of defeat." is an allusion to the soap opera Days of our Lives's introduction line, "Like sands in the hourglass, these are the days of our lives.".
-   <sm2>vo_sandking_skg_rare_03.mp3</sm2> "All we are is sand in the wind..." is an allusion to the song Dust in the Wind song form the band Kansas.
-   <sm2>vo_sandking_skg_kill_09.mp3</sm2> "You were expecting... Sandy Claws?" is most likely a reference to the stop-motion film Tim Burton's The Nightmare Before Christmas.
-   <sm2>vo_sandking_skg_rare_02.mp3</sm2> "I will show you fear in a handful of sand..." is an allusion to the poem "The Waste Land"" by T. S. Eliot.
-   <sm2>vo_sandking_skg_illus_02.mp3</sm2> "We three Kings of disorient are..." is an allusion to the Christmas Carol "We Three Kings of Orient Are", by John Henry Hopkins, Jr.
-   <sm2>vo_sandking_sand_rival_17.mp3</sm2> "The sand of silence." is most likely a reference to the song "The Sound Of Silence"" by Simon and Garfunkel.
-   <sm2>vo_sandking_skg_killspecial_01.mp3</sm2> "The King is dead. Long live the King." is most likely a reference to the traditional proclamation made following the ascension of a new monarch in various countries. This may also be a reference to the Megadeth song "Kill the King"
-   <sm2>vo_sandking_sand_rival 04.mp3</sm2> "Lion, you are king of nothing" may be a reference to the film "The Lion King".
- Sand Storm's ability sound makes use of <sm2>vo_sandking_skg_ability_sandstorm_04.mp3</sm2> this and <sm2>vo_sandking_skg_ability_sandstorm_03.mp3</sm2> this voice line of Sandking.
