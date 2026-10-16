import { existsSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { getJson, getText } from "../src/http.js";
import { writeIfChanged } from "../src/files.js";

// Official hero data from dota2.com (the same feed the hero pages use): current abilities with resolved numbers,
// notes, Shard/Scepter text and talents for every hero, including new ones. Output: knowledge/game/heroes.json.
const FEED = "https://www.dota2.com/datafeed/herodata?language=english&hero_id=";
/** --force: ignore cached copies (used by the update after a game update). */
const FORCE = process.argv.includes("--force");
const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };

const od = await getJson<Record<string, { id: number; name: string; localized_name: string }>>("https://api.opendota.com/api/constants/heroes", "od_heroes", {
  ttlMs: FORCE ? 0 : 7 * 24 * 3600 * 1000,
  delayMs: 0,
});

/* eslint-disable @typescript-eslint/no-explicit-any */
const fmt = (v: number) => (Number.isInteger(v) ? String(v) : String(+v.toFixed(2)));
const valuesOf = (sv: any, pref?: "shard" | "scepter"): string => {
  const pick = pref === "shard" ? sv.values_shard : pref === "scepter" ? sv.values_scepter : undefined;
  const vals: number[] = pick?.length ? pick : sv.values_float?.length ? sv.values_float : sv.values_shard?.length ? sv.values_shard : (sv.values_scepter ?? []);
  const uniq = vals.every((x) => x === vals[0]) ? [vals[0]] : vals;
  return uniq.map(fmt).join(" / ");
};
const resolve = (text: string, specials: any[], pref?: "shard" | "scepter") =>
  (text ?? "")
    .replace(/%([A-Za-z0-9_]+)%/g, (m, k) => {
      const sv = specials.find((s) => s.name === k);
      return sv ? valuesOf(sv, pref) : m;
    })
    .replace(/%%/g, "%")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

const OUT = "knowledge/game/heroes.json";
const previous: Record<string, unknown> = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")).heroes ?? {} : {};
const list = Object.values(od);
console.log(`Downloading ability text for ${list.length} heroes from dota2.com (takes a few minutes)...`);
const heroes: Record<string, unknown> = {};
let unresolved = 0;
let failed = 0;
let inARow = 0;
const GIVE_UP = 5; // this many failures in a row: dota2.com is down or blocking, keep the old copy
for (const [i, h] of list.entries()) {
  if (i && i % 25 === 0) console.log(`  ${i} of ${list.length} heroes...`);
  const key = h.name.replace("npc_dota_hero_", "");
  let data: any;
  try {
    const body = await getText(`${FEED}${h.id}`, `feed_${h.id}`, { ttlMs: FORCE ? 0 : 12 * 3600 * 1000, delayMs: 800, headers }, "json");
    data = JSON.parse(body).result?.data?.heroes?.[0];
  } catch (e) {
    console.log(`  ${h.localized_name}: ${e instanceof Error ? e.message : e}`);
  }
  if (!data) {
    failed++;
    if (previous[key]) heroes[key] = previous[key]; // keep this hero's last good text
    if (++inARow >= GIVE_UP) {
      console.log(`dota2.com didn't answer for ${GIVE_UP} heroes in a row; keeping the previous hero text.`);
      process.exit(1);
    }
    continue;
  }
  inARow = 0;
  const abilities = (data.abilities as any[]).map((a) => {
    const sp = a.special_values ?? [];
    const desc = resolve(a.desc_loc, sp);
    if (/%[A-Za-z0-9_]+%/.test(desc)) unresolved++;
    return {
      name: a.name,
      title: a.name_loc,
      desc,
      notes: (a.notes_loc as string[]).map((n) => resolve(n, sp)).filter(Boolean),
      shard: resolve(a.shard_loc, sp, "shard"),
      scepter: resolve(a.scepter_loc, sp, "scepter"),
      cooldown: (a.cooldowns as number[]).some((x) => x) ? (a.cooldowns as number[]).map(fmt).join(" / ") : "",
      mana: (a.mana_costs as number[]).some((x) => x) ? (a.mana_costs as number[]).map(fmt).join(" / ") : "",
      innate: !!a.ability_is_innate,
      grantedByShard: !!a.ability_is_granted_by_shard,
      grantedByScepter: !!a.ability_is_granted_by_scepter,
    };
  });
  heroes[key] = {
    title: data.name_loc,
    abilities: abilities.filter((a) => a.title),
    talents: (data.talents as any[]).map((t) => t.name),
    facets: (data.facets as any[]).map((f) => ({ title: f.title_loc, desc: f.description_loc })),
  };
}

await mkdir("knowledge/game", { recursive: true });
await writeIfChanged(OUT, JSON.stringify({ fetchedAt: new Date().toISOString(), source: "dota2.com datafeed", heroes }, null, 1));
console.log(`Saved ${Object.keys(heroes).length} heroes${failed ? ` (${failed} kept from the last download)` : ""}. Descriptions with unresolved placeholders: ${unresolved}.`);
