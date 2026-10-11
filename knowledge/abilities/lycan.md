# Lycan

Wiki page last edited 2026-05-05.

## Summon Wolves (`lycan_summon_wolves`)

Summons 2 wolves to aid Lycan in battle. At level 3, wolves gain Permanent Invisibility, and at level 4 wolves gain Cripple that gives 20% chance to cripple the target, causing 8 damage per second and lose 60 attack speed for 4 seconds.

Official notes:
- Using this spell will replace currently active summoned Wolves.

Wiki notes:
-   However, it does not replace wolves from a previous cast that are dominated by enemies.
- Grants Lycan Wolves the following abilities at the following Summon Wolves levels:
-   Level|3 Invisibility
-   Level|4 Cripple
-     It also neither updates the current summoned wolves' ability values nor grants them new abilities.
- Lycan Wolves always spawn in the same formation, 200 range in front of Lycan, and with a 120 range between the wolves.
-   Lycan is always at the center of the line of the first two spawned wolves.
-   The wolves face the same angle as Lycan.
- Has a cast backswing of 0.6 during Wolf Form.
-   The lane for the spawned wolf is selected at complete random each time.
-   If Summon Wolves is not learned, the Lane Wolf does not spawn.
-   The Lane Wolf has the lowest target priority than any other unit, so they are targeted by auto-attacks last.
-   The Lane Wolf spawns even while Lycan is dead.
- [Shard] Aside from the Lane Wolf being uncontrollable, it interacts with Lycan's abilities just like a regular Lycan Wolf would:
-   Lycan is considered its owner, the last hits made by the Lane Wolf grant bounty and experience to Lycan.
-   Howl upon cast is applied around it as well.
-   Feral Impulse notes fully apply.
-   Grants Shapeshift's critical strike proc chance, but not the haste speed.
-   The Lane Wolf has Cripple and it can proc on buildings.
-     Does not have Invisibility.

## Howl (`lycan_howl`)

Strikes fear into enemies, reducing armor and attack damage of all enemies within 2000 range of Lycan and his wolves. At night, Howl's armor and attack damage reductions are global.

Wiki notes:
-   Does not apply the ability effects when they are invulnerable or hidden.
- The Howl debuff has the following mechanics:
-   It does not stack. Enemies can only be affected by the debuff once, despite being within range of multiple sources.
-   The debuff can only be applied by the caster, including the caster's Lycan Wolves and Lane Wolves. Other player-controlled units do not apply the debuff around them.
- Applies a flat attack damage reduction based on the affected units' main attack damage. Does not further reduce bonus attack damage.
-   [Talent] Howl now reduces the target's main and bonus attack damage.
-     Does not reduce conditional attack damage bonuses (e.g. Pierce or Shadow Walk).
-     Stacks additively with other total attack damage reduction sources.
- Applies fear only to the following enemy player-controlled non-hero units:
- Treat creep-heroes as heroes.
- Successive casts update the ability values and refresh its duration.
- Howl's sound effects are Global for allies.

## Feral Impulse (`lycan_feral_impulse`)

Increases the HP regeneration and damage of Lycan and all units under his control.

Wiki notes:
- Feral Impulse affects all Lycan's player-controlled units.
-   Does not affect wards and Couriers.
- Does not affect invulnerable units.
- Lycan illusions created by abilities (e.g. Disruption etc.) do provide their owner and units the bonuses.
-   However, Enchanted illusions do not grant Enchantress' units the bonuses, only the illusion itself keeps them.

## Wolf Bite (`lycan_wolf_bite`)

Lycan bites an allied hero or creep-hero, granting them Shapeshift properties. Lycan and the bitten target gain 40% Lifesteal and share the healing effect of Lifesteal with each other as long as they are within 1200 range of each other.

Official notes:
- Wolf Bite cooldown matches the cooldown of the current level of Shapeshift.

Wiki notes:
- The lifesteal component is granted immediately upon cast.
-   Grants regular lifesteal and shared lifesteal to both the caster and the target.
-   However, the lifesteal aura only affects the targeted ally, other player-controlled units owned by the ally do not gain these bonuses.
-   Lifesteal amplification affects shared lifesteal as well, but only if the amplification source is the healed unit.
-   The regular lifesteal works regardless of distance and stacks additively with other lifesteal sources.
- The Wolf Form properties are granted upon finishing the transformation. It relies on Shapeshift to work since it directly uses its values. This affects the following things:
-   Wolf Bite automatically levels up with Shapeshift and cannot be leveled up separately.
-   Applies all effects of Shapeshift based on its current level on the ally, including the transformation time, the base nighttime vision bonus, the critical strike proc chance and the haste speed.
-   Other Shapeshift notes fully apply.
- Treat clones and creep-heroes as heroes.
- Has a cast backswing of 0.6 during Wolf Form.

## Apex Predator (`lycan_apex_predator`)

Lycan and units he controls deal extra damage to neutral creeps.

## Shapeshift (`lycan_shapeshift`)

Lycan assumes his lupine form, granting him critical strikes and added vision at night. During Shapeshift, Lycan moves at increased speed and cannot be slowed.  Movement and critical strike bonuses are also applied to all units under Lycan's control.

Official notes:
- Hex doesn't remove Lycan's movement speed.

Wiki notes:
-   This causes items that use different values for melee and ranged heroes (e.g. Manta Style) to treat the caster as a melee hero.
-   Attack range sources are fully overridden, including passive item bonuses, talents, etc.
- Does not affect invulnerable units and wards.
-   The proc chances of multiple crit sources stack.
-   If two sources of critical strike proc at the same time, the higher multiplier has priority.
-   The critical strike uses pseudo-random distribution.
- Lycan gets his and health increased by the given value. This counts as setting health.
-   Upon losing the buff, his current health stays the same and only the max health bonus gets reverted.
- Shapeshift is fully canceled on death.
- Lycanthropy refers to the ability of a human to transform into a wolf, or gain wolf-like characteristics. The term derives from the Greek word "lykànthropos", which translates to "wolf man", or "werewolf" in English.
- The name Banehallow was derived from a "Warcraft 3" hero unit called Dreadlord.
- <sm2>vo_lycan_lycan_death_05.mp3</sm2> "Was I a wolf who dreamed he was a man?" refers to a quote by Chinese philosopher Zhuangzi - "Now I do not know whether I was then a man dreaming I was a butterfly, or whether I am now a butterfly, dreaming I am a man."
- <sm2>vo_lycan_lycan_rival_26.mp3</sm2> "Are you an air wolf?", refers to the American famous television series "Airwolf", counting this response is said to Gyrocopter.
- <sm2>vo_lycan_lycan_rare_02.mp3</sm2> "Who fears the wolf should fear the forest." is a reference to Russian novelist Fyodor Mikhailovich Dostoyevsky quote from "The Gambler": "Who fears the wolf should never enter the forest".
- <sm2>vo_lycan_lycan_death_11.mp3</sm2> "I thought you were Team Yakov!" is a reference (and pun) to Jacob Black from the Twilight series, who is a werewolf. Fans divide themselves into "teams" by who their most preferred main character is, one of such teams is "Team Jacob".
- <sm2>vo_lycan_lycan_rival_13.mp3</sm2> "One eye is better than none." indicates that Lycan was supposed to have only one functioning eye, with the other one probably covered by an eye patch, as seen in one of the concept arts below.
