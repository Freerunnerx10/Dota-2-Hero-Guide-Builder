# Phantom Lancer

Wiki page last edited 2024-11-21.

## Spirit Lance (`phantom_lancer_spirit_lance`)

Sends a magical spirit lance to a target enemy unit that damages and slows, while summoning an illusory phantom to attack the unit.

Official notes:
- Illusions within 675 range of Phantom Lancer will mimic the cast animation.

Wiki notes:
- The lance first applies the debuff, then the damage.
- The illusion only spawns when the projectile successfully hits and damages or slows the target.
- The Spirit Lance-illusion spawns at different distances, at a random spot around the affected target as follows:
-   The illusion spawns 58-distance away from the affected target in the following conditions:
-     If both the caster and the affected target have the same collision size.
-     If the affected target's collision size is while the caster's collision size is or vice versa.
-   The illusion spawns 87-distance away from the affected target only when the target's collision size is greater than the caster's collision size.
- All illusions owned by Phantom Lancer within 675 range of Phantom Lancer also cast a fake Spirit Lance.
-   They play the whole cast animation and release their fake lances at the same time the real lance is released.
-   When illusions currently do not have any order and are standing still, they turn to face the target and cast the fake lances.
-   When illusions are moving or attacking, they continue to do so and do not turn to face the target. They still play the cast animation, overriding their move or attack animations.
-   When canceling the cast, the illusions still play the full cast animation, but do not release the fake lances.
-   The fake lances do not interact with anything and do nothing on impact.
- Illusions created by Spirit Lance have a static and bounty which does not scale with levels.
-   Treat illusions and creep-heroes as heroes.
-   Does not bounce on invisible units or units in the Fog of War.
-   Can only hit the same unit again per cast when all other valid targets within the jump distance are hit.
-     Once all valid units are hit, Spirit Lance starts jumping on the same units again.
-     However, it still does not bounce on the same unit twice in a row, so a lone target is hit only once.
-   If the current target turns invulnerable or hidden, it does not bounce upon the projectile reaching them.

## Doppelganger (`phantom_lancer_doppelwalk`)

Phantom Lancer briefly vanishes from the battlefield. After 1 second, Phantom Lancer and any of his nearby illusions reappear at a random position within the targeted location, along with two additional doppelgangers. Extends duration of all illusions. The two added doppelgangers have different properties: one takes normal damage and deals none, while the other takes 500% bonus damage and deals -80% less damage. DISPEL TYPE: Basic Dispel

Official notes:
- This ability can be used to dodge projectiles, and dispel debuffs.
- Trees near a reappearing unit will be destroyed.
- Phantom Lancer and his allies can see which illusion is the 100% damage illusion.

Wiki notes:
- Phantom Lancer and his affected illusions are invulnerable and hidden during the reappear delay.
-   They are prevented from acting and it cannot be interrupted during the reappear delay. Any order given during it is queued as the next order.
-   It cannot be interrupted by anything except death. When getting teleported (e.g. with Glimpse), Phantom Lancer still appears at the targeted area.
-   Other illusions which got gathered keep their previous facing angle.
-   Phantom Lancer and his illusions reappear in a formation shaped like a plus, with a bit of variation.
-   Illusions that were moving or attacking a target continue to move or attack their target after reappearing.
-   Destroys trees within 150 radius of Phantom Lancer and every affected illusion upon reappearing.
-   However, illusions that are invulnerable and hidden while Doppelganger is cast are not gathered, and their duration are not extended.
- The normal-damage-taking and no-damage-dealing illusion is brighter and can be distinguished by Phantom Lancer and his allies from other illusions.
- Illusions created by Doppelganger have a static and bounty which does not scale with levels.

## Phantom Rush (`phantom_lancer_phantom_edge`)

When targeting an enemy for an attack, Phantom Lancer quickly charges into range, gaining increased movement speed and evasion.

Official notes:
- If the attack order is cancelled, the movement speed bonus is lost.
- Rush movement speed is 800.

