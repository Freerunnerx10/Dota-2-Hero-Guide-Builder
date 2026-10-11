# Dawnbreaker

Wiki page last edited 2026-04-29.

## Starbreaker (`dawnbreaker_fire_wreath`)

Dawnbreaker whirls her hammer around 3 times, damaging enemies with her attack plus bonus damage. On the final strike, she smashes her hammer down, stunning and damaging enemies in front of her.

Official notes:
- Dawnbreaker travels at a rate of 215 for the duration of the ability and takes a brief 0.2s to recover after the final strike.
- Celestial Hammer or Solar Guardian cannot be cast during the combo.
- Cleave does not work with this ability.
- Can be self-cast to move forward.
- The first two strikes will slow enemy movement speed by -100% for 0.12s.

Wiki notes:
-   While the current instance of Starbreaker is still active.
-   While not wielding her weapon due to Celestial Hammer.
-   While channeling Solar Guardian.
- automatically casts it towards the current facing direction.
-   The movement is paused by other sources of non-disabling forced movement, but not interrupted.
-   The movement is also paused once Dawnbreaker's path is blocked by a cliff, barrier, or other pathing blocker.
-   Destroys trees within a 100 radius around Dawnbreaker and may pass through buildings during the forced movement.
-     Therefore, Starbreaker now causes Dawnbreaker to path around trees and no longer destroys trees coming in contact.
-     Dawnbreaker cannot pass through buildings anymore.
- During the combo, Dawnbreaker is disarmed, and unable to move or turn.
-   Items and abilities other than Solar Guardian and Celestial Hammer can be cast normally during the combo.
-   With Blink, the ability can only be cast in front of Dawnbreaker, as casting it in any other direction would require turning. When cast perpendicularly or backward, it will be cast after Starbreaker's animation.
-   Using mobility items or abilities does not cancel any aspect of Starbreaker.
- Starbreaker is canceled if Dawnbreaker gets stunned, cycloned, hexed, taunted, feared, or hypnotized during it.
-   However, getting silenced does not cancel it.
- Causes Dawnbreaker to perform instant attacks on enemies within the swipe and smash radii.
-   These instant attacks can proc any attack modifiers and on-hit effects normally, except for cleave.
-   They also have True Strike, and completely ignore disarms.
-   Luminosity only gains 1 charge per instance, regardless of how many enemies got hit by instant attacks on each instance.
-   The effects of the ability are independent of the whirling animation. All enemies are hit at the same time at each interval.
-   Fully ignores Couriers.
-   Only these instances slow affected enemies' movement speed. The attacks first apply their damage, then the slow debuff.
-   This instance applies the stun with a small 90-range knock-up.
-   The attacks first apply their damage, then the stun/knock-up debuff.
- [Shard] Starbreaker now grants Dawnbreaker spell immunity while active, but it does not apply dispel.
-   Also unlocks Dawnbreaker's movement while active, allowing her to move normally, instead of using forced movement.
-   However, her facing angle remains locked, meaning she cannot turn until it is finished.
-   Movement orders ignore her facing direction while active so that she can also move backward.
-   Other orders like items and abilities still require her to face toward the ordered direction.
-   Stops destroying trees around Dawnbreaker once upgraded.
-   Acquiring Aghanim's Shard, while Starbreaker is active, does not update the current cast.
- Stacks multiplicatively with other magic resistance sources.

## Celestial Hammer (`dawnbreaker_celestial_hammer`)

Dawnbreaker hurls her weapon at a target, damaging enemies struck along the way. The hammer pauses for 2 seconds at the destination before flying back to her, leaving a trail of fire that slows enemies. Dawnbreaker can recall the hammer at any time, pulling her towards it so they meet in the middle.

Official notes:
- The hammer damages enemies both when thrown and when returning to Dawnbreaker.
- Dawnbreaker's Converge movement distance is capped at the ability's cast range.
- Starbreaker cannot be cast while the Hammer is out.

