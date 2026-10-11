# Timbersaw

Wiki page last edited 2026-10-05.

## Whirling Death (`shredder_whirling_death`)

Timbersaw whirls extremely sharp edges, damaging enemies and destroying trees around him in an area. If an enemy hero is affected, it loses some of its primary attribute for a short duration. Whirling Death will deal bonus damage per tree destroyed.

Wiki notes:
- Whirling Death first applies the debuff, then the damage.
- Checks for the affected enemy heroes' current primary attribute, then reduces their current total primary attributes, including base and bonus attributes.
-   The attribute reduction does not update if the affected target(s) gain or lose primary attributes after the debuff is placed.
-   Whirling Death cannot reduce any attributes below 0. The actual attribute reduction displayed on the HUD is truncated since it does not display attributes with decimal points. This affects the following things:
- Whirling Death first reduces health by per , then the damage.
-   Upon losing the debuff, enemies first only regain 19 health per strength, before gaining their attributes back.
-   Does not regain health based on the health bonus per strength values. []
-   Health regain this way is considered as setting health.
- Has no effect on affected units' mana percentage if is reduced.
- Debuffs of successive casts stack additively, with each cast placing a new debuff with its duration independent of each other.
- The attribute reduction fully affects illusions, Meepo Clones and the Tempest Double.

## Timber Chain (`shredder_timber_chain`)

Timbersaw fires a chain that embeds itself in the first tree it hits, pulling him towards it.  Any enemy in the path takes damage.

Wiki notes:
- The hooked tree is destroyed once the chain stops pulling.
- Fully damages invisible and untargetable units.
- Can pull Timbersaw over impassable terrain and through trees.
- Timbersaw stops being pulled if he is disabled at any point during Timber Chain.
-   If Timbersaw is disabled before the chain starts pulling, the chain still pulls him for a very short distance.
-   This is still enough to cause damage around him to nearby units or to interact with distance-based ability effects (e.g. Rupture).
- Timbersaw is disarmed, but he can cast abilities during the pull.
- The chain's tip briefly provides 100 radius ground vision around itself while traveling, and 400 radius ground vision once reaching maximum distance or connecting with a tree.

## Reactive Armor (`shredder_reactive_armor`)

Each time Timbersaw is attacked, he gains increased health regen and armor. Hero attacks are counted as 4x the amount.

Official notes:
- Break disables the gaining of new stacks.
- Break does not disable the bonuses from existing stacks.

Wiki notes:
- The Reactive Armor stack is always granted right before the attacker's damage is dealt to Timbersaw.
- Does not trigger on instant attacks that cannot proc attack modifiers (e.g. Split Shot before learning the Split Shot uses modifiers talent and Flak Cannon).
-   Can trigger on attacks from wards, buildings and allies.
- Each stack has its own duration and is independent of other stacks. The amount of stacks is shown on the status buff icon.
- Treats clones, illusions and creep-heroes as heroes.
- The amount of stacks is also visually indicated by a dome that closes over on Timbersaw. The exhaust on the suit also starts emitting fire once the dome is fully closed.
-   The dome has 4 fragments, each appearing for every 4 stacks (1 – 4, 5 – 8, 9 – 12, 13 – 16). The dome opens again upon dropping below the given amount of stacks.
- [Scepter] Adds an active component to Reactive Armor, with the passive effects still present.
-   Interrupts Timbersaw's channeling abilities upon cast.
-   A timer above Timbersaw's head shows how much time is left before the damage barrier blows up. This timer is visible to everyone.
- [Scepter] Grants Timbersaw a universal damage barrier that absorbs damage values of all damage types (after all reductions), causing several on-damage effects to not trigger within its capacity.
-   Stacks additively with the same damage-type barrier sources, and independently with other damage-type barrier sources.
-   Universal damage barrier has the lowest priority in the group of damage barriers, its capacity is depleted last when combined with other damage-type barriers.
-   However, when combined with other higher-priority damage-negating sources (e.g. Refraction), Reactive Armor does not absorb any damage until the damage-negation sources expire.
-   Enemy heroes leaving or entering the area after cast fully affects the capacity increase and regeneration value.
-   Treat clones and creep-heroes as heroes, and illusions as creeps.
- [Scepter] Dispelling the Reactive Armor buff removes the damage barrier, causes it to burst and deal area damage prematurely.
-   This includes Timbersaw dying while the buff is active, it instantly blows up, damaging enemy units around Timbersaw based on the current remaining capacity.
-   Successive casts refreshes the max stack duration and the buff duration, while delaying the explosion time.

## Flamethrower (`shredder_flamethrower`)

