// Renders a .build guide as one HTML page laid out like the in-game guide viewer: overview, item groups and
// skill order, with each tooltip shown on hover/tap. Also checks the text against Steam's size limits.
//   npm run preview -- output/guides/axe_1600002300.build     -> same path with .html
import { readFile, writeFile } from "node:fs/promises";
import { Constants } from "../src/constants.js";
import { bytes, OVERVIEW_MARGIN_BYTES, TITLE_PREFIX_RESERVE, WORKSHOP_DESCRIPTION_MAX_BYTES, WORKSHOP_TITLE_MAX_BYTES } from "../src/limits.js";

/** Order-preserving KeyValues reader (guide files repeat the "item" key, which an object would collapse). */
type Node = { key: string; value: string | Node[] };
function parseOrdered(text: string): Node[] {
  const tokens: string[] = [];
  const re = /"((?:[^"\\]|\\.)*)"|([{}])|\/\/[^\n]*/g;
  for (let m; (m = re.exec(text)); ) {
    if (m[1] !== undefined) tokens.push(`"${m[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\").replace(/\\n/g, "\n")}`);
    else if (m[2]) tokens.push(m[2]);
  }
  let i = 0;
  const block = (): Node[] => {
    const out: Node[] = [];
    while (i < tokens.length && tokens[i] !== "}") {
      const key = tokens[i++].slice(1);
      if (tokens[i] === "{") {
        i++;
        out.push({ key, value: block() });
        i++;
      } else out.push({ key, value: (tokens[i++] ?? '"').slice(1) });
    }
    return out;
  };
  return block();
}
const child = (n: Node[] | undefined, key: string) => n?.find((x) => x.key === key)?.value;
const str = (v: unknown) => (typeof v === "string" ? v : "");
const nodes = (v: unknown) => (Array.isArray(v) ? (v as Node[]) : []);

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
      return `<button class="skill${talent ? " talent" : ""}"${tipAttr(abilityTips.get(name))}><b>${level}</b>${talent ? "" : `<img src="${CDN}/abilities/${name}.png" alt="" loading="lazy" onerror="this.remove()">`}<span>${esc(abilityName(name))}</span></button>`;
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

if (import.meta.url === `file://${process.argv[1]}`) {
  const file = process.argv[2];
  if (!file) {
    console.log("Usage: npm run preview -- <guide.build>");
    process.exit(1);
  }
  const c = await Constants.load();
  const out = file.replace(/\.build$/, "") + ".html";
  await writeFile(out, previewHtml(c, await readFile(file, "utf8"), file.split(/[\\/]/).pop()!));
  console.log(`Wrote ${out}`);
}
