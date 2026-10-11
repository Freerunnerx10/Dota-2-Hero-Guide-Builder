# Viper

Wiki page last edited 2025-03-23.

## Poison Attack (`viper_poison_attack`)

Intensifies Viper's venom, adding an effect to his normal attack that applies a stacking movement speed slow and magic resistance deduction while dealing damage over time. Stacks up to 6 times.

Wiki notes:
-   Since Poison Attack grants attack range bonus while active, both Autocast and manually casting it uses Viper's current attack range.
- Poison Attack places one debuff on the target, successive attacks increase its stack count, and resets the duration of the entire stack.
-   Does not work against allied units or wards.
-   The number of stacks can be seen on the status buff icon as well.
- For how much magic resistance reduction, damage per second and total damage (before reductions) Poison Attack deals with a certain amount of stacks on each level, please refer to the chart below.
- The magic resistance reduction of Poison Attack stacks additively by itself. However, it stacks multiplicatively with other magic resistance sources.
- The attacks first apply the debuff, then their own damage.
- [Shard] Poison Attack now reduces armor and also applies its effects on buildings as well.

## Nethertoxin (`viper_nethertoxin`)

Viper releases a Nethertoxin at the targeted area. Units in that area take an increasing damage over time based on how long they remain in it. Units in it have their attack speed slowed.

Official notes:
- Multiple Nethertoxins do not stack.

Wiki notes:
- The damage value resets whenever the enemy leaves the radius and enters it again. It does not count accumulated time spent within the radius.
-   However, if the debuff is applied after leveling the ability or the talent, the affected enemy takes the new damage values.
- Multiple instances of Nethertoxin's debuff do not stack.

## Corrosive Skin (`viper_corrosive_skin`)

Viper exudes an infectious toxin that damages and slows the attack speed of any enemy that damages it in a 1200 radius. The acid exudate also increases Viper's resistance to magic.

Official notes:
- Stacks multiplicatively with other magic damage resistance sources.
- Break prevents the application of Corrosive Skin. Does not disable Corrosive Skin application from Nosedive.
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
- Corrosive Skin procs on all 3 damage types, but not self-inflicted damage and HP Removal effects (e.g. Sunder, Soul Ring etc.).
-   Damage procced is dealt to the damage source itself. This means that the damage dealt by abilities that are not sourced from the caster (e.g. Proximity Mines), do not trigger Corrosive Skin debuff on the caster.
-   The damage dealt has the no-reflection flag, preventing its damage from interacting with other sources of damage with the same flag.
-     Also does not procs on-damage effects.
- Successive procs of Corrosive Skin on the same target do not stack, only the debuff gets refreshed.
- Does not affect buildings, wards, hidden or allied units.
-   Places the debuff on invulnerable units.
-   Slows the attack speed of invulnerable units, however, it does not damage them.
-   Corrosive Skin now first applies the damage per second, then the debuff.

## Nosedive (`viper_nose_dive`)

Viper slams into the ground, releasing a Nethertoxin and splattering each enemy in a 500 AoE for 4 seconds with the effect of Corrosive Skin.

Wiki notes:
- Upon cast, Viper rises 100 distance upwards, then dives to the ground at a speed of 500 in 0.1 seconds.
- The Corrosive Skin values applied to enemies by Nosedive within the effect radius are doubled by default, regardless of its near radius.
- Destroys trees within a 100 radius around Viper upon landing.
- Nosedive first apply the disarm debuff, then the Corrosive Skin debuff.
-   Corrosive Skin notes fully apply. If it is not learned, Nosedive only applies the disarm, and the Corrosive Skin debuff is not applied.

## Viper Strike (`viper_viper_strike`)

Viper slows the targeted enemy unit's movement and attack speed while also disabling their passives and dealing poison damage over time. The slowing effect reduces over the duration of the poison.

Wiki notes:
- Successive casts of Viper Strike on the same target do not stack, only the debuff gets refreshed.
- The particle effects on Viper's wings during the cast time are visible to everyone, showing that the ability is being cast.
- Fully affects Couriers.
