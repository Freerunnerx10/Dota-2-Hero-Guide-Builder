# Terrorblade

Wiki page last edited 2024-11-21.

## Reflection (`terrorblade_reflection`)

Terrorblade brings forth an invulnerable dark reflection of all enemy heroes in a target area. Affected enemy heroes have movement and attack speeds slowed and attacked by their reflection.

Official notes:
- Reflections are untargetable, invulnerable illusions, that will be destroyed if the slow debuff is removed.
- Reflections can only attack their source.

Wiki notes:
-   Treats clones and creep-heroes as creeps.
- Reflection illusions have the following properties:
-   They are spell immune, invulnerable, hidden, untargetable and uncontrollable.
-   Visually distinguishable for everyone.
-   Have unobstructed movement with its movement speed set to 550.
-   Provide vision equal to the vision range of their target.
- The Reflection-illusion spawns 108-distance from the affected enemy hero if the target's collision size is , and 72-distance if its collision size is .
-   The created illusion appears either north, east, south, or west from the target.
- The illusions attempt to attack their targets. If they cannot be attacked, they follow the targets close enough until they can be attacked again.
- The illusions do not lose track when their targets turn invisible, hidden or move into the Fog of War.
-   However, they do need vision to attack.
- Just like other illusions, Reflection illusions bestow auras and can make use of other passive abilities that work for illusions.
- The movement speed slow debuff and the illusion are bound to each other.
-   Dispelling the slow removes all the Reflection illusions of that unit as well.
- Debuff of successive casts does not stack but creates an illusion for each enemy hero within range upon cast.
-   Although the movement speed slow duration gets refreshed, each created illusion has its separate duration, meaning new casts do not refresh the duration of previous illusions.
- Has a cast backswing of 1.66 during Metamorphosis.

## Conjure Image (`terrorblade_conjure_image`)

Creates an illusion of Terrorblade that deals damage.

Official notes:
- Illusions created by Conjure Image are visually different for enemies.

Wiki notes:
- The illusion spawns 108-distance from its caster if the caster's collision size is , and 72-distance if its collision size is .
-   The created illusion appears either north, east, south, or west from their caster.
-   The illusion has a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- Has a cast backswing of 0.7 during Metamorphosis.
-   Cos Has a cast backswing of 1 during Metamorphosis with equipped.

## Metamorphosis (`terrorblade_metamorphosis`)

Terrorblade transforms into a powerful demon with a ranged attack. Any of Terrorblade's illusions that are within 1200 range will also be transformed by Metamorphosis.

Official notes:
- Cooldowns of items that are different for ranged and melee units will be based on which form Terrorblade was in when the item was used.

Wiki notes:
-   This applies to transforming illusions as well.
-   This causes items that use different values for melee and ranged heroes (e.g. Manta Style) to now treat the caster as a ranged hero.
-   Attack range bonuses are not overridden and still work normally.
- Terrorblade's attack projectiles now travel at a speed of 900.
- Grants flat base attack damage.
-   Fully benefits illusions, and is affected by every percentage-based base attack damage increasing or reducing effects.
-   However, since Terrorblade's base attack time is at by default, this makes no difference for him and only affects casters with a different base attack time.
-   Does not affect illusions from other sources (e.g. an enemy Reflection, Haunt-based illusions, etc.).
- While transformed, Terrorblade does not leave footprints behind. It also affects certain of his abilities' cast backswing.
- Metamorphosis is fully canceled under the following conditions:
-   Upon death.
-   Upon casting Demon Zeal.

## Demon Zeal (`terrorblade_demon_zeal`)

Costs part of Terrorblade's current HP to cast, providing Terrorblade and nearby illusions bonus movement, HP Regen and attack speed. Does not affect Reflection illusions. Can't be cast while in Metamorphosis and Metamorphosis will remove Demon Zeal.

Wiki notes:
- Only works on Terrorblade's own illusions.
- Casting the following abilities ends the Demon Zeal buff prematurely:
-   Metamorphosis
-   Terror Wave

## Terror Wave (`terrorblade_terror_wave`)

Causes a wave to travel outwards in all directions forcing enemy heroes to become Feared upon impact and dealing damage, and grants Terrorblade Metamorphosis for a short time.

Wiki notes:
-   Metamorphosis notes fully apply. If it is not learned or if the caster does not have Metamorphosis, the caster does not transform.
-   If cast while already in Metamorphosis, its duration gets extended by the same value instead.
-   Successive casts increase the current Metamorphosis buff duration. There is no limit to how often this can be done.
-   It can be avoided by teleporting towards Terrorblade over the ring shortly after cast.
- Terror Wave's fear makes affected enemies run away from the caster, rather than make them run toward their team's fountain.
-   Despite the tooltip, the fear affects any unit, not just heroes.
-   The cast sound is global and audible to the enemy through the Fog of War.
- Metamorphosis is fully canceled under the following conditions:
-   Upon death.
-   Upon casting Demon Zeal.

## Sunder (`terrorblade_sunder`)

Severs the life from both Terrorblade and a target hero, exchanging a percentage of both units' current health. Some health points must remain.

Official notes:
- Debuff Immune enemies don't get their HP modified.

Wiki notes:
-   Cannot be cast on allies who have from Terrorblade.
-   This counts as setting health.
- In DotA, Terrorblade and Anti-Mage were brothers. This was to be kept in Dota 2 based on certain responses Anti-Mage made in Terrorblade's presence, but upon Terrorblade's release, these relations were severed and thus the lines went unused.
- Terrorblade's title in DotA was Soul Keeper. Unlike other name changes, this one does not appear to be related to copyright issues with Blizzard. A possible reason could be that the title "Soul Keeper" doesn't fit him anymore, since only one ability could be associated with souls.
- In-game, Terrorblade constantly leaves flaming footprints wherever he goes, similar to his DotA hero model, Illidan Stormrage (a prominent Warcraft [http://wowpedia.org/Illidan_Stormrage character]). These can be seen by enemies, but stop being rendered once he's out of their vision, meaning that one cannot track down an enemy Terrorblade that goes invisible or enters the Fog of War on the basis of his footprints.
- <sm2>vo_terrorblade_terr_death_07.mp3</sm2> "I go where angels fear to tread." is a reference to the line "Fools rush in where angels fear to tread" from Alexander Pope's poem An Essay on Criticism. Zeus also has a response that references this poem.

## Dark Unity (`terrorblade_dark_unity`)

Nearby Illusions created by Terrorblade have bonus attack damage.

Official notes:
- Reflection Illusions are also affected.
