# Troll Warlord

Wiki page last edited 2024-11-21.

## Battle Stance (`troll_warlord_switch_stance`)

Troll Warlord swaps from using ranged to melee attacks. While melee, Troll Warlord's base attack time is improved to 1.4.<br><br>Troll Warlord gains 1 armor per 30 bonus attack speed.

## Whirling Axes (Ranged) (`troll_warlord_whirling_axes_ranged`)

Troll hurls a fistful of five axes in a cone shape over 950 range, slowing and damaging enemy units.

Official notes:
- Does not affect Roshan.
- Does not trigger spell block or spell reflect.

Wiki notes:
-   Has no starting radius, the axes spawn at one point in front of Troll Warlord. So the total area is shaped like a cone.
- Does not affect Roshan.
- While Battle Trance is active, Whirling Axes (Ranged) has an instant cast time and does not require facing the targeted direction to cast.

## Whirling Axes (Melee) (`troll_warlord_whirling_axes_melee`)

Troll hurls two axes around him in a close range area of effect, damaging enemy units and causing them to miss some attacks.

Official notes:
- Does not affect Roshan.

Wiki notes:
- Interrupts Troll Warlord's channeling abilities upon cast.
-   [Scepter] Applies a basic dispel on Troll Warlord upon cast.
-   The axes always spawn towards east and west at Troll Warlord's position and rotate clockwise.
- The axes first apply the damage, then the debuff.
-   The visual effects of this ability are offset and do not reflect the actual currently affected area.
-   The full damage and debuff are dealt the first time when a unit comes in contact with an axe, being hit by the other axe does not deal extra damage or reapply the debuff.
- Blind uses pseudo-random distribution.
-   Stacks additively with other blind sources and multiplicatively with evasion sources.
- Does not affect Roshan.
- If Troll Warlord dies, the ability ends and the axes disappear.

## Fervor (`troll_warlord_fervor`)

With each continuous blow on the same target, Troll gains increased attack speed.  If Troll changes targets, the stacks drop to zero.

Official notes:
- Break disables the gaining of new stacks.
- Break disables the proc chance granted by Aghanim's Shard.

Wiki notes:
-   This means that missed or disjointed attacks do not count, and in ranged form, it reacts on projectile hit, not on launch.
- When already having stacks, the first attack against a new target removes the previous stacks, without granting a new stack.
-   Attacks redirected by Bulwark counts as attacking a new target.
-   Grants attack speed bonus against any unit, including allies, wards and buildings.
-   For how much attack speed bonus Fervor grants with a certain amount of stacks on each level, please refer to the chart below.
- [Shard] Fervor neither procs on nor attacks the same target if the primary target is the lone target within the search radius.
-   The search radius can be further increased by other attack range bonuses.
-   Does not proc on instant attacks.
- An additional attack proc is determined during Troll Warlord's attack point.
-   Attacks missed or disjointed on the primary target do not prevent Fervor from hitting the secondary target.
-   The instant attack can proc any attack modifiers and on-hit effects normally. They do not have True Strike.
-   Conditional attack damage bonus (e.g. Shadow Walk) are also applied to the secondary target on proc.
-   Works with both lifesteal and spell lifesteal sources.
-   Fully affect enemy Couriers.
- For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
- Treats illusions and buildings as heroes.
-   Treats and creep-heroes as creeps.
- Does not consider ward-type units, Beetles and Phantoms as valid secondary targets, unless they are the primary target without other valid units within the search radius.
-   The proc chance uses pseudo-random distribution, while the secondary targets are chosen randomly.

## Berserker's Rage (`troll_warlord_berserkers_rage`)

While in melee form, Troll Warlord's attacks have a chance to ensnare, preventing the target from moving or using mobility spells and has additional movement speed.<br><br>When in ranged form, Troll Warlord's attacks have a chance to Maim the target, dealing bonus damage, and slowing the target's movement and attack speed.

