// Running the planetarium's sky from inside the VR headset (VR loop piece "RUN THE SKY plaque").
// Carter's ruling, 2026-11-28 (handoff/decisions-2026-11-28-carter-vr-walk-answers.md 3, "(a)"): a plaque under the
// Rotunda dome in the headset, in the pattern of the walking and posture plaques (world-placed, pointed at and pressed),
// that starts and stops the planetarium's sky run. Build yes for that control only; no new sky content. It answers his
// walk item 5 (2026-11-22) and evening item 1 (2026-12-06): "RUN THE SKY has no control inside the headset".
// Spec: handoff/vr-comfort-brief.md §c.10–§c.14 (text size, contrast, reading distance, plaque height and tilt), §e.22
// (nothing appears within 2 m where that can be helped); the press itself is xr-move.js's (a press on a plaque is always a
// press, never a teleport: PR #191).
//
// The sky plaque stands under the dome on a ring around the star projector, beside it and never in the straight way
// through the dome between its two arches (there it would stand in front of the far arch: a hand aiming a teleport at
// that arch would press the plaque instead, the rule since PR #191 being that a press on a plaque is always a press). It
// faces the visitor, at the posture plaque's height (it follows a change of posture). It is placed the first time the visitor is in the Rotunda in a session, on their
// side, and stays put; coming back in, or a teleport or turn, that leaves it facing away from them sets it again on
// their side (after a teleport, at the dark of its dip; after a snap turn, with the turn). It is shown only in the
// headset, only while the Rotunda is drawn and the sky has loaded, and only within a few metres of the dome: from the
// rooms beyond, where it could not be read, it costs no draws.
// A short trigger press while pointing at it runs the sky, or stops it: the same toggle as the flat museum's "Run the
// sky" button, which follows it.
import * as THREE from "three";

export const SKYP = {
  W: 1.5, H: 0.66, PX: 768,     // panel size, m; canvas pixels per metre (as the posture and walking plaques)
  DIST: 2.0,                    // the farthest reading distance the text is sized for (Comfort §c.12: 0.8–2.5 m)
  RING: 3.2,                    // m from the dome's centre: beside the star projector, clear of the way through (LANE)
  MARGIN: 0.2,                  // m kept between the panel's edge and the way through the dome
  NEAR: 2.0,                    // m: placed at least this far from the head where the ring allows (Comfort §e.22)
  TILT: 8 * Math.PI / 180,      // tilted back when below eye level (§c.14: 5–10°)
  FACE: 60 * Math.PI / 180,     // a plaque turned more than this from the head is set again on the visitor's side
  KEEP: 0.35,                   // m: no teleport or step lands closer than this to the panel
  APART: 1.6,                   // m: kept at least this far from the posture and walking plaques (a panel's width and more)
  SEEN: 4,                      // m beyond the dome's wall within which it is drawn (from the arches); farther, never
  REDRAW: 0.5                   // s between redraws while the sky runs (the time on it changes every frame)
};

// What the plaque says. run: is the sky running? p: the sky's timeParts() (sky.js), or null while it loads.
// Pure, so the checks can read it without a headset.
export function skyText(run, p) {
  const where = p ? `Sky over ${p.site}` : "The sky is loading";
  const when = p ? `${p.date}, ${p.hm} solar time` : "";
  return run
    ? { title: "THE SKY IS RUNNING", lines: [where, when, "Point here and tap: stop it"] }
    : { title: "RUN THE SKY", lines: [where, when, "Point here and tap: run it"] };
}

