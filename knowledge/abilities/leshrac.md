# Leshrac

Wiki page last edited 2024-10-31.

## Split Earth (`leshrac_split_earth`)

Splits the earth under enemies. Deals damage and stuns for a short duration.

Official notes:
- Split Earth will destroy trees in its area of effect.
- There is a 0.35 second delay before the effect is applied.

Wiki notes:
- Destroys trees within the affected radius.
- Split Earth has no visual or audio indicator during the effect delay.
-   The visual effect during the delay between the extra instances is visible to everyone.
-   Each instance has the following radius:

## Diabolic Edict (`leshrac_diabolic_edict`)

Saturates the area around Leshrac with magical explosions that deal pure damage to enemy units and buildings.  The fewer units available to attack, the more damage those units will take.

Official notes:
- The explosions will continue even if Leshrac is killed.

Wiki notes:
- Randomly selects nearby valid units, including buildings, for each explosion. There are no priorities.
-   Fully affects invisible units and units in the Fog of War.
-   When no valid targets are nearby, the explosions randomly appear within a square with 500 side lengths. These random explosions deal no damage.
- Successive casts of Diabolic Edict fully stack, with each cast creating its own independent instance.
- When Leshrac dies, the explosions still occur at his death location.

## Lightning Storm (`leshrac_lightning_storm`)

Summons a lightning storm that blasts the target enemy unit, then strikes any nearby enemy units. Struck enemies have their move speed slowed.

Wiki notes:
-   This means the initial lightning can be avoided by being invulnerable, hidden, or spell immune. However, this does not prevent it from jumping.
- Lightning Storm does not jump on to invisible units, or units in the Fog of War.
-   The buff is a hidden buff required for the lightning to jump. It cannot hit the same unit again per cast.
- Successive cast of Lightning Storm fully stack, with each cast creating its own independent instance.
- Lightning Storm first applies the damage, then the debuff.

## Nihilism (`leshrac_greater_lightning_storm`)

Causes Leshrac and all nearby enemies to turn ethereal, preventing them from attacking, slowing them, and making them take more magic damage. Increases Leshrac's speed rather than reducing it. Does not cause Leshrac to take amplified damage.

Wiki notes:
- Interrupts Leshrac's channeling abilities upon cast.
- Turns Leshrac and all enemies within the radius ethereal, disarming them, rendering them attack immune, and granting 100% physical damage resistance.
-   The magic resistance reduction of multiple ethereal effects does not stack, the one with higher value takes priority.
- Dispelling the buff on Leshrac ends the ability prematurely.
- Stacks multiplicatively with other magic resistance sources.
- Successive casts do not stack but refresh the duration.

## Pulse Nova (`leshrac_pulse_nova`)

Creates waves of damaging energy around Leshrac, one per second, to damage nearby enemy units. Drains Leshrac's mana with each pulse.

Wiki notes:
-   If toggled On, Pulse Nova continues working even when silenced, disabled, or hidden.
-   This cooldown can be reset with cooldown resetting abilities, but it is not affected by percentage-based cooldown reductions.
-   However, Pulse Nova deals its damage immediately upon activation.
- Fully affects invisible units and units in the Fog of War.
-   Applies generic incoming damage reduction on Leshrac while active. Stacks additively with other sources of generic incoming damage manipulation.
-     Reduces all damage types Leshrac receives, except from damage flagged as HP removal (e.g. Sunder).
-     Treat illusions and clones as heroes, creep-heroes as creeps.
-     The auto Lightning Storm strike uses fixed replenish time and is not affected by any cooldown reduction sources.
-     Does not strike invisible units or units hidden in the Fog of War.
- The name Leshrac comes from a Planeswalker from the "[https://mtg.gamepedia.com/Leshrac Magic: the Gathering]" multiverse.
-   Diabolic Edict is the name of an iconic black card in that game; much like the Dota 2 spell, the Magic card was more effective when there were fewer targets, as your opponent got to choose which target got hit.
-   When meeting Leshrac as an enemy or an ally, (who also happens to be a planeswalker or planeshifter in Dota 2's lore) will reference this in his lines towards Leshrac.
- Leshrac is an anagram of "Charles", a reference to the middle name of early Magic playtester Chris Page. An ultimately unpublished Armada comic would have expanded on Leshrac's story, tying him to the magic of Estark and confronting Taysir in the "Magic: the Gathering" universe.
- Leshrac's response <sm2>vo_leshrac_lesh_level_04.mp3</sm2> "An evil wind rises." is a reference to the real-life mazuku, which is Swahili for "evil wind". A mazuku is a toxic pocket of air that is rich in carbon dioxide which is lethal to anyone inside the pocket. It originates from vents in the earth such as lava tunnels where it rises into the low lying areas on the surface, or beneath lakes rich in CO2 where it rises into the air of the surrounding area via limnic eruptions.<ref>[https://www.youtube.com/watch?v=YEPNYRD09es Video clip from NOVA documentary showing the mazuku phenomenon]</ref>
- Nihilism is the rejection of all religious and moral principles, in the belief that life is meaningless.
