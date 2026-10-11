# Spectre

Wiki page last edited 2024-11-21.

## Spectral Dagger (`spectre_spectral_dagger`)

Spectre flings a dagger to draw a Shadow Path, dealing damage and slowing the movement speed of any enemies along the trail. Units hit by the dagger also trail a Shadow Path. While treading the path, Spectre moves faster and phases through otherwise impassable terrain.

Official notes:
- There is a 1 second grace period after leaving the path where no collision is preserved.
- Does not trigger spell block or spell reflect.

Wiki notes:
- Treat clones, illusions and the Spirit Bear as heroes, other creep-heroes as creeps.
- When unit-targeted, the Spectral Dagger homes in on the target unit until it reaches it.
-   Only heroes can be unit-targeted.
-   Targeting other units other than heroes causes the Spectral Dagger to be ground-targeted.
- The dagger also applies one instance of Desolate based on its current level if the target is a lone target within radius.
-   Only units damaged by Spectral Dagger are considered valid targets for this Desolate application.
-   Desolate notes fully apply. If it is not learned, or if the caster does not have Desolate, no bonus damage is applied.
-   Spectral Dagger first deals its damage, applies Desolate, then applies the Spectral Dagger debuff.
- Applies the on hit enemy heroes, making them trail a Shadow Path like the Spectral Dagger.
-   This debuff also grants shared vision over the enemy heroes, revealing their silhouette when they become invisible.
- Grants Spectre the following bonuses while on the Shadow Path:
-     Successive movement speed buff refreshes its duration from the same source.
-     An enemy Spectral Dagger does not apply the movement speed slow on Spectre when she has the buff modifier.
-     Although the path modifier is applied on illusions, it does not increase their movement speed.
-     The hidden buff is not applied to Spectre's illusions.
- Both the path modifier on Spectre and on enemies while being on the path is dispellable.
-   However, as long as Spectre stays on the path, it is immediately reapplied to her again.
-   For enemies, the movement speed slow debuff is not reapplied immediately but is applied again if they leave the path and enter it again.
-   Dispelling the debuff on enemy heroes stops them from creating or extending the path, but does not remove already created paths.
-   The number of debuff reapplication attempts is affected by the following conditions:
-     When Spectre, the primary target and the secondary target are in a straight line, the debuff will be reapplied 11 and 10 times on the secondary target with a 24-bound radius and an 8-bound radius respectively.
-     The debuff will reapplied 8 times, when the secondary target touches, but does not intersect with the Spectral Dagger path.
- Spectral Dagger of different sources are independent of each other.
- Does not affect Couriers.

## Shadow Step (`spectre_shadow_step`)

Sends an uncontrollable illusion at a target that follows and attacks the target.<br><br>The Reality sub-ability may be used to teleport to the illusion, destroying it.

