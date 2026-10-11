# Hoodwink

Wiki page last edited 2024-11-21.

## Acorn Shot (`hoodwink_acorn_shot`)

Fires Hoodwink's attack with an acorn at the target unit.  The acorn bounces to nearby targets, slowing them and dealing a percentage of Hoodwink's attack with bonus damage. If point targeted, a tree is created at the target position and the acorn will bounce to nearby targets.  The ability may be placed on alt-cast to force this behavior.

Official notes:
- The same target can be hit more than once.
- Bounces will seek units in the fog of war in a 525 radius, but not invisible units.
- The planted tree lasts for 20 seconds.

Wiki notes:
-   Cast range bonus from Scurry does not apply to Acorn Shot.
-     However, attack range bonus from Scurry applies.
- When ground-targeted, a tree gets planted upon reaching that point. Planted trees have a smaller collision size and block less vision than regular trees.
-   Unlike with other planted trees, Tango does not heal for twice as long when targeting an Acorn Shot tree.
-   When put on , the ability can only be ground-targeted.
- The initial projectile travels at a speed of 2200.
-   The speed while bouncing can be defined as expr <code>AttackProjectileSpeed × 0.5</code>.
-     This affects Acorn Shot not being able to be reflected on certain melee heroes (e.g. Marci) because they have projectile speed.
-   The projectile speed can be further increased by other attack projectile speed bonuses.
- The projectile bounces in 0.1-second intervals.
-   Can bounce on the same unit multiple times, but only when another target was hit between the bounces.
-   Can bounce on units in the Fog of War.
-   Can bounce on attack immune units.
-   Cannot bounce on invisible, invulnerable or hidden units.
- Upon projectile hit, Acorn Shot causes Hoodwink to perform an instant attack on the enemies.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, but completely ignore disarms.
-   For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
- Acorn Shot's instant attack first applies the self-total outgoing attack damage multiplier, then grants unique flat bonus attack damage upon the projectile hit.
-   The total attack damage includes all already existing attack damage changes, including conditional bonus sources (e.g. Bash and Quell).
-   Applies the bonus attack damage only to the Acorn Shot projectile.
-   Since the damage comes from a regular attack, it counts as attack damage and not as spell damage.
-   It is affected by damage block, but unaffected by spell damage amplification and cannot spell lifesteal.
- When ground-targeted, the instant attack of Acorn Shot does not break the invisibility of the following sources: Decoy, Disguise and Glimmer.
-   For Fade, the invisibility breaks upon projectile hit after the fade time.
-   For Shadow Walk and Shadow Walk, the invisibility breaks upon projectile hit and applies its ability effects.
- The projectile performs the instant attack, then applies the debuff.
-   The movement speed slow is independent of the instant attack, and is applied even when the instant attack misses.
- The projectile provides 200 radius flying vision around itself as it travels. This vision does not last.
- Fully ignores Couriers.

## Bushwhack (`hoodwink_bushwhack`)

Tosses a net trap that stuns enemies if they are near a tree in the area.  Affected enemies take damage over time and are pulled towards the tree nearest to them within the target area, and have their vision reduced to 0 for the duration of the stun.

Official notes:
- Units can be freed from the stun by destroying the tree.
- Bushwhack does not hit invisible units.

Wiki notes:
- Trees within the radius indicator are highlighted when a target location is selected.
-   If there are no trees within the area, the ability only provides flying vision upon reaching the target.
- Hit enemies are stunned and moved towards the tree closest to the center of the targeted point.
-   However, if there is another tree in the way, the unit is bound to that tree instead.
-   Units affected are moved toward the tree at a speed of 1000, then upward with a height of 75.
-   Exposes hit enemies for the debuff duration, revealing their exact location.
- Bound units can be freed in the following conditions:
-   Destroying the tree they are bound to.
-   When affected by any other forced movement sources.
- If Bushwhack binds a unit to a planted tree with an expiration timer, that planted tree cannot expire until Bushwhack ends.
-   Therefore, Moon Shard's nighttime vision bonus is reduced as well.
- Affects units inside the Fog of War, but not invisible units.
-   Fully affect untargetable units from Shadows and Shadow Realm.
-   Does not affect Roshan, but interrupts his attack orders.

