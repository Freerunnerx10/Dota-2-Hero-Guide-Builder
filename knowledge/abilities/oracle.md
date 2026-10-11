# Oracle

Wiki page last edited 2024-10-31.

## Fortune's End (`oracle_fortunes_end`)

CHANNELED - Gathers Oracle's power into a bolt of scouring energy that, when released, damages, roots, and dispels enemies of buffs in an area around the target. If target is an ally it will only dispel debuffs. The root duration increases with channeling time. DISPEL TYPE: Basic Dispel

Official notes:
- Affects invulnerable units.

Wiki notes:
- Applies all of the abilities' effects to enemies within the effect radius regardless if the targeted unit is an ally or an enemy.
-   Enemies within the effect radius are always dispelled, while the allies can only be dispelled when unit-targeted. Therefore, only one ally can be dispelled per cast.
-   The buff/debuff of Fate's Edict is always dispelled by Fortune's End.
-   automatically targets self.
- Fortune's End first applies the basic dispel, the debuff, then the damage.
- Can directly be cast on invulnerable units, fully affecting them, though the damage gets negated by the invulnerability. Does not affect hidden targets.
-   When the projectile connects with either an invulnerable or hidden unit, it still affects other units within the radius, but not the primary target.
-   Can be cast on and fully affects ally Couriers, but not enemy Couriers.
-   Can neither target, nor affect wards and buildings.
- Applies a visual effect on the targeted unit upon cast, indicating that it is directly targeted. This visual effect is visible to everyone.
-   The sound during the channeling is audible to everyone as well.
- The channeling is not canceled regardless of the target's current status effects (e.g. turning invisible, invulnerable etc.).
-   However, when the channeling is interrupted through disabling Oracle, the projectile is released prematurely.
- Only the root duration is based on the max channel time.
-     Selecting the talent while already channeling Fortune's End visually removes the channeling bar, but does not interfere with the cast in any way.
- Fortune's End roots affected targets, preventing them from moving and casting certain mobility abilities.
-   Provides True Sight over the targets.

## Fate's Edict (`oracle_fates_edict`)

Oracle enraptures a target, disarming them and granting them 100% magic damage resistance.

Wiki notes:
-   automatically targets self.
-   Cannot be cast on allies who have from Oracle.
- Disarms the affected enemy target, but does not set their magic resistance.
- Fate's Edict always places a debuff on the target, regardless of the target's faction.
-   This means if cast on self or an ally, allies can dispel it, while enemies cannot.
-   Fortune's End can always dispel the modifier, regardless of the target's faction.
-   Since it applies a debuff on allies, any dispel (e.g. False Promise or Echo Shell) will dispel it from allies.
-   Vice versa, if cast on enemies, enemies can dispel it, while allies cannot.

## Purifying Flames (`oracle_purifying_flames`)

Burns away impurities, dealing heavy magic damage to the target before causing them to regenerate health over time. The amount of health regenerated over its duration exceeds the amount of initial damage. Can be cast on enemies and allies.

Official notes:
- The healing from Purifying Flames can be stacked with itself.
- The damage from Purifying Flames cannot be lethal to allies.

Wiki notes:
-   The damage is lethal to enemies, but not to allies, so it cannot be used for denying.
-   Cannot be cast on allies who have from Oracle.
-   automatically targets self.
- Successive casts on the same target fully stack, with each cast having its own intervals and instances.

## Rain of Destiny (`oracle_rain_of_destiny`)

Brings forth rain to the target area. Enemies standing in the area receive damage and have reduced Heal Amplification. Allies in the area heal and have increased incoming Heal Amplification.

Wiki notes:
- Since it starts immediately upon cast, the first heal instance is not affected by the heal amplification.
-   Stacks diminishingly with other heal amplification sources.
-   Does not grant other restoration manipulations.
-   Both the heal and damage per second component are independent of the aura.
- The damage and heal per second of multiple instances fully stack.
-   However, the heal manipulation does not.
- Places the modifier on Couriers, but does not heal or damage them.

## False Promise (`oracle_false_promise`)

Temporarily alters an ally's destiny, delaying any healing or damage taken until False Promise ends. Any healing that is delayed by False Promise is amplified. Removes most negative status effects and disables on initial cast. DISPEL TYPE: Strong Dispel

