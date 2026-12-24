<p align="center">
  <img src="resources/Dota 2 - Hero Guild Builder.jpg" alt="Dota 2 Guide Builder Logo" width="140" />
</p>

<h1 align="center">Dota 2 Guide Builder</h1>

<p align="center">
  Build and keep Dota 2 hero guides up to date with automated data from STRATZ, OpenDota and the game files.
</p>

<p align="center">
  <a href="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/releases/latest"><img src="https://img.shields.io/github/v/release/Freerunnerx10/Dota-2-Hero-Guide-Builder?style=flat-square&label=latest%20release" alt="Latest Release" /></a>
  <a href="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/releases"><img src="https://img.shields.io/github/downloads/Freerunnerx10/Dota-2-Hero-Guide-Builder/total?style=flat-square" alt="Total Downloads" /></a>
  <a href="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/stargazers"><img src="https://img.shields.io/github/stars/Freerunnerx10/Dota-2-Hero-Guide-Builder?style=flat-square" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-111827?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/runtime-Node.js-111827?style=flat-square" alt="Runtime Node.js" />
</p>

<p align="center">
  <a href="#features">Features</a> · <a href="#installation">Installation</a> · <a href="#usage">Usage</a> · <a href="#notes">Notes</a> · <a href="CHANGELOG.md">Changelog</a>
</p>

---

## Overview

Dota 2 Guide Builder creates and updates in‑game hero guide files (.build) for Dota 2. It pulls high‑rank build statistics (items, skill order, talents, neutral items) from STRATZ and OpenDota, combines them with the current game data and hand‑written beginner notes, and updates the guides in your Steam guides folder **in place**, so publishing a guide from Dota updates the same Workshop guide your subscribers already have instead of creating a new one.

## Tech Stack

- **Node.js** (v18.17+) with TypeScript, run through **tsx**
- **curl** for HTTP requests (cached under `~/.cache/dota-meta-guides`)
- **STRATZ** GraphQL API and **OpenDota** API for match statistics
- **dotabuff/d2vpkr** mirror of the game files for items, neutral items, talents, ids and patch notes
- **node:test** for tests

## Features

- Hero build statistics from STRATZ (items, talents, win rates by rank bracket and position) and OpenDota (skill order, neutral trinkets and enhancements, starting items, Spirit Bear items)
- Updates guides in place: keeps each guide's Workshop ID, bumps its revision, and leaves guides alone when only the date would change
- Generate guides for any hero and position (Carry, Mid, Offlane, Soft Support, Hard Support), or just the ones you already have
- Item categories in the order you need them: Starting (one opening that fits the 600 starting gold, plus an Alternative Start when players split between two), Losing Lane and the role's laning items side by side, then Early / Mid / Late Game with a Situational group for each (and the role's mid game items), Super Late & Turbo (plus Situational, with one Blink upgrade), and three rows per neutral tier: Best (the 4 items players pick most), Other Items (the rest, in order) and Enchantment (best first, with why)
- A BUILD PLAN in each guide's overview: the core items in order, roughly when they're bought, and why
- Role item groups for each position (e.g. "Offlane Items — Laning" and "— Mid Game"): picked from the hero's own stats, or by primary attribute and melee/ranged when data is thin; build‑defining items like Battle Fury or Midas only appear when players of that hero really buy them
- Lone Druid: items that usually end up on the Spirit Bear get their own categories and tooltips, plus a Spirit Bear section in the overview
- Invoker: the orb build (e.g. Quas‑Exort), how to invoke, and the spells that suit the build with their orb recipes
- Neutral enhancements limited to the ones each hero can actually be offered, with the values at each tier; when there's no pick data for a tier, the guide lists the hero's options for it
- Item descriptions and numbers taken from the game's own files, so they match the current patch
- Beginner notes: what each position does, how to play each hero, and which items enemies may buy against them
- Counters everywhere:
  - every skill tooltip says what it counters and what counters it (items and hero abilities)
  - every item, neutral trinket and enhancement tooltip has a COUNTERED BY section, worked out from the item's own game values
- Matchups in every overview: the heroes each hero is strong and weak against, and which skill answers which (based on what the skills do, not win rates)
- Recent changes for each hero from Valve's own patch notes, and a report of what changed after each game update
- Stays within Steam's limits: the overview (published as the Workshop description) is kept under 8,000 bytes by leaving out the lowest‑priority sections
- HTML preview of any guide, laid out like the in‑game guide with every tooltip, plus a sample Axe guide to try it without a stats pull
- One double‑click update on Windows (`Update-Guides.bat`)

## Installation

