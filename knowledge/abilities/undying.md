# Undying

Wiki page last edited 2024-11-21.

## Decay (`undying_decay`)

Undying steals strength from all enemy heroes in an area, dealing base damage as he claims the enemy's strength for himself. Deals 2x damage to creeps.

Official notes:
- The strength stolen stacks, but can't cause a hero to have strength below 1.
- The strength steal takes effect before the damage is dealt.
- Affects invisible units.

Wiki notes:
- Decay first steals the , then applies its damage.
-   Despite the visual effects, the stolen strength is gained instantly.
-   Level|1 Deals 0 damage to affected units and fully procs on-damage effects (e.g. Corrosive Skin), except for abilities that have a minimum damage threshold (e.g. Gravekeeper's Cloak).
- Strength steals cannot reduce a hero's strength below 0, but Undying always gains the full amount of strength, no matter how much the target has left.
-   Cannot steal strength from illusions, but can temporarily steal from clones.
-     When multiple Meepo Clones are in the area, one of them, randomly chosen on each cast, gets their strength stolen.
-     The same applies to Arc Warden and the Tempest Double.
-   However, the damage still hit all affected targets.
-   The lost current health is not returned when the debuff expires on enemy heroes.
-     Treat creep-heroes as creeps.
- Temporarily increases Undying's both current and max health, health regeneration, and main attack damage by the same amount per cast.
-   Undying does not keep the current health percentage either. This affects the following things:
-   This health increase does not count as a heal, so it is unaffected by health-based amplifications and can bypass health freeze sources.
- Each stack places a new buff/debuff on both Undying and the target. This means their durations are independent of each other.
-   The on both Undying and his targets show how much strength they gained or lost.
-   The number of stolen strength stacks can be seen on the status buff icon.
-   Each status buff increases Undying's model size by 2%. This has no impact on his collision size.
-   Upon death, the dying hero's strength restores back to its normal values, while Undying keeps the bonus strength values for the remaining duration.
- [Scepter] Upon acquiring or losing Aghanim's Scepter, all stacks of stolen strength instantly update to the current values.
-   Upon updating the strength values, Undying's health stays the same.
-   However, debuffed enemies keep their current health percentage. Their health also only updates upon gaining or losing max health again.

## Soul Rip (`undying_soul_rip`)

Undying rips health away from all nearby units and uses it to heal an ally, or damage an enemy. Soul Rip can also be used to heal Tombstone.

Official notes:
- Can heal Tombstone, but can't heal or damage other buildings.
- Does not rip from invisible units, invulnerable units, units in the fog of war, or spell immune enemies.
- Does rip from spell immune allies, including zombies.

Wiki notes:
- Can cast on Tombstone regardless of factions, but not on any other ward type unit.
-   Can target enemy Tombstone, but does not damage or heal it.
- Cannot cast on Undying Zombie.
-   The health cost counts as setting health and is thus never lethal.
-   Does not count Undying, the target, enemy Couriers, wards, buildings, invisible, untargetable enemies and units in the Fog of War.
-   Spell immune and untargetable allies are counted, including ally Couriers and the Undying Zombies from Tombstone.
-   Units that require a certain amount of attacks to be killed and Familiars do not lose health when counted in by Soul Rip.
-   If there are no valid units within the search radius, no damage or healing is done.
- The damage or heal value is dependent on the number of units affected within the radius. It is then summed up and the target receives the total value in one instance.
-   Always heals for the full amount per instance, regardless of how much health is set from affected targets.

## Tombstone (`undying_tombstone`)

Summons a tombstone at the target point.  Zombies will frequently spawn next to every enemy unit in the area around the Tombstone, and attack them.  Zombies have the Deathlust ability, which causes their attacks to slow the target, and if the target reaches below a certain amount of health, increases the attack and movement speed of the zombie.

Official notes:
- Tombstone is Spell Immune, but can be healed by Soul Rip.
- Zombies and Tombstone are Spell Immune.
- If their initial target dies or goes out of vision, the Zombie will die.

Wiki notes:
-   The Tombstone spawns facing the same direction as Undying.
- Undying Zombies do not spawn for invisible units or units in the Fog of War.
-   Zombies also do not spawn for wards, buildings, Courier, hidden, untargetable units and zombies from an enemy Tombstone.
-   However, they spawn for invulnerable and ethereal units.
-   They are uncontrollable and do nothing but attack their set target. However, they can be boosted by allied abilities or auras.
-   A player may only have up to 64 zombies under their control, no matter how many Tombstones they summon.
- The zombies and their set target have the following interactions:
-   When the set target turns invisible, the associated zombies die after 0.1 seconds.
-     Does not die when set target turns untargetable.
-   When the set target dies, including with Reincarnation, the associated zombies die instantly. However, with Meepo Clones dying, the zombies stand around until the Tombstone expires.
-   When the set target turns invulnerable, ethereal, hidden, untargetable, or is affected by the Fog of War, the associated zombies will still follow it.
- When the Tombstone expires or is destroyed, all its zombies instantly die.
- Both the Tombstone and the Undying Zombie treats attacks from Roshan, illusions and creep-heroes as creeps.
-   Treats attacks from clones and Towers as heroes.
- Tombstones can also be affected by Soul Rip and Decrepify, regardless of source.
- Cos The and can spawn two types of Undying Zombies, either a crawling zombie or a walking zombie.
-   The zombie types are only for cosmetic purposes and have no impact on gameplay.
- [Shard] Adds an ally-only unit-targeting functionality to the ability, casting Tombstone on an ally instantly Bunkers them in it.
-   automatically targets self.
-   Cannot be cast on allies who have from Undying.
-   Can be cast on invulnerable or invisible allies, but not hidden ones.
-   Treats Meepo Clones and the Spirit Bear as heroes. Treats other clones, creep-heroes and illusions as creeps.
-   Tombstones have an ally-only visual indicator indicating that they can be bunkered in.
-   The Tombstone has a different model and looks fortified while an ally hero is entombed inside it.
-   Multiple Tombstones can each bunker its own ally hero, with the same restrictions.
- The ally hero entombed is invulnerable, hidden, and spell immune, they are silenced, muted and rooted for its entomb duration and are prevented from acting until exiting the Tombstone.
- [Shard] The ally exits the Tombstone if either:
-   Another ally enters the Tombstone.
-   The Tombstone is destroyed, denied, or expires.
- [Shard] Upon Tombstone expiring, the Tombstone first ejects the bunkered hero out, destroys itself, and does not stun the ally hero.
-     The Tombstone lasts its full duration, it is not bound to Undying's death timer and does not disappear when he respawns.
-     The passive cast on death does not trigger the cooldown and work while on cooldown, and do not cost mana.
-     They do not proc on-cast effects either.
-     It also triggers with Reincarnation sources.

## Flesh Golem (`undying_flesh_golem`)

Undying transforms into a horrifying flesh golem.  While in this state, he gains a percentage increase to strength, bonus movement speed, and causes attacks to slow, apply damage amplification, and spawn Tombstone zombies.

Wiki notes:
-   Checks Undying's strength periodically and adapts the bonus instantly.
- Successive casts update the ability values and refresh its duration.
-   However, leveling up the ability while active does not update its ability value.
- Multiple attacks on the same target do not stack but refresh the debuff duration instead.
-   The attacks first apply the debuff, then the attack damage.
- Applies generic incoming damage amplification on affected enemy units. Stacks additively with other sources of generic incoming damage manipulation.
-   The amplification affects all damage types the targets receive, including damage flagged as HP Removal and damage sources from Undying's allies.
- Flesh Golem is fully canceled on death.
- The status buff uses the other 16px|link=Spell immunity Spell Immunity icon.
- In DotA, his hero name was Dirge, and his hero title was Undying.
- Undying was originally an hero. He became a hero as he got reworked in the 6.58 gameplay patch. All his abilities, except Soul Rip got reworked. His old abilities are explained here.
- Undying makes several references to the "Left 4 Dead" series, saying names of special infected, campaign names, and even the title itself in his dialogue.
-   One notable reference is Undying's line, <sm2>vo_undying_undying_rare_01.mp3</sm2> "No dead are safe from Blueheart Bob."; this phrase is highly similar to the famous "Left 4 Dead" "Chicago Ted" graffiti line ("No zombie is safe from Chicago Ted").
-   Undying refers to Bounty Hunter as a Hunter due to the Hunter in "Left 4 Dead" being able to ambush players, just like how Bounty Hunter can.
-   Spirit Breaker is referred to as a Charger due to the Charger sprinting at other players and repeatedly stunning them, just like how Spirit Breaker can.
-   Venomancer is referred to as a Spitter for its ability to spit acid at players, similar to Venomancer himself.
-   Alchemist is referred to as a Jockey as the Jockey climbs on players and steers them, similar to how the Alchemist himself steers his Ogre.
- Undying also references the "Half Life" series in a rival line towards Tinker (<sm2>vo_undying_undying_rival_09.mp3</sm2> "For Lamarr."). Dr. Kleiner, who shares his voice actor with Tinker, has a pet headcrab named Lamarr. Headcrabs are small, parasitic creatures that attach themselves to the head of their victims, after which the victims turn into zombies.
- Undying's taunt against Kunkka <sm2>vo_undying_undying_rival_05.mp3</sm2> "Where is your ex-parrot?" is a reference to the famous Parrot Sketch from "Monty Python's Flying Circus".
- Undying's taunt against Invoker <sm2>vo_undying_undying_ally_10.mp3</sm2> "Carl? Is that you?" is a reference to the 6.72's leaked changelog (which turned out to be a fake), where Invoker's name "Kael" was mistakenly translated into "Carl".
- A dirge is a sombre song of mourning or grieving, typically performed at a funeral.
- <sm2>vo_undying_undying_purch_02.mp3</sm2> "Shop smart." is a reference to the "Army of Darkness" movie.
