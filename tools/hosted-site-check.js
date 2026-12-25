// usage: node tools/hosted-site-check.js [docs]   (needs Playwright; headless; BASE=<other docs tree> adds part B)
// Checks the Pilgrimage engine's hosted mode (docs/pilgrimage/engine.js host()/stop(); VR-STATUS D-C (b)) inside the
// museum page, flat, and that the site's own page is unchanged:
//  A. in the museum (desktop 1280x720 and phone 390x844): __MU.visitSite("great-pyramid") runs the site on the museum's
//     own renderer (one canvas on the page); the site draws and walks (keys) while the museum's place does not move;
//     walking back into the Vestibule's golden portal ends the visit; the museum is back at the same spot with its bar,
//     its look (renderer settings) and its input; the engine's listeners are gone (keys no longer move it); the GPU
//     memory the visit used is freed (geometries and textures back to the museum's own count), over two visits and a
//     visit stopped while still loading; no script errors;
//  C. leaving while a visit is still starting (desktop, a fresh page each): during the engine's download, during the
//     site's own download (inside host()), while its first section is loading (the engine's frame loop already on the
//     renderer), and on a warm visit at 0 ms and on the next frame. Downloads are held back on purpose so each window is wide and
//     lands the same on any machine. Each time: nothing hosted or built, the museum's look, frame loop (W walks the museum,
//     not the site), listeners and GPU memory are its own again, a later visit still opens and closes, no script errors;
//  B. (with BASE) the site's own page: at fixed places and views, the same draw calls and triangles as BASE, and the
//     same route stops (reduced motion, so each step is a jump): the standalone engine behaves as before.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", BASE = process.env.BASE || null, PORT = +process.env.PORT || 8812;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const serve = (root, port) => http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(root, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(port);
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errorsOf = (page) => { const errs = []; page.on("pageerror", (e) => errs.push(String(e.message || e))); page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errs.push(m.text()); }); return errs; };

