// usage: node tools/xr-chooser-check.js [docs]   (needs Playwright; headless; the stand-in headset of tools/xr-standin.js)
// Checks the site chooser at the golden arch in the headset (docs/museum/xr-sites.js; VR-STATUS 000b-1, Carter's 1a of
// 2026-12-27: stepping into the arch shows the list of Pilgrimage sites as a panel; sites ready for the headset open, the
// rest say "not in the headset yet"). The visit itself is tools/xr-site-check.js.
//  1. no headset (a page with no WebXR): the chooser's module is never fetched and nothing of it exists;
//  2. in the stand-in headset: no panel before the arch; walking into it dips the view to dark, keeps the session and the
//     page, starts no visit, and in the dark puts the visitor a step in front of the arch facing it with the panel open
//     1.4 m before them, between them and the arch, facing them, at the reading band's height (Comfort §c.14), nothing of
//     it within 0.8 m of the eyes, lettering ≥ 1.3° (body) and ≥ 1.8° (titles), nothing overflowing;
//  3. what it lists: every live site in the list's order, the sites in app.js's XR_READY as buttons ("Walk it in the
//     headset"; since 000b-2 the Great Pyramid and Newgrange), the other live sites under "Not in the headset yet", no site
//     still in preview or queued; and the layout at the panel's own sizes and lettering, for every number of ready sites
//     from 1 to all the live ones (the first n and the last n in the list, and each site alone): nothing overflows its
//     place or the panel's foot (the review of #305, A1), and the buttons stand one to a row while that fits;
//  4. pointing: the ray on the Pyramid's button lights it; a press on the panel off a button does nothing (no visit, no
//     teleport, stays open); a trigger held on the panel never aims a teleport;
//  5. closing: a press at nothing closes it (no visit); walking back into the arch opens it again; B closes it; walking
//     more than 3.5 m from it closes it; walking into it (nearer than 0.6 m) closes it;
//  6. choosing: a press on the Pyramid's button dips to dark, the panel goes in the dark, and the Great Pyramid opens on
//     this page in the same session; 0 script errors throughout.
// The panel's picture is saved to the path in argv[3] when given (for the report). It says nothing about a real headset's
// comfort or legibility: that needs Carter in a headset.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const { fakeXR, chooseSite } = require("./xr-standin");
const ROOT = process.argv[2] || "docs", SHOT = process.argv[3] || null, PORT = +process.env.PORT || 8829;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const asked = [];
const srv = http.createServer((q, s) => { asked.push(q.url); let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);
const Q2 = "Mozilla/5.0 (X11; Linux x86_64; Quest 2) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/126.0 VR Safari/537.36";
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const angd = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
const AX = 5.6, AZ = 0.45, BACK = { x: 5.6, z: 0.45 + 1.9, yaw: 0 };   // the arch (app.js portalPose) and a step in front of it, facing it

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  // the site list as the page reads it (docs/assets/pilgrimage-data.js sets window.PILGRIMAGE)
  const all = (() => { const w = {}; new Function("window", fs.readFileSync(path.join(ROOT, "assets/pilgrimage-data.js"), "utf8"))(w); return w.PILGRIMAGE.sites; })();
  const live = all.map((s) => ({ id: s.id, status: s.status })), NAMES = Object.fromEntries(all.map((s) => [s.id, s.name]));
  // the sites ready for the headset, as app.js lists them (each added by its own piece and headset check, VR-STATUS 000b)
  const READY = (() => { const m = /const XR_READY = new Set\(\[([^\]]*)\]\)/.exec(fs.readFileSync(path.join(ROOT, "museum/app.js"), "utf8")); return m ? JSON.parse("[" + m[1] + "]") : []; })();

  console.log("1. no headset: nothing of the chooser");
  {
    const ctx0 = await b.newContext({ viewport: { width: 390, height: 700 }, deviceScaleFactor: 1 });
    const p = await ctx0.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(String(e)));
    await p.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); } catch (e) { /* */ } });
    const n0 = asked.length;
    await p.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
    await p.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
    await sleep(2500);
    const got = asked.slice(n0).filter((u) => /xr-sites\.js/.test(u));
    const st = await p.evaluate(() => ({ s: window.__MU.xrSites(), btn: window.__MU.xr().button }));
    check(got.length === 0 && st.s === null && !st.btn, `a phone-size page with no WebXR never fetches xr-sites.js (${got.length}) and has no chooser (${st.s}), no Enter VR (${st.btn})`);
    check(errs.length === 0, `0 script errors${errs.length ? " — " + errs.slice(0, 2).join(" | ") : ""}`);
    await ctx0.close();
  }

  const ctx = await b.newContext({ viewport: { width: 400, height: 300 }, deviceScaleFactor: 1, userAgent: Q2 });
  const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "on"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
  await page.addInitScript(fakeXR, { controller: true, left: true });
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
  const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 20)); w(); }), n);
  const S = () => page.evaluate(() => window.__MU.xrSites());
  // into the headset 5 m in front of the arch (its posture plaque 2 m ahead, clear of where the chooser stands), then
  // placed 2.4 m in front of it, facing it
  await page.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 5]);
  await page.click("#mu-vr-btn", { force: true });
  await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2 && window.__MU.xrSites(), null, { timeout: 30000 });
  await frames(5);
  const place = async () => { await page.evaluate(([x, z]) => window.__MU.xrPlace(x, z, 0), [AX, AZ + 2.4]); await frames(5); };
  const walkIn = async () => {
    const z0 = await page.evaluate(() => { clearInterval(window.__pkI); window.__pk = 0; window.__pkI = setInterval(() => { window.__pk = Math.max(window.__pk, window.__MU.xrMove().fade); }, 5); return window.__fx.head.z; }); let peak = 0;
    for (let k = 0; k < 30; k++) {
      await page.evaluate(([z0, k]) => { window.__fx.head.z = z0 - 1.4 - k * 0.1; }, [z0, k]);
      await page.waitForTimeout(50);
      const m = await page.evaluate(() => window.__MU.xrMove().fade); if (m > 0) break;
    }
    const t0 = Date.now(); while (Date.now() - t0 < 3000) { const f = await page.evaluate(() => window.__MU.xrMove().fade); peak = Math.max(peak, f); if (f === 0 && peak > 0) break; await sleep(15); }
    await page.waitForFunction(() => window.__MU.xrMove().fade === 0, null, { timeout: 10000 }).catch(() => {});
    await frames(3);
    peak = Math.max(peak, await page.evaluate(() => { clearInterval(window.__pkI); return window.__pk; }));
    return peak;
  };
  await place();
  const s0 = await S();
  check(s0 && !s0.open && !s0.shown, `in the headset, before the arch: no chooser shown (${s0 && s0.shown})`);

  console.log("2. into the arch: the panel, a step in front of it");
  const peak = await walkIn();
  const s1 = await S(), st1 = await page.evaluate(() => ({ st: window.__MU.state(), x: window.__MU.xr(), away: window.__MU.away(), sessions: window.__fx.sessions, u: location.pathname, eye: window.__MU.xrHeight() }));
  check(peak >= 0.45, `the view dips to dark (peak ${peak.toFixed(2)})`);
  check(st1.x.presenting && st1.sessions === 1 && st1.away === null && /museum\.html$/.test(st1.u), `the session and page are kept, no visit starts (${st1.away})`);
  check(Math.hypot(st1.st.x - BACK.x, st1.st.z - BACK.z) < 0.05 && angd(st1.st.yaw, BACK.yaw) < 0.05, `the visitor stands a step in front of the arch, facing it (${st1.st.x.toFixed(2)}, ${st1.st.z.toFixed(2)}, yaw ${st1.st.yaw.toFixed(2)})`);
  check(s1.open && s1.shown && s1.opens === 1, `the chooser is open (${s1.open}, shown ${s1.shown})`);
  const hd = Math.hypot(s1.pos[0] - st1.st.x, s1.pos[2] - st1.st.z);
  check(Math.abs(hd - 1.4) < 0.06 && Math.abs(s1.pos[0] - AX) < 0.05 && s1.pos[2] > AZ && s1.pos[2] < st1.st.z, `it stands 1.4 m before the visitor, between them and the arch (${hd.toFixed(2)} m, at ${s1.pos[0].toFixed(2)}, ${s1.pos[2].toFixed(2)})`);
  const fdot = (Math.sin(s1.rot[1]) * (st1.st.x - s1.pos[0]) + Math.cos(s1.rot[1]) * (st1.st.z - s1.pos[2])) / hd;
  check(fdot > 0.99, `it faces the visitor (its face toward the eyes: ${fdot.toFixed(3)})`);
  check(s1.posture === "standing" && s1.y >= 1.35 && s1.y <= 1.55 && s1.rot[0] < 0, `at the standing band's height, tilted back (${s1.y} m, tilt ${(-s1.rot[0] * 180 / Math.PI).toFixed(1)}°)`);
  check(s1.minDist >= 0.8, `nothing of it within 0.8 m of the eyes (${s1.minDist} m)`);
  check(s1.bodyDeg >= 1.3 && s1.titleDeg >= 1.8 && s1.overflow === null, `lettering ${s1.bodyDeg}° body, ${s1.titleDeg}° titles at 1.4 m; nothing overflows (${s1.overflow})`);

  console.log("3. what it lists");
  const wantLive = live.filter((s) => s.status === "live").map((s) => s.id);
  const listed = s1.ready.concat(s1.later);
  const wantReady = wantLive.filter((id) => READY.includes(id));
  check(wantReady.length === READY.length && JSON.stringify(s1.ready) === JSON.stringify(wantReady) && JSON.stringify(s1.buttons.map((x) => x.id)) === JSON.stringify(wantReady), `the sites ready for the headset, in the list's order, each a button: ${s1.ready.join(", ")} (XR_READY: ${READY.join(", ")})`);
  check(JSON.stringify(s1.later) === JSON.stringify(wantLive.filter((id) => !READY.includes(id))), `the other ${s1.later.length} live sites, in the list's order, under "not in the headset yet"`);
  check(s1.two === false && new Set(s1.buttons.map((x) => x.c[1].toFixed(2))).size === s1.buttons.length, `with ${s1.ready.length} ready, the buttons stand one to a row (two to a row: ${s1.two})`);
  {
    // every count of ready sites, laid out at the panel's own sizes with the page's own lettering
    const sweep = await page.evaluate(async (live) => {
      const m = await import("./museum/xr-sites.js?v=2"), z = m.panelSizes(), g = document.createElement("canvas").getContext("2d");
      const measure = (font, t) => { g.font = font; return g.measureText(t).width; };
      const sites = live.filter((s) => s.status === "live"), out = [];
      const run = (tag, ids) => { const L = m.sitesList(sites, (id) => ids.includes(id)), r = m.sitesLayout(L, Object.assign({ measure }, z)); out.push({ tag, n: ids.length, over: r.overflow, two: r.two, btn: r.buttons.length }); };
      for (let n = 1; n <= sites.length; n++) { run("first", sites.slice(0, n).map((s) => s.id)); run("last", sites.slice(-n).map((s) => s.id)); }
      for (const s of sites) run("alone " + s.id, [s.id]);
      return { out, z };
    }, live.map((s) => Object.assign({}, s, { name: NAMES[s.id] })));
    const bad = sweep.out.filter((r) => r.over != null || r.btn !== r.n);
    check(sweep.out.length > 3 && bad.length === 0, `laid out at ${sweep.z.W}×${sweep.z.H} px (body ${sweep.z.body} px), every count from 1 to ${wantLive.length} ready fits: ${sweep.out.length} layouts, ${bad.length} overflowing${bad.length ? " — " + bad.slice(0, 3).map((r) => `${r.tag} ${r.n}: ${r.over}`).join("; ") : ""}`);
    const ones = sweep.out.filter((r) => !r.two).map((r) => r.n), twos = sweep.out.filter((r) => r.two).map((r) => r.n);
    console.log(`       (one to a row up to ${Math.max(...ones)} ready; two to a row from ${twos.length ? Math.min(...twos) : "—"})`);
  }
  check(listed.length === wantLive.length && !listed.some((id) => (live.find((s) => s.id === id) || {}).status !== "live"), `every live site listed once (${listed.length} of ${wantLive.length}), none in preview or queued`);
  if (SHOT) { const img = await page.evaluate(() => window.__MU.xrSitesImage()); if (img) fs.writeFileSync(SHOT, Buffer.from(img.split(",")[1], "base64")); }

  console.log("4. pointing and pressing on the panel");
  const btn = s1.buttons.find((x) => x.id === "great-pyramid");
  const aim = (c) => page.evaluate((c) => {
    const rig = window.__MU.xrHeight().rig, k = window.__fx.ctrl, th = rig[3], co = Math.cos(th), sn = Math.sin(th), hd = window.__fx.head;
    k.x = hd.x + 0.2; k.z = hd.z - 0.3; k.y = 1.3;   // the hand beside the head
    const wx = rig[0] + k.x * co + k.z * sn, wy = rig[1] + k.y, wz = rig[2] - k.x * sn + k.z * co, dx = c[0] - wx, dy = c[1] - wy, dz = c[2] - wz, lx = dx * co - dz * sn, lz = dx * sn + dz * co;
    k.yaw = Math.atan2(-lx, -lz); k.pitch = Math.atan2(dy, Math.hypot(lx, lz));
  }, c);
  await aim(btn.c); await frames(4);
  const h1 = await S();
  check(h1.hover === "great-pyramid", `the ray on its button lights it (${h1.hover})`);
  if (SHOT) { const img = await page.evaluate(() => window.__MU.xrSitesImage()); if (img) fs.writeFileSync(SHOT.replace(/\.png$/, "-lit.png"), Buffer.from(img.split(",")[1], "base64")); }
  // a point on the panel's lower half, among the names not yet in the headset (no button there)
  const low = [s1.pos[0] + 0.3, s1.pos[1] - 0.25, s1.pos[2] + 0.01];
  await aim(low); await frames(4);
  const m0 = await page.evaluate(() => window.__MU.xrMove());
  await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(4);
  const p1 = await S(), m1 = await page.evaluate(() => ({ m: window.__MU.xrMove(), away: window.__MU.away() }));
  check(p1.open && p1.hover === null && p1.idle === 1 && p1.presses === 1 && m1.away === null && m1.m.teleports === m0.teleports, `a press on it off a button does nothing (open ${p1.open}, no visit, ${m1.m.teleports - m0.teleports} teleports)`);
  await page.evaluate(() => window.__fx.press("selectstart")); await sleep(700); await frames(4);
  const m2 = await page.evaluate(() => window.__MU.xrMove());
  await page.evaluate(() => window.__fx.press("selectend")); await frames(4);
  const m3 = await page.evaluate(() => ({ m: window.__MU.xrMove(), away: window.__MU.away() }));
  check(!m2.aiming && m3.m.teleports === m0.teleports && m3.away === null, `a trigger held on it never aims a teleport (aiming ${m2.aiming}, ${m3.m.teleports - m0.teleports} teleports)`);

  console.log("5. closing it, and opening it again");
  await page.evaluate(() => { window.__fx.ctrl.pitch = 1.2; window.__fx.ctrl.yaw = 0; }); await frames(3);   // straight up: at nothing
  await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(4);
  const c1 = await S(), a1 = await page.evaluate(() => window.__MU.away());
  check(!c1.open && !c1.shown && c1.closedBy === "tap" && a1 === null, `a press at nothing closes it (${c1.closedBy}), no visit`);
  await page.evaluate(() => { window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; });
  await walkIn();
  const c2 = await S();
  check(c2.open && c2.opens === 2, `walking back into the arch opens it again (opens ${c2.opens})`);
  await page.evaluate(() => { window.__fx.source.gamepad.buttons = [{ pressed: false }, { pressed: false }, { pressed: false }, { pressed: false }, { pressed: false }, { pressed: true }]; }); await frames(3);
  await page.evaluate(() => { window.__fx.source.gamepad.buttons = []; }); await frames(2);
  const c3 = await S();
  check(!c3.open && c3.closedBy === "B", `B closes it (${c3.closedBy})`);
  await walkIn();
  const c4 = await S();
  await page.evaluate(() => { window.__fx.head.z += 2.4; }); await frames(4);
  const c5 = await S();
  check(c4.open && !c5.open && c5.closedBy === "away", `walking 3.5 m and more from it closes it (${c5.closedBy})`);
  await page.evaluate(() => { window.__fx.head.z -= 2.4; }); await frames(3);
  await walkIn();
  const c6 = await S();
  await page.evaluate(() => { window.__fx.head.z -= 0.9; }); await frames(4);
  const c7 = await S();
  check(c6.open && !c7.open && c7.closedBy === "into", `walking into it closes it (${c7.closedBy})`);
  await page.evaluate(() => { window.__fx.head.z += 0.9; }); await frames(3);

  console.log("6. choosing the Great Pyramid");
  await walkIn();
  const t0 = Date.now(), fades = [];
  const ch = await chooseSite(page, "great-pyramid", { before: () => page.evaluate(() => { window.__fd = []; const id = setInterval(() => { window.__fd.push([window.__MU.xrMove().fade, window.__MU.xrSites().shown]); if (window.__fd.length > 400) clearInterval(id); }, 10); }) });
  await page.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return window.__MU.away() === "great-pyramid" && s && s.xr && s.built.includes("v") && !s.xr.held; }, null, { timeout: 90000 }).catch(() => {});
  const v = await page.evaluate(() => ({ away: window.__MU.away(), x: window.__MU.xr(), sessions: window.__fx.sessions, u: location.pathname, s: window.__MU.xrSites(), fd: window.__fd }));
  check(ch.opened && ch.aimed && ch.hover === "great-pyramid", `test setup: the panel open, its button aimed at and lit (${ch.hover})`);
  if (ch.hover !== "great-pyramid") console.log("    debug", JSON.stringify(ch), JSON.stringify(v.s), JSON.stringify(await page.evaluate(() => ({ rig: window.__MU.xrHeight().rig, ctrl: window.__fx.ctrl, head: window.__fx.head, st: window.__MU.state() }))));
  const firstGone = v.fd.findIndex((f) => !f[1]), atGone = firstGone >= 0 ? v.fd[firstGone][0] : null;
  check(v.s.chosen === "great-pyramid" && v.s.closedBy === "chosen" && atGone != null && atGone >= 0.85, `a press on its button dips to dark and the panel goes in the dark (veil ${atGone} when it went)`);
  check(v.away === "great-pyramid" && v.x.presenting && v.sessions === 1 && /museum\.html$/.test(v.u), `the Great Pyramid opens on this page, in the same session (${v.away}, ${(Date.now() - t0) / 1000 | 0} s)`);
  check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.slice(0, 3).join(" | ") : ""}`);
  await b.close(); srv.close();
  console.log(failed ? `${failed} FAILED` : "all passed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