Wiki notes:
- Dawnbreaker is unable to cast the following abilities while her weapon is out due to Celestial Hammer:
-   Starbreaker
-   Solar Guardian
-   Upon returning, the hammer travels back at the same speed, or until reaching Dawnbreaker within 1.5 seconds, whichever is faster.
-   Each enemy may get damaged by the hammer only once upon flying towards the destination, and once again upon returning.
- Celestial Hammer first deals the impact damage, then the fire trail applies the damage per second.
- The hammer only returns when having the .
-   When losing the modifier by dying, the hammer disappears after the pause, instead of returning.
-   This means the fire created at the starting location disappears earlier than the fire created at the ending location.
- Upon casting Converge, both the hammer and Dawnbreaker create a fire trail behind them as they move.
-   Celestial Hammer's cooldown starts upon casting Converge, not upon casting the ability itself.

## Converge (`dawnbreaker_converge`)

Dawnbreaker recalls her hammer, pulling them together so they meet in the middle.

Wiki notes:
- Interrupts Dawnbreaker's channeling abilities upon cast.
-   However, she cannot turn, so targeted abilities and items may only be used in the direction she is facing.
- Converge gets canceled if Dawnbreaker gets stunned, cycloned, feared, or hypnotized during it. Other disables do not cancel it.
- Both the hammer and Dawnbreaker create a fire trail behind them as they move.
- Dawnbreaker is unable to level Celestial Hammer up while this sub-ability is active.

## Break of Dawn (`dawnbreaker_break_of_dawn`)

Whenever the sun comes out, Dawnbreaker gains bonus base damage and vision that decreases throughout the course of the day. If Dawnbreaker causes the day these bonuses are at full power for the entirety of that daytime.

## Solar Guardian (`dawnbreaker_solar_guardian`)

CHANNELED - Dawnbreaker creates a pulsing effect at a location within 350 units of an allied hero anywhere on the map and creates daylight for 6s. Each pulse damages enemies and heals allies.<br><br>After a short duration, she flies to the target location and deals additional damage and stuns enemies upon landing.<br><br>Once channeled, Dawnbreaker cannot stop the ability.

Official notes:
- Pulse interval is 0.5s.
- Total flight duration is 1.7 seconds of channel time + 0.8 of flight time.
- Instantly recalls the Hammer on cast.

Wiki notes:
-   While Starbreaker is active.
-   While not wielding her weapon due to Celestial Hammer.
- automatically targets the cursor's current location.
-   It cannot be targeted on the minimap, however, automatically targets Dawnbreaker's current location.
-   The following allied units are considered valid targets: Heroes, illusions, clones and creep-heroes.
-   If there is no valid target within range, an error message appears and it does not cast.
- Once targeted, the destination is locked, it does not follow the target.
- While channeling, Dawnbreaker cannot act, so she cannot manually cancel the channeling.
-   The channeling can still be canceled normally from disables applied by other units.
- Once the channeling succeeds, Dawnbreaker also turns invulnerable, hidden, spell immune, unselectable, and still cannot act.
-   Once reaching this state, it cannot be interrupted anymore.
-   Dawnbreaker quickly ascents upwards until no longer visible, and stays in the air for the full flight duration.
-   Upon reaching the halfway mark of the flight duration, she is teleported towards the center of the destination.
-   Towards the end of the flight time, she quickly descends back onto the ground and applies the landing effects.
- While channeling and during the flight duration, pulses are created at the targeted point. The pulses heal allies and deal damage to enemies within the effect radius.
-   The visual and audio effects created at the targeted location are visible and audible to everyone.
-   Neither heals nor damages invulnerable or hidden units.
-   The heal does not affect Dawnbreaker herself but affects her player-controlled units.
-   The landing first applies the damage, then the stun.
-   Destroys trees within a 350 radius around Dawnbreaker upon landing.
-   Evasion uses pseudo-random distribution.
-     Stacks diminishingly with other evasion sources.
-   During the flight, Solar Guardian is replaced by the Solar Guardian Land sub-ability.
- Acquiring Aghanim's Scepter partially upgrades the current cast of Solar Guardian.
-   The pulses during the channeling and flight immediately start applying the higher heal value and the modifier.
-   If acquired while channeling but before the flight begins, the flight uses the increased duration, and the sub-ability is granted.
-   However, the pulses' duration does not update, so the pulses use the default duration, but the flight uses the upgraded duration.
-   The pulses during the channeling and flight are not updated. However, the radius for the landing damage and stun is.
