# Huskar

Wiki page last edited 2026-07-06.

## Inner Fire (`huskar_inner_fire`)

In a fiery rage, knocks all nearby enemies away from you to a fixed distance, dealing damage and silencing them.

Wiki notes:
-   Enemies are not disabled during the knockback. They can still turn, cast abilities and use items. Channeling abilities are not interrupted.
-   Can push units over impassable terrain. Destroys trees enemies come in contact with during the knockback.
-   Does not knockback Roshan, but does damage and disarm him.
- [Shard] Inner Fire now applies a movement speed slow and heal.
-   The is also responsible for the movement speed slow.
-   Always heals for the full amount per instance, regardless of how much damage the target(s) takes.
-   Treats illusions and clones as heroes, and creep-heroes as creeps.

## Burning Spear (`huskar_burning_spear`)

Huskar sets his spears aflame, dealing damage over time with his regular attack.  Multiple attacks will stack additional damage.  Each attack drains some of Huskar's health.

Official notes:
- Burning Spear stacks additively when used multiple times on one target.  There is no cap.
- Huskar cannot kill himself with this skill.
- Incendiary does not deal extra Max Health Burn Damage to Roshan.

Wiki notes:
-   Current health as cost is non-lethal. Therefore, this ability can be cast even with 1 health.
- Burning Spear's cast range can only be further increased by attack range bonuses of the same range as the caster. However, it is not affected by cast range bonuses.
- Places two debuffs on the target with each attack — the first debuff gets refreshed, while the second debuff is stacked.
-   A number on the first debuff's icon shows the number of stacks, visible to everyone.
-   The stacks' durations are independent of each other. Successive casts do not refresh the duration of previous casts.
-   The is only placed once and refreshed with successive casts.
-   The debuff deals damage 1 second after it is applied, and can be defined as:
-   The damage is decided by the ability's level upon placing the . Therefore, placing new Burning Spear stacks with a higher ability level on targets with old active stacks uses the old damage value.
- Cannot be cast on buildings, wards, and ally units.

## Berserker's Blood (`huskar_berserkers_blood`)

Huskar's injuries feed his power, giving increased attack speed, magic resistance and health regen based on missing health. Health regen is a percentage of your strength.

Official notes:
- Bonuses are provided linearly, no bonus at Full HP and full bonus at strictly less than 10%% HP.

Wiki notes:
- Although not visible in the HUD due to it not showing enough decimals, each missing point of health grants bonuses.
- The bonuses grow exponentially, ramping up faster the lower his health is.
-   The benefits ramp up to approximately 50% of the ability values at 40% max health and 75% of the ability values at 25% max health.
- Stacks multiplicatively with other magic resistance sources.
- The health percentage is checked periodically and the effects are adapted instantly.

## Blood Magic (`huskar_blood_magic`)

Huskar does not have mana. Mana costs of items are converted into health costs.<br/><br/>Huskar's Health Costs are Magical Damage and can be reduced by Magic Resist.

## Life Break (`huskar_life_break`)

Huskar draws upon his health to break an enemy's life, leaping at a target to shatter a percentage of that hero's current health and slow both their movement and attack speed.  While leaping, Huskar is Debuff Immune with 60% magic resistance. DISPEL TYPE: Basic Dispel

Official notes:
- If Huskar is disabled during the charge or the target moves more than 1400 units in 0.015 seconds, the charge stops.
- Slow works on Spell Immune units.
- Life Break cannot be disjointed.

Wiki notes:
- Applies a basic dispel on Huskar upon cast.
-   This modifier grants Huskar debuff immunity, magic resistance bonus, disarms him, forces him to face the target, and is responsible for the leap animation.
-   Since the modifier has a set max duration, it can expire while leaping, continuing the rest of the leap without its effects.
- Stacks multiplicatively with other magic resistance sources (e.g. Berserker's Blood).
- Huskar does not need to turn in order to cast targeted abilities or items during the leap.
-   However, the following effects are able to stop the leap:
-     When Huskar is disabled during the leap.
-     Position change effects (e.g. Blink) or affected by other forced movement sources.
-     When the distance between the target and Huskar becomes greater than 2440 at any time during the leap.
-   However, the projectile itself does not stop. If re-cast before the projectile reaches the target, Life Break's effects are still applied on Huskar and that target.
- Can be cast on and debuff Roshan, but does not damage him.
-   Can be cast on Couriers.
- The following effects are applied on the target and Huskar upon Life Break connecting:
-   Deals magical damage to both Huskar and the target based on their health.
-     Since the magic resistance bonus is only granted while leaping, the current health as self-damage value is not affected by Life Break's own magic resistance bonus.
-     The self-damage is not lethal, it cannot be used to deny oneself.
-   Huskar is then given an attack order on the target, regardless of auto-attack settings.
- [Scepter] Life Break now taunts the target upon cast, forcing them to attack Huskar.
-   Does not silence the target, so active attack modifiers with on are still applied.
-   Has the same taunt priority as Berserker's Call, Little Friends and Winter's Curse, but lower than Duel.
-   Since the ability upgrade is determined if Huskar has Aghanim's Scepter equipped, the taunt is applied if Huskar has the item equipped while being dragged by Life Break's projectile.
- Huskar's name might be derived from the Old Norse word "Huskarl", the title given to the highly-skilled bodyguards of important Norse lords and kings.
- His name might also be derived from Huáscar Inca, a leader of the Inca Empire in the 16th century. Huskar's lore also connects him to Dazzle, who is a Shadow Priest (fits in the Native American shaman role).
- Before 6.79, you could use a Ghost Scepter and then manually cast Burning Spear on enemies. You would take little magic damage since the magic resistance provided by Berserker's Blood reduced the incoming magic damage significantly, while also being immune to physical damage because of the ethereal state.
- "In The Lab", a VR game by Valve, there are some Bendie soldiers who wield Huskar's throwing spears in the minigame Longshot, along with other Dota 2 weapons like Axe's war axe, Dragon Knight's sword and Stout Shield.
