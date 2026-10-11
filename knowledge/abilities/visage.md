# Visage

Wiki page last edited 2026-05-06.

## Grave Chill (`visage_grave_chill`)

Visage drains the movement and attack speed of the targeted unit, gaining the drained speed for itself and nearby Familiars.

Official notes:
- The two buffs can be removed separately by dispels.
- The speed gained is independent of the speed lost on the target.
- Familiars within 900 range of Visage will also receive bonuses from Grave Chill.

Wiki notes:
-   Upon cast, Visage gains movement speed based on his current movement speed while the affected target loses movement speed based on theirs.
-   The same applies to the attack speed bonus and its reduction.
-   This also means when either Visage or the target loses the buff/debuff, the other still keeps theirs.
-   Dispelling Visage does not remove the buff on the Familiars.
-   The buff is applied even while they are invulnerable (i.e. Stone Form), but not when hidden.
-   This buff is not applied to other player-controlled units.
-   Since the buff is not aura-based, Familiars can move away from Visage and still keep the buff after Grave Chill is cast.

## Soul Assumption (`visage_soul_assumption`)

Visage gathers charges of soul essence each time nearby heroes take more than 100 damage. When the essence is released, it deals base damage as well as damage for each gathered soul charge.

Official notes:
- Charges are only gained for damage greater than 2 and less than 3000 that is dealt by a player or Roshan.  Self-damage or Soul Assumption damage isn't counted.

Wiki notes:
-   Does not count self-inflicted damage (e.g. Mist Coil), damage flagged as HP Removal (e.g. Soul Ring), and from illusions and creep-heroes.
- The number of current charges is visible in the form of yellow bars above Visage. This is visible to Visage and his allies only.
- Upon cast, Soul Assumption's damage is set and the charges counter is reset upon projectile launch.
-   The projectile's visual appearance also reflects the number of charges, revealing how much damage it is approximately about to deal.
-   Cannot target the primary target with the additional projectile, so when no other targets are nearby, nothing happens.
-   The secondary target is chosen randomly within the area, with heroes (including illusions and clones) being prioritized. Treats creep-heroes as creeps.
-   Since the additional projectile uses the ability's cast range, cast range increasing effects increase its range as well.

## Gravekeeper's Cloak (`visage_gravekeepers_cloak`)

Visage generates a layered barrier that protects him from damage.  If he receives damage from a player, one layer is removed, and takes time to recover.<br><br>Visage's Familiars are protected by his cloak when within 900 range of him, based on the number of layers Visage has.

Official notes:
- Each time Visage receives damage greater than the Minimum Damage that was not self-inflicted and was from a player owned source, a layer is removed.
- Familiars within 900 range of Visage will receive the current damage reduction from Gravekeeper's Cloak.
- Break disables the gaining of new stacks.
- Break does not disable the bonuses from existing stacks.

Wiki notes:
-   Affects all damage types Visage receives.
-   Neither reduces damage flagged as HP removal nor self-damage sources.
-   The number of layers can be seen on the status buff icon as well.
-   The recharge time for each layer is independent of all others. Multiple layers can recharge at once if they are removed quickly enough.
-   Damage dealt to Familiars does not remove layers.
-   For how much damage reduction is granted per layer, please refer to the chart below.
-   Unlike the damage reduction on Visage, this damage reduction has no minimum threshold, reducing all damage they take.
-   The buff is applied even while they are invulnerable (i.e. Stone Form), but not when hidden.
-   This buff is not applied to other player-controlled units.
-     Visage receives this armor bonus from the ability's passive modifier since the aura only affects Familiars.
- [Shard] Adds an active component to Gravekeeper's Cloak, with the passive effects still present.
-   Except for the health regeneration values, the other values are taken from Familiars' Stone Form, based on the current level of Summon Familiars.
-   Stone Form notes fully apply.
-   If Summon Familiars is not learned, nothing happens upon cast, wasting the mana and cooldown.

## Stone Form (`visage_stone_form_self_cast`)

Orders the Familiar closest to Visage to cast Stone Form in its current location, turning into stone and smashing into the ground, stunning and damaging all targets in the area.  The Familiar becomes invulnerable, and will regain its health very rapidly.  After 6 seconds, the Familiar will automatically leave Stone Form.<br><br> Can be alt-cast to order the closest Familiar to the target location to move there and cast Stone Form.

Official notes:
- While Stone Form is not dispellable, the stun can be removed by strong dispels.

