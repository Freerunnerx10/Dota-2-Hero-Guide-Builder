# Luna

Wiki page last edited 2024-11-21.

## Lucent Beam (`luna_lucent_beam`)

Calls a beam of lunar energy down upon an enemy, damaging and briefly stunning them.

Wiki notes:
- Luna's glaive emits particles during the cast time, visible to everyone.
- Provides 200 radius ground vision around the affected target for 3 seconds.
-   Does not launch additional instant attacks on the same unit per cast when there is only a single target.
-   Despite the description, it neither launches Moon Glaives upon cast nor relies on Moon Glaves to be leveled to launch the instant attacks.
-   The instant attacks originate from the targeted point or unit, they can proc any attack modifiers and on-hit effects normally (including Moon Glaives). They do not have True Strike, but ignore disarms.
-   The attacks do not target invisible units but can target units in Fog of War.
-   For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.

## Lunar Orbit (`luna_lunar_orbit`)

Creates 4 glaives that rotate 225 radius around Luna. Any enemy unit that collides with a glaive will take a percentage of Luna's Attack Damage.

## Moon Glaives (`luna_moon_glaive`)

Empowers Luna's glaives, causing her attacks to bounce between enemy units. Deals less damage with each bounce.

Official notes:
- Moon Glaives do not proc any attack modifier except Critical Strikes.

Wiki notes:
-   The bouncing glaives travel at the same speed as the leading attack's projectile and can be further increased by attack projectile speed bonuses.
-   With Luna's default attack projectile speed, the bouncing projectiles travel at a speed of .
- Despite its identical appearance to Luna's normal attack, the bouncing projectile deals physical spell damage. They are not instant attacks.
-   These projectiles also neither trigger any attack modifier nor on-hit effects. Evasion has no effect on them.
-   Does bounce to but does not damage ethereal units.
- The spell damage value is based on the attack damage value calculated for the leading attack during its attack point.
-   It has the following flags:
-     No-spell-lifesteal flag, preventing its damage from utilizing spell lifesteal.
-     No-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
-   Not affected by the actual damage taken (after reductions) by the target.
-   Not affected by other conditional attack damage bonuses (e.g. Pierce) as well.
-   However, the damage value fully works with critical strike and quell sources, since these are included in the initial attack damage calculation.
-   The projectiles' damage is still affected by damage block sources and Bulwark, but not Resonant Pulse.
-   For how much damage each Moon Glaives bounce deals (before reductions) to the affected target(s), please refer to the chart below.
- Can bounce back to the same units if it already hit all other nearby units.
-   Cannot bounce to invisible units and units in the Fog of War.
-     Can bounce to untargetable units from Book of Shadows and Shadow Realm.
-   Does not bounce to wards, Couriers and allies, but it does bounce off of them when attacking them.
-   Fully works against buildings.
- Upon learning, Luna's glaive permanently emits blue particles, visible to everyone.
- For melee attacks, Moon Glaives uses a projectile after the primary attack.
- [Shard] Adds an active component to Moon Glaives, with the passive effects still present.
-   The glaives are phased and are invulnerable that self-rotates in 0.133 seconds per revolution.
-   The glaives can be seen even when Luna is invisible or in the Fog of War.
-   Although the glaives are performing the instant attacks, the damage is sourced to Luna.
-   These instant attacks neither proc any attack modifiers, nor on-hit effects. They have True Strike, but completely ignore disarms.
-   For melee units, if the enemy target is range farther than the attacker's range, the attack will always miss.
-   Successive casts refresh its active duration, but do not respawn the active glaives.
- The active glaives neither collides with invulnerable nor hidden units.
-   Fully affect enemy Couriers.
- [Shard] Applies generic incoming damage reduction on Luna while active. Stacks additively with other sources of generic incoming damage manipulation.
-   Reduces all damage types Luna receives, except from damage flagged as HP removal (e.g. Heartstopper Aura).
- The sound effects of the active glaives while damaging enemies are audible for Luna, including damaging invisible enemy units and damaging units through the Fog of War.

## Lunar Blessing (`luna_lunar_blessing`)

Grants attack damage to Luna and nearby allied heroes within 1200 range, with Luna receiving double the attack damage bonuses. At night, Lunar Blessing is global, and Luna is blessed with bonus night vision.

Wiki notes:
- Grants ally heroes regular flat bonus attack damage.
-   The self bonus factor only affects the flat bonus attack damage.
- Affects invulnerable, but not hidden units.
-   Treat creep-heroes and clones as heroes.
- Upon learning, Luna emits very faint pulsing particles around her.

## Eclipse (`luna_eclipse`)

Showers random nearby enemies with strikes from Luna's current level of Lucent Beam. These beams do not stun their targets, and there is a maximum number of times that a single target can be struck. Also turns day into night for a short time.

Official notes:
- Eclipse doesn't work if Luna doesn't have any points in Lucent Beam.
- Beams will stop if Luna is killed.
- Will not hit invisible units.
- There is a 0.6 seconds gap between beams, 0.3 seconds with scepter.

Wiki notes:
-   Time of Day modifying abilities has the following priorities: Supernova ➤ Eclipse ➤ Dark Ascension.
-   However, it does not interfere with the nighttime caused by Dark Ascension in any way — they do not cancel or pause each other's nighttime.
- Eclipse's beams deal damage based on the current level of Lucent Beam.
-   If it is not leveled, or if the caster does not have Lucent Beam, Eclipse deals no damage. Eclipse notes fully apply.
-   The maximum possible damage to a single target (before reductions) on each level of Lucent Beam is:
- Does not hit invisible units and units in the Fog of War.
- Successive casts of Eclipse work independently of each other.
- When Luna dies, Eclipse ends prematurely. However, the nighttime it created persists.
- Luna's glaive emits particles during the cast time, visible to everyone.
- [Scepter] Adds area-targeting functionality to Eclipse. It may be unit-targeted on an ally or ground-targeted.
-   automatically targets self.
-   When targeting an ally, it follows that ally like how a regular cast follows Luna.
-     Can target any allied units, including Couriers, except for wards and buildings.
-     Eclipse ends when the targeted ally dies, instead of Luna.
-   When ground-targeted, it stays stationary at the targeted point.
-     Eclipse still ends prematurely when Luna dies.
-   The stun duration is not based on Lucent Beam's stun and is applied regardless of Lucent Beam's ability level.
-   Eclipse's beams first apply their damage, then the debuff.
-   Learning this talent immediately updates all currently active Eclipse instances.
- In DotA, Luna was a Night Elf. Night elves are a prominent race in the Warcraft universe, so this change was likely made to avoid copyright issues with Blizzard.<ref>[http://wowpedia.org/Night_elf Night Elves, the race Luna belongs to in DotA]</ref>
- Luna's lore, quotes, accent, and reverence for Selemene derive largely from the Celts. Celtic lore heavily features warrior queens, who were often associated mystically with the moon.
- The name Luna means moon in Latin, Spanish, Italian, Russian, Romanian and Bulgarian.
- Her mount's name is Nova.
