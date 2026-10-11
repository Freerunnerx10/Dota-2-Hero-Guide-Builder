# Primal Beast

Wiki page last edited 2024-11-21.

## Onslaught (`primal_beast_onslaught`)

Primal Beast charges up and then runs in the chosen direction, knocking back enemies and allies alike. Enemy units are damaged and stunned on impact. The longer the charge duration, the farther Primal Beast's momentum will carry him.   Can be cancelled at any time with the Stop command.

Wiki notes:
-   Primal Beast does not need to turn in order to cast targeted abilities or items.
-   Can charge through impassable terrain.
- During the wind-up, Onslaught is canceled in the following conditions:
-   Either by stun, hex, sleep, fear, taunt sources, or is affected by other forced movement sources.
-   When Primal Beast turns invulnerable or hidden, or upon death.
-   Silence does not cancel the wind-up, but prevents using the Begin Onslaught sub-ability to start the charge early.
-   However, the charge can still be started early with the previously mentioned orders.
- Stun, taunt and hex sources do not cancel the charge but prevent Primal Beast from changing directions.
-   Additionally, stun pauses Onslaught's charge, and Primal Beast continues charging once the stun duration expires.
- While charging, Onslaught can be canceled in the following conditions:
-   When Primal Beast is given any targeted order that interrupts channeling abilities, including Hold () and Stop () commands.
-   If Primal Beast gets slept, feared, or is affected by other forced movement sources.
-   When channeling Teleport.
- The max charge distance cannot be increased with cast range bonuses.
- For better readability, the turn rate is given as degrees per second, instead of radians per 0.03 seconds.
-   Allies are only knocked back. Does not interrupt allied channeling abilities.
- Onslaught first applies the damage, then the knockback, and then the stun.
- The damage is applied as spell damage, it is affected by spell damage amplification and works with spell lifesteal.
- Destroys trees within 100 radius around Primal Beast while charging, and around units during the knockback.

## Trample (`primal_beast_trample`)

Primal Beast stomps over everything. For every 140 units traveled, all enemies around the Beast receive damage. Deals base damage plus a multiplier of Primal Beast's attack damage. Primal Beast is disarmed for the duration of the ability.

Wiki notes:
- Primal Beast is disarmed for the duration.
-   Stacks multiplicatively with other sources of magic resistance.
- Immediately stomps once upon cast, without requiring to move.
-   This only happens upon receiving the buff, refreshing the buff does not cause another immediate stomp.
-   This includes forced movement sources and teleporting effects, including Blink-based abilities as well.
-     Does not release pulses upon being moved by Force Staff and Hurricane Pike.
-   For how many stomps per second Primal Beast can perform at varying movement speed values, please refer to the chart below.
- Does not perform instant attacks. Trample deals regular spell damage within the area.
-   This means they do not trigger any attack modifier or on-hit effects, and ignore evasion.
-   Only flat bonus attack damage sources from Primal Beast can increase the damage dealt.
-     Other attack damage bonus sources (e.g. Sidekick or percentages bonuses) are not considered.
-     The attack damage as damage value is not capped at 0 attack damage, meaning if Primal Beast has negative attack damage, Trample deals 0 damage per stomp.
-   This means it is affected by outgoing spell damage amplification and can spell lifesteal.
- Destroys trees around Primal Beast while active.
- [Talent] Sets Primal Beast's current movement speed as its base movement speed for the buff duration.
-   Fully overrides any flat or percentage-based movement speed reductions on Primal Beast, from items and abilities alike.
-   Does not work against roots sources, trapping barriers and other set movement speed effects.

## Uproar (`primal_beast_uproar`)

The Beast's temper causes every instance of 50 hero damage or more to grant a stack of Uproar.    When activated, Primal Beast releases a roar that slows surrounding enemies and grants the Beast additional attack damage and armor for 7 seconds based on his current stacks of Uproar.

Official notes:
- Primal Beast cannot gain Uproar stacks from self damage.
- Break disables the gaining of new stacks.

Wiki notes:
-   Counts player-based damage values of all 3 damage types between 20 – 2000 that is dealt to Primal Beast.
-   The damage counter does not count damage flagged as HP Removal (e.g. Dispersion).
-   Gaining a new stack refreshes the duration of already existing stacks.
-   Does not gain any stacks while on cooldown.
-   Treats Roshan-based damage as creep-based damage.
- The passive buff is always present but is hidden when having no stacks.
-   A number on the icon shows how many stacks Primal Beast currently has.
- Uproar cannot be cast while having no stacks.
-   Uproar does not interrupt Primal Beast's channeling abilities upon cast.
-   This cooldown is not affected by any cooldown reduction and cooldown reset sources, however, it is affected by Time Dilation.
-   Although the buff upon cast is dispellable, doing so does not affect the cooldown.
-   For how much attack damage and armor Primal Beast gains and enemies are slowed per stack, please refer to the chart below.
- The slow debuff on enemies has a number visible on it, showing them how many stacks Primal Beast had upon cast.
-   However, the buff on Primal Beast does not have a number on it.
-   The distance between the damaging lines is always even, and is centered on and follows Primal Beast for the full duration. Lines are also created upon Primal Beast's death location.
-   The newly splintered lines use the same travel distance and travel speed and do not further splinter.
-   Each damaging line cannot hit the same unit more than once per cast upon expanding.
-     Splintered lines are considered as new lines, and reapplies the damage if the unit is hit by the newly splintered lines, following the same notes as above.
-   The lines first deal damage, then apply Break on the affected unit.

