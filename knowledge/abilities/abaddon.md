# Abaddon

Wiki page last edited 2026-07-02.

## Mist Coil (`abaddon_death_coil`)

Abaddon releases a coil of deathly mist that can damage an enemy unit or heal a friendly unit at the cost of some of Abaddon's health.

Official notes:
- Abaddon can not kill himself with this skill.

Wiki notes:
- Deals pure damage to self and magical damage to enemies.
- The self-inflicted damage is applied instantly upon cast and never lethal, so it cannot be used to deny oneself.
-   Always heals for the full amount per instance, regardless of how much damage Abaddon actually takes.
- Cannot target invulnerable, hidden or untargetable units.
-   For the targeted ally, the projectile still heals upon hit before they turn invulnerable or hidden.
-   However, if the projectile hits once the targeted unit turns untargetable, Mist Coil does not apply its ability effects to the targeted unit.
- Does not affect Couriers.
- [Shard] Mist Coil now causes Abaddon to perform an instant attack on enemy targets on projectile hit.
-   These instant attacks can proc any attack modifiers (e.g. Curse of Avernus) and on-hit effects normally. They have True Strike and completely ignore disarms.
-   If the caster is a ranged hero, the instant attacks do not use attack projectiles and are instant, but still count as ranged attacks.
-   Cleave effects are based on the target's position, damaging a trapezoid area in the opposite direction where the projectile came from.
-   Mist Coil first applies its own damage, then the instant attack.
-     These behave just like a regular cast, and can be disjointed normally.
-     Mist Coil also targets units inside the Fog of War and invisible units. However, invisible targets instantly disjoint it.
-       Fully affect untargetable units.
-       Although it cannot be directly cast on Couriers and on already untargetable units, they are still considered valid secondary units, following the ability targeting notes as above.
-       Fully affects Couriers.
-     Deals one instance of self-damage to Abaddon, regardless of how many Mist Coils are released.
-     [Scepter] Does not upgrade the passive releases of Borrowed Time.
-     [Shard] The Ability Upgrade notes fully apply.

## Aphotic Shield (`abaddon_aphotic_shield`)

Summons dark energies around an ally unit, dispelling them and creating an all damage barrier that absorbs a set amount of damage before expiring. When the barrier is destroyed it will burst and deal damage equal to the amount it could absorb to an area around it. DISPEL TYPE: Strong Dispel

Official notes:
- The max damage is always dealt whether the barrier is destroyed by expiring or absorbing damage.
- The explosion does not damage units hidden by the fog of war.

Wiki notes:
-   automatically targets self.
- Applies a universal damage barrier on the affected target that absorbs damage values of all damage types, causing several on-damage effects to not trigger within its capacity.
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Universal damage barrier has the lowest priority in the group of damage barriers, its capacity is depleted last when combined with other damage-type barriers.
-   However, when combined with other higher-priority damage-negating sources (e.g. Borrowed Time or Refraction), Aphotic Shield does not absorb any damage until the damage-negation sources expire.
- Losing the Aphotic Shield buff always causes it to burst and deal area damage, no matter how the shield was lost.
-   Therefore, successive casts on the same unit do not stack but destroy the shield, dealing its area damage, and a new one is applied.
-   If the damage absorbed equals the shield capacity, the shield will burst at the next damage instance.
- Does not deal damage to invisible units or units in the Fog of War.
-   Can deal damage to untargetable units from Book of Shadows and Shadow Realm.
-   Increases both the damage barrier capacity and burst area damage despite the talent description stating it increases the damage barrier capacity only.

## Curse of Avernus (`abaddon_frostmourne`)

Abaddon strikes an enemy, affecting them by a chilling curse, slowing them, causing them to take damage over time, and all attacks against them gain an attack speed boost. Damage over time component to buildings is reduced by 100%.

Wiki notes:
- The attack speed buff is only granted to ally heroes when successfully landing an attack on the cursed enemy target.
-   For Abaddon, this restriction does not apply and the buff is granted as soon as the curse debuff is applied.
-   For ally heroes, this means the buff is not applied if the attack is missed.
-   For ranged ally heroes, they gain the buff only upon projectile impact.
-   Executing an attack against a unit that is not cursed removes the buff.
- Treats ally illusions and clones as heroes, ally creep-heroes as creeps.
- Fully affect buildings.
-   However, the debuff cannot be placed on wards, allies or attached units.

## Withering Mist (`abaddon_withering_mist`)

Damaging enemies applies the Withering Mist debuff for 5s. Affected enemies have their Health Restoration reduced by 24.5%% if they are below 40% HP.

