# Tusk

Wiki page last edited 2024-11-21.

## Ice Shards (`tusk_ice_shards`)

Tusk compresses shards of ice into a ball of frozen energy that damages all enemies it comes in contact with. When the ball reaches its target destination the shards are released, creating a barrier that lasts for 4/5/6/7 seconds.

Official notes:
- Creates an impassable barrier.

Wiki notes:
-   This vision last for 2 seconds at the targeted point upon reaching it.
- Ice Shards are always created in the same formation.
-   The open side of the shards circle is always facing towards Tusk's position upon cast.
-   The first shard is always created at the targeted point, in one line with Tusk's position upon cast.
-     This effectively increases the length of Ice Shards' formation by 280 from the tails of the open circle.
- Non-player-controlled units (i.e. lane creeps) do not try to path around Ice Shards, but simply walk against them as if they are not there.
-   This effectively causes them to get stuck, until they change directions (e.g. when being aggroed), or until the shards dissipate.
- Units with flying movement (e.g. Arctic Burn) or unobstructed movement (e.g. Spectral Dagger) are not blocked by Ice Shards.
-   They still are fully affected by it otherwise when hit. They will be either pushed aside or inside and damaged.

## Snowball (`tusk_snowball`)

Tusk begins rolling into a snowball. Allies within a 325 radius can also be added to the snowball by right-clicking on them, even while the snowball is moving. Once launched, any enemies caught in the snowball's path will be stunned and take damage. Each allied Hero in the snowball will add to its damage and stun duration.

Official notes:
- The snowball will break apart a maximum of 3 seconds after launch.
- The snowball can be launched early by pressing using the Launch Snowball ability.
- Doesn't carry illusions, but will carry Meepo clones and other units that Tusk controls.
- Each Meepo clone added to the snowball will add its own bonus damage.
- Allies can click on a snowball to add themselves to it.

Wiki notes:
- Upon cast, a Snowball target indicator appears only visible for allies, and exposes the affected target, but does not provide True Sight over it.
-   Reveal units affected by Shadow Dance despite not providing True Sight.
-   The target indicator lasts for 6 seconds until Tusk's death, the Snowball disappears, or when the Snowball misses its target.
-   Only heroes, illusions, and clones will display hero icons, other units gathered display a black-circled question mark.
- Tusk can on ally heroes and clones to gather them into the Snowball at any point, even if they are invisible or invulnerable.
-   Vice versa, allies can also the Snowball, within ≈100 range, to jump inside as well.
-   Can gather invulnerable allies but not hidden ones.
-   Cannot gather allies who have from Tusk.
-   Allies affected by Flaming Lasso, Black Hole or Chronosphere cannot be gathered.
-   However, attempting to gather in any ally affected by the aforementioned abilities still adds the gathered damage to Snowball.
- Only gathered ally heroes and clones increase its damage.
-   Can gather summoned units, Tusk's Courier, illusions and creep-heroes, but it does not increase its damage. Cannot gather wards.
-   Does not disjoint projectiles for gathered targets.
- Units inside Snowball are invulnerable, hidden and spell immune. Allies inside the Snowball are fully disabled and are prevented from acting.
-   Tusk is rooted, muted and disarmed during Snowball. He can cast his abilities, but cannot use items or attack.
- Tusk cannot be forced out of the Snowball, while other units within can still be forced out by teleporting abilities, without reducing the gathered damage.
- When Snowball connects with its target, Tusk is given an attack order on the target, regardless of auto-attack settings.
- Snowball first applies the debuff, then the damage.
- Tusk is not counted, so if no ally heroes are gathered, only the base damage is applied.
-   Can deal up to the following amount of damage (before reductions) with a certain amount of heroes including Tusk:
- A provides shared vision over the target until the Snowball stops. Does not provide True Sight.

## Tag Team (`tusk_tag_team`)

Activate to temporarily apply a negative debuff aura around you, causing enemies that are attacked under it to take bonus physical damage and reduced movement speed. Lasts 6 seconds.

Official notes:
- Affects attacks from allied heroes, Tusk or any of his units.

Wiki notes:
-   Tag Team only triggers on attacks of ally heroes, including illusions and clones, but excluding creep-heroes.
-   Also triggers on attacks of any non-hero unit controlled by Tusk.
-   Although illusions trigger it, they cannot make use of the attack damage bonus, effectively only applying the slow.
- Attacks triggering Tag Team first place the slow debuff, then the attack damage.
- Tag Team's damage is considered as incoming conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to the attacking unit's attack damage.
-   The attack damage bonus is considered by critical strike, lifesteal, cleave and flat reductions (e.g. damage block).
-   Unlike outgoing conditional attack damage sources, it is also affected by percentage-based total attack damage bonuses or reductions.
- The movement speed slow from multiple attacks and/or attack sources fully stacks, with each attack placing a separate debuff.

## Drinking Buddies (`tusk_drinking_buddies`)

Tusk reaches out to tag an allied unit, pulling them closer. Once tagged, both Tusk and his tagged ally gain movement speed and armor.

Official notes:
- Doesn't pull Tusk or targeted ally if they are within 250 range of each other.
- Cannot be used during Snowball.

## Walrus Kick (`tusk_walrus_kick`)

Kicks the closest enemy unit in the drawn direction, stunning, damaging, and slowing them. Also deals damage to all heroes within 250 radius of its landing area. Cooldown is reduced by 50% if kicking a creep.

