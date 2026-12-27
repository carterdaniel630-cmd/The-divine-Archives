// usage: node tools/xr-site-sound-check.js [docs]   (needs Playwright; headless; the stand-in headset of tools/xr-standin.js)
// Checks the sound during a visit to the Great Pyramid from the museum (VR-STATUS D-C (c) follow-up (ii)): the site plays
// its own soundscape (docs/pilgrimage/sound.js), on or off as the museum's is, while the museum's own is faded and paused.
// Every AudioContext the page makes is watched (a wrapper set before the page's scripts run), so "closed", "paused" and
// "running" are the browser's own states, not the modules' word for them.
//  A. in the stand-in headset (Quest 2 user agent, two controllers, stick walking on), after a real click on Enter VR:
//     1. before the arch: the museum's sound runs; there is no site sound;
//     2. through the arch: the site's sound runs, on; the museum's level falls (under 15% of before the arch, with a read
//        part-way down on the way) before its context is paused (suspended): faded, not cut, though it keeps drawing (held dark) while the engine downloads;
//     3. in the Vestibule the stone hush plays and no wind; on the ledge outside the wind and no hush; in the King's
//        Chamber the fans; a trigger tap, a teleport and the head's own steps play no footstep; stick walking does;
//     4. back through the exit portal: the site's context is closed, the museum's runs again, one context left running;
//        a second visit makes one new context and closes it the same way;
//  B. sound turned off (the shared setting "da-snd" = 0), a fresh page: a visit makes no context at all and plays nothing;
//  C. flat, on a computer (1280x720), the visit opened by __MU.visitSite after a click: the site's sound runs; W walks with
//     footsteps; a click during the visit does not wake the museum's; a hidden page pauses the site's (and the museum's
//     stays paused), shown again it runs; leaving closes it and the museum's runs again;
//  D. the site's own page (great-pyramid.html): after a click its sound runs, walking plays footsteps; a hidden page pauses
//     it and shown again it runs (VR-STATUS 0e; before, only a visit from the museum paused).
// 0 script errors in each part. It says nothing about how the sound feels in a real headset: that needs Carter.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const { fakeXR } = require("./xr-standin");
const ROOT = process.argv[2] || "docs", PORT = +process.env.PORT || 8823;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);
const Q2 = "Mozilla/5.0 (X11; Linux x86_64; Quest 2) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/126.0 VR Safari/537.36";
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const AX = 5.6, AZ = 0.45;   // the golden arch (app.js portalPose)
const BASE = `http://localhost:${PORT}`;

// every AudioContext the page makes, in order: its state is read live through __acs()
function watchAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const made = [];
  class W extends AC { constructor(...a) { super(...a); made.push(this); } }
  window.AudioContext = W; if (window.webkitAudioContext) window.webkitAudioContext = W;
  window.__acs = () => made.map((c) => c.state);
}
const errorsOf = (page) => { const errs = []; page.on("pageerror", (e) => errs.push(String(e.message || e))); page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errs.push(m.text()); }); return errs; };

