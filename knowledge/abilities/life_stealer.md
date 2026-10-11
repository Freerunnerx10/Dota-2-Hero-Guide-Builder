# Lifestealer

Wiki page last edited 2026-08-25.

## Rage (`life_stealer_rage`)

Launch into a maddened rage, becoming Debuff Immune, increasing magic resistance and gaining movement speed. DISPEL TYPE: Basic Dispel

Wiki notes:
- Upon cast, Rage first applies the debuff immunity, then the basic dispel.
- Stacks multiplicatively with other magic resistance sources.

## Open Wounds (`life_stealer_open_wounds`)

Lifestealer rends an enemy unit, slowing the victim's movement speed and allowing all allies to regain health for a percentage of the damage they deal to that unit. The victim recovers movement speed over the duration.

Official notes:
- Open Wounds slows over 8 different steps: 50% / 50% / 40% / 30% / 20% / 10% / 10% / 10%, with the slow decreasing one step per second.
- The amount healed is amplified by Lifestealer's Health Restoration Amplification.

Wiki notes:
-   Treat creep-heroes as creeps.
-   Successive casts on the same target neither stack nor allow the debuff to spread, but refresh its movement speed slow values and duration.
-   Each Open Wounds debuff can only spread once. It cannot spread to the same unit again per cast.
-   The debuff also does not spread while reaching the damage threshold with no valid targets within its search radius.
- The spreading is not limited to the unit Open Wounds was cast on, the Open Wounds debuffs created via spreading can spread as well.
- The debuff can spread onto invisible units and units in the Fog of War.
-   Does not spread to invulnerable units.
-   Neutral creeps are not aggro'd when the debuff is spread onto them.
- The heal values are considered as lifesteal, and can still be subjected to lifesteal manipulation.
-   Stacks additively with other lifesteal sources.
-   Casting instant kill sources (e.g. Transmute) on a unit affected by Open Wounds heals the caster based on the affected target's health.
-   Spell damage from heals the caster as lifesteal.
- The spread damage threshold condition still applies for the aforementioned damage sources.
- Does not heal from and count the following damage sources to its damage threshold:
-   Damage flagged as HP Removal and/or self-damage, except for Corrosive Skin and Fatal Bonds.
-   Damage damage dealt by buildings, wards, neutral creeps, or the affected target's allies.
- The health as bonus damage is only applied to attacks done by heroes.
-   Treats attack from clones and illusions as heroes, attacks from creep-heroes as creeps.
-   The damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to the hero's attack damage.
-   The attack damage bonus values are considered by lifesteal, critical strike, and cleave, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
-   The conditional attack damage bonus does not affect Roshan.
- Open Wounds first apply its damage (after reductions), then heal based on the damage dealt.

## Feast (`life_stealer_feast`)

Lifestealer's attacks deal damage and provide heal for a percentage of his target's max health. He gains permanent max HP whenever he kills a unit.

Official notes:
- Works on allies and enemies. Does not affect Roshan.
- The heal is independent of the damage.
- Break disables the gaining of new stacks.
- Break does not disable the bonuses from existing stacks.

Wiki notes:
- Therefore, the healing value is not affected by the following:
-   Damage-negating sources (e.g. Refraction).
-   Damage block sources.
-   Incoming damage manipulation on the affected target.
- Does not heal from attacking ward-type units, Roshan, buildings and ally units.
- The health as bonus damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Lifestealer's attack damage.
-   The attack damage bonus values are considered by lifesteal, critical strike, and cleave, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- Feast first self-heals, then apply its attack damage.
-   The percentage-based heal per hit is affected by lifesteal manipulation but not heal manipulation.

## Ghoul Frenzy (`life_stealer_ghoul_frenzy`)

Passively grants Lifestealer Attack Speed.

## Infest (`life_stealer_infest`)

Lifestealer infests the body of a target unit, becoming undetectable, and healing for a portion of his max hitpoints every second while inside. He can then explode from the host body, dealing damage to nearby enemies. If the infested unit is an enemy creep or a neutral creep, he can take control of the unit's ability to move and attack, and the creep loses a portion of their max hitpoints over time. Does not work on enemy heroes. DISPEL TYPE: Basic Dispel

Official notes:
- Lifestealer gains experience while under the effects of Infest.
- Creeps that are controlled while Infested gain Infest's movement speed bonus.
- Does not trigger spell reflect.
- Infest can be used on Ancient creeps.

