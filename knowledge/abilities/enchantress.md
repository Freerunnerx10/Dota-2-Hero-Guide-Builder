# Enchantress

Wiki page last edited 2026-05-05.

## Impetus (`enchantress_impetus`)

Places an enchantment on each attack while activated, causing it to deal additional damage based on how far away the target is.  The farther the target, the greater the damage dealt. Deals double damage to illusions.

Official notes:
- The damage is capped at 1750 distance.
- Distance to target is measured when the projectile hits.

Wiki notes:
-   Both and manually casting it uses Enchantress' current attack range.
- The distance is calculated as the projectile hits the target.
-   This means moving away from the target causes it to deal more damage on impact, and vice versa.
- The bonus damage is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- Impetus first applies the spell damage, then the attack damage, but still depends on the attack hitting the target.
-   Treats creep-heroes and Roshan as heroes, illusions as creeps.
- Does not work against allied units, buildings or wards.
-   Cannot be cast on Couriers.

## Enchant (`enchantress_enchant`)

Enchantress charms an enemy. If the enemy is a hero, they are dispelled and slowed for 3.5/4/4.5/5s, and Enchantress and her units gain bonus attack range against the target.  If the enemy is a creep, she brings it under her control and receives 40% of their experience bounty.  Enchantress can control creeps for up to 30/60/90/120s.  DISPEL TYPE: Basic Dispel

Official notes:
- Illusions can be converted.

Wiki notes:
-   Treats clones, creep-heroes and the Vengeance Illusion as heroes.
-   Couriers can be targeted, but it has no effect on them, wasting the mana and cooldown.
-   Successive casts on heroes refresh its duration.
- Cannot be cast on the following units:
-   Ancient creeps, Roshan and Siege Creeps.
-   Necronomicon Units.
-   Cannot be cast again on Enchanted creeps from the same faction.
-   The following neutral creeps cannot be targeted due to the level restriction:
- Slowed units leave behind a trail of flowers as they move, which is only visible when having vision over the unit.
- Grants the unit the following bonuses as long as it can be enchanted: (short sound is played)
-   It first applies a basic dispel on the target creep which removes both buffs and debuffs.
-   Grants flat bonus attack damage.
- The creep's abilities' levels are based on the time enchanted and do not upgrade.
- However, the enchanted creep's mana is not restored.
- Reinforced units receive less damage (before reductions) from the enchanted creep.
- Treats illusions as creeps.
-   Enchanting an illusion does not change the creator of the illusion.
-   Does not grant any of Enchant's ability effects.
-   Enchanted illusions are not counted toward the max enchanted units allowed. Therefore, there is no limit to how many illusions can be enchanted.
- Enchanting a new creep while already having the maximum amount of creeps instantly kills the oldest enchanted creep.
-   When an enchanted creep's duration ends, it gets instantly killed as well.
-   These deaths are not credited to anyone so that no one gets experience from it.
- Deals damage in 1-second intervals, starting 1 second after cast, resulting in 5 instances.

## Nature's Attendants (`enchantress_natures_attendants`)

A cloud of wisps heals Enchantress and any friendly units nearby.

Official notes:
- Units with full HP will not be selected for the heal.

Wiki notes:
- The heal targets are chosen randomly, without any priorities. Multiple wisps can randomly select the same unit.
-   Each wisp approaches its chosen target, indicating the wisp is healing the target.
- Nature's Attendants ignores ancient creeps and allies that already are at full health.
- It can heal invulnerable units, but not hidden units.
- The search radius is centered around Enchantress' current location and follows her at all times.
- When Enchantress dies, the wisps still continue to heal units nearby her death location.
-   When Reincarnation triggers, the wisps fly back from nearby units to Enchantress upon respawning.
- Successive casts do not stack but refresh the duration.
-     However, the ability's visual effects do not adapt for this talent.

## Sproink (`enchantress_bunny_hop`)

Leaps backward, dodges incoming projectiles, and launches an Impetus attack on the 2 furthest enemy units within Enchantress' attack range + 100.

Wiki notes:
- Interrupts Enchantress' channeling abilities upon cast.
- Sproink disjoints projectiles upon cast.
- Upon cast, Enchantress leaps in an arc with a height of 150 and 180° away from the direction she is facing.
-   Can leap over other units and over impassable terrain.
-   This means the leap distance and duration can be reduced/increased by jumping up/down a ramp or impassable terrain.
- During Sproink, Enchantress can attack, cast abilities, and use items.
-   This means if the leap gets interrupted before that, the instant attacks do not happen.
-   The instant attacks are also not performed if Impetus is not learned, or when she is disarmed.
-   The instant attacks apply Impetus based on its current level on their targets, they do not cost any mana, and are applied even if Impetus is currently not castable.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike.
-   Fully ignores Couriers.
- The Impetus attacks' search range can only be further increased by attack range bonuses of the same range type as the caster. However, it is not affected by cast range bonuses.
-   Searches for enemies all around her, meaning it may target enemies behind Enchantress as well.
- For melee units, if the enemy target is farther than range more than the attacker's range, the attack will always miss.

