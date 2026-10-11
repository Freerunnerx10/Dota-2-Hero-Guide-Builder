# Sniper

Wiki page last edited 2024-11-21.

## Shrapnel (`sniper_shrapnel`)

Consumes a charge to launch a ball of shrapnel that showers the target area in explosive pellets. Enemies are subject to damage and slowed movement. Reveals the targeted area. Shrapnel charges restore every 35 seconds.

Official notes:
- Damage is dealt 11 times, immediately at spell effect then every second.
- Does not damage buildings.
- Provides vision in the targeted area.

Wiki notes:
- Shrapnel starts dealing damage, applying its movement speed slow and providing vision after the effect delay.
- Provides 450 radius flying vision at the targeted area.
-   Multiple overlapping instances of the aura do not stack.
- Does not affect buildings.
- Leveling up Shrapnel immediately updates all already existing Shrapnel instances. However, the already placed debuffs on enemies do not update.

## Headshot (`sniper_headshot`)

Sniper increases his accuracy, giving him a chance to deal 20/50/80/110 extra damage and knock back his enemies. Knockback distance increases based on how close the enemy is to Sniper. Headshots briefly slow enemy movement and attack speed by -100%.

Wiki notes:
- The proccing attack first applies the debuffs, then its own damage.
- The damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Sniper's attack damage.
-   The attack damage bonus values are not considered by critical strike or cleave.
-   However, it is considered by lifesteal, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- Sets the proc chance to while Take Aim is active.
-   If is not leveled, or if the caster does not have Headshot, it is not applied.
- Cannot proc against wards and buildings, but can proc against allies.
- Upon proccing, Headshot knocks back the target, away from Sniper.
-   The knockback does not interrupt channeling abilities.
-   The knockback is not applied on units who are already affected by other sources of forced movement.
-   Destroys trees within 100 radius enemies come in contact with during the knockback.
- Headshot uses pseudo-random distribution.

## Take Aim (`sniper_take_aim`)

Passively increases Sniper's attack range by 160/240/320/400. On cast, Sniper gains increased vision, Headshot chance, and attack range. Slows you by 65% for the duration and restricts your vision to a frontal cone.

Wiki notes:
-   Grants attack range bonus based on the caster's attack range type.

## Concussive Grenade (`sniper_concussive_grenade`)

Launches a grenade at the target area, dealing damage to enemies and knocking them and Sniper back. Enemies affected are disarmed and have their movement slowed after the knockback.

Wiki notes:
- The grenade travels at a speed of 2500 until reaching the targeted point.
-   The projectile has 200 radius flying vision. This vision does not last.
-   Also knocks Sniper and the affected enemies 100 range upwards, resulting in a small arc.
-   Can push units over impassable terrain. Destroys trees any unit comes in contact with during the knockback.
- Affected enemies are fully disabled during the knockback.
-   Although Sniper is affected by the knockback, he is not disabled.
- Although not mentioned in the tooltip, enemies are also disarmed, on top of being slowed.
- Concussive Grenade first applies the debuff, then the knockback, then the damage.
- Concussive Grenade cancels most position-changing effects.
- Affects units that are currently being affected by horizontal forced movement.
-   Does not affect units that are currently being affected by upward movement.
-   The 3 notes above also apply to the caster.
- Does not affect Roshan.

## Keen Scope (`sniper_keen_scope`)

Sniper’s attacks deal bonus damage for every 100 units of distance Sniper is from the target.

## Assassinate (`sniper_assassinate`)

Sniper locks onto a target enemy unit and, after a short aiming duration, fires a devastating shot that deals Sniper's attack damage plus bonus damage at long range and mini-stuns the target. Whenever Sniper kills an enemy hero, Assassinate is refreshed.

Official notes:
- Crosshair effect is only visible to allies.
- Invisibility doesn't disjoint the projectile.

