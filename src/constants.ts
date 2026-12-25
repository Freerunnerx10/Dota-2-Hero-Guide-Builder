import { existsSync, readFileSync } from "node:fs";
import { isCurrentItem, loadGameData, loadIds, loadNeutrals, loadPatch, loadTalents, type Talent } from "./game-data.js";
import { loadHeroFeed, type FeedAbility, type FeedHero } from "./hero-feed.js";
import { getJson } from "./http.js";

const OD = "https://api.opendota.com/api/constants";
const WEEK = 7 * 24 * 3600 * 1000;
const opts = { ttlMs: WEEK, delayMs: 300 };

interface OdHero {
  id: number;
  name: string; // npc_dota_hero_xxx
  localized_name: string;
  primary_attr: string;
  attack_type: string;
}

interface OdItem {
  dname?: string;
  attrib?: { key: string; display?: string; value?: string }[];
  abilities?: { type: string; title: string; description: string }[];
  notes?: string;
  tier?: number;
  components?: string[] | null;
}

export interface OdAbility {
  dname?: string;
  desc?: string;
  behavior?: string[] | string;
  dmg_type?: string;
  bkbpierce?: string;
  dmg?: string[] | string | number;
  cd?: string[] | string;
  mc?: string[] | string;
}

export class Constants {
  private constructor(
    private heroes: Record<string, OdHero>,
    private itemIds: Record<string, string>,
    private abilityIds: Record<string, string>,
    private abilities: Record<string, OdAbility>,
    private items: Record<string, OdItem>,
    readonly patches: { id: number; name: string; date: string }[],
  ) {}

  static async load(): Promise<Constants> {
    const [heroes, itemIds, abilityIds, abilities, items, patches] = await Promise.all([
      getJson<Record<string, OdHero>>(`${OD}/heroes`, "od_heroes", opts),
      getJson<Record<string, string>>(`${OD}/item_ids`, "od_item_ids", opts),
      getJson<Record<string, string>>(`${OD}/ability_ids`, "od_ability_ids", opts),
      getJson<Record<string, OdAbility>>(`${OD}/abilities`, "od_abilities", opts),
      getJson<Record<string, OdItem>>(`${OD}/items`, "od_items", opts),
      getJson<{ id: number; name: string; date: string }[]>(`${OD}/patch`, "od_patch", opts),
    ]);
    return new Constants(heroes, itemIds, abilityIds, abilities, items, patches);
  }

  readonly game = loadGameData();
  readonly feed = loadHeroFeed();
  readonly neutrals = loadNeutrals();
  readonly ids = loadIds();
  readonly patch = loadPatch();
  readonly talentData = loadTalents();

  /** The hero's talents (short hero name) with level and resolved name. */
  talents(shortName: string): Talent[] {
    return this.talentData[shortName] ?? [];
  }
  talent(name: string): Talent | undefined {
    for (const list of Object.values(this.talentData)) {
      const t = list.find((x) => x.name === name);
      if (t) return t;
    }
  }

  private feedByAbility?: Map<string, FeedAbility>;
  /** Official (dota2.com) data for an ability, including new heroes OpenDota lacks. */
  feedAbility(name: string): FeedAbility | undefined {
    if (!this.feedByAbility) {
      this.feedByAbility = new Map();
      for (const h of Object.values(this.feed ?? {})) for (const a of h.abilities) this.feedByAbility.set(a.name, a);
    }
    return this.feedByAbility.get(name);
  }
  heroFeed(shortName: string): FeedHero | undefined {
    return this.feed?.[shortName];
  }

  /** False for items that are no longer in the game (e.g. Iron Talon). */
  isCurrent(internal: string): boolean {
    return isCurrentItem(this.game, internal);
  }

