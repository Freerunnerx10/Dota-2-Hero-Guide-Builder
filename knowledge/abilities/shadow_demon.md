# Shadow Demon

Wiki page last edited 2024-11-21.

## Disruption (`shadow_demon_disruption`)

Banishes the targeted unit from the battlefield for a short duration.  Upon returning, two illusions of the banished unit with bonus base damage are created under Shadow Demon's control.

Wiki notes:
-   Does not disjoint projectiles.
-   automatically targets self.
-   Cannot be cast on allies who have from Shadow Demon.
- The following abilities fully affect the target under the effect of the most recent Disruption cast by Shadow Demon, regardless of its source:
-   Shadow Poison adding new stack or increasing its stacks.
-   Casting Shadow Poison Release or losing the Shadow Poison debuff in any way still causes the damage to be dealt.
-   Demonic Purge and Demonic Cleanse's damage and heal respectively.
- Always creates the illusions, even when cast on allies or self.
-   Can be cast on illusions, creating illusions based on the original hero.
-   Does not create illusions if the affected target dies while affected by Disruption.
- When the target turns invisible during Disruption, the visual effects turn invisible as well.
- The illusions are created at the end of the duration. When the target dies during Disruption, no illusions are created.
-   The health of the illusions is determined upon casting Disruption, not upon creating the illusions at the end of the duration.
-   This means any health loss caused by Shadow Demon's abilities during Disruption does not affect the health of the illusions that are about to spawn.
-   All other stats like hero level or current mana are determined upon creating the illusions.
-   The illusions have a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- The illusion spawns 108-distance from the affected enemy hero if the target's collision size is , and 72-distance if its collision size is .
-   Each illusion appears either north, east, south, or west from the hero and faces the same direction as the affected hero does.
- The illusions carry the caster's name, not the targeted unit's player name, revealing that they are illusions when not cast on self.

## Disseminate (`shadow_demon_disseminate`)

Whenever the target takes damage, all enemies, including the target itself if it is an enemy, within 675 range of the target also receive a portion of that damage. Can target enemy and allied units. Effect is paused if the target is hidden by Disruption.

Official notes:
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
-   Can be cast on any units, except wards and hidden units.
-   Can only be cast on ally Couriers.
-   automatically targets self.
- The shared damage is always sourced to Shadow Demon.
-   Therefore, if a unit dies to the damage done by Disseminate, Shadow Demon gets credited for the kill.
- Disseminate spreads damage before all damage manipulations within the radius before the affected target actually receives the damage. The primary target is also affected by the spreading damage.
-   The damage received by the affected target can be affected by the following sources:
-     Incoming damage manipulation the affected target has.
-     Outgoing damage manipulation sourced to Shadow Demon.
- Since it can be affected by incoming damage manipulation sources of the affected target, Disseminate shares the overkill damage value, if the damage source exceeds the affected target's health and killed them.
- Damage shared is the same type as the source damage.
-   Damage shared has the HP Removal flag, therefore do not interact with every on-damage effects (i.e. disabling Blink Dagger).
-   Shares all damage types except HP Removal.
-   Shared physical damage is still affected by magic resistance. However, shared physical damage is not affected by the damage block.
-   Instant kill effects in the form of HP Removal (e.g. Culling Blade) share an instance of 0 damage within its radius.
-     Fully procs on-damage effects such as Corrosive Skin, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Disseminate's damage has the no-reflection flag, preventing its damage from interacting with other sources of damage with the same flag.
- Non-player-controlled units are not aggro'd by the damage.
-   Neutral creeps do not react to the damage.
- Successive casts update the ability values and refresh its duration.
- Despite the ability's description, Disruption neither pauses the duration nor dispel Disseminate.
-   The Disseminate buff or debuff is reapplied based on the remaining Disseminate duration once Disruption ends based on whether either ability is applied as a buff or debuff. This affects the following things:
-   If both 16px 16px|link=Shadow Demon#Disruption abilities are applied as a buff (or debuff) on the affected target, the reapplied duration will result as a buff (or debuff respectively), regardless of the remaining Disseminate duration.
-   If the 16px 16px|link=Shadow Demon#Disruption abilities are applied as a buff and the other as a debuff on the affected target, the buff type of the resulting reapplied remaining duration depends on the difference of the remaining duration.
-   For other situations with Disruption and Disseminate applying either a buff or debuff, please refer to the chart below.