Wiki notes:
- The illusion spawns 87-distance from the affected enemy hero if the target's collision size is , and 58-distance if its collision size is , at a random spot around the target.
-   All Shadow Step-based illusions have a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- Cannot be cast on creep-heroes.
- The illusions disappear once their target dies.
- The name Mercurial most likely comes from the DeviantART account of Kenneth Tan, the person who made the 6.28-6.32 loadscreen.<ref>[http://www.playdota.com/forums/showthread.php?t=199169 Playdota thread about hero name origins]</ref><ref>[http://mercurialxen.deviantart.com/art/Defense-of-the-Ancients-29500763?q=gallery%3AMercurialXen%2F578732&qo=36 The loading screen from the artist Mercurial got her name from]</ref> 6.28 is also the version in which Spectre got released in DotA.
- In 6.28-6.32, Spectre used to known as the "Avatar of Vengeance", which is also the name of the unit summoned by the Warden in Warcraft III.
- "Mercurial" means "swift, shrewd, and deceitful", which is attributed to the Roman god of thieves, Mercury, as Spectre is an agile and quick Hero. It can also refer to the planet Mercury, since Spectre is an otherworldly entity. Mercurial can also hint towards the element Mercury, often called "quicksilver," which is another reference to Spectre's speed and mobility. When used as an personal adjective, mercurial can mean a personality quick to change and dangerous to both the person receiving and transmitting. Someone quick to forgive and quick to anger would be mercurial, but not someone who holds grudges or holds none. See Mercutio (obviously named) from Romeo and Juliet.
- Spectre's alternate/fun name "Qwerty-" was given to her for remembering a legendary Dota player Zaven "Qwerty" Terminasov, who died on December 5, 2010.
- Spectre's voice responses are overlayed with the same track playing backwards, bearing a huge similarity to the Spirit of Vengeance's voice in "Warcraft III: Frozen Throne", which is also the voice of Spectre in DotA.
- Spectre has fewer model animations than any other hero in the game.

## Dispersion (`spectre_dispersion`)

Spectre disperses part of the damage dealt to her, reflecting it to all nearby enemies. The effect lessens with distance.

Official notes:
- The reflected damage is not dealt to Spectre.
- Illusions don't get this ability.
- Damage is reflected before reductions, and is returned as the same damage type.
- Damage done by this ability is considered reflected damage. Reflected damage does not provide any lifesteal and cannot be reflected.

Wiki notes:
-   This effectively reflects overkill damage dealt to Spectre. If a damage source exceeded Spectre's health and killed her, the damage reflected will be the same damage value.
-   If both Spectre and an enemy would die to the damage simultaneously, the enemy is always killed first.
- Applies generic incoming damage reduction on Spectre. Stacks additively with other sources of generic incoming damage manipulation.
-   Neither reduces nor reflects damage flagged as HP removal.
- Affects and reflects all damage types Spectre receives, the reflected damage is returned as the same damage type as it was received.
-   Damage reflected is flagged as HP Removal, it does not trigger any on-damage effects.
- Reflected damage is not shared between enemies within the radius, all of them take the full amount of damage based on their distance with Spectre.
-   This is how much damage Dispersion reflects back to enemies at certain distances:

## Reality (`spectre_reality`)

Spectre assumes the target Shadow Step or Haunt illusion, destroying it.

Wiki notes:
- Does not disjoint projectiles upon cast.
- When ground-targeted, Spectre exchanges places with the closest Shadow Step-based illusion from the targeted point.
- Spectre still plays the full ability cast animation when casting this sub-ability when there are no currently active Shadow Step-based illusions.
- Instantly applies Spectral Dagger modifier without using a projectile, based on its current level on the target. This can only happen once per illusion.
-   Also apply one instance of Desolate based on its current level if the target is a lone target within radius.
-   Spectral Dagger applied by Reality does not cost any mana and is applied even if the ability itself is currently not castable.
-   Spectral Dagger notes fully apply. If it is not leveled, no buffs or debuffs are applied.
- [Scepter] Can be cast multiple times until Haunt ends or all Shadow Step-based illusions are dead.
-   After swapping positions, the Shadow Step illusion still walks towards its target and attacks it.

## Desolate (`spectre_desolate`)

Spectre and her illusions deal bonus Pure damage if attacking an enemy that does not have any allied units within a 350 radius around them.

Official notes:
- Damage is dealt before Spectre's attack.
- Spectre's illusions also have Desolate.

Wiki notes:
-   Upon Spectre's attack hitting the target.
- The bonus damage is dealt in a separate damage instance and counts as spell damage.
-   This means it is not affected or considered by anything that works with attack damage.
-   This also means that it fully works with spell damage amplification and spell lifesteal.
- Works against any enemy unit, except for wards and buildings.
- Desolate completely ignores nearby wards, buildings, ally Couriers, invulnerable and hidden units.
-   This means that Desolate still deals its damage when the target only has any of the above as allies nearby.
- Only checks for allies of the target, meaning nearby neutral creeps do not prevent it from dealing damage to units of the enemy team, and vice versa.

## Haunt (`spectre_haunt`)

Creates a spectral nemesis to haunt all enemy Heroes.<br><br>Haunt illusions are uncontrollable, take extra damage, and deal less damage than Spectre herself.  They ignore terrain.<br><br>The Reality sub-ability may be used to teleport to the illusion, destroying it.

Wiki notes:
- Haunt illusions are selectable and have unobstructed pathing, but uncontrollable.
- The illusion spawns 87-distance from the affected enemy hero if the target's collision size is , and 58-distance if its collision size is , at a random spot around the target.
-   All Haunt-based illusions have a expr <code> × Illusion<sub>LVL</sub></code> bounty.
- They do not attack but still follow invisible heroes. They also spawn on and follow invulnerable and hidden heroes.
-   Treats Meepo Clones and the Spirit Bear as heroes, and other clones and illusions as creeps.
- The illusions disappear once their target dies.
- Cos Has a cast backswing of 0.85 with the equipped.