Wiki notes:
-   Whirling Axes (Melee) toggles Berserker's Rage if not already.
-   Whirling Axes (Ranged) toggles Berserker's Rage if not already.
- Does not interrupt Troll Warlord's channeling abilities upon toggling.
- disables Whirling Axes (Ranged) and then enables Whirling Axes (Melee).
-   This causes items that use different values for melee and ranged heroes (e.g. Manta Style) to now treat the caster as a melee hero.
-   Attack range bonuses are not overridden and still work normally.
- When toggling while a ranged projectile is airborne, the projectile is treated as a melee attack by items, but it does not proc Berserker's Rage's root chance.
-   These attacks landed are also considered as melee attacks, and therefore using melee values (i.e. can cleave, bash etc.).
-   However, Quelling Blade uses the ranged values if Troll Warlord is in ranged form at the start of the projectile.
- Berserker's Rage melee and ranged form persists through Troll Warlord's death. He respawns with the same form as he dies.
- The root proc is decided upon the attack point if Troll Warlord is in melee form.
-   The root proccing attack first applies the debuff, then its own damage.
-   Provides True Sight over the target for its duration.
-   Berserker's Rage's proc chance uses pseudo-random distribution.
- The root does not work against wards, buildings, and allied units.
- When toggled , all changes are reverted and he becomes a ranged unit again.

## Battle Trance (`troll_warlord_battle_trance`)

Troll unleashes a powerful battle trance, that forces you to continuously attack the closest enemy unit within 900 range, prioritizing heroes. Damage does not kill you during this mode. Grants you bonus lifesteal, attack speed, slow resistance and movement speed. Applies a Basic Dispel. DISPEL TYPE: Basic Dispel

Official notes:
- Troll can still use his items and abilities while affected by Battle Trance, but not other commands.
- Troll can still be killed with Axe's Culling Blade.
- Troll is granted vision over the target.

Wiki notes:
- Battle Trance first applies the buff, then the basic dispel upon cast.
- Stacks additively with other lifesteal sources.
- When cast while not attacking, Troll Warlord automatically chooses a valid attack target, including Couriers, within the search radius.
-   The cast backswing is immediately interrupted upon cast when there are enemies within the search radius.
-   Prioritizes heroes over other units. Uses auto-attack rules to decide for attack targets.
-   Does not target Roshan, buildings, wards, allies, sleeping, invulnerable, hidden or attack immune enemies.
-   Treats creep-heroes as creeps.
- When cast while already attacking a target, Troll Warlord sticks to that target, even if it is Roshan, buildings, wards, or an ally.
-   Troll Warlord only switches the current attack target when it dies, or becomes unattackable from turning invulnerable or attack immune.
-   Toggling Berserker's Rage .
-   Whirling Axes (Ranged) and Whirling Axes (Melee).
-   Other abilities with 0-cast point or instant cast time can also be cast while attacking.
-   While Battle Trance is active, Troll Warlord also does not need to turn to cast the aforementioned abilities within its cast range.
- While attacking, Troll Warlord becomes almost fully uncontrollable. Grants Troll Warlord haste and phased movement, while completely ignoring taunts.
-   Fear sources stop him from attacking and cause conflicting movements.
-   When no enemies are nearby, he becomes controllable and can be affected by movement speed slows again, until another visible enemy enters the search radius.
- Prevents Troll Warlord from dying by setting his minimum health to 1. This affects the following things:
-   Troll Warlord cannot die to damage, including HP removal sources:
-     False Promise's delayed damage.
-     Stops Ice Blast kill health threshold from killing him.
-   However, it does not protect him against certain instant kill sources:
-     Culling Blade's kill threshold
-     When Wraith Delay expires.
- Damage received is not reduced, all damage events still register the full damage.
- Battle Trance can only be dispelled by an ally Dismember or an ally Supernova.
-   Also allows Battle Trance to be cast while stunned, cycloned, taunted, slept, hidden, or during forced movement.
-   Does not allow it from being cast while silenced, hexed or prevented from acting.
-   Troll Warlord is unable to this ability upon learning the talent.
- Troll Warlord is one of the oldest heroes from the original DotA in Reign of Chaos DotA.
- Jah'rakal's lore and certain dialogue lines make several references to Internet trolls, a type of identity or role assumed by certain Internet users.
- Troll Warlord's alternate name in DotA was Cory Clark a nod to the famous internet troll.
- Battle Trance's <sm2>weapons_hero_troll_warlord_battle_trance_cast.mp3</sm2> sound effect is based on <sm2>vo_troll_warlord_troll_anger_10.mp3</sm2> this and <sm2>vo_troll_warlord_troll_failure_03.mp3</sm2> this line combined.
- Whirling Axes's cast response <sm2>vo_troll_warlord_troll_whirlingaxes_05.mp3</sm2> "Axes of evil." is a reference to the term "Axis of Evil" which former U.S. president George W. Bush coined and used many times during his presidency.
