import { getText } from "./http.js";

// Shared helpers for reading the Fandom MediaWiki API.
export const API = "https://dota2.fandom.com/api.php";
export const wikiOpts = {
  ttlMs: 6 * 3600 * 1000,
  delayMs: 1000,
  headers: { "User-Agent": "dota-meta-guides/0.1 (personal tool; contact via GitHub)" },
};
interface Page {
  title: string;
  missing?: boolean;
  revisions?: { timestamp: string; slots: { main: { content: string } } }[];
}

export async function fetchPages(titles: string[], tag: string): Promise<Map<string, { content: string; timestamp: string }>> {
  const out = new Map<string, { content: string; timestamp: string }>();
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50);
    const url =
      `${API}?action=query&prop=revisions&rvprop=content|timestamp&rvslots=main&redirects=1&format=json&formatversion=2&titles=` +
      batch.map(encodeURIComponent).join("%7C");
    const body = await getText(url, `wiki_${tag}_${i}`, wikiOpts, "json");
    const q = JSON.parse(body).query as {
      pages: Page[];
      redirects?: { from: string; to: string }[];
      normalized?: { from: string; to: string }[];
    };
    const alias = new Map<string, string>();
    for (const r of [...(q.normalized ?? []), ...(q.redirects ?? [])]) alias.set(r.from, r.to);
    const byTitle = new Map(q.pages.map((p) => [p.title, p]));
    for (const t of batch) {
      let cur = t;
      for (let n = 0; n < 3 && alias.has(cur); n++) cur = alias.get(cur)!;
      const p = byTitle.get(cur);
      const rev = p?.revisions?.[0];
      if (p && !p.missing && rev) out.set(t, { content: rev.slots.main.content, timestamp: rev.timestamp });
    }
  }
  return out;
}


export function cleanWiki(s: string): string {
  return s
    .replace(/\{\{Item cost change\|(\d+)\|(\d+)\}\}/g, "Cost changed from $1 to $2.")
    .replace(/\{\{cf\|([^}]*)\}\}/gi, "$1")
    .replace(/\{\{(?:A|I|H|U)\|([^|}]+)(?:\|[^}]*?text=([^|}]*))?[^}]*\}\}/g, (_m, a, text) => text ?? a)
    .replace(/\{\{tooltip\|[^}]*\}\}/gi, "")
    .replace(/\{\{Symbol\|[^}]*\}\}/gi, "")
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, "$1")
    .replace(/\{\{[^}]*\}\}/g, "")
    .replace(/'''?/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

