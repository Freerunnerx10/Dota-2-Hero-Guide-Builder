# AGENTS.md — context for AI agents

Read this before changing anything. `README.md` is the user-facing doc; this file is for agents working on the code.

## What this is
A TypeScript tool that writes and updates **Dota 2 in-game hero guides** (`.build` files) from recent high-MMR match stats, then updates the copies in the user's Steam guides folder **in place** so publishing from Dota updates the existing Workshop items (no duplicates).

Guides are written for beginners: plain-English item and skill tooltips, what each position (Pos 1–5) does, hero notes, counters, neutral items/enhancements, Lone Druid's Spirit Bear items, and recent patch changes.

Owner runs it on a Windows PC with Steam + Dota 2 installed. Current patch: 7.42a (7.42 since 18/11/2026).

## How it's used
| Command | What it does |
|---|---|
| `Update-Guides.bat` / `npm run update` | Full run: check Dota is closed, sync game data + talents, patch-watch, pull stats, rebuild and install every guide already in the Steam guides folder. |
| `Preview-Guide-Changes.bat` / `npm run update -- --dry-run` | Same, writes nothing; lists what would change. |
| `npm start -- axe --positions 3` | Build one hero's guides into `output/guides/`. `npm start -- --help` lists flags. |
| `npm start -- --installed --install` | Rebuild the guides in the Steam folder and update them in place. Add `--dry-run` to preview. |
| `npm run check-sources` | Validate the STRATZ token/query fields and what OpenDota returns. Run before a big pull. |
| `npm run patch-watch` | After a game update: what changed and which guides it affects. |
| `npm run check-notes` | Check hand-written notes, counters and item lists against the current game (`src/validate.ts`). Step 4 of every update. |
| `npm run sample-guide` | Build a sample Axe guide from SAMPLE DATA (no stats pull) to `output/sample/`, plus an HTML preview. |
| `npm run preview [-- <file.build or folder>]` | One guide → an `.html` next to it. A folder (default: the Steam guides folder) → `output/preview/index.html`. Every CLI run also writes that index (`src/preview.ts`, `writePreviewSite`) with each guide's status from the run. |
| `Update-Guides-From-Cloud.bat` (always adds `--add-new-positions`) / `npm run update -- --cloud` | Install guides from the daily cloud build's stats and game data (`data` branch: `knowledge/stats/latest.json`, `knowledge/game/`) instead of pulling stats and syncing game data on the PC. |
| `npm run release -- <x.y.z\|patch\|minor\|major>` | Bump `package.json`, turn `[Unreleased]` into the release in CHANGELOG.md, commit and tag. Pushing the tag publishes a GitHub release (`.github/workflows/release.yml`). |
| `npm test` | Unit tests (offline). `npx tsc --noEmit -p .` must also pass. |

`Publish-Guides.bat` -> `scripts/publish-guides.ps1` (Windows PowerShell 5.1, user32 mouse_event + System.Drawing screen reads; no installs) automates Dota's one-at-a-time publish. No calibration: `Get-Layout` finds the dota2 process window and places PUBLISH, the guide list and the CREATE/EDIT/DELETE bar by fractions of a centred 16:9 area (measured from the owner's 2549x1437 screenshot, 31/10/2026). Per guide: click PUBLISH, wait for the button bar to dim below 50% (dialog up) and recover above 85% (done), find the highlighted row (median line brightness; unselected rows are near black) and click the row below, scrolling one wheel notch at a time. Untested on the owner's PC as of 31/10/2026; keep the file ASCII-only (PS 5.1 reads BOM-less files as ANSI).

The Update/Preview .bat files first run `scripts/get-latest-code.cmd` from a `%TEMP%` copy, inside one parenthesised block (cmd parses it before `git pull` can rewrite the .bat): `git checkout -- knowledge/game output`, `git pull --ff-only` (stops with `git status` on failure), `npm ci` when package-lock.json changed. The owner's PC used to block on changed `knowledge/game` files.

