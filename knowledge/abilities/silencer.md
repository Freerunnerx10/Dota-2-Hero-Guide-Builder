# Silencer

Wiki page last edited 2024-11-21.

## Arcane Curse (`silencer_curse_of_the_silent`)

Curses the target area, dealing damage and causing enemies to take damage over time and slowing their movement speed.<br><br>Anytime affected enemies cast a spell, the duration is increased. The duration is paused as long as the target is silenced.

Official notes:
- Affects creeps.

Wiki notes:
-   Fully ignores abilities that do not trigger on-cast effects (e.g. active attack modifiers and toggleable-abilities).
-   The cooldown in the ability description refers to the debuff countdown instead of the ability's cooldown.
-   Suspends the duration by increasing the debuff's duration by 1 second on each interval.
-   The initial damage is not amplified if the target was silenced when Arcane Curse was cast.
- Successive casts of Arcane Curse fully stack, with each cast placing a debuff independent of each other.
- The sound effect played on every damage instance is only audible to the affected unit's player.

## Glaives of Wisdom (`silencer_glaives_of_wisdom`)

Silencer enchants his glaives with his wisdom, stealing his target's Intelligence with each hit and dealing additional damage based on his Intelligence.

Wiki notes:
-   Both and manually casting it uses Silencer's current attack range.
- The bonus damage is dealt in a separate damage instance, and counts as spell damage.
-   This means it is not affected or considered by anything that works with attack damage.
-   This also means that it fully works with spell damage amplification and spell lifesteal.
- Checks Silencer's upon projectile hit, so changes in his intelligence while the projectile flies affect its damage.
-   Glaives of Wisdom first steal intelligence, and applies its spell damage, then the attack damage.
-   Therefore, the stolen intelligence affects the glaives' damage right away but still depends on the attack hitting the target.
- The temporary intelligence steal cannot reduce enemy intelligence below 0, but Silencer always gains the full amount of intelligence, no matter how much the target has left.
-   Treat clones as heroes, and illusions as creeps.
-   This lost mana is returned upon the debuff expiring.
-   Vice versa, it temporarily increases Silencer's mana, mana regeneration, and main attack damage by the same amount per cast.
-   Unlike the target, Silencer keeps his current mana percentage upon gaining and losing the temporary intelligence.
- Each attack places a new buff/debuff on both Silencer and the target. This means their durations are independent from each other.
-   The on both Silencer and his targets show how much intelligence they gained or lost.
-   Upon death, the dying hero's intelligence restores back to its normal values, while Silencer keeps the bonus intelligence values for the remaining duration.
- Permanently stolen is removed from the enemy's base intelligence and added to Silencer's base intelligence.
-   The number of stolen intelligence gained/lost can be seen on the status buff icon.
-   Does not permanently steal intelligence if the enemy hero has Reincarnation, is an illusion, from the Tempest Double.
-   Grants a stack in the following conditions as long as Silencer or the owner of the ability is alive:
-     To permanently steal intelligence outside the steal radius, Silencer has to be credited for the kill. Other player-controlled units do not count.
-     When Meepo or its Meepo Clones is instantly killed due to either the Prime or any one of its clones dying, only the Prime gets its intelligence stolen.
- The permanent intelligence steal cannot reduce enemy base intelligence below 1. Silencer also does not gain intelligence from heroes that are at 1 intelligence.
-   Vice versa, it permanently increases Silencer's mana, mana regeneration, and main attack damage by the same amount per stack.
-   The permanent intelligence steal is not retroactive, it cannot gain charges from kills and deaths before Glaives of Wisdom is learned.
- [Shard] Each successful attack with Glaives of Wisdom adds 1 to the attack counting buff.
-   The buff is always present, but it is hidden when at 0 charges.
-   Neither count attacks done against allies, wards or buildings, nor triggers on the attack applying the silence.
-     As Silencer is a ranged attacker, this buff remain active until a Glaives of Wisdom projectile impacts and applies the silence. This means the attack buff can affect more than 1 Glaives of Wisdom attack.
-     Attacks with this buff reset the counter and do not increase it.
-   Neither the charges nor the attack buff has a duration and last indefinitely.
-   Note that as Silencer is a ranged attacker, there is variation in the attack projectiles spawning position around Silencer. So these values are not absolute.
-   The movement of the target/its relative distance to Silencer also affect the impact timing of the projectile.
-   If the projectile is unable to impact the main attack target (due to evasion, attack immunity, invulnerability...), it also does not bounce.
-   The bouncing glaives travel at the same speed as the leading attack projectile.
-   The projectile speed can be further increased by other attack projectile speed bonuses.
-   Does not bounce back to the same unit if it already hit all other nearby units. Cannot bounce on invisible enemies or enemies in the Fog of War.
- [Talent] Like normal Glaives of Wisdom hits, the bouncing projectiles deal 2 damage instances: a physical instance and an intelligence-based magic damage instance. However, they are not instant attacks.
-   The magic damage instance is functionally identical to a normal Glaives of Wisdom hit.
-   The physical damage instance is a physical spell damage instance with following properties:
-     Do not trigger any attack modifier or on-hit effects, and ignore evasion.
-     Affected by damage block sources and Bulwark, but not Resonant Pulse.
-     Has the following flags:
-       No-spell-lifesteal flag, preventing their damage from utilizing spell lifesteal.
-       No-spell-amplification flag, preventing their damage from being amplified with spell damage amplification.
-     Is equal to damage amount calculated for the leading attack, which is determined upon attack begin.
-       This means it works with critical strike and quell, since these are included in the initial damage calculations.
-       This also means that it does not matter how much damage the attack actually did to the target, since that part is being calculated on projectile hit.
-       It also means that other conditional attack damage bonuses (i.e. Javelin damage proc) are not included, since these happen later in the calculations as well.

