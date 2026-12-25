// heap creep probe: laps of the pilot route, forced GC at each lap end, heap snapshots after lap A and lap B
// usage: node heap.js <docsRoot> <outDir> [laps] [snapA] [snapB]
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2], OUT = process.argv[3], LAPS = +(process.argv[4] || 4), SA = +(process.argv[5] || 1), SB = +(process.argv[6] || LAPS);
const PORT = 8841;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);
const ROUTE = (process.env.ROUTE || "@hall,@01-prehistory,@02-bronze-age,ch02,ch03,@03-early-iron-age").split(",");
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--js-flags=--expose-gc"] });
  const W = +(process.env.W || 390);
  const ctx = await b.newContext({ viewport: { width: W, height: 844 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("HeapProfiler.enable");
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e) e.click(); });
  const gc = async () => { for (let i = 0; i < 3; i++) await cdp.send("HeapProfiler.collectGarbage"); };
  const snap = async (name) => {
    const f = fs.createWriteStream(path.join(OUT, name));
    const h = (m) => f.write(m.chunk); cdp.on("HeapProfiler.addHeapSnapshotChunk", h);
    await cdp.send("HeapProfiler.takeHeapSnapshot", { reportProgress: false });
    cdp.off("HeapProfiler.addHeapSnapshotChunk", h); await new Promise((r) => f.end(r));
  };
  const rows = [];
  for (let lap = 1; lap <= LAPS; lap++) {
    for (const t of ROUTE) { await page.evaluate((t) => window.__MU.teleport(t, true), t); await page.waitForTimeout(+(process.env.DWELL || 4000)); if (lap === 1) console.log(t, JSON.stringify(await page.evaluate(() => { const s = window.__MU.state(); return { where: s.where, room: s.room, built: s.built, tex: s.textures }; }))); }
    await page.evaluate((t) => window.__MU.teleport(t, true), "@hall"); await page.waitForTimeout(4000);
    await gc(); await page.waitForTimeout(500); await gc();
    const hu = await cdp.send("Runtime.getHeapUsage"); const m = await page.evaluate(() => ({ st: window.__MU.state() })); m.heap = hu.usedSize;
    const row = { lap, heapMB: +(m.heap / 1048576).toFixed(1), textures: m.st.textures, geometries: m.st.geometries, built: (m.st.built || []).length };
    rows.push(row); console.log(JSON.stringify(row));
    if (lap === SA) await snap("a.heapsnapshot");
    if (lap === SB) await snap("b.heapsnapshot");
  }
  fs.writeFileSync(path.join(OUT, "laps.json"), JSON.stringify({ rows, errors }, null, 1));
  console.log("errors", errors.length, errors.slice(0, 3));
  await b.close(); srv.close();
})().catch((e) => { console.error(e); process.exit(1); });
