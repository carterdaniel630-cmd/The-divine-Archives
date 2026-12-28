// usage: node tools/xr-newgrange-check.js [docs]   (needs Playwright; headless; the stand-in headset of tools/xr-standin.js)
// Checks Newgrange in the headset (VR-STATUS 000b-2; Carter's 1a and "you tell me" of 2026-12-27,
// handoff/decisions-2026-12-27-carter-1a-2-you-tell-me-vr-site-chooser.md: one piece and headset check per site, Newgrange
// first). The hosting, hand-over and hand-back are the Great Pyramid's (tools/xr-site-check.js); this checks them again
// for Newgrange's own ground: an open lawn under the sky, a passage whose floor climbs two metres, a chamber two metres up.
// In the stand-in headset (Quest 2 user agent, two controllers, stick walking on):
//  1. hand-over: walking into the golden arch opens the site chooser; its Newgrange button, pointed at and lit, is
//     pressed; the session never ends and the page never changes; the view stays dark (at the veil's darkest) until the
//     Vestibule is built, then opens; the frames never stop; the controllers move into the site's rig; walking carries over;
//     the head stands in the Vestibule on its floor at the visitor's own eye height;
//  2. in the site:
//     a. a teleport in the Vestibule lands where aimed, on its floor; the museum's trigger does not answer;
//     b. the Vestibule's doorway portal moves the visitor out onto the lawn, held dark until that section is built, then
//        on the grass at their own height;
//     c. on the lawn a teleport lands where aimed; a landing on a stone of the Great Circle is refused (its hole in the
//        lawn), one beside it is not;
//     d. from the strip before the door, stick walking carries the visitor into the passage and up its climbing floor:
//        the view keeps the visitor's own height over the floor (the model's passage is kept high enough to walk
//        upright: site.js, the passage's info point), and is never lowered; a landing out on the lawn seen through the
//        mound's stone from inside the passage is refused, one further up the passage is not;
//     e. near the top of the passage, stick walking carries the visitor into the chamber, on its floor two metres up;
//  3. reading: every one of the site's info points is reached and opened in the headset by pointing at its marker from
//     some walkable spot, on the museum's reading plaque, fitted (nothing within 0.8 m of the eyes) and in clear sight;
//  4. back: the Vestibule's exit portal hands the visitor to the museum, still in the headset, a step in front of the arch
//     facing it, dark then open; the controllers are the museum's again (its teleport aims); 0 script errors throughout.
// It says nothing about a real headset's frame time or comfort: those need Carter in a headset.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const { fakeXR, chooseSite } = require("./xr-standin");
const ROOT = process.argv[2] || "docs", PORT = +process.env.PORT || 8843, ID = "newgrange";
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
  await page.addInitScript((id) => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "on"); localStorage.setItem("pg-seen-" + id, "1"); } catch (e) { /* */ } }, ID);
  await page.addInitScript(fakeXR, { controller: true, left: true });
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
  await sleep(1500);
  const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
  const ends = []; await page.exposeFunction("__noteEnd", () => ends.push(Date.now()));
  // a sampler run right after every headset frame is drawn: who has the view, how dark it is, when the frame came
  const startSampler = () => page.evaluate(() => {
    window.__smp = []; window.__ft = []; window.__smpOn = true;
    const ses = window.__fx.session;
    if (!ses.__wrapped) {
      ses.__wrapped = true; const raf = ses.requestAnimationFrame.bind(ses);
      ses.requestAnimationFrame = (cb) => raf((t, f) => {
        cb(t, f);
        if (!window.__smpOn) return;
        const pg = window.__PG && window.__PG.state(), site = pg && pg.xr, mu = window.__MU.xrMove();
        window.__smp.push({ t: performance.now(), away: window.__MU.away(), site: !!site, fade: site ? site.move.fade : mu.fade, held: site ? site.held : mu.held, built: pg ? pg.built.length : 0, region: pg ? pg.region : null });
        window.__ft.push(performance.now());
      });
    }
  });
  const stopSampler = () => page.evaluate(() => { window.__smpOn = false; return { smp: window.__smp, ft: window.__ft }; });
  const walkIn = async () => {
    const z0 = await page.evaluate(() => window.__fx.head.z);
    for (let k = 0; k < 30; k++) {
      await page.evaluate(([z0, k]) => { window.__fx.head.z = z0 - 1.4 - k * 0.1; }, [z0, k]);
      await page.waitForTimeout(50);
      if (await page.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) break;
    }
  };
  // aim the right controller so its arc lands at (x, z) on the floor at height fy, given the rig [x, y, z, rotY] it is in
  const aimArc = (rig, x, z, fy) => page.evaluate(([rig, x, z, fy]) => {
    const [rx, ry, rz, th] = rig, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
    const wx = rx + k.x * c + k.z * sn, wy = ry + k.y - fy, wz = rz - k.x * sn + k.z * c, dx = x - wx, dz = z - wz, d = Math.hypot(dx, dz);
    let best = 0, err = 1e9; for (let p = -1.2; p <= 0.6; p += 0.002) { const vy = Math.sin(p) * 7, vh = Math.cos(p) * 7, t = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * wy))) / 9.8, e = Math.abs(vh * t - d); if (e < err) { err = e; best = p; } }
    const lx = dx * c - dz * sn, lz = dx * sn + dz * c; k.yaw = Math.atan2(-lx, -lz); k.pitch = best;
  }, [rig, x, z, fy]);
  // the right controller pointed straight at a world point (for the info markers)
  const aimAt = (p) => page.evaluate((p) => {
    const [rx, ry, rz, th] = window.__PG.state().xr.rig, k = window.__fx.ctrl, c = Math.cos(th), s = Math.sin(th);
    const wx = rx + k.x * c + k.z * s, wy = ry + k.y, wz = rz - k.x * s + k.z * c;
    let dx = p[0] - wx, dy = p[1] - wy, dz = p[2] - wz; const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    k.pitch = Math.asin(dy); k.yaw = Math.atan2(-lx, -lz);
  }, p);
  const handsByHead = () => page.evaluate(() => { const h = window.__fx.head; for (const [k, dx, y] of [["ctrl", 0.2, 1.3], ["lctrl", -0.2, 1.2]]) Object.assign(window.__fx[k], { x: h.x + dx, y, z: h.z - 0.3 }); });
  const tap = async () => { await frames(2); await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(3); };
  const PG = () => page.evaluate(() => window.__PG.state());
  // a teleport aimed at (tx, tz) on the floor at fy: where the arc's marker landed, whether it was valid, and where the head went
  const teleport = async (tx, tz, fy) => {
    const st = await PG();
    await aimArc(st.xr.rig, tx, tz, fy); await frames(2);
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__PG.state().xr.move.aiming, null, { timeout: 20000 }).catch(() => {});
    await frames(2);
    const a = (await PG()).xr.move;
    await page.evaluate(() => window.__fx.press("selectend"));
    await page.waitForFunction((n) => window.__PG.state().xr.move.teleports > n, a.teleports, { timeout: 10000 }).catch(() => {});
    await frames(12);
    return { a, s: await PG() };
  };
  const stick = (ay) => page.evaluate((ay) => { window.__fx.lsource.gamepad = { axes: [0, 0, 0, ay], buttons: [] }; }, ay);
  // the left stick held forward until done(state) holds (at most ms): how far, not how long, is what is tested (on this
  // software renderer the engine's frame steps are clamped, so a fixed wall time covers less ground than in a headset)
  const walkUntil = async (done, arg, ms) => {
    await stick(-1); const t0 = Date.now(), seen = [];
    while (Date.now() - t0 < ms) { const s = await PG(); seen.push({ z: s.z, foot: s.foot, eye: +(s.y - s.foot).toFixed(3), duck: s.xr.duck, region: s.region }); if (await page.evaluate(done, arg)) break; await sleep(80); }
    await stick(0); await frames(6);
    return seen;
  };

  // ---- the site's own figures (its site.js, as the engine reads it)
  const G = await page.evaluate(() => import("./pilgrimage/sites/newgrange/site.js?v=1").then((m) => {
    const d = m.default, reg = (id) => { const r = d.regions.find((q) => q.id === id); return r ? { x0: r.x0, x1: r.x1, z0: r.z0, z1: r.z1, y: r.y, y1: r.y1, holes: r.holes || null } : null; };
    return { V0: d.V0, sections: d.sections.map((s) => ({ id: s.id, start: s.start })), lawn: reg("lawn"), porch: reg("porch"), passage: reg("passage"), chamber: reg("chamber") };
  }));

  // ---- into the headset, in front of the arch
  await page.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 2.4]);
  await page.click("#mu-vr-btn", { force: true });
  await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2 && window.__MU.xrSites() && window.__MU.xrRead(), null, { timeout: 60000 });
  await page.evaluate(() => window.__fx.session.addEventListener("end", () => window.__noteEnd()));
  await frames(5);
  const mu0 = await page.evaluate(() => window.__MU.xrMove());
  check(mu0.walkOn === true && mu0.ctrlInRig === 2, `test setup: in the headset with stick walking on, both controllers in the museum's rig (${mu0.ctrlInRig})`);

  console.log("1. the hand-over: into the arch, Newgrange from the chooser");
  await walkIn();
  const ch = await chooseSite(page, ID, { before: () => startSampler() });
  check(ch.opened && ch.hover === ID, `walking into the arch opens the site chooser; its Newgrange button, pointed at and lit (${ch.hover}), is pressed`);
  const muTaps = (await page.evaluate(() => window.__MU.xrMove())).taps;
  await page.waitForFunction((id) => window.__MU.away() === id, ID, { timeout: 30000 }).catch(() => {});
  await page.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return s && s.xr && s.built.includes("v") && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 90000 }).catch(() => {});
  await frames(3);
  const H = await stopSampler();
  const p1 = await page.evaluate(() => ({ away: window.__MU.away(), pg: window.__PG.state(), mu: window.__MU.xrMove(), x: window.__MU.xr(), u: location.pathname, sessions: window.__fx.sessions, canvases: document.querySelectorAll("canvas").length }));
  check(p1.away === ID && p1.x.presenting && p1.sessions === 1 && ends.length === 0, `the VR session is kept (presenting, ${p1.sessions} session, ${ends.length} ended), visiting ${p1.away}`);
  check(/museum\.html$/.test(p1.u) && p1.canvases === 1, `the page never changes (${p1.u}), one canvas`);
  check(p1.pg.xr && p1.pg.built.includes("v") && p1.pg.calls > 0, `Newgrange is open in the headset, drawing (${p1.pg.calls} calls, built ${p1.pg.built})`);
  const i0 = H.smp.findIndex((s) => s.fade >= 0.85), i1 = H.smp.findIndex((s) => s.site && s.built > 0 && !s.held);
  const dark = i0 >= 0 && i1 > i0 ? H.smp.slice(i0, i1) : [];
  const minDark = dark.length ? Math.min(...dark.map((s) => s.fade)) : null;
  check(dark.length > 3 && minDark >= 0.85, `the view stays dark from the dip to the first section built (${dark.length} samples, darkest held ${minDark})`);
  check(H.smp.some((s) => s.site && s.held) && H.smp.findIndex((s) => s.site) <= H.smp.findIndex((s) => s.built > 0), "the site's view is held dark while its first section builds");
  const gaps = H.ft.slice(1).map((t, i) => t - H.ft[i]), maxGap = gaps.length ? Math.max(...gaps) : Infinity;
  check(H.ft.length > 10 && maxGap < 3000, `the headset frames never stop during the hand-over (${H.ft.length} frames, longest gap ${maxGap.toFixed(0)} ms)`);
  check(p1.pg.xr.ctrlInRig === 2 && p1.mu.ctrlInRig === 0 && p1.pg.xr.move.controllers === 2, `the controllers are in the site's rig (${p1.pg.xr.ctrlInRig}), none in the museum's`);
  check(p1.pg.xr.walk === true, "stick walking carries over (on)");
  check(p1.pg.region === "v" && Math.abs(p1.pg.foot) < 1e-6 && Math.abs(p1.pg.xr.floor) < 1e-6 && Math.abs(p1.pg.y - p1.pg.foot - 1.6) < 0.05, `the head stands in the Vestibule on its floor, at the visitor's own eye height (region ${p1.pg.region}, ${(p1.pg.y - p1.pg.foot).toFixed(2)} m over it)`);

  console.log("2. in the site");
  // a. a teleport in the Vestibule
  {
    const st = await PG(), tx = st.x, tz = st.z - 2.5;
    const mt0 = (await page.evaluate(() => window.__MU.xrMove())).teleports;
    const t = await teleport(tx, tz, 0);
    const mu = await page.evaluate(() => window.__MU.xrMove());
    check(t.a.aiming && t.a.valid && Math.hypot(t.a.marker[0] - tx, t.a.marker[1] - tz) < 0.25 && Math.abs(t.a.markerY) < 1e-3, `a. aiming in the Vestibule: the arc lands where aimed, on its floor (${t.a.marker}, y ${t.a.markerY})`);
    check(Math.hypot(t.s.x - tx, t.s.z - tz) < 0.3 && mu.teleports === mt0 && mu.taps === muTaps && !mu.aiming, `the teleport moves the head there (${t.s.x.toFixed(2)}, ${t.s.z.toFixed(2)}); the museum's trigger does not answer`);
  }
  // b. the Vestibule's doorway portal, out onto the lawn
  {
    await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, 0, 0), [G.V0.x, G.V0.z - 3.9]);   // facing the doorway (-z)
    await frames(30); await sleep(800);
    await startSampler();
    for (let k = 0; k < 20; k++) { await page.evaluate(() => { window.__fx.head.z -= 0.1; }); await page.waitForTimeout(50); if (await page.evaluate(() => !["v", "v-door"].includes(window.__PG.state().region))) break; }
    await page.waitForFunction(() => { const s = window.__PG.state(); return s.built.includes("s1") && !s.xr.held && s.xr.move.fade === 0 && !["v", "v-door"].includes(s.region); }, null, { timeout: 60000 }).catch(() => {});
    const H2 = await stopSampler(), t1 = await PG();
    check(t1.region === "lawn" && t1.built.includes("s1"), `b. the doorway portal moves you out onto the lawn before the mound (${t1.region})`);
    const j0 = H2.smp.findIndex((s) => s.fade >= 0.85), j1 = H2.smp.findIndex((s, i) => i > j0 && !s.held);
    check(j0 >= 0 && j1 > j0 && H2.smp.slice(j0, j1).every((s) => s.fade >= 0.85), `through it in the dark: held at its darkest until the section is there (${j1 - j0} samples)`);
    check(Math.abs(t1.foot) < 0.01 && Math.abs(t1.y - t1.foot - 1.6) < 0.06 && t1.xr.duck === 0, `standing on the grass at your own height (${(t1.y - t1.foot).toFixed(2)} m)`);
  }
  // c. on the lawn: a teleport, and the stones of the Great Circle
  {
    const st = await PG();
    const t = await teleport(st.x, st.z - 3, 0);
    check(t.a.valid && Math.hypot(t.s.x - st.x, t.s.z - (st.z - 3)) < 0.3 && t.s.region === "lawn", `c. a teleport on the lawn lands where aimed (${t.s.x.toFixed(2)}, ${t.s.z.toFixed(2)}, ${t.s.region})`);
    const holes = (G.lawn && G.lawn.holes) || [];
    // a stone of the Great Circle: the hole whose centre is nearest the visitor; the visitor placed on the grass 3 m from it
    // (well inside a teleport's reach), and a spot on the grass 1.2 m beside it
    {
      const st2 = await PG(); let h0 = null;
      for (const h of holes) { const cx = (h[0] + h[1]) / 2, cz = (h[2] + h[3]) / 2, d = Math.hypot(cx - st2.x, cz - st2.z); if (!h0 || d < h0.d) h0 = { cx, cz, d }; }
      if (h0) { const k = 3 / h0.d; await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, 0, 0), [h0.cx + (st2.x - h0.cx) * k, h0.cz + (st2.z - h0.cz) * k]); await frames(8); }
    }
    const q = await page.evaluate(([holes]) => {
      const s = window.__PG.state(); let best = null;
      for (const h of holes) { const cx = (h[0] + h[1]) / 2, cz = (h[2] + h[3]) / 2, d = Math.hypot(cx - s.x, cz - s.z); if (!best || d < best.d) best = { cx, cz, d, h }; }
      if (!best) return null;
      const out = [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]].map(([dx, dz]) => [best.cx + dx + Math.sign(dx) * (best.h[1] - best.h[0]) / 2, best.cz + dz + Math.sign(dz) * (best.h[3] - best.h[2]) / 2]).find(([x, z]) => window.__PG.floorAt(x, z, 1) != null);
      return { stone: best, floorOn: window.__PG.floorAt(best.cx, best.cz, 1), canOn: window.__PG.canStand(best.cx, best.cz, s.x, s.z, 0), beside: out || null, canBeside: out ? window.__PG.canStand(out[0], out[1], s.x, s.z, 0) : null };
    }, [holes]);
    check(holes.length >= 5 && q && q.stone.d < 3.2 && q.floorOn == null && q.canOn === false, `a landing on a stone of the Great Circle is refused (${holes.length} stones; the nearest ${q && q.stone.d.toFixed(1)} m off: floor ${q && q.floorOn}, may land ${q && q.canOn})`);
    check(q && q.beside && q.canBeside === true, `one on the grass beside it is not (${q && q.beside && q.beside.map((v) => v.toFixed(2))})`);
  }
  // d. from the strip before the door into the passage and up its climbing floor
  {
    const P = G.porch, A = G.passage;
    const sx = 0, sz = (P.z0 + P.z1) / 2;
    await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, 0, 0), [sx, sz]);   // facing the door (-z)
    await frames(10); await sleep(500);
    const s0 = await PG();
    check(s0.region === "porch" && Math.abs(s0.foot) < 0.01, `d. test setup: on the strip before the door, facing it (${s0.region})`);
    const seen = await walkUntil((z) => { const s = window.__PG.state(); return s.region === "passage" && s.z < z; }, A.z1 - 3.2, 30000);
    const s1 = await PG();
    const fw = await page.evaluate(([x, z, y]) => window.__PG.floorAt(x, z, y), [s1.x, s1.z, s1.foot + 0.35]);
    const inP = seen.filter((q) => q.region === "passage");
    check(s1.region === "passage" && s1.foot > s0.foot + 0.15 && Math.abs(fw - s1.foot) < 0.02, `stick walking carries you through the door and up the passage on its floor (${(sz - s1.z).toFixed(2)} m on, ${(s1.foot - s0.foot).toFixed(2)} m up; floor ${s1.foot.toFixed(3)} vs ${fw.toFixed(3)})`);
    check(inP.length > 3 && inP.every((q) => q.duck === 0 && Math.abs(q.eye - 1.6) < 0.06), `the view keeps your own height over the climbing floor, never lowered (${inP.length} reads, ${Math.min(...inP.map((q) => q.eye))}–${Math.max(...inP.map((q) => q.eye))} m; lowered ${Math.min(...inP.map((q) => q.duck))} m)`);
    // the stand rule from inside the passage: a spot out on the lawn beside the door, seen through the mound's stone, no; a
    // spot 3 m further up the passage, yes
    const r = await page.evaluate(([lx, lz]) => {
      const s = window.__PG.state(), up = window.__PG.floorAt(s.x, s.z - 3, s.foot + 1);
      return { out: window.__PG.floorAt(lx, lz, 1), canOut: window.__PG.canStand(lx, lz, s.x, s.z, 0), up, canUp: up == null ? null : window.__PG.canStand(s.x, s.z - 3, s.x, s.z, up) };
    }, [8, G.lawn.z0 + 2]);
    check(r.out != null && r.canOut === false, `from the passage, a landing on the lawn beside the door (floor ${r.out}) is refused: the mound between`);
    check(r.up != null && r.canUp === true, `one 3 m further up the passage is not (floor ${r.up != null ? r.up.toFixed(2) : r.up})`);
  }
  // e. near the top of the passage, on into the chamber
  {
    const A = G.passage, C = G.chamber, z = A.z0 + 2.2, f = await page.evaluate(([z]) => window.__PG.floorAt(0, z, 3), [z]);
    await page.evaluate(([z, f]) => window.__PG.xrPlace(0, z, 0, f), [z, f]);
    await page.waitForFunction(() => window.__PG.state().built.includes("s3"), null, { timeout: 60000 }).catch(() => {});
    await frames(10); await sleep(500);
    const s0 = await PG();
    check(s0.region === "passage", `e. test setup: near the top of the passage (${s0.region}, floor ${s0.foot})`);
    const seen = await walkUntil((z) => { const s = window.__PG.state(); return s.region === "chamber" && s.z < z; }, C.z1 - 1.0, 30000);
    const s1 = await PG();
    check(s1.region === "chamber" && Math.abs(s1.foot - C.y) < 0.03 && Math.abs(s1.xr.floor - s1.foot) < 0.02, `stick walking carries you into the chamber, on its floor ${C.y} m up (${s1.region}, floor ${s1.foot})`);
    check(Math.abs(s1.y - s1.foot - 1.6) < 0.06 && seen.every((q) => q.duck === 0), `at your own height there (${(s1.y - s1.foot).toFixed(2)} m), never lowered on the way`);
  }

  console.log("3. reading: every info point, in the headset");
  {
    await handsByHead(); await frames(3);
    const ids = await page.evaluate(() => window.__PG.infoIds());
    const sweep = [];
    for (const ip of ids) {
      const cands = await page.evaluate(([p]) => {
        const out = [];
        for (let dx = -6; dx <= 6.01; dx += 0.2) for (let dz = -6; dz <= 6.01; dz += 0.2) {
          const d = Math.hypot(dx, dz); if (d < 1.6 || d > 6) continue;
          const x = p[0] + dx, z = p[2] + dz;
          for (const yy of [p[1] + 0.5, p[1] + 1.5, p[1] - 0.5]) { const f = window.__PG.floorAt(x, z, yy); if (f != null && p[1] - f > -0.3 && p[1] - f < 8 && !out.some((o) => Math.abs(o.f - f) < 0.05 && Math.hypot(o.x - x, o.z - z) < 0.5)) out.push({ x, z, f, d, yaw: Math.atan2(-(p[0] - x), -(p[2] - z)) }); }
        }
        out.sort((a, b) => Math.abs(Math.hypot(a.d, p[1] - a.f - 1.6) - 2.2) - Math.abs(Math.hypot(b.d, p[1] - b.f - 1.6) - 2.2));
        return out.slice(0, 48);
      }, [ip.pos]);
      let done = null; const miss = { portal: 0, marker: 0, eyes: 0, hand: 0, n: cands.length };
      for (const c of cands) {
        if (await page.evaluate(([c]) => window.__PG.inPortal(c.x, c.z, c.f), [c])) { miss.portal++; continue; }
        await page.evaluate(([c]) => window.__PG.xrPlace(c.x, c.z, c.yaw, c.f), [c]);
        await page.waitForFunction(([s]) => window.__PG.state().built.includes(s), [ip.section], { timeout: 90000 }).catch(() => {});
        await frames(4);
        const m = await page.evaluate(([id]) => window.__PG.marker(id), [ip.id]);
        if (!m) { miss.marker++; continue; }
        const r = await page.evaluate(([m]) => window.__PG.xrPickDbg(window.__PG.eyes(), m), [m]);
        if (!(r.hits.length && r.hits[0][0] === ip.id && !(r.walls.length && r.walls[0][1] < r.hits[0][1] - 0.25))) { miss.eyes++; continue; }
        await handsByHead(); await aimAt(m); await frames(3);
        if ((await page.evaluate(() => window.__PG.xrRead())).hover !== ip.id) { miss.hand++; continue; }
        await tap();
        const o = await page.evaluate(() => window.__PG.xrRead());
        done = { id: ip.id, open: o.open && o.id === ip.id, fitted: o.fitted, minDist: o.minDist, scale: o.scale };
        await page.evaluate(() => { window.__fx.ctrl.pitch = 1.2; }); await tap();
        break;
      }
      sweep.push(done || { id: ip.id, none: true, miss });
    }
    const got = sweep.filter((x) => !x.none), none = sweep.filter((x) => x.none), bad = got.filter((x) => !(x.open && x.fitted && x.minDist >= 0.8));
    check(ids.length >= 5 && got.length === sweep.length, `reached and opened by pointing: ${got.length} of ${sweep.length} info points${none.length ? " (not reached — " + none.map((x) => `${x.id}: ${JSON.stringify(x.miss)}`).join("; ") + ")" : ""}`);
    check(got.length > 0 && !bad.length, `each opens fitted, nothing within 0.8 m of the eyes${bad.length ? " — not: " + bad.map((x) => `${x.id} (open ${x.open}, fitted ${x.fitted}, ${x.minDist} m)`).join("; ") : ""} (scales ${[...new Set(got.map((x) => x.scale))].join(", ")})`);
  }

  console.log("4. back to the museum");
  {
    await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, Math.PI, 0), [G.V0.x, G.V0.z + 3.6]);   // facing the exit portal (+z)
    await page.waitForFunction(() => window.__PG.state().built.includes("v"), null, { timeout: 60000 }).catch(() => {});
    await frames(30); await sleep(800);
    await startSampler();
    for (let k = 0; k < 30; k++) { await page.evaluate(() => { window.__fx.head.z -= 0.1; }); await page.waitForTimeout(50); if (await page.evaluate(() => { const s = window.__PG.state(); return window.__MU.away() === null || !s.xr || s.xr.move.fade > 0; })) break; }
    await page.waitForFunction(() => window.__MU.away() === null && window.__MU.xrMove().fade === 0, null, { timeout: 20000 }).catch(() => {});
    await frames(5);
    const H3 = await stopSampler();
    const m = await page.evaluate(() => ({ away: window.__MU.away(), st: window.__MU.state(), x: window.__MU.xr(), mv: window.__MU.xrMove(), sessions: window.__fx.sessions }));
    check(m.away === null && m.x.presenting && m.sessions === 1 && ends.length === 0, `the exit portal hands you back to the museum, still in the headset (${m.sessions} session)`);
    check(Math.hypot(m.st.x - BACK.x, m.st.z - BACK.z) < 0.1 && angd(m.st.yaw, BACK.yaw) < 0.1, `a step in front of the arch, facing it (${m.st.x.toFixed(2)}, ${m.st.z.toFixed(2)}, yaw ${m.st.yaw.toFixed(2)})`);
    check(H3.smp.some((s) => s.fade >= 0.85) && m.mv.fade === 0, `dark, then open (${Math.max(...H3.smp.map((s) => s.fade))} at its darkest)`);
    check(m.mv.ctrlInRig === 2 && m.mv.controllers === 2, `the controllers are the museum's again (${m.mv.ctrlInRig} in its rig)`);
    // its teleport aims again: a press held aims, let go lands
    await page.evaluate(() => { Object.assign(window.__fx.ctrl, { x: window.__fx.head.x + 0.2, y: 1.3, z: window.__fx.head.z - 0.3, yaw: Math.PI, pitch: -0.5 }); }); await frames(3);
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 10000 }).catch(() => {});
    const am = await page.evaluate(() => window.__MU.xrMove());
    await page.evaluate(() => window.__fx.press("selectend")); await frames(10);
    const am2 = await page.evaluate(() => window.__MU.xrMove());
    check(am.aiming && am2.teleports > am.teleports, `the museum's teleport aims and lands again (aiming ${am.aiming}, ${am2.teleports - am.teleports} teleport)`);
  }
  check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.slice(0, 3).join(" | ") : ""}`);
  await b.close(); srv.close();
  console.log(failed ? `${failed} FAILED` : "all passed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
