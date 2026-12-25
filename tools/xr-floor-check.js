#!/usr/bin/env node
// Checks xr-move.js's floors that slope and stack (D-C (a), VR-STATUS Next 3) without a browser: the module is loaded in
// Node with the site's own vendored three.js and driven through a stand-in renderer.xr, controllers and gamepads.
//   node tools/xr-floor-check.js        → prints one line per check, exits 1 on any FAIL
// What it proves: (1) with floorAt the arc lands where the ballistic path first meets a floor, on the upper of two stacked
// floors when it passes over and the lower when it passes under, and the rig follows the floor's height; (2) stick walking
// climbs a 26° slope and stops at a step higher than MOVE.STEP; (3) with floorAt = () => 0 the new solver lands within
// 1 cm of the flat-floor code (no clamp in play), and with no floorAt the rig's height never changes (the museum's case);
// (4) an upper floor is solid from below: an arc rising into it from under it has nowhere to land.
// It says nothing about a headset's frame time or comfort; xr-entry-check.js covers the museum's own VR path.
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), url = require("url");

const ROOT = path.resolve(__dirname, "..");
const THREE_URL = url.pathToFileURL(path.join(ROOT, "docs/assets/vendor/three/three.module.min.js")).href;

// a canvas that accepts every 2D call (xr-move.js draws its NO WAY sign and vignette on canvases)
const ctx2d = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (k === "createRadialGradient" || k === "createLinearGradient" ? () => ({ addColorStop() {} }) : () => {})), set: (t, k, v) => { t[k] = v; return true; } });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx2d, style: {} }), createElementNS: () => ({ style: {} }) };

let fails = 0;
function check(name, ok, info) { console.log(`${ok ? "ok  " : "FAIL"} ${name}${info ? "  " + info : ""}`); if (!ok) fails++; }

async function load() {
  const src = fs.readFileSync(path.join(ROOT, "docs/museum/xr-move.js"), "utf8").replace(/from "three"/g, `from ${JSON.stringify(THREE_URL)}`);
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "xrfloor-")), "xr-move.mjs");
  fs.writeFileSync(tmp, src);
  const THREE = await import(THREE_URL);
  const mod = await import(url.pathToFileURL(tmp).href);
  return { THREE, ...mod };
}

// one stand-in session: a scene, a rig with a head camera, two controllers (right, then left) connected
function rigUp(THREE, createXRMove, opts) {
  const scene = new THREE.Scene(), rig = new THREE.Group(), camera = new THREE.PerspectiveCamera();
  scene.add(rig); rig.add(camera); camera.position.set(0, 1.6, 0);
  const ctrls = [new THREE.Group(), new THREE.Group()], grips = [new THREE.Group(), new THREE.Group()];
  const renderer = { xr: { getController: (i) => ctrls[i], getControllerGrip: (i) => grips[i] } };
  const sources = [{ handedness: "right", gamepad: { axes: [0, 0, 0, 0] } }, { handedness: "left", gamepad: { axes: [0, 0, 0, 0] } }];
  const mv = createXRMove(Object.assign({ renderer, camera, rig, canStand: () => true }, opts));
  ctrls.forEach((c, i) => c.dispatchEvent({ type: "connected", data: sources[i] }));
  scene.updateMatrixWorld(true);
  mv.attach();
  // aim the right hand: held at (0.2, 1.3, -0.2) in the rig, facing yaw (0 = -Z), pitch (down is negative)
  function aimAt(yaw, pitch) { const c = ctrls[0]; c.position.set(0.2, 1.3, -0.2); c.rotation.set(pitch, yaw, 0, "YXZ"); scene.updateMatrixWorld(true); }
  function frames(n, dt = 1 / 72) { for (let i = 0; i < n; i++) { mv.update(dt); scene.updateMatrixWorld(true); } }
  function teleport(yaw, pitch) {
    aimAt(yaw, pitch); ctrls[0].dispatchEvent({ type: "selectstart" });
    frames(20);                                  // > HOLD: the arc shows and follows the hand
    const d = Object.assign({}, mv.debug);
    ctrls[0].dispatchEvent({ type: "selectend" });
    frames(30);                                  // the dip, the move at its darkest, the fade back
    return d;
  }
  function head() { const v = new THREE.Vector3(); camera.getWorldPosition(v); return v; }
  return { mv, rig, camera, scene, sources, aimAt, frames, teleport, head };
}

