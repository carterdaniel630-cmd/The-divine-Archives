// Choosing a Pilgrimage site in the VR headset (VR-STATUS 000b-1, "the site chooser").
// Carter's build yes, 2026-12-27 (handoff/decisions-2026-12-27-carter-1a-2-you-tell-me-vr-site-chooser.md, 1a): stepping
// into the golden arch in the headset shows the list of Pilgrimage sites as a panel in the headset; sites ready for the
// headset open in it (the Great Pyramid's pattern, D-C), the rest say "not in the headset yet". One arch, like the flat
// site list. Before this piece the arch opened the Great Pyramid straight away, the one site walkable in the headset.
// Spec: handoff/vr-comfort-brief.md §c.10–§c.14 (body ≥ 1.3°, titles ≥ 1.8°, reading distance 0.8–2.5 m, panel height and
// tilt), §d.15 (seated: heights re-anchor), §e.22 (nothing within 0.8 m of the eyes); the press is xr-move.js's (a press on
// a panel is always a press, never a teleport: PR #191); B closes, as the reading plaque (handoff/vr-interaction-spec.md
// §1 row 9).
//
// The panel is the reading plaque's look (a dark slab with cream lettering, xr-read.js), and stands where a reading would:
// app.js opens it inside the arch's dip to dark, with the visitor put a step in front of the arch facing it (where a visit
// hands back), so the panel stands between them and the arch, 1.4 m from the eyes, facing them, never head-locked. It
// lists every live Pilgrimage site, in the flat list's order, in two groups: "Walk it in the headset" (each a button:
// pointing at it lights it, a short trigger press opens that site) and "Not in the headset yet" (names only; a press on one
// does nothing). Sites still in preview are not listed (they are not open on the flat site either as a walk). A press
// anywhere off the panel, B on the right hand, walking more than 3.5 m from it or into it (closer than 0.6 m) closes it;
// walking back into the arch opens it again.
//
// Built on the first entry into VR only (app.js fetches this module only where the browser offers a VR session), so a
// phone or a computer without a headset never pays for it.
import * as THREE from "three";

export const SITES = {
  DIST: 1.4,                     // m from the eyes; text sized for it (Comfort §c.12: 0.8–2.5 m)
  W: 1.3, H: 1.05, PX: 768,      // panel, m; canvas pixels per metre (1.05 m tall since 000b-2, was 0.9: room for every live site)
  TILT: 8 * Math.PI / 180,       // tilted back when below eye level (§c.14: 5–10°)
  AWAY: 3.5,                     // m: closes when the visitor is farther than this from it
  INTO: 0.6,                     // m: closes when the visitor walks into it (nearer than this, on the floor)
  B: 5                           // xr-standard button index of B (right hand)
};

// the angle a cap height subtends at a distance, in degrees
export function capAngle(capMetres, dist) { return 2 * Math.atan(capMetres / 2 / dist) * 180 / Math.PI; }

// The two groups the panel shows. sites: the Pilgrimage list (window.PILGRIMAGE.sites); ready(id): may it open in the
// headset? Only live sites are listed, in the list's own order. Pure, so the checks can read it without a headset.
export function sitesList(sites, ready) {
  const live = (sites || []).filter((s) => s && s.status === "live");
  return { ready: live.filter((s) => ready(s.id)).map((s) => ({ id: s.id, name: s.name })), later: live.filter((s) => !ready(s.id)).map((s) => ({ id: s.id, name: s.name })) };
}

