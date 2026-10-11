# Spirit Breaker

Wiki page last edited 2024-11-21.

## Charge of Darkness (`spirit_breaker_charge_of_darkness`)

Spirit Breaker fixes his sight on an enemy unit and starts charging through all objects, starting at 25% of the bonus speed and reaching his max speed after 1.5s.<br><br>All enemy units passed through and the targeted unit will be hit by a Greater Bash.  If the targeted unit dies, Spirit Breaker will change his target to the nearest enemy unit to that location.

Official notes:
- Spirit Breaker passes through trees, cliffs, and units.
- The charge indicator is visible only to allies.
- Spirit Breaker gains shared vision of the target.

Wiki notes:
-   This means the charge speed bonus affects the damage of Greater Bash.
-   The charge speed is based on Spirit Breaker's current movement speed, checking his movement speed periodically and adapting immediately.
- Goes on cooldown once the charge ends or is canceled, not upon cast.
-   The player can manually end the charge by giving the hero a stop (), hold position (), or any targeted order.
-   Other non-targeted abilities do not cancel it, even if they have a cast time.
-   The charge is canceled upon getting stunned, cycloned, hexed, rooted, slept, hidden, feared, hypnotized or by Forced Movement.
-   It is not canceled by taunts. Instead, Spirit Breaker starts attacking the taunting unit once the charge stops.
-   Charge of Darkness cannot be manually canceled during taunts.
- Spirit Breaker is unable to orders with Charge of Darkness since it is not a channeling ability.
-   orders cancels the ability, with the exception of shift-queued Patrol commands.
-   However, when Charge of Darkness ends, Spirit Breaker is issued an attack order which overwrites shift-queue orders.
- When auto-attack is set to , Spirit Breaker can automatically attack units within attack range, without canceling the charge.
- During Charge of Darkness, Spirit Breaker has phased and unobstructed movement.
- Both the charge indicator above the target, as well as the target buff on the caster are visible to allies only.
-   the status buff announces in the team chat which hero is being charged.
- Charge of darkness doesn't grant caster vision to the target.
-   Does not affect Couriers.
-   Greater Bash notes fully apply. If it is not leveled, the bash does not occur.
-   A unit may only be bashed once per cast. If an enemy unit enters the radius a second time, they do not get bashed again.
-   The primary target is bashed upon the charge reaching it, not upon coming within range of the bash radius.
-   A is placed upon reaching the target and lasts for 0.1 seconds. The buff is responsible for the Greater Bash proc.
-   For situations when two targets are charging toward each other, the latter target that casts Charge of Darkness will apply all its ability effects, following the same notes as above.
- For how much damage Greater Bash gains from Charge of Darkness' speed bonus, please refer to the chart below.
- If the target dies during the charge, it is transferred to the nearest valid target within 4000 range of the previous target.
-   Untargetable units of Book of Shadows and Shadow Realm are valid targets.
-   However, it does not change the target to invisible units.
- The charge exposes the target, revealing their silhouette when they become invisible.
-   Also provides shared vision over the target, seeing what they see.
-   Shared vision does not work against neutral creeps.
- Destroys trees within 150 radius around Spirit Breaker whenever the charge ends.
- [Scepter] Can be cast on enemy Couriers.

## Bulldoze (`spirit_breaker_bulldoze`)

Spirit Breaker gains movement speed and status resistance to ram through enemies. Can be used while charging.

Wiki notes:
- Stacks multiplicatively with other status resistance sources.
- [Talent] Grants Spirit Breaker a universal damage barrier upon cast that absorbs damage values of all damage types (after all reductions), causing several on-damage effects to not trigger within its capacity.
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Universal damage barrier has the lowest priority in the group of damage barriers, its capacity is depleted last when combined with other damage-type barriers.
-   However, when combined with other higher-priority damage-negating sources (e.g. Refraction), Bulldoze does not absorb any damage until the damage-negation sources expire.
-   Learning the talent does not update the current active instance.

## Greater Bash (`spirit_breaker_greater_bash`)

Gives a chance to stun and knockback an enemy unit on an attack. Deals a percentage of movement speed as damage.

Official notes:
- Does not stack with Skull Basher.
- Break disables the passive percent Chance to Bash. Does not disable Greater Bash application from Charge of Darkness or Nether Strike.

Wiki notes:
-   The bash from Skull Basher and Abyssal Blade is innately disabled for Spirit Breaker, even if Greater Bash isn't leveled up.
- Does not go on cooldown when proccing from Charge of Darkness or Nether Strike.
- Greater Bash first applies the debuff, then the damage, no matter whether it procs on attacks, or is applied by Spirit Breaker's abilities.
-   The bash effects happen before the attack damage of the attack that procs it, and before Nether Strike's damage.
-   Also knocks affected enemies 50 units upwards, resulting in a small arc. This has only visual purposes.
-   Destroys trees within 100 radius enemies come in contact with during the knockback.
- For how much damage Greater Bash deals at various amounts of movement speeds, please refer to the chart below.
- The bonus damage is applied as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- Can proc on Roshan, putting it on cooldown and applying the damage, but Roshan is neither knocked back nor stunned.
-   Does not work against wards, buildings, and allied units.
-   Fully affects enemy Couriers.
- Greater Bash uses pseudo-random distribution.

