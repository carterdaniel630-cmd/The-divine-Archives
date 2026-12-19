// Holding a relic in the VR headset: the grip lifts a facsimile to turn and look at closely (VR loop piece "relic grab";
// Carter's build yes "D-B (a)", 2026-12-12: "Relics in the pilot rooms: hold, turn and zoom a copy in the headset").
// Spec: handoff/vr-interaction-spec.md §1 row 11 (grip = grab, release = place, two grips on one relic = scale and
// rotate) and §3 "Grab / rotate relic inspection" (the original never leaves its plinth: the grip lifts a FACSIMILE, turned
// freely, brought close, scaled 0.5×–2.0× with two hands; release returns it along an eased path, nothing is thrown, and it
// is back at rest within 1.5 s); §6 (one soft haptic pulse on grab, never a continuous buzz); handoff/vr-architecture.md
// §2 (GRAB is the squeeze; it never means back or close). Comfort (handoff/vr-comfort-brief.md): §c.12's 0.8 m is the
// distance for READING text and the spec asks for the copy to be "brought close", so the copy is not held to it; it is
// kept at least NEAR from the eyes (its nearest side), so it can never be pushed into the face. §e.22 (never startle,
// nothing appears or vanishes within 2 m): the copy rises out of the original, and on release it settles back into it
// before it is taken away, so nothing pops into or out of being.
//
// Scope: the three pilot rooms only, and only what app.js hands over (xrRelic): a Vault relic's rendition in its case,
// whose reading a trigger tap can open (xr-read.js), never a pending element VR veils (OQ-4; Egypt is open) and never an
// object shown without an image. The trigger stays the reading and the teleport (xr-read.js, xr-move.js); a grip whose
// ray rests on an open plaque does nothing, and an open reading stays open while a relic is held, so it can be read
// beside the copy.
//
// The copy shares the original's geometry and materials (Object3D.clone): no new textures or buffers, nothing to free but
// the scene-graph node, which is removed when it is back at rest or the visitor leaves VR.
//
// Left for later pieces (not built here): the one-hand equivalent of the two-grip scale (grip + thumbstick, spec §1;
// the sticks are the snap turn and the walk today), natural-grasp hand tracking, taking objects apart, the FACSIMILE
// stamp (pilot spec §2), any room outside the pilot.
import * as THREE from "three";

export const GRAB = {
  REACH: 5,          // m: how far a hand's ray reaches for a relic to lift
  LIFT: 0.3,         // s: the copy rises from the original into the hand
  BACK: 0.9,         // s: after release it eases back into the original (spec: at rest within 1.5 s)
  MIN: 0.5, MAX: 2,  // the two-hand scale range (spec §3)
  FWD: 0.04,         // m: a gap between the grip and the copy's near side
  NEAR: 0.3,         // m: the copy's nearest side is never closer than this to the eyes
  JOIN: 0.15,        // m: a second grip this close to the held copy's side takes hold of it too
  PULSE: [0.3, 40],  // one soft pulse on grab: strength 0..1, ms
  FAR: 3.5           // m: after a teleport, a copy this far from its original (or with a wall between) is put back at once
};

const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// Where two hands put the copy: pure, so the checks can read it without a headset. From the pose when the second hand
// took hold (a0, b0: the hands; c0: the copy's centre; q0: its turn; k0: its scale) to the hands now (a, b): the copy turns
// with the line between the hands, its scale follows their spread (clamped to MIN..MAX), and its centre keeps its place
// relative to their midpoint. Returns { c, q, k }.
export function twoHand(a0, b0, c0, q0, k0, a, b) {
  const v0 = new THREE.Vector3().subVectors(b0, a0), v = new THREE.Vector3().subVectors(b, a);
  const d0 = Math.max(v0.length(), 1e-3), d = v.length();
  const k = Math.min(GRAB.MAX, Math.max(GRAB.MIN, k0 * d / d0));
  const turn = new THREE.Quaternion().setFromUnitVectors(v0.normalize(), d > 1e-6 ? v.normalize() : v0.clone());
  const mid0 = new THREE.Vector3().addVectors(a0, b0).multiplyScalar(0.5), mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const c = new THREE.Vector3().subVectors(c0, mid0).multiplyScalar(k / k0).applyQuaternion(turn).add(mid);
  return { c, q: turn.multiply(q0.clone()), k };
}

