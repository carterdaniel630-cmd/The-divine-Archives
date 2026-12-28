// usage: node tools/xr-site-check.js [docs]   (needs Playwright; headless; the stand-in headset of tools/xr-standin.js)
// Checks the golden arch in the headset (VR-STATUS D-C (c)): walking into it keeps the VR session and, from the site
// chooser it opens (VR-STATUS 000b-1; the panel itself is tools/xr-chooser-check.js), its Great Pyramid button opens the Great
// Pyramid on the museum's own page, on its own rig, and its exit portal hands the visitor back. In the stand-in headset
// (Quest 2 user agent, two controllers, stick walking on):
//  1. hand-over: the arch opens the chooser, and a press on its Great Pyramid button dips to dark; the session never ends and the page never changes; the view stays dark
//     (the owning instance's veil at its darkest) until the site's first section is built, then opens; the frame loop
//     never stops; the controllers move into the site's rig, the museum's trigger no longer answers, walking carries over;
//  2. in the site: the head stands in the Vestibule on its floor; a teleport lands on the floor aimed at; the stand rule
//     refuses a landing through stone (the ascending passage seen from the descending one under it) and allows one along
//     the same passage; in the descending passage the view comes down to its eye height (1.02 m) and stick walking
//     follows its slope; stick walking in from the ledge and back out, the view changes height only in a frame drawn at a
//     dip's darkest (never a glide), at most one dip per height step (follow-up (iii)); a low passage behind stone (the mouth seen from the recess beside it, on the diagonal) does not lower the view; the Vestibule's doorway portal moves you to the
//     ledge, dark until that section is built;
//  3. back: the Vestibule's exit portal hands the visitor to the museum, in the headset, a step in front of the arch
//     facing it (Carter's headset walk, 2026-12-27; before, facing the hall), dark then open; the controllers are the museum's again (its teleport aims); the GPU memory of the
//     visit is freed (counted there, facing the arch, after the first visit and after the second; the walk back in is placed
//     with no frame drawn from anywhere else, VR-STATUS 000f); walking into the arch again opens a second visit, whose hand-back is made late (the museum's first
//     frame back carries a time before the hand-back ran) and still opens without a second dip (VR fix piece 0a);
//     a third visit, and ending the session during it puts the flat
//     museum at that same spot; 0 script errors throughout;
//  5. on a fresh page with the engine's download refused: walking into the arch hands straight back to the museum, in the
//     headset, controllers and view the museum's, stick walking still on as its setting says;
//  6. on fresh pages (no section loaded yet), the Vestibule's doorway portal when the entrance section is not built (the
//     review of #262, advisory 1: before, the section was already built, so "dark until built" held for one frame):
//     a. its module kept back 3 s: through the doorway the visitor is moved to its start and held at the veil's darkest,
//        every frame, until the section is built; the frames never stop; the view opens only then, on the ledge;
//     b. its module refused: the view still opens again after the dip (never left dark for good), nothing uncaught.
//        Standing there, it is asked for again 1 to 3 times in 6 s (a wait between tries), not every few frames. The engine's
//        warm-up asks for that same section once (its last step); 6b waits for that ask before the doorway, so the count is
//        walking's retries only (review of #291, F1).
//  7. the headset's system menu or browser over the session (Carter's headset walk, 2026-12-27: after a visit he could not
//     get back in through the arch): a trigger press under way when the menu takes the controllers away (no selectend)
//     leaves no teleport aim behind once they come back, in the site (its exit portal still hands back) and in the
//     museum (pushing the stick forward from where you come back walks you into the arch, which opens a visit); with the
//     menu over the session and the controllers kept, a held trigger aims nothing and is let go without a teleport.
// It says nothing about a real headset's frame time or comfort: those need Carter in a headset.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const { fakeXR, chooseSite } = require("./xr-standin");
const ROOT = process.argv[2] || "docs", PORT = +process.env.PORT || 8817;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);
const Q2 = "Mozilla/5.0 (X11; Linux x86_64; Quest 2) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/126.0 VR Safari/537.36";
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const angd = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
const AX = 5.6, AZ = 0.45, BACK = { x: 5.6, z: 0.45 + 1.9, yaw: 0 };   // the arch (app.js portalPose) and a step in front of it, facing it

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const ctx = await b.newContext({ viewport: { width: 400, height: 300 }, deviceScaleFactor: 1, userAgent: Q2 });
  const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "on"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
  await page.addInitScript(fakeXR, { controller: true, left: true });
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
  await sleep(1500);
  const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
  const ends = []; await page.exposeFunction("__noteEnd", () => ends.push(Date.now()));
  // a sampler in the page, run right after every headset frame has been drawn (the stand-in session's own frame callback):
  // who has the view, how dark it is, and when the frame came
  const startSampler = (pg0 = page) => pg0.evaluate(() => {
    window.__smp = []; window.__ft = []; window.__smpOn = true;
    const ses = window.__fx.session;
    if (!ses.__wrapped) {
      ses.__wrapped = true; const raf = ses.requestAnimationFrame.bind(ses);
      ses.requestAnimationFrame = (cb) => raf((t, f) => {
        // a late hand-back (VR fix piece 0a): the museum's first frame back carries a time 40 ms before the moment the
        // hand-back ran, as when a heavy hand-back runs past the next frame's start (its veil once dipped again then)
        if (window.__late === 1 && window.__MU.away() === null) { window.__late = 2; t -= 40; }
        cb(t, f);
        if (!window.__smpOn) return;
        const pg = window.__PG && window.__PG.state(), site = pg && pg.xr, mu = window.__MU.xrMove();
        window.__smp.push({ t: performance.now(), away: window.__MU.away(), site: !!site, fade: site ? site.move.fade : mu.fade, held: site ? site.held : mu.held, built: pg ? pg.built.length : 0, s1: !!(pg && pg.built.includes("s1")), duck: site ? site.duck : null, region: pg ? pg.region : null });
        window.__ft.push(performance.now());
      });
    }
  });
  const stopSampler = (pg0 = page) => pg0.evaluate(() => { window.__smpOn = false; return { smp: window.__smp, ft: window.__ft }; });
  // step the head into the arch, 10 cm a frame (as a walking head moves), from 2.4 m in front of it
  // from wherever the head is in the rig when it starts (0 on the first visit; visit() below leaves it where it is)
  const walkIn = async () => {
    const z0 = await page.evaluate(() => window.__fx.head.z);
    for (let k = 0; k < 30; k++) {
      await page.evaluate(([z0, k]) => { window.__fx.head.z = z0 - 1.4 - k * 0.1; }, [z0, k]);
      await page.waitForTimeout(50);
      if (await page.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) break;
    }
  };
  // aim the right controller so its arc lands at (x, z) on the floor at height fy, given the rig [x, y, z, rotY] it is in
  const aimAt = (rig, x, z, fy) => page.evaluate(([rig, x, z, fy]) => {
    const [rx, ry, rz, th] = rig, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
    const wx = rx + k.x * c + k.z * sn, wy = ry + k.y - fy, wz = rz - k.x * sn + k.z * c, dx = x - wx, dz = z - wz, d = Math.hypot(dx, dz);
    let best = 0, err = 1e9; for (let p = -1.2; p <= 0.6; p += 0.002) { const vy = Math.sin(p) * 7, vh = Math.cos(p) * 7, t = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * wy))) / 9.8, e = Math.abs(vh * t - d); if (e < err) { err = e; best = p; } }
    const lx = dx * c - dz * sn, lz = dx * sn + dz * c; k.yaw = Math.atan2(-lx, -lz); k.pitch = best;
  }, [rig, x, z, fy]);

  // ---- into the headset, in front of the arch
  const G0 = await page.evaluate(() => window.__MU.state());
  await page.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 2.4]);
  await page.click("#mu-vr-btn", { force: true });
  await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2, null, { timeout: 30000 });
  await page.evaluate(() => window.__fx.session.addEventListener("end", () => window.__noteEnd()));
  await frames(5);
  const mu0 = await page.evaluate(() => window.__MU.xrMove());
  check(mu0.walkOn === true && mu0.ctrlInRig === 2, `test setup: in the headset with stick walking on, both controllers in the museum's rig (${mu0.ctrlInRig})`);
  
  console.log("1. the hand-over: into the arch, the session kept");
  await walkIn();
  // the arch opens the site chooser; the sampler starts with the panel open, so the dip it samples is the button's
  const ch1 = await chooseSite(page, "great-pyramid", { before: () => startSampler() });
  check(ch1.opened && ch1.hover === "great-pyramid", `walking into the arch opens the site chooser; its Great Pyramid button, pointed at and lit (${ch1.hover}), is pressed`);
  const muTaps = (await page.evaluate(() => window.__MU.xrMove())).taps;   // the museum's taps, that press counted
  await page.waitForFunction(() => window.__MU.away() === "great-pyramid", null, { timeout: 30000 }).catch(() => {});
  await page.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return s && s.xr && s.built.includes("v") && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 90000 }).catch(() => {});
  await frames(3);
  const H = await stopSampler();
  const p1 = await page.evaluate(() => ({ pg: window.__PG.state(), mu: window.__MU.xrMove(), x: window.__MU.xr(), u: location.pathname, sessions: window.__fx.sessions, canvases: document.querySelectorAll("canvas").length }));
  check(p1.x.presenting && p1.sessions === 1 && ends.length === 0, `the VR session is kept (presenting, ${p1.sessions} session, ${ends.length} ended)`);
  check(/museum\.html$/.test(p1.u) && p1.canvases === 1, `the page never changes (${p1.u}), one canvas`);
  check(p1.pg.xr && p1.pg.built.includes("v") && p1.pg.calls > 0, `the Great Pyramid is open in the headset, drawing (${p1.pg.calls} calls, built ${p1.pg.built})`);
  // the view: from the museum's dip reaching dark to the site's first section built, every sample is at its darkest
  const i0 = H.smp.findIndex((s) => s.fade >= 0.85), i1 = H.smp.findIndex((s) => s.site && s.built > 0 && !s.held);
  const dark = i0 >= 0 && i1 > i0 ? H.smp.slice(i0, i1) : [];
  const minDark = dark.length ? Math.min(...dark.map((s) => s.fade)) : null;
  check(dark.length > 3 && minDark >= 0.85, `the view stays dark from the dip to the first section built (${dark.length} samples, darkest held ${minDark}; the museum's until the engine takes over at sample ${H.smp.findIndex((s) => s.site) - i0})`);
  check(H.smp.some((s) => s.site && s.held) && H.smp.findIndex((s) => s.site) <= H.smp.findIndex((s) => s.built > 0), "the site's view is held dark while its first section builds");
  const gaps = H.ft.slice(1).map((t, i) => t - H.ft[i]), maxGap = gaps.length ? Math.max(...gaps) : Infinity;
  check(H.ft.length > 10 && maxGap < 3000, `the headset frames never stop during the hand-over (${H.ft.length} frames drawn, longest gap ${maxGap.toFixed(0)} ms: a section's build on this software renderer)`);
  check(p1.pg.xr.ctrlInRig === 2 && p1.mu.ctrlInRig === 0 && p1.pg.xr.move.controllers === 2, `the controllers are in the site's rig (${p1.pg.xr.ctrlInRig}), none in the museum's; both known to the site (${p1.pg.xr.move.controllers})`);
  check(p1.pg.xr.walk === true, "stick walking carries over (on)");
  check(p1.pg.region === "v" && Math.abs(p1.pg.foot) < 1e-6 && Math.abs(p1.pg.xr.floor) < 1e-6, `the head stands in the Vestibule on its floor (region ${p1.pg.region}, floor ${p1.pg.xr.floor})`);
  check(Math.abs(p1.pg.y - p1.pg.foot - 1.6) < 0.05, `at the visitor's own eye height (${(p1.pg.y - p1.pg.foot).toFixed(2)} m over the floor)`);

  console.log("2. in the site");
  const V0 = await page.evaluate(() => import("./pilgrimage/sites/great-pyramid/site.js?v=1").then((m) => ({ x: m.default.V0.x, z: m.default.V0.z, D: { entZ: m.default.D.entZ, descEndZ: m.default.D.descEndZ, entY: m.default.D.entY } })));
  // a. a teleport in the Vestibule, 2.5 m ahead on its floor, through the site's own instance
  {
    const st = await page.evaluate(() => window.__PG.state());
    const tx = st.x, tz = st.z - 2.5;
    await aimAt(st.xr.rig, tx, tz, 0); await frames(2);
    const mt0 = (await page.evaluate(() => window.__MU.xrMove())).teleports;
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__PG.state().xr.move.aiming, null, { timeout: 20000 }).catch(() => {});
    await frames(2);
    const a = await page.evaluate(() => ({ pg: window.__PG.state().xr.move, mu: window.__MU.xrMove() }));
    check(a.pg.aiming && a.pg.valid && Math.hypot(a.pg.marker[0] - tx, a.pg.marker[1] - tz) < 0.25 && Math.abs(a.pg.markerY) < 1e-3, `aiming in the site: the arc lands where aimed, on the Vestibule's floor (${a.pg.marker}, y ${a.pg.markerY})`);
    check(!a.mu.aiming && a.mu.taps === muTaps, "the museum's trigger does not answer while the site has the controllers");
    await page.evaluate(() => window.__fx.press("selectend"));
    await page.waitForFunction((n) => window.__PG.state().xr.move.teleports > n, a.pg.teleports, { timeout: 10000 }).catch(() => {});
    await frames(12);
    const s2 = await page.evaluate(() => ({ pg: window.__PG.state(), mu: window.__MU.xrMove() }));
    check(Math.hypot(s2.pg.x - tx, s2.pg.z - tz) < 0.3 && s2.mu.teleports === mt0, `the teleport moves the head there (${s2.pg.x.toFixed(2)}, ${s2.pg.z.toFixed(2)}); the museum's own count is unchanged`);
  }
  // b. the descending passage: stand rule, eye height, walking down its slope
  {
    const z0 = V0.D.entZ + 3, f0 = await page.evaluate(([z, y]) => window.__PG.floorAt(0, z, y), [z0, V0.D.entY + 1]);
    await page.evaluate(([z, f]) => window.__PG.xrPlace(0, z, Math.PI, f), [z0, f0]);   // facing +z, down the passage
    await page.waitForFunction(() => window.__PG.state().built.includes("s1"), null, { timeout: 60000 }).catch(() => {});
    await sleep(2500); await frames(5);
    const d = await page.evaluate(() => window.__PG.state());
    check(d.region === "desc" && Math.abs(d.xr.floor - d.foot) < 0.01, `placed in the descending passage (region ${d.region}, floor ${d.xr.floor.toFixed(3)})`);
    check(Math.abs(d.y - d.foot - 1.02) < 0.06 && d.xr.duck < -0.5, `the view is at the passage's eye height (${(d.y - d.foot).toFixed(2)} m over its floor; lowered ${d.xr.duck} m)`);
    // the stand rule: along the passage yes; a spot in the passage straight ahead but through its ceiling, no
    const along = await page.evaluate(([x, z]) => window.__PG.canStand(0, z + 3, x, z, window.__PG.floorAt(0, z + 3, window.__PG.state().foot + 0.5)), [d.x, d.z]);
    check(along === true, "a teleport 3 m down the same passage may land");
    // the stand rule through stone: the ascending passage runs over the descending one (dims.js); placed in the descending
    // passage just before the first point where the ascending one's floor stands over it, with that section built, a landing on
    // the upper floor straight ahead is refused (its floor and the passage's ceiling between), one on the passage's own floor there is not
    {
      const J = await page.evaluate(([z0]) => { for (let zz = z0; zz < z0 + 80; zz += 0.25) { const hi = window.__PG.floorAt(0, zz, 1e9), lo = hi == null ? null : window.__PG.floorAt(0, zz, hi - 0.5); if (lo != null && hi > lo + 1.5) return { z: zz + 0.5, hi: window.__PG.floorAt(0, zz + 0.5, 1e9), lo: window.__PG.floorAt(0, zz + 0.5, hi - 0.5) }; } return null; }, [z0]);
      if (!J) check(false, "test setup: a floor stacked over the descending passage (none found)");
      else {
        const zf = J.z - 2.5, ff = await page.evaluate(([z, y]) => window.__PG.floorAt(0, z, y), [zf, J.lo + 2]);
        await page.evaluate(([z, f]) => window.__PG.xrPlace(0, z, Math.PI, f), [zf, ff]);
        await page.waitForFunction(() => ["s1", "s2"].every((id) => window.__PG.state().built.includes(id)), null, { timeout: 60000 }).catch(() => {});
        await sleep(1500); await frames(5);
        const q = await page.evaluate(([zJ, hi, lo]) => { const s = window.__PG.state(); return { s, up: window.__PG.canStand(0, zJ, s.x, s.z, hi), down: window.__PG.canStand(0, zJ, s.x, s.z, lo) }; }, [J.z, J.hi, J.lo]);
        check(q.s.region === "desc" && q.up === false, `from the descending passage (${q.s.region}), a landing on the ascending passage's floor ${(J.hi - J.lo).toFixed(2)} m over it, 2.5 m ahead, is refused: stone between`);
        check(q.down === true, "a landing on the descending passage's own floor at the same spot is not");
      }
      await page.evaluate(([z, f]) => window.__PG.xrPlace(0, z, Math.PI, f), [z0, f0]); await frames(10);
    }
    // stick walking down the slope (the left stick forward), held until the head is 1 m on (at most 20 s): the engine's
    // own clock moves it, and on a slow software renderer its frame steps are clamped, so a fixed wall time (once 1.5 s)
    // covers less ground there than in a headset; how far, not how long, is what this tests
    {
      const fr0 = await page.evaluate(() => window.__fx.frames), t0 = Date.now();
      await page.evaluate(() => { window.__fx.lsource.gamepad = { axes: [0, 0, 0, -1], buttons: [] }; });
      while (Date.now() - t0 < 20000 && !(await page.evaluate((z) => window.__PG.state().z - z > 1.0, d.z))) await sleep(80);
      await page.evaluate(() => { window.__fx.lsource.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; });
      console.log(`       (stick held ${((Date.now() - t0) / 1000).toFixed(1)} s, ${(await page.evaluate(() => window.__fx.frames)) - fr0} frames)`);
    }
    await frames(10);
    const w = await page.evaluate(() => window.__PG.state());
    const fw = await page.evaluate(([x, z, y]) => window.__PG.floorAt(x, z, y), [w.x, w.z, w.foot + 0.35]);
    check(w.z - d.z > 0.8 && w.foot < d.foot - 0.3 && Math.abs(fw - w.foot) < 0.02 && w.region === "desc", `stick walking goes down the passage on its floor (${(w.z - d.z).toFixed(2)} m on, ${(d.foot - w.foot).toFixed(2)} m down; floor ${w.foot.toFixed(3)} vs ${fw.toFixed(3)})`);
    check(Math.abs(w.y - w.foot - 1.02) < 0.06, `still at the passage's eye height (${(w.y - w.foot).toFixed(2)} m)`);
  }
  // b2. the lowered view in low passages (follow-up (iii)): stick walking from the ledge into the descending passage and
  // back out, the view's height only ever changes in a frame drawn at the dip's darkest (never a glide), going in takes no
  // more dips than height steps passed, and coming out it rises again once (a rise waits until the low ceiling is behind)
  {
    const zL = V0.D.entZ - 2.4;
    await page.evaluate(([z, f]) => window.__PG.xrPlace(0, z, Math.PI, f), [zL, V0.D.entY]);   // on the ledge, facing the entrance (+z)
    await frames(10); await sleep(500);
    const L0 = await page.evaluate(() => window.__PG.state());
    check(L0.region === "ledge" && L0.xr.duck === 0, `test setup: on the ledge at full height (region ${L0.region}, lowered ${L0.xr.duck} m)`);
    const stick = (ay) => page.evaluate((ay) => { window.__fx.lsource.gamepad = { axes: [0, 0, 0, ay], buttons: [] }; }, ay);
    const walkUntil = async (ay, done, arg, ms) => { await stick(ay); const t0 = Date.now(); while (Date.now() - t0 < ms && !(await page.evaluate(done, arg))) await sleep(80); await stick(0); };
    // a change of height, and whether it was drawn in its dip's darkest frame: the veil at its peak for that dip (no darker
    // sample just before or after it) and nearly closed (a frame can land a few ms past the peak, as a teleport's does)
    const changes = (smp) => smp.map((q, i) => (i && q.duck != null && smp[i - 1].duck != null && Math.abs(q.duck - smp[i - 1].duck) > 1e-3 ? Object.assign({ dark: q.fade >= 0.7 && smp.slice(Math.max(0, i - 3), i + 4).every((r) => r.fade <= q.fade + 1e-6) }, q) : null)).filter(Boolean);
    // in: forward until well down the passage
    await startSampler();
    await walkUntil(-1, (z) => window.__PG.state().region === "desc" && window.__PG.state().z > z, V0.D.entZ + 1.2, 15000);
    await frames(10); await sleep(400);
    const Hi = await stopSampler(), I = await page.evaluate(() => window.__PG.state());
    const ci = changes(Hi.smp.filter((q) => q.site));
    check(I.region === "desc" && Math.abs(I.y - I.foot - 1.02) < 0.06, `walked into the descending passage: the view at its eye height (${(I.y - I.foot).toFixed(2)} m over its floor, region ${I.region})`);
    check(ci.length >= 1 && ci.every((q) => q.dark), `going in, the view changed height only in the dip's darkest frame (${ci.length} change${ci.length === 1 ? "" : "s"}, veil ${ci.map((q) => q.fade).join(", ")}): no glide`);
    check(ci.length >= 1 && ci.length <= 2 && ci[ci.length - 1].duck < -0.5, `going in: no more dips than height steps passed (the mouth's 1.3 m, the passage's 1.02 m): ${ci.length}, ${ci.map((q) => q.region + " " + q.duck).join(" → ")} m`);
    // out: backwards to the ledge, then a moment standing still
    await page.evaluate(() => { window.__smpOn = true; window.__smp = []; window.__ft = []; });
    await walkUntil(1, (z) => { const s = window.__PG.state(); return s.region === "ledge" && s.z < z; }, V0.D.entZ - 2.0, 20000);
    await frames(10); await sleep(1500); await frames(5);
    const Ho = await stopSampler(), O = await page.evaluate(() => window.__PG.state());
    const co = changes(Ho.smp.filter((q) => q.site));
    check(O.region === "ledge" && O.xr.duck === 0 && Math.abs(O.y - O.foot - 1.6) < 0.06, `back on the ledge the view is at full height again (${(O.y - O.foot).toFixed(2)} m, lowered ${O.xr.duck} m)`);
    check(co.length >= 1 && co.every((q) => q.dark), `coming out, the view rose only in the dip's darkest frame (${co.length} change${co.length === 1 ? "" : "s"}, veil ${co.map((q) => q.fade).join(", ")})`);
    check(co.length === 1, `coming out it rises once, not step by step (${co.length}: ${co.map((q) => q.duck).join(" → ")} m)`);
    check(L0.xr.duckWalled === 0 && I.xr.duckWalled === 0 && O.xr.duckWalled === 0, `walking in and out of the open mouth, no reach was taken for walled (${O.xr.duckWalled})`);
  }
  // b3. a low passage behind stone does not lower the view (#272 review advisory (a)). In the recess beside the entrance,
  // 0.7 m to the side of the mouth (1.3 m), the view is lowered: the mouth is in reach in the open. A stand-in wall is then
  // put up between them (a thin sheet of stone, in the scene for this test only, among the walls the engine casts rays
  // at): the view stays at full height there, the reaches behind it are counted as walled; taken down, lowered again.
  // The walk-ins above (b2) count no reach as walled, so no open doorway is taken for stone
  {
    const P = { x: -0.7, z: V0.D.entZ - 0.66 };
    const at = async (p) => { await page.evaluate(([x, z, f]) => window.__PG.xrPlace(x, z, Math.PI, f), [p.x, p.z, V0.D.entY]); await frames(10); await sleep(400); return page.evaluate(() => window.__PG.state()); };
    const R0 = await at(P);
    check(R0.region === "recess" && R0.xr.duck < -0.2, `test setup: in the recess 0.7 m beside the mouth, in the open, the view is lowered (region ${R0.region}, lowered ${R0.xr.duck} m)`);
    const w0 = R0.xr.duckWalled;
    const up = await page.evaluate(([x, z0, z1, y]) => {
      const m = window.__PG.stone().find((o) => o.userData.wall); if (!m) return false;
      const g = new m.geometry.constructor(), A = m.geometry.attributes.position.constructor;
      g.setAttribute("position", new A(new Float32Array([x, y, z0, x, y, z1, x, y + 3, z1, x, y, z0, x, y + 3, z1, x, y + 3, z0]), 3));
      const w = new m.constructor(g, new m.material.constructor({ side: 2 })); w.userData = Object.assign({}, m.userData);
      m.parent.updateMatrixWorld(true); w.applyMatrix4(m.parent.matrixWorld.clone().invert()); m.parent.add(w); w.updateMatrixWorld(true);
      window.__testWall = w; return true;
    }, [P.x + 0.12, V0.D.entZ - 1.6, V0.D.entZ + 0.4, V0.D.entY - 0.5]);
    const R1 = await at(P);
    check(up && R1.region === "recess" && R1.xr.duck === 0 && R1.xr.duckWalled > w0, `a wall between: the view stays at full height (lowered ${R1.xr.duck} m), the mouth behind it not counted (${R1.xr.duckWalled - w0} reach${R1.xr.duckWalled - w0 === 1 ? "" : "es"} walled)`);
    await page.evaluate(() => { const w = window.__testWall; if (w) { w.parent.remove(w); w.geometry.dispose(); w.material.dispose(); } delete window.__testWall; });
    const R2 = await at(P);
    check(R2.xr.duck < -0.2, `the wall taken down: lowered again (${R2.xr.duck} m)`);
  }
  // c. the Vestibule's doorway portal: to the ledge, dark until it is built
  {
    await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, 0, 0), [V0.x, V0.z - 3.9]);   // facing the doorway (-z)
    await frames(30); await sleep(800);
    const t0 = await page.evaluate(() => window.__PG.state());
    await startSampler();
    // walk the head (room-scale) a step at a time into the doorway's portal
    for (let k = 0; k < 20; k++) { await page.evaluate(() => { window.__fx.head.z -= 0.1; }); await page.waitForTimeout(50); if (await page.evaluate(() => window.__PG.state().region !== "v" && window.__PG.state().region !== "v-door")) break; }
    await page.waitForFunction(() => { const s = window.__PG.state(); return s.built.includes("s1") && !s.xr.held && s.xr.move.fade === 0 && s.region !== "v" && s.region !== "v-door"; }, null, { timeout: 60000 }).catch(() => {});
    const H2 = await stopSampler(), t1 = await page.evaluate(() => window.__PG.state());
    check(t1.where !== t0.where && /ledge|recess|mouth/.test(t1.region), `the doorway portal moves you to the ledge outside the entrance (${t0.region} → ${t1.region})`);
    const j0 = H2.smp.findIndex((s) => s.fade >= 0.85), j1 = H2.smp.findIndex((s, i) => i > j0 && !s.held);
    check(j0 >= 0 && H2.smp.slice(j0, j1).every((s) => s.fade >= 0.85), `through it in the dark: held at its darkest until the section is there (${j1 - j0} samples)`);
    check(t1.x !== undefined && Math.abs(t1.y - t1.foot - 1.6) < 0.1, `standing on the ledge at your own height (${(t1.y - t1.foot).toFixed(2)} m)`);
  }

  // out through the Vestibule's exit portal: placed facing it, the head steps in until the dip starts, then stands still
  const exitBack = async (late) => {
    await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, Math.PI, 0), [V0.x, V0.z + 3.6]);   // facing the exit portal (+z)
    await frames(30); await sleep(800);
    await startSampler();
    await page.evaluate((l) => { window.__late = l ? 1 : 0; }, !!late);
    for (let k = 0; k < 30; k++) { await page.evaluate(() => { window.__fx.head.z -= 0.1; }); await page.waitForTimeout(50); if (await page.evaluate(() => { const s = window.__PG.state(); return window.__MU.away() === null || !s.xr || s.xr.move.fade > 0; })) break; }
    await page.waitForFunction(() => window.__MU.away() === null && window.__MU.xrMove().fade === 0, null, { timeout: 20000 }).catch(() => {});
    await frames(5);
    return stopSampler();
  };
  const visit = async () => {
    // the rig placed so the head, where it is, stands in front of the arch facing it. Before, the head was first moved
    // back to the rig's middle and drawn for 3 frames with the rig still where the hand-back left it: a view from 4.3 m
    // behind the visitor, which drew two Rotunda rooms' upper panels for the first time and made section 4's GPU count
    // grow when it was taken facing the arch (VR-STATUS 000f, VR run 2026-12-27 22:33: the check's own first upload, not
    // a leak; the counts then held from the second visit to the third)
    await page.evaluate(([x, z]) => window.__MU.xrPlace(x, z, 0), [AX, AZ + 2.4]); await frames(5);
    const st = await page.evaluate(() => window.__MU.state());
    check(Math.hypot(st.x - AX, st.z - (AZ + 2.4)) < 0.05 && angd(st.yaw, 0) < 0.05, `placed in front of the arch for the walk in, facing it (${st.x.toFixed(2)}, ${st.z.toFixed(2)}, yaw ${st.yaw.toFixed(2)})`);
    await walkIn();
    await chooseSite(page, "great-pyramid");
    await page.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return window.__MU.away() === "great-pyramid" && s.xr && s.built.includes("v") && !s.xr.held; }, null, { timeout: 90000 }).catch(() => {});
    await frames(5);
    return page.evaluate(() => ({ away: window.__MU.away(), pg: window.__PG.state() }));
  };

  // the view through a hand-back: the site's veil reaches its darkest; the museum's first sample is still dark, and it only
  // opens from there
  const handBackVeil = (H, what) => {
    const k1 = H.smp.findIndex((q) => q.away === null), before = H.smp.slice(0, k1), after = H.smp.slice(k1);
    const peak = Math.max(0, ...before.filter((q) => q.site).map((q) => q.fade)), mono = after.every((q, i) => i === 0 || q.fade <= after[i - 1].fade + 1e-6);
    // which part failed is said (VR run 05:16 advisory: one message for four conditions)
    const why = [k1 > 0 ? "" : "no sample with the site still open", peak >= 0.85 ? "" : "the site's veil never reached its darkest",
      after.length ? "" : "no sample back in the museum", after.length && after[0].fade < 0.3 ? "the museum's first sample was already open" : "",
      mono ? "" : "the museum's veil went back up"].filter(Boolean);
    check(!why.length, `${what}dark through the hand-back, then open: the site's veil to ${peak}, the museum's from ${after.length ? after[0].fade : "?"} down to 0, never back up (${H.smp.length} samples${why.length ? "; FAILED: " + why.join("; ") + "; the museum's veil, frame by frame: " + after.map((q) => q.fade).join(" ") : ""})`);
  };

  console.log("3. back to the museum, still in the headset");
  let R1;
  {
    const H3 = await exitBack();
    const r = await page.evaluate(() => ({ x: window.__MU.xr(), m: window.__MU.xrMove(), s: window.__MU.state(), pg: window.__PG.state(), u: location.pathname, sessions: window.__fx.sessions }));
    check(r.x.presenting && r.sessions === 1 && ends.length === 0 && /museum\.html$/.test(r.u), "the exit portal hands back to the museum: still in VR, the same session, the same page");
    check(Math.hypot(r.s.x - BACK.x, r.s.z - BACK.z) < 0.05 && angd(r.s.yaw, BACK.yaw) < 0.05, `a step in front of the arch, facing it (${r.s.x.toFixed(2)}, ${r.s.z.toFixed(2)}, yaw ${r.s.yaw.toFixed(2)})`);
    handBackVeil(H3, "");
    check(r.m.ctrlInRig === 2 && r.m.walkOn === true && r.pg.xr === null && r.pg.calls === 0, `the controllers are the museum's again (${r.m.ctrlInRig}), walking still on (${r.m.walkOn}); the engine has let go`);
    // the museum's trigger answers again: its teleport aims
    await aimAt((await page.evaluate(() => window.__MU.xrHeight().rig)), BACK.x, BACK.z + 2.5, 0); await frames(2);
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 }).catch(() => {});
    const am = await page.evaluate(() => window.__MU.xrMove());
    check(am.aiming, `the museum's trigger aims its teleport again (marker ${am.marker})`);
    await page.evaluate(() => window.__fx.press("selectend")); await frames(20);
    // after the museum's own arc and marker have been drawn once: at the hand-back's spot, facing the arch, the way the
    // hand-back leaves you; the second visit's count below the same way (VR-STATUS 000f: counted facing the hall until
    // the check's own stray view was found, see visit())
    await page.evaluate(([x, z, yaw]) => window.__MU.xrPlace(x, z, yaw), [BACK.x, BACK.z, BACK.yaw]); await frames(20);
    R1 = await page.evaluate(() => window.__MU.state());
  }
  console.log("4. again: a second visit and back (nothing kept), a third ended by leaving VR");
  {
    const v2 = await visit();
    check(v2.away === "great-pyramid" && v2.pg.calls > 0 && v2.pg.xr && v2.pg.xr.ctrlInRig === 2, `walking into the arch again opens a second visit (${v2.away})`);
    const H4 = await exitBack(true);
    const late = await page.evaluate(() => window.__late);
    const r2pre = await page.evaluate(() => window.__MU.state());   // where the hand-back put you, before turning for the count
    check(late === 2, `the late hand-back was staged: the museum's first frame back came 40 ms "before" the hand-back (${late})`);
    handBackVeil(H4, "a late hand-back (its first frame's time before the hand-back ran) is ");
    await page.evaluate(([x, z, yaw]) => window.__MU.xrPlace(x, z, yaw), [BACK.x, BACK.z, BACK.yaw]); await frames(20);
    const r2 = await page.evaluate(() => ({ s: window.__MU.state(), m: window.__MU.xrMove() }));
    check(Math.hypot(r2pre.x - BACK.x, r2pre.z - BACK.z) < 0.05 && angd(r2pre.yaw, BACK.yaw) < 0.05, `the second hand-back too puts you a step in front of the arch, facing it (${r2pre.x.toFixed(2)}, ${r2pre.z.toFixed(2)}, yaw ${r2pre.yaw.toFixed(2)})`);
    check(r2.s.geometries <= R1.geometries && r2.s.textures <= R1.textures, `a visit frees its GPU memory: geometries ${R1.geometries} → ${r2.s.geometries}, textures ${R1.textures} → ${r2.s.textures} (after the first visit and after the second, at the same spot)`);
    check(r2.m.ctrlInRig === 2 && r2.m.controllers === 2, "the controllers are the museum's again");
    const v3 = await visit();
    check(v3.away === "great-pyramid" && v3.pg.xr, "a third visit opens");
    await page.evaluate(() => window.__MU.xrExit());
    await page.waitForFunction(() => !window.__MU.xr().presenting && window.__MU.away() === null, null, { timeout: 20000 }).catch(() => {});
    await sleep(1200);
    const e = await page.evaluate(() => ({ x: window.__MU.xr(), s: window.__MU.state(), pg: window.__PG.state(), u: location.pathname }));
    check(!e.x.presenting && e.x.mode === "flat" && e.s.calls > 0 && e.pg.xr === null && e.pg.calls === 0, `leaving VR during the visit ends it: the flat museum draws (${e.s.calls} calls), the engine has let go`);
    check(Math.hypot(e.s.x - BACK.x, e.s.z - BACK.z) < 0.05 && angd(e.s.yaw, BACK.yaw) < 0.05 && /museum\.html$/.test(e.u), `standing a step in front of the arch, facing it (${e.s.x.toFixed(2)}, ${e.s.z.toFixed(2)})`);
  }
  check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.slice(0, 4).join(" | ") : ""}`);

  console.log("5. the engine fails to download in the headset (a dropped connection): back in the museum with nothing lost");
  {
    // a fresh page (its own module map, so the engine has never been loaded), the engine's request refused
    const p5 = await ctx.newPage();
    const err5 = []; p5.on("pageerror", (e) => err5.push(String(e)));
    await p5.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "on"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
    await p5.addInitScript(fakeXR, { controller: true, left: true });
    await p5.route(/\/pilgrimage\/engine\.js/, (r) => r.abort());
    await p5.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
    await p5.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await p5.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
    await sleep(1500);
    await p5.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 2.4]);
    await p5.click("#mu-vr-btn", { force: true });
    await p5.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2, null, { timeout: 30000 });
    const w0 = await p5.evaluate(() => window.__MU.xrMove().walkOn);
    let tried = false;
    for (let k = 0; k < 30; k++) {
      await p5.evaluate((k) => { window.__fx.head.z = -1.4 - k * 0.1; }, k);
      await p5.waitForTimeout(50);
      if (await p5.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) { tried = true; break; }
    }
    if (tried) tried = (await chooseSite(p5, "great-pyramid")).hover === "great-pyramid";
    await p5.waitForFunction(() => window.__MU.away() === null && window.__MU.xrMove().fade === 0, null, { timeout: 30000 }).catch(() => {});
    await sleep(500);
    const f = await p5.evaluate(() => ({ x: window.__MU.xr(), m: window.__MU.xrMove(), away: window.__MU.away(), u: location.pathname, sessions: window.__fx.sessions, set: (() => { try { return localStorage.getItem("mu-vr-walk"); } catch (e) { return null; } })() }));
    check(w0 === true && tried, `test setup: walking on (${w0}), the arch walked into (${tried})`);
    check(f.x.presenting && f.sessions === 1 && f.away === null && /museum\.html$/.test(f.u), "back in the museum, still in VR, the same session and page");
    check(f.m.ctrlInRig === 2 && f.m.fade === 0, `the controllers are the museum's (${f.m.ctrlInRig}) and the view is open (${f.m.fade})`);
    check(f.m.walkOn === true && f.set === "on", `stick walking is still on (${f.m.walkOn}), as the walking setting says (${f.set})`);
    check(err5.length === 0, `no uncaught script errors (the refused download is caught and logged)${err5.length ? " — " + err5.slice(0, 3).join(" | ") : ""}`);
    await p5.close();
  }
  // a fresh page (its own module map, so no section has been loaded yet) in the headset in front of the arch, walking on,
  // with the entrance section's module (s1-entrance.js) answered by `onS1`; the visitor walks into the arch and is left
  // standing in the Vestibule facing its doorway portal, with the entrance section not yet built
  const freshVisit = async (onS1) => {
    const p = await ctx.newPage();
    const errs = [], logged = []; p.on("pageerror", (e) => errs.push(String(e)));
    p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) logged.push(m.text()); });
    const asked = []; await p.route(/\/pilgrimage\/sites\/great-pyramid\/s1-entrance\.js/, (r) => { asked.push(Date.now()); return onS1(r); });
    await p.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "on"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
    await p.addInitScript(fakeXR, { controller: true, left: true });
    await p.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
    await p.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await p.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
    await sleep(1500);
    await p.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 2.4]);
    await p.click("#mu-vr-btn", { force: true });
    await p.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2, null, { timeout: 30000 });
    for (let k = 0; k < 30; k++) {
      await p.evaluate((k) => { window.__fx.head.z = -1.4 - k * 0.1; }, k);
      await p.waitForTimeout(50);
      if (await p.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) break;
    }
    await chooseSite(p, "great-pyramid");
    await p.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return window.__MU.away() === "great-pyramid" && s && s.xr && s.built.includes("v") && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 90000 }).catch(() => {});
    await p.evaluate(([x, z]) => window.__PG.xrPlace(x, z, 0, 0), [V0.x, V0.z - 3.9]);   // facing the doorway (-z), as in 2c
    const fr = (n) => p.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
    await fr(30); await sleep(800);
    return { p, errs, logged, asked, fr, s0: await p.evaluate(() => window.__PG.state()) };
  };
  // the head (room-scale) a step at a time into the doorway's portal, until its dip has started
  const intoDoorway = async (p) => {
    for (let k = 0; k < 20; k++) { await p.evaluate(() => { window.__fx.head.z -= 0.1; }); await p.waitForTimeout(50); if (await p.evaluate(() => { const s = window.__PG.state(); return s.xr.move.fade > 0 || (s.region !== "v" && s.region !== "v-door"); })) return true; }
    return false;
  };
  const HOLD_MS = 3000;   // how long the entrance section's module is kept back in 6a

  console.log("6. the doorway portal when its section is still downloading, and when it fails (the held-dark path, #262 review advisory 1)");
  {
    // a. the entrance's module kept back HOLD_MS after it is asked for: through the doorway in the dark, held there, then open
    let free; const gate = new Promise((r) => { free = r; });
    const F = await freshVisit(async (r) => { await gate; await r.continue(); });
    check(F.s0.region === "v" && !F.s0.built.includes("s1") && F.asked.length === 0, `test setup (a): in the Vestibule facing the doorway, the entrance section never built nor asked for (built ${F.s0.built}; asked ${F.asked.length})`);
    await startSampler(F.p);
    const went = await intoDoorway(F.p);
    await F.p.waitForFunction(() => window.__PG.state().region !== "v" && window.__PG.state().region !== "v-door", null, { timeout: 20000 }).catch(() => {});
    const tAsk = Date.now(); while (!F.asked.length && Date.now() - tAsk < 20000) await sleep(50);
    await sleep(HOLD_MS);
    const mid = await F.p.evaluate(() => window.__PG.state());
    free();
    await F.p.waitForFunction(() => { const s = window.__PG.state(); return s.built.includes("s1") && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 60000 }).catch(() => {});
    await F.fr(3);
    const H6 = await stopSampler(F.p), t1 = await F.p.evaluate(() => window.__PG.state());
    const j0 = H6.smp.findIndex((s) => s.fade >= 0.85), js = H6.smp.findIndex((s) => s.s1), jo = H6.smp.findIndex((s, i) => i > j0 && s.fade < 0.85);
    const waiting = j0 >= 0 ? H6.smp.slice(j0, js < 0 ? H6.smp.length : js) : [];
    const waitMs = waiting.length ? waiting[waiting.length - 1].t - waiting[0].t : 0;
    check(went && F.asked.length === 1 && mid.region !== "v" && mid.region !== "v-door" && !mid.built.includes("s1"), `through the doorway while its section downloads: moved to its start (${mid.region}), the section asked for once (${F.asked.length}), not built yet`);
    check(mid.xr.held && mid.xr.move.fade >= 0.85, `held dark while it is kept back (held ${mid.xr.held}, veil ${mid.xr.move.fade})`);
    check(waiting.length > 10 && waitMs >= HOLD_MS - 500 && waiting.every((s) => s.fade >= 0.85 && s.held), `every frame from the dip's darkest until the section is built is at its darkest and held (${waiting.length} frames over ${(waitMs / 1000).toFixed(1)} s; lightest ${waiting.length ? Math.min(...waiting.map((s) => s.fade)) : "?"})`);
    check(js >= 0 && jo >= js, `the view opens only once the section is built (first built frame ${js}, first open frame ${jo})`);
    const gaps = H6.ft.slice(1).map((t, i) => t - H6.ft[i]), maxGap = gaps.length ? Math.max(...gaps) : Infinity;
    check(maxGap < 3000, `the headset frames never stop while it waits (longest gap ${maxGap.toFixed(0)} ms)`);
    check(t1.built.includes("s1") && /ledge|recess|mouth/.test(t1.region) && Math.abs(t1.y - t1.foot - 1.6) < 0.1 && t1.xr.move.fade === 0, `then open on the ledge at your own height (${t1.region}, ${(t1.y - t1.foot).toFixed(2)} m, veil ${t1.xr.move.fade})`);
    check(F.errs.length === 0 && F.logged.length === 0, `0 script errors${F.errs.concat(F.logged).length ? " — " + F.errs.concat(F.logged).slice(0, 3).join(" | ") : ""}`);
    await F.p.close();
  }
  {
    // b. the entrance's module refused (a dropped connection): the view is not left dark for good
    const F = await freshVisit((r) => r.abort());
    check(F.s0.region === "v" && !F.s0.built.includes("s1") && F.asked.length === 0, `test setup (b): in the Vestibule facing the doorway, the entrance section never asked for (asked ${F.asked.length})`);
    // the warm-up's last step asks for sections[1] (the entrance) directly; wait for that ask (refused) before the doorway,
    // so that the window below counts only the retries made by walking (review of #291, F1)
    const tW = Date.now(); while (!F.asked.length && Date.now() - tW < 60000) await sleep(50);
    await sleep(300);
    const nw = F.asked.length;
    check(nw === 1, `test setup (b): the warm-up asked for the entrance section once, and it was refused, before the doorway (asked ${nw} in ${((Date.now() - tW) / 1000).toFixed(1)} s)`);
    await startSampler(F.p);
    const went = await intoDoorway(F.p);
    await F.p.waitForFunction(() => { const s = window.__PG.state(); return s.region !== "v" && s.region !== "v-door" && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 30000 }).catch(() => {});
    const n0 = F.asked.length; await sleep(6000);
    const H7 = await stopSampler(F.p), t1 = await F.p.evaluate(() => window.__PG.state()), n1 = F.asked.length;
    console.log(`       (the entrance's module asked for ${nw}× by the warm-up, ${n0}× by the time the view opened, ${n1}× after 6 s more; ${F.logged.length} refusals logged, none uncaught)`);
    // while you stand in its section the engine tries again, but with a wait between tries (2 s, doubling with each refusal:
    // after the warm-up's and the doorway's refusals the next wait is 4 s, then 8 s): over 6 s, one more ask (at most 3),
    // never none (walking does retry) and not one every few frames
    check(n1 - n0 >= 1 && n1 - n0 <= 3, `standing in the refused section, it is asked for again with a wait between tries (${n1 - n0} more in 6 s; want 1 to 3)`);
    check(went && n0 > nw && !t1.built.includes("s1") && !t1.xr.held && t1.xr.move.fade === 0, `through the doorway with its section refused: the view opens again (held ${t1.xr.held}, veil ${t1.xr.move.fade}; asked ${n0})`);
    check(H7.smp.some((s) => s.fade >= 0.85 && s.held), "after being held dark while it was tried");
    check(F.errs.length === 0, `no uncaught script errors (the refused download is caught and logged)${F.errs.length ? " — " + F.errs.slice(0, 3).join(" | ") : ""}`);
    await F.p.close();
  }
  console.log("7. the headset's system menu over the session (Carter's headset walk, 2026-12-27: re-entry after a visit)");
  {
    const F = await freshVisit((r) => r.continue());
    const P = F.p, fr = F.fr;
    const site = () => P.evaluate(() => { const s = window.__PG.state(); return s.xr ? s.xr.move : null; });
    // a press under way (selectstart, no selectend), then the menu over the session taking the controllers, then back
    const pressThenMenu = async (state, drop) => { await P.evaluate(() => window.__fx.press("selectstart")); await fr(3); await P.evaluate(([st, d]) => window.__fx.system(st, { drop: d }), [state, drop]); await sleep(800); await P.evaluate(() => window.__fx.system("visible")); await fr(30); };
    // a. in the site
    await pressThenMenu("visible-blurred", true);
    const a1 = await site();
    check(a1 && !a1.aiming && a1.controllers === 2, `in the site: a press cut off by the menu taking the controllers leaves no aim once they are back (aiming ${a1 && a1.aiming}, ${a1 && a1.controllers} controllers)`);
    await P.evaluate(([x, z]) => window.__PG.xrPlace(x, z, Math.PI, 0), [V0.x, V0.z + 3.6]); await fr(30); await sleep(800);
    for (let k = 0; k < 30; k++) { await P.evaluate(() => { window.__fx.head.z -= 0.1; }); await P.waitForTimeout(50); if (await P.evaluate(() => { const s = window.__PG.state(); return window.__MU.away() === null || !s.xr || s.xr.move.fade > 0; })) break; }
    await P.waitForFunction(() => window.__MU.away() === null && window.__MU.xrMove().fade === 0, null, { timeout: 20000 }).catch(() => {});
    await fr(5);
    const b0 = await P.evaluate(() => ({ away: window.__MU.away(), s: window.__MU.state(), x: window.__MU.xr() }));
    check(b0.away === null && b0.x.presenting, `then its exit portal still hands back to the museum, in the headset (away ${b0.away})`);
    check(Math.hypot(b0.s.x - BACK.x, b0.s.z - BACK.z) < 0.05 && angd(b0.s.yaw, BACK.yaw) < 0.05, `back a step in front of the arch, facing it (${b0.s.x.toFixed(2)}, ${b0.s.z.toFixed(2)}, yaw ${b0.s.yaw.toFixed(2)})`);
    // b. in the museum, just back: the same, then the stick pushed forward
    await pressThenMenu("visible-blurred", true);
    const m1 = await P.evaluate(() => window.__MU.xrMove());
    check(b0.away === null && !m1.aiming && m1.controllers === 2 && m1.ctrlInRig === 2, `in the museum: a press cut off the same way leaves no aim (aiming ${m1.aiming}, ${m1.controllers} controllers)`);
    // c. the menu over the session with the controllers kept: a held trigger aims nothing, and is let go without a teleport
    const tp0 = m1.teleports;
    await P.evaluate(() => window.__fx.press("selectstart")); await fr(2);
    await P.evaluate(() => window.__fx.system("visible-blurred")); await sleep(800);
    const c1 = await P.evaluate(() => window.__MU.xrMove());
    await P.evaluate(() => window.__fx.press("selectend")); await P.evaluate(() => window.__fx.system("visible")); await fr(10);
    const c2 = await P.evaluate(() => window.__MU.xrMove());
    check(b0.away === null && !c1.aiming && c1.blurred && !c2.aiming && c2.teleports === tp0, `the menu over the session, controllers kept: a held trigger aims nothing (aiming ${c1.aiming}) and its release makes no teleport (${c2.teleports - tp0})`);
    // the stick pushed forward from where you come back walks you into the arch
    await P.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, -1]; });
    const t0 = Date.now(); let opened = false;
    while (Date.now() - t0 < 12000) { await sleep(100); if (await P.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) { opened = true; break; } }
    await P.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; });
    if (opened) opened = (await chooseSite(P, "great-pyramid")).hover === "great-pyramid";   // the arch's site chooser, then its button
    await P.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return window.__MU.away() === "great-pyramid" && s && s.xr && s.built.includes("v") && !s.xr.held; }, null, { timeout: 60000 }).catch(() => {});
    const d1 = await P.evaluate(() => ({ away: window.__MU.away(), x: window.__MU.xr(), sessions: window.__fx.sessions }));
    check(b0.away === null && opened && d1.away === "great-pyramid" && d1.x.presenting && d1.sessions === 1, `pushing the stick forward from there walks into the arch, and (from its chooser) it opens a visit again, in the same session (${d1.away}, ${(Date.now() - t0) / 1000 | 0} s)`);
    check(F.errs.length === 0 && F.logged.length === 0, `0 script errors${F.errs.concat(F.logged).length ? " — " + F.errs.concat(F.logged).slice(0, 3).join(" | ") : ""}`);
    await P.close();
  }
  await b.close(); srv.close();
  console.log(failed ? `${failed} FAILED` : "all passed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
