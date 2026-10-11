# Omniknight

Wiki page last edited 2026-10-05.

## Purification (`omniknight_purification`)

Instantly heals a friendly unit and damages all nearby enemy units.

Wiki notes:
-   automatically targets self.
- Always heals for the full amount per instance, regardless of how much damage the target actually takes.
- Despite the visual effects, the ability values are applied instantly to both the ally and enemy units within range of the target ally.
- Purification first applies its heal, then the damage.
- Fully affects ally Couriers.

## Repel (`omniknight_martyr`)

Grants Debuff Immunity with 60%% magic resistance, as well as bonus HP Regen.

Wiki notes:
-   automatically targets self.
-   Treats illusions, clones, and creep-heroes as heroes.
-   Although fully affecting creep-heroes, Repel does not grant them the strength bonus, except for the Spirit Bear.
-   Cannot be cast on Couriers.
- Since Repel grants Debuff Immunity, only dispel sources that pierce debuff immunity (e.g. Doom) can dispel Repel.
- Grants and health regeneration bonus based on the amount of current <code>ent_text</code> debuffs (i.e. detrimental ability effects) on the affected target conditionally. This includes the following:
-   All visible debuffs on the HUD. Although the HUD can only display 12 debuffs at most, each successive debuff applied on the affected target updates the ability values immediately. There is no limit to the granted bonuses.
-   Debuffs that have incremental stacks are considered as one debuff (e.g. Quill Spray).
- Hidden modifiers do not affect the granted bonuses.
- Successive casts do not stack but refresh its duration and ability values.
- expr
- Repel effectively grants the following additional bonuses from its strength bonus per debuff:

## Hammer of Purity (`omniknight_hammer_of_purity`)

Omniknight imbues his hammer with holy power, causing his attack to have increased range, deal pure damage based on a percentage of his base damage and slow his target for a short duration.<br><br> Omniknight heals for 30% of the damage dealt over 5s.

Wiki notes:
- The projectile travels at a speed of 1200.
- Does not perform instant attacks.
-   The projectile deals one spell damage instance, it is affected by spell damage amplification and works with spell lifesteal.
-   Neither triggers any attack modifier nor triggers on-hit effects and fully ignores evasion.
- Hammer of Purity checks Omniknight's main attack damage periodically and the projectile adapts the damage dealt instantly. Other attack damage bonuses are ignored.
-   The passive cast neither triggers the cooldown nor cost mana, and work while the ability is on cooldown. Therefore, they do not proc on-cast effects.
-   Does not interrupt Omniknight's orders in any way.
-   A status buff icon on the HUD is displayed whenever the passive cast on the next attack is ready.
-   Omniknight receives the buff modifier as soon as Hammer of Purity is learned, but it does nothing until the Ability Upgrade is acquired. Therefore, acquiring the item instantly grants the next attack the passive Hammer of Purity cast.

## Degen Aura (`omniknight_degen_aura`)

Degenerates the movement capabilities of enemy units that stray too near, slowing their movement speed.

Official notes:
- Does not affect Debuff Immune units.

## Guardian Angel (`omniknight_guardian_angel`)

Omniknight calls upon a Guardian Angel that grants immunity from physical damage to all allied units near Omniknight.

Wiki notes:
-   It neither reduces incoming physical damage nor grants physical damage resistance.
- [Scepter] Omniknight is also granted the Guardian Angel buff when targeting an ally.
- Some parts of Omniknight's bio are a reference to the bible story of Daniel in the Lion's Pit. Daniel was thrown into the lion's den for praying to God and challenging Darius' command not to do so, but God prevented the lions from harming Daniel, saving his life. Similarly, Omniknight was to be thrown to the pit of sacrifice for challenging his priests but the Omniscience revealed itself, saving Purist.
- "<sm2>vo_omniknight_omni_respawn 10.mp3</sm2> I have gazed into the omniscience, and it has gazed into me." is a reference to German philosopher Nietzsche's quote "If you gaze long into an abyss, the abyss will gaze back into you".
- "<sm2>vo_omniknight_omni_kill_12.mp3</sm2> You chose poorly." and item purchase response "<sm2>vo_omniknight_omni_purch_02.mp3</sm2> I chose wisely." are references to Indiana Jones and the Last Crusade.
- Many of Omniknight's responses refer to the Bible or Christianity in general: e.g. confessing sins, having demons as nemeses, chastising Dazzle for using dark powers to heal, disliking Necronomicon (as its powers are demonic), using "omniscient" and "light" to describe his God, his death animation (with arms forming a cross, as a reference to the Crucifixion of Christ), etc. "<sm2>vo_omniknight_omni_move_15.mp3</sm2> A narrow path." refers to Matthew 7:14.
- Omniknight's nickname is "Chuck Norris", due to the similarities in appearance and the power of his abilities. As well, when he was first added to Dota 2 there was a bug that caused him to always say the voice line <sm2>vo_omniknight_omni_ability_repel_03.mp3</sm2> "Fear nothing!"
- Omniknight originally held and swung his hammer with one hand. This was changed after community feedback.
- Omniknight's battle begin line <sm2>vo_omniknight_omni_battlebegins_01.mp3</sm2> "The Omniscience may spare them, but I will not." is a reference to General Patton's quote "May God have mercy upon my enemies, because I won't."
- Heavenly Grace's internal name in the game files is "Martyr".