After an install the user **fully restarts Steam** (Steam caches the guides folder; only a full restart picks up changed files, checked 16/10/2026), then publishes from Dota 2 → Guides. Dota publishes one guide at a time: there is **no "Publish All"** (checked on the owner's PC 16/10/2026).

Environment variables: `STRATZ_TOKEN` (required for STRATZ stats), `OPENDOTA_API_KEY` (optional; without it the free limit is 60/min, 3,000/day).

## Pipeline
1. **Game data** (`scripts/sync-game-data.ts`, `sync-talents.ts`, `sync-hero-feed.ts`) → `knowledge/game/*.json`. Source: game files mirrored at `dotabuff/d2vpkr` (raw.githubusercontent.com) and the dota2.com hero feed. These are the source of truth for what exists in the current patch.
   - When the client version in `items.json` changes, `update.ts` force-refreshes the hero feed (`sync-hero-feed --force`) and the OpenDota constants (`scripts/refresh-game-text.ts`, otherwise cached for a week).
   - These refreshes are best-effort: a failure keeps the old copy and the update continues.
   - Then `check-notes` runs (see Rules for changes).
   - `sync-game-data` also saves the raw `items.txt`, `neutral_items.txt` and `steam.inf` in `knowledge/game/`. `item-effects.ts` reads item values from `items.txt` (WHAT IT DOES numbers, COUNTERED BY); before 19/11/2026 nothing refreshed it and it was stuck at 16/10/2026.
   - `neutral_items.txt`: since 7.42 each tier lists trinkets under `item_pools` (`pool_a`..`pool_d`, `options` 1 each) instead of a flat `items` block; `trinketsOf` reads both. 7.42 has 4 tiers (0:00, 15:00, 30:00, 50:00) plus `madstone_limits`, `craft_cost` and `recraft_cost`.
   - `scripts/check-game-data.ts` (`checkGameData` in src/data-checks.ts) then fails the run if the synced data looks wrong (shop items, neutral tiers with 4+ trinkets and enhancements per attribute, talents, item ids/texts, patch name; drops of 15%+ against the committed copy via `git show HEAD:`). Runs in daily-build.yml and update.ts.
2. **Stats** (`src/stats/`): `stratz.ts` (GraphQL) + `opendota.ts` (parsed public matches, shared feed scan, 30-day cache, request budget) → `aggregate.ts` → `BuildStats` per hero/position, saved to `knowledge/stats/latest.json`. `collect.ts` carries the previous pull's sections forward when a new pull has too little data.
3. **Build** (`src/builder.ts`): `buildGuide(constants, stats, slot, patch)` → `Guide` (items by category, item tooltips, skill order, skill/talent tooltips, overview text).
4. **Render** (`src/guide.ts`): `renderGuide` → KeyValues text.
5. **Install** (`src/install.ts`): finds the matching installed guide (published one first, then same file name), keeps its Workshop id, bumps `GuideRevision`, backs up the old file to `backups/`, never deletes. Skips files where only timestamps/footer would change.

## Where things live
- `src/describe.ts`: tooltip text (WHAT IT DOES, USE IT FOR, BUY IT WHEN, PAIRS WITH, BUILDS INTO; skill tooltips).
- `src/counters.ts`: counter data.
  - `HERO_TAGS`: what each hero brings, e.g. invisibility from a named ability.
  - `ITEM_COUNTERS`: items that answer a tag.
  - `ABILITY_COUNTERS`: hero abilities that answer something, with a `how`.
  - `TAG_ANSWERS`: which `how` answers which tag.
  - `ITEM_COUNTERED_BY`: what beats an item.
  - These feed COUNTERS / COUNTERED BY / GOOD AGAINST in tooltips, and COUNTERED BY and MATCHUPS in the overview.
  - MATCHUPS: with STRATZ data, `winRateMatchupLines` lists the best/worst opponents from `heroVsHeroMatchup` (`fetchMatchups` in stratz.ts, once per hero, all positions, 100+ games, sorted by STRATZ's advantage score) and adds the skill reason from `edges`/`describe`. Without it, `matchups()` ranks heroes by how their skills answer each other (weights in `HOW_WEIGHT` / `TAG_WEIGHT`) and the heading says it isn't win-rate based.
  - "Good with": `fetchMatchups` also asks `matchUp(...) { with { heroId2 matchCount winCount synergy } }` (checked 18/10/2026) -> `matchups.allies` (positive synergy, 100+ games, top 5).
  - Every `ABILITY_COUNTERS` entry must be supported by that ability's own description in `knowledge/game/heroes.json`. Don't add an entry from general knowledge if the text doesn't say it (e.g. a knockback interrupting channels).
- `src/item-effects.ts`: what each item gives its owner, read from its game values, and what answers each effect. Drives COUNTERED BY for every item, neutral trinket and enhancement. Only positive values count; enhancements can have negative "penalty" values.
- `src/role-items.ts`: `ROLE_ITEMS`, the item options for each position (laning / mid / late). They become the "<Role> Items — Laning" group, the end of "Mid Game — Situational", and fill "Super Late & Turbo — Situational". The hero's own pick rates decide the order, and items already shown elsewhere are skipped.
  - **Selection** (`rolePicks` in builder.ts):
    - With enough stats (200+ games), a role item shows only if this hero buys it in 2%+ of games.
    - With thin stats, `ITEM_FIT` decides by primary attribute and melee/ranged.
    - `build: true` items (Battle Fury, Midas, Radiance, Blink…) are never guessed; they need the hero's stats.
    - Items the stats pipeline doesn't record (consumables like wards and Dust, basic parts like Ring of Health) are always judged by `ITEM_FIT`.
- **Starting items** (`src/starting-kit.ts`): one opening that fits `STARTING_GOLD` (600, Liquipedia, checked 13/11/2026). STRATZ counts items, not kits, so `kitsFromRates` takes items by share (40%+, then 25%+ to fill spare gold) while the gold lasts; if a 40%+ item didn't fit and the most expensive 40%+ item costs `ALT_KEY_COST` (300) or more, the other side of that item is the alternative (`BuildStats.startingAlt`). OpenDota exact kits (`kitsFromInventories`, 50+ analysed games) group by that expensive item; a second group in 20%+ of games is the alternative (`startingAltShare`). Shown as the "Alternative Start" group (`CAT_STARTING_ALT`; its title must not contain " Items — ", which marks role groups). Measured 13/11/2026: 211 of 635 saved starting lists were over 600 gold; 24 hero/positions get an alternative.
- **Losing Lane — Regen & Survival** (`addLosingLane` in builder.ts): salve, mango, clarity (int heroes and Pos 4–5), Magic Wand unless core, attribute stat item, Infused Raindrop. Tooltip kind `LOSING LANE`; BUY IT WHEN text in `LOSING_LANE_WHEN` (describe.ts). Role groups skip these, since items already shown are skipped; they're also removed from Early Game — Situational, so each is listed once.
- **Group order** (`orderGroups` / `groupRank` in builder.ts, run at the end of `addItems`, stable sort): Starting, Alternative Start, Boots, "<Role> Items — Laning", Losing Lane, Early Game (core + situational), Mid Game (core + situational, the role's mid picks appended to "Mid Game — Situational" by `addRoleItems`, up to `MID_SIT_MAX` 10), Late Game, Spirit Bear untimed, Super Late & Turbo, its Situational, Neutral tiers. Asked for by the owner 29/11/2026 so lane items sit together. A new group title needs a rank there. `adviceDiffers` treats a changed order of the groups both guides share as a change, even for noisy groups, so a layout change reaches installed guides.
- **BUILD PLAN** (`buildPlanLines` in builder.ts, `itemReason` in describe.ts): overview block listing the early core items, then each mid/late core item with "(about N min)" and one reason (hero item note, Scepter/Shard text from the hero feed, or ITEM_NOTES/CORE_WHY). "about N min" is a minute stat in `STAT_NUMBER`. Not for Lone Druid.
- **Skill layout (7.40+):** talents use their own talent points since 7.40 (dota2.com/patches/7.40), so every level gives a skill point. `ABILITY_LEVELS` (builder.ts) and `SKILL_LEVELS` (aggregate.ts) are 1-14 and 18; talent tiers 10/15/20/25 are stored at AbilityOrder keys 27-30 (`talentKey`, `talentTierOf`; the layout darvels/metagrid's ValveGuideSerializer reads and writes). `onLevels` lays any saved order (old or new layout) out on these levels; `previousTalent` reads installed talents in either layout; `skillOrderProblems`, cloud-summary.ts and preview.ts map keys 27-30 back to tiers. Not yet confirmed in the Dota client (owner's report 22/12/2026: no skill highlighted around level 10).
- **Attribute Bonus** (`addAttributeBonus`, `ATTRIBUTE_BONUS` = `special_bonus_attributes`, `isTalent` in builder.ts): since 7.40 every level 1-22 gives a skill point (Valve: all 7 +2 All Attributes levels by 22), so levels the abilities don't use (15-17, 19-22 for most heroes) get the Attribute Bonus, up to 7. Before 25/12/2026 they were empty and nothing was highlighted (owner's Winter Wyvern Pos 4 report). Invoker's order runs on consecutive levels. data-checks, preview and cloud-summary treat it as a skill, not a talent. Layout matches darvels/metagrid's d2pt.io fixture (skills on consecutive keys, talents at 27-30); not yet confirmed in game.
- **Skill order legality** (`repairOrder` in builder.ts, run after the order is filled; `skillOrderProblems` in data-checks.ts, part of `checkBuild`): level k of a skill needs hero level 2k-1, 4 levels max, ultimate at 6/12/18; an illegal point goes to the ultimate if behind, else the next legal skill (Invoker skipped). `addTalents` only picks talents in `talents.json` for that level, and `addAbilities` only uses orders whose skills are all in the hero feed. In game, an impossible point or a replaced talent leaves that level with nothing highlighted (owner's Gyrocopter report, 29/11/2026).
- **Boots** (`ensureBoots` in builder.ts): the boots family comes from the game's recipes (`c.builtFrom("item_boots")`). No boots in a core group but Boots of Speed plus the boots built straight from it add up to the core line (50%) -> "Boots — Pick One" group after the starting items: Boots of Speed plus upgrades bought in `BOOTS_PICK_MIN` (10%)+ of games, up to `BOOTS_PICK_MAX` (3), removed from other groups (owner's Windranger Pos 4 report, 25/12/2026; 23 of 368 guides). Otherwise, with no boots shown anywhere, "Boots (usually skipped)" or "Boots (no data yet)".
- **Parts of core items** (`dropPartsOfCore` in builder.ts): any component, at any depth, of an item in an Early/Mid/Late Game core group is removed from Situational and role groups.
- **Parts of shown items** (`dropPartsOfShown`): a Situational item that's a component of an item shown in a same-or-later phase group, and isn't bought in over 1.5x as many games as it, is removed (Soul Booster under Octarine Core). Big built parts come back as build steps (above).
- **Build steps** (`addBuildSteps` in builder.ts, run last before `orderGroups`): for every listed item, a direct component that is itself built, costs `STEP_MIN_COST` (900)+ and isn't listed anywhere is inserted straight before it in the same group (tooltip kind `BUILD STEP`, "buy it on the way to X"). This re-adds parts `dropPartsOfShown`/`dropPartsOfCore` removed (Soul Booster before Octarine Core, Mekansm before Guardian Greaves). Then other boots in non-core groups get "instead of <core boots>" in their tooltip header. `ensureBoots`: when an upgraded boot is core, Boots of Speed moves into the core group of its own buy time (buy-time order). Owner's Winter Wyvern Pos 5 report, 25/12/2026. `itemName` (describe.ts) falls back to item-text.json names for items OpenDota hasn't listed.
- **Late groups always present** (owner's request 25/12/2026, measured on 368 guides): a phase with no core item gets its most-bought Situational item(s) as the main group (1, or 2 when 4+; tooltip kind `MOST BOUGHT`; not for the Spirit Bear). Late Game fills an empty main or Situational group from items bought in `LATE_FILL_FLOOR` (2%)+ of games. Cheap parts (`isPart`: builds into something, under `PART_MAX_COST` 2500 gold) stay out of Late Game — Situational and Super Late — Situational. Super Late — Situational from stats needs avgMinute >= `MID_END` (35); with nothing, the role's late items not yet shown. Super Late & Turbo falls back to the staples by pick rate (BKB, Shard, Blink upgrade, Moon Shard, Refresher, Travel). After this, 8 guides lack Late Game — Situational (no late items at all) and none lack the others.
- **Late items vs long games** (`lateGamesOnly`, `lateReach` in builder.ts): items with avgMinute >= `MID_END` get pr divided by the share of the hero's games that last past 35 min (from `powerCurve`: 40+ plus a third of 25-40; at least `LATE_REACH_MIN` 0.15; needs 300+ games), marked `longGames` so `statLine` says "picked in games past 35 min" (still matches `STAT_NUMBER`). Applied to the item pool in `addItems`, so phase groups, staples, role and Super Late picks all use it (owner's request 25/12/2026). After it, 3 of 368 guides lack Late Game — Situational.
- **Super Late & Turbo** (`addLateStaples`): BKB, Aghanim's Shard, the most-bought Blink upgrade, Aghanim's Blessing and Moon Shard, each only if bought in `STAPLE_MIN_PR` (1%) of games; Blessing also when Scepter is bought in `BLESSING_SCEPTER_PR` (20%). With untrusted stats (`trustStats`), only BKB and Shard. Blessing needs Scepter already in the guide (else `dropOrphanBlessing` could empty the group); `dropPartsOfShown` never drops Scepter. Owner's request 22/12/2026 (Blessing showed for heroes that rarely buy Scepter).
- **OpenDota-only items** (`mergeItems`, `OD_ONLY_GAMES` 20): items STRATZ didn't list are added only when OpenDota saw them in 20+ games.
- **Neutral items** (`addNeutrals` in builder.ts):
  - Three groups per tier (owner's request 22/12/2026): "Neutral Tier N (start) — Best" (`NEUTRAL_BEST` 4 most-picked trinkets), "Neutral Tier N — Other Items" (the rest, picked first; titled "Neutral Tier N (start) — Items" when nothing has pick data) and "Neutral Tier N — Enchantment" (picked first, then the hero's options). Enchantment tooltips get a WHY section (`enhWhy`). 7.42: a game's options (one per pool) are fixed at the start and shown in the shop's Neutrals tab (Valve's 7.42 notes). stability.ts and data-checks.ts match these by the "Neutral Tier N" prefix.
  - Enhancements come from `enhancementOptions` (global pool + the hero's attribute pool, from `knowledge/game/neutrals.json`).
  - A hero with no picks of its own for a tier gets that tier's picks from every hero in the same position (`fillNeutrals` in aggregate.ts, pooled in collect.ts from all OpenDota analysed games; marked `pooled`, shown as "popular with Pos N players").
  - Only if that is empty too: all of the hero's enhancement options for the tier, and all of the tier's trinkets.
  - Win rates: `NeutralStat.games` / `NeutralPair.games` (picks behind the rate); a neutral win rate is shown only with `MIN_WR_GAMES` (30, describe.ts) or more (`wrPart`, `wrDot`, `wrParen`). Older saved stats without `games` show pick rates only.
  - `enhancementTip` shows the values at the level each tier offers (`valuesAtLevel`).
  - **Pools (7.42+):** `neutrals.json` tiers carry `pools` (from `item_pools`); the game offers one random trinket per pool, so `addNeutrals` lists every trinket of the tier (picked ones by pick rate, then the rest), then every enchantment the hero can pick at that tier (picked ones first), and adds an OFFERED tooltip section naming each item's pool mates. The overview names only the top item and enchantment plus the most common pair. Owner's request 10/12/2026, after a game offered none of the one-per-pool picks. Guides can't make Dota highlight neutral picks on the crafting screen: the editor's Neutral Items tab only drags items into ordinary groups (owner tested 10/12/2026); the highlight there is likely Dota Plus's Neutral Item Assistant.
  - **Pairs:** `neutralPairsFromRecords` (aggregate.ts) counts the item + enhancement picked at the same tier in the same game (`BuildStats.neutralPairs`, needs 5+ pairs per tier). Tiers the hero lacks are filled from its position (`fillPairs`, pooled in collect.ts). `addNeutrals` adds the most common pair to the overview line ("N% of pairs") and a "MOST PICKED WITH" tooltip section, and always lists both items in the tier group.
- **Skill text placeholders:** the hero feed's text can hold `%name%` placeholders. `sync-talents` writes every skill's game values to `knowledge/game/ability-values.json` (lower-case names; Scepter/Shard changes as `bonus_<name>@scepter|shard`), and `loadHeroFeed` fills them with `fillVars` (src/ability-values.ts). Unknown ones are removed, never shown. Item text gets the same in `sync-game-data` (names match without case, top-level values like `AbilityHealthCost` count).
- **TARGETS** (`targetLines` in builder.ts, `benchmarksFromRecords` in aggregate.ts): p50/p75 GPM, XPM, last hits per minute (games of 15+ min) and last hits at 10 min (`lh_t[10]`, analysed games) from the hero/position's OpenDota records; needs 10+ games (`BENCH_GAMES`). OpenDota's `/benchmarks` endpoint works (checked 18/10/2026) but is per hero, not per position, so it isn't used. Lines start "- Target ·" and are noisy in stability.ts.
- **GAME LENGTH** (`gameLengthLines` in builder.ts): OpenDota `/heroes/{id}/durations` (5-minute bins, per hero, all positions; checked 18/10/2026) -> `powerCurveFromBins` (opendota.ts): <25, 25-40, 40+ min, 100+ games each. Fetched once per hero in collect.ts (cached a day); lines start "- Game length ·" (noisy). STRATZ `stats(groupByTime: true)` returned only two rows (time 0/1), so it isn't used.
- **LANE** (`laneLines` in builder.ts, `lanesFromStratz` in aggregate.ts): STRATZ `laneOutcome` (requires `isWith`) fetched in HERO_QUERY as aliases `lanesVs` (isWith: false, one row per lane opponent) and `lanesWith` (true, per lane partner), each with win/draw/loss counts (checked 18/10/2026). Needs 200+ lane rows overall; named heroes need 50+. Lines start "- Lane ·" (noisy).
- **TIMING** (`addTiming` in builder.ts, `itemTiming` in aggregate.ts): STRATZ `itemFullPurchase` rows are per item per purchase minute with wins; split at the minute by which half the copies are bought; shown on core item tooltips when both sides have 150+ games and the gap is 4+ points. Lines are noisy in stability.ts.
- **WIN RATE THIS PATCH** (`trendLines`, `trendFromStratz`): HERO_QUERY alias `patches: winGameVersion(heroIds, positionIds, take: 2)` (all ranks; checked 18/10/2026 with literal positions). Lines start "- Trend ·" (noisy). STRATZ `guide(isPro: true)` returns match ids but `itemIds` null, so no pro build comparison.
- **Item text:** `itemWhat` in describe.ts takes stat numbers from the game files (`gameValue` in item-effects.ts) and descriptions from `knowledge/game/item-text.json` (built by `sync-game-data` from the game's localisation plus values). OpenDota constants supply only the stat labels and a fallback.
- **Positions** (`src/position-report.ts`): with `--installed`, the CLI pulls stats for all five positions of each installed hero.
  - It reports new positions (15%+ of the hero's games, no guide) and fading ones (under 5%).
  - Without `--installed` (the cloud build), a position that had a guide in `--guides-dir` is kept until its share is under `FADING_POSITION_SHARE` (5%), not the 10% `--min-share`; drops are logged ("Dropped N positions that had a guide last time"). The 19/12/2026 build fell from 350 to 282 guides and failed `checkBuild`'s 10% drop rule.
  - `--add-new-positions` builds the new ones, and also looks at every hero with no installed guide (`otherHeroes` in cli.ts; `positionReport` marks them `newHero`), minus `skipHeroes` in local.config.json (`skippedHeroes` in install.ts), so a newly released hero (Bex, 10/12/2026) is picked up by the usual update. On a full PC pull this adds those heroes' stats requests.
  - `skipHeroes` entries are a hero (`meepo`) or one position (`antimage:2`, `Anti-Mage:2`; `skipRules` in install.ts). Skipped installed guides aren't updated.
  - **Guides to delete** (`toDelete` in cli.ts, `DeleteEntry` / `deleteSectionHtml` in preview.ts): installed guides on the skip list, fading positions (under 5%) and duplicate copies (`InstallResult.duplicates`) are printed and shown in a red box at the top of `output/preview/index.html` (no how-to text; the header is just the update time, owner's request). The tool itself never deletes (owner's request 22/12/2026).
- **Innate** (`innateLines`, `INNATE_ADVICE`, `firstMaxed` in builder.ts): overview block "INNATE" (priority 8) listing each innate ability from the hero feed (`innate: true`). `INNATE_ADVICE` adds advice for innates that hand you a choice, reasoned from the game text and the guide's own order, worded as a suggestion (no stats record the choice); so far Winter Wyvern's Eldwurm's Edda. Owner's question 25/12/2026.
- **Invoker** (`src/invoker.ts`):
  - `INVOKER_RECIPES` holds each spell's orb recipe. Recipes aren't in the game files; `validate.ts` checks every orb is named in the spell's description.
  - `addInvoker` in builder.ts adds the overview section and recipe lists on the orb and Invoke tooltips.
- **Lone Druid:** `addItems` makes per-phase groups for each owner ("Spirit Bear — Early Game (0-12 min)", then "Lone Druid — Early Game (0-12 min)"; `CORE_TITLE` matches both prefixes, and `CORE_GROUP` in stability.ts too). Lone Druid's purchases that are parts of bear items go with the bear (`bearParts`); bear items without a purchase time go in "Spirit Bear — Situational (any time)" (`addBearUntimed`). `bearTip`, `bearFacts` and `bearOverview` in builder.ts. Bear facts are parsed from Summon Spirit Bear's description and notes, so they follow patches.
- `src/hero-notes.ts`: `ROLE_NOTES` (Pos 1–5) and `HERO_NOTES` (every hero; `section` = playstyle/laning/item/ability).
- `src/item-notes.ts`, `item-pairs.ts`, `situational.ts`, `knowledge.ts`, `ability-notes.ts`: hand-written item/skill guidance.
- `src/patch-notes.ts`: RECENT CHANGES from Valve's patch notes.
- `src/notes-review.ts`: after a patch, hand-written notes (HERO_NOTES, ABILITY_DETAILS, ABILITY_USE, ITEM_NOTES, BUY_IF, HERO_ITEM_NOTES) that mention something whose behaviour Valve's notes say changed (number-only lines skipped). Listed in CHANGES.md ("Notes to review") and by patch-watch until `knowledge/notes-reviewed.json` `patch` equals the current patch; update that file when the review is done. 7.42 and 7.42a: 340 notes reviewed against the game text (22/12/2026).
- `src/constants.ts`: one object that loads all game data; use `Constants.load()`.
- `knowledge/abilities/*.md`, `knowledge/ITEMS.md`: generated reference reports (game text + wiki notes) for writing notes.
- `output/guides/`: generated guides. `knowledge/stats/`: last pull.
- `resources/`: README logo. Keep it.

## Guide file facts (`.build`, Valve KeyValues)
- Root `guidedata`: `Hero` (short name, e.g. `axe`), `Title` (no patch prefix; Steam adds e.g. "7.41f (Offlane)"), `Role`, `GameplayVersion`, `Overview`, `GuideRevision`, `AssociatedWorkshopItemID` (hex), `OriginalCreatorID`, `GuideFormatVersion` 2, `TimeUpdated` (hex), `TimePublished`.
- `ItemBuild { Items { <category> { item… } } ItemTooltips }`, `AbilityBuild { AbilityOrder { <level> <ability> } AbilityTooltips }`. Skills at levels 1-14 and 18; talents at keys 27-30 (tiers 10/15/20/25) since 7.40.
- Installed at `Steam/userdata/<account>/570/remote/guides/<hero>_<id>.build`. `findSteamGuidesDir` (install.ts) checks `DOTA_GUIDES_DIR`, then `local.config.json` (`guidesDir`, saved when `--guides-dir` names a real guides folder; gitignored), then Steam's registry path and default folders; with several accounts it takes `config/loginusers.vdf` MostRecent. New guide id = 1_600_000_000 + heroId*1000 + pos*100 + slot.
- **No escapes in values:** Dota's guide reader doesn't understand `\"` or `\\`; a guide containing one is silently hidden in game. `esc` in guide.ts turns `"` into `'` and `\` into `/`. Never write either character in guide text.
- The overview ends with the footer `Guide and data updated: DD/MM/YYYY HH:MM UTC`. Keep this exact format.
- **Never** copy a generated file over an installed one or reset `AssociatedWorkshopItemID`. Doing that created duplicate Workshop guides in the past.

## Stability between updates (`src/stability.ts`)
- The CLI reads each installed guide (`readPrevious`) and passes it to `buildGuide` as `opt.previous`.
- `opt.buffers` (`DEFAULT_BUFFERS`) moves each line depending on whether the item or pick is already shown:
  - core 50% ±5
  - situational floor ±3
  - role 2% ±0.5
  - main skill order kept within 5 points
  - talent kept within 10 points
- With no installed guide the plain lines apply. `--force-update` skips the buffers and rewrites every installed guide, changed or not.
- **Generated game data files are committed**, so scripts write them with `writeIfChanged` (src/files.ts), which ignores `fetchedAt`/`checkedAt`/`savedAt`. Writing them on every run left local changes that blocked `git pull` on the PC.
- `installGuides` rewrites a guide only if `adviceDiffers(old, new)`. It masks only labelled stat numbers ("N% picked", "N% WR", "N% win rate", "N% of games", "N% of starting inventories", "(N%, M% WR)", "N matches", "avg min N").
  - Rates need a 5-point move (`--min-change`), minutes 3. Match counts are ignored.
  - Every other difference counts: text, items, order, game values.
- If you add a new stat format to guide text, add its label to `STAT_NUMBER` in stability.ts. Otherwise daily drift in it rewrites every guide.
- **Noisy parts** (`withoutNoisy`): neutral tier groups and NEUTRAL/SITUATIONAL/ROLE/STAPLE/LOSING LANE tooltips, the optional groups (Situational, "<Role> Items — …", Losing Lane, Super Late), overview neutral lines and win-rate matchup lines are left out of `adviceDiffers` unless `all` is set. `installGuides` sets it once the installed guide's `TimeUpdated` is over 7 days old (`refreshDue`), so these refresh weekly. Neutral numbers are also never counted (`NEUTRAL_LINE`).
- **More buffers:** `PreviousGuide` also has `neutrals` (tier -> items), `groupOf` (item -> first group) and `starting`. Neutral picks and pairs stay within `buffers.neutral` (10 points); capped groups use `stickyTop`; "already shown" for the situational and super-late bars means shown in that same group; an item within `buffers.phaseMinutes` (3) of the 12/35-minute line keeps its installed phase; starting items keep their installed order, stay down to 30% and join from 45% (`steadyStarting`), and the result is trimmed to the starting gold, the new opening's items first (`fitGold`).
- Measured 18/10/2026: the 18/10 stats against the 17/10 guides rewrote 265 of 265 guides before these rules and 128 after.

## Size limits (`src/limits.ts`)
- Dota publishes the guide **Overview as the Workshop description**. This was checked against a published guide.
- Steam's documented limits are 8,000 bytes for a description and 128 bytes for a title (Steamworks ISteamRemoteStorage).
- The overview is built from prioritised blocks. Low-priority ones are dropped to stay under 7,800 bytes: recent changes first, then matchups, counters and so on. The CLI prints what was dropped.
- No limit is documented for tooltips. `--max-tooltip N` (`maxTooltipChars`) drops trailing tooltip sections (counters first) if a cap is ever needed.

## Daily cloud build (`.github/workflows/daily-build.yml`)
- **Schedule:** daily at 05:17 UTC, plus manual runs ("Run workflow" on the Actions tab). Scheduled and manual runs only work from the default branch (`master`).
- **Branches:** work goes on `master`. The only other branch is `data`, which the daily build writes and replaces each day.
- **Steps:**
  1. Seeds and refreshes the constants, syncs game data, runs check-notes.
  2. Restores yesterday's `cloud/guides` and stats from the `data` branch (for stability buffers and carry-over).
  3. Runs `src/cli.ts --all-heroes --out cloud/guides --guides-dir previous/cloud/guides`.
  4. `scripts/check-build.ts` (`checkBuild`) fails the run before anything is published if under 90% of guides have neutral trinkets or core items, under 95% have a full skill order or 4 talents, any guide has a skill order the game can't follow or a talent the hero doesn't have at that level, a guide lists an item the game doesn't have, the guide count drops 10%+, or under half of STRATZ requests worked. The owner can get failed-run emails from GitHub (README).
  5. Writes `cloud/CHANGES.md` with `scripts/cloud-summary.ts` (also shown in the run summary).
  6. Force-pushes a single-commit `data` branch: stats, guides, CHANGES.md, and the game data used (`knowledge/game`).
- **Secrets:** `STRATZ_TOKEN` is needed for STRATZ; `OPENDOTA_API_KEY` is optional.
- **STRATZ token expiry:** tokens last one year (the expiry is the JWT's `exp` claim). After expiry every STRATZ request fails and the daily summary reports no STRATZ data: the owner makes a new token at stratz.com/api and updates the PC environment variable and the `STRATZ_TOKEN` secret. Keep personal details (token dates, Steam IDs, PC paths) out of the repo; it is public.
- **STRATZ data shape (checked 15/10/2026):** `itemFullPurchase` is a flat list (itemId, instance, time in minutes, matchCount, winCount); `instance` counts from 0. With the default `matchLimit` it returns only ~16 popular items; the query passes `matchLimit: 1` (~90 items for Axe Pos 3; 0 gives ~110 incl. one-offs). It has no boots (those come from `itemBootPurchase`, with `timeAverage` in seconds, added to the same list) and its counts run ~1.4x `stats.matchCount`, so `mergeItems` in aggregate.ts rescales against OpenDota (only with `RESCALE_GAMES` (30)+ OpenDota games and items seen 10+ times; otherwise just so nothing is over 100%) and adds the missing items. Thin OpenDota data once pushed every item under the core line (21/11/2026). `itemNeutral` returned nothing for the current neutral system. `abilityMinLevel` / `abilityMaxLevel` (level each ability is first taken / maxed) feed `skillOrderFromStratz` in aggregate.ts, which is always used when it can build an order (OpenDota's order only for non-standard layouts like Invoker, or without STRATZ). The ultimate is the skill first taken earliest from level 6 (a basic can first be taken at 10+, e.g. Midnight Pulse); id 0 (`ability_base`) is a STRATZ placeholder and ignored. Heroes with five learnable skills (Jakiro: Liquid Fire and Liquid Frost) keep OpenDota's order. If 50%+ of games gives no 1-ult + 3-basic layout, a 20% cut is tried. A hero/position with still no order borrows the same hero's position with the most games (`borrowSkillOrders` in collect.ts, `fromPosition`, stated in the overview); with no order at all every skill still gets a tooltip. Talents: a level with no data is borrowed from the same hero's busiest other position (`borrowTalents` in collect.ts, `TalentStat.fromPosition`); with none anywhere, `addTalents` keeps the installed talent or the first option, marked "no pick data yet", so every guide has 4 talents and a 15-point skill order (checked 18/10/2026 on all 265 guides). STRATZ's starting purchases are preferred when OpenDota has under 50 analysed games (`OD_SKILL_GAMES`). Talents and starting items match the game count.
- **Thin positions and STRATZ gaps (checked 18/10/2026):** a position under `thinGames` (500) Divine/Immortal games is fetched again with `wideBrackets` (Ancient+), labelled `wideLabel`; matchups keep the main bracket (`matchupsBracket`). About 420 of 635 hero/positions are thin, so this adds about 420 STRATZ requests per run. STRATZ's `talent` and `abilityMinLevel` return no real talents for Kez or Largo (only `special_bonus_attributes`), even across all brackets, and almost none at level 25 for Invoker; our ability ids match STRATZ's `constants.abilities`. A hero whose STRATZ skill order or talents fail goes in `priority` for OpenDota: `perHeroPriority` (60) analysed games and first in `pickForParsing`.
- **STRATZ IP limit:** a token may be used from at most 2 IP addresses per 15 minutes. Each Actions run has a new IP, so don't start several STRATZ runs close together.
- **STRATZ failures:** busy/server errors are retried twice (`withRetry` in collect.ts, `RETRYABLE`); a 403 IP-limit error isn't. A pull stops asking STRATZ after its first 10 requests all fail. The outcome (requests tried/worked, first error) is saved as `stratz` in `knowledge/stats/latest.json` and shown in `cloud/CHANGES.md`. Error messages must never include request headers (the token).
- **PC side:** `update.ts --cloud` copies `knowledge/stats/latest.json` and `knowledge/game/*` from `origin/data` (`git fetch origin data`; `useCloudGameData`, skipping the local game-data sync; older data branches without `knowledge/game` fall back to syncing) and passes `--no-pull`. The repo's committed `knowledge/game/heroes.json` can be stale (the sandbox can't reach dota2.com; on 22/12/2026 it was pre-7.42), so this keeps PC guides on the cloud's fresh text.

## Releases
- The owner doesn't make releases (24/12/2026); the README doesn't mention them. The tooling below stays in case that changes.
- `scripts/release.ts` holds the version bump, the CHANGELOG rename (`releaseChangelog`) and the notes extraction (`changelogSection`, used by release.yml).
- Release from the default branch after merging. The working tree must be clean.

## Automatic tests (GitHub Actions)
- `.github/workflows/ci.yml` runs on every push and pull request:
  - seeds the OpenDota constants cache from `dotaconstants` (`scripts/ci/seed-constants.sh`, pinned version) so no API calls are made
  - runs `tsc --noEmit` and `npm test`
  - builds the sample guide (uploaded as an artifact)
  - runs `scripts/ci/check-changelog.sh`
- The changelog check fails when files other than Markdown or `output/` changed without a `CHANGELOG.md` change. Put `[skip changelog]` in a commit message only for changes with nothing to report (e.g. regenerated guides).
- When bumping the `dotaconstants` version in the workflow, run the tests locally with a fresh cache first.
- Scripts that run directly must check `import.meta.url === pathToFileURL(process.argv[1]).href`. A plain `file://${argv[1]}` comparison never matches Windows paths.

## Changelog (required)
Every change must be recorded in `CHANGELOG.md`, in the same commit as the change.
- Add a line under `## [Unreleased]`, in the right group: **Added**, **Changed**, **Fixed** or **Removed**. Create the group if it's missing.
- Write it for the guide owner:
  - say what changed in the guides or the tool, not which function changed
  - end the line with the date in UTC as `(DD/MM/YYYY)`
- Removing a feature or data source goes under **Removed** with the reason.
- Fixing wrong game information goes under **Fixed** and names the item or ability.
- When a version is released, rename `[Unreleased]` to `[x.y.z] - DD/MM/YYYY` and start a new empty `[Unreleased]` above it.
- If the change affects how the tool is used, update `README.md` too. Keep it short and plain (owner's request 24/12/2026: no release info, no flag lists; details belong here), with its logo and UTF-8 BOM.

## Rules for changes
- **Accuracy:** anything a guide states about an ability or item must match the current game text in `knowledge/game/heroes.json` / `items.json`.
  - If an ability needs Aghanim's Scepter or Shard, say so.
  - `test/notes.test.ts` checks:
    - every named ability exists on that hero
    - notes don't name another hero's ability
    - Scepter/Shard requirements are stated
    - counter items are shop items
  - Extend that test when adding data.
  - The same checks live in `src/validate.ts` (`checkData`), which runs in `npm test` and in every update.
    - When everything passes, `check-notes` saves each hero's ability names to `knowledge/game/notes-baseline.json`. A later patch that removes or renames an ability is then caught even inside note text. Commit that file.
    - At build time, `liveData()` in builder.ts drops `HERO_TAGS` / `ABILITY_COUNTERS` entries whose ability no longer exists, or whose Aghanim's upgrade is gone. Notes are not dropped automatically: the check lists them for fixing.
- Write for beginners: short sentences, no jargon without explanation, no numbers that go stale. "WHAT IT DOES" is generated from game values.
- Data sources and terms:
  - Allowed: STRATZ and OpenDota (within rate limits).
  - Allowed: game files via d2vpkr, dota2.com feed, Fandom wiki API.
  - **Do not use Dota2ProTracker.** Its terms forbid automated access.
- Don't delete user files in the Steam folder; the installer only updates or creates.
- Keep the README short, with its logo. The README has a UTF-8 BOM; preserve it.
- Run `npm test` and `npx tsc --noEmit -p .` before committing, and add the change to `CHANGELOG.md`.

## Known gaps / unverified
- **STRATZ:** the query works against the live API (checked 15/10/2026 from GitHub; the dev sandbox can't reach api.stratz.com). Run `npm run check-sources` on the user's PC, or the **Stats sources check** workflow (`.github/workflows/stratz-check.yml`), which runs it on GitHub and reports as run annotations (readable via `gh api .../check-runs/<job id>/annotations` even where job logs aren't).
- **Unchecked in the Dota client:**
  - whether enhancement items display inside the "Neutral Tier N" item groups
  - whether long tooltips get cut off (the overview is protected by the 8,000-byte limit in `src/limits.ts`)
- **Cloud build:** the first trial run (OpenDota only, no `STRATZ_TOKEN`) took about 45 minutes and built 312 guides from a median of 12 games per hero/position. It needs STRATZ, and STRATZ's reachability from GitHub's servers is unverified. OpenDota's analysed games do record enhancement picks.
- **OpenDota analysis requests:** after each pull `collectOpenDota` POSTs `/request/{match_id}` for up to `parseRequests` (default 100) unanalysed feed matches (`pickForParsing`: 50+ min games first, then heroes with the fewest analysed games). Each counts as 10 requests (unverified against current OpenDota docs); the total is capped at 3,000/day. Ids are saved in the cache (`od_unparsed_ids`) so a saved unanalysed copy is re-fetched after 12 h on the PC (the cloud has no cache between runs).
- **Download retries:** `getText` (http.ts) retries a 5xx or a curl failure after 5 s and 20 s (`RETRY_WAITS_MS`); 429s are left to the callers (`waitOnRateLimit`). Added after a single 503 from raw.githubusercontent.com failed the 27/12/2026 build in sync-game-data.
- **OpenDota failures:** feed pages go through `feedPage` (2 retries, then the scan stops with what it has); match details and `/durations` stop after `OD_GIVE_UP` (5) failures in a row; an HTTP 429 (minute limit, shared per IP on GitHub runners) first waits 60 s and retries, up to 8 times per run (`waitOnRateLimit`, `odRateState`). A timed-out feed page crashed build #22 (28/10/2026). When the build step fails, daily-build.yml posts the last 30 output lines as an error annotation ("Build failed").
- **Current patch only:** `collectStats` starts the OpenDota window at the current major patch's release (`Constants.patchStart`, from OpenDota's `/constants/patch`, or the client build time in `steam.inf` (`clientBuildTime`) while OpenDota hasn't listed the patch; 7.42 = 18/11/2026 21:28 UTC) when that's inside `windowDays`. STRATZ's hero stats are per week: `week: Long` (any unix time inside the week; weeks run Thursday 00:00 UTC to Thursday, `floor(t / 604800)`); no gameVersion argument. Without `week` STRATZ served its latest full week on 19/11/2026 (week 2967, 12-19/11) but the week in progress on Saturday 19/12/2026 (about 180,000 games in all against 1,170,000 the day before), so `stratzWeekFor` (collect.ts) always names a week: the last full one, or the first week after the patch while the last full week still holds old-patch games, falling back to the default when that week has no games. `check-build.ts` takes the previous stats (`previous/latest.json` in daily-build.yml) and fails if the new stats cover under half the games. Lanes, matchups and the patch trend stay on the default. STRATZ's `constants.gameVersions` didn't list 7.42 yet on 19/11/2026.
- **OpenDota:** the parse rate limits skill-order and neutral data. Combos with too few parsed matches carry the previous data forward or omit the section.
- `meta.config.json` (`patch`, `mmr` label) is a fallback only; the patch normally comes from `knowledge/game/patch.json`.
