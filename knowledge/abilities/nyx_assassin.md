# Nyx Assassin

Wiki page last edited 2026-05-06.

## Impale (`nyx_assassin_impale`)

Rock spikes burst from the earth along a straight path. Enemy units take damage, then are hurled into the air and stunned.

Official notes:
- The spikes move at 1600 units per second, over 750 range.
- Impale cannot be blocked by Linken's Sphere.

Wiki notes:
- Hit units are knocked up 350 range for the initial 0.5 seconds of the stun.
- While in the air, other units may pass below hit airborne units.
- The spike that hits the target releases some dust particles. This visual effect can also be seen in the Fog of War.
-   When Impale hits invisible units, the visual effects below the hit unit are still visible.
- Impale first applies the damage, then the debuff.
- [Scepter] While Burrowed, Impale can be cast without having to face the targeted point or unit.
-   Does not reset the ability's cooldown if cast before Burrowed.

## Mind Flare (`nyx_assassin_jolt`)

Deals damage equal to a percentage of the target's Max Mana and burns part of it away. Deals additional damage equal to a percentage of the damage the target has taken from Nyx Assassin in the last 15s. Resets accumulated damage before applying damage.

Wiki notes:
-   Does not accumulate damage from the following sources:
-     Damage flagged as HP Removal.
-     Damage sources with the no-reflection flag (e.g. Blade Mail).
- The damage counter resets once the ability is cast.
-   Therefore, subsequent casts only count damage dealt since the last time the ability was cast, including the bonus damage instance from Mind Flare.
-   Can be cast on units without points (e.g. creep-heroes and Ogre Magi), dealing just the damage bonus.
- [Scepter] While Burrowed, Mind Flare can be cast without having to face the targeted point or unit.
-   Also targets invisible units and units inside the Fog of War.

## Spiked Carapace (`nyx_assassin_spiked_carapace`)

When activated while above ground, Spiked Carapace reflects and negates damage dealt to Nyx Assassin (max once from each source), as well as stunning the source of the damage. Activating Spiked Carapace will not break Vendetta invisibility. While Burrowed, Spiked Carapace instantly stuns nearby enemies when cast.

Official notes:
- The damage is calculated after all reductions.
- Spiked Carapace will only trigger on damage from other player controlled sources.
- The damage reflected will have the same damage type as it had when it was dealt to Nyx Assassin.
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
- Can be cast without breaking the invisibility of Vendetta, but not other invisibility sources.
- Successive casts do not stack but refresh its duration.
- Only reflects player-based damage directly toward the damage dealer. A unit can only be affected once per buff.
-   Reflects incoming damage before all manipulations. However, damage manipulation on the enemy still affects the damage normally.
-   Reflects the same damage type as received.
-   Reflected Magical damage is affected by damage block as well.
- The reflected damage has the following flags:
-   No-reflection flag, preventing its damage from interacting with other sources of damage with the same flag.
-     Uses the same modifier as Blade Mail, damage returned from the item's active and passive ability deal instances of 0 damage while Spiked Carapace is active.
-     Fully procs on-damage effects on enemies, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
-   No-spell-lifesteal flag, preventing its damage from utilizing spell lifesteal.
-   No-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
- Returns one instance of the same damage type as received to the source.
-   Has a Global reflect range and affects units through both Fog of War and invisibility.
-   Does not return self-inflicted damage and damage flagged as HP Removal.
- Spiked Carapace first applies the debuff, then the reflected damage.
- For Nyx, Spiked Carapace fully negates and reflects the damage instance after all reductions, causing several on-damage effects to not trigger.
-   However, it neither prevents death nor instant kill sources from triggering.
-   Spiked Carapace has priority over damage barriers, negating the damage before it gets absorbed by the barriers.
- Although the damage reflected to enemies is equal to the amount of damage blocked, the effects work independently from each other.
-   This means Spiked Carapace always blocks one damage instance, even when the source is invulnerable.
- Does not work against wards, buildings, creeps and ally units.
-   Since Spiked Carapace has no base damage, hit units are not damaged upon cast.
-   Fully affects lane creeps and neutral creeps.
-   Nyx Assassin still receives the cast buff normally, which can still reflect damage and stun enemies.
-   Enemy units stunned by Spiked Carapace this way do not trigger and cannot be affected by the damage-reflected component again.

## Burrow (`nyx_assassin_burrow`)

