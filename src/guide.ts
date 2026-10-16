// In-game guide = Valve KeyValues text, root "guidedata", saved as <hero>_<id>.build
// in Steam/userdata/<accountid>/570/remote/guides/. Format mirrors what the in-game editor writes.

export const CAT_STARTING = "#DOTA_Item_Build_Starting_Items";

export const ROLE = {
  core: "#DOTA_HeroGuide_Role_Core",
  offlane: "#DOTA_HeroGuide_Role_OffLane",
  support: "#DOTA_HeroGuide_Role_Support",
} as const;

export interface ItemCategory {
  title: string;
  items: string[];
}

export interface Guide {
  hero: string; // internal name without npc_dota_hero_
  title: string;
  overview: string;
  role: string;
  gameplayVersion: string;
  itemCategories: ItemCategory[];
  abilityOrder: Map<number, string>;
  itemTooltips: Map<string, string>;
  abilityTooltips: Map<string, string>;
  id: number; // stable per hero+position+slot so reinstalling overwrites in place
  /** Overview sections left out to stay under Steam's description limit (see limits.ts). */
  dropped?: string[];
}

// Dota's guide reader doesn't understand escapes: a \" inside a value ends the string early and the rest of the
// file no longer parses, so Dota silently hides the guide. Never write a double quote or backslash in a value.
export const esc = (s: string) => s.replace(/\\/g, "/").replace(/"/g, "'");
export const hex = (n: number) => `0x${n.toString(16).toUpperCase().padStart(16, "0")}`;

export function guideFilename(g: Guide): string {
  return `${g.hero}_${g.id}.build`;
}

/** Fields Steam/Dota write into an installed guide. Kept when a guide is updated in place, so it stays
 *  linked to its Workshop item and "Publish All" updates that item instead of creating a new one. */
export interface GuideMeta {
  workshopId: string; // hex, e.g. 0x000000003F8B2C1A; 0x0000000000000000 = never published
  creatorId: string;
  timePublished: string;
  revision: number;
}

export const NEW_GUIDE_META: GuideMeta = { workshopId: hex(0), creatorId: hex(0), timePublished: hex(0), revision: 1 };

export function renderGuide(g: Guide, updatedUnix = Math.floor(Date.now() / 1000), meta: GuideMeta = NEW_GUIDE_META): string {
  const out: string[] = [];
  const kv = (indent: number, k: string, v: string) =>
    out.push(`${"\t".repeat(indent)}"${esc(k)}"\t\t"${esc(v)}"`);

  out.push('"guidedata"', "{");
  kv(1, "Hero", g.hero);
  kv(1, "Title", g.title);
  if (g.role) kv(1, "Role", g.role);
  kv(1, "GameplayVersion", g.gameplayVersion);
  kv(1, "Overview", g.overview);
  kv(1, "GuideRevision", String(meta.revision));
  kv(1, "AssociatedWorkshopItemID", meta.workshopId);
  kv(1, "OriginalCreatorID", meta.creatorId);
  kv(1, "GuideFormatVersion", "2");
  kv(1, "TimeUpdated", hex(updatedUnix));
  kv(1, "TimePublished", meta.timePublished);

  out.push('\t"ItemBuild"', "\t{", '\t\t"Items"', "\t\t{");
  for (const cat of g.itemCategories) {
    out.push(`\t\t\t"${esc(cat.title)}"`, "\t\t\t{");
    for (const item of cat.items) kv(4, "item", item);
    out.push("\t\t\t}");
  }
  out.push("\t\t}", '\t\t"ItemTooltips"', "\t\t{");
  for (const [item, tip] of g.itemTooltips) kv(3, item, tip);
  out.push("\t\t}", "\t}");

  out.push('\t"AbilityBuild"', "\t{", '\t\t"AbilityOrder"', "\t\t{");
  for (const level of [...g.abilityOrder.keys()].sort((a, b) => a - b))
    kv(3, String(level), g.abilityOrder.get(level)!);
  out.push("\t\t}", '\t\t"AbilityTooltips"', "\t\t{");
  for (const [ab, tip] of g.abilityTooltips) kv(3, ab, tip);
  out.push("\t\t}", "\t}", "}", "");
  return out.join("\n");
}
