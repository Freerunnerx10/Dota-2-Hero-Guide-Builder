# Dark Seer

Wiki page last edited 2026-05-05.

## Vacuum (`dark_seer_vacuum`)

Dark Seer creates a vacuum over the target area that sucks in enemy units, disrupting them and dealing damage.

Official notes:
- This ability interrupts channeling.
- Pulls units over 0.3/0.4/0.5/0.6 seconds before dealing damage.
- Trees near the center of the vacuum will be destroyed.

Wiki notes:
-   Affected units are fully disabled during the pull.
-   Grants affected enemy units phased and unobstructed movement during the pull duration and can pull units over impassable terrain.
- Fully affects invisible units.
- Does not affect ancient creeps.
- Does not affect hidden units and specifically units affected by Eul's Scepter of Divinity's Cyclone.
- Vacuum removes the invulnerability buff of certain non-hidden invulnerable sources, then fully affects the units. This affects the following sources:
-   Any other Cyclone source, regardless of faction.
-   Activate Fire Remnant, Time Walk, Reverse Time Walk, Waveform and Ball Lightning.
- For Nightmare and Song of the Siren, Vacuum pulls the affected units but does not removes the invulnerability. If the pull ends during the invulnerability, it does not deal damage.
- The damage is applied upon losing the debuff, dispelling the debuff causes the damage to be applied earlier.
- Destroys trees within 150 radius at the targeted point upon cast.

## Ion Shell (`dark_seer_ion_shell`)

Surrounds the target unit with a bristling shield that damages enemy units in an area around it.

Official notes:
- Deals small amounts of damage in 0.2 second intervals.
- Doesn't damage the target it is cast on.
- If cast on a unit that already has Ion Shell, the new Shell replaces the old one.

Wiki notes:
-   The damage affects invisible enemies within the radius, However, the visual effects do not appear.
-   Cannot be cast on Couriers.
-   automatically targets self.
-   Cannot be cast on allies who have from Dark Seer.
- Successive casts on the same unit do not stack, but refresh the duration and update the damage to the current level instead.
-   When two opposing heroes cast it on the same target, the modifier updates and start damaging the enemies of the latest caster.
-   However, the status does not update. Whether it is treated as a buff or debuff is determined upon the first cast, and is not updated on a refresh.
- Leveling up the ability does not update the current active instances.
- [Talent] Ion Shell talents do not instantly update the current active instances.
-     The health increasing talent fully affects the Spirit Bear, but not other creep-heroes.

## Surge (`dark_seer_surge`)

Charges a target friendly unit with power, giving it a brief burst of phased movement speed. Allows the unit to reach maximum movement speed and cannot be slowed.

Official notes:
- Units with Surge cannot be slowed unless the Surge effect is removed.

Wiki notes:
- Grants affected allies phase and haste movement, meaning they cannot be slowed below the hasted value.
-   Fully affects Couriers.
- [Shard] Upon acquiring the Ability Upgrade, it has disabled by default.
-   When the Surged target dies, the already existing trail on the ground still stays for the remaining duration.
-   Acquiring Aghanim's Shard does not update the current active instance.
-   now centers the radius around Dark Seer.

## Normal Punch (`dark_seer_normal_punch`)

Passive ability. Causes Dark Seer's next attack on a hero to have True Strike, knock a replica out of the victim, damaging and stunning them based on how far Dark Seer has moved in the past 3 seconds. Max power is reached after 1100 distance moved.

Wiki notes:
- Grants Dark Seer's next attack True Strike when not on cooldown. The cooldown triggers upon successfully landing an attack on an enemy.
- The bonus damage is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- Teleporting effects (e.g. Blink) may only add up to 600 range to the distance counter, no matter how big the actual teleported distance was.
-   Does not consider upward movement distances.
-   The distance counter never resets, so it is possible to perform multiple full power punches in a row, with cooldown resetting sources.
- Normal Punch first applies the stun, the spell damage, the knockback, then the attack damage.
- If Wall of Replica is not learned, the illusion deals 80% damage by default.
-   The illusion can be controlled normally and is initially ordered to attack the punched target.
-   Successive punches can create multiple illusions.
-   The illusion has a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- Treats clones, illusions and the Spirit Bear as heroes, and creep-heroes as creeps.
- Destroys trees within 100 radius enemies come in contact with during the knockback.
- The punch particle and sound effects upgrade when the distance counter is at 300, and upgrade again when at 900.
- Cos The is responsible for the ability effects upon knocking back an enemy unit.
-   It is only for cosmetic purposes and has no impact on gameplay.

