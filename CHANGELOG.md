# Changelog

All notable changes to this project are listed here, newest first.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Each change goes under **Added**, **Changed**, **Fixed** or **Removed**.
Dates are UTC (DD/MM/YYYY).

## [Unreleased]

### Added
- **More analysed games for neutral items and skill orders.** After each stats pull the tool asks OpenDota to analyse up to 100 high-rank matches it hasn't analysed yet, long games (50+ minutes, which reach Tier 5) and heroes with little data first. They're ready for the next day's pull. Each request counts as 10 of OpenDota's 3,000 free daily requests, and the tool keeps the day's total under that. `--parse-requests N` changes the number; 0 turns it off. (17/10/2026)
- **Neutral item + enhancement pairs.** Each neutral tier in the overview now says which item and enhancement players most often pick together, with its share and win rate (for example "most picked pair: Poor Man's Shield + Tough (28% of pairs, 53% WR)"). The item's and enhancement's tooltips gain a "MOST PICKED WITH" note, and the pair is always listed in that tier's group. It comes from OpenDota's analysed games for the hero, or from every hero in the same position when the hero has too few (marked "all Pos N"). (17/10/2026)
- **Neutral items for every tier from real picks.** When a hero has no neutral picks of its own for a tier, the guide now shows what players of every hero in the same position pick there (marked "popular with Pos N players"), instead of listing every item in the tier. The full list stays only when even that has no data. (17/10/2026)
- **"Losing Lane — Regen & Survival" group** after the early game items: Healing Salve, Enchanted Mango, Clarity (intelligence heroes and supports), Magic Wand (if it isn't already core), the stat item for the hero's attribute (Bracer, Wraith Band or Null Talisman; universal heroes get the one they buy most) and Infused Raindrop. Each tooltip says when it helps. (16/10/2026)
- **Stats sources check on GitHub** (`.github/workflows/stratz-check.yml`): a one-minute run that tests STRATZ and OpenDota from GitHub's servers with your secrets and shows the result on the run's page. If the STRATZ query is wrong, `check-sources` now lists the fields STRATZ actually offers. It runs when the stats code changes, or by hand from the Actions tab. (15/10/2026)
- **The daily summary says why STRATZ data is missing**: how many STRATZ requests worked and the first error. (15/10/2026)
- **Daily cloud build** (`.github/workflows/daily-build.yml`). Once a day GitHub pulls fresh stats, builds every hero/position guide and writes a plain‑English summary of what changed (shown on the run's page, readable on a phone). (15/10/2026)
  - Results go to the `data` branch, replaced each day.
  - On the PC, **Update-Guides-From-Cloud.bat** (`npm run update -- --cloud`) installs them without pulling stats locally.
  - Needs the `STRATZ_TOKEN` repository secret. The summary says how many games the stats rest on and warns when STRATZ data is missing (a trial run with OpenDota only gave a median of 12 games per hero/position).
  - Scheduled runs start once the workflow is on the default branch.
- **New and fading positions.** The update now also checks each of your heroes' other positions. (15/10/2026)
  - It lists positions now in 15%+ of the hero's games that have no guide, and guides whose position is under 5%.
  - `--add-new-positions` builds the new ones.
  - The preview page mentions them too.
- **Invoker: build and spells.** An overview section names the orb build (e.g. "Quas-Exort", with the other common build), explains how to invoke, and lists the spells that suit the build with their orb recipes. The Invoke and orb tooltips list the recipes. Each recipe is checked against the spell's own description. (15/10/2026)
- **Lone Druid: Spirit Bear tooltips and overview.** (15/10/2026)
  - Bear items have their own tooltips (marked SPIRIT BEAR).
  - Items both carry explain both.
  - A SPIRIT BEAR overview section covers the leash range, backlash damage, attributes, its own Aghanim's upgrades and the neutral item copy, all read from Summon Spirit Bear's current text.
- **Version numbers and releases:** `npm run release -- <x.y.z|patch|minor|major>` updates `package.json` and this changelog and tags the release. Pushing the tag publishes a GitHub release with that version's notes. `npm start -- --version` and the update show the version. (15/10/2026)
- **One item group per neutral tier**, e.g. "Neutral Tier 2 (15:00)", holding that tier's top trinkets and enhancement (replaces the separate "Top Neutral Items" and "Neutral Enhancements" groups). (14/10/2026)
  - **No pick data for a tier:** the guide lists the hero's actual enhancement options for that tier from the game files (its attribute's pool plus the general one), in the group and in the overview. Tier 5 always includes the hero's attribute‑specific enhancement (e.g. Hulking for strength heroes).
  - **Enhancement tooltips** show the values at each tier the enhancement is listed at (e.g. "At Tier 1 (level 1): +110 Health"), and which tiers offer stronger versions, instead of every level at once.
- **Item descriptions from the game's own text** (`knowledge/game/item-text.json`, made by the game data sync). Numbers are filled in from the current game values; OpenDota's copy is only a fallback. (14/10/2026)
- **Guides stay steady between daily updates** (`src/stability.ts`). (14/10/2026)
  - **Buffer around the lines:**
    - An item already core stays core until it drops below 45%; a new item needs 55% to become core.
    - The same buffer applies to the situational floor (±3 points) and the 2% role‑item bar.
    - The installed main skill order is kept while it's within 5 points of the most popular one, and each talent pick while it's within 10.
  - **Only real changes update a guide:** a guide is rewritten only when its advice changes:
    - items, groups or order
    - skill order or talents
    - any text or game value
    - a pick or win rate moving 5+ points
  - Smaller drift and new match counts leave it as it is, so Publish All only resends guides that really changed.
  - `--min-change N` sets the points; `--force-update` rewrites everything and ignores the buffers (e.g. after a big patch).
- **Game updates refresh all game text at once.** When the update sees a new game version, it re‑fetches the hero ability text (dota2.com) and the item and ability descriptions (OpenDota) straight away, instead of waiting up to a week for the caches to expire. If a source is down, the previous copy is kept and the update carries on with a warning. (14/10/2026)
- **Notes check in every update** (`npm run check-notes`, step 4 of the update). It reports hand‑written notes, counters and item lists that no longer match the game, and what to fix:
  - abilities a patch removed or renamed, including names mentioned in note text
  - Aghanim's requirements that changed
  - items no longer in the shop
  - new heroes without notes (14/10/2026)
- **Automatic test runs on GitHub** (`.github/workflows/ci.yml`). Every push and pull request runs:
  - the TypeScript check and all tests, using game constants from a pinned `dotaconstants` package so no OpenDota calls are made
  - a sample guide build, uploaded as a downloadable preview
  - a check that `CHANGELOG.md` was updated when code or data changed (14/10/2026)
- **Preview page for all guides** (`output/preview/index.html`), written by every update, install, dry run or build. (14/10/2026)
  - Lists each guide with what the run did (updated, new, unchanged, would update), whether it's published, overview size against Steam's limit and its longest tooltip.
  - Flags any guide that had sections left out to fit, with filters and search.
  - Each guide links to its in‑game‑style preview.
  - `Update-Guides.bat` and `Preview-Guide-Changes.bat` open it when they finish.
  - `npm run preview` with no file previews your whole Steam guides folder.
- **Changelog** (this file). AGENTS.md now requires every change to be recorded here. (14/10/2026)
- **Role item groups** for each position, e.g. "Offlane Items — Laning" and "Offlane Items — Mid Game" (`src/role-items.ts`). (14/10/2026)
  - Items come from the hero's own stats when there are enough games: an item shows only if that hero's players buy it in 2%+ of games.
  - With thin stats, items are matched by primary attribute and melee/ranged.
  - Build‑defining items (Battle Fury, Midas, Radiance, Echo Sabre, Blink…) are never guessed.
- **Late Game — Situational** and **Super Late & Turbo — Situational** item groups. (14/10/2026)
- **Guide size limits** (`src/limits.ts`). (14/10/2026)
  - Overview kept under Steam's 8,000‑byte Workshop description limit by leaving out the lowest‑priority sections; the update says which.
  - Title checked against the 128‑byte limit.
  - Optional `--max-tooltip N` cap.
- **HTML guide preview**: `npm run preview -- <file.build>`, laid out like the in‑game guide with every tooltip and size checks. (14/10/2026)
- **Sample guide**: `npm run sample-guide` builds a sample Axe guide (marked SAMPLE DATA) and its preview. (14/10/2026)
- **MATCHUPS** section in every overview: top 5 heroes each hero is strong and weak against, and which skill answers which. Based on what the skills do, not win rates. (14/10/2026)
- **Skill counters for all 127 heroes.** (14/10/2026)
  - New "channeled spell" tag, answered by stuns, silences and hex.
  - New answers: making attacks miss or weaker, damage reduction, area damage.
  - Scepter/Shard‑only counters marked.
- **COUNTERED BY on every item, neutral trinket and enhancement**, worked out from the item's own game values (`src/item-effects.ts`). (14/10/2026)
- **COUNTERS and COUNTERED BY on skill tooltips**, and COUNTERED BY on item tooltips. (14/10/2026)
- **AGENTS.md** (and CLAUDE.md, which imports it): context for AI agents working on the repo. (14/10/2026)
- **Core stats and install pipeline** (14/10/2026):
  - Stats from STRATZ and OpenDota.
  - In‑place guide updates that keep Workshop IDs.
  - One‑click `Update-Guides.bat` / `Preview-Guide-Changes.bat`.
  - Patch watch, talents sync, neutral tiers and enhancements, Lone Druid Spirit Bear items.
  - Beginner notes for every hero and position.
  - Recent changes from Valve's patch notes.

### Changed
- **Lone Druid's items are grouped by time and by who carries them.** Each phase now has a "Spirit Bear — Early / Mid / Late Game" group followed by a "Lone Druid — …" group, so the guide shows what to buy for the bear and for Lone Druid, and when. Parts of the bear's items (Maelstrom on the way to its Mjollnir) are listed with the bear. Bear items with no purchase time are in "Spirit Bear — Situational (any time)". (17/10/2026)
- **MATCHUPS now use real win rates.** The overview lists the heroes this hero does best and worst against in Divine/Immortal games (from STRATZ, at least 100 games each), with the win rate and, where a skill explains it, the reason (e.g. "Riki: 56% WR in 412 matches; your Lightning Bolt answers their Cloak and Dagger"). Without that data it falls back to the skill-based list. (17/10/2026)
- **Skill orders for every standard hero.** 364 of 635 hero/positions had no skill order (too few analysed OpenDota games), so those guides gave no level-up highlights in game. Skill orders now come from STRATZ: the level each skill is usually first taken and the level it's usually maxed, across thousands of games. Only heroes with unusual skill layouts (e.g. Invoker) use OpenDota's order. (16/10/2026)
- **Starting items from STRATZ** when OpenDota has fewer than 50 analysed games: items bought at the start in 40%+ of STRATZ's games, instead of the single most common kit among a handful of games. (16/10/2026)
- **Wards go together in role groups:** a group that shows Observer Wards also shows Sentry Wards (and the other way round), even if one is in the starting items. (16/10/2026)
- **Item data now comes almost entirely from STRATZ.** STRATZ's purchase list was returning only its ~16 most bought items per hero; it now returns every item bought (about 90 for Axe), so OpenDota only fills the rare gaps and checks the pick-rate scale. (16/10/2026)
- A stats pull stops asking STRATZ after its first 10 requests all fail, instead of spending about 20 minutes on requests that won't work. (15/10/2026)
- The trial trigger that ran the daily cloud build from the development branch is removed; it now runs on its schedule from `master` (and by hand from the Actions tab). (15/10/2026)
- Guides now skip counter tags and ability counters for abilities the hero no longer has, so counters and matchups never name a removed ability. The notes check lists what was skipped. (14/10/2026)
- README updated for role items, counters, matchups, size limits, preview and the changelog. (14/10/2026)
- Small flat bonuses (under 5 armor, 5 health regen or 60 movement speed) no longer get COUNTERED BY lines. (14/10/2026)
- Late Game — Situational uses a lower pick‑rate bar (8%) than earlier phases, since fewer games reach the late game. (14/10/2026)

### Fixed
- **Talent levels with no pick data are no longer left out.** STRATZ currently has no level-25 talent data for Invoker and no talent data for Kez or Largo. The overview now lists that level's two options and says there's no pick data yet. (17/10/2026)
- **Placeholder text like "%AbilityHealthCost%" in tooltips** (206 of 266 guides). Skill descriptions, Aghanim's Scepter and Shard upgrades, and items such as Soul Ring, Consecrated Wraps, Forager's Kit and Dandelion Amulet now show the game's numbers. Numbers the game files don't have are left out rather than shown as a placeholder. (17/10/2026)
- **"Cooldown: undefineds"** on skills with no cooldown (Phantom Lancer's Juxtapose, Timbersaw's Reactive Armor). (17/10/2026)
- **Missing talent levels** (Phantom Lancer, Kez, Winter Wyvern, Largo and others): when STRATZ's talent list misses a level, it's filled from STRATZ's skill data or OpenDota. (17/10/2026)
- **Skill orders naming a sub-skill** (Shadow Fiend's second and third Shadowraze, Phoenix's Launch Fire Spirit, Io's Break Tether) now name the skill you actually level. (17/10/2026)
- **STRATZ skill orders for heroes that skip a basic skill until level 10** (for example Enigma's Midnight Pulse, Bane's Enfeeble, Death Prophet's Silence, Gyrocopter's Flak Cannon). That skill was taken for a second ultimate, so these heroes fell back to OpenDota's smaller sample. (17/10/2026)
- **Skill orders now come from STRATZ for most heroes.** STRATZ sends a placeholder entry with its skill data that the tool took for a second ultimate, so many heroes (Juggernaut, Spectre, Tidehunter and others) fell back to OpenDota's much smaller sample. It's now ignored. (17/10/2026)
- **Skill orders and skill tooltips on rarely played positions** (for example Abaddon Offlane). With few games a normal skill could look "rarely learned", so no order was made and the guide had no skill tooltips. The order is now found from fewer games; if there's still none, the guide uses the hero's most played other position's order and says so, and every skill gets its tooltip either way. (17/10/2026)
- **A busy STRATZ dropped a hero's stats for the day.** Requests that STRATZ answers with "temporarily unavailable" or a server error are now retried twice (after 10 and 30 seconds). (17/10/2026)
- **Guides listed an item's own parts as options**, e.g. Magic Stick as situational when Magic Wand is already core. A part of a core item is no longer listed again in the Situational or role groups. (16/10/2026)
- **Neutral Tier 5 showed only enhancements, no item.** Few games reach the 60:00 tier, so there was never pick data for its items, and a tier without data listed no items at all. A tier with no item data now lists its items too (marked as options without data; the game offers a random few of them). (16/10/2026)
- **Guides said boots are "usually skipped"** (e.g. Abaddon) when there was simply no boots data: STRATZ keeps boots in a separate list the tool didn't read, and OpenDota often had too few analysed games. Boots now come from STRATZ's boots list, and a guide with no boots data at all says "Boots (no data yet)" instead. (16/10/2026)
- **Instructions said to click "Publish All" in Dota**, which doesn't exist: Dota publishes guides one at a time. The tool and README now say to fully restart Steam after an update (Steam keeps its own copy of the guides until it restarts), then publish from Dota. (16/10/2026)
- **`git pull` failed with "Your local changes to knowledge/game/talents.json would be overwritten"**: every update rewrote the game data files just to change their date. They're now only rewritten when their content changes. (16/10/2026)
- **`--force-update` skipped guides whose text hadn't changed**; it now rewrites every guide. (16/10/2026)
- **Guides disappeared from Dota after an update.** The MATCHUPS section had a line with quote marks in it, written as `\"`, which Dota's guide reader doesn't understand: it cut the guide short and Dota hid it. Guide text now never contains double quotes or backslashes (they become ' and /). (16/10/2026)
- **Talent names with a doubled minus sign**, e.g. "--20% Arc Lightning Mana Cost / Cooldown" (Zeus) and 168 others, now show one sign. (16/10/2026)
- Every update rewrote `knowledge/game/notes-baseline.json` just to change its date, leaving a local change that could block `git pull`. It's now only rewritten when a hero's ability names change. (16/10/2026)
- The update no longer ends with a Node "DeprecationWarning" about shell arguments: it runs its steps directly instead of through a command shell, which also passes folder paths with spaces safely. (16/10/2026)
- **Update-Guides-From-Cloud.bat said "The cloud build has no stats yet"** although the daily build had run: the stats file (now over 2 MB with STRATZ data) was larger than the tool would read in one go. (16/10/2026)
- **"Could not auto-detect the Steam guides folder"**: the tool now finds Steam wherever it's installed (from Windows' own record of the install), and with several Steam accounts on the PC it uses the one that last signed in. If it still can't tell, it lists the possible folders; `--guides-dir` works on the .bat files too and is remembered for later runs. (16/10/2026)
- **The update looked stuck after a Dota patch** while it re-downloaded every hero's ability text from dota2.com with no output. It now shows progress, keeps a hero's previous text if its download fails, and stops (keeping the old copy) if dota2.com doesn't answer five times in a row. (16/10/2026)
- **STRATZ stats were never used:** the query asked for item purchase times in a shape STRATZ doesn't have, so every STRATZ request was rejected and guides fell back to OpenDota's few games. Second copies of an item (e.g. two Gauntlets of Strength) no longer count a game twice. (15/10/2026)
- **Items missing with STRATZ data:** STRATZ's purchase list leaves out some items (Phase Boots, for example), and its purchase counts run higher than its game count. Items it lacks now come from OpenDota, and its pick rates are checked against OpenDota's so none shows over 100%. Game counts, win rates, starting items, talents and item timings still come from STRATZ. (15/10/2026)
- If a download failed outright (e.g. network refused), the error message could include the STRATZ token. Errors now show only the address and curl's own message. (15/10/2026)
- Item tooltip numbers that were out of date because they came from OpenDota's copy (14/10/2026):
  - Shiva's Guard's Arctic Blast deals 225 damage (was shown as 260) and its aura slows attack speed by 40 (was 45).
  - Enhancement values, e.g. Crude, now match 7.41f.
  - Stat numbers now come from the game files for every item.
- Penalty stats on enhancements read "- -9% Intelligence"; they now read "-9% Intelligence". Stats that are zero are left out. (14/10/2026)
- `npm run sample-guide` and `npm run preview` did nothing on Windows (the "run directly" check never matched Windows paths). (14/10/2026)
- Counter and "buy it when" text corrected against 7.41f item descriptions (14/10/2026):
  - Shiva's Guard has no healing reduction.
  - Monkey King Bar pierces evasion on most attacks, not all.
  - Solar Crest no longer makes enemy attacks miss.
  - Glimmer Cape gives a magic‑damage barrier, not magic resistance.
  - Battle Fury cleave is melee‑only.
  - Bloodthorn no longer guarantees crits.
  - Hood of Defiance is no longer in the shop.
- Duplicate Workshop guides: installing no longer copies files over published guides, so "Publish All" updates the existing guides. (14/10/2026)

### Removed
- Dota2ProTracker as a data source (its terms forbid automated access). (14/10/2026)