(async () => {
  const { THREE, createXRMove, MOVE } = await load();

  // (3a) the museum's case: no floorAt. Teleports and walking never change the rig's height.
  {
    const s = rigUp(THREE, createXRMove, { floorY: 0 });
    const d = s.teleport(0, -0.5);
    check("flat: arc lands on the floor", d.valid && d.marker && d.markerY === undefined, `marker ${JSON.stringify(d.marker)}`);
    check("flat: teleport keeps rig height", s.rig.position.y === 0 && s.mv.debug.teleports === 1, `rig.y ${s.rig.position.y}`);
    s.mv.setWalk(true); s.sources[1].gamepad.axes = [0, 0, 0, -1]; s.frames(144);
    check("flat: walking keeps rig height", s.rig.position.y === 0 && s.mv.debug.walked > 1, `walked ${s.mv.debug.walked.toFixed(2)} m`);
  }

  // (3b) the new solver on one flat floor agrees with the flat-floor code (aims inside RANGE, no clamp)
  {
    let worst = 0, n = 0;
    for (const pitch of [-1.1, -0.8, -0.6, -0.45, -0.35]) for (const yaw of [-0.8, 0, 0.6]) {
      const a = rigUp(THREE, createXRMove, { floorY: 0 }), b = rigUp(THREE, createXRMove, { floorY: 0, floorAt: () => 0 });
      const ra = a.teleport(yaw, pitch), rb = b.teleport(yaw, pitch);
      if (ra.arcLand == null || ra.arcLand >= MOVE.RANGE - 1e-3) continue;   // clamped: the two codes may differ by design
      const e = Math.hypot(ra.marker[0] - rb.marker[0], ra.marker[1] - rb.marker[1]); worst = Math.max(worst, e); n++;
    }
    check("floorAt=0 matches the flat code within 1 cm", n >= 8 && worst < 0.01, `${n} aims, worst ${(worst * 1000).toFixed(2)} mm`);
  }

  // (1) a raised platform: floor 0, and a 1.5 m platform from z = -3 to -6 (the hand faces -Z)
  {
    const floorAt = (x, z, y) => { const top = z <= -3 && z >= -6 ? 1.5 : 0; return top <= y ? top : (0 <= y ? 0 : null); };
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    // an upward aim whose arc would come down ~6.5 m off on a flat floor: it comes down onto the platform's top first
    const d = s.teleport(0, 0.5);
    check("platform: arc lands on top of it", d.valid && Math.abs(d.markerY - 1.5) < 1e-6 && d.marker[1] <= -3 && d.marker[1] >= -6, `marker ${JSON.stringify(d.marker)} y ${d.markerY}`);
    check("platform: rig raised by its height", Math.abs(s.rig.position.y - 1.5) < 1e-6 && Math.abs(s.mv.floor - 1.5) < 1e-6, `rig.y ${s.rig.position.y.toFixed(3)}`);
    // from the top, aim back down past its near edge: turn round (yaw π) and aim low
    const d2 = s.teleport(Math.PI, -0.7);
    check("platform: back down to the floor", d2.valid && Math.abs(d2.markerY) < 1e-6 && Math.abs(s.rig.position.y) < 1e-6, `marker ${JSON.stringify(d2.marker)} y ${d2.markerY} rig.y ${s.rig.position.y.toFixed(3)}`);
  }

  // (1) stacked floors: a bridge at 2.4 m over the floor, z from -2 to -4. From the floor, the arc passes under it
  {
    const floorAt = (x, z, y) => { if (z <= -2 && z >= -4 && y >= 2.4) return 2.4; return y >= 0 ? 0 : null; };
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    const d = s.teleport(0, -0.45);
    check("stacked: from below, lands on the lower floor", d.valid && Math.abs(d.markerY) < 1e-6, `marker ${JSON.stringify(d.marker)} y ${d.markerY}`);
    // standing on the bridge: put the rig there, then a low aim lands on the bridge, a far one on the floor beyond it
    s.rig.position.set(0, 2.4, -2.2); s.scene.updateMatrixWorld(true); s.mv.detach(); s.mv.attach();
    check("stacked: attach finds the bridge under the head", Math.abs(s.mv.floor - 2.4) < 1e-6, `floor ${s.mv.floor}`);
    const d1 = s.teleport(0, -1.2);
    check("stacked: from the bridge, a steep aim stays on it", d1.valid && Math.abs(d1.markerY - 2.4) < 1e-6, `marker ${JSON.stringify(d1.marker)} y ${d1.markerY}`);
    const d2 = s.teleport(0, -0.3);
    check("stacked: a far aim lands on the floor beyond", d2.valid && Math.abs(d2.markerY) < 1e-6 && Math.abs(s.rig.position.y) < 1e-6, `marker ${JSON.stringify(d2.marker)} y ${d2.markerY}`);
  }

  // (2) walking: a 26° slope rising toward -Z from z = -1, then a 0.6 m step at z = -6
  {
    const tan = Math.tan(26 * Math.PI / 180);
    const ground = (z) => (z > -1 ? 0 : (Math.min(-z, 5) - 1) * tan) + (z <= -6 ? 0.6 : 0);
    const floorAt = (x, z, y) => { const g = ground(z); return g <= y ? g : null; };
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    s.mv.setWalk(true); s.sources[1].gamepad.axes = [0, 0, 0, -1];
    let worst = 0;
    for (let i = 0; i < 72 * 6; i++) { s.frames(1); const h = s.head(); worst = Math.max(worst, Math.abs(s.rig.position.y - ground(h.z))); }
    const h = s.head();
    check("walk: climbs the slope with the floor under the head", worst < 1e-6 && s.rig.position.y > 1.5, `rig.y ${s.rig.position.y.toFixed(3)}, worst ${worst.toExponential(1)}`);
    check("walk: stops at the 0.6 m step", h.z > -6 && h.z < -5.9 && s.mv.debug.blocked > 0 && s.mv.debug.speed === 0, `head z ${h.z.toFixed(3)}, blocked ${s.mv.debug.blocked}`);
    check("walk: vignette on for the glide", s.mv.debug.vignettePeak >= MOVE.VIG - 1e-6, `peak ${s.mv.debug.vignettePeak}`);
    // walking back down the slope follows it down
    s.sources[1].gamepad.axes = [0, 0, 0, 1]; s.frames(72 * 6);
    check("walk: back down to the floor", Math.abs(s.rig.position.y) < 1e-6 && s.head().z > -1, `rig.y ${s.rig.position.y.toFixed(3)}, head z ${s.head().z.toFixed(2)}`);
  }

  // nowhere to land: no floor at all past z = -1 (a pit). The arc there is NO WAY and a release cancels.
  {
    const floorAt = (x, z, y) => (z > -1 && y >= 0 ? 0 : null);
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    const d = s.teleport(0, -0.4);
    check("pit: no landing, release cancels", !d.valid && s.mv.debug.teleports === 0 && s.mv.debug.cancelled === 1, `valid ${d.valid}, cancelled ${s.mv.debug.cancelled}`);
  }

  // the review of PR #254, Finding 1: with nowhere to land, NO WAY shows on the visitor's own floor within RANGE (as on the
  // flat floor), not tens of metres down in the pit
  {
    const floorAt = (x, z, y) => (z < -1 && z > -12 ? null : (y >= 0 ? 0 : null));
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    const d = s.teleport(0, -0.5), h = s.head(), r = Math.hypot(d.marker[0] - h.x, d.marker[1] - h.z);
    check("pit: NO WAY on the visitor's floor, within RANGE", !d.valid && d.markerY === 0 && r <= MOVE.RANGE + 1e-6, `marker ${JSON.stringify(d.marker)} y ${d.markerY}, ${r.toFixed(2)} m off`);
  }

  // the review of PR #254, Finding 2: a dip whose callback moves the rig (a hand-over) leaves the visitor on the floor now
  // under the head, so walking and the next teleport start from it
  {
    const floorAt = (x, z, y) => { const top = z <= -3 && z >= -6 ? 1.5 : 0; return top <= y ? top : (0 <= y ? 0 : null); };
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    s.teleport(0, 0.5);                                        // up onto the platform
    s.mv.dip(() => { s.rig.position.set(0, 0, 10); s.scene.updateMatrixWorld(true); }); s.frames(40);
    check("dip callback: floor taken from under the head", Math.abs(s.mv.floor) < 1e-9, `floor ${s.mv.floor}`);
    s.mv.setWalk(true); s.sources[1].gamepad.axes = [0, 0, 0, -1]; s.frames(72);
    check("dip callback: walking goes on, rig height kept", s.mv.debug.walked > 0.5 && Math.abs(s.rig.position.y) < 1e-9, `walked ${s.mv.debug.walked.toFixed(2)} m, rig.y ${s.rig.position.y}`);
    s.mv.setWalk(false); s.sources[1].gamepad.axes = [0, 0, 0, 0];
    s.teleport(0, -0.6);
    check("dip callback: next teleport keeps the floor's height", Math.abs(s.rig.position.y) < 1e-9, `rig.y ${s.rig.position.y}`);
  }

  // the review of PR #254 at 88c5a6bb, Finding 3: an upper floor is solid from below. Standing under one (its top 2.2 m, over
  // z = -1 … -8), an upward aim that rises into it has nowhere to land (it had landed on top, through the floor); a lower aim
  // still lands on the floor under it; from beside it, an upward aim passes over its edge and lands on top
  {
    const floorAt = (x, z, y) => { if (z <= -1 && z >= -8 && y >= 2.2) return 2.2; return y >= 0 ? 0 : null; };
    const s = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    const d = s.teleport(0, 0.8), h = s.head(), r = Math.hypot(d.marker[0] - h.x, d.marker[1] - h.z);
    check("under a floor: an upward aim into it has nowhere to land", !d.valid && d.markerY === 0 && r <= MOVE.RANGE + 1e-6 && s.mv.debug.teleports === 0 && s.rig.position.y === 0, `valid ${d.valid}, marker ${JSON.stringify(d.marker)} y ${d.markerY}, rig.y ${s.rig.position.y}`);
    const d2 = s.teleport(0, 0.2);
    check("under a floor: a lower aim lands on the floor under it", d2.valid && Math.abs(d2.markerY) < 1e-6 && Math.abs(s.rig.position.y) < 1e-9, `marker ${JSON.stringify(d2.marker)} y ${d2.markerY}`);
    const b = rigUp(THREE, createXRMove, { floorY: 0, floorAt });
    b.rig.position.set(0, 0, 2.5); b.scene.updateMatrixWorld(true); b.mv.detach(); b.mv.attach();
    const d3 = b.teleport(0, 0.9);
    check("beside a floor: an upward aim passes over its edge and lands on top", d3.valid && Math.abs(d3.markerY - 2.2) < 1e-6 && Math.abs(b.rig.position.y - 2.2) < 1e-6, `marker ${JSON.stringify(d3.marker)} y ${d3.markerY}, rig.y ${b.rig.position.y.toFixed(3)}`);
  }

  console.log(fails ? `${fails} FAIL` : "all pass");
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
