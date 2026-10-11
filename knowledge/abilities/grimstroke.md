# Grimstroke

Wiki page last edited 2024-11-21.

## Stroke of Fate (`grimstroke_dark_artistry`)

Grimstroke paints a curved path of ink with his brush, damaging and slowing enemies. The damage is increased with each enemy the ink hits.<br><br> Can be put on alt-cast to have the path be straight.

Wiki notes:
- The ink trail starts 120 range towards Grimstroke's left side and travels towards the targeted point.
-   This means the ink's travel direction is not based on the caster's facing direction, but instead on the angle between the aforementioned points.
-   automatically launches Stroke of Fate to the right of Grimstroke's facing direction.
- Stroke of Fate first applies the damage, then the debuff.
- The damage increment has no cap and counts any valid units hit by the ink.
-   Neither affects nor counts invulnerable or hidden units to the total damage.
- Plays an initial sound and particles upon start casting, visible and audible to everyone.
- The projectile provides ground vision within its effect radius around it as it travels. This vision does not last.
-   Provides a 2-second 250 radius flying vision at every hit enemy's location and at the end location of the projectile.

## Phantom's Embrace (`grimstroke_ink_creature`)

Summons a phantom that moves quickly towards the target, latching to it when she arrives. Once latched, the phantom damages and silences. If she survives the full latch duration she rends her victim for heavy damage and refreshes Phantom's Embrace's cooldown. Hero attacks against the phantom count as 3 attacks each.

Official notes:
- The phantom falls off if the target becomes invisible or spell immune.
- The phantom will return if the target dies during the latch.

Wiki notes:
- The Phantom is attackable as soon as it is spawned, so it can be killed before it reaches its target.
-   Phantoms are attached-type units, and have the highest priority for auto-attack behaviors.
-   Treats attacks from clones and illusions as heroes, and attacks from creep-heroes as creeps.
-   Towers ignore the Phantom.
- The Phantom latches onto the target when it comes within 130 range of it. Once latched, it always stays 130 range in front of the target.
- The Phantom is instantly killed in the following conditions:
-   When its target dies while traveling.
-   When its target turns invisible, including while the Phantom is still traveling towards it.
-   When its target turns invulnerable or hidden, but not while traveling.
-     If the Phantom is in traveling, it will be killed when arriving at the invulnerable or hidden unit.
-   Does not return when it is killed or instantly killed in the aforementioned conditions.
-   Chronosphere instantly causes already latched Phantoms to return to their caster, and freezes traveling Phantoms.
- While attached, the Phantom silences its target and deals damage to it.
-   The damage per second and rend damage component on the affected target is sourced to Grimstroke, not the Phantom.
-   Therefore, the damage is affected by outgoing damage manipulation and spell lifesteal.
- Successive casts on the target fully stack and share one debuff.
-   The damage per second is increased for each stack. All Phantom instances on the same target share the same damage interval and are summed up into one instance per interval.
- The Phantom resets the cooldown of the Phantom's Embrace upon having fully returned to Grimstroke.
-   With multiple Phantoms, each fully returned Phantom resets the cooldown of the ability independently.
- The ability itself provides no vision, but the Phantom provides shared vision and ground vision over the target while flying towards it, and while latched.
-   The granted vision instantly stops once the Phantom unlatches itself from the target and while traveling back to the caster.
- The Phantom is untargetable and uncontrollable while it returns to the caster.

## Ink Swell (`grimstroke_spirit_walk`)

Grimstroke shrouds an allied unit in ink, increasing its movement speed. Enemies in range of the allied unit are damaged with inky tendrils over time. After 3 seconds it applies damage and stun in an area around the unit in proportion to how long ink tendril was near any hero.

Wiki notes:
-   automatically targets self.
- Ink Swell first applies the damage, then the debuff.
-   [Shard] Ink Swell also heals the affected ally based on the same damage intervals.
- The ability values are based on the number of damage instances the tendrils applied per enemy hero within the radius upon losing the buff or when the Ink Explosion sub-ability is used, regardless of how much damage the target(s) actually receive.
-   This means to reach the max power, at least one enemy hero must be damaged throughout the whole duration of Ink Swell.
-   Treats clones as heroes, illusions and creep-heroes as creep.
- Each damage instance increases the max power as follows:
-   However, if the affected unit dies, Ink Swell does not apply the expire damage and stun within the radius.
- [Shard] Ink Swell now heals the affected ally based on the tendril instances per enemy hero hit, and also when the buff expires following the ability notes above.
-   Both components always heal for the full amount per instance, regardless of how much damage the enemy target(s) actually takes.
- The tendrils' healing value on the affected ally can still be subjected to heal manipulation.
-   However, the heal per enemy at the end of the stun accumulation time utilizes spell lifesteal.
-   Stacks additively with other sources of spell lifesteal on the affected ally, and can still be subjected to spell lifesteal manipulation sourced to Grimstroke.
- [Shard] Ink Swell first applies the tendrils heal instance per enemy hero hit, the spell lifesteal as expire max heal, then the strong dispel.
-   The strong dispel at the end is applied no matter how the buff is removed.

## Soulbind (`grimstroke_soul_chain`)

