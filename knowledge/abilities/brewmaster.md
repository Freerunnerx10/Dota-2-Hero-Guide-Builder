# Brewmaster

Wiki page last edited 2026-05-05.

## Thunder Clap (`brewmaster_thunder_clap`)

Slams the ground, dealing damage and slowing the movement speed and attack rate of nearby enemy units.

Wiki notes:
- Successive casts do not update the current movement speed and attack speed slow instance but refresh the duration instead.
-   The current instance must expire first for the slow values to be updated.

## Cinder Brew (`brewmaster_cinder_brew`)

Rolls a barrel of ale at enemies that damages enemies along its path and spills out at the target location.<br><br>Any enemy in the path or the spill area is drenched in cinder brew, becoming slowed.  If the enemy receives Magic or Pure damage, they will be ignited, extending the duration by 3s and causing them to take damage over time.

Wiki notes:
- Despite the visual effect, Cinder Brew does not launch a single projectile toward the center of the targeted area.
-   Instead, it launches individual projectiles on every enemy and Brewmaster within the area.
-   These projectiles are invisible and disjointable.
-   This means Cinder Brew's targets are decided upon ability cast, and not upon the visible effect reaching the targeted area.
-   It also means that enemies entering the area after the cast are not affected, while enemies leaving the area after the cast are still affected.
-   Does not affect invisible, invulnerable or hidden units.
-     However, it fully affects untargetable units.
-   The debuff may be ignited only once. The debuff still slows after getting ignited.
-   Does not react on abilities with the HP Removal flag (e.g. Heartstopper Aura etc.) and instant attack sources.
- Successive casts onto the same units neither stack nor update its ability values, but refresh the duration instead.
-   Successive casts on an already ignited enemy refresh the ignited debuff instead. The ignition is not reset.
-   Once ignited, the damage interval does not update. The amount of intervals is hard-coded, so it continues to deal damage until the debuff expires.
- The Cinder Brew buff duration can be also ignited when Brewmaster receives any incoming spell damage.

## Drunken Brawler (`brewmaster_drunken_brawler`)

Brewmaster can switch stances based on the elements he controls.<br><br>Whenever Brewmaster casts an ability, he becomes Brewed Up, increasing his stance power by 150% for 5s.  If he casts another ability while Brewed Up, the duration is extended by 2s. After Brewed Up expires, he is hungover and cannot Brew Up again for 9s.<br><br><font color="#9acd32">Earth Brawler</font> gains bonus Magic Resistance and Armor.<br><br><font color="#87ceeb">Storm Brawler</font> gains bonus Evasion and Movement Speed.<br><br><font color="#FF0000">Fire Brawler</font> gains bonus Attack Speed and chance to critical strike.

Official notes:
- Stacks diminishingly with other sources of Evasion.

Wiki notes:
-   ➜ ➜ ➜
-   The particle effects around Brewmaster indicate the current stance he is in.
- Stacks multiplicatively with other magic resistance sources.
-   Evasion uses pseudo-random distribution.
-     Stacks diminishingly with other evasion sources.
-   A critical strike proc is determined during Brewmaster's attack point.
-   When a critical strike procs, Brewmaster uses a specific crit attack animation, and particle effects appear on his weapon.
-   The proc chances of multiple critical strike sources stack.
-     If two sources of critical strike proc at the same time, the higher multiplier has priority.
-   Drunken Brawler's critical strike uses pseudo-random distribution.
- Now grants each Primal Split Brewling their respective Drunken Brawler stances as a passive ability, based on its current level.

## Liquid Courage (`brewmaster_liquid_courage`)

When Brewmaster drops below 50% Health he gains a Status Resistance buff and his movement speed alternates every 1s between being faster and being slower. The effect becomes stronger at lower health, scaling from 0 up to max values at 20% Health.

## Primal Split (`brewmaster_primal_split`)

Splits Brewmaster into elements, forming 3 specialized warriors, adept at survival, each with their own abilities. If any of them survive until the end of their summoned timer, the Brewmaster is reborn.  Each Warrior gains its respective Drunken Brawler stance.

Official notes:
- The Earth Element will carry all auras that the Brewmaster has, as well as True Sight.
- The Fire Element has phased movement.
- When the spell ends, Brewmaster will take the place of an element in this order, assuming they are alive: Earth, Storm, Fire.

Wiki notes:
-   The Brewlings face the same angle as Brewmaster upon cast.
-   Earth and Void are spawned 100 range north and south Brewmaster's cast location respectively.
-   Fire and Storm are spawned 100 range east and west of Brewmaster's cast location respectively.
- Brewmaster is invulnerable and hidden during the split time and duration. Does not apply dispel upon cast.
- During Primal Split, Brewmaster is periodically moved to Earth's position.
-   If Earth dies, Brewmaster is moved to Storm's position; if both Earth and Storm die, he is moved to Fire; if Earth, Storm, and Fire all die, he is moved to Void.
-   In short, Brewmaster is moved according to the following sequence unless he is dead: Earth ➜ Storm ➜ Fire ➜ Void ➜ Earth.
-   [Shard] This affects Brewmaster's re-appearing position when the Primal Split Cancel sub-ability is used as well.
- This Brewling priority and sequence affect the following things:
-   Earth is selected by default upon cast, and can through units in the aforementioned order.
-   Every aura Brewmaster has (e.g. Gem of True Sight etc.) is bestowed around the current Brewling he is moved to.
-   Ability effects that interact with heroes' presence (e.g. Smoke of Deceit, Blur etc.) react on the current Brewling he is moved to.
-   During Primal Split, Brewmaster dies when all Brewlings are killed. The kill is credited to the hero who kills the last Brewling.
-   Once the duration ends, Brewmaster appears at the place of the current Brewling he is moved to.
-   Teleporting abilities (i.e. Relocate) cause the periodic moving of Brewmaster to get canceled, so the notes above do not apply anymore.
- The Brewlings are summoned ancient creep-heroes, making them interact differently with several abilities.
-   The Brewlings are unable to activate runes.
- Casting Primal Split replaces all existing Brewlings from a previous cast or from a Primal Companion cast, creating new ones based on the current level and resetting the cooldown of all Brewlings' abilities.
-   [Scepter] Also resets the cooldown of Primal Companion upon cast.