Wiki notes:
- Requires a direct attack order ( or ) to trigger. Auto-attacks or ground-targeted orders do not trigger Phantom Rush.
- Phantom Rush can trigger on any target, including wards and buildings, except allied units.
- Disarm or ethereal effects on Phantom Lancer do not prevent him from rushing. However, attack immune units (e.g. invulnerable, ethereal) cannot be targeted.
- Upon triggering, Phantom Lancer receives the rush buff, which grants haste and phased movement.
-   Non-targeted items do not cancel the rush. item abilities count as self-targeting and therefore cancel the rush.
-   The rush buff is also lost when Phantom Lancer gets stunned, cycloned, slept, hexed or hidden.
-   Roots do not cause Phantom Lancer to lose the buff, and he continues rushing once the effect expires.
-   Taunts cause Phantom Lancer to rush towards the taunting unit instead, without making him lose the buff. Forced attacks caused by taunts do not make him lose it either.
-   Fear does not make him lose the buff either so he flees with the rush speed.
-   When the target turns hidden, invisible, or moves into the Fog of War, Phantom Lancer rushes towards the unit's last known location.
- Phantom Lancer gains the buff as soon as he loses the rush buff.
-   It does not matter how he loses the rush buff, the agility buff is always gained.
-   Therefore, if the distance between Phantom Lancer and his target is less than the min proc distance, Phantom Lancer will neither receive the rush buff nor rushes to the target. The agility buff is directly granted in this case.

## Illusory Armaments (`phantom_lancer_illusory_armaments`)

Whenever an illusion of Phantom Lancer is created, its outgoing damage cannot go below a fixed value for 3 seconds.

## Juxtapose (`phantom_lancer_juxtapose`)

Phantom Lancer has a chance to fracture his presence on an attack, creating an illusion of himself. Illusions also have a chance to fracture further. Illusions created from Phantom Lancer last for 8 seconds, while illusions created from other illusions last 4 seconds.

Wiki notes:
-   The mana cost and cooldown are for the Ability Upgrade.
- The chance to spawn illusions only triggers upon attacking, including instant attacks.
- Works against attacking wards, but not buildings.
- Juxtapose uses pseudo-random distribution.
- Illusions created by Juxtapose attack the target that the ability was triggered upon.
-   This means that illusions created by Juxtapose use Phantom Rush when their target is in the correct range.
- Illusions created by Juxtapose have a static and bounty which does not scale with levels.
- The illusion spawns 72 range away from Phantom Lancer, appearing either north, east, south, or west from him.
- Juxtapose works for all illusions that have this passive ability, no matter the owner or illusion creator, it is not exclusive only to Phantom Lancer's abilities.
-   This includes illusions created with items (e.g. Manta Style) or with other abilities (e.g. Reflection).
-   This means that even enemy illusions of Phantom Lancer have a chance to spawn new ones for the owner of the illusion.
- [Shard] Adds an active component to Juxtapose with the passive effects still present.
-   The invisibility buff duration and illusion duration are independent of each other.
-   The illusion created automatically walks forward in the direction Phantom Lancer was facing upon cast for ≈4 seconds.
- [Shard] The invisibility buff is lost upon reaching the cast point of abilities or items, or upon landing an attack. Missed attacks do not break it.
-   Grants phased movement while fully invisible and allows Phantom Lancer to path through other units, including wards, but not through buildings.
-   Phantom Lancer can pick up, drop, or attack items without breaking the invisibility.
-   Successive casts refresh the invisibility duration.
- Despite being first created at 6.00 patch, Phantom Lancer is one of the oldest heroes from the original DotA in Reign of Chaos DotA. His name used to known as "Zuljin Andorhall".
- In DotA, Phantom Lancer's in-game model was a fan interpretation of Kimahri Ronso, a playable character in the RPG game "Final Fantasy X". As such, the Phantom Lancer of Dota 2 gained many similarities with Kimahri, namely the blue skin, humanoid feline appearance, and halberd weapon.
- Phantom Lancer's model shares design similarities with Monkey King, and may have been based on earlier concepts.
