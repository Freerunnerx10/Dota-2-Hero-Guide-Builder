# Lich

Wiki page last edited 2024-10-31.

## Frost Blast (`lich_frost_nova`)

Blasts the target enemy unit with damaging frost, dealing area damage and slowing movement and attack rates for 4 seconds.  The primary target receives both base and area damage.

Wiki notes:
-   The damage is not summed up into a single instance, meaning the primary target takes two damage instances.
- Frost Blast first applies the area damage, the debuff, then the base damage.
- [Scepter] While channeling Sinister Gaze, Frost Blast has an instant cast time and does not require facing the target to cast.

## Frost Shield (`lich_frost_shield`)

Applies a magical frost shield around the target, reducing damage from attacks against it. While the shield is active, ice magic will affect nearby enemy units every 1 seconds, dealing minor damage and slowing them.

Official notes:
- Spell-immune enemies are not affected by the damage or slow.
- Frost Shield can be cast on buildings.

Wiki notes:
-   automatically targets self.
- Applies generic incoming damage reduction on the affected target. Stacks additively with other sources of generic incoming damage manipulation.
-   Affects only hero-based attack damage, including instant attack sources, regardless of damage type, the affected target recieves.
-   Treats attack damage from clones, illusions and the Spirit Bear as heroes, from buildings and other creep-heroes as creeps.
-   Does not reduce the following damage sources:
-     Spell damage.
-     Damage flagged as HP removal.
-     All Cleave sources.
- The pulses first apply their damage, then the movement speed slow debuff.
- Frost Shield does not hit invisible units or units in the Fog of War.
- Successive casts on the same target do not stack but refresh the duration, and reset the pulse interval.
- [Scepter] While channeling Sinister Gaze, Frost Shield has an instant cast time, does not require facing the target to cast and can be cast on untargetable allies.
-   However, it does not update the currently active instance of Frost Shield.
-   The health regeneration bonus applied fully heals ward-type units that require a fixed amount of hero attacks to destroy.
-     Other aspects of the ability fully affects the Phoenix Sun, but the health regeneration bonus is not applied despite visually regenerating health.

## Sinister Gaze (`lich_sinister_gaze`)

CHANNELED - Hypnotizes an enemy unit, causing it to move towards a point between the two of you and drains a percentage of its current mana.

Wiki notes:
-   Does not provide any form of other visions over the target(s).
- Certain status effects on the affected target that might cancel other channeling abilities do not cancel Sinister Gaze. This includes the following status effects:
-   The target turning invisible, invulnerable or hidden.
-   The target being affected by the Fog of War.
-   The target being dispelled in any way.
- In short, Sinister Gaze can only be canceled if Lich's channeling is interrupted.
- Applies the following effects on the affected target(s) while Sinister Gaze is channeling:
-   Grants the affected target unobstructed movement and does not destroy trees while moving.
-     The set movement speed does not adapt even if target is moved or teleported.
-   The mana gained is based on how much the target actually lose on each interval, enemy targets with higher current mana will restore more mana than using the ability on a target with lesser current mana. If they have no mana left, no mana is gained either.
-   However, if Lich is at full mana, the target still continues to lose mana.
-   Treats illusions, creep-heroes and ancient creeps as heroes.
- Destroys trees within a 200 radius around the target at the end of the channeling.
- All aspects of Sinister Gaze are not affected by status resistance sources.
- [Scepter] Sinister Gaze now turns into an area-targeted ability, so that it cannot directly target units anymore.
-   Fully affects untargetable, invisible units and units under Fog of War.
-   The Ability Upgrade now allows Lich to cast his other abilities (e.g. Frost Blast, Frost Shield, Ice Spire and Chain Frost) while channeling Sinister Gaze without interrupting it, as long as the target is within cast range.
-     This means during Sinister Gaze, all of Lich's abilities have an instant cast time and do not require facing the target to cast.
-     Does not apply to item abilities.

## Ice Spire (`lich_ice_spire`)

Creates an Ice Spire at the target spot, slowing enemies around it. Can take 4 hero hits or 8 creep hits and when destroyed it will create a Frost Blast around it.<br><br>Chain Frost can be cast on the Spire and can bounce to the Spire and damage the spire by 1 hero attack if there are no other enemies in range.<br><br>Lich can cast Frost Shield on the Spire. Each Frost Shield tick will heal the spire by 1 hero attack.

