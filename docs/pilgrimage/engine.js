/* ==========================================================================
   THE DIVINE ARCHIVES — the Pilgrimage: the walking engine

   One engine for every site. A site is a module (sites/<id>/site.js) that
   lists its sections, the walkable regions, a walking route, its info points
   and its relic copies; each section is its own module, fetched and built only
   when the visitor comes near it, and dropped again when they are far away.

   Moving: the visitor walks on "regions" (kit.js): rectangles in plan with a
   flat or sloping floor and an eye height (low passages make you stoop). Regions
   may lie one above another (the ascending passage runs over the descending
   one), so the engine always keeps to the region nearest the visitor's feet.

   Controls follow the museum: drag to look; on a phone tap the floor to walk
   there, or use "Walk on"; on a computer click to look with the mouse and walk
   with W A S D. Info points and relic cases open the museum's label card and
   object inspector, styled by museum.css.

   Hosted mode (VR-STATUS D-C (b)): host(siteId, { renderer, onLeave, keep,
   reduce }) runs a site inside another page (the museum) on that page's own
   renderer, with no canvas or page controls of its own: walking (keys,
   drag, tap the floor), sections loaded and dropped as usual, and the exit
   portal calls onLeave(href) instead of opening a page. It drives the frames
   through renderer.setAnimationLoop; stop() hands the renderer back with its
   settings restored, removes every listener the engine added, and frees the
   GPU memory of everything the site built (except what `keep`, the host's
   scene, also uses). On a flat screen, info cards are not opened in hosted
   mode yet (in the headset they are: below).

   In the headset (D-C (c)): when the host's renderer is presenting and it passes
   opts.xr = { createMove, sources, rigY, eye, walk, pose }, the site's camera
   stands in a rig of its own and the visitor moves with the museum's headset
   controls (createMove: docs/museum/xr-move.js, a second instance on that rig):
   teleport and stick walking on the site's floors (floorAt), which slope and
   stack, with no teleport through stone. The view arrives dark and opens once the
   first section is built; low passages lower the view to their eye height, as
   stooping does on the flat screen, and (follow-up (iii)) the view changes height
   only inside a short dip to dark, never by gliding: at once going down, and going
   up once the higher ceiling has held for a moment (DUCK, below). The site's own golden portals dip to dark and
   move you (the Vestibule's), or hand you back to the museum (the exit). The
   session itself is the host's: it is never ended or restarted here.

   Info points in the headset (D-C (c) follow-up (i)): when opts.xr also carries
   read = { create, blocks } (docs/museum/xr-read.js), pointing a hand at a gold
   marker and tapping the trigger opens its reading: the flat card's own text
   (cardBody, relicBody: one source for both) on a plaque standing in the stone,
   paged, with every honesty flag and its sources; what only the flat card can do
   (an outline to show, objects to turn over, a drawing) is said in a note.

   Sound during a visit (D-C (c) follow-up (ii)): when the host passes
   opts.sound = { on }, the site plays its own soundscape (sound.js: the stone
   hush, desert wind outside, the fans), on or off as the host's sound is, with
   footsteps when walking (on the flat screen as on the site's page; in the
   headset when stick walking, never for a teleport or the head's own steps). It
   wakes at once if the page may play sound, else on the next tap, key or trigger,
   pauses while the page is hidden, and is closed by stop(). The host mutes its own.

   Test hook: window.__PG.
   ========================================================================== */
import * as THREE from "three";
import { stoneMaterial } from "./stone.js?v=1";
import { portal } from "./portal.js?v=1";
import { createSound } from "./sound.js?v=3";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const touch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
const store = {
  get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
};
const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
// speeds, field of view and turning follow the museum (docs/museum/app.js) so walking feels the same in both
const WALK = 3.0, RUN = 6.0, STEP = 0.5, LOAD_NEAR = 26, DROP_FAR = 60, PX = touch ? 512 : 1024;
// a section whose module failed to download is not asked for again by walking near it until a wait has passed: 2 s, then
// doubling to 30 s while it keeps failing, back to none once it builds. A jump to it (goTo, a portal) still asks at once.
const RETRY = { FIRST: 2000, MAX: 30000 };
// the headset's lowered view in low passages (D-C (c) follow-up (iii)): the view only changes height inside a dip to dark,
// never by gliding (handoff/vr-comfort-brief.md §6: no forced camera motion; the posture change in xr-height.js does the
// same). Passage heights near the head count too, at two reaches: a lowering starts when one within IN is lower, and
// takes the view down to the lowest within SET, so two changes a step apart (the antechamber's 0.92, 0.95, 0.92) are one
// dip, not several; a rise is judged on SET as well, so it never undoes that. Steps further apart are a dip each (the
// entrance: the mouth's 1.3 m, then the descending passage's 1.02 m some 0.9 m on).
const DUCK = { IN: [0.35], SET: [0.35, 0.7], DOWN: 0.02, UP: 0.1, HOLD: 0.6 };

// the engine's whole state; hosted mode starts each visit from a fresh one
const fresh = () => ({
  site: null, regions: [], sections: {}, info: [], hits: [], floors: [], outlines: {},
  pos: new THREE.Vector3(), foot: 0, eye: 1.62, yaw: 0, pitch: 0, lean: 0, region: null,
  keys: new Set(), auto: null, route: [], locked: false, hover: null, dirty: true, started: false,
  reduce: store.get("pg-rm") === "1" || (store.get("pg-rm") == null && mqReduce.matches),
  lightAnchors: [], anims: [], fps: { n: 0, t: 0, v: 0 }, insp: null, busy: 0,
  used: new Set(),                   // hosted: every material a section drew with
  ac: new AbortController()          // every listener the engine adds goes with this, so a hosted visit can remove them all
});
let S = fresh();
let renderer, scene, camera, lamp, pool = [], sun, hemi;
// hosted mode: { renderer, onLeave, keep, saved } while a site runs inside another page; null on the site's own page
let HOST = null;
// in the headset (hosted, presenting): { move, rig, rigY, eye } — see the head of this file; null otherwise
let XRM = null;
const ui = () => !HOST;              // the page controls (cards, guide, bar buttons, sound) are the site page's own
// addEventListener with the engine's signal
const on = (t, ev, fn, o) => t.addEventListener(ev, fn, Object.assign({}, o || {}, { signal: S.ac.signal }));
// hosted: the site's sound, if the host gave it one and it is on, woken (browsers start sound only after a gesture)
const wakeSnd = () => { if (S.snd && S.snd.on) S.snd.wake(); };

// ---------------------------------------------------------------- renderer
function initRenderer() {
  if (HOST) {
    // the host's renderer and canvas: keep its size and pixel ratio, set the site's look, and put the host's back on stop()
    renderer = HOST.renderer;
    HOST.saved = { exposure: renderer.toneMappingExposure, toneMapping: renderer.toneMapping, colorSpace: renderer.outputColorSpace };
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
    initScene();
    if (HOST.xr && renderer.xr.isPresenting) initXR(HOST.xr);
    return;
  }
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("webgl2", { antialias: !touch, powerPreference: "high-performance" });
  if (!ctx) throw new Error("WebGL2 is not available");
  renderer = new THREE.WebGLRenderer({ canvas, context: ctx, antialias: !touch });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  canvas.setAttribute("tabindex", "0");
  canvas.setAttribute("aria-label", "The site in 3D. Use the Guide button for an accessible list of its sections and info points.");
  $("mu-stage").appendChild(canvas);
  initScene();
}
function initScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#050302");
  scene.fog = new THREE.Fog("#050302", 8, 46);
  camera = new THREE.PerspectiveCamera(touch ? 70 : 64, 1, 0.03, 900);
  scene.add(camera);
  hemi = new THREE.HemisphereLight("#8a7356", "#1a120a", 0.45); scene.add(hemi);
  lamp = new THREE.PointLight("#ffd7a0", 1.3, 8, 1.6);           // the visitor's own lamp
  camera.add(lamp); lamp.position.set(0.15, 0.05, 0);
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight("#ffc488", 0, 14, 1.25); scene.add(l); pool.push(l); }
  makeMotes();
  sun = new THREE.DirectionalLight("#fff1d6", 0); sun.position.set(-40, 80, -60); scene.add(sun); scene.add(sun.target);
  resize(); on(window, "resize", resize);
}
// dust in the lamplight: a few faint motes drifting round the visitor indoors (atmosphere, drawn sparsely)
function makeMotes() {
  const N = touch ? 90 : 160, pos = new Float32Array(N * 3), seed = [];
  for (let i = 0; i < N; i++) { seed.push({ x: (Math.random() - 0.5) * 3.2, y: (Math.random() - 0.5) * 2.2, z: (Math.random() - 0.5) * 3.2, ph: Math.random() * 6.3, v: 0.02 + Math.random() * 0.05 }); }
  const c = document.createElement("canvas"); c.width = c.height = 32; const q = c.getContext("2d");
  const r = q.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "rgba(255,236,200,1)"); r.addColorStop(1, "rgba(255,220,170,0)"); q.fillStyle = r; q.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: tex, size: 0.02, sizeAttenuation: true, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, color: "#ffe0b0" }));
  pts.frustumCulled = false; scene.add(pts);
  let t = 0, placed = false;
  S.motes = { pts, update(dt, centre, show) {
    pts.visible = show; if (!show) return;
    t += dt;
    if (!placed) { for (const s of seed) { s.x += centre.x; s.y += centre.y; s.z += centre.z; } placed = true; }
    for (let i = 0; i < N; i++) {
      // each mote hangs in the air, drifting; one that falls out of the box round the visitor reappears on its far side
      const s = seed[i]; s.y += s.v * dt * 0.3; s.x += Math.sin(t * 0.3 + s.ph) * s.v * dt; s.z += Math.cos(t * 0.25 + s.ph) * s.v * dt;
      for (const [k, h] of [["x", 1.6], ["y", 1.1], ["z", 1.6]]) { const d = s[k] - centre[k]; if (Math.abs(d) > 4 * h) s[k] = centre[k] + (Math.random() * 2 - 1) * h; else if (d > h) s[k] -= 2 * h; else if (d < -h) s[k] += 2 * h; }
      pos[i * 3] = s.x; pos[i * 3 + 1] = s.y; pos[i * 3 + 2] = s.z;
    }
    g.attributes.position.needsUpdate = true;
  } };
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  if (!HOST) renderer.setSize(w, h, false);   // hosted: the host sizes its own canvas
  camera.aspect = w / h; camera.updateProjectionMatrix(); S.dirty = true;
  if (S.insp && S.insp.active) S.insp.resize();
}

