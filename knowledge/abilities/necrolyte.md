# Necrophos

Wiki page last edited 2024-11-21.

## Death Pulse (`necrolyte_death_pulse`)

Necrophos releases a wave of death around him, dealing damage to enemy units and healing allied units.

Official notes:
- Death Pulse can't be disjointed.

Wiki notes:
- Affects invisible units and units in Fog of War.
-   Does not affect invulnerable and hidden units.
-   Fully affects allied Couriers.
- Death Pulse heals Necrophos and his allies for the following values while Ghost Shroud is active on each level:

## Ghost Shroud (`necrolyte_ghost_shroud`)

Necrophos slips into the realm that separates the living from the dead. Unable to attack or be attacked, he emits an aura that slows enemies around him. He takes additional magic damage in this form, but his restorative powers are amplified.

Wiki notes:
- Turns Necrophos ethereal, disarming him, rendering him attack immune and granting 100% physical damage resistance.
-   Magic resistance reduction of multiple ethereal sources does not stack, the one with higher value takes priority.
- Stacks multiplicatively with other magic resistance sources.
- Grants the following effects while active:
-   Heal amplification and mana restore amplification for incoming healing and mana restoration received by Necrophos.
-   Self health and mana regen amplification.
-   Stacks diminishingly with restoration manipulation sources of the same type.

## Heartstopper Aura (`necrolyte_heartstopper_aura`)

Necrophos stills the hearts of his opponents, causing nearby enemy units to lose a percentage of their max health over time.

Official notes:
- Damage won't disable items like Blink Dagger.
- Does not affect ancient creeps.

Wiki notes:
- The health loss from Heartstopper Aura is direct HP Removal, so it does not trigger any on-damage effects.
- The damage has the no-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
-   However, its damage can be further increased by magic resistance reduction instead.
-   The status debuff icon on enemies only shows up when the affected unit has vision over Necrophos.
-   However, the floating damage numbers are always visible.
- Grants regeneration stack(s) per last hit or kill credit to Necrophos, including denies.
-   All stacks work fully independently from each other. They do not refresh each other but share a status buff. The number of current stacks is visible on the buff.
- Treats destroying buildings, killing wards, ancient creeps and creep-heroes as creep kills.
-   Does not grant stacks from killing illusions and the Tempest Double.
- For the total health and mana regenerated per level, please refer to the chart below.
-   The value is based on the current total health regeneration values on Necrophos, instead of the actual regeneration health value shown on the HUD. This includes the following sources:
-     Flat and percentage-based health regeneration sources.
-     Health Regeneration Manipulation sources.
-   The ability values immediately update upon acquiring or dropping Aghanim's Scepter.
- Health Freeze applied on Necrophos, and neither healing nor healing over time sources increases the damage per second component.

## Death Seeker (`necrolyte_death_seeker`)

Necrophos turns into a large Death Pulse towards the target unit's position. Once it arrives to the location, the Death Pulse spreads towards nearby enemies and allies.

Official notes:
- Does not trigger spell reflect.

Wiki notes:
-   Can travel over impassable terrain and through trees.
- Upon reaching the targeted unit's location at the time of casting, Death Seeker releases a Death Pulse based on its current level centered around the primary target within radius.
-   The primary affected target releasing the projectiles is also affected by Death Pulse, and the secondary projectiles travel at a speed of .
-   Other Death Pulse notes fully apply.
-   If Death Pulse is not learned, no projectile is released upon cast.
-   If the target is invulnerable or hidden on impact, the Death Pulse is not released.

## Sadist (`necrolyte_sadist`)

Necrophos gains stacking regen for 8 seconds for each unit he kills. Hero kills multiply the effect.

Official notes:
- Break disables the gaining of new stacks.
- Break does not disable the bonuses from existing stacks.

## Reaper's Scythe (`necrolyte_reapers_scythe`)

Stuns the target enemy hero, then deals damage based on how much life it is missing. If Necrophos kills an enemy this way, he'll permanently gain Health and Mana Regen. Any kill under this effect is credited to Necrophos.

Official notes:
- Damage is dealt at the end of the stun.

Wiki notes:
-   The stun duration is unaffected by status resistance.
-   Shares one instance of 0 damage when triggering damage shared sources (e.g. Fatal Bonds).
- Reaper's Scythe has the highest priority in the group of kill credit manipulation effects.
-   All damage dealt to the affected target, including from allies, during the stun duration is sourced to Reaper's Scythe, and credited to Necrophos.
-   This means when combined with other kill credit manipulation effects (e.g. Winter's Curse), the kill credit is still given to Necrophos.
- However, the following conditions do not credit Necrophos with the kill credit:
-   When Spirit Bear is instantly killed due to its owner dying while affected by Reaper's Scythe, without the Return upgrade.
-   When the affected target is brought into Supernova during the stun duration.
-   When the affected target is swallowed by Dismember during the stun duration and is not Ejected when the damage is dealt.
-   When the affected target is affected by a reflected Omnislash or Swiftslash. In the case of Swiftslash, it must still be occuring when the damage is dealt.
-   Forced Kill sources applied to the affected target during the stun duration.
- Grants Necrophos a stack as long as he was credited for the kill.
-   Grants a stack even if the dying hero has Reincarnation, or killing illusions and creep-heroes, but not from the Tempest Double or the Spirit Bear.
-   The number of stacks gained can be seen on the status buff icon. The current health and mana regeneration bonus can be seen in its description.
-   The health and mana regeneration bonuses granted are not retroactive. All stacks retain their values from when it was first acquired.
- <sm2>vo_necrolyte_necr_level_04.mp3</sm2> "My name is Lesion!" probably has to do with the Bible passage Mark (5:9), that reads in the NIV, "Then Jesus asked him, 'What is your name?' 'My name is Legion,' he replied, 'for we are many.'"
- <sm2>vo_necrolyte_necr_ability_reap 03.mp3</sm2> "You reap what you sow." might be from the Bible's passage Galatians (6:7) "Do not be deceived, God cannot be mocked. You reap what you sow."
- <sm2>vo_necrolyte_necr_attack_14.mp3</sm2> "Red Death." may be a reference to the Edgar Allen Poe short story of the same name.
- <sm2>vo_necrolyte_necr_kill_02.mp3</sm2> "Die young and leave a purulent corpse." is a reference to the James Dean quote: "Live fast, die young, leave a good looking corpse."
- <sm2>Vo_necrolyte_necr_respawn_13.mp3</sm2> "Who can't be cured, must be endured." is a reference to Robert Burton's Anatomy of Melancholy; "What cannot be cured must be endured."
- Necrophos's alternate/fun name was "A Phoe Gyi", which means "an old man" in the Burmese language. It also sounds similar to "a fogey", which is an elderly, normally grumpy individual.
- Necrophos's original title in DotA was "Necrophiliac"; his designer altered the name to "Necrolyte" (a portmanteau of "nekros" (νεκρός), the Greek word for corpse, and acolyte, a religious attendant) upon realizing its implied sexual connotation.
-   In the November 21, 2013 Patch, Necrolyte's name was changed to Necrophos, likely to avoid copyright issues with "Blizzard Entertainment". As phos (φῶς) is the Greek word for light, it is a pun on the homonym of "Necrolight" of his former name.
-   In the same update, extra filters were added to Necrophos' voice, along with a 10% higher pitch, to make him sound more distinct from Warlock. However, (most likely) a typo caused his voice to be played at 10% pitch, instead of the desired 110% pitch, causing his voice to be much deeper and slower than intended.
