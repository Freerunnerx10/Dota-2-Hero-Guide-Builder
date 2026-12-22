import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, writeFile, copyFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { contentKey, installGuides, readGuide } from "../src/install.js";
import type { Guide } from "../src/guide.js";

const PUBLISHED_ID = "0x000000003F8B2C1A";

function axeGuide(overviewTail = ""): Guide {
  return {
    hero: "axe",
    title: "Axe Offlane · Pos 3 · 51% WR",
    overview: `Axe Offlane · Pos 3 · 51% WR\nSKILL ORDER\n1. Battle Hunger${overviewTail}\n\nGuide and data updated: 14/10/2026 05:00 UTC`,
    role: "#DOTA_HeroGuide_Role_OffLane",
    gameplayVersion: "7.41f",
    itemCategories: [{ title: "#DOTA_Item_Build_Starting_Items", items: ["item_tango", "item_branches"] }],
    abilityOrder: new Map([[1, "axe_battle_hunger"]]),
    itemTooltips: new Map([["item_tango", "Regen"]]),
    abilityTooltips: new Map(),
    id: 1600002300,
  };
}

/** A Steam guides folder holding the repo's real Axe guide, marked as published, plus an unpublished copy. */
async function steamFolder() {
  const dir = await mkdtemp(join(tmpdir(), "guides-"));
  const real = await readFile("output/guides/axe_1600002300.build", "utf8");
  const published = real
    .replace('"AssociatedWorkshopItemID"\t\t"0x0000000000000000"', `"AssociatedWorkshopItemID"\t\t"${PUBLISHED_ID}"`)
    .replace('"GuideRevision"\t\t"1"', '"GuideRevision"\t\t"7"');
  await writeFile(join(dir, "axe_1712345678.build"), published); // name Steam might give it
  await copyFile("output/guides/axe_1600002300.build", join(dir, "axe_1600002300.build")); // unpublished duplicate
  return dir;
}

test("reads the real guide format", async () => {
  const g = readGuide("x.build", await readFile("output/guides/axe_1600002300.build", "utf8"))!;
  assert.equal(g.hero, "axe");
  assert.equal(g.position, 3);
  assert.equal(g.meta.workshopId, "0x0000000000000000");
});

test("updates the published guide in place and keeps its Workshop ID", async () => {
  const dir = await steamFolder();
  const backups = join(dir, "..", `backups-${Date.now()}`);
  const [r] = await installGuides([axeGuide()], dir, { backupDir: backups, now: 1_800_000_000 });
  assert.equal(r.status, "updated");
  assert.equal(r.file, "axe_1712345678.build");
  assert.deepEqual(r.duplicates, ["axe_1600002300.build"]);
  const after = readGuide(r.file, await readFile(join(dir, r.file), "utf8"))!;
  assert.equal(after.meta.workshopId, PUBLISHED_ID);
  assert.equal(after.meta.revision, 8);
  assert.equal(after.title, "Axe Offlane · Pos 3 · 51% WR");
  assert.deepEqual((await readdir(dir)).sort(), ["axe_1600002300.build", "axe_1712345678.build"], "nothing created or deleted");
  assert.equal((await readdir(backups)).length, 1);
});

test("leaves a guide alone when only the date would change", async () => {
  const dir = await steamFolder();
  await installGuides([axeGuide()], dir, { now: 1_800_000_000 });
  const before = await readFile(join(dir, "axe_1712345678.build"), "utf8");
  const g = axeGuide();
  g.overview = g.overview.replace("14/10/2026 05:00", "15/10/2026 09:30");
  const [r] = await installGuides([g], dir, { now: 1_800_090_000 });
  assert.equal(r.status, "unchanged");
  assert.equal(await readFile(join(dir, "axe_1712345678.build"), "utf8"), before);
});

test("--force-update rewrites a guide even when nothing changed", async () => {
  const dir = await steamFolder();
  await installGuides([axeGuide()], dir, { now: 1_800_000_000 });
  const [r] = await installGuides([axeGuide()], dir, { now: 1_800_090_000, force: true });
  assert.equal(r.status, "updated");
});

test("dry run writes nothing", async () => {
  const dir = await steamFolder();
  const before = await readFile(join(dir, "axe_1712345678.build"), "utf8");
  const [r] = await installGuides([axeGuide(" changed")], dir, { dryRun: true });
  assert.equal(r.status, "would-update");
  assert.equal(await readFile(join(dir, "axe_1712345678.build"), "utf8"), before);
});

