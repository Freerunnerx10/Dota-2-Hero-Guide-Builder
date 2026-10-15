// Size limits for guide text.
//
// Documented (Steamworks ISteamRemoteStorage): a Workshop item title is at most 128 bytes and its description
// at most 8000 bytes. Dota publishes the guide Overview as the Workshop description (checked against a published
// guide), and Steam shows the title with Dota's patch/role prefix, e.g. "7.41f (Offlane) Axe Offlane · Pos 3 · 49% WR".
// No limit is documented for item or skill tooltips; maxTooltipChars is an optional cap for if the game cuts them off.
export const WORKSHOP_TITLE_MAX_BYTES = 128;
export const WORKSHOP_DESCRIPTION_MAX_BYTES = 8000;
/** Room left for Dota's "7.41f (Soft Support) " prefix. */
export const TITLE_PREFIX_RESERVE = 24;
/** Margin under the description limit, in case Steam counts line endings or escapes differently. */
export const OVERVIEW_MARGIN_BYTES = 200;

export const bytes = (s: string) => Buffer.byteLength(s, "utf8");

/** An overview section; lower priority is dropped first when the overview is too long. */
export interface OverviewBlock { lines: string[]; priority: number; name: string }

/** Joins blocks, dropping the lowest-priority ones until the text fits. Returns the text and what was dropped. */
export function fitOverview(blocks: OverviewBlock[], maxBytes = WORKSHOP_DESCRIPTION_MAX_BYTES - OVERVIEW_MARGIN_BYTES): { text: string; dropped: string[] } {
  const kept = [...blocks];
  const dropped: string[] = [];
  const join = () => kept.flatMap((b) => b.lines).join("\n");
  while (bytes(join()) > maxBytes) {
    const droppable = kept.filter((b) => b.priority < Infinity);
    if (!droppable.length) break;
    const lowest = droppable.reduce((a, b) => (b.priority < a.priority ? b : a));
    kept.splice(kept.indexOf(lowest), 1);
    dropped.push(lowest.name);
  }
  return { text: join(), dropped };
}

/** Drops whole trailing sections (separated by a blank line) until the tooltip fits. The first section always stays. */
export function fitTooltip(text: string, maxChars: number): string {
  const parts = text.split("\n\n");
  while (parts.length > 1 && parts.join("\n\n").length > maxChars) parts.pop();
  return parts.join("\n\n");
}

export function titleFits(title: string): boolean {
  return bytes(title) + TITLE_PREFIX_RESERVE <= WORKSHOP_TITLE_MAX_BYTES;
}
