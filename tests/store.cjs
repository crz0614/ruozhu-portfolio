const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
for(const width of [1440,768,390,320]){
const p=await b.newPage({viewport:{width,height:900},deviceScaleFactor:width>500?.5:1,hasTouch:width<500});p.setDefaultTimeout(3500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto((process.argv[2]||pathToFileURL(process.cwd()+'/index.html').href)+'?lang=zh-Hans',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(800);
const check=async()=>{
  assert.equal(await p.locator('#store-grid article').count(),8);
  assert.equal(await p.locator('#store-grid .order').count(),1);
  assert.equal(await p.locator('#store-grid .order').getAttribute('href'),'https://ruozhu.gumroad.com/l/qznqoo');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
};
await check();
await p.click('.steppers button:last-child');
await p.click('.hero-cta a');
for(let href of await p.locator('.store-links a,.more-list a').evaluateAll(a=>a.map(x=>x.href)))if(href.startsWith('file:'))assert(fs.existsSync(new URL(href)),href);
await p.click('.shot');assert(await p.isVisible('dialog'));await p.keyboard.press('Escape');
await p.click('[data-filter-shop="buy"]');assert.equal(await p.locator('#store-grid article').count(),1);
await p.click('[data-filter-shop="portfolio"]');assert.equal(await p.locator('#store-grid article').count(),2);
await p.click('[data-filter-shop="editorial"]');assert.equal(await p.locator('#store-grid article').count(),1);
await p.click('[data-filter-shop="interactive"]');assert.equal(await p.locator('#store-grid article').count(),1);
await p.click('[data-filter-shop="commerce"]');assert.equal(await p.locator('#store-grid article').count(),4);
await p.click('[data-filter-shop="all"]');
for(const q of ['Gallery','Atelier','Knot','Monolith','MARGINALIA','ProxyGrid']){
  await p.fill('#store-search',q);
  assert.equal(await p.locator('#store-grid article').count(),1,'search failed for '+q);
}
await p.fill('#store-search','');
for(const lang of ['ja','es','ko','zh-Hant','en','zh-Hans']){await p.evaluate(l=>PortfolioI18n.setLang(l),lang);await check()}
assert.deepEqual(errors,[]);console.log(width,'OK');await p.close()
}}finally{await b.close()}})()
