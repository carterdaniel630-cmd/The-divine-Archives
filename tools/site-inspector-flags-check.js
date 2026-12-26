// usage: node tools/site-inspector-flags-check.js [docs]   (needs Playwright; headless; BASE=<other docs tree> adds a negative control)
// Checks VR fix 0b: on a Pilgrimage site's own page (flat screen, the Great Pyramid), opening a relic copy shows the museum's
// inspector with the copy's honesty flags in its panel, every flag of the site's data, in order, under the heading, drawn as
// flags (a bordered tag, not plain text). Desktop 1280x720 and phone 390x844; no script errors.
// With BASE (a docs tree without the fix): the same check must fail there, so a pass here is not a check that cannot fail.
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = process.argv[2] || "docs", BASE = process.env.BASE || null, PORT = +process.env.PORT || 8823;
const types = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
const serve = (root, port) => http.createServer((q, s) => { let p = decodeURIComponent(q.url.split("?")[0].split("#")[0]); if (p.endsWith("/")) p += "index.html"; const f = path.join(root, p);
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); s.end(d); }); }).listen(port);
let failed = 0;
const check = (ok, msg) => { console.log((ok ? "  ok   " : "  FAIL ") + msg); if (!ok) failed++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run(browser, base, label, ctxOpts, shot) {
  const ctx = await browser.newContext(ctxOpts), page = await ctx.newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(String(e.message || e)));
  page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|fonts\.(googleapis|gstatic)/.test(m.text())) errs.push(m.text()); });
  await page.addInitScript(() => { try { localStorage.setItem("pg-seen-great-pyramid", "1"); localStorage.setItem("pg-rm", "1"); } catch (e) { /* */ } });
  await page.goto(base + "/pilgrimage/great-pyramid.html", { waitUntil: "load" });
  await page.waitForFunction(() => window.__PG && window.__PG.state && window.__PG.state().built.length > 0, null, { timeout: 120000 });
  const relics = await page.evaluate(() => window.__PG.infoIds().filter((i) => i.relic).map((i) => i.id));
  const out = [];
  for (const id of relics) {
    await page.evaluate((i) => window.__PG.open(i), id);
    await page.waitForFunction(() => { const el = document.querySelector(".mu-insp"); return el && !el.hidden && el.querySelector(".mu-insp-body h2"); }, null, { timeout: 30000 }).catch(() => {});
    await sleep(300);
    const r = await page.evaluate((i) => {
      const body = document.querySelector(".mu-insp-body"), h = body && body.querySelector("h2");
      const fl = body ? [...body.querySelectorAll(".mu-flag")] : [];
      const shown = fl.map((f) => { const cs = getComputedStyle(f), b = f.getBoundingClientRect(); return { t: f.textContent, border: cs.borderTopStyle, bw: parseFloat(cs.borderTopWidth), disp: cs.display, vis: b.width > 0 && b.height > 0, afterH: !!(h && (h.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING)) }; });
      return { shown, title: h ? h.textContent : null };
    }, id);
    out.push({ id, ...r });
    if (shot && id === "v-statuette") await page.screenshot({ path: shot });
    await page.keyboard.press("Escape"); await sleep(300);
    await page.evaluate(() => { const b = document.querySelector('.mu-insp [data-i="close"]'); const el = document.querySelector(".mu-insp"); if (el && !el.hidden && b) b.click(); });
    await sleep(200);
  }
  await ctx.close();
  return { relics, out, errs };
}

(async () => {
  const srv = serve(ROOT, PORT), bsrv = BASE ? serve(BASE, PORT + 1) : null;
  const browser = await chromium.launch();
  // the site's data: each relic copy's flags, read from the module itself (not from the engine under test)
  const data = await (async () => {
    const ctx = await browser.newContext(), page = await ctx.newPage();
    await page.goto(`http://localhost:${PORT}/pilgrimage/great-pyramid.html`, { waitUntil: "domcontentloaded" });
    const d = await page.evaluate(async () => { const m = await import("./sites/great-pyramid/site.js?v=1"); return m.default.info.filter((i) => i.relic).map((i) => ({ id: i.id, flags: (i.flags || []).map((f) => f.t) })); });
    await ctx.close(); return d;
  })();
  const flagsOf = Object.fromEntries(data.map((d) => [d.id, d.flags]));
  const withFlags = data.filter((d) => d.flags.length);
  check(withFlags.length >= 2 && (flagsOf["v-statuette"] || []).includes("Date debated"), `test setup: relic copies with honesty flags in the site's data (${withFlags.map((d) => d.id + ": " + d.flags.join(" | ")).join("; ")})`);
  const judge = (res, label, expectPass) => {
    let good = 0;
    for (const d of withFlags) {
      const r = res.out.find((x) => x.id === d.id);
      const ok = !!r && r.title && r.shown.map((s) => s.t).join("|") === d.flags.join("|") && r.shown.every((s) => s.vis && s.afterH && s.border === "solid" && s.bw >= 1 && s.disp === "inline-block");
      if (ok) good++;
      if (expectPass) check(ok, `${label}: ${d.id}'s inspector shows its flags as flags, in order, under its heading (${r ? r.shown.map((s) => `${s.t} [${s.border} ${s.disp}]`).join(" | ") || "none" : "not opened"})`);
    }
    return good;
  };
  for (const [label, opts] of [["desktop 1280x720", { viewport: { width: 1280, height: 720 } }], ["phone 390x844", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }]]) {
    console.log(`site page, ${label}`);
    const shot = process.env.SHOT ? process.env.SHOT.replace(/\.png$/, "") + "-" + label.split(" ")[0] + ".png" : null;
    const res = await run(browser, `http://localhost:${PORT}`, label, opts, shot);
    check(res.relics.length === data.length, `every relic copy opened (${res.relics.length})`);
    judge(res, label, true);
    const nf = data.filter((d) => !d.flags.length).map((d) => res.out.find((x) => x.id === d.id));
    check(nf.every((r) => r && r.title && r.shown.length === 0), "a relic copy with no flags shows none");
    check(!res.errs.length, `no script errors (${res.errs.slice(0, 3).join(" | ")})`);
  }
  if (bsrv) {
    console.log("negative control: BASE (without the fix)");
    const res = await run(browser, `http://localhost:${PORT + 1}`, "base", { viewport: { width: 1280, height: 720 } });
    const good = judge(res, "base", false);
    check(good < withFlags.length, `the check fails on BASE (${good} of ${withFlags.length} pass there)`);
  }
  await browser.close(); srv.close(); if (bsrv) bsrv.close();
  console.log(failed ? `${failed} FAILED` : "all ok");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