test("creates a new file only when no guide exists for that hero and position", async () => {
  const dir = await steamFolder();
  const g = { ...axeGuide(), title: "Axe Carry · Pos 1 · 50% WR", id: 1600002100 };
  const [r] = await installGuides([g], dir);
  assert.equal(r.status, "new");
  assert.equal(r.file, "axe_1600002100.build");
});

test("contentKey ignores timestamps, ids and the footer", () => {
  const a = '\t"TimeUpdated"\t\t"0x1"\n\t"Title"\t\t"x"\nData updated: 2026-10-11"';
  const b = '\t"TimeUpdated"\t\t"0x2"\n\t"Title"\t\t"x"\nGuide and data updated: 14/10/2026 05:00 UTC"';
  assert.equal(contentKey(a), contentKey(b));
});

test("preview page lists every guide with its status from the run", async () => {
  const { mkdtemp, readFile: rf, readdir } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { join: j } = await import("node:path");
  const { Constants } = await import("../src/constants.js");
  const { buildGuide } = await import("../src/builder.js");
  const { renderGuide } = await import("../src/guide.js");
  const { writePreviewSite } = await import("../src/preview.js");
  const { SAMPLE_AXE } = await import("../scripts/sample-guide.js");
  const c = await Constants.load();
  const g = buildGuide(c, SAMPLE_AXE, 0, "7.41f");
  const out = await mkdtemp(j(tmpdir(), "preview-"));
  const index = await writePreviewSite(c, [
    { file: "axe_1600002300.build", text: renderGuide(g), status: "updated" },
    { file: "axe_new.build", text: renderGuide(g), status: "would-create", dropped: ["recent changes"] },
  ], out, "Guide Previews", "test");
  const html = await rf(index, "utf8");
  assert.match(html, /Updated \(1\)/);
  assert.match(html, /Would create \(1\)/);
  assert.match(html, /Left out to fit: recent changes/);
  assert.match(html, /href="guides\/axe_1600002300\.html"/);
  assert.deepEqual((await readdir(j(out, "guides"))).sort(), ["axe_1600002300.html", "axe_new.html"]);
});

test("release: next version, changelog sections", async () => {
  const { nextVersion, releaseChangelog, changelogSection } = await import("../scripts/release.js");
  assert.equal(nextVersion("0.9.3", "patch"), "0.9.4");
  assert.equal(nextVersion("0.9.3", "minor"), "0.10.0");
  assert.equal(nextVersion("0.9.3", "major"), "1.0.0");
  assert.equal(nextVersion("0.9.3", "1.0.0"), "1.0.0");
  const log = "# Changelog\n\n## [Unreleased]\n\n### Added\n- Thing (15/10/2026)\n\n## [0.9.0] - 01/10/2026\n\n### Added\n- Old\n";
  const out = releaseChangelog(log, "1.0.0", new Date("2026-10-15T12:00:00Z"));
  assert.match(out, /## \[Unreleased\]\n\n## \[1\.0\.0\] - 15\/10\/2026\n\n### Added\n- Thing/);
  assert.equal(changelogSection(out, "1.0.0"), "### Added\n- Thing (15/10/2026)");
  assert.throws(() => releaseChangelog("## [Unreleased]\n\n## [0.9.0] - x\n", "1.0.0", new Date()), /Nothing under/);
});

test("the Steam account that last signed in is found from loginusers.vdf", async () => {
  const { mostRecentAccount } = await import("../src/install.js");
  const { mkdtempSync, mkdirSync, writeFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const { tmpdir } = await import("node:os");
  const root = mkdtempSync(join(tmpdir(), "steam-"));
  mkdirSync(join(root, "config"));
  writeFileSync(join(root, "config", "loginusers.vdf"), `"users"
{
	"76561197960265829"
	{
		"AccountName"		"other"
		"MostRecent"		"0"
	}
	"76561198000000001"
	{
		"AccountName"		"me"
		"MostRecent"		"1"
	}
}`);
  assert.equal(mostRecentAccount(root), "39734273");
});

test("skip list: whole heroes and single positions", async () => {
  const { skipRules } = await import("../src/install.js");
  const names: Record<string, string> = { meepo: "meepo", antimage: "antimage", "anti-mage": "antimage" };
  const r = skipRules(["meepo", "Anti-Mage:2", "antimage pos 3", "nobody:1"], (n) => names[n.toLowerCase()]);
  assert.ok(r.skips("meepo", 1) && r.skips("meepo"));
  assert.ok(r.skips("antimage", 2));
  assert.ok(!r.skips("antimage", 1));
  assert.deepEqual(r.unknown, ["antimage pos 3", "nobody:1"]);
});
