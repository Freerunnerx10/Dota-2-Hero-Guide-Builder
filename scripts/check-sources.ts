// Checks the stats sources before a big pull: the STRATZ token and query fields, and what OpenDota returns.
import { getJson } from "../src/http.js";
import { checkSchema, sampleHero } from "../src/stats/stratz.js";

/* eslint-disable @typescript-eslint/no-explicit-any */
/** Prints a result; on GitHub Actions also as an annotation, which shows on the run's page. */
function report(source: string, text: string, ok: boolean) {
  console.log(`${source}: ${text}`);
  if (process.env.GITHUB_ACTIONS) {
    const esc = (s: string) => s.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
    console.log(`::${ok ? "notice" : "warning"} title=${source}::${esc(text)}`);
  }
}

const token = process.env.STRATZ_TOKEN;
if (!token) report("STRATZ", "STRATZ_TOKEN is not set (log in at stratz.com, copy the token from stratz.com/api).", false);
else {
  try {
    const problems = await checkSchema(token);
    if (problems.length) report("STRATZ", `the query in src/stats/stratz.ts needs changing:\n- ${problems.join("\n- ")}`, false);
    else {
      report("STRATZ", "token works and every field used exists (test query for Axe Pos 3 succeeded).", true);
      for (const line of await sampleHero(token)) report("STRATZ sample", line, true);
    }
  } catch (e) {
    report("STRATZ", e instanceof Error ? e.message : String(e), false);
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
  report("OpenDota", `feed OK; ${parsed}/${sample.length} sampled matches parsed (only parsed matches give skill order and neutral picks).`, true);
  // Extra hero data (Axe): farm benchmarks and win rate by game length.
  for (const [label, url] of [
    ["benchmarks", `https://api.opendota.com/api/benchmarks?hero_id=2${key}`],
    ["durations", `https://api.opendota.com/api/heroes/2/durations${key ? `?${key.slice(1)}` : ""}`],
  ] as const) {
    try {
      const j = await getJson(url, `check_${label}_${Date.now()}`, { ttlMs: 0, delayMs: 1100 });
      report(`OpenDota ${label}`, JSON.stringify(j).slice(0, 2500), true);
    } catch (e) {
      report(`OpenDota ${label}`, (e instanceof Error ? e.message : String(e)).replace(/api_key=[^&\s]+/g, "api_key=***"), false);
    }
  }
} catch (e) {
  report("OpenDota", e instanceof Error ? e.message : String(e), false);
}
