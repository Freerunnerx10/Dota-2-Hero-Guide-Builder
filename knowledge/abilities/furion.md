# Nature's Prophet

Wiki page last edited 2026-05-05.

## Sprout (`furion_sprout`)

Sprouts a ring of trees around a unit, damaging and trapping it in place and providing vision in a 400 radius.

Official notes:
- Sprout can be cast on any unit, or the ground.
- Trees created by Sprout have the same interactions with abilities as regular trees.

Wiki notes:
-   automatically targets self.
- Cannot be cast on ancient creeps, wards, buildings, or invulnerable or hidden units.
-   Trees created with Sprout act exactly like the other trees on the map. They block pathing, vision, and interact with other abilities the same way.
-   Sprout trees have a different model and are smaller than other trees on the map and they do not have a dying animation.
- Destroying one tree is enough to allow units to walk in and out of the ring of trees.
- Non-player-controlled units (i.e. lane creeps) do not try to path around the Sprout trees, but simply walk against them as if they are not there.
-   This effectively causes them to get stuck, until they change directions (e.g. when being aggro'd), or until the trees expire.
-   The vision granted is not provided by the trees and remains even after all Sprouted trees are destroyed.
- All other ability effects are applied by different auras centered around the Sprouted trees, and are not bound to the Sprouted trees respectively.
-   Since the damage radius is larger than the tree spawn radius, the outer radius of trees also deals damage.
-   The blind aura and leash aura use different debuffs and are provided by two different auras.
-   Blind uses pseudo-random distribution.
-     Stacks additively with other blind sources up to 100% and multiplicatively with evasion sources.
-   The leashed enemies are preventing them from casting certain mobility abilities.

## Teleportation (`furion_teleportation`)

Teleports to any point on the map. Gains a barrier after arriving to its destination.

Official notes:
- Mana and cooldown take effect when the cast is completed.  Nature's Prophet will not use any mana or waste the cooldown if the spell is interrupted while casting.
- When the cast begins, an effect is created at the target location, which is visible to allies and enemies.

Wiki notes:
- Disjoints projectiles upon teleporting.
- Teleportation uses a cast time instead of a channeling.
-   Therefore, unlike Teleport, canceling this one neither puts the ability on cooldown nor consumes mana.
-   During the cast time, a visual effect is created around Nature's Prophet and at the target location. These visual effects are visible to everyone.
-   Also plays a sound at the target location, however, this is only audible to enemies when Nature's Prophet is visible to them.
- Grants flat bonus attack damage upon reaching the destination.
-   Every attack reduces a stack of bonus attack damage, then grants a stack of bonus armor.

## Nature's Call (`furion_force_of_nature`)

Converts an area of trees into Treants under the command of Nature's Prophet.

Official notes:
- Nature's Call can only create as many treants as there are trees in the target area.

Wiki notes:
-   Therefore, Sprout can summon up to Treants.
- Destroys all trees in the target area, regardless of how many Treants are created.
- Treants always spawn at the center of the area facing the east.
- Must have at least 1 tree within its area to be castable. Targeting an area without trees gives an error message.
-   Does not cancel the ability cast if the trees within the targeted area disappear during the cast point, effectively wasting mana and cooldown.

## Curse of the Oldgrowth (`furion_curse_of_the_forest`)

Applies a curse on all enemy heroes within 900 range, displaying them in fog, slowing them, and dealing damage over time based on the number of trees within 250 radius. Treants count as trees for this purpose.

Wiki notes:
- Applies a debuff and expose enemy heroes within the radius that are affected by the Fog of War. There is no travel time.
-   Does not provide True Sight over exposed enemy heroes.
-   Leaving or entering the area afterward neither reapplies nor dispels the debuff.
-   Does not affect invisible units and units affected by the following abilities:
-     Blur, Disguise and Solitary Disguise.
- Treats clones, illusions and creep-heroes as heroes.
-   Trees includes Treants regardless of factions, regular trees and planted trees.
-   Deals 0 damage per second to affected enemy targets if there are no trees within the radius.
-   Fully procs on-damage effects, such as Corrosive Skin, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Curse of the Overgrowth first applies the damage, then the debuff.

## Spirit of the Forest (`furion_spirit_of_the_forest`)

Nature's Prophet gains 2% bonus damage for each nearby tree. Treants also provide this bonus with multiplied values regardless of proximity. Treants also possess this ability.

Official notes:
- Treants gain bonuses from trees and other treants around them.
- Treant Protector does not provide any bonuses.

## Wrath of Nature (`furion_wrath_of_nature`)

Damaging energy bounces around the map, striking enemies that are in vision starting with those closest to the cast point. Each enemy hit beyond the first adds damage, up to the maximum after 16 are hit.

Official notes:
- Wrath of Nature will not hit units out of vision.
- Can be cast through the minimap; the nearest valid target will be selected.

Wiki notes:
-   Does not bounce on Couriers, invisible, invulnerable, hidden units or units in the Fog of War.
-   If the current target turns invulnerable, hidden, or invisible, the bounce neither counts nor increases the damage.
-   The bounced projectile continues bouncing to nearby valid targets in these cases.
-   For how much damage each bounce deals on each level, please refer to the chart below.
- [Scepter] Wrath of Nature now roots and disarms all hit enemies and provides True Sight over them.
-   Wrath of Nature first applies the debuff, then the damage.
-   For the root duration increase per bounce, please refer to the chart below.
- Nature's Call was called "Force of Nature" in DotA.
- In DotA, Nature's Prophet's name was Furion, a reference to [http://www.wowpedia.org/Furion Malfurion Stormrage] from the Warcraft universe. His Dota 2 name had to be changed in order to avoid copyright issues with "Blizzard Entertainment". He is still called Furion by the majority of the player base and is referred to as "Furion" in the game files.
- Nature's Prophet was originally named "Tequoia" in Dota 2, but this was changed for unspecified reasons.
- "Nature's Profit" is a popular nickname for Nature's Prophet, due to his farming and split-pushing playstyle.
- Nature's Prophet's early lore concept made him the father of Anti-Mage and Terrorblade (similar to how he was in DotA), but this idea was later scrapped.
- Nature's Prophet's spawning response, <sm2>vo_furion_furi_spawn_01.mp3</sm2> "I speak for the trees." is a direct reference and homage to Dr. Seuss' The Lorax.
- One of Nature's Prophet's last hitting responses, <sm2>vo_furion_furi_lasthit_07.mp3</sm2> "Green is good.", is a reference to "greed is good", a quote from the 1987 film [http://www.imdb.com/title/tt0094291/Wall Street], as well as the Warcraft III cheat code of the same name.
- One of Nature's Prophet's responses, "Leaves of three, let them be", is a traditional rhyme for identifying and avoiding Poison Ivy.
