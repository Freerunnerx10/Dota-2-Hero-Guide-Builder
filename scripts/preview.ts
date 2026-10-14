// Preview guides in a browser.
//   npm run preview -- <file.build>        -> an .html page next to the file
//   npm run preview -- <folder>            -> output/preview/index.html for every guide in that folder
//   npm run preview                        -> your Steam guides folder (or output/guides) -> output/preview/index.html
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { basename, join } from "node:path";
import { Constants } from "../src/constants.js";
import { steamGuidesDir } from "../src/install.js";
import { previewHtml, writePreviewSite } from "../src/preview.js";

export { previewHtml };

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const c = await Constants.load();
  const arg = process.argv[2];
  if (arg && (await stat(arg)).isFile()) {
    const out = arg.replace(/\.build$/, "") + ".html";
    await writeFile(out, previewHtml(c, await readFile(arg, "utf8"), basename(arg)));
    console.log(`Wrote ${out}`);
  } else {
    const dir = arg ?? steamGuidesDir() ?? "output/guides";
    const files = (await readdir(dir)).filter((f) => f.endsWith(".build"));
    const entries = await Promise.all(files.map(async (file) => ({ file, text: await readFile(join(dir, file), "utf8") })));
    const outDir = "output/preview"; // never inside the guides folder (it may be your Steam folder)
    const index = await writePreviewSite(c, entries, outDir, "Guide Previews", `${files.length} guides in ${dir}`);
    console.log(`Wrote ${index} (${files.length} guides)`);
  }
}