## Last Word (`silencer_last_word`)

Enchants a target, providing vision of them and causing them to be damaged and silenced if they cast a spell or if the enchantment timer expires. Deals extra damage based on the difference in intelligence between Silencer and the target.

Official notes:
- Channeling abilities will trigger this effect once the caster finishes its channel.

Wiki notes:
-   Although the silence happens first, the ability's effects are already queued up, therefore the silence does not prevent the target from casting the ability.
-   However death does stop the ability, meaning if the damage from Last Word is enough to kill the target, the cast ability does not go off.
-   This means that damage negating sources (e.g. Refraction) do not block Last Word's damage.
- Fully ignores abilities that do not trigger on-cast effects (e.g. active attack modifiers and toggle-abilities).
-   Triggers on channeling abilities, but waits for the channel to stop first.
-   With Phase Shift and Tricks of the Trade, Last Word only applies its effects when the ability is canceled by the player prematurely.
-   This means if the aforementioned abilities expire on their own, Last Word's damage and silence are not applied.
-   Solar Guardian and Dissimilate does not trigger any aspects of Last Word.
- When the initial debuff expires, it still damages and silences the target.
-   Last Word first applies the debuff, then the damage.
- Deals the base damage and Silencer's current to units without attributes (e.g. lane creeps).
- The initial debuff provides shared vision over the target for its duration.
- [Scepter] Last Word turns into an area-targeted ability, so that it cannot directly target units anymore.
-   Can target invisible and untargetable units and units inside the Fog of War.

## Suffer In Silence (`silencer_brain_drain`)

Silencer takes less damage from and deals more damage to silenced targets.<br><br>If an enemy Hero dies within 925 range of Silencer or was debuffed by Silencer at the time of death, Silencer permanently steals 1 Intelligence from them.  If the victim was silenced, steal an extra 1 Intelligence.

## Global Silence (`silencer_global_silence`)

Silencer stops all sound, preventing enemy heroes and units on the map from casting spells.

Official notes:
- This skill works on invisible and Debuff Immune units, but gaining debuff immunity will remove its effect.
- Multiple Arcane Curses from Aghanim's Scepter Global Silence do not stack.

Wiki notes:
-   Does not affect Couriers and hidden units.
- The sound effect of Global Silence which plays on each enemy's hero has the highest sound priority in the game.
-   This means it heavily tones down other game sounds for enemies, making it basically the only sound they can hear during the silence.
- Unlike most heroes, Silencer's attack projectiles actually use the model of his equipped cosmetic weapon.
- Like Death Prophet, Omniknight and Io, Silencer received a color palette change, changing his model and icons, having his former red armor replaced with violet.
-   Before his palette change, newer players would occasionally mistake Silencer for Dragon Knight, and he would sometimes be referred to as "The other Dragon Knight". Even after the palette swap, some older players may refer to him as "Purple Dragon Knight".
- Silencer's spell sound effects are based on some of his voice lines. Arcane Curse debuff sounds is based on "<sm2>vo_silencer_silen_ability_curse_03.mp3</sm2> Curse you!", Last Word is based on one of his laughing lines and Global Silence is based on <sm2>vo_silencer_silen_ability_silence_04.mp3</sm2> this.
- Chen is a member of the Knights of the Fold which would make him an enemy to Silencer based on Silencer's background. Despite this, there is no dialogue between the two heroes.
- Unlike most heroes, Silencer's attack projectiles actually use the model of his equipped cosmetic weapon.
- Like Death Prophet, Omniknight and Io, Silencer received a color palette change, changing his model and icons, having his former red armor replaced with violet.
-   Before his palette change, newer players would occasionally mistake Silencer for Dragon Knight, and he would sometimes be referred to as "The other Dragon Knight". Even after the palette swap, some older players may refer to him as "Purple Dragon Knight".
- His abilities' sound effects are based on some of his voice lines.
-   Arcane Curse debuff sounds is based on <sm2>vo_silencer_silen_ability_curse_03.mp3</sm2> "Curse you!".
-   Last Word is based on one of his laughing lines
-   Global Silence is based on <sm2>vo_silencer_silen_ability_silence_04.mp3</sm2> on this.
- Chen is a member of the Knights of the Fold which would make him an enemy to Silencer based on Silencer's background. Despite this, there is no dialogue between the two heroes.

## Suffer In Silence (`silencer_oppressive_silence`)

Silencer takes less damage from and deals more damage to silenced targets.
