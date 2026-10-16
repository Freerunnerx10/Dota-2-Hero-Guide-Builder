// Checks the hand-written notes, counters and item lists against the current game data, and says what to fix.
// Part of every update (after the game data refresh). Exit code 0 even with problems: guides still build, and
// counter entries for abilities that no longer exist are skipped automatically; notes need fixing by hand.
//   npm run check-notes
import { writeFileSync } from "node:fs";
import { loadHeroFeed } from "../src/hero-feed.js";
import { allProblems, BASELINE_FILE, baselineFrom, checkData, loadBaseline } from "../src/validate.js";

const r = checkData();
const total = allProblems(r).length;
if (!total) {
  console.log("Hand-written notes, counters and item lists all match the current game.");
  // Remember the ability names the notes were checked against, so a later patch that removes one is caught.
  const feed = loadHeroFeed();
  // Rewritten only when the ability names change, so a plain run leaves the committed file (and git pull) alone.
  if (feed && JSON.stringify(baselineFrom(feed)) !== JSON.stringify(loadBaseline()))
    writeFileSync(BASELINE_FILE, JSON.stringify({ checkedAt: new Date().toISOString(), heroes: baselineFrom(feed) }, null, 1) + "\n");
} else {
  console.log(`${total} thing(s) in the hand-written data don't match the current game:`);
  const group = (title: string, lines: string[], hint: string) => {
    if (!lines.length) return;
    console.log(`\n${title} (${lines.length}) — ${hint}`);
    for (const l of lines.slice(0, 25)) console.log(`  - ${l}`);
    if (lines.length > 25) console.log(`  … and ${lines.length - 25} more`);
  };
  group("Hero notes", r.notes, "these notes will still appear in guides; fix them in src/hero-notes.ts");
  group("Counters", r.counters, "skipped in guides until fixed in src/counters.ts");
  group("Item lists", r.items, "items no longer in the game are skipped; fix the lists");
  group("New heroes", r.missing, "guides for them will have no notes or counters yet");
  console.log("\nAsk an agent to fix these (AGENTS.md explains the rules), or edit the files named above.");
}
