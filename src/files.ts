// Writes a generated data file only when its content really changed. The game data files are committed to git, so
// rewriting one just to update its date leaves a local change on the user's PC that makes `git pull` refuse to run.
import { existsSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

/** Dates that change on every run and shouldn't count as a change. */
const STAMP = /"(?:fetchedAt|checkedAt|savedAt)":\s*"[^"]*"/g;
const withoutStamps = (s: string) => s.replace(STAMP, "").replace(/\r\n/g, "\n");

/** Returns true if the file was written. */
export async function writeIfChanged(file: string, text: string): Promise<boolean> {
  if (existsSync(file) && withoutStamps(readFileSync(file, "utf8")) === withoutStamps(text)) return false;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
  return true;
}