// ---------------------------------------------------------------- materials shared with section modules
const MATS = {};
function mat(kind, opts) {
  const key = kind + JSON.stringify(opts || {});
  if (!MATS[key]) MATS[key] = stoneMaterial(kind, PX, opts);
  return MATS[key];
}

// ---------------------------------------------------------------- sections: fetch, build, drop
function boxDist(b, p) {
  const dx = Math.max(b[0] - p.x, 0, p.x - b[3]), dy = Math.max(b[1] - p.y, 0, p.y - b[4]), dz = Math.max(b[2] - p.z, 0, p.z - b[5]);
  return Math.hypot(dx, dy, dz);
}
async function loadSection(sec) {
  if (sec.state) return sec.ready;
  sec.state = "loading"; S.busy++; paintBusy();
  const st = S;   // a hosted visit stopped while this section was building: its parts are freed, not added
  sec.ready = (async () => {
    const t0 = performance.now();
    const mod = await import(`./sites/${S.site.id}/${sec.module}?v=${S.site.version || 1}`);
    // build on the next frame so the page keeps responding
    await new Promise((r) => nextFrame(r));
    if (st !== S) return;
    const group = new THREE.Group(); group.name = sec.id;
    // a section still building when a hosted visit stops gets uncached materials, which the freeAll(group) below frees, so
    // the stone cache never keeps a freed material for the next visit
    const ctx = { THREE, mat: (kind, opts) => (st === S ? mat(kind, opts) : stoneMaterial(kind, PX, opts)), group, outline: (id, obj) => { st.outlines[id] = obj; obj.visible = !!st.outlineOn[id]; group.add(obj); }, hit: (obj, info) => registerHit(obj, info, st), infoById: (id) => st.site.info.find((i) => i.id === id), light: (x, y, z, s, c) => { const a = { p: new THREE.Vector3(x, y, z), s: s == null ? 1 : s, c: c || null, sec: sec.id }; st.lightAnchors.push(a); return a; }, touch,
      // a section's own animation: fx = { group, update(dt) → true if it changed }, run while the visitor is within 25 m of (x,y,z)
      anim: (fx, x, y, z) => { st.anims.push({ sec: sec.id, p: new THREE.Vector3(x, y, z), fx }); return fx; },
      // a golden portal (portal.js), animated by the engine while the visitor is near
      portal: (o, x, y, z, yaw) => { const fx = portal(o); fx.group.position.set(x, y, z); fx.group.rotation.y = yaw || 0; group.add(fx.group); st.anims.push({ sec: sec.id, p: new THREE.Vector3(x, y + 1.4, z), fx }); return fx; } };
    const out = (await mod.build(ctx)) || {};
    if (st !== S) { freeAll(group, null); if (out.dispose) out.dispose(); return; }
    group.traverse((o) => { if (o.isMesh && o.userData.floor) S.floors.push(o); if (HOST) matsOf(o).forEach((m) => S.used.add(m)); });   // hosted: stop() frees these even if the section was dropped
    scene.add(group);
    sec.group = group; sec.dispose = out.dispose; sec.state = "built"; sec.ms = Math.round(performance.now() - t0);
    sec.wait = 0; sec.retryAt = 0;
    S.busy--; paintBusy(); S.dirty = true;
  })().catch((e) => {
    console.error(e); if (st !== S) return;
    sec.wait = Math.min(RETRY.MAX, sec.wait ? sec.wait * 2 : RETRY.FIRST); sec.retryAt = performance.now() + sec.wait;
    sec.state = null; S.busy--; paintBusy();
  });
  return sec.ready;
}
function dropSection(sec) {
  if (sec.state !== "built") return;
  scene.remove(sec.group);
  sec.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); });   // materials and textures are shared and kept
  S.floors = S.floors.filter((m) => !sec.group.getObjectById(m.id));
  S.hits = S.hits.filter((m) => !sec.group.getObjectById(m.id));
  S.lightAnchors = S.lightAnchors.filter((a) => a.sec !== sec.id);
  S.anims.filter((a) => a.sec === sec.id).forEach((a) => a.fx.dispose()); S.anims = S.anims.filter((a) => a.sec !== sec.id);
  for (const [k, v] of Object.entries(S.outlines)) if (sec.group.getObjectById(v.id)) delete S.outlines[k];
  if (sec.dispose) sec.dispose();
  sec.group = null; sec.state = null; sec.ready = null;
}
function manageSections() {
  for (const sec of S.site.sections) {
    const d = boxDist(sec.box, S.pos);
    if (d < LOAD_NEAR && !sec.state && !(sec.retryAt > performance.now())) loadSection(sec);
    else if (d > DROP_FAR && sec.state === "built") dropSection(sec);
    if (sec.group) sec.group.visible = d < DROP_FAR - 10;
  }
}
function paintBusy() { const b = $("pg-busy"); if (b) b.hidden = S.busy === 0; }

