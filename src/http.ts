import { execFile } from "node:child_process";
import { existsSync, rmSync, statSync } from "node:fs";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { homedir } from "node:os";
import { join } from "node:path";

const run = promisify(execFile);
export const CACHE_DIR = join(homedir(), ".cache", "dota-meta-guides");

export class BlockedError extends Error {}

// Cloudflare 403s Node's fetch (TLS fingerprint) but accepts curl.
async function curl(url: string, headers: Record<string, string>, body?: string) {
  const args = ["-sS", "--compressed", "-L", "--max-time", "60", "-w", "\n%{http_code}"];
  for (const [k, v] of Object.entries(headers)) args.push("-H", `${k}: ${v}`);
  if (body !== undefined) args.push("-X", "POST", "--data-binary", body);
  args.push(url);
  let stdout: string;
  try {
    ({ stdout } = await run("curl", args, { maxBuffer: 256 * 1024 * 1024 }));
  } catch (e) {
    // Node's message repeats the whole command line, headers (and so tokens) included: report curl's own error only.
    const err = e as { stderr?: string; code?: number };
    throw new Error(`${url} -> ${(err.stderr ?? "").trim() || `curl failed (exit ${err.code ?? "?"})`}`);
  }
  const i = stdout.lastIndexOf("\n");
  return { status: Number(stdout.slice(i + 1)), body: stdout.slice(0, i) };
}

let lastRequest = 0;
/** Waits before each try of a GET: the first at once, then two retries. */
export const RETRY_WAITS_MS = [0, 5_000, 20_000];

type FetchOpts = { ttlMs: number; delayMs?: number; headers?: Record<string, string> };

/** Cached, rate-limited GET returning the raw body. */
export async function getText(url: string, cacheName: string, opts: FetchOpts, ext = "txt"): Promise<string> {
  const file = join(CACHE_DIR, `${cacheName}.${ext}`);
  try {
    const s = await stat(file);
    if (Date.now() - s.mtimeMs < opts.ttlMs) return await readFile(file, "utf8");
  } catch {
    /* cache miss */
  }

  const wait = (opts.delayMs ?? 1000) - (Date.now() - lastRequest);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  // A server error (5xx) or a dropped connection is usually brief: try again after 5 s, then 20 s. One 503 from
  // raw.githubusercontent.com failed the whole daily build on 27/12/2026. 429s are left to the callers' own waits.
  let status = 0;
  let body = "";
  for (const [attempt, pause] of RETRY_WAITS_MS.entries()) {
    if (pause) await new Promise((r) => setTimeout(r, pause));
    try {
      ({ status, body } = await curl(url, opts.headers ?? {}));
    } catch (e) {
      if (attempt === RETRY_WAITS_MS.length - 1) throw e;
      continue;
    } finally {
      lastRequest = Date.now();
    }
    if (status < 500) break;
  }
  if (status === 403)
    throw new BlockedError(`${url} returned 403 (bot protection). Run from a home connection, not a VPN/datacenter.`);
  if (status < 200 || status >= 300) throw new Error(`${url} -> HTTP ${status}`);
  await mkdir(join(file, ".."), { recursive: true });
  await writeFile(file, body);
  return body;
}

/** Cached, rate-limited JSON GET. */
export async function getJson<T>(url: string, cacheName: string, opts: FetchOpts): Promise<T> {
  return JSON.parse(await getText(url, cacheName, opts, "json"));
}

/** Rate-limited POST returning parsed JSON (not cached). Used for STRATZ's GraphQL API. */
export async function postJson<T>(url: string, body: unknown, headers: Record<string, string>, delayMs = 1000): Promise<T> {
  const wait = delayMs - (Date.now() - lastRequest);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const res = await curl(url, { "Content-Type": "application/json", ...headers }, JSON.stringify(body));
  lastRequest = Date.now();
  if (res.status < 200 || res.status >= 300) throw new Error(`${url} -> HTTP ${res.status}: ${res.body.slice(0, 300)}`);
  return JSON.parse(res.body) as T;
}

export const cachePath = (cacheName: string, ext = "json") => join(CACHE_DIR, `${cacheName}.${ext}`);
/** How long ago a cache entry was written, or undefined if there is none. */
export function cacheAgeMs(cacheName: string, ext = "json"): number | undefined {
  try {
    return Date.now() - statSync(cachePath(cacheName, ext)).mtimeMs;
  } catch {
    return undefined;
  }
}
export function dropCache(cacheName: string, ext = "json") {
  rmSync(cachePath(cacheName, ext), { force: true });
}

/** True if this cache entry exists (used to count only real network requests against a budget). */
export const isCached = (cacheName: string, ext = "json") => existsSync(join(CACHE_DIR, `${cacheName}.${ext}`));
