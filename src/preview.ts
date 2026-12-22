// HTML previews of guides:
//   previewHtml   — one guide, laid out like the in-game guide viewer, tooltips on hover/tap, size checks
//   writePreviewSite — an index page of many guides (status from the last run, sizes, warnings) plus one page each
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Constants } from "./constants.js";
import { child, nodes, parseOrdered, str } from "./kv-ordered.js";
import { bytes, OVERVIEW_MARGIN_BYTES, TITLE_PREFIX_RESERVE, WORKSHOP_DESCRIPTION_MAX_BYTES, WORKSHOP_TITLE_MAX_BYTES } from "./limits.js";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CDN = "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react";

export function previewHtml(c: Constants, buildText: string, fileName: string): string {
  const root = nodes(child(parseOrdered(buildText), "guidedata"));
  const title = str(child(root, "Title"));
  const overview = str(child(root, "Overview"));
  const items = nodes(child(root, "ItemBuild"));
  const cats = nodes(child(items, "Items"));
  const itemTips = new Map(nodes(child(items, "ItemTooltips")).map((n) => [n.key, str(n.value)]));
  const abilities = nodes(child(root, "AbilityBuild"));
  const order = nodes(child(abilities, "AbilityOrder")).map((n) => ({ level: Number(n.key), name: str(n.value) }));
  const abilityTips = new Map(nodes(child(abilities, "AbilityTooltips")).map((n) => [n.key, str(n.value)]));

  const itemName = (k: string) => c.item(k)?.dname ?? k.replace(/^item_(enhancement_)?/, "").replace(/_/g, " ").replace(/\b\w/g, (x) => x.toUpperCase());
  const abilityName = (k: string) => (k.startsWith("special_bonus") ? c.talent?.(k)?.title ?? k : c.ability(k)?.dname ?? k);
  const catName = (k: string) => (k.startsWith("#DOTA_Item_Build_") ? k.slice(17).replace(/_/g, " ") : k);

  // Size checks against Steam's documented Workshop limits (and the longest tooltips, which have no documented limit).
  const titleBytes = bytes(title) + TITLE_PREFIX_RESERVE;
  const overviewBytes = bytes(overview);
  const allTips = [...[...itemTips].map(([k, v]) => ({ name: itemName(k), len: v.length })), ...[...abilityTips].map(([k, v]) => ({ name: abilityName(k), len: v.length }))].sort((a, b) => b.len - a.len);
  const meter = (label: string, used: number, max: number, note: string) => {
    const pct = Math.min(100, Math.round((used / max) * 100));
    const state = used > max ? "bad" : used > max - OVERVIEW_MARGIN_BYTES ? "warn" : "ok";
    return `<div class="meter ${state}"><div class="mlabel"><span>${label}</span><span>${used.toLocaleString()} / ${max.toLocaleString()} bytes</span></div><div class="bar"><i style="width:${pct}%"></i></div><p>${note}</p></div>`;
  };

  const tipAttr = (t: string | undefined) => (t ? ` data-tip="${esc(t)}" tabindex="0"` : "");
  const catHtml = cats
    .map((cat) => {
      const list = nodes(cat.value).map((n) => str(n.value));
      return `<section class="cat"><h3>${esc(catName(cat.key))}</h3><div class="items">${list
        .map((k) => {
          const short = k.replace(/^item_/, "");
          return `<button class="item"${tipAttr(itemTips.get(k))}><img src="${CDN}/items/${short}.png" alt="" loading="lazy" onerror="this.remove()"><span>${esc(itemName(k))}</span></button>`;
        })
        .join("")}</div></section>`;
    })
    .join("");
  const orderHtml = order
    .sort((a, b) => a.level - b.level)
    .map(({ level, name }) => {
      const talent = name.startsWith("special_bonus");
      const shown = talent && level >= 27 && level <= 30 ? [10, 15, 20, 25][level - 27] : level; // talent tier keys since 7.40
      return `<button class="skill${talent ? " talent" : ""}"${tipAttr(abilityTips.get(name))}><b>${shown}</b>${talent ? "" : `<img src="${CDN}/abilities/${name}.png" alt="" loading="lazy" onerror="this.remove()">`}<span>${esc(abilityName(name))}</span></button>`;
    })
    .join("");
  const skillTipsHtml = [...abilityTips]
    .filter(([k]) => !k.startsWith("special_bonus"))
    .map(([k, v]) => `<details><summary>${esc(abilityName(k))} <small>${v.length} chars</small></summary><pre>${esc(v)}</pre></details>`)
    .join("");

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Guide Preview</title>
<style>
:root{--bg:#14171c;--panel:#1d2128;--line:#2c323c;--text:#e7e9ee;--muted:#9aa3b2;--accent:#c9a45c;--ok:#4f9d69;--warn:#c9a45c;--bad:#c4544b}
@media (prefers-color-scheme: light){:root:not([data-theme="dark"]){--bg:#f4f2ee;--panel:#fff;--line:#ddd8cf;--text:#1d1f23;--muted:#5d6470;--accent:#8a6a24}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1100px;margin:0 auto;padding:20px 16px 60px}
header h1{font-size:22px;margin:0 0 4px}header p{margin:0;color:var(--muted);font-size:13px}
.grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;margin-top:16px}
@media (max-width:820px){.grid{grid-template-columns:1fr}}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px 16px;min-width:0}
.panel>h2{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:0 0 10px}
.overview{white-space:pre-wrap;font-size:13.5px;max-height:none;overflow-wrap:anywhere}
.cat h3{font-size:13px;margin:12px 0 6px;color:var(--muted);font-weight:600}
.items,.skills{display:flex;flex-wrap:wrap;gap:6px}
button{font:inherit;color:inherit;background:transparent;border:1px solid var(--line);border-radius:8px;cursor:help}
button:hover,button:focus{border-color:var(--accent);outline:none}
.item{display:flex;align-items:center;gap:6px;padding:4px 8px 4px 4px;font-size:12.5px}
.item img{width:36px;height:26px;border-radius:4px;object-fit:cover}
.skill{display:flex;align-items:center;gap:6px;padding:4px 8px;font-size:12.5px;width:100%;text-align:left}
.skill b{min-width:22px;color:var(--accent)}.skill img{width:24px;height:24px;border-radius:4px}
.skill.talent span{color:var(--muted)}
.skills{flex-direction:column}
.meter{margin:0 0 12px}.mlabel{display:flex;justify-content:space-between;font-size:13px;gap:8px}
.bar{height:6px;background:var(--line);border-radius:3px;overflow:hidden;margin:4px 0}.bar i{display:block;height:100%;background:var(--ok)}
.meter.warn .bar i{background:var(--warn)}.meter.bad .bar i{background:var(--bad)}
.meter p{margin:0;color:var(--muted);font-size:12px}
table{width:100%;border-collapse:collapse;font-size:12.5px}td{padding:3px 0;border-bottom:1px solid var(--line)}td:last-child{text-align:right;color:var(--muted)}
details{border-top:1px solid var(--line);padding:6px 0}summary{cursor:pointer;font-size:13px}summary small{color:var(--muted)}
pre{white-space:pre-wrap;font:12.5px/1.45 system-ui,sans-serif;margin:6px 0 0;overflow-wrap:anywhere}
#tip{position:fixed;z-index:10;max-width:min(420px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:var(--panel);border:1px solid var(--accent);border-radius:8px;padding:10px 12px;white-space:pre-wrap;font-size:12.5px;box-shadow:0 8px 30px rgba(0,0,0,.4);display:none}
#tip .len{display:block;color:var(--muted);font-size:11px;margin-top:6px}
</style></head><body><main>
<header><h1>${esc(title)}</h1><p>${esc(fileName)} · hover or tap an item or skill to see its tooltip</p></header>
<div class="grid">
<div class="panel"><h2>Overview</h2><div class="overview">${esc(overview)}</div></div>
<div>
<div class="panel"><h2>Size checks</h2>
${meter("Overview (Workshop description)", overviewBytes, WORKSHOP_DESCRIPTION_MAX_BYTES, "Steam's documented limit for a Workshop item description. The builder drops low-priority sections to stay under it.")}
${meter("Title incl. Dota's patch/role prefix", titleBytes, WORKSHOP_TITLE_MAX_BYTES, "Steam's documented limit for a Workshop item title.")}
<p style="font-size:12px;color:var(--muted);margin:4px 0 6px">Longest tooltips (no documented limit; check these in game):</p>
<table>${allTips.slice(0, 5).map((t) => `<tr><td>${esc(t.name)}</td><td>${t.len} chars</td></tr>`).join("")}</table>
</div>
<div class="panel" style="margin-top:16px"><h2>Items</h2>${catHtml}</div>
<div class="panel" style="margin-top:16px"><h2>Skill order</h2><div class="skills">${orderHtml}</div></div>
<div class="panel" style="margin-top:16px"><h2>Skill tooltips</h2>${skillTipsHtml}</div>
</div></div></main>
<div id="tip" role="tooltip"></div>
<script>
const tip=document.getElementById("tip");let pinned=null;
function show(el){const t=el.getAttribute("data-tip");if(!t)return;tip.textContent=t;const s=document.createElement("span");s.className="len";s.textContent=t.length+" characters";tip.appendChild(s);tip.style.display="block";const r=el.getBoundingClientRect();const w=tip.offsetWidth,h=tip.offsetHeight;let x=Math.min(r.left,innerWidth-w-12),y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);tip.style.left=Math.max(12,x)+"px";tip.style.top=y+"px"}
function hide(){if(!pinned)tip.style.display="none"}
document.querySelectorAll("[data-tip]").forEach(el=>{el.addEventListener("mouseenter",()=>show(el));el.addEventListener("mouseleave",hide);el.addEventListener("focus",()=>show(el));el.addEventListener("blur",()=>{pinned=null;hide()});el.addEventListener("click",e=>{e.stopPropagation();pinned=pinned===el?null:el;pinned?show(el):(tip.style.display="none")})});
document.addEventListener("click",()=>{pinned=null;tip.style.display="none"});
</script></body></html>`;
}


export interface PreviewEntry {
  /** File name of the guide (as installed, or as built). */
  file: string;
  /** The guide's .build text. */
  text: string;
  /** From the last run: updated, new, unchanged, would-update, would-create, built. */
  status?: string;
  /** Overview sections left out to stay under Steam's limit. */
  dropped?: string[];
}

interface Row {
  file: string; page: string; hero: string; heroName: string; title: string; status: string; published: boolean;
  revision: number; overviewBytes: number; titleBytes: number; longestTip: number; longestTipName: string; dropped: string[];
}

/** Facts about one guide for the index page. */
function summarise(c: Constants, e: PreviewEntry, page: string): Row {
  const root = nodes(child(parseOrdered(e.text), "guidedata"));
  const hero = str(child(root, "Hero"));
  const title = str(child(root, "Title"));
  const workshop = str(child(root, "AssociatedWorkshopItemID"));
  const items = nodes(child(root, "ItemBuild"));
  const abilities = nodes(child(root, "AbilityBuild"));
  const tips = [
    ...nodes(child(items, "ItemTooltips")).map((n) => ({ name: c.item(n.key)?.dname ?? n.key, len: str(n.value).length })),
    ...nodes(child(abilities, "AbilityTooltips")).map((n) => ({ name: c.ability(n.key)?.dname ?? n.key, len: str(n.value).length })),
  ].sort((a, b) => b.len - a.len);
  return {
    file: e.file, page, hero, title,
    heroName: c.heroFeed(hero)?.title ?? hero,
    status: e.status ?? "saved",
    published: !!workshop && !/^0x0+$/i.test(workshop) && workshop !== "0",
    revision: Number(str(child(root, "GuideRevision"))) || 1,
    overviewBytes: bytes(str(child(root, "Overview"))),
    titleBytes: bytes(title) + TITLE_PREFIX_RESERVE,
    longestTip: tips[0]?.len ?? 0,
    longestTipName: tips[0]?.name ?? "",
    dropped: e.dropped ?? [],
  };
}

const STATUS_LABEL: Record<string, string> = {
  updated: "Updated", new: "New", unchanged: "Unchanged", "would-update": "Would update", "would-create": "Would create", built: "Built", saved: "Saved",
};

export function previewIndexHtml(rows: Row[], heading: string, note: string, deleteSection = ""): string {
  const counts = new Map<string, number>();
  for (const r of rows) counts.set(r.status, (counts.get(r.status) ?? 0) + 1);
  const limit = WORKSHOP_DESCRIPTION_MAX_BYTES - OVERVIEW_MARGIN_BYTES;
  const warn = (r: Row) => r.overviewBytes > limit || r.titleBytes > WORKSHOP_TITLE_MAX_BYTES || r.dropped.length > 0;
  const sorted = [...rows].sort((a, b) => a.heroName.localeCompare(b.heroName) || a.title.localeCompare(b.title));
  const chips = [["all", `All (${rows.length})`], ...[...counts].map(([s, n]) => [s, `${STATUS_LABEL[s] ?? s} (${n})`]), ["warn", `Needs a look (${rows.filter(warn).length})`]]
    .map(([k, label], i) => `<button class="chip${i === 0 ? " on" : ""}" data-filter="${esc(k)}">${esc(label)}</button>`)
    .join("");
  const body = sorted
    .map((r) => {
      const pct = Math.min(100, Math.round((r.overviewBytes / WORKSHOP_DESCRIPTION_MAX_BYTES) * 100));
      const state = r.overviewBytes > limit ? "bad" : r.overviewBytes > limit * 0.85 ? "warn" : "ok";
      const notes = [
        r.dropped.length ? `Left out to fit: ${r.dropped.join(", ")}` : "",
        r.titleBytes > WORKSHOP_TITLE_MAX_BYTES ? "Title too long" : "",
      ].filter(Boolean).join(" · ");
      return `<a class="row" href="${esc(r.page)}" data-status="${esc(r.status)}" data-warn="${warn(r) ? 1 : 0}" data-q="${esc(`${r.heroName} ${r.title} ${r.file}`.toLowerCase())}">
<div class="who"><img src="${CDN}/heroes/${esc(r.hero)}.png" alt="" loading="lazy" onerror="this.remove()"><div><b>${esc(r.heroName)}</b><span>${esc(r.title)}</span></div></div>
<div class="st"><span class="badge s-${esc(r.status)}">${esc(STATUS_LABEL[r.status] ?? r.status)}</span>${r.published ? `<span class="pub">Published · rev ${r.revision}</span>` : `<span class="pub muted">Not published</span>`}</div>
<div class="sz"><div class="bar ${state}"><i style="width:${pct}%"></i></div><span>${r.overviewBytes.toLocaleString()} / ${WORKSHOP_DESCRIPTION_MAX_BYTES.toLocaleString()} bytes</span></div>
<div class="tip"><span>${r.longestTip.toLocaleString()} chars</span><small>${esc(r.longestTipName)}</small></div>
${notes ? `<div class="note">${esc(notes)}</div>` : ""}
</a>`;
    })
    .join("\n");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Guide Previews</title>
<style>
:root{--bg:#14171c;--panel:#1d2128;--line:#2c323c;--text:#e7e9ee;--muted:#9aa3b2;--accent:#c9a45c;--ok:#4f9d69;--warn:#c9a45c;--bad:#c4544b;--new:#5b8fd6}
@media (prefers-color-scheme: light){:root:not([data-theme="dark"]){--bg:#f4f2ee;--panel:#fff;--line:#ddd8cf;--text:#1d1f23;--muted:#5d6470;--accent:#8a6a24}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1100px;margin:0 auto;padding:20px 16px 60px}
h1{font-size:22px;margin:0 0 4px}header p{margin:0 0 14px;color:var(--muted);font-size:13px}
.tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px}
.chip{font:inherit;font-size:13px;color:var(--text);background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:4px 12px;cursor:pointer}
.chip.on{border-color:var(--accent);color:var(--accent)}
input[type=search]{font:inherit;font-size:14px;flex:1 1 200px;min-width:0;padding:6px 10px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--text)}
.list{display:flex;flex-direction:column;gap:8px}
.row{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1.2fr) minmax(0,1.4fr) minmax(0,1fr);gap:12px;align-items:center;padding:10px 14px;background:var(--panel);border:1px solid var(--line);border-radius:10px;color:inherit;text-decoration:none}
.row:hover,.row:focus{border-color:var(--accent);outline:none}
.who{display:flex;gap:10px;align-items:center;min-width:0}.who img{width:56px;height:32px;object-fit:cover;border-radius:4px;flex:none}
.who div{min-width:0}.who b{display:block}.who span{display:block;color:var(--muted);font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.st{display:flex;flex-direction:column;gap:3px;font-size:12.5px}.badge{align-self:flex-start;border-radius:999px;padding:1px 9px;font-size:12px;border:1px solid var(--line)}
.s-updated,.s-would-update{border-color:var(--accent);color:var(--accent)}.s-new,.s-would-create{border-color:var(--new);color:var(--new)}.s-unchanged{color:var(--muted)}
.pub{color:var(--text)}.muted{color:var(--muted)}
.sz{font-size:12px;color:var(--muted)}.bar{height:6px;background:var(--line);border-radius:3px;overflow:hidden;margin-bottom:3px}.bar i{display:block;height:100%;background:var(--ok)}.bar.warn i{background:var(--warn)}.bar.bad i{background:var(--bad)}
.tip{font-size:12.5px;display:flex;flex-direction:column;min-width:0}.tip small{color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.note{grid-column:1/-1;font-size:12.5px;color:var(--warn)}
.empty{color:var(--muted);padding:20px 0;display:none}
.head{display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1.2fr) minmax(0,1.4fr) minmax(0,1fr);gap:12px;padding:0 15px;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.del{background:var(--panel);border:1px solid var(--bad);border-radius:10px;padding:12px 14px;margin:0 0 18px}
.del h2{font-size:16px;margin:0 0 4px;color:var(--bad)}.del p{margin:0 0 10px;font-size:13px;color:var(--muted)}
.del-row{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,2fr) minmax(0,1.4fr);gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--line)}
.why{font-size:13px}.file{display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:0}.file code{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:760px){.row{grid-template-columns:1fr 1fr}.who{grid-column:1/-1}.head{display:none}.del-row{grid-template-columns:1fr}}
</style></head><body><main>
<header><h1>${esc(heading)}</h1><p>${esc(note)}</p></header>
${deleteSection}
<div class="tools">${chips}<input type="search" placeholder="Search heroes or titles" aria-label="Search heroes or titles"></div>
<div class="list"><div class="head" aria-hidden="true"><span>Guide</span><span>Status</span><span>Overview size (Steam limit 8,000)</span><span>Longest tooltip</span></div>${body}</div><p class="empty">No guides match.</p>
</main>
<script>
let f="all",q="";const rows=[...document.querySelectorAll(".row")],empty=document.querySelector(".empty");
function apply(){let n=0;for(const r of rows){const ok=(f==="all"||(f==="warn"?r.dataset.warn==="1":r.dataset.status===f))&&(!q||r.dataset.q.includes(q));r.style.display=ok?"":"none";if(ok)n++}empty.style.display=n?"none":"block"}
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));b.classList.add("on");f=b.dataset.filter;apply()}));
document.querySelector("input[type=search]").addEventListener("input",e=>{q=e.target.value.trim().toLowerCase();apply()});
</script></body></html>`;
}