// ---------------------------------------------------------------- walking
function regionAt(x, z, foot) {
  let best = null, bd = 1e9;
  for (const r of S.regions) {
    if (!r.contains(x, z)) continue;
    const d = Math.abs(r.floorAt(x, z) - foot);
    if (d < STEP && d < bd) { bd = d; best = r; }
  }
  return best;
}
function place(x, z, yaw, foot) {
  S.pos.x = x; S.pos.z = z;
  const r = regionAt(x, z, foot != null ? foot : S.foot) || S.regions.filter((q) => q.contains(x, z)).sort((a, b) => Math.abs(a.floorAt(x, z) - (foot || 0)) - Math.abs(b.floorAt(x, z) - (foot || 0)))[0];
  if (r) { S.region = r; S.foot = r.floorAt(x, z); S.eye = r.eye; }
  if (yaw != null) { S.yaw = yaw; S.pitch = 0; }
  S.pos.y = S.foot + S.eye; S.dirty = true;
  manageSections(); locate();
}
function tryMove(dx, dz) {
  const nx = S.pos.x + dx, nz = S.pos.z + dz;
  let r = regionAt(nx, nz, S.foot);
  if (r) { S.pos.x = nx; S.pos.z = nz; S.region = r; S.foot = r.floorAt(nx, nz); return true; }
  // slide along whichever axis is still free
  r = regionAt(nx, S.pos.z, S.foot); if (r && Math.abs(dx) > 1e-4) { S.pos.x = nx; S.region = r; S.foot = r.floorAt(nx, S.pos.z); return true; }
  r = regionAt(S.pos.x, nz, S.foot); if (r && Math.abs(dz) > 1e-4) { S.pos.z = nz; S.region = r; S.foot = r.floorAt(S.pos.x, nz); return true; }
  return false;
}
// the rise of the floor in the direction the visitor faces, as an angle
function slopeAhead() {
  const r = S.region; if (!r || r.y1 == null) return 0;
  const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw);
  const g = r.axis === "x" ? (r.y1 - r.y) / (r.x1 - r.x0) * fx : (r.y1 - r.y) / (r.z1 - r.z0) * fz;
  return Math.atan(g) * 0.85;
}
// ---------------------------------------------------------------- finding the way: regions joined where they overlap
// Two regions join where their walkable rectangles overlap and their floors meet there (within a step).
// A tap is walked through the chain of joins, so a tap anywhere in view (round a corner, up a side tunnel)
// gets you there, as in the museum.
function joins() {
  if (S.joins) return S.joins;
  const J = new Map(S.regions.map((r) => [r, []]));
  for (let i = 0; i < S.regions.length; i++) for (let j = i + 1; j < S.regions.length; j++) {
    const a = S.regions[i], b = S.regions[j];
    if (a.portal || b.portal) continue;
    const x0 = Math.max(a.bx0, b.bx0), x1 = Math.min(a.bx1, b.bx1), z0 = Math.max(a.bz0, b.bz0), z1 = Math.min(a.bz1, b.bz1);
    if (x0 > x1 || z0 > z1) continue;
    let best = null, bd = 1e9; const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    for (let u = 0; u <= 6; u++) for (let v = 0; v <= 6; v++) {
      const x = x0 + (x1 - x0) * u / 6, z = z0 + (z1 - z0) * v / 6;
      if (!a.contains(x, z) || !b.contains(x, z) || Math.abs(a.floorAt(x, z) - b.floorAt(x, z)) >= STEP * 0.8) continue;
      const d = Math.hypot(x - cx, z - cz); if (d < bd) { bd = d; best = { x, z }; }
    }
    if (best) { J.get(a).push({ to: b, p: best }); J.get(b).push({ to: a, p: best }); }
  }
  return (S.joins = J);
}
function findWay(from, to, target) {
  if (from === to) return [target];
  const J = joins(), dist = new Map([[from, 0]]), at = new Map([[from, { x: S.pos.x, z: S.pos.z }]]), prev = new Map(), open = [from];
  while (open.length) {
    open.sort((a, b) => dist.get(a) - dist.get(b));
    const u = open.shift(); if (u === to) break;
    for (const e of J.get(u)) {
      const d = dist.get(u) + Math.hypot(e.p.x - at.get(u).x, e.p.z - at.get(u).z);
      if (d < (dist.has(e.to) ? dist.get(e.to) : 1e9)) { dist.set(e.to, d); at.set(e.to, e.p); prev.set(e.to, { r: u, p: e.p }); if (!open.includes(e.to)) open.push(e.to); }
    }
  }
  if (!prev.has(to)) return null;
  const pts = [target]; let r = to;
  while (prev.has(r)) { const q = prev.get(r); pts.unshift({ x: q.p.x, z: q.p.z, join: true }); r = q.r; }
  return pts;
}
// where a tap on the stone (floor, wall or ceiling) means to go: the nearest walkable spot below the point hit
function tapTarget(hit) {
  let best = null, bd = 1e9;
  for (const r of S.regions) {
    if (r.portal && !r.contains(hit.x, hit.z)) continue;
    const x = Math.max(r.bx0, Math.min(r.bx1, hit.x)), z = Math.max(r.bz0, Math.min(r.bz1, hit.z));
    const plan = Math.hypot(x - hit.x, z - hit.z), below = hit.y - r.floorAt(x, z);
    if (plan > 0.9 || below < -0.4 || below > 4.5 || !r.contains(x, z)) continue;
    const d = plan * 2 + Math.max(0, below - 0.1) * 0.5;
    if (d < bd) { bd = d; best = { r, x, z }; }
  }
  return best;
}
// in a narrow passage the stone ahead is always close (a 1.2 m passage's ceiling meets the eye a metre or
// two on), so a tap ahead or behind in the passage you are in means: walk along it that way, up to 12 m
function alongPassage(t) {
  const r = t.r, w = r.bx1 - r.bx0, l = r.bz1 - r.bz0;
  if (r !== S.region || Math.min(w, l) > 1.6) return t;
  if (l >= w) { const sg = Math.sign(t.z - S.pos.z) || 1; return { r, x: (r.bx0 + r.bx1) / 2, z: Math.max(r.bz0 + 0.05, Math.min(r.bz1 - 0.05, S.pos.z + sg * 12)) }; }
  const sg = Math.sign(t.x - S.pos.x) || 1; return { r, z: (r.bz0 + r.bz1) / 2, x: Math.max(r.bx0 + 0.05, Math.min(r.bx1 - 0.05, S.pos.x + sg * 12)) };
}
function walkTo(t) {
  const way = S.region && findWay(S.region, t.r, { x: t.x, z: t.z });
  if (!way) return false;
  if (S.reduce) { fadeThen(() => { jumpAlong(way); }); return true; }   // reduced motion: a fade, not a walk
  S.auto = way.shift(); S.route = way; paintRoute();
  return true;
}
const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
function step(dt) {
  const px0 = S.pos.x, pz0 = S.pos.z;
  let mx = 0, mz = 0; const k = S.keys;
  if (k.has("KeyW") || k.has("ArrowUp")) mz += 1;
  if (k.has("KeyS") || k.has("ArrowDown")) mz -= 1;
  if (k.has("KeyA")) mx -= 1;
  if (k.has("KeyD")) mx += 1;
  if (k.has("ArrowLeft")) { S.yaw += 1.9 * dt; S.dirty = true; }
  if (k.has("ArrowRight")) { S.yaw -= 1.9 * dt; S.dirty = true; }
  const speed = (k.has("ShiftLeft") || k.has("ShiftRight")) ? RUN : WALK;
  const fx = -Math.sin(S.yaw), fz = -Math.cos(S.yaw), rx = -fz, rz = fx;
  let moved = false;
  if (mx || mz) {
    S.auto = null; S.route = [];
    const n = Math.hypot(mx, mz), sub = 3;
    for (let i = 0; i < sub; i++) moved = tryMove((fx * mz + rx * mx) / n * speed * dt / sub, (fz * mz + rz * mx) / n * speed * dt / sub) || moved;
  } else if (S.auto) {
    const a = S.auto, dx = a.x - S.pos.x, dz = a.z - S.pos.z, d = Math.hypot(dx, dz);
    // a join between two regions must be reached exactly (it may be a narrow overlap); other stops loosely
    if (d < (a.join ? 0.04 : 0.2)) { S.auto = S.route.length ? S.route.shift() : null; if (!S.auto) paintRoute(); }
    else {
      // face where the walk is going, as the museum does; near a join, look past it to the next leg so the
      // turn is one smooth swing rather than a jerk at each corner
      const nx = S.route[0], ahead = nx && d < 1.6 ? { x: nx.x - S.pos.x, z: nx.z - S.pos.z } : { x: dx, z: dz };
      S.yaw += angDiff(Math.atan2(-ahead.x, -ahead.z), S.yaw) * Math.min(1, dt * 5);
      const v = Math.min(d, WALK * 1.2 * dt);
      moved = tryMove(dx / d * v, dz / d * v);
      // stuck against stone (a waypoint just outside reach): go on to the next one, or stop
      a.stuck = moved ? 0 : (a.stuck || 0) + dt;
      if (a.stuck > 0.3) { S.auto = S.route.length ? S.route.shift() : null; if (!S.auto) { S.route = []; paintRoute(); } }
    }
  }
  // eye height follows the region (stooping in low passages), smoothly
  const want = S.region ? S.region.eye : 1.62;
  if (Math.abs(want - S.eye) > 0.002) { S.eye += (want - S.eye) * Math.min(1, dt * 2.5); moved = true; }
  // on a sloping floor the head tips to follow the slope, so you look along the passage rather than into
  // its ceiling or floor (a passage only 1.2 m high closes the view within a metre if you look level)
  const lw = slopeAhead();
  if (Math.abs(lw - S.lean) > 0.001) { S.lean += (lw - S.lean) * Math.min(1, dt * 3); moved = true; }
  const y = S.foot + S.eye; if (Math.abs(y - S.pos.y) > 1e-4) { S.pos.y = y; moved = true; }
  if (moved) S.dirty = true;
  // footsteps: one about every 0.7 m walked, of wood on the boards, of stone or rock elsewhere
  S.stepDist = (S.stepDist || 0) + Math.hypot(S.pos.x - px0, S.pos.z - pz0);
  if (S.stepDist > 0.7) { S.stepDist = 0; if (S.snd) S.snd.step((S.region && S.region.surface) || "stone"); }
  // portals: standing in any portal region (they overlap the rooms they open from) takes you through
  if (!S.portalT) {
    const pr = S.regions.find((r) => r.portal && r.contains(S.pos.x, S.pos.z) && Math.abs(r.floorAt(S.pos.x, S.pos.z) - S.foot) < STEP);
    if (pr) {
      // if the route's current stop is this portal, the route carries on from it on the far side
      const R = S.site.route, rs = S.routeIdx != null && R[S.routeIdx];
      S.routeKeep = !!(rs && pr.contains(rs.x, rs.z));
      S.portalT = true; S.auto = null; S.route = []; S.keys.clear(); paintRoute();
      const f = $("mu-fade"); f.classList.add("gold");
      if (pr.href && HOST) { f.classList.add("on"); const h = HOST; setTimeout(() => { if (HOST === h) h.onLeave(pr.href); }, S.reduce ? 0 : 650); }   // hosted: back to the host page, which stops the engine
      else if (pr.href) { f.classList.add("on"); setTimeout(() => { window.location.href = pr.href; }, S.reduce ? 0 : 650); }   // out of the site (to the museum)
      else goTo(pr.portal, () => { f.classList.remove("gold"); setTimeout(() => { S.portalT = false; }, 400); });
    }
  }
}

// ---------------------------------------------------------------- the route ("Walk on" / "Walk back")
function nearestRouteIndex() {
  let bi = 0, bd = 1e9;
  S.site.route.forEach((p, i) => { const d = Math.hypot(p.x - S.pos.x, p.z - S.pos.z) + Math.abs((p.y != null ? p.y : S.foot) - S.foot) * 3; if (d < bd) { bd = d; bi = i; } });
  return bi;
}
function walkRoute(dir) {
  const R = S.site.route; if (!R.length) return;
  // the route passes some places twice (down from the King's Chamber, on to the Queen's): remember where we are on it
  const ri = S.routeIdx, near = ri != null && R[ri] && (S.routeKeep || (Math.hypot(R[ri].x - S.pos.x, R[ri].z - S.pos.z) < 3 && Math.abs((R[ri].y != null ? R[ri].y : S.foot) - S.foot) < 1.5));
  S.routeKeep = false;
  let i = near ? ri : nearestRouteIndex();
  const path = []; let j = i + dir;
  // walk point by point to the next stop in that direction
  for (; j >= 0 && j < R.length; j += dir) {
    if (!path.length && Math.hypot(R[j].x - S.pos.x, R[j].z - S.pos.z) < 0.5) continue;   // already there (e.g. just through a portal): on to the next
    path.push({ x: R[j].x, z: R[j].z }); if (R[j].stop) break;
  }
  S.routeIdx = Math.max(0, Math.min(R.length - 1, j));
  if (!path.length) return;
  if (S.reduce) {           // reduced motion: jump straight there with a fade
    const last = R[i + dir * path.length] || path[path.length - 1];
    const p = path[path.length - 1];
    fadeThen(() => { for (const q of path) { let g = 0; while (g++ < 400 && Math.hypot(q.x - S.pos.x, q.z - S.pos.z) > 0.25) { const d = Math.hypot(q.x - S.pos.x, q.z - S.pos.z); tryMove((q.x - S.pos.x) / d * 0.2, (q.z - S.pos.z) / d * 0.2); } } S.pos.y = S.foot + (S.region ? S.region.eye : 1.62); if (last.yaw != null) S.yaw = last.yaw; manageSections(); locate(); S.dirty = true; });
    void p; return;
  }
  S.auto = path.shift(); S.route = path; paintRoute();
}
function jumpAlong(path) {
  for (const q of path) { let g = 0; while (g++ < 400 && Math.hypot(q.x - S.pos.x, q.z - S.pos.z) > 0.25) { const d = Math.hypot(q.x - S.pos.x, q.z - S.pos.z); if (!tryMove((q.x - S.pos.x) / d * Math.min(d, 0.2), (q.z - S.pos.z) / d * Math.min(d, 0.2))) break; } }
  S.eye = S.region ? S.region.eye : 1.62; S.pos.y = S.foot + S.eye; manageSections(); locate(); S.dirty = true;
}
function paintRoute() { const b = $("pg-walk"); if (b) b.setAttribute("aria-pressed", String(!!S.auto)); }

