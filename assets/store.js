(() => {
  const $ = s => document.querySelector(s);
  const page = 'https://crz0614.github.io/';
  const github = 'https://github.com/crz0614/';
  const checkout = $('#proxygrid-template .src').href;
  const mail = $('.talk').href.split('?')[0];

  const products = [
    {
      id: 'monolith-folio',
      name: 'Monolith Folio',
      ver: 'v2.4.1',
      cat: 'portfolio',
      style: 'monolith',
      price: 'ref39',
      status: 'ref',
      cover: 'assets/shop/monolith-folio.jpg',
      demo: page + 'monolith-folio-demo/',
      buy: null,
      keywords: 'monolith folio lookbook cinematic portfolio 2.4.1'
    },
    {
      id: 'gallery',
      name: 'ATELIER WING · Gallery',
      ver: 'v1.1',
      cat: 'portfolio',
      style: 'gallery',
      price: 'p39',
      status: 'ready',
      cover: 'assets/shop/gallery.jpg',
      demo: '',
      buy: null,
      keywords: 'gallery atelier wing exhibition spatial wall portfolio 1.1'
    },
    {
      id: 'editorial',
      name: 'MARGINALIA',
      ver: 'rev',
      cat: 'editorial',
      style: 'editorial',
      price: 'ref34',
      status: 'ref',
      cover: 'assets/shop/editorial.jpg',
      demo: '',
      buy: null,
      keywords: 'marginalia editorial magazine publishing print issue'
    },
    {
      id: 'playground',
      name: 'Knot & Block',
      ver: 'v1.1.2',
      cat: 'interactive',
      style: 'playground',
      price: 'p29',
      status: 'ready',
      cover: 'assets/shop/playground.jpg',
      demo: '',
      buy: null,
      keywords: 'knot block playground toy table physics interactive product showcase 1.1.2'
    },
    {
      id: 'velour-theme',
      name: 'Velour',
      ver: 'v2.0',
      cat: 'commerce',
      style: 'velour',
      price: 'ask',
      status: 'soon',
      cover: 'assets/shop/velour-theme.jpg',
      demo: page + 'velour-theme-demo/',
      buy: null,
      keywords: 'velour shopify theme ecommerce storefront'
    },
    {
      id: 'fulfillgrid',
      name: 'FulfillGrid',
      ver: '',
      cat: 'commerce',
      style: 'fulfill',
      price: 'ask',
      status: 'soon',
      cover: 'assets/shop/fulfillgrid.jpg',
      demo: page + 'fulfillgrid-demo/',
      buy: null,
      keywords: 'fulfillgrid 3pl fulfillment logistics operations'
    },
    {
      id: 'stowgrid',
      name: 'StowGrid',
      ver: '',
      cat: 'commerce',
      style: 'stow',
      price: 'ask',
      status: 'soon',
      cover: 'assets/shop/stowgrid.jpg',
      demo: page + 'stowgrid-demo/',
      buy: null,
      keywords: 'stowgrid self storage operations suite'
    },
    {
      id: 'proxygrid',
      name: 'ProxyGrid',
      ver: '',
      cat: 'commerce',
      style: 'proxy',
      price: 'proxy',
      status: 'sale',
      cover: 'assets/shop/proxygrid.jpg',
      demo: page + 'proxygrid-demo/',
      buy: checkout,
      keywords: 'proxygrid proxy storefront reseller admin gumroad nextjs'
    }
  ];

  const copy = {
    en: {
      h1a: 'Web templates',
      h1b: '& custom builds.',
      lead: 'Explore live demos, compare styles, license ready-made templates, or inquire about custom builds.',
      browse: 'Browse templates',
      buyHero: 'Buy ProxyGrid · $99+',
      shopTitle: 'Template shop',
      filters: {
        all: 'All (8)',
        buy: 'For sale',
        portfolio: 'Personal Portfolio',
        editorial: 'Editorial & Publishing',
        interactive: 'Interactive Showcase',
        commerce: 'Commerce & Ops'
      },
      cats: {
        portfolio: 'Personal Portfolio',
        editorial: 'Editorial & Publishing',
        interactive: 'Interactive Product Showcase',
        commerce: 'Commerce & Ops'
      },
      styles: {
        monolith: 'Cinematic lookbook style',
        gallery: 'Spatial exhibition wall style',
        editorial: 'Experimental magazine issue',
        playground: 'Physics workbench selector',
        velour: 'Shopify OS 2.0 storefront',
        fulfill: '3PL fulfillment operations',
        stow: 'Self-storage booking suite',
        proxy: 'Proxy storefront & reseller admin'
      },
      prices: {
        ref39: 'Ref. $39 Personal (1 site) · $79 Studio (client/commercial)',
        p39: '$39 Personal (1 site) · $79 Studio (client/commercial)',
        ref34: 'Ref. $34 Personal (1 site) · $69 Studio (client/commercial)',
        p29: '$29 Personal (1 site) · $59 Studio (client/commercial)',
        proxy: 'Standard $99 (1 site) · Extended $149 (multi-site/client)',
        ask: 'Pricing on inquiry · Direct license available on release'
      },
      statuses: {
        sale: 'For sale',
        ready: 'Assets verified · Inquire',
        ref: 'Ref. price · Asset check',
        soon: 'Coming soon'
      },
      ctas: {
        sale: 'Buy from $99',
        ready: 'Request license',
        ref: 'Ref. price · Inquire',
        soon: 'Ask about release'
      },
      rev: 'Revised',
      preview: 'Live demo',
      shot: 'View cover',
      more: 'More work',
      groups: ['Web tools', 'Case studies', 'Code & releases'],
      prev: 'Previous',
      next: 'Next',
      search: 'Search templates by name, style or category',
      empty: 'No matching templates found.',
      close: 'Close'
    },
    'zh-Hans': {
      h1a: '网站模板',
      h1b: '与定制开发',
      lead: '按风格挑选整站模板，透明展示价格与授权范围；已上架款可直接购买，其余支持询价或定制。',
      browse: '浏览模板',
      buyHero: '购买 ProxyGrid · $99 起',
      shopTitle: '模板商店',
      filters: {
        all: '全部 (8)',
        buy: '可直接购买',
        portfolio: '个人作品集',
        editorial: '编辑出版',
        interactive: '互动产品展示',
        commerce: '电商与行业套件'
      },
      cats: {
        portfolio: '个人作品集',
        editorial: '编辑出版',
        interactive: '互动产品展示',
        commerce: '电商与行业套件'
      },
      styles: {
        monolith: '电影画册风',
        gallery: '空间展墙风',
        editorial: '实验杂志期刊',
        playground: '物理互动选物桌',
        velour: 'Shopify 精品独立站',
        fulfill: '3PL 物流履约套件',
        stow: '自助仓储预约套件',
        proxy: '代理服务商城与分销后台'
      },
      prices: {
        ref39: '参考价 $39 个人单站 · $79 工作室/客户商用',
        p39: '$39 个人单站 · $79 工作室/客户商用',
        ref34: '参考价 $34 个人单站 · $69 工作室/客户商用',
        p29: '$29 个人单站 · $59 工作室/客户商用',
        proxy: '标准授权 $99（单站）· 扩展授权 $149（多站/客户商用）',
        ask: '授权价格询价确认 · 上架前开放预约'
      },
      statuses: {
        sale: '可直接购买',
        ready: '原创已核 · 预约询价',
        ref: '参考价 · 待核素材',
        soon: '未上架'
      },
      ctas: {
        sale: '立即购买 · $99 起',
        ready: '询价 / 预约购买',
        ref: '参考价询价',
        soon: '咨询上架时间'
      },
      rev: '修正版',
      preview: '在线演示',
      shot: '查看封面',
      more: '更多作品',
      groups: ['实用工具', '项目演示', '源码与发行版'],
      prev: '上一个',
      next: '下一个',
      search: '搜索模板名称、风格或分类',
      empty: '未找到匹配的模板',
      close: '关闭'
    },
    'zh-Hant': {
      h1a: '網站範本',
      h1b: '與客製開發',
      lead: '依風格挑選整站範本，清楚標示售價與授權範圍；已上架款可直接購買，其餘支援詢價或客製。',
      browse: '瀏覽範本',
      buyHero: '購買 ProxyGrid · $99 起',
      shopTitle: '範本商店',
      filters: {
        all: '全部 (8)',
        buy: '可直接購買',
        portfolio: '個人作品集',
        editorial: '編輯出版',
        interactive: '互動產品展示',
        commerce: '電商與行業套件'
      },
      cats: {
        portfolio: '個人作品集',
        editorial: '編輯出版',
        interactive: '互動產品展示',
        commerce: '電商與行業套件'
      },
      styles: {
        monolith: '電影畫冊風',
        gallery: '空間展牆風',
        editorial: '實驗雜誌期刊',
        playground: '物理互動選物桌',
        velour: 'Shopify 精品獨立站',
        fulfill: '3PL 物流履約套件',
        stow: '自助倉儲預約套件',
        proxy: '代理服務商城與分銷後台'
      },
      prices: {
        ref39: '參考價 $39 個人單站 · $79 工作室/客戶商用',
        p39: '$39 個人單站 · $79 工作室/客戶商用',
        ref34: '參考價 $34 個人單站 · $69 工作室/客戶商用',
        p29: '$29 個人單站 · $59 工作室/客戶商用',
        proxy: '標準授權 $99（單站）· 擴展授權 $149（多站/客戶商用）',
        ask: '授權價格詢價確認 · 上架前開放預約'
      },
      statuses: {
        sale: '可直接購買',
        ready: '原創已核 · 預約詢價',
        ref: '參考價 · 待核素材',
        soon: '未上架'
      },
      ctas: {
        sale: '立即購買 · $99 起',
        ready: '詢價 / 預約購買',
        ref: '參考價詢價',
        soon: '詢問上架時間'
      },
      rev: '修正版',
      preview: '線上演示',
      shot: '查看封面',
      more: '更多作品',
      groups: ['實用工具', '專案展示', '原始碼與發行版'],
      prev: '上一個',
      next: '下一個',
      search: '搜尋範本名稱、風格或分類',
      empty: '沒有符合的範本',
      close: '關閉'
    },
    ja: {
      h1a: 'Webテンプレート',
      h1b: 'と受託開発',
      lead: 'スタイル別に選べるWebテンプレート。価格とライセンス範囲を明示し、公開中商品はすぐ購入できます。',
      browse: 'テンプレートを見る',
      buyHero: 'ProxyGrid を購入 · $99〜',
      shopTitle: 'テンプレートストア',
      filters: {
        all: 'すべて (8)',
        buy: '販売中',
        portfolio: '個人ポートフォリオ',
        editorial: '編集・出版',
        interactive: 'インタラクティブ展示',
        commerce: 'EC・業務スイート'
      },
      cats: {
        portfolio: '個人ポートフォリオ',
        editorial: '編集・出版',
        interactive: 'インタラクティブ展示',
        commerce: 'EC・業務スイート'
      },
      styles: {
        monolith: 'シネマティック画集スタイル',
        gallery: '空間ギャラリー展壁スタイル',
        editorial: '実験的カルチャー誌レイアウト',
        playground: '物理ワークベンチ選物テーブル',
        velour: 'Shopify OS 2.0 ストア',
        fulfill: '3PL 物流オペレーション',
        stow: 'トランクルーム予約管理',
        proxy: 'プロキシ販売・管理スイート'
      },
      prices: {
        ref39: '参考価格 $39 個人(1サイト) · $79 スタジオ(商用/受託)',
        p39: '$39 個人(1サイト) · $79 スタジオ(商用/受託)',
        ref34: '参考価格 $34 個人(1サイト) · $69 スタジオ(商用/受託)',
        p29: '$29 個人(1サイト) · $59 スタジオ(商用/受託)',
        proxy: '標準 $99 (1サイト) · 拡張 $149 (複数サイト/受託)',
        ask: '価格はお問い合わせ · リリース予約受付中'
      },
      statuses: {
        sale: '販売中',
        ready: '独自素材確認済 · 要問合せ',
        ref: '参考価格 · 素材確認中',
        soon: '公開準備中'
      },
      ctas: {
        sale: '購入 · $99〜',
        ready: '購入・ライセンス相談',
        ref: '参考価格で問い合わせ',
        soon: '発売日を問い合わせる'
      },
      rev: '改訂版',
      preview: 'デモ',
      shot: 'カバーを見る',
      more: 'その他の作品',
      groups: ['ツール', '事例デモ', 'コード・リリース'],
      prev: '前へ',
      next: '次へ',
      search: '名前・スタイル・カテゴリで検索',
      empty: '該当するテンプレートがありません',
      close: '閉じる'
    },
    ko: {
      h1a: '웹 템플릿',
      h1b: '맞춤 개발',
      lead: '스타일별 웹사이트 템플릿과 명확한 라이선스 범위를 확인하고, 출시 상품은 바로 구매하거나 문의하세요.',
      browse: '템플릿 보기',
      buyHero: 'ProxyGrid 구매 · $99부터',
      shopTitle: '템플릿 스토어',
      filters: {
        all: '전체 (8)',
        buy: '판매 중',
        portfolio: '개인 포트폴리오',
        editorial: '편집·출판',
        interactive: '인터랙티브 제품 전시',
        commerce: '커머스·운영 스위트'
      },
      cats: {
        portfolio: '개인 포트폴리오',
        editorial: '편집·출판',
        interactive: '인터랙티브 제품 전시',
        commerce: '커머스·운영 스위트'
      },
      styles: {
        monolith: '시네마틱 룩북 스타일',
        gallery: '공간 전시 벽면 스타일',
        editorial: '실험적 매거진 이슈',
        playground: '물리 인터랙티브 워크벤치',
        velour: 'Shopify OS 2.0 스토어',
        fulfill: '3PL 물류 풀필먼트',
        stow: '셀프 스토리지 예약',
        proxy: '프록시 스토어 및 리셀러 관리'
      },
      prices: {
        ref39: '참고가 $39 개인(1사이트) · $79 스튜디오(클라이언트/상업)',
        p39: '$39 개인(1사이트) · $79 스튜디오(클라이언트/상업)',
        ref34: '참고가 $34 개인(1사이트) · $69 스튜디오(클라이언트/상업)',
        p29: '$29 개인(1사이트) · $59 스튜디오(클라이언트/상업)',
        proxy: '일반 $99 (1사이트) · 확장 $149 (다중 사이트/상업)',
        ask: '가격 별도 문의 · 출시 전 예약 가능'
      },
      statuses: {
        sale: '판매 중',
        ready: '원본 소재 확인 · 구매 문의',
        ref: '참고가 · 소재 확인 대기',
        soon: '출시 예정'
      },
      ctas: {
        sale: '구매 · $99부터',
        ready: '라이선스 문의',
        ref: '참고가 문의',
        soon: '출시 문의'
      },
      rev: '수정판',
      preview: '라이브 데모',
      shot: '커버 보기',
      more: '다른 작업',
      groups: ['웹 도구', '프로젝트 데모', '코드 및 릴리스'],
      prev: '이전',
      next: '다음',
      search: '템플릿 이름, 스타일, 분류 검색',
      empty: '일치하는 템플릿이 없습니다',
      close: '닫기'
    },
    es: {
      h1a: 'Plantillas web',
      h1b: 'y desarrollo a medida',
      lead: 'Explora estilos, precios claros y alcance de licencia. Compra las disponibles o consulta por las próximas.',
      browse: 'Ver plantillas',
      buyHero: 'Comprar ProxyGrid · desde $99',
      shopTitle: 'Tienda de plantillas',
      filters: {
        all: 'Todo (8)',
        buy: 'En venta',
        portfolio: 'Portfolio personal',
        editorial: 'Editorial y publicación',
        interactive: 'Exhibición interactiva',
        commerce: 'Comercio y operaciones'
      },
      cats: {
        portfolio: 'Portfolio personal',
        editorial: 'Editorial y publicación',
        interactive: 'Exhibición interactiva',
        commerce: 'Comercio y operaciones'
      },
      styles: {
        monolith: 'Estilo lookbook cinematográfico',
        gallery: 'Estilo muro de exhibición espacial',
        editorial: 'Revista editorial experimental',
        playground: 'Mesa interactiva con física 2D',
        velour: 'Tienda Shopify OS 2.0',
        fulfill: 'Operaciones logísticas 3PL',
        stow: 'Suite de autoalmacenamiento',
        proxy: 'Tienda de proxies y panel revendedor'
      },
      prices: {
        ref39: 'Ref. $39 Personal (1 sitio) · $79 Estudio (clientes/comercial)',
        p39: '$39 Personal (1 sitio) · $79 Estudio (clientes/comercial)',
        ref34: 'Ref. $34 Personal (1 sitio) · $69 Estudio (clientes/comercial)',
        p29: '$29 Personal (1 sitio) · $59 Estudio (clientes/comercial)',
        proxy: 'Estándar $99 (1 sitio) · Extendida $149 (multisitio/clientes)',
        ask: 'Precio bajo consulta · Reserva disponible'
      },
      statuses: {
        sale: 'En venta',
        ready: 'Activos verificados · Consultar',
        ref: 'Precio ref. · Verificando activos',
        soon: 'Próximamente'
      },
      ctas: {
        sale: 'Comprar desde $99',
        ready: 'Solicitar licencia',
        ref: 'Consultar precio ref.',
        soon: 'Consultar lanzamiento'
      },
      rev: 'Revisada',
      preview: 'Ver demo',
      shot: 'Ver portada',
      more: 'Más proyectos',
      groups: ['Herramientas', 'Demos', 'Código y versiones'],
      prev: 'Anterior',
      next: 'Siguiente',
      search: 'Buscar por nombre, estilo o categoría',
      empty: 'No se encontraron plantillas',
      close: 'Cerrar'
    }
  };

  const filterKeys = ['all', 'buy', 'portfolio', 'editorial', 'interactive', 'commerce'];

  const groups = [
    ['Payout Reconciler', 'Proxy Error Explainer', 'SOCKS5 DNS Witness', 'HookDiff', 'ProxyEnv Matrix', 'Scope Lock'],
    ['AI Quote Portal', 'AI Support Desk', 'Booking Checkout', 'Client Portal', 'Commerce Ops', 'Contract Reviewer', 'Failpack Demo', 'Lead CRM Desk', 'MarketLoop'],
    ['wt-slot', 'failpack', 'agentfence', 'marketplace-payment-loop', 'ai-freelance-workbench', 'distributed-job-runner', 'multilingual-support-copilot', 'admin-detail-export', 'proxy-manager-releases']
  ];

  const url = (g, name) => {
    const slug = name.toLowerCase().replaceAll(' ', '-');
    if (g === 2) return github + slug;
    if (g === 0 && slug !== 'scope-lock') return page + slug + '/';
    return page + 'ruozhu-portfolio/' + slug + '/';
  };

  const hero = $('.hero-grid');
  const tools = document.createElement('div');
  $('.archive').before(tools);
  const shop = document.createElement('div');
  $('#proxygrid-template').before(shop);
  const gallery = document.createElement('dialog');
  document.body.append(gallery);
  gallery.className = 'store-zoom';
  gallery.onclick = () => gallery.close();

  let t = copy.en;
  let active = 0;
  let filter = 'all';

  function displayName(p) {
    if (!p.ver) return p.name;
    return p.ver === 'rev' ? p.name + ' · ' + t.rev : p.name + ' ' + p.ver;
  }

  function demo(p) {
    if (!p.demo) return '<button class="zoom-link" data-zoom="' + p.id + '">' + t.shot + ' ↗</button>';
    return '<a target="_blank" rel="noopener" href="' + p.demo + '">' + t.preview + ' ↗</a>';
  }

  function cta(p) {
    const label = t.ctas[p.status];
    if (p.buy) return '<a class="order" target="_blank" rel="noopener" href="' + p.buy + '">' + label + ' ↗</a>';
    const subj = displayName(p) + ' — ' + label;
    return '<a href="' + mail + '?subject=' + encodeURIComponent(subj) + '">' + label + ' ↗</a>';
  }

  function feature(n) {
    active = (n + products.length) % products.length;
    const p = products[active];
    const action = $('#feature-action');
    const ctaText = t.ctas[p.status];
    action.href = p.buy || (mail + '?subject=' + encodeURIComponent(displayName(p) + ' — ' + ctaText));
    if (p.buy) {
      action.setAttribute('target', '_blank');
      action.setAttribute('rel', 'noopener');
    } else {
      action.removeAttribute('target');
      action.removeAttribute('rel');
    }
    action.textContent = (p.buy ? t.buyHero : ctaText + ' · ' + p.name) + ' ↗';
    const box = $('#featured');
    const idx = String(active + 1).padStart(2, '0');
    const tot = String(products.length).padStart(2, '0');
    box.innerHTML =
      '<a class="feature-shot" href="' + (p.demo || '#item-' + p.id) + '" ' + (p.demo ? 'target="_blank" rel="noopener"' : '') + '>' +
      '<img alt="' + displayName(p) + '" src="' + p.cover + '"></a>' +
      '<div><span>' + idx + ' / ' + tot + '</span>　' + displayName(p) + ' · ' + t.cats[p.cat] + '</div>';
    if (!p.demo) box.querySelector('a').onclick = () => browse('all');
  }

  function list() {
    const input = $('#store-search');
    const q = (input ? input.value : '').toLowerCase().trim();
    const items = products.filter(p => {
      const catMatch =
        filter === 'all' ||
        (filter === 'buy' ? Boolean(p.buy) : p.cat === filter);
      if (!catMatch) return false;
      if (!q) return true;
      const hay = [
        p.id,
        p.name,
        displayName(p),
        p.keywords,
        t.cats[p.cat],
        t.styles[p.style],
        t.prices[p.price],
        t.statuses[p.status]
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    $('#store-grid').innerHTML =
      items.map(p => `
        <article id="item-${p.id}" data-store-cat="${p.cat}" data-store-status="${p.status}">
          <button class="shot" data-zoom="${p.id}" aria-label="${t.shot} · ${displayName(p)}">
            <img loading="lazy" src="${p.cover}" alt="${displayName(p)}"><span>⤢</span>
          </button>
          <div class="store-line">
            <h3>${displayName(p)}</h3>
            <small class="status-pill status-${p.status}">${t.statuses[p.status]}</small>
          </div>
          <p class="store-meta">${t.cats[p.cat]} · ${t.styles[p.style]}</p>
          <p class="store-price">${t.prices[p.price]}</p>
          <div class="store-links">${demo(p)}${cta(p)}</div>
        </article>`).join('') || '<p class="store-empty">' + t.empty + '</p>';

    shop.querySelectorAll('[data-filter-shop]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.filterShop === filter))
    );
  }

  function browse(mode) {
    filter = mode;
    const input = $('#store-search');
    if (input) input.value = '';
    list();
  }

  function render() {
    t = copy[document.documentElement.lang] || copy.en;
    const brief = $('.site-head .talk');
    hero.innerHTML =
      '<div><p class="eyebrow">Vesper Chen</p><h1>' + t.h1a + '<span class="accent">' + t.h1b + '</span></h1>' +
      '<p class="lead">' + t.lead + '</p>' +
      '<div class="hero-cta"><a class="btn btn-lime" href="#templates">' + t.browse + ' ↓</a>' +
      '<a class="btn btn-ghost-dark" id="feature-action" href="#templates"></a></div>' +
      '<p class="hero-note"><a href="' + brief.href + '">' + brief.textContent + ' ↗</a>　<a href="scope-lock/index.html">Scope Lock ↗</a></p></div>' +
      '<div class="showreel"><div id="featured" aria-live="polite"></div>' +
      '<div class="steppers"><button aria-label="' + t.prev + '">←</button><button aria-label="' + t.next + '">→</button></div></div>';
    feature(active);
    hero.querySelector('a[href="#templates"]').onclick = () => browse('all');
    hero.querySelectorAll('.steppers button').forEach((b, i) => (b.onclick = () => feature(active + (i ? 1 : -1))));

    let start;
    const reel = $('#featured');
    reel.ontouchstart = e => (start = e.touches[0].clientX);
    reel.ontouchend = e => {
      const dx = e.changedTouches[0].clientX - start;
      if (Math.abs(dx) > 60) feature(active + (dx < 0 ? 1 : -1));
    };

    $('#templates-title').textContent = t.shopTitle;
    const sub = $('#templates .sec-sub');
    sub.replaceChildren();
    const buy = document.createElement('a');
    buy.href = checkout;
    buy.target = '_blank';
    buy.rel = 'noopener';
    buy.className = 'buy-direct';
    buy.textContent = t.buyHero + ' ↗';
    sub.append(buy);

    const prevQuery = ($('#store-search') && $('#store-search').value) || '';
    shop.innerHTML =
      '<div class="shop-bar"><div class="shop-filters" role="group" aria-label="' + t.shopTitle + '">' +
      filterKeys.map(k => '<button type="button" data-filter-shop="' + k + '">' + t.filters[k] + '</button>').join('') +
      '</div><input type="search" id="store-search" aria-label="' + t.search + '" placeholder="' + t.search + '"></div>' +
      '<div id="store-grid" aria-live="polite"></div>';
    const searchEl = $('#store-search');
    searchEl.value = prevQuery;
    searchEl.oninput = list;
    list();

    tools.innerHTML =
      '<h3 class="more-title">' + t.more + '</h3>' +
      groups.map((group, g) =>
        '<details class="more-list" ' + (g === 0 ? 'open' : '') + '><summary>' + t.groups[g] + '　' + group.length + '</summary><div>' +
        group.map(n => '<a href="' + url(g, n) + '" target="_blank" rel="noopener">' + n + ' ↗</a>').join('') +
        '</div></details>'
      ).join('');
  }

  shop.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.filterShop) {
      browse(b.dataset.filterShop);
      return;
    }
    const p = products.find(item => item.id === b.dataset.zoom);
    if (!p) return;
    gallery.innerHTML = '<button type="button">' + t.close + ' ×</button><img alt="' + displayName(p) + '" src="' + p.cover + '">';
    gallery.showModal();
  };

  document.querySelectorAll('a[href="#templates"]').forEach(a => a.addEventListener('click', () => browse('all')));
  render();
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
