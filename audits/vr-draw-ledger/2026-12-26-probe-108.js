// usage: node probe108.js <repo>/docs  — lists the museum scene's top-level children with what identifies each, and
// fingerprints the flame mesh (style.js flames()) by its shader text. Flat screen, no headset. No site change.
const path = require("path");
const REPO = path.resolve(process.argv[2], "..");
const { chromium } = require(require.resolve("playwright", { paths: [REPO, process.cwd()] }));
const http = require("http"), fs = require("fs");
const ROOT = process.argv[2], PORT = 8811;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await (await b.newContext({ viewport: { width: 400, height: 300 } })).newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(() => { window.__pr = { scenes: [] }; window.__THREE_DEVTOOLS__ = new EventTarget();
    window.__THREE_DEVTOOLS__.addEventListener("observe", (e) => { const o = e.detail; if (o && o.isScene) window.__pr.scenes.push(o); }); });
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.waitForTimeout(3000);
  if (process.argv[4]) { await page.evaluate((t) => window.__MU.teleport(t), process.argv[4]); await page.waitForTimeout(6000); }
  const out = await page.evaluate(() => {
    const sc = window.__pr.scenes.reduce((a, s) => (s.children.length > (a ? a.children.length : -1) ? s : a), null);
    const kids = sc.children.map((o, i) => ({ i, type: o.type, name: o.name || "", geometry: o.geometry ? o.geometry.type : null, material: o.material ? (o.material.type || "?") : null,
      instances: o.isInstancedMesh ? o.count : (o.geometry && o.geometry.isInstancedBufferGeometry ? o.geometry.instanceCount : null), renderOrder: o.renderOrder, frustumCulled: o.frustumCulled,
      tris: o.geometry ? Math.round((o.geometry.index ? o.geometry.index.count : (o.geometry.attributes.position ? o.geometry.attributes.position.count : 0)) / 3) : null,
      flameShader: !!(o.material && o.material.fragmentShader && o.material.fragmentShader.indexOf("blue root of the flame") >= 0),
      hiddenFlames: o.geometry && o.geometry.attributes.iData ? (() => { const a = o.geometry.attributes.iData; let z = 0; for (let k = 0; k < a.count; k++) if (a.getX(k) === 0) z++; return z; })() : null }));
    return { n: sc.children.length, kids };
  });
  const flame = out.kids.filter((k) => k.flameShader);
  console.log(`scene children: ${out.n}`);
  out.kids.filter((k) => k.instances != null || !k.frustumCulled).forEach((k) => console.log(JSON.stringify(k)));
  console.log(`flame mesh (shader fingerprint): ${flame.map((k) => "#" + k.i + " ×" + k.instances + " (" + k.hiddenFlames + " sized 0 = hidden)").join(", ") || "NOT FOUND"}`);
  console.log(errors.length ? `script errors: ${errors.join(" | ")}` : "0 script errors");
  fs.writeFileSync(process.argv[3] || "/dev/null", JSON.stringify(out, null, 1));
  await b.close(); srv.close(); process.exit(errors.length || !flame.length ? 1 : 0);
})().catch((e) => { console.error(e); srv.close(); process.exit(1); });
