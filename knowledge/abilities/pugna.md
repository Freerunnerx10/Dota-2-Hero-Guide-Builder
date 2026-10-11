# Pugna

Wiki page last edited 2026-08-19.

## Nether Blast (`pugna_nether_blast`)

An exploding pulse deals damage to enemies and structures in the area.  Deals 65% damage to structures.

Official notes:
- Damage is delayed by 0.8 seconds.

## Decrepify (`pugna_decrepify`)

A powerful banishing spell that slows a unit and renders it unable to attack or be attacked. Healing on affected allies is increased, while afflicted enemies take extra magic damage instead.

Official notes:
- Only magical and pure damage can affect a unit under the effects of Decrepify.
- Doesn't slow allied units.
- Can be used on your Nether Ward.

Wiki notes:
-   While channeling, Decrepify has an instant cast time, does not require facing the target to cast, and can be cast on untargetable units.
- Turns the enemy target ethereal, disarming them, rendering them attack immune, and granting 100% physical damage resistance.
-   automatically targets self.
-   Cannot be cast on allies who have from Pugna.
-   The magic resistance reduction of multiple ethereal effects does not stack, the one with higher value takes priority.
-     However, the movement speed slow does stack with other movement speed slow sources, including Decrepify itself.
- Successive casts on the same target update the ability values of the current instance, with the latter cast overriding the previous cast, regardless of factions.
- Can be cast on ally Nether Wards and Tombstones, but not enemy ones.
-   Cannot be cast on any other wards.
-   Stacks multiplicatively with other heal amplification sources.
-   Does not grant other restoration manipulations.
-   Increases Life Drain health restore per second and mana restore on full health up to the following values per Decrepify level:
- Stacks multiplicatively with other magic resistance sources.

## Nether Ward (`pugna_nether_ward`)

Pugna places a Nether Ward at the target location. The ward will fire at any enemy hero who casts a spell dealing base damage plus the damage multiplier of the mana spent by the enemy hero.

Official notes:
- Nether Ward deals damage before the actual spell is cast, so if the caster dies the spell will have no effect.
- Nether Ward can be decrepified.
- Illusions and creeps deal 25% damage to Nether Ward.

Wiki notes:
- Treats attacks from clones as heroes, and attacks from creep-heroes and illusions as creeps.
- The aura only affects enemy heroes, including illusions, clones, and creep-heroes.
-   Unlike the aura, the damage affects every enemy unit and not just heroes.
- The damage triggers on every instance of mana usage from abilities. If an ability costs no mana to use, it does not trigger it.
-   This means if an ability uses mana over time (e.g. Chakram), the flare triggers on every single instance of mana they use.
- The damage does not trigger on mana loss caused by abilities that removes mana offensively (e.g. Mana Burn or Mana Break).
-   Fully ignores abilities that do not trigger on-cast effects (i.e. active attack modifiers and toggle-abilities).
- The damage is dealt before the actual ability is cast, so if the target dies to Nether Ward's damage, the ability stays unused.
-   This means that damage-negating effects with mana cost (e.g. Refraction) or abilities granting spell immunity with mana cost (e.g. Rage), do not save the caster if the damage is lethal.
-   Dying with Reincarnation ready triggers the damage, but it does not prevent Reincarnation from going off.
- The damage source is the ward itself, meaning certain on-damage effects (e.g. Damage Return) react on the Nether Ward rather than on Pugna.
- Fully affects invulnerable and invisible units and units in the Fog of War.
-   This includes neutral creeps despite not having the debuff on them.
-   However, it does not deal damage to invulnerable units.
-   Life Drain refracted this way treats illusions and creep-heroes as heroes.
-   The range uses Life Drain's current cast range and is affected by cast range bonuses.
-   This only happens once upon cast; enemies entering the refract radius after cast are not affected.
-   Life Drain can be cast on any Nether Wards, regardless of factions.
-   Multiple Life Drains from different sources can be cast on the same Nether Ward as well, creating independent Life Drain refractions.
-   Although Nether Ward is refracting Life Drain, the damage is sourced to its caster, and not to the Nether Ward.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
-   The effect is interrupted when the channeling is canceled or when the Nether Ward is destroyed.

