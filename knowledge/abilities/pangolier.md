# Pangolier

Wiki page last edited 2026-05-05.

## Swashbuckle (`pangolier_swashbuckle`)

Pangolier dashes along the target line, then slashes and briefly slows all enemies in the drawn direction with several quick swipes. Lucky Shot has a chance to activate from this damage.

Official notes:
- Casting Swashbuckle during Rolling Thunder ends Rolling Thunder.

Wiki notes:
- Pangolier dashes towards the targeted point at a speed of 2000. Can dash over impassable terrain and through trees.
- Causes Pangolier to perform instant attacks on all hit enemies.
-   These instant attacks can proc any attack modifiers (e.g. Lucky Shot) and on-hit effects normally. They have True Strike, and completely ignore disarms.
-   Swashbuckle does not trigger damage block.
-   Cleave effects are based on the hit enemies position, damaging a trapezoid area the opposite direction where the attacks came from.
-   Despite the audio, the slashes do not hit ethereal units, so that attack modifiers may not proc.
-   Also applies an instant attack on each enemy Pangolier directly dashes through.
-   If the caster is a ranged hero, the instant attacks do not use attack projectiles and are instant, but still count as ranged attacks.
- Sets Pangolier's damage to the given values. This means all other forms of attack damage changes are completely ignored.
-   Conditional attack damage bonuses (e.g. Bash sources or Javelin) still apply their damage.

## Shield Crash (`pangolier_shield_crash`)

Pangolier jumps in the air and slams back to the ground in front of his current position damaging all enemies in a radius. Pangolier gains an all damage barrier for a short time if Shield Crash hits an enemy hero. Forward movement is maintained if Shield Crash is used while Rolling Thunder is active, and allows Rolling Thunder to clear walls or cliffs.

Wiki notes:
-   Interrupts Pangolier's channeling abilities upon cast.
- During the short jump, Pangolier is fully disabled and prevented from acting.
- The actual length of the jump depends on the terrain, jumping onto a higher/lower ground affects the duration of the jump, without affecting the jump distance.
- The area damage hits all enemies within range, but the buff only counts hit heroes, clones and the Spirit Bear.
-   Treats illusions and other creep-heroes as creeps.
- Grants Pangolier a universal damage barrier per affected hero within the radius that absorbs damage values of all damage types, causing several on-damage effects to not trigger within its capacity.
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Universal damage barrier has the lowest priority in the group of damage barriers, its capacity is depleted last when combined with other damage-type barriers.
-   However, when combined with other higher-priority damage-negating sources (e.g. Refraction), Shield Crash does not absorb any damage until the damage-negation sources expire.
- The five circling shields' visual effect around Pangolier has three different states, based on how many heroes were hit.
-   With 1 or 2 enemies hit, the shields are small and have no extra effects.
-   With 3 enemies hit, the shields are larger and gain a light yellow flame-like effect.
-   With 4 or more enemies hit, the yellow flame gets much stronger.
- Successive casts refresh the duration and update the damage barrier capacity per enemy hero affected.
- If Pangolier is stunned mid-jump, he does not apply the damage or gain the universal damage barrier buff upon landing.
- During Rolling Thunder and Roll Up, Shield Crash behaves differently and moves Pangolier only vertically, and not horizontally.
-   Pangolier is not disabled when jumping during those abilities.
-   Due to how vertical and horizontal movement stack with each other, it does not interfere with abilities that move Pangolier on the x and y-axis.
-   When cast during Rolling Thunder, he effectively jumps in an arc, with a max height of 350 and the velocity of Rolling Thunder.
-   When cast during Roll Up, he effectively jumps at a height of 350.
-   When Rolling Thunder or Roll Up expires during the jump of Shield Crash, their duration gets expanded based on the jump's duration, so that the velocity is kept until landing.
-   However, when Rolling Thunder or Roll Up are ended manually during the jump, via their End Roll Up or Stop Rolling sub-abilities, the velocity is lost, so that Pangolier falls straight down.
-   Has a cast backswing of 0.54 during Rolling Thunder and Roll Up.
-   Sets the cooldown to 9/6/3s depending on Rolling Thunder's level whenever Roll Up or Rolling Thunder is active. Fully affects current cooldowns as well.
- [Scepter] Swashbuckle of the current level is applied instantly upon cast, not upon landing.
-   The location of the effect is set upon cast as well and does not follow Pangolier.
-   Swashbuckle applied this way neither prevents Pangolier from acting nor cancels Rolling Thunder.
-   Swashbuckle notes fully apply. If it is not leveled, it is not applied.

