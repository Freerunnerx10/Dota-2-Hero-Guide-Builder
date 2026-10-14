// Checks the stats sources before a big pull: the STRATZ token and query fields, and what OpenDota returns.
import { getJson } from "../src/http.js";
import { checkSchema } from "../src/stats/stratz.js";

/* eslint-disable @typescript-eslint/no-explicit-any */
const token = process.env.STRATZ_TOKEN;
if (!token) console.log("STRATZ: STRATZ_TOKEN is not set (log in at stratz.com, copy the token from stratz.com/api).");
else {
  try {
    const problems = await checkSchema(token);
    console.log(problems.length ? `STRATZ: the query in src/stats/stratz.ts needs changing:\n- ${problems.join("\n- ")}` : "STRATZ: token works and every field used exists (test query for Axe Pos 3 succeeded).");
  } catch (e) {
    console.log(`STRATZ: ${e instanceof Error ? e.message : e}`);
  }
}

const key = process.env.OPENDOTA_API_KEY ? `&api_key=${process.env.OPENDOTA_API_KEY}` : "";
try {
  const rows: any[] = await getJson(`https://api.opendota.com/api/publicMatches?min_rank=75${key}`, `check_public_${Date.now()}`, { ttlMs: 0, delayMs: 1100 });
  console.log(`OpenDota: public match feed OK (${rows.length} matches, newest ${new Date(rows[0]?.start_time * 1000).toISOString()}).`);
  let parsed = 0;
  const sample = rows.slice(0, 5);
  for (const r of sample) {
    const m: any = await getJson(`https://api.opendota.com/api/matches/${r.match_id}${key ? `?${key.slice(1)}` : ""}`, `od_match_${r.match_id}`, { ttlMs: 30 * 86400000, delayMs: 1100 });
    const p = m.players?.[0] ?? {};
    if (m.version != null) parsed++;
    console.log(`  match ${r.match_id}: parsed ${m.version != null}, purchase_log ${Array.isArray(p.purchase_log)}, skill points ${Array.isArray(p.ability_upgrades_arr)}, neutral history ${Array.isArray(p.neutral_item_history)}, lane_role ${p.lane_role ?? "-"}`);
  }
  console.log(`OpenDota: ${parsed}/${sample.length} sampled matches parsed (only parsed matches give skill order and neutral picks).`);
} catch (e) {
  console.log(`OpenDota: ${e instanceof Error ? e.message : e}`);
}
