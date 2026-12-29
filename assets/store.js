(() => {
  const $ = s => document.querySelector(s);
  const page = 'https://crz0614.github.io/';
  const github = 'https://github.com/crz0614/';
  const local = location.protocol === 'file:';
  const checkout = $('#proxygrid-template .src').href;
  const mail = $('.talk').href.split('?')[0];
  const products = [
    ['monolith-folio','Monolith Folio',0],
    ['editorial','MARGINALIA',1,'../Editorial/editorial-issue-template/index.html'],
    ['playground','Knot & Block',2,'../Playground/playground-toy-table-template/index.html'],
    ['velour-theme','Velour',3],
    ['fulfillgrid','FulfillGrid',4],
    ['stowgrid','StowGrid',5],
    ['proxygrid','ProxyGrid',6,null,checkout]
  ].map(([id,name,type,path,buy])=>({id,name,type,buy,cover:'assets/shop/'+id+'.jpg',
    demo:path ? (local ? path : '') : page+id+'-demo/'}));
  const copy = {
    en:'Web templates|& custom builds.|Explore live demos, compare designs and buy a license or ask about a custom build.|Browse templates|Buy ProxyGrid · $99+|Template shop|All|For sale|Coming soon|Preview|Ask about release|Buy from $99|View screenshot|More work|Web tools|Case studies|Code & releases|Previous|Next|Photography portfolio|Independent magazine|Interactive product table|Shopify storefront|Fulfillment operations|Self storage|Proxy storefront & admin|Standard $99 · Agency $149|Search work|No matches|Source|Close',
    'zh-Hans':'网站模板|与定制开发|先体验动效，再挑选设计。可直接购买已上架的模板，也可以联系我定制。|浏览模板|购买 ProxyGrid · $99 起|模板商店|全部|可购买|未上架|在线体验|咨询上架时间|购买 · $99 起|查看大图|更多作品|实用工具|项目演示|源码与发行版|上一个|下一个|个人作品集 · 电影画册|独立文化杂志|互动选物桌|Shopify 精品店|物流履约系统|自助仓储系统|代理服务商城与后台|标准授权 $99 · 扩展授权 $149|搜索作品|未找到匹配的作品|源码|关闭',
    'zh-Hant':'網站範本|與客製開發|先體驗動效，再挑選設計。可直接購買已上架的範本，或聯絡我客製。|瀏覽範本|購買 ProxyGrid · $99 起|範本商店|全部|可購買|未上架|線上體驗|詢問上架時間|購買 · $99 起|查看大圖|更多作品|實用工具|專案展示|原始碼與發行版|上一個|下一個|個人作品集 · 電影畫冊|獨立文化雜誌|互動選物桌|Shopify 精品店|物流履約系統|自助倉儲系統|代理服務商城與後台|標準授權 $99 · 擴展授權 $149|搜尋作品|沒有符合的作品|原始碼|關閉',
    ja:'Webテンプレート|と受託開発|デモを試して、ライセンスの購入や制作の相談ができます。|一覧を見る|ProxyGrid を購入 · $99〜|テンプレート|すべて|販売中|未発売|デモ|発売日を問い合わせる|購入 · $99〜|画像を見る|その他の作品|ツール|事例|コード・リリース|前へ|次へ|写真ポートフォリオ|文化雑誌|商品セレクター|Shopify ストア|物流管理|貸倉庫管理|プロキシ販売・管理|標準 $99 · 拡張 $149|作品を検索|該当なし|ソース|閉じる',
    ko:'웹 템플릿|맞춤 개발|데모를 체험하고 라이선스를 구매하거나 맞춤 개발을 문의하세요.|템플릿 보기|ProxyGrid 구매 · $99부터|템플릿 스토어|전체|판매 중|출시 전|미리보기|출시 문의|구매 · $99부터|이미지 보기|다른 작업|도구|프로젝트 데모|코드 및 릴리스|이전|다음|사진 포트폴리오|문화 잡지|제품 선택 테이블|Shopify 스토어|물류 관리|창고 관리|프록시 판매 및 관리|일반 $99 · 확장 $149|작업 검색|결과 없음|소스|닫기',
    es:'Plantillas web|y desarrollo a medida|Prueba las demos, elige una licencia o solicita un proyecto a medida.|Ver plantillas|Comprar ProxyGrid · desde $99|Tienda de plantillas|Todo|En venta|Próximamente|Ver demo|Consultar lanzamiento|Desde $99|Ver imagen|Más proyectos|Herramientas|Demos|Código y versiones|Anterior|Siguiente|Portfolio fotográfico|Revista cultural|Mesa interactiva|Tienda Shopify|Gestión logística|Almacenamiento|Tienda de proxies y panel|Estándar $99 · Agencia $149|Buscar proyectos|Sin resultados|Código|Cerrar'
  };
  const groups=[
    ['Payout Reconciler','Proxy Error Explainer','SOCKS5 DNS Witness','HookDiff','ProxyEnv Matrix','Scope Lock'],
    ['AI Quote Portal','AI Support Desk','Booking Checkout','Client Portal','Commerce Ops','Contract Reviewer','Failpack Demo','Lead CRM Desk','MarketLoop'],
    ['wt-slot','failpack','agentfence','marketplace-payment-loop','ai-freelance-workbench','distributed-job-runner','multilingual-support-copilot','admin-detail-export','proxy-manager-releases']
  ];
  const url=(g,name)=>{
    let slug=name.toLowerCase().replaceAll(' ','-');
    if(g===2)return github+slug;
    if(g===0 && slug!=='scope-lock')return page+slug+'/';
    return page+'ruozhu-portfolio/'+slug+'/';
  };
  const hero=$('.hero-grid');
  const tools=document.createElement('div');
  $('.archive').before(tools);
  const shop=document.createElement('div');
  $('#proxygrid-template').before(shop);
  const gallery=document.createElement('dialog');
  document.body.append(gallery);
  gallery.className='store-zoom';
  gallery.onclick=()=>gallery.close();
  let t,active=0,filter=6;
  function demo(p){
    if (!p.demo) return '<button class="zoom-link" data-zoom="'+p.id+'">'+t[12]+' ↗</button>';
    return '<a target="_blank" rel="noopener" href="'+p.demo+'">'+(p.demo.startsWith('..')?['Preview','プレビュー','預覽','预览','미리보기','Vista previa'][PortfolioI18n.languages.indexOf(PortfolioI18n.lang)]:t[9])+' ↗</a>';
  }
  function link(p){
    return p.buy ? '<a class="order" href="'+p.buy+'">'+t[11]+' ↗</a>' :
      '<a href="'+mail+'?subject='+encodeURIComponent(p.name+' — '+t[10])+'">'+t[10]+' ↗</a>';
  }
  function feature(n){
    active=(n+products.length)%products.length;
    const p=products[active];
    const action=$('#feature-action');
    action.href=p.buy||mail+'?subject='+encodeURIComponent(p.name+' — '+t[10]);
    action.textContent=(p.buy?t[4]:t[10]+' · '+p.name)+' ↗';
    const box=$('#featured');
    box.innerHTML='<a class="feature-shot" href="'+(p.demo||'#item-'+p.id)+'" '+(p.demo?'target="_blank" rel="noopener"':'')+'><img alt="'+p.name+'" src="'+p.cover+'"></a><div><span>0'+(active+1)+' / 0'+products.length+'</span>　'+p.name+' · '+t[19+p.type]+'</div>';
    if (!p.demo) box.querySelector('a').onclick=()=>browse(6);
  }
  function list(){
    const q=$('#store-search').value.toLowerCase().trim();
    const items=products.filter(p=>(filter===6||Boolean(p.buy)===(filter===7))&&
      (p.name+' '+t[19+p.type]+' '+p.id).toLowerCase().includes(q));
    $('#store-grid').innerHTML=items.map(p=>`
      <article id="item-${p.id}">
        <button class="shot" data-zoom="${p.id}" aria-label="${t[12]} · ${p.name}"><img loading="lazy" src="${p.cover}" alt="${p.name}"><span>⤢</span></button>
        <div class="store-line"><h3>${p.name}</h3><small>${p.buy?t[7]:t[8]}</small></div>
        <p>${t[19+p.type]}${p.buy?' · '+t[26]:''}</p>
        <div class="store-links">${demo(p)}${link(p)}</div>
      </article>`).join('')||'<p>'+t[28]+'</p>';
    shop.querySelectorAll('[data-filter-shop]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filterShop===filter));
  }
  function browse(mode){
    filter=mode;
    $('#store-search').value='';
    list();
  }
  function render(){
    t=(copy[document.documentElement.lang]||copy.en).split('|');
    const brief=$('.site-head .talk');
    hero.innerHTML=`<div><p class="eyebrow">Vesper Chen</p><h1>${t[0]}<span class="accent">${t[1]}</span></h1><p class="lead">${t[2]}</p>
      <div class="hero-cta"><a class="btn btn-lime" href="#templates">${t[3]} ↓</a><a class="btn btn-ghost-dark" id="feature-action" href="#templates"></a></div>
      <p class="hero-note"><a href="${brief.href}">${brief.textContent} ↗</a>　<a href="scope-lock/index.html">Scope Lock ↗</a></p></div>
      <div class="showreel"><div id="featured" aria-live="polite"></div><div class="steppers"><button aria-label="${t[17]}">←</button><button aria-label="${t[18]}">→</button></div></div>`;
    feature(active);
    hero.querySelector('a[href="#templates"]').onclick=()=>browse(6);
    hero.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>feature(active+(i?1:-1)));
    let start;
    const reel=$('#featured');
    reel.ontouchstart=e=>start=e.touches[0].clientX;
    reel.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60)feature(active+(dx<0?1:-1))};
    $('#templates-title').textContent=t[5];
    const sub=$('#templates .sec-sub');
    sub.replaceChildren();
    const buy=document.createElement('a');
    buy.href=checkout;
    buy.className='buy-direct';
    buy.textContent=t[4]+' ↗';
    sub.append(buy);
    shop.innerHTML=`<div class="shop-bar"><div>${[6,7,8].map(n=>'<button data-filter-shop="'+n+'">'+t[n]+'</button>').join('')}</div><input type="search" id="store-search" aria-label="${t[27]}" placeholder="${t[27]}"></div><div id="store-grid" aria-live="polite"></div>`;
    $('#store-search').oninput=list;
    list();
    tools.innerHTML='<h3 class="more-title">'+t[13]+'</h3>'+groups.map((group,g)=>'<details class="more-list" '+(g===0?'open':'')+'><summary>'+t[14+g]+'　'+group.length+'</summary><div>'+group.map(n=>'<a href="'+url(g,n)+'" target="_blank" rel="noopener">'+n+' ↗</a>').join('')+'</div></details>').join('');
  }
  shop.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.filterShop){browse(+b.dataset.filterShop);return}
    const p=products.find(p=>p.id===b.dataset.zoom);
    gallery.innerHTML='<button>'+t[30]+' ×</button><img alt="'+p.name+'" src="'+p.cover+'">';
    gallery.showModal();
  };
  document.querySelectorAll('a[href="#templates"]').forEach(a=>a.addEventListener('click',()=>browse(6)));
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
