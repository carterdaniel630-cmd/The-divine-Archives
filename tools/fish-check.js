// usage: node tools/fish-check.js [docs] [secs]   (needs Playwright; headless, SwiftShader; not a verify-*.js, so the
// facts workflow, which has no browser, does not run it)
// Fish stay in the water (Carter's 2026-12-06 headset walk, item 3: "fish in some hallways look like they are out of
// the water, moving around"; handoff/order-2026-12-06-carter-vr-walk-evening.md). In each area below, the fish are
// stepped for SECS of world time (the same world.update the frame loop calls, without drawing) and, every 1/60 s:
//  1. while a fish swims (not in a leap), its highest point (dorsal fin, tail, with the swim's pitch) stays at least
//     CLR below the water's surface, and its lowest point does not go into the bed by more than BED;
//  2. a fish is never over dry ground (ground above the water level) while it swims;
//  3. every leap comes down in water (no fish left stranded on a bank);
//  4. the area still has its fish (a school was built; it was not dropped for want of water);
//  5. 0 script errors.
// Every area that keeps fish in ENV (docs/museum/world.js) is a kind of ground: brook (the nine Age corridors), river,
// pool, pond, lake, shore, zen, marsh, nile. One area of each, plus all three VR pilot grounds.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", SECS = +(process.argv[3] || 90), PORT = 8796;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); s.end(d); }); });

// [area id, teleport target, ground]
const AREAS = [
  ["cor:02-bronze-age", "@02-bronze-age", "brook, at your feet (VR pilot)"],
  ["ch02", "ch02", "nile, at your feet (VR pilot)"],
  ["ch03", "ch03", "marsh, at your feet (VR pilot)"],
  ["cor:01-prehistory", "@01-prehistory", "brook, under glass"],
  ["hall", "@hall", "pool"],
  ["ch05", "ch05", "river"],
  ["ch09", "ch09", "pond"],
  ["ch16", "ch16", "lake"],
  ["ch43", "ch43", "lake (axolotls)"],
  ["ch08", "ch08", "shore"],
  ["ch54", "ch54", "zen (no fish expected: see NONE)"],
  ["ch11", "ch11", "forestbrook"],
  // beds dug deeper so the fish keep their natural lengths (Carter 2026-12-07 "b"): the lengths line reports them
  ["ch12", "ch12", "brook (trout)"],
  ["ch25", "ch25", "brook (koi)"],
  ["ch20", "ch20", "pond"],
];
const CLR = 0.015, BED = 0.02;   // CLR matches fauna.js fishSchool (1.5 cm under the surface)
// zen ground (ch54, ch71) lists koi but its pool is about 4 cm deep (world.js BIOME.zen: bed -0.98, water -0.94), too
// shallow for any fish; before this check its school was never built either (it asked for 14 cm of water). Reported,
// not hidden: making koi swim there means a deeper pool, a change to how the room looks.
const NONE = ["ch54"];
const only = process.env.FISH_ONLY ? process.env.FISH_ONLY.split(",") : null;
const fails = [];
const check = (ok, what) => { console.log(`  ${ok ? "ok  " : "FAIL"} ${what}`); if (!ok) fails.push(what); };

(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  for (const [id, target, ground] of AREAS) {
    if (only && !only.includes(id)) continue;
    console.log(`\n${id} (${ground})`);
    const b = await chromium.launch();   // a fresh browser per area: SwiftShader's memory is not handed back between pages
    const page = await b.newPage({ viewport: { width: 960, height: 600 } });
    const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e) e.click(); });
    await page.evaluate((t) => window.__MU.teleport(t), target);
    await page.waitForFunction((i) => { const r = window.__MU.fish(i, 0); return r && r.schools != null; }, id, { timeout: 120000 }).catch(() => {});
    let r = null; try { r = await page.evaluate(([i, s]) => window.__MU.fish(i, s), [id, SECS]); }
    catch (e) { check(false, `${id}: measured (the headless browser failed: ${String(e).split("\n")[0]}; re-run with FISH_ONLY=${id})`); await b.close().catch(() => {}); continue; }
    if (!r) { check(false, `${id}: its ground was built`); await b.close(); continue; }
    if (NONE.includes(id)) { check(r.schools === 0, `${id}: no fish, as expected (its pool is too shallow; NONE)`); check(errors.length === 0, `${id}: 0 script errors`); await b.close(); continue; }
    check(r.schools > 0, `${id}: has its fish (${r.schools} school${r.schools === 1 ? "" : "s"}, ${(r.fish || []).length} fish)`);
    if (r.schools > 0) {
      const F = r.fish, mx = (k) => Math.max(...F.map((f) => f[k]));
      const above = mx("above"), into = mx("into"), dry = F.reduce((a, f) => a + f.dry, 0), leaps = F.reduce((a, f) => a + f.leaps, 0), landDry = F.reduce((a, f) => a + f.landDry, 0);
      console.log(`      water y ${r.waterY.toFixed(3)}, feet ${r.feet}, lengths ${F.map((f) => f.len.toFixed(2)).join(" ")}`);
      console.log(`      per fish, highest point above the surface (cm): ${F.map((f) => (f.above * 100).toFixed(1)).join(" ")}`);
      check(above <= -CLR, `${id}: every swimming fish stays under the surface (worst: highest point ${(above * 100).toFixed(1)} cm ${above > 0 ? "ABOVE" : "below"} it; needs ≥ ${CLR * 100} cm below)`);
      check(into <= BED, `${id}: no swimming fish sinks into the bed (worst ${(into * 100).toFixed(1)} cm into it; allowed ${BED * 100})`);
      check(dry === 0, `${id}: no fish over dry ground while swimming (${dry} fish-frames)`);
      check(landDry === 0, `${id}: every leap comes down in water (${leaps} leaps, ${landDry} landed on dry ground)`);
    }
    check(errors.length === 0, `${id}: 0 script errors${errors.length ? ": " + errors.slice(0, 2).join(" | ") : ""}`);
    await b.close();
  }
  srv.close();
  console.log(fails.length ? `\n${fails.length} FAILED` : "\nall fish checks pass");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
