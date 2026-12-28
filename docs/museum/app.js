/* ==========================================================================
   THE DIVINE ARCHIVES — the Virtual Museum (museum.html)

   A walkable building generated from docs/museum/manifest.json, which
   tools/build-museum.js writes from the archive's data files. Layout (PLAN.md
   §3, option A): an entrance hall, the Rotunda of comparative themes, and a long
   Spine gallery with one wing per Age; each chapter is a room.

   Clicking a Vault case takes its object out of the glass (inspect.js): a close-up
   you can turn, zoom and open, with the object's label beside it.

   The Rotunda's dome is a planetarium (sky.js): the real sky over a site the
   archive writes about, whose constellations open cards like any exhibit.

   Everything here is procedural: walls, floors and props are built from
   primitives, and every picture on a wall is the archive's own SVG art
   (chapter plates, era emblems, Pantheon emblems) drawn onto a canvas. Label
   cards are DOM, not WebGL text, so they are readable by assistive technology.

   Units are metres; -z is north. Test hook: window.__MU.
   ========================================================================== */
import * as THREE from "three";
import { createSky } from "./sky.js?v=2";
import { createInspector } from "./inspect.js?v=12";
import { buildRelic, hasRelic } from "./relics.js?v=3";
import { buildReliquary } from "./reliquary.js?v=1";
import { createWorld } from "./world.js?v=18";
import { makeFauna } from "./fauna.js?v=25";
import { createSound } from "./sound.js?v=2";
import { portal as goldenPortal } from "../pilgrimage/portal.js?v=1";
import { createSecret } from "./secret.js?v=4";
import { createXR, probeXR, XRProbe } from "./xr.js?v=1";
import { createXRMove } from "./xr-move.js?v=13";
import { createArches, ARCH } from "./xr-arches.js?v=1";
import { createXRHeight } from "./xr-height.js?v=2";
import { createXRWalk } from "./xr-walk.js?v=3";
import { createStyle, styleOf } from "./style.js?v=16";
import { STATUES, PEDESTAL_H, loadStatue } from "./statues.js?v=2";
import { createPortals } from "./portals.js?v=1";

// ---------------------------------------------------------------- constants
const EYE = 1.62, RADIUS = 0.3, WALK = 3.0, RUN = 6.0;
const ROOM_W = 13, ROOM_D = 14, ROOM_H = 5.4, DOOR_W = 2.6, DOOR_H = 3.3;
const COR_W = 4, COR_H = 4.6, SPINE_HALF = 4, SPINE_H = 7.6, WING_DOOR = 4, WING_DOOR_H = 4.2;
const HALL = { x0: -9, x1: 9, z0: 0, z1: 14, h: 7 };
const ROT = { cx: 0, cz: -14, r: 12, h: 8 };
const SPINE_Z0 = ROT.cz - ROT.r;               // -26
const WING_Z0 = -44, WING_STEP = 16;
const GOLD = "#e7c680", GOLD_DIM = "#c79a54";
const FETCH_NEAR = 30, BUILD_NEAR = 14, DROP_FAR = 48, SHOW_FAR = 36, ROOM_SHOW = 9, SIGN_FAR = 26;

const $ = (id) => document.getElementById(id);
const store = {
  get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
  sget(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
  sset(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
};
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const touch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

// ---------------------------------------------------------------- state
const S = {
  manifest: null, rooms: {}, eras: {}, wings: {}, detail: {}, loading: {},
  pos: new THREE.Vector3(0, EYE, 11), yaw: 0, pitch: 0,
  keys: new Set(), locked: false, auto: null, hover: null, card: null,
  reduce: store.get("mu-rm") === "1" || (store.get("mu-rm") == null && mqReduce.matches),
  where: "", dirty: true, started: false, regions: [], exhibits: [], lampAnchors: [], areas: [], relicQ: [], snd: createSound()
};

// ---------------------------------------------------------------- renderer
// the museum's sky light and the lightning in its skylights (colour of the sky side, of the ground side, strength)
const HEMI = { sky: "#8a6a44", ground: "#1a120a", i: 1.3 }, FLASH = { sky: "#c4d2ff", ground: "#262a3a", i: 2.4 };
let renderer, scene, camera, lantern, pool = [], lit = [], lampPoints, flashLight, hemi;
function initRenderer() {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("webgl2", { antialias: !touch, powerPreference: "high-performance", xrCompatible: true });   // xrCompatible: ready for a VR session (xr.js) without a context reset
  if (!ctx) throw new Error("WebGL2 is not available");
  renderer = new THREE.WebGLRenderer({ canvas, context: ctx, antialias: !touch });
  // phones draw at 1 pixel per CSS pixel: about half the fill work of 1.5 (advisory briefs 10-15/10-16, Item 9)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touch ? 1 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  renderer.localClippingEnabled = true;              // the planetarium clips its lines at the horizon
  canvas.setAttribute("tabindex", "0");
  canvas.setAttribute("aria-label", "The museum in 3D. Use the Room guide button for an accessible list of this room's exhibits.");
  $("mu-stage").appendChild(canvas);
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#0b0704");
  scene.fog = new THREE.Fog("#0b0704", 10, 52);
  camera = new THREE.PerspectiveCamera(touch ? 70 : 64, 1, 0.05, 140);
  scene.add(camera);
  hemi = new THREE.HemisphereLight(HEMI.sky, HEMI.ground, HEMI.i); scene.add(hemi);
  flashLight = new THREE.HemisphereLight(FLASH.sky, FLASH.ground, 0); scene.add(flashLight);   // lightning in the skylights
  scene.add(new THREE.AmbientLight("#40301f", 0.6));
  lantern = new THREE.PointLight("#ffa65a", 2.8, 7, 1.6);   // the visitor's own light: a dim hand-held torch (it flickers, see updateLights)
  camera.add(lantern);
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight("#ffb46a", 0, 22, 1.6); scene.add(l); pool.push(l); }
  lit = pool;
  resize();
  window.addEventListener("resize", resize);
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  S.dirty = true;
}

// ---------------------------------------------------------------- procedural textures
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return t;
}
function noise(g, w, h, n, a, colors) {
  for (let i = 0; i < n; i++) { g.fillStyle = colors[i % colors.length]; g.globalAlpha = Math.random() * a; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 3); }
  g.globalAlpha = 1;
}
const TEX = {};
function makeTextures() {
  TEX.floor = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = "#3a2c1e"; g.fillRect(0, 0, w, h);
    const s = w / 2;
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
      const v = 44 + Math.random() * 16; g.fillStyle = `rgb(${v + 14},${v + 2},${v - 12})`;
      g.fillRect(x * s + 3, y * s + 3, s - 6, s - 6);
    }
    noise(g, w, h, 9000, 0.22, ["#1d140c", "#6a5438", "#2b2015"]);
    g.strokeStyle = "rgba(15,10,5,.9)"; g.lineWidth = 5; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(s, 0); g.lineTo(s, h); g.moveTo(0, s); g.lineTo(w, s); g.stroke();
  }, true);
  TEX.wall = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = "#5a4630"; g.fillRect(0, 0, w, h);
    const rows = 4, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * w / 4;
      for (let x = -w / 2; x < w; x += w / 2) {
        const v = 78 + Math.random() * 18; g.fillStyle = `rgb(${v + 18},${v + 2},${v - 20})`;
        g.fillRect(x + off + 3, r * rh + 3, w / 2 - 6, rh - 6);
      }
    }
    noise(g, w, h, 12000, 0.18, ["#3b2c1c", "#9c8058", "#4a3825"]);
  }, true);
  TEX.dado = canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = "#2a1c10"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#1a1008"; g.lineWidth = 2; for (let x = 0; x < w; x += 64) { g.strokeRect(x + 6, 8, 52, h - 16); }
    noise(g, w, h, 1500, 0.2, ["#120a04", "#4a3420"]);
  }, true);
  TEX.ceil = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#1b120a"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#3a2816"; g.lineWidth = 10; g.strokeRect(0, 0, w, h);
    g.strokeStyle = "#2a1c0f"; g.lineWidth = 4; g.strokeRect(24, 24, w - 48, h - 48);
    noise(g, w, h, 1500, 0.2, ["#0e0804", "#3c2a18"]);
  }, true);
  // the hall and the Spine: a night-blue vault scattered with gilded stars
  const starVault = (g, w, h, gold) => {
    g.fillStyle = gold ? "#000" : "#172a5e"; g.fillRect(0, 0, w, h);
    if (!gold) { const r = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7); r.addColorStop(0, "rgba(40,60,110,.35)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); }
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 900; i++) { const x = rnd() * w, y = rnd() * h, a = 0.25 + rnd() * 0.6; g.fillStyle = gold ? `rgba(255,236,200,${a * 0.6})` : `rgba(210,220,255,${a * 0.5})`; g.fillRect(x, y, 1.4, 1.4); }
    const star5 = (x, y, r) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.42 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
    seed = 11;
    for (let i = 0; i < 26; i++) { const x = 24 + rnd() * (w - 48), y = 24 + rnd() * (h - 48), r = 9 + rnd() * 9; g.fillStyle = gold ? "#ffd98a" : "#d9ad52"; star5(x, y, r); if (!gold) { g.fillStyle = "rgba(255,240,190,.5)"; star5(x - 1, y - 1, r * 0.45); } }
  };
  TEX.vault = canvasTex(1024, 1024, (g, w, h) => starVault(g, w, h, false), true);
  TEX.vaultGlow = canvasTex(1024, 1024, (g, w, h) => starVault(g, w, h, true), true);
  TEX.vault.repeat.set(0.37, 0.37); TEX.vaultGlow.repeat.set(0.37, 0.37);   // one tile per ~8 m, so the pattern hardly repeats
  TEX.glow = canvasTex(64, 64, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, "rgba(255,214,150,1)"); r.addColorStop(0.25, "rgba(255,170,90,.55)"); r.addColorStop(1, "rgba(255,140,60,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  TEX.mosaic = canvasTex(512, 384, (g, w, h) => {
    g.fillStyle = "#c9b48c"; g.fillRect(0, 0, w, h);
    const cols = ["#8c3b24", "#d8c9a3", "#3d3020", "#a0763e", "#6f5a3a"];
    for (let y = 0; y < h; y += 8) for (let x = 0; x < w; x += 8) {
      const cx = x - w / 2, cy = y - h / 2, d = Math.hypot(cx, cy);
      const ring = Math.floor(d / 34) % 5;
      g.fillStyle = (Math.abs(cx) < 6 || Math.abs(cy) < 6) && d < 150 ? cols[2] : cols[(ring + ((x + y) / 8) % 2) % cols.length];
      g.fillRect(x + 1, y + 1, 6, 6);
    }
    g.strokeStyle = "#3d3020"; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
  });
}
const MAT = {};
function makeMaterials() {
  MAT.floor = new THREE.MeshLambertMaterial({ map: TEX.floor });
  MAT.wall = new THREE.MeshLambertMaterial({ map: TEX.wall, side: THREE.DoubleSide });
  MAT.dado = new THREE.MeshLambertMaterial({ map: TEX.dado, side: THREE.DoubleSide });
  MAT.ceil = new THREE.MeshLambertMaterial({ map: TEX.ceil, side: THREE.DoubleSide });
  MAT.vault = new THREE.MeshLambertMaterial({ map: TEX.vault, emissive: "#ffffff", emissiveMap: TEX.vaultGlow, emissiveIntensity: 0.55, side: THREE.DoubleSide });
  MAT.bronze = new THREE.MeshPhongMaterial({ color: "#5a3e22", specular: "#8f6c40", shininess: 30, emissive: "#0e0803" });
  MAT.frame = new THREE.MeshLambertMaterial({ color: "#3a2614" });
  MAT.stone = new THREE.MeshLambertMaterial({ color: "#6d5a44" });
  MAT.darkstone = new THREE.MeshLambertMaterial({ color: "#2a1f16" });
  MAT.wood = new THREE.MeshLambertMaterial({ color: "#4a2f1a" });
  MAT.glass = new THREE.MeshPhongMaterial({ color: "#cfe2e6", specular: "#ffffff", shininess: 120, transparent: true, opacity: 0.13, depthWrite: false });
  MAT.parch = new THREE.MeshLambertMaterial({ color: "#d9c79f" });
  MAT.leather = new THREE.MeshLambertMaterial({ color: "#5a2f1c" });
  MAT.gold = new THREE.MeshPhongMaterial({ color: "#c9a04c", specular: "#fff0c0", shininess: 80, emissive: "#2a1a06" });
  MAT.clay = new THREE.MeshLambertMaterial({ color: "#a6784c" });
  MAT.bone = new THREE.MeshLambertMaterial({ color: "#d8cdb2" });
  MAT.linen = new THREE.MeshLambertMaterial({ color: "#d9d0bb" });
  MAT.verdigris = new THREE.MeshPhongMaterial({ color: "#3f6f5c", specular: "#b8d8c0", shininess: 30 });
  MAT.flame = new THREE.MeshBasicMaterial({ color: "#ffd08a" });
  MAT.hit = new THREE.MeshBasicMaterial({ visible: false });
}

// text on a canvas (signs, plaques, lecterns)
function textTex(lines, o) {
  o = Object.assign({ w: 512, h: 128, bg: "#1c130b", fg: GOLD, sub: "#b79d74", size: 44, font: "Cinzel", frame: true }, o || {});
  return canvasTex(o.w, o.h, (g, w, h) => {
    g.fillStyle = o.bg; g.fillRect(0, 0, w, h);
    if (o.frame) { g.strokeStyle = GOLD_DIM; g.lineWidth = Math.max(3, w / 160); g.strokeRect(g.lineWidth * 1.5, g.lineWidth * 1.5, w - g.lineWidth * 3, h - g.lineWidth * 3); }
    g.textAlign = "center"; g.textBaseline = "middle";
    const n = lines.length, lh = h / (n + 1);
    lines.forEach((ln, i) => {
      const main = i === 0;
      let size = main ? o.size : Math.round(o.size * 0.58);
      g.font = `${main ? 600 : 500} ${size}px ${o.font}, Georgia, serif`;
      while (g.measureText(ln).width > w * 0.9 && size > 10) { size -= 2; g.font = `${main ? 600 : 500} ${size}px ${o.font}, Georgia, serif`; }
      g.fillStyle = main ? o.fg : o.sub;
      g.fillText(ln, w / 2, lh * (i + 1) + (n === 1 ? 0 : (i === 0 ? -lh * 0.1 : lh * 0.1)));
    });
  });
}
// the archive's SVG art onto a canvas
function svgTex(svg, o) {
  o = Object.assign({ size: 512, bg: "#16100a", pad: 0.12, round: false, rim: true }, o || {});
  const c = document.createElement("canvas"); c.width = c.height = o.size;
  const g = c.getContext("2d");
  const paint = () => {
    g.fillStyle = o.bg; g.fillRect(0, 0, o.size, o.size);
    const r = g.createRadialGradient(o.size / 2, o.size * 0.4, 0, o.size / 2, o.size / 2, o.size * 0.7);
    r.addColorStop(0, "rgba(90,60,30,.35)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, o.size, o.size);
  };
  paint();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (svg) {
    const img = new Image();
    img.onload = () => {
      const p = o.size * o.pad;
      g.drawImage(img, p, p, o.size - 2 * p, o.size - 2 * p);
      t.needsUpdate = true; S.dirty = true;
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  return t;
}

// ---------------------------------------------------------------- geometry helpers
function quad(ax, az, bx, bz, y0, y1, uScale, vScale) {
  const len = Math.hypot(bx - ax, bz - az), nx = (bz - az) / len, nz = -(bx - ax) / len;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az], 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz], 3));
  const us = uScale || 2, vs = vScale || 2;
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, y0 / vs, len / us, y0 / vs, len / us, y1 / vs, 0, y1 / vs], 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}
function flat(x0, x1, z0, z1, y, down, s) {
  const g = new THREE.BufferGeometry(), sc = s || 2;
  g.setAttribute("position", new THREE.Float32BufferAttribute([x0, y, z0, x1, y, z0, x1, y, z1, x0, y, z1], 3));
  const ny = down ? -1 : 1;
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, ny, 0, 0, ny, 0, 0, ny, 0, 0, ny, 0], 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([x0 / sc, z0 / sc, x1 / sc, z0 / sc, x1 / sc, z1 / sc, x0 / sc, z1 / sc], 2));
  g.setIndex(down ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]);
  return g;
}
function merge(list) {
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
  const cellA = list[0] && list[0].attributes.aCell ? new Float32Array(nv * 4) : null;   // the floor atlas's cell (style.js)
  let ov = 0, oi = 0;
  for (const g of list) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, ov * 3); nor.set(g.attributes.normal.array, ov * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, ov * 2);
    if (cellA && g.attributes.aCell) cellA.set(g.attributes.aCell.array, ov * 4);
    if (g.index) { const a = g.index.array; for (let i = 0; i < a.length; i++) idx[oi + i] = a[i] + ov; oi += a.length; }
    else { for (let i = 0; i < c; i++) idx[oi + i] = ov + i; oi += c; }
    ov += c; g.dispose();
  }
  const m = new THREE.BufferGeometry();
  m.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  m.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  m.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  if (cellA) m.setAttribute("aCell", new THREE.BufferAttribute(cellA, 4));
  m.setIndex(new THREE.BufferAttribute(idx, 1));
  m.computeBoundingSphere(); m.computeBoundingBox();
  return m;
}
function boxAt(w, h, d, x, y, z, rotY) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rotY) g.rotateY(rotY);
  g.translate(x, y, z);
  return g;
}

// ---------------------------------------------------------------- collision (circle vs wall segments, hashed)
const SEGS = [], GRID = new Map(), CELL = 8;
const WALLS = [];      // the building's own walls (no columns, cases or fittings), for tools/xr-portal-check.js
function addSeg(ax, az, bx, bz, owner) {
  const s = [ax, az, bx, bz]; SEGS.push(s);
  if (owner) owner.push(s);
  const x0 = Math.floor(Math.min(ax, bx) / CELL), x1 = Math.floor(Math.max(ax, bx) / CELL);
  const z0 = Math.floor(Math.min(az, bz) / CELL), z1 = Math.floor(Math.max(az, bz) / CELL);
  for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) { const k = i + "," + j; if (!GRID.has(k)) GRID.set(k, []); GRID.get(k).push(s); }
}
function collide(p) {
  for (let iter = 0; iter < 3; iter++) {
    const ci = Math.floor(p.x / CELL), cj = Math.floor(p.z / CELL);
    for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) {
      const list = GRID.get(i + "," + j); if (!list) continue;
      for (const s of list) {
        const dx = s[2] - s[0], dz = s[3] - s[1], L2 = dx * dx + dz * dz;
        let t = L2 ? ((p.x - s[0]) * dx + (p.z - s[1]) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t));
        const cx = s[0] + t * dx, cz = s[1] + t * dz, ex = p.x - cx, ez = p.z - cz, d = Math.hypot(ex, ez);
        if (d < RADIUS && d > 1e-6) { const push = (RADIUS - d) / d; p.x += ex * push; p.z += ez * push; }
      }
    }
  }
}

// ---------------------------------------------------------------- building
// bucket of geometry per "zone" (entrance, rotunda, spine, each wing) merged into a few meshes
const ZONES = {};
function zone(id) {
  if (!ZONES[id]) ZONES[id] = { id, floor: [], floorBy: {}, wall: [], dado: [], ceil: [], trim: [], segs: [], group: new THREE.Group(), box: new THREE.Box3() };
  return ZONES[id];
}
// a straight wall with door gaps; gaps are [start, end] distances along the wall
function wall(z, ax, az, bx, bz, h, gaps, doorH) {
  const len = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / len, uz = (bz - az) / len;
  const pts = [0]; (gaps || []).slice().sort((a, b) => a[0] - b[0]).forEach((g) => pts.push(g[0], g[1])); pts.push(len);
  const P = (t) => [ax + ux * t, az + uz * t];
  for (let i = 0; i < pts.length; i += 2) {
    const [x0, z0] = P(pts[i]), [x1, z1] = P(pts[i + 1]);
    if (pts[i + 1] - pts[i] < 0.01) continue;
    z.wall.push(quad(x0, z0, x1, z1, 0, h));
    z.dado.push(quad(x0, z0, x1, z1, 0, 0.95, 2, 0.95));
    addSeg(x0, z0, x1, z1); WALLS.push([x0, z0, x1, z1]);
  }
  for (let i = 1; i < pts.length - 1; i += 2) {
    const [x0, z0] = P(pts[i]), [x1, z1] = P(pts[i + 1]), dh = doorH || DOOR_H;
    z.wall.push(quad(x0, z0, x1, z1, dh, h));
    // bronze door frame
    const ang = Math.atan2(ux, uz) + Math.PI / 2;
    z.trim.push(boxAt(0.16, dh, 0.42, x0, dh / 2, z0, ang), boxAt(0.16, dh, 0.42, x1, dh / 2, z1, ang));
    z.trim.push(boxAt(Math.hypot(x1 - x0, z1 - z0) + 0.16, 0.16, 0.42, (x0 + x1) / 2, dh, (z0 + z1) / 2, ang));
  }
}
function rect(z, x0, x1, z0, z1, h, hole, floorKind) {
  const F = floorKind ? (z.floorBy[floorKind] = z.floorBy[floorKind] || []) : z.floor;   // a period floor (style.js) or the museum's own
  if (!hole) F.push(flat(x0, x1, z0, z1, 0, false));
  else {                                  // a floor round a pit (world.js fills it: under glass, or ground at your feet)
    F.push(flat(x0, x1, z0, hole.z0, 0, false), flat(x0, x1, hole.z1, z1, 0, false), flat(x0, hole.x0, hole.z0, hole.z1, 0, false), flat(hole.x1, x1, hole.z0, hole.z1, 0, false));
  }
  z.ceil.push(flat(x0, x1, z0, z1, h, true, 3));
  z.box.expandByPoint(new THREE.Vector3(x0, 0, z0)); z.box.expandByPoint(new THREE.Vector3(x1, h, z1));
}
function finishZones() {
  for (const z of Object.values(ZONES)) {
    const ceil = z.id === "hall" || z.id === "spine" ? MAT.vault : MAT.ceil;
    for (const [k, mat] of [["floor", MAT.floor], ["wall", MAT.wall], ["dado", MAT.dado], ["ceil", ceil], ["trim", MAT.frame]]) {
      if (!z[k].length) continue;
      const m = new THREE.Mesh(merge(z[k]), mat); m.matrixAutoUpdate = false; z.group.add(m); z[k] = [];
    }
    // the visual pass's period floors: all of a wing's in one mesh with one atlas material
    // the visual pass: the wing's floor and corridor lamps go with the wing; the symbol wall, painted light and room fittings
    // live in one group shown only when the visitor is in that wing or in the Spine by its door (other wings are behind
    // walls, and would only cost draw calls)
    const DG = z.decorGroup = new THREE.Group(); DG.name = "decor-" + z.id; z.group.add(DG);
    const kinds = Object.keys(z.floorBy).filter((k) => z.floorBy[k].length);
    if (kinds.length) {
      const A = S.style.floorAtlas(kinds), all = [];
      for (const k of kinds) for (const g of z.floorBy[k]) { const n = g.attributes.position.count, a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set(A.cell[k], i * 4); g.setAttribute("aCell", new THREE.BufferAttribute(a, 4)); all.push(g); }
      const m = new THREE.Mesh(merge(all), A.material); m.matrixAutoUpdate = false; z.group.add(m); z.floorBy = {};
    }
    for (const d of z.decor || []) DG.add(d);
    // the visual pass's fittings, kerbs and painted light, one mesh per material: the corridor's in the wing,
    // each room's in its own group, drawn only when the visitor is in or near that room (as its exhibits are)
    const meshes = (parts, into) => {
      const byMat = new Map(); for (const [g, m] of parts) { if (!byMat.has(m)) byMat.set(m, []); byMat.get(m).push(g.index ? g : g.toNonIndexed()); }
      for (const [m, list] of byMat) { const mesh = new THREE.Mesh(merge(list), m); mesh.matrixAutoUpdate = false; mesh.renderOrder = m.userData.ro || 0; (typeof into === "function" ? into(m) : into).add(mesh); }
    };
    meshes(z.decorParts || [], (m) => (m.userData.ro === 2 ? DG : z.group)); z.decorParts = [];   // painted light (ro 2) near only
    z.decorRooms = Object.entries(z.roomParts || {}).map(([id, r]) => { const g = new THREE.Group(); g.name = "decor-" + id; meshes(r.parts, g); DG.add(g); return { id, group: g, box: r.box }; });
    z.roomParts = {};
    scene.add(z.group);
  }
}
function region(id, label, x0, x1, z0, z1, extra) { S.regions.push(Object.assign({ id, label, x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) }, extra || {})); }
function lamp(x, y, z, strength, flame) { S.lampAnchors.push({ p: new THREE.Vector3(x, y, z), s: strength || 1, flame: !!flame, k: S.lampAnchors.length }); }
// the visual pass (style.js): kerb, fittings, painted light and symbol wall for an area that has one
function decorate(z, areaId, info) {
  const d = S.style.decorate(areaId, info); if (!d) return;
  (z.decor = z.decor || []).push(d.group);
  if (info.box) (z.roomParts = z.roomParts || {})[areaId] = { parts: d.parts, box: info.box };
  else (z.decorParts = z.decorParts || []).push(...d.parts);
  (z.decorParts = z.decorParts || []).push(...d.shared);
  for (const [g, key] of d.kerbs) (z.floorBy[key] = z.floorBy[key] || []).push(g);
  d.lamps.forEach((l) => lamp(l.p.x, l.p.y, l.p.z, l.s, true));
  d.segs.forEach(([x, zz, r]) => addBox(x, zz, r));
}

