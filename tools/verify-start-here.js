#!/usr/bin/env node
/* ==========================================================================
   verify-start-here.js: the front page's "Start here" reading paths match the chapters.

   For every chapter listed in a path (docs/index.html, section [data-paths]):
   - the chapter exists in docs/assets/data.js and its page docs/chapters/<id>.html exists;
   - the title shown is the chapter's title in data.js;
   - the label shown is "Age <numeral>" for the chapter's era, or "Theme" for a theme chapter;
   - no chapter appears twice in the same path.
   Also: the paths' script only reads the visitor ledger (no setItem / removeItem on it).
   Exit 1 on any failure.
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "docs/index.html"), "utf8");
global.window = {};
// data.js assigns window.ARCHIVE
eval(fs.readFileSync(path.join(ROOT, "docs/assets/data.js"), "utf8"));
const byId = {};
for (const c of window.ARCHIVE.chapters) byId[c.id] = c;

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&rsquo;/g, "\u2019");
const fails = [];

const start = html.indexOf("data-paths>");
const end = html.indexOf("</section>", start);
if (start < 0 || end < 0) {
  console.log("verify-start-here: no [data-paths] section on the front page; nothing to check.");
  process.exit(0);
}
const block = html.slice(start, end);
const paths = block.split('<article class="fd-path').slice(1);
let n = 0;
paths.forEach((p, i) => {
  const seen = {};
  const re = /<li data-ch="(ch\d+)"><a href="chapters\/(ch\d+)\.html"><span class="t">([^<]+)<\/span><span class="era">([^<]+)<\/span>/g;
  let m, count = 0;
  while ((m = re.exec(p))) {
    count++; n++;
    const [, id, href, title, label] = m;
    const c = byId[id];
    if (id !== href) fails.push(`path ${i + 1}: ${id} links to ${href}`);
    if (!c) { fails.push(`path ${i + 1}: ${id} is not in data.js`); continue; }
    if (!fs.existsSync(path.join(ROOT, "docs/chapters", id + ".html"))) fails.push(`path ${i + 1}: docs/chapters/${id}.html missing`);
    if (unesc(title) !== c.title) fails.push(`path ${i + 1}: ${id} shows "${unesc(title)}", data.js says "${c.title}"`);
    const want = c.kind === "theme" || !c.era ? "Theme" : "Age " + ROMAN[parseInt(c.era, 10)];
    if (label !== want) fails.push(`path ${i + 1}: ${id} labelled "${label}", should be "${want}"`);
    if (seen[id]) fails.push(`path ${i + 1}: ${id} listed twice`);
    seen[id] = 1;
  }
  const lis = (p.match(/<li\b/g) || []).length;
  if (lis !== count) fails.push(`path ${i + 1}: ${lis} list items but ${count} in the expected form`);
});
if (paths.length !== 3) fails.push(`expected 3 paths, found ${paths.length}`);

const sIdx = html.indexOf("start here: tick the chapters");
const sEnd = html.indexOf("</script>", sIdx);
if (sIdx < 0) fails.push("the paths' script is missing");
else if (/setItem|removeItem|clear\(\)/.test(html.slice(sIdx, sEnd))) fails.push("the paths' script writes to storage; it must only read");

if (fails.length) {
  console.log("verify-start-here: FAILED\n  " + fails.join("\n  "));
  process.exit(1);
}
console.log(`verify-start-here: ${paths.length} paths, ${n} chapters, all match data.js.`);
