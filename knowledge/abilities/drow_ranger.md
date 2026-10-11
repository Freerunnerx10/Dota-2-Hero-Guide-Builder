# Drow Ranger

Wiki page last edited 2025-02-06.

## Frost Arrows (`drow_ranger_frost_arrows`)

Adds a freezing effect to Drow's attacks, slowing enemy movement and dealing bonus damage.  Slow lasts 1.5 seconds.

Official notes:
- The slow duration is refreshed on successive casts.

Wiki notes:
-   Both and manually casting it uses Drow Ranger's current attack range.
- Frost Arrows' damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Drow Ranger's attack damage.
-   The attack damage bonus values are not considered by critical strike.
-   However, it is considered by lifesteal and cleave, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- Movement speed slow of successive casts do not stack but refresh the duration.
- Frost Arrows does not work against allied units, buildings or wards.
- [Scepter] Frost Arrows now place one on the enemy. This debuff gets stronger when it gets refreshed with successive casts.
-   Works against every unit Frost Arrows can affect. Also works when applied with Multishot or instant attacks.
-   A number on the icon, as well as a number above the target shows the current amount of stacks on them.
-   The debuff applies heal reduction, health regeneration reduction, lifesteal reduction and spell lifesteal reduction on the target.
-   Can target invisible units and units in the Fog of War.
-   These projectiles travel at a speed of 1300.
-   The projectiles first apply the damage, then the debuff.
- [Scepter] The bonus damage dealt (before reductions) increases to the following values with certain amount of hypothermia stacks on each level:

## Gust (`drow_ranger_wave_of_silence`)

Releases a wave that silences and knocks back and reveals invisible enemy units. Knockback distance is relative to how close they are to Drow.

Wiki notes:
- The knockback distance is based on the distance between Drow Ranger and the affected enemies. The closer they are, the further they get knocked back.
-   Due to this, the minimum knockback distance is 1 range.
-   When standing at the exact same location as Drow Ranger, the formula multiplies by 0, which results in no knockback.
- Since the knockback distances do not scale with higher ability levels, but the knockback duration does, the knockback speed gets lower on each level.
- Can push units over impassable terrain. Destroys trees enemies come in contact with during the knockback.
- Units are not disabled during the knockback. They can still turn, attack, and use items. Does not interrupt channeling abilities.
-   Successive debuffs do not stack but refresh the duration instead.
- The debuff also grants True Sight over affected units in the Fog of War and on invulnerable units, but not on hidden units or on wards.
-   Cannot detect units under the effect of Shadow Dance, Depth Shroud and Smoke of Deceit (although the debuff is still placed on them).
- Does not affect Roshan.
- Cos Has a cast backswing of 0.97 with equipped.

## Multishot (`drow_ranger_multishot`)

CHANNELED - Drow releases a flurry of arrows in continuous salvos, hitting enemies for extra damage and applying Frost Arrows with a range of Drow's Attack Range + %arrow_range_base%. Lasts up to 1.75 seconds.<br><br>Drow can move slowly and use items while casting Multishot.

Official notes:
- Arrow base damage pierces magic immunity.
- Frost Arrows' damage and slow do not pierce magic immunity.

Wiki notes:
-   The speed is not affected by projectile speed increasing effects.
- The arrows are released in a cone centered in front of Drow Ranger. The first arrow in each wave always starts on Drow Ranger's right side.
-   The travel distance can be further increased by other attack range bonuses.
-   [Shard] While on the Glacier, Multishot travels further and fires an extra arrow per cast.
- The arrows provide 100 radius flying vision around them as they travel.
- Each of Multishot's arrow deals spell damage based on Drow Ranger's current main attack damage, plus the current Frost Arrows' damage values. Other attack damage bonuses are ignored.
-   Checks Drow Ranger's main attack damage periodically and adapts the spell damage instantly.
-   The arrows neither procs any attack modifier nor trigger any on-attack effects, but are affected by spell damage amplification and spell lifesteal.
-   Does not affect attack immune units.
- The average damage dealt can be defined as:
-   The arrow's damage is then dealt in one instance together with all of its effects.
- The arrows also apply Frost Arrows based on its current level while Drow Ranger is still channeling Multishot as the arrows are airborne.
-   If Frost Arrows is not leveled, its damage and debuffs are not applied.
-   Frost Arrows applied by Multishot do not cost any mana, are applied even if the ability itself is currently not castable, and regardless of its Autocast status.
-   The arrows stop applying Frost Arrows if the channeling is interrupted, or when the arrows are still airborne while the channeling finishes.
-   However, toggling on ensures that all Multishot arrows will apply Frost Arrows's debuff.
- Does not affect Couriers.