async function headsetPage(b, snd) {
  const ctx = await b.newContext({ viewport: { width: 400, height: 300 }, deviceScaleFactor: 1, userAgent: Q2 });
  const page = await ctx.newPage(), errs = errorsOf(page);
  await page.addInitScript((snd) => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "on"); localStorage.setItem("pg-seen-great-pyramid", "1"); if (snd != null) localStorage.setItem("da-snd", snd); } catch (e) { /* */ } }, snd);
  await page.addInitScript(watchAudio);
  await page.addInitScript(fakeXR, { controller: true, left: true });
  await page.goto(BASE + "/museum.html", { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
  await sleep(1500);
  const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
  await page.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 2.4]);
  await page.click("#mu-vr-btn", { force: true });   // a real click: the gesture browsers ask for before sound
  await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2, null, { timeout: 30000 });
  await frames(5);
  // into the arch from 2.4 m in front of it, 10 cm a frame; then wait for the site's view to open
  const visit = async () => {
    await page.evaluate(() => { window.__fx.head = { x: 0, z: 0, yaw: 0 }; }); await frames(3);
    await page.evaluate(([x, z]) => window.__MU.xrPlace(x, z, 0), [AX, AZ + 2.4]); await frames(5);
    for (let k = 0; k < 30; k++) { await page.evaluate((k) => { window.__fx.head.z = -1.4 - k * 0.1; }, k); await page.waitForTimeout(50); if (await page.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) break; }
    await page.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return window.__MU.away() === "great-pyramid" && s && s.xr && s.built.includes("v") && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 90000 }).catch(() => {});
    await frames(5);
  };
  // out through the Vestibule's exit portal
  const leave = async (V0) => {
    await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, Math.PI, 0), [V0.x, V0.z + 3.6]); await frames(30); await sleep(800);
    for (let k = 0; k < 30; k++) { await page.evaluate(() => { window.__fx.head.z -= 0.1; }); await page.waitForTimeout(50); if (await page.evaluate(() => { const s = window.__PG.state(); return window.__MU.away() === null || !s.xr || s.xr.move.fade > 0; })) break; }
    await page.waitForFunction(() => window.__MU.away() === null && window.__MU.xrMove().fade === 0, null, { timeout: 20000 }).catch(() => {});
    await frames(5); await sleep(600);
  };
  return { ctx, page, errs, frames, visit, leave };
}
const running = (a) => a.filter((s) => s === "running").length;

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

  console.log("A. in the headset");
  {
    const { ctx, page, errs, frames, visit, leave } = await headsetPage(b, null);
    const a0 = await page.evaluate(() => ({ acs: window.__acs(), mu: window.__MU.snd(), pg: window.__PG ? window.__PG.sound() : "no engine" }));
    check(a0.acs.length === 1 && a0.acs[0] === "running" && a0.mu.ctx === "running", `1. before the arch the museum's sound runs (contexts ${JSON.stringify(a0.acs)})`);
    check(a0.pg === "no engine", "1. no site sound (the engine is not loaded)");
    // the museum's level, read every 40 ms from before the arch until its context is paused: it must fade before the pause
    // (in the headset the museum keeps drawing, held dark, while the engine downloads; its frames must not undo the fade)
    await page.evaluate(() => { const s = window.__muLv = []; const t0 = performance.now(); const id = setInterval(() => { const p = window.__MU.snd(); s.push({ t: Math.round(performance.now() - t0), away: window.__MU.away() !== null, ctx: p.ctx, rms: p.rms }); if (p.ctx !== "running" || s.length > 1500) clearInterval(id); }, 40); });
    await visit();
    await sleep(1500);   // the museum's fade (0.3 s), then its pause (0.9 s)
    const a1 = await page.evaluate(() => ({ acs: window.__acs(), mu: window.__MU.snd(), pg: window.__PG.sound(), away: window.__MU.away(), lv: window.__muLv }));
    check(a1.away === "great-pyramid", "test setup: the Great Pyramid is open in the headset");
    check(a1.pg && a1.pg.on === true && a1.pg.ctx === "running", `2. the site's sound runs, on (${JSON.stringify(a1.pg)})`);
    check(a1.acs.length === 2 && a1.acs[0] === "suspended" && a1.acs[1] === "running", `2. the museum's context is paused, the site's runs (${JSON.stringify(a1.acs)})`);
    {
      const pre = a1.lv.filter((s) => !s.away && s.ctx === "running"), during = a1.lv.filter((s) => s.away && s.ctx === "running");
      const before = pre.length ? pre.reduce((n, s) => n + s.rms, 0) / pre.length : 0, lastOn = during.length ? during[during.length - 1] : null;
      // tau 0.3 s for 0.9 s leaves about 5% of the level; under 15% is faded, a frame's duck(1) leaves it near full.
      // The reads are 40 ms timers, so a slow container gets fewer of them in the 0.9 s (5 were seen on 2026-12-26):
      // 3 running reads while away are enough to see the level fall, and the last one is the one tested.
      // A cut to silence would also end low, so the reads before the last must sit part-way down on average: their mean
      // 15–60% of the level before the arch. One read in that band is not enough: the bed itself swings (its lowest read
      // before the arch was 0.46 of its mean on 2026-12-26). A cut at the arch leaves them near 0, a cut later near full;
      // seen on 2026-12-26: 0.39 0.35 0.29 0.24 0.19 then 0.00 (mean 0.29). VR-STATUS 0e, from the #277 review
      const mid = during.slice(0, -1), midMean = mid.length ? mid.reduce((n, s) => n + s.rms, 0) / mid.length : 0;
      check(pre.length >= 3 && before > 0.001 && lastOn && during.length >= 3 && lastOn.rms < 0.15 * before && midMean >= 0.15 * before && midMean <= 0.6 * before,
        `2. the museum's sound fades before its pause (level ${before.toFixed(4)} before the arch, ${lastOn ? lastOn.rms.toFixed(4) : "?"} at its last running read, the reads before it ${(midMean / (before || 1)).toFixed(2)} of it on average, lowest read before the arch ${pre.length ? (Math.min(...pre.map((s) => s.rms)) / (before || 1)).toFixed(2) : "?"} of the mean, ${during.length} reads in the 0.9 s: ${during.map((s) => (s.rms / (before || 1)).toFixed(2)).join(" ")})`);
    }
    const site = await page.evaluate(() => import("./pilgrimage/sites/great-pyramid/site.js?v=1").then((m) => { const r = (id) => { const q = m.default.regions.find((x) => x.id === id); return { x: (q.x0 + q.x1) / 2, z: (q.z0 + q.z1) / 2, y: q.y }; }; return { V0: { x: m.default.V0.x, z: m.default.V0.z }, ledge: r("ledge"), kc: r("kc"), D: { entZ: m.default.D.entZ, entY: m.default.D.entY } }; }));
    // 3. where you are: the Vestibule (inside), the ledge (outside), the King's Chamber (fans)
    await sleep(2500);
    const v = await page.evaluate(() => ({ s: window.__PG.sound(), r: window.__PG.state().region }));
    check(v.r === "v" && v.s.room > 0.15 && v.s.wind < 0.01 && v.s.fan < 0.01, `3. in the Vestibule: the stone hush, no wind, no fans (${JSON.stringify(v.s)})`);
    // a trigger tap at nothing, then the head's own steps (room-scale): no footstep
    const st0 = v.s.steps;
    await page.evaluate(() => window.__fx.press("selectstart")); await sleep(60); await page.evaluate(() => window.__fx.press("selectend")); await frames(5);
    for (let k = 0; k < 15; k++) { await page.evaluate(() => { window.__fx.head.x += 0.1; }); await page.waitForTimeout(40); }
    await frames(5);
    const st1 = (await page.evaluate(() => window.__PG.sound())).steps;
    check(st1 === st0, `3. a trigger tap and 1.5 m of the head's own steps play no footstep (${st0} → ${st1})`);
    // a teleport 2.5 m ahead on the Vestibule's floor
    {
      const st = await page.evaluate(() => window.__PG.state());
      const tx = st.x, tz = st.z - 2.5;
      await page.evaluate(([rig, x, z, fy]) => {
        const [rx, ry, rz, th] = rig, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
        const wx = rx + k.x * c + k.z * sn, wy = ry + k.y - fy, wz = rz - k.x * sn + k.z * c, dx = x - wx, dz = z - wz, d = Math.hypot(dx, dz);
        let best = 0, err = 1e9; for (let p = -1.2; p <= 0.6; p += 0.002) { const vy = Math.sin(p) * 7, vh = Math.cos(p) * 7, t = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * wy))) / 9.8, e = Math.abs(vh * t - d); if (e < err) { err = e; best = p; } }
        const lx = dx * c - dz * sn, lz = dx * sn + dz * c; k.yaw = Math.atan2(-lx, -lz); k.pitch = best;
      }, [st.xr.rig, tx, tz, 0]);
      await frames(2);
      const n0 = st.xr.move.teleports;
      await page.evaluate(() => window.__fx.press("selectstart"));
      await page.waitForFunction(() => window.__PG.state().xr.move.aiming, null, { timeout: 20000 }).catch(() => {});
      await frames(2); await page.evaluate(() => window.__fx.press("selectend"));
      await page.waitForFunction((n) => window.__PG.state().xr.move.teleports > n, n0, { timeout: 10000 }).catch(() => {});
      await frames(12);
      const t = await page.evaluate(() => ({ s: window.__PG.state(), snd: window.__PG.sound() }));
      check(t.s.xr.move.teleports > n0 && Math.hypot(t.s.x - tx, t.s.z - tz) < 0.4 && t.snd.steps === st1, `3. a teleport (${Math.hypot(t.s.x - st.x, t.s.z - st.z).toFixed(2)} m) plays no footstep (${st1} → ${t.snd.steps})`);
    }
    // stick walking, 1.5 s with the left stick forward
    {
      const s0 = await page.evaluate(() => ({ s: window.__PG.state(), snd: window.__PG.sound() }));
      await page.evaluate(() => { window.__fx.lsource.gamepad = { axes: [0, 0, 0, -1], buttons: [] }; });
      await sleep(1500);
      await page.evaluate(() => { window.__fx.lsource.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; });
      await frames(10);
      const s1 = await page.evaluate(() => ({ s: window.__PG.state(), snd: window.__PG.sound() }));
      const walked = s1.s.xr.move.walked - s0.s.xr.move.walked, steps = s1.snd.steps - s0.snd.steps;
      check(walked > 0.8 && steps >= Math.floor(walked / 0.7) - 1 && steps <= Math.ceil(walked / 0.7), `3. stick walking plays footsteps, one about every 0.7 m (${walked.toFixed(2)} m walked, ${steps} steps)`);
    }
    // the ledge outside the entrance
    await page.evaluate(([x, z, y]) => window.__PG.xrPlace(x, z, 0, y), [site.ledge.x, site.ledge.z, site.ledge.y]);
    await page.waitForFunction(() => window.__PG.state().built.includes("s1"), null, { timeout: 60000 }).catch(() => {});
    await frames(10); await sleep(3000);
    const l = await page.evaluate(() => ({ s: window.__PG.sound(), r: window.__PG.state().region }));
    check(l.r === "ledge" && l.s.wind > 0.01 && l.s.room < 0.03, `3. on the ledge outside: the wind, no stone hush (${l.r}: ${JSON.stringify(l.s)})`);
    // the King's Chamber
    await page.evaluate(([x, z, y]) => window.__PG.xrPlace(x, z, 0, y), [site.kc.x, site.kc.z, site.kc.y]);
    await page.waitForFunction(() => window.__PG.state().region === "kc", null, { timeout: 60000 }).catch(() => {});
    await frames(10); await sleep(3000);
    const k = await page.evaluate(() => ({ s: window.__PG.sound(), r: window.__PG.state().region }));
    check(k.r === "kc" && k.s.fan > 0.3 && k.s.room > 0.15, `3. in the King's Chamber: the fans and the hush (${k.r}: ${JSON.stringify(k.s)})`);
    // 4. back to the museum
    await leave(site.V0);
    const b1 = await page.evaluate(() => ({ acs: window.__acs(), mu: window.__MU.snd(), pg: window.__PG.sound(), away: window.__MU.away(), x: window.__MU.xr().presenting }));
    check(b1.away === null && b1.x, "test setup: back in the museum, in the headset");
    check(b1.acs.length === 2 && b1.acs[1] === "closed", `4. the site's context is closed (${JSON.stringify(b1.acs)})`);
    check(b1.acs[0] === "running" && b1.mu.ctx === "running" && b1.pg === null, `4. the museum's sound runs again; the engine has no sound left (${JSON.stringify(b1.mu)})`);
    await frames(20); await sleep(1200);
    const b1b = await page.evaluate(() => window.__MU.snd());
    check(b1b.rms > 0, `4. the museum's sound is heard again (level ${b1b.rms.toFixed(4)})`);
    await visit(); await sleep(1500);
    const c = await page.evaluate(() => ({ acs: window.__acs(), pg: window.__PG.sound() }));
    check(c.acs.length === 3 && c.acs[0] === "suspended" && c.acs[2] === "running" && running(c.acs) === 1, `4. a second visit makes one new context; one runs (${JSON.stringify(c.acs)})`);
    await leave(site.V0);
    const d = await page.evaluate(() => window.__acs());
    check(d.length === 3 && d[2] === "closed" && d[0] === "running", `4. and closes it the same way (${JSON.stringify(d)})`);
    check(errs.length === 0, `A. 0 script errors${errs.length ? " — " + errs.slice(0, 4).join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("B. sound off (the shared setting)");
  {
    const { ctx, page, errs, visit } = await headsetPage(b, "0");
    await visit(); await sleep(1500);
    const o = await page.evaluate(() => ({ acs: window.__acs(), pg: window.__PG.sound(), away: window.__MU.away() }));
    check(o.away === "great-pyramid", "test setup: the Great Pyramid is open in the headset");
    check(o.pg && o.pg.on === false && o.pg.ctx === null, `the site's sound is off and made nothing (${JSON.stringify(o.pg)})`);
    check(o.acs.length === 0, `no audio context on the page at all (${JSON.stringify(o.acs)})`);
    await page.evaluate(() => window.__fx.press("selectstart")); await sleep(60); await page.evaluate(() => window.__fx.press("selectend")); await sleep(300);
    check((await page.evaluate(() => window.__acs())).length === 0, "a trigger tap does not start it");
    check(errs.length === 0, `B. 0 script errors${errs.length ? " — " + errs.slice(0, 4).join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("C. flat, on a computer");
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage(), errs = errorsOf(page);
    await page.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
    await page.addInitScript(watchAudio);
    await page.goto(BASE + "/museum.html#ch02", { waitUntil: "load" });
    await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await sleep(2000);
    await page.mouse.click(640, 360); await sleep(300); await page.keyboard.press("Escape"); await sleep(1500);   // a real click wakes the museum's sound
    const m0 = await page.evaluate(() => ({ acs: window.__acs(), mu: window.__MU.snd() }));
    check(m0.acs.length === 1 && m0.mu.ctx === "running", `the museum's sound runs (${JSON.stringify(m0.acs)})`);
    await page.evaluate(() => window.__MU.visitSite("great-pyramid"));
    await page.waitForFunction(() => window.__PG && window.__PG.state().built.includes("v") && window.__PG.state().calls > 0, null, { timeout: 60000 });
    await sleep(1500);
    const f1 = await page.evaluate(() => ({ acs: window.__acs(), pg: window.__PG.sound() }));
    check(f1.pg && f1.pg.ctx === "running" && f1.acs[0] === "suspended" && f1.acs[1] === "running", `the site's sound runs; the museum's is paused (${JSON.stringify(f1.acs)})`);
    const w0 = await page.evaluate(() => window.__PG.state());
    await page.keyboard.down("KeyW"); await sleep(2500); await page.keyboard.up("KeyW"); await sleep(200);
    const f2 = await page.evaluate(() => ({ s: window.__PG.state(), snd: window.__PG.sound() })), dw = Math.hypot(f2.s.x - w0.x, f2.s.z - w0.z);
    check(dw > 0.8 && f2.snd.steps >= Math.floor(dw / 0.7) - 1 && f2.snd.steps <= Math.ceil(dw / 0.7), `walking (W) plays footsteps, one about every 0.7 m (${dw.toFixed(2)} m, ${f2.snd.steps} steps)`);
    await page.mouse.click(640, 200); await sleep(400);
    const f3 = await page.evaluate(() => window.__acs());
    check(f3[0] === "suspended" && f3[1] === "running", `a click during the visit does not wake the museum's sound (${JSON.stringify(f3)})`);
    if (await page.evaluate(() => document.pointerLockElement != null)) { await page.keyboard.press("Escape"); await sleep(300); }
    await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await sleep(500);
    const f4 = await page.evaluate(() => window.__acs());
    check(f4[0] === "suspended" && f4[1] === "suspended", `a hidden page pauses the site's sound; the museum's stays paused (${JSON.stringify(f4)})`);
    await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => false }); document.dispatchEvent(new Event("visibilitychange")); });
    await sleep(500);
    const f5 = await page.evaluate(() => window.__acs());
    check(f5[0] === "suspended" && f5[1] === "running", `shown again, the site's runs and the museum's stays paused (${JSON.stringify(f5)})`);
    await page.evaluate(() => window.__MU.leaveSite());
    await sleep(1500);
    const f6 = await page.evaluate(() => ({ acs: window.__acs(), away: window.__MU.away(), mu: window.__MU.snd() }));
    check(f6.away === null && f6.acs[1] === "closed" && f6.acs[0] === "running" && f6.mu.ctx === "running", `leaving closes the site's sound and the museum's runs again (${JSON.stringify(f6.acs)})`);
    check(errs.length === 0, `C. 0 script errors${errs.length ? " — " + errs.slice(0, 4).join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("D. the site's own page");
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage(), errs = errorsOf(page);
    await page.addInitScript(() => { try { localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
    await page.addInitScript(watchAudio);
    await page.goto(BASE + "/pilgrimage/great-pyramid.html", { waitUntil: "load" });
    await page.waitForFunction(() => window.__PG && window.__PG.state().built.includes("v"), null, { timeout: 120000 });
    await sleep(1000);
    await page.mouse.click(640, 360); await sleep(500);
    const w0 = await page.evaluate(() => window.__PG.state());
    await page.keyboard.down("KeyW"); await sleep(2500); await page.keyboard.up("KeyW"); await sleep(300);
    const s = await page.evaluate(() => ({ acs: window.__acs(), pg: window.__PG.sound(), st: window.__PG.state() })), dw = Math.hypot(s.st.x - w0.x, s.st.z - w0.z);
    check(s.acs.length === 1 && s.acs[0] === "running" && s.pg.ctx === "running", `after a click its sound runs (${JSON.stringify(s.pg)})`);
    check(dw > 0.8 && s.pg.steps >= Math.floor(dw / 0.7) - 1 && s.pg.steps <= Math.ceil(dw / 0.7), `walking (W) plays footsteps, one about every 0.7 m (${dw.toFixed(2)} m, ${s.pg.steps} steps)`);
    // VR-STATUS 0e: the site's own page pauses its sound while hidden, as a visit from the museum does (part C)
    if (await page.evaluate(() => document.pointerLockElement != null)) { await page.keyboard.press("Escape"); await sleep(300); }
    await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await sleep(500);
    const h1 = await page.evaluate(() => window.__acs());
    check(h1.length === 1 && h1[0] === "suspended", `a hidden page pauses its sound (${JSON.stringify(h1)})`);
    await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => false }); document.dispatchEvent(new Event("visibilitychange")); });
    await sleep(500);
    const h2 = await page.evaluate(() => window.__acs());
    check(h2.length === 1 && h2[0] === "running", `shown again, its sound runs (${JSON.stringify(h2)})`);
    check(errs.length === 0, `D. 0 script errors${errs.length ? " — " + errs.slice(0, 4).join(" | ") : ""}`);
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(failed ? `${failed} FAILED` : "all passed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
