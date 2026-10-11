import { execFile } from "node:child_process";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { homedir } from "node:os";
import { join } from "node:path";

const run = promisify(execFile);
export const CACHE_DIR = join(homedir(), ".cache", "dota-meta-guides");

export class BlockedError extends Error {}

// Cloudflare 403s Node's fetch (TLS fingerprint) but accepts curl.
async function curl(url: string, headers: Record<string, string>) {
  const args = ["-sS", "--compressed", "-L", "--max-time", "30", "-w", "\n%{http_code}"];
  for (const [k, v] of Object.entries(headers)) args.push("-H", `${k}: ${v}`);
  args.push(url);
  const { stdout } = await run("curl", args, { maxBuffer: 256 * 1024 * 1024 });
  const i = stdout.lastIndexOf("\n");
  return { status: Number(stdout.slice(i + 1)), body: stdout.slice(0, i) };
}

let lastRequest = 0;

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
  const { status, body } = await curl(url, opts.headers ?? {});
  lastRequest = Date.now();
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