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
// Everything moves the RIG (xr.js), never the camera: the headset owns the camera's pose inside the rig.
// One hand is enough (Comfort §d.16): either controller's trigger aims and either stick turns.
//
// Floors at their true heights (VR-STATUS D-C (a); vr-architecture.md §4.2 "collide(vec3) handles Y"; free-locomotion
// order 2026-12-09 item 5). The museum stands on one flat floor (floorY) and passes nothing more, so it moves exactly as
// before: the closed-form arc below is its arc, and a walk or teleport changes the rig's height by nothing. A host with
// sloping or stacked floors (the Great Pyramid's ascending passage runs over its descending one) passes floorAt(x, z, foot):
// the height of the floor at (x, z) that a visitor whose feet are at `foot` steps onto there, or null where there is none
// (the host decides what a step is: the Pilgrimage engine's regionAt takes a floor within 0.5 m). Then the arc is flown
// through the air in short steps and lands on the first floor it comes down onto (an upper floor before the one under it),
// stick walking follows the floor up and down a slope and stops where floorAt has none (a ledge, a wall's foot), and the
// rig is raised or lowered by the change in floor height, so seated or standing the eye stays the same height above it.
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
  WALK_DEAD: 0.15            // stick dead zone, so a resting thumb never creeps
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
// floorAt(x, z, foot): optional, for hosts whose floors are not one flat floorY (see the head of this file). With it,
// canStand is also given the heights: canStand(x, z, fromX, fromZ, y, fromY), so a host can refuse a landing it cannot
// see; the museum's canStand ignores them. setFloor(y) tells the module the floor the rig stands on after the host has
// placed the rig itself (floorY until then).
export function createXRMove({ renderer, camera, rig, floorY = 0, canStand, onMoved, onTap, onPanel, pickArch, floorAt }) {
  // the floor the visitor stands on now; with no floorAt it is floorY for good
  let floorNow = floorY;
  const floorOf = floorAt ? (x, z, foot) => { const y = floorAt(x, z, foot); return y == null || !Number.isFinite(y) ? null : y; } : () => floorY;
  const dbg = { floor: floorY, rises: 0, arch: null, floorReach: null, arcLand: null, archJumps: 0, fadePeak: 0, vignettePeak: 0, aiming: false, valid: false, marker: null, fade: 0, vignette: 0, snaps: 0, teleports: 0, cancelled: 0, taps: 0, controllers: 0, panelPresses: 0, walk: false, speed: 0, speedPeak: 0, accelPeak: 0, walked: 0, blocked: 0 };

  // ---- controllers: target-ray and grip spaces live in the rig, so they move with it
  const hands = [0, 1].map((i) => {
    const ctrl = renderer.xr.getController(i), grip = renderer.xr.getControllerGrip(i);
    rig.add(ctrl); rig.add(grip);
    const h = { i, ctrl, grip, source: null, held: null, armed: true, onPanel: false };
    ctrl.addEventListener("connected", (e) => { h.source = e.data; dbg.controllers = hands.filter((x) => x.source).length; });
    ctrl.addEventListener("disconnected", () => { h.source = null; if (aim === h) stopAim(false); dbg.controllers = hands.filter((x) => x.source).length; });
    ctrl.addEventListener("selectstart", () => { if (!aim && !fade) { h.held = 0; h.onPanel = !!(onPanel && onPanel(h.ctrl)); if (h.onPanel) dbg.panelPresses++; } });
    ctrl.addEventListener("selectend", () => {
      if (aim === h) stopAim(true);
      else if (h.held != null) { dbg.taps++; if (onTap) onTap(h.ctrl); }
      h.held = null; h.onPanel = false;
    });
    return h;
  });
  // a plain bronze rod in each hand, so the visitor sees where their hands are (bespoke wands come with the input piece)
  const rodMat = new THREE.MeshStandardMaterial({ color: "#8a6a3a", metalness: 0.6, roughness: 0.45 });
  const rodGeo = new THREE.CylinderGeometry(0.011, 0.016, 0.13, 10); rodGeo.rotateX(-Math.PI / 2);
  hands.forEach((h) => h.grip.add(new THREE.Mesh(rodGeo, rodMat)));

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
  let walkOn = false, vx = 0, vz = 0;   // stick walking: on or off, and the current glide velocity (world, m/s)
  const head = new THREE.Vector3(), p0 = new THREE.Vector3(), dir = new THREE.Vector3(), ctl = new THREE.Vector3(), tmp = new THREE.Vector3(), bez = new THREE.QuadraticBezierCurve3();

  function attach() { camera.add(vig); camera.add(veil); }
  function detach() {
    camera.remove(vig); camera.remove(veil);
    aim = null; fade = null; arc.visible = false; marker.visible = false; vig.visible = false; veil.visible = false;
    vigOn = false; vigT = 0; dbg.aiming = false; dbg.fade = 0; dbg.vignette = 0;
    walkOn = false; vx = vz = 0; dbg.walk = false; dbg.speed = 0;
    hands.forEach((h) => { h.held = null; h.armed = true; });
  }

  function stopAim(release) {
    const h = aim; aim = null; arc.visible = false; marker.visible = false; dbg.aiming = false;
    if (!h) return;
    if (release && valid) { fade = { t: 0, moved: false, to: target.clone(), arch: dbg.arch }; vx = vz = 0; }
    else if (release) dbg.cancelled++;   // an invalid release cancels silently
    dbg.arch = null;
  }

  function headPos() { camera.getWorldPosition(head); return head; }
  function headYaw() { camera.getWorldDirection(tmp); return Math.atan2(-tmp.x, -tmp.z); }

  function updateAim() {
    const h = aim;
    h.ctrl.getWorldPosition(p0);
    h.ctrl.getWorldDirection(dir).negate();      // the target ray points down the controller's -Z
    // where a stone thrown along the ray would land on the floor, then held to RANGE
    // pointing at an archway (Carter's (b), 2026-12-05): land just inside it, however far; otherwise the ordinary arc.
    // The archway is only for aiming beyond the ordinary teleport: a straight ray that meets the floor within RANGE of the
    // hand is aimed at the floor, so it keeps the ordinary arc even when it crosses a near archway's opening on the way
    // down (the review of PR #202, Finding 1: aiming a few metres past a near arch had always landed 1.2 m inside)
    const floorReach = dir.y < -1e-6 ? (p0.y - floorNow) / -dir.y * Math.hypot(dir.x, dir.z) : Infinity;
    dbg.floorReach = Number.isFinite(floorReach) ? +floorReach.toFixed(2) : null;
    // the ordinary arc's landing, always worked out first
    const hp = headPos();
    let d;
    if (!floorAt) {
      const vy = dir.y * MOVE.SPEED, y0 = p0.y - floorY, tt = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * 9.8 * y0))) / 9.8;
      target.set(p0.x + dir.x * MOVE.SPEED * tt, floorY, p0.z + dir.z * MOVE.SPEED * tt);
      const dx = target.x - hp.x, dz = target.z - hp.z;
      d = Math.hypot(dx, dz);
      if (d > MOVE.RANGE) { target.set(hp.x + dx / d * MOVE.RANGE, floorY, hp.z + dz / d * MOVE.RANGE); d = MOVE.RANGE; }
      valid = !!canStand(target.x, target.z, hp.x, hp.z);
    } else {
      const land = flyArc(p0, dir, hp);
      if (land) { target.copy(land); d = Math.hypot(target.x - hp.x, target.z - hp.z); valid = !!canStand(target.x, target.z, hp.x, hp.z, target.y, floorNow); }
      else { target.copy(arcEnd); d = Math.hypot(target.x - hp.x, target.z - hp.z); valid = false; }
    }
    dbg.arcLand = valid ? +d.toFixed(2) : null;
    // A floor aim beyond RANGE through an archway is still an aim at the floor: the archway is taken only when it carries
    // the visitor farther than the ordinary arc would, or the arc has nowhere to land (the delta review of PR #202, Finding 1:
    // standing within ~2 m of an arch, a low far aim through it had landed 1–1.5 m short of the arc). Aimed level or upward
    // (at the opening or the door sign), the archway always applies.
    let ar = pickArch && !(floorReach <= MOVE.RANGE) ? pickArch(p0, dir) : null;
    if (ar && Number.isFinite(floorReach) && valid && Math.hypot(ar.x - hp.x, ar.z - hp.z) <= d) ar = null;
    dbg.arch = ar ? ar.id : null;
    if (ar) { const fy = floorOf(ar.x, ar.z, floorNow); target.set(ar.x, fy == null ? floorNow : fy, ar.z); d = Math.hypot(target.x - hp.x, target.z - hp.z); valid = true; }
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
  }

  // the arc flown through the air, for a host with floorAt: the stone's path from the hand in steps that never fall more
  // than 0.2 m (so no floor is passed between two looks at it), landing where it first comes down onto a floor. If it
  // crosses RANGE of the head first, it lands on the floor straight below that crossing (as the flat arc is held to RANGE).
  // Returns the landing, or null (then arcEnd is where the arc gave up, to show the NO WAY marker there).
  const arcEnd = new THREE.Vector3(), landAt = new THREE.Vector3(), FLY_T = 4, DROP_MAX = 60;
  function flyArc(o, d, hp) {
    const ux = d.x * MOVE.SPEED, uy = d.y * MOVE.SPEED, uz = d.z * MOVE.SPEED;
    const at = (t, v) => v.set(o.x + ux * t, o.y + uy * t - 4.9 * t * t, o.z + uz * t);
    const landed = (v) => { const f = floorOf(v.x, v.z, v.y); return f != null && v.y <= f ? f : null; };
    const far = (v) => Math.hypot(v.x - hp.x, v.z - hp.z) > MOVE.RANGE;
    const prev = new THREE.Vector3();
    let t = 0;
    while (t < FLY_T) {
      const t1 = t + Math.min(0.02, 0.2 / Math.max(Math.abs(uy - 9.8 * t), 1e-3));
      at(t, prev); at(t1, tmp);
      const out = far(tmp);
      let f = out ? null : landed(tmp);
      // it comes DOWN onto a floor: one step earlier it was above that same floor. A stone rising through an upper floor
      // from beneath (the ascending passage seen from the descending one) does not land on it, nor does one that comes in
      // past a floor's edge already below its top (where there was no floor one step back, that floor's own height counts).
      if (f != null) { const g = floorOf(prev.x, prev.z, f); if (prev.y <= (g == null ? f : g)) f = null; }
      if (out || f != null) {
        // narrow it down between t (still in the air, within RANGE) and t1
        let a = t, b = t1;
        for (let k = 0; k < 14; k++) { const m = (a + b) / 2; at(m, tmp); if (far(tmp) || (!out && landed(tmp) != null)) b = m; else a = m; }
        at(out ? a : b, tmp);
        if (!out) { const fy = landed(tmp); return landAt.set(tmp.x, fy == null ? f : fy, tmp.z); }
        // beyond RANGE: the first floor below the crossing, looked for downward in steps under any host's step window
        for (let y = tmp.y; y > floorNow - DROP_MAX; y -= 0.2) { const fy = floorOf(tmp.x, tmp.z, y); if (fy != null && fy <= tmp.y) return landAt.set(tmp.x, fy, tmp.z); }
        arcEnd.copy(tmp); return null;
      }
      t = t1;
    }
    arcEnd.copy(at(FLY_T, tmp)); return null;
  }

  // one step of stick walking for a host with floorAt: the floor the visitor steps onto at (x, z), or null where there is
  // none (then it is a wall, as canStand's no is); with no floorAt it is floorY, so the museum's walk is unchanged
  function stepFloor(x, z, hp) {
    const fy = floorOf(x, z, floorNow);
    if (fy == null) return null;
    return canStand(x, z, hp.x, hp.z, fy, floorNow) ? fy : null;
  }
  // stand the rig on a new floor height: raised or lowered by the change, so the eye keeps its height above the floor
  function standOn(fy) {
    if (fy === floorNow) return;
    rig.position.y += fy - floorNow; floorNow = fy; dbg.floor = +fy.toFixed(3); dbg.rises++;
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
    let ok = [mx, mz], fy = null;
    if (!floorAt) {
      if (!canStand(hp.x + mx, hp.z + mz, hp.x, hp.z)) {
        if (Math.abs(mx) > 1e-6 && canStand(hp.x + mx, hp.z, hp.x, hp.z)) { ok = [mx, 0]; vz = 0; }
        else if (Math.abs(mz) > 1e-6 && canStand(hp.x, hp.z + mz, hp.x, hp.z)) { ok = [0, mz]; vx = 0; }
        else { ok = null; vx = vz = 0; }
        dbg.blocked++;
      }
    } else if ((fy = stepFloor(hp.x + mx, hp.z + mz, hp)) == null) {
      if (Math.abs(mx) > 1e-6 && (fy = stepFloor(hp.x + mx, hp.z, hp)) != null) { ok = [mx, 0]; vz = 0; }
      else if (Math.abs(mz) > 1e-6 && (fy = stepFloor(hp.x, hp.z + mz, hp)) != null) { ok = [0, mz]; vx = 0; }
      else { ok = null; vx = vz = 0; }
      dbg.blocked++;
    }
    if (ok) { rig.position.x += ok[0]; rig.position.z += ok[1]; if (fy != null) standOn(fy); rig.updateMatrixWorld(true); dbg.walked += Math.hypot(ok[0], ok[1]); }
    sp = Math.hypot(vx, vz); dbg.speed = +sp.toFixed(3); dbg.speedPeak = Math.max(dbg.speedPeak, dbg.speed);
    return !!ok;
  }

  function update(dt) {
    cool = Math.max(0, cool - dt);
    // the dip-to-dark of a teleport
    if (fade) {
      fade.t += dt;
      if (!fade.moved && fade.t >= MOVE.FADE_OUT && fade.cb) { fade.moved = true; fade.cb(); }
      else if (!fade.moved && fade.t >= MOVE.FADE_OUT) {
        const hp = headPos();
        rig.position.x += fade.to.x - hp.x; rig.position.z += fade.to.z - hp.z; if (floorAt) standOn(fade.to.y); rig.updateMatrixWorld(true);
        fade.moved = true; dbg.teleports++; if (fade.arch) dbg.archJumps++;
        if (onMoved) onMoved();
      }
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
  function dip(cb) { if (aim || fade) { return false; } fade = { t: 0, moved: false, cb }; return true; }

  // stick walking on or off (xr-walk.js decides, after the visitor's confirmations)
  function setWalk(on) { walkOn = !!on; dbg.walk = walkOn; if (!walkOn) { vx = vz = 0; dbg.speed = 0; } }
  // the host placed the rig itself (a hand-off between scenes): the floor it now stands on
  function setFloor(y) { if (Number.isFinite(y)) { floorNow = y; dbg.floor = +y.toFixed(3); } }

  return { update, attach, detach, dip, setWalk, setFloor, get floor() { return floorNow; }, debug: dbg, get walk() { return walkOn; }, get hasLeft() { return canWalk(); }, get busy() { return !!(aim || fade); }, get controllers() { return hands.filter((h) => h.source).map((h) => h.ctrl); }, get inputs() { return hands.filter((h) => h.source).map((h) => ({ ctrl: h.ctrl, source: h.source })); }, get all() { return hands.map((h) => h.ctrl); } };
}
