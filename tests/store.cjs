const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),fs=require('node:fs');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
for(const width of [1440,390,320]){
const p=await b.newPage({viewport:{width,height:900},deviceScaleFactor:width>500?.5:1,hasTouch:width<500});p.setDefaultTimeout(3500);
const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)});
await p.goto((process.argv[2]||pathToFileURL(process.cwd()+'/index.html').href)+'?lang=zh-Hans',{waitUntil:'domcontentloaded'});
await p.waitForTimeout(1100);let shot=n=>p.screenshot({path:'/tmp/vc'+width+n+'.jpg'});await shot('home');
const check=async()=>{assert.equal(await p.locator('#store-grid article').count(),7);assert.equal(await p.locator('#store-grid .order').count(),1);assert.equal(await p.locator('#store-grid .order').getAttribute('href'),'https://ruozhu.gumroad.com/l/qznqoo');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))};await check();
await p.click('.steppers button:last-child');await p.click('.hero-cta a');await p.waitForTimeout(1100);await shot('shop');
for(let href of await p.locator('.store-links a,.more-list a').evaluateAll(a=>a.map(x=>x.href)))if(href.startsWith('file:'))assert(fs.existsSync(new URL(href)),href);
await p.click('.shot');assert(await p.isVisible('dialog'));await p.keyboard.press('Escape');
await p.click('[data-filter-shop="7"]');assert.equal(await p.locator('#store-grid article').count(),1);
await p.click('[data-filter-shop="6"]');await p.fill('#store-search','Knot');assert.equal(await p.locator('#store-grid article').count(),1);await p.fill('#store-search','');
for(const lang of ['ja','es','ko','zh-Hant','en','zh-Hans']){await p.evaluate(l=>PortfolioI18n.setLang(l),lang);await check()}
assert.deepEqual(errors,[]);console.log(width,'OK');await p.close()
}}finally{await b.close()}})()