1. Clone or download this repository.
2. Ensure [Node.js](https://nodejs.org) (v18.17+) is installed.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Get a free STRATZ token: log in at [stratz.com](https://stratz.com), open [stratz.com/api](https://stratz.com/api) and copy your token. Save it as a user environment variable named `STRATZ_TOKEN` (optional: `OPENDOTA_API_KEY`). STRATZ tokens last one year: the current one expires on **[date removed]**. Before then, make a new token at stratz.com/api and update it both here and in the GitHub secret below.
5. Check the data sources:
   ```bash
   npm run check-sources
   ```

## One-Click Update

Close Dota 2, then double‑click **Update-Guides.bat** (or run `npm run update`). The .bat files first get the latest version of the tool (`git pull`; the tool's own generated files are reset so they can't block it, and it stops with a list if your own changes clash). Then it:

1. refreshes the game data (items, neutral tiers, talents, ids, patch notes). After a game update it also refreshes all hero ability text and item descriptions straight away,
2. reports what changed in the game since the last run,
3. checks the hand‑written notes and counters against the game and lists anything a patch made out of date (guides skip counters for abilities that no longer exist),
4. pulls fresh stats for every guide in your Steam guides folder,
5. rewrites the guides whose content changed, in place: each keeps its Workshop ID, so publishing it updates the same Workshop guide. Edits made in Dota's guide editor are replaced, so make lasting changes in the tool's notes instead.

When it finishes, the preview page opens in your browser so you can check the guides. A red **Guides to delete** box at the top lists any installed guide you should remove, with the reason: a duplicate copy, a guide on your skip list, or a position the hero is now rarely played in (under 5% of its games). The tool never deletes guides itself: delete them in Dota 2 (Guides > My Guides > DELETE), and on the Workshop too if they were published. Then **fully restart Steam** (exit it from the tray icon, not just Dota): Steam keeps its own copy of your guides and only reads the folder again when it starts. Open Dota 2 > Guides, check the guides, and publish the ones you want on the Workshop. Dota publishes guides one at a time; there is no "publish all", so **Publish-Guides.bat** clicks through them for you (see below). `Preview-Guide-Changes.bat` shows what would change without writing anything.

### Publishing many guides

**Publish-Guides.bat** clicks PUBLISH in Dota, waits for the upload, selects the next guide in the list and repeats, until the end of the list. It finds the Dota 2 window and the buttons by itself; there's nothing to set up.
1. Run Dota 2 in **Borderless Window** or **Windowed** mode, open **Guides > My Guides**, untick "Prioritize Recent Guides" and click the first guide to publish.
2. Double-click **Publish-Guides.bat** and leave the mouse and keyboard alone. **To stop it, move the mouse to the top-left corner of the screen.**

Options (run from PowerShell): `.\Publish-Guides.bat -Count 3` publishes 3 guides, `-DryRun` walks the list without publishing. It stops and says why if a guide doesn't start publishing or an upload takes over 3 minutes.

## Daily Cloud Build

Once a day GitHub pulls fresh stats and builds every guide, then writes a summary of what changed: open the latest **Daily guide build** run on the Actions tab (works on a phone). To install those guides, close Dota 2 on your PC and double‑click **Update-Guides-From-Cloud.bat** (or run `npm run update -- --cloud`), fully restart Steam, then publish from Dota. It uses the cloud build's stats and its game data (hero skill text, items, talents), so your guides match the cloud build. It also adds guides for new heroes and new positions every time (the same as `--add-new-positions`).

Setup (once): add your STRATZ token as a repository secret named `STRATZ_TOKEN` (Settings > Secrets and variables > Actions). Replace it when the token expires (current token: [date removed]; the first token, if it's still the secret, expires [date removed]). An expired token shows as "no STRATZ data" in the daily summary. The daily schedule starts once the workflow is on the default branch; **Run workflow** on the Actions tab starts one by hand.

**Safety checks and email alerts:** the build stops before publishing anything if the game data or the finished guides look wrong (for example a game file changed layout and no neutral items were read, most guides lack a skill order, or most STRATZ requests failed). The run then shows as failed with the reason, and the last good guides stay in place for Update-Guides-From-Cloud.bat. To get an email when that happens: on GitHub, open your profile picture > **Settings** > **Notifications**, and under **System** > **Actions** tick **Email** and **Only notify for failed workflows**. After a new patch the daily summary also lists **Notes to review**: hand-written notes about things the patch changed. Once they've been checked, set the patch in `knowledge/notes-reviewed.json` and the list goes away.

## Usage

1. Launch the tool (`npm start -- <hero> [options]`, or `npm start -- --help` for all options).
2. Choose heroes by name (`npm start -- axe lina`), all heroes (`--all-heroes`), or the guides you already have (`--installed`).
3. Pick positions with `--positions 1,3` (default: every position the hero is really played in).
4. Add `--install` to update the guides in your Steam guides folder in place; add `--dry-run` to only show what would change.
5. Use `--no-pull` to rebuild from the last pulled stats (`knowledge/stats/latest.json`) without contacting STRATZ or OpenDota.
6. The tool writes `<hero>_<id>.build` files to the `output/guides` folder, and with `--install` updates `Steam/userdata/<id>/570/remote/guides/`. It finds Steam wherever it's installed and, with several Steam accounts, picks the one that last signed in. If it can't tell, it lists the folders: pass the right one once with `--guides-dir "<folder>"` (also works on the .bat files, e.g. `Update-Guides.bat --guides-dir "D:\Steam\userdata\123\570\remote\guides"`) and it's remembered in `local.config.json`.
7. Every run writes a preview page, `output/preview/index.html`, listing every guide with what changed and its size; click a guide to see it as it looks in game. The `.bat` launchers open it when they finish. `npm run preview` previews your whole Steam guides folder, `npm run preview -- <file.build>` a single guide, and `npm run sample-guide` builds a sample Axe guide (marked SAMPLE DATA) in `output/sample/`.
8. If long tooltips turn out to be cut off in game, add `--max-tooltip 1000` (or another length) to drop the last sections of long tooltips, counters first.
9. The update also checks your heroes' other positions, and heroes you have no guides for yet (such as a newly released hero), and lists any now played often enough to deserve a guide; add `--add-new-positions` (e.g. `Update-Guides.bat --add-new-positions`) to build them. To keep a hero or one position out, list it in `local.config.json`, e.g. `"skipHeroes": ["meepo", "antimage:2"]` (`"Anti-Mage:2"` works too). Skipped guides already installed are no longer updated and show under **Guides to delete**.
10. Guides stay steady between updates: a guide is only rewritten when its advice changes, and items near the 50% core line keep their group until they clearly cross it. Use `--min-change 3` to react to smaller shifts, or `--force-update` to rewrite everything (e.g. after a big patch).
11. Run `npm test` to check the notes, counters, stats and installer.
12. `npm start -- --version` shows the version; `npm run release -- <version>` cuts a release (see [CHANGELOG.md](CHANGELOG.md)).

## Notes

- **Publishing:** Dota stores each guide's Workshop link in the local file. Copying a freshly generated file over it breaks that link and the next publish creates a new guide, so always use `--install` (or the update) rather than copying files. Edit and publish from one PC; Steam Cloud and the Workshop carry the guides to your other PCs.
- **Rate limits:** STRATZ allows 2,000 requests an hour on a free token. OpenDota allows 60 a minute and 3,000 a day without a key (calls above that are charged with a key), so the tool scans the match feed once for all heroes, caches matches, and stops at `--max-requests` (default 1,500). After each pull it asks OpenDota to analyse up to 100 high-rank matches it hasn't analysed yet (`--parse-requests`, 0 turns it off; each counts as 10 requests, and the total is kept under 3,000 a day), favouring long games and heroes with little data, so later pulls have more skill and neutral item data.
- **Sample sizes:** skill orders and neutral picks need matches whose replays OpenDota has parsed. When a pull has too few, the guide keeps that section from the previous pull rather than emptying it.
- **Rank bracket:** STRATZ data uses the Divine/Immortal bracket; OpenDota's match feed filters by average match rank, down to Divine 5.
- **Dota2ProTracker** is no longer used: its terms of service forbid automated access and reuse of its data.
- Notes and counter tags are written for patch 7.41f; `npm test` flags any that name an ability a hero no longer has.
- **Counters and matchups** only use what the 7.41f ability and item text says. A skill that needs Aghanim's Scepter or Shard says so. Matchups rank heroes by how their skills answer each other; they are not win rates.
- **Role items** are common picks for each position, listed in `src/role-items.ts` and easy to edit. With enough stats a role item only shows when that hero's players buy it in at least 2% of games.
- **Daily updates:** each run uses the last 8 days of games, so the guides follow the meta gradually. Pick and win rates that move less than 5 points don't count as a change, so only guides whose advice really changed are rewritten (and need publishing again). The "Guide and data updated" date shows when a guide last changed.
- **Size limits:** Dota publishes the guide overview as the Workshop description, which Steam caps at 8,000 bytes (titles at 128). If an overview would be longer, the update leaves out the lowest‑priority sections (recent changes first) and says which. No limit is documented for tooltips.
- **Tests** run automatically on GitHub for every push and pull request. They also check that [CHANGELOG.md](CHANGELOG.md) lists every change.
- Keep your `output/guides` folder backed up; backups of every guide changed in your Steam folder go to `backups/`.
