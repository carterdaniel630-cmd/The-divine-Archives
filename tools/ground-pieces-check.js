// usage: node tools/ground-pieces-check.js [docs] [baseDocs]   (needs Playwright; headless, SwiftShader; not a verify-*.js)
// The ground in pieces (VR-STATUS Next 7; docs/museum/world.js groundPieces). Checks, in one browser, one page at a time:
//  1. the cut itself, on test grids of both orientations, with the museum's own module: no vertex changes, value for value;
//     the index holds the same triangles, same winding, each once; the pieces follow one another and every triangle is in
//     its piece's box; pieces about PIECE metres long; a grid under 1.5 PIECE is not cut; and from 400 random eyes, no
//     triangle that touches the eye's frustum is left out of the range drawn, with a negative control (the mesh's world
//     matrix left out) that does leave triangles out, so the test can fail;
//  2. the museum: the Spine, ch02 Egypt, ch03 Mesopotamia, the Wing II corridor and the entrance hall, entered flat at
//     960 px: how many pieces each ground has, that its one mesh holds the whole grid, and what the last frame drew;
//  3. given baseDocs (a checkout without the cut, e.g. origin/main's docs): the same views with motion reduced (nothing
//     moves), screenshots compared pixel by pixel. Invisible means the two are identical, or differ only where an
//     draw order ties (reported as the count of differing pixels, at most 0.05 % of the view).
// 0 script errors throughout.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", BASE = process.argv[3] || null, PORT = +process.env.PORT || 8811;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const serve = (root, port) => http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(root, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(port);
const AREAS = [["spine", "@rotunda+30"], ["ch02", "ch02"], ["ch03", "ch03"], ["cor:02-bronze-age", "@02-bronze-age"], ["hall", "@hall"]];
const VIEWS = [["@rotunda+30", 0], ["@rotunda+30", Math.PI], ["@rotunda+60", Math.PI / 2], ["ch02", 0], ["@02-bronze-age", 0]];
const fails = [];
const check = (ok, what) => { console.log(`  ${ok ? "ok  " : "FAIL"} ${what}`); if (!ok) fails.push(what); };

