<p align="center">
  <img src="resources/Dota 2 - Hero Guild Builder.jpg" alt="Dota 2 Hero Guide Builder logo" width="140" />
</p>

<h1 align="center">Dota 2 Hero Guide Builder</h1>

<p align="center">
  Keeps your Dota 2 in‑game hero guides up to date with what high‑rank players build, every day.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/game-Dota%202-b8321e?style=flat-square" alt="Game: Dota 2" />
  <img src="https://img.shields.io/badge/makes-in--game%20hero%20guides-111827?style=flat-square" alt="Makes in-game hero guides" />
  <img src="https://img.shields.io/badge/stats-STRATZ%20%C2%B7%20OpenDota-111827?style=flat-square" alt="Stats: STRATZ and OpenDota" />
  <a href="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/actions/workflows/daily-build.yml"><img src="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/actions/workflows/daily-build.yml/badge.svg" alt="Daily guide build" /></a>
  <a href="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/actions/workflows/ci.yml"><img src="https://github.com/Freerunnerx10/Dota-2-Hero-Guide-Builder/actions/workflows/ci.yml/badge.svg" alt="Tests" /></a>
  <img src="https://img.shields.io/badge/platform-Windows-111827?style=flat-square" alt="Platform: Windows" />
</p>

<p align="center">
  <a href="#what-it-does">What it does</a> · <a href="#setup">Setup</a> · <a href="#update-your-guides">Update your guides</a> · <a href="#publish">Publish</a> · <a href="#notes">Notes</a> · <a href="CHANGELOG.md">Changelog</a>
</p>

---

## What it does

- Builds a beginner‑friendly guide for every hero and position: items in the order you need them, skill and talent order, neutral items, counters, matchups and patch changes.
- Uses Divine/Immortal stats from STRATZ and OpenDota, and item and skill text from the game files.
- Updates the guides in your Steam folder in place, so publishing updates your existing Workshop guides instead of making new ones.
- Runs on GitHub every day, so your PC only has to install the result.

## Setup

1. Install [Node.js](https://nodejs.org) (v18.17+) and [Git](https://git-scm.com).
2. Clone this repository and run `npm install` in it.
3. On GitHub, add your [STRATZ token](https://stratz.com/api) as a repository secret named `STRATZ_TOKEN` (Settings > Secrets and variables > Actions). It expires on **[date removed]**.
4. Optional: get an email when the daily build fails (profile picture > Settings > Notifications > Actions > Email, only failed workflows).

## Update your guides

Close Dota 2, then double‑click **Update-Guides-From-Cloud.bat**. It:

1. gets the latest version of the tool,
2. uses today's stats and game data from the daily build,
3. updates every guide you have and adds guides for new heroes and positions,
4. opens a page showing what changed, with any **Guides to delete** at the top.

Then **fully restart Steam** (exit it from the tray icon). Steam only reads changed guides when it starts.

## Publish

Dota publishes one guide at a time, so **Publish-Guides.bat** clicks through them for you:

1. Run Dota 2 in **Borderless Window** or **Windowed** mode, open **Guides > My Guides**, untick **Prioritize Recent Guides** and click the first guide.
2. Double‑click **Publish-Guides.bat** and don't touch the mouse. **Move the mouse to the top‑left corner to stop it.**

## Skip a hero or position

Add it to `local.config.json`:

```json
{ "skipHeroes": ["meepo", "antimage:2"] }
```

Skipped guides stop being updated and appear under **Guides to delete**.

## Notes

- **Never copy guide files into the Steam folder by hand.** That breaks the Workshop link and the next publish makes a duplicate. The update keeps the link.
- **Edits made in Dota's guide editor are replaced** by the next update.
- **The tool never deletes guides.** Delete them in Dota (Guides > My Guides > DELETE), and on the Workshop if they were published.
- **Guides only change when the advice does.** Small day‑to‑day shifts in the stats are ignored.
- **After a patch**, the daily build lists hand‑written notes that need checking.
- **Backups** of every changed guide go to `backups/`.
- Agents working on the code: read [AGENTS.md](AGENTS.md).
