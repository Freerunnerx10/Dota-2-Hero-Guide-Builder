# Medusa

Wiki page last edited 2024-11-21.

## Split Shot (`medusa_split_shot`)

Medusa magically splits her shot into several arrows. These arrows deal a lower percent of her normal damage.<br/><br/>The extra targets will not receive other attack effects (such as critical strike).

Official notes:
- Secondary targets will be the closest enemy units excluding the primary target.
- If illusions of Medusa are created while Split Shot is active, they will also have this ability.

Wiki notes:
- Reduces Medusa's main and bonus attack damage when toggled . This can be defined as:
-   Does not reduce conditional attack damage bonuses (e.g. Pierce or Shadow Walk).
-   Stacks additively with other total attack damage reduction sources.
-   The reduction displayed in the HUD is inaccurate, as it is based on the main attack damage, instead of the main and bonus attack damage.
- Split Shot persists through Medusa's death. If Split Shot was active upon death, she respawns with it active.
-   This means all projectiles are released at the same time together with the main attack. It does not matter whether the primary attack misses.
-   The extra projectiles travel at the same speed as the leading attack's projectile.
-   This means their speed can be further increased by other attack projectile speed bonuses.
- These instant attacks do not have True Strike and may not proc any attack modifiers or on-hit effects.
-   However, certain sources still interact differently with Split Shot:
-     Shadow Walk applies Break to only the primary target and the secondary target nearest to Medusa.
-     Witch Blade-based damage per second is only applied to the nearest attacked target upon triggering its cooldown.
-     Phantom Province do not automatically attack secondary ethereal units.
- The secondary arrows search radius can be further increased by other attack range bonuses.
-   Does not target wards, buildings, invisible units, attack immune units, or units inside the Fog of War, but does target Couriers.
-   However, attacking wards or buildings still causes secondary arrows to hit valid targets within the search radius.
-   Secondary arrows are not released upon attacking allies.
- For melee units, if the enemy target is farther than range more than the attacker's range, the attack will always miss.

## Mystic Snake (`medusa_mystic_snake`)

A mystic snake made of energy jumps from target to target dealing damage. Damage and speed increases with each jump. After it reaches its last target, it returns to Medusa to replenish her with mana. The snake returns a percentage of the targets' total mana.

Official notes:
- Mystic Snake cannot be disjointed.

Wiki notes:
- The snake always bounces to the closest valid target around its current target. Cannot hit the same unit more than once per cast.
-   The snake can bounce on units in the Fog of War, but not on invisible, invulnerable or hidden units.
-   If the snake's current target turns invulnerable, hidden, or invisible, the bounce neither counts nor increases the damage.
-   The snake continues bouncing to nearby valid targets in these cases.
- The snake provides 100 radius flying vision around itself. The vision does not last.
- Medusa's mana is restored when the snake returns to her. The restored amount is based on all hit enemies' mana.
-   Hit illusions are not counted towards the mana restore value.
- [Scepter] Mystic Snake applies the based on its current level on enemies it hits.
-   If it is not leveled, or if the caster does not have Stone Gaze, the debuff is not applied. Stone Gaze petrify notes fully apply.
-   Since it uses the same modifier as Stone Gaze, their effects do not stack. The debuff also always uses Stone Gaze's icon.
-   Acquiring Aghanim's Scepter instantly updates the current Mystic Snake projectile.
-   [Shard] Fully works for the Mystic Snake of Cold Blooded as well.

## Gorgon's Grasp (`medusa_gorgon_grasp`)

Medusa fires arrows in a line that land in 3 groups, with each grouping larger than the previous. Enemies struck by a volley of arrows take an initial burst of damage and then are rooted, cannot turn, are revealed to the enemy, and take damage per second.

## Cold Blooded (`medusa_cold_blooded`)

When Medusa is targeted with a spell, a single-target Mystic Snake is sent back towards the enemy that turns them into stone for 1s.

Wiki notes:
- Follows the same rules as Spell Block. Abilities that do not trigger Spell Block, do not trigger Cold Blooded.
- The single target Mystic Snake projectile is based on the current level of the ability, and its notes fully apply.
-   This includes the fact that the snake does not count bounces on targets that died, turned spell immune, invulnerable, or hidden before impact.
-   This means the snake may bounce onto another target in these cases.
-   [Scepter] The Aghanim's Scepter upgrade notes fully apply as well.
- The snake is sent out even if the triggering enemy is invulnerable or hidden.

