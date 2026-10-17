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
}

const CORE_GROUP = /^(?:(?:Spirit Bear|Lone Druid) — )?(Early|Mid|Late) Game \(/;

export function readPrevious(buildText: string): PreviousGuide | undefined {
  const root = nodes(child(parseOrdered(buildText), "guidedata"));
  if (!root.length) return undefined;
  const items = nodes(child(nodes(child(root, "ItemBuild")), "Items"));
  const core = new Set<string>();
  const shown = new Set<string>();
  for (const cat of items)
    for (const n of nodes(cat.value)) {
      shown.add(str(n.value));
      if (CORE_GROUP.test(cat.key)) core.add(str(n.value));
    }
  const abilityOrder = new Map(nodes(child(nodes(child(root, "AbilityBuild")), "AbilityOrder")).map((n) => [Number(n.key), str(n.value)] as const));
  return { core, shown, abilityOrder };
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
}
export const DEFAULT_BUFFERS: Buffers = { core: 0.05, situational: 0.03, role: 0.005, skillOrder: 0.05, talent: 0.1 };

/** The bar an item must reach: lower if the installed guide already shows it, higher if it would be new. */
export function bar(line: number, buffer: number, previously: boolean | undefined): number {
  if (previously === undefined) return line; // no installed guide: plain line
  return Math.max(0, previously ? line - buffer : line + buffer);
}

// Stat numbers the guides print, recognised by their labels. Only these get a tolerance; every other number
// (game values in WHAT IT DOES, patch notes, levels) must match exactly.
const STAT_NUMBER =
  /(\d+)(?=% (?:picked|WR|win rate|of games|of pairs|of starting inventories))|(?<=\()(\d+)(?=%, \d+% WR[,)])|(\d+)(?= matches)|(?<=avg min )(\d+)/g;
// Lines that change on every write and never mean the advice changed.
const VOLATILE_LINE = /^\t"(TimeUpdated|GuideRevision|AssociatedWorkshopItemID|OriginalCreatorID|TimePublished)"|^\s*(Guide and data updated:|Data updated:)/;

function skeleton(text: string): { shape: string; numbers: { kind: "pct" | "count" | "minute"; value: number }[] } {
  const numbers: { kind: "pct" | "count" | "minute"; value: number }[] = [];
  const kept = text
    .split(/\r?\n/)
    .filter((l) => !VOLATILE_LINE.test(l))
    .map((l) =>
      // the footer can also sit at the end of the Overview value
      l.replace(/Guide and data updated: \d\d\/\d\d\/\d{4} \d\d:\d\d UTC/, "").replace(STAT_NUMBER, (m, a, b, count, minute) => {
        numbers.push({ kind: count ? "count" : minute ? "minute" : "pct", value: Number(m) });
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

/** True when newText says something different from oldText (beyond small stat drift). */
export function adviceDiffers(oldText: string, newText: string, rule: ChangeRule = DEFAULT_CHANGE_RULE): boolean {
  const a = skeleton(oldText);
  const b = skeleton(newText);
  if (a.shape !== b.shape || a.numbers.length !== b.numbers.length) return true;
  return a.numbers.some((x, i) => {
    const y = b.numbers[i];
    if (x.kind === "count") return false; // match counts change every day and don't change the advice
    if (x.kind === "minute") return Math.abs(x.value - y.value) >= rule.minMinutes;
    return Math.abs(x.value - y.value) >= rule.minPoints;
  });
}
