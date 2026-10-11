# Keeper of the Light

Wiki page last edited 2026-05-05.

## Illuminate (`keeper_of_the_light_illuminate`)

CHANNELED - Channels light energy, building power the longer it's channeled.  Once released, a wave is sent forth that deals damage and gives vision in its path.  The longer it is channeled, the more damage is dealt.

Official notes:
- Gives increasing vision over the channeling time.

Wiki notes:
- While channeling, Illuminate creates vision fields in front of Keeper of the Light.
-   When the channeling is canceled, it stops spawning vision fields. This does not affect the travel distance of the wave.
- The visual effect of Illuminate's shockwave gets stronger the longer it was channeled.
- Illuminate and Illuminate (Spirit Form) are two separate abilities.
-   Both of these abilities share the same cooldown, casting illuminate put its Spirit Form counterpart ability on cooldown as well.

## Blinding Light (`keeper_of_the_light_blinding_light`)

A blinding light flashes over the targeted area, knocking back units to the edge of the area and blinding them, causing them to miss some attacks. Minimum knockback distance is 175 range over 0.6 seconds.

Official notes:
- Upon landing, units will destroy trees in a 150 radius.

Wiki notes:
- Units are not disabled during the knockback. They can still turn, attack, cast abilities, and use items.
-   The knockback does not interrupt channeling abilities.
- Can push units over impassable terrain.
-   Destroys trees within 150 radius that enemies come in contact with during the knockback.
- Blind uses pseudo-random distribution.
-   Stacks additively with other blind sources and multiplicatively with evasion sources.
- During Spirit Form, Blinding Light has a cast range of:
- [Talent] Stacks with other bash sources, with its duration following the regular rule of stuns — the longer one overrides the shorter one.

## Chakra Magic (`keeper_of_the_light_chakra_magic`)

Restores mana to the target unit and reduces cooldowns of all basic abilities currently on cooldown by a fixed amount. Is 30% more effective when used on himself.

Official notes:
- Chakra Magic does not reduce the cooldown of Ultimate abilities.

## Solar Bind (`keeper_of_the_light_radiant_bind`)

Weakens an enemy's magical resistance, and applies a slow that increases in strength the more the target moves.

Wiki notes:
- Stacks multiplicatively with other magic resistance sources.
-   On each check, it compares the target's current position with its position on the last check and updates the slow value if the accumulated distance exceeds 10.
- If the target moved a distance greater than 1200 between a check, the movement speed slow value is not increased.
-   There is no cap to the slow value, it can continue to grow indefinitely. The status debuff's description shows how strong the slow currently is.
-   The particle effects get stronger the higher the slow gets, capped at 100% slow. The volume of the sound effect on the target increases while moving.

## Will-O-Wisp (`keeper_of_the_light_will_o_wisp`)

Summons Ignis Fatuus at the targeted area. Alternates on and off, drawing enemies closer with its mesmerising flicker.

Official notes:
- Ignus Fatuus applies a non-interrupting pull towards it on all enemies within the radius.

Wiki notes:
-   Does not disable enemies in any other way.
- Periodically checks enemies within the radius that are not affected by the when the Ignis Fatuus flickers on, and immediately applies the debuff to them.
-   This means that although the debuff is dispellable, it is instantly reapplied to the unit as long as it stays within the radius.
- Only attacks from heroes and clones can damage the Ignis Fatuus.
-   Although creeps can attack the Ignis Fatuus, their attacks do not damage the Ignis Fatuus. Treats attacks from illusions and creep-heroes as creeps.
-   Towers ignore the Ignis Fatuus.
- Destroys trees within the radius upon cast, and within 150 radius around affected enemies at the end of the pull.
- Multiple casts work independently of each other.

## Spirit Form (`keeper_of_the_light_spirit_form`)

Ezalor temporarily turns his body luminescent, gaining cast range, increasing the speed bonus from Bright Speed, and allows Illuminate to be channeled by a separate spirit and heal allies.

Wiki notes:
- When Spirit Form expires while a spirit is channeling Illuminate (Spirit Form), it is released instantly.
- Grants Blinding Light upon cast.
-   [Shard] Recall replaces Spirit Form for its duration.

## Release Illuminate (`keeper_of_the_light_illuminate_end`)

Release the channel early.

Wiki notes:
-   Ezalor is unable to level Illuminate up while this sub-ability is active.
- Interrupts Ezalor's channeling abilities upon cast.

## Bright Speed (`keeper_of_the_light_bright_speed`)

Keeper of the Light gains <span class="GameplayVariable">1</span> movement speed for every 2.5 Intelligence.<br><br>Whenever Keeper of the Light moves 300 distance, he leaves behind light that allows him to see 400 range for 3 seconds.