// ---------------------------------------------------------------- fades and jumps
function fadeThen(fn, done) {
  const f = $("mu-fade");
  if (S.reduce) { fn(); if (done) done(); return; }
  f.classList.add("on");
  setTimeout(() => { fn(); setTimeout(() => { f.classList.remove("on"); if (done) done(); }, 80); }, 330);
}
function goTo(id, done) {
  const sec = S.site.sections.find((s) => s.id === id) || S.site.sections[0];
  const st = sec.start;
  fadeThen(async () => { place(st.x, st.z, st.yaw, st.y); await loadSection(sec); }, done);
}

// ---------------------------------------------------------------- where am I
function locate() {
  const r = S.region, sec = r && S.site.sections.find((s) => s.id === r.section);
  const t = sec ? sec.name : "";
  if (t !== S.where) { S.where = t; if (ui()) $("mu-where").textContent = t; }   // hosted: the host's bar is its own
  // daylight only near the outside
  const out = r && r.outside ? 1 : 0, sky = (S.site && S.site.sky) || {};   // a site may give its own outdoor sky (default: desert)
  sun.intensity = out * (sky.sun || 1.5);
  if (sky.sunPos) sun.position.set(sky.sunPos[0], sky.sunPos[1], sky.sunPos[2]);
  hemi.intensity = out ? 1.5 : 0.45; hemi.color.set(out ? (sky.hemi || "#dfe6ee") : (sky.inHemi || "#8a7356")); lamp.color.set(sky.lamp || "#ffd7a0"); hemi.groundColor.set(out ? (sky.ground || "#b08a5a") : "#1a120a");
  scene.fog.color.set(out ? (sky.fog || "#cdb995") : "#050302"); scene.background.set(out ? (sky.bg || "#d9c7a3") : "#050302");
  scene.fog.near = out ? (sky.fogNear || 60) : 8; scene.fog.far = out ? (sky.fogFar || 700) : 46;
  const far = out && sky.far ? sky.far : 900; if (camera.far !== far) { camera.far = far; camera.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- lights: the nearest few lamps get the light pool
function updateLights() {
  const p = S.pos;
  const near = S.lightAnchors.filter((a) => a.s > 0).map((a) => [a, a.p.distanceToSquared(p)]).sort((a, b) => a[1] - b[1]).slice(0, pool.length);
  const tint = (S.site && S.site.sky && S.site.sky.pool) || "#ffc488";   // a site may give its working lights a colour; an anchor may give its own
  pool.forEach((l, i) => { const a = near[i]; if (a && a[1] < 26 * 26 && a[0].s > 0) { l.position.copy(a[0].p); l.intensity = 12 * a[0].s; l.distance = 16 * Math.max(0.8, a[0].s); l.color.set(a[0].c || tint); } else l.intensity = 0; });
}

// ---------------------------------------------------------------- info points and cards
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(cx, cy) {
  ndc.set(cx, cy); ray.setFromCamera(ndc, camera); ray.far = 14;
  const hits = ray.intersectObjects(S.hits.filter((h) => h.visible && h.parent && sectionVisible(h)), false);
  const walls = ray.intersectObjects(S.floors.concat(wallMeshes()), false);
  if (!hits.length) return null;
  if (walls.length && walls[0].distance < hits[0].distance - 0.25) return null;   // behind stone
  return hits[0].object.userData.info;
}
function sectionVisible(o) { let p = o; while (p) { if (p.visible === false) return false; p = p.parent; } return true; }
function wallMeshes() { const out = []; for (const s of S.site.sections) if (s.group && s.group.visible) s.group.traverse((o) => { if (o.isMesh && o.userData.wall) out.push(o); }); return out; }
function floorPoint(cx, cy) {
  ndc.set(cx, cy); ray.setFromCamera(ndc, camera); ray.far = 40;
  const h = ray.intersectObjects(S.floors.concat(wallMeshes()).filter((m) => sectionVisible(m)), false)[0];
  return h ? h.point : null;
}
// section modules register their clickable things through ctx.hit
function registerHit(obj, info, st) { obj.userData.info = info; (st || S).hits.push(obj); }

function linkBtn(href, label, ghost) { return `<a class="${ghost ? "ghost" : ""}" href="${esc(href)}">${esc(label)}</a>`; }
// the hover tag belongs to the view: a label or an examined object opening over it takes it down, so it never floats
// over a different object (museum fix batch item 6). The next frame on the site puts it back.
function clearHover() { S.hover = null; $("mu-tag").hidden = true; $("mu-reticle").classList.remove("on"); }
// the flat card's text for an info point and for a relic copy: one source for the card, the inspector and the headset's reading
// (honesty flags under the heading in both: the flat card, the relic inspector and the headset's plaque all show them)
const flagsHTML = (info) => (info.flags || []).map((f) => `<span class="mu-flag${f.soft ? " soft" : ""}">${esc(f.t)}</span>`).join("");
function cardBody(info) {
  const links = (info.links || []).map((l, i) => linkBtn(l.href, l.label, i > 0)).join("");
  const toggles = (info.toggle ? [info.toggle] : []).map((t) => `<button type="button" class="pg-toggle" data-outline="${esc(t.id)}" aria-pressed="${S.outlineOn[t.id] ? "true" : "false"}">${esc(S.outlineOn[t.id] ? t.off : t.on)}</button>`).join("");
  return `<p class="mu-cat">${esc(info.cat || S.site.title)}</p><h2 id="mu-card-h">${esc(info.title)}</h2>` +
    flagsHTML(info) +
    info.html +
    (info.diagram ? `<div class="pg-diagram">${info.diagram}</div>` : "") +
    (toggles ? `<div class="mu-actions">${toggles}</div>` : "") +
    (info.objects ? `<div class="mu-actions">${info.objects.map((o, i) => `<button type="button" class="pg-toggle" data-object="${i}">${esc(o.button)}</button>`).join("")}</div>` : "") +
    (links ? `<div class="mu-actions">${links}</div>` : "") +
    (info.sources ? `<p class="pg-src"><strong>Sources:</strong> ${info.sources}</p>` : "");
}
function relicBody(info) {
  const r = info.relic;
  return `<p class="mu-cat">${r.slug ? "Vault" : "Modelled copy"} · ${esc(r.category)}</p><h2 id="mu-card-h">${esc(r.title)}</h2>` +
    flagsHTML(info) + `<p class="mu-meta">${esc(r.held)} · ${esc(r.dated)}</p>` + info.html +
    (r.slug ? `<div class="mu-actions">${linkBtn("../vault/" + r.slug + ".html", "Open the Vault entry")}${linkBtn("../vault/" + r.slug + ".html#evidence", "The evidence, honestly", true)}</div>`
      : (info.links || []).length ? `<div class="mu-actions">${info.links.map((l, i) => linkBtn(l.href, l.label, i > 0)).join("")}</div>` : "") +
    (info.sources ? `<p class="pg-src"><strong>Sources:</strong> ${info.sources}</p>` : "");
}
const relicNote = (r) => r.note || "A modelled rendition, after the description in its Vault entry; not a replica. Its writing is illustrative marks. This object is shown here for comparison: it does not come from this site.";
function openCard(info) {
  if (!info) return;
  unlock(); clearHover();
  if (info.relic) { openRelic(info); return; }
  S.cardInfo = info;
  $("mu-card-body").innerHTML = cardBody(info);
  $("mu-card-wrap").hidden = false; S.cardAt = performance.now();
  $("mu-card").focus({ preventScroll: true });
}
function closeCard() { $("mu-card-wrap").hidden = true; S.dirty = true; renderer.domElement.focus(); }
async function openRelic(info) {
  const r = info.relic;
  // a site's own relic: its builder lives in the site's relics.js; hand it to the museum's inspector catalogue
  if (r.build) {
    const [own, cat] = await Promise.all([import(`./sites/${S.site.id}/relics.js?v=${S.site.version || 1}`), import("../museum/relics.js?v=3")]);
    if (!cat.CAT[r.id]) cat.CAT[r.id] = () => own[r.build]();
  }
  if (!S.insp) {
    const m = await import("../museum/inspect.js?v=12");
    S.insp = m.createInspector({ renderer, reduce: () => S.reduce, onClose: () => { S.keys.clear(); S.dirty = true; resize(); renderer.domElement.focus(); } });
    const cl = S.insp.el.querySelector('[data-i="close"]'); if (cl) cl.textContent = "Back to the site";
  }
  const html = relicBody(info);
  S.cardAt = performance.now();
  S.insp.open(r.kind || "tablet", html, relicNote(r), r.id);
}

// ---------------------------------------------------------------- the guide (accessible list)
function renderGuide() {
  const body = $("mu-guide-body");
  body.innerHTML = S.site.sections.filter((s) => !s.hidden).map((s) => {
    const items = S.site.info.filter((i) => i.section === s.id);
    return `<h3>${esc(s.name)}</h3><p class="tiny">${esc(s.blurb || "")}</p><ul><li><button type="button" data-go="${esc(s.id)}">Go to ${esc(s.short || s.name)}</button></li>` +
      items.map((i) => `<li><button type="button" data-info="${esc(i.id)}">${esc(i.title)}</button></li>`).join("") + "</ul>";
  }).join("") + `<h3>About this model</h3><ul><li><button type="button" data-info="about">How close is this to the real thing?</button></li></ul>`;
}
function toggleGuide(on) {
  const g = $("mu-guide"), show = on == null ? g.hidden : on;
  g.hidden = !show; $("mu-guide-btn").setAttribute("aria-expanded", String(show));
  if (show) { renderGuide(); unlock(); }
}

// ---------------------------------------------------------------- input
function lock() { if (touch || !$("mu-card-wrap").hidden) return; const c = renderer.domElement; if (c.requestPointerLock) { try { const p = c.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* not allowed */ } } }
function unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
function bindInput() {
  const c = renderer.domElement;
  if (HOST && S.snd) {
    // hosted, the page's own controls are the host's: the site's sound wakes on any tap or key
    ["pointerdown", "keydown", "touchstart"].forEach((ev) => on(document, ev, wakeSnd, { passive: true }));
  }
  // a hidden page pauses the site's sound and shown again it runs, hosted or on the site's own page (VR-STATUS 0e)
  on(document, "visibilitychange", () => { if (S.snd) S.snd.pause(document.hidden); });
  on(document, "pointerlockchange", () => { S.locked = document.pointerLockElement === c; $("mu-reticle").hidden = !S.locked; });
  on(document, "mousemove", (e) => { if (!S.locked || Math.abs(e.movementX) > 180 || Math.abs(e.movementY) > 180) return; S.yaw -= e.movementX * 0.0024; S.pitch = Math.max(-1.2, Math.min(1.48, S.pitch - e.movementY * 0.0024)); S.dirty = true; });
  let down = null;
  on(c, "pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now(), yaw: S.yaw, pitch: S.pitch, moved: false }; c.setPointerCapture(e.pointerId); c.focus(); });
  on(c, "pointermove", (e) => {
    if (!down || S.locked) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (Math.hypot(dx, dy) > 6) down.moved = true;
    if (down.moved) { S.yaw = down.yaw - dx * 0.005; S.pitch = Math.max(-1.1, Math.min(1.45, down.pitch - dy * 0.004)); S.dirty = true; }
  });
  on(c, "pointerup", (e) => {
    if (!down) return;
    const tap = !down.moved && performance.now() - down.t < 450; down = null;
    if (!tap) return;
    if (S.locked) { const inf = ui() && pick(0, 0); if (inf) openCard(inf); return; }
    const r = c.getBoundingClientRect(), cx = ((e.clientX - r.left) / r.width) * 2 - 1, cy = -((e.clientY - r.top) / r.height) * 2 + 1;
    const inf = ui() && pick(cx, cy); if (inf) { openCard(inf); return; }
    if (!touch && e.pointerType === "mouse") { lock(); return; }
    const fp = floorPoint(cx, cy), t = fp && tapTarget(fp);
    if (t) walkTo(alongPassage(t));
  });
  on(window, "keydown", (e) => {
    if (!$("mu-card-wrap").hidden) { if (e.key === "Escape") { e.preventDefault(); closeCard(); } return; }
    if (S.insp && S.insp.active) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(e.target.tagName)) return;
    if (e.key === "Escape" && !$("mu-guide").hidden) { toggleGuide(false); return; }
    if (!ui() && (e.code === "KeyE" || e.code === "KeyG" || e.key === "Enter")) return;   // hosted: no cards or guide yet
    if (e.code === "KeyE" || e.key === "Enter") { const inf = S.hover || pick(0, 0); if (inf) { e.preventDefault(); openCard(inf); } return; }
    if (e.code === "KeyG") { toggleGuide(); return; }
    if (e.code === "KeyN") { walkRoute(1); return; }
    if (e.code === "KeyB") { walkRoute(-1); return; }
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"].includes(e.code)) { if (e.code.startsWith("Arrow")) e.preventDefault(); S.keys.add(e.code); }
  });
  on(window, "keyup", (e) => S.keys.delete(e.code));
  on(window, "blur", () => S.keys.clear());
  on(document, "visibilitychange", () => { if (!document.hidden) S.dirty = true; });
  if (!ui()) return;   // hosted: the page's controls belong to the host
  $("mu-card-wrap").addEventListener("click", (e) => { if (performance.now() - (S.cardAt || 0) < 450) { e.preventDefault(); e.stopPropagation(); } }, true);
  $("mu-card-x").addEventListener("click", closeCard);
  $("mu-card-wrap").addEventListener("click", (e) => {
    if (e.target === $("mu-card-wrap")) { closeCard(); return; }
    const ob = e.target.closest("[data-object]");
    if (ob) { const inf = S.cardInfo && S.cardInfo.objects && S.cardInfo.objects[+ob.getAttribute("data-object")]; if (inf) { $("mu-card-wrap").hidden = true; openRelic(inf); } return; }
    const t = e.target.closest("[data-outline]");
    if (t) { const id = t.getAttribute("data-outline"); S.outlineOn[id] = !S.outlineOn[id]; if (S.outlines[id]) S.outlines[id].visible = S.outlineOn[id]; const inf = S.site.info.find((i) => i.toggle && i.toggle.id === id); if (inf) openCard(inf); S.dirty = true; }
  });
  $("mu-guide-btn").addEventListener("click", () => toggleGuide());
  $("mu-guide-x").addEventListener("click", () => toggleGuide(false));
  $("mu-guide-body").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-go")) { toggleGuide(false); goTo(b.getAttribute("data-go")); return; }
    const id = b.getAttribute("data-info"); const inf = id === "about" ? S.site.about : S.site.info.find((i) => i.id === id);
    if (inf) { if (inf.look) { S.yaw = inf.look[0]; S.pitch = inf.look[1]; } openCard(inf); }
  });
  $("pg-walk").addEventListener("click", () => walkRoute(1));
  $("pg-back").addEventListener("click", () => walkRoute(-1));
  $("mu-help-btn").addEventListener("click", () => { $("mu-intro").hidden = false; $("mu-enter").textContent = "Back to the site"; unlock(); });
  $("mu-motion-btn").addEventListener("click", () => setReduce(!S.reduce));
  // sound: woken by the first gesture (browsers require one); the button turns it off and on
  const sb = $("mu-sound-btn"), paintSound = () => { if (!sb) return; sb.setAttribute("aria-pressed", String(S.snd.on)); sb.querySelector(".mu-l").textContent = S.snd.on ? "Sound on" : "Sound off"; };
  if (sb) sb.addEventListener("click", () => { S.snd.wake(); S.snd.set(!S.snd.on); paintSound(); });
  paintSound();
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => document.addEventListener(ev, () => S.snd.wake(), { passive: true }));
  window.addEventListener("pageshow", () => { $("mu-fade").classList.remove("gold", "on"); S.portalT = false; });
}
function setReduce(v) { S.reduce = v; store.set("pg-rm", v ? "1" : "0"); $("mu-motion-btn").setAttribute("aria-pressed", String(v)); S.dirty = true; }

