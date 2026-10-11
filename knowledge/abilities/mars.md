# Mars

Wiki page last edited 2026-06-29.

## Spear of Mars (`mars_spear`)

Mars throws his legendary Spear with deadly precision, damaging each enemy unit it strikes. The first enemy hero it hits is skewered on the spear, pushing it back. If a skewered hero hits a tree, building, or cliff, they will be impaled to it and stunned.

Official notes:
- Spear of Mars can hit invisible units and reveals them if they are stunned.
- Spear of Mars will only pin a unit to cliffs onto elevated areas, otherwise it will push them off onto lower ground.

Wiki notes:
-   Although within the spear's search radius, it does not hit enemies behind Mars upon cast.
-   Treat creep-heroes as creeps.
-   Dragged hero(es) are made to face toward the direction the spear came from.
-   If the hero dies or gets freed from the spear, it cannot impale a new hero.
-   The affected hero(es) are stunned when impaled onto the following objects:
-     Arena Of Blood
-     All types of trees.
-     All buildings of different factions, except item shops.
-     All cliffs, including the edge of the map, and pathing blockers.
-   Does not impale affected hero(es) onto terrain decorations (e.g. The walls at the borders of both faction's bases, the random statues on the map, and the arches at stairs).
- Provides True Sight over the impaled target(s). True Sight is not applied while dragging the affected target(s) along with the spear.
- Upon losing the impale stun debuff, trees within a 100 radius around the affected hero(es) are destroyed.
- Other units, as well as secondary heroes, are damaged and knocked back instead.
-   The knockback direction is based on the angle between the hit unit and the spear.
-   The knockback does not disable units. They can still turn, attack and use items. Does not interrupt the affected enemies' channeling abilities.
-   Destroys trees enemies come in contact with during the knockback.
- The spear flies through and cannot collide with invulnerable or hidden units.
-   When not impaling a hero to an object, the vision lingers at the final location for 1 second.
-   When impaling a hero to an object, the vision lingers based on the default stun duration.
- [Shard] Spear of Mars' now leaves behind a fire trail as it travels.
-   Multiple overlapping fire trails do not stack but refresh the same debuff on enemies.

## God's Rebuke (`mars_gods_rebuke`)

Mars smashes enemies in front of him with his shield, knocking them back and damaging them with a critical hit based on his attack. Bonus damage is added when hitting heroes. Has True Strike.

Official notes:
- Attack modifiers have a chance to proc on God's Rebuke attacks.

Wiki notes:
-   God's Rebuke affects an area based on Mars's current facing angle, not where the ability was targeted.
-   When Bulwark is , it always launches towards the locked facing direction, since Mars cannot turn towards the targeted point.
- Causes Mars to perform an instant attack on all hit enemies.
-   These instant attacks can proc any attack modifiers and on-hit effects normally, with cleave being an exception. They have True Strike, but completely ignore disarms.
-   God's Rebuke has an ensured critical strike, crits with a lower value have no effect if they proc since the higher crit value takes priority.
-   Fully affect enemy Couriers.
- God's Rebuke hero attack damage bonus is considered a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Mars's attack damage for the instant attack.
-   It can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- If the affected enemies are not killed, they are knocked back and slowed. The direction is based on the angle between the hit unit and the caster.
-   Units are not disabled during the knockback. They can still turn, attack, cast abilities, and use items. Does not interrupt the enemies' channeling abilities.
-   Does not push heroes affected by the impaling stun of Spear of Mars.
-   Destroys trees enemies come in contact with during the knockback.
- God's Rebuke first applies the knockback, the movement speed slow, then the instant attack.

## Bulwark (`mars_bulwark`)

Mars wields his massive shield to block a portion of each physical attack when hit from the front or sides.<br><br> Can be toggled, granting phased movement, removing Mars's ability to attack, and locking the direction he is facing. When active, reduces movement speed and re-directs 70% of the attack projectiles aimed at allies towards himself.

Official notes:
- Redirect only works if the projectile targets are in a cone behind Mars or within 100 range of him.
- Break disables the front and side damage reduction.

Wiki notes:
- Applies generic incoming damage reduction on Mars. Stacks additively with other sources of generic incoming damage manipulation.
-   Bulwark's damage reduction follows same targeting rules as damage block does, reacting mainly on attack damage from any units.
-   It also reacts on certain abilities that react on damage block and is bypassed by certain instant attacks sources.
- Checks the damage source's current position and Mars' facing angle when the attack connects, not when the attack is released.
- Bulwark damage reduction occurs after damage block.
-   Although both Bulwark and damage block use the same visuals when showing how much damage was blocked, the damage reduced is independent of each other.
- Plays a visual effect and a sound whenever damage is blocked. The default hit sound does not play.
-   When blocking hero damage from the front, a bigger visual effect and the default sound are played.
-   When blocking hero damage from the sides, or creep damage from the front, a smaller visual effect and a smaller sound are played.
-   When blocking creep damage from the sides, no effects or sounds are played.
- While , Mars is disarmed and Bulwark applies a self movement speed slow and a 100% turn rate slow, effectively locking his facing direction.
-   He can still cast abilities and items and move normally, but he no longer requires facing the target to do so.
-   Automatically when Spear of Mars is cast.
-   The redirect happens immediately upon projectile launch. Instead of targeting the intended attack target, it targets Mars instead.
-   Does not redirect projectiles when Mars turns invulnerable, hidden and ethereal.
-   However, they do not attack enemies within 150 range of Mars.
- Mars Soldiers are invulnerable, phased and have unobstructed pathing.
-   Although invulnerable, they are considered as units, and can still interact with the following abilities/mechanics: Hookshot, Shadow Wave damage/heal count, blocking neutral creeps from spawning, etc.
-   Soldiers provides 800 ground vision upon .
- Plays a different ability sound effect while .
- [Scepter] Although the soldiers are performing the instant attacks, the damage is sourced to Mars.
-   Grants unique flat bonus attack damage upon the soldiers' attack interval.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike.
-   For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
- Instant attacks are not performed when Mars is stunned, disarmed, cycloned, slept, feared or while prevented from acting. Other disables do not disable the instant attacks.
-   Acquiring Aghanim's Scepter while Bulwark is toggled does not update the current instance.
-   Fully affect enemy Couriers.
-   The knockback distance and speed have a dynamic range based on the distance between the soldier and the affected target.
-   Does not disable affected units, so they still can cast abilities, attack, and turn during the knockback.
-     Does not interrupt channeling abilities of the affected target.
-   Can knock units back over impassable terrain.
-     Destroys trees within 100 radius of the affected units come in contact with upon landing.
- The soldiers' attacks first apply the damage, the knockback, then the movement speed slow.

## Dauntless (`mars_dauntless`)

Mars gets more HP Regen the more he is outnumbered by enemy heroes in 700 radius.

## Arena Of Blood (`mars_arena_of_blood`)

After a short formation time, Mars summons an arena lined with the undead warriors of the Ash Legion, who block enemy attacks and movement. Enemy heroes near the inside edge of the arena will be attacked by spears, dealing damage and knocking them back.

Wiki notes:
-   If not killed by the damage, the enemy is knocked back towards the arena center.
-   Units are not disabled during the knockback. They can still turn, attack, cast abilities, and use items. Does not interrupt the affected enemy's channeling abilities.
-   Hero(es) impaled by Spear of Mars are stunned and not knocked back.
-   Destroys trees within 100 radius that enemies come in contact with during the knockback.
- Arena kockback has a higher priority on most Forced Movement sources, causing it can override almost all position changing effects except Pulverize.
- Stops enemies without flying movement by slowing them with a movement speed slow aura. The aura has a radius of 750 and is centered on the field.
-   This means units with flying movement can enter and leave the arena freely at any time.
-   This effectively causes enemy units touching the walls to come to halt.
-   The slow is only present when facing toward the walls. Units at the walls facing away from it are not slowed.
-   Since the slow is fluctuating a lot, it is not displayed in the HUD.
- Besides preventing enemies from walking in or out of the area, the following movement abilities are unable to pass the walls either:
-   Skewer, Sun Ray Movement, God's Rebuke, Force Staff and Hurricane Pike.
-   Other horizontal movement sources can move units through the walls freely.
-   However, the knockback from inside the arena still triggers and can cancel forced movement.
-   This includes all attack-based projectiles, including those coming from instant attacks.
-   However, it does not block spell-based projectiles (e.g. Death Ward).
-   These blocked projectiles count as completely negated so that no on-attack effects can trigger (e.g. Retaliate).
-   This means ranged enemies outside the arena cannot attack units inside of it and vice versa.
-   Melee units can attack freely, if they have enough attack range. Projectiles from abilities are completely unaffected as well.
-   Neither affects buildings nor wards, and neither invulnerable nor hidden units.
-   The health regeneration bonus fully affect Couriers.
- Despite being Zeus' son, Mars is named after the Roman god of war, instead of the Greek equivalent, Ares, who is the son of the Greek god Zeus.
-   However, lines from Mars <sm2>vo_mars_mars_ally 132.mp3</sm2> "I don't answer to that name anymore, you old fool." and Zeus themselves <sm2>vo_zuus_zeus_mars_ally_02.mp3</sm2> "Change your name all you want, you can't fool me." hint that Mars has changed his previous name of Ares, possibly to avoid association with his father.
-   He also refers to himself as "Mars Ultor". In real life, this is the same name given to the Roman god Mars by the emperor Caesar Augustus when he created a cult of the same name. Mars Ultor means "Mars the Avenger" in Latin.
-   Mars' Immortal Off-hand item, , references elements from the Greek Myth as well, namely Perseus and Medusa. Perseus (who is another one of the Greek god Zeus' sons) uses a polished shield to act as a mirror to approach and behead the sleeping Medusa without looking directly at her eyes, thereby avoiding her infamous stone gaze. Perseus also used Medusa's head as a weapon to turn King Atlas into stone.
- Mars carries a Greek-style Boeotian shield, but its decorative thunderbolts are more common on Roman shields.
- <sm2>weapons_hero_mars_enc_arena_of_blood.mp3</sm2> Arena Of Blood's sound comes from the [https://www.youtube.com/watch?v=Jmk5frp6-3Q&t=257 "Mars"] movement of Gustav Holst's musical suite, "The Planets". Mars also <sm2>vo_mars_mars_song_01.mp3</sm2> hums the music when ordered to move or after killing an enemy in the Arena of Blood.
- Mars' response on pinning an enemy against the walls of Arena of Blood <sm2>vo_mars_mars_ability1_16.mp3</sm2> "Are you not entertained?!" is a reference to a scene from the film [https://www.youtube.com/watch?v=YbBiXPVKuTA&t=1m25s "Gladiator"].
- <sm2>vo_mars_mars_death_20.mp3</sm2> "What is this madness?!" and Dota Plus chat wheel line <sm2>vo_mars_mars_wheel_all_11.mp3</sm2> "THIS IS DOOOOTAAAAA!" are references to the famous "THIS IS SPARTA!" scene from the film [https://www.youtube.com/watch?v=cAacE5ukzrs&t=176 "300"]
- <sm2>vo_mars_mars_attack_21.mp3</sm2> "Mars the Impaler!")is a reference to [https://en.wikipedia.org/wiki/Vlad_the_Impaler Vlad the Impaler], the Wallachian Voivode who was the inspiration behind [https://en.wikipedia.org/wiki/Bram_Stoker Bram Stoker]'s [https://en.wikipedia.org/wiki/Dracula Count Dracula].
- Mars' rare Arena of Blood cast response <sm2>vo_mars_mars_ability4_10.mp3</sm2> "WITNESS MEEEE!" is a reference to a War Boy's suicide attack using grenade-tipped spears from the film [https://www.youtube.com/watch?v=AS2Oliv7p3w "Mad Max: Fury Road"].
- Files related to Mars were leaked on January 03, 2018, but were deleted later that day. The leaked abilities were called "Spear Wall/Spear" and "Phalanx/Phalanx Cancel".
- God's Rebuke's slow debuff does not have its own particle system and uses the particle effects of Thunder Clap's slow debuff instead.
- [https://www.youtube.com/watch?v=3450S8MfemE Trailer]
- [http://www.dota2.com/mars Introduction]
- [http://blog.dota2.com/2019/03/new-hero-mars/ Blog post]
