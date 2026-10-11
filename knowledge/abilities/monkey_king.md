# Monkey King

Wiki page last edited 2026-06-04.

## Boundless Strike (`monkey_king_boundless_strike`)

Monkey King enlarges his staff and slams it against the ground, stunning enemies in a line and damaging them with bonus damage and a critical hit based on his attack. Has True Strike.

Wiki notes:
- The ability's effects are instantly applied within its whole area. There is no travel time.
- Causes Monkey King to perform an instant attack on all hit enemies. The stun is independent from these attacks.
-   These instant attacks can proc any attack modifiers and on-hit effects normally, except cleave. They have True Strike, but completely ignore disarms.
-   Despite the audio effect, Daedalus has still only a chance to proc. Boundless Strike does not guarantee chance-based effects to proc.
-   Boundless Strike has an ensured critical strike, crits with a lower value have no effect if they proc, since the higher crit value takes priority.
- Boundless Strike procs Jingu Mastery, placing the debuff on all hit enemy heroes, or adding one hit to the counter if the target is already debuffed.
-   If Monkey King has the Jingu Mastery buff, it loses a charge whenever Boundless Strike is cast, regardless of whether it hits a unit or not.
-   The bonus attack damage and lifesteal from Jingu Mastery are applied to all hit targets, despite using up only one charge.
- During Tree Dance, casting Boundless Strike does not unperch Monkey King.
- The sound during the cast animation is audible to everyone.
- Does not affect Couriers.
- [Shard] Upon acquiring the Ability Upgrade, it has disabled by default.
-   Monkey King is prevented from acting and moves at a speed of 5000 – 30000 for up to 0.2 seconds, with a height between 100 – 150 upwards in an arc.
-   This means the leap distance can be reduced/increased by jumping up/down a ramp or impassable terrain.
-   When interrupted by non-upward forced movement sources, the area damage and movement speed slow are applied prematurely at the Monkey King's new landing location.
-   Upward movement sources fully interrupt and prevent Primal Spring from being applied.
-   The Primal Spring applied is independent of the ability and does not cost any mana.
-   Primal Spring notes fully apply. If it is not learned, it is not applied.

## Tree Dance (`monkey_king_tree_dance`)

Monkey King jumps to a tree and perches atop it. While perched, he gains the Primal Spring ability-a channeled leap attack. If Monkey King's tree is destroyed, he falls and is stunned for 3s. Taking damage while on the ground puts Tree Dance on cooldown.

Official notes:
- Tree Dance cooldown starts upon landing.
- Right-clicking the ground will have Monkey King drop from the tree.
- Movement is interrupted if Monkey King is stunned, hexed or banished.

Wiki notes:
- Moves Monkey King upwards in an arc, with a top height of 192. During the leap, other units may pass below Monkey King.
-   The only appears during the leap and is responsible for the leaping animation.
- Although it visually looks like Monkey King is above the ground while perched, he still is considered to be on the ground. The height is part of the animations.
- Tree Dance has several different cooldowns which activate at different times.
-   Does not go on cooldown when unperched in other ways.
-     Does not react on self-damage and damage flagged as HP Removal.
-   All of these cooldowns are unaffected by percentage-based cooldown reductions, but are affected by flat reductions and cooldown resets.
- During the leap, Monkey King is disabled and prevented from acting. The last given order gets queued up and executed as soon as he lands.
-   The leap is immediately canceled if the distance between Monkey King and the targeted tree exceeds 1850.
- Tree Dance has the highest priority in the group of base vision setting effects.
-   Other vision bonus sources (e.g. Shade Sight) are applied after the vision reduction.
-   Consume's nighttime vision bonus is also granted to the caster during the leap and while on the tree.
- While perched on a tree, the following effects are applied to Monkey King:
-   Sets Monkey King's movement speed to 0.
-   Monkey King is now hidden from sight. He can only be seen with flying vision.
-     He can also be seen when standing 2 levels of ground higher than the tree Monkey King sits on, allowing Observer Wards to spot him when the ward is on an elevated spot.
-     However, he cannot be seen when getting thrown in the air by upward movement sources (e.g. Toss).
- While on a tree, Monkey King can perform any action normally, with some of them unperching him, while others do not.
-   Casting Boundless Strike, Mischief or any item abilities does not unperch him.
-   Casting Wukong's Command, moving or attacking does unperch him.
-   Directional Move and Patrol have no effect when ordered while on a tree.
-   While Tree Dance is on cooldown, Monkey King is disarmed and unable to move while perched on a tree, preventing him from attacking and unperching.
-   Forced movement, cyclone and teleport sources (e.g. Blink Dagger-based items) unperches Monkey King as well.
- While on a tree, Tree Dance can be cast again, targeting another nearby tree. All trees within cast range are highlighted with a white glow.
-   Monkey King cannot cast Tree Dance on the tree he is perching on.
- Monkey King only gets stunned if the tree he perches on is destroyed. Getting unperched in other ways (e.g. forced movement) does not result in a stun.
-   The unperch stun is applied even when Monkey King is debuff immune, invulnerable or hidden, and its stun duration is not affected by status resistance.

