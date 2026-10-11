# Razor

Wiki page last edited 2025-06-28.

## Plasma Field (`razor_plasma_field`)

Releases a wave of energetic plasma that grows in power as it expands, but also zaps on contraction, slowing and dealing damage to enemy units caught in its path. Damage and slow increases with distance from Razor. The Plasma Field hits each unit twice, once each direction.

Wiki notes:
- Plasma Field is centered on Razor for the full duration.
- The visual effect starts at Razor's location and expands for the same distance.
- The damage and movement speed slow are applied upon expanding and upon retracting, so each enemy can be hit twice.
-   However, enemies can only be affected once upon expanding and once upon retracting. Although the slow debuff fully stacks, their durations are independent of each other.
-   It can be avoided by teleporting (e.g. Return) towards the expanding or retracting side over the ring after being affected.
- Plasma Field first applies the damage, then the debuff.
-   The secondary cast works while on cooldown, does not cost mana, and works while Razor is disabled.
-   Other Plasma Field notes fully apply.

## Static Link (`razor_static_link`)

Creates a charged link between Razor and an enemy Hero, stealing damage from the target and giving it to Razor. Allows Razor to attack while moving with the link active.

Official notes:
- The link is broken when either unit dies or the distance between them becomes 250 units greater than Static Link's cast range.

Wiki notes:
-   The distance between Razor and the target is checked right before each damage steal interval. If the distance is greater upon the check, the link breaks.
-   Since the link uses the ability's cast range, cast range increasing effects increase the link break distance and the move while attacking distance as well.
- Provides shared vision over the target while draining.
- Grants regular flat bonus attack damage to Razor while reducing the affected target's total attack damage.
-   Static Link keeps stealing damage even if the target's damage has reached 0.
- Static Link orders Razor to attack the target upon cast, and upon each move order.
-   Allows Razor to move while attacking the Static Link target.
-   Razor still is facing the Static Link target while attacking, despite sometimes the attack animation showing otherwise.
-   To not attack the target while moving, a unit-targeted order or a ground-targeted order that is not a move or attack order must be given to Razor.
-   If auto-attack is set to , the stop () and hold () commands also stop Razor from attacking the target.
- Eye of the Storm prioritizes enemies that have the Static Link on them, striking them over any other unit when within range, regardless of health values.
- Can be cast on heroes, illusions and creep-heroes.
-   Fully affects already linked targets even when they turn invulnerable and hidden.
- For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
- Static Link cannot be successively cast on units that already have attack damage drained.
-   This means it is impossible for one enemy to have multiple separate attack damage debuffs, except when interacting with Soulbind.
-   However, it is possible to drain attack damage from multiple separate targets at the same time. The attack damage buff on Razor fully stacks.
-   When targeting multiple enemies, only the first targeted enemy may be attacked while moving.
- [Shard] Upon acquiring the Ability Upgrade, it has activated by default.
-   Upon cast with Alt-Cast activated, Static Link pulls both Razor and the linked target toward each other while the link is active.
-   The Alt-Cast also acts as a toggle while active, whenever it is toggled on/off, the pulling starts/stops immediately.
- [Shard] The following effects are applied on both Razor and the affected target:
-   Static Link pulls them until they reach the minimum distance even when they are invulnerable or hidden.
-   Affects the Tree Dance unit, but does not unperch it.
-   Successive casts while a previous cast is still active do not affect already pulled enemies.
- Does not pull them over impassable terrain.
-   Does not pull them when they are affected by other disabling forced movement sources.
-   Does not impede them at all and they can still turn, attack, and cast abilities.
- Acquiring Aghanim's Shard does not update the current active instance.

## Storm Surge (`razor_storm_surge`)

There's a chance when attacked, and always when targeted with a spell, to release a forked lightning that strikes the target and other nearby enemies, prioritizing the unit type of the attacker, dealing damage and slowing movement speed.

