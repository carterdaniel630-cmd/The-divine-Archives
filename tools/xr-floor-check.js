// usage: node tools/xr-floor-check.js [docs]   (needs Playwright; headless; not a verify-*.js, so the facts workflow,
// which has no browser, does not run it)
// Checks xr-move.js's floor-height function (VR-STATUS D-C (a)): teleport and stick walking on floors that slope and
// stack, as the Great Pyramid's do, with the museum's flat floor unchanged. It drives the real module with stand-in
// controllers in a bare three.js scene (no headset, no museum), on a test world shaped like the problem, not the site:
//   - a flat lower floor (y 0), z 0..10;
//   - an ascending passage z 10..30 rising at 26° (the up ramp), and a descending passage under it over the same ground,
//     falling at 26° (the down ramp): two floors at one (x, z);
//   - a pit beside the lower floor, x 1..4, floor at y -2 (a ledge: walking off it is refused, a teleport down is not);
//   - a balcony over the lower floor, z 2..8 at y 1.8 (just above the hand), so an arc rises up through it from beneath.
// floorAt follows the Pilgrimage engine's regionAt: the floor within 0.5 m of the feet, nearest first.
// Checks:
//  1. no floorAt (the museum): teleports and walks never change the rig's height; landings are the closed-form arc's;
//  2. floorAt flat at 0 lands where the museum's arc lands (within 0.15 m: the flown arc and the closed form);
//  3. a teleport from the lower floor onto the up ramp lands on the ramp's surface, and the rig keeps its offset;
//  4. on the up ramp over the down ramp, an aim ahead lands on the up ramp, never the one below;
//  5. stick walking up the up ramp follows its surface every frame, smoothly; on the down ramp it follows that one;
//  4b. an arc rising up through the balcony from beneath does not land there; it lands where it comes down onto it;
//  6. walking off the ledge is refused (the floor stays, the walk is blocked); a teleport down into the pit lands at -2;
//  7. an aim at no floor at all is NO WAY; an aim beyond RANGE (down the descending passage, aimed up) lands on the floor
//     below the 8 m crossing: the down ramp, not the up ramp over it, which the rising arc passed up through.
const path = require("path"), http = require("http"), fs = require("fs");
const { chromium } = require("playwright");
const DOCS = path.resolve(process.argv[2] || "docs");
const PORT = 8817;