Wiki notes:
- Assassinate first applies the spell damage, the instant attack, then the debuff.
- Assassinate places a debuff on the target as soon as Sniper begins casting.
-   Grants shared vision with the targeted unit. Does not provide any vision when targeting neutral creeps.
-   Also, it grants True Sight over the target, meaning it cannot be canceled or be disjointed with invisibility without True Sight immunity.
-   The debuff is visible to everyone. The crosshair above the target is visible to allies only.
- Can directly target invulnerable units, and does not get canceled if the target turns invulnerable during the cast time.
-   The vision debuff is not placed when targeting an invulnerable unit but stays if the unit turns invulnerable during the cast time.
-   The projectile does not affect the target if it is still invulnerable on impact.
- Cannot target hidden units and gets canceled when the target turns hidden.
- The initial weapon loading sound during the cast time is audible to Sniper only.
- The instant attack can proc any attack modifiers and on-hit effects. It has True Strike, but completely ignore disarms.
-   Works with both lifesteal and spell lifesteal sources.
- Resets the current cooldown of Assassinate as long as the kill credit is given to Sniper, regardless of how the kill was made, this includes the following kill conditions:
-   Killing the hero with Reincarnation.
-   Killing an ally hero.
-   Self denying with lethal self-damage sources (e.g. Life Drain etc.).
- Only resets Assassinate's cooldown and does not reset any other abilities.
- [Scepter] Acquiring Aghanim's Scepter immediately updates all current projectiles.
- A number of Sniper's lines are either direct quotations or paraphrases of lines used by the Sniper class in Team Fortress 2, a popular class-based shooter also by Valve. Such phrases include:
-   <sm2>vo_sniper_snip_tf2_02.mp3</sm2> Thanks for standing still, wanker!
-   <sm2>vo_sniper_snip_tf2_05.mp3</sm2> Let's have a go at it!
-   <sm2>vo_sniper_snip_bottle_04.mp3</sm2> Jarate!
-   <sm2>vo_sniper_snip_tf2_06.mp3</sm2> Professionals have standards.
-   <sm2>vo_sniper_snip_tf2_07.mp3</sm2> I'm polite and efficient.
-   <sm2>vo_sniper_snip_tf2_08.mp3</sm2> As long as there are two heroes left on the battlefield, someone is gonna want someone dead.
- When Rune Storing, <sm2>vo_sniper_snip_bottle_04.mp3</sm2> "Jarate!", which is a reference to Team Fortress 2 in-game weapon for Sniper class, Jarate.
- While casting Assassinate <sm2>vo_sniper_snip_ability_assass_03.mp3</sm2> "Boom headshot!", which is a reference to the Pure Pwnage mockumentary series.
- Incidentally, his voice actor, Gary Schwartz, also voices the Heavy Weapons Guy and Demoman in Team Fortress 2.
- <sm2>vo_sniper_snip_kill_blade_04.mp3</sm2> "Inconceivable!" is likely a reference to Vizzini's catchphrase in the film The Princess Bride due to the similarities in both the appearance and voices of the two.
- Sniper's name, Kardel Sharpeye, is a reference to professional Counter-Strike player Kyle "Ksharp" Miller of team 3D, who is regarded for his skillful AWP (Sniper rifle) use.
-   Sniper's ultimate, <sm2>weapons_hero_sniper_sniper_assassinate.mp3</sm2> Assassinate, also uses the same, though slightly modified gunshot <sm2>csgo_awp_shoot.mp3</sm2> sound as Counter-Strike<nowiki>'</nowiki>s AWP.
- Sniper's fun name in DotA was Vasily Zaitsev, a highly skilled Russian sniper who was active during World War 2.
- <sm2>vo_sniper_snip_kill_05.mp3</sm2> "What a dum-dum!" is a pun on the expanding bullet, also known as a dum-dum. It is designed to expand on impact in order to limit penetration and create a wound larger in diameter.
- <sm2>vo_sniper_snip_lasthit_03.mp3</sm2> "Oh, a few bullets more!" is a reference to the film For a Few Dollars More.