// ---------------------------------------------------------------- loop
let last = performance.now(), secT = 0, locT = 0, idle = 0;
function rafTick(now) { requestAnimationFrame(rafTick); tick(now); }   // the site's own page; hosted, the host's renderer.setAnimationLoop calls tick
function tick(now) {
  if (document.hidden) { last = now; return; }
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;   // never negative: a frame time can come before `last` when it is reset at a hand-over
  S.fps.n++; S.fps.t += dt; if (S.fps.t > 1) { S.fps.v = S.fps.n / S.fps.t; S.fps.n = 0; S.fps.t = 0; }
  if (S.insp && S.insp.active) { S.insp.render(dt); return; }
  if (XRM) {   // the headset (hosted): its own moving, every frame drawn
    if (!renderer.xr.isPresenting) return;
    if (!xrStep(dt)) return;
    if (!S.site) { renderer.render(scene, camera); return; }   // the site still downloading: the dark view, drawn
  }
  else if ($("mu-card-wrap").hidden && $("mu-intro").hidden) step(dt);
  secT += dt; if (secT > 0.3) { secT = 0; manageSections(); }
  locT += dt; if (locT > 0.25) { locT = 0; locate(); }
  idle += dt;
  if (S.motes) S.motes.update(dt, S.pos, !(S.region && S.region.outside) && !(S.region && S.region.section === "v"));
  if (S.snd) S.snd.update(dt, { outside: !!(S.region && S.region.outside), fan: (S.region && S.region.fan) || 0 });
  for (const a of S.anims) if (a.p.distanceTo(S.pos) < 25 && a.fx.group.parent && a.fx.group.parent.visible !== false) { if (a.fx.update(S.reduce ? 0 : dt)) S.dirty = true; }
  if (XRM) S.dirty = true;   // a headset needs a fresh frame every time; a skipped one reads as a freeze
  if (!S.dirty && (S.reduce || idle < 0.12)) return;   // like the museum: a fresh frame at least every 0.12 s
  idle = 0; S.dirty = false;
  if (!XRM) {   // in the headset the head poses the camera, inside its rig
    camera.position.copy(S.pos);
    camera.rotation.set(Math.max(-1.3, Math.min(1.5, S.pitch + S.lean)), S.yaw, 0, "YXZ");
  }
  updateLights();
  // markers face the camera and pulse gently
  const cq = XRM ? camera.getWorldQuaternion(xrQ) : camera.quaternion;
  for (const h of S.hits) if (h.userData.marker) { h.userData.marker.quaternion.copy(cq); }
  const inf = ui() && (S.locked || !touch) && $("mu-card-wrap").hidden ? pick(0, 0) : null;
  if (inf !== S.hover) {
    S.hover = inf; const tag = $("mu-tag");
    if (inf) { tag.innerHTML = `<kbd>${touch ? "tap" : "E"}</kbd>` + esc(inf.title); tag.hidden = false; } else tag.hidden = true;
    $("mu-reticle").classList.toggle("on", !!inf);
  }
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------- start
export async function start(siteId) {
  document.body.classList.add("is-3d");
  $("mu-intro").hidden = false;
  $("mu-keys").innerHTML = touch
    ? "<kbd>drag</kbd><span>look around</span><kbd>tap the floor</kbd><span>walk there</span><kbd>Walk on</kbd><span>follow the route to the next stop</span><kbd>tap a gold marker</kbd><span>read about what you see</span><kbd>Guide</kbd><span>every section and info point, and a way to jump there</span>"
    : "<kbd>click</kbd><span>look with the mouse (Esc to release)</span><kbd>W A S D</kbd><span>walk (arrows to turn, Shift to hurry)</span><kbd>N / B</kbd><span>walk on to the next stop / back</span><kbd>E</kbd><span>read the info point in view</span><kbd>G</kbd><span>the Guide: every section and info point</span>";
  $("mu-enter").disabled = true;
  try { initRenderer(); }
  catch (e) { $("mu-status").textContent = "Your browser could not start the 3D view. The Guide below lists everything this site holds."; showFallback(); return; }
  try {
    const mod = await import(`./sites/${siteId}/site.js?v=1`);
    S.site = mod.default; S.site.id = siteId;
    S.regions = S.site.regions; S.outlineOn = {};
  } catch (e) { console.error(e); $("mu-status").textContent = "This site could not be loaded."; showFallback(); return; }
  S.snd = createSound();
  bindInput(); setReduce(S.reduce);
  const first = S.site.sections[0], st = first.start;
  place(st.x, st.z, st.yaw, st.y);
  await loadSection(first);
  // draw every kind of stone the site uses while the visitor is still at the start, one kind per idle moment,
  // so that walking into a new section never waits for its textures; then fetch the next section
  const warm = (S.site.stones || []).slice(), idle = window.requestIdleCallback || ((f) => setTimeout(f, 120));
  const next = () => { if (!warm.length) { if (S.site.sections[1]) loadSection(S.site.sections[1]); return; } mat(warm.shift()); idle(next, { timeout: 600 }); };
  setTimeout(() => idle(next, { timeout: 600 }), 400);
  S.started = true; $("mu-bar").hidden = false; $("pg-nav").hidden = false;
  requestAnimationFrame(rafTick);
  $("mu-status").textContent = "";
  $("mu-enter").disabled = false;
  $("mu-enter").addEventListener("click", () => { $("mu-intro").hidden = true; store.set("pg-seen-" + siteId, "1"); renderer.domElement.focus(); if (!touch) lock(); S.dirty = true; });
  if (store.get("pg-seen-" + siteId) === "1") { $("mu-intro").hidden = true; renderer.domElement.focus(); } else $("mu-enter").focus();
}
function showFallback() { document.body.classList.remove("is-3d"); $("mu-intro").hidden = true; const d = $("pg-fallback"); if (d) d.hidden = false; }

// ---------------------------------------------------------------- hosted mode (inside another page, on its renderer)
const matsOf = (o) => (o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []);
const texOf = (m) => Object.values(m).filter((v) => v && v.isTexture).concat(m.uniforms ? Object.values(m.uniforms).map((u) => u && u.value).filter((v) => v && v.isTexture) : []);
// free the GPU memory of everything under root: geometries, and the materials and textures that `keep` does not also use
function freeAll(root, keep) {
  const done = new Set();
  const free = (m) => { if (done.has(m) || (keep && keep.has(m))) return; done.add(m); for (const t of texOf(m)) if (!done.has(t) && !(keep && keep.has(t))) { done.add(t); t.dispose(); } m.dispose(); };
  root.traverse((o) => { if (o.geometry && !done.has(o.geometry)) { done.add(o.geometry); o.geometry.dispose(); } matsOf(o).forEach(free); });
  return done;
}
export async function host(siteId, opts) {
  if (HOST) throw new Error("a site is already hosted");
  if (!opts || !opts.renderer) throw new Error("host() needs the host's renderer");
  HOST = { renderer: opts.renderer, onLeave: opts.onLeave || (() => {}), keep: opts.keep || null, saved: null, xr: opts.xr || null };
  S = fresh();
  if (opts.reduce != null) S.reduce = !!opts.reduce;   // the host's own reduced-motion setting
  // the site's own soundscape, on or off as the host's sound is (follow-up (ii)); a host that passes none keeps its own
  if (opts.sound) { S.snd = createSound({ on: !!opts.sound.on }); if (!document.hidden) wakeSnd(); }
  const mine = S;
  try {
    initRenderer();
    // in the headset the frames must never stop: the engine draws (dark) from here on, while the site downloads
    if (XRM) { last = performance.now(); renderer.setAnimationLoop(loopFn); }
    const mod = await import(`./sites/${siteId}/site.js?v=1`);
    if (mine !== S) return null;   // stopped while loading
    S.site = mod.default; S.site.id = siteId;
    S.regions = S.site.regions; S.outlineOn = {};
    bindInput();
    const first = S.site.sections[0], st = first.start;
    place(st.x, st.z, st.yaw, st.y);
    if (XRM) xrPlace(st.x, st.z, st.yaw);
    else { last = performance.now(); renderer.setAnimationLoop(loopFn); }
    secT = 0; locT = 0; idle = 0;
    await loadSection(first);
    if (mine !== S) return null;
    if (XRM) XRM.move.release();   // the first section is built: the view opens
    const warm = (S.site.stones || []).slice(), later = window.requestIdleCallback || ((f) => setTimeout(f, 120));
    const next = () => { if (mine !== S) return; if (!warm.length) { if (S.site.sections[1]) loadSection(S.site.sections[1]); return; } mat(warm.shift()); later(next, { timeout: 600 }); };
    setTimeout(() => later(next, { timeout: 600 }), 400);
    S.started = true; S.dirty = true;
  } catch (e) { stop(); throw e; }
  return { stop, state: () => window.__PG.state() };
}
// end a hosted visit: the host's renderer back as it was, the engine's listeners gone, the site's GPU memory freed
export function stop() {
  if (!HOST) return;
  const h = HOST, st = S;
  if (renderer) renderer.setAnimationLoop(null);
  st.ac.abort(); unlock();
  if (st.snd) st.snd.close();   // the site's sound ends with the visit
  // the headset: the controllers out of the site's rig (the host takes them back), the site's own move instance gone
  if (XRM) { if (XRM.read) XRM.read.dispose(); XRM.move.dispose(); XRM.rig.removeFromParent(); XRM = null; }
  if (scene) {
    // every material and texture the site drew with, while its sections are still in the scene; then drop them
    const keep = new Set();
    if (h.keep) h.keep.traverse((o) => matsOf(o).forEach((m) => { keep.add(m); texOf(m).forEach((t) => keep.add(t)); }));
    const done = freeAll(scene, keep);
    for (const m of st.used) if (!done.has(m)) freeAll({ traverse: (f) => f({ material: m }) }, keep).forEach((x) => done.add(x));   // sections dropped on the way
    if (st.site) for (const sec of st.site.sections) { if (sec.state === "built") dropSection(sec); else { sec.state = null; sec.ready = null; sec.group = null; } sec.wait = 0; sec.retryAt = 0; }
    for (const m of Object.values(MATS)) if (!done.has(m)) freeAll({ traverse: (f) => f({ material: m }) }, keep).forEach((x) => done.add(x));   // stones warmed but never placed
  }
  for (const k of Object.keys(MATS)) delete MATS[k];
  if (renderer && h.saved) { renderer.toneMappingExposure = h.saved.exposure; renderer.toneMapping = h.saved.toneMapping; renderer.outputColorSpace = h.saved.colorSpace; }
  HOST = null; S = fresh(); renderer = scene = camera = lamp = sun = hemi = null; pool = [];
}

// ---------------------------------------------------------------- the headset, hosted (D-C (c))
const loopFn = (t) => { try { tick(t); } catch (e) { setTimeout(() => { throw e; }); } };
// the next moment to build on: a frame on the page, or (in a headset, where the page's own frames may stop) a timer
const nextFrame = (r) => (renderer && renderer.xr && renderer.xr.isPresenting ? setTimeout(r, 0) : requestAnimationFrame(r));
const xrQ = new THREE.Quaternion(), xrV = new THREE.Vector3(), xrD = new THREE.Vector3(), xrRay = new THREE.Raycaster();
// the highest floor at (x, z) at or below height y, over every walkable region (portals included: they are floor too)
function xrFloorAt(x, z, y) {
  let best = null;
  for (const r of S.regions) { if (!r.contains(x, z)) continue; const f = r.floorAt(x, z); if (f <= y + 1e-6 && (best == null || f > best)) best = f; }
  return best;
}
// may the visitor stand at (x, z) on the floor at y, coming from (fx, fz)? On a region's floor; and a teleport (more than a
// stride) only where the stone does not stand between: a straight look from the head to a point over the landing is clear
function xrCanStand(x, z, fx, fz, y) {
  if (y == null || !S.regions.some((r) => r.contains(x, z) && Math.abs(r.floorAt(x, z) - y) < 0.05)) return false;
  if (Math.hypot(x - fx, z - fz) < 0.6) return true;
  camera.getWorldPosition(xrV);
  xrD.set(x, y + 0.5, z).sub(xrV); const len = xrD.length(); if (len < 1e-3) return true; xrD.divideScalar(len);
  xrRay.set(xrV, xrD); xrRay.far = len;
  const hit = xrRay.intersectObjects(S.floors.concat(wallMeshes()).filter((m) => sectionVisible(m)), false)[0];
  return !(hit && hit.distance < len - 0.15);
}
// ---- info points in the headset (follow-up (i)): the hand's ray, the reading's text, where its plaque may stand
// the stone a ray may meet (floors, walls, ceilings of the sections shown), gathered once a frame
function xrStone() { return XRM.stone || (XRM.stone = S.floors.concat(wallMeshes()).filter((m) => sectionVisible(m))); }
// the gold marker a hand points at first, not through stone: { ex, dist } (ex is the same object for the same info point)
const xrPickRay = new THREE.Raycaster();
function xrPick(o, d, far) {
  xrPickRay.set(o, d); xrPickRay.far = far; xrPickRay.camera = camera;   // the markers are sprites: they face the head
  const hits = xrPickRay.intersectObjects(S.hits.filter((m) => m.visible && m.parent && sectionVisible(m)), false);
  if (!hits.length) return null;
  const walls = xrPickRay.intersectObjects(xrStone(), false);
  if (walls.length && walls[0].distance < hits[0].distance - 0.25) return null;   // behind stone, as on the flat screen
  const info = hits[0].object.userData.info;
  let ex = XRM.exs.get(info);
  if (!ex) { ex = { data: { id: info.id, type: info.relic ? "relic" : "info" }, center: new THREE.Vector3(), info }; XRM.exs.set(info, ex); }
  hits[0].object.getWorldPosition(ex.center);
  return { ex, dist: hits[0].distance };
}
// the plaque's text: the flat card's (or, for a relic copy, the inspector's) own, honesty flags included (both carry them
// under the heading); what only the flat card can do is said, not dropped silently
function xrReading(ex) {
  const info = ex.info, rel = !!info.relic;
  const { blocks, links } = XRM.blocks(rel ? relicBody(info) : cardBody(info));
  const notes = [];
  if (rel) notes.push(relicNote(info.relic));
  if (info.diagram) notes.push("Its drawing is on this card on a flat screen.");
  if (info.toggle) notes.push(`On a flat screen this card can also ${info.toggle.on.charAt(0).toLowerCase() + info.toggle.on.slice(1)}.`);
  if (info.objects) notes.push(`On a flat screen its ${info.objects.length} objects can be turned over one at a time.`);
  if (rel) notes.push("On a flat screen it can be turned over and looked at closely.");
  return { blocks, links, held: false, note: notes.join(" ") || null };
}
// the stone at (x, z) around the visitor's height: the walkable floor there (or, off the regions, the stone under the
// eyes), and the underside of the stone over it (Infinity under open sky); null where there is no floor. A spot inside
// the masonry gives a floor and a top too: the plaque's sight test then refuses it
const xrUp = new THREE.Vector3(0, 1, 0), xrDown = new THREE.Vector3(0, -1, 0), xrO = new THREE.Vector3();
function xrSpot(x, z) {
  camera.getWorldPosition(xrV);
  let floor = xrFloorAt(x, z, xrV.y);
  if (floor == null) { xrO.set(x, xrV.y, z); xrRay.set(xrO, xrDown); xrRay.far = 6; const h = xrRay.intersectObjects(xrStone(), false)[0]; if (!h) return null; floor = h.point.y; }
  xrO.set(x, floor + 0.3, z); xrRay.set(xrO, xrUp); xrRay.far = 60;   // from a little over the floor, so the floor's own slab is not taken for a ceiling
  const t = xrRay.intersectObjects(xrStone(), false)[0];
  return { floor, top: t ? t.point.y : Infinity };
}
// is the straight line from a to b free of stone?
function xrSees(a, b) {
  xrD.subVectors(b, a); const len = xrD.length(); if (len < 1e-3) return true; xrD.divideScalar(len);
  xrRay.set(a, xrD); xrRay.far = len;
  const h = xrRay.intersectObjects(xrStone(), false)[0];
  return !(h && h.distance < len - 0.02);
}
function initXR(o) {
  const rig = new THREE.Group(); rig.name = "pg-xr-rig"; scene.add(rig);
  rig.add(camera);   // the head pose lands relative to the rig (docs/museum/xr.js); the lamp, a child of the camera, follows the head
  if (o.pose) { camera.position.copy(o.pose.p); camera.quaternion.copy(o.pose.q); }   // the head where it is now, until the next frame poses it
  rig.updateMatrixWorld(true);
  XRM = { rig, rigY: o.rigY || 0, eye: Math.max(0.9, Math.min(2.1, o.eye || 1.6)), duck: 0, upT: 0, ducks: 0, duckWalled: 0, inPortal: false, read: null, blocks: null, exs: new Map(), stone: null };
  XRM.move = o.createMove({ renderer, camera, rig, floorY: 0, floorAt: xrFloorAt, canStand: xrCanStand, sources: o.sources, onMoved: xrMoved,
    onTap: (c) => !!(XRM && XRM.read && XRM.read.tap(c)), onPanel: (c) => !!(XRM && XRM.read && XRM.read.onPanel(c)) });
  XRM.move.attach(); XRM.move.setWalk(!!o.walk);
  XRM.walked = XRM.move.debug.walked || 0;   // stick walking's distance so far: footsteps count from here
  // the site's sound also wakes on a trigger or grip (a headset's gestures are its controllers)
  const ses = renderer.xr.getSession && renderer.xr.getSession();
  if (ses && S.snd) for (const ev of ["selectstart", "squeezestart"]) on(ses, ev, wakeSnd);
  // the info points' readings (the museum's reading plaque, its own instance in this scene), when the host offers it
  if (o.read && o.read.create && o.read.blocks) {
    XRM.blocks = o.read.blocks;
    XRM.read = o.read.create({ camera, rig, scene, pick: xrPick, reading: xrReading, posture: o.posture || null,
      eye: () => { camera.getWorldPosition(xrV); return xrV.y - S.foot; },
      room: { foot: () => S.foot, at: xrSpot, see: xrSees } });
    XRM.read.attach(XRM.move.all);
  }
  XRM.move.darken();   // dark until the first section is built
}
// put the head at (x, z) on the floor there, facing yaw
function xrPlace(x, z, yaw) {
  const r = XRM.rig;
  r.updateMatrixWorld(true); camera.getWorldDirection(xrD);
  r.rotation.y += angDiff(yaw, Math.atan2(-xrD.x, -xrD.z)); r.updateMatrixWorld(true);
  camera.getWorldPosition(xrV);
  r.position.x += x - xrV.x; r.position.z += z - xrV.z;
  XRM.duck = xrDuckWant(); XRM.upT = 0;
  r.position.y = S.foot + XRM.rigY + XRM.duck; r.updateMatrixWorld(true);
  if (XRM.read) XRM.read.close();   // a reading stays where it was opened
  XRM.move.attach();   // the floor under the head, from here
  xrFollow();
}
// in a low passage the view comes down to its eye height (the flat screen's stooping); never up. The lowest passage height
// at the head or at the given reaches round it (on the floor the visitor stands on). A lower passage at a reach counts only
// when no stone stands between it and the head (a low passage just behind a thin wall is not one being stepped into): a
// line half a metre over the floor here to half a metre over the floor there, which keeps under a low ceiling and over a
// sloping floor. The line is drawn only for a reach that would lower the view, so most frames draw none
const xrDuckA = new THREE.Vector3(), xrDuckB = new THREE.Vector3();
function xrDuckWant(reach) {
  if (!S.region) return 0;
  let eye = S.region.eye;
  for (const n of reach || DUCK.SET) for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, x = S.pos.x + Math.cos(a) * n, z = S.pos.z + Math.sin(a) * n, r = regionAt(x, z, S.foot);
    if (!r || r.eye >= eye) continue;
    xrDuckA.set(S.pos.x, S.foot + 0.5, S.pos.z); xrDuckB.set(x, r.floorAt(x, z) + 0.5, z);
    if (xrSees(xrDuckA, xrDuckB)) eye = r.eye; else XRM.duckWalled++;
  }
  return Math.min(0, eye - XRM.eye);
}
// the view to the height wanted here, at once (called only at a dip's darkest moment)
function xrDuckNow() {
  if (!XRM) return;
  const d = xrDuckWant(DUCK.SET); XRM.rig.position.y += d - XRM.duck; XRM.duck = d; XRM.upT = 0; XRM.rig.updateMatrixWorld(true);
  XRM.ducks++;
}
// each headset frame: a lowering starts a dip at once; a rise waits until it has held for DUCK.HOLD. A dip refused (a
// teleport aiming or a dip already running) is asked again next frame; a teleport sets the height itself (xrMoved)
function xrDuckStep(dt) {
  if (xrDuckWant(DUCK.IN) - XRM.duck < -DUCK.DOWN) { XRM.upT = 0; XRM.move.dip(xrDuckNow); return; }
  if (xrDuckWant(DUCK.SET) - XRM.duck > DUCK.UP) { XRM.upT += dt; if (XRM.upT >= DUCK.HOLD) XRM.move.dip(xrDuckNow); }
  else XRM.upT = 0;
}
// where the head is: the visitor's place, floor and region follow it
function xrFollow() {
  camera.getWorldPosition(xrV); camera.getWorldDirection(xrD);
  S.pos.copy(xrV); S.foot = XRM.move.floor;
  if (Math.hypot(xrD.x, xrD.z) > 0.1) S.yaw = Math.atan2(-xrD.x, -xrD.z);
  const r = regionAt(S.pos.x, S.pos.z, S.foot); if (r) { S.region = r; S.eye = r.eye; }
}
// a teleport or a snap turn, at the dip's darkest moment: the view at the new place's height at once
function xrMoved() {
  xrFollow();
  const d = xrDuckWant(); XRM.rig.position.y += d - XRM.duck; XRM.duck = d; XRM.upT = 0; XRM.rig.updateMatrixWorld(true);
  manageSections(); locate();
}
// one headset frame: the controls, then the visitor follows the head; false once the visit has ended here
function xrStep(dt) {
  const h = HOST;
  XRM.move.update(dt);
  if (HOST !== h || !XRM) return false;
  xrFollow();
  // footsteps while stick walking, a step every 0.7 m as on the flat screen; a teleport or the head's own movement is silent
  const w = XRM.move.debug.walked || 0; if (!(w >= XRM.walked)) XRM.walked = w;
  S.stepDist = (S.stepDist || 0) + (w - XRM.walked); XRM.walked = w;
  if (S.stepDist > 0.7) { S.stepDist = 0; if (S.snd) S.snd.step((S.region && S.region.surface) || "stone"); }
  XRM.stone = null;   // this frame's stone, gathered once if a ray needs it
  if (XRM.read) XRM.read.update(dt, XRM.move.inputs);
  xrDuckStep(dt);
  // the site's golden portals: standing in one (on its floor) dips to dark and goes through; refused while a teleport's own
  // dip is clearing, so the next frame tries again; once through, nothing fires until the head has left every portal
  const pr = S.regions.find((r) => r.portal && r.contains(S.pos.x, S.pos.z) && Math.abs(r.floorAt(S.pos.x, S.pos.z) - S.foot) < STEP);
  if (!pr) XRM.inPortal = false;
  else if (!XRM.inPortal) {
    if (XRM.read) XRM.read.close();
    if (pr.href) { if (XRM.move.dip(() => { setTimeout(() => { if (HOST === h) h.onLeave(pr.href); }, 0); }, true)) XRM.inPortal = true; }   // back to the host, dark until it has the view
    else if (XRM.move.dip(() => xrGoTo(pr.portal), true)) XRM.inPortal = true;
  }
  return true;
}
// through one of the site's own portals: to that section's start, dark until it is built
function xrGoTo(id) {
  const sec = S.site.sections.find((s) => s.id === id) || S.site.sections[0], st = sec.start, mine = S;
  place(st.x, st.z, st.yaw, st.y); xrPlace(st.x, st.z, st.yaw);
  XRM.inPortal = false;   // the start is clear of every portal
  loadSection(sec).then(() => { if (mine === S && XRM) XRM.move.release(); });
}