// room frames: origin on the entrance wall, F into the room, R to the right
function frame(ox, oz, fx, fz) { return { ox, oz, fx, fz, rx: -fz, rz: fx }; }
const W = (f, u, v) => [f.ox + f.rx * u + f.fx * v, f.oz + f.rz * u + f.fz * v];
const faceYaw = (dx, dz) => Math.atan2(dx, dz); // rotation.y that turns a +z-facing plane toward (dx, dz)

function build() {
  const M = S.manifest;
  // ---- entrance hall
  const zh = zone("hall");
  const hallHole = { x0: -3.2, x1: 3.2, z0: 3, z1: 11 };
  rect(zh, HALL.x0, HALL.x1, HALL.z0, HALL.z1, HALL.h, hallHole);
  S.areas.push({ id: "hall", kind: "hall", axis: "z", hole: hallHole, bounds: { x0: HALL.x0, x1: HALL.x1, z0: HALL.z0, z1: HALL.z1 }, sky: { x0: -8, x1: 8, z0: 1, z1: 13, y: HALL.h }, lamp: [0, 5.6, 7] });
  wall(zh, HALL.x0, HALL.z1, HALL.x1, HALL.z1, HALL.h);
  wall(zh, HALL.x0, HALL.z0, HALL.x0, HALL.z1, HALL.h);
  wall(zh, HALL.x1, HALL.z0, HALL.x1, HALL.z1, HALL.h);
  wall(zh, HALL.x0, HALL.z0, HALL.x1, HALL.z0, HALL.h, [[9 - 2, 9 + 2]], 4.2);
  // passage to the rotunda
  rect(zh, -2, 2, ROT.cz + ROT.r, 0, 4.2);
  wall(zh, -2, ROT.cz + ROT.r, -2, 0, 4.2); wall(zh, 2, ROT.cz + ROT.r, 2, 0, 4.2);
  region("hall", "The entrance hall", HALL.x0, HALL.x1, ROT.cz + ROT.r, HALL.z1);
  // the plan's cells and doors, for culling in the headset (portals.js)
  const PG = S.portals = createPortals();
  PG.round("rotunda", "rotunda", ROT.cx, ROT.cz, ROT.r);
  PG.rect("hall", "hall", HALL.x0, HALL.x1, HALL.z0, HALL.z1);
  PG.rect("passage", "hall", -2, 2, ROT.cz + ROT.r, HALL.z0);
  PG.door("hall", "passage", -2, HALL.z0, 2, HALL.z0);
  PG.door("passage", "rotunda", -2, ROT.cz + ROT.r, 2, ROT.cz + ROT.r);
  // the pilot's archways for teleporting at in the headset (xr-arches.js; Carter's (b), 2026-12-05). The Rotunda's two
  // arches are the wall's gaps (segments within asin(2.1 / r) of due north and south: |x| < 1.566), checked at their
  // passage and Spine lines; the wing door and room doors take the door sign over them as well
  const AR = S.arches = createArches(), ROT_GAP = 1.5;
  AR.add("rotunda-south", "the Rotunda's entrance arch", -ROT_GAP, ROT.cz + ROT.r, ROT_GAP, ROT.cz + ROT.r, 4.2);
  AR.add("rotunda-north", "the Rotunda's arch to the Spine", -ROT_GAP, SPINE_Z0, ROT_GAP, SPINE_Z0, WING_DOOR_H);
  lamp(0, 5.6, 7, 1.3); lamp(-6, 4.5, 3); lamp(6, 4.5, 3);
  for (const x of [-5, 5]) for (const zc of [4, 10]) zh.trim.push(new THREE.CylinderGeometry(0.42, 0.5, HALL.h, 12).translate(x, HALL.h / 2, zc));
  for (const x of [-5, 5]) for (const zc of [4, 10]) addBox(x, zc, 0.5);

  // ---- rotunda
  const zr = zone("rotunda");
  const N = 48, gapA = Math.asin(2.1 / ROT.r);
  const floorG = new THREE.CircleGeometry(ROT.r, N).rotateX(-Math.PI / 2).translate(ROT.cx, 0, ROT.cz);
  scaleUV(floorG, ROT.r / 1.5); zr.floor.push(floorG);
  // the dome is the planetarium (sky.js), built after the zones
  for (let i = 0; i < N; i++) {
    const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, mid = (a0 + a1) / 2;
    const gapS = Math.abs(angDiff(mid, Math.PI / 2)) < gapA, gapN = Math.abs(angDiff(mid, -Math.PI / 2)) < gapA;
    const x0 = ROT.cx + ROT.r * Math.cos(a0), z0 = ROT.cz + ROT.r * Math.sin(a0), x1 = ROT.cx + ROT.r * Math.cos(a1), z1 = ROT.cz + ROT.r * Math.sin(a1);
    if (gapS || gapN) { zr.wall.push(quad(x0, z0, x1, z1, gapS ? 4.2 : WING_DOOR_H, ROT.h)); continue; }
    zr.wall.push(quad(x0, z0, x1, z1, 0, ROT.h)); zr.dado.push(quad(x0, z0, x1, z1, 0, 0.95, 2, 0.95)); addSeg(x0, z0, x1, z1); WALLS.push([x0, z0, x1, z1]);
  }
  zr.box.set(new THREE.Vector3(-ROT.r, 0, ROT.cz - ROT.r), new THREE.Vector3(ROT.r, ROT.h + ROT.r, ROT.cz + ROT.r));
  region("rotunda", "The Rotunda · Comparative themes", -ROT.r, ROT.r, ROT.cz - ROT.r, ROT.cz + ROT.r, { round: true });
  // no lamp under the dome: the planetarium needs the dark (the bays keep their lamps)
  // theme bays (8 positions, the eighth for a theme still in preparation)
  const themeRooms = M.themes;
  themeRooms.forEach((t, k) => {
    const a = Math.PI / 2 + Math.PI / 8 + k * Math.PI / 4;
    const px = ROT.cx + (ROT.r - 0.05) * Math.cos(a), pz = ROT.cz + (ROT.r - 0.05) * Math.sin(a);
    const f = frame(px, pz, -Math.cos(a), -Math.sin(a));
    const id = t.chapter;
    lamp(px - Math.cos(a) * 3, 5, pz - Math.sin(a) * 3, 1.3);
    if (id && S.rooms[id]) { S.rooms[id].frame = f; S.rooms[id].bay = true; S.rooms[id].zone = "rotunda"; }
    else S.reservedBay = { f, t };
  });

  // ---- spine
  const zs = zone("spine");
  const nW = M.eras.length, zEnd = WING_Z0 - (nW - 1) * WING_STEP - 12;
  S.spineEnd = zEnd;
  const spineHole = { x0: -1.4, x1: 1.4, z0: zEnd + 1.5, z1: SPINE_Z0 - 1.5 };
  rect(zs, -SPINE_HALF, SPINE_HALF, zEnd, SPINE_Z0, SPINE_H, spineHole);
  S.areas.push({ id: "spine", kind: "spine", axis: "z", hole: spineHole, bounds: { x0: -SPINE_HALF, x1: SPINE_HALF, z0: zEnd, z1: SPINE_Z0 }, sky: { x0: -3.2, x1: 3.2, z0: zEnd + 1, z1: SPINE_Z0 - 1, y: SPINE_H }, lamp: [0, 6.4, (zEnd + SPINE_Z0) / 2] });
  const doorsW = [], doorsE = [];
  M.eras.forEach((e, k) => { const zk = WING_Z0 - k * WING_STEP; (k % 2 === 0 ? doorsW : doorsE).push([SPINE_Z0 - zk - WING_DOOR / 2, SPINE_Z0 - zk + WING_DOOR / 2]); });
  wall(zs, -SPINE_HALF, SPINE_Z0, -SPINE_HALF, zEnd, SPINE_H, doorsW, WING_DOOR_H);
  wall(zs, SPINE_HALF, SPINE_Z0, SPINE_HALF, zEnd, SPINE_H, doorsE, WING_DOOR_H);
  wall(zs, -SPINE_HALF, zEnd, SPINE_HALF, zEnd, SPINE_H);
  // the short joins between the rotunda's round wall and the spine's straight walls
  for (const sx of [-1, 1]) { const ax = sx * 2.1, az = ROT.cz - Math.sqrt(ROT.r * ROT.r - 2.1 * 2.1); zs.wall.push(quad(ax, az, sx * SPINE_HALF, SPINE_Z0, 0, SPINE_H)); addSeg(ax, az, sx * SPINE_HALF, SPINE_Z0); WALLS.push([ax, az, sx * SPINE_HALF, SPINE_Z0]); }
  zs.floor.push(flat(-2.3, 2.3, SPINE_Z0, SPINE_Z0 + 0.5, -0.004, false));
  region("spine", "The Spine gallery", -SPINE_HALF, SPINE_HALF, zEnd, SPINE_Z0);
  PG.rect("spine", "spine", -SPINE_HALF, SPINE_HALF, zEnd, SPINE_Z0);
  PG.door("spine", "rotunda", -SPINE_HALF, SPINE_Z0, SPINE_HALF, SPINE_Z0);   // the whole end, not only the gap: wider is safe
  for (let zc = SPINE_Z0 - 6; zc > zEnd; zc -= 10) lamp(0, 6.4, zc, 1.1);
  // pilasters along the spine, clear of the wing doors
  for (let zc = SPINE_Z0 - 3; zc > zEnd + 1; zc -= 4) {
    for (const sx of [-1, 1]) {
      const blocked = M.eras.some((e, k) => (k % 2 === 0 ? -1 : 1) === sx && Math.abs(zc - (WING_Z0 - k * WING_STEP)) < WING_DOOR / 2 + 0.8);
      if (!blocked) zs.trim.push(boxAt(0.5, SPINE_H, 0.5, sx * (SPINE_HALF - 0.2), SPINE_H / 2, zc));
    }
  }

  // ---- wings and rooms
  M.eras.forEach((e, k) => {
    const ids = M.wings[e.slug] || [];
    const s = k % 2 === 0 ? -1 : 1, zk = WING_Z0 - k * WING_STEP;
    const slots = Math.max(1, Math.ceil(ids.length / 2)), len = slots * ROOM_W + 1;
    const xa = s * SPINE_HALF, xb = s * (SPINE_HALF + len);
    const zw = zone(e.slug);
    S.eras[e.slug] = Object.assign({}, e, { k, side: s, zk, xa, xb });
    const cx0 = Math.min(xa, xb), cx1 = Math.max(xa, xb), corHole = { x0: cx0 + 1, x1: cx1 - 1, z0: zk - 0.8, z1: zk + 0.8 };
    const corStyle = styleOf("cor:" + e.slug);
    rect(zw, cx0, cx1, zk - COR_W / 2, zk + COR_W / 2, COR_H, corHole, corStyle && corStyle.floor);
    S.areas.push({ id: "cor:" + e.slug, kind: "corridor", axis: "x", hole: corHole, bounds: { x0: cx0, x1: cx1, z0: zk - COR_W / 2, z1: zk + COR_W / 2 }, sky: { x0: cx0 + 0.6, x1: cx1 - 0.6, z0: zk - 1.4, z1: zk + 1.4, y: COR_H }, lamp: [(cx0 + cx1) / 2, 3.9, zk] });
    region("wing-" + e.slug, "Wing " + e.num + " · " + e.name, xa, xb, zk - COR_W / 2, zk + COR_W / 2, { era: e.slug });
    PG.rect("cor:" + e.slug, e.slug, cx0, cx1, zk - COR_W / 2, zk + COR_W / 2);
    PG.door("spine", "cor:" + e.slug, xa, zk - WING_DOOR / 2, xa, zk + WING_DOOR / 2);
    // the VR pilot's wing (the one holding ch02 and ch03): its door off the Spine, sign over it included (top 5.33 m)
    const pilotWing = ids.some((id) => XR_PILOT_ROOMS.has(id));
    if (pilotWing) S.arches.add("wing-" + e.slug, "the Wing " + e.num + " door", xa, zk - WING_DOOR / 2, xa, zk + WING_DOOR / 2, WING_DOOR_H + 0.75 + 0.38);
    const gapsN = [], gapsS = [];
    ids.forEach((id, i) => {
      const j = Math.floor(i / 2), north = i % 2 === 0;
      const along = 0.5 + j * ROOM_W + ROOM_W / 2;         // distance from the spine wall to the room's centre line
      const cx = s * (SPINE_HALF + along);
      (north ? gapsN : gapsS).push([along - DOOR_W / 2, along + DOOR_W / 2]);
      const ez = north ? zk - COR_W / 2 : zk + COR_W / 2, bz = north ? ez - ROOM_D : ez + ROOM_D;
      const f = frame(cx, ez, 0, north ? -1 : 1);
      const x0 = cx - ROOM_W / 2, x1 = cx + ROOM_W / 2;
      const dz = north ? -1 : 1, rz0 = Math.min(ez, bz), rz1 = Math.max(ez, bz);
      const roomHole = { x0: cx - 5.3, x1: cx + 5.3, z0: Math.min(ez + dz * 1.2, ez + dz * 12.8), z1: Math.max(ez + dz * 1.2, ez + dz * 12.8) };
      const roomStyle = styleOf(id);
      rect(zw, x0, x1, rz0, rz1, ROOM_H, roomHole, roomStyle && roomStyle.floor);
      S.areas.push({ id, kind: "room", axis: "z", hole: roomHole, bounds: { x0, x1, z0: rz0, z1: rz1 }, sky: { x0: x0 + 0.9, x1: x1 - 0.9, z0: rz0 + 0.9, z1: rz1 - 0.9, y: ROOM_H }, lamp: [cx, 4.4, (ez + bz) / 2] });
      wall(zw, x0, bz, x1, bz, ROOM_H);
      wall(zw, x0, ez, x0, bz, ROOM_H);
      wall(zw, x1, ez, x1, bz, ROOM_H);
      const r = S.rooms[id];
      Object.assign(r, { frame: f, zone: e.slug, era: e.slug, cx, cz: (ez + bz) / 2 });
      region("room-" + id, r.title, x0, x1, ez, bz, { room: id, era: e.slug });
      PG.rect(id, e.slug, x0, x1, rz0, rz1);
      PG.door(id, "cor:" + e.slug, cx - 1.75, ez, cx + 1.75, ez);   // as wide as the door sign over it (3.4 m), not only the 2.6 m door
      if (pilotWing && XR_PILOT_ROOMS.has(id)) S.arches.add("room-" + id, "the " + id + " door", cx - 1.7, ez, cx + 1.7, ez, DOOR_H + 0.6 + 0.31);
      if (roomStyle && roomStyle.fittings) decorate(zw, id, { W, f, hole: roomHole, twoRows: Math.ceil((r.homeFigs || []).length / 2) > 6, box: new THREE.Box3(new THREE.Vector3(x0, 0, rz0), new THREE.Vector3(x1, ROOM_H, rz1)) });
      else lamp(cx, 4.4, (ez + bz) / 2, 1);
    });
    // corridor walls; they run outward from the spine, so a door's distance along the wall is its distance from the spine
    wall(zw, xa, zk - COR_W / 2, xb, zk - COR_W / 2, ROOM_H, gapsN);
    wall(zw, xa, zk + COR_W / 2, xb, zk + COR_W / 2, ROOM_H, gapsS);
    wall(zw, xb, zk - COR_W / 2, xb, zk + COR_W / 2, COR_H);
    if (corStyle && corStyle.fittings) decorate(zw, "cor:" + e.slug, { slug: e.slug, side: s, zk, corW: COR_W, gapsN, gapsS, hole: corHole, len, ceil: COR_H });
    else for (let a = 4; a < len; a += 8) lamp(s * (SPINE_HALF + a), 3.9, zk, 0.7);
  });
  finishZones();
  // skies and grounds (world.js)
  S.world = createWorld({ scene, quality: touch ? 1 : 2, fauna: (A, q) => makeFauna(A, q, S.world) });
  S.areas.forEach((a) => S.world.addArea(Object.assign(a, { detail: (styleOf(a.id) || {}).sky || 0 })));
  // lamp glows (one Points object)
  const glows = (list, size, color) => {
    const lp = new Float32Array(list.length * 3); list.forEach((l, i) => lp.set([l.p.x, l.p.y, l.p.z], i * 3));
    const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.BufferAttribute(lp, 3));
    const pts = new THREE.Points(lg, new THREE.PointsMaterial({ map: TEX.glow, size, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color }));
    scene.add(pts); return pts;
  };
  const bulbList = S.lampAnchors.filter((l) => !l.flame), flameList = S.lampAnchors.filter((l) => l.flame);
  lampPoints = glows(bulbList, 1.1, "#ffd9a0");
  if (flameList.length) scene.add(S.style.flames());   // each flame draws its own halo
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 8, 6), MAT.flame, bulbList.length);
  S.bulbs = { mesh: bulbs, glow: lampPoints, list: bulbList, key: null, shown: bulbList.length };
  bulbShow(null);
  scene.add(bulbs);
  buildStatic();
  // the planetarium
  S.sky = createSky({ center: new THREE.Vector3(ROT.cx, ROT.h, ROT.cz), radius: ROT.r, onChange: () => { S.dirty = true; skyPanel(); } });
  S.sky.setScale(renderer.getPixelRatio());
  scene.add(S.sky.root);
  S.sky.load("museum/sky.json?v=1").then(() => { skySites(); skyPanel(); locate(); }).catch(() => { S.sky = null; });
}
function scaleUV(g, s) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * s, uv.getY(i) * s); }
function angDiff(a, b) { let d = a - b; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; }
function addBox(x, z, r, owner, rz) { const q = rz || r; addSeg(x - r, z - q, x + r, z - q, owner); addSeg(x + r, z - q, x + r, z + q, owner); addSeg(x + r, z + q, x - r, z + q, owner); addSeg(x - r, z + q, x - r, z - q, owner); }
function removeSegs(list) {
  const dead = new Set(list);
  for (const [k, arr] of GRID) { const keep = arr.filter((s) => !dead.has(s)); if (keep.length !== arr.length) GRID.set(k, keep); }
  list.length = 0;
}

// ---------------------------------------------------------------- exhibits
// every exhibit: { key, mesh (for raycast), center, data: {type, ...}, zone }
function addExhibit(group, hitMesh, data, zoneId) {
  hitMesh.userData.exhibit = data;
  group.add(hitMesh);
  hitMesh.updateMatrixWorld(true);
  const c = new THREE.Vector3(); new THREE.Box3().setFromObject(hitMesh).getCenter(c);
  const ex = { mesh: hitMesh, data, center: c, zone: zoneId };
  S.exhibits.push(ex);
  return ex;
}
function plane(w, h, mat) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); }
function placeOnWall(obj, x, y, z, nx, nz) { obj.position.set(x + nx * 0.04, y, z + nz * 0.04); obj.rotation.y = faceYaw(nx, nz); }
// things drawn only when near (signs, boards); far ones are lost in the fog anyway
const LOD = [];
function lod(obj, far) { LOD.push({ obj, far: far || SIGN_FAR }); return obj; }

// signs and exhibits that need no wing detail (entrance, spine, wing doors)
function buildStatic() {
  const g = new THREE.Group(); scene.add(g);
  // what stands inside the entrance hall or the Rotunda rides in that zone's own group, so it is drawn exactly when the
  // walls round it are (manageZones: within SHOW_FAR). Hung on the museum-wide group it was drawn from every wing,
  // behind the walls: from ch02/ch03 the Pilgrimage portal alone cost ~75 of a headset's draw calls (VR budget §4b/§5)
  const hallG = ZONES.hall.group, rotG = ZONES.rotunda.group;
  // entrance: title over the north door, orientation plaque, trails board
  const title = plane(9, 1.6, new THREE.MeshBasicMaterial({ map: textTex(["The Museum", "of the Divine Archives"], { w: 1024, h: 192, size: 78, frame: false, bg: "#140d07" }) }));
  placeOnWall(title, 0, 5.4, HALL.z0, 0, 1); hallG.add(lod(title, 34));
  const plaque = plane(2.4, 1.5, new THREE.MeshLambertMaterial({ map: textTex(["About this museum", "how to read the exhibits"], { w: 512, h: 320, size: 40 }) }));
  placeOnWall(plaque, HALL.x0, 1.9, 7, 1, 0); hallG.add(plaque);
  addExhibit(hallG, hitBoxFor(plaque, 0.2), { type: "about", name: "About this museum" }, "hall");
  const trails = plane(2.4, 1.5, new THREE.MeshLambertMaterial({ map: textTex(["Trails", "walk one tradition through the ages"], { w: 512, h: 320, size: 44 }) }));
  placeOnWall(trails, HALL.x1, 1.9, 7, -1, 0); hallG.add(trails);
  addExhibit(hallG, hitBoxFor(trails, 0.2), { type: "trails", name: "Tradition trails" }, "hall");
  const dir = plane(2.4, 1.5, new THREE.MeshLambertMaterial({ map: textTex(["Directory", "the halls and the rooms"], { w: 512, h: 320, size: 44 }) }));
  placeOnWall(dir, HALL.x1, 1.9, 11.5, -1, 0); hallG.add(dir);
  addExhibit(hallG, hitBoxFor(dir, 0.2), { type: "directory", name: "Museum directory" }, "hall");
  // spine: one banner per Age opposite its wing door, and a sign over the door
  S.manifest.eras.forEach((e) => {
    const E = S.eras[e.slug], s = E.side;
    const sign = plane(3.8, 0.75, new THREE.MeshBasicMaterial({ map: textTex(["Wing " + e.num + " · " + e.name, e.dates], { w: 768, h: 150, size: 46 }) }));
    placeOnWall(sign, s * SPINE_HALF, WING_DOOR_H + 0.75, E.zk, -s, 0); g.add(lod(sign, 40));
    const banner = plane(2.6, 3.4, new THREE.MeshLambertMaterial({ map: textTex([e.num, e.name, e.dates], { w: 384, h: 512, size: 110 }) }));
    placeOnWall(banner, -s * SPINE_HALF, 3.1, E.zk, s, 0); g.add(lod(banner, 30));
    addExhibit(g, hitBoxFor(banner, 0.2), { type: "era", era: e.slug, name: e.name }, "spine");
  });
  const end = plane(3.2, 2, new THREE.MeshLambertMaterial({ map: textTex(["Here the Nine Ages end", "for now"], { w: 512, h: 320, size: 42 }) }));
  placeOnWall(end, 0, 2.6, S.spineEnd, 0, 1); g.add(lod(end, 30));
  addExhibit(g, hitBoxFor(end, 0.2), { type: "end", name: "The end of the gallery" }, "spine");
  // the reserved theme bay
  if (S.reservedBay) {
    const { f, t } = S.reservedBay; const [x, z] = W(f, 0, 0);
    const p = plane(2.6, 1.6, new THREE.MeshLambertMaterial({ map: textTex([t.name, "in preparation"], { w: 512, h: 320, size: 40 }) }));
    placeOnWall(p, x, 2.4, z, f.fx, f.fz); rotG.add(lod(p, 24));
    addExhibit(rotG, hitBoxFor(p, 0.2), { type: "reserved", name: t.name }, "rotunda");
  }
  // the planetarium's star projector at the centre of the Rotunda
  const proj = new THREE.Group(); proj.position.set(ROT.cx, 0, ROT.cz);
  proj.add(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.5, 1.05, 16).translate(0, 0.525, 0), MAT.bronze));
  proj.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 16).translate(0, 1.4, 0), MAT.darkstone));
  const holes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 6, 4), MAT.flame, 60), mt = new THREE.Matrix4();
  for (let i = 0; i < 60; i++) { const y = 1 - (i + 0.5) / 30, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996; if (y < -0.3) { mt.makeScale(0, 0, 0); } else mt.makeTranslation(Math.cos(a) * r * 0.42, 1.4 + y * 0.42, Math.sin(a) * r * 0.42); holes.setMatrixAt(i, mt); }
  proj.add(holes); rotG.add(proj); addBox(ROT.cx, ROT.cz, 0.6);
  addExhibit(rotG, hitBoxFor(proj, 0.2), { type: "sky", what: "about", name: "The planetarium" }, "rotunda");
  // statues in their rooms (docs/museum/statues.js; Carter's change of plans 2026-11-09: none in the Rotunda): a pedestal
  // and plaque for each placed statue in its room's centre aisle, facing the door; the statue itself is fetched only when
  // the visitor comes near (statueTick) and drawn only while its room is shown. They are built here, once, not with the
  // wing's exhibits, so a wing dropped and rebuilt on the way past does not fetch and remake the statue again.
  S.statues = STATUES.filter((st) => S.rooms[st.room] && S.rooms[st.room].frame && !S.rooms[st.room].bay).map((st) => {
    const r = S.rooms[st.room], f = r.frame, [x, z] = W(f, st.u, st.v);
    const ry = faceYaw(-f.fx, -f.fz);                       // facing the door
    const ped = new THREE.Group(); ped.position.set(x, 0, z); ped.rotation.y = ry;
    ped.add(new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.78, 0.08, 40).translate(0, 0.04, 0), MAT.darkstone));
    ped.add(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.64, PEDESTAL_H - 0.12, 40).translate(0, 0.08 + (PEDESTAL_H - 0.12) / 2, 0), MAT.darkstone));
    ped.add(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.04, 40).translate(0, PEDESTAL_H - 0.02, 0), MAT.bronze));
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.24), new THREE.MeshBasicMaterial({ map: textTex([st.name, "tap to read"], { w: 512, h: 158, size: 52 }) }));
    plaque.position.set(0, 0.3, 0.655); plaque.rotation.x = -0.12; ped.add(plaque);
    const holder = new THREE.Group(); holder.position.y = PEDESTAL_H; ped.add(holder);
    g.add(ped); addBox(x, z, 0.85);
    const reg = S.regions.find((q) => q.room === st.room);
    const box = new THREE.Box3(new THREE.Vector3(reg.x0, 0, reg.z0), new THREE.Vector3(reg.x1, ROOM_H, reg.z1));
    // the tap target rides in the pedestal group, so it is hidden with it (taps look only at shown exhibits)
    const hit = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.9, 1.6), MAT.hit); hit.position.set(0, 1.45, 0);
    ped.updateMatrixWorld(true);
    // zone "statues", not the wing's: dropping a wing clears that wing's exhibits, and these stand for the whole visit
    addExhibit(ped, hit, { type: "statue", id: st.id, name: st.name, room: st.room }, "statues");
    ped.visible = false;
    return { st, ped, holder, box, state: "idle", tris: 0 };
  });
  // the portal to the Pilgrimage: a golden arch against the entrance hall's north wall, beside the way into the Rotunda
  const { px, pz } = portalPose();
  // a golden archway of moving light (docs/pilgrimage/portal.js): tap it to read about the Pilgrimage, or walk
  // straight through it to step into the first open site
  const fx = goldenPortal({ w: 1.5, h: 2.5, tint: "#ffe2b0" });
  const portal = fx.group; portal.position.set(px, 0, pz); portal.rotation.y = portalPose().ry;
  const pPlaque = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.34), new THREE.MeshBasicMaterial({ map: textTex(["The Pilgrimage", "walk the sacred sites"], { w: 512, h: 128, size: 40, bg: "#2a1c10" }) }));
  pPlaque.position.set(0, 3.95, 0.14); portal.add(pPlaque);
  hallG.add(portal);
  const pq = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), portal.rotation.y), side = new THREE.Vector3(1, 0, 0).applyQuaternion(pq);
  for (const sx of [-1, 1]) addBox(px + side.x * sx * 0.83, pz + side.z * sx * 0.83, 0.16);   // only the pillars block; the opening is open
  S.portalFx = { fx, pos: new THREE.Vector3(px, 0, pz), inv: pq.clone().invert(), fired: !!S.portalArrived };
  const hit = hitBoxFor(portal, 0.3); addExhibit(hallG, hit, { type: "pilgrimage", name: "The Pilgrimage: walk the sacred sites" }, "hall");
  // room door signs are built with each wing's exhibits
}
// where the Pilgrimage portal stands, and which way it faces (also used to arrive back through it): against the
// entrance hall's north wall, to the right of the doorway into the Rotunda, facing the visitor coming in
function portalPose() { return { px: 5.6, pz: HALL.z0 + 0.45, ry: 0 }; }
function hitBoxFor(obj, depth, pad) {
  obj.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(obj), sz = new THREE.Vector3(), c = new THREE.Vector3();
  b.getSize(sz); b.getCenter(c);
  const d = depth || 0.2, p = pad || 0.1;
  const m = new THREE.Mesh(new THREE.BoxGeometry(Math.max(sz.x, d) + p, sz.y + p, Math.max(sz.z, d) + p), MAT.hit);
  m.position.copy(c);
  return m;
}