## Lucky Shot (`pangolier_lucky_shot`)

Pangolier rolls the dice and lets fate decide the outcome for his enemies. Grants a chance to drastically slow their attack speed and reduce armor on any damage dealt by Pangolier's attacks or abilities.

Wiki notes:
-   Whenever any of Pangolier's abilities, including Spell Reflection sources, deal an instance of damage to enemies (before reductions).
-   Even while Pangolier's attacks or abilities deal an instance of 0 damage.
- All of Pangolier's spell damage instances first apply the debuff, then the ability's own damage.
- For Pangolier's attacks, the proccing attack first applies the debuff, then its own damage.
-   Lucky Shot procs are determined during Pangolier's attack point, therefore it is possible that the debuff can be applied before the target becomes debuff immune despite the not piercing debuff immunity.
- Successive procs on the same target do not stack but refresh the duration.
- Does not proc in the following conditions:
-   On allies.
-   On both active and passive item abilities.
-   On damage with the HP Removal flags and Instant Kill sources.
- Lucky Shot uses pseudo-random distribution.

## Roll Up (`pangolier_rollup`)

Pangolier curls into an immobile protective ball, gaining debuff immunity, 80% magic resistance, and allowing him to turn. Can be cast during Rolling Thunder to temporarily hit the brakes. Can cast Rolling Thunder and Shield Crash during Roll Up. If enemies attack Pangolier during this, he will roll away from the attacker, applying Rolling Thunder damage/stun if there are enemies in the way.

Wiki notes:
- Grants debuff immunity and magic resistance bonus for the duration, but does not dispel.
-   Stacks multiplicatively with other magic resistance sources.
- Pangolier does not roll during Roll Up unless the attack of a hero lands on him.
-   Treats attacks from illusions and clones as heroes, and creep-heroes as creeps.
-   The rolling behaves in the exact same way as Rolling Thunder, all of its rolling-related notes fully apply.
- Shield Crash has a cast backswing of 0.54 and behaves the same as how it does during Rolling Thunder.
- Roll Up can be cast during Rolling Thunder without interrupting it.
-   When done, causes Rolling Thunder to stop rolling and stop applying its area effects. Its duration gets paused as well.
-   Casting Rolling Thunder during Roll Up immediately cancels Roll Up.
- Casting any other ability, or any items during Roll Up cancels it immediately.

## Rolling Thunder (`pangolier_gyroshell`)

Pangolier curls into a debuff immune ball with 80% magic resistance and rolls out. When rolling, he moves at an increased speed and can move through trees, but has a decreased ability to turn. Striking enemies knocks them back, inflicting damage proportional to his attack damage and stunning them when they land.  Colliding with walls or cliffs will cause a temporary pause while Pangolier reverses in direction. DISPEL TYPE: Basic Dispel

Official notes:
- Enemies can be stunned multiple times per use, but cannot be affected a subsequent time until the previous stun duration ends.
- If Pangolier is disabled while rolling, he will continue to stun and knock enemies that come within range.
- It takes Pangolier 1s to reach full roll speed.

Wiki notes:
- Stacks multiplicatively with other magic resistance sources.
- During Rolling Thunder, Pangolier does not need to turn to cast abilities or items.
-   Casting Swashbuckle immediately cancels Rolling Thunder.
-   Shield Crash has a cast backswing of 0.54 during Rolling Thunder.
-   Roll Up can be cast during Rolling Thunder without interrupting it.
- Pangolier turns for a maximum of 1 second per issued move order. This means a single move order does not cause him to move in a circle around the targeted point.
-   Pangolier's final path and direction pre-move order depends on a vector from Pangolier's position to the targeted point, which is always parallel with the path.
- Upon colliding with impassable terrain, Pangolier stops for 0.2 seconds and then starts rolling in the direction he came from.
-   Can also collide with pathing blockers (e.g. Power Cogs).
-   When colliding with trees, they get destroyed instead and Pangolier continues rolling without stopping.
-   Does not collide with buildings or wards, he simply rolls through them.
-   The speed value cannot be altered in any way and it is not based on Pangolier's movement speed, hence, movement speed bonuses and reductions do not affect it.
-   The damage and knockback happen immediately on contact. The stun is applied right after the knockback, although the knockback itself is disabling as well.
-   Also knocks affected enemies 50 range upwards, resulting in a small arc.
-   The prevents units from getting hit by Rolling Thunder again. Its duration equals the combined duration of the knockback and the stun. The duration cannot be altered and is not affected by status resistance sources.
-   Does not affect Roshan.
- Rolling Thunder first applies the damage, then the debuffs.