## Primal Spring (`monkey_king_primal_spring`)

CHANNELED - Monkey King springs out from his tree perch, damaging and slowing enemies in the area where he lands. Damage and slow amounts are in proportion to channel duration.

Wiki notes:
-   It is inactive while leaping from one tree to another, and while on the ground.
-   Primal Spring is also canceled if the distance between the tree he is perching on and the target area exceeds 1850.
- Moves Monkey King upwards in an arc, with a top height of 192. During the leap, other units may pass below Monkey King.
-   The only appears during the leap and is responsible for the leaping animation.
-   When targeting beyond the max leap distance, Monkey King leaps for the max distance towards the targeted point.
- Successive Primal Spring hits on the same enemies refresh the slow duration but does not update the movement speed slow values based on the channel time.
- Primal Spring's ability effects are canceled in the following conditions:
-   If Monkey King is affected by other forced movement sources while leaping.
-   When the tree Monkey King is perched on is destroyed while channeling Primal Spring.
- Primal Spring first applies the damage, then the debuff.
- The visual effects at the target area during the channeling are visible to allies only, but the channeling sound is audible to enemies, even through the Fog of War.

## Jingu Mastery (`monkey_king_jingu_mastery`)

Monkey King's attacks awaken the Jingu Bang's power. Upon the fourth hit on the same enemy hero, Monkey King earns 4 charged attacks that have bonus damage and lifesteal.

Official notes:
- Hitting an enemy with Boundless Strike adds to the hit counter.
- Repeatedly hitting an enemy refreshes the Jingu Mastery debuff duration.
- Hit charges on enemies cannot be dispelled.
- Jingu Mastery buff on self can be dispelled.
- Break disables the gaining of new stacks.
- Break does not disable the bonuses from existing stacks.

Wiki notes:
-   Treat illusions and creep-heroes as creeps.
-   Invulnerable target(s) do not add one attack to its counter.
- Successive hits on valid target(s) first add one to its counter, refresh the debuff duration, then apply its attack damage.
-   Grants unique flat bonus attack damage upon Monkey King's attack point.
-     For ranged units, it grants the attack damage bonus upon projectile hit.
-   Stacks additively with other lifesteal sources.
-     Cannot lifesteal off of buildings or ally units.
-     Can lifesteal off of wards that do not require a fixed amount of attacks to be destroyed.
- A charge gets used upon successfully attacking any unit, including buildings, wards, and allied units, always applying the bonus attack damage.
- Boundless Strike's instant attacks procs Jingu Mastery, placing the debuff on all hit enemy heroes, or adding one hit to the counter if the target is already debuffed.
-   If Monkey King has the Jingu Mastery buff, it loses a charge whenever Boundless Strike is cast, regardless of whether it hits a unit or not.
-   The bonus attack damage and lifesteal from Jingu Mastery are applied to all hit targets, despite using up only one charge.
- When leveling up Jingu Mastery while the buff is active, the attack damage and lifesteal bonus update after using one charge.
-   Does not consume charges while destroying items or runes.
- Jingu Mastery does not work for the Wukong's Command Soldiers. They can neither add stacks on enemies nor gain the buff if Monkey King had it upon cast.
-     Instead of placing a debuff on their attack target to count attacks, the soldiers themselves gain the counter instead.
-     This means Jingu Mastery works independently for each soldiers and does not interfere with Monkey King's current stacks.
-     Grants unique flat bonus attack damage upon the Wukong's Command Soldiers' attack point.
-     Soldiers treat creep-heroes as creeps.