Official notes:
- Delayed damage and healing will take armor and magic resistance reductions into account when received.
- The delayed damage and healing takes effect as soon as the target becomes vulnerable.

Wiki notes:
-   Can be cast on illusions and creep-heroes.
-   automatically targets self.
- False Promise fully negates damage (after most reductions), causing several on-damage effects to not trigger.
- Instant killing effects (e.g. Culling Blade) are not prevented, and the following effects are also not negated:
-   health bonuses of gained from any sources.
-   Setting health sources.
- While active, False Promise registers every damage instance (after reductions) the target would receive and keeps them in order.
-   All healing instance received is summed up and doubled (before other amplifications and reductions).
-     For False Promise, only healing sources and health regeneration values are considered as on-heal effects.
-   At the end of the duration, False Promise checks to see if the sum of damage received is greater than the sum of healing received. Then, the heal sum gets subtracted from each individual damage instance in order.
-   This is repeated until either all damage instances are negated by the heal, or until the summed heal value depletes.
-   If the heal sum depletes, then the remaining damage instances get applied in order.
-   If the target dies, the kill is credited to whoever's instance that dealt the killing blow. In case the damage is from an ally, then the target is denied.
-   If all damage instances are negated, the remaining heal value is applied as a single heal to the target.
-   For a more detailed example explaining these interactions, please refer to the example below.
- While active, the following abilities grants the following amount of healing received:
- The remaining damage applied at the end of the duration has the HP Removal flag, and the No-multiplier flag, preventing its damage from being affected by any generic damage manipulation.
- Non-lethal damage instances delayed during False Promise remain non-lethal when re-applied at the end of the duration.
- Certain damage negation sources (e.g. Gravekeeper's Cloak or Mischief) may reduce or avoid the damage applied at the end of the duration.
- If the target is invulnerable as False Promise expires, the effects are applied as soon as the target is vulnerable.
- Successive casts on the same target do not stack but refresh the duration. Both the damage and heal value counters are not reset.
-   As long as the buff is present, the target will keep turning invisible.
-   During the fade delay, the target can still cast abilities, use items and perform attacks.
- [Scepter] Invisibility sources with fade delays use the same and do not stack with other invisibility sources of the same type — the longer duration overrides the shorter one.
-   While invisible, the target can turn, pick up or drop items without breaking the invisibility.
-   Attacking, casting abilities, or using items breaks the invisibility and resets the fade delay.
-   Does not grant phased movement.
- [Scepter] Applies generic outgoing damage amplification on the ally target. Stacks additively with other sources of generic outgoing damage manipulation.
-   Affects spell damage the affected target deals. Does not amplify damage flagged as HP removal.
- At the end of the duration:
-   Other heal multipliers are applied after the sum of the remaining heal value.
- At the end of the duration:
- Oracle made his first official Dota 2 appearance in the comic "[http://www.dota2.com/oracle/ The Contract]", revealed on the 14th of November 2014 on the official Dota 2 blog. On [http://www.dota2.com/oracle/day2 day 2], his spells and model were revealed.
- [http://www.imdb.com/name/nm0788587/ Mike Shapiro] (Oracle's voice actor) is also well-known for voicing Barney Calhoun and G-Man, two prominent characters in the "Half-Life" series
-   His lines <sm2>vo_oracle_orac_randomprophecies_10.mp3</sm2> "Prepare for unforeseen consequences.", and <sm2>vo_oracle_orac_respawn_10.mp3</sm2> "Is it really that time again?" are referring to lines spoken by G-man in Half-Life 2: Episode 2, and Half-Life 2 respectively.
- <sm2>vo_oracle_orac_move_11.mp3</sm2> <sm2>vo_oracle_orac_move_19.mp3</sm2> <sm2>vo_oracle_orac_death_15.mp3</sm2> "So it goes." is a reference to the novel "Slaughterhouse-Five", by Kurt Vonnegut. In the novel, it is a phrase used by the aliens, known as Tralfamadorians, who perceive all time simultaneously.<ref>[http://www.sparknotes.com/lit/slaughter/themes.html Slaughterhouse-Five, the novel Oracle is referring to with some of his lines.]</ref>
- <sm2>vo_oracle_orac_firstblood_01.mp3</sm2> "First blood! Out of fifty possibilities, that was my preferred." is because there actually are 50 possible first bloods (each of 10 heroes can be killed by any of the 5 opposing heroes).
- Purifying Flames and his phrase <sm2>vo_oracle_orac_purifyingflames_02.mp3</sm2> "I must harm to heal." are a direct play on the medical principle "Primum non nocere", which is latin and translates into "First, do no harm".<ref>Primum non nocere "First, do no harm".</ref>
- <sm2>vo_oracle_orac_kill_08.mp3</sm2> "Ask again later." is a reference to an answer of the Magic 8-ball, a toy used for fortune-telling.<ref>The Magic 8-Ball Oracle is referring to with his line "Ask again later.".</ref>
- <sm2>vo_oracle_orac_respawn_08.mp3</sm2> "Like the past, I'm never dead. I'm not even past." is a reference to the novel "Requiem for a Nun" from the author "William Faulkner". The original quote goes "The past is never dead. It's not even past."<ref>[https://en.wikiquote.org/wiki/William_Faulkner#Requiem_for_a_Nun_.281951.29 "The past is never dead. It's not even past."]</ref>
- "I want to die" alludes to a passage from Petronius's "Satyricon," concerning a seer from Roman Mythology: "For I, myself, saw the Sibyl at Cumae, hanging in a jar; when the boys asked "Sibyl, what do you want?" She responded "I want to die." The passage was made famous as the preamble to T.S. Eliot's poem "The Wasteland."
- Oracle's invisibility response "The future's not ours to see." is a reference to the line in the song "Que Sera Sera" from the film "The Man Who Knew Too Much".
- <sm2>vo_oracle_orac_kill_13.mp3</sm2> "Consequences will never be the same." refers to: Jessi Slaughter cyberbullying case.
- Several of Oracle's voice lines are prophecies:
-   For Lion <sm2>vo_oracle_orac_prophecies_051.mp3</sm2> "Fear neither witch, nor wardrobe. Tis a demon beast that fingers your demise." is a reference to the second book in The Chronicles of Narnia book series by C.S. Lewis, titled "The Lion, the Witch, and the Wardrobe".<ref>The Lion, the Witch and the Wardrobe.</ref>
- For Faceless Void <sm2>vo_oracle_orac_prophecies_035.mp3</sm2> "You ought to read Chronosphere of a Death Foretold. It's a prophetic book." is a reference to the book called "Chronicle of a Death Foretold", written by Gabriel García Márquez.<ref>Chronicle of a Death Foretold.</ref>
- For Viper <sm2>vo_oracle_orac_prophecies_104.mp3</sm2> "V is not for visions of victory, but for a victim of a vicious viper." is a reference to the quote of V for Vendetta.<ref>V for Vendetta.</ref>
- For Chaos Knight <sm2>vo_oracle_orac_prophecies_017.mp3</sm2> "Beware the knight who commandingly demands: do you even rift?" is a reference to the internet meme "Do you even lift?"<ref>[http://knowyourmeme.com/memes/do-you-even-lift Do you even lift?]</ref> This is also an indirect reference to Chaos Knight's recurring theme of strength which represents the strong nuclear force.
- For Ember Spirit <sm2>vo_oracle_orac_prophecies_036.mp3</sm2> "I foresee four flames." may be a reference, both in content and length, to the fact that most of Ember Spirit's spoken lines are four words long, or to the four of "him" – the real one and three remnants.
- For Morphling <sm2>vo_oracle_orac_prophecies_059.mp3</sm2> "No empathy test can save you from the watery replicant." is a reference to "Do Androids Dream of Electric Sheep?", where human-like androids called replicants can only be distinguished from human beings through an empathy test called the Voight-Kampff test.<ref>Empathy test in "Do Androids Dream of Electric Sheep?"</ref>
- For Meepo <sm2>vo_oracle_orac_prophecies_057.mp3</sm2> "Four friends await divided from earth. But they are no friends of mine." may be a reference to the sentence in the song Safety Dance from Men Without Hats.<ref>[https://www.youtube.com/watch?v=AjPau5QYtYs&t=17 Safety Dance - Men Without Hats Official Video]</ref>
