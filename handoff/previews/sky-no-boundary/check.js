const { chromium } = require('playwright');
const [root, out, port] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: false, hasTouch: false });
  const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(`http://127.0.0.1:${port}/museum.html`, { waitUntil: 'load' });
  await p.waitForFunction(() => window.__MU && window.__MU.sky && window.__MU.sky() && window.__MU.sky().loaded, null, { timeout: 90000 });
  const zones = await p.evaluate(() => window.__MU.zones());
  const z = '@rotunda'; const en = p.getByRole('button', { name: /enter the museum/i }); if (await en.count()) { await en.first().click(); await p.waitForTimeout(1500); }
  await p.evaluate((z) => window.__MU.teleport(z), z);
  await p.waitForTimeout(3000);
  await p.evaluate(() => { const s = window.__MU.state(); window.__MU.place(s.x, s.z - 3, s.yaw, 0.9); });
  await p.waitForTimeout(2500);
  let hit = null, pt = null;
  const pts=[]; for (let y=0.1;y<=0.8;y+=0.1) for (let x=-0.6;x<=0.6;x+=0.2) pts.push([+x.toFixed(2),+y.toFixed(2)]); for (const [cx, cy] of pts) { const r = await p.evaluate(([x,y]) => window.__MU.skyAt(x,y), [cx,cy]); if (r && r.what === 'cons') { hit = r; pt = [(cx+1)/2*390, (1-cy)/2*844]; break; } }
  if (pt) { await p.mouse.move(pt[0], pt[1]); await p.waitForTimeout(2000); await p.screenshot({ path: out.replace('.png','-hover.png') }); await p.mouse.click(pt[0], pt[1]); await p.waitForTimeout(2500); }
  const card = await p.evaluate(() => { const w = document.getElementById('mu-card-wrap'); return w && !w.hidden ? w.innerText.slice(0, 900) : null; });
  await p.screenshot({ path: out });
  console.log(JSON.stringify({ zone: z, hit, pt, card, errs, state: await p.evaluate(() => { const s = window.__MU.state(); return { where: s.where, calls: s.calls, tris: s.tris }; }) }, null, 1));
  await b.close();
})().catch(e => { console.error('ERR', e); process.exit(1); });