// Lay the groups out on the panel: the ready sites as buttons, one to a row while the whole list fits the panel that way,
// else two to a row (a name too long for half a row still takes the whole row); the rest as names in two columns (a
// name too long for its column taking the whole row).
// measure(font, text) → px. Returns { items, buttons, overflow, two }: items to draw ({ t, x, y, font, col }), buttons
// ({ id, x, y, w, h }) in canvas pixels, the first text that does not fit its place (or the content past the panel's
// foot), else null, and whether the buttons stand two to a row. (Before 000b-2 they stood one to a row whatever the
// count, on a 0.9 m panel: a second site ran the list past its foot, the review of #305, A1.)
export function sitesLayout(list, o) {
  const one = layOut(list, o, false);
  return one.overflow == null || !list.ready.length ? one : layOut(list, o, true);
}
function layOut(list, { measure, W, H, pad, body, title }, two) {
  const f = {
    title: `600 ${title}px Cinzel, Georgia, serif`,
    head: `600 ${body}px Georgia, serif`,
    name: `400 ${body}px Georgia, serif`,
    later: `italic 400 ${body}px Georgia, serif`,
    foot: `italic 400 ${body}px Georgia, serif`
  };
  const lh = Math.round(body * 1.32), bh = Math.round(body * 1.55), gap = Math.round(body * 0.45), inner = W - pad * 2, colGap = Math.round(body * 0.8), col = (inner - colGap) / 2;
  const room = (w) => w - body * 1.6;   // a button's name: its width less the inset and the chevron
  const items = [], buttons = [];
  let over = null, y = pad;
  const put = (t, x, yy, font, colr, rm) => { items.push({ t, x, y: yy, font, col: colr }); if (over == null && measure(font, t) > rm + 0.5) over = t; };
  y += Math.round(title * 1.1); put("THE PILGRIMAGE", pad, y, f.title, "#f3e6c8", inner);
  y += gap;
  if (list.ready.length) {
    y += lh; put("Walk it in the headset", pad, y - Math.round(lh * 0.22), f.head, "#c9a464", inner);
    let top = 0, c = 0;   // c: 1 while a row has its left button only
    const button = (s, x, w) => { buttons.push({ id: s.id, x, y: top, w, h: bh }); put(s.name, x + Math.round(body * 0.5), top + Math.round(bh * 0.7), f.name, "#f3e6c8", room(w)); };
    for (const s of list.ready) {
      const wide = !two || measure(f.name, s.name) > room(col) + 0.5;
      if (wide) {
        if (c) { y = top + bh; c = 0; }
        top = y + Math.round(gap * 0.5); button(s, pad, inner); y = top + bh;
      } else if (!c) { top = y + Math.round(gap * 0.5); button(s, pad, col); c = 1; }
      else { button(s, pad + col + colGap, col); y = top + bh; c = 0; }
    }
    if (c) y = top + bh;
    y += gap;
  }
  if (list.later.length) {
    y += lh; put("Not in the headset yet", pad, y - Math.round(lh * 0.22), f.head, "#c9a464", inner);
    // two to a row; a name too long for its column takes the whole row
    let c = 0;
    for (const s of list.later) {
      const wide = measure(f.later, s.name) > col + 0.5;
      if (wide && c) { y += lh; c = 0; }
      put(s.name, pad + c * (col + colGap), y + lh - Math.round(lh * 0.22), f.later, "#cdbb94", wide ? inner : col);
      if (wide || c) { y += lh; c = 0; } else c = 1;
    }
    if (c) y += lh;
  }
  y += gap + lh;
  put(list.ready.length ? "Point at a site and tap it  ·  B closes" : "No site is in the headset yet  ·  B closes", pad, y - Math.round(lh * 0.22), f.foot, "#c9a464", inner);
  if (over == null && y > H - pad * 0.5) over = "(the list runs past the panel's foot)";
  return { items, buttons, overflow: over, two };
}

// the panel's canvas in pixels, and its lettering sized for its reading distance (body ≥ 1.3°, titles ≥ 1.8°: Comfort
// §c.10; a cap height is about 0.69–0.7 of the font size); the same sizes the checks lay every list out at
export function panelSizes() {
  const capPx = (deg) => 2 * SITES.DIST * Math.tan(deg / 2 * Math.PI / 180) * SITES.PX;
  return { W: Math.round(SITES.W * SITES.PX), H: Math.round(SITES.H * SITES.PX), pad: 40, body: Math.ceil(capPx(1.4) / 0.69), title: Math.ceil(capPx(1.9) / 0.7) };
}