## Planar Pocket (`spirit_breaker_planar_pocket`)

Barathrum gains magic resistance and distorts reality around the selected hero, making any unit-targeted spells cast by enemy heroes get redirected towards Spirit Breaker. Can be cast on both allied and enemy heroes, but only spells cast by enemies of Spirit Breaker will be redirected.

Official notes:
- Planar Pocket's effect stops if Barathrum moves 900 units away from the target.

Wiki notes:
- Stacks multiplicatively with other magic resistance sources.
- Planar Pocket is an aura, it affects all ally heroes within its radius except for Spirit Breaker.
-   Therefore, unit-targeted abilities targeting Spirit Breaker still affect him normally.
- The unit-targeted ability is blocked, then redirected to Spirit Breaker while active.
-   For unit-targeted abilities with projectiles (e.g. Arcane Bolt), they are first blocked, and then recast on Spirit Breaker.
-   Abilities redirected to Spirit Breaker can still be subjected to other Spell Reflection sources (e.g. Soulbind).
-   Planar Pocket only redirects abilities cast by heroes.
-     Treats illusions as heroes and creep-heroes as creeps.
- Planar Pocket's Spell Block has the following priorities:
-   Counterspell ➤ Echo Shield ➤ Planar Pocket
-   Planar Pocket has the same priority as Transfer Spellblock and Spellblock, which means that the spell gets redirected to Spirit Breaker, but the Linken's Sphere procs as well, effectively wasting it.
- Planar Pocket's Spell Reflection has the following priorities:
-   Counterspell ➤ Echo Shell ➤ Echo Shield ➤ Planar Pocket
- Neither blocks nor reflects the following abilities:
-   Ion Shell, Valor, Shine, Soul Release and Soul Release.
- Does not block the following abilities:
-   Whip, Psychic Push, Toss, Snowball and Infest.
- Does not reflect the following abilities:
-   Soulbind, Morph, Spell Steal and Spectral Dagger.

## Empowering Haste (`spirit_breaker_bull_rush`)

Spirit Breaker gains bonus Movement Speed for a duration whenever he stuns an enemy. Effects from multiple stuns stack and have independent durations. Duration pauses during Charge of Darkness.

Official notes:
- Empowering Haste buff allows Spirit Breaker to go over the max movement speed limit.

## Nether Strike (`spirit_breaker_nether_strike`)

Spirit Breaker slips into the nether realm, reappearing next to his hapless victim. Upon reappearing, a Greater Bash of the current level occurs and deals bonus damage. Knocks back for double the normal distance.

Official notes:
- Spirit Breaker appears behind the target to deliver the bash.

Wiki notes:
- Nether Strike places a hidden debuff on the target as soon as Spirit Breaker begins casting.
-   The debuff is only present during the cast time and disappears once the cast is executed or canceled.
-   Exposes the target, revealing their model through the Fog of War. Also provides True Sight over them.
- Instantly moves Spirit Breaker on the opposite side of the target, 54 range away from it.
- Nether Strike applies Greater Bash based on its current level on the target upon cast.
-   Greater Bash notes fully apply. If it is not leveled, the bash does not occur.
-   A is placed upon reaching the target and lasts for 0.1 seconds. The buff is responsible for the Greater Bash proc.
-   Nether Strike without Greater Bash leveled does not interrupt channeling abilities upon cast.
- Nether Strike first applies the Greater Bash debuff, the Greater Bash damage, and then its own damage.
-   Spirit Breaker is then issued an attack order on the target. This attack order ignores the auto-attack settings.
- Can be cast on Couriers, applying all its effects.
- The is responsible for a delay upon successfully casting Nether Strike, during which Spirit Breaker is spell immune.
-   However, its duration is set to 0, so it effectively does nothing.
- Barathrum's fun names are Roadrunner and Space-Cow, the latter of which is referenced by Earth Spirit's ally line: <sm2>vo_earth_spirit_earthspi_ally_07.mp3</sm2> "You aren't half bad, for a space cow." The line about the spirit breaker being a "Space-Cow" Is likely a reference to Astral Trekker, one of the famously imbalanced DotA heroes, whose model was reworked into the original Spirit Breaker model.
-   His name was temporarily renamed to <code>Team Spirit Breaker</code> in October 30, 2023 Patch to commemorate Team Spirit's TI 2023 victory.
- "Barathrum" means "underworld" in Latin.
- His response <sm2>vo_spirit_breaker_spir_attack_03.mp3</sm2> "Rampage" might be a reference to [[HoN hero comparison#Honorable Mentions|who used to be his equivalent in
- Charge of Darkness' indicator is the astrological sign of Taurus, the Bull.