// camera, scene: the museum's own; anchor: the posture plaque (xr-height.js), whose height this plaque follows;
// centre: {x, z} of the dome; radius: the Rotunda's; lane: half the width of the straight way through the dome between
// its arches, which runs along z through the centre (the panel stays out of it); clear(ax, az, bx, bz): is the line between two floor points free of
// walls? avoid(): the other plaques standing in the world (it keeps clear of them); shown(): is the Rotunda drawn and the sky loaded? sky: { run() → bool, toggle(), parts() → timeParts or null };
// onToggle(run): after a press changed the run (the flat button follows).
export function createXRSky({ camera, scene, anchor, centre, radius, lane = 0, clear, avoid, shown, sky, onToggle }) {
  const dbg = { run: false, placed: null, places: 0, dist: null, hover: false, presses: 0, title: null, lines: null, overflow: null, bodyDeg: null, titleDeg: null, y: null, inside: false, redraws: 0 };
  let live = false, inside = false, shownText = null, since = 0;
  const W = Math.round(SKYP.W * SKYP.PX), Hh = Math.round(SKYP.H * SKYP.PX);
  // the posture plaque's sizes: body ≥ 1.3°, title ≥ 1.8° at the farthest reading distance (2 m); cap height ≈ 0.7 em
  const capPx = (deg) => 2 * SKYP.DIST * Math.tan(deg / 2 * Math.PI / 180) * SKYP.PX;
  const bodyPx = Math.ceil(capPx(1.45) / 0.69), titlePx = Math.ceil(capPx(1.95) / 0.7);
  const ang = (cap) => 2 * Math.atan(cap / SKYP.PX / 2 / SKYP.DIST) * 180 / Math.PI;
  dbg.bodyDeg = +ang(bodyPx * 0.69).toFixed(2); dbg.titleDeg = +ang(titlePx * 0.7).toFixed(2);

  const plaque = new THREE.Group(); plaque.name = "xr-sky"; plaque.visible = false; scene.add(plaque);
  let canvas = null, tex = null, face = null;
  function build() {   // on the first entry into VR only: a phone or a computer without a headset never pays for it
    if (canvas) return;
    canvas = document.createElement("canvas"); canvas.width = W; canvas.height = Hh;
    tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const back = new THREE.Mesh(new THREE.BoxGeometry(SKYP.W + 0.06, SKYP.H + 0.06, 0.04), new THREE.MeshBasicMaterial({ color: "#8a6a3a", fog: false, toneMapped: false }));
    back.position.z = -0.025;
    face = new THREE.Mesh(new THREE.PlaneGeometry(SKYP.W, SKYP.H), new THREE.MeshBasicMaterial({ map: tex, fog: false, toneMapped: false }));
    plaque.add(back, face);
  }

  function draw() {
    if (!canvas) return;
    const run = !!sky.run(), t = skyText(run, sky.parts());
    const g = canvas.getContext("2d");
    g.fillStyle = "#140c07"; g.fillRect(0, 0, W, Hh);
    g.strokeStyle = dbg.hover ? "#e0b252" : run ? "#b08a3a" : "#6b5230"; g.lineWidth = dbg.hover ? 10 : 6; g.strokeRect(8, 8, W - 16, Hh - 16);
    g.textAlign = "left"; g.textBaseline = "alphabetic"; g.fillStyle = "#f3e6c8";
    const pad = 54;
    g.font = `600 ${titlePx}px Cinzel, Georgia, serif`;
    let y = pad + titlePx * 0.8; g.fillText(t.title, pad, y);
    if (g.measureText(t.title).width > W - pad * 2) dbg.overflow = t.title;
    g.font = `400 ${bodyPx}px Georgia, "Times New Roman", serif`;
    for (const line of t.lines) {
      y += bodyPx * 1.32;
      g.fillText(line, pad, y, W - pad * 2);   // never shrunk below the angle rule: an overlong line is caught by the checks
      if (g.measureText(line).width > W - pad * 2) dbg.overflow = line;
    }
    tex.needsUpdate = true; dbg.redraws++;
    dbg.title = t.title; dbg.lines = t.lines; dbg.run = run;
    shownText = t.title + t.lines.join("|") + dbg.hover; since = 0;
  }

  const head = new THREE.Vector3(), gaze = new THREE.Vector3(), dir = new THREE.Vector3(), ray = new THREE.Raycaster(), o = new THREE.Vector3(), q = new THREE.Quaternion();
  const fromCentre = () => { camera.getWorldPosition(head); return Math.hypot(head.x - centre.x, head.z - centre.z); };

  // on the ring around the projector, facing the head: the nearest ring point at least NEAR from the head (both sides
  // equal: the one more ahead of the gaze) whose panel, edges included, stays out of the way through the dome, with no wall
  // or the projector's box between it and the head, and clear of the posture and walking plaques (a visitor entering VR
  // facing the projector has the posture plaque about there); failing that, the farthest such point
  function place() {
    camera.getWorldPosition(head); camera.getWorldDirection(gaze);
    let best = null;
    const others = (avoid ? avoid() : []).filter((p) => p && p.visible);
    for (let k = 0; k < 72; k++) {
      const a = k * Math.PI / 36, x = centre.x + Math.sin(a) * SKYP.RING, z = centre.z + Math.cos(a) * SKYP.RING;
      const d = Math.hypot(x - head.x, z - head.z), fwd = d > 1e-6 ? ((x - head.x) * gaze.x + (z - head.z) * gaze.z) / d : 0;
      const yaw = Math.atan2(head.x - x, head.z - z), ex = Math.cos(yaw) * SKYP.W / 2, ez = -Math.sin(yaw) * SKYP.W / 2;
      if (Math.min(Math.abs(x + ex - centre.x), Math.abs(x - ex - centre.x)) < lane + SKYP.MARGIN || Math.sign(x + ex - centre.x) !== Math.sign(x - ex - centre.x)) continue;
      if (clear && !(clear(head.x, head.z, x, z) && clear(head.x, head.z, x + ex, z + ez) && clear(head.x, head.z, x - ex, z - ez))) continue;
      if (others.some((p) => Math.hypot(p.position.x - x, p.position.z - z) < SKYP.APART)) continue;
      const far = d >= SKYP.NEAR - 1e-6;
      const score = far ? [1, -d, fwd] : [0, d, fwd];   // far enough beats near; then nearest (or farthest); then ahead
      if (!best || score[0] > best.s[0] || (score[0] === best.s[0] && (score[1] > best.s[1] + 1e-6 || (Math.abs(score[1] - best.s[1]) <= 1e-6 && score[2] > best.s[2])))) best = { a, x, z, d, yaw, s: score };
    }
    if (!best) {   // nothing passed (not seen in the checks): beside the projector on the visitor's side of the way, facing out
      const a = head.x >= centre.x ? Math.PI / 2 : -Math.PI / 2;
      best = { a, x: centre.x + Math.sin(a) * SKYP.RING, z: centre.z, d: null, yaw: a };
    }
    plaque.position.set(best.x, anchor.position.y, best.z);
    plaque.rotation.set(0, 0, 0, "YXZ");
    plaque.rotation.y = best.yaw;        // facing the visitor
    plaque.rotation.x = -SKYP.TILT;
    plaque.updateMatrixWorld(true);
    dbg.places++; dbg.dist = best.d == null ? null : +best.d.toFixed(2); dbg.placed = [+best.x.toFixed(2), +best.z.toFixed(2)];
  }
  // the angle between the plaque's facing and the line from it to the head
  function turnedAway() {
    camera.getWorldPosition(head);
    const fx = Math.sin(plaque.rotation.y), fz = Math.cos(plaque.rotation.y), hx = head.x - plaque.position.x, hz = head.z - plaque.position.z, L = Math.hypot(hx, hz);
    return L > 1e-6 && Math.acos(Math.max(-1, Math.min(1, (fx * hx + fz * hz) / L))) > SKYP.FACE;
  }

  function attach() {
    build();
    live = true; inside = false; dbg.hover = false; dbg.overflow = null; dbg.placed = null; plaque.visible = false; shownText = null;
  }
  function detach() {
    if (!live) return;
    live = false; inside = false; plaque.visible = false; dbg.hover = false; dbg.inside = false;
  }
  // after a teleport or a snap turn (inside its dip): a plaque left facing away is set again on the visitor's side
  function moved() {
    if (!live || !inside || dbg.placed == null) return;
    if (turnedAway()) { place(); draw(); }
  }

  function hits(ctrl) {
    if (!plaque.visible || !face) return false;
    ctrl.getWorldPosition(o); ctrl.getWorldQuaternion(q);
    ray.set(o, dir.set(0, 0, -1).applyQuaternion(q)); ray.far = 6;
    return ray.intersectObject(face, false).length > 0;
  }
  // a short trigger press from a hand: does its ray meet this plaque? Then the sky runs, or stops
  function tap(ctrl) {
    if (!live || !hits(ctrl)) return false;
    dbg.presses++;
    sky.toggle();
    if (onToggle) onToggle(!!sky.run());
    draw();
    return true;
  }
  // may a teleport or a step land at (x, z) from (fx, fz)? Not on the panel's footprint (a step already inside it may leave)
  function blocks(x, z, fx, fz) {
    if (!live || !plaque.visible) return false;
    const near = (px, pz) => {
      const ux = Math.cos(plaque.rotation.y), uz = -Math.sin(plaque.rotation.y), dx = px - plaque.position.x, dz = pz - plaque.position.z;
      const t = Math.max(-SKYP.W / 2, Math.min(SKYP.W / 2, dx * ux + dz * uz));
      return Math.hypot(dx - ux * t, dz - uz * t) < SKYP.KEEP;
    };
    return near(x, z) && !(fx != null && near(fx, fz));
  }

  function update(dt, ctrls) {
    if (!live) return;
    const r = fromCentre(), show = !!shown() && r <= radius + SKYP.SEEN, now = r <= radius;
    if (!now) { if (inside) { inside = false; dbg.inside = false; } }
    else if (!inside && anchor.visible) {   // coming in (or entering VR here): set on this side, unless it already faces it
      inside = true; dbg.inside = true;
      if (dbg.placed == null || turnedAway()) place();
      draw();
    }
    plaque.visible = show && dbg.placed != null && anchor.visible;
    if (!plaque.visible) { if (dbg.hover) dbg.hover = false; return; }
    if (plaque.position.y !== anchor.position.y) plaque.position.y = anchor.position.y;   // follows a posture change
    dbg.y = +plaque.position.y.toFixed(3);
    since += dt;
    const hov = !!(ctrls && ctrls.some((c) => c && hits(c)));
    if (hov !== dbg.hover) { dbg.hover = hov; draw(); }
    else if (shownText === null) draw();
    else if (sky.run() !== dbg.run || (dbg.run && since >= SKYP.REDRAW)) draw();   // a run started on the flat button, or the clock moving
  }

  return { attach, detach, update, tap, hits, blocks, moved, plaque, debug: dbg, redraw: draw, image: () => (canvas ? canvas.toDataURL("image/png") : null) };
}
