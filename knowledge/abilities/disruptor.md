# Disruptor

Wiki page last edited 2024-10-31.

## Thunder Strike (`disruptor_thunder_strike`)

Repeatedly strikes the targeted unit with lightning.  Each strike damages nearby enemy units in a small radius and slows enemy movement and attack speed by 100% for 0.3 seconds.  Provides vision of its target.

Wiki notes:
- Exposes the affected target, but does not provide True Sight over it.
- Thunder Strike hits all enemies within the Kinetic Field if the affected target is within the Kinetic Field radius.
- The strikes first apply the , then the damage.
- The persists through death. If the target dies, Thunder Strike continues to apply damage at its death location.
- Provides a 3.34-second 450 radius flying vision at the target's last location when the debuff expires or when it is dispelled.
- Successive casts on the same unit do not stack but refresh the duration.
- [Shard] Adds area-targeting functionality to Thunder Strike, it may be unit-targeted on an enemy or ground-targeted.
-   When targeting an enemy, it follows the targeted enemy like how a regular cast does.
-     If an enemy unit comes within range during its dormant duration, Thunder Strike attaches to it and strikes the target following its ability notes.
-     If no enemy unit comes within range after the dormant duration, it strikes the ground.
-   Acquiring Aghanim's Shard does not update the current active instance.

## Glimpse (`disruptor_glimpse`)

Teleports the target hero back to where it was 4 seconds ago.  Instantly kills illusions. Deals damage equal to a percentage of the distance glimpsed, that cannot go over a damage maximum.

Official notes:
- The travel time is a function of the distance the target will travel.

Wiki notes:
-   The projectile travels at a speed of 600, or reaches the mark in 1.8 seconds, whichever is faster.
-   The projectile provides 400 radius flying vision while traveling, which lingers for 3.34 seconds at the marked location.
- The location at which the target lands after Glimpse is marked with a blue visual effect which is visible to everyone.
- Does not move debuff immune or hidden units, but can move invulnerable units.
-   Does not kill strong illusions.
-   Following the general rule of position changing effects, it can cancel abilities like Time Walk or Ball Lightning.
- The target is silenced and is given a stop command as soon as it is moved back, effectively canceling channeling abilities.
- Glimpse deals damage (before reductions) to the affected target upon arriving at the marked location.
- Does not disjoint projectiles for the target upon teleporting them.
- Cannot be cast on creep-heroes.

## Kinetic Field (`disruptor_kinetic_field`)

After a short formation time, creates a circular barrier of kinetic energy that enemies can't pass.

Official notes:
- Debuff Immune units can travel through the field.

Wiki notes:
-   The visual and sound effects during the effect delay are visible and audible to everyone.
-   This effectively causes enemy units touching the barrier to come to a halt.
-   The slow is only present when facing the barrier. Units at the barrier facing away from it are not slowed.
-   Since the slow is fluctuating a lot, it is not displayed in the HUD.
- Stops units with flying movement and units with unobstructed movement as well.
- Besides preventing enemies from walking in or out of the area, the following movement abilities are unable to pass the barrier either:
-   Jetpack, Starbreaker, Skewer, Rebound (initial dash), God's Rebuke, Leap, Primal Spring, Tree Dance, Sun Ray, Onslaught, Pounce, Firesnap Cookie, Arctic Burn, Force Staff and Hurricane Pike.
-   The following units are not affected by abilities, however, they also cannot pass the barrier:
-     Phantom and Healing Ward.
- Deals 0 damage to units affected by the in 0.25-second intervals.
-   Fully procs on-damage effects (e.g. Corrosive Skin), except for abilities that have a minimum damage threshold (e.g. Gravekeeper's Cloak) and on certain exceptions (e.g. Blink).
-   Despite dealing exactly 0 damage, it visually displays that it deals 1 damage in 0.25-second intervals.
- Thunder Strike hits all enemies within the radius, as long as the enemies are affected by a Kinetic Field .

## Kinetic Fence (`disruptor_kinetic_fence`)

After a short formation time, creates a wall out of kinetic energy that enemies cannot pass.

## Electromagnetic Repulsion (`disruptor_electromagnetic_repulsion`)

Whenever Disruptor takes more than 250 damage from any source within 400 radius, all nearby enemies within take damage equal to 1.5x of Disruptor's Intelligence, and are pushed back up to a 400 distance away.

Official notes:
- After 7s, the damage counter is reset.

## Static Storm (`disruptor_static_storm`)

Creates a damaging static storm that also silences all enemy units in the area for the duration.  The damage starts off weak, but increases in power over the duration.

Wiki notes:
-   Static Storm applies all effects to invulnerable units, but not hidden units.
-   [Scepter] Does not update the current instance if the affected target is within the effect radius while acquiring the item.
-   Since the ability upgrade is determined if Disruptor has Aghanim's Scepter equipped when the affected target(s) are within the effect radius, therefore, the effect radius applies the mute upon enemies re-entering.
- The damage on each instance is determined by the given max damage per second, divided by the max instance, then multiplied by the current instance count.
- When first released in DotA his hero title was actually "Far Seer" which is a hero title belonging to the Orc faction in Warcraft III. His title was changed to Disruptor, since the Far Seer title did not fit him.<ref>[http://classic.battle.net/war3/orc/units/farseer.shtml Far Seer from Warcraft 3.]</ref>
- In DotA, his name and title is "Thrall, the Disruptor". Thrall is best known as the former warchief of the Orcish Horde in the "Warcraft" universe. His name and title got changed to Disruptor, the Stormcrafter for copyright reasons.<ref>[http://www.wowpedia.org/Thrall Former Orcs warchief Thrall.]</ref>
- Disruptor's lore reveals that his race is called the Oglodi, while his voice lines confirm that Axe and Warlock are of the same race as he is.
- <sm2>vo_disruptor_dis_kill_10.mp3</sm2> "You've been disrupted." is a reference to the famous AC-DC song "Thunderstruck".
- <sm2>vo_disruptor_dis_lasthit_07.mp3</sm2> "So it goes." is a reference to a famous quote by Kurt Vonnegut in his book "Slaughterhouse-Five", and is meant as a response for when death occurs.
- In Disruptor's Splash art you can see the silhouette of Nyx Assassin in the background.
