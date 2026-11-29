// Keeps guides from jumping around between daily updates.
//  1. readPrevious(): what the installed guide currently shows, so the builder can apply a buffer around its lines
//     (an item that is core stays core until it is clearly below the line; a new one must clear it by a margin).
//  2. adviceDiffers(): whether a rebuilt guide says anything different from the installed one. Pick and win rates
//     that drift by a few points don't count; any change to items, skills, talents, text or game values does.
import { child, nodes, parseOrdered, str } from "./kv-ordered.js";

export interface PreviousGuide {
  /** Items in the core groups (Early / Mid / Late Game). */
  core: Set<string>;
  /** Items in any group (core, situational, role, staples, neutrals). */
  shown: Set<string>;
  /** Level -> ability or talent, as installed. */
  abilityOrder: Map<number, string>;
  /** Neutral tier -> the items in its "Neutral Tier N" group, as installed. */
  neutrals: Map<number, string[]>;
  /** Item -> the first group it's listed in, as installed. */
  groupOf: Map<string, string>;
  /** The starting items, in order (repeats kept), as installed. */
  starting: string[];
}

const CORE_GROUP = /^(?:(?:Spirit Bear|Lone Druid) — )?(Early|Mid|Late) Game \(/;

export function readPrevious(buildText: string): PreviousGuide | undefined {
  const root = nodes(child(parseOrdered(buildText), "guidedata"));
  if (!root.length) return undefined;
  const items = nodes(child(nodes(child(root, "ItemBuild")), "Items"));
  const core = new Set<string>();
  const shown = new Set<string>();
  const neutrals = new Map<number, string[]>();
  const groupOf = new Map<string, string>();
  const starting: string[] = [];
  for (const cat of items) {
    const tier = /^Neutral Tier (\d)/.exec(cat.key)?.[1];
    for (const n of nodes(cat.value)) {
      shown.add(str(n.value));
      if (!groupOf.has(str(n.value))) groupOf.set(str(n.value), cat.key);
      if (cat.key === "#DOTA_Item_Build_Starting_Items") starting.push(str(n.value));
      if (CORE_GROUP.test(cat.key)) core.add(str(n.value));
      if (tier) neutrals.set(+tier, [...(neutrals.get(+tier) ?? []), str(n.value)]);
    }
  }
  const abilityOrder = new Map(nodes(child(nodes(child(root, "AbilityBuild")), "AbilityOrder")).map((n) => [Number(n.key), str(n.value)] as const));
  return { core, shown, abilityOrder, neutrals, groupOf, starting };
}

/** Buffers, in pick-rate points (0.05 = 5 points). */
export interface Buffers {
  /** Around the core line (50%): keep core down to 45%, promote new core items from 55%. */
  core: number;
  /** Around the situational floor (15%; 8% late). */
  situational: number;
  /** Around the 2% role-item bar. */
  role: number;
  /** Keep the installed main skill order while it is within this many points of the most popular one. */
  skillOrder: number;
  /** Keep the installed talent pick while it is within this many points of the most popular one. */
  talent: number;
  /** Keep an installed neutral item, enhancement or pair while it is within this many points of the pick it would make way for. */
  neutral: number;
  /** Minutes around the 12 and 35 minute lines that an item may sit on the other side of and keep its installed phase. */
  phaseMinutes: number;
}
export const DEFAULT_BUFFERS: Buffers = { core: 0.05, situational: 0.03, role: 0.005, skillOrder: 0.05, talent: 0.1, neutral: 0.1, phaseMinutes: 3 };

/** The bar an item must reach: lower if the installed guide already shows it, higher if it would be new. */
export function bar(line: number, buffer: number, previously: boolean | undefined): number {
  if (previously === undefined) return line; // no installed guide: plain line
  return Math.max(0, previously ? line - buffer : line + buffer);
}

// Stat numbers the guides print, recognised by their labels. Only these get a tolerance; every other number
// (game values in WHAT IT DOES, patch notes, levels) must match exactly.
const STAT_NUMBER =
  /(\d+)(?=% (?:picked|WR|win rate|of games|of pairs|of starting inventories))|(?<=\()(\d+)(?=%, \d+% WR[,)])|(\d+)(?= matches)|(?<=avg min |\(about )(\d+)/g;
// Lines that change on every write and never mean the advice changed.
const VOLATILE_LINE = /^\t"(TimeUpdated|GuideRevision|AssociatedWorkshopItemID|OriginalCreatorID|TimePublished)"|^\s*(Guide and data updated:|Data updated:)/;

// Neutral item lines (overview "Tier N (...)", "NEUTRAL · …" tooltip headers, "MOST PICKED WITH" lines): their
// numbers rest on few analysed games and swing every day, so they never count as a change on their own.
const NEUTRAL_LINE = /^Tier \d \(|NEUTRAL · |^- Tier \d: /;

function skeleton(text: string): { shape: string; numbers: { kind: "pct" | "count" | "minute" | "neutral"; value: number }[] } {
  const numbers: { kind: "pct" | "count" | "minute" | "neutral"; value: number }[] = [];
  const kept = text
    .split(/\r?\n/)
    .filter((l) => !VOLATILE_LINE.test(l))
    .map((l) =>
      // the footer can also sit at the end of the Overview value
      l.replace(/Guide and data updated: \d\d\/\d\d\/\d{4} \d\d:\d\d UTC/, "").replace(STAT_NUMBER, (m, a, b, count, minute) => {
        numbers.push({ kind: count ? "count" : NEUTRAL_LINE.test(l) ? "neutral" : minute ? "minute" : "pct", value: Number(m) });
        return "#";
      }),
    )
    .join("\n")
    .trim();
  return { shape: kept, numbers };
}

export interface ChangeRule {
  /** Pick/win rates must move at least this many points to count (default 5). */
  minPoints: number;
  /** Average purchase minutes must move at least this many minutes to count (default 3). */
  minMinutes: number;
}
export const DEFAULT_CHANGE_RULE: ChangeRule = { minPoints: 5, minMinutes: 3 };

/**
 * Parts that reshuffle daily on small changes: the optional item groups (situational, role, losing lane, super
 * late) and neutral tiers with their tooltips, the overview's neutral lines and the win-rate matchup lines. A change there alone doesn't make a guide worth republishing; they refresh
 * whenever something else changes, or once a week (see `refreshDue`).
 */
export function withoutNoisy(text: string): string {
  return text
    // Optional groups (situational, role, losing lane, super late) and neutral tiers, with their items' tooltips.
    .replace(/^\t\t\t"(?:Neutral Tier \d[^"\n]*|[^"\n]*Situational[^"\n]*|[^"\n]* Items — [^"\n]*|Losing Lane[^"\n]*|Super Late[^"\n]*)"\n\t\t\t\{[\s\S]*?\n\t\t\t\}\n/gm, "")
    .replace(/^\t\t\t"[a-z0-9_]+"\t\t"(?:SPIRIT BEAR · )?(?:NEUTRAL|SITUATIONAL|ROLE|STAPLE|LOSING LANE) · [\s\S]*?"\n(?=\t\t\t"|\t\t\})/gm, "")
    .split("\n")
    .filter((l) => !/^Tier \d \(/.test(l) && !/^- .+: \d+% WR in \d+ matches/.test(l) && !/^- Target · |^- Game length · |^- Trend · |^- Lane · |^Bought by \d+ min: |^Players who get it on time|^Later buyers do as well|^TIMING$|^From \d+ recent Divine\+ games/.test(l))
    .join("\n");
}

/** True when the installed guide was last written more than `days` ago (its TimeUpdated). */
export function refreshDue(oldText: string, days = 7, now = Date.now()): boolean {
  const hex = /"TimeUpdated"\s+"0x([0-9A-Fa-f]+)"/.exec(oldText)?.[1];
  if (!hex) return true;
  return now - parseInt(hex, 16) * 1000 > days * 24 * 3600 * 1000;
}

/**
 * True when newText says something different from oldText (beyond small stat drift). Neutral items and matchups
 * are left out of the comparison unless `all` is set (`installGuides` sets it once a guide is a week old).
 */
/** Item group titles in order (the Items block of a guide). */
function groupTitles(text: string): string[] {
  return [...text.matchAll(/^\t\t\t"([^"\n]+)"\n\t\t\t\{/gm)].map((m) => m[1]);
}

export function adviceDiffers(oldText: string, newText: string, rule: ChangeRule = DEFAULT_CHANGE_RULE, all = false): boolean {
  // A new layout counts even where the groups are noisy: the groups both guides have, in a different order.
  const before = groupTitles(oldText);
  const after = groupTitles(newText);
  const common = (list: string[], other: string[]) => list.filter((t) => other.includes(t)).join("|");
  if (common(before, after) !== common(after, before)) return true;
  const a = skeleton(all ? oldText : withoutNoisy(oldText));
  const b = skeleton(all ? newText : withoutNoisy(newText));
  if (a.shape !== b.shape || a.numbers.length !== b.numbers.length) return true;
  return a.numbers.some((x, i) => {
    const y = b.numbers[i];
    if (x.kind === "count" || x.kind === "neutral") return false; // match counts and neutral rates change every day
    if (x.kind === "minute") return Math.abs(x.value - y.value) >= rule.minMinutes;
    return Math.abs(x.value - y.value) >= rule.minPoints;
  });
}