  private builtInto?: Map<string, string[]>;
  /** Display names of current items that list this item as a component, from the game files. */
  buildsInto(internal: string): string[] {
    if (!this.builtInto) {
      this.builtInto = new Map();
      for (const [key, v] of Object.entries(this.game?.items ?? {})) {
        if (v.source !== "shop" || v.obsolete) continue;
        for (const comp of new Set(v.components ?? []))
          this.builtInto.set(comp, [...(this.builtInto.get(comp) ?? []), this.item(key)?.dname ?? key]);
      }
    }
    const name = internal.startsWith("item_") ? internal : `item_${internal}`;
    return this.builtInto.get(name) ?? [];
  }
  /** Components of a current item from the game files (item_ names, a recipe counted once). */
  components(internal: string): string[] {
    const name = internal.startsWith("item_") ? internal : `item_${internal}`;
    return [...new Set(this.game?.items?.[name]?.components ?? [])];
  }
  /** Every current shop item that has `root` among its parts at any depth (Boots -> Arcane Boots -> Guardian Greaves). */
  builtFrom(root: string): string[] {
    const found = new Set<string>([root]);
    let grew = true;
    while (grew) {
      grew = false;
      for (const [key, v] of Object.entries(this.game?.items ?? {})) {
        if (v.source !== "shop" || v.obsolete || found.has(key)) continue;
        if ((v.components ?? []).some((comp) => found.has(comp))) (found.add(key), (grew = true));
      }
    }
    found.delete(root);
    return [...found];
  }
  item(internal: string): OdItem | undefined {
    return this.items[internal.replace(/^item_/, "")];
  }
  ability(internal: string): OdAbility | undefined {
    return this.abilities[internal];
  }

  allHeroIds(): number[] {
    return Object.values(this.heroes).map((h) => h.id);
  }
  hero(id: number): OdHero {
    return this.heroes[String(id)];
  }
  heroShortName(id: number): string {
    return this.hero(id).name.replace("npc_dota_hero_", "");
  }
  heroByName(q: string): OdHero | undefined {
    const n = q.toLowerCase().replace(/[^a-z0-9]/g, "");
    return Object.values(this.heroes).find(
      (h) =>
        h.localized_name.toLowerCase().replace(/[^a-z0-9]/g, "") === n ||
        h.name.replace("npc_dota_hero_", "").replace(/_/g, "") === n,
    );
  }
  isMelee(id: number): boolean {
    return this.hero(id).attack_type === "Melee";
  }
  primaryAttr(id: number): string {
    return this.hero(id).primary_attr;
  }
  itemName(id: number): string | undefined {
    const n = this.itemIds[String(id)];
    return n ? `item_${n}` : this.ids.items[String(id)];
  }
  abilityName(id: number): string | undefined {
    return this.ids.abilities[String(id)] ?? this.abilityIds[String(id)];
  }
  abilityDisplay(internal: string): string {
    return this.abilities[internal]?.dname ?? internal;
  }
  /** Newest patch, from the game's own patch notes (includes letter patches), else OpenDota. */
  latestPatch(): string {
    return this.patch?.current || this.patches.at(-1)?.name || "";
  }
  /**
   * When the current major patch came out (unix seconds), from OpenDota's patch list ("7.42a" counts from 7.42).
   * Undefined when OpenDota's list doesn't have it yet.
   */
  patchStart(): number | undefined {
    const major = /^\d+\.\d+/.exec(this.latestPatch())?.[0];
    const p = major ? this.patches.find((x) => x.name === major) : undefined;
    if (p) {
      const t = Date.parse(p.date);
      return Number.isFinite(t) ? Math.floor(t / 1000) : undefined;
    }
    // OpenDota hasn't listed the patch yet, so it's only days old: the game client's build date is close enough.
    return major ? clientBuildTime() : undefined;
  }
  /** Primary attribute pool name used by neutral enhancements. */
  attributePool(id: number): string {
    return ({ str: "strength", agi: "agility", int: "intelligence", all: "universal" } as Record<string, string>)[this.primaryAttr(id)] ?? "universal";
  }
}

/** The game client's build time from knowledge/game/steam.inf (VersionDate + VersionTime, taken as UTC). */
export function clientBuildTime(file = "knowledge/game/steam.inf"): number | undefined {
  if (!existsSync(file)) return undefined;
  const inf = Object.fromEntries(readFileSync(file, "utf8").split(/\r?\n/).map((l) => l.split("=")).filter((p) => p.length === 2));
  const t = Date.parse(`${inf.VersionDate} ${inf.VersionTime ?? "00:00:00"} UTC`);
  return Number.isFinite(t) ? Math.floor(t / 1000) : undefined;
}