## Borrowed Time (`abaddon_borrowed_time`)

When activated, dispels you and all damage dealt to you will heal instead of harm. If the ability is not on cooldown, it will automatically activate if your health falls below 400. DISPEL TYPE: Strong Dispel

Official notes:
- Borrowed Time can be manually activated while Abaddon is disabled, but not while silenced.  The passive activation can still occur while silenced.
- Aphotic Shield does not block any damage to Abaddon when Borrowed Time is active, allowing him to heal.
- Break prevents Borrowed Time from automatically activating.

Wiki notes:
-   However, it does not interrupt Abaddon's channeling abilities when passively activated.
-   The passive activation does not count as an ability cast.
- Can be cast even while stunned, cycloned, slept, taunted, hidden, or during forced movement.
- Borrowed Time cannot be manually activated while silenced, hexed or prevented from acting, but it can be passively activated.
-   Abaddon is unable to this ability.
- Applies a strong dispel upon cast, be it manually or passively activated.
- Does not passively activate in the following conditions:
-   If the damage instance exceeds Abaddon's health before Borrowed Time is activated, he dies without Borrowed Time activating.
-   Instant kill sources (e.g. Culling Blade and Ice Blast).
-   HP Removal flags and setting health sources lowering Abaddon's health below the passive health threshold.
- Borrowed Time fully negates damage (before all reductions), causing several on-damage effects to not trigger.
-   This means armor, magic resistance, damage manipulation, and Damage Barriers do not affect or react on the negated damage.
-   The only exception is Mana Shield, which is calculated before Borrowed Time.
-   This includes damage flagged as HP Removal, but not health setting sources, and instantly killing effects.
-   The heal is based on the amount of damage that got negated but can still be subjected to heal manipulation.
-   Neither affects invulnerable nor hidden units. Treats clones, illusions and creep-heroes as heroes.
- [Scepter] Places a damage-counting buff on allies within the radius, counting any damage the ally takes after all reductions.
-   The damage counter does not react on damage flagged as HP Removal.
-   The counted damage is checked on each damage instance. This means only one Mist Coil may be released per damage instance, no matter the amount of damage taken.
-   Since the threshold value gets subtracted from the counted damage, excess damage of big damage instances is not lost, and directly counts towards the next possible trigger.
- [Scepter] The damage counter has no reset timer. It only resets when the ally loses the buff in between damage instances.
-   Mist Coil based on the current level are passively cast automatically and instantly, regardless of mana and cooldown, and even while Abaddon is disabled.
-   Mist Coil notes fully apply. If it is not learned, no coils are released.
-   Neither affects invulnerable nor hidden units.
-   The self-damage is turned into healing as long as Borrowed Time is active. However, Abaddon takes damage normally afterward due to the aura debuff lingering. The damage is lethal and can be used to deny oneself.
- Abaddon's title, Lord of Avernus, is a reference to the famous crater in Italy, which was, in ancient times, believed to be the entrance to the underworld.
- In DotA, Abaddon's third ability was originally called "Frostmourne." It was changed in the transition to Dota 2 due to copyright reasons, since [http://wowpedia.org/Frostmourne Frostmourne] exists as a famed weapon in the "Warcraft" universe. When using Curse of Avernus, Abaddon says 'The mistblade bites', which is similar to Arthas's Quote: "Frostmourne hungers". Similarly, his first ability was originally named "Death Coil", but was likely changed to differentiate it from the ability used by death knights in the "Warcraft" universe; one of his responses when using Mist Coil references the original name.
- Before Abaddon's release on 6.20, he was first datamined on 6.00 beta patch alongside with other unreleased heroes. In 6.00 beta, he was called Commander of the Abyss and featured different abilities from his current incarnation.
- In the Christian Bible, Abaddon is the name of an angel who rises from the Abyss and commands an army of locusts. Coming from Hebrew, Abaddon as a name translates to "Destroyer".
- Abaddon's response to killing Phoenix "That Phoenix flew too close to the mist." is a reference to the Greek myth of Icarus and Daedalus where Icarus flew to close the sun and crashed to the sea when his wax wings melted.
- Abaddon's appearance is possibly inspired by the [https://en.wikipedia.org/wiki/Witch-king_of_Angmar Witch-king of Angmar] and the [https://en.wikipedia.org/wiki/Nazg%C3%BBl Nazgûl]. They are characters from J. R. R. Tolkien<nowiki>'s The Lord of the Rings</nowiki>.