// from: the museum hash to start at. slack: textures the first visit may leave, because the museum's own scene uses them
// and they are kept on purpose (stop()'s `keep`): from ch02 that is the golden arch's glow (portal.js GLOW, shared by the
// museum's arch and the Vestibule's), first drawn during the visit; from the entrance hall (#portal) the arch is already
// drawn, so nothing. Later visits must free everything.
async function museum(browser, base, label, ctxOpts, from, slack) {
  console.log(`A. museum, ${label}, from #${from}`);
  const ctx = await browser.newContext(ctxOpts), page = await ctx.newPage(), errs = errorsOf(page), asked = [];
  page.on("request", (r) => asked.push(r.url()));
  await page.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
  await page.goto(base + "/museum.html#" + from, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await sleep(2500);
  const m0 = await page.evaluate(() => window.__MU.state());
  check(!asked.some((u) => /\/pilgrimage\/(engine\.js|stone\.js|sound\.js|sites\/)/.test(u)), "the museum alone downloads none of the engine or the sites (only portal.js, which its own arch uses)");
  // mean brightness of the page as shown (the screenshot decoded in the page itself)
  const lum = async () => { const b64 = (await page.screenshot()).toString("base64"); return page.evaluate(async (d) => { const im = new Image(); im.src = "data:image/png;base64," + d; await im.decode(); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const g = c.getContext("2d"); g.drawImage(im, 0, 0); const p = g.getImageData(0, 0, c.width, c.height).data; let s = 0; for (let i = 0; i < p.length; i += 4) s += p[i] * 0.2126 + p[i + 1] * 0.7152 + p[i + 2] * 0.0722; return s / (p.length / 4); }, b64); };
  const L0 = await lum();
  // the listeners on the page (window, document, the canvas), by type, through the DevTools protocol
  const cdp = await ctx.newCDPSession(page);
  const listeners = async () => { const out = {}; for (const ex of ["window", "document", "document.querySelector('#mu-stage canvas')"]) { const { result } = await cdp.send("Runtime.evaluate", { expression: ex }); const { listeners: L } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId }); for (const l of L) { const k = ex.slice(0, 8) + ":" + l.type; out[k] = (out[k] || 0) + 1; } } return out; };
  const E0 = await listeners();
  // 1. a visit
  const okVisit = await page.evaluate(() => window.__MU.visitSite("great-pyramid"));
  check(okVisit === true, "visitSite returns true");
  await page.waitForFunction(() => window.__PG && window.__PG.state().built.includes("v") && window.__PG.state().calls > 0, null, { timeout: 60000 });
  await sleep(800);
  const p1 = await page.evaluate(() => ({ pg: window.__PG.state(), mu: window.__MU.state(), away: window.__MU.away(), canvases: document.querySelectorAll("canvas").length, bar: document.getElementById("mu-bar").hidden }));
  check(p1.away === "great-pyramid", "the museum knows a site is hosted");
  check(p1.canvases === 1, `one canvas on the page while the site runs (${p1.canvases})`);
  check(p1.pg.calls > 0 && p1.pg.tris > 0, `the site draws on the museum's renderer (${p1.pg.calls} calls, ${p1.pg.tris} triangles)`);
  check(p1.bar === true, "the museum's bar is put away during the visit");
  // 2. walking: forward (W) moves the site's visitor, not the museum's
  await page.keyboard.down("KeyW"); await sleep(700); await page.keyboard.up("KeyW"); await sleep(200);
  const p2 = await page.evaluate(() => ({ pg: window.__PG.state(), mu: window.__MU.state() }));
  check(Math.hypot(p2.pg.x - p1.pg.x, p2.pg.z - p1.pg.z) > 0.1, `W walks in the site (${Math.hypot(p2.pg.x - p1.pg.x, p2.pg.z - p1.pg.z).toFixed(2)} m)`);
  check(p2.mu.x === m0.x && p2.mu.z === m0.z && p2.mu.yaw === m0.yaw, "the museum's place does not move while the site has the keys");
  // 3. out through the Vestibule's golden portal behind you (S walks back into it)
  await page.keyboard.down("KeyS");
  await page.waitForFunction(() => window.__MU.away() === null, null, { timeout: 15000 }).catch(() => {});
  await page.keyboard.up("KeyS"); await sleep(1500);
  const p3 = await page.evaluate(() => ({ mu: window.__MU.state(), away: window.__MU.away(), pg: window.__PG.state(), canvases: document.querySelectorAll("canvas").length, bar: document.getElementById("mu-bar").hidden, fade: document.getElementById("mu-fade").className }));
  check(p3.away === null, "walking into the exit portal ends the visit");
  const E1 = await listeners();
  check(JSON.stringify(E1) === JSON.stringify(E0), `every listener the engine added is gone (${Object.values(E0).reduce((a, b) => a + b, 0)} before, ${Object.values(E1).reduce((a, b) => a + b, 0)} after)${JSON.stringify(E1) === JSON.stringify(E0) ? "" : " " + JSON.stringify(Object.fromEntries(Object.keys(E1).filter((k) => E1[k] !== E0[k]).map((k) => [k, (E0[k] || 0) + "→" + E1[k]])))}`);
  check(JSON.stringify(p3.mu.look3d) === JSON.stringify(m0.look3d), `the renderer's settings are the museum's again (${JSON.stringify(m0.look3d)} → ${JSON.stringify(p3.mu.look3d)})`);
  check(p3.mu.x === m0.x && p3.mu.z === m0.z && p3.mu.yaw === m0.yaw, `back at the same spot (${p3.mu.x.toFixed(2)}, ${p3.mu.z.toFixed(2)})`);
  check(p3.bar === false && !/\bon\b/.test(p3.fade), "the bar is back and the fade has cleared");
  check(p3.canvases === 1, "still one canvas");
  check(p3.pg.calls === 0 && p3.pg.x === 0 && p3.pg.z === 0, "the engine has let the renderer go");
  check(p3.mu.geometries <= m0.geometries && p3.mu.textures <= m0.textures + slack, `the visit's GPU memory is freed: geometries ${m0.geometries} → ${p3.mu.geometries}, textures ${m0.textures} → ${p3.mu.textures}${slack ? " (up to +" + slack + " kept for the museum's own arch)" : ""}`);
  check(Math.abs(p3.mu.calls - m0.calls) <= Math.max(3, m0.calls * 0.1), `the museum draws as before (${m0.calls} → ${p3.mu.calls} calls)`);
  const L1 = await lum();
  check(Math.abs(L1 - L0) / Math.max(1, L0) < 0.06, `the museum's look is back (mean brightness ${L0.toFixed(1)} → ${L1.toFixed(1)})`);
  // 4. the museum's own input works again, and the engine's is gone
  await page.keyboard.down("KeyW"); await sleep(600); await page.keyboard.up("KeyW"); await sleep(300);
  const p4 = await page.evaluate(() => ({ mu: window.__MU.state(), pg: window.__PG.state() }));
  check(Math.hypot(p4.mu.x - m0.x, p4.mu.z - m0.z) > 0.1, `W walks in the museum again (${Math.hypot(p4.mu.x - m0.x, p4.mu.z - m0.z).toFixed(2)} m)`);
  check(p4.pg.x === 0 && p4.pg.z === 0, "the engine no longer hears the keys");
  // 5. a second visit, further in (the King's Chamber), ended by leaveSite; then a visit stopped while it loads
  const g0 = await page.evaluate(() => window.__MU.state());
  await page.evaluate(() => window.__MU.visitSite("great-pyramid"));
  await page.waitForFunction(() => window.__PG.state().built.includes("v"), null, { timeout: 60000 });
  await page.evaluate(() => window.__PG.go("s4")); await page.evaluate(() => window.__PG.ready()); await sleep(800);
  const p5 = await page.evaluate(() => window.__PG.state());
  check(p5.built.includes("s4") && p5.calls > 0, `second visit: the King's Chamber built and drawn (${p5.built.join(",")})`);
  await page.evaluate(() => window.__MU.leaveSite()); await sleep(1200);
  const p6 = await page.evaluate(() => window.__MU.state());
  check(p6.geometries <= g0.geometries && p6.textures <= g0.textures, `second visit freed: geometries ${g0.geometries} → ${p6.geometries}, textures ${g0.textures} → ${p6.textures}`);
  await page.evaluate(() => { window.__MU.visitSite("great-pyramid"); setTimeout(() => window.__MU.leaveSite(), 30); });
  await sleep(4000);
  const p7 = await page.evaluate(() => ({ mu: window.__MU.state(), away: window.__MU.away(), pg: window.__PG ? window.__PG.state() : null }));
  check(p7.away === null && (!p7.pg || p7.pg.built.length === 0), "a visit stopped while loading leaves nothing built");
  check(p7.mu.geometries <= g0.geometries && p7.mu.textures <= g0.textures, `and nothing held: geometries ${p7.mu.geometries}, textures ${p7.mu.textures}`);
  check(errs.length === 0, `0 script errors${errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""}`);
  await ctx.close();
}