window.__PG = {
  state: () => ({ x: +S.pos.x.toFixed(2), y: +S.pos.y.toFixed(2), z: +S.pos.z.toFixed(2), foot: +S.foot.toFixed(2), yaw: S.yaw, where: S.where, region: S.region && S.region.id, built: S.site ? S.site.sections.filter((s) => s.state === "built").map((s) => s.id) : [], busy: S.busy, ms: S.site ? Object.fromEntries(S.site.sections.filter((s) => s.ms).map((s) => [s.id, s.ms])) : {}, fps: Math.round(S.fps.v), calls: renderer ? renderer.info.render.calls : 0, tris: renderer ? renderer.info.render.triangles : 0, textures: renderer ? renderer.info.memory.textures : 0, geometries: renderer ? renderer.info.memory.geometries : 0, xr: XRM ? { held: XRM.move.held, duck: +XRM.duck.toFixed(3), ducks: XRM.ducks, duckWalled: XRM.duckWalled, floor: +XRM.move.floor.toFixed(3), rig: [XRM.rig.position.x, XRM.rig.position.y, XRM.rig.position.z, XRM.rig.rotation.y], walk: XRM.move.walk, ctrlInRig: XRM.move.all.filter((c) => c.parent === XRM.rig).length, move: Object.assign({}, XRM.move.debug) } : null }),
  // the headset (hosted): put the head at (x, z) facing yaw, through the same path as the site's portals; the floors and the stand rule
  xrPlace: (x, z, yaw, foot) => { if (!XRM) return false; place(x, z, yaw, foot); xrPlace(x, z, yaw); manageSections(); return true; },
  floorAt: (x, z, y) => xrFloorAt(x, z, y),
  canStand: (x, z, fx, fz, y) => (XRM ? xrCanStand(x, z, fx, fz, y) : null),
  // the headset's reading plaque (follow-up (i)): its state, where it stands, its picture; the info points' own positions
  xrRead: () => (XRM && XRM.read ? Object.assign({}, XRM.read.debug, { shown: XRM.read.panel.visible, pos: XRM.read.panel.position.toArray(), rot: [XRM.read.panel.rotation.x, XRM.read.panel.rotation.y], scale: XRM.read.panel.scale.x, rayCount: XRM.read.rays.length, raysOn: XRM.read.rays.filter((r) => r.line.parent).length }) : null),
  xrReadImage: () => (XRM && XRM.read ? XRM.read.image() : null),
  // the site's sound (follow-up (ii)): null when it has none (hosted without opts.sound)
  sound: () => (S.snd && S.snd.probe ? S.snd.probe() : null),
  // what a straight line from o towards p meets first: markers and stone, nearest first (the checks' own look from the eyes)
  xrPickDbg: (o, p) => { const a = new THREE.Vector3(...o), d = new THREE.Vector3(...p).sub(a).normalize(); xrPickRay.set(a, d); xrPickRay.far = 8; xrPickRay.camera = camera; const hs = xrPickRay.intersectObjects(S.hits.filter((m) => m.visible && m.parent && sectionVisible(m)), false); const ws = xrPickRay.intersectObjects(xrStone(), false); return { hits: hs.slice(0, 3).map((h) => [h.object.userData.info.id, +h.distance.toFixed(2)]), walls: ws.slice(0, 3).map((h) => [h.object.name, +h.distance.toFixed(2)]) }; },
  inPortal: (x, z, y) => S.regions.some((r) => r.portal && r.contains(x, z) && Math.abs(r.floorAt(x, z) - y) < STEP),
  xrReadPanel: () => (XRM && XRM.read ? XRM.read.panel : null),
  eyes: () => { const v = new THREE.Vector3(); camera.getWorldPosition(v); return [v.x, v.y, v.z]; },
  stone: () => S.floors.concat(wallMeshes()).filter((m) => sectionVisible(m)),
  xrReading: (id) => { const info = S.site.info.find((i) => i.id === id); return XRM && XRM.blocks && info ? xrReading({ info }) : null; },
  marker: (id) => { const h = S.hits.find((m) => m.userData.info && m.userData.info.id === id && m.parent); if (!h) return null; const v = new THREE.Vector3(); h.getWorldPosition(v); return [v.x, v.y, v.z]; },
  infoIds: () => S.site.info.map((i) => ({ id: i.id, section: i.section, relic: !!i.relic, pos: i.pos })),
  card: (id) => { const info = S.site.info.find((i) => i.id === id); return info ? (info.relic ? relicBody(info) : cardBody(info)) : null; },
  go: (id) => new Promise((res) => goTo(id, res)),
  place: (x, z, yaw, foot, pitch) => { place(x, z, yaw, foot); if (pitch != null) S.pitch = pitch; S.dirty = true; },
  look: (yaw, pitch) => { S.yaw = yaw; S.pitch = pitch; S.dirty = true; },
  walk: (dir) => walkRoute(dir),
  route: () => ({ auto: !!S.auto, left: S.route.length }),
  tap: (cx, cy) => { const fp = floorPoint(cx, cy), t = fp && tapTarget(fp); return t ? (walkTo(alongPassage(t)) ? t.r.id : "no way") : null; },
  walkTo: (x, z, y) => { const t = tapTarget({ x, z, y: y + 0.5 }); return t ? (walkTo(t) ? t.r.id : "no way") : null; },
  way: () => [S.auto, ...S.route].filter(Boolean).map((q) => [+q.x.toFixed(2), +q.z.toFixed(2)]),
  joins: () => [...joins()].map(([r, es]) => [r.id, es.map((e) => e.to.id)]),
  key: (code, ms) => { S.keys.add(code); return new Promise((r) => setTimeout(() => { S.keys.delete(code); r(); }, ms)); },
  open: (id) => openCard(S.site.info.find((i) => i.id === id) || S.site.about),
  close: () => closeCard(),
  outline: (id, on) => { S.outlineOn[id] = on; if (S.outlines[id]) S.outlines[id].visible = on; S.dirty = true; },
  ready: () => Promise.all(S.site.sections.filter((s) => s.state === "loading").map((s) => s.ready))
};