## Mana Shield (`medusa_mana_shield`)

Creates a shield that absorbs 98% of incoming damage in exchange for Medusa's mana. Illusions absorb 60% less damage per point of mana.

Official notes:
- Absorbs damage before any damage reduction takes place, meaning that armor will not reduce the amount of mana needed to absorb damage.

Wiki notes:
-   Medusa's mana bar is visible to everyone.
- Mana Shield has the highest priority in the group of damage manipulation effects.
-   Mana Shield first reduces incoming damage (before reductions), then the damage instance is applied while her current mana is drained.
-   As long as Medusa has mana, Mana Shield precedes armor, magic resistance, damage block, damage barrier and damage negating sources (e.g. Aphotic Shield).
-   This also affects everything which works directly with damage dealt after reductions (e.g. Soul Burn).
-   Stacks multiplicatively with all other sources of incoming damage manipulation.
-   Affects all damage types Medusa receive, including damage flagged as HP removal.
-   The health cost of casting abilities such as Soul Ring is also reduced. However, it does not reduce inflicted health cost (e.g. Armlet of Mordiggian, Soul Rip).
- For Medusa's illusions, they lose the following amount of mana per 100 damage:

## Stone Gaze (`medusa_stone_gaze`)

Any enemy units looking at Medusa will have their movement and attack speed slowed.  If 2 seconds of total time is accumulated looking at Medusa while Stone Gaze is active, that unit will turn to stone.  Petrified units are stunned, and take bonus physical attack damage.

Official notes:
- Regardless of when a unit receives the Stone Gaze buff while the ability is active on Medusa, it will still receive the full debuff duration.

Wiki notes:
-   Stone Gaze will affect no enemies at all until this is achieved.
-   Once this is achieved, enemies that break the vision of Medusa can still be affected by Stone Gaze, even through the Fog of War.
-   The facing debuff lasts for either as long as Stone Gaze does (or ending whenever Stone Gaze ends in any way), or until getting petrified.
-   This means that petrification can be avoided by being invulnerable as the ability attempts to petrify.
- The slow debuff only slows affected enemies while facing Medusa. Units that turn away are not slowed but keep the debuff.
-   The slow debuff lasts for either as long as Stone Gaze does (ending whenever Stone Gaze ends in any way), or until getting petrified.
- Once the petrify debuff expires, the unit can be affected by Stone Gaze again, repeating until Stone Gaze ends, so long the unit faces Medusa.
- The petrify debuff is a stun that also freezes animations.
-   The same debuff applies a unique incoming damage amplification on affected enemies. Stacks multiplicatively with all other sources of incoming damage manipulation.
-   Amplifies all physical damage, including spell damage (e.g. Quill Spray}), the affected enemy targets receive.
-   Does not amplify the magical or pure damage sources of any kind.
- Does not affect neutral creeps.
- Stone Gaze ends when Medusa dies, but already petrified enemies stay petrified for the duration.
- Medusa (ruler or queen) is one of three member of Gorgon's sisters، including Stheno (strength), Euryale (wide-leaping).
- While the lore of Medusa is heavily inspired by its ancient Greek counterpart it should be noted that in the early versions of the myth, Medusa was born hideous to primordial sea deities Phorcys and Ceto who are described as cthonic monsters from an archaic world.
- The mythology that describes Medusa as having incomprehensible beauty was introduced later by the Roman poet Ovid and in that version Medusa did not exchange her beauty for power. Rather after being attacked by Poseidon in the temple of Athena the enraged goddess twisted Medusa's beautiful visage to the point that merely looking at her would turn the onlookers to stone.
- Upon killing Gyrocopter <sm2>vo_medusa_medus_rival_10.mp3</sm2> "Snakes on a plane", refers to the movie of the same name.
- Mars' Immortal Off-hand item, , references elements from the Greek Myth as well, namely Perseus and Medusa. Perseus (who is another one of the Greek god Zeus' sons) uses a polished shield to act as a mirror to approach and behead the sleeping Medusa without looking directly at her eyes, thereby avoiding her infamous stone gaze. Perseus also used Medusa's head as a weapon to turn King Atlas into stone.
- Mystic Snake's slow debuff does not have its own particle system and uses the particle effects of Thunder Clap's slow debuff instead.
