# Weaver

Wiki page last edited 2024-11-21.

## The Swarm (`weaver_the_swarm`)

Weaver launches a swarm of 12 young Weavers that latch on any enemy unit in their path, attacking and reducing armor until it is killed.

Official notes:
- When a beetle latches on a target, it will remain there until it is killed or the duration expires.
- Beetles are Spell Immune, but can be killed in 6/7/8/9 attacks from a unit. Heroes deal double damage to beetles.
- Beetles provide vision.

Wiki notes:
-   The Beetles are not attackable when traveling as a swarm. They are only attackable after latching onto targets.
-   They provide flying vision while traveling forwards, and while latched onto their targets.
-   They are attached type units, and have the highest priority for auto-attack behaviors, together with Phantoms.
-   This means that multiple casts do not affect the same unit more than once, and its duration cannot be refreshed.
-   Can latch on invulnerable units, but not invisible or hidden units.
-   Does not latch on enemy Couriers.
- The Beetle and its latched target have the following interactions:
-   When the latched target turns invisible, while not under True Sight, the Beetle dies instantly.
-   When the latched target is hidden, the Beetle is still latched onto the target and not removed.
-   When the latched target is affected by the following abilities, the Beetle disappears: Infest, Dismember, Gobble Up and Voodoo Switcheroo.
-   The Beetle dies instantly while entering Chronosphere.
-   Beetles that disappear or die instantly in the aforementioned situations are not credited to anyone.
-   Although the Beetles are latched to their targets, the damage is sourced to Weaver, not the Beetles.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
- The armor reduction is bound to the Beetle and independent from the damage per tick.
-   The armor reduction fully affects ethereal units, but not invulnerable units.
- On each interval, The Swarm first applies the armor reduction, then the damage.

## Shukuchi (`weaver_shukuchi`)

Weaver shifts out of visibility, gaining max movement speed and doing harm to any enemies it passes through.

Official notes:
- Can only damage the same unit once per cast.

Wiki notes:
- Disjoints projectiles upon cast, if the enemy has no True Sight on Weaver.
- Shukuchi can only damage the same unit once per cast.
-   Leveling up the ability while fully invisible does not update the current Shukuchi damage instance.
- During the fade time, Weaver can cast abilities, use items and perform attacks without breaking the invisibility.
- The invisibility is broken upon reaching the cast point of abilities or items, or upon landing an attack. Missed attacks do not break it.
-   Weaver can pick up, drop, or attack items without breaking the invisibility.
- Grants haste and phased movement while fully invisible, meaning Weaver cannot be slowed below the hasted value.
-   Unlike other phased movement sources, Shukuchi turns Weaver phased instantly upon cast, instead of after the fade time.
-   Shukuchi still grants 200/230/260/290 movement speed bonus on top of the haste movement, but this will not be reflected in the HUD unless the caster unlocks maximum movement speed.
-   Weaver has to be alive for Geminate Attack to proc.

## Geminate Attack (`weaver_geminate_attack`)

Allows Weaver to dispatch two attacks at once.

Official notes:
- Additional attacks leave Weaver 0.25 seconds after the previous one, and have no range limit.
- Bonus damage only applies to the geminated attack and not the original attack.

Wiki notes:
-   Despite being an active ability, Geminate Attack can trigger while silenced, if set to Autocast.
- Geminate Attack's cast range can only be further increased by attack range bonuses of the same range as the caster. However, it is not affected by cast range bonuses.
-   Both Autocast and manually casting it use Weaver's current attack range.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, but completely ignore disarms.
-   They do not break Disguise as well.
- Grants unique flat bonus attack damage upon Weaver's attack point to the extra attacks.
-   After the attack point, Weaver first attacks, triggers both the Geminate Attack buff and , then releases the extra attack.
-   Weaver has to be alive for these extra attacks to happen.
-   There is no range limit for these extra attacks, they launch regardless of how far away the target is currently at.
-   Even if the initial attack damage kills the target before Geminate Attack triggers, the extra attacks are still released, hitting the dead target.
- For melee units, if the enemy target is farther than range more than the attacker's range, the attack will always miss.
- Works against enemy buildings, Couriers and wards.
-   Neither work against allies nor Observer and Sentry Wards.
-   Weaver still has to be alive for these extra attacks to happen.
-   These Geminate Attacks applied upon breaking invisibility are applied even if the ability itself is currently not castable, and regardless of its cooldown status.
-   Geminate Attack procs fully work against all targets with the Shukuchi debuff regardless of source.

## Time Lapse (`weaver_time_lapse`)

Weaver warps backward to whatever position it was in five seconds earlier--regaining the HP and mana from that time. No effect on cooldown, gold or experience. DISPEL TYPE: Strong Dispel

Official notes:
- Removes most negative buffs from Weaver.
- Time Lapse disjoints projectiles.

Wiki notes:
-   However, commands are not canceled.
- Time Lapse disjoints projectiles and applies a strong dispel upon cast.
-   Only affects Weaver's position (or coordinates), health, mana, and status debuffs. Buffs are not removed.
-   Time Lapse neither deals damage nor heals. Therefore, it does not interact with any on-damage effects.
-   When cast right after respawning, the caster's health, mana, and position are set to what they were before death.
-   This means that it does not kill the caster when cast immediately after respawning.
- [Scepter] Time Lapse now turns into a unit-targeted ability, applying all the effects on the target.
-   automatically targets self.
-   Cannot be cast on allies who have from Weaver.
-   Treats clones and illusions as heroes, and creep-heroes as creeps.
- [Scepter] Unit-targeting does not order the ally target to stop. Therefore, channeling abilities are not canceled.
-   When cast on allies right after respawning, their health, mana, and position are not set back to what they were before the death.
-   This means allies cannot be sent back to their death location after respawning, unlike how Weaver can when self-casting.
- Weaver's original title was Nerubian Weaver, and his original name was Anub'seran. [http://www.wowpedia.org/Nerubian Nerubians] are a race of arachnids in the Warcraft universe.
- Weaver's fun name in DotA was Anoob'seran.
- Geminate Attack is frequently misread as "Germinate Attack". To geminate is to double, coming from the Latin word for twin (as in Gemini).
- Shukuchi is a Japanese term for rapid movement, or teleportation. The ability's name is a reference to an [http://kenshin.wikia.com/wiki/Seta_S%C5%8Djir%C5%8D#Techniques ability of the same name] of a character named Soujiro from the anime Rurouni Kenshin.<ref>[https://www.reddit.com/r/DotA2/comments/2e1f3v/ama_with_neichus_guy_who_did_stuff/cjv790i Neichus, one of DotA's early developers and creator of Weaver, telling the origin of Shukuchi's ability name.]</ref>
- Weaver draws many inspirations from a character of the same name in the novel, Perdido Street Station.
- Time Lapse icon may also be a reference to the [http://i.imgur.com/J6WwP6G.jpg box art] of the movie Alien 3, considering that Sigourney Weaver has the lead role in the film.

## Threads of Fate (`weaver_threads_of_fate`)

Whenever Weaver deals damage to an enemy hero with an attack or ability, if he remains within 700 range of them for 1.5s, he establishes a Thread of Fate that briefly slows the enemy and ties Weaver and the enemy together. Each established thread of fate grants bonus damage to Weaver.