## Stop Rolling (`pangolier_gyroshell_stop`)

Halt!

Wiki notes:
- Pangolier is unable to level Rolling Thunder up while this sub-ability is active.
- However, Pangolier still turns and uses his turn rate for all actions that require facing, except for targeted items (e.g. Force), despite not needing it.
- Pangolier is sometimes labeled in the game files as "Armadillo", and other times as "Pangolin".
- Pangolier speaks some French phrases, and has a French accent.
- A swashbuckler is an heroic archetype in European adventure literature that is typified by the use of a sword and chivalric ideals.
- Pangolier's character was likely partially inspired by "The Three Musketeers"' D'Artagnan (for his mannerism, hot-hotheadedness, and French phrases) and "Zorro".
- Some of Pangoliers abilities have different names in the game files:
-   Swashbuckle: "Swash"
-   Shield Crash: "Thump"
-   Rolling Thunder: "Shell", "Gyroshell"
-   Stop Rolling: "Shell Stop"
- "Rolling Thunder" was the name of an American bombing campaign during the Vietnam War.
- The name of Rolling Thunder references a scene in the anime Haikyu!! -- During a practice session, Nishinoya, who has a quirky habit of spontaneously coming up with ridiculous names for the moves he executes while practicing receives, enthusiastically yells "Rolling Thunder" while rolling on the floor and receiving a ball at the same time, shocking his teammates into silence. The other characters laughs at his receive and asks where the "thunder" is as it's only a normal rolling recieve.
- When killing Kunkka <sm2>vo_pangolin_pangolin_rival_86.mp3</sm2> "What to do with a drunken sailor? Simple. Stab him in the heart." refers to the famous folk song/sea shanty [https://www.youtube.com/watch?v=qGyPuey-1Jw "Drunken Sailor"] (also known as "What Shall We Do with a/the Drunken Sailor?").
- When meeting Death Prophet as ally <sm2>vo_pangolin_pangolin_ally_46.mp3</sm2> "Try to look on the bright side of life." is a reference to Eric Idle's famous song [https://www.youtube.com/watch?v=SJUhlRoBL8M "Always Look On The Bright Side Of Life"], featured in the classic Monty Python movie "Life of Brian" <sup>[http://www.imdb.com/title/tt0079470/ IMDB]</sup>.
- When meeting ally Lion <sm2>vo_pangolin_pangolin_ally_99.mp3</sm2> "Which level of Hell is your favorite, Lion? I prefer the second. Or perhaps the seventh." alludes to Dante Alighieri's famous work: "Divine Comedy". There are Nine Circles of Hell in Dante's work: the second is Lust, and the seventh is Violence, indicative of Pangolier's personality. Pangolier's name "<u>Donté</u> Panlin" also bears resemblance to "<u>Dante</u> Alighieri."
- His rivalry response towards Witch Doctor <sm2>vo_pangolin_pangolin_rival_223.mp3</sm2> "In my professional opinion? You're dead." is a direct quote from the Medic from Team Fortress 2.<ref>[https://www.youtube.com/watch?v=MK2z1uhsPW4&t=15s Referenced Medic response]</ref>
- [https://www.youtube.com/watch?v=LV1ZV_DG3kI Official Trailer]
- [http://blog.dota2.com/2017/10/7-07-update-the-dueling-fates/ Blog post]
- [http://www.dota2.com/duelingfates/ Dueling Fates - The 7.07 Update]

## End Roll Up (`pangolier_rollup_stop`)

Ends Pangolier's Roll Up early.

## Fortune Favors the Bold (`pangolier_fortune_favors_the_bold`)

Random item and ability effects of enemies near Pangolier have a reduced chance to affect him.

Official notes:
- Applies to hero abilities and items.
- Effect is a relative reduction in chance for effects to happen.
