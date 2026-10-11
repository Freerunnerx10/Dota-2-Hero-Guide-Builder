# Io

Wiki page last edited 2026-05-05.

## Tether (`wisp_tether`)

Tethers Io to an allied unit, granting bonus movement speed to both. When Io restores health or mana, the tethered unit gains a portion of that amount. The tether breaks when the allied unit moves too far away, or Io cancels the tether. Tether slows enemies touching it.

Official notes:
- If you try to tether a unit that is 700 distance or further away from Io, Io will latch on and pull itself closer to the tethered unit (to a distance of 300).
- The tethered unit will heal faster and will heal even if Io is at full health.
- Io's movement speed matches the tethered unit's.

Wiki notes:
-   Pulls Io at a speed of 1000, until coming within 300 range of the target.
-   Can pull Io over impassable terrain and through trees. Destroys trees within 350 radius around Io once the pull ends.
-   If Io breaks the tether while getting pulled to the tethered target, the pull immediately stops.
-   The pull gets interrupted when Io gets stunned, hexed, hidden, feared, hypnotized, or rooted during the pull.
-   Forced movement sources cancel the pull as well, but only after the movement ends, and not upon getting applied.
-   Taunts, leashes, and silences do not interrupt the pulling.
-   When the distance between Io and the tethered target gets greater than 700, the link's visual appearance changes.
-   The link changes color at 700 distance and jiggles at 800 distance.
- Tether has no set duration. It breaks only when exceeding the break distances, when Io or the target dies, when affected by an allied Dismember, or when using the Break Tether sub-ability.
- The movement speed bonus is first applied to the tethered ally, then it sets Io's base movement speed equal to the target's current movement speed.
-   If the target has its movement speed slowed, Tether copies the target's movement speed as if they are not slowed.
-   However, it does not copy the target's movement speed while Io is hasted.
-   Percentage-based movement speed changes on Io are now based on this set value during Tether.
-   Fully overrides any flat movement speed sources on Io.
-   While tethered, Io is prevented from and cannot bypass the maximum movement speed limit, even if the tethered ally does (e.g. Thirst).
- The tethered unit benefits from Overcharge, Relocate, and from Io regenerating or replenishing health and mana.
-   Io's health regeneration, healing, lifesteal and spell lifesteal are transferred to the ally as healing.
-   Io's mana regeneration and mana restore are transferred to the ally as mana restore.
-   Tethered units still benefit from the aforementioned effects even when turning invulnerable or hidden.
-   The heal and mana restore transfer happens regardless of how much Io actually healed or restored, and is applied after all restoration manipulation sources on Io.
- If Io or the tethered unit is invisible, enemies can only see a fake link leading to the invisible unit's last known location. If the tethered unit is visible to the enemy, enemies can still see the unit is tethered.
- The movement speed slow gets applied to every enemy that comes within approximately 55 range of the tether link on each server tick.
- Cannot be cast on Couriers.
-   Other spell lifesteal sources on Io are not shared.
-   Stacks additively with other sources of spell lifesteal.
-   The shared spell lifesteal is still sourced to Io, not to the tethered ally.
- [Talent] Most of Tether's talents affects both the target and Io.
-     Grants regular flat bonus attack damage.
-     The health talent increases health capacity and keeps the health percentage.
-     Treats illusions and creep-heroes as creeps.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike.
-   The attacks are performed as soon as the ally launches their attack (including instant attacks from the ally). It does not matter whether the attack actually hits or not.
-   For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
-   If Io is stunned or disarmed, no instant attack is performed.
-   Does not perform attacks when the tethered target also has this talent (i.e. an illusion of Io).

## Spirits (`wisp_spirits`)

Summon five particle spirits that dance in a circle around Io. If a particle collides with an enemy hero, it explodes, damaging all enemy units in an area around it.  Creeps take minor damage from touching a particle spirit, but do not cause them to explode.  When its duration ends, any remaining Spirits explode.

Official notes:
- After summoning, Io can call the spirits in and out.

Wiki notes:
-   The first spirit is always spawned to the north of Io, with the next spirit spawning behind the previous spirit.
-   The spirits expand automatically to its maximum distance upon cast.
-   The spirits always rotate clockwise and are centered around Io's location, following it wherever it goes.
-   Moving the Spirits In or Out do not break their formation. They always rotate in a circle and keep an equal distance from each other.
- The spirits complete a revolution every 2.7 seconds regardless of distance from Io.
-   Their angular velocity is constant, meaning their speed increases the further away they are from the caster.
-   Heroes and the Spirit Bear do not take this collision damage.
-   Fully ignores Couriers.
-   [Scepter] The explosions first apply the damage, then the slow.
- Spirits do not collide with or explode on invulnerable or hidden units.
- Remaining spirits explode simultaneously at the end of the duration, dealing the explosion damage around them.
-   Successive casts instantly cause the current active spirits to explode as well.
- Spirits provide 3-second 150 radius flying vision at the location where they collided with a hero.
-   They do not provide vision when exploding caused by expiring or recasting.
- The spirits are invisible to the enemy if Io is invisible.
- [Scepter] Adds a passive component to Spirits, constantly and passively spawning spirits around Io with the same intervals, with the active component and effects still present.
-   Now instantly cause the current active spirits to explode upon cast.
-   The Spirits In and Spirits Out sub-abilities become permanently available as well.
-   This is because when the colliding spirit exploded, the newly spawned spirit now takes its place and collides with the enemy hero again.
- When acquiring Aghanim's Scepter while a cast is already active, the spirits from that cast disappear without exploding while creating new spirits.
-   When losing Aghanim's Scepter, the spirits from it disappear immediately, without exploding.

