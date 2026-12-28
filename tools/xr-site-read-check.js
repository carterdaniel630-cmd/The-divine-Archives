// usage: node tools/xr-site-read-check.js [docs]   (needs Playwright; headless; the stand-in headset of tools/xr-standin.js)
//   env: ONLY=id,id (those info points only), NCAND=n (spots tried per point, default 48), DEBUG=1 (each miss), SHOTS=dir
// Checks the Great Pyramid's info points in the headset (VR-STATUS D-C (c) follow-up (i)): walked in through the golden
// arch, still in VR, a hand pointed at a gold marker and a trigger tap opens its reading on the museum's reading plaque, a
// second instance in the site's scene. In the stand-in headset (Quest 2 user agent, two controllers):
//  1. the text: for every info point and relic copy of the site, the plaque's text is the flat card's own (the same words,
//     in the same order, as the card's or inspector's HTML, with nothing but the buttons, links and drawings left out),
//     a relic copy's honesty flags are on it, and what only the flat card can do is said in a note;
//  2. in the Vestibule: the ray finds the marker; a tap opens the reading facing the visitor, fitting in the room at full
//     size (lettering ≥ 1.3° body, ≥ 1.8° titles, nothing within 0.8 m of the eyes), pages and closes by taps on it; a
//     trigger held on the plaque is never a teleport; a tap at nothing and B close it; a relic copy's reading;
//  3. in the low, sloping descending passage (1.05 m wide): the plaque stands between that spot's floor and the stone
//     over it, with its edges, top and bottom in clear sight of the eyes (an independent ray test here), smaller and
//     nearer when the full size does not fit, so its lettering keeps the same angular size; the same in the King's
//     Chamber's low passage;
//     and every info point, all of them, is reached and opened by pointing from some walkable spot (none in stone);
//  4. a portal closes it; back in the museum (still in the headset) the museum's own reading answers again; a second
//     visit with a reading opened leaves the museum's GPU memory where the first left it (the site's plaque and rays are
//     freed with the visit); 0 script errors.
// It says nothing about a real headset's legibility or comfort: those need Carter in a headset.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const { fakeXR, chooseSite } = require("./xr-standin");
const ROOT = process.argv[2] || "docs", PORT = +process.env.PORT || 8819;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary" };
const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(ROOT, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(PORT);
const Q2 = "Mozilla/5.0 (X11; Linux x86_64; Quest 2) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/126.0 VR Safari/537.36";
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const AX = 5.6, AZ = 0.45;   // the golden arch (app.js portalPose)
const SHOTS = process.env.SHOTS || null;   // a folder: save the plaque's own picture there

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const ctx = await b.newContext({ viewport: { width: +process.env.VW || 400, height: +process.env.VH || 300 }, deviceScaleFactor: 1, userAgent: Q2 });
  const page = await ctx.newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => { try { localStorage.setItem("mu-seen", "1"); localStorage.setItem("mu-vr-walk", "off"); localStorage.setItem("pg-seen-great-pyramid", "1"); } catch (e) { /* */ } });
  await page.addInitScript(fakeXR, { controller: true, left: true });
  await page.goto(`http://localhost:${PORT}/museum.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state().built.length > 0, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__MU.exhibits().some((e) => e.type === "pilgrimage"), null, { timeout: 60000 });
  await sleep(1500);
  const frames = (n) => page.evaluate((n) => new Promise((ok) => { const f0 = window.__fx.frames; const w = () => (window.__fx.frames - f0 >= n ? ok() : setTimeout(w, 30)); w(); }), n);
  const R = () => page.evaluate(() => window.__PG.xrRead());
  // from wherever the head is in the rig when it starts (0 on the first visit; the second visit is placed without moving it)
  const walkIn = async () => {
    const z0 = await page.evaluate(() => window.__fx.head.z);
    for (let k = 0; k < 30; k++) {
      await page.evaluate(([z0, k]) => { window.__fx.head.z = z0 - 1.4 - k * 0.1; }, [z0, k]);
      await page.waitForTimeout(50);
      if (await page.evaluate(() => window.__MU.away() !== null || window.__MU.xrMove().fade > 0)) break;
    }
  };
  const inSite = () => page.waitForFunction(() => { const s = window.__PG && window.__PG.state(); return window.__MU.away() === "great-pyramid" && s && s.xr && s.built.includes("v") && !s.xr.held && s.xr.move.fade === 0; }, null, { timeout: 90000 }).catch(() => {});
  // the right controller (play space, local-floor) pointed straight at a world point, from the rig it is in
  const aimAt = (p) => page.evaluate((p) => {
    const [rx, ry, rz, th] = window.__PG.state().xr.rig, k = window.__fx.ctrl, c = Math.cos(th), s = Math.sin(th);
    const wx = rx + k.x * c + k.z * s, wy = ry + k.y, wz = rz - k.x * s + k.z * c;
    let dx = p[0] - wx, dy = p[1] - wy, dz = p[2] - wz; const L = Math.hypot(dx, dy, dz); dx /= L; dy /= L; dz /= L;
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    k.pitch = Math.asin(dy); k.yaw = Math.atan2(-lx, -lz);
  }, p);
  const tap = async () => { await frames(2); await page.evaluate(() => { window.__fx.press("selectstart"); window.__fx.press("selectend"); }); await frames(3); };
  // stand the head d metres from a marker on the walkable floor, facing it, trying directions round it
  const standBy = (id, d, prefer) => page.evaluate(([id, d, prefer]) => {
    const m = window.__PG.marker(id); if (!m) return null;
    const tries = prefer != null ? [prefer] : []; for (let k = 0; k < 24; k++) tries.push(k * Math.PI / 12);
    for (const a of tries) {
      const x = m[0] + Math.sin(a) * d, z = m[2] + Math.cos(a) * d, f = window.__PG.floorAt(x, z, m[1] + 1);
      if (f == null || m[1] - f < 0 || m[1] - f > 3) continue;
      return { x, z, f, yaw: Math.atan2(-(m[0] - x), -(m[2] - z)), m };
    }
    return null;
  }, [id, d, prefer]);
  const goStand = async (sp) => { await page.evaluate(([sp]) => window.__PG.xrPlace(sp.x, sp.z, sp.yaw, sp.f), [sp]); await frames(8); };
  // an independent look at the open plaque (not the module's own test): rays of our own from the eyes to a grid of points
  // over its face, against every floor, wall and ceiling mesh of the site's sections shown
  const plaqueClear = () => page.evaluate(() => import("three").then((T) => {
    const panel = window.__PG.xrReadPanel(), eyes = window.__PG.eyes(), stone = window.__PG.stone();
    const ray = new T.Raycaster(), a = new T.Vector3(eyes[0], eyes[1], eyes[2]), p = new T.Vector3(), d = new T.Vector3();
    panel.updateMatrixWorld(true);
    let n = 0, blocked = 0;
    for (let u = -0.95; u <= 0.951; u += 0.475) for (let v = -0.95; v <= 0.951; v += 0.475) {
      p.set(u * 0.55, v * 0.45, 0); panel.localToWorld(p);
      d.subVectors(p, a); const len = d.length(); d.divideScalar(len); ray.set(a, d); ray.far = len;
      const h = ray.intersectObjects(stone, false)[0]; n++; if (h && h.distance < len - 0.02) blocked++;
    }
    return { n, blocked };
  }));

  // ---- into the headset, in front of the arch, and through it
  await page.evaluate(([x, z]) => { window.__MU.place(x, z, 0, 0); window.__fx.head = { x: 0, z: 0, yaw: 0 }; window.__fx.ctrl = { x: 0.2, y: 1.3, z: -0.3, yaw: 0, pitch: -0.5 }; }, [AX, AZ + 2.4]);
  await page.click("#mu-vr-btn", { force: true });
  await page.waitForFunction(() => window.__MU.xr().presenting && window.__MU.xrMove().controllers === 2 && !!window.__MU.xrRead(), null, { timeout: 60000 });
  await frames(5);
  await walkIn(); await chooseSite(page, "great-pyramid"); await inSite(); await frames(5);
  const handsByHead = () => page.evaluate(() => { const h = window.__fx.head; for (const [k, dx, y] of [["ctrl", 0.2, 1.3], ["lctrl", -0.2, 1.2]]) Object.assign(window.__fx[k], { x: h.x + dx, y, z: h.z - 0.3 }); });
  await handsByHead(); await frames(3);   // the hands by the head again (the walk in moved the head in the play space)
  const r0 = await R();
  check(!!r0 && r0.rayCount === 2 && r0.raysOn === 2 && !r0.open, `test setup: in the Vestibule in the headset, the site's reading plaque ready, one ray on each hand (${r0 ? r0.rayCount : "none"})`);

  console.log("1. the text is the flat card's own");
  {
    const res = await page.evaluate(() => {
      const norm = (s) => s.replace(/\s+/g, " ").trim();
      const out = [];
      for (const { id, relic } of window.__PG.infoIds()) {
        const html = window.__PG.card(id), rd = window.__PG.xrReading(id);
        // the card's words with its buttons, links and drawings taken out: the plaque's must be these, in order
        const box = document.createElement("div"); box.innerHTML = html;
        box.querySelectorAll("p, h1, h2, h3, h4, li, div, .mu-flag").forEach((e) => e.after(" "));
        box.querySelectorAll(".mu-actions, a, button, svg, .pg-diagram").forEach((e) => e.remove());
        const flat = norm(box.textContent);
        const blocks = rd.blocks;   // a relic copy's flags are in its inspector text too (fix 0b), so nothing is set aside
        const plaque = norm(blocks.map((x) => x.t).join(" "));
        const words = (s) => s.replace(/[·]/g, " ").split(" ").filter(Boolean);
        const fw = words(flat), pw = words(plaque);
        out.push({ id, relic, same: fw.join(" ") === pw.join(" "), fw: fw.length, pw: pw.length, diff: fw.findIndex((w, i) => w !== pw[i]), ctx: [fw.slice(0, 6).join(" "), pw.slice(0, 6).join(" ")], flags: rd.blocks.filter((x) => x.k === "flag").map((x) => x.t), note: rd.note || "", sources: /Sources:/.test(plaque) === /Sources:/.test(flat) });
      }
      return out;
    });
    const bad = res.filter((x) => !x.same);
    if (process.env.DEBUG) for (const x of bad.slice(0, 3)) console.log("    ", x.id, JSON.stringify(x.ctx));
    check(res.length >= 30 && !bad.length, `every info point's plaque text is its flat card's, word for word (${res.length} points${bad.length ? "; differ: " + bad.map((x) => `${x.id}@${x.diff}`).join(", ") : ""})`);
    const info = await page.evaluate(() => window.__PG.infoIds().map((i) => i.id));
    const rels = res.filter((x) => x.relic);
    const st = rels.find((x) => x.id === "v-statuette");
    check(rels.length >= 6 && st && st.flags.includes("Date debated") && st.flags.some((f) => /copy|rendition|model/i.test(f)), `a relic copy's honesty flags are on its plaque (v-statuette: ${st ? st.flags.join(" | ") : "?"})`);
    check(rels.every((x) => /rendition|stand-in|replica/i.test(x.note) && /flat screen/.test(x.note)), "every relic copy's plaque carries its rendition note and says it can be turned over on a flat screen");
    const dx = await page.evaluate(() => ["v-board", "nfc", "dixon"].map((id) => ({ id, note: (window.__PG.xrReading(id) || {}).note })));
    check(/drawing/.test(dx[0].note) && /show where it lies/i.test(dx[1].note) && /3 objects/.test(dx[2].note), `what only the flat card does is said: ${dx.map((x) => x.id + ": " + x.note).join(" / ")}`);
    check(info.length === res.length && res.every((x) => x.sources), "the sources line is kept wherever the card has one");
  }

  console.log("2. in the Vestibule: point, tap, read, page, close");
  {
    const sp = await standBy("v-board", 2.2);
    check(!!sp, `test setup: standing 2.2 m from the board (${sp ? sp.x.toFixed(2) + ", " + sp.z.toFixed(2) : "none"})`);
    await goStand(sp);
    // the hand lowered: no ray
    await page.evaluate(() => { window.__fx.ctrl.y = 0.6; window.__fx.lctrl.y = 0.6; }); await aimAt(sp.m); await frames(3);
    if (process.env.DEBUG) console.log("    errors so far:", errors.slice(0, 3).join(" | "));
    if (process.env.DEBUG) console.log("    ", JSON.stringify(await page.evaluate(() => ({ st: window.__PG.state(), r: window.__PG.xrRead(), c: window.__fx.ctrl, s: window.__fx.session.floor })), null, 0).slice(0, 1500));
    if (process.env.DEBUG) console.log("    low:", JSON.stringify(await R()).slice(0, 300));
    check((await R()).rays === 0 && (await R()).raysOn === 2, "both hands lowered below the waist: no ray shown");
    await page.evaluate(() => { window.__fx.ctrl.y = 1.3; window.__fx.lctrl.y = 1.2; }); await aimAt(sp.m); await frames(3);
    const h = await R();
    check(h.rays >= 1 && h.hover === "v-board", `hand raised and pointed: the ray finds the marker (${h.hover})`);
    await tap();
    const o = await R();
    check(o.open && o.id === "v-board" && o.title === "The Great Pyramid of Khufu", `a tap opens its reading (${o.title})`);
    check(o.fitted === true && o.scale === 1 && o.minDist >= 0.8 && o.dist >= 1.0, `it stands in the room at full size, ${o.dist} m away, nothing nearer the eyes than ${o.minDist} m`);
    check(o.bodyDeg >= 1.3 && o.titleDeg >= 1.8 && !o.overflow, `lettering: body ${o.bodyDeg}°, titles ${o.titleDeg}° (at full size and distance; no line runs over)`);
    const yawTo = await page.evaluate(() => { const s = window.__PG.state(), r = window.__PG.xrRead(); return Math.atan2(s.x - r.pos[0], s.z - r.pos[2]) - r.rot[1]; });
    check(Math.abs(Math.atan2(Math.sin(yawTo), Math.cos(yawTo))) < 0.02, "it faces the visitor");
    check(o.spot && o.y - 0.45 >= o.spot.floor && (o.spot.top == null || o.y + 0.45 <= o.spot.top), `between the floor and the stone over it (centre ${o.y} m; floor ${o.spot && o.spot.floor}, over it ${o.spot && o.spot.top})`);
    if (SHOTS) { const png = await page.evaluate(() => window.__PG.xrReadImage()); fs.writeFileSync(path.join(SHOTS, "pg-read-v-board.png"), Buffer.from(png.split(",")[1], "base64")); }
    // page through by taps on the plaque; a held trigger on it is a press, never a teleport
    const pages = o.pages; let seen = [o.lines.join(" ")];
    const tele0 = (await page.evaluate(() => window.__PG.state().xr.move)).teleports;
    await aimAt((await R()).pos); await frames(3);
    check((await R()).hoverPanel === true, "the ray rests on the plaque");
    await page.evaluate(() => window.__fx.press("selectstart")); await sleep(700); await frames(4);
    const mv = await page.evaluate(() => window.__PG.state().xr.move);
    check(!mv.aiming, "a trigger held on the plaque does not turn into a teleport arc");
    await page.evaluate(() => window.__fx.press("selectend")); await frames(3);
    let q = await R();
    if (pages > 1) { check(q.page === 1, `that press turns the page (page ${q.page + 1} of ${pages})`); seen.push(q.lines.join(" ")); }
    else check(!q.open, "that press closes the one-page reading");
    for (let i = 0; i < 12 && (await R()).open; i++) { await aimAt((await R()).pos); await tap(); q = await R(); if (q.open) seen.push(q.lines.join(" ")); }
    const all = seen.join(" ");
    check(!(await R()).open && (await page.evaluate(() => window.__PG.state().xr.move)).teleports === tele0, `paged to its end and closed by taps (${pages} pages), no teleport on the way`);
    check(/Sources:/.test(all) && /drawing/.test(all), "its sources and the note about its drawing were on its pages");
    // a tap at nothing closes it; B closes it
    await aimAt(sp.m); await tap(); check((await R()).open, "reopened by a tap on the marker");
    await page.evaluate(() => { window.__fx.ctrl.pitch = 1.2; }); await tap();
    check(!(await R()).open, "a tap at nothing closes it");
    await aimAt(sp.m); await tap();
    await page.evaluate(() => { window.__fx.source.gamepad = { axes: [0, 0, 0, 0], buttons: [0, 0, 0, 0, 0, { pressed: true, value: 1 }].map((x) => (typeof x === "object" ? x : { pressed: false, value: 0 })) }; }); await frames(3);
    await page.evaluate(() => { window.__fx.source.gamepad = { axes: [0, 0, 0, 0], buttons: [] }; }); await frames(2);
    check(!(await R()).open, "B closes it");
    // a relic copy's reading
    const sr = await standBy("v-statuette", 1.9);
    await goStand(sr); await aimAt(sr.m); await frames(3); await tap();
    const rr = await R();
    check(rr.open && rr.id === "v-statuette" && rr.title === "The ivory statuette of Khufu" && rr.lines.some((l) => /Date debated/.test(l)), `a relic copy's reading opens with its flags (${rr.title}; ${rr.lines.filter((l) => /◆/.test(l)).join(" ")})`);
    check(rr.fitted && rr.minDist >= 0.8, `it fits (${rr.scale}, ${rr.dist} m)`);
    await page.evaluate(() => { window.__fx.ctrl.pitch = 1.2; }); await tap();
  }

  console.log("3. every info point, wherever it is: the plaque fits in the stone");
  // for each info point: stand 1.6–6 m from its marker (nearest 2.2 m from the eyes first) on a walkable floor, where the eyes see it, point and tap; the
  // plaque must open fitted (between that spot's floor and the stone over it, nothing within 0.8 m of the eyes, scaled and
  // brought nearer by the same ratio) and our own rays from the eyes to 25 points over it must meet no stone
  const sweep = [];
  {
    const ids = (await page.evaluate(() => window.__PG.infoIds())).filter((i) => !process.env.ONLY || process.env.ONLY.split(",").includes(i.id));
    for (const ip of ids) {
      const cands = await page.evaluate(([p, ncand]) => {
        // a grid round the marker (passages are narrow: their walkable band can be a few decimetres wide), nearest 2.2 m first
        const out = [];
        for (let dx = -6; dx <= 6.01; dx += 0.2) for (let dz = -6; dz <= 6.01; dz += 0.2) {
          const d = Math.hypot(dx, dz); if (d < 1.6 || d > 6) continue;
          const x = p[0] + dx, z = p[2] + dz;
          for (const yy of [p[1] + 0.5, p[1] + 1.5, p[1] - 0.5]) { const f = window.__PG.floorAt(x, z, yy); if (f != null && p[1] - f > -0.3 && p[1] - f < 8 && !out.some((o) => Math.abs(o.f - f) < 0.05 && Math.hypot(o.x - x, o.z - z) < 0.5)) out.push({ x, z, f, d, yaw: Math.atan2(-(p[0] - x), -(p[2] - z)) }); }
        }
        out.sort((a, b) => Math.abs(Math.hypot(a.d, p[1] - a.f - 1.6) - 2.2) - Math.abs(Math.hypot(b.d, p[1] - b.f - 1.6) - 2.2));   // nearest 2.2 m from the eyes first
        return out.slice(0, ncand);
      }, [ip.pos, +process.env.NCAND || 48]);
      let done = null; const miss = { portal: 0, marker: 0, eyes: 0, hand: 0, n: cands.length };
      for (const c of cands) {
        // no portals: standing in one would move the visitor
        const portal = await page.evaluate(([c]) => window.__PG.inPortal(c.x, c.z, c.f), [c]);
        if (portal) { miss.portal++; continue; }
        await page.evaluate(([c]) => window.__PG.xrPlace(c.x, c.z, c.yaw, c.f), [c]);
        await page.waitForFunction(([s]) => window.__PG.state().built.includes(s), [ip.section], { timeout: 90000 }).catch(() => {});
        await frames(4);
        const m = await page.evaluate(([id]) => window.__PG.marker(id), [ip.id]);
        if (!m) { miss.marker++; continue; }
        const r = await page.evaluate(([m]) => window.__PG.xrPickDbg(window.__PG.eyes(), m), [m]);
        const seen = r.hits.length && r.hits[0][0] === ip.id && !(r.walls.length && r.walls[0][1] < r.hits[0][1] - 0.25);
        if (!seen) {
          // what the eyes' line met first: the stone's name and how far short of the marker (kept for the report)
          if (r.hits.length && r.hits[0][0] === ip.id && r.walls.length) { const k = r.walls[0][0], by = +(r.hits[0][1] - r.walls[0][1]).toFixed(2); (miss.stone = miss.stone || {})[k] = Math.min(by, (miss.stone[k] != null ? miss.stone[k] : 1e9)); }
          if (process.env.DEBUG) console.log("     eyes miss", ip.id, JSON.stringify({ c: [+c.x.toFixed(2), +c.z.toFixed(2), +c.f.toFixed(2)], m: m.map((v) => +v.toFixed(2)), r }));
          miss.eyes++; continue;
        }
        await handsByHead(); await aimAt(m); await frames(3);
        const hv = (await R()).hover;
        if (hv !== ip.id) { miss.hand++; continue; }   // the hand's line to it crosses stone the eyes' does not: try another spot
        await tap();
        const o = await R();
        const look = await plaqueClear();
        const st = await page.evaluate(() => window.__PG.state());
        done = { id: ip.id, region: st.region, eye: +(st.y - st.foot).toFixed(2), open: o.open && o.id === ip.id, fitted: o.fitted, scale: o.scale, dist: o.dist, ratio: +(o.dist / o.scale).toFixed(2), minDist: o.minDist, why: o.why, tries: process.env.DEBUG && !o.fitted ? o.tries : undefined, tilt: o.tilt, inStone: o.spot ? o.y - 0.45 * o.scale >= o.spot.floor + 0.02 && (o.spot.top == null || o.y + 0.45 * o.scale <= o.spot.top - 0.02) : false, blocked: look.blocked };
        if (SHOTS && ["desc", "asc", "hp", "kc", "gg", "leaf", "v-board"].includes(ip.id)) {
          const png = await page.evaluate(() => window.__PG.xrReadImage()); fs.writeFileSync(path.join(SHOTS, `pg-read-${ip.id}.png`), Buffer.from(png.split(",")[1], "base64"));
          await handsByHead(); await page.evaluate(() => { window.__fx.ctrl.y = 0.6; window.__fx.lctrl.y = 0.6; }); await frames(6);   // hands down: the view as the visitor reads
          await page.screenshot({ path: path.join(SHOTS, `pg-view-${ip.id}.png`) });
        }
        await page.evaluate(() => { window.__fx.ctrl.pitch = 1.2; }); await tap();
        break;
      }
      sweep.push(done || { id: ip.id, none: true, miss });
      if (process.env.DEBUG) console.log("    ", JSON.stringify(done || { id: ip.id, none: true, miss }));
    }
    const got = sweep.filter((x) => !x.none), bad = got.filter((x) => !(x.open && x.fitted && x.inStone && x.blocked === 0 && x.minDist >= 0.8 && [1.4, 1.1, 0.9].includes(x.ratio)));
    // a point not reached says why: from every spot tried, the eyes' line to its marker met stone first (which stone, and
    // the least it fell short by), i.e. the marker sits in or behind stone there; or the hand's line, or no floor near it
    const why = (x) => { const m = x.miss, st = m.stone ? Object.entries(m.stone).map(([k, by]) => `${k} ≥${by} m short`).join(", ") : null;
      return `${x.id}: ${m.n} spots tried; eyes' line blocked ${m.eyes}${st ? " (first met " + st + ")" : ""}, hand's ${m.hand}, in a portal ${m.portal}`; };
    const none = sweep.filter((x) => x.none);
    check(got.length === sweep.length, `reached and opened by pointing: ${got.length} of ${sweep.length} info points${none.length ? " (not reached — " + none.map(why).join("; ") + ")" : ""}`);
    check(!bad.length, `every one fits in the stone at its spot, in clear sight, nothing within 0.8 m, lettering at its angle${bad.length ? " — not: " + bad.map((x) => `${x.id} (open ${x.open}, fitted ${x.fitted}, in ${x.inStone}, blocked ${x.blocked}, ${x.minDist} m, ratio ${x.ratio})`).join("; ") : ""}`);
    const low = got.filter((x) => x.eye < 1.3);
    check(low.length >= 4 && low.some((x) => x.scale < 1), `in the low passages too (${low.map((x) => `${x.id} ${x.region} ×${x.scale} at ${x.dist} m, tilt ${x.tilt}°`).join("; ")})`);
    console.log(`       scales: ${[1, 0.85, 0.7, 0.6].map((s) => `×${s} ${got.filter((x) => x.scale === s).length}`).join(", ")}`);
  }

  console.log("4. a portal closes it; back in the museum; a second visit frees what the first made");
  {
    const V = await page.evaluate(() => import("./pilgrimage/sites/great-pyramid/site.js?v=1").then((m) => ({ x: m.default.V0.x, z: m.default.V0.z })));
    const exitBack = async () => {
      await page.evaluate(([x, z]) => window.__PG.xrPlace(x, z, Math.PI, 0), [V.x, V.z + 3.6]);
      await frames(30); await sleep(800);
      // a reading open as the visitor walks out (the sign over the exit)
      const mb = await page.evaluate(() => window.__PG.marker("v-back"));
      if (mb) { await aimAt(mb); await frames(3); await tap(); }
      const was = (await R()).open;
      for (let k = 0; k < 30; k++) { await page.evaluate(() => { window.__fx.head.z -= 0.1; }); await page.waitForTimeout(50); if (await page.evaluate(() => { const s = window.__PG.state(); return window.__MU.away() === null || !s.xr || s.xr.move.fade > 0; })) break; }
      const shut = await page.evaluate(() => { const r = window.__PG.xrRead(); return r ? !r.open : true; });
      await page.waitForFunction(() => window.__MU.away() === null && window.__MU.xrMove().fade === 0, null, { timeout: 20000 }).catch(() => {});
      await frames(8);
      return { was, shut };
    };
    const e1 = await exitBack();
    check(e1.was && e1.shut, `a reading open at the exit portal closes as the visitor goes through (open ${e1.was}, closed ${e1.shut})`);
    const m1 = await page.evaluate(() => ({ s: window.__MU.state(), r: window.__MU.xrRead(), pg: window.__PG.xrRead(), x: window.__MU.xr() }));
    check(m1.x.presenting && m1.pg === null, "back in the museum, still in VR; the site's reading plaque is gone");
    await handsByHead(); await page.evaluate(() => { window.__fx.ctrl.pitch = 0; }); await frames(4);
    check((await page.evaluate(() => window.__MU.xrRead())).rays >= 1, "the museum's own reading rays answer again");
    const G1 = await page.evaluate(() => window.__MU.state());
    // a second visit, a reading opened and paged, and back
    // placed straight away, the head left where it is in the rig: resetting it to the rig's middle first drew 3 frames from
    // metres behind the visitor, uploading parts of the Rotunda for the first time, so the count below grew (+13 geometries,
    // +5 textures, on the base as well): the check's own stray view, as VR-STATUS 000f found in xr-site-check.js (#302)
    await page.evaluate(([x, z]) => window.__MU.xrPlace(x, z, 0), [AX, AZ + 2.4]); await frames(5);
    const st2 = await page.evaluate(() => ({ s: window.__MU.state(), h: window.__fx.head }));
    check(Math.hypot(st2.s.x - AX, st2.s.z - (AZ + 2.4)) < 0.05 && Math.abs(st2.h.yaw) < 1e-9, `second visit: placed in front of the arch, facing it (${st2.s.x.toFixed(2)}, ${st2.s.z.toFixed(2)}, head yaw ${st2.h.yaw})`);
    await walkIn(); await chooseSite(page, "great-pyramid"); await inSite(); await frames(5);
    await handsByHead(); await frames(3);
    const sp = await standBy("v-board", 2.2); await goStand(sp); await aimAt(sp.m); await frames(3); await tap();
    check((await R()).open, "second visit: a reading opens");
    const e2 = await exitBack();
    void e2;
    await handsByHead(); await page.evaluate(() => { window.__fx.ctrl.pitch = 0; }); await frames(6);
    const G2 = await page.evaluate(() => window.__MU.state());
    check(G2.geometries <= G1.geometries && G2.textures <= G1.textures, `a visit with readings frees them: geometries ${G1.geometries} → ${G2.geometries}, textures ${G1.textures} → ${G2.textures}`);
  }
  check(errors.length === 0, `0 script errors${errors.length ? " — " + errors.slice(0, 4).join(" | ") : ""}`);
  await b.close(); srv.close();
  console.log(failed ? `${failed} FAILED` : "all passed");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
