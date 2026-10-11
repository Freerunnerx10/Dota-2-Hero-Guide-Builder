<p align="center">
  <img src="resources/Dota 2 - Hero Guild Builder.jpg" alt="Dota 2 Guide Builder Logo" width="140" />
</p>

<h1 align="center">Dota 2 Guide Builder</h1>

<p align="center">
  Build and manage Dota 2 hero guides with automated data from Pro Tracker and Liquipedia.
</p>

<p align="center">
  <a href="https://github.com/youruser/Dota-2-Guide-Builder/releases/latest"><img src="https://img.shields.io/github/v/release/youruser/Dota-2-Guide-Builder?style=flat-square&label=latest%20release" alt="Latest Release" /></a>
  <a href="https://github.com/youruser/Dota-2-Guide-Builder/releases"><img src="https://img.shields.io/github/downloads/youruser/Dota-2-Guide-Builder/total?style=flat-square" alt="Total Downloads" /></a>
  <a href="https://github.com/youruser/Dota-2-Guide-Builder/stargazers"><img src="https://img.shields.io/github/stars/youruser/Dota-2-Guide-Builder?style=flat-square" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS-111827?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/runtime-Node.js-111827?style=flat-square" alt="Runtime Node.js" />
</p>

<p align="center">
  <a href="#features">Features</a> · <a href="#installation">Installation</a> · <a href="#usage">Usage</a> · <a href="#notes">Notes</a>
</p>

---

## Overview

Dota 2 Guide Builder is a tool for creating, editing, and exporting in‑game guide files (.build) for Dota 2 heroes. It pulls the latest ability, item, and talent data from Dota 2 Pro Tracker and allows manual enrichment from Liquipedia, then outputs Valve KeyValues files ready for the Steam workshop.

## Tech Stack

- **Node.js** (v18+) with TypeScript
- **Inquirer** for CLI prompts (or optionally a React/Electron UI)
- **fs-extra** for file system operations
- **axios** for HTTP requests to Pro Tracker API
- **Prettier** & **ESLint** for code quality
- **Vitest** for testing

## Features

- Automated fetching of hero data (abilities, talents, facets) from the official Dota 2 API
- Merge with Liquipedia‑sourced notes (item/ability tips) via manual paste or CSV import
- Generate guide files for any hero and any role (Core, Support, OffLane)
- Templated item builds with categories: Starting, Early/Mid/Late Game, Situational, Super Late & Turbo, Top Neutral Items
- Ability order and talent recommendations based on Pro Tracker win‑rate statistics
- Tooltips for items and abilities pulled from the game’s schema
- CLI‑driven workflow with interactive prompts; optional GUI mode
- Export to Steam‑compatible .build files with proper IDs and timestamps
- Validation against the latest game patch

## Installation

1. Clone or download this repository.
2. Ensure [Node.js](https://nodejs.org) (v18+) is installed.
3. Install dependencies:
   `ash
   npm install
   `
4. (Optional) Copy .env.example to .env and fill in any API keys if required.
5. Run the builder:
   `ash
   npm start
   `
6. Follow the prompts to select a hero, role, and output location.

## Build for Production

If you prefer a bundled executable:

`ash
npm run package
`

This creates a platform‑specific binary via pkg or electron-builder.

## Usage

1. Launch the tool (
pm start).
2. Choose a hero from the list.
3. Select the role you want to build a guide for (Core, Support, OffLane).
4. Review the fetched data; you can optionally paste Liquipedia notes for items or abilities.
5. Confirm the item build categories and ability order.
6. The tool will write a <hero>_<timestamp>.build file to the output/guides folder.
7. Copy the .build file into your Steam userdata/<id>/570/remote/ directory to see it in‑game.

## Notes

- The tool relies on the public Dota 2 Pro Tracker API; rate limits are respected automatically.
- Liquipedia data must be supplied manually (copy‑paste) due to IP‑based restrictions on scraping.
- Generated guides follow the Valve KeyValues format used by the in‑game guide editor.
- Keep your output/guides folder backed up; timestamps ensure reinstalling overwrites in place.
- For contribution guidelines, see CONTRIBUTING.md.