const PAGE = `<!doctype html><html><head><meta charset="utf-8">
<script type="importmap">{ "imports": { "three": "/assets/vendor/three/three.module.min.js" } }</script></head><body>
<script type="module">
import * as THREE from "three";
import { createXRMove, MOVE } from "/museum/xr-move.js";
const T = Math.tan(26 * Math.PI / 180);
const R = [
  { x0: -1, x1: 1, z0: 0, z1: 10, f: () => 0 },
  { x0: -1, x1: 1, z0: 10, z1: 30, f: (x, z) => (z - 10) * T },       // up ramp
  { x0: -1, x1: 1, z0: 10, z1: 30, f: (x, z) => -(z - 10) * T },      // down ramp, under it
  { x0: 1, x1: 4, z0: 0, z1: 10, f: () => -2 },                      // the pit
  { x0: -1, x1: 1, z0: 2, z1: 8, f: () => 1.8 }                      // a balcony over the lower floor
];
const floorAt = (x, z, foot) => {
  let best = null, bd = 1e9;
  for (const r of R) { if (x < r.x0 || x > r.x1 || z < r.z0 || z > r.z1) continue; const y = r.f(x, z), d = Math.abs(y - foot); if (d < 0.5 && d < bd) { bd = d; best = y; } }
  return best;
};
const anyFloor = (x, z) => R.some((r) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1);
function make(withFloor, flat) {
  const scene = new THREE.Scene(), rig = new THREE.Group(); scene.add(rig);
  rig.rotation.y = Math.PI;                       // face +z
  const camera = new THREE.PerspectiveCamera(); camera.position.y = 1.6; rig.add(camera);
  const ctrls = [0, 1].map(() => new THREE.Group()), grips = [0, 1].map(() => new THREE.Group());
  const renderer = { xr: { getController: (i) => ctrls[i], getControllerGrip: (i) => grips[i] } };
  const canStand = withFloor ? (x, z) => anyFloor(x, z) || flat : (x, z) => true;
  const m = createXRMove({ renderer, camera, rig, floorY: 0, canStand, floorAt: withFloor ? (flat ? () => 0 : floorAt) : undefined });
  const pads = [{ handedness: "left", gamepad: { axes: [0, 0, 0, 0] } }, { handedness: "right", gamepad: { axes: [0, 0, 0, 0] } }];
  ctrls.forEach((c, i) => c.dispatchEvent({ type: "connected", data: pads[i] }));
  m.attach();
  const step = (s) => { for (let t = 0; t < s; t += 1 / 72) { m.update(1 / 72); scene.updateMatrixWorld(true); } };
  // put the head at (x, foot + 1.6, z) on a floor at foot
  const put = (x, z, foot, off = 0) => { rig.position.set(x, foot + off, z); m.setFloor(foot); scene.updateMatrixWorld(true); };
  // aim with the right hand from 0.3 m below the eye, pitched down by deg (negative: up), then release
  const aim = (deg, yawDeg = 0) => {
    const c = ctrls[1]; c.position.set(0.2, 1.3, 0); c.rotation.set(-deg * Math.PI / 180, yawDeg * Math.PI / 180, 0, "YXZ");
    scene.updateMatrixWorld(true);
    c.dispatchEvent({ type: "selectstart" }); step(0.35);
    const d = Object.assign({}, m.debug, { mk: m.debug.marker });
    c.dispatchEvent({ type: "selectend" }); step(0.3);
    return d;
  };
  const head = () => { const v = new THREE.Vector3(); camera.getWorldPosition(v); return v; };
  return { m, rig, step, put, aim, head, pads, scene };
}
const out = { checks: [] };
const ok = (name, pass, info) => out.checks.push({ name, pass: !!pass, info });
try {
  // 1. the museum: no floorAt
  {
    const w = make(false); w.put(0, 2, 0);
    const before = w.rig.position.y;
    const a = w.aim(30); const h1 = w.head();
    w.m.setWalk(true); w.pads[0].gamepad.axes[3] = -1; w.step(2); w.pads[0].gamepad.axes[3] = 0; w.step(1);
    ok("museum: rig height never changes (teleport and walk)", w.rig.position.y === before && w.m.debug.rises === 0 && w.m.debug.teleports === 1, { y: w.rig.position.y, rises: w.m.debug.rises, walked: w.m.debug.walked });
    // the closed form, worked out here: hand at 1.3 m, pitched 30° down, launch 7 m/s, g 9.8
    const vy = -Math.sin(Math.PI / 6) * 7, tt = (vy + Math.sqrt(vy * vy + 2 * 9.8 * 1.3)) / 9.8, reach = Math.cos(Math.PI / 6) * 7 * tt;
    ok("museum: landing is the closed-form arc's", Math.abs(a.mk[1] - (2 + reach)) < 1e-3 && Math.abs(h1.z - (2 + reach)) < 1e-3, { marker: a.mk, expect: 2 + reach, head: [h1.x, h1.z] });
    globalThis.__mus = a.mk;
  }
  // 2. floorAt flat at 0: the flown arc lands where the closed form does
  {
    const w = make(true, true); w.put(0, 2, 0);
    for (const deg of [10, 30, 55]) {
      const ref = make(false); ref.put(0, 2, 0); const r = ref.aim(deg);
      const a = w.aim(deg); w.put(0, 2, 0);
      ok("flat floorAt " + deg + "°: lands with the closed form (±0.15 m)", a.valid && Math.hypot(a.mk[0] - r.mk[0], a.mk[1] - r.mk[1]) < 0.15 && w.rig.position.y === 0, { flown: a.mk, closed: r.mk });
    }
  }
  // 3. teleport from the lower floor onto the up ramp, seated offset kept
  {
    const w = make(true); w.put(0, 6, 0, 0.4);
    const a = w.aim(-5); const h = w.head();
    const want = (h.z - 10) * T;
    ok("teleport onto the up ramp lands on its surface; rig offset kept", a.valid && h.z > 10.1 && Math.abs(w.m.floor - want) < 0.01 && Math.abs(w.rig.position.y - w.m.floor - 0.4) < 1e-9, { z: h.z, floor: w.m.floor, want, rigY: w.rig.position.y });
  }
  // 4. on the up ramp over the down ramp: an aim ahead lands on the up ramp
  {
    const w = make(true); const z0 = 18; w.put(0, z0, (z0 - 10) * T);
    const a = w.aim(20); const h = w.head();
    ok("stacked: aim ahead from the up ramp lands on the up ramp", a.valid && h.z > z0 + 1 && Math.abs(w.m.floor - (h.z - 10) * T) < 0.01, { z: h.z, floor: w.m.floor, up: (h.z - 10) * T, down: -(h.z - 10) * T });
    const w2 = make(true); w2.put(0, z0, -(z0 - 10) * T);
    const a2 = w2.aim(25); const h2 = w2.head();
    ok("stacked: aim ahead from the down ramp lands on the down ramp", a2.valid && h2.z > z0 + 1 && Math.abs(w2.m.floor - -(h2.z - 10) * T) < 0.01, { z: h2.z, floor: w2.m.floor });
  }
  // 4b. rising through the balcony from beneath
  {
    const w = make(true); w.put(0, 1, 0);
    const a = w.aim(-30); const h = w.head();
    ok("an arc rising through a floor from beneath lands only where it comes down onto it", a.valid && h.z > 3.5 && w.m.floor === 1.8, { z: h.z, floor: w.m.floor });
  }
  // 5. stick walking up the up ramp, and down the down ramp
  for (const [name, sgn] of [["up", 1], ["down", -1]]) {
    const w = make(true); w.put(0, 9, 0); w.m.setWalk(true);
    // start on the lower floor and walk into the passage: from z 9 the ramps begin at 10; to follow the down ramp the
    // visitor must already be on it, so the down walk starts on it
    if (sgn < 0) w.put(0, 11, -1 * T);
    w.pads[0].gamepad.axes[3] = -1;
    let worst = 0, jump = 0, prev = w.m.floor, n = 0;
    for (let t = 0; t < 5; t += 1 / 72) {
      w.m.update(1 / 72); w.scene.updateMatrixWorld(true);
      const h = w.head(), want = h.z <= 10 ? 0 : sgn * (h.z - 10) * T;
      worst = Math.max(worst, Math.abs(w.m.floor - want)); jump = Math.max(jump, Math.abs(w.m.floor - prev)); prev = w.m.floor; n++;
    }
    const h = w.head();
    ok("walking the " + name + " ramp follows its surface every frame", h.z > 15 && worst < 1e-6 && jump < 2.0 / 72 * T + 1e-6 && Math.abs(w.rig.position.y - w.m.floor) < 1e-9, { z: h.z, worst, jump, frames: n });
  }
  // 6. the ledge: walking off is refused; teleporting down is not
  {
    const w = make(true); w.put(0.5, 5, 0); w.m.setWalk(true);
    w.rig.rotation.y = -Math.PI / 2; w.scene.updateMatrixWorld(true);     // face +x
    w.pads[0].gamepad.axes[3] = -1; w.step(3); w.pads[0].gamepad.axes[3] = 0; w.step(0.5);
    const h = w.head();
    ok("walking off the ledge is refused", h.x <= 1 + 1e-6 && h.x > 0.9 && w.m.floor === 0 && w.m.debug.blocked > 0, { x: h.x, floor: w.m.floor, blocked: w.m.debug.blocked });
    const a = w.aim(45); const h2 = w.head();
    ok("a teleport down into the pit lands at -2", a.valid && h2.x > 1 && w.m.floor === -2 && Math.abs(w.rig.position.y - -2) < 1e-9, { x: h2.x, floor: w.m.floor });
  }
  // 7. no floor at all; and beyond RANGE
  {
    const w = make(true); w.put(0.5, 5, 0);
    const a = w.aim(25, -90);                                          // to the -x side: no floor there
    ok("an aim at no floor is NO WAY, and nothing moves", !a.valid && w.m.debug.teleports === 0 && w.head().z === 5, { valid: a.valid, marker: a.mk });
    // an upward aim on a flat floor lands with the closed form too (at 7 m/s the arc cannot reach 8 m on the flat)
    const w2 = make(true, true); w2.put(0, 2, 0); const ref = make(false); ref.put(0, 2, 0);
    const a2 = w2.aim(-25), r2 = ref.aim(-25);
    ok("flat floorAt -25° (upward): lands with the closed form (±0.15 m)", a2.valid && Math.hypot(a2.mk[0] - r2.mk[0], a2.mk[1] - r2.mk[1]) < 0.15 && w2.m.floor === 0, { flown: a2.mk, closed: r2.mk });
    // beyond RANGE in the stacked passage, from the down ramp aiming up: the drop finds the floor BELOW the crossing (the
    // down ramp), never the up ramp above it; and the arc rising through the up ramp from beneath does not land on it
    const w3 = make(true); w3.put(0, 12, -2 * T);
    const a3 = w3.aim(-30); const h3 = w3.head();
    ok("stacked, beyond RANGE from the down ramp: lands 8 m out on the down ramp", a3.valid && Math.abs(Math.hypot(h3.x, h3.z - 12) - MOVE.RANGE) < 0.35 && Math.abs(w3.m.floor - -(h3.z - 10) * T) < 0.01, { z: h3.z, floor: w3.m.floor, down: -(h3.z - 10) * T, up: (h3.z - 10) * T });
  }
} catch (e) { out.error = String(e && e.stack || e); }
window.__out = out;
</script></body></html>`;

const TYPES = { ".js": "text/javascript", ".html": "text/html", ".json": "application/json" };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  if (u === "/__floor.html") { res.writeHead(200, { "content-type": "text/html" }); return res.end(PAGE); }
  const f = path.join(DOCS, u);
  if (!f.startsWith(DOCS) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
server.listen(PORT, async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/__floor.html`);
  await page.waitForFunction(() => window.__out, null, { timeout: 60000 }).catch(() => {});
  const out = await page.evaluate(() => window.__out || null);
  await browser.close(); server.close();
  let fail = 0;
  if (!out) { console.log("FAIL no result"); fail++; }
  else {
    for (const c of out.checks) { console.log((c.pass ? "ok   " : "FAIL ") + c.name + "  " + JSON.stringify(c.info)); if (!c.pass) fail++; }
    if (out.error) { console.log("FAIL error: " + out.error); fail++; }
  }
  for (const e of errors) { console.log("FAIL script error: " + e); fail++; }
  console.log(fail ? `xr-floor-check: ${fail} FAIL` : `xr-floor-check: all ${out.checks.length} pass, 0 script errors`);
  process.exit(fail ? 1 : 0);
});
