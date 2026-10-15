// Cuts a release: sets the version in package.json, turns "## [Unreleased]" in CHANGELOG.md into
// "## [x.y.z] - DD/MM/YYYY" (with a fresh empty Unreleased section above it), commits and tags vx.y.z.
// Pushing the tag makes .github/workflows/release.yml publish a GitHub release with that changelog section.
//   npm run release -- 1.0.0          an exact version
//   npm run release -- patch|minor|major
//   add --push to push the commit and tag straight away
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

/** Next version from the current one: an exact x.y.z, or patch / minor / major. */
export function nextVersion(current: string, wanted: string): string {
  if (/^\d+\.\d+\.\d+$/.test(wanted)) return wanted;
  const [ma, mi, pa] = current.split(".").map(Number);
  if (wanted === "major") return `${ma + 1}.0.0`;
  if (wanted === "minor") return `${ma}.${mi + 1}.0`;
  if (wanted === "patch") return `${ma}.${mi}.${pa + 1}`;
  throw new Error(`Version must be x.y.z, patch, minor or major (got "${wanted}").`);
}

/** CHANGELOG.md with [Unreleased] renamed to the release, and a new empty [Unreleased] above it. */
export function releaseChangelog(text: string, version: string, date: Date): string {
  const i = text.indexOf("## [Unreleased]");
  if (i < 0) throw new Error('CHANGELOG.md has no "## [Unreleased]" section.');
  const next = text.indexOf("\n## [", i + 1);
  const body = text.slice(i + "## [Unreleased]".length, next < 0 ? undefined : next).trim();
  if (!body) throw new Error("Nothing under [Unreleased] in CHANGELOG.md: there is nothing to release.");
  const d = `${String(date.getUTCDate()).padStart(2, "0")}/${String(date.getUTCMonth() + 1).padStart(2, "0")}/${date.getUTCFullYear()}`;
  return `${text.slice(0, i)}## [Unreleased]\n\n## [${version}] - ${d}${text.slice(i + "## [Unreleased]".length)}`;
}

/** The changelog section for one version (used for the GitHub release notes). */
export function changelogSection(text: string, version: string): string {
  const start = text.indexOf(`## [${version}]`);
  if (start < 0) return "";
  const end = text.indexOf("\n## [", start + 1);
  return text.slice(text.indexOf("\n", start) + 1, end < 0 ? undefined : end).trim();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const wanted = args.find((a) => !a.startsWith("--"));
  if (!wanted) {
    console.log("Usage: npm run release -- <x.y.z|patch|minor|major> [--push]");
    process.exit(1);
  }
  const git = (...a: string[]) => execFileSync("git", a, { encoding: "utf8" }).trim();
  if (git("status", "--porcelain")) throw new Error("Commit or stash your changes first: the release commit should only contain the version bump.");
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const version = nextVersion(pkg.version, wanted);
  if (git("tag", "--list", `v${version}`)) throw new Error(`Tag v${version} already exists.`);
  writeFileSync("CHANGELOG.md", releaseChangelog(readFileSync("CHANGELOG.md", "utf8"), version, new Date()));
  pkg.version = version;
  writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");
  git("add", "package.json", "CHANGELOG.md");
  git("commit", "-m", `Release v${version}`);
  git("tag", "-a", `v${version}`, "-m", `v${version}`);
  console.log(`Released v${version} (commit + tag).`);
  if (args.includes("--push")) {
    git("push");
    git("push", "origin", `v${version}`);
    console.log("Pushed. GitHub will publish the release in a minute (Actions > Release).");
  } else console.log(`Push with: git push && git push origin v${version}`);
}