/** Writes outDir/index.html plus one preview page per guide. Returns the index path. */
/** An installed guide the owner should delete by hand (the tool never deletes files in the Steam folder). */
export interface DeleteEntry { file: string; hero: string; title: string; reason: string; published: boolean }

/** The "Guides to delete" panel at the top of the index page: what, why, and how. Empty string when none. */
export function deleteSectionHtml(c: Constants, list: DeleteEntry[]): string {
  if (!list.length) return "";
  const rows = [...list]
    .sort((a, b) => a.hero.localeCompare(b.hero) || a.file.localeCompare(b.file))
    .map((d) => `<div class="del-row"><div class="who"><img src="${CDN}/heroes/${esc(d.hero)}.png" alt="" loading="lazy" onerror="this.remove()"><div><b>${esc(c.heroFeed(d.hero)?.title ?? d.hero)}</b><span>${esc(d.title)}</span></div></div><div class="why">${esc(d.reason)}</div><div class="file"><code>${esc(d.file)}</code>${d.published ? `<span class="pub">Published on the Workshop</span>` : `<span class="pub muted">Not published</span>`}</div></div>`)
    .join("\n");
  return `<section class="del"><h2>Guides to delete (${list.length})</h2>
<p>The tool never deletes guides. To remove one: in Dota 2 open Guides, then My Guides, select the guide and press DELETE. If it was published, also check your Workshop items in Steam (your profile, Workshop Items) and delete it there, or it stays public. Then fully restart Steam.</p>
${rows}</section>`;
}

export async function writePreviewSite(c: Constants, entries: PreviewEntry[], outDir: string, heading: string, note: string, toDelete: DeleteEntry[] = []): Promise<string> {
  await mkdir(join(outDir, "guides"), { recursive: true });
  const rows: Row[] = [];
  for (const e of entries) {
    const page = `guides/${e.file.replace(/\.build$/, "")}.html`;
    await writeFile(join(outDir, page), previewHtml(c, e.text, e.file));
    rows.push(summarise(c, e, page));
  }
  const index = join(outDir, "index.html");
  await writeFile(index, previewIndexHtml(rows, heading, note, deleteSectionHtml(c, toDelete)));
  return index;
}
