# Clinkz

Wiki page last edited 2024-11-21.

## Strafe (`clinkz_strafe`)

Clinkz gains attack speed and has bonus attack range. Any current Skeleton Archers within a 1200 radius of Clinkz also gain bonus attack range and 40% of the attack speed bonus. <br><br> Casting Strafe does not break Skeleton Walk invisibility.

Wiki notes:
-   Fire particles appear on units that received the buff.
-   Dispelling Clinkz does not remove the buff on the Skeleton Archers.
-   The buff is not applied to other player-controlled units.
-   Since the buff is not aura-based, Clinkz can move away from the Skeleton Archers and they independently keep the buff after Strafe is cast.
-   The search range can only be further increased by attack range bonuses of the same range type as the caster.
-   There are no target priorities.
- Can be cast without breaking the invisibility of Skeleton Walk, but not other invisibility sources.
- Grants the following bonuses upon cast:

## Searing Arrows (`clinkz_searing_arrows`)

Imbues Clinkz's arrows with fire for extra damage.<br><br>Skeleton Archers will fire Searing Arrows at targets Clinkz attacks for 50% damage.

Official notes:
- Searing Arrows deal damage to structures.
- The damage is directly added to Clinkz' attack damage, as physical damage.

## Death Pact (`clinkz_death_pact`)

Clinkz consumes the target enemy creep or friendly Skeleton Archer, healing and gaining max health. Does not take Clinkz out of Skeleton Walk.

Official notes:
- If the target is an enemy, Clinkz will gain the correct experience and gold.
- Increases Clinkz' current and max HP.
- When the duration ends, max HP returns to normal, but current HP stays the same.

Wiki notes:
- Increases Clinkz' health without keeping the current health percentage, then heals him for the same amount.
-   When the Death Pact buff expires, Clinkz' max health returns to normal, but his health is kept, without exceeding his max health.
-   Successive casts of reapply the heal, refresh the duration, and update the ability values.
- Cannot be cast on ancient creeps and creep-heroes.
-   Cannot be cast on friendly creeps, but can be cast on own observer and sentry wards and own creeps.
- The archers cannot be controlled. They automatically attack nearby enemy heroes upon spawn, regardless of auto-attack settings.
-   The archers only attack heroes, including illusions and clones, excluding creep-heroes.
-   The archers only switch their attack targets when their current target cannot be attacked anymore.
-   However, the following bonus attack damage sources do not increase the archers' attack damage:
-     Sidekick
-     Percentages attack damage bonuses (e.g. Empower).
-     Conditional attack damage bonus sources.
-   Their attack damage is not reduced by damage block sources.
- The attack range of the archers is also periodically set equal to the caster's attack range, if they are ranged heroes.
-   For melee heroes, the archers have a minimum attack range.
- Skeleton Archer have Tar Bomb, based on its current level.
-   The level for the ability is set for each archer as it spawns. Leveling it afterward does not update its level on the archers.
-   Although having a mana pool, the archers do not need mana to cast it.
-   Treat attacks from Roshan and clones as heroes, and attacks from creep-heroes and illusions as creeps.
- The archers do not block neutral creep camps.
- The archers have a lower target priority than other units and heroes, so they are attacked by towers and creeps last.
-   Roshan always prioritizes wards if there are no other units within his attack range.
- The following neutral creeps cannot be targeted at all due to the level restriction:
- [Scepter] Does not update any values of already summoned Skeleton Archers upon acquiring the Ability Upgrade.

## Burning Barrage (`clinkz_burning_barrage`)

CHANNELED - Clinkz channels and shoots multiple piercing arrows in the target direction that hit all enemy units dealing a percentage of Clinkz' attack damage and applying attack modifiers.

Official notes:
- Bonus Attack Range increases the length of Burning Barrage.

