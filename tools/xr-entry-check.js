// usage: node tools/xr-entry-check.js [docs]   (needs Playwright; headless, SwiftShader; not a verify-*.js, so the
// facts workflow, which has no browser, does not run it)
// The museum's VR door (docs/museum/xr.js, handoff/vr-architecture.md §1, §2, §5), checked without a headset:
//  1. no WebXR / no VR offered (phones 360 and 390 px, desktop): no "Enter VR" button, no script errors, the museum
//     runs and its render loop draws;
//  2. a simulated headset (a stand-in navigator.xr, injected before the page loads): the button shows; ten enters and
//     exits without a reload; each enter starts where the visitor stood, puts the camera on the rig and draws frames
//     through the session; each exit puts the camera back and the visitor down where their head was;
//  3. the declared seated fallback when the device has no local-floor (eye height 1.2 m);
//  4. a refused session stays flat with one honest line;
//  5. the per-tier constants: Quest 2 (and unknown headsets) 1.0 foveation / 0.8 scale, Quest 3 0.75 / 1.0;
//  6. moving (teleport, snap turn, vignette);
//  7. standing or seated (xr-height.js): the posture plaque, measured or set eye height, the switch, the note on leaving;
//  8. stick walking (xr-walk.js, xr-move.js): off by default, the walking plaque and its two confirmations, the
//     Warden's speed and ramp, level travel along the head's facing, the vignette, stopping, walls, kept on the device;
//  9. pointing and reading (xr-read.js): the ray shows only with a raised hand, a tap on a pilot-room relic opens its
//     reading plaque with the flat card's own text and flags, at a readable size and distance, beside the relic, no wall
//     between; paging and closing (tap the plaque, tap at nothing, B, walking away); a held press aims a teleport and
//     never opens a reading; seated re-anchors its height; pending elements outside Egypt are veiled; outside the pilot
//     rooms nothing opens; the flat card still opens the same way.
// 10. the golden Pilgrimage arch: walking or teleporting into it keeps VR and opens the site chooser, whose Great Pyramid
//     button opens the Great Pyramid on the museum's page (D-C (c), VR-STATUS 000b-1; the visit itself is
//     tools/xr-site-check.js, the chooser tools/xr-chooser-check.js); were no site ready for the headset live, the dip, then the session
//     ends and the site list opens flat, with no visit; on the flat screen stepping in still opens the site's page;
// 11. teleporting at an archway (xr-arches.js): the pilot's five arches, both ways, the door signs included, land the
//     visitor just inside with the dip; the floor arc (also aimed at the floor a few metres past a near arch), the wall
//     beside an arch, a door outside the pilot and an arch
//     behind a wall are unchanged.
// 12. the lamp lights in the headset (2 on Quest 2) hand from lamp to lamp by fading, so walking the Wing II corridor the
//     light on its walls never jumps (Carter's walk item 3); the flat museum's pool is unchanged.
// 13. RUN THE SKY in the headset (xr-sky.js; Carter's (a), 2026-11-28): no sky plaque outside the Rotunda; inside, one on
//     the ring round the star projector on the visitor's side, facing them, at the posture plaque's height, at least 2 m
//     away, text at the readable size; a press (short or slow, never a teleport) runs or stops the sky and the flat
//     button follows (and the other way); no landing on it; set again on the other side when the visitor comes in from
//     there, not moved by a step; not drawn farther out on the Spine or from Egypt; clear of the posture and walking
//     plaques when VR is entered under the dome; gone on leaving VR.
// 14. holding a relic (xr-grab.js; Carter's "D-B (a)", 2026-12-12): which relics a grip can lift (Vault renditions in
//     the pilot rooms whose reading opens in full; never a veiled pending element, never outside the pilot); the grip lifts
//     a copy with one soft pulse while the original stays on its plinth; it follows the hand, stops short of the eyes;
//     two grips scale it 0.5–2.0 and turn it; release eases it back and removes it within 1.5 s, with the renderer's
//     geometries and textures as before; a teleport away puts it back at once; a grip while a reading is open, and one on
//     the plaque; walking far away with one in the hand (its wing taken down) puts it away first; leaving VR puts it away.
// SHOTS=<dir> also saves the headset's two-eye view while aiming (open floor, then a wall).
// A stand-in device proves the museum's side of the contract only. Certification is on a real Quest 2 (the floor
// device), which a build session cannot wear.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", PORT = 8791;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);

const { fakeXR, chooseSite } = require("./xr-standin");   // the stand-in headset (shared with tools/vr-frame-budget.js)

const fails = [];
const check = (ok, what) => { console.log((ok ? "  ok   " : "  FAIL ") + what); if (!ok) fails.push(what); };

