// Moving and turning in the VR headset: teleport, snap turn, the comfort vignette (VR loop piece G2).
// Numbers are the Comfort Warden's (handoff/vr-comfort-brief.md §a–§b) as settled in handoff/vr-interaction-spec.md
// §2 and its [WARDEN] table: teleport arc max 8 m, hold 200 ms to aim, a 150–250 ms dip-to-dark on arrival, no
// vignette on teleport; snap turn 30°, cooldown 250 ms, with the vignette (40–60 %, onset ≤ 100 ms, clearing over
// 300–400 ms). Smooth turn is not offered. Stick walking (Carter's "a", 2026-11-21) is opt-in only: off until the
// visitor turns it on at the walking plaque (xr-walk.js, two confirmations), so a first session is the most comfortable
// one (Comfort §f.25). When on, and both controllers are held, the LEFT-hand stick walks inside the Warden's envelope (Comfort §a.4, architecture §4.2:
// top speed 2.0 m/s, speeding up 0 → 2.0 m/s over 1.0 s; slowing at 4 m/s², the most §a.4 allows, so the visitor never
// drifts on after letting go), in the direction the head faces, level (no roll or pitch, §a.5), stopped by walls as
// walking is; the vignette is on for the whole glide (§b.7: "any artificial motion"; the interaction spec's 1.2 m/s
// line is inside that). The right stick still snap-turns; teleport works as before.
// Pointing the teleport at an archway of the pilot rooms (the opening or the door sign over it) lands the visitor just
// inside it, however far it is (Carter's (b), 2026-12-05; xr-arches.js); the dip to dark is the same. Aimed at the floor
// within the ordinary 8 m, the ordinary arc applies even through a near archway; aimed at the floor farther than that, the
// archway is taken only when it lands farther than the ordinary arc would (or the arc has nowhere to land).
//
// Floors that slope and stack (D-C (a), for a Pilgrimage site hosted in the headset, VR-STATUS Next 3): an optional
// floorAt(x, z, y) gives the height of the highest floor at (x, z) at or below height y, or null where there is none.
// With it the aiming arc is followed until it first comes down onto a floor (the upper of two stacked floors when it
// passes over it, the lower when it passes under; an arc that rises into an upper floor from under it has nowhere to land),
// the marker sits on that floor, and the rig is raised or lowered by the floor's change at the dip's darkest moment; stick walking climbs and descends slopes and steps up to STEP and stops,
// as at a wall, at a higher step or a drop. Without it (the museum: one flat floor at floorY) every line below runs
// exactly as before.
//
// A second instance for a Pilgrimage site hosted in the headset (D-C (c)): the site's engine makes its own, on its own rig,
// mid-session. The controllers are shared objects (renderer.xr.getController), so attach() takes them into this instance's
// rig; `sources` gives the input sources already connected (their "connected" events have fired before it existed); an
// instance only answers the trigger while attached; dispose() removes its listeners, its rods, arc, marker and overlays.
// dip(cb, true) stays dark after cb until release(); darken() goes straight to dark and stays (an arrival still loading).
//
// Everything moves the RIG (xr.js), never the camera: the headset owns the camera's pose inside the rig.
// One hand is enough (Comfort §d.16): either controller's trigger aims and either stick turns.
import * as THREE from "three";

export const MOVE = {
  HOLD: 0.2,                 // s of trigger hold before the arc shows (a shorter press is a "select": xr-read.js, xr-height.js, xr-walk.js)
  RANGE: 8,                  // m, every posture
  SPEED: 7,                  // m/s launch speed of the aiming arc (sets how far a given hand angle reaches)
  FADE_OUT: 0.09, FADE_IN: 0.11, FADE_MAX: 0.9,   // 200 ms dip, to the museum's own dark, never a pure black frame
  SNAP: Math.PI / 6,         // 30°
  COOLDOWN: 0.25,            // s between snaps
  STICK_ON: 0.7, STICK_OFF: 0.3,
  VIG: 0.5, VIG_ON: 0.08, VIG_OFF: 0.35,           // strength 50 %, onset 80 ms, clears over 350 ms
  WALK_MAX: 2.0,             // m/s, stick walking's top speed (no run)
  WALK_UP: 2.0,              // m/s², 0 → 2.0 m/s over 1.0 s
  WALK_DOWN: 4.0,            // m/s², letting go stops within half a metre
  WALK_DEAD: 0.15,           // stick dead zone, so a resting thumb never creeps
  STEP: 0.35,                // m, floorAt only: the most a walked step may climb or drop in one go (higher is a wall)
  ARC_DT: 1 / 60,            // s, floorAt only: the aiming arc is followed in steps this long, then the crossing bisected
  ARC_T: 3                   // s, floorAt only: how long the arc is followed before it counts as having nowhere to land
};
const GOLD = new THREE.Color("#e0b252"), CRIMSON = new THREE.Color("#b3342b");

