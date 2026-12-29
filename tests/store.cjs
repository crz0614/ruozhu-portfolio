const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),fs=require('node:fs');

const sales={
 'monolith-folio':{url:'https://ruozhu.gumroad.com/l/udbqai',prices:['$39','$79']},
 gallery:{url:'https://ruozhu.gumroad.com/l/xapobg',prices:['$39','$79']},
 editorial:{url:'https://ruozhu.gumroad.com/l/uwqgr',prices:['$34','$69']},
 playground:{url:'https://ruozhu.gumroad.com/l/ofrge',prices:['$29','$59']}
};
const inquiry=['velour-theme','fulfillgrid','stowgrid'];
const stale=/Ref\.|reference price|licensing pending|Assets verified|Asset check|参考价|參考價|参考価格|참고가|待核素材|素材確認中|소재 확인 대기|Precio ref\.|Verificando activos/i;

(async()=>{const b=await chromium.launch({channel:'chrome'});try{
for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640]]){
const p=await b.newPage({viewport:{width,height},deviceScaleFactor:width>500?.5:1,hasTouch:width<500});p.setDefaultTimeout(5000);
const errors=[];
p.on('pageerror',e=>{errors.push('pageerror: '+e.message);console.log(e.message)});
p.on('console',m=>{if(m.type()==='error'){errors.push('console: '+m.text());console.log(m.text())}});
const response=await p.goto((process.argv[2]||pathToFileURL(process.cwd()+'/index.html').href)+'?lang=zh-Hans',{waitUntil:'domcontentloaded'});
if(response)assert.equal(response.status(),200);
await p.waitForTimeout(800);
const check=async(count=7)=>{
  assert.equal(await p.locator('#templates .wrap #store-grid').count(),1);
  assert.equal(await p.locator('#proxygrid-template,#item-proxygrid').count(),0);
  assert(!/proxygrid|qznqoo/i.test(await p.content()),'withdrawn product remains on homepage');
  assert.equal(await p.locator('#store-grid article').count(),count);
  assert.equal(await p.locator('#store-grid .order').count(),4);
  for(const [id,item] of Object.entries(sales)){
    const card=p.locator('#store-grid #item-'+id);
    assert.equal(await card.getAttribute('data-store-status'),'sale',id);
    const link=card.locator('a.order');
    assert.equal(await link.getAttribute('href'),item.url,id);
    assert.equal(await link.getAttribute('target'),'_blank',id);
    const price=await card.locator('.store-price').innerText();
    const button=await link.innerText();
    for(const value of item.prices)assert(price.includes(value),id+' price '+price);
    assert(button.includes(item.prices[0]),id+' button '+button);
    assert(!stale.test(await card.innerText()),id+' stale wording: '+await card.innerText());
    await link.click({trial:true});
  }
  if(count===7)for(const id of inquiry){
    const card=p.locator('#store-grid #item-'+id);
    assert.equal(await card.getAttribute('data-store-status'),'soon',id);
    assert.equal(await card.locator('.order').count(),0,id);
    assert((await card.locator('.store-links a').last().getAttribute('href')).startsWith('mailto:'),id);
  }
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
};
await check();
await p.click('.steppers button:last-child');
await p.click('.hero-cta a');
for(let href of await p.locator('.store-links a,.more-list a').evaluateAll(a=>a.map(x=>x.href)))if(href.startsWith('file:'))assert(fs.existsSync(new URL(href)),href);
await p.click('.shot');assert(await p.isVisible('dialog'));await p.keyboard.press('Escape');
await p.click('[data-filter-shop="buy"]');await check(4);
await p.click('[data-filter-shop="portfolio"]');assert.equal(await p.locator('#store-grid article').count(),2);
await p.click('[data-filter-shop="editorial"]');assert.equal(await p.locator('#store-grid article').count(),1);
await p.click('[data-filter-shop="interactive"]');assert.equal(await p.locator('#store-grid article').count(),1);
await p.click('[data-filter-shop="commerce"]');assert.equal(await p.locator('#store-grid article').count(),3);
await p.click('[data-filter-shop="all"]');
for(const q of ['Gallery','Atelier','Knot','Monolith','MARGINALIA']){
  await p.fill('#store-search',q);
  assert.equal(await p.locator('#store-grid article').count(),1,'search failed for '+q);
}
await p.fill('#store-search','ProxyGrid');
assert.equal(await p.locator('#store-grid article').count(),0,'withdrawn product found in search');
assert.equal(await p.locator('#store-grid .store-empty').count(),1);
await p.fill('#store-search','');
for(const lang of ['en','ja','zh-Hant','zh-Hans','ko','es']){
 await p.evaluate(l=>PortfolioI18n.setLang(l),lang);
 await p.waitForFunction(l=>document.documentElement.lang===l,lang);
 await check();
 await p.click('[data-filter-shop="buy"]');await check(4);
 await p.click('[data-filter-shop="all"]');
 for(let i=0;i<7;i++){
   const current=await p.locator('#featured > div').innerText();
   const index=Number(current.trim().split('/')[0])-1;
   const id=['monolith-folio','gallery','editorial','playground','velour-theme','fulfillgrid','stowgrid'][index];
   const action=p.locator('#feature-action');
   if(sales[id]){
     assert.equal(await action.getAttribute('href'),sales[id].url);
     const text=await action.innerText();
     assert(text.includes(sales[id].prices[0]),id+' featured '+text);
     assert(!text.includes('ProxyGrid'),id+' featured '+text);
   }else assert((await action.getAttribute('href')).startsWith('mailto:'),id);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'featured horizontal overflow '+lang+' '+id);
   await p.click('.steppers button:last-child');
 }
 const result=await p.evaluate(async()=>{
   const imgs=[...document.images];
   await Promise.all(imgs.map(async img=>{
     img.loading='eager';
     if(!img.complete)await new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true});setTimeout(resolve,5000)});
   }));
   return {broken:imgs.filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),text:document.body.textContent,overflow:document.documentElement.scrollWidth-innerWidth};
 });
 assert.deepEqual(result.broken,[],'broken images');
 assert(result.overflow<=0,'horizontal overflow');
 assert(result.text.includes('PROJECT INFO')&&result.text.includes('Vesper Chen'));
 assert(!stale.test(result.text),'stale wording in '+lang);
 console.log(width+'x'+height,lang,'OK: all=7, for sale=4, purchase links=4, broken images=0, overflow=0');
}
assert.deepEqual(errors,[]);console.log(width,'OK; console/page errors=0');await p.close()
}}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