## Little Friends (`enchantress_little_friends`)

Enchantress roots an enemy unit. All creeps, ally, enemy and neutral within a radius will gain bonus movement and attack speed and attack the chosen target for 6 seconds.

Wiki notes:
- Provides True Sight over the target, while all creeps (including lane, neutral and ancient creeps), regardless of its faction that are within the radius get taunted, forcing them to attack the affected target.
-   Creep-heroes can be targeted, but they are not affected by the taunt.
-   Treats illusions as heroes.
-   Has the same taunt priority with Berserker's Call, Life Break and Winter's Curse, but lower than Duel.
-   Creeps leaving or entering the area afterward do not change the root duration.
-   However, creeps that enter the search radius after the cast are taunted for the ability's remaining duration.
-   Does not affect or check for spell immune, invulnerable, or hidden enemies, wards or buildings.
- The search radius is centered around the affected target's current location and follows the target at all times.
- Three wisps appear above the affected target, while a single wisp appears on the taunted creep, visible to everyone.
- The taunt is based on an aura, with an infinite linger duration. The debuff gets cleared when the debuff on the primary target expires, or when the target dies.
-   This means the taunt sticks on the affected units, and getting moved outside the radius does not free the unit from the taunt.
-   This also means the taunt sticks even if the debuff got removed on the primary target due to no enemies being within the area.
- Little Friends first roots the target, then taunts the creeps within the radius.
- Little Friends has the lowest priority in the group of kill credit manipulation effects.
-   All damage dealt to the affected target from heroes and creeps during the taunt duration is neither sourced to Little Friends nor credited to Enchantress.
-   As long as the is present, Enchantress is given the kill credit.
-   The kill credit is still given to Enchantress if the creep's attack projectile lands the kill upon the ability's duration expiring.
- The debuff causes non-lethal self-damage sources (e.g. Poison Nova) affecting the target to be lethal, and credits Enchantress for the death as long the debuff is active.
-   Does not affect damage flagged as HP Removal.
- However, the following conditions do not credit Enchantress with the kill credit.
-   When combined with other higher priority kill credit manipulation effects (e.g. Reaper's Scythe and/or Winter's Curse).
-   When the affected target dies to Ice Blast's kill threshold.
-   Forced Kill sources applied to the affected target during the taunt duration.
-   When the affected target is brought into Supernova and the Phoenix Sun is destroyed or denied.
-   When affected by Wraith Delay.

## Untouchable (`enchantress_untouchable`)

Enchantress beguiles her enemies, slowing their attacks when she is attacked.

Official notes:
- All units who directly attack Enchantress will get slowed.
- The slow is applied on the attacking unit when the attack starts, not when damage is applied.

Wiki notes:
-   This means it does not matter if the attack successfully hits or not, the attack speed slow is still applied.
-   Does not work against buildings, allies, or invulnerable units.
- When the attack was fully executed, then the slow debuff lasts as long as the remaining attack backswing duration.
-   Canceling the attack backswing does not affect this duration, so it is not possible to reset the attack speed by canceling it.
-   When switching attack targets, the debuff persists but does not apply the slow against the new target.
-   The debuff persists until the attack against the new target finishes or gets canceled.
-   This means it is possible to skip the backswing-based slow duration by issuing an attack order () on a new target within attack range between each attack.
-   The debuff does not affect the idle animation in attack animation after the backswing.
- Unlike most heroes, Enchantress' attack projectiles and Impetus actually use the model of her equipped cosmetic weapon.
- Enchantress' alternate/fun name in DotA was Bambi, referencing the classic Disney animated film of the same name.
- <sm2>vo_enchantress_ench_spawn_02.mp3</sm2> "Light of foot, light of heart!", <sm2>vo_enchantress_ench_move_12.mp3</sm2> "With skipping grace", and <sm2>vo_enchantress_ench_rare_02.mp3</sm2> "Oh do not run too fast for I will but bespeak thy grave and die" derive from Andrew Marvell's poem [http://www.poetryfoundation.org/poem/173953 "The Nymph Complaining for the Death of her Fawn"].
- <sm2>vo_enchantress_ench_death_11.mp3</sm2> "I guess the good do die young." is a reference to the 1977 song by Billy Joel "Only the Good die young".
- <sm2>vo_enchantress_ench_start_01.mp3</sm2> "Ready or not, here I come!" is a reference to the traditional announcement at the start of the childhood game of Hide and Seek, and possibly a reference to the song Ready or Not Here I Come (Can't Hide from Love) originally created by the Delfonics.

## Rabble-Rouser (`enchantress_rabblerouser`)

Enchantress causes neutral creeps or any unit under her control to deal additional damage to enemy Heroes.

Official notes:
- Does not affect converted neutrals, Tormentor, or Roshan.
