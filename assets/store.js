(() => {
  const $ = s => document.querySelector(s);
  const hero = $('.hero-grid');
  const templatesWrap = $('#templates .wrap');
  const projectsWrap = $('#projects .wrap');
  if (!hero || !templatesWrap || !projectsWrap) return;

  hero.classList.add('has-showcase');

  const ASSET_VER = '20261229d';
  const BUY_MAIL = 'mailto:chenruozhu0614@gmail.com?subject=';
  const CANONICAL_BASE = 'https://crz0614.github.io/ruozhu-portfolio/';

  const products = [
    {
      id: 'monolith-folio',
      num: '01',
      name: 'Monolith Folio',
      version: 'v2.4.1',
      cat: 'portfolio',
      startPrice: '$39',
      personalPrice: '$39',
      studioPrice: '$79',
      cover: 'assets/shop/monolith-folio.jpg?v=' + ASSET_VER,
      video: 'assets/previews/monolith-folio.mp4?v=' + ASSET_VER,
      demo: 'https://crz0614.github.io/monolith-folio-demo/',
      status: 'sale',
      buy: 'https://ruozhu.gumroad.com/l/udbqai',
      keywords: 'monolith folio portfolio editorial lookbook photography designer cinema'
    },
    {
      id: 'gallery',
      num: '02',
      name: 'ATELIER WING · Gallery',
      version: 'v1.1',
      cat: 'portfolio',
      startPrice: '$39',
      personalPrice: '$39',
      studioPrice: '$79',
      cover: 'assets/shop/gallery.jpg?v=' + ASSET_VER,
      video: 'assets/previews/gallery.mp4?v=' + ASSET_VER,
      demo: null,
      status: 'sale',
      buy: 'https://ruozhu.gumroad.com/l/xapobg',
      keywords: 'atelier wing gallery exhibition wall spatial flip loupe architect studio'
    },
    {
      id: 'editorial',
      num: '03',
      name: 'MARGINALIA',
      version: 'v1.0',
      cat: 'editorial',
      startPrice: '$34',
      personalPrice: '$34',
      studioPrice: '$69',
      cover: 'assets/shop/editorial.jpg?v=' + ASSET_VER,
      video: 'assets/previews/editorial.mp4?v=' + ASSET_VER,
      demo: null,
      status: 'sale',
      buy: 'https://ruozhu.gumroad.com/l/uwqgr',
      keywords: 'marginalia editorial magazine zine essay annotation toc publishing'
    },
    {
      id: 'playground',
      num: '04',
      name: 'Knot & Block',
      version: 'v1.1.2',
      cat: 'interactive',
      startPrice: '$29',
      personalPrice: '$29',
      studioPrice: '$59',
      cover: 'assets/shop/playground.jpg?v=' + ASSET_VER,
      video: 'assets/previews/playground.mp4?v=' + ASSET_VER,
      demo: null,
      status: 'sale',
      buy: 'https://ruozhu.gumroad.com/l/ofrge',
      keywords: 'knot block playground physics toy workbench kit tray interactive'
    }
    ,
    {
      id: 'velour-theme',
      name: 'Velour',
      version: 'v2.0.0',
      cat: 'commerce',
      cover: 'assets/shop/velour-theme.jpg?v=' + ASSET_VER,
      status: 'soon',
      demo: 'https://crz0614.github.io/velour-theme-demo/',
      keywords: 'velour shopify os 2.0 storefront fashion'
    },
    {
      id: 'fulfillgrid',
      name: 'FulfillGrid',
      version: '',
      cat: 'commerce',
      cover: 'assets/shop/fulfillgrid.jpg?v=' + ASSET_VER,
      status: 'soon',
      demo: 'https://crz0614.github.io/fulfillgrid-demo/',
      keywords: 'fulfillgrid 3pl fulfillment operations logistics'
    },
    {
      id: 'stowgrid',
      name: 'StowGrid',
      version: '',
      cat: 'commerce',
      cover: 'assets/shop/stowgrid.jpg?v=' + ASSET_VER,
      status: 'soon',
      demo: 'https://crz0614.github.io/stowgrid-demo/',
      keywords: 'stowgrid self storage booking operations'
    }
  ];

  const templates = products.filter(p => p.status === 'sale');
  const inquiryCases = products.filter(p => p.status === 'soon');

  const copy = {
    en: {
      eyebrow: 'Vesper Chen · Ready-to-Buy Web Templates',
      title: '4 Web Templates with Real Motion Demos',
      titleMobile: '4 Templates · Real Demos',
      sub: 'Pick any template to watch a real browser interaction recording, inspect deliverables & license tiers, or buy directly on Gumroad.',
      jumpProjects: 'Bio & Engineering Projects ↓',
      jumpInquiry: 'Custom Inquiry Cases ↓',
      priceFrom: p => p + '+',
      buyNamed: (name, p) => 'Buy ' + name + ' · ' + p + '+ ↗',
      liveDemo: 'Live Demo ↗',
      copyLink: 'Copy Preview Link',
      copied: 'Preview Link Copied ✓',
      realBadge: 'REAL INTERACTION CAPTURE',
      expand: 'Large View',
      play: 'Play',
      pause: 'Pause',
      replay: 'Replay',
      manualPlay: 'Play Motion Demo',
      manualNote: 'Autoplay paused (reduced motion or data-saver mode). Tap to play the real recording.',
      pausedNote: 'Paused. Tap to resume the real interaction demo.',
      close: 'Close',
      specLabels: {
        purpose: 'Purpose',
        replace: 'Replaceable content',
        deliverables: 'Deliverables',
        licenses: 'License tiers (USD)'
      },
      tierPersonal: 'Personal · 1 site',
      tierStudio: 'Studio · client / commercial',
      shopTitle: 'Ready-to-Buy Templates (4)',
      shopSub: 'All four templates below are live on Gumroad with instant download, zero-build source code, and six-language support.',
      watchMotion: 'Watch Motion Demo',
      selectTop: 'Inspect in Showcase',
      filters: { all: 'All (4)', portfolio: 'Portfolio', editorial: 'Editorial', interactive: 'Interactive' },
      search: 'Search the 4 purchasable templates',
      empty: 'No matching templates found.',
      cats: {
        portfolio: 'Personal Portfolio',
        editorial: 'Editorial & Publishing',
        interactive: 'Interactive Showcase',
        commerce: 'Commerce & Ops'
      },
      inquiryKicker: 'Separate · Custom & Inquiry-Only Cases',
      inquiryTitle: 'Custom Build & Inquiry-Only Cases',
      inquirySub: 'These three commerce and operations showcases are available for custom build or direct release inquiry only — kept separate from the 4 ready-to-buy templates above.',
      inquiryStatus: 'Inquiry only',
      inquiryPrice: 'Pricing on inquiry · Direct license on release',
      inquiryCta: 'Inquire by email ↗',
      viewCover: 'View cover',
      more: 'More engineering & tools',
      groups: ['Web tools', 'Case studies', 'Code & releases'],
      items: {
        'monolith-folio': {
          short: 'Cinematic lookbook portfolio',
          purpose: 'For photographers, directors, and creative studios presenting visual monographs with full-bleed pacing.',
          replace: 'config.js works, plates, credits, brand name, studio bio, colors, links, and contact email.',
          deliverables: 'Zero-build HTML/CSS/JS source, 6-language i18n, responsive desktop/mobile layout, README customization guide, license file.',
          capture: 'Real capture: switch works → enter case-study detail → scroll plates → return to lookbook.'
        },
        gallery: {
          short: 'Spatial exhibition portfolio',
          purpose: 'For architects, industrial designers, and visual artists curating works along a sunlit exhibition wall.',
          replace: 'config.js exhibition bays, artwork plates, wall plaques, curatorial notes, palette, and contact links.',
          deliverables: 'Zero-build HTML/CSS/JS source, FLIP wall-to-detail transition + 1.8× loupe, 6-language i18n, README guide, license.',
          capture: 'Real capture: switch exhibition bays → FLIP push-in to detail → loupe inspect → return to wall.'
        },
        editorial: {
          short: 'Experimental magazine & editorial',
          purpose: 'For independent publications, design journals, and essays using Swiss broadsheet grids and margin dossiers.',
          replace: 'config.js issue metadata, essays, numbered margin notes, pull quotes, images, TOC sections, and colophon.',
          deliverables: 'Zero-build HTML/CSS/JS source, interactive margin annotation rail + TOC drawer, 6-language i18n, README, license.',
          capture: 'Real capture: open numbered margin annotations [01]/[02] → step dossier → open Contents TOC & jump.'
        },
        playground: {
          short: 'Interactive physics product table',
          purpose: 'For indie brands, makers, and studios showcasing tactile products with drag-and-bounce physics and kit packing.',
          replace: 'config.js catalog items, weights, prices, SVG/images, kit presets, workbench copy, and brand info.',
          deliverables: 'Zero-build HTML/CSS/JS source, 2D elastic collision workbench + magnetic Kit Tray & Kit List drawer, 6-language i18n, README, license.',
          capture: 'Real capture: drag & flick toys to bounce → drop 2 items into Kit Tray → open Custom Kit List.'
        }
      },
      inquiryStyles: {
        'velour-theme': 'Shopify OS 2.0 fashion storefront showcase',
        fulfillgrid: '3PL fulfillment operations dashboard & portal',
        stowgrid: 'Self-storage booking & unit operations suite'
      }
    },
    'zh-Hans': {
      eyebrow: 'Vesper Chen · 4 款在售网站模板',
      title: '4 款可购买网站模板 · 真实动态演示',
      titleMobile: '网站模板实录演示',
      sub: '点击任意模板即可查看真实浏览器操作录屏、交付清单与双档授权价，并直接前往 Gumroad 购买。',
      jumpProjects: '个人介绍与工程作品 ↓',
      jumpInquiry: '询价定制案例 ↓',
      priceFrom: p => p + ' 起',
      buyNamed: (name, p) => '立即购买 ' + name + ' · ' + p + ' 起 ↗',
      liveDemo: '在线试玩 ↗',
      copyLink: '复制预览深链',
      copied: '已复制预览深链 ✓',
      realBadge: '真实操作录屏',
      expand: '大画面观看',
      play: '播放',
      pause: '暂停',
      replay: '重播',
      manualPlay: '手动播放动效演示',
      manualNote: '当前处于减少动态或省流模式，已暂停自动播放。点击即可播放真实操作录屏。',
      pausedNote: '已暂停，点击继续播放真实操作录屏。',
      close: '关闭',
      specLabels: {
        purpose: '用途',
        replace: '可替换内容',
        deliverables: '交付清单',
        licenses: '两档授权与美元价'
      },
      tierPersonal: '个人授权 · 单站点',
      tierStudio: '工作室授权 · 客户/商用',
      shopTitle: '4 款在售模板总览',
      shopSub: '以下 4 款模板均已在 Gumroad 正式上架，购买后即刻下载零构建源码，内置六语切换与响应式布局。',
      watchMotion: '大画面看动效',
      selectTop: '切到首屏预览',
      filters: { all: '全部 (4)', portfolio: '个人作品集', editorial: '杂志与长文', interactive: '交互展示' },
      search: '搜索 4 款在售模板的名称或用途',
      empty: '未找到匹配的模板。',
      cats: {
        portfolio: '个人作品集',
        editorial: '出版与长文',
        interactive: '交互产品展示',
        commerce: '电商与运营'
      },
      inquiryKicker: '独立分区 · 仅限询价定制',
      inquiryTitle: '询价与定制案例',
      inquirySub: '以下 3 套电商与运营演示案例仅接受定制开发或发布前询价，与上方 4 款可直接购买的模板分开展示。',
      inquiryStatus: '仅限询价',
      inquiryPrice: '按需询价 · 发布后提供直接授权',
      inquiryCta: '邮件询价 ↗',
      viewCover: '查看大图',
      more: '更多工程与工具',
      groups: ['在线工具', '案例研究', '代码与发布'],
      items: {
        'monolith-folio': {
          short: '电影感画册作品集',
          purpose: '适合摄影师、导演与创意工作室展示全屏画册与案例研究。',
          replace: 'config.js 作品列表、图板、致谢、品牌名、简介、配色、外链与联系邮箱。',
          deliverables: '零构建 HTML/CSS/JS 源码、六语切换、桌面与手机响应式、README 自定义说明、授权文件。',
          capture: '真实录屏：切换作品 → 进入详情页 → 滚动图板 → 返回画册。'
        },
        gallery: {
          short: '空间展墙作品集',
          purpose: '适合建筑师、工业设计师与视觉艺术家以美术馆展墙方式策展作品。',
          replace: 'config.js 展位、作品图板、墙面铭牌、策展说明、配色与联系方式。',
          deliverables: '零构建 HTML/CSS/JS 源码、FLIP 推近详情与 1.8× 放大镜、六语切换、README 指南、授权文件。',
          capture: '真实录屏：展墙切换展位 → FLIP 推近详情 → 放大镜检视 → 平滑返回展墙。'
        },
        editorial: {
          short: '实验杂志与长文专栏',
          purpose: '适合独立杂志、设计刊物与深度专栏，支持瑞士网格与侧栏批注。',
          replace: 'config.js 刊号信息、文章正文、编号批注、引文、配图、目录章节与版权栏。',
          deliverables: '零构建 HTML/CSS/JS 源码、交互编号批注与目录抽屉、六语切换、README 指南、授权文件。',
          capture: '真实录屏：点击编号批注 [01]/[02] 展开侧栏 → 翻阅批注 → 打开目录跳转章节。'
        },
        playground: {
          short: '物理交互产品工作台',
          purpose: '适合独立品牌与工作室用可拖拽碰撞的物理桌面展示产品并自由组套。',
          replace: 'config.js 物件清单、重量、价格、图形素材、预设套装、工作台文案与品牌信息。',
          deliverables: '零构建 HTML/CSS/JS 源码、二维弹性碰撞桌面 + 磁吸托盘与清单抽屉、六语切换、README、授权文件。',
          capture: '真实录屏：拖拽拨动回弹碰撞 → 拖入 2 件进托盘 → 打开套装清单抽屉。'
        }
      },
      inquiryStyles: {
        'velour-theme': 'Shopify OS 2.0 时尚独立站演示',
        fulfillgrid: '3PL 履约运营后台与客户门户演示',
        stowgrid: '自助仓储预订与运营套件演示'
      }
    },
    'zh-Hant': {
      eyebrow: 'Vesper Chen · 4 款在售網站模板',
      title: '4 款可購買網站模板 · 真實動態演示',
      titleMobile: '網站模板實錄演示',
      sub: '點擊任意模板即可觀看真實瀏覽器操作錄影、交付清單與雙檔授權價，並直接前往 Gumroad 購買。',
      jumpProjects: '個人介紹與工程作品 ↓',
      jumpInquiry: '詢價客製案例 ↓',
      priceFrom: p => p + ' 起',
      buyNamed: (name, p) => '立即購買 ' + name + ' · ' + p + ' 起 ↗',
      liveDemo: '線上試玩 ↗',
      copyLink: '複製預覽深鏈',
      copied: '已複製預覽深鏈 ✓',
      realBadge: '真實操作錄影',
      expand: '大畫面觀看',
      play: '播放',
      pause: '暫停',
      replay: '重播',
      manualPlay: '手動播放動效演示',
      manualNote: '目前為減少動態或省流模式，已暫停自動播放。點擊即可播放真實操作錄影。',
      pausedNote: '已暫停，點擊繼續播放真實操作錄影。',
      close: '關閉',
      specLabels: {
        purpose: '用途',
        replace: '可替換內容',
        deliverables: '交付清單',
        licenses: '兩檔授權與美元價'
      },
      tierPersonal: '個人授權 · 單站點',
      tierStudio: '工作室授權 · 客戶/商用',
      shopTitle: '4 款在售模板總覽',
      shopSub: '以下 4 款模板均已在 Gumroad 正式上架，購買後即刻下載零建置原始碼，內建六語切換與響應式版面。',
      watchMotion: '大畫面看動效',
      selectTop: '切到首屏預覽',
      filters: { all: '全部 (4)', portfolio: '個人作品集', editorial: '雜誌與長文', interactive: '互動展示' },
      search: '搜尋 4 款在售模板名稱或用途',
      empty: '找不到符合條件的模板。',
      cats: {
        portfolio: '個人作品集',
        editorial: '出版與長文',
        interactive: '互動產品展示',
        commerce: '電商與營運'
      },
      inquiryKicker: '獨立分區 · 僅限詢價客製',
      inquiryTitle: '詢價與客製案例',
      inquirySub: '以下 3 套電商與營運展示案例僅接受客製開發或發佈前詢價，與上方 4 款可直接購買的模板分開展示。',
      inquiryStatus: '僅限詢價',
      inquiryPrice: '按需詢價 · 發佈後提供直接授權',
      inquiryCta: '電郵詢價 ↗',
      viewCover: '檢視大圖',
      more: '更多工程與工具',
      groups: ['線上工具', '案例研究', '程式碼與發佈'],
      items: {
        'monolith-folio': {
          short: '電影感畫冊作品集',
          purpose: '適合攝影師、導演與創意工作室展示全幅畫冊與案例研究。',
          replace: 'config.js 作品列表、圖板、致謝、品牌名稱、簡介、配色、連結與聯絡信箱。',
          deliverables: '零建置 HTML/CSS/JS 原始碼、六語切換、桌機與手機響應式、README 指南、授權檔。',
          capture: '真實錄影：切換作品 → 進入詳情頁 → 捲動圖板 → 返回畫冊。'
        },
        gallery: {
          short: '空間展牆作品集',
          purpose: '適合建築師、工業設計師與視覺藝術家以美術館展牆策展作品。',
          replace: 'config.js 展位、作品圖板、牆面銘牌、策展說明、配色與聯絡方式。',
          deliverables: '零建置 HTML/CSS/JS 原始碼、FLIP 推近詳情與 1.8× 放大鏡、六語切換、README、授權檔。',
          capture: '真實錄影：展牆切換展位 → FLIP 推近詳情 → 放大鏡檢視 → 平滑返回展牆。'
        },
        editorial: {
          short: '實驗雜誌與長文專欄',
          purpose: '適合獨立雜誌、設計刊物與深度專欄，具備瑞士網格與側欄批註。',
          replace: 'config.js 刊號資訊、正文、編號批註、引文、配圖、目錄章節與版權欄。',
          deliverables: '零建置 HTML/CSS/JS 原始碼、互動編號批註與目錄抽屜、六語切換、README、授權檔。',
          capture: '真實錄影：點擊編號批註 [01]/[02] 展開側欄 → 翻閱批註 → 開啟目錄跳轉章節。'
        },
        playground: {
          short: '物理互動產品工作台',
          purpose: '適合獨立品牌與工作室以可拖曳碰撞的物理桌面展示產品並自由組套。',
          replace: 'config.js 物件清單、重量、價格、圖形素材、預設套裝、工作台文案與品牌資訊。',
          deliverables: '零建置 HTML/CSS/JS 原始碼、二維彈性碰撞桌面 + 磁吸托盤與清單抽屜、六語切換、README、授權檔。',
          capture: '真實錄影：拖曳撥動回彈碰撞 → 拖入 2 件進托盤 → 開啟套裝清單抽屜。'
        }
      },
      inquiryStyles: {
        'velour-theme': 'Shopify OS 2.0 時尚獨立站展示',
        fulfillgrid: '3PL 履約營運後台與客戶入口展示',
        stowgrid: '自助倉儲預訂與營運套件展示'
      }
    },
    ja: {
      eyebrow: 'Vesper Chen · 販売中テンプレート 4 選',
      title: '実機録画デモ付き Web テンプレート 4 選',
      titleMobile: 'テンプレート実録デモ',
      sub: '各テンプレートを選択すると、ブラウザ操作の実機録画・納品物・2 段階ライセンス価格を確認し、Gumroad から即購入できます。',
      jumpProjects: 'プロフィール・開発実績 ↓',
      jumpInquiry: 'カスタム相談事例 ↓',
      priceFrom: p => p + '〜',
      buyNamed: (name, p) => name + ' を購入 · ' + p + '〜 ↗',
      liveDemo: 'ライブデモ ↗',
      copyLink: 'プレビューURLをコピー',
      copied: 'URLをコピーしました ✓',
      realBadge: '実機操作録画',
      expand: '大画面で再生',
      play: '再生',
      pause: '一時停止',
      replay: '最初から再生',
      manualPlay: 'モーションデモを再生',
      manualNote: '省データまたは視差効果を減らす設定のため自動再生を停止中です。タップして録画を再生できます。',
      pausedNote: '一時停止中。タップして実機操作デモを再開します。',
      close: '閉じる',
      specLabels: {
        purpose: '用途',
        replace: '差し替え可能な項目',
        deliverables: '納品物一覧',
        licenses: '2段階ライセンス（USD）'
      },
      tierPersonal: 'Personal · 1 サイト',
      tierStudio: 'Studio · 案件・商用利用',
      shopTitle: '販売中テンプレート一覧（4）',
      shopSub: '以下の 4 テンプレートは Gumroad で即時購入可能。ビルド不要のソースコード・6 言語対応・レスポンシブ設計を同梱。',
      watchMotion: '大画面でデモを見る',
      selectTop: '上部でプレビュー',
      filters: { all: 'すべて (4)', portfolio: 'ポートフォリオ', editorial: '雑誌・記事', interactive: 'インタラクティブ' },
      search: '4 つの販売テンプレートを検索',
      empty: '一致するテンプレートが見つかりません。',
      cats: {
        portfolio: '個人ポートフォリオ',
        editorial: '出版・エディトリアル',
        interactive: 'インタラクティブ展示',
        commerce: 'コマース・業務'
      },
      inquiryKicker: '別枠 · カスタム・お問い合わせ事例',
      inquiryTitle: 'カスタム制作・お問い合わせ事例',
      inquirySub: '以下の 3 件はカスタム構築または公開前のお問い合わせ専用です。上記 4 点の即購入テンプレートとは分けて掲載しています。',
      inquiryStatus: '要お問い合わせ',
      inquiryPrice: 'お見積り相談 · 公開時にライセンス提供',
      inquiryCta: 'メールで相談 ↗',
      viewCover: 'カバーを見る',
      more: 'その他のツール・実績',
      groups: ['Webツール', 'ケーススタディ', 'コードとリリース'],
      items: {
        'monolith-folio': {
          short: 'シネマティック画集ポートフォリオ',
          purpose: '写真家・映像監督・クリエイティブスタジオ向けのフルブリード作品集。',
          replace: 'config.js の作品・写真・クレジット・ブランド名・配色・リンク・連絡先。',
          deliverables: 'ビルド不要 HTML/CSS/JS 一式、6 言語切替、レスポンシブ対応、README ガイド、ライセンス。',
          capture: '実機録画：作品切替 → 詳細へ遷移 → スクロール閲覧 → 画集へ戻る。'
        },
        gallery: {
          short: '空間ギャラリー展示ポートフォリオ',
          purpose: '建築家・プロダクトデザイナー・作家向けの自然光ギャラリー展示壁。',
          replace: 'config.js の展示ベイ・作品画像・壁面プレート・解説文・配色・連絡先。',
          deliverables: 'ビルド不要 HTML/CSS/JS 一式、FLIP ズーム遷移＋1.8倍ルーペ、6 言語切替、README、ライセンス。',
          capture: '実機録画：展示ベイ切替 → FLIP 詳細ズーム → ルーペ確認 → 展示壁へ戻る。'
        },
        editorial: {
          short: '実験的カルチャー雑誌・記事',
          purpose: '独立系メディア・デザイン誌向けのスイスグリッド＋余白注釈レイアウト。',
          replace: 'config.js の号情報・本文・番号注釈・引用・画像・目次・奥付。',
          deliverables: 'ビルド不要 HTML/CSS/JS 一式、余白注釈パネル＋目次ドロワー、6 言語切替、README、ライセンス。',
          capture: '実機録画：番号注釈 [01]/[02] 展開 → 注釈送り → 目次ドロワーから移動。'
        },
        playground: {
          short: '物理インタラクション製品テーブル',
          purpose: 'ドラッグ＆反発物理とトレイ収納で製品を体験的に見せるブランド向け。',
          replace: 'config.js の商品項目・重量・価格・イラスト/画像・プリセット・ブランド情報。',
          deliverables: 'ビルド不要 HTML/CSS/JS 一式、2D 衝突物理テーブル＋キットトレイ＆一覧ドロワー、6 言語、README、ライセンス。',
          capture: '実機録画：ドラッグ反発衝突 → トレイへ 2 点投入 → キット一覧ドロワー表示。'
        }
      },
      inquiryStyles: {
        'velour-theme': 'Shopify OS 2.0 ファッションストアフロント事例',
        fulfillgrid: '3PL フルフィルメント業務ダッシュボード事例',
        stowgrid: 'セルフストレージ予約・運営スイート事例'
      }
    },
    ko: {
      eyebrow: 'Vesper Chen · 바로 구매 가능한 웹 템플릿 4종',
      title: '실제 조작 녹화 데모가 포함된 웹 템플릿 4종',
      titleMobile: '템플릿 실제 녹화 데모',
      sub: '템플릿을 선택하면 실제 브라우저 조작 영상, 제공 파일, 2가지 라이선스 가격을 바로 확인하고 Gumroad에서 구매할 수 있습니다.',
      jumpProjects: '소개 및 엔지니어링 프로젝트 ↓',
      jumpInquiry: '맞춤 문의 사례 ↓',
      priceFrom: p => p + '~',
      buyNamed: (name, p) => name + ' 구매 · ' + p + '~ ↗',
      liveDemo: '라이브 데모 ↗',
      copyLink: '미리보기 링크 복사',
      copied: '링크가 복사되었습니다 ✓',
      realBadge: '실제 조작 녹화',
      expand: '큰 화면으로 보기',
      play: '재생',
      pause: '일시정지',
      replay: '다시 재생',
      manualPlay: '모션 데모 재생',
      manualNote: '동작 줄이기 또는 데이터 절약 모드로 자동 재생이 일시정지되었습니다. 탭하여 실제 녹화를 재생하세요.',
      pausedNote: '일시정지됨. 탭하여 실제 조작 데모를 이어서 재생하세요.',
      close: '닫기',
      specLabels: {
        purpose: '용도',
        replace: '교체 가능한 항목',
        deliverables: '제공 파일 목록',
        licenses: '2가지 라이선스 (USD)'
      },
      tierPersonal: 'Personal · 단일 사이트',
      tierStudio: 'Studio · 클라이언트/상업용',
      shopTitle: '판매 중인 템플릿 4종',
      shopSub: '아래 4종은 Gumroad에서 즉시 구매·다운로드 가능하며, 빌드 없는 소스 코드와 6개 언어 스위처를 제공합니다.',
      watchMotion: '큰 화면으로 데모 보기',
      selectTop: '상단에서 미리보기',
      filters: { all: '전체 (4)', portfolio: '포트폴리오', editorial: '매거진/에디토리얼', interactive: '인터랙티브' },
      search: '판매 템플릿 4종 검색',
      empty: '일치하는 템플릿이 없습니다.',
      cats: {
        portfolio: '개인 포트폴리오',
        editorial: '출판 및 에디토리얼',
        interactive: '인터랙티브 쇼케이스',
        commerce: '커머스 및 운영'
      },
      inquiryKicker: '별도 구역 · 맞춤 및 문의 전용 사례',
      inquiryTitle: '맞춤 제작 및 문의 전용 사례',
      inquirySub: '아래 3개 커머스·운영 쇼케이스는 맞춤 제작 또는 출시 문의 전용이며, 위 4종의 즉시 구매 템플릿과 분리되어 있습니다.',
      inquiryStatus: '문의 전용',
      inquiryPrice: '문의 시 견적 · 출시 후 라이선스 제공',
      inquiryCta: '이메일 문의 ↗',
      viewCover: '커버 보기',
      more: '추가 도구 및 프로젝트',
      groups: ['웹 도구', '케이스 스터디', '코드 및 릴리즈'],
      items: {
        'monolith-folio': {
          short: '시네마틱 룩북 포트폴리오',
          purpose: '사진작가·감독·크리에이티브 스튜디오를 위한 풀블리드 작품집.',
          replace: 'config.js 작품 목록, 이미지, 크레딧, 브랜드명, 색상, 링크, 이메일.',
          deliverables: '빌드 불필요 HTML/CSS/JS 소스, 6개 언어 지원, 반응형 레이아웃, README 가이드, 라이선스.',
          capture: '실제 녹화: 작품 전환 → 상세 케이스 진입 → 스크롤 → 룩북 복귀.'
        },
        gallery: {
          short: '공간 전시벽 포트폴리오',
          purpose: '건축가·산업디자이너·아티스트를 위한 채광 전시벽 큐레이션 포트폴리오.',
          replace: 'config.js 전시 베이, 작품 이미지, 벽면 명판, 큐레이션 노트, 색상, 연락처.',
          deliverables: '빌드 불필요 HTML/CSS/JS 소스, FLIP 상세 확대＋1.8× 루페, 6개 언어, README, 라이선스.',
          capture: '실제 녹화: 전시 베이 전환 → FLIP 상세 확대 → 루페 확인 → 전시벽 복귀.'
        },
        editorial: {
          short: '실험적 매거진 및 에디토리얼',
          purpose: '독립 매거진·디자인 저널·에세이를 위한 스위스 그리드 및 여백 주석 레이아웃.',
          replace: 'config.js 호 정보, 본문, 번호 주석, 인용구, 이미지, 목차, 판권 정보.',
          deliverables: '빌드 불필요 HTML/CSS/JS 소스, 인터랙티브 번호 주석＋목차 서랍, 6개 언어, README, 라이선스.',
          capture: '실제 녹화: 번호 주석 [01]/[02] 열기 → 주석 이동 → 목차 서랍에서 섹션 점프.'
        },
        playground: {
          short: '물리 인터랙션 제품 워크벤치',
          purpose: '드래그 충돌 물리와 키트 트레이로 제품을 체험형으로 보여주는 브랜드용.',
          replace: 'config.js 제품 항목, 무게, 가격, 그래픽, 프리셋 키트, 브랜드 문구.',
          deliverables: '빌드 불필요 HTML/CSS/JS 소스, 2D 탄성 충돌 테이블＋자석 키트 트레이 및 목록 서랍, 6개 언어, README, 라이선스.',
          capture: '실제 녹화: 드래그·탄성 충돌 → 트레이에 2개 담기 → 커스텀 키트 목록 열기.'
        }
      },
      inquiryStyles: {
        'velour-theme': 'Shopify OS 2.0 패션 스토어프론트 사례',
        fulfillgrid: '3PL 풀필먼트 운영 대시보드 사례',
        stowgrid: '셀프 스토리지 예약·운영 스위트 사례'
      }
    },
    es: {
      eyebrow: 'Vesper Chen · 4 Plantillas Web Listas para Comprar',
      title: '4 Plantillas Web con Demos Reales en Movimiento',
      titleMobile: 'Plantillas con demos reales',
      sub: 'Elige una plantilla para ver su grabación real en navegador, revisar entregables y licencias, o comprar directamente en Gumroad.',
      jumpProjects: 'Bio y Proyectos de Ingeniería ↓',
      jumpInquiry: 'Casos a Medida ↓',
      priceFrom: p => p + '+',
      buyNamed: (name, p) => 'Comprar ' + name + ' · ' + p + '+ ↗',
      liveDemo: 'Demo en vivo ↗',
      copyLink: 'Copiar enlace de vista previa',
      copied: 'Enlace copiado ✓',
      realBadge: 'GRABACIÓN REAL EN NAVEGADOR',
      expand: 'Pantalla grande',
      play: 'Reproducir',
      pause: 'Pausar',
      replay: 'Repetir',
      manualPlay: 'Reproducir demo real',
      manualNote: 'Reproducción automática pausada (movimiento reducido o ahorro de datos). Toca para reproducir.',
      pausedNote: 'En pausa. Toca para reanudar la grabación real.',
      close: 'Cerrar',
      specLabels: {
        purpose: 'Uso ideal',
        replace: 'Contenido editable',
        deliverables: 'Entregables',
        licenses: 'Dos licencias (USD)'
      },
      tierPersonal: 'Personal · 1 sitio',
      tierStudio: 'Studio · clientes / comercial',
      shopTitle: '4 Plantillas Disponibles',
      shopSub: 'Las cuatro plantillas están activas en Gumroad con descarga inmediata, código sin build y selector de 6 idiomas.',
      watchMotion: 'Ver demo en grande',
      selectTop: 'Ver en portada',
      filters: { all: 'Todas (4)', portfolio: 'Portafolio', editorial: 'Editorial', interactive: 'Interactivo' },
      search: 'Buscar entre las 4 plantillas en venta',
      empty: 'No se encontraron plantillas.',
      cats: {
        portfolio: 'Portafolio Personal',
        editorial: 'Editorial y Revista',
        interactive: 'Vitrina Interactiva',
        commerce: 'Comercio y Ops'
      },
      inquiryKicker: 'Sección aparte · Solo consulta y a medida',
      inquiryTitle: 'Casos a Medida y Solo Consulta',
      inquirySub: 'Estos tres casos de comercio y operaciones están disponibles solo bajo consulta — separados de las 4 plantillas de compra directa.',
      inquiryStatus: 'Solo consulta',
      inquiryPrice: 'Precio bajo consulta · Licencia directa al lanzamiento',
      inquiryCta: 'Consultar por correo ↗',
      viewCover: 'Ver portada',
      more: 'Más herramientas e ingeniería',
      groups: ['Herramientas web', 'Casos de estudio', 'Código y lanzamientos'],
      items: {
        'monolith-folio': {
          short: 'Portafolio lookbook cinematográfico',
          purpose: 'Para fotógrafos, directores y estudios creativos que presentan monografías visuales a pantalla completa.',
          replace: 'config.js: obras, láminas, créditos, marca, bio, colores, enlaces y correo.',
          deliverables: 'Código HTML/CSS/JS sin build, 6 idiomas, responsive escritorio/móvil, guía README y licencia.',
          capture: 'Captura real: cambiar obras → entrar al detalle → desplazar láminas → volver al lookbook.'
        },
        gallery: {
          short: 'Portafolio de galería espacial',
          purpose: 'Para arquitectos, diseñadores industriales y artistas que curan obras en un muro de exposición.',
          replace: 'config.js: salas, obras, placas de muro, textos curatoriales, paleta y contacto.',
          deliverables: 'Código HTML/CSS/JS sin build, transición FLIP + lupa 1.8×, 6 idiomas, guía README y licencia.',
          capture: 'Captura real: cambiar salas → zoom FLIP al detalle → lupa → volver al muro.'
        },
        editorial: {
          short: 'Revista experimental y editorial',
          purpose: 'Para revistas independientes y ensayos con retícula suiza y notas interactivas al margen.',
          replace: 'config.js: edición, ensayos, notas numeradas, citas, fotos, índice y colofón.',
          deliverables: 'Código HTML/CSS/JS sin build, notas al margen + cajón de índice, 6 idiomas, README y licencia.',
          capture: 'Captura real: abrir notas numeradas [01]/[02] → avanzar dossier → abrir índice y saltar.'
        },
        playground: {
          short: 'Mesa interactiva con física 2D',
          purpose: 'Para marcas independientes y estudios que muestran productos táctiles con rebote y bandeja de kit.',
          replace: 'config.js: catálogo, pesos, precios, gráficos, presets de kit y marca.',
          deliverables: 'Código HTML/CSS/JS sin build, mesa con colisiones elásticas + bandeja magnética y lista de kit, 6 idiomas, README y licencia.',
          capture: 'Captura real: arrastrar y rebotar piezas → soltar 2 en la bandeja → abrir lista del kit.'
        }
      },
      inquiryStyles: {
        'velour-theme': 'Tienda de moda Shopify OS 2.0',
        fulfillgrid: 'Panel de operaciones 3PL y portal',
        stowgrid: 'Suite de reservas de autoalmacenamiento'
      }
    }
  };

  const groups = [
    ['ai-support-desk', 'booking-checkout', 'client-portal', 'commerce-ops', 'contract-reviewer', 'lead-crm-desk', 'marketloop', 'scope-lock'],
    ['proxyflow', 'ruozhu-deploy-doctor', 'syncbridge', 'remote-gig-desk-vercel'],
    ['ai-client-delivery-hub', 'failpack', 'ruozhu-portfolio']
  ];
  const groupUrl = (g, n) => g === 0 ? n + '/index.html' : 'https://github.com/crz0614/' + n;

  // Mount containers cleanly inside #templates .wrap and #projects .wrap
  const shop = document.createElement('div');
  shop.id = 'store-catalog';
  templatesWrap.append(shop);

  const inquiryBlock = document.createElement('section');
  inquiryBlock.id = 'inquiry-cases';
  inquiryBlock.className = 'inquiry-block';
  templatesWrap.append(inquiryBlock);

  const tools = document.createElement('div');
  projectsWrap.append(tools);

  const zoomDialog = document.createElement('dialog');
  zoomDialog.className = 'store-zoom';
  document.body.append(zoomDialog);
  zoomDialog.addEventListener('click', e => { if (e.target === zoomDialog) zoomDialog.close(); });

  const videoModal = document.createElement('dialog');
  videoModal.id = 'video-modal';
  videoModal.className = 'video-modal';
  document.body.append(videoModal);
  videoModal.addEventListener('click', e => { if (e.target === videoModal) closeVideoModal(); });
  videoModal.addEventListener('close', () => {
    const mv = videoModal.querySelector('video');
    if (mv) mv.pause();
  });

  // Motion / low-bandwidth detection
  const reducedMotionMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function shouldHoldAutoplay() {
    if (reducedMotionMQ && reducedMotionMQ.matches) return true;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn) {
      if (conn.saveData) return true;
      if (conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g') return true;
    }
    return false;
  }

  function resolveInitialTemplate() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('template');
    if (fromQuery && templates.some(x => x.id === fromQuery)) return fromQuery;
    const hash = window.location.hash || '';
    const m = hash.match(/template=([a-z0-9-]+)/i);
    if (m && templates.some(x => x.id === m[1])) return m[1];
    return templates[0].id;
  }

  function shouldAutoOpenModal() {
    const params = new URLSearchParams(window.location.search);
    return params.get('play') === '1';
  }

  let activeId = resolveInitialTemplate();
  let filter = 'all';
  let t = copy.en;
  let userManualPlayed = false;

  const fullName = item => item.version ? item.name + ' ' + item.version : item.name;
  const getActive = () => templates.find(x => x.id === activeId) || templates[0];

  function buildDeepLink(id) {
    const isFile = window.location.protocol === 'file:';
    const base = isFile ? CANONICAL_BASE : (window.location.origin + window.location.pathname);
    return base + '?template=' + encodeURIComponent(id) + '#showcase';
  }

  function syncUrl(id) {
    if (!window.history || !window.history.replaceState) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('template', id);
      url.hash = '#showcase';
      window.history.replaceState(null, '', url.toString());
    } catch (_) {}
  }

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function updateInlinePlayUI(video) {
    const overlay = $('#sc-manual-overlay');
    const toggleBtn = $('[data-inline-toggle]');
    const noteEl = $('#sc-manual-note');
    if (!video) return;
    const paused = video.paused;
    if (toggleBtn) toggleBtn.textContent = paused ? '▶ ' + t.play : '⏸ ' + t.pause;
    if (overlay) {
      if (paused && (shouldHoldAutoplay() || userManualPlayed === false)) {
        overlay.hidden = false;
        if (noteEl) noteEl.textContent = shouldHoldAutoplay() ? t.manualNote : t.pausedNote;
      } else if (paused) {
        overlay.hidden = false;
        if (noteEl) noteEl.textContent = t.pausedNote;
      } else {
        overlay.hidden = true;
      }
    }
  }

  function tryStartInlineVideo(video, forcePlay) {
    if (!video) return;
    if (!forcePlay && shouldHoldAutoplay()) {
      video.pause();
      updateInlinePlayUI(video);
      return;
    }
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => updateInlinePlayUI(video)).catch(() => updateInlinePlayUI(video));
    } else {
      updateInlinePlayUI(video);
    }
  }

  function openVideoModal(id) {
    const item = templates.find(x => x.id === id) || getActive();
    const buyText = t.buyNamed(item.name, item.startPrice);
    videoModal.innerHTML =
      '<div class="vm-head">' +
        '<h3 class="vm-title">' + fullName(item) + '</h3>' +
        '<button type="button" class="vm-close" data-modal-close aria-label="' + t.close + '">' + t.close + ' ×</button>' +
      '</div>' +
      '<div class="vm-body">' +
        '<video id="modal-video" muted playsinline loop preload="auto" poster="' + item.cover + '">' +
          '<source src="' + item.video + '" type="video/mp4">' +
        '</video>' +
      '</div>' +
      '<div class="vm-bar">' +
        '<div class="vm-left">' +
          '<button type="button" class="vm-btn" data-modal-toggle>⏸ ' + t.pause + '</button>' +
          '<button type="button" class="vm-btn" data-modal-replay>↺ ' + t.replay + '</button>' +
        '</div>' +
        '<div class="vm-progress-wrap">' +
          '<input type="range" class="vm-range" data-modal-seek min="0" max="100" value="0" step="0.1" aria-label="Seek">' +
          '<span class="vm-time" data-modal-time>00:00 / 00:00</span>' +
        '</div>' +
        '<a class="vm-buy" href="' + item.buy + '" target="_blank" rel="noopener">' + buyText + '</a>' +
      '</div>';

    const mv = videoModal.querySelector('#modal-video');
    const toggleBtn = videoModal.querySelector('[data-modal-toggle]');
    const replayBtn = videoModal.querySelector('[data-modal-replay]');
    const closeBtn = videoModal.querySelector('[data-modal-close]');
    const seek = videoModal.querySelector('[data-modal-seek]');
    const timeEl = videoModal.querySelector('[data-modal-time]');

    const syncModalUI = () => {
      toggleBtn.textContent = mv.paused ? '▶ ' + t.play : '⏸ ' + t.pause;
      const dur = mv.duration || 0;
      const cur = mv.currentTime || 0;
      if (dur > 0) seek.value = String((cur / dur) * 100);
      timeEl.textContent = fmtTime(cur) + ' / ' + fmtTime(dur);
    };

    mv.addEventListener('timeupdate', syncModalUI);
    mv.addEventListener('loadedmetadata', syncModalUI);
    mv.addEventListener('play', syncModalUI);
    mv.addEventListener('pause', syncModalUI);
    mv.addEventListener('click', () => { if (mv.paused) mv.play().catch(() => {}); else mv.pause(); });

    toggleBtn.onclick = () => {
      if (mv.paused) mv.play().catch(() => {});
      else mv.pause();
    };
    replayBtn.onclick = () => {
      mv.currentTime = 0;
      mv.play().catch(() => {});
      syncModalUI();
    };
    seek.oninput = () => {
      if (mv.duration > 0) mv.currentTime = (Number(seek.value) / 100) * mv.duration;
    };
    closeBtn.onclick = closeVideoModal;

    if (!videoModal.open) videoModal.showModal();
    mv.currentTime = 0;
    const playPromise = mv.play();
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => syncModalUI());
    syncModalUI();
  }

  function closeVideoModal() {
    if (videoModal.open) videoModal.close();
  }

  function selectTemplate(id, shouldSyncUrl) {
    if (!templates.some(x => x.id === id)) return;
    activeId = id;
    userManualPlayed = false;
    if (shouldSyncUrl) syncUrl(id);
    renderShowcase();
  }

  function renderShowcase() {
    const item = getActive();
    const spec = t.items[item.id];
    const buyLabel = t.buyNamed(item.name, item.startPrice);
    const holdAuto = shouldHoldAutoplay();

    hero.innerHTML =
      '<div class="sc-head">' +
        '<div class="sc-head-copy">' +
          '<p class="eyebrow">' + t.eyebrow + '</p>' +
          '<h1><span class="sc-title-desk">' + t.title + '</span><span class="sc-title-mob">' + (t.titleMobile || t.title) + '</span></h1>' +
          '<p class="sc-sub">' + t.sub + '</p>' +
        '</div>' +
        '<div class="sc-head-links">' +
          '<a class="sc-jump" href="#inquiry-cases">' + t.jumpInquiry + '</a>' +
          '<a class="sc-jump" href="#projects">' + t.jumpProjects + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="sc-selector" role="group" aria-label="' + t.title + '">' +
        templates.map(p => {
          const isSel = p.id === item.id;
          return '<button type="button" class="sc-tab" data-template-tab="' + p.id + '" aria-pressed="' + String(isSel) + '">' +
            '<span class="sc-tab-top">' +
              '<span class="sc-tab-num">' + p.num + '</span>' +
              '<span class="sc-tab-price">' + t.priceFrom(p.startPrice) + '</span>' +
            '</span>' +
            '<span class="sc-tab-name">' + p.name + (p.version ? ' <span class="sc-ver">' + p.version + '</span>' : '') + '</span>' +
            '<span class="sc-tab-purpose">' + t.items[p.id].short + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<div class="sc-stage">' +
        '<div class="sc-media">' +
          '<div class="sc-video-frame" data-stage-frame>' +
            '<span class="sc-live-badge"><span class="sc-live-dot" aria-hidden="true"></span>' + t.realBadge + '</span>' +
            '<button type="button" class="sc-expand-pill" data-open-modal="' + item.id + '">⤢ ' + t.expand + '</button>' +
            '<video id="showcase-video" muted playsinline loop preload="metadata"' + (holdAuto ? '' : ' autoplay') + ' poster="' + item.cover + '">' +
              '<source src="' + item.video + '" type="video/mp4">' +
            '</video>' +
            '<div class="sc-manual-overlay" id="sc-manual-overlay"' + (holdAuto ? '' : ' hidden') + '>' +
              '<button type="button" class="sc-manual-btn" data-manual-play>▶ ' + t.manualPlay + '</button>' +
              '<span class="sc-manual-note" id="sc-manual-note">' + t.manualNote + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="sc-controls">' +
            '<div class="sc-ctrl-group">' +
              '<button type="button" class="sc-ctrl-btn is-primary" data-inline-toggle>' + (holdAuto ? '▶ ' + t.play : '⏸ ' + t.pause) + '</button>' +
              '<button type="button" class="sc-ctrl-btn" data-inline-replay>↺ ' + t.replay + '</button>' +
              '<button type="button" class="sc-ctrl-btn" data-open-modal="' + item.id + '">⤢ ' + t.expand + '</button>' +
            '</div>' +
            '<span class="sc-caption">' + spec.capture + '</span>' +
          '</div>' +
        '</div>' +
        '<aside class="sc-panel" aria-live="polite">' +
          '<div class="sc-panel-head">' +
            '<div>' +
              '<p class="sc-panel-cat">' + t.cats[item.cat] + '</p>' +
              '<h2 id="showcase-title"><span class="sc-active-name">' + fullName(item) + '</span> <span class="sc-active-price">' + t.priceFrom(item.startPrice) + '</span></h2>' +
            '</div>' +
          '</div>' +
          '<div class="sc-actions">' +
            '<a id="showcase-buy" class="sc-buy-btn" href="' + item.buy + '" target="_blank" rel="noopener">' + buyLabel + '</a>' +
            '<div class="sc-sub-actions">' +
              (item.demo ? '<a class="sc-sec-btn" id="showcase-demo" href="' + item.demo + '" target="_blank" rel="noopener">' + t.liveDemo + '</a>' : '') +
              '<button type="button" class="sc-sec-btn" id="showcase-copy-link" data-copy-link="' + item.id + '">🔗 ' + t.copyLink + '</button>' +
            '</div>' +
          '</div>' +
          '<dl class="sc-specs">' +
            '<div class="sc-spec"><dt>' + t.specLabels.purpose + '</dt><dd>' + spec.purpose + '</dd></div>' +
            '<div class="sc-spec"><dt>' + t.specLabels.replace + '</dt><dd>' + spec.replace + '</dd></div>' +
            '<div class="sc-spec"><dt>' + t.specLabels.deliverables + '</dt><dd>' + spec.deliverables + '</dd></div>' +
            '<div class="sc-spec"><dt>' + t.specLabels.licenses + '</dt><dd>' +
              '<div class="sc-tiers">' +
                '<div class="sc-tier"><strong>' + item.personalPrice + ' USD</strong><span>' + t.tierPersonal + '</span></div>' +
                '<div class="sc-tier"><strong>' + item.studioPrice + ' USD</strong><span>' + t.tierStudio + '</span></div>' +
              '</div>' +
            '</dd></div>' +
          '</dl>' +
        '</aside>' +
      '</div>';

    // Bind selector tabs
    hero.querySelectorAll('[data-template-tab]').forEach(btn => {
      btn.onclick = () => selectTemplate(btn.dataset.templateTab, true);
    });

    // Bind inline video controls & stage tap
    const video = $('#showcase-video');
    if (video) {
      video.addEventListener('play', () => updateInlinePlayUI(video));
      video.addEventListener('pause', () => updateInlinePlayUI(video));
      tryStartInlineVideo(video, false);
    }

    const manualBtn = $('[data-manual-play]');
    if (manualBtn && video) {
      manualBtn.onclick = e => {
        e.stopPropagation();
        userManualPlayed = true;
        tryStartInlineVideo(video, true);
      };
    }

    const inlineToggle = $('[data-inline-toggle]');
    if (inlineToggle && video) {
      inlineToggle.onclick = () => {
        userManualPlayed = true;
        if (video.paused) tryStartInlineVideo(video, true);
        else video.pause();
      };
    }

    const inlineReplay = $('[data-inline-replay]');
    if (inlineReplay && video) {
      inlineReplay.onclick = () => {
        userManualPlayed = true;
        video.currentTime = 0;
        tryStartInlineVideo(video, true);
      };
    }

    hero.querySelectorAll('[data-open-modal]').forEach(btn => {
      btn.onclick = e => {
        e.stopPropagation();
        openVideoModal(btn.dataset.openModal);
      };
    });

    const stageFrame = $('[data-stage-frame]');
    if (stageFrame) {
      stageFrame.onclick = e => {
        if (e.target.closest('button')) return;
        openVideoModal(item.id);
      };
    }

    const copyBtn = $('#showcase-copy-link');
    if (copyBtn) {
      copyBtn.onclick = () => {
        const link = buildDeepLink(item.id);
        syncUrl(item.id);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(link).catch(() => {});
        }
        copyBtn.textContent = t.copied;
        setTimeout(() => {
          if (copyBtn.isConnected) copyBtn.textContent = '🔗 ' + t.copyLink;
        }, 1800);
      };
    }
  }

  function renderCatalog() {
    const q = ($('#store-search') && $('#store-search').value || '').trim().toLowerCase();
    const items = templates.filter(p => {
      if (filter !== 'all' && p.cat !== filter) return false;
      if (!q) return true;
      const spec = t.items[p.id];
      const hay = [p.id, p.name, fullName(p), p.keywords, t.cats[p.cat], spec.short, spec.purpose].join(' ').toLowerCase();
      return hay.includes(q);
    });

    $('#store-grid').innerHTML = items.map(p => {
      const spec = t.items[p.id];
      const buyLabel = t.buyNamed(p.name, p.startPrice);
      return '<article id="item-' + p.id + '" data-store-cat="' + p.cat + '" data-store-status="sale">' +
        '<button type="button" class="shot" data-watch-modal="' + p.id + '" aria-label="' + t.watchMotion + ' · ' + fullName(p) + '">' +
          '<img loading="lazy" src="' + p.cover + '" alt="' + fullName(p) + '">' +
          '<span>▶ ' + t.watchMotion + '</span>' +
        '</button>' +
        '<div class="store-line">' +
          '<h3>' + fullName(p) + '</h3>' +
          '<small class="status-pill status-sale">' + t.priceFrom(p.startPrice) + '</small>' +
        '</div>' +
        '<p class="store-meta">' + t.cats[p.cat] + ' · ' + spec.short + '</p>' +
        '<p class="store-price">' + p.personalPrice + ' ' + t.tierPersonal + ' · ' + p.studioPrice + ' ' + t.tierStudio + '</p>' +
        '<div class="store-links">' +
          '<button type="button" class="zoom-link" data-select-top="' + p.id + '">' + t.selectTop + '</button>' +
          (p.demo ? '<a href="' + p.demo + '" target="_blank" rel="noopener">' + t.liveDemo + '</a>' : '') +
          '<a class="order" href="' + p.buy + '" target="_blank" rel="noopener">' + buyLabel + '</a>' +
        '</div>' +
      '</article>';
    }).join('') || '<p class="store-empty">' + t.empty + '</p>';

    shop.querySelectorAll('[data-filter-shop]').forEach(b =>
      b.setAttribute('aria-pressed', String(b.dataset.filterShop === filter))
    );
  }

  function renderInquirySection() {
    inquiryBlock.innerHTML =
      '<p class="inquiry-kicker">' + t.inquiryKicker + '</p>' +
      '<h3 class="inquiry-title">' + t.inquiryTitle + '</h3>' +
      '<p class="inquiry-sub">' + t.inquirySub + '</p>' +
      '<div id="inquiry-grid">' +
        inquiryCases.map(c =>
          '<article id="item-' + c.id + '" data-store-cat="' + c.cat + '" data-store-status="soon">' +
            '<button type="button" class="shot" data-zoom-cover="' + c.id + '" aria-label="' + t.viewCover + ' · ' + fullName(c) + '">' +
              '<img loading="lazy" src="' + c.cover + '" alt="' + fullName(c) + '">' +
              '<span>⤢</span>' +
            '</button>' +
            '<div class="store-line">' +
              '<h3>' + fullName(c) + '</h3>' +
              '<small class="status-pill status-soon">' + t.inquiryStatus + '</small>' +
            '</div>' +
            '<p class="store-meta">' + t.cats[c.cat] + ' · ' + t.inquiryStyles[c.id] + '</p>' +
            '<p class="store-price">' + t.inquiryPrice + '</p>' +
            '<div class="store-links">' +
              '<a href="' + c.demo + '" target="_blank" rel="noopener">' + t.liveDemo + '</a>' +
              '<a href="' + BUY_MAIL + encodeURIComponent(fullName(c) + ' custom inquiry') + '">' + t.inquiryCta + '</a>' +
            '</div>' +
          '</article>'
        ).join('') +
      '</div>';
  }

  function render() {
    const lang = document.documentElement.lang;
    t = copy[lang] || copy.en;

    renderShowcase();

    const titleEl = $('#templates-title');
    if (titleEl) titleEl.textContent = t.shopTitle;
    const subEl = $('#templates .sec-sub');
    if (subEl) subEl.textContent = t.shopSub;

    const prevQuery = ($('#store-search') && $('#store-search').value) || '';
    shop.innerHTML =
      '<div class="shop-bar">' +
        '<div class="shop-filters" role="group" aria-label="' + t.shopTitle + '">' +
          ['all', 'portfolio', 'editorial', 'interactive'].map(k =>
            '<button type="button" data-filter-shop="' + k + '">' + t.filters[k] + '</button>'
          ).join('') +
        '</div>' +
        '<input type="search" id="store-search" aria-label="' + t.search + '" placeholder="' + t.search + '">' +
      '</div>' +
      '<div id="store-grid" aria-live="polite"></div>';

    const searchEl = $('#store-search');
    searchEl.value = prevQuery;
    searchEl.oninput = renderCatalog;
    renderCatalog();
    renderInquirySection();

    tools.innerHTML =
      '<h3 class="more-title">' + t.more + '</h3>' +
      groups.map((group, g) =>
        '<details class="more-list" ' + (g === 0 ? 'open' : '') + '><summary>' + t.groups[g] + '　' + group.length + '</summary><div>' +
        group.map(n => '<a href="' + groupUrl(g, n) + '" target="_blank" rel="noopener">' + n + ' ↗</a>').join('') +
        '</div></details>'
      ).join('');
  }

  shop.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.filterShop) {
      filter = b.dataset.filterShop;
      const input = $('#store-search');
      if (input) input.value = '';
      renderCatalog();
      return;
    }
    if (b.dataset.watchModal) {
      openVideoModal(b.dataset.watchModal);
      return;
    }
    if (b.dataset.selectTop) {
      selectTemplate(b.dataset.selectTop, true);
      const topEl = $('#showcase');
      if (topEl) topEl.scrollIntoView({ behavior: shouldHoldAutoplay() ? 'auto' : 'smooth' });
    }
  };

  inquiryBlock.onclick = e => {
    const b = e.target.closest('button[data-zoom-cover]');
    if (!b) return;
    const c = inquiryCases.find(x => x.id === b.dataset.zoomCover);
    if (!c) return;
    zoomDialog.innerHTML = '<button type="button">' + t.close + ' ×</button><img alt="' + fullName(c) + '" src="' + c.cover + '">';
    zoomDialog.querySelector('button').onclick = () => zoomDialog.close();
    zoomDialog.showModal();
  };

  if (reducedMotionMQ && reducedMotionMQ.addEventListener) {
    reducedMotionMQ.addEventListener('change', () => {
      const video = $('#showcase-video');
      if (!video) return;
      if (shouldHoldAutoplay()) {
        video.pause();
        updateInlinePlayUI(video);
      } else {
        tryStartInlineVideo(video, false);
      }
    });
  }

  window.addEventListener('hashchange', () => {
    const id = resolveInitialTemplate();
    if (id !== activeId) selectTemplate(id, false);
  });

  render();
  if (shouldAutoOpenModal()) {
    openVideoModal(activeId);
  }
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
