# Morphling

Wiki page last edited 2024-11-21.

## Waveform (`morphling_waveform`)

Morphling dissolves into liquid and surges forward, damaging enemy units in his path. Morphling is invulnerable during Waveform.

Wiki notes:
- Morphling turns invulnerable, and his hero model cannot be directly selected during Waveform.
-   However, Morphling can still be selected through the hero icon.
-   Morphling can turn, attack, cast abilities, and use items during Waveform.
-   Fully affects invisible enemy units and units in the Fog of War.
- Does not travel the full distance, when targeting closer than the max distance.
-     These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, but completely ignore disarms.
-     Waveform first deals its damage, then applies the instant attacks.
-     Does not affect Couriers.

## Adaptive Strike (`morphling_adaptive_strike_agi`)

Launches a surge of water toward an enemy unit, stunning them, knocking them back, and dealing base damage plus additional damage based on Morphling's agility times a multiplier.  If Morphling's agility is 50% higher than strength, the maximum agility multiplier is used. Knockback distance and stun duration are based on Morphling's strength. If his strength is 50% higher than his agility, the maximum knockback distance and stun duration is used.

Official notes:
- Projectile moves at 1150 speed.

## Ebb and Flow (`morphling_ebb_and_flow`)

Morphling receives bonus cast range and slow resistance based on his current Strength, and attack range and movement speed based on his current Agility. These bonuses persist if he is morphed into another hero.

Official notes:
- Attack range bonuses during morph only apply when morphed into a Ranged hero.

## Attribute Shift (Agility Gain) (`morphling_morph_agi`)

Morphling shifts its form, pulling points from Strength and pouring them into Agility at a rate of 4/8/12/16. The process is reversible.

Official notes:
- Attribute Shift can't convert stats from items.
- Leveling up Agility Gain will also level up Strength Gain.

Wiki notes:
-   The mana cost per second is fixed and it is not affected by mana loss manipulation.
- Can only convert Morphling's base agility and strength. Bonus attributes are not converted.
- Shifted attributes are permanent and not reverted on death.
- Attribute Shift continues to convert attributes even if Morphling is disabled, but cannot be toggled while disabled.
-   It can be toggled while stunned, cycloned, slept, taunted, hidden, or during forced movement, but not while silenced, hexed or prevented from acting.
- Toggling one Attribute Shift ability automatically toggles the other .
-   If Attribute Shift cannot convert anymore due to a lack of attribute points or mana, the toggle status remains the same, but the process is paused until it can continue.

## Attribute Shift (Strength Gain) (`morphling_morph_str`)

Morphling shifts its form, pulling points from Agility and pouring them into Strength at a rate of 4/8/12/16. The process is reversible.

Official notes:
- Attribute Shift can't convert stats from items.
- Leveling up Strength Gain will also level up Agility Gain.

Wiki notes:
- Shifted attributes are permanent and not reverted on death.
- Same notes as for Attribute Shift (Agility Gain) apply.
- The strength bonus/loss counts as setting health, it does not keep the health percentage but instead adds/removes health per strength to/from the current health pool.
-   Health freeze sources keep the current health value the same, but do not stop the max health from increasing.
-   However, for other health-based amplifications and reductions, only the part that exceeds the current health percentage is affected. This affects the following things:

## Morph (`morphling_replicate`)

Morphling changes his form to match the targeted enemy, gaining their basic abilities and changing his primary attribute based on his target. Can be toggled for the duration of the ability.

Official notes:
- You can't target yourself with Morph.
- Morph won't copy Shard/Scepter abilities unless Morphling owns the respective item.
- Does not trigger spell reflect.