Wiki notes:
-   Unlike a regular basic dispel, Infest also dispels various buffs (e.g. or Recall) on Lifestealer.
- During Infest, all of Lifestealer's abilities are hidden, while Infest is replaced by the Consume sub-ability.
-   Lifestealer is now invulnerable, hidden, spell immune, and is periodically moved to the host's current position. This affects the following things:
-     Upon Infest ending in any way, Lifestealer reappears at the host's current location.
-     Every aura Lifestealer has (e.g. Radiance) is bestowed around the host.
-     Ability effects that interact with heroes' presence (e.g. Smoke of Deceit, Marksmanship) react on the host's presence.
-     Relocate forces Lifestealer out of the Infested unit, dealing its area damage.
- The following effects are applied to the Infested unit:
-   Grants and health bonuses by the given value. This counts as setting health.
-     Does not increase the health of ancient creeps.
-     Cannot Infest spell immune units.
-   If the affected target is a hero, including illusions and creep-heroes, it grants percentage-based movement speed bonus to the affected target.
-   If the affected target is a creep, Lifestealer automatically takes control of it, turning it into his unit.
-     The controlled creep also retains its health bar colors for camouflaging purposes.
-     It also can be dominated (e.g. Holy Persuasion) normally, with its source ability notes fully apply. Lifestealer can only cast Consume in this case.
-     For Minor Imps, despite being uncontrollable, the Minor Imp continues its attempt to move to the last known location of its set target.
-   The affected unit also receives a , which creates the visual effect above it, visible to allies only.
- Infest also has the following cast restrictions on units:
-   Level|1+ Can be cast on, but cannot control ally heroes and ally creep-heroes.
-   Level|2+ Can be cast on and control ancient creeps.
-   Cannot be cast on Roshan, Couriers, Undying Zombies, wards, buildings, enemy heroes and enemy creep-heroes.
- Reinforced units receive less damage (before reductions) from the infested creep.
- The ability's cooldown starts upon leaving the infested unit, not upon cast.
- [Scepter] Infest can now be cast on enemy heroes and creep-heroes.
-   Does not increase the health or movement speed of such targets, but disarms them.
-   Although having a limited duration on these targets, Lifestealer still may use Consume to leave the host earlier.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, but completely ignore disarms.

## Consume (`life_stealer_consume`)

Lifestealer eats the host body from the inside out, exploding from within.

Wiki notes:
-   If the infested target is a creep, and Lifestealer takes control over it, it also appears in the infested unit's HUD, in the next available ability slot.
- Consume only instant kill creeps upon cast.
- Applies the radius damage instantly even when the Infested unit dies before Lifestealer consumes it.
- Replaces <span class="image-link">link=Lifestealer|alt=|class=noprint|16x16px Infest</span> until the sub-ability is used, or until Lifestealer gets out of the host in any way.
-   If the infested target is a creep, and Lifestealer takes control over it, it also appears in the infested unit's HUD, in the next available ability slot.
- Consume only instant kill creeps upon cast.
- Applies the radius damage instantly even when the Infested unit dies before Lifestealer consumes it.
- <div style="display:inline-block; white-space:normal; padding:2px; border-radius:3px; line-height:15px; font-weight:bold; color:#FFF; text-shadow:1px 1px 2px #000; vertical-align:text-top;"><span style="font-size:72%;"><span style="font-weight:bold; color:#FFF; text-shadow:1px 1px 2px #000;">SPELL STEAL</span></span></div> If there are multiple sources of Infest on the same target, the first Consume cast causes both sources to be ejected from the affected target and damages the first caster who cast Consume.
- Lifestealer's fun/alternate name in DotA was Gollum, a significant character in the "Lord of the Rings" and "Hobbit" book series.
-   The references to Gollum are kept up in Dota 2:
-     Just like written in Lifestealer's lore, Lifestealer is no longer the former self he was, but rather a possessed body. Gollum has a similar story. Once being a Hobbit, his soul got corrupted by the ring, turning into the Gollum he is now.
-     Both Lifestealer and Gollum sometimes speak from themselves in plural form ("we", instead of "I"). They also talk to or about a "master".
-     His rivalry line towards Tidehunter <sm2>vo_life_stealer_lifest_rival_15.mp3</sm2> "Tidehunter…I love a bit of raw fish now and again." refers to Gollum's hate towards stewing - or the preparing in general - of fish. Gollum prefers his fish raw and "wriggling".<ref>https://www.youtube.com/watch?v=fYiCPmwOV4A</ref>