## Quick Wit (`dark_seer_aggrandize`)

Dark Seer gains 1 Attack Speed from each point of Intelligence. When Dark Seer levels up, he restores a percentage of his max health and mana.

## Wall of Replica (`dark_seer_wall_of_replica`)

Raises a wall of warping light that slows, damages, and creates replicas of any enemy hero who crosses it. Enemy replicas serve at the Dark Seer's will. Replicas last until they are destroyed, or until the wall's duration ends.

Official notes:
- Doesn't create illusions from other illusions.
- There cannot be more than one illusion per player per wall.

Wiki notes:
- A wall can only create one illusion per player. There cannot be more than one illusion per player per wall.
-   This means when there are multiple walls up (with multiple casts), every valid enemy unit affected is still limited to one illusion per wall.
-   For Enchanted illusions, the wall still cannot create another illusion until the previous one dies.
-   When the illusion dies, Wall of Replica creates a new illusion of that hero as soon as it comes in range.
- Wall of Replica may create illusions from the following sources:
-   From real heroes, it does not create illusions of illusions pathing through the wall.
-   From Meepo Clones and the Tempest Double.
-   From the Spirit Bear.
-   From invisible units, but it does not provide vision or True Sight over them.
-   From invulnerable units, but does not apply the movement speed slow on them.
-   From untargetable units.
- Does not create illusions from hidden units, creep-heroes and from Wukong's Command Soldiers.
- Upon spawning, the created illusions are visually distinguishable and are automatically ordered to attack the heroes they are based on.
-   Its duration is based on the remaining Wall of Replica duration from which they originate.
-   They have a static and bounty which does not scale with levels.
- The illusion spawns 108-distance from the affected enemy hero if the target's collision size is , and 72-distance if its collision size is .
-   The created illusion appears either north, east, south, or west from the target.
-   The slow of multiple overlapping walls does not stack.
- Dark Seer's response, "Speed is the heart of battle." is an indirect quote of Chinese military strategist Sun Tzu, who said "Quickness is the essence of war."
- Dark Seer's response, <sm2>vo_dark_seer_dkseer_rare_04.mp3</sm2> "No, I will not calm my beard." is a response to Beastmaster's and Clockwerk's rival hero taunts, both voiced by Sam A. Mowry.
- Dark Seer's Vacuum's lore is based on the military term, center of gravity, which is a concept developed by Carl Von Clausewitz, a Prussian military theorist, in his work On War.
- Normal Punch makes numerous references to the anime "One Punch Man".
-   The name of the ability references the protagonist's move "Consecutive Normal Punches".
-   The particle effects include a giant red fist striking the enemy, which looks like the fists of the protagonist.
-   The particle effect generally has an anime-style theme to it, with the static lines and whirls, the haloes, and the Japanese floating texts, which are the Japanese equivalents of "Pow!".
-   ドゴン (do-go-n), the text upon knocking back an enemy unit, with ド (do) usually representing a really normal soft bang sound like lightly dropping something on a table, and トントン (ton ton) akin to a knocking sound.
-     dogo-, dogon, dogoo- ( ドゴオッ ):
-       Big punch, chop (karate), or kick, big impact; quick punch, impact, or emphasis [do] + hard impact [go].
-       It is also used as a dramatic impact. (SFX: Kapow! Whomp! Wop! Chop!)
- The effect of Normal Punch punching an illusion out of the body may be a reference to the scene in "Doctor Strange"" in which Doctor Strange's "astral form" is getting separated from his physical form.<ref>[https://youtu.be/iRyNUqvP6vg?t=38 Doctor Strange, the scene which Normal Punch may be making a reference to.]</ref>