// renderer, camera, scene: the museum's own. pick(origin, dir, far): the pilot-room exhibit a ray meets first, not
// through a wall ({ ex, dist } or null; app.js xrPick, the same the reading uses). relic(ex): the Object3D of the
// rendition a grip may lift a copy of, or null (app.js decides). blocked(ctrl): does that hand's ray rest on a plaque?
// clear(ax, az, bx, bz): is the floor line between two points free of walls?
export function createXRGrab({ renderer, camera, scene, pick, relic, blocked, clear }) {
  const dbg = { held: false, id: null, phase: null, hands: 0, k: null, copies: 0, grabs: 0, joins: 0, releases: 0, removed: 0, refused: 0, pulses: 0, putBack: 0, withRoom: 0, lastBack: null, minEye: null, copyAt: null, q: null, origAt: null, origMoved: false, handAt: null };
  const hands = [0, 1].map((i) => ({ i, ctrl: renderer.xr.getController(i), grip: renderer.xr.getControllerGrip(i), source: null, on: null }));
  let live = false, held = null;
  const copies = [];   // every copy in the scene: { ex, orig, node, cl, r0, s0, origC, origQ, phase, t, from, c, q, k, hands, off }
  const eye = new THREE.Vector3(), tv = new THREE.Vector3(), tq = new THREE.Quaternion(), ts = new THREE.Vector3(), o = new THREE.Vector3(), dir = new THREE.Vector3();

  function handPose(h, p, q) { h.grip.updateWorldMatrix(true, false); h.grip.matrixWorld.decompose(p, q, ts); }
  function handRay(h) { h.ctrl.updateWorldMatrix(true, false); h.ctrl.getWorldPosition(o); h.ctrl.getWorldQuaternion(tq); dir.set(0, 0, -1).applyQuaternion(tq); return { o: o.clone(), d: dir.clone() }; }
  function pulse(h) {
    dbg.pulses++;
    try { const a = h.source && h.source.gamepad && h.source.gamepad.hapticActuators && h.source.gamepad.hapticActuators[0]; if (a && a.pulse) a.pulse(GRAB.PULSE[0], GRAB.PULSE[1]); } catch (e) { /* a pad without haptics: the grab works the same */ }
  }

  // the original's pose and size, read from the world (it never moves)
  function measure(orig) {
    orig.updateWorldMatrix(true, true);
    const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    orig.matrixWorld.decompose(p, q, s);
    const box = new THREE.Box3().setFromObject(orig), c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    const cl = orig.worldToLocal(c.clone());   // the centre in the original's own frame
    return { q, s0: s.x, c, cl, r0: Math.max(sz.x, sz.y, sz.z) / 2 };
  }
  // put the copy's node where its centre should be, turned and scaled
  function apply(cp) {
    const s = cp.s0 * cp.k;
    cp.node.quaternion.copy(cp.q); cp.node.scale.setScalar(s);
    cp.node.position.copy(cp.cl).multiplyScalar(s).applyQuaternion(cp.q).multiplyScalar(-1).add(cp.c);
    cp.node.updateMatrixWorld(true);
  }

  // where the hand(s) want the copy now: { c, q, k }
  const ha = new THREE.Vector3(), hb = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
  function target(cp) {
    if (cp.hands.length === 2) {
      handPose(cp.hands[0], ha, qa); handPose(cp.hands[1], hb, qb);
      return twoHand(cp.two.a0, cp.two.b0, cp.two.c0, cp.two.q0, cp.two.k0, ha, hb);
    }
    handPose(cp.hands[0], ha, qa);
    return { c: cp.off.c.clone().applyQuaternion(qa).add(ha), q: qa.clone().multiply(cp.off.q), k: cp.k };
  }
  // the eyes: the copy's nearest side never closer than NEAR
  function keepFromEyes(c, k, r0) {
    camera.getWorldPosition(eye);
    const need = GRAB.NEAR + r0 * k, d = c.distanceTo(eye);
    if (d < need) {
      tv.subVectors(c, eye); if (tv.lengthSq() < 1e-8) camera.getWorldDirection(tv);
      c.copy(eye).addScaledVector(tv.normalize(), need);
    }
    return c.distanceTo(eye) - r0 * k;
  }

  // one hand holding: the copy keeps its turn and its offset relative to that hand from now on
  function holdWith(cp, h) {
    handPose(h, ha, qa);
    const inv = qa.clone().invert();
    cp.off = { c: cp.c.clone().sub(ha).applyQuaternion(inv), q: inv.multiply(cp.q) };
  }

  function grab(h) {
    if (!live) return;
    if (blocked && blocked(h.ctrl)) { dbg.refused++; return; }   // the ray rests on a plaque: the grip is not for it
    // a second hand on the held copy: by its ray on the same relic, or by reaching the copy itself
    if (held && held.hands.length === 1 && held.hands[0] !== h) {
      handPose(h, ha, qa);
      const r = handRay(h), hit = pick ? pick(r.o, r.d, GRAB.REACH) : null;
      if ((hit && hit.ex === held.ex) || ha.distanceTo(held.c) <= held.r0 * held.k + GRAB.JOIN) {
        handPose(held.hands[0], hb, qb);
        held.hands.push(h); h.on = held;
        held.two = { a0: hb.clone(), b0: ha.clone(), c0: held.c.clone(), q0: held.q.clone(), k0: held.k };
        dbg.joins++; pulse(h); dbg.hands = 2; return;
      }
      dbg.refused++; return;   // one copy at a time: the other hand's relic waits
    }
    if (held) { dbg.refused++; return; }
    const r = handRay(h), hit = pick ? pick(r.o, r.d, GRAB.REACH) : null;
    const orig = hit && hit.ex && relic ? relic(hit.ex) : null;
    if (!orig) { dbg.refused++; return; }
    // the same relic still settling back: take that copy up again from where it is
    let cp = copies.find((x) => x.ex === hit.ex);
    if (!cp) {
      const m = measure(orig), node = orig.clone(true);
      node.name = "xr-facsimile"; node.matrixAutoUpdate = true;
      node.traverse((x) => { if (x.isMesh) { x.castShadow = false; x.userData = {}; } });   // never a tap target, never in the shadow pass
      cp = { ex: hit.ex, orig, node, cl: m.cl, r0: m.r0, s0: m.s0, origC: m.c, origQ: m.q, c: m.c.clone(), q: m.q.clone(), k: 1, hands: [], phase: "lift", t: 0 };
      scene.add(node); copies.push(cp); apply(cp);
    }
    cp.hands = [h]; h.on = cp; held = cp;
    // the copy's centre a little ahead of the grip, at its present turn: it rises out of the original to meet the hand
    handPose(h, ha, qa);
    const inv = qa.clone().invert();
    cp.off = { c: new THREE.Vector3(0, 0, -(GRAB.FWD + cp.r0 * cp.k)), q: inv.multiply(cp.q.clone()) };
    cp.from = { c: cp.c.clone(), q: cp.q.clone(), k: cp.k }; cp.phase = "lift"; cp.t = 0;
    dbg.grabs++; pulse(h);
    dbg.held = true; dbg.id = hit.ex.data.id || null; dbg.hands = 1; dbg.phase = "lift";
  }

  function letGo(h) {
    const cp = h.on; h.on = null;
    if (!cp || cp.hands.indexOf(h) === -1) return;
    cp.hands = cp.hands.filter((x) => x !== h); cp.two = null;
    if (cp.hands.length) { holdWith(cp, cp.hands[0]); dbg.hands = 1; return; }   // the other hand keeps it
    held = null; dbg.releases++;
    cp.phase = "back"; cp.t = 0; cp.from = { c: cp.c.clone(), q: cp.q.clone(), k: cp.k };
    dbg.held = false; dbg.hands = 0; dbg.phase = "back";
  }

  function remove(cp) {
    scene.remove(cp.node);
    const i = copies.indexOf(cp); if (i !== -1) copies.splice(i, 1);
    cp.hands.forEach((h) => { h.on = null; }); cp.hands = [];
    if (held === cp) { held = null; dbg.held = false; dbg.hands = 0; }
    dbg.removed++;
  }

  const on = {
    connected: (h) => (e) => { h.source = e.data; },
    disconnected: (h) => () => { if (h.on) letGo(h); h.source = null; },
    squeezestart: (h) => (e) => { if (e && e.data) h.source = e.data; grab(h); },
    squeezeend: (h) => () => letGo(h)
  };
  hands.forEach((h) => { h.fns = Object.fromEntries(Object.entries(on).map(([k, f]) => [k, f(h)])); });

  function attach() {
    if (live) return;
    live = true;
    hands.forEach((h) => { for (const [k, f] of Object.entries(h.fns)) h.ctrl.addEventListener(k, f); });
  }
  function detach() {
    if (!live) return;
    live = false;
    hands.forEach((h) => { for (const [k, f] of Object.entries(h.fns)) h.ctrl.removeEventListener(k, f); h.on = null; });
    while (copies.length) remove(copies[0]);
    dbg.phase = null; dbg.copies = 0;
  }

  // after a teleport (during its dip): a held or returning copy whose original is now far away, or behind a wall, is put
  // back at once instead of flying home through the room
  function moved() {
    camera.getWorldPosition(eye);
    for (const cp of copies.slice()) {
      const far = Math.hypot(cp.origC.x - eye.x, cp.origC.z - eye.z) > GRAB.FAR, wall = clear && !clear(eye.x, eye.z, cp.origC.x, cp.origC.z);
      if (far || wall) { dbg.putBack++; remove(cp); }
    }
  }

  // a room about to be taken down (app.js dropWing, before it frees its geometries and textures): every copy of a relic in
  // it goes first, so a copy never draws with freed buffers (the renderer would upload them again, and nothing would free
  // them). Reached by stick walking far away with a copy in the hand; a teleport puts it back before that (moved).
  function release(root) {
    for (const cp of copies.slice()) for (let p = cp.orig; p; p = p.parent) if (p === root) { dbg.withRoom++; remove(cp); break; }
  }

  function update(dt) {
    if (!live) return;
    for (const cp of copies.slice()) {
      // a safety net: the original no longer in the scene (release above should already have taken its copy away)
      let inScene = false; for (let p = cp.orig; p; p = p.parent) if (p === scene) { inScene = true; break; }
      if (!inScene) { remove(cp); continue; }
      cp.t += dt;
      if (cp.phase === "back") {
        const u = ease(cp.t / GRAB.BACK);
        cp.c.lerpVectors(cp.from.c, cp.origC, u); cp.q.slerpQuaternions(cp.from.q, cp.origQ, u); cp.k = cp.from.k + (1 - cp.from.k) * u;
        apply(cp);
        if (cp.t >= GRAB.BACK) { dbg.lastBack = +cp.t.toFixed(3); remove(cp); }
        continue;
      }
      const want = target(cp);
      if (cp.phase === "lift") {
        const u = ease(cp.t / GRAB.LIFT);
        cp.c.lerpVectors(cp.from.c, want.c, u); cp.q.slerpQuaternions(cp.from.q, want.q, u); cp.k = cp.from.k + (want.k - cp.from.k) * u;
        if (cp.t >= GRAB.LIFT) cp.phase = "hold";
      } else { cp.c.copy(want.c); cp.q.copy(want.q); cp.k = want.k; }
      dbg.minEye = +keepFromEyes(cp.c, cp.k, cp.r0).toFixed(3);
      apply(cp);
    }
    // what the checks read
    dbg.copies = copies.length;
    const cp = held || copies[0];
    dbg.phase = cp ? cp.phase : null;
    dbg.k = cp ? +cp.k.toFixed(3) : null;
    dbg.copyAt = cp ? cp.c.toArray().map((v) => +v.toFixed(3)) : null;
    dbg.q = cp ? cp.q.toArray().map((v) => +v.toFixed(4)) : null;
    if (cp) {
      const now = new THREE.Box3().setFromObject(cp.orig).getCenter(new THREE.Vector3());
      dbg.origAt = now.toArray().map((v) => +v.toFixed(3)); dbg.origMoved = dbg.origMoved || now.distanceTo(cp.origC) > 1e-4;
    }
    if (held) { handPose(held.hands[0], ha, qa); dbg.handAt = ha.toArray().map((v) => +v.toFixed(3)); }
  }

  return { attach, detach, update, moved, release, debug: dbg, get copies() { return copies.map((c) => c.node); } };
}