Binds a targeted enemy hero to its nearest allied hero within the bind radius, preventing both from moving away from each other. Any unit-targeted ability that either bound hero receives also gets cast on the other hero. If the bind is broken before the duration expires, the initial target will be bound to its nearest allied hero in the radius.

Official notes:
- If bound to another unit, affected units are leashed and prevented from blinking.
- Provides vision of both leashed units.

Wiki notes:
- The targeting reticule must be centered over an enemy unit.
- Only binds the primary target to heroes, clones and creep-heroes, excluding illusions. However, the primary target can be an illusion or the Spirit Bear.
-   Does not bind to nearby invisible or invulnerable heroes.
- Leashes the target and the ally it is bound to, preventing them from casting certain mobility abilities.
-   Does not leash the target if it is not bound to an ally.
-   Exposes and provides shared vision and True Sight over both targets.
- The more the chain gets stretched, the slower the affected heroes can walk away from each other, eventually coming to a full stop. It directly affects their movement speed.
-   This means most forced movement sources can break the leash, except for the following abilities:
-     Skewer, Leap, Pounce, Tree Dance, Primal Spring, Toggle Movement, Force Staff and Hurricane Pike.
-     However, Force and Hurricane Thrust (Ally) can break the chain if the target hasn't moved after being bound.
- If either enemy manages to break the binding link, the debuff stays active on the primary target and immediately leashes the next valid enemy target within the latch radius to them.
- The ability animations are based on and are affected by status resistance. This affects the following things on both the primary and the secondary target:
-   expr <code>StatusResistance<sub>1</sub> > StatusResistance<sub>2</sub></code>
-     The chain disappears, and the primary target is no longer affected by Soulbind.
-     However, the secondary target is still fully affected by Soulbind's effects.
-   expr <code>StatusResistance<sub>2</sub> > StatusResistance<sub>1</sub></code>
-     The chain disappears, and the secondary target is no longer affected by Soulbind.
-     The primary target will still be fully affected by Soulbind, and leashes the next valid enemy target following the ability notes above.
- A valid unit may only be affected by one Soulbind at a time.
-   Successive casts on the same primary target, or on the secondary target refreshes the duration on both targets.
-   Successive casts on a third target within the range of the already linked two do not link the third valid target to any other two until the previous Soulbind expires.
- The following conditions do not duplicate the unit-targeted ability onto the secondary target:
-   Abilities and item casts by creeps, including neutral creeps and Dominated units, and creep-heroes.
-   Abilities that cannot be reflected by Spell Reflection.
-   When an illusion is the primary target.
-   When the primary target is affected by any other Spell Reflection sources.
-     Soulbind has the lowest priority in the group of Spell Refection sources.
- The duplicated ability cast also ignores all sources of Spell Reflection on the secondary target, this means the duplicated cast cannot be reflected again.
-   Most ability effects are first applied to the secondary target, then the primary target.
-   Charge-based abilities only consume a single charge when the ability is also cast on the secondary target.
- The duplicated ability interacts with spell immunity as follows:
-   Abilities that pierce debuff immunity when reflected are duplicated on the secondary target, which is stated in the ability's notes respectively.
-   Certain abilities that do not pierce debuff immunity will still be cast on the bound debuff immune target, applying other of its ability effects, despite not affecting them.
-   Affects only spell damage the affected targets receive. Does not amplify the following damage sources:
-     Damage flagged as HP removal.
-     Despite utilizing incoming damage amplification, it does not affect the damage sources that ignore outgoing amplification (e.g. Cleave sources, Damage Return and Moon Glaives).
- Grimstroke's abilities have different names in the game files:
-   Stroke of Fate: "Dark Artistry"
-   Phantom's Embrace: "Ink Creature"
-   Ink Swell: "Spirit Walk"
-   Soulbind: "Soul Chain"
- <sm2>vo_grimstroke_grimstroke_rival_03.mp3</sm2> "More art than science." is a reference to the common phrase "More of an art than a science", when referring to an activity or field that is not bound by clearly-defined rules and is open to subjective interpretation.
- <sm2>vo_grimstroke_grimstroke_rival_42.mp3</sm2> "At least you died with a smile on your face." is a reference to album of the label "Bella Union".
- <sm2>vo_grimstroke_grimstroke_rival_44.mp3</sm2> "Welcome to the real void." perhaps a reference to the film "Matrix" - "Welcome to the real world".
- After killing Lich he says <sm2>vo_grimstroke_grimstroke_rival_57.mp3</sm2> "Another self-styled king meets his end." perhaps a reference to the Lich-King in the fantasy world "Warcraft".
- <sm2>vo_grimstroke_grimstroke_rival_73.mp3</sm2> "Brush beats scythe." is a reference to game "Rock, paper, scissors".
- [https://www.youtube.com/watch?v=3450S8MfemE Official Trailer]
- [http://www.dota2.com/grimstroke Introducing Grimstroke]
- [http://blog.dota2.com/2018/08/new-hero-grimstroke/ Blog post]

## Ink Trail (`grimstroke_ink_trail`)

Grimstroke's attacks and spells cause affected enemy heroes to leave a trail of Ink behind them and deal less damage to Grimstroke for 4s.

Official notes:
- Provides vision over affected heroes.
- Grimstroke's illusions (including Dark Portrait) also have Ink Trail.