// ---- stand-in props (generic shapes, never replicas)
function prop(kind) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, rx, ry, rz) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.rotation.set(rx || 0, ry || 0, rz || 0); g.add(m); return m; };
  switch (kind) {
    case "codex": add(new THREE.BoxGeometry(0.34, 0.07, 0.26), MAT.leather, 0, 0.035); add(new THREE.BoxGeometry(0.32, 0.05, 0.24), MAT.parch, 0.012, 0.035); break;
    case "scroll": add(new THREE.CylinderGeometry(0.05, 0.05, 0.46, 14), MAT.parch, 0, 0.06, 0, 0, 0, Math.PI / 2); add(new THREE.CylinderGeometry(0.018, 0.018, 0.58, 8), MAT.wood, 0, 0.06, 0, 0, 0, Math.PI / 2); break;
    case "slab": add(new THREE.BoxGeometry(0.46, 0.38, 0.08), MAT.stone, 0, 0.19); break;
    case "tablet": add(new THREE.BoxGeometry(0.3, 0.2, 0.05), MAT.clay, 0, 0.12, 0, -0.35); break;
    case "bone": add(new THREE.SphereGeometry(0.16, 16, 10), MAT.bone, 0, 0.04).scale.set(1.3, 0.25, 0.8); break;
    case "spear": add(new THREE.CylinderGeometry(0.012, 0.012, 0.56, 8), MAT.wood, -0.05, 0.05, 0, 0, 0, Math.PI / 2); add(new THREE.ConeGeometry(0.035, 0.2, 10), MAT.gold, 0.32, 0.05, 0, 0, 0, -Math.PI / 2); break;
    case "cloth": for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.4 - i * 0.02, 0.025, 0.28 - i * 0.02), MAT.linen, 0, 0.013 + i * 0.026); break;
    case "ring": add(new THREE.TorusGeometry(0.13, 0.03, 10, 24), MAT.gold, 0, 0.13, 0); break;
    case "chest": add(new THREE.BoxGeometry(0.42, 0.24, 0.26), MAT.gold, 0, 0.12); add(new THREE.BoxGeometry(0.44, 0.04, 0.28), MAT.gold, 0, 0.26); break;
    case "bowl": add(new THREE.SphereGeometry(0.17, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), MAT.clay, 0, 0.17); break;
    case "figurine": add(new THREE.CapsuleGeometry(0.06, 0.16, 4, 10), MAT.clay, 0, 0.14); break;
    case "disc": add(new THREE.CylinderGeometry(0.16, 0.16, 0.012, 32), MAT.verdigris, 0, 0.16, 0, Math.PI / 2 - 0.4); break;
    case "cords": add(new THREE.CylinderGeometry(0.01, 0.01, 0.5, 6), MAT.wood, 0, 0.36, 0, 0, 0, Math.PI / 2); for (let i = 0; i < 7; i++) add(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 5), MAT.linen, -0.21 + i * 0.07, 0.21); break;
    case "pillar": add(new THREE.BoxGeometry(0.16, 0.5, 0.1), MAT.stone, 0, 0.25); add(new THREE.BoxGeometry(0.3, 0.08, 0.12), MAT.stone, 0.06, 0.52); break;
    default: add(new THREE.BoxGeometry(0.36, 0.2, 0.24), MAT.wood, 0, 0.1); add(new THREE.BoxGeometry(0.38, 0.05, 0.26), MAT.gold, 0, 0.225);
  }
  return g;
}
// build the next queued rendition for a case: the nearest to the visitor, if its wing is still standing
function buildQueuedRelic() {
  S.relicQ = S.relicQ.filter((q) => q.p.parent);
  if (!S.relicQ.length) return false;
  const v = new THREE.Vector3(); let best = 0, bd = 1e9;
  S.relicQ.forEach((q, i) => { q.c.getWorldPosition(v); const d = v.distanceToSquared(S.pos); if (d < bd) { bd = d; best = i; } });
  const q = S.relicQ.splice(best, 1)[0], rel = buildRelic(q.id, S.insp.materials.gold.envMap, 1, q.fit || [0.7, 0.62, 0.7]);
  if (!rel) return false;
  const r = mergeStatic(rel.root); r.position.y = q.y != null ? q.y - 0.06 : 0.975;
  q.c.remove(q.p); q.p.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
  q.c.add(r); q.c.userData.relic = r;   // the rendition a VR grip may lift a copy of (xr-grab.js, xrRelic)
  S.dirty = true; return true;
}
// a case's object never moves: merge its meshes by material into one mesh each (fewer draw calls)
function mergeStatic(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map(), keep = [];
  root.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    let vis = true; for (let a = o; a && a !== root; a = a.parent) if (!a.visible) vis = false; if (!vis) return;
    const mats = [].concat(o.material), m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    if (mats.some((x) => x.transparent)) { keep.push([o, m]); return; }
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(m);
    const pieces = Array.isArray(o.material) && o.geometry.groups.length ? o.geometry.groups.map((gr) => [gr.start, gr.count, o.material[gr.materialIndex]]) : [[0, g.attributes.position.count, mats[0]]];
    for (const [start, count, mat] of pieces) {
      if (!mat) continue;
      const n = Math.min(count, g.attributes.position.count - start), pos = g.attributes.position.array.slice(start * 3, (start + n) * 3);
      const nor = g.attributes.normal ? g.attributes.normal.array.slice(start * 3, (start + n) * 3) : new Float32Array(n * 3);
      const uv = g.attributes.uv ? g.attributes.uv.array.slice(start * 2, (start + n) * 2) : new Float32Array(n * 2);
      const col = g.attributes.color && mat.vertexColors ? g.attributes.color.array.slice(start * 3, (start + n) * 3) : null;
      if (!buckets.has(mat)) buckets.set(mat, []);
      buckets.get(mat).push({ pos, nor, uv, col });
    }
    g.dispose();
  });
  const out = new THREE.Group();
  for (const [mat, list] of buckets) {
    let n = 0; list.forEach((l) => { n += l.pos.length / 3; });
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), Cc = mat.vertexColors ? new Float32Array(n * 3).fill(1) : null; let o = 0;
    list.forEach((l) => { P.set(l.pos, o * 3); N.set(l.nor, o * 3); U.set(l.uv, o * 2); if (Cc && l.col) Cc.set(l.col, o * 3); o += l.pos.length / 3; });
    const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(P, 3)); G.setAttribute("normal", new THREE.BufferAttribute(N, 3)); G.setAttribute("uv", new THREE.BufferAttribute(U, 2)); if (Cc) G.setAttribute("color", new THREE.BufferAttribute(Cc, 3));
    const mm = new THREE.Mesh(G, mat); mm.matrixAutoUpdate = false; out.add(mm);
  }
  keep.forEach(([o, m]) => { const c = new THREE.Mesh(o.geometry, o.material); c.matrix.copy(m); c.matrixAutoUpdate = false; out.add(c); });
  // the original geometries are no longer needed (the kept transparent ones are reused)
  const kept = new Set(keep.map(([o]) => o.geometry)); root.traverse((o) => { if (o.isMesh && !kept.has(o.geometry)) o.geometry.dispose(); });
  return out;
}
function caseAt(group, x, z, yaw, item, id, zoneId) {
  const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = yaw; group.add(c);
  const m = (geo, mat, y) => { const o = new THREE.Mesh(geo, mat); o.position.y = y; c.add(o); return o; };
  if (item.floor) {
    m(new THREE.BoxGeometry(2.4, 0.3, 1.8), MAT.darkstone, 0.15);
    if (hasRelic(id)) { const p = new THREE.Group(); p.position.y = 0.305; c.add(p); S.relicQ.push({ c, p, id, fit: [2.1, 0.06, 1.5], y: 0.305 }); }   // the floor's own rendition, under the glass
    else { const top = m(new THREE.PlaneGeometry(2.1, 1.5), new THREE.MeshLambertMaterial({ map: TEX.mosaic }), 0.305); top.rotation.x = -Math.PI / 2; }
    m(new THREE.BoxGeometry(2.3, 0.02, 1.7), MAT.glass, 0.33);
  } else if (item.rendition) {
    // a purpose-built rendition stands in its own niche: a stone plinth, a tall vitrine and an arched back
    m(new THREE.BoxGeometry(1.45, 0.5, 0.8), MAT.darkstone, 0.25);
    m(new THREE.BoxGeometry(1.5, 0.04, 0.85), MAT.bronze, 0.52);
    const r = buildReliquary(S.insp.materials.gold.envMap, 1).root; r.position.y = 0.54; c.add(r);
    r.traverse((o) => { o.castShadow = o.isMesh && o.name !== "glass"; });
    m(new THREE.BoxGeometry(1.4, 1.45, 0.72), MAT.glass, 0.54 + 0.725);
    m(new THREE.BoxGeometry(1.44, 0.04, 0.76), MAT.bronze, 2.0);
    const back = m(new THREE.BoxGeometry(1.9, 2.6, 0.12), MAT.stone, 1.3); back.position.z = -0.5; back.receiveShadow = true;
    const arch = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 32, 1, false, -Math.PI / 2, Math.PI), MAT.stone); arch.rotation.x = Math.PI / 2; arch.position.set(0, 2.6, -0.5); c.add(arch);
    // one warm spot from above and in front: it throws the reliquary's shadow on the niche (drawn once, the piece never moves)
    const light = new THREE.SpotLight("#ffd9a0", 9, 4, 0.62, 0.6, 1.6); light.position.set(0.35, 1.95, 0.3); light.target.position.set(0, 0.95, 0); c.add(light, light.target);
    light.castShadow = true; light.shadow.mapSize.set(1024, 1024); light.shadow.bias = -0.0005; light.shadow.normalBias = 0.02; light.shadow.radius = 4;
    light.shadow.camera.near = 0.3; light.shadow.camera.far = 4; light.shadow.autoUpdate = false; light.shadow.needsUpdate = true;
    const ptop = c.children.find((o) => o.geometry && o.geometry.parameters && o.geometry.parameters.width === 1.5); if (ptop) ptop.receiveShadow = true;
  } else if (!item.prop) {
    // no image: a plain plaque on a plinth instead of a case (see the Vault entry)
    m(new THREE.BoxGeometry(0.8, 1.0, 0.5), MAT.darkstone, 0.5);
    const p = m(new THREE.PlaneGeometry(0.7, 0.44), new THREE.MeshLambertMaterial({ map: textTex([item.title, "no image shown"], { w: 512, h: 320, size: 34 }) }), 1.12);
    p.rotation.x = -0.5; p.position.z = 0.06;
  } else {
    m(new THREE.BoxGeometry(0.9, 0.95, 0.9), MAT.wood, 0.475);
    m(new THREE.BoxGeometry(0.96, 0.06, 0.96), MAT.bronze, 0.03);
    m(new THREE.BoxGeometry(0.96, 0.05, 0.96), MAT.bronze, 0.95);
    m(new THREE.BoxGeometry(0.86, 0.72, 0.86), MAT.glass, 1.34);
    m(new THREE.BoxGeometry(0.88, 0.03, 0.88), MAT.bronze, 1.715);
    // the object's rendition, sized to the case; it is built a moment later (one per frame, nearest first) so that
    // walking into a wing never stalls
    // (the room's shared-material meshes are baked together, so the placeholder is an empty marker)
    const p = hasRelic(id) ? new THREE.Group() : prop(item.prop); p.position.y = 0.975; c.add(p);
    if (hasRelic(id)) S.relicQ.push({ c, p, id });
    if (item.forgery) { const band = m(new THREE.PlaneGeometry(0.86, 0.14), new THREE.MeshBasicMaterial({ map: textTex(["PROVEN FORGERY"], { w: 512, h: 84, size: 44, fg: "#f0a878", bg: "#2a120a" }) }), 0.8); band.position.z = 0.456; }
  }
  const hit = hitBoxFor(c, 0.4, 0.05);
  const bb = new THREE.Box3().setFromObject(c), Z = ZONES[zoneId];
  addBox((bb.min.x + bb.max.x) / 2, (bb.min.z + bb.max.z) / 2, (bb.max.x - bb.min.x) / 2 + 0.02, Z.segs, (bb.max.z - bb.min.z) / 2 + 0.02);
  const ex = addExhibit(group, hit, { type: "vault", id, name: item.title }, zoneId);
  if (item.prop && !item.floor && !item.rendition && hasRelic(id)) ex.relicCase = c;   // a case whose rendition a VR grip may lift (xrRelic)
  return ex;
}
function medallion(group, x, y, z, nx, nz, fig, id, zoneId, scale) {
  const s = scale || 1, g = new THREE.Group();
  if (fig.glyph) {
    const frameM = new THREE.Mesh(new THREE.BoxGeometry(1.25 * s, 0.95 * s, 0.06), MAT.bronze); g.add(frameM);
    const face = plane(1.1 * s, 0.8 * s, new THREE.MeshLambertMaterial({ map: svgTex(fig.svg, { size: 256, pad: -0.05 }) })); face.position.z = 0.035; g.add(face);
  } else {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.56 * s, 0.05 * s, 8, 40), MAT.bronze); g.add(ring);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.54 * s, 40), new THREE.MeshLambertMaterial({ map: svgTex(fig.svg, { size: 256, pad: 0 }) })); disc.position.z = 0.02; g.add(disc);
  }
  placeOnWall(g, x, y, z, nx, nz); group.add(g);
  return addExhibit(group, hitBoxFor(g, 0.25), { type: "fig", id, name: fig.name }, zoneId);
}
function wallBoard(group, x, y, z, nx, nz, w, h, lines, data, zoneId, o) {
  const p = plane(w, h, new THREE.MeshLambertMaterial({ map: textTex(lines, Object.assign({ w: 512, h: Math.round(512 * h / w) }, o || {})) }));
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.05), MAT.bronze);
  const g = new THREE.Group(); back.position.z = -0.03; g.add(back); g.add(p);
  placeOnWall(g, x, y, z, nx, nz); group.add(g);
  return addExhibit(group, hitBoxFor(g, 0.2), data, zoneId);
}

