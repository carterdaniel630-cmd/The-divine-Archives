// usage: node tools/swarm-cull-check.js [docs] [secs]   (needs Playwright; headless, SwiftShader; not a verify-*.js, so the
//        facts workflow, which has no browser, does not run it). SWARM_ONLY=id,id checks only those areas.
//        NEG=1 is the negative control: every swarm's own shader reach is set to 0 before the run, so the check must FAIL
//        wherever the shader carries a vertex past the bare sphere (it proves the check can see an overshoot).
// Culling bounds for the creatures' swarms (VR-STATUS Next 7; fauna.js swarmBounds). Fish schools, flocks, insects and
// fireflies used to be drawn at every heading, facing away included. In each area below, the world is stepped for SECS
// of world time (the same world.update the frame loop calls, without drawing) and after every 1/60 s step:
//  1. every swarm that has moved is culled on its own bounds (frustumCulled on), none left drawn at every heading;
//  2. no vertex of any instance, carried as far as its vertex shader can carry it (the fish's tail swing, the wing beat,
//     the fireflies' drift and sprite), times the instance's largest scale, reaches outside the bounding sphere three.js
//     culls it on, in world space (the reach is re-derived from the shader's formula by app.js __MU.swarmBounds, not
//     read from the swarm);
//  3. every swarm was drawn once, unculled, when its area first was (so it is uploaded then, not mid-walk);
//  4. 0 script errors.
// Areas: the three VR pilot grounds, the Bronze Age corridor between them, and one area for each swarm kind left
// (hall pool koi, bats in a cave, songbirds and butterflies by a brook, the fireflies and the crane, a pond, a lake).
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", SECS = +(process.argv[3] || 20), PORT = 8798;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); s.end(d); }); });

// [area id, teleport target, what lives there]
const AREAS = [
  ["ch02", "ch02", "Egypt (VR pilot): tilapia, kingfishers, butterflies"],
  ["ch03", "ch03", "Mesopotamia (VR pilot): kingfishers, dragonflies"],
  ["cor:02-bronze-age", "@02-bronze-age", "Bronze Age corridor (VR pilot route): trout"],
  ["hall", "@hall", "entrance hall pool: koi"],
  ["ch41", "ch41", "painted caves: bats"],
  ["ch11", "ch11", "forest brook: trout, songbirds, butterflies"],
  ["ch25", "ch25", "mist brook: koi, fireflies, crane"],
  ["ch52", "ch52", "pond: koi, dragonflies, butterflies"],
  ["ch16", "ch16", "lake: fish"],
];
const only = process.env.SWARM_ONLY ? process.env.SWARM_ONLY.split(",") : null, NEG = process.env.NEG === "1";
const fails = [];
const check = (ok, what) => { console.log(`  ${ok ? "ok  " : "FAIL"} ${what}`); if (!ok) fails.push(what); };

(async () => {
  await new Promise((r) => srv.listen(PORT, r));
  for (const [id, target, what] of AREAS) {
    if (only && !only.includes(id)) continue;
    console.log(`\n${id} (${what})${NEG ? " [negative control: reach 0]" : ""}`);
    const b = await chromium.launch();   // a fresh browser per area: SwiftShader's memory is not handed back between pages
    const page = await b.newPage({ viewport: { width: 960, height: 600 } });
    const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e) e.click(); });
    await page.evaluate((t) => window.__MU.teleport(t), target);
    await page.waitForFunction((i) => window.__MU.swarmBounds && !!window.__MU.swarmBounds(i, 0), id, { timeout: 120000 }).catch(() => {});
    // each swarm's first draw is unculled (it uploads the swarm when its area is first drawn; fauna.js primeDraw)
    const primed = await page.waitForFunction((i) => { const q = window.__MU.swarmBounds(i, 0); return q && q.unprimed === 0 ? q : false; }, id, { timeout: 60000 }).then((h) => h.jsonValue()).catch(() => null);
    check(!!primed && primed.swarms.length > 0, `${id}: every swarm was drawn once when its area was, so it is on the graphics card before it can fly or swim into view${primed ? "" : " (still waiting for a first draw after 60 s)"}`);
    if (NEG) await page.evaluate((i) => window.__MU.swarmReachZero(i), id).catch(() => {});
    let r = null; try { r = await page.evaluate(([i, s]) => window.__MU.swarmBounds && window.__MU.swarmBounds(i, s), [id, SECS]); }
    catch (e) { check(false, `${id}: measured (the headless browser failed: ${String(e).split("\n")[0]}; re-run with SWARM_ONLY=${id})`); await b.close().catch(() => {}); continue; }
    if (!r) { check(false, `${id}: its swarms were built and measured`); await b.close(); continue; }
    const S = r.swarms, worst = S.reduce((a, s) => Math.max(a, s.over), -Infinity);
    console.log(`      ${S.map((s) => `${s.kind}×${s.n} r ${s.r} m, nearest ${(-s.over).toFixed(3)} m from the edge`).join("; ")}`);
    check(S.length > 0 && r.culledOff === 0, `${id}: ${S.length} swarm${S.length === 1 ? "" : "s"}, all culled on their own bounds (${r.culledOff} still drawn at every heading)`);
    check(S.length > 0 && worst <= 1e-4, `${id}: no vertex at its furthest shader reach leaves its sphere over ${SECS} s (worst ${worst > 0 ? (worst * 100).toFixed(1) + " cm OUTSIDE" : (-worst).toFixed(3) + " m inside"})`);   // 0.1 mm: float rounding
    check(errors.length === 0, `${id}: 0 script errors${errors.length ? ": " + errors.slice(0, 2).join(" | ") : ""}`);
    await b.close();
  }
  srv.close();
  console.log(fails.length ? `\n${fails.length} FAILED` : "\nall swarm culling checks pass");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