Wiki notes:
-   The combat log still registers the copied model as Morphling.
-   Morphling can still be killed normally in the Morphed form.
-   Morph neither acquires innate abilities nor other innate ability traits (e.g. freely moving in the Chronosphere), except the following abilities:
-     Stone Remnant, Mana Shield and Stone Form.
- While active, Morphling is visually distinguishable from the original hero.
-   Neither dispels buff and debuffs upon cast and casting the Morph Replicate sub-ability.
-   Keeps the health and mana percentages upon cast. Morph does not copy the target's current health or mana.
-   The affected target's hero icon is displayed as a on the HUD.
- Changes Morphling's current base attribute values and primary attribute from to the affected target's values.
-   Bonus attributes from abilities and items are not copied.
- Changes Morphling's attack range type from ranged to the affected target's attack range type.
-   This causes items that use different values for melee and ranged heroes (e.g. Manta Style) to now adapt to Morphling accordingly.
-   Attack range-increasing sources are not overridden and still work normally.
- Fully copies the target's movement speed.
- This means when targeting a melee strength hero, Morphling becomes a melee hero for the duration.
- All other base stats of the affected target (e.g. attack damage values, armor, magic resistance, base attack time, collision size, etc.) are not copied.
-   Does not copy the target's transformed state as well (e.g. Elder Dragon Form).
-   Items are not copied as well.
- Most channeling abilities are interrupted upon unmorphing, except for Phase Shift, Upheaval, and casting item abilities.
- Treat clones and illusions as heroes, creep-heroes and the Spirit Bear as creeps.
- Casting on illusions is considered as casting Morph on the hero who owns the illusion.
-   Therefore, Morph copies the hero who owns the illusion and not the hero the illusion is based on. Casting ability on an illusion based on a dead hero does nothing.
-   For example, when targeting Disruption illusions, Morphling turns into Shadow Demon, and not the hero Disruption was cast on.
-   However, it cannot target Morphling itself or illusions under Morphling's control.
-   An Enchanted Morphling illusion is still treated as its own illusion and can still not be targeted.
- [Scepter] Upon acquiring the Ability Upgrade, it has activated by default.
-   With Alt-Cast activated, Morph creates a strong illusion of the affected target that can cast all of the target's basic abilities, but not ultimate and item abilities.
-   The Morph Illusion spawns with full health and faces the same angle as the affected target.
-   The Morph Illusion neither has a gold nor an experience bounty.
-   The distance between the Morphling and the Morph illusion is always one-fourth of the distance between Morphling and the target.
- [Scepter] The Morphed Illusion acquire innate abilities and other innate ability traits.
-   However, it cannot acquire Invoked and Devoured abilities.
-   The ability cooldown of the acquired basic abilities is shared between Morphling and the Morph Illusion.
-   However, it does not share the charges of Charge-based Abilities. Therefore, Morphling and the Morph Illusion both have independent charges for charged-based abilities.
- When losing the Ability Upgrade, the Morph Illusion is not instantly killed, and the Morph Replicate sub-ability can still teleport Morphling to its place.
-   However, casting Morph no longer shifts Morphling back into the affected target.

## Morph Replicate (`morphling_morph_replicate`)

Toggles Morphling's form between his own and the replicated enemy.

Wiki notes:
-   The for Morph Replicate is the same as the target's ultimate ability's Legacy Keys.
- Interrupts Morphling's channeling abilities upon cast.
- Casting this does not end Morph. Instead, it shifts Morphling back to his original form. When used again, it shifts Morphling back into the target.
-   Goes on cooldown whenever forms get shifted.
-   [Scepter] Casting the sub-ability while the Morphed Illusion is alive first shifts Morphling into the target, then teleports Morphling to the current position of the illusion and instantly kills it in the form of HP Removal.
-     The damage dealt can be defined as expr <code>100% × CurrentHP</code>
-     Does not disjoint projectiles upon teleporting.
- Upon each Morph and Morph Replicate cast, it checks for Morphling and the affected target's basic abilities, then it removes Morphling's abilities and replaces them with the affected target's basic abilities, including their passive abilities and sub-abilities.
-   Therefore, Morphling has to cast Morph Replicate twice to update all copied abilities and their values.
-   This affects the following things:
-     Invoked abilities.
-     New basic abilities acquired via Spell Steal upon morphing into them.
-     New Devoured abilities.
-     Non-ultimate abilities granted by Aghanim's Scepter and Aghanim's Shard are only copied if both Morphling and the affected target have the respective item as well. Does not copy talent upgrades at all.
- [Scepter] When losing the Ability Upgrade, the Morph Illusion is not instantly killed, and the Morph Replicate sub-ability can still teleport Morphling to its place.
-   However, casting Morph no longer shifts Morphling back into the affected target.
- In DotA, Morphling was the only hero without a hero name, being named "Morphling the Morphling".
- The attack response <sm2>vo_morphling_mrph_attack_08.mp3</sm2> "Wave of mutilation!" is a direct reference to a Pixies song of the same name.