Wiki notes:
- Does not interrupt Visage's channeling abilities upon cast.
- This ability is disabled when no Familiar has Stone Form ready.
-   The ability goes on a cooldown equal to the cooldown time of the Stone Form with the lowest cooldown among all Familiars.
-   The cooldown is not affected by any cooldown reduction and cooldown resets sources, it periodically updates itself to match the next lowest Stone Form cooldown.
-   This means re-casting Summon Familiars while the sub-ability is on cooldown, Stone Form is instantly ready to be cast again.
- Upon cast, it orders the closest Familiar to enter Stone Form automatically.
-   Familiars entering Stone Form via this sub-ability do not trigger on-cast effects.
-   If the familiar is stunned, silenced, sleeping, hidden, taunted, feared, or hypnotized, it cannot be made to enter Stone Form.
- This ability can be cast when Visage is stunned, cycloned, sleeping, taunted, hidden, or during forced movement.
-   However, he cannot use this ability while silenced, hexed or prevented from acting.
-   Visage is unable to this ability.

## Silent as the Grave (`visage_silent_as_the_grave`)

Visage gains flying movement and bonus movement speed.  Upon attacking or casting, the speed and flying movement are lost and Visage and his familiars deal additional attack damage for 2s.

Wiki notes:
- Silent as the Grave does not interrupt Visage's channeling abilities upon cast.
- Only affects Visage and his Familiars, regardless of where they are on the map.
-   Does not affect any other player-controlled units and illusions.
- The invisibility is lost upon reaching the cast point of abilities, or upon landing an attack on an enemy.
-   This means if the attack misses, the invisibility is not lost.
-   Visage can pick up, drop, and attack items without breaking the invisibility.
- Grants Visage flying movement, but does not grant flying vision.
-   Upon cast, the hero model and hitbox of Visage ascends 150 units above the z-axis.
-   However, its collision size is still on the ground. This does not change the current absolute coordinates of the model as well.
- The attack damage buff is granted whenever the invisibility buff is lost in any way.
-   The attack damage bonus is also granted by the invisibility buff itself so that the first attack out of the invisibility has the bonus as well.
-   Grants regular flat bonus attack damage based on Visage's and his Familiars' main attack damage respectively. Does not further increase bonus attack damage.
-   Their current main attack damage is periodically checked and the bonuses are adapted instantly.

## Summon Familiars (`visage_summon_familiars`)

Conjures 2 blind Familiars to fight for Visage.  Familiars possess the Stone Form ability, that allows them to turn into stone, stunning enemies upon landing.  While in Stone Form, Familiars are invulnerable, and rapidly regenerate their health.  Familiars grant high bounty when killed. The ability can be cast in the alt-cast state to recall Visages familiars after 4s, during which they cannot attack or act.

Official notes:
- Casting Summon Familiars will replace any existing Familiars.
- Familiars within range of Visage will receive bonuses from Gravekeeper's Cloak and Grave Chill.

Wiki notes:
- Does not update any values of already summoned Familiars upon leveling up the ability.
-   Casting Summon Familiars replaces all existing Familiars from a previous cast, creating new ones based on the current level.
- The Familiars always spawn in the same formation, 200 range in front of Visage, and with a 120 range between the Familiars.
-   Visage is always at the center of the line of the first two spawned Familiars.
-   The Familiars face the same angle as Visage.
- The Familiars have flying movement, are considered as both creep-heroes and ancient creeps, making them interact differently with several abilities.

## Stone Form (`visage_summon_familiars_stone_form`)

After a short delay, the Familiar turns into stone and smashes into the ground, stunning and damaging all targets in the area.  The Familiar becomes invulnerable, and will regain its health very rapidly.  After 6 seconds, the Familiar will automatically leave Stone Form. <br><br> Can be alt-cast to order the Familiar to move to the target location and cast Stone Form.

Wiki notes:
- Does not interrupt Visage's channeling abilities upon cast.
- This ability is disabled when no Familiar has Stone Form ready.
-   The ability goes on a cooldown equal to the cooldown time of the Stone Form with the lowest cooldown among all Familiars.
-   The cooldown is not affected by any cooldown reduction and cooldown resets sources, it periodically updates itself to match the next lowest Stone Form cooldown.
-   This means re-casting Summon Familiars while the sub-ability is on cooldown, Stone Form is instantly ready to be cast again.
- Upon cast, it orders the closest Familiar to enter Stone Form automatically.
-   Familiars entering Stone Form via this sub-ability do not trigger on-cast effects.
-   If the familiar is stunned, silenced, sleeping, hidden, taunted, feared, or hypnotized, it cannot be made to enter Stone Form.
- This ability can be cast when Visage is stunned, cycloned, sleeping, taunted, hidden, or during forced movement.
-   However, he cannot use this ability while silenced, hexed or prevented from acting.
-   Visage is unable to this ability.