## Oblivion Savant (`pugna_oblivion_savant`)

Pugna can cast spells and use items while channeling. Pugna receives 1.5% spell amplification per destroyed tower.

## Life Drain (`pugna_life_drain`)

CHANNELED - When cast on an enemy, Pugna drains health from the target enemy unit to heal himself and granting vision over the target. When cast on an ally, Pugna will drain his own health into his ally.

Wiki notes:
-   When Pugna turns invisible or is in the Fog of War, Life Drain's particle effects continue to draw toward his last known location for the enemies.
- Exposes the affected targets, and provides True Sight over it.
- Casting Life Drain on ally targets works akin of the ally casting Life Drain on Pugna.
-   The self-damage when targeting allies is also lethal, so it can be used to deny oneself.
- If Pugna's or the ally hero's health is full and one of the damaged unit is a hero, it restores their mana instead.
-   This means it also restores mana on allied creeps when they are at full health since Pugna (i.e. a hero) is damaged.
-   Therefore, with spell lifesteal sources on Pugna, he can restore the ally's health and restore his mana at the same time.
-   The mana restored is neither affected by incoming nor outgoing mana restore manipulation.
-   Only restores mana to ally heroes.
-   Treats damaged strong illusions and creep-heroes as creeps.
-   Can be cast only on ally Couriers.
-   Always heals for the full amount per instance, regardless of how much damage the target actually takes.
- The color of Life Drain's link changes depending on the situation:
-   When draining life from an enemy, the link is red ➜ green (pink ➜ blue if Pugna is at full health).
-   When draining life into an ally, the link is green ➜ green (blue ➜ green if the ally is at full health).
- Instantly destroys targeted enemy illusions on the first instance. Allied illusions are not destroyed.
- [Scepter] Life Drain now applies generic outgoing spell damage reduction on the affected enemy target while applying the same generic outgoing spell damage amplification on Pugna.
-   Stacks additively with other sources of generic outgoing damage manipulation.
-   Treats clones as heroes, illusions, and creep-heroes as creeps.
-   The reduction affects only spell damage enemies deal that is not flagged as HP removal.
-   Vice versa, the affected target loses the same amount of spell damage amplification per interval.
- [Scepter] Each stack places a new buff/debuff on both Pugna and the affected target and refreshes the buff/debuff duration.
-   The counter modifiers on both Pugna and his targets show how much spell damage amplification they gained or lost.
-   Upon death, the dying hero's outgoing spell damage values restore back to their normal values, while Pugna keeps the spell damage amplification values for the remaining duration.
- [Shard] Multiple Life Drain sources can be cast on any Nether Wards or the same Nether Ward, regardless of factions.
- According to Alchemist's rival hero taunt, Pugna is composed largely of phosphorus. Being a skeleton, he would be made of the phosphorus-containing mineral hydroxyapatite, a major component of bone.
- Several lines of dialogue reference Viper being Pugna's pet before he was summoned from the Nether by a wizard.
- "Pugna" is a Latin word that translates to a few meanings, namely "fight", "dispute", or "conflict".
- Pugna's unused response <sm2>vo_pugna_pugna_ability_decrep_02.mp3</sm2> "First, do no harm." is a reference to the medical principle "Primum non nocere", which is latin and translates into "First, do no harm".<ref>Primum non nocere "First, do no harm".</ref>
- In DotA, Pugna's title was Oblivion. While his lore and lines still mention "Oblivion" in Dota 2, this is now the name of his art of sorcery rather than his title, making Pugna one of the few Dota 2 heroes without both a name and a title.
-   In earlier versions of DotA, Pugna's title was used to be known as the "Tormented Soul". His original title would eventually given to Leshrac instead.
