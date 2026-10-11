# Templar Assassin

Wiki page last edited 2024-11-21.

## Refraction (`templar_assassin_refraction`)

Templar Assassin becomes highly elusive, gaining a small barrier and bonus to her damage.  The damage and avoidance effects are separate, and have a limited number of instances. If a barrier is consumed, a new one is created as long as there are charges left. If an instance of damage would deal more damage than the remaining barrier, all of the damage is absorbed.

Official notes:
- Damage as HP Removal bypasses Refraction (it won't reduce the charges).

Wiki notes:
- Places two buffs on Templar Assassin:
-   16px Granting instances of damage negation.
-   16px Granting instances of bonus attack damage.
-   The number of remaining instances is visible on both buff icons. The buffs and the visual effects of the ability are visible to everyone.
- Fully negates damage (after all reductions), causing several on-damage effects to not trigger.
-   Refracts the 3 damage types, including self-damage and damage from allies, but not heals and HP Removal effects (e.g. Sunder, Soul Ring etc.).
-   Has a lower priority than False Promise. However, it still loses a charge when combined with the latter.
-   Does not negate any instant kill effects.
- Grants unique flat bonus attack damage.
-   Although the bonus attack damage is displayed on the HUD, Refraction only grants the attack damage bonus when the attack projectile successfully lands on the target, then it reduces 1 attack damage bonus instance.
-   Missed or disjointed attacks do not reduce the attack damage bonus count.
-   Neither loses instances upon attacking allies nor applies the bonus damage to them.
-   Does not provide bonus damage when cast while an attack projectile is traveling, but still uses up one instance upon projectile hit.
- [Talent] Refraction now can be cast while stunned, cycloned, slept, taunted, hidden or while being affected by forced movement sources.
-   It still cannot be cast while silenced, hexed or prevented from acting.
-   Templar Assassin is unable to this ability upon learning the talent.

## Meld (`templar_assassin_meld`)

Templar Assassin conceals herself, becoming invisible as long as she remains still. If Meld's invisibility is broken by attacking an enemy, Lanaya's attack will deal bonus damage to the enemy and reduce their armor for 6 seconds. Bonus damage and debuffs from Meld are applied to all enemies in the Psi Blades split range.

Official notes:
- Meld is broken by any action other than staying in position or channeling Psionic Projection.
- Meld's armor reduction does not work against towers.

Wiki notes:
-   She can turn, pick up, drop, or attack items without breaking the invisibility, considering she does not move while doing so.
-   The invisibility is lost upon reaching the cast point of abilities, upon landing an attack, or upon moving.
-   Forced movement sources also cancel Meld if moved horizontally.
-   After an attack projectile has been launched, Templar Assassin can perform any action without losing invisibility.
-   However, if the projectile misses or is disjointed, the invisibility is lost at the moment it misses.
- Does not break invisibility in the following conditions:
-   Upon a Psionic Projection cast.
-   Upward movement sources and teleporting effects (e.g. Reverse Polarity).
- Templar Assassin's next attack which connects with a unit applies the Meld effects.
-   [Talent] Stacks with other bash sources, with its duration following the regular rule of stuns — the longer one overrides the shorter one.
- The Meld damage is dealt in a separate damage instance and counts as attack damage.
-   Since it is applied separately, it does not trigger attack modifiers (e.g. crit or lifesteal) or Psi Blades.
-   Killing a unit with the Meld damage also does not trigger Psi Blades as well.
- Neither the bonus damage nor the armor reduction from Meld affects buildings.
- Multiple instances of the armor reduction debuff fully stack.
-   However, successive casts before the previous Meld attack projectile landed does not apply its effects on the next attack.

## Psi Blades (`templar_assassin_psi_blades`)

Templar Assassin's psi blades slice through the attacked unit, splitting and damaging enemy units directly behind it, while gaining bonus attack range. For each unit it damages, the split damage is reduced by a percentage.

Official notes:
- Split damage hits invisible units.
- Attack effects like Bash will only be applied to the main target.

Wiki notes:
-   The spill area starts at the attack target's location and extends beyond them.
- Does not perform instant attacks. The projectiles deal regular spell damage.
-   Attack modifiers are only applied to the primary target.
-   The initial spill damage equals the amount of damage the primary attack target took from the attack (after reductions). The attack's damage value is determined during Templar Assassin's attack point.
-   This also means that the initial spill damage can be increased by critical strike, quell, and bash sources.
-   Conditional attack damage bonuses (e.g. Javelin damage proc) are not applied.
- Psi Blade's damage has the following flags:
-   No-spell-lifesteal flag, preventing its damage from utilizing spell lifesteal.
-   No-spell-amplification flag, preventing its damage from being amplified with spell damage amplification.
-   However, it still affects all enemies within its area, applying a 0 damage instance to further targets.
-     Fully procs on damage effects, such as Corrosive Skin, except for abilities which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Templar Assassin's position is checked as the projectile hits the target, not upon launching.
- Psi Blades spill damage when attacking allies or wards which use flat health (e.g. Plague Ward).
-   Spill damage can hit Courier and invisible units.
-   It spills an instance of 0 damage when attacking wards that require a fixed amount of attacks to be destroyed.
-   Despite the visual effects, Psi Blades do not spill damage when attacking buildings.

## Trap (`templar_assassin_trap`)

Springs the trap nearest to Templar Assassin, slowing nearby enemies. <br><br>If the ability is in alt-cast state, springs the trap that is closest to the mouse cursor.

Wiki notes:
-   Upon leveling Psionic Trap for the first time, it has disabled by default.
-   With Alt-Cast activated, this ability activates the Psionic Trap nearest to the cursor rather than the one closest to Templar Assassin.
- Does not interrupt Templar Assassin's channeling abilities upon cast.
- Cannot be cast when there are no Psionic Traps present.
- The damage is only applied when the trap is fully charged.
-   The trap visually changes once fully charged. Its outer ring starts black and turns white once fully charged.
-   The damage values are always based on the current level and talent upgrades upon triggering the trap, and are not set upon spawning the trap.
-   The damage is sourced to Templar Assassin and not the trap itself.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
- Multiple instances of the debuff do not stack but get refreshed instead.
-   When refreshed, the movement speed slow and damage values get updated based on the trap charge time.
- Traps can always be denied regardless of its health values.

## Psionic Projection (`templar_assassin_trap_teleport`)

CHANNELED - Allows Templar Assassin to teleport to any Psionic Trap after channeling for 2 seconds, detonating it upon arrival as if it was fully charged and instantly dealing 400 bonus damage. Channeling Psionic Projection does not break Meld.

Wiki notes:
- After the channeling time, Psionic Projection moves Templar Assassin to the closest Psionic Trap's coordinates from the targeted point, then the trap is detonated.
-   Therefore, it does not disjoint projectiles upon teleporting.
-   Unlike Teleport, Templar Assassin may purchase items from shops if she is within the shop trigger range.
- If the channeling is interrupted, the ability does nothing, and goes into cooldown while consuming mana.
- Trap notes fully apply.
-   Casting this while traps are not present does nothing, the ability also goes into cooldown while consuming mana.
- Does not break Meld's invisiblity upon cast.

## Psionic Trap (`templar_assassin_psionic_trap`)

Templar Assassin places mystical traps that invisibly monitor enemy movement. When sprung at her command, they exert a slowing influence of 20%% in a 400 radius. Trap movement slow charges up to 50%% after 3.5 seconds. Deals damage after 3.5s.

Official notes:
- Traps last indefinitely.
- They have invisibility that fades in over 2 seconds and spell immunity. They take 2 hits to kill by ranged heroes, 1 by melee heroes, and 4 by creeps.
- Traps have 250/250 vision range and don't prevent neutral camps from spawning.

Wiki notes:
-   Psi Blades notes fully apply, it treats the denied Psionic Trap as the attack target's location, and the spill area extends beyond.
- Psionic Traps apply their effects on enemies when they are triggered by either Trap, Psionic Projection or the ability from the trap itself.
-   The traps do not apply their effects when they are destroyed by attacks, or by detonating when exceeding the maximum allowed trap count.
- Psionic Traps do not block neutral creep camps.
- In DotA, Templar Assassin makes numerous references to the game "Starcraft", another famous RTS game by "Blizzard". Her ability to manipulate psionic energy, the Psi Blades she wields, and the mention of her master being originally from Aiur in her DotA biography all apply to the Protoss, one of the three main races of the game. The description of Meld also describes it as the "Art of Shakuras". In "Starcraft" lore Shakuras is the capital of the Lenassa clan which is part of the Nerazim faction better known as Dark Templar. Lenassa templars are wearing cloth shrouds on their faces, and have purple warp blades and purple eyes.<ref>https://starcraft.fandom.com/wiki/Lenassa</ref>
- Upon triggering a Psionic Trap, <sm2>vo_templar_assassin_temp_psionictrap_04.mp3</sm2> "It's a trap!" is a reference based on Star Wars' Admiral Ackbar's quote from "Return of the Jedi."
- The response <sm2>vo_templar_assassin_temp_rare_02.mp3 </sm2> "My body is a temple for which I will kill." is a reference to the bible verse John 2:19-22.
- Upon killing Snapfire <sm2>vo_templar_assassin_temp_rival_29.mp3</sm2> "Alright then, keep your secrets." is a reference to Frodo's quote in the 2001 film "The Lord of the Rings".

## Inner Peace (`templar_assassin_inner_peace`)

When remaining stationary and not taking damage for 0.25s, Templar Assassin begins meditating, gaining health and mana regeneration, reaching the maximum bonus after 2.05s of meditating.