// build every room of a zone (wing or rotunda) once its detail file is here
function buildWingExhibits(zoneId) {
  const D = S.detail[zoneId], Z = ZONES[zoneId];
  if (!D || !Z || Z.built) return;
  const g = new THREE.Group(); g.name = "exhibits-" + zoneId; Z.exGroup = g; Z.built = true;
  const ids = zoneId === "rotunda" ? S.manifest.themes.map((t) => t.chapter).filter((id) => id && S.rooms[id]) : (S.manifest.wings[zoneId] || []);
  const outer = g;
  for (const id of ids) {
    const r = S.rooms[id], f = r.frame, d = D.rooms[id];
    if (!f || !d) continue;
    const Wp = (u, v) => W(f, u, v);
    const g = new THREE.Group(); g.name = "room-" + id; outer.add(g);
    if (r.bay) { g.userData.box = new THREE.Box3(new THREE.Vector3(-ROT.r, 0, ROT.cz - ROT.r), new THREE.Vector3(ROT.r, 9, ROT.cz + ROT.r)); buildBay(g, zoneId, id, r, f, d); bake(g); continue; }
    {
      const reg = S.regions.find((x) => x.room === id);
      g.userData.box = new THREE.Box3(new THREE.Vector3(reg.x0, 0, reg.z0), new THREE.Vector3(reg.x1, ROOM_H, reg.z1));
      // door sign in the corridor
      const [sx, sz] = Wp(0, 0);
      const sign = plane(3.4, 0.62, new THREE.MeshBasicMaterial({ map: textTex([r.title], { w: 640, h: 116, size: 48 }) }));
      placeOnWall(sign, sx, DOOR_H + 0.6, sz, -f.fx, -f.fz); g.add(sign); lod(sign, 22);
      // chapter lectern
      lectern(g, ...Wp(-3.2, 2.2), f, { type: "room", id, name: r.title }, zoneId, r.title);
      // symbol carving on the back wall
      if (d.plate) {
        const [px, pz] = Wp(0, ROOM_D - 0.02);
        const panel = new THREE.Group();
        const face = plane(3, 3, new THREE.MeshLambertMaterial({ map: svgTex(d.plate, { size: 512, pad: 0.1, bg: "#1a120b" }) }));
        const back = new THREE.Mesh(new THREE.BoxGeometry(3.25, 3.25, 0.08), MAT.bronze); back.position.z = -0.05;
        panel.add(back, face); placeOnWall(panel, px, 2.7, pz, -f.fx, -f.fz); g.add(panel);
        addExhibit(g, hitBoxFor(panel, 0.2), { type: "plate", id, name: "The symbol of " + r.title }, zoneId);
      }
      // Vault cases: two columns down the middle
      const slots = [[-2.3, 5], [2.3, 5], [-2.3, 8.2], [2.3, 8.2], [-2.3, 11.2], [2.3, 11.2]];
      let si = 0;
      r.homeVault.forEach((vid) => {
        const item = D.vault[vid]; if (!item) return;
        if (item.floor) { const [x, z] = Wp(0, 6.6); caseAt(g, x, z, faceYaw(-f.fx, -f.fz), item, vid, zoneId); return; }
        const sl = slots[si++] || [0, 3.5 + si]; const [x, z] = Wp(sl[0], sl[1]);
        caseAt(g, x, z, faceYaw(-f.fx, -f.fz), item, vid, zoneId);
      });
      // Pantheon figures on the side walls
      const figs = r.homeFigs.filter((fid) => D.figs[fid]);
      const perSide = Math.ceil(figs.length / 2), rows = perSide > 6 ? 2 : 1, perRow = Math.ceil(perSide / rows);
      figs.forEach((fid, i) => {
        const side = i % 2 === 0 ? -1 : 1, n = Math.floor(i / 2), row = Math.floor(n / perRow), col = n % perRow;
        const v = perRow === 1 ? 7.5 : 3.4 + col * (9.6 / Math.max(1, perRow - 1));
        const y = rows === 1 ? 2.1 : (row === 0 ? 1.55 : 3.1);
        const [x, z] = Wp(side * (ROOM_W / 2 - 0.02), v);
        medallion(g, x, y, z, -side * f.rx, -side * f.rz, D.figs[fid], fid, zoneId, rows === 1 ? 1 : 0.82);
      });
      // see-also board beside the door, inside the room
      const nSee = r.seeVault.length + r.seeFigs.length;
      if (nSee) { const [x, z] = Wp(3.6, 0.02); wallBoard(g, x, 2.1, z, f.fx, f.fz, 1.6, 1.9, ["See also", nSee + " in other rooms"], { type: "see", id, name: "See also" }, zoneId, { size: 60 }); }
      // living tradition note, the other side of the door
      if (r.living) { const [x, z] = Wp(-3.6, 0.02); wallBoard(g, x, 2.1, z, f.fx, f.fz, 1.6, 1.2, ["A living tradition"], { type: "living", id, name: "A living tradition" }, zoneId, { size: 44 }); }
      // game kiosk
      if (d.game) kiosk(g, ...Wp(4.4, 12.2), f, d, id, zoneId);
      // the corridor sign stays visible from outside the room
      outer.add(sign);
    }
    bake(g);
  }
  scene.add(outer);
  roomVisibility(Z);
  S.dirty = true;
  // an open guide drawn before this zone's exhibits arrived says "Loading this room's exhibits…": redraw it now,
  // or it waits until the visitor walks into another area (museum fix batch item 3, the Rotunda's Flood bay)
  if (S.room && ids.indexOf(S.room) !== -1 && !$("mu-guide").hidden) renderGuide();
}
// merge every untextured part of a room into one mesh per shared material (few draw calls)
function bake(room) {
  const shared = new Set([MAT.wood, MAT.bronze, MAT.glass, MAT.stone, MAT.darkstone, MAT.parch, MAT.leather, MAT.gold, MAT.clay, MAT.bone, MAT.linen, MAT.verdigris]);
  room.updateMatrixWorld(true);
  const buckets = new Map(), dead = [];
  room.traverse((o) => { if (o.isMesh && shared.has(o.material)) dead.push(o); });
  for (const o of dead) {
    const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
    if (!geo.attributes.uv) geo.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2));
    if (!buckets.has(o.material)) buckets.set(o.material, []);
    buckets.get(o.material).push(geo);
    o.geometry.dispose(); o.parent.remove(o);
  }
  for (const [mat, list] of buckets) { const m = new THREE.Mesh(merge(list), mat); m.matrixAutoUpdate = false; if (mat === MAT.glass) m.renderOrder = 2; room.add(m); }
}
function lectern(g, x, z, f, data, zoneId, title) {
  const L = new THREE.Group(); L.position.set(x, 0, z); L.rotation.y = faceYaw(-f.fx, -f.fz);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.0, 0.18), MAT.wood); post.position.y = 0.5; L.add(post);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.06, 0.5), MAT.bronze); base.position.y = 0.03; L.add(base);
  // the reading desk: a tilted slab with the page lying on its top face
  const desk = new THREE.Group(); desk.position.set(0, 1.06, 0); desk.rotation.x = 0.6; L.add(desk);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.04, 0.54), MAT.wood); desk.add(slab);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.5), new THREE.MeshLambertMaterial({ map: textTex([title, "read the chapter"], { w: 512, h: 360, size: 46, bg: "#d6c39a", fg: "#3a2410", sub: "#6a4a28", frame: false }) }));
  top.position.y = 0.022; top.rotation.x = -Math.PI / 2; desk.add(top);
  g.add(L);
  addBox(x, z, 0.4, ZONES[zoneId].segs);
  return addExhibit(g, hitBoxFor(L, 0.5, 0.1), data, zoneId);
}
function kiosk(g, x, z, f, d, id, zoneId) {
  const K = new THREE.Group(); K.position.set(x, 0, z); K.rotation.y = faceYaw(-f.fx, -f.fz);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.1, 0.5), MAT.darkstone); body.position.y = 0.55; K.add(body);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.5), new THREE.MeshBasicMaterial({ map: textTex([d.game.title, "play"], { w: 512, h: 360, size: 40 }) }));
  screen.position.set(0, 1.25, 0.12); screen.rotation.x = -0.35; K.add(screen);
  g.add(K);
  addBox(x, z, 0.45, ZONES[zoneId].segs);
  return addExhibit(g, hitBoxFor(K, 0.5), { type: "game", id, name: d.game.title }, zoneId);
}
// a theme bay in the Rotunda
function buildBay(g, zoneId, id, r, f, d) {
  const Wp = (u, v) => W(f, u, v);
  const [px, pz] = Wp(0, 0);
  if (d.plate) {
    const panel = new THREE.Group();
    const face = plane(2.4, 2.4, new THREE.MeshLambertMaterial({ map: svgTex(d.plate, { size: 512, pad: 0.1, bg: "#1a120b" }) }));
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.62, 2.62, 0.08), MAT.bronze); back.position.z = -0.05;
    panel.add(back, face); placeOnWall(panel, px, 3.2, pz, f.fx, f.fz); g.add(panel);
    addExhibit(g, hitBoxFor(panel, 0.2), { type: "plate", id, name: "The symbol of " + r.title }, zoneId);
  }
  const title = plane(3, 0.55, new THREE.MeshBasicMaterial({ map: textTex([r.title], { w: 640, h: 116, size: 48 }) }));
  placeOnWall(title, px, 5.0, pz, f.fx, f.fz); g.add(title);
  lectern(g, ...Wp(0, 2.4), { fx: -f.fx, fz: -f.fz }, { type: "room", id, name: r.title }, zoneId, r.title);
  const nSee = r.seeVault.length + r.seeFigs.length + r.homeVault.length + r.homeFigs.length;
  if (nSee) { const [x, z] = Wp(2.2, 0.35); wallBoard(g, x, 1.9, z, f.fx, f.fz, 1.3, 1.6, ["Across the archive", nSee + " exhibits"], { type: "see", id, name: "Across the archive" }, zoneId, { size: 50 }); }
  if (d.game) kiosk(g, ...Wp(-2.2, 1.4), { fx: -f.fx, fz: -f.fz }, d, id, zoneId);
}
function dropWing(zoneId) {
  const Z = ZONES[zoneId]; if (!Z || !Z.built) return;
  if (S.xrGrab) S.xrGrab.release(Z.exGroup);   // a relic's copy in the hand shares this wing's buffers: put it away before they are freed
  const gone = new Set();
  Z.exGroup.traverse((o) => {
    gone.add(o);
    if (o.geometry) o.geometry.dispose();
    // dispose only materials this wing made: not the museum's shared ones nor the inspector's (a mesh may carry an array)
    const shared = (m) => m === MAT.hit || m.userData.shared || Object.values(MAT).includes(m) || (S.insp && Object.values(S.insp.materials).includes(m));
    [].concat(o.material || []).forEach((m) => { if (shared(m)) return; ["map", "normalMap", "roughnessMap"].forEach((k) => { if (m[k] && m[k].isTexture) m[k].dispose(); }); m.dispose(); });
  });
  scene.remove(Z.exGroup); Z.exGroup = null; Z.built = false;
  // its door signs' entries in LOD go with it: manageZones drops only an entry whose sign has no parent, and a sign stays in its
  // detached room group, so the entry kept the whole dropped wing (meshes, canvases) alive, one more copy each visit
  for (let i = LOD.length - 1; i >= 0; i--) if (gone.has(LOD[i].obj)) LOD.splice(i, 1);
  removeSegs(Z.segs);
  S.exhibits = S.exhibits.filter((e) => e.zone !== zoneId);
}
async function loadDetail(zoneId) {
  if (S.detail[zoneId] || S.loading[zoneId]) return S.loading[zoneId];
  S.loading[zoneId] = fetch("museum/wings/" + zoneId + ".json").then((r) => r.json()).then((j) => { S.detail[zoneId] = j; S.loading[zoneId] = null; if (distToBox(ZONES[zoneId].box, S.pos) < BUILD_NEAR) buildWingExhibits(zoneId); });
  return S.loading[zoneId];
}
function distToBox(b, p) { const dx = Math.max(b.min.x - p.x, 0, p.x - b.max.x), dz = Math.max(b.min.z - p.z, 0, p.z - b.max.z); return Math.hypot(dx, dz); }
// inside a room only that room's exhibits are drawn; from a corridor, the rooms whose doors are near
function roomVisibility(z, d) {
  z.exGroup.visible = (d == null ? distToBox(z.box, S.pos) : d) < SHOW_FAR && zoneSeen(z.id);
  z.exGroup.children.forEach((rg) => { if (rg.userData.box) rg.visible = (S.inRoom ? rg.name === "room-" + S.inRoom : distToBox(rg.userData.box, S.pos) < ROOM_SHOW) && cellSeen(rg.name.slice(5)); });
}
// In the headset only (handoff/vr-performance-budget.md §5): what the plan's doors let the visitor see (portals.js).
// S.cull is the set of cells seen from the head; null on the flat screen, or when the head is outside every cell, and
// then nothing is culled, so the flat museum is exactly as before. A zone is seen when any of its cells is; an id that
// is not a cell (a Rotunda bay, say) is never culled by this.
function cullUpdate() {
  const on = renderer.xr.isPresenting && S.portals;
  const set = on ? S.portals.visible(S.pos.x, S.pos.z) : null;
  const key = set ? [...set].sort().join(",") : "";
  if (key === S.cullKey) return false;
  S.cullKey = key; S.cull = set;
  S.cullZones = set ? new Set([...set].map((id) => S.portals.zoneOf(id))) : null;
  S.cullCor = !!set && [...set].some((id) => id.indexOf("cor:") === 0);
  return true;
}
function cellSeen(id) { return !S.cull || !S.portals.cells.has(id) || S.cull.has(id); }
// the Spine's door frames stand 0.21 m out into each wing's corridor, so the Spine's shell is kept whenever a corridor is seen
function zoneSeen(id) { return !S.cullZones || S.cullZones.has(id) || (id === "spine" && S.cullCor); }
// the statues in their rooms: each fetched once the visitor is within STATUE_FETCH of its room, and shown (pedestal,
// statue, tap target) exactly when its room's exhibits are: from inside the room, or within ROOM_SHOW of it while not
// inside another room (roomVisibility), so a statue is never drawn behind the walls of a neighbouring room
const STATUE_FETCH = 22;
function statueTick() {
  if (!S.statues) return;
  for (const s of S.statues) {
    const d = distToBox(s.box, S.pos);
    if (s.state === "idle" && d < STATUE_FETCH) {
      s.state = "loading";
      loadStatue(s.st, s.holder).then((t) => { s.state = "ready"; s.tris = t.tris; s.nearTris = t.nearTris; s.midTris = t.midTris; s.farTris = t.farTris; S.dirty = true; })
        .catch((e) => { s.state = "failed"; console.warn("The " + s.st.name + " statue could not be loaded.", e); });
    }
    const vis = (S.inRoom ? S.inRoom === s.st.room : d < ROOM_SHOW) && cellSeen(s.st.room);
    if (s.ped.visible !== vis) { s.ped.visible = vis; S.dirty = true; }
  }
}
function manageZones() {
  cullUpdate();
  for (let i = LOD.length - 1; i >= 0; i--) {
    const l = LOD[i];
    if (!l.obj.parent) { LOD.splice(i, 1); continue; }
    if (S.cull && l.cell === undefined) { l.obj.updateWorldMatrix(true, false); const p = new THREE.Vector3().setFromMatrixPosition(l.obj.matrixWorld), c = S.portals.cellAt(p.x, p.z); l.cell = c ? c.id : null; }   // the cell a sign hangs in
    l.obj.visible = l.obj.position.distanceTo(S.pos) < l.far && (!l.cell || cellSeen(l.cell));
  }
  if (S.sky) S.sky.root.visible = !!(ZONES.rotunda && ZONES.rotunda.group.visible);
  statueTick();
  const inside = S.regions.find((r) => r.room && S.pos.x > r.x0 && S.pos.x < r.x1 && S.pos.z > r.z0 && S.pos.z < r.z1);
  S.inRoom = inside ? inside.room : null;
  for (const z of Object.values(ZONES)) {
    const d = distToBox(z.box, S.pos);
    z.group.visible = (d < SHOW_FAR || z.id === "spine") && zoneSeen(z.id);
    if (z.decorGroup) {
      const E = S.eras[z.id], here = S.regions.find((r) => r.era === z.id && S.pos.x >= r.x0 - 0.3 && S.pos.x <= r.x1 + 0.3 && S.pos.z >= r.z0 - 0.3 && S.pos.z <= r.z1 + 0.3);
      const bySpine = E && Math.abs(S.pos.x) < SPINE_HALF + 0.3 && Math.abs(S.pos.z - E.zk) < 14;
      z.decorGroup.visible = !!(here || bySpine);
    }
    for (const r of z.decorRooms || []) {                    // a room's fittings and flames: only in or near it (as its exhibits)
      const vis = z.group.visible && z.decorGroup.visible && (S.inRoom ? r.id === S.inRoom : distToBox(r.box, S.pos) < 10) && cellSeen(r.id);
      if (vis !== r.group.visible || r.flamesShown !== vis) { r.group.visible = vis; r.flamesShown = vis; S.style.setAreaVisible(r.id, vis); S.dirty = true; }
    }
    if (z.id === "hall" || z.id === "spine") continue;
    if (d < FETCH_NEAR && !S.detail[z.id]) loadDetail(z.id);
    if (d < BUILD_NEAR && !z.built && S.detail[z.id]) buildWingExhibits(z.id);
    else if (d > DROP_FAR && z.built) dropWing(z.id);
    if (z.exGroup && !z.exGroup.parent) z.exGroup = null;
    if (z.exGroup) roomVisibility(z, d);
  }
  // in the headset the planetarium follows the Rotunda's shell in the same check, so it never appears a check late
  if (S.sky && S.cull) S.sky.root.visible = !!(ZONES.rotunda && ZONES.rotunda.group.visible);
  bulbTick();
}
// The lamp bulbs and their glows are one instanced mesh and one Points object for the whole museum (two draw calls). In the
// headset only, they keep just the bulbs whose cell the doors let the visitor see (S.cull, portals.js), so a wing behind the
// walls costs no bulb triangles, and the two draw calls stay two. A bulb in no cell (a Rotunda bay) is always kept. On the
// flat screen S.cull is null and every bulb is shown, exactly as before. VR-STATUS Next 9 ("109", the lamp bulbs).
function bulbTick() {
  const B = S.bulbs; if (!B) return;
  if (S.cull && S.portals) for (const l of B.list) if (l.cell === undefined) { const c = S.portals.cellAt(l.p.x, l.p.z); l.cell = c ? c.id : null; }
  const keep = S.cull && !B.forceAll ? B.list.filter((l) => !l.cell || cellSeen(l.cell)) : null;
  const key = keep ? keep.map((l) => l.k).join(",") : "all";
  if (key !== B.key) bulbShow(keep);
}
function bulbShow(keep) {
  const B = S.bulbs, list = keep || B.list, mtx = new THREE.Matrix4(), pos = B.glow.geometry.attributes.position;
  list.forEach((l, i) => { mtx.makeTranslation(l.p.x, l.p.y, l.p.z); B.mesh.setMatrixAt(i, mtx); pos.setXYZ(i, l.p.x, l.p.y, l.p.z); });
  B.mesh.count = list.length; B.mesh.instanceMatrix.needsUpdate = true; B.mesh.visible = list.length > 0;
  pos.needsUpdate = true; B.glow.geometry.setDrawRange(0, list.length); B.glow.visible = list.length > 0;
  // bounds from the kept bulbs only (the glow buffer's unused tail still holds old points): widened by the bulb's radius,
  // and for the glows by half the sprite's size, so neither is culled while any part of it is in view
  if (list.length) {
    const sph = new THREE.Sphere().setFromPoints(list.map((l) => l.p));
    B.mesh.boundingSphere = new THREE.Sphere(sph.center.clone(), sph.radius + 0.09);
    B.glow.geometry.boundingSphere = new THREE.Sphere(sph.center.clone(), sph.radius + 0.55);
  }
  B.key = keep ? keep.map((l) => l.k).join(",") : "all"; B.shown = list.length; S.dirty = true;
}

// ---------------------------------------------------------------- lights: pooled onto the nearest lamps
let flick = 0;
// objects shown with plain pages instead of illustrative script (Carter's decision, 2026-10-06)
const PLAIN_PAGES = new Set(["v28", "v29"]);
const BULB = new THREE.Color("#ffb46a"), FLAME = new THREE.Color("#ffa860");
// In a headset the pool is only 2 lights (3 on Quest 3). Handing a light from one lamp to the next at once made the walls
// and floor jump (Carter's "hallway walls glitch", walk item 3): walking the Wing II corridor, the light on a stretch of its
// walls jumped a dozen times, up to ten times its average in a single frame (tools/xr-entry-check.js section 12). There a
// light moves to a new lamp only by fading out and back in (POOL_FADE each way), one light at a time, and only when the new
// lamp is clearly nearer (POOL_HYST). A light whose lamp is beyond its reach lights nothing, so it moves at once (and fades
// in). Each light's flicker follows its lamp, not its slot. The flat museum keeps its pool exactly as before.
const POOL_FADE = 0.3, POOL_HYST = 0.5;   // seconds to fade out (and again to fade in); metres nearer a new lamp must be
let poolFade = false;
function lightLevel(L, l, k) {
  L.position.copy(l.p); L.color.copy(l.flame ? FLAME : BULB);
  const f = l.flame
    ? 0.84 + 0.1 * Math.sin(flick * 9.3 + k * 2.1) * Math.sin(flick * 4.1 + k) + 0.06 * Math.sin(flick * 23 + k * 5)
    : 0.93 + 0.07 * Math.sin(flick * 7 + k * 2.1) * Math.sin(flick * 3.3 + k);
  return 26 * l.s * f;
}
function poolXR(dt, near) {
  const P = S.pos, dist = (l) => l.p.distanceTo(P), slots = lit.map((L) => L.userData.pool || (L.userData.pool = { lamp: null, w: 0, next: null }));
  for (const u of slots) {                                    // fades under way
    if (u.next) { u.w -= dt / POOL_FADE; if (u.w <= 0) { u.w = 0; u.lamp = u.next; u.next = null; } }
    else if (u.lamp && u.w < 1) u.w = Math.min(1, u.w + dt / POOL_FADE);
  }
  // hand on: the slot with the farthest lamp gives it up to the nearest lamp no slot holds, if that one is clearly nearer.
  // A slot that is empty or whose lamp is out of reach changes at once (and fades in); otherwise one fade at a time.
  for (let guard = 0; guard < slots.length; guard++) {
    const held = new Set(); slots.forEach((u) => { if (u.lamp) held.add(u.lamp); if (u.next) held.add(u.next); });
    const cand = near.find((e) => !held.has(e[0])); if (!cand) break;
    let worst = null, wd = -1;
    slots.forEach((u, i) => { if (u.next) return; const d = u.lamp ? dist(u.lamp) : Infinity; if (d > wd) { wd = d; worst = i; } });
    if (worst === null || wd <= Math.sqrt(cand[1]) + POOL_HYST) break;
    const u = slots[worst];
    if (!u.lamp || wd >= lit[worst].distance) { u.lamp = cand[0]; u.w = 0; continue; }
    if (slots.some((v) => v.next)) break;
    u.next = cand[0]; break;
  }
  lit.forEach((L, i) => { const u = slots[i]; L.intensity = u.lamp ? lightLevel(L, u.lamp, u.lamp.k) * u.w : 0; });
}
function updateLights(dt) {
  const p = S.pos;
  const near = S.lampAnchors.map((l) => [l, l.p.distanceToSquared(p)]).sort((a, b) => a[1] - b[1]).slice(0, lit.length + 1);
  if (poolFade) poolXR(dt || 0, near);
  else {
    // among flames, only the nearest three are real lights (plans/museum-visual-pass.md §4); the rest are glow and painted light
    const flames = near.length && near[0][0].flame, n = flames ? Math.min(3, lit.length) : lit.length;
    lit.forEach((L, i) => {
      const e = near[i];
      if (!e || i >= n) { L.intensity = 0; return; }
      L.intensity = lightLevel(L, e[0], i);
    });
  }
  lantern.intensity = 2.8 * (0.9 + 0.07 * Math.sin(flick * 8.7) * Math.sin(flick * 3.1) + 0.03 * Math.sin(flick * 21));
}

// ---------------------------------------------------------------- the light rig in a headset
// handoff/vr-performance-budget.md §2 as settled in AM-PER-01: at most 5 lights on the floor tier (Quest 2 and unknown
// headsets) and 6 on Quest 3, counted in the scene graph. three.js evaluates every switched-on light in every lit pixel,
// even at intensity 0, so the cut is made by switching lights off (visible = false), not by dimming them. In a session:
// 1 hemisphere (the lightning one is folded into it) + ambient + the visitor's lantern + 2 pooled lamp lights (3 on
// Quest 3). The flat museum keeps its rig exactly as before. The rig changes only when a session starts or ends, so
// three.js rebuilds its shaders for the new light count once, not during a lightning flash.
const XR_POOL = { floor: 2, q3: 3 };
let hemiMerged = false;
const flashTmp = new THREE.Color();
function lightRig(tier) {   // tier: null for the flat museum, else xr.js's tier ("floor" / "q3")
  const k = tier ? Math.min(pool.length, XR_POOL[tier] || XR_POOL.floor) : pool.length;
  lit = pool.slice(0, k);
  pool.forEach((L, i) => { L.visible = i < k; if (i >= k) L.intensity = 0; });
  hemiMerged = !!tier; poolFade = !!tier; pool.forEach((L) => { L.userData.pool = null; }); flashLight.visible = !tier; flashLight.intensity = 0;
  setFlash(0);
}
// the lightning in the skylights (world.flash, 0..1). Flat: its own hemisphere light, as before. In a headset: added
// into the one hemisphere. three.js sums each hemisphere's colour × intensity, so one light with the summed colours
// lights every surface the same as the two did.
function setFlash(f) {
  if (!hemiMerged) {
    flashLight.intensity = f * FLASH.i;
    if (hemi.intensity !== HEMI.i) { hemi.color.set(HEMI.sky); hemi.groundColor.set(HEMI.ground); hemi.intensity = HEMI.i; }
    return;
  }
  hemi.intensity = 1;
  hemi.color.set(HEMI.sky).multiplyScalar(HEMI.i).add(flashTmp.set(FLASH.sky).multiplyScalar(f * FLASH.i));
  hemi.groundColor.set(HEMI.ground).multiplyScalar(HEMI.i).add(flashTmp.set(FLASH.ground).multiplyScalar(f * FLASH.i));
}

// ---------------------------------------------------------------- where am I
function locate() {
  const p = S.pos;
  let reg = null;
  for (const r of S.regions) {
    if (r.round) { if (Math.hypot(p.x - ROT.cx, p.z - ROT.cz) <= ROT.r + 0.1) { reg = r; } continue; }
    if (p.x >= r.x0 - 0.05 && p.x <= r.x1 + 0.05 && p.z >= r.z0 - 0.05 && p.z <= r.z1 + 0.05) { reg = r; if (r.room) break; }
  }
  if (!reg) return;
  const inRot = reg.id === "rotunda" && !!(S.sky && S.sky.state.data);
  if ($("mu-sky").hidden === inRot) { $("mu-sky").hidden = !inRot; document.body.classList.toggle("mu-in-sky", inRot); }
  let text, sub;
  if (reg.room) { const e = S.eras[reg.era]; sub = "Wing " + e.num + " · " + e.name; text = reg.label; }
  else if (reg.id === "rotunda") {
    // nearest bay
    let best = null, bd = 1e9;
    for (const id of S.manifest.themes.map((t) => t.chapter).filter(Boolean)) { const r = S.rooms[id]; if (!r || !r.frame) continue; const d = Math.hypot(p.x - r.frame.ox, p.z - r.frame.oz); if (d < bd) { bd = d; best = id; } }
    sub = "The Rotunda · Comparative themes"; text = bd < 7.5 ? S.rooms[best].title : "The Rotunda";
    reg = Object.assign({}, reg, { room: bd < 7.5 ? best : null });
  } else { text = reg.label; sub = reg.era ? "Corridor" : "The Divine Archives"; }
  const areaId = reg.room || (reg.era ? "cor:" + reg.era : reg.id);
  S.styledHere = !!styleOf(areaId);
  const key = sub + "|" + text;
  if (key !== S.where) {
    S.where = key; S.room = reg.room || null;
    $("mu-where").innerHTML = "<small>" + esc(sub) + "</small>" + esc(text);
    if (!$("mu-guide").hidden) renderGuide();
  }
}