Wiki notes:
- Can be cast on any enemy unit, including enemy Couriers, excluding buildings and wards.
-   However, when cast on Roshan, he does not get moved, but all other effects still apply, including the area damage.
-   Walrus Kick cannot be overridden by any other forced movement.
-   While in the air, other units may pass below the kicked unit.
- For the primary target, Walrus Kick first applies the slow debuff, then the knockback debuff, then the damage.
-   Upon the primary target landing, Walrus Kick first applies the damage, then the slow debuff to secondary affected units within the damage radius.
- Destroys trees within a 100 radius around the affected unit during the knockback.

## Walrus PUNCH! (`tusk_walrus_punch`)

Tusk connects with his mighty Walrus Punch, a critical strike with bonus damage so powerful it launches its victim into the air.

Official notes:
- Walrus PUNCH has true strike.

Wiki notes:
-   Both and manually casting it uses Tusk's current attack range.
- Grants Tusk's next attack True Strike when not on cooldown. The cooldown triggers upon successfully landing an attack on an enemy.
-   Despite being an active attack modifier, manually casting Walrus PUNCH! procs all on-cast effects like a regular ability.
-   However, when cast on Roshan, only the stun and movement speed slow are applied.
- The affected target is hurled 650 range (or 1200 range if lethal) into the air during the stun duration, while rotating 180° on the x-axis. The speed adapts to changed stun duration.
-   Can be cast while the enemy target(s) are affected by Flaming Lasso, but not Pulverize.
-   Walrus PUNCH! cannot be overridden by any other upward movement sources.
- While in the air, other units may pass below the hurled unit.
- The punch first applies the knockback debuff, the movement speed slow debuff, the damage, then the self attack animation bonus.
-   Plays a sound as soon as the attack starts. The sound only stops playing upon landing the punch.
-   The attack animation bonus is only granted on manual casts.
-     Does not reduce the attack backswing of the next attack.
-   These procs do not trigger the cooldown, work while on cooldown, and do not cost mana.
-   They do not proc on-cast effects either.
-   The procs use pseudo-random distribution.
-   When Walrus PUNCH! procs during a manual cast or order, the proc takes priority, and it does not go on cooldown or consume mana.
- In DotA, Tusk's title is "Tuskarr". The Tuskarr are a [http://www.wowpedia.org/Tuskarr race of humanoid walruses] in the "Warcraft" universe.
- <sm2>vo_tusk_tusk_superpunch_attack_53.mp3</sm2> "Falcon Punch!" is a reference to [http://www.ssbwiki.com/Falcon_Punch Captain Falcon's signature move] in the "Super Smash Bros." franchise, which has also become a popular internet meme.
- <sm2>vo_tusk_tusk_kill_23.mp3</sm2> "Bang! Zoom! To the Mad Moon!" is likely a reference to "The Honeymooners" character Ralph Kramden, who would frequently say "Bang! Zoom! Straight to the moon!".
- <sm2>vo_tusk_tusk_death_09.mp3</sm2> "Coulda been a contender." is likely a reference to the quote from the movie "On the Waterfront".
- <sm2>vo_tusk_tusk_death_11.mp3</sm2> "My fight money." is likely a reference to Balrog from Street Fighter who [http://streetfighter.wikia.com/wiki/Balrog/Quotes#Defeat says the same thing] whenever he loses a round.
- His response to missing a Walrus PUNCH!, <sm2>vo_tusk_tusk_failure_03.mp3</sm2> "Well there's your problem." is likely a reference to Adam Savage from Mythbusters, [http://knowyourmeme.com/memes/well-theres-your-problem who has made it a show catchphrase]. Savage often jokes that the mustache of his co-host Jamie Hyneman makes him look like a walrus.
- His response <sm2>vo_tusk_tusk_superpunch_attack_79.mp3</sm2> "Double Dragon Punch Punch!" is a reference to the game, "Double Dragon".
- In Tusk's lore, the Bristled Bruiser is Bristleback, who was ported to Dota 2 roughly a month after Tusk; Bristleback's lore makes mention of Tusk as well, and the two heroes share rival and ally lines with regards to this relationship.
- Pre-6.80, where Walrus PUNCH! dealt a higher critical damage to targets below 50% health, the floating text above the target would change:
-   When landed on an enemy creep whose health was above 50%, the caption read "Penguin Punch!" in small blue letters.
-   When landed on an enemy hero whose health was above 50%, the caption read "Polar Punch!" in medium blue letters.
-   When landed on any enemy whose health was below 50%, it read "Walrus Punch!" in large letters.
-   In the current version, it always displays "Walrus Punch", no matter what is targeted.
- Tusk's name "Ymir" might possibly be based from the Nordic Folklore.

## Launch Snowball (`tusk_launch_snowball`)

Launch the snowball toward the target.

Official notes:
- The snowball destroys trees.
- Doesn't carry illusions, but will carry Meepo clones and other units that Tusk controls.
- Each Meepo clone added to the snowball will add its own bonus damage.

Wiki notes:
-   Tusk is unable to this ability.
- Tusk is unable to level Snowball up while this sub-ability is active.

## Bitter Chill (`tusk_bitter_chill`)

Passively slows the attack speed of all enemy heroes within a 350 unit radius.
