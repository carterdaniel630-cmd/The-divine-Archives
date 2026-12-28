const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+path.resolve('docs/chapters/ch43.html'));await p.waitForTimeout(800);
const n=await p.locator('text=Michel Graulich').count();
const el=p.locator('p:has-text("80,400")').first();await el.scrollIntoViewIfNeeded();
await el.screenshot({path:'handoff/previews/ch43-both-sides/para-phone.png'});
const imp=await p.locator('text=physically impossible').count();
console.log(JSON.stringify({graulich:n,physicallyImpossible:imp,errs}));await b.close();})();