// ---------------------------------------------------------------- label cards
function roomTitle(id) { const r = S.rooms[id]; return r ? r.title : id; }
// the hover tag ("E  Lion Man") belongs to the view; any label or examined object opening over it takes it down, so
// it never floats over a different object (museum fix batch item 6). The next frame in the halls puts it back.
function clearHover() {
  S.hover = null; S.skyHover = null;
  $("mu-tag").hidden = true; $("mu-reticle").classList.remove("on");
}
// The card's HTML for an exhibit's data: one source for the flat card (openCard) and the headset's reading plaque
// (xr-read.js), so the two can never say different things. null when the exhibit has no card of its own.
function cardHTML(d) {
  let h = "";
  const zoneOf = (id) => (S.rooms[id] ? S.rooms[id].zone : null);
  const detailFor = (id) => S.detail[zoneOf(id)];
  const btn = (href, label, ghost) => `<a class="${ghost ? "ghost" : ""}" href="${esc(href)}">${esc(label)}</a>`;
  const go = (id, label) => `<button type="button" class="ghost" data-go="${esc(id)}">${esc(label || "Go to its room")}</button>`;
  if (d.type === "vault") {
    const v = findVaultItem(d.id);
    h = `<p class="mu-cat">Vault · ${esc(v.category)}</p><h2 id="mu-card-h">${esc(v.title)}</h2>` +
      (v.forgery ? `<span class="mu-flag">Proven forgery</span>` : "") +
      (v.prop && !v.rendition && !hasRelic(d.id) ? `<span class="mu-flag soft">Stand-in, not a replica</span>` : "") +
      (v.noImage ? `<span class="mu-flag soft">No image shown</span>` : "") +
      (v.floor ? `<span class="mu-flag soft">Generic mosaic pattern, not the floor itself</span>` : "") +
      (v.rendition || (v.prop && hasRelic(d.id)) ? `<span class="mu-flag soft">A modelled rendition, not a replica</span>` : "") +
      `<p class="mu-meta">${esc(v.dated)}<br>${esc(v.held)}</p><p>${esc(v.summary)}</p>` +
      (v.noImage ? `<p class="mu-contested">${esc(v.noImage)}</p>` : "") +
      `<div class="mu-actions">${btn("vault/" + v.slug + ".html", "Open the Vault entry")}${btn("vault/" + v.slug + ".html#evidence", "The evidence, honestly", true)}` +
      (v.home && v.home !== S.room ? go(v.home, "Go to its room: " + roomTitle(v.home)) : "") + `</div>`;
  } else if (d.type === "fig") {
    const f = findFig(d.id);
    h = (f.svg ? `<div class="mu-art" aria-hidden="true">${f.svg}</div>` : "") +
      `<p class="mu-cat">Pantheon · ${esc(f.tradition)}</p><h2 id="mu-card-h">${esc(f.name)}</h2><p class="mu-meta">${esc(f.epithet)}</p>` +
      `<p>${esc(f.desc)}</p>` + (f.contested ? `<p class="mu-contested"><strong>Contested:</strong> ${esc(f.contested)}</p>` : "") +
      `<p class="mu-meta">The emblem is an interpretive drawing of traditional attributes, not a likeness.</p>` +
      `<div class="mu-actions">${btn("pantheon.html#" + d.id, "Open in the Pantheon")}${btn("chapters/" + f.home + ".html#figures", "Read the chapter", true)}` +
      (f.home !== S.room && S.rooms[f.home] ? go(f.home, "Go to its room: " + roomTitle(f.home)) : "") + `</div>`;
  } else if (d.type === "room") {
    const R = detailFor(d.id).rooms[d.id];
    h = `<p class="mu-cat">${esc(R.eraLabel)}</p><h2 id="mu-card-h">${esc(R.title)}</h2>` +
      `<p>${esc(R.summary)}</p><div class="mu-actions">${btn("chapters/" + d.id + ".html", "Read the chapter")}` +
      `${btn("chapters/" + d.id + ".html#evidence", "The evidence, honestly", true)}${btn("chapters/" + d.id + ".html#symbology", "Symbology", true)}</div>` +
      `<div class="mu-actions" data-rituals-for="${esc(d.id)}" hidden></div>`;
  } else if (d.type === "plate") {
    const R = detailFor(d.id).rooms[d.id];
    h = `<div class="mu-art" aria-hidden="true">${R.plate}</div><p class="mu-cat">Chapter symbol</p><h2 id="mu-card-h">${esc(R.title)}</h2><p>${esc(R.plateCaption)}</p>` +
      `<div class="mu-actions">${btn("chapters/" + d.id + ".html#symbology", "Read the symbology")}` + (R.game ? btn("symbols.html#play=" + R.game.id, "Play " + R.game.title, true) : "") + `</div>`;
  } else if (d.type === "game") {
    const R = detailFor(d.id).rooms[d.id];
    h = `<p class="mu-cat">Game</p><h2 id="mu-card-h">${esc(R.game.title)}</h2><p>A game built from the facts of <em>${esc(R.title)}</em>. Every fact it shows is checked against the chapter's text.</p>` +
      `<div class="mu-actions">${btn("symbols.html#play=" + R.game.id, "Play")}${btn("chapters/" + d.id + ".html", "Read the chapter", true)}</div>`;
  } else if (d.type === "see") {
    const r = S.rooms[d.id], N = S.manifest.names;
    const items = (r.bay ? r.homeVault : []).concat(r.seeVault).map((v) => ({ t: N.vault[v][0], href: "vault/" + findVaultSlug(v) + ".html", home: N.vault[v][1], kind: "Vault" }))
      .concat((r.bay ? r.homeFigs : []).concat(r.seeFigs).map((f) => ({ t: N.figs[f][0], href: "pantheon.html#" + f, home: N.figs[f][1], kind: "Pantheon" })));
    h = `<p class="mu-cat">${r.bay ? "Across the archive" : "See also"}</p><h2 id="mu-card-h">${esc(r.title)}</h2>` +
      `<p class="mu-meta">${r.bay ? "Objects and figures this theme draws on, each displayed in its home room." : "Objects and figures connected with this chapter that are displayed in other rooms."}</p><ul class="mu-list">` +
      items.map((it) => `<li><a href="${esc(it.href)}">${esc(it.t)}</a><small>${it.kind} · displayed in ${esc(roomTitle(it.home))} ${S.rooms[it.home] && it.home !== d.id ? `· <button type="button" data-go="${esc(it.home)}">go there</button>` : ""}</small></li>`).join("") + `</ul>`;
  } else if (d.type === "living") {
    h = `<p class="mu-cat">A living tradition</p><h2 id="mu-card-h">${esc(roomTitle(d.id))}</h2><p>This tradition is living and practised today. Its room stands in this wing because the archive's chronology places the start of its documented story here, not its end.</p>` +
      `<p>Much of its sacred knowledge is held by its own communities and is not published; the archive, and this museum, show only what is public.</p><div class="mu-actions">${btn("chapters/" + d.id + ".html", "Read the chapter")}</div>`;
  } else if (d.type === "era") {
    const e = S.manifest.eras.find((x) => x.slug === d.era);
    h = `<p class="mu-cat">Wing ${esc(e.num)}</p><h2 id="mu-card-h">${esc(e.name)}</h2><p class="mu-meta">${esc(e.dates)}</p><p>${esc(e.blurb || "")}</p>` +
      `<div class="mu-actions">${btn("eras/" + e.slug + ".html", "Read about this age")}</div><p class="mu-meta" style="margin-top:.8rem">Rooms: ${(S.manifest.wings[e.slug] || []).map((id) => `<button type="button" class="mu-linkish" data-go="${id}">${esc(roomTitle(id))}</button>`).join(" · ")}</p>`;
  } else if (d.type === "pilgrimage") {
    const P = (window.PILGRIMAGE && window.PILGRIMAGE.sites) || [], live = P.filter((x) => x.status === "live");
    h = `<p class="mu-cat">A portal</p><h2 id="mu-card-h">The Pilgrimage</h2>` +
      `<p>Step through to walk inside the sacred sites themselves, each modelled from the best record that survives and saying on site what is measured, what is estimated and what is reconstructed, with renditions of objects linked to the Vault. Sites open one or two at a time; ${P.length - live.length} more are in preparation.</p>` +
      (live.length ? `<ul class="mu-list">${live.map((x) => `<li><a href="pilgrimage/${esc(x.id)}.html">${esc(x.name)}</a><small>${esc(x.place || "")}</small></li>`).join("")}</ul>` : "") +
      `<div class="mu-actions">${live.length ? btn("pilgrimage/" + live[0].id + ".html", "Walk the " + live[0].name.replace(/^The /, "")) : ""}${btn("pilgrimage.html", "All sites", true)}</div>`;
  } else if (d.type === "about") {
    h = `<p class="mu-cat">The Museum</p><h2 id="mu-card-h">About this museum</h2>` +
      `<p>The building is generated from the archive itself: one room per chapter, arranged by the Nine Ages, with the comparative themes in the Rotunda. A room holds the Vault objects and Pantheon figures whose home is that chapter; items that belong to several chapters are displayed once, in their home room, and listed on the other rooms' "See also" boards.</p>` +
      `<p>The objects in the cases are <strong>modelled renditions</strong> built from the descriptions in their Vault entries, never replicas: none is modelled from measurements or scans, and any writing on them is illustrative marks, not the text, and the figures appear as the Pantheon's <strong>interpretive emblems</strong>, never as likenesses. Figures whose tradition does not depict them appear as calligraphy. Objects that the Vault shows without images are marked by plaques.</p>` +
      `<p>The exception is the <strong>statues</strong> that stand in some rooms (Shiva in Global Hinduism, Zeus in Classical Greece): each card says what comes from a real scan of a real statue, what was made for it here, and whose work it rests on; none is presented as a likeness of a person or god.</p>` +
      `<p>Each room has its own <strong>sky</strong> in a skylight and its own <strong>ground</strong> under the glass floor, chosen to suit the room: a storm over the witch trials, a brook for the Buddha. These are <strong>atmosphere</strong>, not reconstructions of any real place. Animals live in them, and each room has its own sound (Sound button to turn it off). "Reduce motion" stills them and turns off the lightning.</p>` +
      `<p>Every label keeps belief and evidence apart and links to the archive's page, where the sources and the evidence verdict live.</p>` +
      `<div class="mu-actions">${btn("methodology.html", "The methodology")}${btn("index.html", "The archive", true)}</div>`;
  } else if (d.type === "trails") {
    h = `<p class="mu-cat">Trails</p><h2 id="mu-card-h">Walk one tradition through the ages</h2><p>The museum is arranged by time, so a single tradition's rooms are spread across the wings. A trail takes you through them in order.</p><ul class="mu-list">` +
      S.manifest.trails.map((t) => `<li><strong>${esc(t.name)}</strong><small>${t.rooms.map((id) => esc(roomTitle(id))).join(" → ")} · <button type="button" data-trail="${t.id}">start</button></small></li>`).join("") + `</ul>`;
  } else if (d.type === "sky") {
    if (!S.sky || !S.sky.state.data) return null;
    h = S.sky.card(d, (id) => roomTitle(id));
  } else if (d.type === "directory") return null;
  else if (d.type === "statue") {
    const st = STATUES.find((x) => x.id === d.id), s = S.statues && S.statues.find((x) => x.st.id === d.id);
    h = `<p class="mu-cat">${esc(roomTitle(st.room))} · a statue</p><h2 id="mu-card-h">${esc(st.name)}</h2><p class="mu-meta">${esc(st.sub)}</p>` +
      `<p>${esc(st.made)}</p>` + (st.open ? `<p>${esc(st.open)}</p>` : "") +
      (st.page.startsWith("rotunda/") ? `<p class="mu-meta">The full plaque, the credits and licences are on the statue's own page, where you can turn it in 3D.</p>` : "") +
      (s && s.state === "failed" ? `<p class="mu-meta">This statue could not be loaded here.</p>` : "") +
      `<div class="mu-actions">${btn(st.page, st.pageLabel)}${st.id === "zeus" ? btn("pantheon.html#zeus", "Zeus in the Pantheon", true) : btn("rotunda/index.html", "The Rotunda Circle", true)}</div>`;
  }
  else if (d.type === "reserved") {
    h = `<p class="mu-cat">Comparative theme</p><h2 id="mu-card-h">${esc(d.name)}</h2><p>This alcove is reserved for a theme chapter that has not been written yet. It will open when the chapter is published.</p><div class="mu-actions">${btn("themes.html", "All themes")}</div>`;
  } else if (d.type === "end") {
    h = `<p class="mu-cat">The Spine gallery</p><h2 id="mu-card-h">Here the Nine Ages end, for now</h2><p>The archive is still being written; new chapters open new rooms, and the museum is rebuilt from the archive each time.</p><div class="mu-actions">${btn("index.html", "Back to the archive")}</div>`;
  }
  return h;
}
// what the inspector says under a Vault object that has a stand-in (null: it has none, the plain card shows instead)
function inspectNote(id) {
  const v = findVaultItem(id);
  if (!v || !v.prop || (v.floor && !hasRelic(id))) return null;
  return v.rendition
    ? "A modelled rendition, after published descriptions and a photograph of the reliquary; not a replica of the object."
    : PLAIN_PAGES.has(id) ? "A modelled rendition, after the description in its Vault entry; not a replica. Its pages are left plain: the archive does not draw imitation Qur'anic script. Read it in English gives what the real leaves contain."
    : hasRelic(id) ? "A modelled rendition, after the description in its Vault entry; not a replica. Its writing is illustrative marks; Read it in English gives what the real object says."
    : "A generic stand-in for this kind of object, not a replica of it. Its writing is illustrative marks; Read it in English gives what the real object says.";
}
function openCard(ex) {
  const d = ex.data, b = $("mu-card-body");
  clearHover();
  if (d.type === "directory") { showDirectory(); return; }
  const h = cardHTML(d);
  if (h == null) return;
  if (d.type === "sky") S.sky.highlight(d.what === "cons" ? d.id : null);
  // a Vault object with a stand-in comes out of its case: turn it, zoom it, open it, beside its label
  if (d.type === "vault" && S.insp) {
    const note = inspectNote(d.id);
    if (note) {
      S.cardAt = performance.now(); unlock();
      S.insp.open(findVaultItem(d.id).prop, h, note, d.id);
      return;
    }
  }
  if (S.ritual) { S.ritual.close(); S.ritual = null; }
  b.innerHTML = h;
  S.card = ex; S.cardAt = performance.now();
  unlock();
  $("mu-card-wrap").hidden = false;
  $("mu-card").focus();
  if (d.type === "room") offerRituals(d.id);
}

