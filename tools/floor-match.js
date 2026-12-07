// usage: node tools/floor-match.js [docs] [outdir]   (needs Playwright; headless, SwiftShader; a measurement, not a
// verify-*.js: the facts workflow has no browser)
// "Floors match Egypt" (Carter 2026-11-28, handoff/decisions-2026-11-28-carter-vr-walk-answers.md 2: "the way it's done in
// Egypt's room is perfect"; his walk item 4, handoff/vr-fix-order-2026-11-22-carters-walk.md). It measures, for every
// space on the headset's route through the VR pilot (the entrance hall, the Rotunda, the Spine, the Wing II corridor,
// ch02 Egypt, ch03 Mesopotamia), how its floor and ground differ from Egypt's, which is the reference:
//  - what is underfoot: the museum's own floor only, a ground under glass (a pit), or ground at your feet (no glass);
//  - the ground's height range against the floor (0 m), the water's level, how much of the ground is under water, and
//    how much of the space's floor is ground;
//  - plants, and creatures: how many, and how many sit below the floor (fliers under it, walkers or waders below their
//    ground) — the "birds below the glass" of Carter's 2026-11-16 walk;
//  - a phone-size shot (390 x 800) at standing eye height, looking down at the floor ahead, with the mean brightness
//    (0-255) of the floor half of the screen, so a later change can be compared shot for shot.
// It changes nothing. It prints a table and writes floor-match.json and one PNG per space to outdir.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", OUT = process.argv[3] || "floor-match-out", PORT = 8794;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); s.end(d); }); });

// [label, area id (null: the space has no ground of its own), how to stand in it]
const ROUTE = [
  ["ch02 Egypt (reference)", "ch02", { tp: "ch02" }],
  ["ch03 Mesopotamia", "ch03", { tp: "ch03" }],
  ["Wing II corridor", "cor:02-bronze-age", { tp: "@02-bronze-age" }],
  ["Rotunda", null, { tp: "@rotunda" }],
  ["Spine", "spine", { at: [0, -34, 0] }],
  ["Entrance hall", "hall", { tp: "@hall" }]
];
const PITCH = -0.42;   // about 24 degrees down: the floor a few metres ahead fills the lower half

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await new Promise((r) => srv.listen(PORT, r));
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 390, height: 800 } });
  page.setDefaultTimeout(240000);   // SwiftShader draws a pilot room at well under 1 fps
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.evaluate(() => { const e = document.getElementById("mu-enter"); if (e) e.click(); });
  const rows = [];
  for (const [label, id, how] of ROUTE) {
    if (how.tp) await page.evaluate((t) => window.__MU.teleport(t), how.tp);
    else await page.evaluate((a) => window.__MU.place(a[0], a[1], a[2], 0), how.at);
    if (id) await page.waitForFunction((i) => !!window.__MU.ground(i), id, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(3000);   // detail loads, creatures settle
    const st = await page.evaluate(() => window.__MU.state());
    await page.evaluate((p) => { const s = window.__MU.state(); window.__MU.look(s.yaw === undefined ? 0 : s.yaw, p); }, PITCH);
    await page.waitForTimeout(1200);
    const g = id ? await page.evaluate((i) => window.__MU.ground(i), id) : null;
    const r = id ? await page.evaluate((i) => window.__MU.react(i), id) : null;
    const shot = path.join(OUT, `floor-${(id || "rotunda").replace(/[^a-z0-9]+/gi, "-")}.png`);
    const png = await page.screenshot({ path: shot });
    // mean brightness (0-255) of the lower half of the shot (the floor ahead), read back from the PNG itself
    const lum = await page.evaluate((u) => new Promise((res) => { const im = new Image(); im.onload = () => {
      const t = document.createElement("canvas"); t.width = 96; t.height = 96; const x = t.getContext("2d"); x.drawImage(im, 0, im.height / 2, im.width, im.height / 2, 0, 0, 96, 96);
      const d = x.getImageData(0, 0, 96, 96).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; res(+(s / (d.length / 4)).toFixed(1)); }; im.onerror = () => res(null); im.src = u; }),
      "data:image/png;base64," + png.toString("base64"));
    const row = { label, id, where: [+st.x.toFixed(2), +st.z.toFixed(2)], room: st.room, shot: path.basename(shot), floorLum: lum };
    if (!g) { row.underfoot = "museum floor only (no ground)"; }
    else {
      const bnd = r.bounds, ba = (bnd.x1 - bnd.x0) * (bnd.z1 - bnd.z0), ha = (g.hole[1] - g.hole[0]) * (g.hole[3] - g.hole[2]);
      const air = r.fauna.filter((f) => f.air), below = air.filter((f) => f.y < 0);
      const lost = g.fauna.filter(([, y, , gy]) => y < Math.min(gy, g.waterY == null ? gy : g.waterY) - 0.35);
      Object.assign(row, { underfoot: g.feet ? "ground at your feet (no glass)" : g.glass ? "ground under glass (a pit)" : "pit, no glass",
        feet: g.feet, glass: g.glass, groundLo: g.lo, groundHi: g.hi, waterY: g.waterY, wet: g.wet, groundShare: +(ha / ba).toFixed(2), plants: g.plants,
        creatures: g.fauna.length, fliers: air.length, fliersBelowFloor: below.length, belowTheirGround: lost.length });
    }
    rows.push(row);
  }
  await b.close(); srv.close();
  fs.writeFileSync(path.join(OUT, "floor-match.json"), JSON.stringify({ rows, errors }, null, 1));
  const f = (v) => (v == null ? "-" : String(v));
  console.log("space | underfoot | ground lo..hi (m) | water (m) | water underfoot | ground share | plants | creatures | fliers below floor | below their ground | floor brightness");
  for (const r of rows) console.log([r.label, r.underfoot, r.groundLo == null ? "-" : `${r.groundLo}..${r.groundHi}`, f(r.waterY), r.wet == null ? "-" : `${Math.round(r.wet * 100)} %`, f(r.groundShare), f(r.plants), f(r.creatures), r.fliers == null ? "-" : `${r.fliersBelowFloor}/${r.fliers}`, f(r.belowTheirGround), f(r.floorLum)].join(" | "));
  console.log(`script errors: ${errors.length}${errors.length ? " " + errors.slice(0, 2).join(" | ") : ""}`);
  process.exit(errors.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
