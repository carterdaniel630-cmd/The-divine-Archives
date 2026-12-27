// usage: node tools/inspector-links-check.js [docs]   (needs Playwright; headless; BASE=<other docs tree> adds a negative control)
// Checks VR fix 0e (inspector links): in the relic inspector, the row of links under the text ("Open the Vault entry",
// "The evidence, honestly") is drawn as separate buttons, as on the room card, not as plain text run together.
//  - a Pilgrimage site's own page (the Great Pyramid): every relic copy that opens in the inspector with links;
//  - the museum (ch02): every Vault case that opens in the inspector (its card's links).
// Each link: inline-block (or a flex row's item), padded, a filled or bordered button; neighbours on one row are apart. The walkthrough's own
// buttons (.mu-ritual) keep their spacing. Desktop 1280x720 and phone 390x844; no script errors.
// With BASE (a docs tree without the fix): the same check must fail there, so a pass here is not a check that cannot fail.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", BASE = process.env.BASE || null, PORT = +process.env.PORT || 8827;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".glb": "model/gltf-binary", ".bin": "application/octet-stream" };
const serve = (root, port) => http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(root, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(port);
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// the inspector's link rows, measured in the page
const measure = () => {
  const el = document.querySelector(".mu-insp"); if (!el || el.hidden) return null;
  const body = el.querySelector(".mu-insp-body"), h = body && body.querySelector("h2");
  const rows = body ? [...body.querySelectorAll(".mu-actions")].filter((r) => r.querySelector("a")) : [];
  return { title: h ? h.textContent : null, ritual: !!el.closest(".mu-ritual") || el.classList.contains("mu-ritual"), rows: rows.map((r) => {
    const links = [...r.querySelectorAll("a, button")].map((a) => { const cs = getComputedStyle(a), b = a.getBoundingClientRect();
      return { t: a.textContent, disp: cs.display, pl: parseFloat(cs.paddingLeft), bg: cs.backgroundColor, border: cs.borderTopStyle, x0: b.left, x1: b.right, y: Math.round(b.top), h: b.height }; });
    return { disp: getComputedStyle(r).display, links };
  }) };
};
// (a flex row reports its inline-block children as "block": that is the room card's own row too)
const buttonish = (l, row) => (l.disp === "inline-block" || (row.disp === "flex" && l.disp === "block")) && l.pl >= 8 && (l.border === "solid" || !/rgba\(0, 0, 0, 0\)|transparent/.test(l.bg));
const apart = (links) => links.every((a, i) => i === 0 || a.y !== links[i - 1].y || a.x0 - links[i - 1].x1 >= 4);
const good = (m) => !!m && !!m.title && m.rows.length > 0 && m.rows.every((r) => r.links.length >= 1 && r.links.every((l) => buttonish(l, r)) && apart(r.links));
const say = (m) => m ? m.rows.map((r) => `${r.disp}: ` + r.links.map((l) => `${l.t} [${l.disp} pad ${l.pl}]`).join(" + ")).join(" / ") : "not opened";

async function newPage(browser, ctxOpts, seen) {
  const ctx = await browser.newContext(ctxOpts), page = await ctx.newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(String(e.message || e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errs.push(m.text()); });
  await page.addInitScript((s) => { try { for (const k of s) localStorage.setItem(k, "1"); } catch (e) { /* */ } }, seen);
  return { ctx, page, errs };
}
const closeInsp = async (page) => {
  await page.keyboard.press("Escape"); await sleep(250);
  await page.evaluate(() => { const b = document.querySelector('.mu-insp [data-i="close"]'), el = document.querySelector(".mu-insp"); if (el && !el.hidden && b) b.click(); });
  await sleep(200);
};

async function sitePage(browser, base, ctxOpts, shot) {
  const { ctx, page, errs } = await newPage(browser, ctxOpts, ["pg-seen-great-pyramid", "pg-rm"]);
  await page.goto(base + "/pilgrimage/great-pyramid.html", { waitUntil: "load" });
  await page.waitForFunction(() => window.__PG && window.__PG.state && window.__PG.state().built.length > 0, null, { timeout: 120000 });
  const relics = await page.evaluate(() => window.__PG.infoIds().filter((i) => i.relic).map((i) => i.id));
  const out = [];
  for (const id of relics) {
    await page.evaluate((i) => window.__PG.open(i), id);
    await page.waitForFunction(() => { const el = document.querySelector(".mu-insp"); return el && !el.hidden && el.querySelector(".mu-insp-body h2"); }, null, { timeout: 30000 }).catch(() => {});
    await sleep(300);
    const m = await page.evaluate(measure);
    if (m && m.rows.length) {
      out.push({ id, m });
      if (shot && out.length === 1) { await page.evaluate(() => { const r = document.querySelector(".mu-insp-body .mu-actions"); if (r) r.scrollIntoView({ block: "center" }); }); await sleep(200); await page.screenshot({ path: shot }); }
    }
    await closeInsp(page);
  }
  await ctx.close();
  return { opened: relics.length, out, errs };
}

async function museum(browser, base, ctxOpts, shot) {
  const { ctx, page, errs } = await newPage(browser, ctxOpts, ["mu-seen", "mu-intro"]);
  await page.goto(base + "/museum.html#ch02", { waitUntil: "load" });
  await page.waitForFunction(() => window.__MU && window.__MU.state && window.__MU.state().exhibits > 0, null, { timeout: 120000 });
  await page.evaluate(() => { const b = document.querySelector("#mu-start, [data-start], .mu-start"); if (b && b.offsetParent) b.click(); });
  await page.evaluate(() => window.__MU.teleport("ch02")); await sleep(1500);
  const list = await page.evaluate(() => window.__MU.exhibits().map((e, i) => ({ i, id: e.id, type: e.type, room: e.room })).filter((e) => e.type === "vault"));
  const out = [];
  for (const e of list) {
    await page.evaluate((i) => window.__MU.open(i), e.i);
    await sleep(500);
    const m = await page.evaluate(measure);
    if (m && m.rows.length) {
      out.push({ id: e.id, m });
      if (shot && out.length === 1) { await page.evaluate(() => { const r = document.querySelector(".mu-insp-body .mu-actions"); if (r) r.scrollIntoView({ block: "center" }); }); await sleep(200); await page.screenshot({ path: shot }); }
    }
    await closeInsp(page);
    await page.evaluate(() => { const x = document.querySelector("#mu-card .mu-x, #mu-card-x"); if (x && x.offsetParent) x.click(); });
  }
  await ctx.close();
  return { opened: list.length, out, errs };
}

const VIEWS = [["desktop", { viewport: { width: 1280, height: 720 } }], ["phone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }]];
(async () => {
  const srv = serve(ROOT, PORT), bsrv = BASE ? serve(BASE, PORT + 1) : null;
  const browser = await chromium.launch();
  const shot = (w, v) => process.env.SHOT ? `${process.env.SHOT}-${w}-${v}.png` : null;
  for (const [v, opts] of VIEWS) {
    console.log(`Great Pyramid site page, ${v}`);
    const s = await sitePage(browser, `http://localhost:${PORT}`, opts, shot("site", v));
    check(s.out.length >= 1, `test setup: relic copies with links in the inspector (${s.out.map((o) => o.id).join(", ")} of ${s.opened} opened)`);
    for (const o of s.out) check(!o.m.ritual && good(o.m), `${o.id}: links are separate buttons (${say(o.m)})`);
    check(!s.errs.length, `no script errors (${s.errs.slice(0, 3).join(" | ")})`);
    console.log(`museum ch02, ${v}`);
    const m = await museum(browser, `http://localhost:${PORT}`, opts, shot("museum", v));
    check(m.out.length >= 1, `test setup: Vault cases that open in the inspector with links (${m.out.map((o) => o.id).join(", ")} of ${m.opened} Vault cases)`);
    for (const o of m.out) check(good(o.m), `${o.id}: links are separate buttons (${say(o.m)})`);
    check(!m.errs.length, `no script errors (${m.errs.slice(0, 3).join(" | ")})`);
  }
  if (bsrv) {
    console.log("negative control: BASE (without the fix), desktop");
    const s = await sitePage(browser, `http://localhost:${PORT + 1}`, VIEWS[0][1], shot("site", "base"));
    const m = await museum(browser, `http://localhost:${PORT + 1}`, VIEWS[0][1], shot("museum", "base"));
    const all = s.out.concat(m.out), ok = all.filter((o) => good(o.m)).length;
    check(all.length >= 2 && ok === 0, `the check fails on BASE (${ok} of ${all.length} inspectors pass there)`);
  }
  await browser.close(); srv.close(); if (bsrv) bsrv.close();
  console.log(failed ? `${failed} FAILED` : "all ok");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