## Mischief (`monkey_king_mischief`)

Changes Monkey King's shape to deceive opponents, using the environment nearby as inspiration for the disguise. Taking damage, attacking, or using any item or ability breaks Monkey King's disguise. Grants damage immunity for 0.1 seconds upon transforming.

Wiki notes:
- Interrupts Monkey King's channeling abilities, move orders and attack orders upon cast.
- Transforms Monkey King into a random nearby entity. For more information, see here.
- Monkey King's selection box adapts to the disguise's models. However, his collision size does not change.
- During Tree Dance, casting Mischief does not unperch Monkey King.
- Monkey King's minimap icon is hidden from the enemy while disguised.
-   If disguised as a unit, Monkey King's over-head health bar copies the look of that unit's health bar, including the team color.
-   If disguised as an item, rune, or tree, Monkey King's health bar is fully hidden.
- All auto-attack settings ignore the Monkey King while in disguise. Lane creeps, neutral creeps, towers, and fountains do not automatically attack him.
-   Units of players which have auto attack settings of or and the ground-attack command does not attack him automatically either, but can be forced to attack him ().
-   Monkey King is still fully affected by other abilities, and he can still be targeted normally. Attachable particle effects of abilities are still attached to him.
- Damage greater than 0 (after reductions) dispels Mischief.
-   Does not react on self-damage and damage flagged as HP Removal.

## Wukong's Command (`monkey_king_wukongs_command`)

Monkey King creates a circular formation of soldiers that spread out from his position. If Monkey King leaves the area his soldiers disperse. The soldiers have Monkey King's attack that attacks at a fixed rate of 1.1s, and only targets enemy Heroes. Monkey King is granted bonus armor for the spell's duration.<br><br>Monkey King can transform into any one of his soldiers during Wukong's command, taking its place for a short duration, becoming indistinguishable from other soldiers, and leaving another soldier in his stead.

Official notes:
- Soldiers do not receive Jingu Mastery bonuses.
- Soldiers do not copy Basher or Abyssal.