Wiki notes:
- The arrows fly at a speed of 1200, and always fly the full distance.
-   The arrows' speed are not affected by projectile speed increasing effects.
- The cast range and arrows' travel distance can be increased by attack range bonuses, but not by cast range bonuses.
- The arrows are released from the tip of the bow, not from Clinkz' center point.
-   This results in the first launched arrow being offset slightly towards Clinkz's left side as compared to the following arrows.
- Each of the arrow causes Clinkz to perform instant attacks on enemies.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They have True Strike, and completely ignore disarms.
-   Despite Burning Barrage's damage coming from the ability itself, it is still considered attack damage and not spell damage. However, Clinkz can both lifesteal and spell lifesteal from the attack damage.
-   Burning Barrage neither affects ethereal nor attack immune units.
-   The instant attacks do not break the following abilities:
-     Skeleton Walk and Disguise.
- The average damage dealt can be defined as:
-   The attack damage multiplier reduces Clinkz' total outgoing damage for all instant effects triggered by the Burning Barrage attacks, including the following:
-     Conditional attack damage bonuses (e.g. Tar Bomb).
-     The first hit of Maelstrom-based Chain Lightnings on affected units.
- The arrows also apply Tar Bomb based on its current level when Clinkz is still channeling Burning Barrage as the arrows are airborne.
-   If Tar Bomb is not leveled, its damage and debuff are not applied.
-   Tar Bomb applied by Burning Brrage do not cost any mana, are applied even if the ability itself is currently not castable.
-   The arrows stop applying the Tar Bomb debuff if the channeling is interrupted, or when the arrows are still airborne while the channeling finishes.
- The arrows provide 300 radius flying vision around them as they travel, this vision does not last.
- Does not affect Couriers.

## Burning Army (`clinkz_burning_army`)

Summons a row of Burning Skeleton Archers in the target location.

Wiki notes:
- Can be cast without having to face the targeted area.
- Can be cast without breaking the invisibility of Skeleton Walk, but not other invisibility sources.
- Spawns the archers in the given line one after another, starting immediately upon cast.
-   The archers spawn facing the same direction as Clinkz does as they spawn.

## Skeleton Walk (`clinkz_wind_walk`)

Clinkz moves invisibly through units until the moment he attacks or uses items. Leaving Skeleton Walk creates Skeleton Archers.<br><br>Skeleton Archers are immobile and die within multiple attacks from a hero or tower. Skeleton Archers deal a percentage of Clinkz' damage, and deal 75% less damage to buildings. Attack range is equal to Clinkz' attack range.

Official notes:
- Has a fadetime of 0.6 seconds.

Wiki notes:
-   The ability particle effects beneath Clinkz can be seen by allies and enemies during the ability's cast point, even while invisible.
- During the fade time, Clinkz can cast abilities, use items and perform attacks without breaking the invisibility.
- Invisibility is broken upon launching an attack, landing a successful attack, or upon reaching the cast point of items and abilities.
- Grants phased movement while fully invisible, and allows Clinkz to path through other units, including wards, but not through buildings.
- Clinkz can pick up or drop items without breaking the invisibility.
-   Casting Burning Army, Death Pact, and Strafe also does not break the invisibility.
- The archer(s) only spawn upon losing the Skeleton Walk buff, facing the same direction as Clinkz and spawning always in the same formation, no matter how.
-   They are the same as the ones summoned by Death Pact and its notes fully apply.
- Bone Fletcher's alternate/fun name was "Clinkz Eastwood", a pun on the name of famed actor Clint Eastwood.
- <sm2>vo_clinkz_clinkz_move_12.mp3</sm2> "Better to run than curse the road." is a reference to a Wolof (Senegal) proverb, "Better to walk than curse the road".
- Clinkz' bow has been made by his grandfather's bones.
- <sm2>vo_clinkz_clinkz_ability_pact_01.mp3</sm2> "Thy Flesh Consumed." may be referred to the fourth and final episode of Ultimate Doom game, and also to King James version of the Bible "And thou mourne at the last, when thy flesh and thy body are consumed" Proverbs 5:11.
- <sm2>vo_clinkz_clinkz_kill_07.mp3</sm2> "Ashes to ashes." is a reference to a common christian saying, popularized by the Book of Common Prayer "[...]we therefore commit his body to the ground; earth to earth, ashes to ashes, dust to dust;[...]".

## Infernal Shred (`clinkz_infernal_shred`)

Clinkz and his skeletons apply a stacking debuff that causes their attacks to pierce up to 20% of the target's total physical armor (does not reduce their armor).  Clinkz applies 3% per attack, and skeletons apply 1%. <br><br>Lasts 5 seconds.