async function open(b, { width, height, mobile, ua, xr }) {
  const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: !!mobile, hasTouch: !!mobile, userAgent: ua });
  const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  if (xr) await page.addInitScript(fakeXR, xr === true ? {} : xr);
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e && !e.closest("[hidden]")) e.click(); });
  await page.waitForTimeout(1500);
  return { ctx, page, errors };
}
const drawsFlat = (page) => page.evaluate(() => new Promise((ok) => { const a = window.__MU.state().calls; window.__MU.look(window.__MU.state().yaw + 0.01, 0); setTimeout(() => ok(window.__MU.state().calls > 0 || a > 0), 600); }));

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const PHONE = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36";
  const DESK = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
  const Q2 = "Mozilla/5.0 (X11; Linux x86_64; Quest 2) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/126.0 VR Safari/537.36";
  const Q3 = "Mozilla/5.0 (X11; Linux x86_64; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/126.0 VR Safari/537.36";

  console.log("1. no VR offered: the museum is the flat museum");
  for (const [w, h, mobile, ua, label] of [[360, 780, true, PHONE, "phone 360"], [390, 844, true, PHONE, "phone 390"], [1280, 800, false, DESK, "desktop"]]) {
    const { ctx, page, errors } = await open(b, { width: w, height: h, mobile, ua });
    const x = await page.evaluate(() => window.__MU.xr());
    check(!x.button, `${label}: no Enter VR button (probe: ${x.reason})`);
    check(x.mode === "flat" && !x.presenting && x.cameraParent === "Scene", `${label}: flat mode, camera in the scene`);
    check(await drawsFlat(page), `${label}: the render loop draws`);
    const noOverflow = await page.evaluate(() => document.getElementById("mu-bar").scrollWidth <= window.innerWidth + 1);
    check(noOverflow, `${label}: the top bar fits the screen`);
    const readJs = await page.evaluate(() => performance.getEntriesByType("resource").some((r) => /xr-read\.js/.test(r.name)));
    check(!readJs, `${label}: the VR reading module is not downloaded`);
    const skyJs = await page.evaluate(() => performance.getEntriesByType("resource").some((r) => /xr-sky\.js/.test(r.name)));
    check(!skyJs, `${label}: the VR sky plaque module is not downloaded`);
    const grabJs = await page.evaluate(() => performance.getEntriesByType("resource").some((r) => /xr-grab\.js/.test(r.name)));
    check(!grabJs, `${label}: the VR relic-grab module is not downloaded`);
    check(errors.length === 0, `${label}: 0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }
  {
    const { ctx, page, errors } = await open(b, { width: 390, height: 844, mobile: true, ua: PHONE, xr: { unsupported: true } });
    const x = await page.evaluate(() => window.__MU.xr());
    check(!x.button && x.reason === "no-vr", "navigator.xr present but no immersive-vr: button hidden");
    check(errors.length === 0, "  … 0 script errors");
    await ctx.close();
  }

  console.log("2. a simulated Quest 2: ten enters and exits, no reload");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: true });
    check((await page.evaluate(() => window.__MU.xr())).button, "Enter VR button shown");
    let allOk = true, notes = [];
    for (let i = 0; i < 10; i++) {
      const before = await page.evaluate((i) => { window.__MU.place(2 + i * 0.3, 9, 0.2 * i, 0); window.__fx.head = { x: 0.4, z: -0.3, yaw: 0.5 }; return window.__MU.state(); }, i);
      await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });   // a real click (the gesture WebXR needs), after Esc-ing the mouse look like a visitor would; force: SwiftShader frames are too slow for the stability wait
      try { await page.waitForFunction(() => window.__MU.xr().presenting, null, { timeout: 15000 }); }
      catch (e) { console.log(await page.evaluate(() => JSON.stringify({ xr: window.__MU.xr(), fx: window.__fx, note: document.getElementById("mu-xr-note").textContent }))); throw e; }
      const f0 = await page.evaluate(() => window.__fx.frames);
      await page.waitForFunction((f0) => window.__fx.frames - f0 > 5, f0, { timeout: 30000 });
      const inXR = await page.evaluate(() => ({ x: window.__MU.xr(), s: window.__MU.state(), frames: window.__fx.frames, cls: document.body.classList.contains("is-xr"), barShown: getComputedStyle(document.getElementById("mu-bar")).display !== "none" }));
      // where the head is: rig at the flat spot, turned by the flat yaw, plus the head's offset (0.4, -0.3) turned the same way
      const c = Math.cos(before.yaw), s = Math.sin(before.yaw);
      const ex = before.x + 0.4 * c + -0.3 * s, ez = before.z - 0.4 * s + -0.3 * c;
      const okIn = inXR.x.cameraParent === "xr-rig" && inXR.x.rigShown && inXR.frames - f0 > 5 && inXR.cls && !inXR.barShown && Math.abs(inXR.s.x - ex) < 0.05 && Math.abs(inXR.s.z - ez) < 0.05;
      if (!okIn) { allOk = false; notes.push(`enter ${i + 1}: ${JSON.stringify({ parent: inXR.x.cameraParent, rig: inXR.x.rigShown, frames: inXR.frames - f0, cls: inXR.cls, bar: inXR.barShown, got: [inXR.s.x.toFixed(2), inXR.s.z.toFixed(2)], want: [ex.toFixed(2), ez.toFixed(2)] })}`); }
      if (i === 0) check(inXR.x.foveation === 1 && inXR.x.scale === 0.8 && inXR.x.tier === "floor", `Quest 2 tier: foveation ${inXR.x.foveation}, framebuffer scale ${inXR.x.scale} (layer asked for ${await page.evaluate(() => window.__fx.layerScale)})`);
      if (i === 0) check(!inXR.x.seated && (await page.evaluate(() => window.__fx.requests[0])).includes('"requiredFeatures":["local-floor"]'), "standing session: local-floor required first");
      await page.evaluate(() => window.__MU.xrExit());
      await page.waitForFunction(() => !window.__MU.xr().presenting && window.__MU.xr().mode === "flat", null, { timeout: 10000 });
      await page.waitForTimeout(300);
      const out = await page.evaluate(() => ({ x: window.__MU.xr(), s: window.__MU.state(), cls: document.body.classList.contains("is-xr"), bar: !document.getElementById("mu-bar").hidden }));
      const okOut = out.x.cameraParent === "Scene" && !out.x.rigShown && !out.cls && out.bar && out.x.button && Math.abs(out.s.x - ex) < 0.05 && Math.abs(out.s.z - ez) < 0.05 && Math.abs(out.s.yaw - (before.yaw + 0.5)) < 0.02;
      if (!okOut) { allOk = false; notes.push(`exit ${i + 1}: ${JSON.stringify({ parent: out.x.cameraParent, rig: out.x.rigShown, cls: out.cls, bar: out.bar, at: [out.s.x.toFixed(2), out.s.z.toFixed(2), out.s.yaw.toFixed(2)] })}`); }
    }
    check(allOk, "10× enter/exit: starts where the visitor stood, camera on the rig, frames drawn in the session, page put away; exit puts the camera back and the visitor where the head was, facing where it faced" + (notes.length ? "\n      " + notes.join("\n      ") : ""));
    const x = await page.evaluate(() => window.__MU.xr());
    check(x.enters === 10 && x.exits === 10, `enter/exit counted 10/10 (${x.enters}/${x.exits})`);
    check(await drawsFlat(page), "flat render loop draws again after the last exit");
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("3. no local-floor: the declared seated mode");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { noFloor: true } });
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });   // a real click (the gesture WebXR needs), after Esc-ing the mouse look like a visitor would; force: SwiftShader frames are too slow for the stability wait
    await page.waitForFunction(() => window.__MU.xr().presenting, null, { timeout: 10000 });
    await page.waitForFunction(() => window.__fx.frames > 3, null, { timeout: 30000 });
    const r = await page.evaluate(() => ({ x: window.__MU.xr(), reqs: window.__fx.requests.length }));
    const eye = await page.evaluate(() => window.__MU.xr().eyeY);
    check(r.x.seated && r.reqs === 2, `seated: retried with local-floor optional and opened seated (requests: ${r.reqs})`);
    check(eye != null && Math.abs(eye - 1.2) < 0.02, `seated eye height 1.2 m (got ${eye == null ? "?" : eye.toFixed(2)})`);
    await page.evaluate(() => window.__MU.xrExit());
    await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 10000 });
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("4. a refused session stays flat");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { refuse: true } });
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });   // a real click (the gesture WebXR needs), after Esc-ing the mouse look like a visitor would; force: SwiftShader frames are too slow for the stability wait
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => ({ x: window.__MU.xr(), note: document.getElementById("mu-xr-note").textContent, shown: !document.getElementById("mu-xr-note").hidden }));
    check(!r.x.presenting && r.x.mode === "flat" && r.x.cameraParent === "Scene", "still flat, camera in the scene");
    check(r.shown && /could not open in VR .* It remains open in 3D\.$/.test(r.note), `one honest line: "${r.note}"`);
    check(r.x.button, "button stays for a later attempt");
    check(await drawsFlat(page), "the render loop draws");
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("5. Quest 3 tier");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q3, xr: true });
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });   // a real click (the gesture WebXR needs), after Esc-ing the mouse look like a visitor would; force: SwiftShader frames are too slow for the stability wait
    await page.waitForFunction(() => window.__MU.xr().presenting, null, { timeout: 10000 });
    const x = await page.evaluate(() => window.__MU.xr());
    check(x.tier === "q3" && x.foveation === 0.75 && x.scale === 1, `Quest 3: foveation ${x.foveation}, scale ${x.scale}`);
    await page.evaluate(() => window.__MU.xrExit());
    await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 10000 });
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("6. moving in the headset: teleport, snap turn, vignette (simulated Quest 2, one right controller)");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
    const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
    const enterAt = async (x, z, yaw) => {
      await page.evaluate(([x, z, yaw]) => { window.__MU.place(x, z, yaw, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.source.gamepad.axes = [0, 0, 0, 0]; }, [x, z, yaw]);
      await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
      await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 1, null, { timeout: 30000 });
      await frames(3);
    };
    const exit = async () => { await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 }); await page.waitForTimeout(200); };
    // find, at the visitor's saved start, one heading whose aim lands on open floor and one that meets a wall
    const st = await page.evaluate(() => window.__MU.state());
    const probe = await page.evaluate(([x, z]) => {
      const out = { ok: null, bad: null };
      for (let k = 0; k < 24; k++) { const yaw = k * Math.PI / 12, d = 3.2; const tx = x - Math.sin(yaw) * d, tz = z - Math.cos(yaw) * d;
        const can = window.__MU.xrCanStand(tx, tz, x, z); if (can && out.ok == null) out.ok = yaw; if (!can && out.bad == null) out.bad = yaw; }
      return out; }, [st.x, st.z]);
    check(probe.ok != null && probe.bad != null, `test setup: an open heading (${probe.ok}) and a walled one (${probe.bad}) from the start spot`);

    // a valid teleport
    await enterAt(st.x, st.z, probe.ok);
    const before = await page.evaluate(() => window.__MU.state());
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 });
    await frames(2);
    const aimed = await page.evaluate(() => window.__MU.xrMove());
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, "xr-aim-open.png"), timeout: 120000 });
    const dist = Math.hypot(aimed.marker[0] - before.x, aimed.marker[1] - before.z);
    check(aimed.valid && dist > 1 && dist <= 8.01, `holding the trigger shows the arc; marker ${dist.toFixed(2)} m ahead, on open floor (≤ 8 m)`);
    await page.evaluate(() => { window.__fx.press("selectend"); window.__fx.press("select"); });
    await page.waitForFunction(() => window.__MU.xrMove().teleports === 1 && window.__MU.xrMove().fade === 0, null, { timeout: 20000 });
    await frames(2);
    const after = await page.evaluate(() => ({ s: window.__MU.state(), m: window.__MU.xrMove() }));
    check(Math.hypot(after.s.x - aimed.marker[0], after.s.z - aimed.marker[1]) < 0.05, `release: the visitor's head lands on the marker (${after.s.x.toFixed(2)}, ${after.s.z.toFixed(2)})`);
    check(after.m.fadePeak >= 0.45 && after.m.fadePeak <= 0.9 + 1e-6 && after.m.vignettePeak === 0, `dip-to-dark on arrival (peak ${after.m.fadePeak}, never pure black); no vignette on a teleport`);

    // a tap is not a teleport
    await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); });
    await frames(6);
    const tap = await page.evaluate(() => window.__MU.xrMove());
    check(tap.teleports === 1 && tap.taps === 1 && !tap.aiming, "a short press does not teleport");

    // snap turn: right stick, 30°, around the head, once per flick, 250 ms apart, with the vignette
    const s0 = await page.evaluate(() => window.__MU.state());
    await page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 1, 0]; });
    await page.waitForFunction(() => window.__MU.xrMove().snaps === 1, null, { timeout: 20000 });
    await frames(8);
    const s1 = await page.evaluate(() => ({ s: window.__MU.state(), m: window.__MU.xrMove() }));
    let dy = s1.s.yaw - s0.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
    check(s1.m.snaps === 1, "holding the stick over gives one snap, not a spin");
    check(Math.abs(dy + Math.PI / 6) < 0.01, `snap right turns 30° right (${(dy * 180 / Math.PI).toFixed(1)}°)`);
    check(Math.hypot(s1.s.x - s0.x, s1.s.z - s0.z) < 0.01, "the turn is about the head: the visitor does not slide");
    check(s1.m.vignettePeak >= 0.4 && s1.m.vignettePeak <= 0.6, `comfort vignette on the snap (peak ${s1.m.vignettePeak})`);
    await page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 0, 0]; });
    await frames(4);
    await page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, -1, 0]; });
    await page.waitForFunction(() => window.__MU.xrMove().snaps === 2, null, { timeout: 20000 });
    await page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 0, 0]; });
    await page.waitForFunction(() => window.__MU.xrMove().vignette === 0, null, { timeout: 20000 });
    check(true, "release and flick again: a second snap; the vignette clears");
    await exit();
    const gone = await page.evaluate(() => window.__MU.xr());
    check(gone.cameraChildren === 1 && gone.cameraParent === "Scene", `after exit the comfort overlays are gone from the view (camera children ${gone.cameraChildren})`);

    // aiming at a wall: crimson, NO WAY, and the release cancels
    await enterAt(st.x, st.z, probe.bad);
    const b0 = await page.evaluate(() => window.__MU.state()), m0 = await page.evaluate(() => window.__MU.xrMove());
    await page.evaluate(() => { window.__fx.ctrl.pitch = 0.15; window.__fx.press("selectstart"); });
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 });
    await frames(2);
    const bad = await page.evaluate(() => window.__MU.xrMove());
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, "xr-aim-wall.png"), timeout: 120000 });
    await page.evaluate(() => window.__fx.press("selectend"));
    await frames(6);
    const b1 = await page.evaluate(() => ({ s: window.__MU.state(), m: window.__MU.xrMove() }));
    check(Math.hypot(bad.marker[0] - b0.x, bad.marker[1] - b0.z) > 3.2 && !bad.valid && b1.m.teleports === m0.teleports && b1.m.cancelled === m0.cancelled + 1 && Math.hypot(b1.s.x - b0.x, b1.s.z - b0.z) < 0.01, `aiming through a wall is refused (NO WAY) and the release cancels silently${JSON.stringify({ bad, b0: [b0.x, b0.z], b1: [b1.s.x, b1.s.z], m: b1.m })}`);
    await exit();
    check(await drawsFlat(page), "flat render loop draws after the movement checks");
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("7. standing or seated: the posture plaque, the eye height, the switch (simulated Quest 2)");
  {
    const posture = async (xr, label) => {
      const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr });
      const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
      const H = () => page.evaluate(() => window.__MU.xrHeight());
      const enter = async () => {
        await page.evaluate(() => { window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; });
        await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
        await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 1 && window.__MU.xrHeight().plaqueShown, null, { timeout: 30000 });
        await frames(3);
      };
      const exit = async () => { await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 }); await page.waitForTimeout(200); };
      // point the controller (in the play space) at the plaque's centre
      const pointAtPlaque = () => page.evaluate(() => {
        const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, [px, py, pz] = h.plaquePos, k = window.__fx.ctrl, fy = window.__fx.session.floor ? 0 : 1.6;
        const c = Math.cos(th), s = Math.sin(th), wx = rx + k.x * c + k.z * s, wy = ry + k.y - fy, wz = rz - k.x * s + k.z * c;
        let dx = px - wx, dy = py - wy, dz = pz - wz; const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
        const lx = dx * c - dz * s, lz = dx * s + dz * c;
        k.pitch = Math.asin(dy); k.yaw = Math.atan2(-lx, -lz);
      });
      const tap = async () => { await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); };
      return { ctx, page, errors, frames, H, enter, exit, pointAtPlaque, tap };
    };
    const headDist = (h) => Math.hypot(h.plaquePos[0] - h.rig[0], h.plaquePos[2] - h.rig[2]);
    const noteNow = (page) => page.evaluate(() => { const n = document.getElementById("mu-xr-note"); return n && !n.hidden ? n.textContent : null; });

    // a. standing, with the headset's floor
    {
      const t = await posture({ controller: true });
      const { page, errors, frames, H, enter, exit, pointAtPlaque, tap } = t;
      await enter();
      let h = await H();
      check(h.posture === "standing" && h.floor && Math.abs(h.eye - 1.6) < 0.02 && Math.abs(h.rigY) < 1e-6, `standing: eyes where the headset says (${h.eye} m), nothing added (rig ${h.rigY})`);
      check(h.title === "STANDING" && h.lines[0] === "Eyes 1.60 m above the floor" && /tap: sit$/.test(h.lines[h.lines.length - 1]), `plaque reads: ${h.title} / ${h.lines.join(" / ")}`);
      check(h.plaqueY >= 1.35 && h.plaqueY <= 1.55 && h.dist >= 0.8 && h.dist <= 2.5, `plaque centre ${h.plaqueY} m high (standing band 1.35–1.55), ${h.dist} m away (reading 0.8–2.5)`);
      check(h.bodyDeg >= 1.3 && h.titleDeg >= 1.8 && !h.overflow, `text size at 2 m: body ${h.bodyDeg}°, title ${h.titleDeg}° (≥ 1.3° / ≥ 1.8°), every line fits`);
      const hp = await page.evaluate(() => window.__MU.xrClear(window.__MU.xrHeight().rig[0], window.__MU.xrHeight().rig[2], window.__MU.xrHeight().plaquePos[0], window.__MU.xrHeight().plaquePos[2]));
      check(hp && headDist(h) > 0.7, "no wall between the visitor and the plaque");
      await pointAtPlaque(); await frames(3);
      h = await H();
      check(h.hover, "pointing at the plaque lights its border");
      if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, "xr-posture-standing.png"), timeout: 120000 });
      await tap();
      await page.waitForFunction(() => window.__MU.xrHeight().changes === 1 && window.__MU.xrMove().fade === 0, null, { timeout: 20000 });
      await frames(2);
      h = await H(); let m = await page.evaluate(() => window.__MU.xrMove()), eye = await page.evaluate(() => window.__MU.xr().eyeY);
      check(h.posture === "seated" && Math.abs(eye - 1.2) < 0.02 && h.title === "SEATED" && h.lines[0] === "Eyes set at 1.20 m", `tap: seated, eyes set at 1.2 m (${eye.toFixed(2)}); plaque reads ${h.title} / ${h.lines.join(" / ")}`);
      check(h.plaqueY >= 0.9 && h.plaqueY <= 1.1, `the plaque re-anchors to the seated band (${h.plaqueY} m)`);
      check(m.fadePeak >= 0.45 && m.fadePeak <= 0.9 + 1e-6 && m.teleports === 0 && m.vignettePeak === 0, `the change happens inside a dip to dark (peak ${m.fadePeak}), not a teleport`);
      if (process.env.SHOTS) { await pointAtPlaque(); await frames(3); await page.screenshot({ path: path.join(process.env.SHOTS, "xr-posture-seated.png"), timeout: 120000 }); }
      await pointAtPlaque(); await frames(2); await tap();
      await page.waitForFunction(() => window.__MU.xrHeight().changes === 2 && window.__MU.xrMove().fade === 0, null, { timeout: 20000 });
      await frames(2);
      h = await H(); eye = await page.evaluate(() => window.__MU.xr().eyeY);
      check(h.posture === "standing" && Math.abs(eye - 1.6) < 0.02 && Math.abs(h.rigY) < 1e-6, `tap again: standing, eyes back to the headset's ${eye.toFixed(2)} m`);
      // a tap pointing away from the plaque changes nothing
      await page.evaluate(() => { window.__fx.ctrl.yaw += Math.PI; }); await frames(2); await tap(); await frames(20);
      h = await H();
      check(h.changes === 2 && !h.hover, "a tap pointing elsewhere changes nothing");
      // the headset's floor set too high: the visitor's eyes measure low; the plaque and the page say so
      await page.evaluate(() => { window.__fx.headY = 1.15; }); await page.waitForTimeout(1600); await frames(3);
      h = await H();
      check(Math.abs(h.eye - 1.15) < 0.02 && h.lines.includes("Low? Reset the headset's floor"), `eyes measured low (${h.eye} m): plaque adds "${h.lines[1]}"`);
      await exit();
      const note = await noteNow(page);
      check(/^In VR you were standing, eyes 1\.15 m above the museum floor \(measured by the headset\)\. That is lower than most standing eyes/.test(note || ""), `after leaving, the page says: "${note}"`);
      const kept = await page.evaluate(() => localStorage.getItem("mu-vr-posture"));
      check(kept === "standing", `the choice is kept on this device (${kept})`);
      // seated, leave, come back: remembered
      await page.evaluate(() => { window.__fx.headY = 1.6; localStorage.setItem("mu-vr-posture", "seated"); });
      await enter();
      h = await H(); eye = await page.evaluate(() => window.__MU.xr().eyeY);
      check(h.posture === "seated" && Math.abs(eye - 1.2) < 0.02, `a remembered seated choice comes back on the next entry (eyes ${eye.toFixed(2)} m)`);
      await exit();
      const note2 = await noteNow(page);
      check(note2 === "In VR you were seated, eyes set at 1.20 m.", `after leaving: "${note2}"`);
      const cam = await page.evaluate(() => window.__MU.xr());
      check(cam.cameraParent === "Scene" && cam.cameraChildren === 1, "after exit the camera is back in the scene, nothing left on it");
      const shown = await page.evaluate(() => window.__MU.xrHeight().plaqueShown);
      check(!shown, "the plaque is put away with the session");
      check(await drawsFlat(page), "flat render loop draws after the posture checks");
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await t.ctx.close();
    }
    // b. a headset that gives no floor: declared seated; standing is a set height, said so
    {
      const t = await posture({ controller: true, noFloor: true });
      const { page, errors, frames, H, enter, exit, pointAtPlaque, tap } = t;
      await enter();
      let h = await H(), eye = await page.evaluate(() => window.__MU.xr().eyeY);
      check(h.posture === "seated" && !h.floor && Math.abs(eye - 1.2) < 0.02 && h.lines.includes("The headset gave no floor height"), `no floor: seated, eyes 1.2 m; plaque: ${h.title} / ${h.lines.join(" / ")}`);
      await pointAtPlaque(); await frames(3); await tap();
      await page.waitForFunction(() => window.__MU.xrHeight().changes === 1 && window.__MU.xrMove().fade === 0, null, { timeout: 20000 });
      await frames(2);
      h = await H(); eye = await page.evaluate(() => window.__MU.xr().eyeY);
      check(h.posture === "standing" && Math.abs(eye - 1.62) < 0.02 && h.lines[0] === "Eyes set at 1.62 m", `tap: standing at the museum's set eye height (${eye.toFixed(2)} m), said as set, not measured`);
      await exit();
      const note = await noteNow(page);
      check(note === "In VR you were standing, eyes set at 1.62 m (the headset gave no floor height).", `after leaving: "${note}"`);
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await t.ctx.close();
    }
    // c. entering face to a wall: the plaque goes where no wall stands between
    {
      const t = await posture({ controller: true });
      const { page, errors, enter, exit, H } = t;
      const st = await page.evaluate(() => window.__MU.state());
      // walk out from the start spot along some heading until a wall is about 1 m ahead, and stand there facing it
      const spot = await page.evaluate(([x, z]) => {
        for (let k = 0; k < 24; k++) {
          const y = k * Math.PI / 12, sx = -Math.sin(y), sz = -Math.cos(y);
          let r = 0.2; while (r < 8 && window.__MU.xrClear(x, z, x + sx * r, z + sz * r)) r += 0.1;
          if (r >= 8 || r < 1.6) continue;
          const px = x + sx * (r - 1.0), pz = z + sz * (r - 1.0);
          if (window.__MU.xrCanStand(px, pz, x, z)) return [px, pz, y];
        }
        return null;
      }, [st.x, st.z]);
      if (spot == null) check(false, "test setup: a spot about 1 m from a wall, facing it");
      else {
        await page.evaluate(([x, z, y]) => window.__MU.place(x, z, y, 0), spot);
        await enter();
        const h = await H();
        const ok = await page.evaluate(() => { const h = window.__MU.xrHeight(); const c = window.__MU.xrClear(h.rig[0], h.rig[2], h.plaquePos[0], h.plaquePos[2]); return c; });
        check(ok, `facing a wall on entry: the plaque stands clear of it (${h.dist} m away, at [${h.placed}])`);
        await exit();
      }
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await t.ctx.close();
    }
  }

  console.log("8. stick walking: opt-in, two confirmations, the Warden's envelope, walls (simulated Quest 2, two controllers)");
  {
    const openWalk = async (xr) => {
      const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr });
      const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
      const W = () => page.evaluate(() => window.__MU.xrWalk());
      const M = () => page.evaluate(() => window.__MU.xrMove());
      const enterAt = async (x, z, yaw, n) => {
        await page.evaluate(([x, z, yaw]) => { window.__MU.place(x, z, yaw, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.source.gamepad.axes = [0, 0, 0, 0]; window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; }, [x, z, yaw]);
        await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
        await page.waitForFunction((n) => window.__MU.xr().presenting && window.__MU.xrMove().controllers === n && window.__MU.xrWalk().shown, n, { timeout: 30000 });
        await frames(3);
      };
      const exit = async () => { await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 }); await page.waitForTimeout(200); };
      // point the right controller (in the play space) at the walking plaque's centre
      const pointAtWalk = () => page.evaluate(() => {
        const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, [px, py, pz] = window.__MU.xrWalk().pos, k = window.__fx.ctrl, fy = window.__fx.session.floor ? 0 : 1.6;
        const c = Math.cos(th), s = Math.sin(th), wx = rx + k.x * c + k.z * s, wy = ry + k.y - fy, wz = rz - k.x * s + k.z * c;
        let dx = px - wx, dy = py - wy, dz = pz - wz; const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
        const lx = dx * c - dz * s, lz = dx * s + dz * c;
        k.pitch = Math.asin(dy); k.yaw = Math.atan2(-lx, -lz);
      });
      const tap = async () => { await pointAtWalk(); await frames(2); await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(2); };
      return { ctx, page, errors, frames, W, M, enterAt, exit, tap, pointAtWalk };
    };
    const t = await openWalk({ controller: true, left: true });
    const { page, errors, frames, W, M, enterAt, exit, tap, pointAtWalk } = t;
    const st = await page.evaluate(() => window.__MU.state());
    // an open heading with about 4 m of floor ahead, and a walled one with a wall within about 3 m
    const probe = await page.evaluate(([x, z]) => {
      const out = { ok: null, bad: null };
      for (let k = 0; k < 48; k++) { const yaw = k * Math.PI / 24, sx = -Math.sin(yaw), sz = -Math.cos(yaw);
        let r = 0.2; while (r < 6 && window.__MU.xrCanStand(x + sx * r, z + sz * r, x, z)) r += 0.1;
        if (r >= 4.2 && out.ok == null) out.ok = yaw;
        if (r >= 1.2 && r <= 3.2 && out.bad == null) out.bad = yaw; }
      return out; }, [st.x, st.z]);
    check(probe.ok != null && probe.bad != null, `test setup: an open heading (${probe.ok}) and a walled one (${probe.bad}) from the start spot`);
    await page.evaluate(() => localStorage.removeItem("mu-vr-walk"));

    // a. a first session: stick walking is off; the left stick does not move the visitor
    await enterAt(st.x, st.z, probe.ok, 2);
    let w = await W(), m = await M();
    check(w.state === "off" && !w.on && !m.walk && w.title === "STICK WALKING" && /^Off: you move by teleport$/.test(w.lines[0]), `first session: stick walking off; walking plaque reads ${w.title} / ${w.lines.join(" / ")}`);
    const h0 = await page.evaluate(() => window.__MU.xrHeight());
    const wallFree = await page.evaluate(([a, b]) => window.__MU.xrClear(a[0], a[2], b[0], b[2]), [h0.rig, w.pos]);
    const dHead = Math.hypot(w.pos[0] - h0.rig[0], w.pos[2] - h0.rig[2]), dPlaques = Math.hypot(w.pos[0] - h0.plaquePos[0], w.pos[2] - h0.plaquePos[2]);
    check(wallFree && dHead >= 0.8 && dHead <= 2.5 && dPlaques > 1.5 && Math.abs(w.pos[1] - h0.plaquePos[1]) < 1e-6, `walking plaque beside the posture plaque (${dPlaques.toFixed(2)} m apart), ${dHead.toFixed(2)} m away, same height ${w.pos[1].toFixed(2)} m, no wall between`);
    check(w.bodyDeg >= 1.3 && w.titleDeg >= 1.8 && !w.overflow, `walking plaque text at 2 m: body ${w.bodyDeg}°, title ${w.titleDeg}°, every line fits`);
    const p0 = await page.evaluate(() => window.__MU.state());
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, -1]; }); await frames(20);
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; });
    const p1 = await page.evaluate(() => window.__MU.state()); m = await M();
    check(m.walked === 0 && Math.hypot(p1.x - p0.x, p1.z - p0.z) < 0.01 && m.snaps === 0, "with it off, pushing the left stick forward moves nothing (teleport is the way to move)");
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, "xr-walk-off.png"), timeout: 120000 });

    // b. turning it on: the request, then two deliberate confirmations. Press 1 is an unhurried one, held well past the
    // 0.2 s that turns a trigger hold into a teleport arc: on a plaque it must still be a press (Carter's walk 2026-11-22, item 2)
    const tp0 = (await M()).teleports;
    await pointAtWalk(); await frames(2);
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForTimeout(700); await frames(8);
    m = await M();
    check(!m.aiming && m.panelPresses >= 1, `a slow press held ${700} ms on the walking plaque shows no teleport arc (aiming ${m.aiming})`);
    await page.evaluate(() => window.__fx.press("selectend")); await frames(4);
    w = await W(); m = await M();
    check(w.state === "ask1" && w.title === "MORE INTENSE" && !m.walk && m.teleports === tp0, `press 1 (the slow one) counts: the plaque warns: ${w.title} / ${w.lines.join(" / ")}; no teleport`);
    // a quick double press: the first is confirmation 1, the second (milliseconds later) is not taken as confirmation 2
    await page.waitForTimeout(650);
    await page.evaluate(() => { for (let i = 0; i < 2; i++) { window.__fx.press("selectstart"); window.__fx.press("selectend"); } });
    await frames(2); w = await W();
    check(w.state === "ask2" && w.presses === 3 && !(await M()).walk && /\(2 of 2\)$/.test(w.lines[2]), `confirmation 1 of 2 (${w.lines.join(" / ")}); a second press under half a second later is not taken as confirmation 2`);
    await page.waitForTimeout(650); await tap(); w = await W(); m = await M();
    const kept = await page.evaluate(() => localStorage.getItem("mu-vr-walk"));
    check(w.state === "on" && m.walk && kept === "on" && w.lines[0] === "On: the left stick walks", `confirmation 2 of 2: on, kept on this device (${kept}); plaque: ${w.lines.join(" / ")}`);
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, "xr-walk-on.png"), timeout: 120000 });

    // c. walking: the ramp, the top speed, level, along the head's facing, the vignette, and stopping
    const a0 = await page.evaluate(() => ({ s: window.__MU.state(), rig: window.__MU.xrHeight().rig }));
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, -1]; });
    await frames(6);
    m = await M();
    check(m.speed > 0 && m.speed < 1.0 && m.vignette >= 0.4 && m.vignette <= 0.6, `speeding up gently, not at once: ${m.speed} m/s after six frames (each at most 50 ms), vignette ${m.vignette}`);
    await page.waitForFunction(() => window.__MU.xrMove().speed >= 1.99, null, { timeout: 60000 });
    const a1 = await page.evaluate(() => ({ s: window.__MU.state(), rig: window.__MU.xrHeight().rig, m: window.__MU.xrMove() }));
    const dx = a1.s.x - a0.s.x, dz = a1.s.z - a0.s.z, dist = Math.hypot(dx, dz);
    const along = (dx * -Math.sin(a0.s.yaw) + dz * -Math.cos(a0.s.yaw)) / (dist || 1);
    check(a1.m.speedPeak <= 2.0 + 1e-6 && a1.m.accelPeak <= 2.0 + 1e-3, `top speed ${a1.m.speedPeak} m/s (≤ 2.0), speeding up at ≤ ${a1.m.accelPeak} m/s² (0 → 2.0 over 1.0 s)`);
    check(dist >= 0.85 && dist <= 1.3, `reaching top speed took about a metre (${dist.toFixed(2)} m: 1.0 m for a 1 s ramp)`);
    check(along > 0.99, `the visitor goes the way the head faces (cos ${along.toFixed(4)})`);
    check(Math.abs(a1.rig[1] - a0.rig[1]) < 1e-9 && Math.abs(a1.rig[3] - a0.rig[3]) < 1e-9, "level: no height change, no turning from walking (horizon lock)");
    // let go, reading the distance walked at that same moment
    const walked0 = await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; return window.__MU.xrMove().walked; });
    await page.waitForFunction(() => window.__MU.xrMove().speed === 0, null, { timeout: 60000 });
    m = await M();
    check(m.walked - walked0 <= 0.55 && m.accelPeak <= 4.0 + 1e-3, `letting go stops within ${(m.walked - walked0).toFixed(2)} m (≤ 0.5 m at 4 m/s²); no drifting on`);
    await page.waitForFunction(() => window.__MU.xrMove().vignette === 0, null, { timeout: 30000 });
    check(true, "the vignette clears once the visitor stops");
    // a resting thumb (inside the dead zone) does not creep
    const r0 = (await M()).walked;
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0.08, -0.1]; }); await frames(12);
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; });
    check((await M()).walked === r0, "a thumb resting on the stick (inside the dead zone) does not creep");

    // d. with walking on: the right stick still snap-turns, and the trigger still aims a teleport
    const n0 = (await M()).snaps;
    await page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 1, 0]; });
    await page.waitForFunction((n0) => window.__MU.xrMove().snaps === n0 + 1, n0, { timeout: 20000 });
    await page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 0, 0]; }); await frames(4);
    check(true, "right stick: still a 30° snap turn");
    // aimed at the floor in front, clear of both plaques (a press that starts on a plaque is a press, never an arc)
    await page.evaluate(() => { window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -1.0 }; }); await frames(3);
    const onPlaque = (await W()).hover || (await page.evaluate(() => window.__MU.xrHeight())).hover;
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 });
    await page.evaluate(() => window.__fx.press("selectend")); await frames(6);
    check(!onPlaque && !(await M()).aiming, "trigger: teleport aiming still works beside stick walking");
    await exit();

    // e. a remembered choice comes back; walking into a wall stops at it (or slides along it), never through
    await enterAt(st.x, st.z, probe.bad, 2);
    w = await W(); m = await M();
    check(w.state === "on" && m.walk, "next entry: the device's confirmed choice comes back (on), no new confirmations");
    const b0 = await page.evaluate(() => window.__MU.state());
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, -1]; });
    await page.waitForFunction(() => window.__MU.xrMove().blocked > 0, null, { timeout: 90000 });
    await frames(30);
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; });
    await page.waitForFunction(() => window.__MU.xrMove().speed === 0, null, { timeout: 60000 });
    const b1 = await page.evaluate(() => window.__MU.state());
    const through = !(await page.evaluate(([a, c]) => window.__MU.xrClear(a.x, a.z, c.x, c.z), [b0, b1]));
    const stand = await page.evaluate(([c]) => window.__MU.xrCanStand(c.x, c.z, c.x, c.z), [b1]);
    check(!through && stand, `walking at a wall: stopped or slid along it, never through (${Math.hypot(b1.x - b0.x, b1.z - b0.z).toFixed(2)} m, still on open floor)`);

    // f. turning it off is one press
    await tap(); w = await W(); m = await M();
    const off = await page.evaluate(() => localStorage.getItem("mu-vr-walk"));
    check(w.state === "off" && !m.walk && off === "off", `one press turns it off (kept: ${off})`);
    const q0 = await page.evaluate(() => window.__MU.state());
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, -1]; }); await frames(12);
    await page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; });
    const q1 = await page.evaluate(() => window.__MU.state());
    check(Math.hypot(q1.x - q0.x, q1.z - q0.z) < 0.01, "off again: the left stick moves nothing");
    // a request left unanswered is dropped
    await tap(); w = await W();
    check(w.state === "ask1", "a new request shows the warning");
    await page.waitForFunction(() => window.__MU.xrWalk().state === "off", null, { timeout: 90000 });
    check(!(await M()).walk, "unanswered for 10 seconds: back to off");
    await exit();
    const gone = await page.evaluate(() => ({ x: window.__MU.xr(), w: window.__MU.xrWalk() }));
    check(!gone.w.shown && gone.x.cameraParent === "Scene" && gone.x.cameraChildren === 1, "after exit the walking plaque is put away; nothing left on the camera");
    check(await drawsFlat(page), "flat render loop draws after the walking checks");
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await t.ctx.close();

    // g. only a right-hand controller, stick walking kept on: the plaque says walking needs both; the stick turns
    const u = await openWalk({ controller: true });
    await u.page.evaluate(() => localStorage.setItem("mu-vr-walk", "on"));
    const s2 = await u.page.evaluate(() => window.__MU.state());
    await u.enterAt(s2.x, s2.z, s2.yaw, 1);
    const w2 = await u.W();
    check(w2.state === "on" && w2.lines[0] === "On: needs both controllers", `one right controller only: plaque reads "${w2.lines[0]}"`);
    const n1 = (await u.M()).snaps;
    await u.page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 1, 0]; });
    await u.page.waitForFunction((n) => window.__MU.xrMove().snaps === n + 1, n1, { timeout: 20000 });
    await u.page.evaluate(() => { window.__fx.source.gamepad.axes = [0, 0, 0, 0]; });
    check((await u.M()).walked === 0, "its stick still snap-turns and walks nowhere");
    await u.exit();
    check(u.errors.length === 0, `0 script errors${u.errors.length ? " — " + u.errors.join(" | ") : ""}`);
    await u.ctx.close();

    // h. only a left-hand controller, stick walking kept on: one hand is enough (Comfort §d.16), so its stick snap-turns
    // and walks nowhere, and the plaque says walking needs both controllers
    const v = await openWalk({ controller: true, leftOnly: true });
    await v.page.evaluate(() => localStorage.setItem("mu-vr-walk", "on"));
    const s3 = await v.page.evaluate(() => window.__MU.state());
    await v.enterAt(s3.x, s3.z, s3.yaw, 1);
    const w3 = await v.W();
    check(w3.state === "on" && w3.lines[0] === "On: needs both controllers", `one left controller only: plaque reads "${w3.lines[0]}"`);
    const n3 = (await v.M()).snaps;
    await v.page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 1, 0]; });
    await v.page.waitForFunction((n) => window.__MU.xrMove().snaps === n + 1, n3, { timeout: 20000 });
    await v.page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, -1]; });
    await v.frames(30);
    await v.page.evaluate(() => { window.__fx.lsource.gamepad.axes = [0, 0, 0, 0]; });
    check((await v.M()).walked === 0, "the left stick snap-turns, and pushed forward walks nowhere");
    await v.exit();
    check(v.errors.length === 0, `0 script errors${v.errors.length ? " — " + v.errors.join(" | ") : ""}`);
    await v.ctx.close();
  }

  console.log("9. pointing and reading: tap a relic in a pilot room, read its plaque (simulated Quest 2, one controller)");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
    const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
    const R = () => page.evaluate(() => window.__MU.xrRead());
    await page.evaluate(() => localStorage.removeItem("mu-vr-posture"));
    // every pilot room built (the Rotunda and the Bronze Age wing), then the flat parity of each reading
    await page.evaluate(() => Promise.all([window.__MU.load("rotunda"), window.__MU.load("02-bronze-age")]));
    await page.evaluate(() => window.__MU.teleport("ch03")); await page.waitForTimeout(800);
    await page.waitForFunction(() => window.__MU.state().built.includes("02-bronze-age"), null, { timeout: 120000 });
    await page.waitForFunction(() => !!window.__MU.xrRead(), null, { timeout: 30000 });
    check(await page.evaluate(() => performance.getEntriesByType("resource").some((r) => /xr-read\.js/.test(r.name))), "a device that offers VR fetches the reading module");
    const all = await page.evaluate(() => { const L = window.__MU.xrExhibits(); return L.map((e, i) => Object.assign(e, { r: window.__MU.xrReading(i) })); });
    const rooms = new Set(all.map((e) => e.room));
    check(all.length > 0 && all.every((e) => e.zone === "rotunda" || e.room === "ch02" || e.room === "ch03"), `${all.length} readable exhibits, all in the pilot rooms (zones/rooms: ${[...new Set(all.map((e) => e.zone === "rotunda" ? "rotunda" : e.room))].join(", ")})`);
    const stray = all.filter((e) => e.zone !== "rotunda" && ["room", "plate", "see", "game", "living"].includes(e.type) && e.id !== e.room);
    check(stray.length === 0, `no exhibit of a neighbouring room is claimed through a shared wall${stray.length ? " — " + stray.map((e) => e.type + ":" + e.id + " in " + e.room).join(", ") : ""}`);
    // parity: an open reading carries every flag, meta, contested and body line of the flat card (the same text, one source)
    const parity = await page.evaluate((all) => all.filter((e) => e.r && !e.r.held).map((e) => {
      const box = document.createElement("div"); box.innerHTML = e.r.flat; box.querySelectorAll(".mu-actions, a, button, .mu-art, [data-rituals-for]").forEach((x) => x.remove());
      const need = Array.from(box.querySelectorAll(".mu-flag, .mu-contested, h2")).map((x) => x.textContent.replace(/\s+/g, " ").trim()).filter(Boolean);
      const got = e.r.blocks.map((b) => b.t).join(" ");
      return need.filter((t) => !got.includes(t)).map((t) => e.type + ":" + e.id + " " + t);
    }).flat(), all);
    const opened = all.filter((e) => e.r && !e.r.held), held = all.filter((e) => e.r && e.r.held);
    check(parity.length === 0, `${opened.length} open readings carry every title, flag and contested line of their flat card${parity.length ? " — missing: " + parity.slice(0, 5).join(" | ") : ""}`);
    const leak = held.filter((e) => e.r.blocks.some((b) => b.k === "body" && !/veiled in VR until its walkthrough/.test(b.t)) || !e.r.blocks.some((b) => b.k === "flag" && /^Not yet open in VR$/.test(b.t)));
    check(held.length > 0 && leak.length === 0 && held.every((e) => e.room !== "ch02"), `${held.length} pending elements outside Egypt are veiled (name and "Not yet open in VR" only): ${held.map((e) => e.type + ":" + e.id).slice(0, 12).join(", ")}`);
    check(!held.some((e) => e.room === "ch02") && all.some((e) => e.room === "ch02" && e.r && !e.r.held), "Egypt (open in VR by Carter's 2026-11-16 ruling) reads in full");

    // a vault relic in Mesopotamia, and a standing spot 1.8–2.8 m from it with nothing between
    const target = all.find((e) => e.room === "ch03" && e.type === "vault" && e.r && !e.r.held) || all.find((e) => e.room === "ch03" && e.r && !e.r.held);
    const spot = await page.evaluate((c) => {
      for (const r of [2.2, 1.9, 2.6, 2.9]) for (let k = 0; k < 32; k++) { const a = k * Math.PI / 16, x = c[0] + Math.sin(a) * r, z = c[2] + Math.cos(a) * r;
        const ex = c[0] + Math.sin(a) * 1.0, ez = c[2] + Math.cos(a) * 1.0;   // a metre in front of it (a case or a wall stands at its centre)
        if (window.__MU.xrCanStand(x, z, x, z) && window.__MU.xrClear(x, z, ex, ez)) return { x, z, yaw: Math.atan2(-(c[0] - x), -(c[2] - z)) }; }
      return null; }, target.c);
    check(!!spot, `test setup: ${target.type}:${target.id} in ch03, a clear spot ${spot ? Math.hypot(spot.x - target.c[0], spot.z - target.c[2]).toFixed(2) : "?"} m away`);
    await page.evaluate(([s]) => { window.__MU.place(s.x, s.z, s.yaw, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.source.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; }, [spot]);
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
    await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 1 && window.__MU.xrHeight().plaqueShown, null, { timeout: 30000 });
    await frames(3);
    // aim the right controller (play space) at a world point
    const aimAt = (p) => page.evaluate((p) => {
      const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = window.__fx.ctrl, fy = window.__fx.session.floor ? 0 : 1.6;
      const c = Math.cos(th), s = Math.sin(th), wx = rx + k.x * c + k.z * s, wy = ry + k.y - fy, wz = rz - k.x * s + k.z * c;
      let dx = p[0] - wx, dy = p[1] - wy, dz = p[2] - wz; const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      k.pitch = Math.asin(dy); k.yaw = Math.atan2(-lx, -lz);
    }, p);
    const tap = async () => { await frames(2); await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(2); };
    const M9 = () => page.evaluate(() => window.__MU.xrMove());
    // a. the ray: hidden with the hand lowered, shown raised; it finds the relic
    await page.evaluate(() => { window.__fx.ctrl.y = 0.6; }); await aimAt(target.c); await frames(3);
    check((await R()).rays === 0, "hand lowered below the waist: no ray");
    // the creatures are hidden while each sample is taken: they are culled on their own bounds and move at random, so a
    // school swimming into view between two samples would be counted as the plaque's cost (cost.all: the same frame with them)
    const calls = async () => { await page.evaluate(() => window.__MU.faunaShown(false)); await frames(4); const c = await page.evaluate(() => window.__MU.state().calls);
      await page.evaluate(() => window.__MU.faunaShown(true)); await frames(4); cost.all = Math.max(cost.all || 0, await page.evaluate(() => window.__MU.state().calls)); return c; };
    const cost = {};
    cost.closed = await calls();
    await page.evaluate(() => { window.__fx.ctrl.y = 1.3; }); await aimAt(target.c); await frames(3);
    let r = await R();
    cost.pointing = await calls();
    check(r.rays === 1 && r.hover === (target.id || target.type) && !r.open, `hand raised and pointing at ${target.type}:${target.id}: the ray shows and meets it (hover ${r.hover})`);
    // b. a held press aims a teleport and opens nothing
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 });
    await page.evaluate(() => { window.__fx.ctrl.pitch = 0.9; window.__fx.press("selectend"); }); await frames(4);   // released aimed at the ceiling: an invalid arc, cancelled
    check(!(await R()).open && (await R()).opens === 0, "a press held past 200 ms became the teleport arc and opened no reading");
    // c. a tap opens the reading
    await aimAt(target.c); await tap();
    r = await R();
    const h = await page.evaluate(() => window.__MU.xrHeight());
    const headD = Math.hypot(r.pos[0] - h.rig[0] - 0, r.pos[2] - h.rig[2] - 0);
    const wallFree = await page.evaluate(([a, b2]) => window.__MU.xrClear(a[0], a[2], b2[0], b2[2]), [[h.rig[0], 0, h.rig[2]], r.pos]);
    const tr = target.r.blocks.find((x) => x.k === "title");
    cost.open = await calls();
    // GPU (Carter's 2026-11-22 order): the ray and the open plaque, in stereo draw calls, against the Quest 2 line of 160
    // expected: ray 2 + bead 2 (stereo) when pointing, plus the hand's own rod coming into view as it is raised; plaque 4
    check(cost.open - cost.pointing <= 4 && cost.open - cost.closed <= 10 && cost.all <= 160, `GPU: stereo draw calls without the creatures ${cost.closed} with the hand down, ${cost.pointing} pointing, ${cost.open} with the reading open (+${cost.open - cost.closed} in all; plaque ≤ 4, total ≤ 10); with them at most ${cost.all}, under Quest 2's 160`);
    check(r.open && r.shown && r.title === (tr && tr.t) && r.type === target.type, `tap: the reading opens: "${r.title}" (${r.lines.length} lines on page 1 of ${r.pages})`);
    check(r.dist >= 0.8 && r.dist <= 2.5 && r.minDist >= 0.8 && wallFree, `beside the relic, ${r.dist} m from the eyes (nearest edge ${r.minDist} m; Comfort 0.8–2.5 m), no wall between`);
    check(r.bodyDeg >= 1.3 && r.titleDeg >= 1.8 && !r.overflow, `text at ${1.4} m: body ${r.bodyDeg}°, title ${r.titleDeg}°, every line fits`);
    check(r.posture === "standing" && r.y >= 1.35 && r.y <= 1.55 && r.rot[0] < 0, `standing: centre ${r.y} m (band 1.35–1.55), tilted back`);
    const inFlat = target.r.blocks.filter((x) => x.k === "flag" || x.k === "meta").map((x) => x.t);
    const page1 = r.lines.join(" ");
    check(inFlat.every((t) => page1.replace(/^◆ /, "").includes(t.split(" ").slice(0, 3).join(" "))), `page 1 shows the card's flags and dated/held lines: ${inFlat.join(" / ") || "(none)"}`);
    if (process.env.SHOTS) { fs.writeFileSync(path.join(process.env.SHOTS, "xr-read-plaque.png"), Buffer.from((await page.evaluate(() => window.__MU.xrReadImage())).split(",")[1], "base64")); await page.screenshot({ path: path.join(process.env.SHOTS, "xr-read-view.png"), timeout: 120000 }); }
    // d. seated: the open plaque re-anchors to the seated band (the posture plaque's switch, its own dip). The press on the
    // posture plaque is a slow one, held past the 0.2 s teleport threshold: on a plaque it is still a press, not an arc
    const tp9 = (await M9()).teleports;
    await aimAt(h.plaquePos); await frames(2);
    await page.evaluate(() => window.__fx.press("selectstart")); await page.waitForTimeout(700); await frames(8);
    const held9 = await M9();
    await page.evaluate(() => window.__fx.press("selectend")); await frames(2);
    check(!held9.aiming && (await M9()).teleports === tp9, `a slow press held 700 ms on the posture plaque shows no teleport arc and moves nothing (aiming ${held9.aiming})`);
    await page.waitForFunction(() => window.__MU.xrHeight().posture === "seated", null, { timeout: 30000 }); await frames(4);
    r = await R();
    check(r.open && r.posture === "seated" && r.y >= 0.9 && r.y <= 1.1 && r.reanchors >= 1, `seated: the open reading re-anchors to ${r.y} m (band 0.9–1.1)`);
    await aimAt((await page.evaluate(() => window.__MU.xrHeight())).plaquePos); await tap();
    await page.waitForFunction(() => window.__MU.xrHeight().posture === "standing", null, { timeout: 30000 }); await frames(4);
    r = await R();
    check(r.y >= 1.35 && r.y <= 1.55, `standing again: ${r.y} m`);
    // e. paging: tapping the plaque turns the pages, and on the last one closes it
    let turns = 0; const pages = r.pages;
    for (let i = 0; i < 12 && (await R()).open; i++) { const q = await R(); await aimAt([q.pos[0], q.pos[1], q.pos[2]]); await tap(); turns++; }
    r = await R();
    check(!r.open && turns === pages, `tapping the plaque: ${pages} page(s), closed after ${turns} tap(s)`);
    // f. tap at nothing closes; B closes
    await aimAt(target.c); await tap(); check((await R()).open, "reopened by a tap on the relic");
    await page.evaluate(() => { window.__fx.ctrl.pitch = -1.45; }); await tap();   // at the floor: nothing readable
    check(!(await R()).open, "a tap at nothing closes it");
    await aimAt(target.c); await tap();
    await page.evaluate(() => { window.__fx.source.gamepad.buttons = [, , , , , { pressed: true, value: 1 }]; }); await frames(3);
    await page.evaluate(() => { window.__fx.source.gamepad.buttons = []; }); await frames(2);
    check(!(await R()).open, "B (right hand) closes it");
    // g. walking away closes it
    await aimAt(target.c); await tap();
    const away = await page.evaluate(() => { const r = window.__MU.xrRead(), h = window.__MU.xrHeight(); for (let k = 0; k < 64; k++) { const a = k * Math.PI / 32, x = r.pos[0] + Math.sin(a) * 4.2, z = r.pos[2] + Math.cos(a) * 4.2; if (window.__MU.xrCanStand(x, z, x, z)) return [x - h.rig[0] + window.__fx.head.x * 0, z - h.rig[2]]; } return null; });
    if (away) { await page.evaluate((a) => { window.__fx.head = { x: a[0], z: a[1], yaw: 0 }; }, away); await frames(4); }
    check(away && !(await R()).open, "stepping more than 3.5 m away closes it");
    await page.evaluate(() => { window.__fx.head = { x: 0, z: 0, yaw: 0 }; }); await frames(2);
    await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 }); await page.waitForTimeout(200);
    const gone = await page.evaluate(() => ({ x: window.__MU.xr(), r: window.__MU.xrRead() }));
    check(!gone.r.shown && !gone.r.open && gone.x.cameraParent === "Scene" && gone.x.cameraChildren === 1, "after exit the reading plaque is put away; nothing left on the camera");
    // h. outside the pilot rooms: nothing is readable (ch04 Early Vedic, same wing)
    const other = await page.evaluate(() => { window.__MU.teleport("ch04"); const s = window.__MU.state(); const L = window.__MU.exhibits().filter((e) => e.type === "vault" || e.type === "room"); let best = null; for (const e of L) { const d = Math.hypot(e.x - s.x, e.z - s.z); if (!best || d < best.d) best = { e, d }; } return { s, best }; });
    await page.waitForTimeout(500);
    const inPilot = await page.evaluate(() => window.__MU.xrExhibits().length);
    const otherIds = new Set((await page.evaluate(() => window.__MU.xrExhibits())).map((e) => e.type + ":" + e.id));
    check(other.best && !otherIds.has(other.best.e.type + ":" + other.best.e.id), `outside the pilot rooms: ${other.best ? other.best.e.type + ":" + other.best.e.id : "?"} (${other.s.room}) is not readable in VR (${inPilot} readable in all)`);
    // i. the flat card still opens from the same text (cardHTML), for a vault relic and a room lectern
    const flat = await page.evaluate(() => { const L = window.__MU.exhibits(); const iv = L.findIndex((e) => e.type === "room" && e.id === "ch03"); window.__MU.open(iv); const ok1 = !document.getElementById("mu-card-wrap").hidden && /Mesopotamia|Sumer|Babylon/i.test(document.getElementById("mu-card-h").textContent); return { ok1, h: document.getElementById("mu-card-h").textContent }; });
    check(flat.ok1, `flat screen: the ch03 lectern card opens as before ("${flat.h}")`);
    check(await drawsFlat(page), "flat render loop draws after the reading checks");
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("10. the golden Pilgrimage arch in the headset: step in, stay in VR, the Great Pyramid opens on this page (D-C (c))");
  {
    // the arch: against the entrance hall's north wall at (5.6, 0.45), facing +z; its opening is |x| < 0.62 and within
    // 0.22 m of its plane (app.js portalTick, the same zone the flat museum uses)
    const AX = 5.6, AZ = 0.45;
    const enter = async (page, frames, z, yaw) => {
      await page.evaluate(([x, z, yaw]) => { window.__MU.place(x, z, yaw || 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.source.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; }, [AX, z, yaw]);
      await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
      await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 1, null, { timeout: 30000 });
      await frames(3);
    };
    // the arch is built with the entrance hall's exhibits, a moment after the page opens: wait for it
    const live = async (page) => (await page.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 }), page.evaluate(() => ((window.PILGRIMAGE && window.PILGRIMAGE.sites) || []).filter((x) => x.status === "live").map((x) => x.id)));
    // a. walking in (room-scale steps of the head toward the wall)
    {
      const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
      const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
      await live(page);
      await enter(page, frames, AZ + 2.4);
      // standing in front of it, reading its plaque, does nothing
      await page.evaluate(() => { window.__fx.head.z = -1.4; }); await frames(10);
      const front = await page.evaluate(() => ({ x: window.__MU.xr(), u: location.pathname, m: window.__MU.xrMove() }));
      check(front.x.presenting && /museum\.html$/.test(front.u) && front.m.fadePeak === 0, "standing a metre in front of the arch: still in VR, nothing happens");
      // step into it: one 10 cm step per frame, as a walking head moves
      let fadeSeen = 0;
      for (let k = 0; k < 30; k++) {
        await page.evaluate((k) => { window.__fx.head.z = -1.4 - k * 0.1; }, k);
        await page.waitForTimeout(50);
        const s = await page.evaluate(() => ({ away: window.__MU.away(), peak: window.__MU.xrMove().fadePeak }));
        fadeSeen = Math.max(fadeSeen, s.peak); if (s.away || s.peak > 0.45) break;
      }
      const ch = await chooseSite(page, "great-pyramid");   // the arch opens the site chooser (VR-STATUS 000b-1); its Pyramid button
      check(ch.opened && ch.hover === "great-pyramid", `the arch opens the site chooser, its Great Pyramid button lit by the ray (${ch.hover})`);
      await page.waitForFunction(() => window.__MU.away() === "great-pyramid" && window.__PG && window.__PG.state().xr, null, { timeout: 60000 }).catch(() => {});
      const inn = await page.evaluate(() => ({ x: window.__MU.xr(), away: window.__MU.away(), u: location.pathname, sessions: window.__fx.sessions }));
      check(inn.x.presenting && inn.sessions === 1 && inn.away === "great-pyramid" && /museum\.html$/.test(inn.u), `walking into the arch keeps VR and opens the Great Pyramid on this page (${inn.away}, ${inn.u})`);
      check(fadeSeen >= 0.45, `the view dips to dark in the headset first (peak ${fadeSeen})`);
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await ctx.close();
    }
    // b. a teleport that lands in the arch
    {
      const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
      const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
      await live(page);
      // entered facing away from the wall, so the posture plaque (placed in front of the visitor) is not in the aim's way
      await enter(page, frames, AZ + 3.6, Math.PI);
      const ends = [];
      await page.exposeFunction("__noteEnd", (u) => ends.push(u));
      await page.evaluate(() => window.__fx.session.addEventListener("end", () => window.__noteEnd(location.pathname)));
      // aim the right controller at the arch's floor point (the controller's pose is in the rig's space)
      await page.evaluate(([x, z]) => {
        const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
        const wx = rx + k.x * c + k.z * sn, wy = ry + k.y, wz = rz - k.x * sn + k.z * c, dx = x - wx, dz = z - wz, d = Math.hypot(dx, dz);
        // the arc's launch at 7 m/s: pick the pitch whose throw lands d away (search, the arc is monotone in pitch here)
        let best = 0, err = 1e9; for (let p = -1.2; p <= 0.6; p += 0.002) { const vy = Math.sin(p) * 7, vh = Math.cos(p) * 7, t = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * wy))) / 9.8, e = Math.abs(vh * t - d); if (e < err) { err = e; best = p; } }
        const lx = dx * c - dz * sn, lz = dx * sn + dz * c; k.yaw = Math.atan2(-lx, -lz); k.pitch = best;
      }, [AX, AZ]);
      await frames(2);
      await page.evaluate(() => window.__fx.press("selectstart"));
      await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 }).catch(() => {});
      await frames(2);
      const aim = await page.evaluate(() => window.__MU.xrMove());
      check(aim.valid && Math.abs(aim.marker[0] - AX) < 0.3 && Math.abs(aim.marker[1] - AZ) < 0.2, `test setup: the arc lands in the arch's opening (${aim.marker}), a valid spot`);
      await page.evaluate(() => window.__fx.press("selectend"));
      const ch = await chooseSite(page, "great-pyramid");   // the arch's site chooser, then its Pyramid button
      check(ch.opened && ch.hover === "great-pyramid", `landing in the arch opens the site chooser, its Great Pyramid button lit (${ch.hover})`);
      await page.waitForFunction(() => window.__MU.away() === "great-pyramid" && window.__PG && window.__PG.state().xr, null, { timeout: 60000 }).catch(() => {});
      const inn = await page.evaluate(() => ({ x: window.__MU.xr(), away: window.__MU.away(), u: location.pathname }));
      check(inn.x.presenting && inn.away === "great-pyramid" && /museum\.html$/.test(inn.u), `a teleport into the arch keeps VR and opens the Great Pyramid on this page (${inn.away})`);
      check(ends.length === 0, `the VR session does not end (${JSON.stringify(ends)})`);
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await ctx.close();
    }
    // d. the arch's fallback when no site ready for the headset is live (app.js portalTick, Carter's (a), 2026-11-28): the arch reads
    // the site list when it is stepped into, so the page's own list is edited first (as it would read were the site's status
    // anything but "live"). Walking in dips the view, then the session ends and the site list opens flat; no visit starts.
    {
      const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
      const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
      await live(page);
      // every site ready for the headset (app.js XR_READY: since VR-STATUS 000b-2 the Great Pyramid and Newgrange) made not
      // live, so that no site can open in the headset and the arch falls back
      const ready = (() => { const m = /const XR_READY = new Set\(\[([^\]]*)\]\)/.exec(fs.readFileSync(path.join(ROOT, "museum/app.js"), "utf8")); return m ? JSON.parse("[" + m[1] + "]") : []; })();
      check(ready.includes("great-pyramid"), `test setup: the sites ready for the headset read from app.js (${ready.join(", ")})`);
      const ids = await page.evaluate((rd) => { for (const id of rd) { const s = window.PILGRIMAGE.sites.find((x) => x.id === id); if (s) s.status = "planned"; } return window.PILGRIMAGE.sites.filter((x) => x.status === "live").map((x) => x.id); }, ready);
      const want = ids.length === 1 ? "pilgrimage/" + ids[0] + ".html" : "pilgrimage.html";
      await enter(page, frames, AZ + 2.4);
      const ends = [];
      await page.exposeFunction("__noteEnd", (u) => ends.push(u));
      await page.evaluate(() => window.__fx.session.addEventListener("end", () => window.__noteEnd(location.pathname)));
      await page.evaluate(() => { window.__fx.head.z = -1.4; }); await frames(10);
      let fadeSeen = 0, away = null, moved = false;
      for (let k = 0; k < 30; k++) {
        const s = await page.evaluate((k) => { window.__fx.head.z = -1.4 - k * 0.1; return null; }, k).then(() => page.waitForTimeout(50))
          .then(() => page.evaluate(() => ({ away: window.__MU.away(), peak: window.__MU.xrMove().fadePeak, xr: window.__MU.xr().presenting }))).catch(() => null);
        if (!s) { moved = true; break; }   // the page has started to change: that is the outcome
        fadeSeen = Math.max(fadeSeen, s.peak); away = away || s.away; if (!s.xr) break;
      }
      await page.waitForURL(new RegExp(want.replace(/[.]/g, "\\.") + "$"), { timeout: 15000 }).catch(() => {});
      check(fadeSeen >= 0.45, `not live: the view dips to dark in the headset first (peak ${fadeSeen}${moved ? ", page changing" : ""})`);
      check(away === null, `not live: no visit starts on the museum's page (${away})`);
      check(ends.length === 1 && /museum\.html$/.test(ends[0]), `not live: the VR session ends, once, on the museum's page (${JSON.stringify(ends)})`);
      check(page.url().endsWith(want), `not live: then ${want} opens flat (${page.url().replace(/^.*\/\/[^/]+/, "")})`);
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await ctx.close();
    }
    // c. the flat screen: unchanged (walking in steps through, with no VR)
    {
      const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: DESK });
      const ids = await live(page), want = ids.length === 1 ? "pilgrimage/" + ids[0] + ".html" : "pilgrimage.html";
      // walk up to it and in, 10 cm at a time (the page change may start mid-walk: that is the outcome, not an error)
      for (let k = 0; k <= 23; k++) {
        const on = await page.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); return /museum\.html$/.test(location.pathname); }, [AX, AZ + 2.4 - k * 0.1]).catch(() => false);
        if (!on) break; await page.waitForTimeout(60);
      }
      await page.waitForURL(new RegExp(want.replace(/[.]/g, "\\.") + "$"), { timeout: 15000 }).catch(() => {});
      check(page.url().endsWith(want), `flat screen: stepping into the arch still opens ${want}`);
      check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
      await ctx.close();
    }
  }

  console.log("11. teleporting at an archway in the headset: the pilot's arches carry the visitor just inside (Carter's (b), 2026-12-05)");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
    const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
    const M = () => page.evaluate(() => window.__MU.xrMove());
    const arches = await page.evaluate(() => window.__MU.xrArches());
    const A = Object.fromEntries(arches.map((a) => [a.id, a]));
    check(arches.length === 5 && ["rotunda-south", "rotunda-north", "wing-02-bronze-age", "room-ch02", "room-ch03"].every((k) => A[k]), `five pilot archways, no others: ${arches.map((a) => a.id).join(", ")}`);
    let inVR = false;
    // stand at (x, z) facing yaw, in the headset (entering once; later moves place the rig directly)
    const standAt = async (x, z, yaw) => {
      if (!inVR) {
        // entered facing away, so the posture plaque (placed in front of the visitor on entering) is not in the aim's way
        await page.evaluate(([x, z, yaw]) => { window.__MU.place(x, z, yaw + Math.PI, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.source.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; }, [x, z, yaw]);
        await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
        await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 1, null, { timeout: 30000 });
        inVR = true; await frames(3);
      }
      {
        await page.evaluate(([x, z, yaw]) => window.__MU.xrPlace(x, z, yaw), [x, z, yaw]); await frames(3); }
    };
    // point the right controller's straight ray at a world point (x, y, z)
    const pointAt = (x, y, z) => page.evaluate(([x, y, z]) => {
      const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
      const wx = rx + k.x * c + k.z * sn, wy = ry + k.y, wz = rz - k.x * sn + k.z * c, dx = x - wx, dz = z - wz;
      const lx = dx * c - dz * sn, lz = dx * sn + dz * c; k.yaw = Math.atan2(-lx, -lz); k.pitch = Math.atan2(y - wy, Math.hypot(dx, dz));
    }, [x, y, z]);
    const aim = async () => { await page.evaluate(() => window.__fx.press("selectstart")); await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 }); await frames(2); return M(); };
    const release = async (n) => { await page.evaluate(() => window.__fx.press("selectend")); await page.waitForFunction((n) => window.__MU.xrMove().teleports === n && window.__MU.xrMove().fade === 0, n, { timeout: 20000 }); await frames(2); return page.evaluate(() => ({ s: window.__MU.state(), m: window.__MU.xrMove() })); };
    // ends the aim by letting go of the trigger. Not a cancel: a valid aim completes its teleport, so a check after it must
    // place the visitor itself (standAt) rather than lean on where this leaves them (the second delta review of PR #202)
    const endAim = async () => { await page.evaluate(() => window.__fx.press("selectend")); await frames(3); };
    const mid = (a) => [(a.ax + a.bx) / 2, (a.az + a.bz) / 2];
    // landing just inside: 1.2 m past the opening's middle, on the far side
    const inside = (a, fx, fz) => { const [mx, mz] = mid(a), sx = a.bx - a.ax, sz = a.bz - a.az, L = Math.hypot(sx, sz), nx = -sz / L, nz = sx / L, s = Math.sign((fx - mx) * nx + (fz - mz) * nz); return [mx - s * nx * 1.2, mz - s * nz * 1.2]; };
    let n = 0, jumps = 0;
    const calls = [];
    // the walk Carter takes (hall passage → Rotunda → Spine → Wing II → ch02, back out, → ch03, and home), each leg a
    // teleport at the archway from well back (beyond the ordinary 8 m where the room allows)
    const legs = [
      ["from the entrance hall to the Rotunda", 0, 10, "rotunda-south", 2.0, "rotunda"],
      ["across the Rotunda to the Spine", 0, -6, "rotunda-north", 2.0, "spine"],
      ["down the Spine to the Wing II door (about 33 m)", 0, -27.5, "wing-02-bronze-age", 4.6, "02-bronze-age"],
      ["along the corridor into ch02 Egypt", 5.2, -60, "room-ch02", 3.9, "02-bronze-age"],
      ["back out of ch02 into the corridor", null, null, "room-ch02", 3.9, "02-bronze-age"],
      ["into ch03 Mesopotamia", null, null, "room-ch03", 3.9, "02-bronze-age"],
      ["back out of ch03", null, null, "room-ch03", 3.9, "02-bronze-age"],
      ["from the corridor back to the Spine", 12, -60, "wing-02-bronze-age", 2.0, "spine"],
      ["up the Spine back to the Rotunda (about 33 m)", null, null, "rotunda-north", 2.0, "rotunda"],
      ["from the Rotunda back to the entrance passage", 3, -12, "rotunda-south", 2.0, "hall"]
    ];
    for (const [what, x, z, id, y, zoneWant] of legs) {
      const a = A[id], [mx, mz] = mid(a);
      if (x != null) { const yaw = Math.atan2(-(mx - x), -(mz - z)); await standAt(x, z, yaw); }
      else { const s = await page.evaluate(() => window.__MU.state()); await standAt(s.x, s.z, Math.atan2(-(mx - s.x), -(mz - s.z))); }
      const from = await page.evaluate(() => window.__MU.state());
      // the door sign over a door counts too: the legs into the wing and the rooms aim at the sign (above the 4.2 m and
      // 3.3 m openings), the rest at the opening
      await pointAt(mx, y, mz);
      const m = await aim();
      const want = inside(a, from.x, from.z);
      const far = Math.hypot(want[0] - from.x, want[1] - from.z);
      const ok = m.valid && m.arch === id && Math.hypot(m.marker[0] - want[0], m.marker[1] - want[1]) < 0.02;
      const r = await release(++n);
      jumps++;
      check(ok && Math.hypot(r.s.x - want[0], r.s.z - want[1]) < 0.05 && r.m.archJumps === jumps && r.m.fadePeak >= 0.45 && r.m.vignettePeak === 0,
        `${what}: aiming at ${id} (${far.toFixed(1)} m) lands just inside at (${r.s.x.toFixed(2)}, ${r.s.z.toFixed(2)}), with the dip, no vignette${ok ? "" : ` [aim ${JSON.stringify({ v: m.valid, a: m.arch, mk: m.marker })}]`}`);
    }
    // the ordinary teleport is unchanged next to an archway: aimed at the floor in front of it, the arc lands on the floor
    await standAt(0, -6, 0);
    await page.evaluate(() => { window.__fx.ctrl.yaw = 0; window.__fx.ctrl.pitch = -0.5; });
    let m = await aim();
    check(m.arch === null && m.valid && Math.hypot(m.marker[0] - 0, m.marker[1] + 6) <= 8.01, `aimed at the floor toward the north arch: the ordinary arc (${m.marker}), no archway jump`);
    await endAim();
    // aimed at the floor a few metres PAST a near archway (within the ordinary 8 m), the ordinary arc applies: the marker is
    // where the ordinary teleport's arc lands, not 1.2 m inside (the review of PR #202, Finding 1, and its probes)
    const arcLanding = () => page.evaluate(() => {
      const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
      const wx = rx + k.x * c + k.z * sn, wy = ry + k.y, wz = rz - k.x * sn + k.z * c;
      // the controller's -Z in the rig, then in the world (yaw about y, pitch up)
      const lx = -Math.sin(k.yaw) * Math.cos(k.pitch), ly = Math.sin(k.pitch), lz = -Math.cos(k.yaw) * Math.cos(k.pitch);
      const dx = lx * c + lz * sn, dz = -lx * sn + lz * c, V = 7, vy = ly * V, tt = (vy + Math.sqrt(vy * vy + 2 * 9.8 * wy)) / 9.8;
      return [wx + dx * V * tt, wz + dz * V * tt];
    });
    const nearSide = (a, back) => { const [mx, mz] = mid(a), sx = a.bx - a.ax, sz = a.bz - a.az, L = Math.hypot(sx, sz); return (s) => [mx + s * (-sz / L) * back, mz + s * (sx / L) * back]; };
    for (const [id, back, past, s0] of [["rotunda-north", 1.9, 5.6, null], ["wing-02-bronze-age", 2.5, 4.5, null], ["room-ch02", 2.0, 4.0, null]]) {
      const a = A[id];
      // the near side: the side the earlier walk approached from (the Rotunda, the Spine, the corridor)
      const approach = { "rotunda-north": [0, -6], "wing-02-bronze-age": [0, -27.5], "room-ch02": [5.2, -60] }[id];
      const [mx, mz] = mid(a), sx = a.bx - a.ax, sz = a.bz - a.az, L = Math.hypot(sx, sz), nx = -sz / L, nz = sx / L;
      const s = Math.sign((approach[0] - mx) * nx + (approach[1] - mz) * nz);
      const [fx, fz] = nearSide(a, back)(s), [tx, tz] = nearSide(a, past)(-s);
      await standAt(fx, fz, Math.atan2(-(tx - fx), -(tz - fz)));
      await pointAt(tx, 0, tz);
      m = await aim();
      const want = await arcLanding();
      check(m.arch === null && m.valid && Math.hypot(m.marker[0] - want[0], m.marker[1] - want[1]) < 0.05,
        `${back} m before ${id}, aimed at the floor ${past} m past it (floor ${m.floorReach} m from the hand): the ordinary arc lands at (${m.marker}), as the arc says (${want.map((v) => v.toFixed(3))}), no jump (${m.arch})`);
      await endAim();
    }
    // the boundary is the ordinary teleport's 8 m: aimed at the floor 12 m away through the same arch from 4 m back, the
    // straight ray is beyond the ordinary reach and the archway lands farther than the arc would, so the shortcut applies
    {
      const a = A["rotunda-north"], [mx, mz] = mid(a), sx = a.bx - a.ax, sz = a.bz - a.az, L = Math.hypot(sx, sz), nx = -sz / L, nz = sx / L;
      const s = Math.sign((0 - mx) * nx + (-6 - mz) * nz), [fx, fz] = nearSide(a, 4.0)(s), [tx, tz] = nearSide(a, 8.0)(-s);
      await standAt(fx, fz, Math.atan2(-(tx - fx), -(tz - fz)));
      await pointAt(tx, 0, tz);
      m = await aim();
      const hd = await page.evaluate(() => window.__MU.state()), land = Math.hypot(m.marker[0] - hd.x, m.marker[1] - hd.z);
      check(m.arch === "rotunda-north" && m.valid && m.floorReach > 8 && m.arcLand != null && land > m.arcLand,
        `4 m before the north arch, aimed at the floor 12 m away through it (floor ${m.floorReach} m, beyond the ordinary 8 m): the archway shortcut (${m.arch}), landing ${land.toFixed(2)} m, farther than the arc's ${m.arcLand} m`);
      await endAim();
    }
    // close to an arch, a low far aim through it never lands shorter than the ordinary teleport would (the delta review of
    // PR #202, Finding 1: 0.6 m before the north arch it had landed 1.80 m against the arc's 3.29 m; 1.0 m before the Wing II
    // door, 2.20 m against 3.24 m)
    for (const [id, back, past, approach] of [["rotunda-north", 0.6, 9, [0, -6]], ["wing-02-bronze-age", 1.0, 8, [0, -27.5]]]) {
      const a = A[id], [mx, mz] = mid(a), sx = a.bx - a.ax, sz = a.bz - a.az, L = Math.hypot(sx, sz), nx = -sz / L, nz = sx / L;
      const s = Math.sign((approach[0] - mx) * nx + (approach[1] - mz) * nz), [fx, fz] = nearSide(a, back)(s), [tx, tz] = nearSide(a, past)(-s);
      await standAt(fx, fz, Math.atan2(-(tx - fx), -(tz - fz)));
      await pointAt(tx, 0, tz);
      m = await aim();
      const hd = await page.evaluate(() => window.__MU.state()), land = Math.hypot(m.marker[0] - hd.x, m.marker[1] - hd.z);
      check(m.valid && m.floorReach > 8 && m.arcLand != null && land >= m.arcLand - 0.01,
        `${back} m before ${id}, aimed at the floor ${past} m past it (floor ${m.floorReach} m): lands ${land.toFixed(2)} m away, no shorter than the ordinary arc's ${m.arcLand} m (${m.arch || "ordinary arc"})`);
      await endAim();
    }
    // the wall beside an archway is not the archway: standing on the Spine just past the Rotunda's north arch, pointing at the
    // wall 3.5 m either side of the opening finds no archway, and pointing at the opening from the same spot finds the arch
    for (const [wx, what] of [[3.5, "east of"], [-3.5, "west of"], [0, null]]) {
      await standAt(0, -27.2, Math.atan2(-(wx - 0), -(-25.4 + 27.2)));
      await pointAt(wx, 2.0, -25.4);
      m = await aim();
      if (what) check(m.arch === null, `on the Spine beside the north arch, aimed at the Rotunda wall 3.5 m ${what} the opening: no archway (${m.arch})`);
      else check(m.arch === "rotunda-north", `on the Spine beside the north arch, aimed at the opening from the same spot: the arch (${m.arch})`);
      await endAim();
    }
    // a door outside the pilot (Wing I's, across the Spine) does nothing special
    await standAt(0, -40, Math.PI / 2);
    await pointAt(-4, 2.0, -44);
    m = await aim();
    check(m.arch === null, `aimed at the Wing I door (outside the pilot): no archway jump (${m.arch})`);
    await endAim();
    // an archway behind a wall is not picked: from inside ch02, aiming at ch03's door through the side wall
    const c2 = mid(A["room-ch02"]), c3 = mid(A["room-ch03"]);
    await standAt(c2[0] + 3, c2[1] - 4, 0);
    await pointAt(c3[0], 2.0, c3[1]);
    m = await aim();
    check(m.arch !== "room-ch03", `from inside ch02, ch03's door behind the wall is not picked (${m.arch})`);
    await endAim();
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await page.evaluate(() => window.__MU.xrExit());
    await ctx.close();
  }

  console.log("12. the lamp lights hand over smoothly in the headset (Carter's walk item 3, the hallway walls glitch)");
  {
    // walk the Wing II corridor at 1.4 m/s in 2 cm steps, and at each step work out the lamp light falling on its two walls
    // (points every 0.5 m at eye height, three.js's punctual fall-off and the wall's facing); a jump is the largest change
    // in one step at any wall point within 6 m, over the walk's average. Before the fix a Quest 2 walk had a dozen jumps
    // of 3-11 times the average; the fade keeps every step under 1.
    const walk = (page, xr) => page.evaluate((xr) => {
      const cor = window.__MU.portals().cells.find((c) => c.id === "cor:02-bronze-age"), zk = (cor.z0 + cor.z1) / 2;
      const pts = []; for (let x = cor.x0 + 0.5; x < cor.x1 - 0.3; x += 0.5) for (const z of [cor.z0, cor.z1]) pts.push([x, 1.6, z, z < zk ? 1 : -1]);
      const att = (d, cut, dec) => { const k = Math.min(1, Math.max(0, 1 - Math.pow(d / cut, 4))); return k * k / Math.max(Math.pow(d, dec), 0.01); };
      const on = (pool, p) => pool.reduce((a, L) => { const dx = L[0] - p[0], dy = L[1] - p[1], dz = L[2] - p[2], d = Math.hypot(dx, dy, dz); return a + L[3] * att(d, L[4], L[5]) * Math.max(0, p[3] * dz / d); }, 0);
      const steps = [];
      for (let x = cor.x0 + 0.6; x < cor.x1 - 0.4; x += 0.02) {
        if (xr) window.__MU.xrPlace(x, zk, -Math.PI / 2); else window.__MU.place(x, zk, -Math.PI / 2, 0);
        const pool = window.__MU.lightPool(0.02 / 1.4);
        steps.push({ x, lit: pool.filter((L) => L[3] > 0).length, wall: pts.map((p) => on(pool, p)) });
      }
      const run = steps.slice(75);                                // after the first 1.5 m (the lights fading in at the start)
      let sum = 0, n = 0; run.forEach((st) => pts.forEach((p, k) => { if (Math.abs(p[0] - st.x) <= 6) { sum += st.wall[k]; n++; } }));
      const mean = sum / n; let worst = 0, at = 0, big = 0;
      for (let i = 1; i < run.length; i++) { let m = 0; pts.forEach((p, k) => { if (Math.abs(p[0] - run[i].x) <= 6) m = Math.max(m, Math.abs(run[i].wall[k] - run[i - 1].wall[k]) / mean); }); if (m > worst) { worst = m; at = run[i].x; } if (m > 1) big++; }
      return { steps: run.length, mean, worst, at, big, litMin: Math.min(...run.map((s) => s.lit)), litMax: Math.max(...run.map((s) => s.lit)) };
    }, xr);
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: true });
    const flat = await walk(page, false);
    check(flat.litMin === 3 && flat.litMax === 3, `flat museum: the pool is as before, the 3 nearest flames lit at every step of the corridor (${flat.litMin}-${flat.litMax}; it still hands over at once: largest step ${flat.worst.toFixed(2)} of the average)`);
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
    await page.waitForFunction(() => window.__MU.xr().presenting, null, { timeout: 10000 });
    const vr = await walk(page, true);
    check(vr.litMax <= 2 && vr.litMin >= 1, `Quest 2: at most 2 pooled lamp lights and never none along the corridor (${vr.litMin}-${vr.litMax})`);
    check(vr.worst < 1 && vr.big === 0, `Quest 2, Wing II corridor, ${vr.steps} steps of 2 cm: the light on the walls never jumps; largest change in one step ${vr.worst.toFixed(2)} of the average at x ${vr.at.toFixed(2)} (under 1)`);
    check(vr.mean > 0.8 * flat.mean * 2 / 3, `Quest 2: the walls' average lamp light ${vr.mean.toFixed(2)} keeps its share against the flat museum's 3 lights (${flat.mean.toFixed(2)})`);
    await page.evaluate(() => window.__MU.xrExit());
    await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 10000 });
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("13. RUN THE SKY from the headset: the sky plaque under the dome (Carter's (a), 2026-11-28; walk item 5)");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true } });
    const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
    const K = () => page.evaluate(() => window.__MU.xrSky());
    const M = () => page.evaluate(() => window.__MU.xrMove());
    const at = async (x, z, yaw) => { await page.evaluate(([x, z, yaw]) => window.__MU.xrPlace(x, z, yaw), [x, z, yaw]); await frames(4); };
    // point the right controller's straight ray at the sky plaque's centre (as section 11's pointAt)
    const pointAtSky = () => page.evaluate(() => {
      const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, [x, y, z] = window.__MU.xrSky().pos, k = window.__fx.ctrl, c = Math.cos(th), sn = Math.sin(th);
      const wx = rx + k.x * c + k.z * sn, wy = ry + k.y, wz = rz - k.x * sn + k.z * c, dx = x - wx, dz = z - wz;
      const lx = dx * c - dz * sn, lz = dx * sn + dz * c; k.yaw = Math.atan2(-lx, -lz); k.pitch = Math.atan2(y - wy, Math.hypot(dx, dz));
    });
    const tap = async () => { await pointAtSky(); await frames(2); await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(3); };
    const flat0 = await page.evaluate(() => ({ btn: document.getElementById("mu-sky-run").textContent, run: window.__MU.sky().loaded && window.__MU.xrSky() && window.__MU.xrSky().skyRun }));
    // entered on the Spine past the Rotunda's north arch, facing away from it (yaw 0 faces north)
    await page.evaluate(() => { window.__MU.place(0, -32, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.source.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; });
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
    await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 1 && window.__MU.xrHeight().plaqueShown, null, { timeout: 30000 });
    await frames(4);
    let k = await K();
    check(k && !k.shown && k.placed === null && flat0.btn === "Run the sky" && !flat0.run, `outside the Rotunda: no sky plaque (placed ${k && k.placed}); the sky is still (flat button "${flat0.btn}")`);
    // into the Rotunda from the south entrance, facing the dome's centre
    await at(0, -4, 0);
    k = await K();
    const h = await page.evaluate(() => window.__MU.xrHeight());
    const ring = Math.hypot(k.pos[0] - 0, k.pos[2] + 14), head = await page.evaluate(() => window.__MU.state());
    const toHead = Math.hypot(k.pos[0] - head.x, k.pos[2] - head.z), facing = Math.abs(Math.atan2(Math.sin(k.rotY - Math.atan2(head.x - k.pos[0], head.z - k.pos[2])), Math.cos(k.rotY - Math.atan2(head.x - k.pos[0], head.z - k.pos[2]))));
    // its panel, both edges, out of the straight way between the Rotunda's two arches (|x| under 2.1 m), so it never stands
    // in front of the far arch for a hand aiming a teleport at it
    const ex = Math.cos(k.rotY) * 0.75, laneGap = Math.min(Math.abs(k.pos[0] + ex), Math.abs(k.pos[0] - ex));
    check(k.shown && k.inside && Math.abs(ring - 3.2) < 0.01 && k.pos[2] > -14 && facing < 0.1, `in the Rotunda: the sky plaque stands beside the projector, ${ring.toFixed(2)} m from the dome's centre, on the visitor's (south) side, facing them (${(facing * 180 / Math.PI).toFixed(1)}° off)`);
    check(laneGap >= 2.3 && Math.sign(k.pos[0] + ex) === Math.sign(k.pos[0] - ex), `its nearer edge is ${laneGap.toFixed(2)} m from the line between the arches (out of the 2.1 m way through, 0.2 m to spare)`);
    check(Math.abs(k.pos[1] - h.plaquePos[1]) < 1e-6 && toHead >= 2, `at the posture plaque's height (${k.pos[1].toFixed(2)} m), ${toHead.toFixed(2)} m from the head (at least 2 m)`);
    check(k.bodyDeg >= 1.3 && k.titleDeg >= 1.8 && !k.overflow, `sky plaque text at 2 m: body ${k.bodyDeg}°, title ${k.titleDeg}°, every line fits`);
    const site = await page.evaluate(() => window.__MU.sky().site);
    check(k.title === "RUN THE SKY" && /^Sky over \S/.test(k.lines[0]) && /\d\d:\d\d solar time$/.test(k.lines[1]) && k.lines[2] === "Point here and tap: run it", `it reads: ${k.title} / ${k.lines.join(" / ")} (site ${site})`);
    if (process.env.SHOTS) { await page.screenshot({ path: path.join(process.env.SHOTS, "xr-sky-off.png"), timeout: 120000 }); fs.writeFileSync(path.join(process.env.SHOTS, "xr-sky-plaque-off.png"), Buffer.from((await page.evaluate(() => window.__MU.xrSkyImage())).split(",")[1], "base64")); }
    // a short press from about 3 m (a hand's ray reaches 6 m, as on the other plaques) runs the sky; the flat panel's
    // button follows; no teleport
    await at(0, -9.5, 0);
    k = await K();
    check(k.places === 1, `walking up to it leaves it where it stands (placed ${k.places} time)`);
    const tp0 = (await M()).teleports;
    await tap();
    k = await K();
    let flat = await page.evaluate(() => document.getElementById("mu-sky-run").textContent);
    check(k.presses === 1 && k.skyRun && k.run && k.title === "THE SKY IS RUNNING" && k.lines[2] === "Point here and tap: stop it" && flat === "Stop the sky", `one press: the sky runs (${k.title} / ${k.lines[2]}); the flat button reads "${flat}"`);
    const t0 = k.lines[1];
    await page.waitForTimeout(1200); await frames(6);
    k = await K();
    check(k.lines[1] !== t0 && (await M()).teleports === tp0 && !(await M()).aiming, `while it runs the time on the plaque moves (${t0} → ${k.lines[1]}); no teleport, no arc`);
    if (process.env.SHOTS) fs.writeFileSync(path.join(process.env.SHOTS, "xr-sky-plaque-on.png"), Buffer.from((await page.evaluate(() => window.__MU.xrSkyImage())).split(",")[1], "base64"));
    // an unhurried press, held well past the 0.2 s that turns a hold into a teleport arc, is still a press (PR #191)
    await pointAtSky(); await frames(2);
    await page.evaluate(() => window.__fx.press("selectstart"));
    await page.waitForTimeout(700); await frames(8);
    const mid = await M();
    await page.evaluate(() => window.__fx.press("selectend")); await frames(3);
    k = await K(); flat = await page.evaluate(() => document.getElementById("mu-sky-run").textContent);
    check(!mid.aiming && k.presses === 2 && !k.skyRun && k.title === "RUN THE SKY" && flat === "Run the sky" && (await M()).teleports === tp0, `a slow press (700 ms) stops it: no arc (aiming ${mid.aiming}), plaque ${k.title}, flat button "${flat}"`);
    // the flat panel's button, pressed while in the headset, shows on the plaque too
    await page.evaluate(() => document.getElementById("mu-sky-run").click()); await frames(4);
    k = await K();
    check(k.skyRun && k.title === "THE SKY IS RUNNING", `a run started on the flat button shows on the plaque (${k.title})`);
    await page.evaluate(() => document.getElementById("mu-sky-run").click()); await frames(4);
    // a teleport cannot land in the plaque, and a step beside it can
    const block = await page.evaluate(([x, z, r]) => { const C = window.__MU.xrCanStand, ux = Math.cos(r), uz = -Math.sin(r), fx = Math.sin(r), fz = Math.cos(r);
      return { on: C(x, z, 0, -9.5), edge: C(x + ux * 0.6 + fx * 0.1, z + uz * 0.6 + fz * 0.1, 0, -9.5), front: C(x + fx * 1.2, z + fz * 1.2, 0, -9.5), side: C(x + ux * 1.3, z + uz * 1.3, 0, -9.5), out: C(x + fx * 1.2, z + fz * 1.2, x + fx * 0.1, z + fz * 0.1) }; }, [k.pos[0], k.pos[2], k.rotY]);
    check(!block.on && !block.edge && block.front && block.side && block.out, `no landing on the plaque or its edge (${block.on}, ${block.edge}); 1.2 m in front of it and 1.3 m beside it are open floor (${block.front}, ${block.side}); a visitor already at it can step away (${block.out})`);
    // out onto the Spine and back in from the north side: it is set again on that side, facing the visitor
    await at(0, -29, Math.PI); await at(0, -23.5, Math.PI);
    k = await K();
    const hd = await page.evaluate(() => window.__MU.state());
    const f2 = Math.abs(Math.atan2(Math.sin(k.rotY - Math.atan2(hd.x - k.pos[0], hd.z - k.pos[2])), Math.cos(k.rotY - Math.atan2(hd.x - k.pos[0], hd.z - k.pos[2]))));
    check(k.shown && k.pos[2] < -14 && f2 < 0.1 && k.places === 2, `back in from the north arch: set again on the north side, facing the visitor (${(f2 * 180 / Math.PI).toFixed(1)}° off; placed ${k.places} times)`);
    // moving about under the dome on the same side does not move it
    await at(1.5, -20, Math.PI);
    k = await K();
    check(k.places === 2, `a step on the same side leaves it where it stands (placed ${k.places} times)`);
    // farther out on the Spine, where it could not be read, it is not drawn (no draws spent on it beyond the arches)
    await at(0, -33, Math.PI); k = await K();
    check(!k.shown && k.places === 2, `on the Spine 7 m past the north arch: not drawn (${k.shown})`);
    // in Egypt (ch02) the Rotunda is not drawn, and neither is the plaque
    const c2 = await page.evaluate(() => { const c = window.__MU.portals().cells.find((c) => c.id === "ch02"); return c ? [(c.x0 + c.x1) / 2, (c.z0 + c.z1) / 2] : null; });
    if (c2) { await at(c2[0], c2[1], 0); k = await K(); check(!k.shown, `in Egypt's room (ch02): the sky plaque is not drawn (${k.shown})`); }
    else check(false, "test setup: ch02's cell");
    // leaving VR: no plaque in the flat museum, the flat panel as it was
    await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 }); await page.waitForTimeout(300);
    k = await K(); flat = await page.evaluate(() => document.getElementById("mu-sky-run").textContent);
    check(!k.shown && flat === "Run the sky", `after leaving VR: no sky plaque in the flat museum; the flat button reads "${flat}"`);
    // entering VR under the dome facing the projector from 3.8 m: the posture plaque goes 2 m ahead, close to the ring, so
    // the sky plaque keeps clear of it (and of the walking plaque beside it)
    await page.evaluate(() => { window.__MU.place(0, -10.2, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; });
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
    await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrSky().shown, null, { timeout: 30000 });
    await frames(3);
    k = await K();
    const pp = (await page.evaluate(() => window.__MU.xrHeight())).plaquePos, wp = (await page.evaluate(() => window.__MU.xrWalk())).pos;
    const dP = Math.hypot(k.pos[0] - pp[0], k.pos[2] - pp[2]), dW = Math.hypot(k.pos[0] - wp[0], k.pos[2] - wp[2]), rg = Math.hypot(k.pos[0], k.pos[2] + 14);
    check(dP >= 1.6 && dW >= 1.6 && Math.abs(rg - 3.2) < 0.01, `entering VR facing the projector from 3.8 m: the sky plaque stands on the ring ${dP.toFixed(2)} m from the posture plaque and ${dW.toFixed(2)} m from the walking plaque (1.6 m apart at least)`);
    await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 });
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  console.log("14. holding a relic: the grip lifts a copy, two grips scale it, release puts it back (Carter's \"D-B (a)\", 2026-12-12)");
  {
    const { ctx, page, errors } = await open(b, { width: 400, height: 300, ua: Q2, xr: { controller: true, left: true } });
    const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
    const G = () => page.evaluate(() => window.__MU.xrGrab());
    const mem = () => page.evaluate(() => { const s = window.__MU.state(); return { g: s.geometries, t: s.textures, calls: s.calls }; });
    check(await page.evaluate(() => performance.getEntriesByType("resource").some((r) => /xr-grab\.js/.test(r.name))), "a device that offers VR fetches the grab module");
    await page.evaluate(() => Promise.all([window.__MU.load("rotunda"), window.__MU.load("02-bronze-age")]));
    await page.evaluate(() => window.__MU.teleport("ch02")); await page.waitForTimeout(800);
    await page.waitForFunction(() => window.__MU.state().built.includes("02-bronze-age") && window.__MU.state().built.includes("rotunda") && !!window.__MU.xrRead() && !!window.__MU.xrGrab(), null, { timeout: 120000 });
    // every case's rendition is built one per frame, nearest first: wait for the pilot rooms' cases
    await page.waitForFunction(() => window.__MU.xrGrabbable().filter((e) => e.grab).length >= 6, null, { timeout: 120000 }).catch(() => {});
    const L = await page.evaluate(() => window.__MU.xrGrabbable());
    const can = L.filter((e) => e.grab), per = {};
    can.forEach((e) => { const k = e.zone === "rotunda" ? "rotunda" : e.room; per[k] = (per[k] || 0) + 1; });
    check(can.length > 0 && can.every((e) => e.type === "vault" && !e.held && (e.zone === "rotunda" || e.room === "ch02" || e.room === "ch03")),
      `${can.length} relics can be held, every one a Vault rendition in a pilot room, none pending: ${Object.entries(per).map(([k, n]) => k + " " + n).join(", ")} (${can.map((e) => e.id).join(", ")})`);
    const heldL = L.filter((e) => e.held);
    check(heldL.length > 0 && heldL.every((e) => !e.grab) && heldL.every((e) => e.room !== "ch02"), `none of the ${heldL.length} veiled pending elements (all outside Egypt) can be held`);
    check(L.filter((e) => e.type !== "vault").every((e) => !e.grab), `nothing that is not a relic can be held (${L.filter((e) => e.type !== "vault").length} lecterns, plates, medallions, boards, statues)`);

    // a relic in Egypt, from a clear spot about 2 m away; both hands connected
    const target = can.find((e) => e.room === "ch02");
    const spot = await page.evaluate((c) => {
      for (const r of [2.0, 1.8, 2.4, 2.8]) for (let k = 0; k < 32; k++) { const a = k * Math.PI / 16, x = c[0] + Math.sin(a) * r, z = c[2] + Math.cos(a) * r, ex = c[0] + Math.sin(a) * 1.0, ez = c[2] + Math.cos(a) * 1.0;
        if (window.__MU.xrCanStand(x, z, x, z) && window.__MU.xrClear(x, z, ex, ez)) return { x, z, yaw: Math.atan2(-(c[0] - x), -(c[2] - z)) }; }
      return null; }, target.c);
    check(!!spot, `test setup: ${target.id} in ch02, a clear spot ${spot ? Math.hypot(spot.x - target.c[0], spot.z - target.c[2]).toFixed(2) : "?"} m away`);
    await page.evaluate(([s]) => { window.__MU.place(s.x, s.z, s.yaw + Math.PI, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; window.__fx.lctrl = { x: -0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [spot]);
    await page.evaluate(() => document.exitPointerLock && document.exitPointerLock()); await page.click("#mu-vr-btn", { force: true });
    await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2, null, { timeout: 30000 });
    await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [spot]); await frames(4);
    // aim a hand (play space) at a world point; put a hand at a world point
    const aimAt = (p, left) => page.evaluate(([p, left]) => {
      const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = left ? window.__fx.lctrl : window.__fx.ctrl;
      const c = Math.cos(th), s = Math.sin(th), wx = rx + k.x * c + k.z * s, wy = ry + k.y, wz = rz - k.x * s + k.z * c;
      let dx = p[0] - wx, dy = p[1] - wy, dz = p[2] - wz; const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
      const lx = dx * c - dz * s, lz = dx * s + dz * c; k.pitch = Math.asin(dy); k.yaw = Math.atan2(-lx, -lz);
    }, [p, !!left]);
    const handTo = (p, left) => page.evaluate(([p, left]) => {
      const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = left ? window.__fx.lctrl : window.__fx.ctrl, c = Math.cos(th), s = Math.sin(th), dx = p[0] - rx, dz = p[2] - rz;
      k.x = dx * c - dz * s; k.z = dx * s + dz * c; k.y = p[1] - ry;
    }, [p, !!left]);
    const hand = (left) => page.evaluate((left) => { const h = window.__MU.xrHeight(), [rx, ry, rz, th] = h.rig, k = left ? window.__fx.lctrl : window.__fx.ctrl, c = Math.cos(th), s = Math.sin(th); return [rx + k.x * c + k.z * s, ry + k.y, rz - k.x * s + k.z * c]; }, !!left);
    const dist = (a, b2) => Math.hypot(a[0] - b2[0], a[1] - b2[1], a[2] - b2[2]);
    const m0 = await mem();
    // a. one grip lifts a copy; the original stays on its plinth; one soft pulse
    await aimAt(target.rc); await frames(3);
    // the phase is read in the same page call that counts the frames since the grip: the copy rises over GRAB.LIFT (0.3 s)
    // and a frame advances it at most 0.05 s (app.js caps dt), so "hold" is only right once 6 frames have run; a slow
    // SwiftShader read used to land on frame 7 and fail a lift that was working
    let g = await page.evaluate(() => new Promise((ok) => { window.__fx.pulses.length = 0; const f0 = window.__fx.frames; window.__fx.press("squeezestart");
      const w = () => { const n = window.__fx.frames - f0; if (n < 2) return setTimeout(w, 10); ok(Object.assign({}, window.__MU.xrGrab(), { since: n })); }; w(); }));
    const rising = g.phase === "lift" || (g.phase === "hold" && g.since >= 6);
    check(g.held && g.id === target.id && g.hands === 1 && g.nodes === 1 && g.inScene === 1 && rising, `grip pointing at ${target.id}: a copy is lifted (${g.nodes} copy in the scene, ${g.phase}, ${g.since} frames after the grip)`);
    const pulses = await page.evaluate(() => window.__fx.pulses.slice());
    check(pulses.length === 1 && pulses[0][0] === "right" && pulses[0][1] <= 0.5 && pulses[0][2] <= 60, `one soft haptic pulse on the grab (${JSON.stringify(pulses)})`);
    await page.waitForTimeout(500); await frames(8);
    g = await G();
    const h0 = await hand();
    check(g.phase === "hold" && dist(g.copyAt, h0) < 0.6 && !g.origMoved && dist(g.origAt, target.rc) < 1e-3, `it rises to the hand: centre ${dist(g.copyAt, h0).toFixed(2)} m from the grip; the original has not moved (${dist(g.origAt, target.rc).toFixed(4)} m)`);
    const m1 = await mem();
    check(m1.g === m0.g && m1.t === m0.t, `the copy shares the original's buffers: geometries ${m0.g} → ${m1.g}, textures ${m0.t} → ${m1.t}; stereo draw calls ${m0.calls} → ${m1.calls}`);
    // b. it follows the hand, moved and turned
    const off0 = dist(g.copyAt, h0), c0 = g.copyAt, qa = g.q;
    await page.evaluate(() => { const k = window.__fx.ctrl; k.x += 0.15; k.y += 0.1; k.yaw += 0.6; }); await frames(4);
    g = await G();
    const h1 = await hand(), turnedBy = 2 * Math.acos(Math.min(1, Math.abs(qa[0] * g.q[0] + qa[1] * g.q[1] + qa[2] * g.q[2] + qa[3] * g.q[3]))) * 180 / Math.PI;
    check(Math.abs(dist(g.copyAt, h1) - off0) < 0.01 && dist(g.copyAt, c0) > 0.1 && Math.abs(turnedBy - 0.6 * 180 / Math.PI) < 0.5 && !g.origMoved, `it follows the hand, moved 18 cm and turned 34.4°: the copy moved ${dist(g.copyAt, c0).toFixed(2)} m, turned ${turnedBy.toFixed(1)}°, and kept ${dist(g.copyAt, h1).toFixed(3)} m from the grip (was ${off0.toFixed(3)})`);
    // c. brought to the face, it stops short of the eyes
    await page.evaluate(() => { const k = window.__fx.ctrl; k.x = 0.02; k.y = 1.55; k.z = -0.05; k.yaw = 0; k.pitch = 0; }); await frames(4);
    g = await G();
    check(g.minEye >= 0.299, `brought to the face: its nearest side stays ${g.minEye} m from the eyes (at least 0.3 m)`);
    await page.evaluate(() => { const k = window.__fx.ctrl; k.x = 0.2; k.y = 1.3; k.z = -0.3; }); await aimAt(target.rc); await frames(4);
    // d. the other hand takes hold too (its ray on the same relic): two-hand scale, clamped 0.5–2.0
    await aimAt(target.rc, true); await frames(2);
    await page.evaluate(() => window.__fx.press("squeezestart", "left")); await frames(3);
    g = await G();
    const pulses2 = await page.evaluate(() => window.__fx.pulses.slice());
    check(g.hands === 2 && g.joins === 1 && g.nodes === 1 && pulses2.length === 2 && pulses2[1][0] === "left", `the left grip on the same relic joins: two hands on one copy (${g.nodes} copy), one pulse in the left hand`);
    const R0 = await hand(), L0 = await hand(true), d0 = dist(R0, L0), mid = R0.map((v, i) => (v + L0[i]) / 2), u = R0.map((v, i) => (v - L0[i]) / d0);
    const spread = async (f) => { await handTo(mid.map((v, i) => v + u[i] * d0 * f / 2)); await handTo(mid.map((v, i) => v - u[i] * d0 * f / 2), true); await frames(4); return (await G()).k; };
    const kWide = await spread(3), kNarrow = await spread(0.3), kMid = await spread(1.5);
    check(kWide === 2 && kNarrow === 0.5 && Math.abs(kMid - 1.5) < 0.01, `spreading the hands scales it with their spread, held to 0.5–2.0: ×3 → ${kWide}, ×0.3 → ${kNarrow}, ×1.5 → ${kMid}`);
    // turning the pair turns the copy: the line between the hands swung 90° about the vertical
    const q1 = (await G()).q;
    await handTo([mid[0] - u[2] * d0 * 0.75, mid[1], mid[2] + u[0] * d0 * 0.75]); await handTo([mid[0] + u[2] * d0 * 0.75, mid[1], mid[2] - u[0] * d0 * 0.75], true); await frames(4);
    g = await G();
    const turned = 2 * Math.acos(Math.min(1, Math.abs(q1[0] * g.q[0] + q1[1] * g.q[1] + q1[2] * g.q[2] + q1[3] * g.q[3]))) * 180 / Math.PI;
    check(Math.abs(g.k - 1.5) < 0.01 && Math.abs(turned - 90) < 1 && !g.origMoved, `swinging the line between the hands 90° turns the copy ${turned.toFixed(1)}° with them (scale kept ${g.k})`);
    // e. one hand lets go: the other keeps it; then the last lets go and it eases back into the original, gone within 1.5 s
    await page.evaluate(() => window.__fx.press("squeezeend", "left")); await frames(3);
    g = await G();
    check(g.held && g.hands === 1 && g.nodes === 1, "the left hand lets go: the right hand keeps the copy");
    const back = await page.evaluate(() => new Promise((ok) => { const t0 = performance.now(), f0 = window.__fx.frames; window.__fx.press("squeezeend");
      const w = () => { const g = window.__MU.xrGrab(); if (g.nodes === 0) ok({ ms: performance.now() - t0, frames: window.__fx.frames - f0, g }); else if (performance.now() - t0 > 20000) ok({ ms: -1, g }); else setTimeout(w, 10); }; w(); }));
    check(back.ms > 0 && back.g.lastBack <= 1.5 && back.g.removed === 1 && back.g.releases === 1 && !back.g.origMoved, `release: it eases back to rest and is removed after ${back.g.lastBack} s of headset time (at most 1.5 s; ${back.frames} stand-in frames, ${(back.ms / 1000).toFixed(2)} s wall clock at SwiftShader's frame rate)`);
    await frames(3);
    const m2 = await mem();
    check(back.g.inScene === 0 && m2.g === m0.g && m2.t === m0.t, `after release nothing is left: ${back.g.inScene} copies in the scene; geometries ${m0.g} → ${m2.g}, textures ${m0.t} → ${m2.t}`);
    // e2. a teleport away with a copy in the hand: the copy is put back at once, during the teleport's dip, rather than
    // flying home across the room after it
    await aimAt(target.rc); await frames(2);
    await page.evaluate(() => window.__fx.press("squeezestart")); await page.waitForTimeout(400); await frames(6);
    const tp = (await page.evaluate(() => window.__MU.xrMove())).teleports;
    await page.evaluate(() => { const k = window.__fx.ctrl; k.yaw = Math.PI; k.pitch = -0.35; window.__fx.press("selectstart"); });
    await page.waitForFunction(() => window.__MU.xrMove().aiming, null, { timeout: 20000 }); await frames(2);
    const aimOk = (await page.evaluate(() => window.__MU.xrMove())).valid;
    await page.evaluate(() => window.__fx.press("selectend"));
    await page.waitForFunction((n) => window.__MU.xrMove().teleports === n + 1 && window.__MU.xrMove().fade === 0, tp, { timeout: 20000 }).catch(() => {});
    g = await G();
    const away = await page.evaluate((c) => { const s = window.__MU.state(); return Math.hypot(s.x - c[0], s.z - c[2]); }, target.rc);
    check(aimOk && g.nodes === 0 && g.putBack === 1 && !g.held, `teleporting ${away.toFixed(1)} m from it with the copy in the hand: put back at once in the dip (${g.nodes} left, put back ${g.putBack})`);
    await page.evaluate(() => window.__fx.press("squeezeend")); await frames(2);
    await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [spot]); await frames(4);
    await page.evaluate(() => { const k = window.__fx.ctrl; k.x = 0.2; k.y = 1.3; k.z = -0.3; });
    // f. a grip while the reading is open: the relic is still held, and the reading stays open; a grip on the plaque lifts nothing
    await aimAt(target.rc); await frames(2);
    await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(3);
    const rd = await page.evaluate(() => window.__MU.xrRead());
    await page.evaluate(() => window.__fx.press("squeezestart")); await frames(3);
    g = await G();
    check(rd.open && (await page.evaluate(() => window.__MU.xrRead().open)) && g.held && g.id === target.id, `with its reading open, a grip on the relic lifts its copy and the reading stays open (${rd.title})`);
    await page.evaluate(() => window.__fx.press("squeezeend")); await page.waitForFunction(() => window.__MU.xrGrab().nodes === 0, null, { timeout: 20000 });
    await aimAt(rd.pos); await frames(3);
    const ref0 = (await G()).refused;
    await page.evaluate(() => window.__fx.press("squeezestart")); await frames(3);
    g = await G();
    check(!g.held && g.nodes === 0 && g.refused === ref0 + 1 && (await page.evaluate(() => window.__MU.xrRead().open)), "a grip with the ray on the open reading plaque lifts nothing (the plaque is the trigger's)");
    await page.evaluate(() => window.__fx.press("squeezeend")); await frames(2);
    // g. a veiled pending element outside Egypt cannot be held
    const veil = heldL.find((e) => e.type !== "statue") || heldL[0];
    const vs = await page.evaluate((c) => { for (const r of [2.2, 1.9, 2.6, 3.0]) for (let k = 0; k < 32; k++) { const a = k * Math.PI / 16, x = c[0] + Math.sin(a) * r, z = c[2] + Math.cos(a) * r, ex = c[0] + Math.sin(a) * 1.0, ez = c[2] + Math.cos(a) * 1.0;
      if (window.__MU.xrCanStand(x, z, x, z) && window.__MU.xrClear(x, z, ex, ez)) return { x, z, yaw: Math.atan2(-(c[0] - x), -(c[2] - z)) }; } return null; }, veil.c);
    if (vs) {
      await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [vs]); await frames(4);
      await aimAt(veil.c); await frames(3);
      const hov = (await page.evaluate(() => window.__MU.xrRead())).hover;
      await page.evaluate(() => window.__fx.press("squeezestart")); await frames(3);
      g = await G();
      check(hov === (veil.id || veil.type) && !g.held && g.nodes === 0, `pointing at the veiled ${veil.type}:${veil.id} in ${veil.room || veil.zone} (the ray meets it: ${hov}) and gripping lifts nothing`);
      await page.evaluate(() => window.__fx.press("squeezeend")); await frames(2);
    } else check(false, `test setup: a clear spot by the veiled ${veil.type}:${veil.id}`);
    // h. outside the pilot rooms: a relic in a built room outside the pilot cannot be held
    const other = await page.evaluate(() => { const L = window.__MU.exhibits().filter((e) => e.type === "vault"); const ids = new Set(window.__MU.xrGrabbable().map((e) => e.id)); return L.filter((e) => !ids.has(e.id)); });
    const o4 = other[0];
    const os = o4 && await page.evaluate((c) => { for (const r of [2.0, 1.8, 2.4]) for (let k = 0; k < 32; k++) { const a = k * Math.PI / 16, x = c[0] + Math.sin(a) * r, z = c[1] + Math.cos(a) * r, ex = c[0] + Math.sin(a) * 1.0, ez = c[1] + Math.cos(a) * 1.0;
      if (window.__MU.xrCanStand(x, z, x, z) && window.__MU.xrClear(x, z, ex, ez)) return { x, z, yaw: Math.atan2(-(c[0] - x), -(c[1] - z)) }; } return null; }, [o4.x, o4.z]);
    if (os) {
      await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [os]); await frames(4);
      await aimAt([o4.x, 1.3, o4.z]); await frames(2);
      await page.evaluate(() => window.__fx.press("squeezestart")); await frames(3);
      g = await G();
      check(!g.held && g.nodes === 0, `outside the pilot rooms: gripping at the ${o4.id} case (${await page.evaluate(() => window.__MU.state().room)}) lifts nothing`);
      await page.evaluate(() => window.__fx.press("squeezeend")); await frames(2);
    } else check(false, "test setup: a clear spot by a relic outside the pilot rooms");
    // h2. walking far away with a copy in the hand (no teleport dip, as stick walking does): when Egypt's wing is taken
    // down, the copy goes first, before the wing frees the buffers it shares, so nothing is drawn from freed buffers
    {
      await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [spot]); await frames(4);
      await page.evaluate(() => { const k = window.__fx.ctrl; k.x = 0.2; k.y = 1.3; k.z = -0.3; }); await aimAt(target.rc); await frames(2);
      await page.evaluate(() => window.__fx.press("squeezestart")); await frames(3);
      const g0 = await G();
      // the standable spot farthest from the relic, on a 10 m grid
      const far = await page.evaluate((c) => { let best = null, bd = 0;
        for (let x = -400; x <= 400; x += 10) for (let z = -400; z <= 400; z += 10) { const d = Math.hypot(x - c[0], z - c[2]); if (d > bd && window.__MU.xrCanStand(x, z, x, z)) { bd = d; best = { x, z, d }; } }
        return best; }, target.rc);
      if (g0.held && g0.nodes === 1 && far && far.d > 60) {
        await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, 0), [far]);
        const gone = await page.waitForFunction(() => !window.__MU.state().built.includes("02-bronze-age"), null, { timeout: 30000 }).then(() => true, () => false);
        await frames(3);
        g = await G();
        check(gone && g.nodes === 0 && g.inScene === 0 && !g.held && g.withRoom === 1, `walking ${far.d.toFixed(0)} m away with a copy in the hand: Egypt's wing is taken down and the copy goes with it first (${g.nodes} left, put away with its room ${g.withRoom})`);
        await page.evaluate(() => window.__fx.press("squeezeend")); await frames(2);
      } else check(false, `test setup: a copy in the hand (${g0.nodes}) and a spot over 60 m away (${far ? far.d.toFixed(0) : "none"})`);
      // back to the spot: the wing and its cases are built again before the next step
      await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [spot]);
      await page.waitForFunction((id) => window.__MU.xrGrabbable().some((e) => e.id === id && e.grab), target.id, { timeout: 120000 }).catch(() => {});
      await frames(4);
    }
    // i. leaving VR with a copy in the hand puts it away
    await page.evaluate(([s]) => window.__MU.xrPlace(s.x, s.z, s.yaw), [spot]); await frames(4);
    await page.evaluate(() => { const k = window.__fx.ctrl; k.x = 0.2; k.y = 1.3; k.z = -0.3; }); await aimAt(target.rc); await frames(2);
    await page.evaluate(() => window.__fx.press("squeezestart")); await frames(3);
    const was = (await G()).nodes;
    await page.evaluate(() => window.__MU.xrExit()); await page.waitForFunction(() => !window.__MU.xr().presenting, null, { timeout: 15000 }); await page.waitForTimeout(300);
    g = await G();
    check(was === 1 && g.nodes === 0 && g.inScene === 0 && !g.held, `leaving VR while holding one (${was} in the hand) puts it away: ${g.nodes} left in the scene`);
    check(await drawsFlat(page), "flat render loop draws after the grab checks");
    check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.join(" | ") : ""}`);
    await ctx.close();
  }

  await b.close(); srv.close();
  console.log(fails.length ? `\n${fails.length} check(s) failed` : "\nall XR entry checks passed");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); srv.close(); process.exit(1); });