Wiki notes:
-   They walk at a speed of 700 and have unobstructed movement.
- The formation they take is always the same except when space is limited by the edges of the map. A diagram on the right shows the soldier's formation on each ring.
- The soldiers have phased movement, are invulnerable and considered hidden (although visible), making them immune to almost every ability.
-   They are uncontrollable, unselectable, and can neither pick up nor drop any items.
-   They copy most of Monkey King's items, and can use attack modifiers and bestow auras he had upon cast.
- The soldiers are hero clones of Monkey King, copying of Monkey King, with some special exceptions. They are not illusions.
-   Their base stats and attributes adapt whenever summoned (e.g. permanent attribute loss from Glaives of Wisdom or Essence Shift).
-     However, the soldiers are fully affected by attack animation bonus sources.
-   Their daytime and nighttime vision is set to 600. They provide the vision while walking to their spot and while standing there.
- The soldiers only attack enemy heroes, clones, creep-heroes and illusions they see inside Wukong's Command.
-   Invisible enemies and enemies inside the Fog of War within the circles are not attacked.
-   Other units and any unit outside the circle are fully ignored, even when within attack range of a soldier.
-   Since the soldiers use regular attacks, their damage is reduced by damage block.
- The buffs of a consumed Aghanim's Blessing and Aghanim's Shard are copied as well.
-   However, other permanent buffs (e.g. Moon Shard or Duel) are not copied.
- Successive casts immediately end the current instance while active.
- When Monkey King dies, the soldiers immediately disappear.
- Jingu Mastery does not work for the clones. They neither can add stacks on enemies, nor gain the buff if Monkey King had it upon cast.
-     Instead of placing a debuff on their attack target to count attacks, the clones themselves gain the counter instead.
-     This means Jingu Mastery works independently for each clone and does not interfere with Monkey King's current stacks.
-     Clones treat creep-heroes as creeps.
- [Scepter] The passive soldiers' spawn uses a fixed replenish time instead of a spawn interval. The charge replenish timer counts even without having Aghanim's Scepter. This means a soldier will immediately spawn upon acquiring the item.
-   Upon replenishing a charge, but Monkey King's condition does not allow passive spawns, Wukong's Command spawns the soldier as soon as the circumstances allow it to.
-   The passive soldiers do not spawn in the following conditions:
-     While Monkey King is affected by the Tree Dance and modifiers.
-     While disguised with Mischief.
-     While Monkey King is fully invisible, hidden or dead.
-   The fixed replenish time is not affected by any cooldown reduction sources.
-   Passively spawned soldiers can attack any unit, except Roshan.
-     However, the buildings attacking restriction is not applied to ranged heroes.
- On each cast, the soldiers' inventory gets updated and adapted to that of Monkey King.
- Since the soldiers are unselectable and uncontrollable, they cannot pick up, drop or use any items.
- The items' toggle status are not copied and are by default.
- Does not copy any muted items which Monkey King has in its inventory (allied and enemy items alike).
- Most attack modifiers and auras from items fully work for the clones, although some have a slightly altered effect.
- These items are not copied.
- Is always toggled , regardless of its toggle status on Monkey King.
- Any Soul Stealer charges the clones gain are granted to Monkey King’s Desolator instead.
- Is always toggled , regardless of its toggle status on Monkey King.
- Echo Strike does not apply movement speed slow. While they receive the attack speed bonus, their fixed attack interval prevents them from attacking twice.
- Bash does not work for the clones.
- Always grants Power Treads, regardless of which attribute Monkey King has selected.
- Fully copies the neutral item as the original Monkey King carries.
- Bottled Lightning, Certain Strike, and Silence Strike do not work for the clones.
- Is always toggled , regardless of its toggle status on Monkey King.
- Always grants Vambrace, regardless of which attribute Monkey King has selected.
- Within the pit and while Roshan is dead, Mischief disguises Monkey King as Roshan.
-   After his first respawn, it disguises him as the Aegis of the Immortal when cast inside the pit.
-   After his second respawn, it may also disguise him into Cheese, despite Roshan not dropping a Cheese on his second death.
-   After his third respawn, it may also disguise him into Refresher Shard.
-   Neither disguises Monkey King into Aghanim's Blessing nor Aghanim's Shard.
- Within the Tormentor area, Mischief disguises Monkey King as the Tormentor.
-   At the dedicated spots, it always disguises into a Bounty Rune.
-   At the river rune spots, it always disguises as a random Power-Up Rune regardless if there is a rune at that rune spot.
-   Although the river spawns Bounty and Water Runes on the first spawns, Mischief still disguises Monkey King into a random Power-Up Rune.
-   It does not matter whether there currently is a rune at the rune spot, Mischief disguises into a rune regardless.
-   If multiple units are within range, a random one of them is chosen.
-   Can disguise as into any non-hero unit, including lane creeps, neutral creeps, and summons, excluding wards, creep-heroes and Roshan.
-   If multiple trees models are within range, a random one of them is chosen.
-   Can transform into planted trees as well.
- When cast without any valid aforementioned entities within the search radius, it randomly disguises Monkey King into one of the following:
-   Courier
-   Iron Branch
-   Clarity
-   Healing Salve
-   Town Portal Scroll
-   Tango
-   Banana (new or peeled)
- Monkey King's name, lore, and abilities are based on Sun Wukong, the legendary hero from the Chinese classic "Journey to the West".
-   In the novel, the Monkey King wields the Ruyi Jingu Bang, a flexible magical staff that can change size and length.
-   The name for Mischief in Dota 2's Chinese client is "Seventy-two Transformations" - 七十二变 (qī shí èr biàn), a reference from the novel to Sun Wukong's ability to change into numerous forms. This is referenced by his voice line, "Lycan’s got one transformation, I’ve got seventy-two."
-   Wukong's Command is based on one of the Monkey King's magical powers from the novel. He creates clones of himself from his hair, which he pulls from the back of his head, and blows into the wind.
-   In the novel he can fly on a cloud, called the Cloud Somersault technique. This is referenced by the names of his 6.80 beta unreleased abilities (Nimble Nimbus, Cloud Dance), the cloud riding effect added by the , and his voice line: “Where’s my cloud?”
- Wukong's Command first and second soldier rings are based on the concept of the authority of the emperor in ancient Chinese culture.
-   九五之尊 (jiǔ wǔ zhī zūn)
-   In ancient China, numbers were divided into yang and yin, with odd numbers being yang and even numbers being yin. Among the Yang numbers, the number nine (九) is the highest, and five (五) is in the middle, with the second and first rings having 9 and 5 soldiers respectively. Therefore, "nine" and "five" symbolize the authority which only the emperor has.
- Monkey King is the first original hero made for Dota 2. All previous heroes were ported from DotA.
- Monkey King is based on early concepts developed during the DotA era.
-   An easter egg boss fight versus Monkey King was added to the 6.79 DotA map to hint at his upcoming release.<ref>[http://playdota.com/forums/showthread.php?p=9273098 Playdota forum thread]</ref>
-   Monkey King's stats were revealed in the version 6.80 beta, but he was never added to the release version.<ref>[http://i.imgur.com/yAjh963.jpg Hero details: Sun Wukong, the Monkey King]</ref>
- Phantom Lancer was based on Monkey King’s 6.80 beta version, his original model was approximately the same as the present Phantom Lancer, as well as his abilities. However, this version was not released and instead was released with some changes as Phantom Lancer.
-   Monkey King's rivalry line against Phantom Lancer, <sm2>vo_monkey_king_monkey_rival_131.mp3</sm2> "Honestly, I don't see the resemblance.", acknowledges this.
-   His beta abilities included much the same mechanics as Phantom Lancer’s current ones: a ranged spell to create an illusion to attack an enemy hero (Echo Sweep), temporary invulnerability with illusions created on return (Cloud Dance), a dash towards a point (Flicker), and a passive to create illusions upon attacking an enemy hero (Nimble Nimbus).
- Several early ability concepts were considered for Monkey King's "Dota 2" release, including a "pickpocket" ability.
- The Banana item, which only appeared in private lobbies, may have been an early hint to Monkey King's release. The item was removed on the same patch as Monkey King was released.
- Monkey King's default weapon is based on the in-game item, Monkey King Bar.
- Mischief's lore line "Watch out for that tree" is a reference to "George of the Jungle", a classic comedy film.
- The Monkey King concept has been widely used throughout the ARTS/MOBA genre, with other Monkey King heroes appearing in "[http://gameinfo.na.leagueoflegends.com/en/game-info/champions/monkeyking/ League of Legends]", "[https://www.heroesofnewerth.com/heroes/view/197#hero Heroes of Newerth]", "[http://www.vainglorygame.com/heroes/ozo/ Vainglory]", "[https://strife.com/heroes/view/gokong Strife]", [https://smite.gamepedia.com/Sun_Wukong SMITE]", and "[http://paragon.wikia.com/wiki/Sun_Wukong Paragon]".
- The emblem on the ground made by Primal Spring is called a "Bagua", which is a Daoist symbol that represents the fundamental principles of reality.
- Monkey King's was voiced in his teaser trailer by [http://www.imdb.com/name/nm2233310/ Matthew Mercer], who also voiced the Monkey King hero from "Heroes of Newerth". However, his voice actor was later changed to [http://www.imdb.com/name/nm0590235/ Bill Millsap].
- Monkey King's Chinese voice actor is Shihong Li, who also voiced Monkey King in the famous 1986 TV show, "Journey to the West".
- The sound effect played during Wukong's Command (<sm2>weapons_hero_monkey_king_fur_army.mp3</sm2>) comes from a Balinese music and dance called "kecak".
-   Accompanied by male chorus, this ritual song depicts a battle where a group of monkeys (Vanara) helped Prince Rama to fight the evil King Ravana.
- One of Monkey King's lines directed at Storm Spirit, "I've seen Xin and Kaolin. Where's your other brother?" implies the existence of a fourth spirit, presumably Void Spirit, who was revealed two years later at The International 2019.
- [https://www.youtube.com/watch?v=guGFT27SavM Official Trailer]