## Glacier (`drow_ranger_glacier`)

Drow creates a hill of ice beneath her, knocking away nearby enemies. Units on the hill gain flying vision and Drow and her ranged allies gain bonus attack range. Drow gains additional damage while on the Glacier and attacking targets below her.<br><br>The front of the hill obscures vision and cannot be moved through except by Drow. Does not interrupt Multishot when cast.

Wiki notes:
- Does not interrupt Multishot channeling upon cast.
- The Glacier is always created in the same formation.
-   The open side of the shards circle is always facing towards Drow Ranger's position upon cast.
- Upon cast, the Glacier moves Drow Ranger 50 distance upwards.
-   This means the knockback distance and duration can be reduced/increased by knocking the enemy up/down a ramp or impassable terrain.
- Although units with flying movement or unobstructed movement are not blocked, they can be either knocked back aside or inside by the Glacier.
- Non-player-controlled units (i.e. lane creeps) do not try to path around the Glacier, but simply walk against them as if they are not there.
-   This effectively causes them to get stuck, until they change directions (e.g. when being aggroed), or until the shards dissipate.
- The Glacier artificially blocks the enemy's vision akin to vision being obstructed by higher elevations.
- Grants the following bonuses to all affected ally heroes within the ramp radius of the Glacier:
-   Flying vision, but not other flying movement effects.
-   Attacks have True Strike.
- Glacier grants the following bonuses to Drow Ranger:
-   and flying vision respectively.
-     Fully affects Frost Arrows cast range and Multishot travel distance.
-   The Marksmanship enemy hero search radius no longer checks for nearby enemy heroes.
- Successive casts create another Glacier with each having its independent duration.

## Precision Aura (`drow_ranger_trueshot`)

Grants Drow bonus agility based on Drow's current agility and level. Nearby ranged heroes received 50% of the bonus agility.

## Marksmanship (`drow_ranger_marksmanship`)

Drow's experiences in battle grant her a chance to launch arrows with incredible accuracy and effectiveness. Pierces through the enemy's defenses, ignoring their base armor. This ability is disabled if there is an enemy hero within 325 range.

Official notes:
- Marksmanship procs have true strike.

Wiki notes:
- The aura checks for nearby enemy heroes, including invulnerable or hidden enemies, in 0.1-second intervals and adapts the bonus accordingly.
-   Neither reacts on the presence of illusions nor creep-heroes.
-   Checks for Drow Ranger's current within the same intervals and adapts the agility bonus instantly.
- Marksmanship's damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Drow Ranger's attack damage.
-   The attack damage bonus values are not considered by critical strike.
-   However, it is considered by lifesteal and cleave, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- Attacks proccing Marksmanship cannot miss and the attack's damage ignores main armor.
-   Neither proc against attacking buildings nor while attacking allies.
- Marksmanship uses pseudo-random distribution.
- Visually alters Drow Ranger's attack projectile when proccing. All attack projectiles have the following visual priorities:
-   Corruption or Greater Corruption ➤ Cold Attack ➤ Marksmanship procs.
- Traxex's original design was slightly different from the one now; aside from the same hood, her white hair was not present, and her eyes were completely white. Her outfit was also slightly more revealing. This was changed with her March 2019 reskin.
- From her transition to Dota 2, her aura has been renamed from "Trueshot Aura" to Precision Aura.
- Her response <sm2>vo_drowranger_dro_spawn_05.mp3</sm2> "I quiver with anticipation." references a line in The Rocky Horror Picture Show "I see you shiver with anticipation."
- [http://blog.dota2.com/2019/03/new-hero-mars/ Remodel blog post]