## Shadow Poison (`shadow_demon_shadow_poison`)

Deals damage in a line, and afflicts enemy units with a poison effect. The poison deals 1/2/4/8/16 times the stack damage based on the number of stacks on the target, up to 5 stacks. Additional stacks cause 50 damage each.  This deferred damage is dealt when Shadow Poison's duration is expired, or the Release sub-ability is used.

Official notes:
- Shadow Poison can affect units under Disruption.

Wiki notes:
- The projectile provides 350 radius non-lingering flying vision around the poison cloud as it travels.
-   Provides 300 radius flying vision around each enemy unit it hits, and also upon reaching the maximum travel distance. This vision lingers for 3.5 seconds.
- Fully affects invisible units and units under the effect of the most recent Disruption cast by Shadow Demon.
-   Does not affect invulnerable units or units affected other hidden sources.
-   The poison first applies the debuff or adds 1 stack to an existing debuff, then deals the initial damage.
-   Successive hits on the same unit fully refresh the whole stack's duration.
- Casting Shadow Poison Release or losing the Shadow Poison debuff in any way causes the damage to be dealt.
- From the same source, successive casts update the ability values and refresh the whole stack's duration.
-   From different sources, successive casts increase the stack count of the first applied stack. The damage values are not updated, and therefore the stack damage value is based on the first applied stack.
- The current number of stacks is visible to Shadow Demon and his allies above the affected units. Enemies cannot see it.
-   This number is visually capped at 19, however, the poison has no stack limit and can be stacked infinitely.
-   The current number of stacks is also shown on the debuff icon, which is visible to everyone.

## Shadow Poison Release (`shadow_demon_shadow_poison_release`)

Releases the poison to do damage on all affected enemies. Units under the effect of Disruption can still be affected by Shadow Poison.

Wiki notes:
- Shadow Demon still plays the full ability cast animation when casting this sub-ability while there are no units affected by Shadow Poison.

## Demonic Cleanse (`shadow_demon_demonic_cleanse`)

Cleanses the target allied unit, removing negative buffs for the duration.  At the end of the duration, the unit is healed. Units under the effect of Disruption can still be affected by Demonic Cleanse.<br><br>DISPEL TYPE: Basic Dispel

Official notes:
- Negative buffs are continously removed from the target for the duration of the Cleanse.

Wiki notes:
- automatically targets self.
- Applies a basic dispel on the target upon cast and over its entire duration. The heal is applied after the end of the duration.
-   A unit can only be affected by either Demonic Purge or Demonic Cleanse, but not both.
- Can be cast on invulnerable allies, fully affecting them.
-   Fully affects the target under the effect of the most recent Disruption cast by Shadow Demon, regardless of its source.
-   Cannot be cast on allies affected by other hidden sources.
-   Can only be cast on ally Couriers.
- The heal is bound to the modifier. Therefore, successive casts remove the modifier from a previous cast, triggering the heal, then applying a new instance.
-   The damage increasing talent increases Demonic Cleanse's heal value instead.

## Demonic Purge (`shadow_demon_demonic_purge`)

Purges the target enemy unit, removing positive buffs, and slowing the target for the duration.  The unit slowly regains its speed until the end of the duration, upon which damage is dealt.  Units under the effect of Disruption can still be affected by Demonic Purge. DISPEL TYPE: Basic Dispel

Official notes:
- The slow starts at 100% and decreases over time to 20%.
- Positive buffs are continously removed from the target for the duration of the Purge.