## Overcharge (`wisp_overcharge`)

Io gains attack speed, spell amplification, and health regeneration based on max health. If Io is Tethered to an ally, that unit also gains any bonuses granted by Overcharge.

Wiki notes:
- Applies generic outgoing damage amplification on both Io and the Tethered ally. Stacks additively with other sources of generic outgoing damage manipulation.
-   Affects spell damage on both Io and the Tethered target deal. Does not amplify damage flagged as HP removal.
- Io does not need to be already tethered to the target transfer Overcharge. Tethering afterward transfers it as well.
-   The Overcharge on allies does not show a duration and always appears like a permanent buff.
- [Shard] Stacks multiplicatively with other slow resistance sources.
-   The Tethered target can also gain slow resistance.

## Spirits In (`wisp_spirits_in`)

Sends the spirits closer to you. Can be toggled on and off.

Wiki notes:
- Does not interrupt Io's channeling abilities upon cast.
- [Scepter] This sub-ability becomes permanently available.

## Spirits Out (`wisp_spirits_out`)

Sends the spirits farther away from you. Can be toggled on and off.

Wiki notes:
- Does not interrupt Io's channeling abilities upon cast.
- [Scepter] This sub-ability becomes permanently available.

## Relocate (`wisp_relocate`)

Teleports Io and a tethered ally to any location. After the spell expires, Io and the tethered ally will return to their original location. Double-click to teleport to your team's base fountain.

Official notes:
- Enemies receive a visual indicator in the world and on the minimap of the target location during the cast delay.
- If Io is disabled during the cast delay, Relocate is cancelled.
- If an allied hero is Tethered, that hero will teleport along with you. You can break the tether at any time to prevent that hero from teleporting with you.
- Only heroes, creep heroes, and illusions can be relocated.

Wiki notes:
-   prevents Io from relocating the tethered ally.
- If Io is rooted, stunned, slept, cycloned, or hexed during the effect delay, Relocate gets canceled.
-   If Io is silenced as the delay finishes, the teleport does not happen.
-   Disabling the tethered ally of Io does not prevent the ally from getting teleported if Io successfully does so.
-   The returning teleportation cannot be prevented.
- Enemies get a on their minimap during the teleport delay, showing them where Relocate was targeted.
-   Creates a visual effect at the targeted point during the teleport delay, which is visible to everyone.
-   Creates a visual effect at Io's position before the teleport happens, which also is visible to everyone.
- Relocate interrupts channeling abilities and every current order of Io and the tethered ally both on initial teleport, and when teleporting back.
- Disjoints projectiles for Io upon teleporting to the targeted point, but does not disjoint upon teleporting back.
-   Does not disjoint projectiles for the teleported ally in any way.
- Io may Break Tether at any time to prevent bringing an ally back.
- Can only teleport heroes, clones, illusions and creep-heroes.
-   This includes invulnerable and hidden targets.
- Destroys trees within 350 radius around Io upon both teleports.
- Successive casts teleports Io and the affected ally to the newly selected location upon each cast, but it Relocates them back to the first point when the ability was cast.
-   This is purely for aesthetic purposes.
- Io is the name of a priestess of Hera in Greek Mythology. She was seduced by Zeus and subsequently incurred Hera's wrath.
-   Io is also the name of one of four Galilean moons of Jupiter, which was named after the same character in Greek Mythology.
- Io's fun names in DotA were Weird Ball and Santelmo. Santelmo may refer to" St. Elmo's Fire"", a weather phenomenon that creates sparks of bright energy similar to that of lightning, mostly occurring from sharply pointed structures. Santelmo may also refer to the Philippine's folklore creature which is a head of fire, or a ball of fire which Io resembles.
- Io's title in DotA was "Guardian Wisp".
- Enigma, Chaos Knight, Keeper of the Light, and Io together represent the four fundamental forces of the universe with Io representing the electromagnetic force, as alluded to in its lore as the attractive and repulsive force, the charge that binds existence together, its powers over magnetism, as well as its abilities which requires Io to pull itself towards allies.

## Break Tether (`wisp_tether_break`)

Break the link to the tethered unit.

Wiki notes:
- Interrupts Io's channeling abilities upon cast.

## Equilibrium (`wisp_equilibrium`)

Io gains outgoing damage amplification the closer it is to full health, and Health Restoration and Healing Amplification the closer it is to zero health.
