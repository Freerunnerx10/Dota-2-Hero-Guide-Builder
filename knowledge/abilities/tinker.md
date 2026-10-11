# Tinker

Wiki page last edited 2026-09-01.

## Laser (`tinker_laser`)

Fires an intense energy beam, damaging and blinding the target. Blinded targets miss all physical attacks.

Wiki notes:
- The area damage only hits visible enemies. Does not hit invisible and enemies inside the Fog of War.
-   [Scepter] With enough valid targets, it is possible for Laser to apply its ability effects in different orders.
- Multiple instances of the debuff do not stack.
- Blind uses pseudo-random distribution.
-   Stacks additively with other blind sources up to 100% and multiplicatively with evasion sources.
-   The blind duration treats creep-heroes as creeps.
-   Laser has no bounce delay, so all targets are hit at the same time.
-   Can only bounce to heroes, clones, creep-heroes and illusions.
-   If the primary target is a non-hero unit, it still bounces to valid targets within the search radius.
-   Does not bounce on invisible or enemies inside in the Fog of War.
-   The bounced laser deals its area damage as well.
-   Treats the Spirit Bear as a hero. Treats other creep-heroes and Roshan as creeps.
-   The lower the target's current health is, the less current health they lose through the reduction, while the maximum health reduction stays constant.
-   Upon losing the debuff, the target's model size and max health are reverted, while their current health stays the same.
-   Both the health and the model size reduction are applied by the same modifier as the blind debuff, and multiple instances of the debuff now stack.

## March of the Machines (`tinker_march_of_the_machines`)

Enlists an army of robotic minions to destroy enemy units in an area around Tinker.

Official notes:
- Robots spawn at a rate of 24 per second.

## Warp Flare (`tinker_warp_grenade`)

Throws a flare towards an enemy, dealing damage, teleporting them away, rooting them and reducing their Cast and Attack Range for 2 seconds.<br><br>The target is teleported further the closer they are to Tinker.

Official notes:
- Max teleportation distance is 60% of Warp Flare's cast range, which decreases down to 0 at max cast range.

Wiki notes:
- Warp Flare first applies the debuff, the damage, then the teleport.
- Warp Flare teleports the target away from Tinker upon projectile hit.
-   Neither interrupts the affected target's channeling abilities nor changes the target's facing angle.
- Stacks additively with other sources of percentage-based cast range reductions, and is calculated after all flat cast range bonuses.
-   Does not reduce any ability's cast range beyond the minimum cast range.
- Percentage-based attack range reduction is calculated after all flat attack range bonuses.

## Keen Conveyance (`tinker_keen_teleport`)

CHANNELED - Teleport to a target friendly structure. Level 2 allows teleporting to friendly units and Level 3 to friendly heroes.

Wiki notes:
- the ability while being at least 1500 range away from the team's fountain, automatically targets the fountain.
- When ground-targeted, it automatically searches for the closest valid target for Tinker to teleport to.
-   At Level 1, Keen Conveyance can only target buildings. Level 2 can target non-hero units as well, and level 3 can target allied heroes as well.
-   Treats the Spirit Bear as a hero. Treats other creep-heroes as creeps.
-   Cannot directly target buildings. Instead, it uses the minimum teleport distance.
- Disjoints projectiles upon teleporting.
- During the channeling, the teleport destination is marked with a visual effect in the same color as the player, and a sound is played.
-   The sound and visual effects are visible and audible to everyone.
-   The visual effect is also visible while teleporting to invisible allies.
- Also marks the point on the minimap for allies. The mark is in the player's color and lasts as long as the channeling does.
- The targeted unit's priority is lowered, meaning it is attacked as the last auto-attack target by other units.
- When the targeted unit dies or changes ownership (e.g. Enchant) during the channeling, the teleport gets canceled, wasting the cooldown and mana cost.
-   Since buildings are not directly targeted, the destruction of the building or loss of Outposts does not cancel the teleport.

## Rearm (`tinker_rearm`)

CHANNELED - Resets the cooldown on Tinker's abilities.

Wiki notes:
- The following items' cooldowns are not reset by Rearm:
-   Aeon Disk, Arcane Boots, Black King Bar, Hand of Midas, Helm of the Dominator, Helm of the Overlord, Linken's Sphere, Meteor Hammer, Pipe of Insight, Refresher Orb, Refresher Shard and Neutral Items.
-   Visually resets the cooldown of Tranquil Boots, but does not skip the broken state.
-   Does not reset charges on charge-based items (e.g. Drum of Endurance).
-   Does not reset the damage mute cooldown of Blink Dagger-based items.
-   Items in the stash, in other units' inventories (e.g. Courier) or dropped items are unaffected.
-   Allied items in his inventory or backpack do not have their cooldowns reset.
- Can rearm Crimson Guard and Mekansm, but does not reset their stack restriction timer.
-   The same rule applies when rearming Mend, however, the ability still restores mana.
- Rearm's sound gets shorter with each level to match the decreasing channel time.
- The Rearm modifier is only for informational purposes.
- The Tinker's voice actor, Harry "Hal" Robins, also voiced Dr. Isaac Kleiner in Half-Life 2 and the scientists of Black Mesa in Half-Life. Many of Tinker's voice lines reference characters and events from the Half-Life universe. In addition, the name "Violet Plateau" is quite similar to "Black Mesa", and the events described in Tinker's backstory are remarkably similar to the events of Half-Life.
-   Tinker's responses upon killing Broodmother's Spiderlings <sm2>vo_tinker_tink_rare_07.mp3</sm2> "Lamarr, is that you?" and <sm2>vo_tinker_tink_rare_08.mp3</sm2> "Lamarr?!" are a reference to Dr. Kleiner's "debeaked" pet headcrab, Hedy Lamarr.
-   Many of Tinker's lines while using Rearm come directly from Half-Life 2 including <sm2>vo_tinker_tink_ability_rearm 09.mp3</sm2> "The massless field flux should self-limit" and <sm2>vo_tinker_tink_ability_rearm_10.mp3</sm2> "I've clamped the manifold parameters to… CY base and LG orbifold… Hilbert inclusive".
-   <sm2>vo_tinker_tink_death_04.mp3</sm2> "It's probably not a problem, probably" is also a reference to Dr. Kleiner, who says it in the beginning of Half Life's second chapter right before the equipment he and his team are working on suffers a catastrophical malfunction and causes the alien invasion of Black Mesa.
-   <sm2>vo_tinker_tink_rare_02.mp3</sm2> "With my brains and your brawn, we'll make an excellent team" is also a quote from Dr. Kleiner.
- The Tinker's alternate/fun name in DotA was "X!!", the name of a professional DotA player.
- <sm2>vo_tinker_tink_respawn_08.mp3</sm2> "I tink! Therefore I am!" is a reference to the philosophical statement "I think, therefore I am." proposed by René Descartes. Its original Latin words are "Cogito ergo sum."
- <sm2>vo_tinker_tink_death_10.mp3</sm2> "Tinker, failure…Soldier…Fie…" is a reference to the 1974 spy novel Tinker, Tailor, Soldier, Spy by British author John le Carré about George Smiley (who was played by [http://www.imdb.com/name/nm0000198/ Gary Oldman] in the 2011 film adaptation).
- <sm2>vo_tinker_tink_death_08.mp3</sm2> "The machine, stops." is a reference to the short story of the same name by E.M. Forster.
- "Blinded you, with Science!" is a reference to the song She Blinded Me with Science by Thomas Dolby.

## Eureka! (`tinker_eureka`)

Tinker gains 1% item cooldown reduction per 3 Intelligence, up to a maximum of 60%.
