import { getJson } from "./http.js";

const BASE = "https://dota2protracker.com";
const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  Referer: `${BASE}/`,
  Accept: "application/json",
};
const TTL = 30 * 60 * 1000;

export const POSITIONS = ["pos 1", "pos 2", "pos 3", "pos 4", "pos 5"] as const;
export const POSITION_LABELS: Record<string, string> = {
  "pos 1": "Carry",
  "pos 2": "Mid",
  "pos 3": "Offlane",
  "pos 4": "Soft Support",
  "pos 5": "Hard Support",
};

// Loosely typed: the D2PT payload is undocumented and drifts.
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface D2PTBuild {
  hero_id: number;
  position: string;
  num_matches?: number;
  num_wins?: number;
  win_rate?: number;
  updated_at?: string;
  build_data: any;
}

export interface HeroListEntry {
  hero_id: number;
  [k: string]: any;
}

const get = <T>(path: string, name: string) =>
  getJson<T>(`${BASE}${path}`, `d2pt_${name}`, { ttlMs: TTL, headers: HEADERS });

export const heroesList = () => get<HeroListEntry[]>("/api/heroes/list", "heroes_list");

export const heroBuilds = (heroId: number, position: string) =>
  get<D2PTBuild[]>(
    `/api/hero/${heroId}/builds?position=${encodeURIComponent(position)}`,
    `builds_${heroId}_${position.replace(" ", "")}`,
  );