Releases a flame in the direction Timbersaw is facing. Applies a debuff that deals damage per second and slows enemy movement speed. Affects buildings for reduced damage.

Wiki notes:
- Interrupts Timbersaw's channeling abilities upon cast.
- The complete area is shaped like a cone.
- Flamethrower first applies its debuff, then the damage.

## Chakram (`shredder_chakram`)

Fires Timbersaw's main saw blade at the target location where it will spin in place, dealing damage in an area around it.  Enemies caught in the saw blade will move more slowly for every 5% of health missing. The blade deals damage and cuts down trees in its path when fired and retracted.  While active the ability costs mana, and Timbersaw loses the ability to attack.

Official notes:
- The Chakram will return if Timbersaw runs out of mana or moves over 2000 distance away.

Wiki notes:
-   Disarms Timbersaw as soon as the Chakram is launched, until the Chakram fully returns to Timbersaw.
-   While traveling towards the target point, the blade deals pass damage, and movement speed slows on enemy units within range once.
- The Chakram stops draining mana and dealing damage over time as soon as it starts to return.
-   While returning, the Chakram deals the pass damage to nearby units again and slows enemy units' movement speed by placing a debuff again.
-   The movement speed slow debuff from passing and from the stationary aura is the same. However, the former is dispellable, the latter is not.
-   A passing Chakram first applies the passing damage, then the debuff.
-   The passing damage may only damage the same unit once when flying toward the targeted point, and once again when returning.
- The Chakram returns to Timbersaw in the following conditions:
-   Upon using the Return Chakram sub-ability.
-   When it exceeds 2000 range away.
-     The effective area for the link break distance is half of a sphere and not a flat circle. Therefore, the Chakram returns when Timbersaw is moved upward far enough.
- The Chakram instantly disappears and does not return upon Timbersaw's death, even with Reincarnation.
- The movement speed slow debuff of Chakram and Second Chakram stack with each other, but do not stack with multiple of themselves.
- Chakram provides 300 radius flying vision while spinning in place at the target area.
-   Does not provide vision while the Chakram is traveling.

## Return Chakram (`shredder_return_chakram`)

Returns the Chakram to Timbersaw.

Wiki notes:
- Does not interrupt Timbersaw's channeling abilities upon cast.
- Timbersaw is unable to level Chakram up while this sub-ability is active.
- In DotA, Rizzrack's hero title was "Goblin Shredder". Unlike his Dota 2 counterpart, he cut trees for profit and was not afraid of them.
-   His alternate/fun name was "Oroku Saki", a reference to the real name of the villain in "Teenage Mutant Ninja Turtles" Shredder.
- Upon killing Treant Protector <sm2>vo_shredder_timb_rival_04.mp3</sm2> "If you fall in the woods, and I laugh, will anyone hear me?" is a reference to the popular philosophical question "If a tree falls in a forest and no one is around to hear it, does it make a sound?".
- <sm2>vo_shredder_timb_rare_02.mp3</sm2> "I'm not a lumberjack, and no, I'm not okay. I thank you." is a reference to "Monty Python's Flying Circus" in which they sing a song called "I'm a lumberjack and I'm okay".
- <sm2>vo_shredder_timb_respawn_02.mp3</sm2> "Trees? Why did it have to be trees?" is a reference to the ""Indiana Jones: Raiders of the Lost Ark"" line "Snakes. Why did it have to be snakes?" <ref>http://www.youtube.com/watch?v=ClwIj3x24Q4</ref>
- Chakram and Second Chakram colors may be a reference to the colors of portals of the games "Portal" and "Portal 2", another series from [http://www.valvesoftware.com/ "Valve"].
- Chakram is most likely a reference to the mythological disc-weapon of the "Hindu deity Viṣṇu". The weapon's full name is "Sudarśana Cakra" (the transliterated "c" makes a "ch" sound) and it is considered one of the most powerful weapons in Hindu mythology.
- While Storing Rune <sm2>vo_shredder_timb_bottle_01.mp3</sm2> "This is my scheming face." may be a reference to the character Myron Reducto from "Harvey Birdman: Attorney at Law".
- Timbersaw is probably modeled after a type of goblin named "kallikantzaroi" who, according to folklore, stay underground sawing the world tree, so that it will collapse, along with the Earth. However, when they are about to saw the final part, Christmas dawns and they are able to come to the surface. They forget the tree and come to bring trouble to mortals. This very well explains Timbersaw's hatred towards trees.

## Exposure Therapy (`shredder_exposure_therapy`)

Whenever Timbersaw destroys a tree, he gains mana.
