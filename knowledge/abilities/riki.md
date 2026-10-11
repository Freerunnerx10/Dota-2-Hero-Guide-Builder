# Riki

Wiki page last edited 2026-10-05.

## Smoke Screen (`riki_smoke_screen`)

Throws down a smoke bomb, silencing enemies and causing them to miss attacks.

Official notes:
- Can be cast during Tricks of the Trade.
- Doesn't prevent the use of active items.

Wiki notes:
-   Smoke screen applies both a buff to allies and a debuff to enemies, such that enemies affected by the debuff have a chance to miss attacks regardless of the location of the target, and allies affected by the buff have a chance to evade attacks regardless of the location of the attacker.
-   Debuff immunity suppresses the effects of the debuff, but does not prevent missing on targets affected by the buff.
-   The buff also grants Riki assists when ally heroes get kills while affected by it.
- Successive casts do not update the current ability values but refresh its duration.
-   However, Smoke Screen of different sources works independently of each other.
- Although the debuff lingers, its effects instantly stop if the target turns invulnerable and hidden.
- Blind uses pseudo-random distribution.
-   Stacks additively with other blind sources and multiplicatively with evasion sources.
- While channeling Tricks of the Trade, Smoke Screen has an instant cast time and does not require facing the target area to cast, as long as the targeted point is within cast range.
-   The channeling itself does get interrupted, but the ability continues with its effects.
-   In this state, new orders cause Tricks of the Trade to get completely canceled.
-   However, with enabled, Riki cannot cast Smoke Screen while channeling Tricks of the Trade.
- [Shard] Enemies within the Smoke Screen radius are now untargetable and unselectable by their allies. Therefore, affected enemies also cannot be attacked by their allies.
-   Does not prevent the affected enemies from self-casting and any abilities.
-   Any attack or ability targeting the enemy units from their allies that are already in its attack or cast animation gets canceled.
-   Does not remove the affected targets' hitbox.
-   Does not prevent Spell Reflection from reflecting abilities back at them.
-   Does not disjoint projectiles.
-   Certain abilities can bypass unselectability conditionally, while almost every other ability cast by their ally treats the affected enemy targets as if they were invisible.

## Blink Strike (`riki_blink_strike`)

Teleports behind the target unit, momentarily slowing them by 100% and attacking them with bonus damage if it is an enemy.

Official notes:
- You can Blink Strike to allies, but no damage is dealt.

Wiki notes:
- Blink Strike always teleports Riki behind the target.
-   Does not disjoint projectiles upon teleporting.
- Can be cast on allies without damaging them.
-   Although it does not break Cloak and Dagger's invisibility, the ability effects can be seen by enemies.
- When cast on an enemy target, Blink Strike first applies the slow debuff, the bonus magical damage, then the instant attack.
- The bonus damage is applied instantly as spell damage in a separate damage instance, it is affected by spell damage amplification and works with spell lifesteal.
- The instant attack can proc any attack modifiers and on-hit effects normally, with cleave being an exception. They do not have True Strike, but completely ignore disarms.
-   The instant attack of Blink Strike breaks Cloak and Dagger's invisibility.
- The buff upon the instant attack grants the following effects:
-   The instant attack also applies an ensured Cloak and Dagger backstab hit based on its current level, regardless of the target's facing angle, even when the target manages to turn around before Riki's attack hits.
-   Cloak and Dagger damage notes fully apply. If it is not learned, the backstab damage is not applied.
-     The buff does not reduce the attack backswing of the next attack.
- The hidden buff lasts for 1 attack, or for up to 1 second, whichever happens first.
-   The buff is used up upon Riki's attack point, not upon landing the attack, so canceling or missing the attack wastes it.
-   Since the buff has a duration, the ensured backstab damage may be dealt to other units than the Blink Strike target.
- Cannot be cast on invulnerable and hidden units, buildings, Couriers and wards.
- Counterspell does not reflect Blink Strike. However, it is still blocked.

## Tricks of the Trade (`riki_tricks_of_the_trade`)

CHANNELED - Riki phases out of the world and periodically strikes 2 random enemy units from behind in an area around him. He has fixed attack damage while phased out.

Official notes:
- Backstab damage is applied to all units hit.

