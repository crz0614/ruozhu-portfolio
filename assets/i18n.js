/* Portfolio language switcher: en (default), ja, zh-Hant, zh-Hans, ko, es.
   Static index.html stays English; this file swaps visible text nodes at runtime. */
(function () {
  'use strict';

  var LANGS = [
    { code: 'en', native: 'English', short: 'EN', label: 'Language' },
    { code: 'ja', native: '\u65e5\u672c\u8a9e', short: 'JA', label: '\u8a00\u8a9e' },
    { code: 'zh-Hant', native: '\u7e41\u9ad4\u4e2d\u6587', short: '繁', label: '\u8a9e\u8a00' },
    { code: 'zh-Hans', native: '\u7b80\u4f53\u4e2d\u6587', short: '简', label: '\u8bed\u8a00' },
    { code: 'ko', native: '\ud55c\uad6d\uc5b4', short: 'KO', label: '\uc5b8\uc5b4' },
    { code: 'es', native: 'Espa\u00f1ol', short: 'ES', label: 'Idioma' }
  ];
  var CODES = LANGS.map(function (l) { return l.code; });
  var STORE_KEY = 'portfolio_lang';

  /* ---------- Dictionaries: English source string -> translation ---------- */
  var DICT = {};

  DICT.ja = {
    "Vesper Chen, back to top": "Vesper Chen、トップへ戻る",
    "Primary navigation": "メインナビゲーション",
    "Work": "実績",
    "Services": "サービス",
    "Demos": "デモ",
    "Practice": "専門領域",
    "Approach": "アプローチ",
    "Contact": "お問い合わせ",
    "Email a brief": "概要をメールで送る",
    "Open menu": "メニューを開く",
    "Close menu": "メニューを閉じる",
    "Software & AI Engineer · Available for custom builds": "ソフトウェア＆AIエンジニア · カスタム開発のご依頼を受付中",
    "Developer tools, payment flows and automation.": "開発者ツール、決済フロー、業務自動化。",
    "Built to be inspected.": "検証できる形で構築します。",
    "I build payment flows, CRM and data integrations, operational automation and small developer tools, with real backends, persistent state, tests and explicit failure paths. Every project below links to its source or a live demo.": "決済フロー、CRM・データ連携、業務自動化、小規模な開発者ツールを、実際に動くバックエンド、永続化された状態、テスト、明示的な失敗処理とともに構築します。以下の各プロジェクトには、ソースコードまたはライブデモへのリンクがあります。",
    "See selected work": "実績を見る",
    "12 projects": "12件のプロジェクト",
    "Email a project brief": "プロジェクト概要をメールで送る",
    "How I work": "仕事の進め方",
    "Independent developer": "個人開発者",
    "Source + tests": "ソース＋テスト",
    "Remote / async": "リモート／非同期",
    "vesper chen · selected work": "vesper chen · 主な実績",
    "New: proxy templates & diagnostics": "新着：プロキシテンプレート＆診断ツール",
    "Proxy storefront & reseller dashboard": "プロキシ販売サイト＆リセラー管理画面",
    "Live demo": "ライブデモ",
    "Proxy log diagnosis": "プロキシログ診断",
    "Proxy environment audit": "プロキシ環境の監査",
    "SOCKS5 DNS leak check": "SOCKS5 DNSリーク検査",
    "Developer tools & backend systems": "開発者ツール＆バックエンドシステム",
    "failpack, wt-slot, Payout Reconciler and more": "failpack、wt-slot、Payout Reconciler など",
    "See all": "すべて見る",
    "Handover": "引き渡し",
    "Working stack": "使用技術",
    "Selected work": "主な実績",
    "Tools and systems you can open and check": "開いて確かめられるツールとシステム",
    "No invented clients or vanity metrics. Open the product, read the source and check the engineering decisions.": "架空の顧客や見栄えだけの指標はありません。製品を開き、ソースを読み、技術的な判断を確かめてください。",
    "Filter selected work": "実績を絞り込む",
    "All": "すべて",
    "Proxy diagnostics": "プロキシ診断",
    "Developer tools": "開発者ツール",
    "Backend & automation": "バックエンド＆自動化",
    "Featured template": "注目のテンプレート",
    "B2B PROXY STOREFRONT & RESELLER DASHBOARD": "B2Bプロキシ販売サイト＆リセラー管理画面",
    "Commercial Next.js + TypeScript + Tailwind template suite bundling a B2B proxy storefront, white-label customer dashboard, billing flow and reseller admin behind a replaceable provider adapter.": "B2Bプロキシ販売サイト、ホワイトラベルの顧客ダッシュボード、請求フロー、リセラー管理画面を、差し替え可能なプロバイダーアダプターの背後にまとめた、商用の Next.js + TypeScript + Tailwind テンプレートスイートです。",
    "Get template ($99)": "テンプレートを購入（$99）",
    "Proxy diagnostics · new": "プロキシ診断 · 新着",
    "Source": "ソース",
    "CI log compaction": "CIログの圧縮",
    "Zero-dependency Node.js CLI that compresses noisy CI logs into compact, secret-redacted debug packets for Claude Code and Cursor. Keeps the failing step and primary error.": "ノイズの多いCIログを、Claude Code や Cursor 向けのコンパクトで機密情報を除去したデバッグパケットに圧縮する、依存関係ゼロの Node.js CLI です。失敗したステップと主要なエラーを保持します。",
    "Playground": "プレイグラウンド",
    "Source & tests": "ソース＆テスト",
    "Worktree isolation": "ワークツリーの分離",
    "Payout reconciliation": "入金照合",
    "Local browser tool that reconciles Stripe, PayPal and Wise payout CSVs against invoices, flags duplicates, unmatched payouts and fee or FX gaps, and exports audit reports. Files never leave the browser.": "Stripe、PayPal、Wise の入金CSVを請求書と照合し、重複、未照合の入金、手数料や為替の差異を検出し、監査レポートを出力するローカルブラウザツールです。ファイルがブラウザの外に出ることはありません。",
    "Live tool": "ライブツール",
    "Webhook debugging": "Webhookデバッグ",
    "Live lab": "ライブラボ",
    "Backend & product systems": "バックエンド＆プロダクトシステム",
    "Marketplace payments": "マーケットプレイス決済",
    "Service publishing, discovery and search on Supabase Edge with persistent PostgreSQL, row-level security and server-managed sessions.": "Supabase Edge 上で、永続化された PostgreSQL、行レベルセキュリティ、サーバー管理のセッションにより、サービスの公開・発見・検索を実現します。",
    "Payments stay disabled pending refund work and real Stripe tests.": "返金処理と実際の Stripe テストが完了するまで、決済は無効のままです。",
    "Live service": "ライブサービス",
    "Source & runbook": "ソース＆運用手順",
    "Commerce operations": "コマース運用",
    "Normalizes official order and inventory exports from seven commerce channels into one auditable workspace, with canonical order states, low-stock alerts and a reconciliation queue.": "7つの販売チャネルから出力された公式の注文・在庫データを、標準化された注文ステータス、在庫僅少アラート、照合キューを備えた監査可能な1つのワークスペースに正規化します。",
    "Direct channel APIs stay disabled until real merchant authorization.": "実際のマーチャント認証が得られるまで、各チャネルのAPIへの直接接続は無効のままです。",
    "Live console": "ライブコンソール",
    "WordPress to CRM": "WordPressからCRMへ",
    "Turns WordPress leads and CSV records into CRM-ready data without duplicate contacts or silent failures, with HMAC verification, idempotency and bounded retries.": "HMAC検証、冪等性、回数制限付きリトライにより、WordPress のリードやCSVレコードを、連絡先の重複や検知されない失敗なしにCRM向けデータへ変換します。",
    "External WordPress-to-CRM acceptance still needs staging credentials.": "外部の WordPress から CRM への受け入れ検証には、まだステージング環境の認証情報が必要です。",
    "Source & setup": "ソース＆セットアップ",
    "Opportunity pipeline": "案件パイプライン",
    "Converts scattered public opportunities into a durable, auditable application pipeline with server persistence, stage transitions and bounded audit history.": "散在する公開案件を、サーバー側での永続化、ステージ遷移、上限付きの監査履歴を備えた、永続的で監査可能な応募パイプラインに変換します。",
    "Live preview": "ライブプレビュー",
    "Custom development · Freelance services": "カスタム開発 · フリーランスサービス",
    "Need something built?": "開発したいものはありますか？",
    "If it involves code, let’s talk.": "コードが関わることなら、ぜひご相談ください。",
    "I take on custom software projects for founders, teams and independent businesses: from a new website or app to backend systems, integrations and fixes on an existing codebase. Tell me what you want to build or improve, and I will reply with a clear view of scope and next steps.": "創業者、チーム、個人事業主の皆さま向けに、新規のWebサイトやアプリから、バックエンドシステム、外部連携、既存コードの修正まで、カスタムソフトウェア開発を請け負います。作りたいものや改善したい点をお知らせいただければ、スコープと次のステップを明確にしてご返信します。",
    "Discuss your project": "プロジェクトについて相談する",
    "Copy email address": "メールアドレスをコピー",
    "Copy": "コピー",
    "Copied": "コピーしました",
    "Press Ctrl+C to copy": "Ctrl+C でコピーしてください",
    "Choose a project type": "プロジェクトの種類を選択",
    "Pick one to preview typical deliverables and pre-fill your inquiry email.": "選択すると、一般的な成果物をプレビューし、お問い合わせメールに内容を自動入力します。",
    "Websites": "Webサイト",
    "Web & mobile apps": "Web・モバイルアプリ",
    "Backend & APIs": "バックエンド＆API",
    "Integrations": "外部連携",
    "Proxy tooling": "プロキシツール",
    "Automation & fixes": "自動化＆修正",
    "Other / Custom coding": "その他／カスタム開発",
    "Selected": "選択中",
    "Custom websites & storefronts": "カスタムWebサイト＆ストアフロント",
    "Marketing sites, landing pages, product and proxy storefronts, and portfolio or business sites that load fast and are easy to maintain.": "表示が速く保守しやすい、マーケティングサイト、ランディングページ、商品やプロキシの販売サイト、ポートフォリオや企業サイトを制作します。",
    "Full-stack web apps, dashboards, client portals and mobile-friendly app experiences built with React, Next.js and TypeScript.": "React、Next.js、TypeScript で構築する、フルスタックのWebアプリ、ダッシュボード、顧客ポータル、モバイル対応のアプリ体験を開発します。",
    "Backend, APIs & databases": "バックエンド、API＆データベース",
    "REST APIs, authentication, background jobs and data models on Node.js, PostgreSQL and Supabase, with explicit error and failure handling.": "Node.js、PostgreSQL、Supabase 上で、明示的なエラー・失敗処理を備えた REST API、認証、バックグラウンドジョブ、データモデルを構築します。",
    "Integrations & payments": "外部連携＆決済",
    "Third-party API integrations, webhooks, payment and checkout flows, CRM and data sync between the tools your business already uses.": "サードパーティAPI連携、Webhook、決済・チェックアウトフロー、すでにお使いのツール間のCRM・データ同期を実装します。",
    "Proxy & network tooling": "プロキシ＆ネットワークツール",
    "Proxy management dashboards, HTTP and SOCKS5 tooling, diagnostics and internal admin panels for network-heavy products.": "ネットワーク依存度の高いプロダクト向けに、プロキシ管理ダッシュボード、HTTP／SOCKS5ツール、診断機能、社内管理画面を開発します。",
    "Automation, fixes & deployment": "自動化、修正＆デプロイ",
    "Automation scripts, workflow tooling, bug fixes, performance work, CI setup and deployments for projects that are already running.": "すでに稼働しているプロジェクト向けに、自動化スクリプト、ワークフローツール、バグ修正、パフォーマンス改善、CI構築、デプロイを行います。",
    "Any coding work": "あらゆるコーディング作業",
    "Something not listed?": "一覧にない内容ですか？",
    "If your project involves writing, shipping or fixing production code, feel free to reach out and describe it.": "本番コードの作成、リリース、修正が関わるプロジェクトであれば、お気軽にご連絡のうえ内容をお聞かせください。",
    "Selected project type": "選択中のプロジェクト種別",
    "Typical deliverables": "一般的な成果物",
    "Typical stack": "一般的な技術スタック",
    "Opens your email app with this project type filled in.": "このプロジェクト種別が入力された状態でメールアプリが開きます。",
    "How a project starts": "プロジェクトの始め方",
    "Step 01": "ステップ 01",
    "Clarify scope first": "まずスコープを明確に",
    "We talk through the goal, current setup, constraints and timeline before any estimate.": "お見積りの前に、目標、現在の構成、制約、スケジュールについて話し合います。",
    "Step 02": "ステップ 02",
    "Written scope & acceptance criteria": "書面でのスコープと受け入れ基準",
    "Deliverables, milestones and how each one is checked are agreed in writing before work begins.": "成果物、マイルストーン、それぞれの確認方法を、作業開始前に書面で合意します。",
    "Step 03": "ステップ 03",
    "Milestone delivery & clean handoff": "マイルストーンごとの納品と確実な引き渡し",
    "Work proceeds milestone by milestone through escrow or agreed funding, ending with source, docs and a documented handoff.": "エスクローまたは合意した支払い方法のもとでマイルストーンごとに作業を進め、ソース、ドキュメント、記録された引き渡しで完了します。",
    "Interactive demos": "インタラクティブデモ",
    "Business workflows you can try before a call": "打ち合わせ前に試せる業務ワークフロー",
    "Six client-side demos for founders, operators and service businesses. Sample data stays in the browser and is labeled as demo data.": "創業者、運営担当者、サービス事業者向けの、クライアントサイドで動く6つのデモです。サンプルデータはブラウザ内にとどまり、デモデータとして明示されています。",
    "AI Quote & Scope Intake Portal": "AI見積り・スコープ受付ポータル",
    "Pick a project type, describe the outcome and toggle integrations to get a scope breakdown, milestone timeline and labeled estimate range.": "プロジェクト種別を選び、求める成果を記述し、連携を切り替えると、スコープの内訳、マイルストーンのタイムライン、明示された見積り範囲が表示されます。",
    "Open demo": "デモを開く",
    "E-commerce AI Support & Order Ops Desk": "EC向けAIサポート・注文運用デスク",
    "Sample multilingual tickets with intent triage, reply drafts and a refund or exchange audit trail.": "意図の振り分け、返信の下書き、返金・交換の監査履歴を備えた、多言語のサンプルチケットです。",
    "Client Delivery & Milestone Portal": "クライアント向け納品・マイルストーンポータル",
    "A sample agency workspace with phase toggles, deliverable sign-off, a change-request log and an invoice schedule preview.": "フェーズの切り替え、成果物の承認、変更依頼ログ、請求スケジュールのプレビューを備えた、代理店向けのサンプルワークスペースです。",
    "AI Contract & PDF Risk Reviewer": "AI契約書・PDFリスクレビュー",
    "Highlights risky terms in sample agreements, extracts dates and amounts, and drafts side-by-side redlines.": "サンプル契約書のリスキーな条項を強調し、日付や金額を抽出し、並べて比較できる修正案を作成します。",
    "AI Lead Scoring & Outreach CRM Desk": "AIリードスコアリング・営業CRMデスク",
    "Filter fictional sample leads by industry, budget signal and fit score, then generate a three-step outreach sequence.": "架空のサンプルリードを業種、予算の兆候、適合スコアで絞り込み、3ステップの営業シーケンスを生成します。",
    "Booking Calendar & Checkout Flow": "予約カレンダー＆チェックアウトフロー",
    "A mobile-first sample flow: service, calendar slot, add-ons, simulated checkout with no card fields, and a receipt.": "モバイルファーストのサンプルフロー：サービス選択、カレンダーの枠、追加オプション、カード入力欄のない模擬チェックアウト、領収書。",
    "What I build, and how to start": "作れるものと、始め方",
    "Practical systems with explicit boundaries, observable behavior and a clear path from requirement to verification.": "明確な境界、観測可能な動作、要件から検証までの明快な道筋を備えた実用的なシステムを構築します。",
    "Capabilities": "対応できること",
    "Developer tooling": "開発者向けツール",
    "CI diagnosis, proxy and environment debugging, policy boundaries and review-safe GitHub automation.": "CI診断、プロキシ・環境のデバッグ、ポリシー境界、レビューに安全な GitHub 自動化。",
    "Backend systems": "バックエンドシステム",
    "Typed APIs, PostgreSQL state, task queues, concurrency, retries and operational metrics.": "型付きAPI、PostgreSQL による状態管理、タスクキュー、並行処理、リトライ、運用メトリクス。",
    "Automation": "自動化",
    "API integrations, browser execution, resumable tasks and evidence-backed completion checks.": "API連携、ブラウザ操作、再開可能なタスク、証跡に基づく完了チェック。",
    "AI workflows": "AIワークフロー",
    "Structured generation, classification, translation, retrieval-oriented flows and human approval gates.": "構造化生成、分類、翻訳、検索指向のフロー、人による承認ゲート。",
    "Scoped first milestones": "スコープを絞った最初のマイルストーン",
    "Integration rescue": "連携トラブルの修復",
    "2–4 days": "2〜4日",
    "Fix a broken API, webhook, WordPress connector or deployment without rewriting the whole system. Patch, regression tests and rollback notes.": "システム全体を書き直すことなく、壊れたAPI、Webhook、WordPress連携、デプロイを修正します。パッチ、回帰テスト、ロールバック手順を含みます。",
    "Workflow automation": "ワークフロー自動化",
    "5–10 days": "5〜10日",
    "Replace repeated spreadsheet, CRM, email or file-handling work with a persistent, observable flow with retries, logs and alerts.": "繰り返しているスプレッドシート、CRM、メール、ファイル処理の作業を、リトライ、ログ、アラートを備えた永続的で観測可能なフローに置き換えます。",
    "Payment / API foundation": "決済／APIの基盤",
    "7–14 days": "7〜14日",
    "A bounded first release around authentication, orders, Stripe, webhooks and admin operations, including refund and failure paths.": "認証、注文、Stripe、Webhook、管理操作を中心に、返金や失敗時の処理も含めた、範囲を限定した最初のリリースです。",
    "Each starts with one funded milestone, objective acceptance criteria and a documented handoff.": "いずれも、資金が確保された1つのマイルストーン、客観的な受け入れ基準、文書化された引き渡しから始まります。",
    "Evidence before claims": "主張より先に証拠を",
    "A feature is complete only when its behavior can be inspected. Private credentials and personal records stay outside public repositories.": "機能は、その動作を確認できて初めて完成とみなします。非公開の認証情報や個人の記録は、公開リポジトリの外に置きます。",
    "Define the boundary": "境界を定義する",
    "State what the system does, what it cannot do and where human approval remains required.": "システムができること、できないこと、人の承認が必要な箇所を明示します。",
    "Make failure observable": "失敗を観測可能にする",
    "Source health, logs, status transitions and evidence are part of the product, not hidden detail.": "ソースの状態、ログ、ステータス遷移、証跡は、隠れた詳細ではなくプロダクトの一部です。",
    "Ship reviewable work": "レビュー可能な成果物を届ける",
    "Deliver source, documentation, automated checks and a working surface whenever the project supports one.": "ソース、ドキュメント、自動チェック、そしてプロジェクトが可能であれば動作する画面やツールを納品します。",
    "Bring the business problem.": "ビジネス上の課題をお聞かせください。",
    "Get a scoped milestone.": "スコープを定めたマイルストーンをご提案します。",
    "Send the current system, the desired outcome, the deadline and a budget range. I reply with scope boundaries, milestones and acceptance criteria.": "現在のシステム、目指す成果、期限、予算の目安をお送りください。スコープの範囲、マイルストーン、受け入れ基準を添えてご返信します。",
    "Project info": "プロジェクト情報",
    "Developer & Maintainer of this portfolio project.": "このポートフォリオプロジェクトの開発者兼メンテナー。",
    "Developer tools, payment flows and automation, with source and tests you can inspect.": "検証できるソースとテストを備えた、開発者ツール、決済フロー、自動化。",
    "All selected work": "すべての実績",
    "Explore": "サイト内を見る",
    "Custom development": "カスタム開発",
    "Project inquiry form": "プロジェクト問い合わせフォーム",
    "Back to top ↑": "トップへ戻る ↑",
    "Templates": "テンプレート",
    "Projects": "プロジェクト",
    "Full-stack engineer · Available for custom builds": "フルスタックエンジニア · カスタム開発のご依頼を受付中",
    "Commercial template suites and custom full-stack systems.": "商用テンプレートスイートとカスタムのフルスタックシステム。",
    "I build production-ready Next.js template suites and custom full-stack systems, with real backends, persistent state, tests and explicit failure paths. Every flagship below links to its source, a live demo or a license.": "本番投入できる Next.js テンプレートスイートと、カスタムのフルスタックシステムを構築します。実際のバックエンド、永続化された状態、テスト、明示的な失敗経路を備えています。以下の主要プロジェクトは、ソース、ライブデモ、またはライセンスにリンクしています。",
    "Explore the two zones": "2つのゾーンを見る",
    "Two flagship zones": "2つの主要ゾーン",
    "Commercial template suite": "商用テンプレートスイート",
    "HTTP/SOCKS5 proxy orchestration": "HTTP/SOCKS5プロキシのオーケストレーション",
    "Deployment diagnosis & recovery": "デプロイ障害の診断と復旧",
    "Webhook & data synchronization": "Webhook＆データ同期",
    "Remote-work workspace": "リモートワーク用ワークスペース",
    "Commercial template suites": "商用テンプレートスイート",
    "Production-ready suites you can launch and license": "すぐに公開でき、ライセンス提供される本番対応スイート",
    "Multi-surface Next.js + Tailwind commercial template suites, shipped with a live demo and a source license.": "複数の画面で構成される Next.js + Tailwind の商用テンプレートスイートです。ライブデモとソースライセンス付きで提供します。",
    "Flagship suite": "フラッグシップスイート",
    "B2B proxy storefront": "B2Bプロキシ販売サイト",
    "White-label customer dashboard": "ホワイトラベルの顧客ダッシュボード",
    "Billing flow": "請求フロー",
    "Reseller admin": "リセラー管理画面",
    "Storefront · Dashboard · Admin": "販売サイト · ダッシュボード · 管理画面",
    "ProxyGrid Template is the suite available today. This zone grows as new licensed suites are released.": "現在提供中のスイートは ProxyGrid Template です。新しいライセンススイートのリリースに合わせて、このゾーンを拡充していきます。",
    "Custom full-stack projects": "カスタムフルスタックプロジェクト",
    "Full-stack systems built end to end": "エンドツーエンドで構築したフルスタックシステム",
    "Four flagship engineering builds across proxy infrastructure, deployment recovery, data sync and remote-work workflows. No invented clients or vanity metrics.": "プロキシ基盤、デプロイ復旧、データ同期、リモートワークのワークフローにわたる、4つの主要なエンジニアリングプロジェクトです。架空の顧客や見栄えだけの指標はありません。",
    "Proxy traffic orchestration": "プロキシトラフィックのオーケストレーション",
    "Distributes and manages HTTP and SOCKS5 proxy traffic with Python asyncio, Squid and Linux networking, operated through a bilingual admin dashboard.": "Python asyncio、Squid、Linuxネットワークを用いて HTTP および SOCKS5 プロキシのトラフィックを分散・管理し、バイリンガルの管理ダッシュボードから運用できます。",
    "Source not published": "ソースは非公開",
    "Ask about this build": "この開発について問い合わせる",
    "Diagnoses software deployment failures and supports recovery, with a PostgreSQL queue, recoverable worker leases, disposable network-disabled Docker workspaces and approval-gated fixes.": "ソフトウェアのデプロイ失敗を診断し、復旧を支援します。PostgreSQL のキュー、復旧可能なワーカーリース、ネットワークを無効化した使い捨ての Docker ワークスペース、承認制の修正を備えています。",
    "Source & docs": "ソース＆ドキュメント",
    "Remote opportunity and application workbench that collects remote jobs and paid projects from multiple sources, drafts application materials grounded in verified profile facts, and tracks submissions with persistent PostgreSQL state and human-confirmation pauses.": "複数のソースからリモート求人や有償案件を収集し、確認済みのプロフィール情報に基づいて応募書類の下書きを作成し、永続化された PostgreSQL の状態と人による確認の一時停止を伴って応募状況を追跡する、リモート案件・応募ワークベンチです。",
    "Commercial template suites and custom full-stack systems, built to be inspected.": "検証できる形で構築した、商用テンプレートスイートとカスタムのフルスタックシステム。",
    "Open-source tools on GitHub": "GitHubのオープンソースツール",
  };

  DICT['zh-Hant'] = {
    "Vesper Chen, back to top": "Vesper Chen，回到頂部",
    "Primary navigation": "主導覽",
    "Work": "作品",
    "Services": "服務",
    "Demos": "示範",
    "Practice": "專業領域",
    "Approach": "方法",
    "Contact": "聯絡",
    "Email a brief": "以郵件說明需求",
    "Open menu": "開啟選單",
    "Close menu": "關閉選單",
    "Software & AI Engineer · Available for custom builds": "軟體與 AI 工程師 · 接受客製化開發委託",
    "Developer tools, payment flows and automation.": "開發者工具、支付流程與自動化。",
    "Built to be inspected.": "打造得經得起檢視。",
    "I build payment flows, CRM and data integrations, operational automation and small developer tools, with real backends, persistent state, tests and explicit failure paths. Every project below links to its source or a live demo.": "我開發支付流程、CRM 與資料整合、營運自動化以及小型開發者工具，並搭配真實的後端、持久化狀態、測試與明確的失敗處理。下方每個專案都附有原始碼或線上示範的連結。",
    "See selected work": "查看精選作品",
    "12 projects": "12 個專案",
    "Email a project brief": "以郵件寄送專案說明",
    "How I work": "合作方式",
    "Independent developer": "獨立開發者",
    "Source + tests": "原始碼＋測試",
    "Remote / async": "遠端／非同步",
    "vesper chen · selected work": "vesper chen · 精選作品",
    "New: proxy templates & diagnostics": "新作：代理範本與診斷工具",
    "Proxy storefront & reseller dashboard": "代理商店與經銷商後台",
    "Live demo": "線上示範",
    "Proxy log diagnosis": "代理日誌診斷",
    "Proxy environment audit": "代理環境稽核",
    "SOCKS5 DNS leak check": "SOCKS5 DNS 洩漏檢查",
    "Developer tools & backend systems": "開發者工具與後端系統",
    "failpack, wt-slot, Payout Reconciler and more": "failpack、wt-slot、Payout Reconciler 等",
    "See all": "查看全部",
    "Handover": "交付",
    "Working stack": "常用技術",
    "Selected work": "精選作品",
    "Tools and systems you can open and check": "可以打開並親自檢查的工具與系統",
    "No invented clients or vanity metrics. Open the product, read the source and check the engineering decisions.": "沒有虛構的客戶或虛榮指標。打開產品、閱讀原始碼，並檢視其中的工程決策。",
    "Filter selected work": "篩選精選作品",
    "All": "全部",
    "Proxy diagnostics": "代理診斷",
    "Developer tools": "開發者工具",
    "Backend & automation": "後端與自動化",
    "Featured template": "精選範本",
    "B2B PROXY STOREFRONT & RESELLER DASHBOARD": "B2B 代理商店與經銷商後台",
    "Commercial Next.js + TypeScript + Tailwind template suite bundling a B2B proxy storefront, white-label customer dashboard, billing flow and reseller admin behind a replaceable provider adapter.": "商用的 Next.js + TypeScript + Tailwind 範本套件，將 B2B 代理商店、白標客戶後台、帳單流程與經銷商管理整合在可替換的供應商轉接層之後。",
    "Get template ($99)": "購買範本（$99）",
    "Proxy diagnostics · new": "代理診斷 · 新作",
    "Source": "原始碼",
    "CI log compaction": "CI 日誌壓縮",
    "Zero-dependency Node.js CLI that compresses noisy CI logs into compact, secret-redacted debug packets for Claude Code and Cursor. Keeps the failing step and primary error.": "零依賴的 Node.js CLI，將雜亂的 CI 日誌壓縮成精簡且已遮蔽機密的除錯封包，供 Claude Code 與 Cursor 使用。保留失敗步驟與主要錯誤。",
    "Playground": "互動試驗場",
    "Source & tests": "原始碼與測試",
    "Worktree isolation": "Worktree 隔離",
    "Payout reconciliation": "撥款對帳",
    "Local browser tool that reconciles Stripe, PayPal and Wise payout CSVs against invoices, flags duplicates, unmatched payouts and fee or FX gaps, and exports audit reports. Files never leave the browser.": "在本機瀏覽器中執行的工具，將 Stripe、PayPal 與 Wise 的撥款 CSV 與發票對帳，標示重複、未匹配的撥款以及手續費或匯率差異，並匯出稽核報告。檔案不會離開瀏覽器。",
    "Live tool": "線上工具",
    "Webhook debugging": "Webhook 除錯",
    "Live lab": "線上實驗室",
    "Backend & product systems": "後端與產品系統",
    "Marketplace payments": "市集支付",
    "Service publishing, discovery and search on Supabase Edge with persistent PostgreSQL, row-level security and server-managed sessions.": "在 Supabase Edge 上實現服務發布、探索與搜尋，搭配持久化的 PostgreSQL、資料列層級安全性與伺服器管理的工作階段。",
    "Payments stay disabled pending refund work and real Stripe tests.": "在退款功能完成並通過真實 Stripe 測試之前，支付功能維持停用。",
    "Live service": "線上服務",
    "Source & runbook": "原始碼與維運手冊",
    "Commerce operations": "電商營運",
    "Normalizes official order and inventory exports from seven commerce channels into one auditable workspace, with canonical order states, low-stock alerts and a reconciliation queue.": "將七個電商通路的官方訂單與庫存匯出資料，正規化到一個可稽核的工作區，並具備標準化訂單狀態、低庫存警示與對帳佇列。",
    "Direct channel APIs stay disabled until real merchant authorization.": "在取得真實商家授權之前，各通路 API 的直接串接維持停用。",
    "Live console": "線上控制台",
    "WordPress to CRM": "WordPress 到 CRM",
    "Turns WordPress leads and CSV records into CRM-ready data without duplicate contacts or silent failures, with HMAC verification, idempotency and bounded retries.": "透過 HMAC 驗證、冪等性與有限次數的重試，將 WordPress 潛在客戶與 CSV 記錄轉換為可供 CRM 使用的資料，不會產生重複聯絡人或無聲失敗。",
    "External WordPress-to-CRM acceptance still needs staging credentials.": "外部 WordPress 到 CRM 的驗收仍需要測試環境的憑證。",
    "Source & setup": "原始碼與設定",
    "Opportunity pipeline": "機會管道",
    "Converts scattered public opportunities into a durable, auditable application pipeline with server persistence, stage transitions and bounded audit history.": "將分散的公開機會轉換為持久且可稽核的申請管道，具備伺服器端持久化、階段轉換與有上限的稽核紀錄。",
    "Live preview": "線上預覽",
    "Custom development · Freelance services": "客製化開發 · 接案服務",
    "Need something built?": "需要開發些什麼嗎？",
    "If it involves code, let’s talk.": "只要與寫程式有關，都歡迎聊聊。",
    "I take on custom software projects for founders, teams and independent businesses: from a new website or app to backend systems, integrations and fixes on an existing codebase. Tell me what you want to build or improve, and I will reply with a clear view of scope and next steps.": "我為創辦人、團隊與獨立企業承接客製化軟體專案：從新的網站或 App，到後端系統、整合，以及現有程式碼的修正。告訴我你想打造或改進的內容，我會回覆清楚的範圍與後續步驟。",
    "Discuss your project": "討論你的專案",
    "Copy email address": "複製電子郵件地址",
    "Copy": "複製",
    "Copied": "已複製",
    "Press Ctrl+C to copy": "請按 Ctrl+C 複製",
    "Choose a project type": "選擇專案類型",
    "Pick one to preview typical deliverables and pre-fill your inquiry email.": "選擇一項即可預覽常見交付內容，並自動填入詢問郵件。",
    "Websites": "網站",
    "Web & mobile apps": "網頁與行動 App",
    "Backend & APIs": "後端與 API",
    "Integrations": "整合",
    "Proxy tooling": "代理工具",
    "Automation & fixes": "自動化與修正",
    "Other / Custom coding": "其他／客製化程式開發",
    "Selected": "已選擇",
    "Custom websites & storefronts": "客製化網站與商店",
    "Marketing sites, landing pages, product and proxy storefronts, and portfolio or business sites that load fast and are easy to maintain.": "載入快速且易於維護的行銷網站、登陸頁、商品與代理商店，以及作品集或企業網站。",
    "Full-stack web apps, dashboards, client portals and mobile-friendly app experiences built with React, Next.js and TypeScript.": "以 React、Next.js 與 TypeScript 打造的全端網頁應用、儀表板、客戶入口，以及適合行動裝置的 App 體驗。",
    "Backend, APIs & databases": "後端、API 與資料庫",
    "REST APIs, authentication, background jobs and data models on Node.js, PostgreSQL and Supabase, with explicit error and failure handling.": "在 Node.js、PostgreSQL 與 Supabase 上建置 REST API、身分驗證、背景工作與資料模型，並具備明確的錯誤與失敗處理。",
    "Integrations & payments": "整合與支付",
    "Third-party API integrations, webhooks, payment and checkout flows, CRM and data sync between the tools your business already uses.": "第三方 API 整合、Webhook、支付與結帳流程，以及你業務現有工具之間的 CRM 與資料同步。",
    "Proxy & network tooling": "代理與網路工具",
    "Proxy management dashboards, HTTP and SOCKS5 tooling, diagnostics and internal admin panels for network-heavy products.": "為高度依賴網路的產品打造代理管理後台、HTTP 與 SOCKS5 工具、診斷功能與內部管理面板。",
    "Automation, fixes & deployment": "自動化、修正與部署",
    "Automation scripts, workflow tooling, bug fixes, performance work, CI setup and deployments for projects that are already running.": "為已在運行的專案提供自動化腳本、工作流程工具、錯誤修正、效能優化、CI 設定與部署。",
    "Any coding work": "任何程式開發工作",
    "Something not listed?": "沒有列出你的需求？",
    "If your project involves writing, shipping or fixing production code, feel free to reach out and describe it.": "如果你的專案涉及撰寫、交付或修正正式環境的程式碼，歡迎聯絡我並說明需求。",
    "Selected project type": "已選擇的專案類型",
    "Typical deliverables": "常見交付內容",
    "Typical stack": "常用技術",
    "Opens your email app with this project type filled in.": "會開啟你的郵件 App，並已填入此專案類型。",
    "How a project starts": "專案如何開始",
    "Step 01": "步驟 01",
    "Clarify scope first": "先釐清範圍",
    "We talk through the goal, current setup, constraints and timeline before any estimate.": "在提出任何估價之前，我們會先討論目標、現有架構、限制與時程。",
    "Step 02": "步驟 02",
    "Written scope & acceptance criteria": "書面範圍與驗收標準",
    "Deliverables, milestones and how each one is checked are agreed in writing before work begins.": "交付內容、里程碑以及各項的檢查方式，都會在開始工作前以書面確認。",
    "Step 03": "步驟 03",
    "Milestone delivery & clean handoff": "按里程碑交付與完整交接",
    "Work proceeds milestone by milestone through escrow or agreed funding, ending with source, docs and a documented handoff.": "透過託管付款或約定的付款方式，按里程碑推進工作，最後交付原始碼、文件與有紀錄的交接。",
    "Interactive demos": "互動示範",
    "Business workflows you can try before a call": "通話前就能試用的業務流程",
    "Six client-side demos for founders, operators and service businesses. Sample data stays in the browser and is labeled as demo data.": "為創辦人、營運人員與服務型企業準備的六個前端示範。範例資料只保留在瀏覽器中，並標示為示範資料。",
    "AI Quote & Scope Intake Portal": "AI 報價與需求範圍收集入口",
    "Pick a project type, describe the outcome and toggle integrations to get a scope breakdown, milestone timeline and labeled estimate range.": "選擇專案類型、描述期望成果並切換整合項目，即可取得範圍拆解、里程碑時程與標示清楚的估價區間。",
    "Open demo": "開啟示範",
    "E-commerce AI Support & Order Ops Desk": "電商 AI 客服與訂單營運台",
    "Sample multilingual tickets with intent triage, reply drafts and a refund or exchange audit trail.": "多語言範例工單，具備意圖分流、回覆草稿，以及退款或換貨的稽核紀錄。",
    "Client Delivery & Milestone Portal": "客戶交付與里程碑入口",
    "A sample agency workspace with phase toggles, deliverable sign-off, a change-request log and an invoice schedule preview.": "代理商範例工作區，包含階段切換、交付物簽核、變更請求紀錄與發票時程預覽。",
    "AI Contract & PDF Risk Reviewer": "AI 合約與 PDF 風險審查",
    "Highlights risky terms in sample agreements, extracts dates and amounts, and drafts side-by-side redlines.": "標示範例合約中的風險條款、擷取日期與金額，並產生可並排比較的修訂草稿。",
    "AI Lead Scoring & Outreach CRM Desk": "AI 潛在客戶評分與開發 CRM 工作台",
    "Filter fictional sample leads by industry, budget signal and fit score, then generate a three-step outreach sequence.": "依產業、預算訊號與契合度分數篩選虛構的範例潛在客戶，並產生三步驟的開發聯繫序列。",
    "Booking Calendar & Checkout Flow": "預約行事曆與結帳流程",
    "A mobile-first sample flow: service, calendar slot, add-ons, simulated checkout with no card fields, and a receipt.": "行動優先的範例流程：選擇服務、行事曆時段、加購項目、沒有信用卡欄位的模擬結帳，以及收據。",
    "What I build, and how to start": "我能打造什麼，以及如何開始",
    "Practical systems with explicit boundaries, observable behavior and a clear path from requirement to verification.": "具備明確邊界、可觀測行為，以及從需求到驗證清晰路徑的實用系統。",
    "Capabilities": "專業能力",
    "Developer tooling": "開發者工具",
    "CI diagnosis, proxy and environment debugging, policy boundaries and review-safe GitHub automation.": "CI 診斷、代理與環境除錯、政策邊界，以及對審查安全的 GitHub 自動化。",
    "Backend systems": "後端系統",
    "Typed APIs, PostgreSQL state, task queues, concurrency, retries and operational metrics.": "具型別的 API、PostgreSQL 狀態、任務佇列、並行處理、重試與營運指標。",
    "Automation": "自動化",
    "API integrations, browser execution, resumable tasks and evidence-backed completion checks.": "API 整合、瀏覽器自動化執行、可續跑的任務，以及有證據支持的完成檢查。",
    "AI workflows": "AI 工作流程",
    "Structured generation, classification, translation, retrieval-oriented flows and human approval gates.": "結構化生成、分類、翻譯、以檢索為導向的流程，以及人工審核關卡。",
    "Scoped first milestones": "範圍明確的首個里程碑",
    "Integration rescue": "整合問題修復",
    "2–4 days": "2–4 天",
    "Fix a broken API, webhook, WordPress connector or deployment without rewriting the whole system. Patch, regression tests and rollback notes.": "不必重寫整個系統，即可修復損壞的 API、Webhook、WordPress 連接器或部署。包含修補、回歸測試與回復說明。",
    "Workflow automation": "工作流程自動化",
    "5–10 days": "5–10 天",
    "Replace repeated spreadsheet, CRM, email or file-handling work with a persistent, observable flow with retries, logs and alerts.": "以具備重試、日誌與警示的持久且可觀測流程，取代重複的試算表、CRM、電子郵件或檔案處理工作。",
    "Payment / API foundation": "支付／API 基礎",
    "7–14 days": "7–14 天",
    "A bounded first release around authentication, orders, Stripe, webhooks and admin operations, including refund and failure paths.": "圍繞身分驗證、訂單、Stripe、Webhook 與後台操作的範圍限定首版，包含退款與失敗處理流程。",
    "Each starts with one funded milestone, objective acceptance criteria and a documented handoff.": "每項合作都從一個已付款的里程碑、客觀的驗收標準與有文件紀錄的交接開始。",
    "Evidence before claims": "先有證據，再談主張",
    "A feature is complete only when its behavior can be inspected. Private credentials and personal records stay outside public repositories.": "只有當功能的行為可以被檢視時，才算完成。私密憑證與個人資料不會放進公開儲存庫。",
    "Define the boundary": "界定邊界",
    "State what the system does, what it cannot do and where human approval remains required.": "說明系統能做什麼、不能做什麼，以及哪些地方仍需人工核准。",
    "Make failure observable": "讓失敗可被觀測",
    "Source health, logs, status transitions and evidence are part of the product, not hidden detail.": "來源健康狀態、日誌、狀態轉換與證據都是產品的一部分，而不是隱藏的細節。",
    "Ship reviewable work": "交付可審查的成果",
    "Deliver source, documentation, automated checks and a working surface whenever the project supports one.": "交付原始碼、文件、自動化檢查，並在專案允許時提供可操作的介面。",
    "Bring the business problem.": "帶著你的業務問題來。",
    "Get a scoped milestone.": "取得範圍明確的里程碑。",
    "Send the current system, the desired outcome, the deadline and a budget range. I reply with scope boundaries, milestones and acceptance criteria.": "請提供目前的系統、期望的成果、期限與預算範圍。我會回覆範圍界定、里程碑與驗收標準。",
    "Project info": "專案資訊",
    "Developer & Maintainer of this portfolio project.": "本作品集專案的開發者與維護者。",
    "Developer tools, payment flows and automation, with source and tests you can inspect.": "開發者工具、支付流程與自動化，附有可檢視的原始碼與測試。",
    "All selected work": "所有精選作品",
    "Explore": "探索",
    "Custom development": "客製化開發",
    "Project inquiry form": "專案詢問表單",
    "Back to top ↑": "回到頂部 ↑",
    "Templates": "模板",
    "Projects": "專案",
    "Full-stack engineer · Available for custom builds": "全端工程師 · 接受客製化開發委託",
    "Commercial template suites and custom full-stack systems.": "商用模板套件與客製化全端系統。",
    "I build production-ready Next.js template suites and custom full-stack systems, with real backends, persistent state, tests and explicit failure paths. Every flagship below links to its source, a live demo or a license.": "我打造可直接上線的 Next.js 模板套件與客製化全端系統，具備真實後端、持久化狀態、測試與明確的失敗處理路徑。下方每個代表作都連結到原始碼、線上演示或授權購買頁。",
    "Explore the two zones": "瀏覽兩大專區",
    "Two flagship zones": "兩大精品專區",
    "Commercial template suite": "商用模板套件",
    "HTTP/SOCKS5 proxy orchestration": "HTTP/SOCKS5 代理調度",
    "Deployment diagnosis & recovery": "部署故障診斷與復原",
    "Webhook & data synchronization": "Webhook 與資料同步",
    "Remote-work workspace": "遠端工作工作台",
    "Commercial template suites": "商用模板套件",
    "Production-ready suites you can launch and license": "可直接上線並提供原始碼授權的正式版套件",
    "Multi-surface Next.js + Tailwind commercial template suites, shipped with a live demo and a source license.": "由多個介面組成的 Next.js + Tailwind 商用模板套件，附線上演示與原始碼授權。",
    "Flagship suite": "旗艦套件",
    "B2B proxy storefront": "B2B 代理商店前台",
    "White-label customer dashboard": "白標客戶儀表板",
    "Billing flow": "帳單流程",
    "Reseller admin": "經銷商後台",
    "Storefront · Dashboard · Admin": "商店前台 · 儀表板 · 後台",
    "ProxyGrid Template is the suite available today. This zone grows as new licensed suites are released.": "目前推出的套件是 ProxyGrid Template。隨著新的授權套件發布，這個專區會持續擴充。",
    "Custom full-stack projects": "客製化全端專案",
    "Full-stack systems built end to end": "端到端打造的全端系統",
    "Four flagship engineering builds across proxy infrastructure, deployment recovery, data sync and remote-work workflows. No invented clients or vanity metrics.": "四個代表性工程作品，涵蓋代理基礎設施、部署復原、資料同步與遠端工作流程。沒有虛構客戶或虛榮指標。",
    "Proxy traffic orchestration": "代理流量調度",
    "Distributes and manages HTTP and SOCKS5 proxy traffic with Python asyncio, Squid and Linux networking, operated through a bilingual admin dashboard.": "以 Python asyncio、Squid 與 Linux 網路分配並管理 HTTP 與 SOCKS5 代理流量，並透過雙語管理儀表板操作。",
    "Source not published": "原始碼未公開",
    "Ask about this build": "詢問此專案",
    "Diagnoses software deployment failures and supports recovery, with a PostgreSQL queue, recoverable worker leases, disposable network-disabled Docker workspaces and approval-gated fixes.": "診斷軟體部署失敗並協助復原，具備 PostgreSQL 佇列、可復原的工作程序租約、停用網路的拋棄式 Docker 工作區，以及需經核准的修復。",
    "Source & docs": "原始碼與文件",
    "Remote opportunity and application workbench that collects remote jobs and paid projects from multiple sources, drafts application materials grounded in verified profile facts, and tracks submissions with persistent PostgreSQL state and human-confirmation pauses.": "遠端機會與申請工作台：從多個來源收集遠端職缺與付費專案，依據已驗證的個人資料草擬申請文件，並以持久化的 PostgreSQL 狀態與人工確認暫停來追蹤提交與回覆。",
    "Commercial template suites and custom full-stack systems, built to be inspected.": "可供檢驗的商用模板套件與客製化全端系統。",
    "Open-source tools on GitHub": "GitHub 上的開源工具",
  };

  DICT['zh-Hans'] = {
    "Vesper Chen, back to top": "Vesper Chen，回到顶部",
    "Primary navigation": "主导航",
    "Work": "作品",
    "Services": "服务",
    "Demos": "演示",
    "Practice": "专业领域",
    "Approach": "方法",
    "Contact": "联系",
    "Email a brief": "邮件说明需求",
    "Open menu": "打开菜单",
    "Close menu": "关闭菜单",
    "Software & AI Engineer · Available for custom builds": "软件与 AI 工程师 · 接受定制开发委托",
    "Developer tools, payment flows and automation.": "开发者工具、支付流程与自动化。",
    "Built to be inspected.": "打造得经得起检验。",
    "I build payment flows, CRM and data integrations, operational automation and small developer tools, with real backends, persistent state, tests and explicit failure paths. Every project below links to its source or a live demo.": "我开发支付流程、CRM 与数据集成、运营自动化以及小型开发者工具，并配备真实的后端、持久化状态、测试和明确的失败处理。下方每个项目都附有源代码或在线演示的链接。",
    "See selected work": "查看精选作品",
    "12 projects": "12 个项目",
    "Email a project brief": "邮件发送项目说明",
    "How I work": "合作方式",
    "Independent developer": "独立开发者",
    "Source + tests": "源代码 + 测试",
    "Remote / async": "远程 / 异步",
    "vesper chen · selected work": "vesper chen · 精选作品",
    "New: proxy templates & diagnostics": "新作：代理模板与诊断工具",
    "Proxy storefront & reseller dashboard": "代理商店与分销商后台",
    "Live demo": "在线演示",
    "Proxy log diagnosis": "代理日志诊断",
    "Proxy environment audit": "代理环境审计",
    "SOCKS5 DNS leak check": "SOCKS5 DNS 泄漏检查",
    "Developer tools & backend systems": "开发者工具与后端系统",
    "failpack, wt-slot, Payout Reconciler and more": "failpack、wt-slot、Payout Reconciler 等",
    "See all": "查看全部",
    "Handover": "交付",
    "Working stack": "常用技术",
    "Selected work": "精选作品",
    "Tools and systems you can open and check": "可以打开并亲自检查的工具与系统",
    "No invented clients or vanity metrics. Open the product, read the source and check the engineering decisions.": "没有虚构的客户或虚荣指标。打开产品、阅读源代码，并审视其中的工程决策。",
    "Filter selected work": "筛选精选作品",
    "All": "全部",
    "Proxy diagnostics": "代理诊断",
    "Developer tools": "开发者工具",
    "Backend & automation": "后端与自动化",
    "Featured template": "精选模板",
    "B2B PROXY STOREFRONT & RESELLER DASHBOARD": "B2B 代理商店与分销商后台",
    "Commercial Next.js + TypeScript + Tailwind template suite bundling a B2B proxy storefront, white-label customer dashboard, billing flow and reseller admin behind a replaceable provider adapter.": "商用的 Next.js + TypeScript + Tailwind 模板套件，将 B2B 代理商店、白标客户后台、账单流程与分销商管理整合在可替换的供应商适配层之后。",
    "Get template ($99)": "购买模板（$99）",
    "Proxy diagnostics · new": "代理诊断 · 新作",
    "Source": "源代码",
    "CI log compaction": "CI 日志压缩",
    "Zero-dependency Node.js CLI that compresses noisy CI logs into compact, secret-redacted debug packets for Claude Code and Cursor. Keeps the failing step and primary error.": "零依赖的 Node.js CLI，将杂乱的 CI 日志压缩成精简且已脱敏的调试数据包，供 Claude Code 和 Cursor 使用。保留失败步骤与主要错误。",
    "Playground": "交互试验场",
    "Source & tests": "源代码与测试",
    "Worktree isolation": "Worktree 隔离",
    "Payout reconciliation": "打款对账",
    "Local browser tool that reconciles Stripe, PayPal and Wise payout CSVs against invoices, flags duplicates, unmatched payouts and fee or FX gaps, and exports audit reports. Files never leave the browser.": "在本地浏览器中运行的工具，将 Stripe、PayPal 和 Wise 的打款 CSV 与发票对账，标记重复、未匹配的打款以及手续费或汇率差异，并导出审计报告。文件不会离开浏览器。",
    "Live tool": "在线工具",
    "Webhook debugging": "Webhook 调试",
    "Live lab": "在线实验室",
    "Backend & product systems": "后端与产品系统",
    "Marketplace payments": "平台支付",
    "Service publishing, discovery and search on Supabase Edge with persistent PostgreSQL, row-level security and server-managed sessions.": "在 Supabase Edge 上实现服务发布、发现与搜索，配合持久化的 PostgreSQL、行级安全和服务端管理的会话。",
    "Payments stay disabled pending refund work and real Stripe tests.": "在退款功能完成并通过真实 Stripe 测试之前，支付功能保持禁用。",
    "Live service": "在线服务",
    "Source & runbook": "源代码与运维手册",
    "Commerce operations": "电商运营",
    "Normalizes official order and inventory exports from seven commerce channels into one auditable workspace, with canonical order states, low-stock alerts and a reconciliation queue.": "将来自七个电商渠道的官方订单与库存导出数据，规范化到一个可审计的工作区，并具备标准化订单状态、低库存提醒和对账队列。",
    "Direct channel APIs stay disabled until real merchant authorization.": "在获得真实商家授权之前，各渠道 API 的直接对接保持禁用。",
    "Live console": "在线控制台",
    "WordPress to CRM": "WordPress 到 CRM",
    "Turns WordPress leads and CSV records into CRM-ready data without duplicate contacts or silent failures, with HMAC verification, idempotency and bounded retries.": "通过 HMAC 校验、幂等性和有限次数的重试，将 WordPress 线索和 CSV 记录转换为可供 CRM 使用的数据，不会产生重复联系人或静默失败。",
    "External WordPress-to-CRM acceptance still needs staging credentials.": "外部 WordPress 到 CRM 的验收仍需要预发布环境的凭据。",
    "Source & setup": "源代码与配置",
    "Opportunity pipeline": "机会管道",
    "Converts scattered public opportunities into a durable, auditable application pipeline with server persistence, stage transitions and bounded audit history.": "将分散的公开机会转换为持久且可审计的申请管道，具备服务端持久化、阶段流转和有上限的审计历史。",
    "Live preview": "在线预览",
    "Custom development · Freelance services": "定制开发 · 外包服务",
    "Need something built?": "需要开发点什么？",
    "If it involves code, let’s talk.": "只要与写代码有关，都欢迎聊聊。",
    "I take on custom software projects for founders, teams and independent businesses: from a new website or app to backend systems, integrations and fixes on an existing codebase. Tell me what you want to build or improve, and I will reply with a clear view of scope and next steps.": "我为创始人、团队和独立企业承接定制软件项目：从新的网站或 App，到后端系统、集成，以及现有代码库的修复。告诉我你想构建或改进的内容，我会回复清晰的范围与后续步骤。",
    "Discuss your project": "讨论你的项目",
    "Copy email address": "复制邮箱地址",
    "Copy": "复制",
    "Copied": "已复制",
    "Press Ctrl+C to copy": "请按 Ctrl+C 复制",
    "Choose a project type": "选择项目类型",
    "Pick one to preview typical deliverables and pre-fill your inquiry email.": "选择一项即可预览常见交付内容，并自动填写咨询邮件。",
    "Websites": "网站",
    "Web & mobile apps": "Web 与移动 App",
    "Backend & APIs": "后端与 API",
    "Integrations": "集成",
    "Proxy tooling": "代理工具",
    "Automation & fixes": "自动化与修复",
    "Other / Custom coding": "其他 / 定制开发",
    "Selected": "已选择",
    "Custom websites & storefronts": "定制网站与商店",
    "Marketing sites, landing pages, product and proxy storefronts, and portfolio or business sites that load fast and are easy to maintain.": "加载快速且易于维护的营销网站、落地页、商品与代理商店，以及作品集或企业网站。",
    "Full-stack web apps, dashboards, client portals and mobile-friendly app experiences built with React, Next.js and TypeScript.": "使用 React、Next.js 和 TypeScript 构建的全栈 Web 应用、仪表盘、客户门户，以及适配移动端的 App 体验。",
    "Backend, APIs & databases": "后端、API 与数据库",
    "REST APIs, authentication, background jobs and data models on Node.js, PostgreSQL and Supabase, with explicit error and failure handling.": "在 Node.js、PostgreSQL 和 Supabase 上构建 REST API、身份认证、后台任务和数据模型，并具备明确的错误与失败处理。",
    "Integrations & payments": "集成与支付",
    "Third-party API integrations, webhooks, payment and checkout flows, CRM and data sync between the tools your business already uses.": "第三方 API 集成、Webhook、支付与结账流程，以及你业务现有工具之间的 CRM 与数据同步。",
    "Proxy & network tooling": "代理与网络工具",
    "Proxy management dashboards, HTTP and SOCKS5 tooling, diagnostics and internal admin panels for network-heavy products.": "为重度依赖网络的产品打造代理管理后台、HTTP 与 SOCKS5 工具、诊断功能和内部管理面板。",
    "Automation, fixes & deployment": "自动化、修复与部署",
    "Automation scripts, workflow tooling, bug fixes, performance work, CI setup and deployments for projects that are already running.": "为已经在运行的项目提供自动化脚本、工作流工具、Bug 修复、性能优化、CI 配置与部署。",
    "Any coding work": "任何代码开发工作",
    "Something not listed?": "没有列出你的需求？",
    "If your project involves writing, shipping or fixing production code, feel free to reach out and describe it.": "如果你的项目涉及编写、交付或修复生产代码，欢迎联系我并说明需求。",
    "Selected project type": "已选择的项目类型",
    "Typical deliverables": "常见交付内容",
    "Typical stack": "常用技术栈",
    "Opens your email app with this project type filled in.": "会打开你的邮件应用，并已填入此项目类型。",
    "How a project starts": "项目如何开始",
    "Step 01": "步骤 01",
    "Clarify scope first": "先明确范围",
    "We talk through the goal, current setup, constraints and timeline before any estimate.": "在给出任何报价之前，我们会先沟通目标、现有系统、限制条件和时间安排。",
    "Step 02": "步骤 02",
    "Written scope & acceptance criteria": "书面范围与验收标准",
    "Deliverables, milestones and how each one is checked are agreed in writing before work begins.": "交付内容、里程碑以及各项的验收方式，都会在开工前以书面形式确认。",
    "Step 03": "步骤 03",
    "Milestone delivery & clean handoff": "按里程碑交付与完整交接",
    "Work proceeds milestone by milestone through escrow or agreed funding, ending with source, docs and a documented handoff.": "通过托管付款或约定的付款方式，按里程碑推进工作，最后交付源代码、文档和有记录的交接。",
    "Interactive demos": "交互演示",
    "Business workflows you can try before a call": "通话前就能试用的业务流程",
    "Six client-side demos for founders, operators and service businesses. Sample data stays in the browser and is labeled as demo data.": "为创始人、运营人员和服务型企业准备的六个前端演示。示例数据只保留在浏览器中，并标注为演示数据。",
    "AI Quote & Scope Intake Portal": "AI 报价与需求范围收集门户",
    "Pick a project type, describe the outcome and toggle integrations to get a scope breakdown, milestone timeline and labeled estimate range.": "选择项目类型、描述期望成果并切换集成项，即可获得范围拆解、里程碑时间线和标注清楚的报价区间。",
    "Open demo": "打开演示",
    "E-commerce AI Support & Order Ops Desk": "电商 AI 客服与订单运营台",
    "Sample multilingual tickets with intent triage, reply drafts and a refund or exchange audit trail.": "多语言示例工单，具备意图分流、回复草稿，以及退款或换货的审计记录。",
    "Client Delivery & Milestone Portal": "客户交付与里程碑门户",
    "A sample agency workspace with phase toggles, deliverable sign-off, a change-request log and an invoice schedule preview.": "代理机构示例工作区，包含阶段切换、交付物签收、变更请求记录和发票计划预览。",
    "AI Contract & PDF Risk Reviewer": "AI 合同与 PDF 风险审查",
    "Highlights risky terms in sample agreements, extracts dates and amounts, and drafts side-by-side redlines.": "标出示例合同中的风险条款，提取日期和金额，并生成可并排比较的修订草稿。",
    "AI Lead Scoring & Outreach CRM Desk": "AI 线索评分与外联 CRM 工作台",
    "Filter fictional sample leads by industry, budget signal and fit score, then generate a three-step outreach sequence.": "按行业、预算信号和匹配度分数筛选虚构的示例线索，并生成三步外联序列。",
    "Booking Calendar & Checkout Flow": "预约日历与结账流程",
    "A mobile-first sample flow: service, calendar slot, add-ons, simulated checkout with no card fields, and a receipt.": "移动优先的示例流程：选择服务、日历时段、附加项、没有银行卡字段的模拟结账，以及收据。",
    "What I build, and how to start": "我能构建什么，以及如何开始",
    "Practical systems with explicit boundaries, observable behavior and a clear path from requirement to verification.": "具备明确边界、可观测行为，以及从需求到验证清晰路径的实用系统。",
    "Capabilities": "专业能力",
    "Developer tooling": "开发者工具",
    "CI diagnosis, proxy and environment debugging, policy boundaries and review-safe GitHub automation.": "CI 诊断、代理与环境调试、策略边界，以及对审查安全的 GitHub 自动化。",
    "Backend systems": "后端系统",
    "Typed APIs, PostgreSQL state, task queues, concurrency, retries and operational metrics.": "类型化 API、PostgreSQL 状态、任务队列、并发、重试与运营指标。",
    "Automation": "自动化",
    "API integrations, browser execution, resumable tasks and evidence-backed completion checks.": "API 集成、浏览器自动化执行、可续跑的任务，以及有证据支撑的完成检查。",
    "AI workflows": "AI 工作流",
    "Structured generation, classification, translation, retrieval-oriented flows and human approval gates.": "结构化生成、分类、翻译、检索导向的流程，以及人工审批环节。",
    "Scoped first milestones": "范围明确的首个里程碑",
    "Integration rescue": "集成问题修复",
    "2–4 days": "2–4 天",
    "Fix a broken API, webhook, WordPress connector or deployment without rewriting the whole system. Patch, regression tests and rollback notes.": "无需重写整个系统，即可修复损坏的 API、Webhook、WordPress 连接器或部署。包含补丁、回归测试和回滚说明。",
    "Workflow automation": "工作流自动化",
    "5–10 days": "5–10 天",
    "Replace repeated spreadsheet, CRM, email or file-handling work with a persistent, observable flow with retries, logs and alerts.": "用具备重试、日志和告警的持久且可观测的流程，替代重复的电子表格、CRM、邮件或文件处理工作。",
    "Payment / API foundation": "支付 / API 基础",
    "7–14 days": "7–14 天",
    "A bounded first release around authentication, orders, Stripe, webhooks and admin operations, including refund and failure paths.": "围绕身份认证、订单、Stripe、Webhook 和后台操作的范围受限首个版本，包含退款与失败处理流程。",
    "Each starts with one funded milestone, objective acceptance criteria and a documented handoff.": "每项合作都从一个已付款的里程碑、客观的验收标准和有文档记录的交接开始。",
    "Evidence before claims": "先有证据，再谈主张",
    "A feature is complete only when its behavior can be inspected. Private credentials and personal records stay outside public repositories.": "只有当功能的行为可以被检查时，才算完成。私密凭据和个人记录不会放进公开仓库。",
    "Define the boundary": "界定边界",
    "State what the system does, what it cannot do and where human approval remains required.": "说明系统能做什么、不能做什么，以及哪些地方仍需人工批准。",
    "Make failure observable": "让失败可被观测",
    "Source health, logs, status transitions and evidence are part of the product, not hidden detail.": "来源健康状态、日志、状态流转和证据都是产品的一部分，而不是隐藏的细节。",
    "Ship reviewable work": "交付可审查的成果",
    "Deliver source, documentation, automated checks and a working surface whenever the project supports one.": "交付源代码、文档、自动化检查，并在项目允许时提供可操作的界面。",
    "Bring the business problem.": "带着你的业务问题来。",
    "Get a scoped milestone.": "获得范围明确的里程碑。",
    "Send the current system, the desired outcome, the deadline and a budget range. I reply with scope boundaries, milestones and acceptance criteria.": "请提供当前的系统、期望的成果、截止日期和预算范围。我会回复范围界定、里程碑和验收标准。",
    "Project info": "项目信息",
    "Developer & Maintainer of this portfolio project.": "本作品集项目的开发者与维护者。",
    "Developer tools, payment flows and automation, with source and tests you can inspect.": "开发者工具、支付流程与自动化，附有可检查的源代码与测试。",
    "All selected work": "所有精选作品",
    "Explore": "探索",
    "Custom development": "定制开发",
    "Project inquiry form": "项目咨询表单",
    "Back to top ↑": "回到顶部 ↑",
    "Templates": "模板",
    "Projects": "项目",
    "Full-stack engineer · Available for custom builds": "全栈工程师 · 接受定制开发委托",
    "Commercial template suites and custom full-stack systems.": "商用模板套件与定制全栈系统。",
    "I build production-ready Next.js template suites and custom full-stack systems, with real backends, persistent state, tests and explicit failure paths. Every flagship below links to its source, a live demo or a license.": "我打造可直接上线的 Next.js 模板套件与定制全栈系统，具备真实后端、持久化状态、测试与明确的失败处理路径。下方每个代表作都链接到源码、在线演示或授权购买页。",
    "Explore the two zones": "浏览两大专区",
    "Two flagship zones": "两大精品专区",
    "Commercial template suite": "商用模板套件",
    "HTTP/SOCKS5 proxy orchestration": "HTTP/SOCKS5 代理调度",
    "Deployment diagnosis & recovery": "部署故障诊断与恢复",
    "Webhook & data synchronization": "Webhook 与数据同步",
    "Remote-work workspace": "远程工作工作台",
    "Commercial template suites": "商用模板套件",
    "Production-ready suites you can launch and license": "可直接上线并提供源码授权的正式版套件",
    "Multi-surface Next.js + Tailwind commercial template suites, shipped with a live demo and a source license.": "由多个界面组成的 Next.js + Tailwind 商用模板套件，附在线演示与源码授权。",
    "Flagship suite": "旗舰套件",
    "B2B proxy storefront": "B2B 代理商店前台",
    "White-label customer dashboard": "白标客户仪表盘",
    "Billing flow": "账单流程",
    "Reseller admin": "经销商后台",
    "Storefront · Dashboard · Admin": "商店前台 · 仪表盘 · 后台",
    "ProxyGrid Template is the suite available today. This zone grows as new licensed suites are released.": "目前推出的套件是 ProxyGrid Template。随着新的授权套件发布，这个专区会持续扩充。",
    "Custom full-stack projects": "定制全栈项目",
    "Full-stack systems built end to end": "端到端打造的全栈系统",
    "Four flagship engineering builds across proxy infrastructure, deployment recovery, data sync and remote-work workflows. No invented clients or vanity metrics.": "四个代表性工程项目，涵盖代理基础设施、部署恢复、数据同步与远程工作流程。没有虚构客户或虚荣指标。",
    "Proxy traffic orchestration": "代理流量调度",
    "Distributes and manages HTTP and SOCKS5 proxy traffic with Python asyncio, Squid and Linux networking, operated through a bilingual admin dashboard.": "使用 Python asyncio、Squid 与 Linux 网络分发并管理 HTTP 与 SOCKS5 代理流量，并通过双语管理仪表盘进行操作。",
    "Source not published": "源码未公开",
    "Ask about this build": "咨询此项目",
    "Diagnoses software deployment failures and supports recovery, with a PostgreSQL queue, recoverable worker leases, disposable network-disabled Docker workspaces and approval-gated fixes.": "诊断软件部署失败并协助恢复，具备 PostgreSQL 队列、可恢复的工作进程租约、禁用网络的一次性 Docker 工作区，以及需经批准的修复。",
    "Source & docs": "源码与文档",
    "Remote opportunity and application workbench that collects remote jobs and paid projects from multiple sources, drafts application materials grounded in verified profile facts, and tracks submissions with persistent PostgreSQL state and human-confirmation pauses.": "远程机会与申请工作台：从多个来源收集远程职位与付费项目，依据已验证的个人资料起草申请材料，并以持久化的 PostgreSQL 状态与人工确认暂停来跟踪提交与回复。",
    "Commercial template suites and custom full-stack systems, built to be inspected.": "可供检验的商用模板套件与定制全栈系统。",
    "Open-source tools on GitHub": "GitHub 上的开源工具",
  };

  DICT.ko = {
    "Vesper Chen, back to top": "Vesper Chen, 맨 위로",
    "Primary navigation": "기본 탐색",
    "Work": "작업물",
    "Services": "서비스",
    "Demos": "데모",
    "Practice": "전문 분야",
    "Approach": "접근 방식",
    "Contact": "문의",
    "Email a brief": "이메일로 개요 보내기",
    "Open menu": "메뉴 열기",
    "Close menu": "메뉴 닫기",
    "Software & AI Engineer · Available for custom builds": "소프트웨어 & AI 엔지니어 · 맞춤 개발 의뢰 가능",
    "Developer tools, payment flows and automation.": "개발자 도구, 결제 흐름, 자동화.",
    "Built to be inspected.": "직접 검증할 수 있게 만듭니다.",
    "I build payment flows, CRM and data integrations, operational automation and small developer tools, with real backends, persistent state, tests and explicit failure paths. Every project below links to its source or a live demo.": "결제 흐름, CRM 및 데이터 연동, 운영 자동화, 소규모 개발자 도구를 실제 백엔드, 영구 상태 저장, 테스트, 명확한 실패 처리와 함께 구축합니다. 아래 모든 프로젝트는 소스 코드 또는 라이브 데모로 연결됩니다.",
    "See selected work": "주요 작업물 보기",
    "12 projects": "프로젝트 12개",
    "Email a project brief": "이메일로 프로젝트 개요 보내기",
    "How I work": "작업 방식",
    "Independent developer": "독립 개발자",
    "Source + tests": "소스 + 테스트",
    "Remote / async": "원격 / 비동기",
    "vesper chen · selected work": "vesper chen · 주요 작업물",
    "New: proxy templates & diagnostics": "신규: 프록시 템플릿 & 진단 도구",
    "Proxy storefront & reseller dashboard": "프록시 스토어프런트 & 리셀러 대시보드",
    "Live demo": "라이브 데모",
    "Proxy log diagnosis": "프록시 로그 진단",
    "Proxy environment audit": "프록시 환경 점검",
    "SOCKS5 DNS leak check": "SOCKS5 DNS 누출 검사",
    "Developer tools & backend systems": "개발자 도구 & 백엔드 시스템",
    "failpack, wt-slot, Payout Reconciler and more": "failpack, wt-slot, Payout Reconciler 외",
    "See all": "전체 보기",
    "Handover": "인수인계",
    "Working stack": "사용 기술",
    "Selected work": "주요 작업물",
    "Tools and systems you can open and check": "직접 열어 확인할 수 있는 도구와 시스템",
    "No invented clients or vanity metrics. Open the product, read the source and check the engineering decisions.": "지어낸 고객이나 허울뿐인 지표는 없습니다. 제품을 열고, 소스를 읽고, 엔지니어링 결정을 확인해 보세요.",
    "Filter selected work": "주요 작업물 필터",
    "All": "전체",
    "Proxy diagnostics": "프록시 진단",
    "Developer tools": "개발자 도구",
    "Backend & automation": "백엔드 & 자동화",
    "Featured template": "추천 템플릿",
    "B2B PROXY STOREFRONT & RESELLER DASHBOARD": "B2B 프록시 스토어프런트 & 리셀러 대시보드",
    "Commercial Next.js + TypeScript + Tailwind template suite bundling a B2B proxy storefront, white-label customer dashboard, billing flow and reseller admin behind a replaceable provider adapter.": "B2B 프록시 스토어프런트, 화이트라벨 고객 대시보드, 결제 흐름, 리셀러 관리자를 교체 가능한 공급자 어댑터 뒤에 묶은 상용 Next.js + TypeScript + Tailwind 템플릿 모음입니다.",
    "Get template ($99)": "템플릿 구매 ($99)",
    "Proxy diagnostics · new": "프록시 진단 · 신규",
    "Source": "소스",
    "CI log compaction": "CI 로그 압축",
    "Zero-dependency Node.js CLI that compresses noisy CI logs into compact, secret-redacted debug packets for Claude Code and Cursor. Keeps the failing step and primary error.": "복잡한 CI 로그를 Claude Code와 Cursor용으로 비밀 정보가 제거된 간결한 디버그 패킷으로 압축하는 무의존성 Node.js CLI입니다. 실패한 단계와 주요 오류를 유지합니다.",
    "Playground": "플레이그라운드",
    "Source & tests": "소스 & 테스트",
    "Worktree isolation": "워크트리 격리",
    "Payout reconciliation": "지급 정산 대사",
    "Local browser tool that reconciles Stripe, PayPal and Wise payout CSVs against invoices, flags duplicates, unmatched payouts and fee or FX gaps, and exports audit reports. Files never leave the browser.": "Stripe, PayPal, Wise 지급 CSV를 인보이스와 대조하고, 중복·미일치 지급 및 수수료나 환율 차이를 표시하며, 감사 보고서를 내보내는 로컬 브라우저 도구입니다. 파일은 브라우저 밖으로 나가지 않습니다.",
    "Live tool": "라이브 도구",
    "Webhook debugging": "웹훅 디버깅",
    "Live lab": "라이브 랩",
    "Backend & product systems": "백엔드 & 제품 시스템",
    "Marketplace payments": "마켓플레이스 결제",
    "Service publishing, discovery and search on Supabase Edge with persistent PostgreSQL, row-level security and server-managed sessions.": "영구 PostgreSQL, 행 수준 보안, 서버 관리 세션을 바탕으로 Supabase Edge에서 서비스 게시, 탐색, 검색을 구현합니다.",
    "Payments stay disabled pending refund work and real Stripe tests.": "환불 작업과 실제 Stripe 테스트가 끝날 때까지 결제는 비활성화되어 있습니다.",
    "Live service": "라이브 서비스",
    "Source & runbook": "소스 & 운영 문서",
    "Commerce operations": "커머스 운영",
    "Normalizes official order and inventory exports from seven commerce channels into one auditable workspace, with canonical order states, low-stock alerts and a reconciliation queue.": "7개 커머스 채널의 공식 주문 및 재고 내보내기 데이터를 표준 주문 상태, 재고 부족 알림, 대사 대기열을 갖춘 하나의 감사 가능한 작업 공간으로 정규화합니다.",
    "Direct channel APIs stay disabled until real merchant authorization.": "실제 판매자 인증을 받기 전까지 채널 API 직접 연결은 비활성화되어 있습니다.",
    "Live console": "라이브 콘솔",
    "WordPress to CRM": "WordPress에서 CRM으로",
    "Turns WordPress leads and CSV records into CRM-ready data without duplicate contacts or silent failures, with HMAC verification, idempotency and bounded retries.": "HMAC 검증, 멱등성, 제한된 재시도를 통해 WordPress 리드와 CSV 기록을 중복 연락처나 조용한 실패 없이 CRM용 데이터로 변환합니다.",
    "External WordPress-to-CRM acceptance still needs staging credentials.": "외부 WordPress-CRM 인수 검증에는 아직 스테이징 자격 증명이 필요합니다.",
    "Source & setup": "소스 & 설정",
    "Opportunity pipeline": "기회 파이프라인",
    "Converts scattered public opportunities into a durable, auditable application pipeline with server persistence, stage transitions and bounded audit history.": "흩어져 있는 공개 기회를 서버 저장, 단계 전환, 제한된 감사 기록을 갖춘 지속적이고 감사 가능한 지원 파이프라인으로 변환합니다.",
    "Live preview": "라이브 미리보기",
    "Custom development · Freelance services": "맞춤 개발 · 프리랜스 서비스",
    "Need something built?": "만들고 싶은 것이 있으신가요?",
    "If it involves code, let’s talk.": "코드가 관련된 일이라면 함께 이야기해요.",
    "I take on custom software projects for founders, teams and independent businesses: from a new website or app to backend systems, integrations and fixes on an existing codebase. Tell me what you want to build or improve, and I will reply with a clear view of scope and next steps.": "창업자, 팀, 독립 사업자를 위해 새 웹사이트나 앱부터 백엔드 시스템, 연동, 기존 코드베이스 수정까지 맞춤 소프트웨어 프로젝트를 진행합니다. 만들고 싶거나 개선하고 싶은 내용을 알려 주시면 범위와 다음 단계를 명확히 정리해 답변드립니다.",
    "Discuss your project": "프로젝트 상담하기",
    "Copy email address": "이메일 주소 복사",
    "Copy": "복사",
    "Copied": "복사됨",
    "Press Ctrl+C to copy": "Ctrl+C를 눌러 복사하세요",
    "Choose a project type": "프로젝트 유형 선택",
    "Pick one to preview typical deliverables and pre-fill your inquiry email.": "하나를 선택하면 일반적인 결과물을 미리 보고 문의 이메일이 자동으로 채워집니다.",
    "Websites": "웹사이트",
    "Web & mobile apps": "웹 & 모바일 앱",
    "Backend & APIs": "백엔드 & API",
    "Integrations": "연동",
    "Proxy tooling": "프록시 도구",
    "Automation & fixes": "자동화 & 수정",
    "Other / Custom coding": "기타 / 맞춤 코딩",
    "Selected": "선택됨",
    "Custom websites & storefronts": "맞춤 웹사이트 & 스토어프런트",
    "Marketing sites, landing pages, product and proxy storefronts, and portfolio or business sites that load fast and are easy to maintain.": "빠르게 로드되고 유지 관리가 쉬운 마케팅 사이트, 랜딩 페이지, 상품 및 프록시 스토어프런트, 포트폴리오 또는 비즈니스 사이트를 제작합니다.",
    "Full-stack web apps, dashboards, client portals and mobile-friendly app experiences built with React, Next.js and TypeScript.": "React, Next.js, TypeScript로 구축하는 풀스택 웹 앱, 대시보드, 고객 포털, 모바일 친화적인 앱 경험을 개발합니다.",
    "Backend, APIs & databases": "백엔드, API & 데이터베이스",
    "REST APIs, authentication, background jobs and data models on Node.js, PostgreSQL and Supabase, with explicit error and failure handling.": "Node.js, PostgreSQL, Supabase 위에 명확한 오류 및 실패 처리를 갖춘 REST API, 인증, 백그라운드 작업, 데이터 모델을 구축합니다.",
    "Integrations & payments": "연동 & 결제",
    "Third-party API integrations, webhooks, payment and checkout flows, CRM and data sync between the tools your business already uses.": "서드파티 API 연동, 웹훅, 결제 및 체크아웃 흐름, 이미 사용 중인 도구 간의 CRM 및 데이터 동기화를 구현합니다.",
    "Proxy & network tooling": "프록시 & 네트워크 도구",
    "Proxy management dashboards, HTTP and SOCKS5 tooling, diagnostics and internal admin panels for network-heavy products.": "네트워크 의존도가 높은 제품을 위한 프록시 관리 대시보드, HTTP 및 SOCKS5 도구, 진단 기능, 내부 관리자 패널을 개발합니다.",
    "Automation, fixes & deployment": "자동화, 수정 & 배포",
    "Automation scripts, workflow tooling, bug fixes, performance work, CI setup and deployments for projects that are already running.": "이미 운영 중인 프로젝트를 위한 자동화 스크립트, 워크플로 도구, 버그 수정, 성능 개선, CI 설정, 배포를 진행합니다.",
    "Any coding work": "모든 코딩 작업",
    "Something not listed?": "목록에 없는 내용인가요?",
    "If your project involves writing, shipping or fixing production code, feel free to reach out and describe it.": "프로덕션 코드를 작성하거나 배포하거나 수정하는 프로젝트라면 편하게 연락해 내용을 알려 주세요.",
    "Selected project type": "선택된 프로젝트 유형",
    "Typical deliverables": "일반적인 결과물",
    "Typical stack": "일반적인 기술 스택",
    "Opens your email app with this project type filled in.": "이 프로젝트 유형이 입력된 상태로 이메일 앱이 열립니다.",
    "How a project starts": "프로젝트 시작 방법",
    "Step 01": "1단계",
    "Clarify scope first": "먼저 범위 명확히 하기",
    "We talk through the goal, current setup, constraints and timeline before any estimate.": "견적을 내기 전에 목표, 현재 구성, 제약 조건, 일정을 함께 논의합니다.",
    "Step 02": "2단계",
    "Written scope & acceptance criteria": "서면 범위 & 인수 기준",
    "Deliverables, milestones and how each one is checked are agreed in writing before work begins.": "결과물, 마일스톤, 각 항목의 확인 방법을 작업 시작 전에 서면으로 합의합니다.",
    "Step 03": "3단계",
    "Milestone delivery & clean handoff": "마일스톤별 납품 & 깔끔한 인수인계",
    "Work proceeds milestone by milestone through escrow or agreed funding, ending with source, docs and a documented handoff.": "에스크로 또는 합의된 결제 방식으로 마일스톤별로 작업을 진행하며, 소스, 문서, 기록된 인수인계로 마무리합니다.",
    "Interactive demos": "인터랙티브 데모",
    "Business workflows you can try before a call": "통화 전에 직접 써 볼 수 있는 비즈니스 워크플로",
    "Six client-side demos for founders, operators and service businesses. Sample data stays in the browser and is labeled as demo data.": "창업자, 운영자, 서비스 비즈니스를 위한 클라이언트 사이드 데모 6개입니다. 샘플 데이터는 브라우저 안에만 머물며 데모 데이터로 표시됩니다.",
    "AI Quote & Scope Intake Portal": "AI 견적 & 범위 접수 포털",
    "Pick a project type, describe the outcome and toggle integrations to get a scope breakdown, milestone timeline and labeled estimate range.": "프로젝트 유형을 고르고 원하는 결과를 설명하고 연동 항목을 켜고 끄면 범위 분석, 마일스톤 일정, 표시된 견적 범위를 확인할 수 있습니다.",
    "Open demo": "데모 열기",
    "E-commerce AI Support & Order Ops Desk": "이커머스 AI 지원 & 주문 운영 데스크",
    "Sample multilingual tickets with intent triage, reply drafts and a refund or exchange audit trail.": "의도 분류, 답변 초안, 환불 또는 교환 감사 기록을 갖춘 다국어 샘플 티켓입니다.",
    "Client Delivery & Milestone Portal": "고객 납품 & 마일스톤 포털",
    "A sample agency workspace with phase toggles, deliverable sign-off, a change-request log and an invoice schedule preview.": "단계 전환, 결과물 승인, 변경 요청 로그, 청구 일정 미리보기를 갖춘 에이전시 샘플 작업 공간입니다.",
    "AI Contract & PDF Risk Reviewer": "AI 계약서 & PDF 리스크 검토",
    "Highlights risky terms in sample agreements, extracts dates and amounts, and drafts side-by-side redlines.": "샘플 계약서의 위험한 조항을 강조하고, 날짜와 금액을 추출하며, 나란히 비교할 수 있는 수정안을 작성합니다.",
    "AI Lead Scoring & Outreach CRM Desk": "AI 리드 스코어링 & 아웃리치 CRM 데스크",
    "Filter fictional sample leads by industry, budget signal and fit score, then generate a three-step outreach sequence.": "가상의 샘플 리드를 업종, 예산 신호, 적합도 점수로 필터링한 뒤 3단계 아웃리치 시퀀스를 생성합니다.",
    "Booking Calendar & Checkout Flow": "예약 캘린더 & 체크아웃 흐름",
    "A mobile-first sample flow: service, calendar slot, add-ons, simulated checkout with no card fields, and a receipt.": "모바일 우선 샘플 흐름: 서비스, 캘린더 시간대, 추가 옵션, 카드 입력란이 없는 모의 체크아웃, 영수증.",
    "What I build, and how to start": "무엇을 만들고, 어떻게 시작하는지",
    "Practical systems with explicit boundaries, observable behavior and a clear path from requirement to verification.": "명확한 경계, 관찰 가능한 동작, 요구사항에서 검증까지의 분명한 경로를 갖춘 실용적인 시스템을 만듭니다.",
    "Capabilities": "역량",
    "Developer tooling": "개발자 도구",
    "CI diagnosis, proxy and environment debugging, policy boundaries and review-safe GitHub automation.": "CI 진단, 프록시 및 환경 디버깅, 정책 경계, 리뷰에 안전한 GitHub 자동화.",
    "Backend systems": "백엔드 시스템",
    "Typed APIs, PostgreSQL state, task queues, concurrency, retries and operational metrics.": "타입 지정 API, PostgreSQL 상태, 작업 큐, 동시성, 재시도, 운영 지표.",
    "Automation": "자동화",
    "API integrations, browser execution, resumable tasks and evidence-backed completion checks.": "API 연동, 브라우저 실행, 재개 가능한 작업, 증거 기반 완료 확인.",
    "AI workflows": "AI 워크플로",
    "Structured generation, classification, translation, retrieval-oriented flows and human approval gates.": "구조화된 생성, 분류, 번역, 검색 중심 흐름, 사람의 승인 단계.",
    "Scoped first milestones": "범위가 정해진 첫 마일스톤",
    "Integration rescue": "연동 문제 복구",
    "2–4 days": "2–4일",
    "Fix a broken API, webhook, WordPress connector or deployment without rewriting the whole system. Patch, regression tests and rollback notes.": "시스템 전체를 다시 작성하지 않고 고장난 API, 웹훅, WordPress 커넥터 또는 배포를 수정합니다. 패치, 회귀 테스트, 롤백 노트를 포함합니다.",
    "Workflow automation": "워크플로 자동화",
    "5–10 days": "5–10일",
    "Replace repeated spreadsheet, CRM, email or file-handling work with a persistent, observable flow with retries, logs and alerts.": "반복되는 스프레드시트, CRM, 이메일, 파일 처리 작업을 재시도, 로그, 알림을 갖춘 지속적이고 관찰 가능한 흐름으로 대체합니다.",
    "Payment / API foundation": "결제 / API 기반",
    "7–14 days": "7–14일",
    "A bounded first release around authentication, orders, Stripe, webhooks and admin operations, including refund and failure paths.": "인증, 주문, Stripe, 웹훅, 관리 작업을 중심으로 환불 및 실패 처리까지 포함한 범위가 제한된 첫 릴리스입니다.",
    "Each starts with one funded milestone, objective acceptance criteria and a documented handoff.": "각 항목은 자금이 확보된 하나의 마일스톤, 객관적인 인수 기준, 문서화된 인수인계로 시작합니다.",
    "Evidence before claims": "주장보다 증거를 먼저",
    "A feature is complete only when its behavior can be inspected. Private credentials and personal records stay outside public repositories.": "기능은 동작을 확인할 수 있을 때에만 완료로 봅니다. 비공개 자격 증명과 개인 기록은 공개 저장소 밖에 둡니다.",
    "Define the boundary": "경계 정의하기",
    "State what the system does, what it cannot do and where human approval remains required.": "시스템이 하는 일, 할 수 없는 일, 사람의 승인이 필요한 지점을 명시합니다.",
    "Make failure observable": "실패를 관찰 가능하게",
    "Source health, logs, status transitions and evidence are part of the product, not hidden detail.": "소스 상태, 로그, 상태 전환, 증거는 숨겨진 세부 사항이 아니라 제품의 일부입니다.",
    "Ship reviewable work": "검토 가능한 결과물 제공",
    "Deliver source, documentation, automated checks and a working surface whenever the project supports one.": "소스, 문서, 자동 검사, 그리고 프로젝트가 지원하는 경우 동작하는 화면이나 도구를 제공합니다.",
    "Bring the business problem.": "비즈니스 문제를 알려 주세요.",
    "Get a scoped milestone.": "범위가 정해진 마일스톤을 받아 보세요.",
    "Send the current system, the desired outcome, the deadline and a budget range. I reply with scope boundaries, milestones and acceptance criteria.": "현재 시스템, 원하는 결과, 기한, 예산 범위를 보내 주세요. 범위 경계, 마일스톤, 인수 기준을 정리해 답변드립니다.",
    "Project info": "프로젝트 정보",
    "Developer & Maintainer of this portfolio project.": "이 포트폴리오 프로젝트의 개발자 겸 관리자.",
    "Developer tools, payment flows and automation, with source and tests you can inspect.": "직접 확인할 수 있는 소스와 테스트를 갖춘 개발자 도구, 결제 흐름, 자동화.",
    "All selected work": "모든 주요 작업물",
    "Explore": "둘러보기",
    "Custom development": "맞춤 개발",
    "Project inquiry form": "프로젝트 문의 양식",
    "Back to top ↑": "맨 위로 ↑",
    "Templates": "템플릿",
    "Projects": "프로젝트",
    "Full-stack engineer · Available for custom builds": "풀스택 엔지니어 · 맞춤 개발 의뢰 가능",
    "Commercial template suites and custom full-stack systems.": "상용 템플릿 스위트와 맞춤형 풀스택 시스템.",
    "I build production-ready Next.js template suites and custom full-stack systems, with real backends, persistent state, tests and explicit failure paths. Every flagship below links to its source, a live demo or a license.": "바로 운영할 수 있는 Next.js 템플릿 스위트와 맞춤형 풀스택 시스템을 만듭니다. 실제 백엔드, 영구 저장 상태, 테스트, 명시적인 실패 경로를 갖추고 있습니다. 아래 대표 작업물은 각각 소스, 라이브 데모 또는 라이선스로 연결됩니다.",
    "Explore the two zones": "두 가지 영역 살펴보기",
    "Two flagship zones": "두 가지 대표 영역",
    "Commercial template suite": "상용 템플릿 스위트",
    "HTTP/SOCKS5 proxy orchestration": "HTTP/SOCKS5 프록시 오케스트레이션",
    "Deployment diagnosis & recovery": "배포 장애 진단 및 복구",
    "Webhook & data synchronization": "Webhook 및 데이터 동기화",
    "Remote-work workspace": "원격 근무 워크스페이스",
    "Commercial template suites": "상용 템플릿 스위트",
    "Production-ready suites you can launch and license": "바로 출시하고 라이선스를 받을 수 있는 운영 수준의 스위트",
    "Multi-surface Next.js + Tailwind commercial template suites, shipped with a live demo and a source license.": "여러 화면으로 구성된 Next.js + Tailwind 상용 템플릿 스위트이며, 라이브 데모와 소스 라이선스가 함께 제공됩니다.",
    "Flagship suite": "대표 스위트",
    "B2B proxy storefront": "B2B 프록시 스토어프론트",
    "White-label customer dashboard": "화이트 라벨 고객 대시보드",
    "Billing flow": "결제 흐름",
    "Reseller admin": "리셀러 관리자",
    "Storefront · Dashboard · Admin": "스토어프론트 · 대시보드 · 관리자",
    "ProxyGrid Template is the suite available today. This zone grows as new licensed suites are released.": "현재 제공되는 스위트는 ProxyGrid Template입니다. 새로운 라이선스 스위트가 출시되면 이 영역도 함께 늘어납니다.",
    "Custom full-stack projects": "맞춤형 풀스택 프로젝트",
    "Full-stack systems built end to end": "처음부터 끝까지 구축한 풀스택 시스템",
    "Four flagship engineering builds across proxy infrastructure, deployment recovery, data sync and remote-work workflows. No invented clients or vanity metrics.": "프록시 인프라, 배포 복구, 데이터 동기화, 원격 근무 워크플로를 아우르는 네 가지 대표 엔지니어링 작업물입니다. 지어낸 고객이나 과시용 지표는 없습니다.",
    "Proxy traffic orchestration": "프록시 트래픽 오케스트레이션",
    "Distributes and manages HTTP and SOCKS5 proxy traffic with Python asyncio, Squid and Linux networking, operated through a bilingual admin dashboard.": "Python asyncio, Squid, Linux 네트워킹으로 HTTP 및 SOCKS5 프록시 트래픽을 분산하고 관리하며, 이중 언어 관리자 대시보드에서 운영합니다.",
    "Source not published": "소스 비공개",
    "Ask about this build": "이 작업에 대해 문의하기",
    "Diagnoses software deployment failures and supports recovery, with a PostgreSQL queue, recoverable worker leases, disposable network-disabled Docker workspaces and approval-gated fixes.": "소프트웨어 배포 실패를 진단하고 복구를 지원합니다. PostgreSQL 큐, 복구 가능한 워커 리스, 네트워크가 차단된 일회용 Docker 작업 공간, 승인 기반 수정 기능을 갖추고 있습니다.",
    "Source & docs": "소스 및 문서",
    "Remote opportunity and application workbench that collects remote jobs and paid projects from multiple sources, drafts application materials grounded in verified profile facts, and tracks submissions with persistent PostgreSQL state and human-confirmation pauses.": "여러 출처에서 원격 채용 공고와 유료 프로젝트를 수집하고, 검증된 프로필 사실에 근거해 지원 서류 초안을 작성하며, 영구 저장된 PostgreSQL 상태와 사람의 확인 단계를 거쳐 제출 내역을 추적하는 원격 기회 및 지원 워크벤치입니다.",
    "Commercial template suites and custom full-stack systems, built to be inspected.": "직접 확인할 수 있도록 만든 상용 템플릿 스위트와 맞춤형 풀스택 시스템.",
    "Open-source tools on GitHub": "GitHub의 오픈 소스 도구",
  };

  DICT.es = {
    "Vesper Chen, back to top": "Vesper Chen, volver arriba",
    "Primary navigation": "Navegación principal",
    "Work": "Proyectos",
    "Services": "Servicios",
    "Demos": "Demos",
    "Practice": "Especialidades",
    "Approach": "Enfoque",
    "Contact": "Contacto",
    "Email a brief": "Enviar un resumen",
    "Open menu": "Abrir menú",
    "Close menu": "Cerrar menú",
    "Software & AI Engineer · Available for custom builds": "Ingeniero de software e IA · Disponible para desarrollos a medida",
    "Developer tools, payment flows and automation.": "Herramientas para desarrolladores, flujos de pago y automatización.",
    "Built to be inspected.": "Hechos para poder revisarse.",
    "I build payment flows, CRM and data integrations, operational automation and small developer tools, with real backends, persistent state, tests and explicit failure paths. Every project below links to its source or a live demo.": "Desarrollo flujos de pago, integraciones de CRM y datos, automatización operativa y pequeñas herramientas para desarrolladores, con backends reales, estado persistente, pruebas y rutas de fallo explícitas. Cada proyecto de abajo enlaza a su código fuente o a una demo en vivo.",
    "See selected work": "Ver proyectos seleccionados",
    "12 projects": "12 proyectos",
    "Email a project brief": "Enviar un resumen del proyecto",
    "How I work": "Cómo trabajo",
    "Independent developer": "Desarrollador independiente",
    "Source + tests": "Código + pruebas",
    "Remote / async": "Remoto / asíncrono",
    "vesper chen · selected work": "vesper chen · proyectos seleccionados",
    "New: proxy templates & diagnostics": "Nuevo: plantillas y diagnóstico de proxies",
    "Proxy storefront & reseller dashboard": "Tienda de proxies y panel de revendedor",
    "Live demo": "Demo en vivo",
    "Proxy log diagnosis": "Diagnóstico de logs de proxy",
    "Proxy environment audit": "Auditoría del entorno de proxy",
    "SOCKS5 DNS leak check": "Comprobación de fugas DNS en SOCKS5",
    "Developer tools & backend systems": "Herramientas para desarrolladores y sistemas backend",
    "failpack, wt-slot, Payout Reconciler and more": "failpack, wt-slot, Payout Reconciler y más",
    "See all": "Ver todo",
    "Handover": "Entrega",
    "Working stack": "Stack habitual",
    "Selected work": "Proyectos seleccionados",
    "Tools and systems you can open and check": "Herramientas y sistemas que puedes abrir y comprobar",
    "No invented clients or vanity metrics. Open the product, read the source and check the engineering decisions.": "Sin clientes inventados ni métricas de vanidad. Abre el producto, lee el código y revisa las decisiones de ingeniería.",
    "Filter selected work": "Filtrar proyectos seleccionados",
    "All": "Todos",
    "Proxy diagnostics": "Diagnóstico de proxies",
    "Developer tools": "Herramientas para desarrolladores",
    "Backend & automation": "Backend y automatización",
    "Featured template": "Plantilla destacada",
    "B2B PROXY STOREFRONT & RESELLER DASHBOARD": "TIENDA DE PROXIES B2B Y PANEL DE REVENDEDOR",
    "Commercial Next.js + TypeScript + Tailwind template suite bundling a B2B proxy storefront, white-label customer dashboard, billing flow and reseller admin behind a replaceable provider adapter.": "Suite comercial de plantillas Next.js + TypeScript + Tailwind que reúne una tienda de proxies B2B, un panel de cliente de marca blanca, un flujo de facturación y la administración de revendedores detrás de un adaptador de proveedor reemplazable.",
    "Get template ($99)": "Obtener plantilla ($99)",
    "Proxy diagnostics · new": "Diagnóstico de proxies · nuevo",
    "Source": "Código",
    "CI log compaction": "Compactación de logs de CI",
    "Zero-dependency Node.js CLI that compresses noisy CI logs into compact, secret-redacted debug packets for Claude Code and Cursor. Keeps the failing step and primary error.": "CLI de Node.js sin dependencias que comprime logs de CI ruidosos en paquetes de depuración compactos, con secretos ocultos, para Claude Code y Cursor. Conserva el paso que falló y el error principal.",
    "Playground": "Área de pruebas",
    "Source & tests": "Código y pruebas",
    "Worktree isolation": "Aislamiento de worktrees",
    "Payout reconciliation": "Conciliación de pagos",
    "Local browser tool that reconciles Stripe, PayPal and Wise payout CSVs against invoices, flags duplicates, unmatched payouts and fee or FX gaps, and exports audit reports. Files never leave the browser.": "Herramienta local en el navegador que concilia los CSV de pagos de Stripe, PayPal y Wise con las facturas, señala duplicados, pagos sin coincidencia y diferencias de comisiones o de cambio, y exporta informes de auditoría. Los archivos nunca salen del navegador.",
    "Live tool": "Herramienta en vivo",
    "Webhook debugging": "Depuración de webhooks",
    "Live lab": "Laboratorio en vivo",
    "Backend & product systems": "Backend y sistemas de producto",
    "Marketplace payments": "Pagos de marketplace",
    "Service publishing, discovery and search on Supabase Edge with persistent PostgreSQL, row-level security and server-managed sessions.": "Publicación, descubrimiento y búsqueda de servicios en Supabase Edge con PostgreSQL persistente, seguridad a nivel de fila y sesiones gestionadas por el servidor.",
    "Payments stay disabled pending refund work and real Stripe tests.": "Los pagos permanecen desactivados hasta completar el trabajo de reembolsos y las pruebas reales con Stripe.",
    "Live service": "Servicio en vivo",
    "Source & runbook": "Código y guía operativa",
    "Commerce operations": "Operaciones de comercio",
    "Normalizes official order and inventory exports from seven commerce channels into one auditable workspace, with canonical order states, low-stock alerts and a reconciliation queue.": "Normaliza las exportaciones oficiales de pedidos e inventario de siete canales de comercio en un único espacio auditable, con estados de pedido canónicos, alertas de stock bajo y una cola de conciliación.",
    "Direct channel APIs stay disabled until real merchant authorization.": "Las API directas de los canales permanecen desactivadas hasta contar con la autorización real del comerciante.",
    "Live console": "Consola en vivo",
    "WordPress to CRM": "De WordPress a CRM",
    "Turns WordPress leads and CSV records into CRM-ready data without duplicate contacts or silent failures, with HMAC verification, idempotency and bounded retries.": "Convierte leads de WordPress y registros CSV en datos listos para el CRM sin contactos duplicados ni fallos silenciosos, con verificación HMAC, idempotencia y reintentos limitados.",
    "External WordPress-to-CRM acceptance still needs staging credentials.": "La aceptación externa de WordPress a CRM todavía necesita credenciales de staging.",
    "Source & setup": "Código y configuración",
    "Opportunity pipeline": "Pipeline de oportunidades",
    "Converts scattered public opportunities into a durable, auditable application pipeline with server persistence, stage transitions and bounded audit history.": "Convierte oportunidades públicas dispersas en un pipeline de solicitudes duradero y auditable, con persistencia en el servidor, transiciones de etapa e historial de auditoría limitado.",
    "Live preview": "Vista previa en vivo",
    "Custom development · Freelance services": "Desarrollo a medida · Servicios freelance",
    "Need something built?": "¿Necesitas que construyamos algo?",
    "If it involves code, let’s talk.": "Si implica código, hablemos.",
    "I take on custom software projects for founders, teams and independent businesses: from a new website or app to backend systems, integrations and fixes on an existing codebase. Tell me what you want to build or improve, and I will reply with a clear view of scope and next steps.": "Acepto proyectos de software a medida para fundadores, equipos y negocios independientes: desde un sitio web o una app nueva hasta sistemas backend, integraciones y correcciones en un código existente. Cuéntame qué quieres construir o mejorar y te responderé con una visión clara del alcance y los siguientes pasos.",
    "Discuss your project": "Hablemos de tu proyecto",
    "Copy email address": "Copiar dirección de correo",
    "Copy": "Copiar",
    "Copied": "Copiado",
    "Press Ctrl+C to copy": "Pulsa Ctrl+C para copiar",
    "Choose a project type": "Elige un tipo de proyecto",
    "Pick one to preview typical deliverables and pre-fill your inquiry email.": "Elige uno para ver los entregables habituales y rellenar previamente tu correo de consulta.",
    "Websites": "Sitios web",
    "Web & mobile apps": "Apps web y móviles",
    "Backend & APIs": "Backend y APIs",
    "Integrations": "Integraciones",
    "Proxy tooling": "Herramientas de proxy",
    "Automation & fixes": "Automatización y correcciones",
    "Other / Custom coding": "Otro / Desarrollo a medida",
    "Selected": "Seleccionado",
    "Custom websites & storefronts": "Sitios web y tiendas a medida",
    "Marketing sites, landing pages, product and proxy storefronts, and portfolio or business sites that load fast and are easy to maintain.": "Sitios de marketing, landing pages, tiendas de productos y de proxies, y sitios de portfolio o de empresa que cargan rápido y son fáciles de mantener.",
    "Full-stack web apps, dashboards, client portals and mobile-friendly app experiences built with React, Next.js and TypeScript.": "Aplicaciones web full-stack, dashboards, portales de clientes y experiencias de app adaptadas a móviles, construidas con React, Next.js y TypeScript.",
    "Backend, APIs & databases": "Backend, APIs y bases de datos",
    "REST APIs, authentication, background jobs and data models on Node.js, PostgreSQL and Supabase, with explicit error and failure handling.": "APIs REST, autenticación, trabajos en segundo plano y modelos de datos sobre Node.js, PostgreSQL y Supabase, con manejo explícito de errores y fallos.",
    "Integrations & payments": "Integraciones y pagos",
    "Third-party API integrations, webhooks, payment and checkout flows, CRM and data sync between the tools your business already uses.": "Integraciones con APIs de terceros, webhooks, flujos de pago y checkout, y sincronización de CRM y datos entre las herramientas que tu negocio ya usa.",
    "Proxy & network tooling": "Herramientas de proxy y red",
    "Proxy management dashboards, HTTP and SOCKS5 tooling, diagnostics and internal admin panels for network-heavy products.": "Paneles de gestión de proxies, herramientas HTTP y SOCKS5, diagnósticos y paneles de administración internos para productos con mucha carga de red.",
    "Automation, fixes & deployment": "Automatización, correcciones y despliegue",
    "Automation scripts, workflow tooling, bug fixes, performance work, CI setup and deployments for projects that are already running.": "Scripts de automatización, herramientas de flujo de trabajo, corrección de errores, mejoras de rendimiento, configuración de CI y despliegues para proyectos que ya están en marcha.",
    "Any coding work": "Cualquier trabajo de código",
    "Something not listed?": "¿Algo que no aparece aquí?",
    "If your project involves writing, shipping or fixing production code, feel free to reach out and describe it.": "Si tu proyecto implica escribir, publicar o corregir código de producción, escríbeme y cuéntamelo.",
    "Selected project type": "Tipo de proyecto seleccionado",
    "Typical deliverables": "Entregables habituales",
    "Typical stack": "Stack habitual",
    "Opens your email app with this project type filled in.": "Abre tu aplicación de correo con este tipo de proyecto ya indicado.",
    "How a project starts": "Cómo empieza un proyecto",
    "Step 01": "Paso 01",
    "Clarify scope first": "Primero, aclarar el alcance",
    "We talk through the goal, current setup, constraints and timeline before any estimate.": "Hablamos del objetivo, la configuración actual, las limitaciones y los plazos antes de cualquier estimación.",
    "Step 02": "Paso 02",
    "Written scope & acceptance criteria": "Alcance y criterios de aceptación por escrito",
    "Deliverables, milestones and how each one is checked are agreed in writing before work begins.": "Los entregables, los hitos y cómo se comprueba cada uno se acuerdan por escrito antes de empezar.",
    "Step 03": "Paso 03",
    "Milestone delivery & clean handoff": "Entrega por hitos y traspaso ordenado",
    "Work proceeds milestone by milestone through escrow or agreed funding, ending with source, docs and a documented handoff.": "El trabajo avanza hito a hito mediante depósito en garantía o la financiación acordada, y termina con el código, la documentación y un traspaso documentado.",
    "Interactive demos": "Demos interactivas",
    "Business workflows you can try before a call": "Flujos de negocio que puedes probar antes de una llamada",
    "Six client-side demos for founders, operators and service businesses. Sample data stays in the browser and is labeled as demo data.": "Seis demos del lado del cliente para fundadores, operadores y negocios de servicios. Los datos de ejemplo permanecen en el navegador y están marcados como datos de demo.",
    "AI Quote & Scope Intake Portal": "Portal de presupuestos y alcance con IA",
    "Pick a project type, describe the outcome and toggle integrations to get a scope breakdown, milestone timeline and labeled estimate range.": "Elige un tipo de proyecto, describe el resultado y activa integraciones para obtener un desglose del alcance, un calendario de hitos y un rango de estimación indicado.",
    "Open demo": "Abrir demo",
    "E-commerce AI Support & Order Ops Desk": "Mesa de soporte con IA y operaciones de pedidos para e-commerce",
    "Sample multilingual tickets with intent triage, reply drafts and a refund or exchange audit trail.": "Tickets multilingües de ejemplo con clasificación por intención, borradores de respuesta y un registro de auditoría de reembolsos o cambios.",
    "Client Delivery & Milestone Portal": "Portal de entregas e hitos para clientes",
    "A sample agency workspace with phase toggles, deliverable sign-off, a change-request log and an invoice schedule preview.": "Un espacio de trabajo de agencia de ejemplo con cambio de fases, aprobación de entregables, registro de solicitudes de cambio y vista previa del calendario de facturas.",
    "AI Contract & PDF Risk Reviewer": "Revisor de riesgos de contratos y PDF con IA",
    "Highlights risky terms in sample agreements, extracts dates and amounts, and drafts side-by-side redlines.": "Destaca cláusulas de riesgo en contratos de ejemplo, extrae fechas e importes y redacta revisiones comparables lado a lado.",
    "AI Lead Scoring & Outreach CRM Desk": "Mesa CRM de puntuación de leads y contacto con IA",
    "Filter fictional sample leads by industry, budget signal and fit score, then generate a three-step outreach sequence.": "Filtra leads ficticios de ejemplo por sector, señal de presupuesto y puntuación de encaje, y genera una secuencia de contacto de tres pasos.",
    "Booking Calendar & Checkout Flow": "Calendario de reservas y flujo de checkout",
    "A mobile-first sample flow: service, calendar slot, add-ons, simulated checkout with no card fields, and a receipt.": "Un flujo de ejemplo pensado primero para móvil: servicio, franja del calendario, extras, checkout simulado sin campos de tarjeta y un recibo.",
    "What I build, and how to start": "Qué construyo y cómo empezar",
    "Practical systems with explicit boundaries, observable behavior and a clear path from requirement to verification.": "Sistemas prácticos con límites explícitos, comportamiento observable y un camino claro desde el requisito hasta la verificación.",
    "Capabilities": "Capacidades",
    "Developer tooling": "Herramientas para desarrolladores",
    "CI diagnosis, proxy and environment debugging, policy boundaries and review-safe GitHub automation.": "Diagnóstico de CI, depuración de proxies y entornos, límites de políticas y automatización de GitHub segura para revisión.",
    "Backend systems": "Sistemas backend",
    "Typed APIs, PostgreSQL state, task queues, concurrency, retries and operational metrics.": "APIs tipadas, estado en PostgreSQL, colas de tareas, concurrencia, reintentos y métricas operativas.",
    "Automation": "Automatización",
    "API integrations, browser execution, resumable tasks and evidence-backed completion checks.": "Integraciones de API, ejecución en el navegador, tareas reanudables y comprobaciones de finalización respaldadas por evidencias.",
    "AI workflows": "Flujos de trabajo con IA",
    "Structured generation, classification, translation, retrieval-oriented flows and human approval gates.": "Generación estructurada, clasificación, traducción, flujos orientados a la recuperación y puntos de aprobación humana.",
    "Scoped first milestones": "Primeros hitos con alcance definido",
    "Integration rescue": "Rescate de integraciones",
    "2–4 days": "2–4 días",
    "Fix a broken API, webhook, WordPress connector or deployment without rewriting the whole system. Patch, regression tests and rollback notes.": "Repara una API, un webhook, un conector de WordPress o un despliegue roto sin reescribir todo el sistema. Incluye parche, pruebas de regresión y notas de reversión.",
    "Workflow automation": "Automatización de flujos",
    "5–10 days": "5–10 días",
    "Replace repeated spreadsheet, CRM, email or file-handling work with a persistent, observable flow with retries, logs and alerts.": "Sustituye el trabajo repetido con hojas de cálculo, CRM, correo o archivos por un flujo persistente y observable con reintentos, logs y alertas.",
    "Payment / API foundation": "Base de pagos / API",
    "7–14 days": "7–14 días",
    "A bounded first release around authentication, orders, Stripe, webhooks and admin operations, including refund and failure paths.": "Una primera versión acotada en torno a autenticación, pedidos, Stripe, webhooks y operaciones de administración, incluidas las rutas de reembolso y de fallo.",
    "Each starts with one funded milestone, objective acceptance criteria and a documented handoff.": "Cada uno empieza con un hito financiado, criterios de aceptación objetivos y un traspaso documentado.",
    "Evidence before claims": "Evidencias antes que afirmaciones",
    "A feature is complete only when its behavior can be inspected. Private credentials and personal records stay outside public repositories.": "Una función solo está terminada cuando su comportamiento puede inspeccionarse. Las credenciales privadas y los datos personales se mantienen fuera de los repositorios públicos.",
    "Define the boundary": "Definir el límite",
    "State what the system does, what it cannot do and where human approval remains required.": "Indicar qué hace el sistema, qué no puede hacer y dónde sigue siendo necesaria la aprobación humana.",
    "Make failure observable": "Hacer observable el fallo",
    "Source health, logs, status transitions and evidence are part of the product, not hidden detail.": "El estado de las fuentes, los logs, las transiciones de estado y las evidencias forman parte del producto, no son un detalle oculto.",
    "Ship reviewable work": "Entregar trabajo revisable",
    "Deliver source, documentation, automated checks and a working surface whenever the project supports one.": "Entregar código, documentación, comprobaciones automatizadas y una interfaz funcional siempre que el proyecto lo permita.",
    "Bring the business problem.": "Trae el problema de negocio.",
    "Get a scoped milestone.": "Recibe un hito con alcance definido.",
    "Send the current system, the desired outcome, the deadline and a budget range. I reply with scope boundaries, milestones and acceptance criteria.": "Envía el sistema actual, el resultado deseado, el plazo y un rango de presupuesto. Respondo con los límites del alcance, los hitos y los criterios de aceptación.",
    "Project info": "Información del proyecto",
    "Developer & Maintainer of this portfolio project.": "Desarrollador y responsable de mantenimiento de este portfolio.",
    "Developer tools, payment flows and automation, with source and tests you can inspect.": "Herramientas para desarrolladores, flujos de pago y automatización, con código y pruebas que puedes revisar.",
    "All selected work": "Todos los proyectos",
    "Explore": "Explorar",
    "Custom development": "Desarrollo a medida",
    "Project inquiry form": "Formulario de consulta de proyecto",
    "Back to top ↑": "Volver arriba ↑",
    "Templates": "Plantillas",
    "Projects": "Proyectos",
    "Full-stack engineer · Available for custom builds": "Ingeniero full-stack · Disponible para desarrollos a medida",
    "Commercial template suites and custom full-stack systems.": "Suites de plantillas comerciales y sistemas full-stack a medida.",
    "I build production-ready Next.js template suites and custom full-stack systems, with real backends, persistent state, tests and explicit failure paths. Every flagship below links to its source, a live demo or a license.": "Desarrollo suites de plantillas Next.js listas para producción y sistemas full-stack a medida, con backends reales, estado persistente, pruebas y rutas de fallo explícitas. Cada proyecto destacado de abajo enlaza a su código, una demo en vivo o una licencia.",
    "Explore the two zones": "Explorar las dos zonas",
    "Two flagship zones": "Dos zonas destacadas",
    "Commercial template suite": "Suite de plantillas comercial",
    "HTTP/SOCKS5 proxy orchestration": "Orquestación de proxies HTTP/SOCKS5",
    "Deployment diagnosis & recovery": "Diagnóstico y recuperación de despliegues",
    "Webhook & data synchronization": "Sincronización de webhooks y datos",
    "Remote-work workspace": "Espacio de trabajo remoto",
    "Commercial template suites": "Suites de plantillas comerciales",
    "Production-ready suites you can launch and license": "Suites listas para producción que puedes lanzar y licenciar",
    "Multi-surface Next.js + Tailwind commercial template suites, shipped with a live demo and a source license.": "Suites comerciales de plantillas Next.js + Tailwind con varias interfaces, entregadas con una demo en vivo y una licencia del código.",
    "Flagship suite": "Suite insignia",
    "B2B proxy storefront": "Tienda B2B de proxies",
    "White-label customer dashboard": "Panel de cliente de marca blanca",
    "Billing flow": "Flujo de facturación",
    "Reseller admin": "Administración de revendedores",
    "Storefront · Dashboard · Admin": "Tienda · Panel · Administración",
    "ProxyGrid Template is the suite available today. This zone grows as new licensed suites are released.": "ProxyGrid Template es la suite disponible hoy. Esta zona crecerá a medida que se publiquen nuevas suites con licencia.",
    "Custom full-stack projects": "Proyectos full-stack a medida",
    "Full-stack systems built end to end": "Sistemas full-stack construidos de principio a fin",
    "Four flagship engineering builds across proxy infrastructure, deployment recovery, data sync and remote-work workflows. No invented clients or vanity metrics.": "Cuatro proyectos de ingeniería destacados sobre infraestructura de proxies, recuperación de despliegues, sincronización de datos y flujos de trabajo remoto. Sin clientes inventados ni métricas de vanidad.",
    "Proxy traffic orchestration": "Orquestación de tráfico de proxies",
    "Distributes and manages HTTP and SOCKS5 proxy traffic with Python asyncio, Squid and Linux networking, operated through a bilingual admin dashboard.": "Distribuye y gestiona tráfico de proxies HTTP y SOCKS5 con Python asyncio, Squid y redes Linux, operado desde un panel de administración bilingüe.",
    "Source not published": "Código no publicado",
    "Ask about this build": "Preguntar por este proyecto",
    "Diagnoses software deployment failures and supports recovery, with a PostgreSQL queue, recoverable worker leases, disposable network-disabled Docker workspaces and approval-gated fixes.": "Diagnostica fallos de despliegue de software y ayuda a recuperarse, con una cola en PostgreSQL, concesiones de worker recuperables, espacios Docker desechables sin red y correcciones sujetas a aprobación.",
    "Source & docs": "Código y documentación",
    "Remote opportunity and application workbench that collects remote jobs and paid projects from multiple sources, drafts application materials grounded in verified profile facts, and tracks submissions with persistent PostgreSQL state and human-confirmation pauses.": "Banco de trabajo de oportunidades remotas y postulaciones que recopila empleos remotos y proyectos pagados de varias fuentes, redacta materiales de postulación basados en datos verificados del perfil y hace seguimiento de los envíos con estado persistente en PostgreSQL y pausas de confirmación humana.",
    "Commercial template suites and custom full-stack systems, built to be inspected.": "Suites de plantillas comerciales y sistemas full-stack a medida, hechos para poder revisarse.",
    "Open-source tools on GitHub": "Herramientas de código abierto en GitHub",
  };

  /* ---------- Rich blocks (paragraphs split by <code>, <a> or <b>) ---------- */
  var HTML = {
    ja: {
      heroNote: "カスタムのWebサイト、アプリ、バックエンドが必要ですか？ <a href=\"#services\">カスタム開発を見る</a> &rarr;",
      handover: 'すべてのプロジェクトに<b>ソース、テスト、ドキュメント</b>を付けて引き渡します。',
      archive: "もっと小さなCLIやネットワーク系ユーティリティをお探しですか？ <a href=\"https://github.com/crz0614?tab=repositories\">GitHub ですべてのオープンソースツールを見る &rarr;</a>",
      peeDesc: '<code>curl -v</code> の出力やプロキシのエラーログを貼り付けると、6つの接続段階のどこで失敗したか、その理由、次に試すべきことがわかります。表示やコピーの前にパスワードとトークンはマスクされます。ブラウザ内でローカルに動作します。',
      pemDesc: 'お使いのマシンにインストールされているHTTPクライアントをローカルのテスト用プロキシに対して実行し、各クライアントが <code>HTTP_PROXY</code>、<code>HTTPS_PROXY</code>、<code>ALL_PROXY</code>、<code>NO_PROXY</code> のどれに従い、どれを黙って無視するかを記録します。',
      sdwDesc: '<code>socks5://</code> と <code>socks5h://</code> の表記を信用するのではなく、通信上のアドレスタイプを読み取ることで、SOCKS5クライアントがホスト名を自分で解決したのか、プロキシに渡したのかを示すローカルの RFC 1928 監視ツールです。',
      wtDesc: '各 git ワークツリーに専用のポート、<code>.env.local</code> の値、Docker Compose のオーバーライドを割り当て、並行するコーディングエージェントのセッションが衝突しないようにする、依存関係ゼロの Node.js CLI です。',
      hookDesc: '依存関係ゼロのWebhookサニタイザー、構造的なJSON差分、再現可能な <code>curl</code> 生成機能を、CLIとローカルブラウザラボとして提供します。Stripe、GitHub、Shopify のWebhookに対応しています。',
      contactSmall: 'または<a href="https://github.com/crz0614/ruozhu-portfolio/issues/new?template=project-inquiry.yml">プロジェクト問い合わせフォーム</a>をご利用ください。認証情報や本番データは送らないでください。',
      also: 'GitHub には他にも <a href="https://github.com/crz0614/multilingual-support-copilot">Multilingual Support Copilot</a>、<a href="https://github.com/crz0614/remote-gig-desk-vercel">Remote Gig Desk</a>、<a href="https://github.com/crz0614/ruozhu-deploy-doctor">Deploy Doctor</a>、<a href="https://github.com/crz0614/distributed-job-runner">Distributed Job Runner</a> があります。'
    },
    'zh-Hant': {
      heroNote: "需要客製化網站、App 或後端嗎？ <a href=\"#services\">查看客製化開發</a> &rarr;",
      handover: '每個專案都附上<b>原始碼、測試與說明文件</b>。',
      archive: "想找較小型的 CLI 與網路工具嗎？ <a href=\"https://github.com/crz0614?tab=repositories\">在 GitHub 瀏覽所有開源工具 &rarr;</a>",
      peeDesc: '貼上 <code>curl -v</code> 輸出或代理錯誤日誌，即可看出六個連線階段中哪一個失敗、原因為何，以及下一步可以嘗試什麼。在顯示或複製之前，密碼與權杖都會先被遮蔽。完全在瀏覽器本機執行。',
      pemDesc: '以本機測試代理執行你電腦上已安裝的 HTTP 用戶端，並記錄每個用戶端遵循或默默忽略了 <code>HTTP_PROXY</code>、<code>HTTPS_PROXY</code>、<code>ALL_PROXY</code> 與 <code>NO_PROXY</code> 中的哪一些。',
      sdwDesc: '一個本機的 RFC 1928 監測工具，透過讀取網路上的位址類型，而非依賴 <code>socks5://</code> 與 <code>socks5h://</code> 的寫法，顯示 SOCKS5 用戶端是自行解析主機名稱，還是交給代理處理。',
      wtDesc: '零依賴的 Node.js CLI，為每個 git worktree 分配各自的連接埠、<code>.env.local</code> 值與 Docker Compose 覆寫設定，讓平行執行的程式碼代理工作階段不再互相衝突。',
      hookDesc: '零依賴的 Webhook 清理工具、結構化 JSON 差異比對與可重現的 <code>curl</code> 產生器，同時提供 CLI 與本機瀏覽器實驗室，適用於 Stripe、GitHub 與 Shopify 的 Webhook。',
      contactSmall: '或使用<a href="https://github.com/crz0614/ruozhu-portfolio/issues/new?template=project-inquiry.yml">專案詢問表單</a>。請勿傳送憑證或正式環境資料。',
      also: 'GitHub 上還有：<a href="https://github.com/crz0614/multilingual-support-copilot">Multilingual Support Copilot</a>、<a href="https://github.com/crz0614/remote-gig-desk-vercel">Remote Gig Desk</a>、<a href="https://github.com/crz0614/ruozhu-deploy-doctor">Deploy Doctor</a> 與 <a href="https://github.com/crz0614/distributed-job-runner">Distributed Job Runner</a>。'
    },
    'zh-Hans': {
      heroNote: "需要定制网站、App 或后端吗？ <a href=\"#services\">查看定制开发</a> &rarr;",
      handover: '每个项目都附上<b>源代码、测试与说明文档</b>。',
      archive: "想找更小的 CLI 与网络工具吗？ <a href=\"https://github.com/crz0614?tab=repositories\">在 GitHub 浏览所有开源工具 &rarr;</a>",
      peeDesc: '粘贴 <code>curl -v</code> 输出或代理错误日志，即可看出六个连接阶段中哪一个失败、原因是什么，以及下一步可以尝试什么。在显示或复制之前，密码和令牌都会先被遮蔽。完全在浏览器本地运行。',
      pemDesc: '用本地测试代理运行你电脑上已安装的 HTTP 客户端，并记录每个客户端遵循或悄悄忽略了 <code>HTTP_PROXY</code>、<code>HTTPS_PROXY</code>、<code>ALL_PROXY</code> 和 <code>NO_PROXY</code> 中的哪些。',
      sdwDesc: '一个本地的 RFC 1928 监测工具，通过读取网络上的地址类型，而不是依赖 <code>socks5://</code> 与 <code>socks5h://</code> 的写法，显示 SOCKS5 客户端是自行解析主机名，还是交给代理处理。',
      wtDesc: '零依赖的 Node.js CLI，为每个 git worktree 分配各自的端口、<code>.env.local</code> 值和 Docker Compose 覆盖配置，让并行运行的编码代理会话不再互相冲突。',
      hookDesc: '零依赖的 Webhook 清理工具、结构化 JSON 差异对比与可复现的 <code>curl</code> 生成器，同时提供 CLI 和本地浏览器实验室，适用于 Stripe、GitHub 和 Shopify 的 Webhook。',
      contactSmall: '或使用<a href="https://github.com/crz0614/ruozhu-portfolio/issues/new?template=project-inquiry.yml">项目咨询表单</a>。请勿发送凭据或生产环境数据。',
      also: 'GitHub 上还有：<a href="https://github.com/crz0614/multilingual-support-copilot">Multilingual Support Copilot</a>、<a href="https://github.com/crz0614/remote-gig-desk-vercel">Remote Gig Desk</a>、<a href="https://github.com/crz0614/ruozhu-deploy-doctor">Deploy Doctor</a> 和 <a href="https://github.com/crz0614/distributed-job-runner">Distributed Job Runner</a>。'
    },
    ko: {
      heroNote: "맞춤 웹사이트, 앱 또는 백엔드가 필요하신가요? <a href=\"#services\">맞춤 개발 보기</a> &rarr;",
      handover: '모든 프로젝트에 <b>소스, 테스트, 문서</b>를 함께 제공합니다.',
      archive: "더 작은 CLI 및 네트워킹 유틸리티를 찾고 계신가요? <a href=\"https://github.com/crz0614?tab=repositories\">GitHub에서 모든 오픈 소스 도구 보기 &rarr;</a>",
      peeDesc: '<code>curl -v</code> 출력이나 프록시 오류 로그를 붙여 넣으면 6단계 연결 과정 중 어디에서 실패했는지, 이유는 무엇인지, 다음에 무엇을 시도할지 확인할 수 있습니다. 표시하거나 복사하기 전에 비밀번호와 토큰은 가려집니다. 브라우저에서 로컬로 실행됩니다.',
      pemDesc: '컴퓨터에 설치된 HTTP 클라이언트를 로컬 테스트 프록시에 대해 실행하고, 각 클라이언트가 <code>HTTP_PROXY</code>, <code>HTTPS_PROXY</code>, <code>ALL_PROXY</code>, <code>NO_PROXY</code> 중 무엇을 따르고 무엇을 조용히 무시하는지 기록합니다.',
      sdwDesc: '<code>socks5://</code>와 <code>socks5h://</code> 표기를 신뢰하는 대신 통신상의 주소 유형을 읽어, SOCKS5 클라이언트가 호스트 이름을 직접 확인했는지 프록시에 넘겼는지 보여 주는 로컬 RFC 1928 감시 도구입니다.',
      wtDesc: '각 git 워크트리에 고유한 포트, <code>.env.local</code> 값, Docker Compose 오버라이드를 부여해 병렬로 실행되는 코딩 에이전트 세션이 서로 충돌하지 않게 하는 무의존성 Node.js CLI입니다.',
      hookDesc: '무의존성 웹훅 정리 도구, 구조적 JSON 비교, 재현 가능한 <code>curl</code> 생성기를 CLI와 로컬 브라우저 랩으로 제공하며, Stripe, GitHub, Shopify 웹훅을 지원합니다.',
      contactSmall: '또는 <a href="https://github.com/crz0614/ruozhu-portfolio/issues/new?template=project-inquiry.yml">프로젝트 문의 양식</a>을 이용해 주세요. 자격 증명이나 운영 데이터는 보내지 말아 주세요.',
      also: 'GitHub의 다른 프로젝트: <a href="https://github.com/crz0614/multilingual-support-copilot">Multilingual Support Copilot</a>, <a href="https://github.com/crz0614/remote-gig-desk-vercel">Remote Gig Desk</a>, <a href="https://github.com/crz0614/ruozhu-deploy-doctor">Deploy Doctor</a>, <a href="https://github.com/crz0614/distributed-job-runner">Distributed Job Runner</a>.'
    },
    es: {
      heroNote: "¿Necesitas un sitio web, una app o un backend a medida? <a href=\"#services\">Ver desarrollo a medida</a> &rarr;",
      handover: '<b>Código, pruebas y notas</b> para cada proyecto.',
      archive: "¿Buscas utilidades de CLI y redes más pequeñas? <a href=\"https://github.com/crz0614?tab=repositories\">Ver todas las herramientas de código abierto en GitHub &rarr;</a>",
      peeDesc: 'Pega la salida de <code>curl -v</code> o un log de error de proxy y descubre cuál de las seis etapas de conexión falló, por qué y qué probar después. Las contraseñas y los tokens se ocultan antes de mostrar o copiar nada. Se ejecuta localmente en el navegador.',
      pemDesc: 'Ejecuta los clientes HTTP instalados en tu equipo contra proxies de prueba locales y registra cuáles de <code>HTTP_PROXY</code>, <code>HTTPS_PROXY</code>, <code>ALL_PROXY</code> y <code>NO_PROXY</code> respeta o ignora en silencio cada cliente.',
      sdwDesc: 'Un testigo local de RFC 1928 que muestra si un cliente SOCKS5 resolvió un nombre de host por sí mismo o se lo pasó al proxy, leyendo el tipo de dirección en la conexión en lugar de fiarse de <code>socks5://</code> frente a <code>socks5h://</code>.',
      wtDesc: 'CLI de Node.js sin dependencias que asigna a cada git worktree sus propios puertos, valores de <code>.env.local</code> y anulaciones de Docker Compose, para que las sesiones paralelas de agentes de programación dejen de chocar.',
      hookDesc: 'Sanitizador de webhooks sin dependencias, diff estructural de JSON y generador de <code>curl</code> reproducible, como CLI y como laboratorio local en el navegador para webhooks de Stripe, GitHub y Shopify.',
      contactSmall: 'O usa el <a href="https://github.com/crz0614/ruozhu-portfolio/issues/new?template=project-inquiry.yml">formulario de consulta de proyecto</a>. Por favor, no envíes credenciales ni datos de producción.',
      also: 'También en GitHub: <a href="https://github.com/crz0614/multilingual-support-copilot">Multilingual Support Copilot</a>, <a href="https://github.com/crz0614/remote-gig-desk-vercel">Remote Gig Desk</a>, <a href="https://github.com/crz0614/ruozhu-deploy-doctor">Deploy Doctor</a> y <a href="https://github.com/crz0614/distributed-job-runner">Distributed Job Runner</a>.'
    }
  };

  /* ---------- Services selector tracks + inquiry email templates ---------- */
  var TRACKS = {
    ja: {
      websites: { title: 'カスタムWebサイト＆ストアフロント', subject: 'お問い合わせ：カスタムWebサイト／ストアフロント', deliver: ['レスポンシブなページレイアウト', 'CMSまたは静的サイトの構築', 'ストアフロント＆商品ページ', 'パフォーマンス調整＆デプロイ'], stack: ['Next.js', 'TypeScript', '静的またはマネージドホスティング'] },
      apps: { title: 'Web・モバイルアプリ', subject: 'お問い合わせ：Web・モバイルアプリ', deliver: ['プロダクトUI＆ダッシュボード', 'アカウント＆権限管理', 'API＆永続データ', 'モバイル対応フロー'], stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL / Supabase'] },
      backend: { title: 'バックエンド、API＆データベース', subject: 'お問い合わせ：バックエンド、API＆データベース', deliver: ['REST APIエンドポイント', '認証＆アクセス制御', 'データベーススキーマ＆マイグレーション', 'バックグラウンドジョブ＆エラー処理'], stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'] },
      integrations: { title: '外部連携＆決済', subject: 'お問い合わせ：外部連携＆決済', deliver: ['サードパーティAPI接続', 'Webhook処理＆リトライ', '決済・チェックアウトフロー', 'CRM＆データ同期'], stack: ['Node.js', 'REST APIs', 'Webhooks', 'PostgreSQL'] },
      proxy: { title: 'プロキシ＆ネットワークツール', subject: 'お問い合わせ：プロキシ＆ネットワークツール', deliver: ['プロキシ管理ダッシュボード', 'HTTP／SOCKS5ツール', '診断＆ログ表示', '管理オペレーション画面'], stack: ['Python', 'Node.js', 'Linuxネットワーキング'] },
      automation: { title: '自動化、修正＆デプロイ', subject: 'お問い合わせ：自動化、修正＆デプロイ', deliver: ['自動化スクリプト＆ワークフロー', 'バグ修正＆回帰チェック', 'CI構築', 'デプロイ＆引き渡しドキュメント'], stack: ['Python', 'TypeScript', 'Playwright', 'Docker', 'GitHub Actions'] },
      other: { title: 'その他／カスタム開発', subject: 'お問い合わせ：その他のカスタム開発', deliver: ['コーディング作業のスコープ確認', '実装、修正、機能追加', 'プロジェクトが対応する場合のテスト', 'ソース＆文書化された引き渡し'], stack: ['プロジェクトに合わせて選定'] }
    },
    'zh-Hant': {
      websites: { title: '客製化網站與商店', subject: '詢問：客製化網站或商店', deliver: ['響應式頁面版型', 'CMS 或靜態網站建置', '商店與商品頁面', '效能調校與部署'], stack: ['Next.js', 'TypeScript', '靜態或託管主機'] },
      apps: { title: '網頁與行動 App', subject: '詢問：網頁與行動 App', deliver: ['產品 UI 與儀表板', '帳號與權限', 'API 與持久化資料', '行動裝置友善流程'], stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL / Supabase'] },
      backend: { title: '後端、API 與資料庫', subject: '詢問：後端、API 與資料庫', deliver: ['REST API 端點', '身分驗證與存取控制', '資料庫結構與遷移', '背景工作與錯誤處理'], stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'] },
      integrations: { title: '整合與支付', subject: '詢問：整合與支付', deliver: ['第三方 API 串接', 'Webhook 處理與重試', '支付或結帳流程', 'CRM 與資料同步'], stack: ['Node.js', 'REST APIs', 'Webhooks', 'PostgreSQL'] },
      proxy: { title: '代理與網路工具', subject: '詢問：代理與網路工具', deliver: ['代理管理後台', 'HTTP／SOCKS5 工具', '診斷與日誌檢視', '管理操作面板'], stack: ['Python', 'Node.js', 'Linux 網路'] },
      automation: { title: '自動化、修正與部署', subject: '詢問：自動化、修正與部署', deliver: ['自動化腳本與工作流程', '錯誤修正與回歸檢查', 'CI 設定', '部署與交接說明'], stack: ['Python', 'TypeScript', 'Playwright', 'Docker', 'GitHub Actions'] },
      other: { title: '其他／客製化程式開發', subject: '詢問：其他客製化程式開發', deliver: ['評估你的程式開發需求範圍', '實作、修正或功能開發', '專案允許時提供測試', '原始碼與有文件紀錄的交接'], stack: ['依專案需求選擇'] }
    },
    'zh-Hans': {
      websites: { title: '定制网站与商店', subject: '咨询：定制网站或商店', deliver: ['响应式页面布局', 'CMS 或静态网站搭建', '商店与商品页面', '性能优化与部署'], stack: ['Next.js', 'TypeScript', '静态或托管主机'] },
      apps: { title: 'Web 与移动 App', subject: '咨询：Web 与移动 App', deliver: ['产品 UI 与仪表盘', '账号与权限', 'API 与持久化数据', '适配移动端的流程'], stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL / Supabase'] },
      backend: { title: '后端、API 与数据库', subject: '咨询：后端、API 与数据库', deliver: ['REST API 接口', '身份认证与访问控制', '数据库结构与迁移', '后台任务与错误处理'], stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'] },
      integrations: { title: '集成与支付', subject: '咨询：集成与支付', deliver: ['第三方 API 对接', 'Webhook 处理与重试', '支付或结账流程', 'CRM 与数据同步'], stack: ['Node.js', 'REST APIs', 'Webhooks', 'PostgreSQL'] },
      proxy: { title: '代理与网络工具', subject: '咨询：代理与网络工具', deliver: ['代理管理后台', 'HTTP / SOCKS5 工具', '诊断与日志视图', '管理操作面板'], stack: ['Python', 'Node.js', 'Linux 网络'] },
      automation: { title: '自动化、修复与部署', subject: '咨询：自动化、修复与部署', deliver: ['自动化脚本与工作流', 'Bug 修复与回归检查', 'CI 配置', '部署与交接说明'], stack: ['Python', 'TypeScript', 'Playwright', 'Docker', 'GitHub Actions'] },
      other: { title: '其他 / 定制开发', subject: '咨询：其他定制开发', deliver: ['评估你的开发需求范围', '实现、修复或功能开发', '项目允许时提供测试', '源代码与有文档记录的交接'], stack: ['根据项目需求选择'] }
    },
    ko: {
      websites: { title: '맞춤 웹사이트 & 스토어프런트', subject: '문의: 맞춤 웹사이트 또는 스토어프런트', deliver: ['반응형 페이지 레이아웃', 'CMS 또는 정적 사이트 구축', '스토어프런트 & 상품 페이지', '성능 최적화 & 배포'], stack: ['Next.js', 'TypeScript', '정적 또는 관리형 호스팅'] },
      apps: { title: '웹 & 모바일 앱', subject: '문의: 웹 & 모바일 앱', deliver: ['제품 UI & 대시보드', '계정 & 권한', 'API & 영구 데이터', '모바일 친화적 흐름'], stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL / Supabase'] },
      backend: { title: '백엔드, API & 데이터베이스', subject: '문의: 백엔드, API & 데이터베이스', deliver: ['REST API 엔드포인트', '인증 & 접근 제어', '데이터베이스 스키마 & 마이그레이션', '백그라운드 작업 & 오류 처리'], stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'] },
      integrations: { title: '연동 & 결제', subject: '문의: 연동 & 결제', deliver: ['서드파티 API 연결', '웹훅 처리 & 재시도', '결제 또는 체크아웃 흐름', 'CRM & 데이터 동기화'], stack: ['Node.js', 'REST APIs', 'Webhooks', 'PostgreSQL'] },
      proxy: { title: '프록시 & 네트워크 도구', subject: '문의: 프록시 & 네트워크 도구', deliver: ['프록시 관리 대시보드', 'HTTP / SOCKS5 도구', '진단 & 로그 보기', '관리 운영 패널'], stack: ['Python', 'Node.js', 'Linux 네트워킹'] },
      automation: { title: '자동화, 수정 & 배포', subject: '문의: 자동화, 수정 & 배포', deliver: ['자동화 스크립트 & 워크플로', '버그 수정 & 회귀 확인', 'CI 설정', '배포 & 인수인계 문서'], stack: ['Python', 'TypeScript', 'Playwright', 'Docker', 'GitHub Actions'] },
      other: { title: '기타 / 맞춤 코딩', subject: '문의: 기타 맞춤 코딩', deliver: ['코딩 작업 범위 검토', '구현, 수정 또는 기능 개발', '프로젝트가 지원하는 경우 테스트', '소스 & 문서화된 인수인계'], stack: ['프로젝트에 맞게 선택'] }
    },
    es: {
      websites: { title: 'Sitios web y tiendas a medida', subject: 'Consulta: sitio web o tienda a medida', deliver: ['Diseños de página adaptables', 'Configuración de CMS o sitio estático', 'Tienda y páginas de producto', 'Ajuste de rendimiento y despliegue'], stack: ['Next.js', 'TypeScript', 'Hosting estático o gestionado'] },
      apps: { title: 'Apps web y móviles', subject: 'Consulta: app web y móvil', deliver: ['UI de producto y dashboards', 'Cuentas y permisos', 'API y datos persistentes', 'Flujos adaptados a móviles'], stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL / Supabase'] },
      backend: { title: 'Backend, APIs y bases de datos', subject: 'Consulta: backend, APIs y bases de datos', deliver: ['Endpoints de API REST', 'Autenticación y control de acceso', 'Esquema de base de datos y migraciones', 'Trabajos en segundo plano y manejo de errores'], stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Supabase'] },
      integrations: { title: 'Integraciones y pagos', subject: 'Consulta: integraciones y pagos', deliver: ['Conexiones con APIs de terceros', 'Manejo de webhooks y reintentos', 'Flujos de pago o checkout', 'Sincronización de CRM y datos'], stack: ['Node.js', 'REST APIs', 'Webhooks', 'PostgreSQL'] },
      proxy: { title: 'Herramientas de proxy y red', subject: 'Consulta: herramientas de proxy y red', deliver: ['Panel de gestión de proxies', 'Herramientas HTTP / SOCKS5', 'Diagnósticos y vistas de logs', 'Panel de operaciones de administración'], stack: ['Python', 'Node.js', 'Redes Linux'] },
      automation: { title: 'Automatización, correcciones y despliegue', subject: 'Consulta: automatización, correcciones y despliegue', deliver: ['Scripts y flujos de automatización', 'Corrección de errores y pruebas de regresión', 'Configuración de CI', 'Despliegue y notas de traspaso'], stack: ['Python', 'TypeScript', 'Playwright', 'Docker', 'GitHub Actions'] },
      other: { title: 'Otro / Desarrollo a medida', subject: 'Consulta: otro desarrollo a medida', deliver: ['Revisión del alcance de tu tarea de código', 'Implementación, corrección o nuevas funciones', 'Pruebas cuando el proyecto lo permita', 'Código y traspaso documentado'], stack: ['Elegido según el proyecto'] }
    }
  };

  var MAIL = {
    ja: { hi: 'Vesper さん、こんにちは。', type: 'プロジェクト種別：', want: '作りたいもの／修正したいもの：', timeline: '希望時期：', links: 'リンクまたは現在の構成：', thanks: 'よろしくお願いいたします。' },
    'zh-Hant': { hi: 'Vesper 你好，', type: '專案類型：', want: '我想打造或修正的內容：', timeline: '時程：', links: '連結或目前的架構：', thanks: '謝謝！' },
    'zh-Hans': { hi: 'Vesper 你好，', type: '项目类型：', want: '我想构建或修复的内容：', timeline: '时间安排：', links: '链接或当前的系统：', thanks: '谢谢！' },
    ko: { hi: 'Vesper 님, 안녕하세요.', type: '프로젝트 유형:', want: '만들고 싶거나 수정하고 싶은 내용:', timeline: '일정:', links: '링크 또는 현재 구성:', thanks: '감사합니다!' },
    es: { hi: 'Hola, Vesper:', type: 'Tipo de proyecto:', want: 'Lo que quiero construir o corregir:', timeline: 'Plazo:', links: 'Enlaces o configuración actual:', thanks: '¡Gracias!' }
  };

  var META = {
    en: { title: 'Vesper Chen · Software & AI Engineer', desc: 'Vesper Chen builds developer tools, payment flows, data integrations and operational automation, with source and tests you can inspect.' },
    ja: { title: 'Vesper Chen · ソフトウェア＆AIエンジニア', desc: 'Vesper Chen は、検証できるソースとテストを備えた開発者ツール、決済フロー、データ連携、業務自動化を構築します。' },
    'zh-Hant': { title: 'Vesper Chen · 軟體與 AI 工程師', desc: 'Vesper Chen 開發開發者工具、支付流程、資料整合與營運自動化，並附有可檢視的原始碼與測試。' },
    'zh-Hans': { title: 'Vesper Chen · 软件与 AI 工程师', desc: 'Vesper Chen 开发开发者工具、支付流程、数据集成与运营自动化，并附有可检查的源代码与测试。' },
    ko: { title: 'Vesper Chen · 소프트웨어 & AI 엔지니어', desc: 'Vesper Chen은 직접 확인할 수 있는 소스와 테스트를 갖춘 개발자 도구, 결제 흐름, 데이터 연동, 운영 자동화를 구축합니다.' },
    es: { title: 'Vesper Chen · Ingeniero de software e IA', desc: 'Vesper Chen desarrolla herramientas para desarrolladores, flujos de pago, integraciones de datos y automatización operativa, con código y pruebas que puedes revisar.' }
  };

  var STATUS = {
    en: function (n) { return n + ' project' + (n === 1 ? '' : 's') + ' shown'; },
    ja: function (n) { return n + '件のプロジェクトを表示中'; },
    'zh-Hant': function (n) { return '顯示 ' + n + ' 個專案'; },
    'zh-Hans': function (n) { return '显示 ' + n + ' 个项目'; },
    ko: function (n) { return '프로젝트 ' + n + '개 표시 중'; },
    es: function (n) { return n + (n === 1 ? ' proyecto mostrado' : ' proyectos mostrados'); }
  };

  var LIVE = {
    ja: function (t) { return t.title + 'を選択しました。一般的な成果物：' + t.deliver.join('、') + '。'; },
    'zh-Hant': function (t) { return '已選擇' + t.title + '。常見交付內容：' + t.deliver.join('、') + '。'; },
    'zh-Hans': function (t) { return '已选择' + t.title + '。常见交付内容：' + t.deliver.join('、') + '。'; },
    ko: function (t) { return t.title + ' 선택됨. 일반적인 결과물: ' + t.deliver.join(', ') + '.'; },
    es: function (t) { return t.title + ' seleccionado. Entregables habituales: ' + t.deliver.join(', ') + '.'; }
  };

  /* ---------- Runtime ---------- */
  var current = 'en';
  var textNodes = [];   // { node, original }
  var attrNodes = [];   // { el, attr, original }
  var htmlNodes = [];   // { el, key, original }
  var switchers = [];

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function lookup(lang, text) {
    var d = DICT[lang];
    if (!d) return null;
    return Object.prototype.hasOwnProperty.call(d, text) ? d[text] : null;
  }

  function t(text) {
    var v = lookup(current, text);
    return v == null ? text : v;
  }

  function isProtected(el) {
    if (!el) return true;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE') return true;
    if (el.closest('[data-lang-switch]')) return true;
    if (el.closest('[data-i18n-html]')) return true;
    if (el.closest('.pi-name') || el.closest('.pi-label') || el.closest('.pi-contact')) return true;
    if (el.closest('.foot-bar p')) return true;
    return false;
  }

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      if (!norm(n.nodeValue)) continue;
      if (isProtected(n.parentElement)) continue;
      textNodes.push({ node: n, original: n.nodeValue });
    }
    ['aria-label'].forEach(function (attr) {
      [].slice.call(document.querySelectorAll('[' + attr + ']')).forEach(function (el) {
        if (el.closest('[data-lang-switch]')) return;
        attrNodes.push({ el: el, attr: attr, original: el.getAttribute(attr) });
      });
    });
    [].slice.call(document.querySelectorAll('[data-i18n-html]')).forEach(function (el) {
      htmlNodes.push({ el: el, key: el.getAttribute('data-i18n-html'), original: el.innerHTML });
    });
  }

  function applyText(lang) {
    textNodes.forEach(function (item) {
      var raw = item.original;
      if (lang === 'en') { if (item.node.nodeValue !== raw) item.node.nodeValue = raw; return; }
      var key = norm(raw);
      var v = lookup(lang, key);
      if (v == null) { if (item.node.nodeValue !== raw) item.node.nodeValue = raw; return; }
      var lead = raw.match(/^\s*/)[0];
      var trail = raw.match(/\s*$/)[0];
      item.node.nodeValue = lead + v + trail;
    });
    attrNodes.forEach(function (item) {
      var v = lang === 'en' ? null : lookup(lang, norm(item.original));
      item.el.setAttribute(item.attr, v == null ? item.original : v);
    });
    htmlNodes.forEach(function (item) {
      var block = HTML[lang];
      item.el.innerHTML = (lang !== 'en' && block && block[item.key]) ? block[item.key] : item.original;
    });
  }

  function meta(lang) {
    var m = META[lang] || META.en;
    document.title = m.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', m.desc);
    document.documentElement.lang = lang;
  }

  function langInfo(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }

  function paintSwitchers() {
    var info = langInfo(current);
    switchers.forEach(function (sw) {
      sw.btn.querySelector('.lang-code').textContent = info.short;
      sw.btn.setAttribute('aria-label', info.label + ': ' + info.native);
      sw.pop.querySelector('.lang-pop-title').textContent = info.label;
      sw.list.setAttribute('aria-label', info.label);
      [].slice.call(sw.list.querySelectorAll('[role="option"]')).forEach(function (opt) {
        var o = langInfo(opt.getAttribute('data-lang'));
        opt.querySelector('.lang-native').textContent = o.native;
        opt.setAttribute('aria-selected', o.code === current ? 'true' : 'false');
      });
    });
  }

  function refreshDynamic() {
    if (window.__portfolioFilterStatus) window.__portfolioFilterStatus();
    if (window.__portfolioServicesRefresh) window.__portfolioServicesRefresh();
    if (window.__portfolioMenuLabel) window.__portfolioMenuLabel();
  }

  function setLang(lang, persist) {
    if (CODES.indexOf(lang) === -1) lang = 'en';
    current = lang;
    applyText(lang);
    meta(lang);
    paintSwitchers();
    refreshDynamic();
    if (persist) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
      try {
        var url = new URL(location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', lang);
          history.replaceState(history.state, '', url.pathname + url.search + url.hash);
        }
      } catch (e) {}
    }
    document.documentElement.classList.remove('i18n-pending');
  }

  function resolveInitial() {
    var q = null, s = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    try { s = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (CODES.indexOf(q) !== -1) return q;
    if (CODES.indexOf(s) !== -1) return s;
    return 'en';
  }

  /* ---------- Switcher behaviour ---------- */
  function closeAll(except) {
    switchers.forEach(function (sw) { if (sw !== except) close(sw); });
  }
  function open(sw, focusIndex) {
    closeAll(sw);
    sw.pop.hidden = false;
    sw.root.classList.add('is-open');
    sw.btn.setAttribute('aria-expanded', 'true');
    if (typeof focusIndex === 'number') {
      var opts = options(sw);
      (opts[focusIndex] || opts[0]).focus();
    }
  }
  function close(sw, refocus) {
    if (sw.pop.hidden) return;
    sw.pop.hidden = true;
    sw.root.classList.remove('is-open');
    sw.btn.setAttribute('aria-expanded', 'false');
    if (refocus) sw.btn.focus();
  }
  function options(sw) { return [].slice.call(sw.list.querySelectorAll('[role="option"]')); }
  function selectedIndex(sw) {
    var opts = options(sw);
    for (var i = 0; i < opts.length; i++) if (opts[i].getAttribute('data-lang') === current) return i;
    return 0;
  }

  function initSwitchers() {
    [].slice.call(document.querySelectorAll('[data-lang-switch]')).forEach(function (root) {
      var sw = { root: root, btn: root.querySelector('.lang-btn'), pop: root.querySelector('.lang-pop'), list: root.querySelector('.lang-list') };
      if (!sw.btn || !sw.pop || !sw.list) return;
      switchers.push(sw);
      options(sw).forEach(function (opt) { opt.setAttribute('tabindex', '-1'); });

      sw.btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (sw.pop.hidden) open(sw); else close(sw);
      });
      sw.btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          open(sw, e.key === 'ArrowDown' ? selectedIndex(sw) : options(sw).length - 1);
        }
      });
      sw.list.addEventListener('click', function (e) {
        var opt = e.target.closest('[role="option"]');
        if (!opt) return;
        setLang(opt.getAttribute('data-lang'), true);
        close(sw, true);
      });
      sw.list.addEventListener('keydown', function (e) {
        var opts = options(sw);
        var i = opts.indexOf(document.activeElement);
        var next = null;
        if (e.key === 'ArrowDown') next = opts[(i + 1) % opts.length];
        else if (e.key === 'ArrowUp') next = opts[(i - 1 + opts.length) % opts.length];
        else if (e.key === 'Home') next = opts[0];
        else if (e.key === 'End') next = opts[opts.length - 1];
        else if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          if (i > -1) { setLang(opts[i].getAttribute('data-lang'), true); close(sw, true); }
          return;
        } else if (e.key === 'Escape') {
          e.preventDefault(); e.stopPropagation(); close(sw, true); return;
        } else if (e.key === 'Tab') {
          close(sw); return;
        }
        if (next) { e.preventDefault(); next.focus(); }
      });
    });
    document.addEventListener('click', function (e) {
      switchers.forEach(function (sw) { if (!sw.root.contains(e.target)) close(sw); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') switchers.forEach(function (sw) { if (!sw.pop.hidden) close(sw, true); });
    });
  }

  window.PortfolioI18n = {
    get lang() { return current; },
    languages: CODES.slice(),
    t: t,
    setLang: function (lang) { setLang(lang, true); },
    projectsShown: function (n) { return (STATUS[current] || STATUS.en)(n); },
    tracks: function () { return current === 'en' ? null : TRACKS[current]; },
    mail: function () { return current === 'en' ? null : MAIL[current]; },
    liveText: function (track) {
      if (current !== 'en' && LIVE[current]) return LIVE[current](track);
      return track.title + ' selected. Typical deliverables: ' + track.deliver.join(', ') + '.';
    }
  };

  collect();
  initSwitchers();
  setLang(resolveInitial(), false);
})();