// C. one fresh page: an optional held-back download (hold: a URL pattern and ms), an optional full visit first (warm), then
// a visit left after `at` ms
async function leaveEarly(browser, base, label, hold, warm, at) {
  console.log(`C. leave while starting: ${label}`);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(), errs = errorsOf(page);
  await page.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
  await page.goto(base + "/museum.html#portal", { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await sleep(2500);
  const m0 = await page.evaluate(() => window.__MU.state());
  const cdp = await ctx.newCDPSession(page);
  const listeners = async () => { const out = {}; for (const ex of ["window", "document", "document.querySelector('#mu-stage canvas')"]) { const { result } = await cdp.send("Runtime.evaluate", { expression: ex }); const { listeners: L } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId }); for (const l of L) { const k = ex.slice(0, 8) + ":" + l.type; out[k] = (out[k] || 0) + 1; } } return out; };
  const E0 = await listeners();
  if (warm) {
    await page.evaluate(() => window.__MU.visitSite("great-pyramid"));
    await page.waitForFunction(() => window.__PG && window.__PG.state().built.includes("v"), null, { timeout: 60000 });
    await sleep(600); await page.evaluate(() => window.__MU.leaveSite()); await sleep(1200);
  }
  let held = 0;
  if (hold) await page.route(hold.re, async (r) => { held++; await sleep(hold.ms); await r.continue(); });
  // where the visit had got to when it was left: no engine yet, the engine waiting for the site, or a section loading
  // at: ms after visitSite, or "frame" (on the next frame: a warm visit's window is its first section's build)
  const res = await page.evaluate((ms) => new Promise((done) => {
    let left = false, opened = null;
    const finish = () => { if (left && opened !== null) done({ opened, early: window.__early }); };
    const leave = () => { const g = window.__PG && window.__PG.state(); window.__at = !g ? "no engine" : g.busy ? "section loading" : "engine, no section yet"; window.__early = opened === null; window.__MU.leaveSite(); left = true; finish(); };
    window.__MU.visitSite("great-pyramid").then((v) => { opened = v; finish(); });
    if (ms === 0) leave(); else if (ms === "frame") requestAnimationFrame(leave); else setTimeout(leave, ms);
  }), at);
  const where = await page.evaluate(() => window.__at);
  if (hold || at === 0) check(res.early && res.opened === false && (!hold || where === hold.at), `left at: ${where}, before the visit had opened; the visit reports it did not open (${res.opened})`);
  else check(!res.early || res.opened === false, `left at: ${where}, ${res.early ? "before the visit had opened; it reports it did not open" : "after the visit had opened (an ordinary leave)"} (${res.opened})`);
  if (hold) check(held > 0, `the held-back download was asked for (${held})`);
  await sleep(1500 + (hold ? hold.ms : 0));
  const p = await page.evaluate(() => ({ mu: window.__MU.state(), away: window.__MU.away(), pg: window.__PG ? window.__PG.state() : null }));
  check(p.away === null && (!p.pg || (p.pg.built.length === 0 && p.pg.calls === 0)), `nothing hosted or built${p.pg ? " (built: " + JSON.stringify(p.pg.built) + ")" : " (engine never ran)"}`);
  check(JSON.stringify(p.mu.look3d) === JSON.stringify(m0.look3d), `the museum's look (${JSON.stringify(m0.look3d)} → ${JSON.stringify(p.mu.look3d)})`);
  const E1 = await listeners();
  check(JSON.stringify(E1) === JSON.stringify(E0), `the museum's listeners only (${Object.values(E0).reduce((a, b) => a + b, 0)} before, ${Object.values(E1).reduce((a, b) => a + b, 0)} after)`);
  check(p.mu.geometries <= m0.geometries && p.mu.textures <= m0.textures, `GPU memory back: geometries ${m0.geometries} → ${p.mu.geometries}, textures ${m0.textures} → ${p.mu.textures}`);
  await page.keyboard.down("KeyW"); await sleep(600); await page.keyboard.up("KeyW"); await sleep(300);
  const q = await page.evaluate(() => ({ mu: window.__MU.state(), pg: window.__PG ? window.__PG.state() : null }));
  check(Math.hypot(q.mu.x - m0.x, q.mu.z - m0.z) > 0.1 && (!q.pg || (q.pg.x === 0 && q.pg.z === 0)), `the museum's frame loop and keys are back: W walks the museum ${Math.hypot(q.mu.x - m0.x, q.mu.z - m0.z).toFixed(2)} m, not the site`);
  if (hold) await page.unroute(hold.re);
  const again = await page.evaluate(() => window.__MU.visitSite("great-pyramid"));
  const built = await page.waitForFunction(() => window.__PG && window.__PG.state().built.includes("v"), null, { timeout: 60000 }).then(() => true, () => false);
  check(again === true && built, "a later visit still opens");
  await page.evaluate(() => window.__MU.leaveSite()); await sleep(1200);
  const r = await page.evaluate(() => ({ away: window.__MU.away(), look: window.__MU.state().look3d }));
  check(r.away === null && JSON.stringify(r.look) === JSON.stringify(m0.look3d), "and closes");
  check(errs.length === 0, `0 script errors${errs.length ? ": " + errs.slice(0, 3).join(" | ") : ""}`);
  await ctx.close();
}