Wiki notes:
-   The Frost Blast applied is independent of the ability and does not cost any mana.
-   Frost Blast notes fully apply. If it is not learned, it is not applied.
-   Always heals for the full amount per instance, regardless of how much damage the targets actually take.
-   Treats attacks from clones as heroes, and attacks from creep-heroes and illusions as creeps.
- Chain Frost can bounce on, and be directly targeted on Ice Spires.
-   It may only bounce to the spire if no other valid targets are within its bounce distance.
-   The bounces still fully count toward the bounce limit.
-   Can only bounce on ally Ice Spires, enemy spires are ignored.
-   If multiple spires are within range, it chooses one at random.
-   Can bounce back and forth between multiple spires if no enemies are within range.
- Ice Spire gains its spell immunity through a buff, so it is possible for enemies to check the buff and the remaining duration of the ward.
- [Scepter] While channeling Sinister Gaze, Ice Spire has an instant cast time and does not require facing the target to cast.

## Sacrifice (`lich_death_charge`)

Sacrifice an allied creep to convert its current health into mana for Lich and give Lich its experience bounty.<br><br>Begins the game on cooldown and with no charges.

Official notes:
- Cannot sacrifice ancients or creep-heroes.
- Sacrificed creeps count as denies and can give experience to enemy heroes. Lich's experience bounty and enemy heroes' deny experience are independent.

## Chain Frost (`lich_chain_frost`)

Releases an orb of frost that bounces between nearby enemy units up to 10 times, slowing and damaging each time it hits. Each bounce increases the damage for the subsequent bounces. Chain Frost lingers on its last target if it fails to bounce and can bounce again if new targets become available.

Official notes:
- Chain Frost cannot be disjointed.
- Chain Frost has a movement speed of 850.
- Chain Frost doesn't bounce to Zombies.

Wiki notes:
-   The projectile stops providing vision and stops playing a sound upon hitting non-hero units when bouncing more than 60 times.
- Can bounce on the same unit multiple times, but only when another target was hit between the bounces.
-   Can bounce on invulnerable units only when the projectile is currently airborne.
-   For Undying Zombies and Couriers, Chain Frost can be cast on them, but not bounce on them.
- Does not bounce on hidden and invisible units, and already invulnerable units.
-   However, it can bounce on untargetable units from Shadows and Shadow Realm.
- Chain Frost fully affects Roshan only when the first instance is cast on him.
-   Otherwise, the projectile can bounce on, but neither damages nor applies its debuff.
- Chain Frost first applies the debuff, then the damage.
- Leveling up the ability immediately updates all currently active Chain Frost projectiles.
- [Scepter] While channeling Sinister Gaze, Chain Frost has an instant cast time and does not require facing the target to cast.
-   The search range can be increased by cast range bonuses.
-   The passive cast on death does not trigger the ability cooldown and work while on cooldown, and does not cost mana. It is also displayed on the HUD as a buff.
-   They do not proc on-cast effects either.
-   Does not trigger with Reincarnation sources.
- Lich's voice actor, Gary Schwartz also voiced the Heavy and Demoman classes in "Team Fortress 2", another title by Valve.
-   Lich's line upon casting Sacrifice, <sm2>vo_lich_lich_ability_ritual 14.mp3</sm2> "Om nom nom!" refers to a line spoken by the Heavy which he uses upon consuming the [http://wiki.teamfortress.com/wiki/Sandvich Sandvich Edible Device].
- In the first iteration of Invoker's abilities (Pre 6.18), when the order of his three orbs determines the Invoked ability, Frost Nova was one of his abilities and functioned almost identically as the current Frost Blast, and was mapped to .
-   Crystal Maiden also had the same Frost Nova ability with small differences in numbers.
- Lich is almost entirely based on a Warcraft III hero. His title and name, "Lich, Kel'Thuzad" and all of his basic abilities except the ultimate are the same as the original Warcraft 3 hero,<ref>[http://classic.battle.net/war3/undead/units/lich.shtml The Warcraft 3 hero on which Lich is almost entirely based on.]</ref> although entirely rebalanced around Dota.
-   In his transition to Dota 2, he kept his title (Lich), but his name got changed due to copyright reasons since Kel'Thuzad is a notable character from the Warcraft universe.<ref>[http://www.wowpedia.org/Kel'Thuzad Kel'Thuzad]</ref>
-   Lich's response <sm2>vo_lich_lich_move_14.mp3</sm2> "Dead man drifting." is a reference to the line <sm2>Warcraft_3_Lich_response_reference.wav</sm2> "Dead man walking." spoken by the Warcraft 3 hero.<ref>[http://www.wowwiki.com/Quotes_of_Warcraft_III/Undead_Scourge#Lich Warcraft 3 Lich quotes]</ref>
- Anatomically, Lich's cranium has no visible sutures, another proof of his age.
- <sm2>vo_lich_lich_respawn_13.mp3</sm2> "Frost bitten, twice shy" is a reference to Great White albums: Once Bitten... and ...Twice Shy and also to the English idiom.
- <sm2>vo_lich_lich_rare_01.mp3</sm2> "And so the dead will bury the dead" is a reference from Bible (Luke 9:59-60), where Jesus said, "Let the dead bury the dead," in response to a disciple who wanted to bury his father before committing himself to the Lord.