// ---------------------------------------------------------------- guided walkthroughs (opt-in; framework Phase 2)
// A room whose chapter has a published walkthrough (docs/assets/framework/rituals/index.json, written by
// tools/build-framework.js) offers it on its lectern card. Nothing loads until the card opens, and the player
// and engine load only when the visitor asks for the walkthrough. No scores; the visitor can leave at any point.
let ritualIndex = null;
const loadScript = (src) => new Promise((ok, fail) => { const el = document.createElement("script"); el.src = src; el.onload = ok; el.onerror = fail; document.head.appendChild(el); });
let ritualCode = null;
const ritualJSON = {};
const getRitualIndex = () => (ritualIndex = ritualIndex || fetch("assets/framework/rituals/index.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null));
const getRitual = (slug) => (ritualJSON[slug] = ritualJSON[slug] || fetch("assets/framework/rituals/" + slug + ".json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error("ritual " + slug); return r.json(); }));
const getRitualCode = () => (ritualCode = ritualCode || Promise.all([loadScript("assets/framework/sequence-engine.js?v=1"), loadScript("assets/framework/ritual-player.js?v=4")]));
// for the inspector: a walkthrough tied to a Vault object is launched from its case (data/rituals/*.json, museum_object)
const RITUALS_FOR_INSPECTOR = {
  forObject: (id) => getRitualIndex().then((idx) => (idx && idx.objects && idx.objects[id]) || null),
  load: (slug) => Promise.all([getRitualCode(), getRitual(slug)]).then(([, r]) => r)
};
function offerRituals(roomId) {
  getRitualIndex().then((idx) => {
    const slot = $("mu-card-body").querySelector(`[data-rituals-for="${roomId}"]`);
    const list = idx && idx.rooms && idx.rooms[roomId];
    if (!slot || !list || !list.length) return;
    slot.innerHTML = list.map((slug) => `<button type="button" class="ghost" data-ritual="${esc(slug)}">Guided walkthrough: ${esc(idx.rituals[slug].title)}</button>`).join("");
    slot.hidden = false;
    slot.querySelectorAll("[data-ritual]").forEach((el) => el.addEventListener("click", () => openRitual(el.getAttribute("data-ritual"))));
  });
}
function openRitual(slug) {
  Promise.all([getRitualCode(), getRitual(slug)])
    .then(([, ritual]) => {
      if ($("mu-card-wrap").hidden) return;
      S.ritual = window.RitualPlayer.open($("mu-card-body"), ritual, { chapterBase: "chapters/", onClose: () => { S.ritual = null; closeCard(); } });
    })
    .catch(() => { const slot = $("mu-card-body").querySelector("[data-ritual]"); if (slot) slot.textContent = "The walkthrough could not be loaded."; });
}
function closeCard() { if (S.ritual) { S.ritual.close(); S.ritual = null; } $("mu-card-wrap").hidden = true; S.card = null; S.dirty = true; if (S.sky) S.sky.highlight(null); S.skyHover = null; $("mu-stage").querySelector("canvas").focus(); }
function findFig(id) { let any = null; for (const D of Object.values(S.detail)) { const f = D.figs[id]; if (f && f.svg) return f; if (f) any = f; } return any; }
function findVault(id) { return Object.values(S.detail).find((D) => D.vault[id]); }
function findVaultItem(id) { const D = findVault(id); return D ? D.vault[id] : null; }
function findVaultSlug(id) { return S.manifest.names.vault[id][2]; }

// ---------------------------------------------------------------- planetarium controls
function skySites() {
  const sel = $("mu-sky-site"); if (!sel || !S.sky) return;
  sel.innerHTML = S.sky.state.data.sites.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join("");
  sel.autocomplete = "off"; sel.value = S.sky.state.site.id;   // a browser restoring the form must not show one site over another's sky
  sel.addEventListener("change", () => S.sky.setSite(sel.value));
  $("mu-sky-now").addEventListener("click", () => { S.sky.setMode(S.sky.state.mode === "now" ? "tonight" : "now"); skyPanel(); });
  $("mu-sky-run").addEventListener("click", () => { S.sky.toggleRun(); skyPanel(); });
  $("mu-sky-lines").addEventListener("click", () => { S.sky.toggleLines(); skyPanel(); S.dirty = true; });
  $("mu-sky-about").addEventListener("click", () => openCard({ data: { type: "sky", what: "about" } }));
}
function skyPanel() {
  if (!S.sky || !S.sky.state.data) return;
  const st = S.sky.state;
  $("mu-sky-now").textContent = st.mode === "now" ? "Tonight, 22:00" : "Now";
  $("mu-sky-run").textContent = st.run ? "Stop the sky" : "Run the sky";
  $("mu-sky-run").setAttribute("aria-pressed", String(st.run));
  $("mu-sky-lines").setAttribute("aria-pressed", String(st.lines));
  const t = S.sky.timeLabel(), el = $("mu-sky-time"); if (el.textContent !== t) el.textContent = t;
  // every place that names the sky follows the one the dome shows (museum fix batch item 6: Giza chosen, "Sky over Babylon")
  const sel = $("mu-sky-site"); if (sel && sel.value !== st.site.id) sel.value = st.site.id;
  document.querySelectorAll("[data-sky-time]").forEach((p) => { if (p.textContent !== t) p.textContent = t; });
}

// ---------------------------------------------------------------- room guide
function renderGuide() {
  const body = $("mu-guide-body");
  const G = S.room ? guideItems(S.room) : { here: [], missing: [] }, here = G.here;
  let h = "";
  if (S.room) {
    const r = S.rooms[S.room];
    h += `<h3>${esc(r.title)}</h3><ul>` + here.map((e) => `<li><button type="button" data-ex="${S.exhibits.indexOf(e)}">${esc(e.data.name)}<small>${esc(typeLabel(e.data.type))}</small></button></li>`).join("") +
      // a Directory item with no exhibit standing in the room yet: still named, linked to its page
      G.missing.map((it) => `<li><a href="${esc(it.href)}">${esc(it.name)}<small>${esc(typeLabel(it.type))}</small></a></li>`).join("") + `</ul>`;
    if (!here.length) h += `<p class="mu-trail">Loading this room's exhibits…</p>`;
    // a walkthrough launched from a case in this room: every step as plain text, with its sources (filled in below)
    h += `<div data-guide-rituals="${esc(S.room)}"></div>`;
    const trail = S.manifest.trails.find((t) => t.rooms.indexOf(S.room) !== -1);
    if (trail) {
      const i = trail.rooms.indexOf(S.room), next = trail.rooms[i + 1], prev = trail.rooms[i - 1];
      h += `<p class="mu-trail">Trail: <strong>${esc(trail.name)}</strong> (${i + 1} of ${trail.rooms.length})</p><ul>` +
        (prev ? `<li><button type="button" data-go="${prev}">← ${esc(roomTitle(prev))}<small>previous on the trail</small></button></li>` : "") +
        (next ? `<li><button type="button" data-go="${next}">${esc(roomTitle(next))} →<small>next on the trail</small></button></li>` : "") + `</ul>`;
    }
  } else {
    h += `<p class="mu-trail">You are in ${esc(S.where.split("|")[1] || "the museum")}. Walk into a room, or choose one:</p>`;
    // the one hint to the secret in this hallway's wall (secret.js)
    if (S.where === "Corridor|Wing II · The Bronze Age") h += `<p class="mu-trail"><em>Some signs on these walls are not like the others.</em></p>`;
  }
  if (S.sky && S.sky.state.data && S.where.indexOf("The Rotunda") === 0) {
    const L = S.sky.state.data.lore, C = S.sky.state.data.cons;
    const cons = [...new Set(L.flatMap((e) => e.targets).filter((t) => C.some((c) => c.id === t)))];
    const pl = [...new Set(L.flatMap((e) => e.targets).filter((t) => t.startsWith("planet:")).map((t) => t.slice(7)))];
    const nm = { lun: "The Moon", mer: "Mercury", ven: "Venus", mar: "Mars", jup: "Jupiter", sat: "Saturn" };
    h += `<h3>The planetarium overhead</h3><p class="mu-trail" data-sky-time>${esc(S.sky.timeLabel())}</p><ul>` +
      `<li><button type="button" data-skyopen="about">About this sky<small>what the dome shows, and its sources</small></button></li>` +
      `<li><button type="button" data-skyopen="mw">The Milky Way<small>the archive's lore</small></button></li>` +
      `<li><button type="button" data-skyopen="horizon">The horizon<small>the archive's lore</small></button></li>` +
      pl.map((id) => `<li><button type="button" data-skyopen="planet:${id}">${esc(nm[id])}<small>where it is on this date, and its lore</small></button></li>`).join("") +
      cons.map((id) => `<li><button type="button" data-skyopen="cons:${id}">${esc(C.find((c) => c.id === id).name)}<small>constellation with lore in the archive</small></button></li>`).join("") + `</ul>`;
  }
  h += `<h3>Go to a room</h3><ul><li><button type="button" data-go="@hall">The entrance hall</button></li><li><button type="button" data-go="@rotunda">The Rotunda · themes</button></li>` +
    S.manifest.eras.map((e) => `<li><button type="button" data-go="@${e.slug}">Wing ${esc(e.num)} · ${esc(e.name)}</button></li>`).join("") + `</ul>`;
  // the Shop door (handoff/build-order-2026-12-25-doors.md 2): pages, not rooms, so links rather than walk buttons
  h += `<h3>Beyond the halls</h3><ul><li><a href="shop.html">The Museum Shop<small>copies to own, sold one step away</small></a></li>` +
    `<li><a href="books.html">The books<small>the archive as books, on Gumroad</small></a></li></ul>`;
  body.innerHTML = h;
  if (S.room) guideRituals(S.room);
}
function guideRituals(room) {
  getRitualIndex().then((idx) => {
    if (!idx || !idx.objects) return;
    const slugs = Object.values(idx.objects).filter((slug) => idx.rituals[slug] && idx.rituals[slug].chapter === "chapter:" + room);
    return Promise.all(slugs.map(getRitual)).then((list) => {
      const slot = $("mu-guide-body").querySelector(`[data-guide-rituals="${room}"]`); if (!slot) return;
      slot.innerHTML = list.map((r) => {
        const src = {}; r.sources.forEach((x) => { src[x.id] = x; });
        const obj = idx.rituals[r.id.replace(/^ritual:/, "")].object;
        return `<h3>Walk through the scene: ${esc(r.title)}</h3>` +
          `<p class="mu-trail">${esc(r.intro || "")}</p><ul><li><button type="button" data-ritual-at="${esc(obj)}">Open it at the case<small>the same steps, with the camera turning to each part of the scene</small></button></li></ul><ol class="mu-rit-guide">` +
          r.steps.slice().sort((p, q) => p.sequence_order - q.sequence_order).map((st) => `<li>` + st.text.split("\n").map((line) => /^[\u201c"]/.test(line) ? `<blockquote>${esc(line)}</blockquote>` : `<p>${esc(line)}</p>`).join("") +
            `<p class="mu-rit-src"><strong>Source:</strong> ${st.source_ids.map((id) => src[id] ? `<a href="${esc(src[id].url)}" rel="noopener" target="_blank">${esc(src[id].cite)}</a>` : "").filter(Boolean).join("; ")}</p></li>`).join("") + `</ol>`;
      }).join("");
    });
  }).catch(() => {});
}
// The room guide's list is bound to the Directory's data (manifest homeVault / homeFigs, the same lists the
// Directory prints), never to what merely stands near the room. Before 2026-11-01 vault objects and figures were
// picked by position, so a neighbour's medallions strayed in (Agni and Saraswati in Mesopotamia; Padmasambhava in
// Tantra) and a room's own ones placed past its bounds dropped out (Amitabha in Mahayana; Durga in Tantra).
function guideItems(room) {
  const r = S.rooms[room]; if (!r) return { here: [], missing: [] };
  const want = { vault: r.homeVault || [], fig: r.homeFigs || [] }, N = S.manifest.names;
  const own = S.exhibits.filter((e) => (e.data.id === room && e.data.type !== "vault" && e.data.type !== "fig") || (e.data.type === "statue" && e.data.room === room));
  const items = [], missing = [];
  for (const type of ["vault", "fig"]) for (const id of want[type]) {
    const all = S.exhibits.filter((e) => e.data.type === type && e.data.id === id);
    const e = all.find((x) => roomOfExhibit(x) === room) || all[0];
    if (e) items.push(e);
    else if (S.room === room && own.length) {   // only once the room's own exhibits are in, so it isn't "missing" while loading
      if (type === "vault" && N.vault[id]) missing.push({ type, name: N.vault[id][0], href: "vault/" + N.vault[id][2] + ".html" });
      else if (type === "fig" && N.figs[id]) missing.push({ type, name: N.figs[id][0], href: "pantheon.html#" + id });
    }
  }
  return { here: own.concat(items), missing };
}
function roomOfExhibit(e) {
  // exhibits are built per room; find the room whose area contains the exhibit
  const r = S.regions.find((g) => g.room && e.center.x >= g.x0 - 0.2 && e.center.x <= g.x1 + 0.2 && e.center.z >= g.z0 - 0.2 && e.center.z <= g.z1 + 0.2);
  if (r) return r.room;
  if (e.zone === "rotunda") return e.data.id;
  return null;
}
function typeLabel(t) { return { vault: "Vault object", fig: "Pantheon figure", room: "Chapter lectern", plate: "Chapter symbol", see: "See also board", game: "Game", living: "Note", statue: "Statue" }[t] || ""; }

// ---------------------------------------------------------------- movement, teleport
function teleport(target, instant) {
  let x, z, yaw;
  if (target === "@hall") { x = 0; z = 11; yaw = 0; }
  else if (target === "@rotunda") { x = 0; z = ROT.cz + ROT.r - 2; yaw = 0; }
  else if (target && target[0] === "@") { const e = S.eras[target.slice(1)]; if (!e) return; x = e.side * (SPINE_HALF + 1.5); z = e.zk; yaw = Math.atan2(-e.side, 0); }
  else { const r = S.rooms[target]; if (!r || !r.frame) return; const f = r.frame; [x, z] = W(f, 0, r.bay ? 6.4 : 1.6); yaw = Math.atan2(-f.fx, -f.fz); if (r.bay) yaw += Math.PI; }
  const jump = () => { S.pos.set(x, EYE, z); S.yaw = yaw; S.pitch = 0; S.auto = null; S.dirty = true; manageZones(); locate(); if (!$("mu-guide").hidden) renderGuide(); };
  if (instant || S.reduce) { jump(); return; }
  const fade = $("mu-fade"); fade.classList.add("on");
  setTimeout(() => { jump(); setTimeout(() => fade.classList.remove("on"), 60); }, 330);
}
const fwd = new THREE.Vector3(), right = new THREE.Vector3();
function step(dt) {
  let mx = 0, mz = 0;
  const k = S.keys;
  if (k.has("KeyW") || k.has("ArrowUp")) mz += 1;
  if (k.has("KeyS") || k.has("ArrowDown")) mz -= 1;
  if (k.has("KeyA")) mx -= 1;
  if (k.has("KeyD")) mx += 1;
  if (k.has("ArrowLeft")) { S.yaw += 1.9 * dt; S.dirty = true; }
  if (k.has("ArrowRight")) { S.yaw -= 1.9 * dt; S.dirty = true; }
  const speed = (k.has("ShiftLeft") || k.has("ShiftRight")) ? RUN : WALK;
  fwd.set(-Math.sin(S.yaw), 0, -Math.cos(S.yaw)); right.set(-fwd.z, 0, fwd.x);
  const before = S.pos.clone();
  if (mx || mz) {
    S.auto = null;
    const n = Math.hypot(mx, mz);
    S.pos.addScaledVector(fwd, mz / n * speed * dt).addScaledVector(right, mx / n * speed * dt);
  } else if (S.auto) {
    const a = S.auto, dx = a.x - S.pos.x, dz = a.z - S.pos.z, d = Math.hypot(dx, dz);
    if (d < 0.25) S.auto = null;
    else {
      const want = Math.atan2(-dx, -dz);
      S.yaw += angDiff(want, S.yaw) * Math.min(1, dt * 5);
      const v = Math.min(d, WALK * 1.2 * dt);
      S.pos.x += dx / d * v; S.pos.z += dz / d * v;
      a.t = (a.t || 0) + dt;
      if (a.last != null && a.last - d < 0.002 && a.t > 0.5) S.auto = null;
      a.last = d;
    }
  }
  collide(S.pos);
  if (!before.equals(S.pos)) S.dirty = true;
}

// ---------------------------------------------------------------- input
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pick(cx, cy) {
  ndc.set(cx, cy); ray.setFromCamera(ndc, camera); ray.far = 15;
  const cand = S.exhibits.filter((e) => e.center.distanceTo(S.pos) < 15 && e.mesh.parent && e.mesh.parent.visible !== false && (!e.mesh.parent.parent || e.mesh.parent.parent.visible !== false)).map((e) => e.mesh);
  const hit = ray.intersectObjects(cand, false)[0];
  if (!hit) return null;
  // don't pick through walls
  const w = ray.intersectObjects(wallMeshes(), false)[0];
  if (w && w.distance < hit.distance - 0.3) return null;
  return S.exhibits.find((e) => e.mesh === hit.object) || null;
}
// the planetarium: what part of the dome is under this screen point (only from inside the Rotunda)
function skyAt(cx, cy) {
  if (!S.sky || !S.sky.state.data || !S.sky.root.visible || Math.hypot(S.pos.x - ROT.cx, S.pos.z - ROT.cz) > ROT.r - 0.2) return null;
  ndc.set(cx, cy); ray.setFromCamera(ndc, camera);
  const r = S.sky.pickRay(ray.ray.origin, ray.ray.direction);
  if (!r) return null;
  return r.type === "cons" ? { data: { type: "sky", what: "cons", id: r.id, mw: r.mw, name: skyName(r) } }
    : r.type === "planet" ? { data: { type: "sky", what: "planet", id: r.id, name: skyName(r) } } : { data: { type: "sky", what: "horizon", name: "The horizon" } };
}
function skyName(r) {
  if (r.type === "planet") return { lun: "The Moon", mer: "Mercury", ven: "Venus", mar: "Mars", jup: "Jupiter", sat: "Saturn" }[r.id];
  const c = S.sky.state.data.cons.find((x) => x.id === r.id); return c ? c.name : r.id;
}
function wallMeshes() {
  const out = [];
  for (const z of Object.values(ZONES)) if (z.group.visible) z.group.children.forEach((m) => { if (m.material === MAT.wall) out.push(m); });
  return out;
}
function floorPoint(cx, cy) {
  ndc.set(cx, cy); ray.setFromCamera(ndc, camera); ray.far = 40;
  const t = -ray.ray.origin.y / ray.ray.direction.y;
  if (!(t > 0) || t > 40) return null;
  return ray.ray.origin.clone().addScaledVector(ray.ray.direction, t);
}
function lock() { if (touch || S.card) return; const c = renderer.domElement; if (c.requestPointerLock) { try { const p = c.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* not allowed */ } } }
function unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
function bindInput() {
  const c = renderer.domElement;
  // while a Pilgrimage site is hosted on this page (visitSite), its engine has the canvas and the keys: the museum's input waits
  document.addEventListener("pointerlockchange", () => { if (S.away) return; S.locked = document.pointerLockElement === c; $("mu-reticle").hidden = !S.locked; });
  document.addEventListener("mousemove", (e) => { if (S.away || !S.locked || Math.abs(e.movementX) > 180 || Math.abs(e.movementY) > 180) return; S.yaw -= e.movementX * 0.0024; S.pitch = Math.max(-1.2, Math.min(1.48, S.pitch - e.movementY * 0.0024)); S.dirty = true; });
  // pointer: drag to look; tap/click to inspect or (touch) walk
  let down = null;
  c.addEventListener("pointerdown", (e) => { if (S.away) return; down = { x: e.clientX, y: e.clientY, t: performance.now(), yaw: S.yaw, pitch: S.pitch, moved: false }; c.setPointerCapture(e.pointerId); c.focus(); });
  c.addEventListener("pointermove", (e) => {
    if (!down || S.locked || S.away) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (Math.hypot(dx, dy) > 6) down.moved = true;
    if (down.moved) { S.yaw = down.yaw - dx * 0.005; S.pitch = Math.max(-1.1, Math.min(1.45, down.pitch - dy * 0.004)); S.dirty = true; }
  });
  c.addEventListener("pointerup", (e) => {
    if (!down || S.away) { down = null; return; }
    const tap = !down.moved && performance.now() - down.t < 450; down = null;
    if (!tap) return;
    if (S.locked) { if (S.secret && S.secret.tap(0, 0)) return; const ex = pick(0, 0) || skyAt(0, 0); if (ex) openCard(ex); return; }
    const r = c.getBoundingClientRect(), cx = ((e.clientX - r.left) / r.width) * 2 - 1, cy = -((e.clientY - r.top) / r.height) * 2 + 1;
    if (S.secret && S.secret.tap(cx, cy)) { S.dirty = true; return; }
    const ex = pick(cx, cy) || skyAt(cx, cy);
    if (ex) { openCard(ex); return; }
    if (!touch && e.pointerType === "mouse") { lock(); return; }
    const fp = floorPoint(cx, cy);
    if (fp) {
      if (S.reduce) {
        const dx = fp.x - S.pos.x, dz = fp.z - S.pos.z, d = Math.hypot(dx, dz), n = Math.ceil(d / 0.15);
        for (let i = 0; i < n; i++) { S.pos.x += dx / n; S.pos.z += dz / n; collide(S.pos); }
        S.dirty = true;
      }
      else S.auto = { x: fp.x, z: fp.z };
    }
  });
  window.addEventListener("keydown", (e) => {
    if (S.away) return;
    if (!$("mu-card-wrap").hidden) { if (e.key === "Escape") { e.preventDefault(); closeCard(); } return; }
    if (S.insp && S.insp.active) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(e.target.tagName)) return;
    if (e.key === "Escape" && !$("mu-guide").hidden) { toggleGuide(false); return; }
    if (e.key === "Enter" && S.secret && S.secret.key()) { e.preventDefault(); return; }
    if (e.code === "KeyE" || e.key === "Enter") { const ex = S.hover || pick(0, 0) || skyAt(0, 0); if (ex) { e.preventDefault(); openCard(ex); } return; }
    if (e.code === "KeyG") { toggleGuide(); return; }
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"].includes(e.code)) {
      if (e.code.startsWith("Arrow")) e.preventDefault();
      S.keys.add(e.code);
    }
  });
  window.addEventListener("keyup", (e) => S.keys.delete(e.code));
  window.addEventListener("blur", () => S.keys.clear());
  // DOM controls
  // a tap that opens a card is followed by the browser's own click at the same spot; swallow it so it
  // cannot land on a button that has just appeared under the finger
  $("mu-card-wrap").addEventListener("click", (e) => { if (performance.now() - (S.cardAt || 0) < 450) { e.preventDefault(); e.stopPropagation(); } }, true);
  $("mu-card-x").addEventListener("click", closeCard);
  S.insp.el.addEventListener("click", (e) => { if (performance.now() - (S.cardAt || 0) < 450) { e.preventDefault(); e.stopPropagation(); } }, true);
  S.insp.el.addEventListener("click", (e) => { const go = e.target.closest("[data-go]"); if (go) { S.insp.close(); teleport(go.getAttribute("data-go")); } });
  // a link into the Pilgrimage goes through the golden portal's flash
  $("mu-card-wrap").addEventListener("click", (e) => { const a = e.target.closest('a[href^="pilgrimage/"]'); if (a && !e.defaultPrevented) { e.preventDefault(); stepThroughPortal(a.getAttribute("href")); } });
  window.addEventListener("pageshow", () => { $("mu-fade").classList.remove("gold", "on"); if (S.portalFx) S.portalFx.fired = true; });
  $("mu-card-wrap").addEventListener("click", (e) => {
    if (e.target === $("mu-card-wrap")) { closeCard(); return; }
    const go = e.target.closest("[data-go]"); if (go) { closeCard(); teleport(go.getAttribute("data-go")); return; }
    const sk = e.target.closest("[data-sky]"); if (sk) { openCard({ data: { type: "sky", what: sk.getAttribute("data-sky") } }); return; }
    const tr = e.target.closest("[data-trail]"); if (tr) { const t = S.manifest.trails.find((x) => x.id === tr.getAttribute("data-trail")); closeCard(); teleport(t.rooms[0]); }
  });
  $("mu-guide-btn").addEventListener("click", () => toggleGuide());
  $("mu-guide-x").addEventListener("click", () => toggleGuide(false));
  $("mu-guide-body").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-go")) { teleport(b.getAttribute("data-go")); return; }
    if (b.hasAttribute("data-skyopen")) { const [what, id] = b.getAttribute("data-skyopen").split(":"); openCard({ data: { type: "sky", what, id } }); return; }
    if (b.hasAttribute("data-ritual-at")) { const vx = S.exhibits.find((e) => e.data.type === "vault" && e.data.id === b.getAttribute("data-ritual-at")); if (vx) { toggleGuide(false); lookAt(vx.center); openCard(vx); if (S.insp && S.insp.active) { const t0 = performance.now(), go = () => { if (!S.insp.active) return; if (S.insp.ritualOffered) S.insp.ritual(); else if (performance.now() - t0 < 5000) setTimeout(go, 100); }; go(); } } return; }
    const ex = S.exhibits[+b.getAttribute("data-ex")]; if (ex) { lookAt(ex.center); openCard(ex); }
  });
  $("mu-dir-btn").addEventListener("click", showDirectory);
  $("mu-help-btn").addEventListener("click", () => { $("mu-intro").hidden = false; $("mu-enter").textContent = "Back to the museum"; unlock(); });
  $("mu-motion-btn").addEventListener("click", () => setReduce(!S.reduce));
  // sound: browsers only allow it to start after a click or key press
  const sb = $("mu-sound-btn"), paintSound = () => { sb.setAttribute("aria-pressed", String(S.snd.on)); sb.querySelector(".mu-l").textContent = S.snd.on ? "Sound on" : "Sound off"; };
  sb.addEventListener("click", () => { S.snd.toggle(); paintSound(); }); paintSound();
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => document.addEventListener(ev, () => { if (!S.away) S.snd.wake(); }, { passive: true }));   // during a site visit the site's sound plays, not the museum's
  window.addEventListener("pagehide", savePos);
  document.addEventListener("visibilitychange", () => { S.snd.pause(document.hidden || !!S.away); if (document.hidden) savePos(); else S.dirty = true; });
}
function lookAt(v) { const dx = v.x - S.pos.x, dz = v.z - S.pos.z; S.yaw = Math.atan2(-dx, -dz); S.pitch = Math.atan2(v.y - EYE, Math.hypot(dx, dz)) * 0.8; S.dirty = true; }
function toggleGuide(on) {
  const g = $("mu-guide"), show = on == null ? g.hidden : on;
  g.hidden = !show; $("mu-guide-btn").setAttribute("aria-expanded", String(show));
  if (show) { unlock(); renderGuide(); const first = g.querySelector("button"); if (first) first.focus(); }
}
function setReduce(v) {
  S.reduce = v; store.set("mu-rm", v ? "1" : "0");
  const b = $("mu-motion-btn"); b.setAttribute("aria-pressed", String(v));
  b.querySelectorAll(".mu-l, .mu-s").forEach((el) => { el.textContent = v ? "View motion off" : "View motion on"; });   // say the state, not just the switch
  S.dirty = true;
}
function savePos() { if (S.started) store.sset("mu-pos", JSON.stringify({ x: +S.pos.x.toFixed(2), z: +S.pos.z.toFixed(2), yaw: +S.yaw.toFixed(3) })); }

// ---------------------------------------------------------------- directory (fallback)
function showDirectory(reason) {
  unlock(); clearHover();
  document.body.classList.remove("is-3d");
  $("mu-bar").hidden = true; $("mu-intro").hidden = true; $("mu-guide").hidden = true; $("mu-card-wrap").hidden = true;
  const back = $("mu-dir-back");
  if (renderer && typeof reason !== "string") back.innerHTML = `<button type="button" class="mu-linkish" id="mu-back3d">Return to the 3D museum</button>`;
  else back.textContent = typeof reason === "string" ? reason : "";
  const b3 = $("mu-back3d"); if (b3) b3.addEventListener("click", () => enter3d());
  // "walk there" buttons on the directory's rooms, when 3D is available
  if (renderer) document.querySelectorAll(".dir-wing li[id^='dir-']").forEach((li) => {
    if (li.querySelector(".mu-walk")) return;
    const id = li.id.slice(4), b = document.createElement("button");
    b.type = "button"; b.className = "mu-linkish mu-walk"; b.textContent = "walk there"; b.style.marginLeft = ".6rem";
    b.addEventListener("click", () => { enter3d(); teleport(id, true); });
    li.querySelector(".dir-room").after(b);
  });
  S.paused = true;
  window.scrollTo(0, 0);
}
function enter3d() {
  document.body.classList.add("is-3d");
  $("mu-bar").hidden = false; $("mu-intro").hidden = true;
  S.paused = false; S.dirty = true; resize();
  renderer.domElement.focus();
}

// ---------------------------------------------------------------- the golden portal to the Pilgrimage
const pLocal = new THREE.Vector3();
function portalTick(dt, xr) {
  const P = S.portalFx, d = P.pos.distanceTo(pLocal.set(S.pos.x, 0, S.pos.z));
  if (d < 22 && P.fx.group.parent && P.fx.group.parent.visible !== false) { if (P.fx.update(dt)) S.dirty = true; }
  // inside the opening: within its width, and within a hand's breadth of its plane
  pLocal.set(S.pos.x - P.pos.x, 0, S.pos.z - P.pos.z).applyQuaternion(P.inv);
  if (!P.fired && Math.abs(pLocal.x) < 0.62 && Math.abs(pLocal.z) < 0.22) {
    if (!xr) { P.fired = true; stepThroughPortal(); }
    // in a VR headset: stepping into the arch, on foot or by a teleport landing in it, dips the view to dark, and in the
    // dark the visitor stands a step in front of the arch facing it, with the list of sites on a panel before them
    // (xr-sites.js, VR-STATUS 000b-1, Carter's 1a of 2026-12-27). A site ready for the headset (XR_READY) opens from its
    // button on this page with the session kept (visitSite, xrChoose), dark until its first section is built. Were no
    // site ready, the arch does as before (Carter's (a), 2026-11-28): the session ends and the site list opens flat.
    // A dip is refused while a teleport's own dip is still clearing, and the arch waits for the panel's module: the next
    // frame tries again. A panel left open is closed first: walking back into the arch opens it afresh.
    else if (S.xrMove) {
      const vr = xrReadySites().length > 0;
      if (vr && !S.xrSites) { /* the panel's module is still loading: the next frame tries again */ }
      else {
        if (vr && S.xrSites.isOpen) S.xrSites.close("arch");
        if (vr ? S.xrMove.dip(() => { const f = archFront(); xrPutHead(f.x, f.z, f.yaw); manageZones(); locate(); if (S.xrSky) S.xrSky.moved(); if (S.xrGrab) S.xrGrab.moved(); S.xrSites.open(P.pos.x, P.pos.z); })
          : S.xrMove.dip(() => { Promise.resolve(S.xr.exit()).catch(() => { /* ended already */ }).then(() => stepThroughPortal()); })) P.fired = true;
      }
    }
  }
  if (P.fired && Math.abs(pLocal.z) > 1.2) P.fired = false;
}
// ---------------------------------------------------------------- a Pilgrimage site on this page (VR-STATUS D-C (b), (c))
// The site's engine (docs/pilgrimage/engine.js, hosted mode) runs on the museum's own renderer, so a headset session
// stays open across the visit. Flat, it is reached only by __MU.visitSite: nothing a visitor can press opens it; the
// museum stops drawing, keeps where you stood, hands the sound to the site's own (its soundscape, on or off as the
// museum's is: D-C (c) follow-up (ii)) and fades and pauses its own, and comes back exactly there when the site's exit portal
// (or leaveSite) ends the visit. In the headset the golden arch opens it (portalTick): the museum keeps drawing, held
// dark, while the engine downloads; then the engine takes the frames, the controllers and the view (dark until its first
// section is built). Back through the site's exit portal, the museum takes them again, dark, and opens the view with
// the visitor a step in front of the arch, facing it. If the session ends during the visit, the visit ends too and
// the flat museum opens at that same spot.
// the sites ready for the headset (each added by its own piece and headset check, VR-STATUS 000b), and of them the live ones
const XR_READY = new Set(["great-pyramid", "newgrange"]);   // newgrange: VR-STATUS 000b-2 (tools/xr-newgrange-check.js)
const xrReadySites = () => ((window.PILGRIMAGE && window.PILGRIMAGE.sites) || []).filter((x) => x.status === "live" && XR_READY.has(x.id)).map((x) => x.id);
// a press on a ready site's button on the chooser panel: the view dips to dark, the panel goes in the dark, and the site
// opens (visitSite); false (the panel stays open) while a dip is still clearing
function xrChoose(id) {
  if (!S.xrMove || S.away || !xrReadySites().includes(id)) return false;
  return S.xrMove.dip(() => { if (S.xrSites) S.xrSites.close("chosen"); visitSite(id); }, true);
}
async function visitSite(id) {
  if (S.away || !renderer) return false;
  const xr = renderer.xr.isPresenting;
  // `a` is this visit: a leave (leaveSite) while it is still starting ends it, so after every wait it checks it is still the
  // current one before going on, and a leave stops the engine through the module even before host() has returned
  const a = S.away = { id, paused: S.paused, bar: $("mu-bar").hidden, mod: null, engine: null, xr, back: xr ? archFront() : null,
    walk: xr && S.xrMove ? S.xrMove.walk : false };   // read now, so a leave before the engine downloads puts back what was set
  S.auto = null; S.keys.clear(); unlock(); S.locked = false; $("mu-reticle").hidden = true;
  if (!xr) { S.paused = true; renderer.setAnimationLoop(null); }   // in the headset the museum draws (dark) until the engine takes over
  $("mu-bar").hidden = true;
  if (S.snd) { S.snd.duck(0); setTimeout(() => { if (S.away === a) S.snd.pause(true); }, 900); }   // faded out, then paused for the visit
  try {
    const m = await import("../pilgrimage/engine.js?v=20");
    if (S.away !== a) return false;   // left while the engine was downloading: nothing was started
    a.mod = m;
    let xo = null;
    if (xr) {
      if (!renderer.xr.isPresenting) { leaveSite(); return false; }   // the session ended while the engine downloaded
      // the museum lets go of the controllers (its trigger, its reading rays, its held copies) and stops drawing; host()
      // puts the engine's frame loop on the renderer before it waits for anything, so no headset frame goes undrawn
      a.walk = S.xrMove.walk; S.xrMove.detach();
      if (S.xrSites) S.xrSites.detach();
      if (S.xrRead) S.xrRead.detach();
      if (S.xrGrab) S.xrGrab.detach();
      S.paused = true;
      camera.getWorldPosition(xrTmp);
      xo = { createMove: createXRMove, sources: S.xrMove.sources, rigY: S.xr.rig.position.y, eye: xrTmp.y, walk: a.walk, pose: { p: camera.position.clone(), q: camera.quaternion.clone() },
        // the site's info points read on the museum's own reading plaque (its module, a second instance in the site's scene)
        read: S.xrReadMod ? { create: S.xrReadMod.createXRRead, blocks: S.xrReadMod.blocksFromHTML } : null, posture: () => S.xrHeight.posture };
    }
    const e = await m.host(id, { renderer, keep: scene, reduce: S.reduce, onLeave: () => leaveSite(), xr: xo, sound: { on: !!(S.snd && S.snd.on) } });
    if (S.away !== a) return false;   // left while the site was starting: leaveSite already stopped it (host() gave null)
    if (!e) { leaveSite(); return false; }
    a.engine = e;
  } catch (e) { console.error(e); if (S.away === a) leaveSite(); return false; }
  return true;
}
function leaveSite() {
  const a = S.away; if (!a) return;
  S.away = null; S.keys.clear(); S.auto = null;
  // stop the engine first (its frame loop, listeners, sections and look), even while host() is still starting it;
  // only then does the museum's own frame loop go back on the renderer
  if (a.mod) a.mod.stop();
  if (S.snd && !document.hidden) S.snd.pause(false);   // the museum's own sound again (its frames bring it back up from the duck)
  $("mu-bar").hidden = a.bar; $("mu-fade").classList.remove("gold", "on");
  S.paused = a.paused; S.dirty = true; S.where = null;
  if (a.xr && renderer.xr.isPresenting) {
    // still in the headset: the controllers back in the museum's rig, the head a step in front of the arch facing it,
    // the view dark and then opening (the site's exit portal took it dark)
    S.xrMove.attach(); S.xrMove.setWalk(a.walk); S.xrMove.darken();
    if (S.xrSites) S.xrSites.attach();
    if (S.xrRead) S.xrRead.attach(S.xrMove.all);
    if (S.xrGrab) S.xrGrab.attach();
    xrPutHead(a.back.x, a.back.z, a.back.yaw);
    last = performance.now();   // the museum's next frame steps from now, not from before the visit
    if (S.portalFx) S.portalFx.fired = true;   // standing clear of the arch; it fires again once walked into
    S.xrMove.release();
    manageZones(); locate(); if (S.xrSky) S.xrSky.moved(); if (S.xrGrab) S.xrGrab.moved();
  } else if (a.xr) {
    // the session ended during the visit: the flat museum, at that same spot
    S.pos.set(a.back.x, EYE, a.back.z); S.yaw = a.back.yaw; S.pitch = 0;
    if (S.portalFx) S.portalFx.fired = true;
    resize(); manageZones(); locate();
  } else { resize(); locate(); }
  renderer.setAnimationLoop(museumLoop);
}
// a step (1.9 m) in front of the golden arch, facing it: where a visit from the headset comes back (and the flat museum
// stands if the session ended during it), with the way back in in view (Carter's headset walk, 2026-12-27; before, it
// faced away into the hall)
function archFront() { const P = portalPose(), ox = Math.sin(P.ry) * 1.9, oz = Math.cos(P.ry) * 1.9; return { x: P.px + ox, z: P.pz + oz, yaw: Math.atan2(ox, oz) }; }
// in the headset: turn and move the rig so the head stands at (x, z) facing yaw
function xrPutHead(x, z, yaw) {
  // the head's latest pose in the rig: the headset's own camera has it (the museum's camera was not drawn with during a visit)
  renderer.xr.getCamera().matrix.decompose(camera.position, camera.quaternion, xrScl);
  const r = S.xr.rig; r.updateMatrixWorld(true);
  camera.getWorldDirection(xrDir); let d = yaw - Math.atan2(-xrDir.x, -xrDir.z);
  while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  r.rotation.y += d; r.updateMatrixWorld(true);
  camera.getWorldPosition(xrTmp); r.position.x += x - xrTmp.x; r.position.z += z - xrTmp.z; r.updateMatrixWorld(true);
  xrFollow(); S.dirty = true;
}
function stepThroughPortal(href) {
  const live = ((window.PILGRIMAGE && window.PILGRIMAGE.sites) || []).filter((x) => x.status === "live");
  const to = href || (live.length === 1 ? "pilgrimage/" + live[0].id + ".html" : "pilgrimage.html");
  S.auto = null; S.keys.clear();
  const f = $("mu-fade"); f.classList.add("gold", "on");
  setTimeout(() => { window.location.href = to; }, S.reduce ? 0 : 650);
}

// ---------------------------------------------------------------- loop
let last = performance.now(), idleT = 0, locT = 0, zoneT = 0;
const museumLoop = (t) => { try { tick(t); } catch (e) { setTimeout(() => { throw e; }); } };
function tick(now) {
  if (S.paused || document.hidden) { last = now; return; }
  const xr = renderer.xr.isPresenting;   // in a VR headset (xr.js): the head moves the view, and every frame is drawn
  // never a step back in time: a frame's time is when it began, and can come before the moment something on the page last
  // read the clock (leaveSite sets `last` from the clock; a hand-back that ran past the next frame's start then gave a
  // negative step, which wound the museum's opening veil back toward dark: a second short dip, VR fix piece 0a)
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
  // not during a visit: in the headset the museum still draws (held dark) until the engine takes the frames, and this
  // would undo visitSite's fade (duck 0) so its pause cut the sound at full level; leaveSite's next frame brings it back up
  if (S.snd && !S.away) S.snd.duck(S.insp && S.insp.active ? 0.35 : 1);
  if (S.relicQ.length && !(S.insp && S.insp.active)) buildQueuedRelic();
  if (S.insp && S.insp.active && !xr) { S.insp.render(dt); return; }
  if (xr) { S.xrMove.update(dt); S.xrHeight.update(dt, S.xrMove.controllers); S.xrWalk.update(dt, S.xrMove.controllers); if (S.xrSky) S.xrSky.update(dt, S.xrMove.controllers); if (S.xrSites) S.xrSites.update(dt, S.xrMove.inputs); if (S.xrRead) S.xrRead.update(dt, S.xrMove.inputs); if (S.xrGrab) S.xrGrab.update(dt); xrFollow(); if (cullUpdate()) { zoneT = 0; manageZones(); } }   // a door comes into view: show it now, not at the next check
  else if ($("mu-card-wrap").hidden) step(dt);
  zoneT += dt; if (zoneT > 0.25) { zoneT = 0; manageZones(); }
  locT += dt; if (locT > 0.2) { locT = 0; locate(); }
  flick += dt; idleT += dt;
  if (S.sky && S.sky.root.visible && S.sky.tick(dt, now, false)) S.dirty = true;
  if (S.world) {
    if (S.world.update(dt, S.pos, S.inRoom, false, S.cull ? cellSeen : null)) S.dirty = true; setFlash(S.world.flash);
    const here = S.world.areaAt(S.pos); S.snd.update(dt, here);
    S.world.events.forEach((e) => S.snd.event(e, here)); S.world.events.length = 0;
  }
  if (S.portalFx) portalTick(dt, xr);
  if (S.secret && S.secret.update(dt, S.pos)) S.dirty = true;
  const styled = S.style.update(dt) && S.styledHere;
  if (idleT > (styled ? 0.033 : 0.12)) { idleT = 0; S.dirty = true; }
  if (xr) S.dirty = true;                // a headset needs a fresh frame every time; a skipped one reads as a freeze
  if (!S.dirty) return;
  S.dirty = false;
  if (!xr) {
    camera.position.copy(S.pos);
    camera.rotation.set(S.pitch, S.yaw, 0, "YXZ");
  }
  updateLights(dt);
  if (xr) { renderer.render(scene, camera); if (S.perf) S.perf.frame(now); return; }   // no hover tag or reticle in the headset (they are page elements); S.perf: the ?vrfps=1 overlay
  // hover (centre of view when looking with the mouse)
  const ex = (S.locked || !touch) && $("mu-card-wrap").hidden ? pick(0, 0) : null;
  const near = ex && ex.center.distanceTo(S.pos) < 6 ? ex : null;
  // nothing close in view: is the centre of the view on the planetarium's sky?
  const sky = !near && (S.locked || !touch) && $("mu-card-wrap").hidden ? skyAt(0, 0) : null;
  const skyKey = sky ? sky.data.what + ":" + (sky.data.id || "") : null;
  if (near !== S.hover || skyKey !== S.skyHover) {
    S.hover = near; S.skyHover = skyKey;
    const tag = $("mu-tag"), show = near || sky;
    if (show) { tag.innerHTML = `<kbd>${touch ? "tap" : "E"}</kbd>` + esc(show.data.name); tag.hidden = false; } else tag.hidden = true;
    $("mu-reticle").classList.toggle("on", !!show);
    if (S.sky && $("mu-card-wrap").hidden) S.sky.highlight(sky && sky.data.what === "cons" ? sky.data.id : null);
  }
  renderer.render(scene, camera);
  if (S.perf) S.perf.frame(now);
}

// ---------------------------------------------------------------- VR (xr.js; handoff/vr-architecture.md)
// The "Enter VR" button exists only where the browser offers an immersive VR session; everywhere else the museum is
// exactly the flat museum. Leaving VR puts the visitor down where they stood in the headset.
const xrTmp = new THREE.Vector3(), xrDir = new THREE.Vector3(), xrScl = new THREE.Vector3();
function xrFollow() {
  // the world (rooms shown, sound, the room name) follows the visitor's head
  camera.getWorldPosition(xrTmp); S.pos.x = xrTmp.x; S.pos.z = xrTmp.z;
  camera.getWorldDirection(xrDir); if (Math.hypot(xrDir.x, xrDir.z) > 0.1) S.yaw = Math.atan2(-xrDir.x, -xrDir.z);
}
// may a visitor in the headset stand at (x, z), reached from (fx, fz)? The same rules as walking: not inside a wall's
// reach, and no wall between (a teleport never passes through a wall into a closed room)
function xrCanStand(x, z, fx, fz) {
  if (S.xrSky && S.xrSky.blocks(x, z, fx, fz)) return false;   // not into the sky plaque under the dome
  const p = new THREE.Vector3(x, EYE, z); collide(p);
  if (Math.hypot(p.x - x, p.z - z) > 0.01) return false;
  return !wallBetween(fx, fz, x, z);
}
// pointing the teleport at a pilot archway (xr-arches.js): where to land, just inside it, or null for the ordinary arc.
// The archway must be in plain view (none of the building's walls between the hand and where the ray meets it: a low
// case or the star projector does not hide a door 4 m tall) and the landing must be a spot the visitor could walk to from
// the near side of the opening (no wall, no exhibit in the way)
function xrPickArch(o, d) {
  const h = S.arches && S.arches.hit(o, d, ARCH.REACH); if (!h) return null;
  const P = S.arches.places(h);
  if (buildingWallBetween(o.x, o.z, P.seen.x, P.seen.z)) return null;
  if (!xrCanStand(P.to.x, P.to.z, P.from.x, P.from.z)) return null;
  return { x: P.to.x, z: P.to.z, id: h.arch.id };
}
function buildingWallBetween(ax, az, bx, bz) {
  const rx = bx - ax, rz = bz - az;
  for (const g of WALLS) {
    const sx = g[2] - g[0], sz = g[3] - g[1], den = rx * sz - rz * sx;
    if (Math.abs(den) < 1e-9) continue;
    const qx = g[0] - ax, qz = g[1] - az, t = (qx * sz - qz * sx) / den, u = (qx * rz - qz * rx) / den;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return true;
  }
  return false;
}
function wallBetween(ax, az, bx, bz) {
  const x0 = Math.floor(Math.min(ax, bx) / CELL) - 1, x1 = Math.floor(Math.max(ax, bx) / CELL) + 1;
  const z0 = Math.floor(Math.min(az, bz) / CELL) - 1, z1 = Math.floor(Math.max(az, bz) / CELL) + 1;
  const rx = bx - ax, rz = bz - az, seen = new Set();
  for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) {
    const list = GRID.get(i + "," + j); if (!list) continue;
    for (const g of list) {
      if (seen.has(g)) continue; seen.add(g);
      const sx = g[2] - g[0], sz = g[3] - g[1], den = rx * sz - rz * sx;
      if (Math.abs(den) < 1e-9) continue;
      const qx = g[0] - ax, qz = g[1] - az, t = (qx * sz - qz * sx) / den, u = (qx * rz - qz * rx) / den;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return true;
    }
  }
  return false;
}
function xrNote(text) {
  const n = $("mu-xr-note"); if (!n) return;
  n.textContent = text; n.hidden = false;
  clearTimeout(xrNote.t); xrNote.t = setTimeout(() => { n.hidden = true; }, 9000);
}
// Reading in the headset (xr-read.js): only in the VR pilot's three rooms (VR-LOOP.md: the Rotunda, ch02 Egypt, ch03
// Mesopotamia). Pending review stays veiled in VR until its walkthrough (Carter's OQ-4,
// decisions-2026-11-01-vr-questions.md); Egypt is open by his ruling of 2026-11-16 (decisions-2026-11-16-carter-egypt-vr-open.md).
const XR_PILOT_ROOMS = new Set(["ch02", "ch03"]), XR_OPEN = new Set(["ch02"]);
// the room an exhibit stands in, strictly inside its walls first (roomOfExhibit's 0.2 m margin would also claim the
// next room's wall exhibits, hung a few centimetres the other side of a shared wall)
function xrRoomOf(e) {
  const r = S.regions.find((g) => g.room && e.center.x > g.x0 && e.center.x < g.x1 && e.center.z > g.z0 && e.center.z < g.z1);
  return r ? r.room : roomOfExhibit(e);
}
function xrPilot(e) {
  if (e.vrPilot === undefined) e.vrPilot = e.zone === "rotunda" || XR_PILOT_ROOMS.has(xrRoomOf(e));
  return e.vrPilot;
}
function roomPending(id) {
  if (!id || XR_OPEN.has(id)) return false;
  const z = S.rooms[id] && S.rooms[id].zone, D = z && S.detail[z], R = D && D.rooms && D.rooms[id];
  return !!(R && R.pending);
}
function xrHeld(d) {
  if (d.type === "statue") return true;   // every statue is still pending its VR walkthrough (OQ-4)
  if (d.type === "vault") { const v = findVaultItem(d.id); return !!(v && (v.pending || roomPending(v.home))); }
  if (d.type === "fig") { const f = findFig(d.id); return !!(f && roomPending(f.home)); }
  if (["room", "plate", "see", "game", "living"].includes(d.type)) return roomPending(d.id);
  return false;
}
const xrRay = new THREE.Raycaster();
// the pilot-room exhibit a hand's ray meets first, not through a wall
function xrPick(o, dir, far) {
  xrRay.set(o, dir); xrRay.far = far;
  const cand = [];
  for (const e of S.exhibits) if (e.center.distanceTo(o) < far + 2 && e.mesh.parent && e.mesh.parent.visible !== false && (!e.mesh.parent.parent || e.mesh.parent.parent.visible !== false) && xrPilot(e)) cand.push(e.mesh);
  if (!cand.length) return null;
  const hit = xrRay.intersectObjects(cand, false)[0];
  if (!hit) return null;
  const w = xrRay.intersectObjects(wallMeshes(), false)[0];
  if (w && w.distance < hit.distance - 0.3) return null;
  return { ex: S.exhibits.find((e) => e.mesh === hit.object) || null, dist: hit.distance };
}
// what the reading plaque shows: the flat card's own text, or for a pending element its name and that it is veiled
function xrReading(ex) {
  if (!xrPilot(ex)) return null;
  const d = ex.data, h = cardHTML(d);
  if (h == null) return null;
  if (!S.xrBlocks) return null;
  const { blocks, links } = S.xrBlocks(h);
  if (xrHeld(d)) {
    const keep = blocks.filter((b) => b.k === "cat" || b.k === "title");
    // no public review label (decisions-2026-12-20-carter-a-x7… item 5); the VR veil itself is OQ-4 and stays
    keep.push({ k: "flag", t: "Not yet open in VR" });
    keep.push({ k: "body", t: "Its text stays veiled in VR until its walkthrough. Its card is in the museum on a flat screen." });
    return { blocks: keep, links: false, held: true };
  }
  return { blocks, links, held: false, note: d.type === "vault" ? inspectNote(d.id) : null };
}
// Holding a relic in the headset (xr-grab.js): the rendition in a Vault case whose reading a trigger tap opens in full,
// in a pilot room. Never a pending element VR veils, never an object shown without an image, and only once its
// rendition is built. null: nothing to lift.
function xrRelic(ex) {
  if (!ex || !ex.relicCase || ex.data.type !== "vault" || !xrPilot(ex) || xrHeld(ex.data)) return null;
  const v = findVaultItem(ex.data.id);
  if (!v || v.noImage) return null;
  const r = xrReading(ex);
  if (!r || r.held) return null;
  const rel = ex.relicCase.userData.relic;
  return rel && rel.parent === ex.relicCase ? rel : null;
}
// does this hand's ray rest on a plaque it can press (the site chooser, the posture, walking or sky plaque, an open reading)?
function xrOnPanel(ctrl) { return (S.xrSites ? S.xrSites.hits(ctrl) : false) || S.xrHeight.hits(ctrl) || S.xrWalk.hits(ctrl) || (S.xrSky ? S.xrSky.hits(ctrl) : false) || (S.xrRead ? S.xrRead.onPanel(ctrl) : false); }
function initXR() {
  const btn = $("mu-vr-btn"); if (!btn) return;
  S.xr = createXR({
    renderer, camera, scene, floorY: 0,
    onStart: ({ seated }) => {
      unlock(); clearHover(); S.keys.clear(); S.auto = null;
      if (!$("mu-card-wrap").hidden) closeCard();
      if (S.insp && S.insp.active) S.insp.close();
      if (!$("mu-guide").hidden) toggleGuide(false);
      document.body.classList.add("is-xr");
      lightRig(XRProbe.tier || "floor");
      S.xrMove.attach();
      S.xrHeight.attach({ floor: !seated });
      if (S.xrSites) S.xrSites.attach();   // the site chooser at the golden arch; if still loading, it attaches on arrival
      if (S.xrSky) S.xrSky.attach();   // the sky plaque under the dome: placed when the visitor is in the Rotunda; if still loading, it attaches on arrival
      S.xrWalk.attach();   // stick walking: off unless this device kept the visitor's confirmed choice
      if (S.xrRead) S.xrRead.attach(S.xrMove.all);   // pointing at a relic and reading its label (pilot rooms); if still loading, it attaches on arrival
      if (S.xrGrab) S.xrGrab.attach();   // holding a copy of a relic with the grip (pilot rooms); likewise
      S.snd.wake(); S.dirty = true;
    },
    onEnd: (at) => {
      // a site visited in the headset ends with the session (leaveSite puts the flat museum in front of the arch)
      const back = S.away && S.away.xr ? S.away.back : null;
      if (S.away) leaveSite();
      document.body.classList.remove("is-xr");
      lightRig(null);
      S.xrMove.detach();
      if (S.xrSites) S.xrSites.detach();
      const said = S.xrHeight.detach();
      S.xrWalk.detach();
      if (S.xrSky) S.xrSky.detach();
      if (S.xrRead) S.xrRead.detach();
      if (S.xrGrab) S.xrGrab.detach();
      if (back) { S.pos.set(back.x, EYE, back.z); S.yaw = back.yaw; }
      else if (at) { S.pos.set(at.x, EYE, at.z); S.yaw = at.yaw; }
      S.pitch = 0; S.keys.clear(); S.auto = null;
      resize(); manageZones(); locate(); savePos();
      if (said) xrNote(said);   // the posture and eye height the visitor had in the headset (Carter: "too low")
      S.dirty = true;
    },
    onMessage: xrNote
  });
  S.xrMove = createXRMove({ renderer, camera, rig: S.xr.rig, floorY: 0, canStand: xrCanStand, pickArch: xrPickArch, onMoved: () => { xrFollow(); manageZones(); locate(); if (S.xrSky) S.xrSky.moved(); if (S.xrGrab) S.xrGrab.moved(); }, onTap: (ctrl) => (S.xrSites ? S.xrSites.tap(ctrl) : false) || S.xrHeight.tap(ctrl) || S.xrWalk.tap(ctrl) || (S.xrSky ? S.xrSky.tap(ctrl) : false) || (S.xrRead ? S.xrRead.tap(ctrl) : false),
    onPanel: xrOnPanel });
  S.xrHeight = createXRHeight({
    camera, rig: S.xr.rig, scene, floorY: 0, standEye: EYE, seatedEye: 1.2,
    clear: (ax, az, bx, bz) => !wallBetween(ax, az, bx, bz),
    dip: (cb) => S.xrMove.dip(cb),
    load: () => store.get("mu-vr-posture"), save: (v) => store.set("mu-vr-posture", v)
  });
  S.xrWalk = createXRWalk({
    camera, scene, anchor: S.xrHeight.plaque,
    clear: (ax, az, bx, bz) => !wallBetween(ax, az, bx, bz),
    load: () => store.get("mu-vr-walk"), save: (v) => store.set("mu-vr-walk", v),
    onChange: (on) => S.xrMove.setWalk(on), hasLeft: () => S.xrMove.hasLeft
  });
  // RUN THE SKY in the headset (Carter's (a), 2026-11-28): the flat panel's own toggle, from a plaque under the dome.
  // Fetched, like the reading module below, only on a device that offers VR
  let skyLoad = null;
  const loadSky = () => skyLoad || (skyLoad = import("./xr-sky.js?v=1").then((m) => {
    S.xrSky = m.createXRSky({
      camera, scene, anchor: S.xrHeight.plaque, centre: { x: ROT.cx, z: ROT.cz }, radius: ROT.r, lane: 2.1,   // the arches' openings: ±2.1 m
      clear: (ax, az, bx, bz) => !wallBetween(ax, az, bx, bz), avoid: () => [S.xrHeight.plaque, S.xrWalk.plaque],
      shown: () => !!(S.sky && S.sky.state.data && S.sky.root.visible),
      sky: { run: () => !!(S.sky && S.sky.state.run), toggle: () => { if (S.sky) S.sky.toggleRun(); }, parts: () => (S.sky && S.sky.state.data ? S.sky.timeParts() : null) },
      onToggle: () => { skyPanel(); S.dirty = true; }
    });
    if (renderer.xr.isPresenting) S.xrSky.attach();
  }).catch(() => { skyLoad = null; }));
  // the site chooser at the golden arch (VR-STATUS 000b-1): fetched, like the modules below, only on a device that offers VR.
  // It stands first among the panels a press goes to: opened in front of the posture plaque (which may stand by the arch),
  // a press on it is for it
  let sitesLoad = null;
  const loadSites = () => sitesLoad || (sitesLoad = import("./xr-sites.js?v=2").then((m) => {
    S.xrSites = m.createXRSites({
      camera, scene, floorY: 0, sites: () => (window.PILGRIMAGE && window.PILGRIMAGE.sites) || [], ready: (id) => XR_READY.has(id),
      onChoose: (id) => xrChoose(id), posture: () => S.xrHeight.posture, eye: () => S.xrHeight.debug.eye
    });
    if (renderer.xr.isPresenting && !S.away) S.xrSites.attach();   // during a site visit leaveSite attaches it
  }).catch(() => { sitesLoad = null; }));
  // the reading module is fetched only on a device that offers VR (Carter 2026-11-22: performance is a critical gate),
  // so a phone or a computer without a headset never downloads it
  let readLoad = null;
  const loadRead = () => readLoad || (readLoad = import("./xr-read.js?v=3").then((m) => {
    S.xrBlocks = m.blocksFromHTML; S.xrReadMod = m;
    S.xrRead = m.createXRRead({
      camera, rig: S.xr.rig, scene, floorY: 0, pick: xrPick, reading: xrReading,
      clear: (ax, az, bx, bz) => !wallBetween(ax, az, bx, bz),
      posture: () => S.xrHeight.posture, eye: () => S.xrHeight.debug.eye
    });
    if (renderer.xr.isPresenting && !S.away) S.xrRead.attach(S.xrMove.all);   // during a site visit leaveSite attaches it
  }).catch(() => { readLoad = null; }));
  // holding a relic's copy with the grip (Carter's "D-B (a)", 2026-12-12): fetched, like the two above, only on a device
  // that offers VR
  let grabLoad = null;
  const loadGrab = () => grabLoad || (grabLoad = import("./xr-grab.js?v=2").then((m) => {
    S.xrGrab = m.createXRGrab({
      renderer, camera, scene, pick: xrPick, relic: xrRelic, blocked: xrOnPanel,
      clear: (ax, az, bx, bz) => !wallBetween(ax, az, bx, bz)
    });
    if (renderer.xr.isPresenting && !S.away) S.xrGrab.attach();   // likewise
  }).catch(() => { grabLoad = null; }));
  let was = false;
  const paint = async () => {
    await probeXR();
    btn.hidden = !XRProbe.vrSupported;
    if (XRProbe.vrSupported) { loadSites(); loadRead(); loadSky(); loadGrab(); }
    if (was && !XRProbe.vrSupported) xrNote("This device does not offer a VR session; the museum remains open in 3D.");
    was = XRProbe.vrSupported;
  };
  paint();
  if (navigator.xr && navigator.xr.addEventListener) navigator.xr.addEventListener("devicechange", paint);
  btn.addEventListener("click", () => { S.xr.enter({ x: S.pos.x, z: S.pos.z, yaw: S.yaw }); });
}

