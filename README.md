# Vesper Chen — Software & AI Engineering

Public engineering profile focused on AI workflows, developer tooling, automation and backend infrastructure.

[Live site](https://crz0614.github.io/ruozhu-portfolio/) · [GitHub profile](https://github.com/crz0614)

## Selected work

| Project | What it demonstrates | Links |
|---|---|---|
| failpack | Zero-dependency Node.js CLI that compresses noisy CI logs into compact, secret-redacted debug packets for Claude Code and Cursor. Published benchmarks: Vitest 1,318 → 69 lines (~98.4% estimated token savings, fake `ghp_` token redacted); Docker 429 → 41 (~93.5%); Pytest 384 → 60 (~93.7%). 23/23 tests passing. | [Live playground](https://crz0614.github.io/ruozhu-portfolio/failpack-demo/) · [Source](https://github.com/crz0614/failpack) |
| AI Quote & Scope Intake Portal | Client-side commercial demo: project type, integrations, labeled estimate range and a copyable proposal brief. Not a binding quote. | [Demo](https://crz0614.github.io/ruozhu-portfolio/ai-quote-portal/) |
| E-commerce AI Support & Order Ops Desk | Client-side commercial demo with sample multilingual tickets, intent triage, reply drafts and a refund/exchange audit trail. | [Demo](https://crz0614.github.io/ruozhu-portfolio/ai-support-desk/) |
| Client Delivery & Milestone Portal | Client-side commercial demo with sample phases, deliverable sign-off, change requests and a multi-currency invoice preview. | [Demo](https://crz0614.github.io/ruozhu-portfolio/client-portal/) |
| AI Contract & PDF Risk Reviewer | Client-side commercial demo with sample contracts, clause highlighting, extracted terms, redline suggestions and a Markdown review memo. Not legal advice. | [Demo](https://crz0614.github.io/ruozhu-portfolio/contract-reviewer/) |
| AI Lead Scoring & Outreach CRM Desk | Client-side commercial demo with fictional B2B sample leads, fit scores, a profile drawer and a 3-step outreach sequence. | [Demo](https://crz0614.github.io/ruozhu-portfolio/lead-crm-desk/) |
| Booking Calendar & Checkout Conversion Flow | Client-side commercial demo with a sample service calendar, add-ons, simulated checkout and a calendar-invite receipt. No card details are collected. | [Demo](https://crz0614.github.io/ruozhu-portfolio/booking-checkout/) |
| wt-slot | Zero-dependency Node.js CLI that isolates local ports, `.env.local` values and Docker Compose overrides across parallel git worktrees. 27/27 tests passing with real temporary git worktrees and live TCP port checks. | [Source](https://github.com/crz0614/wt-slot) |
| Payout Reconciler | 100% local browser CSV reconciler for Stripe, PayPal and Wise payouts against invoices. Detects duplicates, unmatched payouts, unpaid invoices and fee/FX discrepancies, then exports CSV and Markdown audit reports. | [Live tool](https://crz0614.github.io/payout-reconciler/) · [Source](https://github.com/crz0614/payout-reconciler) |
| hookdiff | Zero-dependency webhook sanitizer, structural JSON diff and reproducible `curl` generator. CLI plus a 100% local browser lab for Stripe, GitHub and Shopify webhooks. | [Live tool](https://crz0614.github.io/hookdiff/) · [Source](https://github.com/crz0614/hookdiff) |
| Remote Gig Desk | Evidence-gated remote-work discovery, application execution and reply tracking | [Protected runtime (401 expected)](https://remote-gig-desk-vercel.vercel.app/) · [Source](https://github.com/crz0614/remote-gig-desk-vercel) |
| Deploy Doctor | PostgreSQL queue, recoverable worker leases, disposable network-disabled Docker workspaces, Prometheus metrics and approval-gated fixes | [Protected control plane (401 expected)](https://ruozhu-deploy-doctor.lambdfefoazis.chatgpt.site) · [Source](https://github.com/crz0614/ruozhu-deploy-doctor) · [Worker milestone](https://github.com/crz0614/ruozhu-deploy-doctor/pull/3) |
| Distributed Job Runner | Durable PostgreSQL execution, recovery, idempotency, authenticated rate limiting and Prometheus metrics | [Source](https://github.com/crz0614/distributed-job-runner) |
| AI Freelance Workbench | Verified opportunity filtering, server-persisted pipeline/drafts, append-only audit events and privacy-safe Prometheus metrics | [Preview](https://ai-freelance-workbench.vercel.app) · [Source](https://github.com/crz0614/ai-freelance-workbench) · [Audit milestone](https://github.com/crz0614/ai-freelance-workbench/pull/5) |
| Multilingual Support Copilot | API-verified GitHub sources, durable triage, signed idempotent webhooks and protected operator mutations | [Preview](https://multilingual-support-copilot.vercel.app) · [Source](https://github.com/crz0614/multilingual-support-copilot) |
| SyncBridge | Signed webhook ingestion, idempotent delivery, bounded retries and durable SQLite/PostgreSQL storage | [Source](https://github.com/crz0614/syncbridge) |
| Scope Lock | Deterministic client-side rule checker for English scope text, with optional EN/ZH comparison, baseline locking and acceptance-matrix export. Not a verified client deployment. | [Open checker](https://crz0614.github.io/ruozhu-portfolio/scope-lock/) · [Source](scope-lock/) |

## Production evidence / 真实交付证据

### SyncBridge outbound safety — 2026-09-01

[Security PR #4](https://github.com/crz0614/syncbridge/pull/4) adds redirect
rejection to REST/Notion delivery and status-only HTTP errors. Local HTTP-server
tests verify that 301/302/303/307/308 redirects never reach a second endpoint with
credentials or payloads. This is source/test evidence, **not** deployed
WordPress-to-CRM end-to-end acceptance. The latter remains unverified.

[安全修复 PR #4](https://github.com/crz0614/syncbridge/pull/4) 为 REST/Notion
投递增加重定向拒绝及 HTTP 错误信息最小化。真实本地 HTTP 服务回归测试覆盖
五种跳转状态，确认第二个端点收不到凭据或数据。这是代码与测试证据，
**不代表** WordPress→CRM 已完成真实部署端到端验收。

[WordPress key-collision fix #5](https://github.com/crz0614/syncbridge/pull/5)
preserves distinct enquiry identifiers instead of stripping punctuation or
folding case. Boundary tests cover Unicode, zero, reserved hash namespaces and
legacy retry keys. Review the connector's bilingual upgrade/replay warning
before installing version 0.1.1. This remains source/CI evidence, not live CRM
acceptance.

[WordPress 编号碰撞修复 #5](https://github.com/crz0614/syncbridge/pull/5)
避免不同询盘编号被误去重，补充 Unicode、零值、哈希命名空间和旧重试键测试。
安装 0.1.1 前须阅读升级与历史数据重放警告；仍不代表真实 CRM 端到端验收。

[Database recovery PR #6](https://github.com/crz0614/syncbridge/pull/6)
separates delivery from outcome persistence: a failed database acknowledgement
retries only the same database write, not an already accepted delivery. SQLite
fault-injection tests cover failures before/after commit and interruptible shutdown;
the health endpoint returns 503 when its database probe fails. Process crashes can
still require reconciliation of `processing` records; this is not exactly-once
delivery or live WordPress→CRM acceptance.

[数据库恢复 PR #6](https://github.com/crz0614/syncbridge/pull/6)
将实际投递与结果写入分离，数据库确认失败时仅重试写入，不立即重复发送。
SQLite 故障注入覆盖提交前后失败与停止信号，健康接口在数据库探测失败时返回
503。进程崩溃后仍可能需要核对 `processing` 记录；不承诺恰好一次投递，
也不将本次回归测试当作真实 WordPress→CRM 验收。

[CSV integrity PR #7](https://github.com/crz0614/syncbridge/pull/7) validates
the complete input before queue writes, rejecting duplicate/empty headers,
incorrect column counts and invalid encoding/quoting. SQLite tests verify no
partial import on format errors, compatibility with prior deduplication keys,
and resumability after database failures. Database ingestion is still per-row,
not a whole-file transaction; directory-watcher concurrency remains unverified.

[CSV 完整性 PR #7](https://github.com/crz0614/syncbridge/pull/7) 在写队列前预检
整份输入，拒绝重复/空列名、列数异常及编码/引号错误。SQLite 回归测试验证坏文件
不会先导入部分行、旧幂等键仍兼容、数据库故障后可重试续传。入库仍按行提交，
不是整文件事务；目录监听并发场景仍待验证，不冒充客户生产验收。

[PostgreSQL container fix #8](https://github.com/crz0614/syncbridge/pull/8)
adds the missing driver to the shipped image and a running-container CI gate:
non-root/read-only startup, PostgreSQL readiness, operator/HMAC authorization,
signed ingestion and deduplication, authenticated HTTP fixture delivery, and
retained database state after restart. This is an actual container integration
test, not an external WordPress→CRM sandbox acceptance.

[PostgreSQL 容器修复 #8](https://github.com/crz0614/syncbridge/pull/8) 补齐镜像
缺失的数据库驱动，并在 CI 中实际启动非 root、只读容器，验证 PostgreSQL、
鉴权、签名入库、去重、HTTP 测试接收端投递和重启后的持久化。
这是容器集成测试，不冒充外部 WordPress→CRM 沙盒验收。

[Native setup repair #9](https://github.com/crz0614/syncbridge/pull/9) restores
the documented `init` command and loads literal `.env` configuration before native
commands. Generated secrets are not printed or overwritten; process environment
wins. CI installs and runs the CLI outside the checkout on Linux, Windows and
macOS. Docker context exclusions and an image-level check prevent local `.env`
from being included. These are installation checks, not external CRM acceptance.

[原生安装修复 #9](https://github.com/crz0614/syncbridge/pull/9) 补齐实际缺失的
初始化命令和配置加载，并增加三个操作系统的真实安装后命令测试。密钥不打印、
不覆盖，进程环境优先；Docker 增加配置排除及镜像内检查。此证据只覆盖安装与
配置，不代表外部 CRM 验收。

[Configuration guard #10](https://github.com/crz0614/syncbridge/pull/10)
requires explicitly selected environment files and rejects unsupported non-empty
database URL schemes before opening storage, preventing accidental SQLite fallback.
[CI #102](https://github.com/crz0614/syncbridge/actions/runs/33541380494) exercises
the configuration regressions, three native installation platforms, and the
PostgreSQL container integration gate. Empty/unset database URLs retain SQLite;
no automatic data migration or external CRM acceptance is claimed.

[配置保护 #10](https://github.com/crz0614/syncbridge/pull/10) 在显式配置文件
缺失或数据库 URL 类型错误时停止，避免误用 SQLite。回归测试覆盖命令不启动、
数据库不被打开及错误信息不泄密；同时运行三平台安装与 PostgreSQL 容器检查。
数据库 URL 未设置/空值仍保留 SQLite 行为；不自动迁移历史数据，不冒充外部 CRM 验收。

### Vesper Commerce Ops bilingual end-to-end path — 2026-09-04

[Commerce API PR #16](https://github.com/crz0614/marketplace-payment-loop/pull/16)
adds authenticated shop management, atomic official-export import and a canonical order
ledger for Amazon, Taobao/Tmall, Pinduoduo, Douyin Shop, Xiaohongshu, Shopify and
WooCommerce. [Translation PR #18](https://github.com/crz0614/marketplace-payment-loop/pull/18)
completes Chinese/English navigation, forms, ledger headings and error messages with a
persisted language switch. [Import guard PR #19](https://github.com/crz0614/marketplace-payment-loop/pull/19)
rejects oversized files, imports above 100 rows and duplicate field mappings before submission.
[Schema evidence PR #20](https://github.com/crz0614/marketplace-payment-loop/pull/20)
tracks the exact deployed tables, indexes, RLS policies and atomic import function so a fresh
environment can reproduce the ledger. [Import audit PR #21](https://github.com/crz0614/marketplace-payment-loop/pull/21)
adds an owner-scoped history of the latest 100 import runs to the API and bilingual console.
[Shop context PR #22](https://github.com/crz0614/marketplace-payment-loop/pull/22) identifies each run by its existing shop and channel without adding a table or dependency. [CSV export PR #27](https://github.com/crz0614/marketplace-payment-loop/pull/27) safely exports the current owner-scoped view. [Status normalization PR #28](https://github.com/crz0614/marketplace-payment-loop/pull/28) preserves the original platform value while PostgreSQL derives pending-payment, processing, shipped, completed, cancelled, refunded or other. [All-row summary PR #29](https://github.com/crz0614/marketplace-payment-loop/pull/29) adds a restricted owner-scoped aggregate beyond the 200-row ledger. [Inventory PR #30](https://github.com/crz0614/marketplace-payment-loop/pull/30) adds an owner-scoped latest-inventory table, atomic shop/SKU upserts, source evidence and low-stock filtering. [Cross-shop inventory PR #31](https://github.com/crz0614/marketplace-payment-loop/pull/31) adds an exact-SKU aggregate for total availability, combined reorder points and affected low-stock shops. [Replenishment export PR #32](https://github.com/crz0614/marketplace-payment-loop/pull/32) exports the selected shop's latest 200 low-stock rows as a formula-safe UTF-8 purchasing handoff without inventing order quantities. [Reconciliation PR #33](https://github.com/crz0614/marketplace-payment-loop/pull/33) finds exact shop/SKU order lines with no inventory record, without fuzzy matching or cross-account access. [Reconciliation actions PR #34](https://github.com/crz0614/marketplace-payment-loop/pull/34) persists owner-scoped investigating/ignored state and a bounded note, while an exact inventory match removes the exception automatically. CI passed all 38 tests. A live authenticated flow persisted `MISSING-ACTION` as investigating with the note `Check September export`, rejected a cross-owner update with 404, then returned no exception after importing an exact inventory match; cleanup confirmed zero remaining test users, sessions, shops, orders, inventory and actions. Direct channel APIs remain disabled until merchant
authorization. The source runbook documents failure boundaries and reverse-order rollback.

[电商 API PR #16](https://github.com/crz0614/marketplace-payment-loop/pull/16)
为 Amazon、淘宝/天猫、拼多多、抖音电商、小红书、Shopify 与 WooCommerce 增加鉴权
店铺管理、官方导出文件原子导入和统一订单账本。[双语修复 PR #18](https://github.com/crz0614/marketplace-payment-loop/pull/18)
补齐导航、表单、账本表头与错误提示的中英文切换并持久保存语言选择；[导入防护 PR #19](https://github.com/crz0614/marketplace-payment-loop/pull/19)
在提交前拦截超大文件、超过 100 行的批次和重复字段映射；[结构证据 PR #20](https://github.com/crz0614/marketplace-payment-loop/pull/20)
把已上线的表、索引、RLS 策略和原子导入函数完整纳入迁移，使新环境可从仓库重建账本；[导入审计 PR #21](https://github.com/crz0614/marketplace-payment-loop/pull/21)
为 API 和双语控制台增加当前账户最近 100 次导入记录；[店铺上下文 PR #22](https://github.com/crz0614/marketplace-payment-loop/pull/22)
复用现有关系标明每次导入的店铺与渠道；[CSV 导出 PR #27](https://github.com/crz0614/marketplace-payment-loop/pull/27)安全导出当前账户视图；[状态归一 PR #28](https://github.com/crz0614/marketplace-payment-loop/pull/28)保留平台原始值，并由 PostgreSQL 生成七类标准状态；[全量汇总 PR #29](https://github.com/crz0614/marketplace-payment-loop/pull/29)增加受限的账户级全量汇总；[库存 PR #30](https://github.com/crz0614/marketplace-payment-loop/pull/30)增加账户隔离的最新库存表、店铺/SKU 原子更新、来源证据和低库存筛选；[跨店铺库存 PR #31](https://github.com/crz0614/marketplace-payment-loop/pull/31)按完全一致的 SKU 汇总可售库存、补货阈值及低库存店铺数；[补货清单 PR #32](https://github.com/crz0614/marketplace-payment-loop/pull/32)将所选店铺最近 200 条低库存记录导出为防公式注入的 UTF-8 采购交接文件，并明确不擅自推断补货数量；[对账异常 PR #33](https://github.com/crz0614/marketplace-payment-loop/pull/33)找出同一店铺中已出现在订单、却没有完全一致库存记录的 SKU，不进行模糊修正或跨账户查询；[异常处理 PR #34](https://github.com/crz0614/marketplace-payment-loop/pull/34)持久保存账户隔离的调查中/已忽略状态和受限备注，并在导入完全匹配库存后自动移除异常。CI 共通过 38 项测试；真实鉴权流程把 `MISSING-ACTION` 保存为调查中并记录 `Check September export`，跨账户更新返回 404，补入完全一致库存后异常清单归零，清理后测试用户、会话、店铺、订单、库存和处理记录均为零。七个平台的直接
API 在取得商家授权前继续关闭；源码运行手册明确记录失败边界与逆序回滚步骤。

### Reconciliation queue filtering — 2026-09-04

[Queue filter PR #35](https://github.com/crz0614/marketplace-payment-loop/pull/35)
adds a server-side, owner-scoped filter for open, investigating and ignored
reconciliation exceptions. Unknown states are rejected before the database call.

### Reconciliation exception export — 2026-09-04

[Exception export PR #36](https://github.com/crz0614/marketplace-payment-loop/pull/36)
adds an authenticated UTF-8 CSV handoff for the currently selected open,
investigating or ignored queue. It includes shop/channel context, order counts,
notes and timestamps, while neutralizing spreadsheet-formula-leading values.
The implementation adds no database table or dependency; all 39 source tests
and the deployment verification workflow passed before merge. Edge Function
v24 serves the export with no-store and an explicit attachment filename.

### Reconciliation shop filtering — 2026-09-04

[Shop filter PR #37](https://github.com/crz0614/marketplace-payment-loop/pull/37)
combines an owned-shop selector with the action-state filter for both the live
queue and its CSV export. Hosted PostgreSQL verification returned one exact
exception for each selected owned shop, rejected another owner's shop with
`shop_not_found`, and confirmed that only `service_role` can execute the RPC.

[店铺筛选 PR #37](https://github.com/crz0614/marketplace-payment-loop/pull/37)
将当前账户拥有的店铺与处理状态组合筛选，并让页面清单和 CSV 导出保持一致。线上
PostgreSQL 验证分别只返回两个所选店铺各自的一个异常，其他账户的店铺被
`shop_not_found` 拒绝，同时确认 RPC 仅允许 `service_role` 执行。

Both CI workflows passed all 38 tests, Edge Function v23 is active, and hosted
acceptance returned only `OPEN-SKU` for the open queue and only `IGNORED-SKU`
for the ignored queue. All disposable users, sessions, shops, imports, orders
and actions were removed after verification.

[对账队列筛选 PR #35](https://github.com/crz0614/marketplace-payment-loop/pull/35)
增加服务端、按账户隔离的待处理／调查中／已忽略筛选，并在查询数据库前拒绝未知状态。
两条 CI 均通过全部 38 项测试，Edge Function v23 已启用；线上验收中，待处理筛选
只返回 `OPEN-SKU`，已忽略筛选只返回 `IGNORED-SKU`。验证后临时用户、会话、店铺、
导入、订单和处理记录均已清零。

### Marketplace atomic checkout settlement — 2026-09-03

[Payment safety PR #8](https://github.com/crz0614/marketplace-payment-loop/pull/8)
moves Checkout event deduplication and order settlement into one restricted PostgreSQL
transaction. It validates paid status, currency, amount, Checkout/order identity and
payment intent; a mismatch rolls back the event record so a corrected Stripe retry is
not suppressed. [CI run 33753880691](https://github.com/crz0614/marketplace-payment-loop/actions/runs/33753880691)
passed 11 tests plus syntax and image-build checks. On 2026-09-03, migration
`20260903130601_atomic_checkout_settlement` was applied to hosted PostgreSQL; a disposable
transaction verified initial settlement, duplicate suppression and rollback, and Edge
Function v4 was deployed. External HTTP probing was blocked by the verification
environment, so current uptime is not claimed. Real Stripe Checkout/webhook/refund
acceptance remains outstanding, so hosted payment routes stay disabled.

[支付安全 PR #8](https://github.com/crz0614/marketplace-payment-loop/pull/8)
将 Checkout 事件去重与订单入账收进同一受限 PostgreSQL 事务，并核验支付状态、
币种、金额、Checkout/订单对应关系及 Payment Intent。校验失败会回滚事件记录，
避免阻断修正后的 Stripe 重试。CI 已通过 11 项测试、语法及镜像构建检查。2026-09-03
已将 `20260903130601_atomic_checkout_settlement` 应用于线上 PostgreSQL，在可回滚
事务中验证首次入账、重复抑制与失败回滚，并部署 Edge Function v4。外部 HTTP 探测受
验证环境网络策略阻止，因此不声明当前在线可用；真实 Stripe 支付、签名 Webhook 与退款
验收仍未完成，线上支付接口继续关闭。

### Marketplace atomic registration — 2026-09-03

[Registration integrity PR #10](https://github.com/crz0614/marketplace-payment-loop/pull/10)
creates the account and first hashed session in one restricted PostgreSQL transaction.
Hosted migration `20260903140721_atomic_registration` was verified with disposable data:
the success path created exactly one user and one session; a forced session conflict
left zero orphan users. Edge Function v5 was deployed. The CI suite passed 11 tests.

[注册完整性 PR #10](https://github.com/crz0614/marketplace-payment-loop/pull/10)
将账户与首个哈希会话收进同一受限 PostgreSQL 事务。线上迁移
`20260903140721_atomic_registration` 使用可回滚数据验证：正常路径只创建一个
用户和一个会话；强制会话冲突后遗留用户为零。Edge Function v5 已部署，CI 的
11 项测试通过。

### Marketplace literal search boundary — 2026-09-03

[Safe-search PR #12](https://github.com/crz0614/marketplace-payment-loop/pull/12)
removes user text from PostgREST filter grammar and passes it to a restricted
PostgreSQL function. CI passed 13 tests. Hosted migration
`20260903150447_safe_listing_search` verified one literal match for metacharacters,
zero false matches, denied execution to `anon` and `authenticated`, and rolled back
all disposable rows. Edge Function v6 was deployed.

[安全搜索 PR #12](https://github.com/crz0614/marketplace-payment-loop/pull/12)
不再把用户输入拼入 PostgREST 过滤语法，而是作为参数传给受限 PostgreSQL 函数。
CI 的 13 项测试通过。线上迁移 `20260903150447_safe_listing_search` 验证特殊字符
只按字面匹配、无误匹配，`anon` 与 `authenticated` 均无执行权限；测试数据全部回滚，
Edge Function v6 已部署。

### Marketplace session revocation — 2026-09-04

[Session logout PR #14](https://github.com/crz0614/marketplace-payment-loop/pull/14)
adds an authenticated logout endpoint and bilingual browser control. The server
deletes the presented hashed session before the browser clears its token; a
database failure does not report a false success. CI passed 14 tests and Edge
Function v7 was deployed.

[会话注销 PR #14](https://github.com/crz0614/marketplace-payment-loop/pull/14)
新增鉴权注销接口和中英双语退出按钮。服务端先删除当前哈希会话，浏览器随后才清除
令牌；数据库失败时不会误报退出成功。CI 的 14 项测试通过，Edge Function v7 已部署。

### Pages deployment recovery — 2026-09-02 (UTC+08:00)

[Pages run 33536150633](https://github.com/crz0614/ruozhu-portfolio/actions/runs/33536150633)
built commit `bf44a82` successfully but timed out in `updating_pages`. A bounded
retry completed successfully at 2026-09-01 18:00:32 UTC without changing code or
weakening checks. This records deployment-system success, not a fresh browser
end-to-end assertion; public-page inspection was unavailable in this check.

Pages 对 `bf44a82` 构建成功，但发布状态持续等待直至超时；仅重试失败任务后
平台确认部署成功，未修改代码或放宽验收。本记录是部署系统证据，不代替新的
浏览器端到端验证；本次公开页面读取未能完成。

This portfolio is an index of inspectable engineering work, not a collection of invented customer dashboards. Each listed project links to source code, a live service where one is available, and an explicit statement of its current operational boundary.

本作品集用于索引可核验的工程成果，不使用虚构客户、虚构订单或浏览器本地样例冒充生产数据。每个项目均链接源代码；具备线上服务的项目同时提供访问地址，并明确说明当前已接入能力与尚未接入的边界。

The former browser-only product mockups are intentionally excluded from the public portfolio. A project is listed only when its operational behavior is supported by a real backend, persistent storage, a third-party API, automated tests, or an explicit deployment boundary.

The [`failpack-demo/`](failpack-demo/) playground is a client-side inspection surface for the published [failpack](https://github.com/crz0614/failpack) CLI. It vendors the same compaction and redaction modules, runs entirely in the browser, and does not present sample activity as a hosted product backend.

The [`ai-quote-portal/`](ai-quote-portal/), [`ai-support-desk/`](ai-support-desk/), [`client-portal/`](client-portal/), [`contract-reviewer/`](contract-reviewer/), [`lead-crm-desk/`](lead-crm-desk/) and [`booking-checkout/`](booking-checkout/) pages are labeled interactive commercial demos. They use sample data in the browser, do not name real clients or report revenue, and are not production systems. The booking demo uses a simulated checkout and does not collect card details.

The legacy `projects/` pages were removed from the published repository as well as the homepage. CI rejects any attempt to restore those browser-local mockups, so obsolete demo URLs cannot remain publicly accessible and contradict the evidence policy.

原有的纯浏览器产品样例已从公开作品集中撤下。只有具备真实后端、持久化存储、第三方 API、自动化测试或明确部署边界的项目才会公开展示。

旧版 `projects/` 页面也已从发布仓库中删除，而不是仅从首页隐藏。CI 会拒绝这些浏览器本地样例重新进入仓库，避免旧演示链接继续公开并与证据标准冲突。

Every documented deployment is probed daily against an explicit HTTP access contract. Public previews must return `200` and contain an application-specific marker, preventing a blank page or wrong deployment from passing. Protected operator surfaces must return `401` rather than expose private data. The Support Copilot contract also exercises its live JSON health API, so a stale frontend-only deployment cannot pass. The probe verifies required content and security headers and rejects redirects to an undocumented host. Each run publishes a machine-readable health report as a GitHub Actions artifact.

所有公开列出的部署均按明确的 HTTP 访问契约每日检查：公开预览必须返回 `200` 并包含应用专属标识，防止空白页或错误部署被误判为正常；受保护的操作界面必须返回 `401`，避免泄露私有数据。Support Copilot 还会实际调用线上 JSON 健康接口，过期的纯前端部署无法通过检查。检查同时核验必要的内容类型与安全响应头，并拒绝跳转到未声明主机的重定向。每次检查都会生成可机器读取的健康报告并保存为 GitHub Actions 构件。

## Capabilities

### Probe failure semantics / 探测失败分类

Reports distinguish `passed`, `failed` (an HTTP response violates its contract),
and `unverified` (no HTTP response because of proxy, DNS, TLS or timeout errors).
Unverified probes keep `healthy=false` and a nonzero exit code, but do not invent
missing content/security headers. Transport details are not proof of an origin
outage. All existing checks remain enforced when a response is received.
No database migration is needed; rollback restores the preceding checker.

报告区分通过、响应不符合契约和未能验证。代理、DNS、TLS 或超时导致未收到
响应时，仍以非零退出码阻止误报健康，但不再声称服务缺少未曾观测到的响应头。
网络错误不等同于源站故障；收到响应后仍执行全部安全和内容检查。无需数据迁移，
回滚时恢复前版检查脚本即可。

- **AI engineering:** structured generation, classification, translation and human approval flows
- **Automation:** browser execution, APIs, resumable tasks and evidence-backed completion
- **Backend:** typed APIs, PostgreSQL, queues, concurrency, retries and metrics
- **Developer tooling:** CI log compaction, worktree isolation, deployment diagnosis, review-safe GitHub automation and explicit security boundaries
- **Languages and platforms:** Python, C++, Rust, Go, TypeScript, Node.js, Next.js, Playwright, Docker and cloud deployment

## Evidence policy

No invented clients, revenue, user counts or delivery metrics are included. Claims are supported by inspectable source, automated checks, live deployments or clearly stated implementation boundaries. Credentials and private records remain outside public repositories.