Official notes:
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
-   Whenever a unit, including wards, lands an attack on Razor, following Storm Surge's debuff immunity notes.
-   On allied attacks. Doing so applies only the movement speed slow on the proccing ally, but it still chooses enemies as secondary targets.
-   Triggers Globally on every unit-targeted ability cast on Razor, including ground-targeted abilities with unit-targeting option.
-   It neither follows the Spell Reflection list, nor the Spell Block list. Projectile-based abilities trigger it on launch, not on impact.
-   The debuff is applied after the triggering ability takes effect.
-   This means if the casting unit dies to the Forked Lightning's damage, the triggering ability still takes effect.
- Does not proc on the following conditions:
-   Attacks from buildings.
-   On missed attacks.
- The search radius is centered around the primary target (i.e. the triggering unit), and not around Razor.
-   The primary target can still be affected by Forked Lightning while invisible or untargetable.
-   If triggered by an attack, it does not target invisible and untargetable units or units inside the Fog of War as secondary targets.
-   If triggered by ability, it does target invisible units or units inside the Fog of War.
- Storm Surge first applies the damage, then the debuff.
- Storm Surge proc chance uses pseudo-random distribution.
- Procs do not use a regular cooldown. It is neither displayed on the ability icon when proccing nor affected by cooldown manipulating effects.

## Eye of the Storm (`razor_eye_of_the_storm`)

A powerful lightning storm strikes out at the enemy unit with the lowest health, dealing damage and reducing armor.

Official notes:
- Each blast targets the lowest health enemy unit within range.
- Eye of the Storm will prioritize striking static linked heroes.
- Successive casts of Eye of the Storm will stack.

Wiki notes:
- Eye of the Storm has the following priorities:
-   The storm prioritizes enemies that have the Static Link on them, striking them over any other unit when within range, regardless of health values.
-   Then the lowest current health within the radius.
-   If there are multiple units with the same lowest health in range, Eye of the Storm chooses between them randomly.
-   When there are multiple enemies with the within the radius, the storm chooses between them randomly on each strike.
- The strikes are neither regular attacks nor instant attacks, so they fully ignore effects such as evasion and damage block sources.
-   This also means that they cannot trigger on-attack effects (i.e. Counter Helix or break enemy's Tranquil Boots).
-   However, it is considered as spell damage, it is affected by spell damage amplification and works with spell lifesteal.
-   The strikes first apply the armor reduction, then the damage.
-   The armor reduction debuff on units lasts as long as the storm, or until Razor dies.
-   Successive casts create multiple Eye of the Storms, their strike damage fully stacks and the strike intervals are independent of each other.
- Eye of the Storm immediately ends when Razor dies.
- Does not affect wards, Couriers, Roshan, invisible units and units in the Fog of War.
- When Razor turns invisible, Eye of the Storm and its strike turn invisible as well but still strike nearby enemies without them seeing or hearing them.
- [Scepter] The strike now damages buildings, but does not reduce their armor.
-   Prioritizes units over buildings and fully ignores filler buildings.
-   An enemy may only be hit by one strike at a time, so a lone target is not hit multiple times per instance.
- Razor's alternate/fun name was Gillette, which is also the name of a reputable brand of shaving razors.
-   His name was also literally translated into "Shaving Blade" - 剃刀 (tìdāo). It was not until November 18, 2022 Patch that he was renamed to similar-sounding Chinese loanwords - 雷泽 (léizé).
- His attack response <sm2>vo_razor_raz_attack_07.mp3</sm2> "Ride the Lightning!" is also the name of a Metallica's album and song (which references execution via electric chair).
- Razor's response upon picking the Aegis of the Immortal <sm2>vo_razor_raz_immort_02.mp3</sm2> "There is a lightning that never goes out." is a reference to a song "There is a light that never goes out" by The Smiths.
- <sm2>vo_razor_raz_move_13.mp3</sm2> "Conduct me where you will.' is also a line said by Scrooge in "A Christmas Carol".
