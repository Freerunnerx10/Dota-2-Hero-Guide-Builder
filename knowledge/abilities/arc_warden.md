# Arc Warden

Wiki page last edited 2026-06-04.

## Flux (`arc_warden_flux`)

Infuses a lone enemy unit with swirling, volatile energy, dealing damage over time and slowing the target. The damage is not applied if another enemy unit is near the target.

## Magnetic Field (`arc_warden_magnetic_field`)

Arc Warden generates a circular distortion field of magnetic energy. The Magnetic Field grants bonus attack speed and protects allied units within it by evading attacks coming from outside the field. The Magnetic Field pulls runes, and runes inside Magnetic Field automatically activate.

Wiki notes:
-   Affects heroes, illusions, clones, creep-heroes and buildings. All other units are completely unaffected.
-   Does not affect invulnerable or hidden units, so buildings are only affected when attackable.
- Grants the following bonuses to allies within the radius:
-   Flat attack speed bonus. However, the attack speed bonus of multiple Magnetic Fields does not stack.
-     Therefore, it does not evade attacks landing on allies when the source of the attack is within the field.
-     The evasion effect of multiple fields works independently.
-     This means when an ally is within the intersection of two 16px Magnetic Fields, attacks are evaded unless their source is also within the intersection.
- Tempest Grants the following bonuses to allies within the radius:
-   Flat ranged attack range bonus.
-   Grants flat base attack damage to attacks that are launched while the attacking hero is still within the radius.
-     Fully benefits illusions, and is affected by every percentage-based base attack damage increasing or reducing effects.
-   Both effects of the Tempest Component affect buildings and fully stack with themselves.
- Despite its visual effects, the effective area is a cylinder, not a sphere.
-   Enemies are not disabled during the knockback, and are able to act freely, except moving during it.
-   Can push units over impassable terrain. Any trees the knocked back unit collides with gets destroyed.
- [Shard] All active instances now grant magic resistance bonus and immediately apply movement speed slow.
-   The movement speed slow of multiple fields stack additively with each and with other sources of movement speed slow.
- Stack multiplicatively with other magic resistance sources.

## Spark Wraith (`arc_warden_spark_wraith`)

Summons a Spark Wraith that slowly materializes and patrols a targeted area until an enemy comes within its range. Once a target has been found the wraith fuses with them, dealing magical damage and slowing the unit.

Official notes:
- Spark Wraiths can not be disjointed.

Wiki notes:
- If multiple enemies are within range after the delay, the closest enemy is targeted.
- Damage values are based on the current level of the ability upon cast.
-   [Scepter] However, upgrade from Aghanim's Scepter immediately upgrades all placed and launched Spark Wraiths.
- Treats clones, illusions, the Spirit Bear and Roshan as heroes, and other creep-heroes as creeps.
- Fully affects invisible units.
-   Can target units inside the Fog of War, but not invulnerable or hidden units.
- The launched projectile also provides the same vision values, which linger for 3.34 seconds after reaching the target.
- The wraith first applies the damage, then the debuff.
- Despite the name, Spark Wraith does not dispel the target.
- [Scepter] Spark Wraiths create a secondary wraith immediately upon hitting the enemy.
-   This effect only occurs once per Spark Wraith. Secondary Spark Wraiths cannot spawn new wraiths.

## Runic Infusion (`arc_warden_runic_infusion`)

Runes of Power fuse to the Self. Arc Warden gains +1.5 all attributes permanently whenever Arc Warden or the Tempest Double activates a Power Rune.

## Tempest Double (`arc_warden_tempest_double`)

Briefly refocusing its fractured elements into a single form, the Arc Warden is able to create a perfect electrical duplication of itself. The duplicate can use all of Arc Warden's current items and spells, except most consumables and items that drop on death. The duplicate has separate item and ability cooldowns.<br><br>The Tempest Double loses its sense of self and fractures over time, becoming slower and less accurate.