function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// renderer, scene, camera: the museum's own; rig: xr.js's rig; floorY: museum floor height;
// canStand(x, z, fromX, fromZ): may the visitor stand at (x, z), reached from (fromX, fromZ) without passing a wall?
// onMoved(): called after a teleport or a turn. onTap(ctrl): a short trigger press (under HOLD), with that hand's
// target-ray space, for whatever the hand points at (the posture plaque, xr-height.js).
// onPanel(ctrl): does that hand point at a panel it can press (the posture or walking plaque, an open reading)? A press
// that starts on one is always a press, however long the trigger is held: it never turns into a teleport arc (Carter's
// headset walk, 2026-11-22, item 2: a natural, unhurried press on the walking plaque passed HOLD and aimed instead).
// pickArch(origin, dir): while aiming, does the controller's straight ray point at an archway (xr-arches.js)? Returns where
// to land, just inside it ({ x, z, id }), or null for the ordinary arc. The archway's own reach replaces RANGE. It is not
// asked while the straight ray meets the floor within RANGE of the hand (that is an aim at the floor).
// floorAt(x, z, y): optional (see the head of this file). canStand then also gets the floor height y it would stand on.
export function createXRMove({ renderer, camera, rig, floorY = 0, floorAt = null, canStand, onMoved, onTap, onPanel, pickArch, sources = null }) {
  const dbg = { arch: null, floorReach: null, arcLand: null, archJumps: 0, fadePeak: 0, vignettePeak: 0, aiming: false, valid: false, marker: null, fade: 0, vignette: 0, snaps: 0, teleports: 0, cancelled: 0, taps: 0, controllers: 0, panelPresses: 0, walk: false, speed: 0, speedPeak: 0, accelPeak: 0, walked: 0, blocked: 0 };

  // ---- controllers: target-ray and grip spaces live in the rig, so they move with it
  let live = false;   // attached: only then does the trigger aim or press (a second instance may hold the controllers)
  const hands = [0, 1].map((i) => {
    const ctrl = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i);
    rig.add(ctrl); rig.add(grip);
    const h = { i, ctrl, grip, source: (sources && sources[i]) || null, held: null, armed: true, onPanel: false };
    h.fns = {
      // a controller taken away mid-press (the headset's system menu or browser over the session) never sends its
      // selectend: three.js drops a select event whose source is gone. The press is let go here, and a controller that
      // comes back starts unpressed; before, its old press carried on into a teleport aim that never ended, and while it
      // aimed every dip (the golden arch, a site's portals) was refused (Carter's headset walk, 2026-12-27)
      connected: (e) => { h.source = e.data; h.held = null; h.onPanel = false; dbg.controllers = hands.filter((x) => x.source).length; },
      disconnected: () => { h.source = null; if (aim === h) stopAim(false); h.held = null; h.onPanel = false; dbg.controllers = hands.filter((x) => x.source).length; },
      selectstart: () => { if (live && !aim && !fade) { h.held = 0; h.onPanel = !!(onPanel && onPanel(h.ctrl)); if (h.onPanel) dbg.panelPresses++; } },
      selectend: () => {
        if (!live) { h.held = null; h.onPanel = false; return; }
        if (aim === h) stopAim(true);
        else if (h.held != null) { dbg.taps++; if (onTap) onTap(h.ctrl); }
        h.held = null; h.onPanel = false;
      }
    };
    for (const [k, f] of Object.entries(h.fns)) ctrl.addEventListener(k, f);
    return h;
  });
  dbg.controllers = hands.filter((x) => x.source).length;
  // a plain bronze rod in each hand, so the visitor sees where their hands are (bespoke wands come with the input piece);
  // a second instance finds the first one's rod already in the grip and adds none
  const rodMat = new THREE.MeshStandardMaterial({ color: "#8a6a3a", metalness: 0.6, roughness: 0.45 });
  const rodGeo = new THREE.CylinderGeometry(0.011, 0.016, 0.13, 10); rodGeo.rotateX(-Math.PI / 2);
  const rods = [];
  hands.forEach((h) => { if (h.grip.children.some((c) => c.userData.xrRod)) return; const m = new THREE.Mesh(rodGeo, rodMat); m.userData.xrRod = true; h.grip.add(m); rods.push(m); });

  // ---- the arc (quadratic Bézier, interaction spec §2) and the landing marker: a brass ring with a facing chevron
  const N = 28, arcGeo = new THREE.BufferGeometry();
  arcGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
  const arcMat = new THREE.LineBasicMaterial({ color: GOLD.clone(), fog: false, transparent: true, opacity: 0.95 });
  const arc = new THREE.Line(arcGeo, arcMat); arc.frustumCulled = false; arc.visible = false; arc.renderOrder = 5;
  rig.parent.add(arc);
  const marker = new THREE.Group(); marker.visible = false; rig.parent.add(marker);
  const ringMat = new THREE.MeshBasicMaterial({ color: GOLD.clone(), fog: false, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.27, 40), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.012;
  const chev = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0.42), new THREE.Vector2(-0.09, 0.3), new THREE.Vector2(0.09, 0.3)])), ringMat);
  chev.rotation.x = -Math.PI / 2; chev.position.y = 0.013;
  const chevHolder = new THREE.Group(); chevHolder.add(chev);
  // not a way through: a crimson ring, a carved ✕ and the words NO WAY (colour is never the only signal, Comfort §d.17)
  const noTex = canvasTexture(512, 192, (g, w, h) => {
    g.fillStyle = "rgba(20,10,6,0.82)"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#e05a4c"; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = "#ffd7cf"; g.font = "600 104px Cinzel, Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("✕ NO WAY", w / 2, h / 2 + 6);
  });
  const no = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.28), new THREE.MeshBasicMaterial({ map: noTex, transparent: true, fog: false, depthTest: false }));
  no.renderOrder = 6; no.position.y = 0.75; no.visible = false;
  marker.add(ring, chevHolder, no);

  // ---- comfort overlays (head-locked by necessity: they ARE the view's edge; no text is ever head-locked)
  const vigTex = canvasTexture(256, 256, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, w * 0.18, w / 2, w / 2, w * 0.5);
    r.addColorStop(0, "rgba(11,7,4,0)"); r.addColorStop(0.55, "rgba(11,7,4,0.55)"); r.addColorStop(1, "rgba(11,7,4,1)");
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const vig = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: vigTex, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  vig.position.z = -0.5; vig.renderOrder = 998; vig.visible = false; vig.frustumCulled = false;
  const veil = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 10), new THREE.MeshBasicMaterial({ color: "#0b0704", side: THREE.BackSide, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  veil.renderOrder = 999; veil.visible = false; veil.frustumCulled = false;

  let aim = null, target = new THREE.Vector3(), valid = false, fade = null, cool = 0, vigT = 0, vigOn = false;
  let standY = floorY;   // the floor the visitor stands on (only ever changes with floorAt)
  let walkOn = false, vx = 0, vz = 0;   // stick walking: on or off, and the current glide velocity (world, m/s)
  const head = new THREE.Vector3(), p0 = new THREE.Vector3(), dir = new THREE.Vector3(), ctl = new THREE.Vector3(), tmp = new THREE.Vector3(), bez = new THREE.QuadraticBezierCurve3();

  function attach() {
    camera.add(vig); camera.add(veil); live = true;
    hands.forEach((h) => { if (h.ctrl.parent !== rig) rig.add(h.ctrl); if (h.grip.parent !== rig) rig.add(h.grip); });   // back from a hosted site's rig
    if (floorAt) { const hp = headPos(), f = floorAt(hp.x, hp.z, hp.y); standY = f == null ? floorY : f; dbg.floor = +standY.toFixed(3); }
  }
  function detach() {
    camera.remove(vig); camera.remove(veil); live = false;
    aim = null; fade = null; arc.visible = false; marker.visible = false; vig.visible = false; veil.visible = false;
    vigOn = false; vigT = 0; dbg.aiming = false; dbg.fade = 0; dbg.vignette = 0;
    walkOn = false; vx = vz = 0; dbg.walk = false; dbg.speed = 0; standY = floorY;
    hands.forEach((h) => { h.held = null; h.armed = true; });
  }

  function stopAim(release) {
    const h = aim; aim = null; arc.visible = false; marker.visible = false; dbg.aiming = false;
    if (!h) return;
    if (release && valid) { fade = { t: 0, moved: false, to: target.clone(), arch: dbg.arch }; vx = vz = 0; }   // to.y: the floor landed on
    else if (release) dbg.cancelled++;   // an invalid release cancels silently
    dbg.arch = null;
  }

  function headPos() { camera.getWorldPosition(head); return head; }
  function headYaw() { camera.getWorldDirection(tmp); return Math.atan2(-tmp.x, -tmp.z); }

  // floorAt only: follow the aiming arc from p0 along dir until it first comes down onto a floor, or until it has gone
  // RANGE from the head (then it drops straight onto the floor below that point); bisect the step in which it happened.
  // Leaves the landing in `target` (y = the floor) and returns its distance from the head, or null if nowhere to land.
  const q = new THREE.Vector3(), qPrev = new THREE.Vector3();
  function arcAt(t, out) { return out.set(p0.x + dir.x * MOVE.SPEED * t, p0.y + dir.y * MOVE.SPEED * t - 4.9 * t * t, p0.z + dir.z * MOVE.SPEED * t); }
  function arcLand(hp) {
    // has the arc come down onto a floor by time t, in the step that began at height y0? (a floor counts from the higher
    // of y0 and the arc's height at t, so a floor passed over in the step is met and a floor passed under is not)
    let y0 = p0.y, px = p0.x, pz = p0.z;   // the arc's height and place at the start of the step
    const below = (t) => { arcAt(t, q); const f = floorAt(q.x, q.z, Math.max(y0, q.y) + 1e-6); return f != null && q.y <= f; };
    const far = (t) => { arcAt(t, q); return Math.hypot(q.x - hp.x, q.z - hp.z) > MOVE.RANGE; };
    let t0 = 0;
    for (let t = MOVE.ARC_DT; t <= MOVE.ARC_T + 1e-9; t += MOVE.ARC_DT) {
      // a floor is solid from below too: rising in this step past a floor that was above the arc where the step began (it
      // was under that floor) is a hit on its underside, so nowhere to land (the review of PR #254 at 88c5a6bb, Finding 3:
      // an upward aim from under an upper floor had landed on top of it). Passing over a floor from beside it, or rising
      // along a slope it is already above, is not this.
      arcAt(t, q);
      if (q.y > y0) { const c = floorAt(px, pz, q.y); if (c != null && c > y0 + 1e-6) return null; }
      const hit = below(t), out = !hit && far(t);
      if (!hit && !out) { t0 = t; y0 = q.y; px = q.x; pz = q.z; continue; }
      let a = t0, b = t;                          // bisect: at a the arc is above every floor and inside RANGE, at b not
      const test = hit ? below : far;
      for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (test(m)) b = m; else a = m; }
      // a floor met: land on it, where the arc meets it. Out of RANGE first: drop onto the floor below that point.
      arcAt(hit ? b : a, q);
      const f = floorAt(q.x, q.z, (hit ? Math.max(y0, q.y) : q.y) + 1e-6);
      if (f == null) return null;
      target.set(q.x, f, q.z);
      return Math.hypot(q.x - hp.x, q.z - hp.z);
    }
    return null;
  }

  function updateAim() {
    const h = aim;
    h.ctrl.getWorldPosition(p0);
    h.ctrl.getWorldDirection(dir).negate();      // the target ray points down the controller's -Z
    if (floorAt) return updateAimFloors();
    // where a stone thrown along the ray would land on the floor, then held to RANGE
    // pointing at an archway (Carter's (b), 2026-12-05): land just inside it, however far; otherwise the ordinary arc.
    // The archway is only for aiming beyond the ordinary teleport: a straight ray that meets the floor within RANGE of the
    // hand is aimed at the floor, so it keeps the ordinary arc even when it crosses a near archway's opening on the way
    // down (the review of PR #202, Finding 1: aiming a few metres past a near arch had always landed 1.2 m inside)
    const floorReach = dir.y < -1e-6 ? (p0.y - floorY) / -dir.y * Math.hypot(dir.x, dir.z) : Infinity;
    dbg.floorReach = Number.isFinite(floorReach) ? +floorReach.toFixed(2) : null;
    // the ordinary arc's landing, always worked out first
    const vy = dir.y * MOVE.SPEED, y0 = p0.y - floorY, tt = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * y0))) / 9.8;
    target.set(p0.x + dir.x * MOVE.SPEED * tt, floorY, p0.z + dir.z * MOVE.SPEED * tt);
    const hp = headPos(), dx = target.x - hp.x, dz = target.z - hp.z;
    let d = Math.hypot(dx, dz);
    if (d > MOVE.RANGE) { target.set(hp.x + dx / d * MOVE.RANGE, floorY, hp.z + dz / d * MOVE.RANGE); d = MOVE.RANGE; }
    valid = !!canStand(target.x, target.z, hp.x, hp.z);
    dbg.arcLand = valid ? +d.toFixed(2) : null;
    // A floor aim beyond RANGE through an archway is still an aim at the floor: the archway is taken only when it carries
    // the visitor farther than the ordinary arc would, or the arc has nowhere to land (the delta review of PR #202, Finding 1:
    // standing within ~2 m of an arch, a low far aim through it had landed 1–1.5 m short of the arc). Aimed level or upward
    // (at the opening or the door sign), the archway always applies.
    let ar = pickArch && !(floorReach <= MOVE.RANGE) ? pickArch(p0, dir) : null;
    if (ar && Number.isFinite(floorReach) && valid && Math.hypot(ar.x - hp.x, ar.z - hp.z) <= d) ar = null;
    dbg.arch = ar ? ar.id : null;
    if (ar) { target.set(ar.x, floorY, ar.z); d = Math.hypot(target.x - hp.x, target.z - hp.z); valid = true; }
    drawAim(hp, d);
  }

  // the arc, the marker and its chevron or NO WAY sign, for the landing in `target` at distance d from the head
  function drawAim(hp, d) {
    ctl.copy(p0).addScaledVector(dir, Math.max(0.3, p0.distanceTo(target) * 0.5));
    bez.v0.copy(p0); bez.v1.copy(ctl); bez.v2.copy(target);
    const a = arcGeo.attributes.position;
    for (let i = 0; i < N; i++) { bez.getPoint(i / (N - 1), tmp); a.setXYZ(i, tmp.x, tmp.y, tmp.z); }
    a.needsUpdate = true; arcGeo.computeBoundingSphere();
    const col = valid ? GOLD : CRIMSON;
    arcMat.color.copy(col); ringMat.color.copy(col);
    marker.position.copy(target); marker.visible = true; arc.visible = true;
    chevHolder.visible = valid; no.visible = !valid;
    chevHolder.rotation.y = headYaw();            // the chevron points the way the visitor will face on arrival
    if (!valid) { no.lookAt(hp.x, target.y + 0.75, hp.z); const s = Math.max(1, d / 3); no.scale.setScalar(s); no.position.y = 0.45 + 0.3 * s; }
    dbg.aiming = true; dbg.valid = valid; dbg.marker = [+target.x.toFixed(3), +target.z.toFixed(3)];
    if (floorAt) dbg.markerY = +target.y.toFixed(3);
  }

  // the same aiming with floorAt (floors that slope and stack): the arc decides where on which floor; an archway lands on
  // the floor just inside it; the arc and marker are drawn exactly as on the flat floor
  function updateAimFloors() {
    const hp = headPos();
    const floorReach = dir.y < -1e-6 ? (p0.y - standY) / -dir.y * Math.hypot(dir.x, dir.z) : Infinity;
    dbg.floorReach = Number.isFinite(floorReach) ? +floorReach.toFixed(2) : null;
    let d = arcLand(hp);
    valid = d != null && !!canStand(target.x, target.z, hp.x, hp.z, target.y);
    // nowhere to land (a pit, a drop beyond RANGE): show NO WAY where the arc comes back down to the visitor's own floor,
    // held to RANGE, as the flat floor would, not where the arc has fallen to after ARC_T (the review of PR #254, Finding 1)
    if (d == null) {
      const vy = dir.y * MOVE.SPEED, tt = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * (p0.y - standY)))) / 9.8;
      arcAt(tt, target); target.y = standY; d = Math.hypot(target.x - hp.x, target.z - hp.z);
      if (d > MOVE.RANGE) { target.set(hp.x + (target.x - hp.x) / d * MOVE.RANGE, standY, hp.z + (target.z - hp.z) / d * MOVE.RANGE); d = MOVE.RANGE; }
    }
    dbg.arcLand = valid ? +d.toFixed(2) : null;
    let ar = pickArch && !(floorReach <= MOVE.RANGE) ? pickArch(p0, dir) : null;
    if (ar && Number.isFinite(floorReach) && valid && Math.hypot(ar.x - hp.x, ar.z - hp.z) <= d) ar = null;
    if (ar) { const f = floorAt(ar.x, ar.z, standY + MOVE.STEP); if (f == null) ar = null; else { target.set(ar.x, f, ar.z); d = Math.hypot(target.x - hp.x, target.z - hp.z); valid = true; } }
    dbg.arch = ar ? ar.id : null;
    drawAim(hp, d);
  }

  function snap(sign) {
    const hp = headPos().clone(), th = -sign * MOVE.SNAP;   // stick right turns right
    rig.position.sub(hp).applyAxisAngle(THREE.Object3D.DEFAULT_UP, th).add(hp);
    rig.rotation.y += th; rig.updateMatrixWorld(true);
    cool = MOVE.COOLDOWN; vigOn = true; dbg.snaps++;
    if (onMoved) onMoved();
  }

  function stickX(src) { return stick(src)[0]; }
  function stick(src) {
    const gp = src && src.gamepad; if (!gp || !gp.axes) return [0, 0];
    // xr-standard puts the thumbstick on axes 2–3; some runtimes report only 0–1 (do not hardcode, arch §6)
    return gp.axes.length >= 4 ? [gp.axes[2] || 0, gp.axes[3] || 0] : [gp.axes[0] || 0, gp.axes[1] || 0];
  }
  // the hand that walks: the left one, and only while stick walking is on (one controller alone keeps turning with it)
  // the left stick walks only while another controller is also held: a lone controller, left or right, keeps its stick
  // for snap turn (Comfort §d.16, one hand is enough)
  function leftHand() { return hands.find((h) => h.source && h.source.handedness === "left") || null; }
  function canWalk() { const l = leftHand(); return !!l && hands.some((h) => h !== l && h.source); }
  function walkHand() { return walkOn && canWalk() ? leftHand() : null; }

  // floorAt only: the floor a walked step from the current floor reaches at (x, z), or null (none, or a step up or down
  // of more than STEP: a wall to walking, though the arc may still land there)
  function stepTo(x, z) {
    const f = floorAt(x, z, standY + MOVE.STEP);
    return f == null || f < standY - MOVE.STEP ? null : f;
  }
  // may a walked step of (mx, mz) be taken from the head's position? (the flat floor: canStand alone, as before)
  function canGo(hp, mx, mz) {
    if (!floorAt) return canStand(hp.x + mx, hp.z + mz, hp.x, hp.z);
    const f = stepTo(hp.x + mx, hp.z + mz);
    return f != null && !!canStand(hp.x + mx, hp.z + mz, hp.x, hp.z, f);
  }

  // one frame of stick walking: ease the velocity toward where the stick points, then move the rig unless a wall says no
  function glide(dt, h) {
    let tx = 0, tz = 0;
    if (h && !aim && !fade) {
      const [sx, sy] = stick(h.source), m = Math.min(1, Math.hypot(sx, sy));
      if (m > MOVE.WALK_DEAD) {
        const k = (m - MOVE.WALK_DEAD) / (1 - MOVE.WALK_DEAD) * MOVE.WALK_MAX / m, yaw = headYaw();
        const f = -sy * k, r = sx * k;   // stick forward is -y
        tx = -Math.sin(yaw) * f + Math.cos(yaw) * r; tz = -Math.cos(yaw) * f - Math.sin(yaw) * r;
      }
    }
    if (fade) { vx = vz = 0; }
    const dx = tx - vx, dz = tz - vz, gap = Math.hypot(dx, dz);
    if (gap > 1e-6) {
      const speeding = Math.hypot(tx, tz) >= Math.hypot(vx, vz);
      const step = Math.min(gap, (speeding ? MOVE.WALK_UP : MOVE.WALK_DOWN) * dt);
      vx += dx / gap * step; vz += dz / gap * step;
      if (dt > 0) dbg.accelPeak = Math.max(dbg.accelPeak, +(step / dt).toFixed(3));
    }
    let sp = Math.hypot(vx, vz);
    if (sp > MOVE.WALK_MAX) { vx *= MOVE.WALK_MAX / sp; vz *= MOVE.WALK_MAX / sp; sp = MOVE.WALK_MAX; }
    if (sp < 1e-3) { vx = vz = 0; dbg.speed = 0; return false; }
    const hp = headPos(), mx = vx * dt, mz = vz * dt;
    // straight on, else slide along the wall (one axis at a time), else stop
    let ok = [mx, mz];
    if (!canGo(hp, mx, mz)) {
      if (Math.abs(mx) > 1e-6 && canGo(hp, mx, 0)) { ok = [mx, 0]; vz = 0; }
      else if (Math.abs(mz) > 1e-6 && canGo(hp, 0, mz)) { ok = [0, mz]; vx = 0; }
      else { ok = null; vx = vz = 0; }
      dbg.blocked++;
    }
    if (ok) {
      rig.position.x += ok[0]; rig.position.z += ok[1];
      if (floorAt) { const f = stepTo(hp.x + ok[0], hp.z + ok[1]); rig.position.y += f - standY; standY = f; dbg.floor = +f.toFixed(3); }
      rig.updateMatrixWorld(true); dbg.walked += Math.hypot(ok[0], ok[1]);
    }
    sp = Math.hypot(vx, vz); dbg.speed = +sp.toFixed(3); dbg.speedPeak = Math.max(dbg.speedPeak, dbg.speed);
    return !!ok;
  }

  function update(dt) {
    cool = Math.max(0, cool - dt);
    // the system menu over the session (visibility "visible-blurred" or "hidden") has the controllers: a press or an aim
    // under way is let go without a teleport, as when its controller is taken away
    const ses = renderer.xr.getSession && renderer.xr.getSession();
    if (ses && ses.visibilityState && ses.visibilityState !== "visible") { if (aim) stopAim(false); for (const h of hands) { h.held = null; h.onPanel = false; } dbg.blurred = true; }
    else dbg.blurred = false;
    // the dip-to-dark of a teleport
    if (fade) {
      fade.t += dt;
      if (!fade.moved && fade.t >= MOVE.FADE_OUT && fade.cb) {
        fade.moved = true; fade.cb();
        // the callback may have moved the rig (a posture change, a hand-over): stand on the floor now under the head
        // (the review of PR #254, Finding 2: a stale floor had blocked all walking and mis-set the next teleport's height)
        if (floorAt) { const hp = headPos(), f = floorAt(hp.x, hp.z, hp.y); standY = f == null ? standY : f; dbg.floor = +standY.toFixed(3); }
      }
      else if (!fade.moved && fade.t >= MOVE.FADE_OUT) {
        const hp = headPos();
        rig.position.x += fade.to.x - hp.x; rig.position.z += fade.to.z - hp.z;
        if (floorAt) { rig.position.y += fade.to.y - standY; standY = fade.to.y; dbg.floor = +standY.toFixed(3); }
        rig.updateMatrixWorld(true);
        fade.moved = true; dbg.teleports++; if (fade.arch) dbg.archJumps++;
        if (onMoved) onMoved();
      }
      if (fade.hold && fade.moved) fade.t = MOVE.FADE_OUT;   // held dark (dip(cb, true), darken()) until release()
      const o = fade.t < MOVE.FADE_OUT ? fade.t / MOVE.FADE_OUT : Math.max(0, 1 - (fade.t - MOVE.FADE_OUT) / MOVE.FADE_IN);
      veil.material.opacity = o * MOVE.FADE_MAX; veil.visible = o > 0.001; dbg.fade = +veil.material.opacity.toFixed(3); dbg.fadePeak = Math.max(dbg.fadePeak, dbg.fade);
      if (fade.t >= MOVE.FADE_OUT + MOVE.FADE_IN) { fade = null; veil.visible = false; dbg.fade = 0; }
    }
    const wh = walkHand();
    for (const h of hands) {
      if (!h.source) continue;
      if (h === wh) { if (h.held != null && !h.onPanel && !aim && !fade) { h.held += dt; if (h.held >= MOVE.HOLD) aim = h; } continue; }   // its stick walks
      if (h.held != null && !h.onPanel && !aim && !fade) { h.held += dt; if (h.held >= MOVE.HOLD) aim = h; }
      const x = stickX(h.source);
      if (!h.armed && Math.abs(x) < MOVE.STICK_OFF) h.armed = true;
      if (h.armed && Math.abs(x) > MOVE.STICK_ON && cool === 0 && !fade) { h.armed = false; snap(Math.sign(x)); }
    }
    if (aim) updateAim();
    const gliding = walkOn ? glide(dt, wh) : false;
    // vignette: on with each snap (teleport has none, Comfort §b.8), then eases off; held on for a whole glide
    if (gliding) { vigT = Math.min(MOVE.VIG, vigT + dt * MOVE.VIG / MOVE.VIG_ON); vigOn = false; }
    else if (vigOn) { vigT = Math.min(MOVE.VIG, vigT + dt * MOVE.VIG / MOVE.VIG_ON); if (vigT >= MOVE.VIG) vigOn = false; }
    else vigT = Math.max(0, vigT - dt * MOVE.VIG / MOVE.VIG_OFF);
    vig.material.opacity = vigT; vig.visible = vigT > 0.001; dbg.vignette = +vigT.toFixed(3); dbg.vignettePeak = Math.max(dbg.vignettePeak, dbg.vignette);
  }

  // the same dip-to-dark, with cb run at its darkest moment instead of a teleport (a posture change moves the whole
  // world up or down at once, so the visitor never sees it slide); refused while aiming or already dipping
  // hold: stay dark after cb until release() (a hand-over to or from a hosted site, whose arrival may still be loading)
  function dip(cb, hold) { if (aim || fade) { return false; } fade = { t: 0, moved: false, cb, hold: !!hold }; return true; }
  // straight to dark, and stay there until release(): the first frame of an arrival handed over in the dark
  function darken() { stopAim(false); fade = { t: MOVE.FADE_OUT, moved: true, hold: true }; veil.material.opacity = MOVE.FADE_MAX; veil.visible = true; dbg.fade = MOVE.FADE_MAX; vx = vz = 0; }
  function release() { if (fade) fade.hold = false; }
  // a second instance's end: its listeners, the controllers out of its rig, and everything it drew
  function dispose() {
    detach();
    hands.forEach((h) => { for (const [k, f] of Object.entries(h.fns)) h.ctrl.removeEventListener(k, f); if (h.ctrl.parent === rig) rig.remove(h.ctrl); if (h.grip.parent === rig) rig.remove(h.grip); });
    rods.forEach((m) => m.removeFromParent());
    arc.removeFromParent(); marker.removeFromParent();
    for (const o of [arc, ring, chev, no, vig, veil]) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    if (rods.length) { rodGeo.dispose(); rodMat.dispose(); }
  }

  // stick walking on or off (xr-walk.js decides, after the visitor's confirmations)
  function setWalk(on) { walkOn = !!on; dbg.walk = walkOn; if (!walkOn) { vx = vz = 0; dbg.speed = 0; } }

  return { update, attach, detach, dip, darken, release, dispose, setWalk, debug: dbg, get walk() { return walkOn; }, get held() { return !!(fade && fade.hold); }, get sources() { return hands.map((h) => h.source); }, get floor() { return standY; }, get hasLeft() { return canWalk(); }, get busy() { return !!(aim || fade); }, get controllers() { return hands.filter((h) => h.source).map((h) => h.ctrl); }, get inputs() { return hands.filter((h) => h.source).map((h) => ({ ctrl: h.ctrl, source: h.source })); }, get all() { return hands.map((h) => h.ctrl); } };
}