async function standalone(browser, base, label) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(), errs = errorsOf(page);
  await page.addInitScript(() => { try { localStorage.setItem("pg-seen-great-pyramid", "1"); localStorage.setItem("pg-rm", "1"); } catch (e) { /* */ } });
  await page.goto(base + "/pilgrimage/great-pyramid.html", { waitUntil: "load" });
  await page.waitForFunction(() => window.__PG && window.__PG.state().built.includes("v"), null, { timeout: 60000 });
  const out = [];
  for (const [sec, yaw, pitch] of [["v", 0, 0], ["v", Math.PI, 0.1], ["s1", 0, -0.2], ["s3", 0, 0.3], ["s4", 1.2, 0], ["s5", 0, 0]]) {
    await page.evaluate((s) => window.__PG.go(s), sec); await page.evaluate(() => window.__PG.ready());
    await page.evaluate(([y, p]) => window.__PG.look(y, p), [yaw, pitch]); await sleep(900);
    const st = await page.evaluate(() => window.__PG.state());
    out.push({ sec, yaw, x: st.x, z: st.z, foot: st.foot, calls: st.calls, tris: st.tris });
  }
  await page.evaluate(() => window.__PG.go("v")); await page.evaluate(() => window.__PG.ready());
  for (let i = 0; i < 4; i++) { await page.evaluate(() => window.__PG.walk(1)); await sleep(900); await page.evaluate(() => window.__PG.ready()); const st = await page.evaluate(() => window.__PG.state()); out.push({ walk: i, x: st.x, z: st.z, foot: st.foot, region: st.region }); }
  await ctx.close();
  return { out, errs, label };
}