Nyx Assassin buries himself beneath the battlefield over a short duration. Once burrowed, Spiked Carapace instantly stuns nearby enemies when cast, the range of Mind Flare and Impale is increased, and Impale's cooldown is decreased. While burrowed, Nyx Assassin is stationary, unable to attack, and invisible. Nyx Assassin gains damage reduction from all damage sources.

Official notes:
- Casting Vendetta will cancel burrow.

Wiki notes:
- Turns Nyx Assassin invisible and phased while burrowed.
-   Fully disables, silences, mutes, roots, and disarms Nyx Assassin, making it unable to do anything.
-   However, Nyx can still be affected by forced movement sources while burrowed, without getting unburrowed.
- While burrowed, Impale and Mind Flare can be cast without having to face the targeted point or unit.
-   Other targeted abilities and items still require facing toward the target, without breaking the invisibility of Burrow.
-   Burrow neither changes Nyx Assasin's facing direction, nor reduces its turn rate.
- Applies generic incoming damage reduction on Nyx Assassin while burrowed. Stacks additively with other sources of generic incoming damage manipulation.
-   Affects all damage types Nyx receives. Does not reduce damage flagged as HP removal.
- The following conditions unburrows Nyx Assassin:
-   Upon Unburrow sub-ability or Vendetta cast.
-   Until its death.
-   Upon losing Aghanim's Scepter.

## Mana Burn (`nyx_assassin_neuro_sting`)

Nyx Assassin's damage on enemies also burns mana as a percentage of the damage dealt.

## Vendetta (`nyx_assassin_vendetta`)

Nyx Assassin becomes invisible and gains a speed bonus. If Nyx Assassin attacks to break the invisibility, massive bonus damage is dealt with the attack that applies a break to the target. Nyx Assassin has 75 additional attack range and a 70% faster attack animation for this attack.

Official notes:
- If a spell is used to break the invisibility, or the invisibility expires, the bonus damage is lost.
- With Aghanim's Shard, the Break is applied before the bonus damage.

Wiki notes:
- The attack out of Vendetta has the following properties:
-   Has True Strike.
- Grants the following bonuses while active:
-   Attack range bonus based on the caster's attack range type.
-     Does not reduce the attack backswing of the next attack.
-   [Talent] Grants unobstructed movement, allowing to path through impassible terrain and trees.
- The bonus damage is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- The invisibility is lost upon reaching the attack point, or the cast point of abilities or items.
-   Does not break invisibility in the following conditions:
-     Casting Spiked Carapace.
-     Nyx can pick up, drop or attack items and runes without breaking the invisibility.
-   For ranged heroes, this is upon projectile hit. Therefore, the bonus damage will not be applied if another action was queued before the projectile hit.
- Successive casts update the ability values to the current level and refresh the invisibility duration.
- Grants phased movement to Nyx, may phase through wards, but not through buildings.
- [Shard] Vendetta now applies generic incoming damage amplification on the affected enemy target upon breaking invisibility. Stacks additively with other sources of generic incoming damage manipulation.
-   Affects only spell damage the affected target receive. Does not amplify the following damage sources:
-     Attack damage.
-     Damage flagged as HP removal.
-     Despite utilizing incoming damage amplification, it does not affect the damage sources that ignore outgoing amplification (e.g. Cleave sources, Damage Return and Moon Glaives).
- Nyx Assassin's original name was Anub'arak, and he was titled "Nerubian Assassin". Both were changed in the transition to Dota 2 due to copyright reasons.
-   Anub'arak is a character of Blizzard's franchise "Warcraft", who first appeared in the campaign "Warcraft III: The Frozen Throne". He was the king of the Nerubians, a race of malevolent arachnids who were slain and raised as undead.
- Nyx Assassin's fun name in DotA was Anoob'arak.
- In Disruptor's splash art you can see the silhouette of Nyx Assassin in the background.
- Nyx Assassin is an insect, not an arachnid (or spider), despite possessing 8 appendages -- 6 are used for walking, and his lore clearly defines him as a member of a race of "telepathic, eusocial insects".

## Unburrow (`nyx_assassin_unburrow`)

Emerge from the burrow.

Wiki notes:
- Interrupts Nyx Assassin's channeling abilities upon cast.
- Instantly reverts all bonuses provided by Burrow.
- Uses a different sound when unburrowing inside the river.
