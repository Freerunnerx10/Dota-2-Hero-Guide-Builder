# Centaur Warrunner

Wiki page last edited 2026-07-02.

## Hoof Stomp (`centaur_hoof_stomp`)

After a brief windup, Centaur Warrunner slams the ground, stunning and damaging nearby enemy units. During the delay, he is disarmed but can move.

Wiki notes:
-   When Centaur Warrunner turns invulnerable or hidden, or upon death.
-   When casting other abilities, including item abilities.
-   When issuing a Hold Position () or Cancel Current Action () command.
- Additionally, Centaur Warruner is disarmed during the wind-up.
- Hoof Stomp first applies the debuff, then the damage.

## Double Edge (`centaur_double_edge`)

Centaur strikes a mighty blow at melee range, damaging both himself and a small area around the target. Deals extra damage based on your strength. Centaur cannot die from Double Edge.

Official notes:
- Double Edge deals magic type damage to both the targets and himself.

Wiki notes:
-   Deals Physical damage to the affected targets and self.
-   The self-damage is never lethal, so it cannot be used to deny oneself.
- [Shard] The bonus is only granted when hitting heroes and clones, excluding illusions and creep-heroes.
-   Each hit enemy hero increases its stack count and refreshes the duration of the entire stack.
-   Since Double Edge first applies the strength stacks before the damage, the strength as damage multiplier effectively increases to the following values per stack upon cast:
- [Shard] Effectively increases Centaur Warrunner's health by , health regeneration by and main attack damage per point of strength.
-   Upon updating the strength values, Centaur Warrunner's health stays the same.
-   These increased stats are removed upon the buff expiring or upon death. He does not keep the current health percentage either.
-   This health increase does not count as a heal, so it is unaffected by amplifications.
-     Therefore, the health increase is not considered by Ice Blast's percentage health kill threshold and False Promise's delayed health amplification.

## Retaliate (`centaur_return`)

Centaur counters all attacks, dealing damage back to the attacker. Returns a fixed amount plus a percentage of your strength. Deals half damage to towers.

Official notes:
- Retaliate triggers when the attack hits.
- Retaliate deals damage to towers.
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
- The Retaliate damage is always dealt right before the attacker's damage is dealt to its target.
- Can proc on the secondary attacks from other instant attacks.
-   Cannot proc on attacks from wards and Undying Zombies.
-   Cannot proc on spell damage.
- Fully works against buildings and allied units, resulting in a deny if the damage kills the ally.
- Retaliate is an aura by default, but it affects Centaur Warrunner only, until the talent is learned. The buff is not visible on self.
-   Retaliate damage is based on the strength of the target that is attacked, not on Centaur Warrunner's.
-     Treat clones and creep-heroes as heroes, illusions as creeps.
-     Affects invulnerable allies, but not hidden allies.
-     Retaliate damage is still sourced to Centaur Warrunner, and not to the ally bestowing the aura.

## Work Horse (`centaur_work_horse`)

Centaur hitches a cart behind him. While active, Centaur gains the benefit of Stampede for the current level of Stampede, and can cast Hitch a Ride on a target ally.

Wiki notes:
- Grants only Centaur Warrunner the Stampede buff based on its current level upon cast.
-   If Stampede is not learned, Work Horse deals an instance of 0 damage.
-   Fully procs on-damage effects if no abilities are on cooldown, such as Corrosive Skin, except those which have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- If cast while already in Stampede, its duration gets extended by the same value instead.
-   Each successive cast increases the Stampede duration. There is no limit to how often this can be done.
- Stampede notes fully apply.
- The ability's cooldown starts upon the cart disappearing, not upon cast.

## Hitch A Ride (`centaur_mount`)

Centaur tosses an ally into a cart hitched behind him. While in the cart, the ally is invulnerable and can still cast and attack normally, but cannot move independently or be targeted by opponents. Increases the attack range of melee heroes by 200.

Wiki notes:
- Replaces Work Horse until the sub-ability is used, the ally hero is unmounted, or until the total cart duration ends.
- The ally hero is instantly pulled onto the cart, in an arc with a height of ≈110, and varying lengths. The mount always takes 0.5 seconds.
-   The ally hero is now rooted during the mount duration.
- The cart created is always range behind Centaur Warrunner.
-   Moving beyond this range pulls or turns the cart along with the mounted ally hero.
-   Since the distance between the ally hero and the cart is 90, the maximum distance between the mounted ally and Centaur is 240.
- While hitching, the ally hero on the cart is ≈80 distance above the ground.
-   If the target is already a flying unit or has flying movement while hitching, its total z-axis will be equal to the cart height and the ascending height.
- While hitching, the ally hero is phased and fully untargetable.
-   Any attack or ability targeting the mounted hero that is already in its attack or cast animation gets canceled.
-   Does not prevent Spell Reflection from reflecting abilities back at the mounted ally hero.
-   Does not disjoint projectiles.
-   Certain abilities can bypass unselectability conditionally, while almost every other ability treats the mounted ally hero as if it were invisible.
-   Hitch A Ride has the highest priority in the group position changing effect abilities, making only the following abilities able to unmount the ally:
-     Teleport sources (e.g. Blink).
-     Walrus PUNCH!, Walrus Kick, Pulverize and Will-O-Wisp.
-   If the ally hero gets teleported any distance (even at 0 range), the cart disappears.
-   The cart also disappears when either Centaur or the mounted ally hero dies.
-   However, the cart does not disappear when Centaur is hidden.
- If the caster does not have Work Horse, Hitch A Ride does nothing to the ally, consuming mana and wasting the cooldown.

## Stampede (`centaur_stampede`)

Centaur leads all allies into a vicious charge causing them to move through units at max speed and slow any enemy units they trample. Trampled enemies take damage based on Centaur Warrunner's strength. Each enemy can be trampled once.

Wiki notes:
- Affects every player-controlled allied unit, except for the following units:
-   Couriers, wards and buildings.
-   Haunt-based illusions.
-   Uncontrollable units (e.g. Hawk).
- Grants affected allies phased and haste movement, meaning they cannot be slowed below the hasted value.
-   Affects invulnerable and hidden units as well.
- Checks Centaur Warrunner's current whenever trampling an enemy, so it adapts immediately.
-   However, the strength as damage multiplier is set upon cast and does not adapt upon leveling up the ability.
-   The strength as damage multiplier is not capped at 0 strength, meaning if the Centaur has negative strength, it deals 0 damage per second.
-   Fully procs on-damage effects (e.g. Corrosive Skin) when the caster has 0 strength, except for abilities that have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Stampede first applies the damage, then the debuff.
- The damage is sourced to each buffed ally, meaning certain on-damage effects (e.g. Blade Mail) react to the buffed ally rather than to Centaur Warrunner.
- In DotA, Bradwarden's hero title was Centaur Warchief.
- Bradwarden is the name of a centaur in the first "DemonWars Saga" trilogy by R.A. Salvatore.
- Hoof Stomp's animation originally consisted of Centaur Warrunner slamming the ground with the shaft of his axe. This was later changed after the community requested that the animation reflects the ability name.

## Horsepower (`centaur_horsepower`)

Centaur Warrunner gains 30% of his strength as bonus movement speed.<br><br> This Movement speed bonus does not stack with bonuses from boots.