// camera, scene: the museum's own; sites(): the Pilgrimage list; ready(id): open in the headset?; onChoose(id): a press on
// a ready site's button (true if it went ahead; false keeps the panel open, e.g. a dip still clearing);
// posture(): "standing" | "seated"; eye(): eye height above the museum floor (null if not yet measured); floorY: the floor.
export function createXRSites({ camera, scene, sites, ready, onChoose, posture, eye, floorY = 0 }) {
  const dbg = { two: null, open: false, opens: 0, closes: 0, closedBy: null, presses: 0, chosen: null, refused: 0, idle: 0, hover: null, ready: null, later: null, overflow: null, bodyDeg: null, titleDeg: null, dist: null, minDist: null, y: null, posture: null, reanchors: 0, buttons: null };
  const { W, H: Hh, pad, body: bodyPx, title: titlePx } = panelSizes();
  dbg.bodyDeg = +capAngle(bodyPx * 0.69 / SITES.PX, SITES.DIST).toFixed(2);
  dbg.titleDeg = +capAngle(titlePx * 0.7 / SITES.PX, SITES.DIST).toFixed(2);

  const panel = new THREE.Group(); panel.name = "xr-sites"; panel.visible = false; scene.add(panel);
  let canvas = null, tex = null, face = null, live = false, lay = null, list = null, placedPosture = null, prevB = new Map();
  const head = new THREE.Vector3(), o = new THREE.Vector3(), q = new THREE.Quaternion(), d = new THREE.Vector3(), r = new THREE.Raycaster(), pt = new THREE.Vector3();

  function build() {
    if (canvas) return;
    canvas = document.createElement("canvas"); canvas.width = W; canvas.height = Hh;
    tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const back = new THREE.Mesh(new THREE.BoxGeometry(SITES.W + 0.06, SITES.H + 0.06, 0.04), new THREE.MeshBasicMaterial({ color: "#8a6a3a", fog: false, toneMapped: false }));
    back.position.z = -0.025;
    face = new THREE.Mesh(new THREE.PlaneGeometry(SITES.W, SITES.H), new THREE.MeshBasicMaterial({ map: tex, fog: false, toneMapped: false }));
    panel.add(back, face);
  }
  const measure = (font, t) => { const g = canvas.getContext("2d"); g.font = font; return g.measureText(t).width; };

  function draw() {
    if (!canvas || !lay) return;
    const g = canvas.getContext("2d");
    g.fillStyle = "#140c07"; g.fillRect(0, 0, W, Hh);
    g.strokeStyle = "#6b5230"; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, Hh - 16);
    for (const b of lay.buttons) {
      const on = dbg.hover === b.id;
      g.fillStyle = on ? "#3a2814" : "#21160c"; g.fillRect(b.x, b.y, b.w, b.h);
      g.strokeStyle = on ? "#e0b252" : "#8a6a3a"; g.lineWidth = on ? 6 : 3; g.strokeRect(b.x + 1.5, b.y + 1.5, b.w - 3, b.h - 3);
      g.fillStyle = on ? "#f3d68a" : "#c9a464"; g.font = `600 ${bodyPx}px Georgia, serif`; g.textAlign = "right"; g.textBaseline = "alphabetic";
      g.fillText("›", b.x + b.w - Math.round(bodyPx * 0.45), b.y + Math.round(b.h * 0.7));
    }
    g.textAlign = "left"; g.textBaseline = "alphabetic";
    for (const it of lay.items) { g.font = it.font; g.fillStyle = it.col; g.fillText(it.t, it.x, it.y); }
    tex.needsUpdate = true;
  }

  // the panel's centre height: a little below the eyes, inside the standing (1.35–1.55 m) or seated (0.9–1.1 m) band of
  // Comfort §c.14 (as the reading plaque), re-anchored whenever the posture changes
  function setY() {
    const p = posture ? posture() : "standing", e = eye ? eye() : null;
    const lo = p === "seated" ? 0.9 : 1.35, hi = p === "seated" ? 1.1 : 1.55, eh = e == null || !isFinite(e) ? (p === "seated" ? 1.2 : 1.62) : e;
    panel.position.y = floorY + Math.min(hi, Math.max(lo, eh - 0.2));
    camera.getWorldPosition(head);
    panel.rotation.x = panel.position.y < head.y ? -SITES.TILT : 0;
    placedPosture = p; dbg.posture = p; dbg.y = +panel.position.y.toFixed(3);
    panel.updateMatrixWorld(true);
    let m = Infinity; for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) { pt.set(u * SITES.W / 2, v * SITES.H / 2, 0); panel.localToWorld(pt); m = Math.min(m, pt.distanceTo(head)); }
    dbg.minDist = +m.toFixed(2);
  }

  // open the list toward (tx, tz) (the arch): DIST from the head along the line to it, facing the head
  function open(tx, tz) {
    if (!live) return false;
    build();
    list = sitesList(sites ? sites() : [], ready);
    lay = sitesLayout(list, { measure, W, H: Hh, pad, body: bodyPx, title: titlePx });
    dbg.ready = list.ready.map((s) => s.id); dbg.later = list.later.map((s) => s.id); dbg.overflow = lay.overflow; dbg.two = lay.two;
    camera.getWorldPosition(head);
    const yaw = Math.atan2(tx - head.x, tz - head.z);
    panel.position.set(head.x + Math.sin(yaw) * SITES.DIST, 0, head.z + Math.cos(yaw) * SITES.DIST);
    panel.rotation.set(0, 0, 0, "YXZ"); panel.rotation.y = yaw + Math.PI;   // its face (+z) toward the head
    setY();
    dbg.dist = SITES.DIST; dbg.hover = null; dbg.open = true; dbg.opens++; dbg.closedBy = null;
    panel.visible = true;
    draw();
    dbg.buttons = buttonsWorld();
    return true;
  }
  function close(by) {
    if (!dbg.open) return false;
    panel.visible = false; dbg.open = false; dbg.hover = null; dbg.closes++; dbg.closedBy = by || null;
    return true;
  }

  // each button's centre in the world (for the checks, which aim the stand-in controller at it)
  function buttonsWorld() {
    if (!lay) return [];
    panel.updateMatrixWorld(true);
    return lay.buttons.map((b) => { pt.set(((b.x + b.w / 2) / W - 0.5) * SITES.W, (0.5 - (b.y + b.h / 2) / Hh) * SITES.H, 0); panel.localToWorld(pt); return { id: b.id, c: [+pt.x.toFixed(3), +pt.y.toFixed(3), +pt.z.toFixed(3)] }; });
  }

  // where a hand's ray meets the panel's face: { id } of the button there (id null: the panel, off any button), or null
  function at(ctrl) {
    if (!panel.visible || !face) return null;
    ctrl.getWorldPosition(o); ctrl.getWorldQuaternion(q);
    r.set(o, d.set(0, 0, -1).applyQuaternion(q)); r.far = 6;
    const h = r.intersectObject(face, false)[0]; if (!h || !h.uv) return null;
    const px = h.uv.x * W, py = (1 - h.uv.y) * Hh;
    const b = lay && lay.buttons.find((k) => px >= k.x && px <= k.x + k.w && py >= k.y && py <= k.y + k.h);
    return { id: b ? b.id : null };
  }
  function hits(ctrl) { return live && at(ctrl) != null; }
  // a short trigger press: on a ready site's button, that site opens; elsewhere on the panel, nothing; off the panel, the
  // panel closes and the press goes on to whatever else it may be for (false)
  function tap(ctrl) {
    if (!live || !dbg.open) return false;
    const a = at(ctrl);
    if (!a) { close("tap"); return false; }
    dbg.presses++;
    if (!a.id) { dbg.idle++; return true; }
    if (onChoose && onChoose(a.id)) { dbg.chosen = a.id; } else dbg.refused++;
    return true;
  }

  function attach() { build(); live = true; close(); dbg.closes = 0; dbg.closedBy = null; prevB = new Map(); }
  function detach() { if (!live) return; close("detach"); live = false; }

  // ctrls / inputs: the connected hands ({ ctrl, source })
  function update(dt, inputs) {
    if (!live || !dbg.open) return;
    camera.getWorldPosition(head);
    let hov = null;
    for (const inp of inputs || []) { const a = at(inp.ctrl); if (a && a.id) { hov = a.id; break; } }
    if (hov !== dbg.hover) { dbg.hover = hov; draw(); }
    for (const inp of inputs || []) {
      const gp = inp.source && inp.source.gamepad, bb = !!(gp && gp.buttons && gp.buttons[SITES.B] && gp.buttons[SITES.B].pressed);
      if (inp.source && inp.source.handedness === "right" && bb && !prevB.get(inp.ctrl)) close("B");
      prevB.set(inp.ctrl, bb);
    }
    if (!dbg.open) return;
    if (posture && posture() !== placedPosture) { setY(); dbg.reanchors++; dbg.buttons = buttonsWorld(); }
    const fl = Math.hypot(head.x - panel.position.x, head.z - panel.position.z);
    if (fl > SITES.AWAY) close("away");
    else if (fl < SITES.INTO) close("into");
  }

  return { attach, detach, open, close, update, tap, hits, panel, debug: dbg, get isOpen() { return dbg.open; }, buttons: buttonsWorld, image: () => (canvas ? canvas.toDataURL("image/png") : null) };
}