// ---------------------------------------------------------------- start
async function start() {
  const status = $("mu-status");
  document.body.classList.add("is-3d");
  $("mu-intro").hidden = false;
  $("mu-keys").innerHTML = touch
    ? "<kbd>drag</kbd><span>look around</span><kbd>tap the floor</kbd><span>walk there</span><kbd>tap an exhibit</kbd><span>read its label</span><kbd>Room guide</kbd><span>every exhibit in this room, and a way to any room</span>"
    : "<kbd>click</kbd><span>look with the mouse (Esc to release)</span><kbd>W A S D</kbd><span>walk (arrows to turn, Shift to hurry)</span><kbd>E</kbd><span>read the label of the exhibit in view</span><kbd>G</kbd><span>the Room guide: every exhibit here, and a way to any room</span>";
  $("mu-skip").addEventListener("click", () => showDirectory());
  $("mu-enter").disabled = true;
  try { initRenderer(); }
  catch (e) {
    document.body.classList.remove("is-3d"); $("mu-intro").hidden = true;
    showDirectory("Your browser could not start the 3D view, so here is the museum as a directory.");
    return;
  }
  try {
    const [m] = await Promise.all([fetch("museum/manifest.json").then((r) => r.json()), document.fonts ? Promise.race([document.fonts.load("600 40px Cinzel"), new Promise((r) => setTimeout(r, 1500))]) : null]);
    S.manifest = m;
    for (const r of m.rooms) S.rooms[r.id] = Object.assign({}, r);
    makeTextures(); makeMaterials();
    S.style = createStyle({ touch, MAT, merge, onReady: () => { S.dirty = true; } });
    S.insp = createInspector({ renderer, reduce: () => S.reduce, rituals: RITUALS_FOR_INSPECTOR, onClose: () => { S.keys.clear(); S.dirty = true; resize(); renderer.domElement.focus(); } });
    build();
    S.secret = createSecret({ scene, camera, style: S.style, portal: goldenPortal, store, go: (href) => stepThroughPortal(href) });
  } catch (e) {
    showDirectory("The museum could not be loaded, so here is its directory.");
    return;
  }
  bindInput();
  setReduce(S.reduce);
  // where to begin: a room in the hash, else where you were, else the entrance
  const hash = (location.hash || "").replace("#", "");
  let saved = null; try { saved = JSON.parse(store.sget("mu-pos") || "null"); } catch (e) { saved = null; }
  if (hash === "portal") {   // back from the Pilgrimage: step out of the golden arch, facing into the Rotunda
    const P = portalPose(), ox = Math.sin(P.ry) * 1.9, oz = Math.cos(P.ry) * 1.9;
    S.pos.set(P.px + ox, EYE, P.pz + oz); S.yaw = Math.atan2(-ox, -oz); S.portalArrived = true; if (S.portalFx) S.portalFx.fired = true;
  }
  else if (hash && S.rooms[hash]) teleport(hash, true);
  else if (hash && hash[0] === "@" && S.eras[hash.slice(1)]) teleport(hash, true);
  else if (saved && isFinite(saved.x)) { S.pos.set(saved.x, EYE, saved.z); S.yaw = saved.yaw || 0; }
  else { S.pos.set(0, EYE, 11); S.yaw = 0; }
  manageZones(); locate();
  S.started = true;
  $("mu-bar").hidden = false;
  initXR();
  // three.js drives the loop (it must, for a VR session); an error in one frame is reported but does not stop the next
  // the hidden frame-budget overlay (handoff/vr-performance-budget.md §7): only with ?vrfps=1, so no visitor downloads it
  if (/[?&]vrfps=1(?:&|#|$)/.test(location.search)) import("../assets/vr-perf-overlay.js?v=1").then((m) => { S.perf = m.createVRPerf({ renderer, scene, camera, probe: XRProbe, where: () => S.where }); }).catch(() => { /* a debug aid: the museum runs without it */ });
  renderer.setAnimationLoop(museumLoop);
  status.textContent = "";
  $("mu-enter").disabled = false;
  $("mu-enter").addEventListener("click", () => { $("mu-intro").hidden = true; store.set("mu-seen", "1"); renderer.domElement.focus(); if (!touch) lock(); S.dirty = true; });
  // returning from an exhibit page: skip the introduction
  if (saved || hash || store.get("mu-seen") === "1") { $("mu-intro").hidden = true; renderer.domElement.focus(); }
  else $("mu-enter").focus();
  setInterval(savePos, 2000);
}

// test hook for automated checks (read-only state + teleport)
window.__MU = {
  // a Pilgrimage site hosted on this page (D-C (b), flat): open it, end it, and whether one is open
  visitSite: (id) => visitSite(id),
  leaveSite: () => leaveSite(),
  away: () => (S.away ? S.away.id : null),
  // the headset's portal culling (portals.js): the plan's cells and doors, the walls, and the set seen now (null: none culled)
  bulbs: () => S.bulbs ? { total: S.bulbs.list.length, shown: S.bulbs.shown, count: S.bulbs.mesh.count, glow: S.bulbs.glow.geometry.drawRange.count, visible: S.bulbs.mesh.visible, all: S.bulbs.key === "all", kept: S.bulbs.list.filter((l) => S.bulbs.key === "all" || S.bulbs.key.split(",").includes(String(l.k))).map((l) => ({ k: l.k, x: l.p.x, z: l.p.z, cell: l.cell === undefined ? null : l.cell })), cells: S.bulbs.list.map((l) => ({ k: l.k, x: l.p.x, z: l.p.z })) } : null,
  bulbsAll: (on) => { if (S.bulbs) { S.bulbs.forceAll = !!on; bulbTick(); } },   // negative control for the checks: every bulb drawn while on
  portals: () => S.portals ? { cells: S.portals.list(), walls: WALLS.map((w) => w.slice()), cull: S.cull ? [...S.cull].sort() : null } : null,
  // where each drawn thing of each zone stands in plan (zone shell; wing exhibits by room): up to `n` triangle centres
  // (points, for a Points object) per object, world x/z, for the check's containment test
  portalOwners: (n) => { const out = [], v = new THREE.Vector3(), lim = n || 1500;
    const walk = (root, zone, part) => root.traverse((o) => { if (!(o.isMesh || o.isPoints) || o.userData.exhibit || !o.geometry || !o.geometry.attributes.position) return;
      let room = null; for (let p = o; p && p !== root; p = p.parent) if (p.name && p.name.indexOf("room-") === 0) { room = p.name.slice(5); break; }
      o.updateWorldMatrix(true, false);
      if (o.isInstancedMesh) { const m4 = new THREE.Matrix4(), pts = []; for (let k = 0; k < o.count; k++) { o.getMatrixAt(k, m4); v.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld); pts.push(+v.x.toFixed(3), +v.z.toFixed(3)); } out.push({ zone, part, room, name: o.name || "instanced", pts }); return; }
      const P = o.geometry.attributes.position, I = o.geometry.index, pts = [], count = o.isPoints ? P.count : (I ? I.count : P.count) / 3, step = Math.max(1, Math.floor(count / lim));
      const at = (k) => (I ? I.getX(k) : k);
      for (let t = 0; t < count; t += step) {
        if (o.isPoints) { v.fromBufferAttribute(P, t).applyMatrix4(o.matrixWorld); pts.push(+v.x.toFixed(3), +v.z.toFixed(3)); continue; }
        let x = 0, z = 0; for (let c = 0; c < 3; c++) { v.fromBufferAttribute(P, at(t * 3 + c)).applyMatrix4(o.matrixWorld); x += v.x; z += v.z; }
        pts.push(+(x / 3).toFixed(3), +(z / 3).toFixed(3));
      }
      out.push({ zone, part, room, name: o.name || o.type, pts }); });
    for (const z of Object.values(ZONES)) { walk(z.group, z.id, "shell"); if (z.exGroup) walk(z.exGroup, z.id, "exhibits"); }
    return out; },
  xr: () => Object.assign({}, XRProbe, { presenting: !!(renderer && renderer.xr.isPresenting), button: !!$("mu-vr-btn") && !$("mu-vr-btn").hidden, rigShown: !!(S.xr && S.xr.rig.visible), cameraParent: camera && camera.parent ? camera.parent.name || camera.parent.type : null, eyeY: camera ? camera.getWorldPosition(new THREE.Vector3()).y : null, cameraChildren: camera ? camera.children.length : null }),
  xrExit: () => S.xr && S.xr.exit(),
  lights: () => { const on = []; scene.traverseVisible((o) => { if (o.isLight) on.push(o.type); }); return { on, pooled: lit.length, merged: hemiMerged, flashOn: flashLight.visible, hemi: [hemi.color.r * hemi.intensity, hemi.color.g * hemi.intensity, hemi.color.b * hemi.intensity], hemiGround: [hemi.groundColor.r * hemi.intensity, hemi.groundColor.g * hemi.intensity, hemi.groundColor.b * hemi.intensity], flash: flashLight.intensity }; },   // the light rig (VR loop: light rig per tier)
  xrMove: () => S.xrMove ? Object.assign({}, S.xrMove.debug, { held: S.xrMove.held, walkOn: S.xrMove.walk, ctrlInRig: S.xrMove.all.filter((c) => c.parent === S.xr.rig).length }) : null,
  xrHeight: () => S.xrHeight ? Object.assign({}, S.xrHeight.debug, { posture: S.xrHeight.posture, plaqueShown: S.xrHeight.plaque.visible, rigY: S.xr.rig.position.y, rig: [S.xr.rig.position.x, S.xr.rig.position.y, S.xr.rig.position.z, S.xr.rig.rotation.y], plaquePos: S.xrHeight.plaque.position.toArray() }) : null,
  xrClear: (ax, az, bx, bz) => !wallBetween(ax, az, bx, bz),
  xrPlaqueImage: () => S.xrHeight && S.xrHeight.image(),
  xrWalk: () => S.xrWalk ? Object.assign({}, S.xrWalk.debug, { state: S.xrWalk.state, shown: S.xrWalk.plaque.visible, pos: S.xrWalk.plaque.position.toArray() }) : null,
  xrWalkImage: () => S.xrWalk && S.xrWalk.image(),
  xrSky: () => S.xrSky ? Object.assign({}, S.xrSky.debug, { shown: S.xrSky.plaque.visible, pos: S.xrSky.plaque.position.toArray(), rotY: S.xrSky.plaque.rotation.y, skyRun: !!(S.sky && S.sky.state.run), flatButton: $("mu-sky-run").textContent }) : null,
  xrSkyImage: () => S.xrSky && S.xrSky.image(),
  // the site chooser at the golden arch (xr-sites.js): its state, its buttons' centres in the world, and its picture
  xrSites: () => S.xrSites ? Object.assign({}, S.xrSites.debug, { shown: S.xrSites.panel.visible, pos: S.xrSites.panel.position.toArray(), rot: [S.xrSites.panel.rotation.x, S.xrSites.panel.rotation.y], buttons: S.xrSites.isOpen ? S.xrSites.buttons() : [] }) : null,
  xrSitesImage: () => S.xrSites && S.xrSites.image(),
  vrfps: () => S.perf ? { ready: true, plateShown: !!(S.perf.plate && S.perf.plate.visible), plateParent: S.perf.plate && S.perf.plate.parent ? S.perf.plate.parent.name || S.perf.plate.parent.type : null, text: S.perf.text(), stats: window.__vrfps || null } : null,
  vrfpsImage: () => S.perf && S.perf.image(),
  xrRead: () => S.xrRead ? Object.assign({}, S.xrRead.debug, { shown: S.xrRead.panel.visible, pos: S.xrRead.panel.position.toArray(), rot: [S.xrRead.panel.rotation.x, S.xrRead.panel.rotation.y] }) : null,
  xrReadImage: () => S.xrRead && S.xrRead.image(),
  xrExhibits: () => S.exhibits.filter((e) => xrPilot(e)).map((e) => ({ id: e.data.id || null, type: e.data.type, zone: e.zone, room: xrRoomOf(e), held: xrHeld(e.data), c: e.center.toArray() })),
  xrReading: (i) => { const e = S.exhibits.filter((x) => xrPilot(x))[i]; const r = e && xrReading(e); return r ? { id: e.data.id || null, type: e.data.type, held: r.held, blocks: r.blocks, note: r.note || null, flat: e.data.type === "directory" ? null : cardHTML(e.data) } : null; },
  xrCanStand: (x, z, fx, fz) => xrCanStand(x, z, fx, fz),
  xrArches: () => S.arches ? S.arches.list() : [],
  xrGrab: () => S.xrGrab ? Object.assign({}, S.xrGrab.debug, { nodes: S.xrGrab.copies.length, inScene: S.xrGrab.copies.filter((n) => n.parent === scene).length }) : null,
  // every pilot exhibit (as xrExhibits) with whether a grip can lift a copy of it, and its case relic's centre when it can
  xrGrabbable: () => S.exhibits.filter((e) => xrPilot(e)).map((e) => { const r = xrRelic(e); return { id: e.data.id || null, type: e.data.type, room: xrRoomOf(e), zone: e.zone, held: xrHeld(e.data), grab: !!r, c: e.center.toArray(), rc: r ? new THREE.Box3().setFromObject(r).getCenter(new THREE.Vector3()).toArray() : null }; }),
  // checks only: put the visitor in the headset at (x, z) facing yaw, as a teleport and a turn would (no dip)
  // the pooled lamp lights (updateLights): one step of `dt` seconds first when given; each light's place, strength, reach, decay
  lightPool: (dt) => { if (dt != null) updateLights(dt); return lit.map((L) => [L.position.x, L.position.y, L.position.z, L.intensity, L.distance, L.decay]); },
  xrPlace: (x, z, yaw) => { const r = S.xr.rig; r.rotation.y = yaw; r.updateMatrixWorld(true); camera.getWorldPosition(xrTmp); r.position.x += x - xrTmp.x; r.position.z += z - xrTmp.z; r.updateMatrixWorld(true); xrFollow(); manageZones(); locate(); S.dirty = true; },
  // one area's ground (world.js): raised to the floor or under glass, its height range sampled on a 0.2 m grid,
  // the water level, the share of that grid under water (wet), and where its creatures stand (ground-check.js)
  ground: (id) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.pit) return null; const h = A.hole; let lo = 9, hi = -9, n = 0, wn = 0;
    for (let x = h.x0 + 0.05; x < h.x1; x += 0.2) for (let z = h.z0 + 0.05; z < h.z1; z += 0.2) { const y = A.groundH(x, z); lo = Math.min(lo, y); hi = Math.max(hi, y); n++; if (A.waterY != null && y < A.waterY) wn++; }
    let glass = false, plants = 0, pieces = 0, gtris = 0, spanTris = 0, range = null; A.pit.traverse((o) => { if (o.name === "pit-glass") glass = true; if (o.isInstancedMesh && o.parent === A.pit) plants += o.count;
      if (o.name === "pit-ground") { const sp = o.userData.groundSpans; pieces = sp ? sp.length : 1; gtris = o.geometry.index.count / 3; spanTris = sp ? sp.reduce((a, x) => a + x.count, 0) / 3 : gtris; range = [o.geometry.drawRange.start, o.geometry.drawRange.count]; } });
    const fauna = []; if (A.fauna) A.fauna.group.children.forEach((o) => { if (o.isInstancedMesh) { const m = new THREE.Matrix4(), v = new THREE.Vector3(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); v.setFromMatrixPosition(m); fauna.push([+v.x.toFixed(2), +v.y.toFixed(3), +v.z.toFixed(2), +A.groundH(v.x, v.z).toFixed(3)]); } } else fauna.push([+o.position.x.toFixed(2), +o.position.y.toFixed(3), +o.position.z.toFixed(2), +A.groundH(o.position.x, o.position.z).toFixed(3)]); });
    return { feet: !!A.feet, glass, lo: +lo.toFixed(3), hi: +hi.toFixed(3), samples: n, waterY: A.waterY, wet: +(wn / n).toFixed(3), plants, fauna, hole: [h.x0, h.x1, h.z0, h.z1], pieces, groundTris: gtris, spanTris, range }; },
  // Culling bounds of one area's plant and stone scatters (world.js scatterBounds; VR-STATUS Next 9): for every instance and
  // vertex, the furthest the vertex shader can carry it (sway at the strongest gust, plus the lean where plants part and the
  // drop that comes with the lean, drop * lean^2), times
  // that instance's own largest scale, must stay inside the mesh's bounding sphere. `over` is the worst overshoot in metres
  // (<= 0 holds); `culledOff` counts scatters still drawn without culling.
  scatterBounds: (id) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.pit) return null; const out = [];
    A.pit.children.forEach((o) => { if (!o.isInstancedMesh || !o.userData.scatter) return; const sc = o.userData.scatter, bs = o.boundingSphere, P = o.geometry.attributes.position;
      const m = new THREE.Matrix4(), v = new THREE.Vector3(); let over = -Infinity;
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); const ms = m.getMaxScaleOnAxis();
        for (let k = 0; k < P.count; k++) { const y = P.getY(k), hy = Math.max(y, 0);
          const b = sc.lean ? Math.min(hy * hy * 1.6, sc.lean) : 0, d = 1.5 * (1 + sc.gust) * sc.amp * y * y * Math.hypot(2, 0.5) + b + (sc.drop || 0) * b * b;
          v.fromBufferAttribute(P, k).applyMatrix4(m); over = Math.max(over, v.distanceTo(bs.center) + ms * d - bs.radius); } }
      out.push({ kind: sc.kind, n: o.count, r: +bs.radius.toFixed(2), over: +over.toFixed(4), culled: o.frustumCulled }); });
    let culledOff = 0; A.pit.children.forEach((o) => { if (o.isInstancedMesh && !o.frustumCulled) culledOff++; });
    return { scatters: out, culledOff }; },
  // Culling bounds of one area's swarms (fauna.js swarmBounds; VR-STATUS Next 7): the world is stepped for `secs` at
  // 1/60 s (as fish() does) and after every step, for every swarm, instance and vertex, the furthest its vertex shader can
  // carry the vertex (re-derived here from the shader's own formula, not read from the swarm), times that instance's
  // largest scale, must stay inside the bounding sphere three.js culls it on, in world space. `over` is the worst
  // overshoot in metres (<= 0 holds); `culledOff` counts swarms still drawn without culling after their first move;
  // `unprimed` counts swarms not yet drawn once (their first draw is unculled, to upload them; fauna.js primeDraw).
  // secs = 0 steps the world once, so a check can poll it while it waits for the first draw.
  swarmBounds: (id, secs) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.fauna) return null;
    const sw = A.fauna.group.children.filter((o) => o.userData.swarm), m = new THREE.Matrix4(), w = new THREE.Matrix4(), v = new THREE.Vector3(), c = new THREE.Vector3();
    const reachOf = (o, k) => { const s = o.userData.swarm, P = o.geometry.attributes.position, W = o.geometry.attributes.aWing;
      if (s.kind === "fireflies") return Math.hypot(0.25, 0.25, 0.08) + 0.1;
      if (s.kind === "fish") { const t = Math.max(0, Math.min(1, (P.getZ(k) - 0.35) / (-0.55 - 0.35))); return 0.07 * t * t * (3 - 2 * t); }
      if (!W || W.getX(k) <= 0) return 0; const r0 = Math.abs(P.getX(k)), fa = s.amp;   // |fa| <= uAmp: the worst displacement over every phase
      let d = 0; for (let j = 0; j <= 32; j++) { const a = fa * (j / 16 - 1); d = Math.max(d, s.kind === "flyer" ? Math.hypot(r0 * (Math.cos(a * 0.8) - 1), 0.9 * r0 * Math.sin(a)) : Math.hypot(r0 * (Math.cos(a) - 1), r0 * Math.sin(a))); }
      return d; };
    const out = sw.map((o) => ({ kind: o.userData.swarm.kind, n: o.isInstancedMesh ? o.count : o.geometry.attributes.position.count, over: -Infinity, r: 0, culled: o.frustumCulled }));
    const look = () => sw.forEach((o, si) => { const r = out[si], P = o.geometry.attributes.position; o.updateMatrixWorld(true);
      const bs = (o.isInstancedMesh ? o.boundingSphere : o.geometry.boundingSphere); if (!bs) { r.over = Infinity; return; }
      c.copy(bs.center).applyMatrix4(o.matrixWorld); const R = bs.radius * o.matrixWorld.getMaxScaleOnAxis(); r.r = Math.max(r.r, R); r.culled = r.culled && o.frustumCulled;
      for (let i = 0; i < (o.isInstancedMesh ? o.count : 1); i++) { if (o.isInstancedMesh) { o.getMatrixAt(i, m); w.multiplyMatrices(o.matrixWorld, m); } else w.copy(o.matrixWorld); const ms = w.getMaxScaleOnAxis();
        for (let k = 0; k < P.count; k++) { v.fromBufferAttribute(P, k).applyMatrix4(w); r.over = Math.max(r.over, v.distanceTo(c) + ms * reachOf(o, k) - R); } } });
    const dt = 1 / 60, n = Math.max(1, Math.round((secs || 0) / dt));
    for (let i = 1; i <= n; i++) { S.world.update(dt, S.pos, S.inRoom, false); look(); }
    S.world.events.length = 0;
    return { swarms: out.map((r) => ({ kind: r.kind, n: r.n, r: +r.r.toFixed(2), over: +r.over.toFixed(4), culled: r.culled })), culledOff: out.filter((r) => !r.culled).length,
      unprimed: sw.filter((o) => !o.userData.swarm.primed).length }; },
  // Culling bounds of one area's walkers (fauna.js walkerBounds; VR-STATUS Next 6): the world is stepped for `secs` at
  // 1/60 s and after every step, for every skinned creature, each vertex is skinned here by three.js's own
  // getVertexPosition (bones, weights, bindMatrixInverse: the shader's sum, on the CPU), never from the bones' spheres,
  // and must lie inside the sphere the mesh is culled on, in the mesh's space. `over` is the worst overshoot in metres
  // (<= 0 holds, scaled to world size); `culledOff` counts walkers drawn without culling; `wsum` the worst |Σw - 1|;
  // `unprimed` counts walkers not yet drawn once (their first draw is unculled, to upload them; fauna.js walkerBounds).
  // secs = 0 steps the world once, so a check can poll it while it waits for the first draw.
  // neg = true is the negative control: the refit is switched off and the sphere left at the bare rest pose, so the
  // check must see a bone carry a vertex outside it.
  walkerBounds: (id, secs, neg) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.fauna) return null;
    const ws = []; A.fauna.group.traverse((o) => { if (o.isSkinnedMesh && o.userData.walk) ws.push(o); });
    if (neg) ws.forEach((o) => { o.userData.walk.on = false; o.geometry.computeBoundingSphere(); o.boundingSphere.copy(o.geometry.boundingSphere); });
    const v = new THREE.Vector3(), out = ws.map((o) => ({ name: o.material.customProgramCacheKey ? o.material.customProgramCacheKey().slice(2) : "walker", n: o.geometry.attributes.position.count, over: -Infinity, culled: o.frustumCulled, r: 0 }));
    let wsum = 0; ws.forEach((o) => { const W = o.geometry.attributes.skinWeight; for (let k = 0; k < W.count; k++) wsum = Math.max(wsum, Math.abs(W.getX(k) + W.getY(k) + W.getZ(k) + W.getW(k) - 1)); });
    const look = () => ws.forEach((o, i) => { const r = out[i], bs = o.boundingSphere, P = o.geometry.attributes.position; o.updateMatrixWorld(true);
      const sc = o.matrixWorld.getMaxScaleOnAxis(); r.r = Math.max(r.r, bs.radius * sc); r.culled = r.culled && o.frustumCulled;
      for (let k = 0; k < P.count; k++) { o.getVertexPosition(k, v); r.over = Math.max(r.over, (v.distanceTo(bs.center) - bs.radius) * sc); } });
    const dt = 1 / 60, n = Math.max(1, Math.round((secs || 0) / dt));
    for (let i = 1; i <= n; i++) { S.world.update(dt, S.pos, S.inRoom, false); look(); }
    S.world.events.length = 0;
    return { walkers: out.map((r) => ({ name: r.name, n: r.n, r: +r.r.toFixed(3), over: +r.over.toFixed(5), culled: r.culled })), culledOff: out.filter((r) => !r.culled).length, wsum: +wsum.toFixed(6),
      unprimed: ws.filter((o) => !o.userData.walk.primed).length }; },
  // checks only (xr-entry-check.js section 9, the ray and plaque's cost): show or hide every area's creatures. Since the
  // swarms are culled on their own bounds (fauna.js swarmBounds), a school swimming into view adds draw calls between two
  // samples; hiding them for the sample measures what the ray and the plaque cost, not where the fish are.
  faunaShown: (v) => { let n = 0; if (S.world) S.world.areas.forEach((A) => { if (A.fauna) { A.fauna.group.visible = !!v; n++; } }); S.dirty = true; return n; },
  // checks only (swarm-cull-check.js NEG=1, the negative control): drop one area's swarm reach to 0 (bare spheres)
  swarmReachZero: (id) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.fauna) return 0; let n = 0;
    A.fauna.group.children.forEach((o) => { if (!o.userData.swarm) return; o.userData.swarm.reach = 0; n++; if (o.isPoints) o.geometry.computeBoundingSphere(); else if (o.boundingSphere) o.computeBoundingSphere(); }); return n; },
  // React to you (world.js feel, fauna.js SHY): where the area thinks the visitor is, the plants' lean (x, z,
  // strength), the visitor's two ripple slots, a point over its water, and its creatures (fish or not, y)
  react: (id) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.pit) return null; const h = A.hole; let wet = null;
    if (A.waterY != null) { let lo = A.waterY - 0.02; for (let x = h.x0 + 0.3; x < h.x1 - 0.3; x += 0.1) for (let z = h.z0 + 0.3; z < h.z1 - 0.3; z += 0.1) { const s = A.toL(x, z)[0]; if (s < 1.6 || s > A.L - 1.6) continue; const y = A.groundH(x, z); if (y < lo) { lo = y; wet = [+x.toFixed(2), +z.toFixed(2)]; } } }
    const fauna = []; if (A.fauna) A.fauna.group.children.forEach((o) => { if (o.isInstancedMesh) { const m = new THREE.Matrix4(), v = new THREE.Vector3(); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); v.setFromMatrixPosition(m); fauna.push({ fish: o.userData.kind !== "air", air: o.userData.kind === "air", x: v.x, y: v.y, z: v.z }); } } else if (o.visible) fauna.push({ fish: false, air: false, x: o.position.x, y: o.position.y, z: o.position.z, shy: o.userData.shy || 0 }); });
    return { feet: !!A.feet, me: Object.assign({}, A.me), plantsMe: S.world.plantsMe(), rip: A.splash.slice(4).map((s) => s.slice()), waterY: A.waterY, wet, axis: A.axis, hole: [h.x0, h.x1, h.z0, h.z1], bounds: A.bounds, fauna }; },
  // the fish in one area's water (fauna.js fishSchool), stepped like reactSim for `secs` of world time: per fish,
  // the worst moments over the run (how far its highest point came above the water while swimming, how far its
  // lowest point went into the bed, ever over dry ground), and how many leaps ended over dry ground (fish-check.js)
  fish: (id, secs) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.fauna) return null;
    const schools = A.fauna.group.children.filter((o) => o.userData.check); if (!schools.length) return { schools: 0 };
    const dt = 1 / 60, n = Math.round((secs || 0) / dt), out = schools.map((o) => o.userData.check().map((f) => ({ len: f.len, above: -9, into: -9, dry: 0, landDry: 0, leaps: 0, wasLeap: f.leap })));
    const look = () => schools.forEach((o, si) => o.userData.check().forEach((f, i) => { const r = out[si][i], wet = f.under < f.water;
      if (!f.leap) { r.above = Math.max(r.above, f.top - f.water); r.into = Math.max(r.into, f.ground - f.bottom); if (!wet) r.dry++; if (r.wasLeap && !wet) r.landDry++; }
      if (f.leap && !r.wasLeap) r.leaps++; r.wasLeap = f.leap; }));
    look(); for (let i = 1; i <= n; i++) { S.world.update(dt, S.pos, S.inRoom, false); look(); }
    S.world.events.length = 0; return { schools: schools.length, waterY: A.waterY, feet: !!A.feet, fish: out.flat().map((r) => ({ len: +r.len.toFixed(3), above: +r.above.toFixed(3), into: +r.into.toFixed(3), dry: r.dry, landDry: r.landDry, leaps: r.leaps })) }; },
  // run the world (creatures, plants, water) for `secs` of world time at 1/60 s steps without drawing, sampling
  // react(id) every `every` s: the headless browser draws a pilot room at well under 1 fps, too slow to watch live
  reactSim: (id, secs, every) => { const out = [], dt = 1 / 60, n = Math.round(secs / dt), k = Math.max(1, Math.round((every || 0.1) / dt));
    for (let i = 1; i <= n; i++) { S.world.update(dt, S.pos, S.inRoom, false); if (i % k === 0) out.push(Object.assign({ t: +(i * dt).toFixed(2) }, window.__MU.react(id))); }
    S.world.events.length = 0; return out; },
  // Day and weather (world.js DAY): a `day` area's hour now (w 0..1 between its own sky and day.to, the sun's
  // height, light, wind gust, horizon colour), its ground's light as drawn, and a jump of world time (day-check.js)
  day: (id) => { const A = S.world && S.world.areas.find((a) => a.id === id); if (!A || !A.dayNow) return null;
    return Object.assign({}, A.dayNow, { pit: !!A.pit, amb: A.pit ? A.LU.uAmb.value.toArray() : null, sunLight: A.pit ? A.LU.uSun.value.toArray() : null, sunDir: A.skyMat.uniforms.uSunDir.value.toArray(), groundSunDir: A.pit ? A.LU.uSunDir.value.toArray() : null, gustU: A.pit ? A.LU.uGust.value : null, water: A.waterMat ? A.waterMat.uniforms.uSky.value.toArray() : null }); },
  daySkip: (secs) => { S.world.skip(secs); S.world.update(0, S.pos, S.inRoom, false); S.dirty = true; },
  statues: () => (S.statues || []).map((s) => ({ id: s.st.id, state: s.state, tris: s.tris, nearTris: s.nearTris, midTris: s.midTris, farTris: s.farTris, room: s.st.room, shown: s.ped.visible, level: s.holder.children[0] && s.holder.children[0].isLOD ? s.holder.children[0].getCurrentLevel() : null })),
  state: () => ({ x: S.pos.x, z: S.pos.z, yaw: S.yaw, where: S.where, room: S.room, exhibits: S.exhibits.length, built: Object.values(ZONES).filter((z) => z.built).map((z) => z.id), calls: renderer ? renderer.info.render.calls : 0, tris: renderer ? renderer.info.render.triangles : 0, textures: renderer ? renderer.info.memory.textures : 0, geometries: renderer ? renderer.info.memory.geometries : 0, look3d: renderer ? [renderer.toneMappingExposure, renderer.toneMapping, renderer.outputColorSpace] : null }),
  teleport: (id) => teleport(id, true),
  segsNear: (x, z, r) => { const out = new Set(); for (const arr of GRID.values()) for (const g of arr) { const dx = g[2] - g[0], dz = g[3] - g[1], L2 = dx * dx + dz * dz; let t = L2 ? ((x - g[0]) * dx + (z - g[1]) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t)); if (Math.hypot(x - g[0] - t * dx, z - g[1] - t * dz) < r) out.add(g.slice(0, 4).map((v) => +v.toFixed(2)).join(",")); } return [...out]; },
  snd: () => S.snd.probe(),
  bolt: (id) => S.world && S.world.forceBolt(id),
  world: () => S.world ? [S.world.time.toFixed(2), S.paused, S.pos.x.toFixed(1), S.pos.z.toFixed(1)].concat(S.world.areas.filter((a) => a.pit || a.skyG.visible).map((a) => a.id + (a.pit ? ":pit" + (a.pit.visible ? "+" : "-") : "") + (a.skyG.visible ? ":sky" : ""))) : null,
  look: (yaw, pitch) => { S.yaw = yaw; S.pitch = pitch; S.dirty = true; },
  place: (x, z, yaw, pitch) => { S.pos.set(x, EYE, z); S.yaw = yaw; S.pitch = pitch || 0; S.auto = null; S.dirty = true; manageZones(); locate(); },
  relicsPending: () => S.relicQ.length,
  styleTime: (t) => { S.style.setTime(t); S.dirty = true; },
  styleClock: () => S.style.time,
  secret: () => S.secret && S.secret.debug,
  sky: () => S.sky ? { loaded: !!S.sky.state.data, site: S.sky.state.site && S.sky.state.site.id, lst: S.sky.state.lst, bodies: S.sky.state.bodies, visible: S.sky.root.visible, hover: S.skyHover } : null,
  skyAt: (cx, cy) => { const r = skyAt(cx, cy); return r ? r.data : null; },
  inspect: (kind) => S.insp.open(kind, "<h2 id=mu-card-h>Test</h2>", "test"),
  insp: () => ({ active: S.insp.active, yaw: S.insp.state.yaw, dist: S.insp.state.dist, tx: S.insp.state.tx, step: S.insp.ritualStep, offered: S.insp.ritualOffered, built: !!S.insp.state.model, settled: !S.insp.state.want || Math.abs((S.insp.state.want.tx || 0) - S.insp.state.tx) < 0.004 }),
  inspView: (yaw, pitch, dist, ty) => Object.assign(S.insp.state, { yaw, pitch, dist, spin: false, want: null }, ty != null ? { ty } : {}),
  open: (i) => openCard(S.exhibits[i]),
  exhibits: () => S.exhibits.map((e) => Object.assign({ x: e.center.x, z: e.center.z }, e.data)),
  walk: (code, ms) => { S.keys.add(code); return new Promise((r) => setTimeout(() => { S.keys.delete(code); r(); }, ms)); },
  load: (z) => loadDetail(z),
  guide: (room) => { const G = guideItems(room); return { here: G.here.map((e) => e.data.type + ":" + e.data.id), missing: G.missing.map((m) => m.type + ":" + m.name) }; },
  zones: () => Object.keys(ZONES),
  debug: () => {
    const out = {};
    scene.children.forEach((c, i) => {
      let n = 0;
      c.traverseVisible((o) => { if ((o.isMesh || o.isPoints || o.isInstancedMesh) && o.material && o.material.visible !== false) n++; });
      const k = (c.name || c.type) + (c.isGroup ? "#" + i : "");
      if (n) out[k] = n;
    });
    out.inRoom = S.inRoom;
    out.groups = Object.values(ZONES).filter((z) => z.exGroup).map((z) => z.id + ":" + z.exGroup.children.filter((c) => c.isGroup).map((c) => c.name.replace("room-", "") + (c.visible ? "+" : "-")).join(","));
    return out;
  }
};
start();
