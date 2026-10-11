# Witch Doctor

Wiki page last edited 2026-06-04.

## Paralyzing Cask (`witch_doctor_paralyzing_cask`)

Launches a cask of paralyzing powder that ricochets between enemy units, stunning and damaging those it hits. Damage increases each bounce.

Official notes:
- Targets can be hit multiple times, as long as another unit is struck in between the bounces.

Wiki notes:
- Cannot bounce on the following units:
-   On invisible, invulnerable, hidden or attack immune units.
-   On enemy Couriers.
- Can bounce on units in the Fog of War.
-   Since the projectile cannot be disjointable, already airborne projectiles can bounce to and off of units affected by hidden or Spell Block sources.
- The projectile can bounce on the same unit multiple times, but only when another target was hit between the bounces.
- The stun duration treats clones, creep-heroes, Roshan and the Spirit Bear as heroes, but treats illusions as creeps.
-   However, the damage treats illusions, clones, and creep-heroes as heroes.
- The cask first applies the debuff, then the damage.
- If Paralyzing Cask is cast multiple times, the previous cast's bounce counter gets reset.
-   All Paralyzing Cask instances from the source use the same bounce counter, instead of each instance having an independent counter.

## Voodoo Restoration (`witch_doctor_voodoo_restoration`)

Witch Doctor focuses his magic to heal nearby allied units, costing Witch Doctor mana every second Voodoo Restoration is active.

Official notes:
- Healing is done in 0.33 second intervals.
- Can heal Spell Immune units.

Wiki notes:
- Disabling Witch Doctor does not toggle Voodoo Restoration. However, he cannot turn it off himself while disabled either.
-   While Witch Doctor is invulnerable or hidden, all effects of Voodoo Restoration still applies. In this case, the mana per second cost will not be consumed.
-   The ability if Witch Doctor does not have enough mana to support another heal instance.
-   Neither affect invulnerable nor hidden units.
-   Fully affect ally Couriers.

## Maledict (`witch_doctor_maledict`)

Curses all enemy Heroes and player-controlled targets in a small area, causing them to take a set amount of damage each second, as well as bursts of damage every 4 seconds based on how much health they have lost since the curse began.

Official notes:
- If an affected hero's health has increased above the amount they had when Maledict was cast, the burst damage will be 0.

Wiki notes:
- The burst damage is based on the difference between the hero's current health and its health as Maledict is applied.
-   This means the bigger the difference between current health and health upon receiving the debuff gets, the more damage the bursts do.
-   Vice versa, the lower the difference gets, the lower the burst damage. Therefore, getting healed during it reduces its damage.
-   It also means it does not matter how affected units lose health, as it directly compares its health values, not damage values.
-   This is how much of the lost health is re-dealt as spell damage by Maledict, depending on when the health was lost during Maledict on each level (before reductions):
-   The bursts happen 0.1 seconds before each 4th damage tick, so the bursts happen after the 3rd, 7th, and 11th damage tick.
- The debuff can be placed on illusions and creep-heroes.
- Successive casts neither update the damage values nor damage intervals, but refresh its duration.
- Affects invisible units and units in the Fog of War.
-   Neither affects invulnerable nor hidden units.

## Voodoo Switcheroo (`witch_doctor_voodoo_switcheroo`)

Turns Witch Doctor into a Death Ward briefly with reduced attack speed. He is hidden during this time.

Wiki notes:
- Disjoints projectiles upon cast.
- Witch Doctor is invulnerable, hidden, and prevented from acting for the duration.
- Death Ward based on its current level is summoned at Witch Doctor's location.
-   Death Ward and its Ability Upgrade notes fully apply. If it is not learned, Voodoo Switcheroo does nothing upon cast.
- Voodoo Switcheroo cannot be canceled prematurely and always lasts for the full duration unless Witch Doctor dies during it.

## Gris-Gris (`witch_doctor_gris_gris`)

Witch Doctor gets a Gris-Gris, an item that cannot be dropped or placed in the backpack. When the owner dies, 100% of the gold lost from death is added to the item, and will be refunded when the item is consumed. The value of the Gris-Gris is increased by 1 every 3s. <br><br> Right-click to consume and permanently remove the item.

## Death Ward (`witch_doctor_death_ward`)

CHANNELED - Summons a deadly ward to attack enemy heroes within its attack range. Lasts a maximum of 8 seconds. Death Ward has 50% bonus accuracy.

Official notes:
- The Death Ward is invulnerable, and is only destroyed if Witch Doctor is interrupted or its duration expires.
- The Death Ward can be controlled, and made to attack a specific target.
- Death Ward attacks once every 0.22 seconds.

Wiki notes:
- The projectile's damage on the primary target has the following properties:
-   Deals pure attack damage based on the current level sourced to the Death Ward itself.
-   The damage can trigger attack modifier and on-hit effects, but does not ignore evasion.
-   Death Ward can target or the projectiles may fire toward attack immune primary targets despite being fully immune to attack damage.
-   Stacks multiplicatively with other outgoing accuracy sources.
- After the channeling stops or is interrupted, the Death Ward is now phased and will expire in 5 seconds.
-   During this time, the Death Ward provides a 5-second and ground vision at its location.
-   Cannot bounce to invisible units or on units in the Fog of War.
-   Cannot bounce to attack immune secondary targets.
-   Acquiring Aghanim's Scepter immediately upgrades the current Death Ward instance.
- [Scepter] The bouncing projectile's damage has the following properties:
-   Does not perform instant attacks.
-   The spell damage is neither based on the Death Ward's attack damage values nor the damage value received on the target.
-   The damage does not trigger any attack modifier or on-hit effects and ignore evasion.
- Witch Doctor is sometimes called "The Walking Fountain", referring to his support abilities Voodoo Restoration and Death Ward.
- Witch Doctor's last hit response <sm2>vo_witchdoctor_wdoc_lasthit_05.mp3</sm2> "Pills here!" is a reference to "Left 4 Dead", another title from Valve, where the players can notify the other survivors that they found pills. The survivors would say "Pills here" upon finding some.<ref>[http://left4dead.wikia.com/wiki/Healing_items#Pain_Pills Pills here!]</ref>
- Witch Doctor's original name in DotA was Vol'jin, a reference to the character from the "Warcraft" universe. Vol'Jin is the warchief of the playable race, the Trolls.<ref>[http://www.wowpedia.org/Vol%27jin Vol'Jin from the Warcraft universe.]</ref>
- Witch Doctor's fun name in DotA was Moose, taken from the player DL.Moose who played the Witch Doctor.
- His dying line <sm2>vo_witchdoctor_wdoc_death_10.mp3</sm2> "Bad medicine.." is likely a reference to Bon Jovi's popular old classic "Bad Medicine".
- <sm2>vo_witchdoctor_wdoc_kill_03.mp3</sm2> "Ask not for whom the spell tolls." is a reference to John Donne's poem "Meditation XVII".<ref>Devotions upon Emergent Occasions</ref>
- Witch Doctor's name, Zharvakko, is maybe a reference to the popular novel and film "Doctor Zhivago".<ref>[https://www.imdb.com/title/tt0059113/ Doctor Zhivago]</ref>