Wiki notes:
-   A unit can only be affected by either Demonic Purge or Demonic Cleanse, but not both.
- Can be cast on invulnerable units, applying the initial dispel and the debuff if the invulnerability can be dispelled.
-   However, if the target is an enemy and if the invulnerability cannot be dispelled, only the initial dispel is applied, and the debuff is not.
-   Fully affects the target under the effect of the most recent Disruption cast by Shadow Demon, regardless of its source.
-   Cannot be cast on enemies affected by other hidden sources.
-   Can only be cast on enemy Couriers.
- The damage is bound to the modifier. Therefore, successive casts remove the modifier from a previous cast, triggering the damage, then applying a new instance.
- [Scepter] Demonic Purge now applies Break on the target as well.
-   The break stops affecting the target before it deals its damage.
- Despite the ability's description, Disruption neither pauses the duration nor dispel Disseminate.
-   The Disseminate buff or debuff is reapplied based on the remaining Disseminate duration once Disruption ends based on whether either ability is applied as a buff or debuff. This affects the following things:
-   If both 16px 16px|link=Shadow Demon#Disruption abilities are applied as a buff (or debuff) on the affected target, the reapplied duration will result as a buff (or debuff respectively), regardless of the remaining Disseminate duration.
-   If the 16px 16px|link=Shadow Demon#Disruption abilities are applied as a buff and the other as a debuff on the affected target, the buff type of the resulting reapplied remaining duration depends on the difference of the remaining duration.
-   With <code>a</code> being the multiplied stack damage and <code>n</code> being the number of stacks being applied.
- In DotA, Shadow Demon's hero name was Eredar. This was removed in his transition to Dota 2 to avoid copyright issues with Blizzard as the Eredar are a race of magic wielders from the Warcraft universe.<ref>[http://www.wowwiki.com/Eredar Eredar, the race Shadow Demon belongs to in DotA.]</ref>
- In earlier versions of DotA, Shadow Demon's in-game model was a Gnoll Warden, a canine-like creature in Warcraft. However, in 6.72 through 6.74, Shadow Demon's model was replaced with a purple Eredar Warlock. From 6.75 onwards, Shadow Demon's model was once again changed to [http://www.wowwiki.com/Archimonde Archimonde]'s Warcraft III model, a blue variant of Eredar Warlock.
-   Shadow Demon's first model in DotA would eventually reused for Arc Warden.
- Shadow Demon's fun/alternate name was "Giblet", innards of birds that are used in cooking.
- All of Shadow Demon's ability sound effects have some of his voice lines interpolated. The used lines are all in the demon language "Ozkavosh".
-   <sm2>vo_shadow_demon_shadow_demon_spawn_04.mp3</sm2> ("Sa nith icha gluth.") is used by <sm2>Shadow Demon Disruption.mp3</sm2> Disruption.
-   The first part of this <sm2>vo_shadow_demon_shadow_demon_attack_12.mp3</sm2> line ("Ozh icha tak izh") is used by <sm2>Shadow Demon Soul Catcher 2.mp3</sm2> Soul Catcher.
-   <sm2>vo_shadow_demon_shadow_demon_failure_01.mp3</sm2> ("Grrrr, Kish!") is used by <sm2>Shadow Demon Shadow Poison 1.mp3</sm2> Shadow Poison.
-   <sm2>vo_shadow_demon_shadow_demon_rival_14.mp3</sm2> ("Ozh icha tak lash") is split up into 2 parts and then used by <sm2>Shadow Demon Demonic Purge 1.mp3</sm2> <sm2>Shadow Demon Demonic Purge 2.mp3</sm2> Demonic Purge.

## Menace (`shadow_demon_menace`)

Shadow Demon's Attacks apply a stacking debuff to the enemy for 8 seconds that increases their damage taken.

Official notes:
- Break disables the application of new stacks.
- Break does not disable the effects of existing stacks.