// runs in the page: the cut, on test grids, with the museum's own world.js and three.js
async function unit() {
  const THREE = await import("three"), W = await import("./museum/world.js?v=18"), out = [];
  for (const [w, d, step] of [[6.4, 155, 0.22], [155, 6.4, 0.22], [24, 14, 0.14], [12, 12, 0.22], [14.9, 8, 0.14], [30, 30, 0.22]]) {
    const nx = Math.max(2, Math.round(w / step)), nz = Math.max(2, Math.round(d / step));
    const gg = new THREE.PlaneGeometry(w, d, nx, nz); gg.rotateX(-Math.PI / 2); gg.translate(3, 0, -40);
    const P = gg.attributes.position, col = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, 0.3 * Math.sin(x * 1.7) * Math.cos(z * 0.9) + 0.05 * Math.sin(x * 7 + z * 5)); col.set([0.5 + 0.4 * Math.sin(x), 0.5, 0.5 + 0.4 * Math.cos(z)], i * 3); }
    gg.setAttribute("color", new THREE.BufferAttribute(col, 3)); gg.computeVertexNormals();
    const before = {}; Object.keys(gg.attributes).forEach((a) => { before[a] = gg.attributes[a].array.slice(); });
    const I0 = gg.index.array.slice(), tri = new Map();
    for (let f = 0; f < I0.length; f += 3) { const k = I0[f] + " " + I0[f + 1] + " " + I0[f + 2]; tri.set(k, (tri.get(k) || 0) + 1); }
    const len = Math.max(w, d), spans = W.groundPieces(gg, nx, nz, len), want = Math.round(len / W.PIECE) >= 2 ? Math.round(len / W.PIECE) : 0;
    const r = { grid: `${w} x ${d} m, ${nx} x ${nz}`, pieces: spans ? spans.length : 0, want, per: spans ? +(len / spans.length).toFixed(2) : null };
    // vertices untouched, value for value
    r.attrSame = Object.keys(before).every((a) => { const A = gg.attributes[a].array, B = before[a]; if (A.length !== B.length) return false; for (let j = 0; j < A.length; j++) if (A[j] !== B[j]) return false; return true; });
    // the index is the same triangles, same winding, each once
    const I = gg.index.array; let foreign = 0; r.tris = I.length / 3; r.wholeTris = I0.length / 3;
    for (let f = 0; f < I.length; f += 3) { const k = I[f] + " " + I[f + 1] + " " + I[f + 2], c = tri.get(k); if (!c) foreign++; else tri.set(k, c - 1); }
    let left = 0; tri.forEach((c) => { left += c; }); r.left = left; r.foreign = foreign;
    if (spans) {
      // spans follow one another and cover the index; every triangle lies inside its piece's box; pieces about PIECE long
      let at = 0, outside = 0, longest = 0; const v = new THREE.Vector3();
      for (const sp of spans) { if (sp.start !== at) r.gap = true; at += sp.count; const bx = sp.box.clone().expandByScalar(1e-6);
        for (let j = sp.start; j < sp.start + sp.count; j++) if (!bx.containsPoint(v.fromBufferAttribute(P, I[j]))) outside++;
        longest = Math.max(longest, w >= d ? sp.box.max.x - sp.box.min.x : sp.box.max.z - sp.box.min.z); }
      r.cover = at === I.length && !r.gap; r.outside = outside; r.longest = +longest.toFixed(2);
      // the per-eye range: from many eyes (the mesh moved off the origin, so its world matrix counts), every triangle that
      // touches the eye's frustum (its box against the frustum: a superset of what can be on screen) is inside the range drawn
      const mesh = new THREE.Mesh(gg, new THREE.MeshBasicMaterial()); W.groundSpan(mesh, spans); mesh.position.set(-7, 0.5, 11); mesh.updateMatrixWorld(true);
      const cam = new THREE.PerspectiveCamera(64, 1.2, 0.05, 140), F = new THREE.Frustum(), M = new THREE.Matrix4(), tb = new THREE.Box3(), R = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
      let missed = 0, drawn = 0, full = 0, none = 0, eyes = 0;
      const c0 = new THREE.Vector3(); gg.computeBoundingBox(); gg.boundingBox.getCenter(c0); mesh.localToWorld(c0);
      for (let e = 0; e < 400; e++) {
        cam.position.set(c0.x + (R() - 0.5) * w * 1.2, 1.6 + (R() - 0.5), c0.z + (R() - 0.5) * d * 1.2); cam.rotation.set((R() - 0.5) * 0.8, R() * 6.283, 0, "YXZ");
        cam.updateMatrixWorld(true); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
        mesh.onBeforeRender(null, null, cam, gg); const dr = gg.drawRange, lo = dr.start, hi = dr.start + dr.count; eyes++;
        F.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(mesh.matrixWorld));
        for (let f = 0; f < I.length; f += 3) { tb.makeEmpty(); for (let j = 0; j < 3; j++) tb.expandByPoint(v.fromBufferAttribute(P, I[f + j]));
          if (F.intersectsBox(tb) && (f < lo || f + 3 > hi)) missed++; }
        drawn += dr.count; if (dr.count >= I.length) full++; if (dr.count === 0) none++;
      }
      Object.assign(r, { eyes, missed, drawnShare: +(drawn / eyes / I.length).toFixed(3), full, none });
      // negative control: with the mesh's world matrix left out, the same test misses triangles (so the test can fail)
      const real = mesh.onBeforeRender; let ctlMissed = 0;
      mesh.onBeforeRender = (rr, sc, cm, geo) => { const keep = mesh.matrixWorld.clone(); mesh.matrixWorld.identity(); real(rr, sc, cm, geo); mesh.matrixWorld.copy(keep); };
      for (let e = 0; e < 100; e++) {
        cam.position.set(c0.x + (R() - 0.5) * w, 1.6, c0.z + (R() - 0.5) * d); cam.rotation.set(0, R() * 6.283, 0, "YXZ"); cam.updateMatrixWorld(true); cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
        mesh.onBeforeRender(null, null, cam, gg); const dr = gg.drawRange, lo = dr.start, hi = dr.start + dr.count;
        F.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(mesh.matrixWorld));
        for (let f = 0; f < I.length; f += 3) { tb.makeEmpty(); for (let j = 0; j < 3; j++) tb.expandByPoint(v.fromBufferAttribute(P, I[f + j])); if (F.intersectsBox(tb) && (f < lo || f + 3 > hi)) ctlMissed++; }
      }
      r.ctlMissed = ctlMissed;
    }
    out.push(r);
  }
  return { PIECE: W.PIECE, out };
}

async function open(b, port, reduce) {
  const page = await b.newPage({ viewport: { width: 960, height: 600 }, reducedMotion: reduce ? "reduce" : "no-preference" });
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://localhost:${port}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e) e.click(); });
  return { page, errors };
}
const go = (page, target, yaw) => page.evaluate(([p, y]) => { const [t, d] = p.split("+"); window.__MU.teleport(t); const s = window.__MU.state();
  if (+d) window.__MU.place(s.x - Math.sin(s.yaw) * d, s.z - Math.cos(s.yaw) * d, y == null ? s.yaw : y, 0); else if (y != null) window.__MU.place(s.x, s.z, y, 0); }, [target, yaw]);

