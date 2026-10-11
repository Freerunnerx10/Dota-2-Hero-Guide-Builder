# Naga Siren

Wiki page last edited 2026-05-05.

## Mirror Image (`naga_siren_mirror_image`)

Creates multiple images of Naga Siren under her control. DISPEL TYPE: Basic Dispel

Official notes:
- Naga Siren is invulnerable for 0.5 seconds when casting, allowing her to dodge stuns and damage.
- Upon casting, most effects are removed from Naga Siren.
- Upon casting, existing Mirror Image illusions are destroyed.

Wiki notes:
-   The reappear locations are based on Naga Siren's position upon cast, with one appearing at the cast location, and the others north, east, south, or west from that point.
-   Though the formation is always the same, Naga Siren and her illusions take a random position in the formation and have all the same facing angle.
-   The illusions have a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- The distance in between each created illusion is 108-distance if the caster's collision size is , and 72-distance if its collision size is .
- Orders the caster to stop after the split time, canceling all queued orders, and orders given during the split time.
-   Also stops all ongoing targeted orders of other units that have been issued before Mirror Image was cast.
- Successive casts replace the illusions from the previous cast, no matter under whose control they are.

## Ensnare (`naga_siren_ensnare`)

Interrupts the target and traps them in place, preventing movement or blinking. Can target units affected by Song of the Siren.

Wiki notes:
- Roots the target, preventing it from moving and casting certain mobility abilities.
-   Provides True Sight over the target.
-   Can be cast on and fully affects any invulnerable unit, not just sleeping units.
-   Fully affects Couriers.
- All illusions owned by Naga Siren within 900 range of the target also cast a fake Ensnare.
-   They play the whole cast animation and release their fake nets at the same time the real net is released.
-   When illusions currently do not have any order and are standing still, they turn to face the target and cast the fake nets.
-   When illusions are moving or attacking, they continue to do so and do not turn to face the target. They still play the cast animation, overriding their move or attack animations.
-   When canceling the cast, the illusions still play the full cast animation, but do not release the fake nets.
-   The fake nets do not interact with anything and do not root.
-   Stacks additively with other sources of percentage-based cast range manipulations, and is calculated after all flat cast range bonuses.

## Rip Tide (`naga_siren_rip_tide`)

Naga Siren and her illusions deal bonus damage to enemies and reduce their armor for 4 seconds every 6 attacks.

Official notes:
- Using Rip Tide doesn't interrupt channeling.

Wiki notes:
-   If the buff is already present, its stack count gets increased instead.
-   Counts attacks against any enemy unit, except buildings.
-   The counter buff has no duration and lasts indefinitely.
- Enemies may only be hit by one instance, even when within range of multiple Rip Tides. Neither the damage nor the debuff stack.
- The damage source of all Rip Tides is the unit that performed the triggering attack, meaning on-damage effects react on the unit that triggered it (e.g. Blade Mail).
- Rip Tide first applies the armor reduction debuff, the Rip Tide damage, then the attack damage.

## Reel In (`naga_siren_reel_in`)

CHANNELED - Naga Siren channels for up to %AbilityChannelTime% seconds, pulling all units affected by Naga's Ensnare in a 1600 range towards her at a speed of 200. Channeling ends when the Ensnared unit is 100 distance away.

Wiki notes:
- Requires an Ensnared target to be cast.
-   There is no limit to how many targets, including enemies and allies alike, can be moved by Reel In, as long as they are affected by the net, they are considered an Ensnared target.
-   While Roshan and ancient creeps (e.g. Couriers) can be Ensnared, Reel In does not consider them to be an Ensnared target.
-   Fully affects invulnerable units.
-   Reel In does not affect the following units:
-     Hidden units, unless it turns hidden while already being moved.
-     Units affected by true sight immunity.
-     Untargetable units.
-     Tree Dance unit, although the ability can be cast on them.
- Upon cast, the Ensnared target is moved towards Naga Siren.
-   The Ensnare target is not disabled during the movement. They can still turn, attack and use items.
-   Reel In only moves the target when it is Ensnared.
-   If the target gets moved or teleported, the speed does not adapt.
- Does not pull the Ensnared target over impassable terrain.
-   Does not pull the affected target when being affected by other disabling forced movement sources.
-   Does not impede the affected target at all and they can still turn, attack, and cast abilities.

## Eelskin (`naga_siren_eelskin`)

Naga Siren has bonus evasion, increased per every other Naga Siren within 900 radius.

## Song of the Siren (`naga_siren_song_of_the_siren`)

All enemies in range of the Naga Siren are put into a magical stasis where they cannot act or be attacked. Using Song of the Siren again will end the duration early.

Official notes:
- Units affected by Song of the Siren are invulnerable and cannot take damage from any source.
- The area of the song follows Naga, so if she moves far enough away from affected units, they will wake up.

Wiki notes:
- Affected units are invulnerable while sleeping.
- Song of the Siren's radius is centered on Naga Siren for the entire duration, so if she moves far enough away from affected units, they wake up.
-   [Shard] Restores health in the form of health regeneration for allies within the same aura radius, despite the tooltip stating otherwise.
-     The health regeneration bonus values are not shown on the HUD.
-     Affects invulnerable, but not hidden allies. Does not affect ally buildings or wards.
- Song of the Siren cannot be interrupted. Only Naga Siren's death or the Song of the Siren End sub-ability can stop it.
-   However, silencing Naga Siren prevents her from manually stopping the song with the sub-ability.
- Fully affect enemy buildings.
- Does not affect Roshan, Couriers, enemy wards or hidden units.
-   Does not affect invulnerable enemy units either, unless their invulnerability is provided by Song of the Siren.

## Song of the Siren End (`naga_siren_song_of_the_siren_cancel`)

Release enemy units from your song so they can be targeted again.

Wiki notes:
- Naga Siren is unable to level Song of the Siren up while this sub-ability is active.
- When cast, affected units wake up after the aura's -second linger duration.
- The DotA Naga Siren from Warcraft universe sports the same weapons as Slithice, the only difference being that the DotA version had one weapon, and four arms, while the Dota 2 has two weapons and two arms.
- Song of the Siren's <sm2>weapons_hero_naga_siren_song_of_the_siren.mp3</sm2> sound is based on this <sm2>vo_naga_siren_naga_sing_01.mp3</sm2> voice line of Naga Siren. Whether there is an extended version of that line or if the rest of the song was manually put together is unknown.