## Scurry (`hoodwink_scurry`)

Hoodwink gains bonus movement speed, phased movement, and tree-walking for a brief time. While active, the redirect chance of Mistwoods Wayfarer is multiplied by 2.

Wiki notes:
- Interrupts Hoodwink's channeling abilities upon cast.
- Grants tree-walking and phased movement to Hoodwink.
- The is hidden by default and turns visible when near a tree.
- While Scurry is active, Hoodwink cannot recast Scurry.
- The passive evasion and the active component are independent of each other.
-   Evasion uses pseudo-random distribution.
-   Stacks diminishingly with other evasion sources.

## Decoy (`hoodwink_decoy`)

Hoodwink turns invisible, increasing her movement speed, and creates a decoy illusion that starts aiming a decreased damage Sharpshooter at the nearest enemy hero. If the illusion is attacked or hit by a targeted ability, it is destroyed and it throws a lesser bushwhack towards the enemy.

Wiki notes:
- Interrupt Hoodwink's channeling abilities upon cast.
- Does not require Sharpshooter to be leveled to be unlocked, once Aghanim's Scepter is acquired.
-   However, it relies on Sharpshooter to work, since it directly uses its values. This means when Sharpshooter is not learned, Decoy creates an illusion that runs towards the nearest enemy hero or enemy illusion.
-   Although the Decoy illusion consumes mana to use Sharpshooter, Sharpshooter will still be cast even if it does not have enough mana.
-   Sharpshooter notes fully apply.
- Upon cast, Decoy creates an uncontrollable and indistinguishable illusion at Hoodwink's current facing direction that automatically channels Sharpshooter, and homes into the nearest enemy hero.
-   Since Sharpshooter is cast by the illusion, it procs all on-cast effects like a regular ability.
-   The illusion created has the Scurry's modifier, it is completely independent of the ability and does not require Scurry to be learned.
-   The Sharpshooter channeled by the illusion cannot be manually canceled in any way.
-   It neither has a gold, nor experience bounty.
- The invisibility buff has an instant fade time and is lost upon reaching the cast point of abilities or items, or upon landing an attack. Missed attacks do break it.
-   The illusion is phased and has unobstructed movement.
-   Sharpshooter will not be fired this way.
-   This means enemy attacks missed (including attacks evaded by the illusion's Scurry evasion) do not trigger the Decoy.
-   Only triggers on attacks of enemy heroes, illusions, clones, and creep-heroes.
-   Triggers on abilities of any unit, not just heroes, following the rules of Spell Block. The triggering ability is blocked as well.
-   Triggers even when affected by an allied Transfer Spellblock.
-   However, abilities cast beyond that distance are still fully blocked. Attacks affect the Decoy normally.
- When triggered, the illusion gets destroyed, and a lesser Bushwhack is sent towards the target's location.
-   Upon reaching the location, it first creates a planted tree. This tree is smaller than the other trees on the map and has a smaller collision size.
-   Tango heals for twice as long when targeting a Decoy tree.
-   Although using Bushwhack's modifier, the area stun is completely independent of the ability and does not require Bushwhack to be learned.
-   Other Bushwhack notes fully apply.
- Can only hit heroes, clones and creeps, but not illusions and creep-heroes.
-   The projectile does not hit invulnerable or hidden units, it flies right through them.

## Hunter's Boomerang (`hoodwink_hunters_boomerang`)

Tosses a boomerang in an arc. Upon contact, it returns to Hoodwink.  The boomerang will deal damage as it passes through or hits enemies, and apply a debuff that causes affected enemies to be slowed and be more vulnerable to spell damage.

Wiki notes:
- When unit-targeted, the boomerang homes in on the target.
-   Can be cast on any unit, including allies, excluding self, buildings, and wards.
-   Targeting allies send the boomerang toward them but does not affect them.
-   The duration is set once upon cast, based on the distances. If the distances change after cast, the speed adapts to the predetermined duration.
-     For example, if the target was within 450 range upon cast, the boomerang will have fully returned within 1 second.
-     If the target was more than 1080 range away, it will have fully returned within 2.4 seconds.
- When ground-targeted, it flies towards that point at the fixed speed of 900.
- The boomerang is always thrown from Hoodwink's right side and returns from the opposite side.
-   It flies towards the target arcing to the right side and returns to Hoodwink in a mirrored arc.
- The boomerang first applies the debuff, then the damage.
- The primary target is damaged and debuffed when getting within its radius like any other unit.
-   However, the boomerang only starts returning once fully reaches the target.
- Applies generic incoming damage amplification on affected enemy units. Stacks additively with other sources of generic incoming damage manipulation.
-   Affects only spell damage the affected targets receive. Does not amplify the following damage sources:
-     Attack damage.
-     Damage flagged as HP removal.
-     Despite utilizing incoming damage amplification, it does not affect the damage sources that ignore outgoing amplification (e.g. Cleave sources, Damage Return and Moon Glaives).

## Sharpshooter (`hoodwink_sharpshooter`)

Hoodwink charges up and fires a deadly bolt from her crossbow, dealing heavy damage, break and slow to an enemy Hero.  The damage and debuff duration scale up to max after 3 seconds, and the bolt is fired automatically after 5 seconds. Hoodwink is knocked backwards for a distance of 350 from the force of the shot. Creeps hit by the bolt are damaged for half the values.

Wiki notes:
- A timer above Hoodwink's head shows how much time is left before the bolt releases. This timer is visible to everyone.
- The direction can be changed with a move order ( or ).
-   A line indicator is cast in front of Hoodwink while aiming the shot, showing the path it will take once released.
-   The indicator also shows for how long it is being winded up, starting out green, and slowly turning red over 5 seconds.
-   The indicator is visible to the player only. Neither allies nor enemies can see it.
- Hoodwink can still perform other actions during Sharpshooter. Non-targeted abilities and items are used normally.
-   However, targeted items that require facing can only be cast when targeted within her current facing direction.
-   Targeting outside her facing direction causes her to get locked in position until the Stop () or Hold () command is used.
- Hoodwink cannot move and is disarmed during Sharpshooter.
-   However, she can be moved by forced movement sources, but not fear.
-   Attack orders behave like move orders during disarms, and it sets a new location as well.
- Sharpshooter cannot be interrupted by disables, and can only be canceled by the following conditions:
-   Casting the End Sharpshooter sub-ability or by Hoodwink's death.
-   Casting Town Portal Scroll.
- However, silencing Hoodwink prevents her from manually firing Sharpshooter earlier with the sub-ability.
-   This means the knockback distance and duration can be reduced/increased by jumping up/down a ramp or impassable terrain.
-     The debuff applies Break on the target, disabling their passive abilities.
- Can only hit heroes, clones and creeps, but not illusions and creep-heroes.
-   The projectile does not hit invulnerable or hidden units, it flies right through them.
- The bolt first applies the debuff, then the damage.
-   The cast backswing starts upon cast, so the effective backswing depends on when the shot was released.
- [Scepter] All Ability Upgrade effects fully affects the Decoy illusion Sharpshooter cast.

## End Sharpshooter (`hoodwink_sharpshooter_release`)

Release the charged up shot, regain ability to move and attack.

Wiki notes:
- Interrupts Hoodwink's channeling abilities upon cast.
- Hoodwink is unable to level Sharpshooter up while this sub-ability is active.
- Hoodwink was teased in the Diretide 2020 trailer, where she appeared briefly with an unknown bird character in a newspaper article Snapfire is reading.<ref>[https://youtu.be/Nr4C2Mb_Bao Diretide 2020 trailer in which Hoodwink was teased.] Hoodwink is visible in the newspaper. Snapfire is reading beginning at the 25th-second mark.</ref>
- Hoodwink featured in the Nemestice [https://youtu.be/38ZwPC3xO78 trailer] and fought Arc Warden.
- Brooke Williams, who voices Hoodwink, has played other video game characters such as Merveil, the Act 1 final boss in Path of Exile.
- Hoodwink's response upon buying Gleipnir, <sm2>Vo_hoodwink_hoodwink_item_113.mp3</sm2> "Wait, if the Gleipnir's here. Then he's... I gotta go." is a reference to Primal Beast who she had chained up with it.
-   This in return may be a reference to the item being based on the Gleipnir artifact from Norse mythology that leashed the demon wolf Fenrir to prevent him from starting Ragnarok.