## Rock Throw (`primal_beast_rock_throw`)

Primal Beast throws a rock at the target location that stuns and damages enemies. The rock cannot be thrown within a minimum range of Primal Beast. After landing, the rock splits into 3 additional fragments that land behind the initial target location.<br><br> Rock Throw increases stacks of Uproar for each hero hit.

Wiki notes:
- Upon selecting the ability, a red circle appears around Primal Beast, indicating the minimum distance.
-   The min distance is not affected by cast range bonuses.
- The initial impact radius and fragment impact radius indicator can only be seen by allies.
-   Treat clones, illusions and creep-heroes as heroes.
-   As long as Rock Throw hit heroes stun actually, Primal Beast will gain stack regardless the distance, damage value.
-     Therefore, debuff immunity enemies will grant stack, but invlunerable enemies can not.
- Rock Throw first applies the damage, the debuff, then the self Uproar buff.
- Rock Throw deals regular spell damage, it is affected by spell damage amplification and works with spell lifesteal.

## Begin Onslaught (`primal_beast_onslaught_release`)

Begins the rush to the specified location.

Wiki notes:
- For better readability, the turn rate is given as degrees per second, instead of radians per 0.03 seconds.
- The sub-ability can be used while Primal Beast is disabled, or while being affected by forced movement sources.
-   However, it cannot be used while being affected by silence and hex sources, or when prevented from acting.
-   Primal Beast is unable to this ability.
- The direction can be changed with a move order ( or ).
-   A line indicator with a width of is cast in front of Primal Beast while winding up, showing the path Primal Beast will take.
-   The line's length extends the longer Onslaught is wound up, indicating the charge distance based on the wind-up time.
-   The indicator is visible to the player only. Neither allies nor enemies can see it.
- During the wind-up, if Primal Beast is given any order that cancels channeling abilities, the wind-up ends and the charge begins.
-   This means non-targeted abilities that do not interrupt channeling (e.g. Shadow Walk) do not end the wind-up.
-   If ended by a targeted order, the order may get executed while charging if the target comes within range, considering no other orders are given while charging.

## Pulverize (`primal_beast_pulverize`)

CHANNELED - Primal Beast channels his rage, grabbing the target enemy and slamming them into the ground repeatedly, damaging and mini-stunning any enemies caught in the AoE. Each consecutive hit deals bonus damage. Lasts 2.3 seconds.

Wiki notes:
- Fully disables the target as long as it is channeled.
- Exposes the target, revealing their model through the Fog of War for its duration. Does not provide True Sight over them.
-   Does not teleport Roshan upon cast, but teleports him once the channeling stops in any way.
-   Can deal up to the following damage per slam (before reductions) to the target and enemies within the radius:
- Pulverize first applies the damage, then the stun.
- Pulverize is not affected by status resistance sources.
- During Pulverize, the target cannot be affected by any forced movement sources.
- Pulverize ends immediately if the target gets teleported or is affected by fear, or when Primal Beast is being moved more than 200 distance.
-   It also ends if Pounce or Soulbind expire on the target during Pulverize.
- When cast on Roshan, Primal Beast does not slam him into the ground but instead throws punches at him.
-   This animation difference only has cosmetic purposes, the ability still applies all its effects normally.
- Uses a different and louder sound effect when cast on heroes.
- The Primal Beast first debuted in Aghanim's Labyrinth: The Continuum Conundrum as the event's final boss, appearing several months before he was released as a playable hero.
- An easter egg was added before the hero release, where at the game start, all heroes were stunned followed by a Roar.
- The Primal Beast is likely based on early concepts of a unreleased hero "Wyvern Outrider" developed during the DotA era.
- The Primal Beast wears three skulls on the "barding" that he wears as a sign of his previous imprisonment, possibly as trophies.
-   Connected to one of his back-plates is the skull of what appears to be a Slithereen, Slardar's race.
-   Shackled to his left leg is the skull of what appears to be a rhino's resembling that of Frull's, the Shopkeeper's trusty beast of burden. Often mistaken for ' skull, the longer skull and the hole in its horn where her ring is supposed to be is proof that this is indeed Frull's skull, two features that Magnus lacks.
-   On his right shoulder is another rhino-like skull. This one may or may not be a Magnoceroi skull.
- Hoodwink's response upon buying Gleipnir, <sm2>Vo_hoodwink_hoodwink_item_113.mp3</sm2> "Wait, if the Gleipnir's here. Then he's... I gotta go." is a reference to Primal Beast who she had chained up with it.
-   This in return may be a reference to the item being based on the Gleipnir artifact from Norse mythology that leashed the demon wolf Fenrir to prevent him from starting Ragnarok.