Official notes:
- Tempest Double and Refresher Orb cannot be used by the duplicate.

Wiki notes:
-   spawns the Tempest Double next to Arc Warden.
- On the first cast of Tempest Double, the double is actually summoned. On every following cast, it is just healed or revived.
-   The double gets dispelled as if it died, removing all modifiers which are removed by death. This means most modifiers that persist through death are not removed.
-   Its cooldowns are not refreshed upon getting re-summoned, so all cooldowns from the previous cast carry over.
-   Resummoning the Tempest Double does not disjoint projectiles.
-   Does not reduce outgoing conditional attack damage bonuses (e.g. Pierce or Shadow Walk).
-   Stacks additively with other total attack damage reduction sources.
-   The penalty is also applied when Arc Warden is dead unless it has Reincarnation sources.
-   A debuff appears on the Tempest Double whenever this penalty is active. The debuff is visible to allies only.
- Arc Warden and the Tempest Double are represented by an icon with health and mana bars for each on the top left corner of the screen.
-   When a Zet is selected, its icon becomes brighter. When a Zet takes damage, its icon blinks red.
- The Tempest Double is visually distinguishable from the original Zet for everyone.
-   On the minimap, allies see the unique 16px|link=Tempest Double minimap icon, while enemies see 16px|link=Arc Warden Arc Warden's default icon.
- The buffs of a consumed Moon Shard, Aghanim's Blessing and Aghanim's Shard are copied as well.
-   However, other permanent modifiers (e.g. Duel, Intelligence Steal) are not.
-   Any permanent modifiers gained by the Tempest Double while alive are lost once it gets resummoned.
-   Abilities that grant effects for killing heroes (e.g. Flesh Heap, Track, etc.) do not do so when the Tempest Double is killed.
- The double is a clone and therefore treated exactly like a hero by all abilities since it is not an illusion.
-   However, if the double is killed by creeps or buildings, the gold gets distributed as well, just like hero kills do when not killed by players.
- The Tempest Double does not passively gain any experience like heroes usually do, so it does not leech experience from its allies.
-   Any experience the Double would have gained (e.g. via Transmute) is transferred to Arc Warden, even if the Tempest Double was dead at the time.
- Other ultimate abilities are also always inactive if the Tempest Double attempts to copy them (e.g. in custom games).
- When the hero's faction is the , the Zet will have its regular abilities, while its Tempest Double will have the Tempest Component's ability traits and values as alternatives.
- When the hero's faction is the , the Zet will have the Tempest Component's ability traits and values by default, while its Tempest Double will retain the original ability traits and values.
- The cooldown of an item (carried by the Tempest Double and Arc Warden) is bound to the item itself, and not to the unit holding the item.
- Item abilities' cooldowns are not refreshed upon re-summon, all cooldowns from the previous cast carry over.
- Giving Arc Warden another neutral item which already is on cooldown from another hero, will still be on cooldown in Arc Warden's inventory.
-   However, it will be usable by the Tempest Double upon summoning.
- Items in Arc Warden's inventory that are still unusable due to the Backpack delay will be immediately available for the Tempest Double upon summon.
- These item abilities' cooldown works independently of the Tempest Double and it is not bound to Arc Warden's.
- Reset Cooldowns is put on cooldown upon summoning the Tempest Double.
- The Tempest Double has its own independent inventory and backpack, carrying the same item as the original Arc Warden does.
- On each cast, its inventory gets updated and adapted to that of Arc Warden.
- The Tempest Double can neither pick up nor drop any items. It cannot be given items by allies or Arc Warden directly either.
- Shareable items are not sharable on the Tempest Double.
- Sets the item's toggled status (e.g. Radiance) and Power Treads's selected attribute stats) to match Arc Warden's as well.
- Does not copy any muted items which Arc Warden has in its inventory (allied and enemy items alike).
- These items are not copied, due to their nature of dropping on death.
- Using Transmute grants the gold and experience to Arc Warden.
- Any Soul Stealer charges the Tempest Double gains are granted to Arc Warden’s Desolator instead.
- A melee Tempest Double (via Wolf Bite) gets the Echo Strike self attack speed bonus, but cannot place the movement speed slow debuff.
- The Tempest Double can use Overwhelm, but it cannot passively bash enemies.
- The Tempest Double cannot gather its own charges but copies the main’s charges upon summon.
- The Tempest Double's helm goes on cooldown upon cast, without dominating the targeted creep, if Arc Warden is not carrying the same helm in its inventory or backpack.
- Sets the item to whichever / / attribute Arc Warden had selected upon summoned.
- Both items' Switch Attribute abilities function independently.
- Fully copies the neutral item that the original Arc Warden carries.
- Most Neutral items are fully functional on the Tempest Double ( for the passive procs of Mind Breaker, Enchanted Quiver and Stormcrafter).
- The Tempest Double does not benefit from the item's bonus per minute trait.
- Does not copy Consumables (except for Town Portal Scroll).
- The Tempest Double cannot consume Moon Shard, but it copies the permanent buff off of the original Arc Warden.
- Set all charges of charge-based items (e.g. Holy Locket) and item abilities (e.g. Soul Stealer) to match the charges on Arc Warden, no matter how many the Tempest Double had left the last time it was summoned.
- Arc Warden was first teased on day 3 of the New Bloom 2015 update page, where he's frozen within a glacier. His head, a shoulder pad and hand are partially visible.
-   After being teased in the update that officially added Winter Wyvern to the game, he ended up being the next hero to be ported over from DotA1.
- The line <sm2>vo_arc_warden_arcwar_kill_12.mp3</sm2> "You will just have to accept this, and move on." is a reference to a Dota 2 based web cartoon "[https://www.youtube.com/playlist?list=PLPGUpAWFZPgofCHFT3d-4zj3Uvrq5HXy8 The Dota 2 Reporter]", where it is a recurring gag for the characters to question the game's logic, only to be answered by this line.
- The lines <sm2>vo_arc_warden_arcwar_attack_15.mp3</sm2> "Doggedly." and <sm2>vo_arc_warden_arcwar_move_22.mp3</sm2> "Hounding." are references to Arc Warden's former appearance in [https://dota2.fandom.com/wiki/File:Doggedly.jpg DotA], where its model was that of a [http://wowwiki.wikia.com/wiki/Gnoll Gnoll], a canine-like creature from Warcraft. Its rivalry lines towards Lycan, <sm2>vo_arc_warden_arcwar_rival_20.mp3</sm2> "Inferior form." and <sm2>vo_arc_warden_arcwar_rival_21.mp3</sm2> "Apex predator, you are not. ", are also a nudge to this.
- A lot of Arc Warden's lore and responses reference the work of the psychiatrist Carl Gustav Jung.
-   Arc Warden's focal point of unification is based on the psychological concept of individuation. Put in simple terms, in Jungian Psychology, the concept of individuation is when the conscious ego combines with the unconscious shadow, creating "the Self". Arc Warden exclusively refers to itself as "The Self". Tempest Double's concept also references this, with Arc Warden representing the conscious ego, and the Tempest Double representing the unconscious shadow. As stated in the ability's lore, Arc Warden despises this ability, since it brings disharmony; Arc Warden can only be The Self if not split apart.
-   Some of Jung's work is also reflected in Arc Warden's abilities, like how Flux is only harmful when the target is alone, i.e. not united with their allies, or how Magnetic Field only works against enemies outside its area of effect. Spark Wraith's ability description also states that it affects its target by "fusing" with them.
-   <sm2>vo_arc_warden_arcwar_rare_01.mp3</sm2> "From the Primordial Consciousness all came. Return to it, all must." refers to the pyschological concept of the Collective Unconscious, which refers to the unconscious mind and shared mental concepts. This term was also coined by Carl Gustav Jung.