(async () => {
  const s1 = serve(ROOT, PORT), s2 = BASE ? serve(BASE, PORT + 1) : null;
  const browser = await chromium.launch();
  try {
    await museum(browser, `http://127.0.0.1:${PORT}`, "desktop 1280x720", { viewport: { width: 1280, height: 720 } }, "portal", 0);
    await museum(browser, `http://127.0.0.1:${PORT}`, "phone 390x844", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }, "ch02", 1);
    const B = `http://127.0.0.1:${PORT}`;
    await leaveEarly(browser, B, "during the engine's download (held 1.5 s, leave at 200 ms)", { re: /\/pilgrimage\/engine\.js/, ms: 1500, at: "no engine" }, false, 200);
    await leaveEarly(browser, B, "during the site's download, inside host() (held 1.5 s, leave at 600 ms)", { re: /\/sites\/great-pyramid\/site\.js/, ms: 1500, at: "engine, no section yet" }, false, 600);
    await leaveEarly(browser, B, "while the first section loads, the engine's loop on (held 1.5 s, leave at 900 ms)", { re: /\/sites\/great-pyramid\/s0-vestibule\.js/, ms: 1500, at: "section loading" }, false, 900);
    await leaveEarly(browser, B, "warm visit, leave at 0 ms", null, true, 0);
    await leaveEarly(browser, B, "warm visit, leave on the next frame", null, true, "frame");
    if (BASE) {
      console.log("B. the site's own page, against BASE");
      const a = await standalone(browser, `http://127.0.0.1:${PORT}`, "head"), b = await standalone(browser, `http://127.0.0.1:${PORT + 1}`, "base");
      a.out.forEach((r, i) => check(JSON.stringify(r) === JSON.stringify(b.out[i]), `${r.sec ? r.sec + " yaw " + r.yaw.toFixed(2) + ": " + r.calls + " calls, " + r.tris + " triangles" : "route stop " + (r.walk + 1) + ": " + r.region + " (" + r.x + ", " + r.z + ")"}${JSON.stringify(r) === JSON.stringify(b.out[i]) ? "" : " ≠ base " + JSON.stringify(b.out[i])}`));
      check(a.errs.length === 0 && b.errs.length === 0, `0 script errors on the site page (head ${a.errs.length}, base ${b.errs.length})`);
    }
  } finally { await browser.close(); s1.close(); if (s2) s2.close(); }
  console.log(failed ? `${failed} FAILED` : "all passed");
  process.exit(failed ? 1 : 0);
})();
