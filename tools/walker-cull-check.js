// usage: node tools/walker-cull-check.js [docs] [secs]   (needs Playwright; headless, SwiftShader; not a verify-*.js, so the
//        facts workflow, which has no browser, does not run it). WALK_ONLY=id,id checks only those areas.
//        NEG=1 is the negative control: each walker's per-frame refit is switched off and its sphere left at the bare rest
//        pose, so the check must FAIL wherever a bone carries a vertex past it (it proves the check can see an overshoot).
// Culling bounds for the walkers (VR-STATUS Next 6; fauna.js walkerBounds). Cats, lizards, waders, crabs, frogs, turtles,
// scorpions, ravens, the owl, hares and mice used to be drawn at every heading, facing away included. In each area
// below, the world is stepped for SECS of world time (the same world.update the frame loop calls, without drawing) and
// after every 1/60 s step:
//  0. every walker has been drawn once, unculled, when its area was first drawn (it is uploaded then, not mid-walk);
//  1. every walker is culled on its own bounds (frustumCulled on), none left drawn at every heading;
//  2. every vertex, skinned by three.js's own getVertexPosition (bones, weights, bindMatrixInverse), lies inside the
//     sphere three.js culls that walker on (app.js __MU.walkerBounds; the bones' spheres are not used to check);
//  3. every vertex's skin weights sum to 1 (the hull argument in fauna.js needs it);
//  4. 0 script errors.
// Areas: the VR pilot rooms ch02 and ch03, and one room for each other walker kind.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", SECS = +(process.argv[3] || 20), PORT = 8796;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); s.end(d); }); });

// [area id, teleport target, what walks there]
const AREAS = [
  ["ch02", "ch02", "Egypt (VR pilot): cats, lizards, ibis"],
  ["ch03", "ch03", "Mesopotamia (VR pilot): heron"],
  ["ch08", "ch08", "crabs"],
  ["ch20", "ch20", "frogs"],
  ["ch09", "ch09", "turtles"],
  ["ch07", "ch07", "scorpions"],
  ["ch14", "ch14", "ravens on the ground"],
  ["ch15", "ch15", "the owl"],
  ["ch38", "ch38", "hares"],
  ["ch42", "ch42", "mice"],
  ["ch12", "ch12", "crane"],
];
const only = process.env.WALK_ONLY ? process.env.WALK_ONLY.split(",") : null, NEG = process.env.NEG === "1";
const fails = [];
const check = (ok, what) => { console.log(`  ${ok ? "ok  " : "FAIL"} ${what}`); if (!ok) fails.push(what); };

(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  for (const [id, target, what] of AREAS) {
    if (only && !only.includes(id)) continue;
    console.log(`\n${id} (${what})${NEG ? " [negative control: refit off, rest-pose sphere]" : ""}`);
    const b = await chromium.launch();   // a fresh browser per area: SwiftShader's memory is not handed back between pages
    const page = await b.newPage({ viewport: { width: 960, height: 600 } });
    const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e) e.click(); });
    await page.evaluate((t) => window.__MU.teleport(t), target);
    await page.waitForFunction((i) => window.__MU.walkerBounds && !!window.__MU.walkerBounds(i, 0), id, { timeout: 120000 }).catch(() => {});
    // each walker's first draw is unculled (it uploads the walker when its area is first drawn, review site:pr250/7)
    const primed = await page.waitForFunction((i) => { const q = window.__MU.walkerBounds(i, 0); return q && q.unprimed === 0 ? q : false; }, id, { timeout: 60000 }).then((h) => h.jsonValue()).catch(() => null);
    check(!!primed && primed.walkers.length > 0, `${id}: every walker was drawn once when its area was, so it is on the graphics card before it can walk into view${primed ? "" : " (still waiting for a first draw after 60 s)"}`);
    let r = null; try { r = await page.evaluate(([i, s, n]) => window.__MU.walkerBounds && window.__MU.walkerBounds(i, s, n), [id, SECS, NEG]); }
    catch (e) { check(false, `${id}: measured (the headless browser failed: ${String(e).split("\n")[0]}; re-run with WALK_ONLY=${id})`); await b.close().catch(() => {}); continue; }
    if (!r) { check(false, `${id}: its walkers were built and measured`); await b.close(); continue; }
    const W = r.walkers, worst = W.reduce((a, s) => Math.max(a, s.over), -Infinity);
    console.log(`      ${W.map((s) => `${s.name} (${s.n} vertices) r ${s.r} m, nearest ${(-s.over).toFixed(4)} m from the edge`).join("; ")}`);
    check(W.length > 0 && r.culledOff === 0, `${id}: ${W.length} walker${W.length === 1 ? "" : "s"}, all culled on their own bounds (${r.culledOff} still drawn at every heading)`);
    check(W.length > 0 && worst <= 1e-4, `${id}: no skinned vertex leaves its sphere over ${SECS} s (worst ${worst > 0 ? (worst * 100).toFixed(2) + " cm OUTSIDE" : (-worst).toFixed(4) + " m inside"})`);   // 0.1 mm: float rounding
    check(r.wsum <= 1e-5, `${id}: every vertex's skin weights sum to 1 (worst |sum - 1| ${r.wsum})`);
    check(errors.length === 0, `${id}: 0 script errors${errors.length ? ": " + errors.slice(0, 2).join(" | ") : ""}`);
    await b.close();
  }
  srv.close();
  console.log(fails.length ? `\n${fails.length} FAILED` : "\nall walker culling checks pass");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