(async () => {
  const srv = serve(ROOT, PORT), bsrv = BASE ? serve(BASE, PORT + 1) : null;
  const b = await chromium.launch();
  console.log("1. the cut, on test grids");
  {
    const { page, errors } = await open(b, PORT, false);
    const u = await page.evaluate(unit);
    for (const r of u.out) {
      check(r.pieces === r.want, `${r.grid}: ${r.pieces || "not cut, 1"} piece(s) (${r.want || 1} wanted at PIECE ${u.PIECE} m)${r.pieces ? `, ${r.per} m each, longest box ${r.longest} m` : ""}`);
      check(r.attrSame, `${r.grid}: every vertex's position, normal, uv and colour unchanged, value for value`);
      check(r.tris === r.wholeTris && r.left === 0 && r.foreign === 0, `${r.grid}: the index holds the same ${r.wholeTris} triangles, same winding, each once (missing ${r.left}, foreign ${r.foreign})`);
      if (!r.pieces) continue;
      check(r.cover && r.outside === 0, `${r.grid}: the pieces follow one another, cover the index, and every triangle is inside its piece's box (${r.outside} outside)`);
      check(r.missed === 0, `${r.grid}: from ${r.eyes} eyes, no triangle that touches the eye's frustum is left out of the range drawn (${r.missed}); on average ${Math.round(r.drawnShare * 100)} % of the ground drawn, all of it ${r.full} times, none ${r.none} times`);
      check(r.ctlMissed > 0, `${r.grid}: negative control: with the mesh's world matrix left out, the same test leaves out ${r.ctlMissed} triangles`);
    }
    check(errors.length === 0, `0 script errors (${errors.length})`);
    await page.close();
  }
  console.log("\n2. the museum's grounds (960 px, flat)");
  {
    const { page, errors } = await open(b, PORT, false);
    for (const [id, target] of AREAS) {
      await go(page, target);
      await page.waitForFunction((i) => !!window.__MU.ground(i), id, { timeout: 60000 }).catch(() => {});
      const g = await page.evaluate((i) => window.__MU.ground(i), id);
      if (!g) { check(false, `${id}: its ground was built`); continue; }
      const len = Math.max(g.hole[1] - g.hole[0], g.hole[3] - g.hole[2]), want = Math.round(len / 10) >= 2 ? Math.round(len / 10) : 1;
      const grid = [0.14, 0.22].map((st) => 2 * Math.max(2, Math.round((g.hole[1] - g.hole[0]) / st)) * Math.max(2, Math.round((g.hole[3] - g.hole[2]) / st)));
      check(g.pieces === want, `${id}: ${len.toFixed(1)} m long, ${g.pieces} piece(s) (${want} wanted)`);
      check(grid.includes(g.groundTris) && g.spanTris === g.groundTris, `${id}: one ground mesh, the whole grid, ${g.groundTris} triangles, all in its pieces`);
      if (g.pieces > 1) check(g.range && g.range[1] > 0 && g.range[1] <= g.groundTris * 3, `${id}: last frame drew ${g.range ? Math.round(g.range[1] / 3) : "?"} of its ${g.groundTris} ground triangles`);
    }
    check(errors.length === 0, `0 script errors (${errors.length})${errors.length ? ": " + errors.slice(0, 2).join(" | ") : ""}`);
    await page.close();
  }
  if (BASE) {
    console.log("\n3. the same views, this build and the base, motion reduced, pixel by pixel");
    const shots = {};
    for (const [tag, port] of [["head", PORT], ["base", PORT + 1]]) {
      const { page, errors } = await open(b, port, true); shots[tag] = [];
      for (const [target, yaw] of VIEWS) { await go(page, target, yaw); await page.waitForTimeout(6000); shots[tag].push(await page.screenshot({ type: "png" })); }
      check(errors.length === 0, `${tag}: 0 script errors (${errors.length})`);
      await page.close();
    }
    const cmp = await b.newPage();
    for (let i = 0; i < VIEWS.length; i++) {
      const d = await cmp.evaluate(async ([a, c]) => {
        const load = (s) => new Promise((r) => { const im = new Image(); im.onload = () => r(im); im.src = "data:image/png;base64," + s; });
        const [A, C] = await Promise.all([load(a), load(c)]), cv = document.createElement("canvas"); cv.width = A.width; cv.height = A.height; const x = cv.getContext("2d");
        x.drawImage(A, 0, 0); const da = x.getImageData(0, 0, A.width, A.height).data; x.drawImage(C, 0, 0); const dc = x.getImageData(0, 0, A.width, A.height).data;
        let n = 0, max = 0; for (let j = 0; j < da.length; j += 4) { const m = Math.max(Math.abs(da[j] - dc[j]), Math.abs(da[j + 1] - dc[j + 1]), Math.abs(da[j + 2] - dc[j + 2])); if (m > 0) n++; max = Math.max(max, m); }
        return { n, max, total: da.length / 4 };
      }, [shots.head[i].toString("base64"), shots.base[i].toString("base64")]);
      if (process.env.SHOTS) { fs.writeFileSync(path.join(process.env.SHOTS, `view${i}-head.png`), shots.head[i]); fs.writeFileSync(path.join(process.env.SHOTS, `view${i}-base.png`), shots.base[i]); }
      check(d.n <= d.total * 0.0005, `${VIEWS[i][0]} heading ${(VIEWS[i][1] * 180 / Math.PI).toFixed(0)}°: ${d.n} of ${d.total} pixels differ (largest channel difference ${d.max})`);
    }
    await cmp.close();
  }
  await b.close(); srv.close(); if (bsrv) bsrv.close();
  console.log(fails.length ? `\n${fails.length} check(s) failed` : "\nall ground-pieces checks passed");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
