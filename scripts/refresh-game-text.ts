// After a game update: fetch fresh item and ability descriptions (OpenDota constants), instead of waiting for the
// week-long cache to expire. A source that fails keeps its previous copy, so the update can carry on.
// The hero ability text (dota2.com feed) is refreshed separately by `sync-hero-feed --force`.
import { getJson } from "../src/http.js";

const OD = "https://api.opendota.com/api/constants";
let failed = 0;
for (const name of ["heroes", "item_ids", "ability_ids", "abilities", "items", "patch"]) {
  try {
    await getJson(`${OD}/${name}`, `od_${name}`, { ttlMs: 0, delayMs: 1100 });
  } catch (e) {
    failed++;
    console.warn(`  could not refresh ${name} (${String(e instanceof Error ? e.message : e).split("\n").map((l) => l.trim()).filter(Boolean).pop()}); keeping the previous copy`);
  }
}
console.log(failed ? `Item and ability descriptions: ${6 - failed} of 6 refreshed.` : "Item and ability descriptions refreshed.");
