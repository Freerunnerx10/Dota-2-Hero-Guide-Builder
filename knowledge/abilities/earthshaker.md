# Earthshaker

Wiki page last edited 2026-08-08.

## Fissure (`earthshaker_fissure`)

Slams the ground with a mighty totem, creating an impassable ridge of stone while stunning and damaging enemy units along its line.

Official notes:
- Creeps will wait for Fissure to disappear. They will not attempt to walk around it.
- Fissure is not blocked by Linken's Sphere.

Wiki notes:
- The fissure is created using many segments lined up in front of Earthshaker. The amount of segments determines the total effective range of the Fissure.
-   Every unit, except wards and buildings, within that radius upon cast is pushed aside.
- The stun and damage are applied in a circular shape around each segment. This means the total damage/stun radius consists of multiple overlapping circles, and not a smooth line.
-   A unit can only be hit by one instance per cast, even when within the damage/stun radius of multiple segments.
- Fissure first applies the debuff, then the damage.
- Units with flying movement (e.g. Arctic Burn) or unobstructed movement (e.g. Spectral Dagger) are not blocked by Fissure.
-   They still are fully affected by it otherwise when hit. They are pushed aside, stunned and damaged.
- Non-player-controlled units (i.e. lane creeps) do not try to path around the Fissure, but simply walk against it as if it is not there.
-   This effectively causes them to get stuck, until they change directions (e.g. when being aggro'd), or until the Fissure dissipates.
-   The aura grants its caster phase and unobstructed movement, while also allowing the caster to path through Fissure.
-   The caster also may path through anything while standing on the Fissure and for a short time after leaving its area.
-   For Earthshaker, as long as he has the active, he has phased movement and can path through all created Fissures, regardless of faction. This is innate to Earthshaker.
-   A unit can only be hit by one instance of Aftershock per cast, even when within the damage and/or stun radius of multiple segments or multiple different Fissures.

## Enchant Totem (`earthshaker_enchant_totem`)

Empowers Earthshaker's totem, causing it to deal extra damage and have 100 bonus attack range on the next attack.

Official notes:
- Bonus damage is based on base damage and that given by primary attribute.

Wiki notes:
-   Grants attack range bonus based on the caster's attack range type.
-   Grants flat bonus attack damage based on the caster's main attack damage. Does not further increase bonus attack damage.
-   The Enchant Totem buff is only used up upon successfully hitting a target.
-   Missed attacks, destroying items or Runes does not dispel the buff.
- Cos Has a cast backswing of 0.6 with equipped.
- [Scepter] Enchant Totem turns into an area-targeted ability. It may only target the ground or self.
-   automatically targets self.
-   The targeting reticule shows the radius of Aftershock, even when it has not been learned yet.
- [Scepter] When ground-targeted, it has no cast point or cast backswing.
-   During the leap, Earthshaker is fully disabled and prevented from acting.
-   While in the air, other units may pass below Earthshaker.
-   The ability counts as cast as soon as the leap starts. However, Aftershock and the totem buff are applied upon landing.
-   The leap can not be dispelled even when caster is dead. And Aftershock will still trigger at the cast location.
-   Getting disabled during the leap does not prevent the Aftershock and the totem buff from being applied.
-   Getting hit by other sources of forced movement causes the leap's trajectory to change, but it is not interrupted. However, it causes the ability to not apply Aftershock or the totem buff upon landing.
-   The ability is fully and immediately canceled when being affected by upward movement, teleport, root, and leash sources.
- The Enchant Totem buff grants the caster cleave for its duration if the caster's attack range type is melee.
- Cleave damage has the following properties:
-   It counts as spell damage. However, it has the following flags:
-     No-spell-lifesteal flag, preventing its damage from utilizing spell lifesteal.
-     No-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
-   Cleave damage is based on the attack damage value of the cleaving unit, and can be reduced by damage block.
- The complete cleave area is shaped like an isocseles trapezoid in front of the attacking unit.
-   Multiple sources of cleave fully stack and work independently.
-   Does not cleave upon attacking wards, buildings or allied units. Couriers, wards and buildings are unaffected by cleave.
-   Despite the visual effect, the cleave damage is applied instantly in the whole area.

## Aftershock (`earthshaker_aftershock`)

Causes the earth to shake underfoot, adding additional damage and stuns to nearby enemy units when Earthshaker casts his abilities.

Official notes:
- Using items does not trigger Aftershock.

Wiki notes:
- Aftershock first applies the stun debuff, the spell damage, then the effects of the triggering ability.
- The stun does not stack with the stun of Fissure. It follows the regular rule of stuns — the longer stun overrides the shorter one.

## Echo Slam (`earthshaker_echo_slam`)

Shockwaves travel through the ground, damaging enemy units.  Each enemy hit causes an echo to damage nearby units. Real heroes cause two echoes.

Wiki notes:
- Each enemy within the initial search radius sends echo waves toward other enemies within the echo search radius.
-   Treats clones as heroes, illusions and creep-heroes as creeps.
-   Does not affect wards and buildings.
- The echo search radii are centered around each unit hit by the initial damage.
-   Echo waves are sent out to every enemy unit within the search radius, even if the target dies from the waves, except to the unit itself.
-   This also means when only one enemy is within the radius, it takes no damage, since it cannot send echoes to itself.
- Fully affects invisible, untargetable units and units in the Fog of War.
- Only the base damage fully affects Couriers and sends out echo waves upon hit.
- Can deal the following amount of damage (before reductions) when hitting a certain amount of heroes, with no other units nearby:
- Cos Has a cast backswing of 1.03 with the equipped.
-   A 10.5-second is placed on every enemy damaged by Echo Slam, even without having Planetfall equipped.
-   If an enemy dies with this modifier, they are counted by the Arcana's kill counter for unlocking the Burning Descent style.
-   The is applied on enemies killed by Echo Slam, which is responsible for the custom death effect of the Arcana.
- His's response <sm2>vo_earthshaker_erth_ability_echo_03.mp3</sm2> "Chaos Dunk!" is a reference to the freeware RPG game "Barkley, Shut Up and Jam: Gaiden".
- Earthshaker is possibly named after the weapon "Earthshaker" from World of Warcraft, known for its AoE stun.
- Like the parts of some Heroes' default cosmetics, Earthshaker's default Nishian totem has a rune that resembles the Dota 2 logo, possibly symbolizing the war of the Ancients.
- <sm2>vo_earthshaker_erth_move_09.mp3</sm2> "The earth moves under my feet!" is likely a reference to Carole King's song - "I Feel the Earth Move", which is among the biggest mainstream pop hits of 1971.
- Earthshaker seems to have several voice lines that make references to vulgar slang, especially slang that pertains to sex.
-   One of his rival voice lines towards Clockwerk, <sm2>vo_earthshaker_erth_rival_13.mp3</sm2> "Clock-blocked!", comes from the slang term cockblock. To cock-block someone is to interfere with and prevent another from proceeding with their sexual activities.
-   His voice line <sm2>vo_earthshaker_erth_rare_01.mp3</sm2> "Did the earth move for you, too?" is a reference to the very same phrase that inquires about how one's sexual partner felt during .
-   The earth moving is a metaphor for the intensity of their sexual experience.

## Slugger (`earthshaker_slugger`)

Enemies killed with Enchant Totem or Earthshaker's other abilities are sent flying, dealing damage to enemies they hit.