Wiki notes:
- Certain items abilities which do not cancel channeling (e.g. Shadow Walk or Arctic Blast) do cancel Tricks of the Trade.
-   While channeling, Smoke Screen has an instant cast time and does not require facing the target area to cast, as long as the targeted point is within cast range.
-   The channeling itself does get interrupted, but the ability continues with its effects.
-   In this state, new orders cause Tricks of the Trade to get completely canceled.
-   However, with enabled, Riki cannot cast Smoke Screen while channeling Tricks of the Trade.
- Riki is phased, invulnerable and hidden during Tricks of the Trade.
-   These instant attacks can proc any attack modifiers and on-hit effects normally. They do not have True Strike, but completely ignore disarms.
-   Since the damage comes from a regular attack, it counts as attack damage and not as spell damage.
-   Fully affect enemy Couriers.
-   This means it is affected by damage block, unaffected by spell damage amplification, and cannot spell lifesteal.
- Tricks of the Trade first checks Riki's total and grants the agility bonus, and then reduces his main and bonus attack damage.
-   The agility bonus lasts as long as the channel time, and only the ability can use it.
-   Does not reduce conditional attack damage bonuses (e.g. Pierce or Shadow Walk).
-   Stacks additively with other total attack damage reduction sources.
- During Tricks of the Trade, Cloak and Dagger based on the current level triggers on every attack, regardless of the enemy's facing angle.
-   Cloak and Dagger damage notes fully apply. If it is not learned, the backstab damage is not applied.
- The instant attacks do not break Disguise and Cloak and Dagger's invisibility, although Cloak and Dagger visually go on cooldown.
- Does not affect invisible units, but does affect units inside the Fog of War.
- The visual effects indicating Tricks of the Trade's attack radius are visible to both allies and enemies.
-   The attack radius is always centered on Riki and follows him even when he gets moved (e.g. with Glimpse).
-   However, a part of the radius indicating visual effects on the ground does not follow Riki, and stays at the cast location.
- Riki reappears at the center of the ability after the max channel time.
-   automatically moves Riki to the targeted location within the cast range.
-   Can be cast on an allied hero, including illusions and clones, excluding creep-heroes.
-   Fully ignore ally Couriers.
-   Riki and all of Tricks of the Trade's effects are centered around and follow the allied hero. Riki still remains hidden.
-   The ability does not end when the target dies and continues at its corpse's location. It is still bound to the ally, so when it reincarnates, it follows it still.

## Backstab (`riki_innate_backstab`)

Every time Riki strikes his enemy from behind, he deals additional bonus damage equal to a multiple of his Agility.

Official notes:
- Works when denying friendly units at 25% effectiveness.
- Illusions of Riki will play Backstab animations, but not deal any bonus damage.

## Cloak and Dagger (`riki_backstab`)

Riki fades into the shadows, becoming invisible until he attacks. Hero kills and assists grant additional experience.

Wiki notes:
-   Does not grant phased movement.
- The fade delay is shown visually as the ability's cooldown whenever the invisibility is broken, it is neither affected by cooldown reduction nor cooldown reset sources.
-   Although both Time Dilation and Chakra Magic affect the cooldown visually, it does not interact with the fade delay in any way.
- Attacking breaks the invisibility and either reset the fade delay or the fade delay takes effect.
-   As long as Cloak and Dagger is not affected by Break, Riki will keep turning invisible.
- Grants the following effects while fully invisible:
-   No longer auto-attack enemies.
-   Can turn, pick up, drop or use items without breaking the invisibility.
-   Can cast abilities without breaking the invisibility.
- Invisibility sources with fade delays use the same and do not stack with other invisibility sources of the same type — Cloak and Dagger will always override the shorter one.
- Backstab damage is also applied when attacking and denying allies.
-   Fully affect enemy Couriers.
-   Does not affect Tormentors.
-   Treats illusions and creep-heroes as heroes.
- Backstab damage is considered as a conditional attack damage bonus.
-   Although the attack damage bonus values are not displayed in the HUD, it is still considered and directly added to Riki's attack damage.
-   The attack damage bonus is considered by lifesteal, crit, and cleave, and it can be reduced only by flat reductions (e.g. damage block).
-   Since it is considered bonus attack damage, it is not affected by percentage-based attack damage bonuses or reductions.
- During Tricks of the Trade, the bonus effectively increases Cloak and Dagger damage per agility to the following values:
- The sound effect plays at the start of the attack, but the damage is applied on the attack hit.
- Grants flat experience bonuses for both hero kills and hero assists.
- In DotA, Riki was named "Rikimaru" (力丸), a reference to one of the main characters in the Tenchu video game series. The name is carried over to Riki's official Chinese hero name.
- Riki's fun/alternate name was Riki Martin, which is a pun on Ricky Martin, a famous Latino pop singer.
- <sm2>vo_riki_riki_death_09.mp3</sm2> "Good assassins never die… they just fade away.", is a reference to a quote by General Douglas MacArthur, "Old soldiers never die; they just fade away."
- <sm2>vo_riki_riki_kill_10.mp3</sm2> "There are none so stabbed as those who will not see." is a reference to a proverb: "There are none so blind as those who will not see."
- <sm2>vo_riki_riki_spawn_08.mp3</sm2> "I speak softly, but carry a sharp knife." is a reference to the West African Proverb "Speak softly and carry a big stick.", popularized by U.S. president Theodore Roosevelt.
