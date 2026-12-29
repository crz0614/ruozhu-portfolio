import subprocess
import unittest
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class Element:
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input",
            "link", "meta", "param", "source", "track", "wbr"}

    def __init__(self, tag="", attrs=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.children = []

    def find_all(self, tag=None, cls=None, id=None, **attrs):
        found = []
        for child in self.children:
            if isinstance(child, Element):
                if ((tag is None or child.tag == tag)
                        and (cls is None or cls in (child.attrs.get("class") or "").split())
                        and (id is None or child.attrs.get("id") == id)
                        and all(child.attrs.get(k.replace("_", "-")) == v for k, v in attrs.items())):
                    found.append(child)
                found.extend(child.find_all(tag, cls, id, **attrs))
        return found

    def one(self, tag=None, cls=None, id=None):
        found = self.find_all(tag, cls, id)
        if len(found) != 1:
            raise AssertionError(
                f"Expected one element tag={tag!r}, class={cls!r}, id={id!r}; found {len(found)}"
            )
        return found[0]

    def text(self):
        parts = [c.text() if isinstance(c, Element) else c for c in self.children]
        return " ".join("".join(parts).split())

    def links(self):
        links = [self.attrs.get("href")] if self.tag == "a" else []
        return links + [a.attrs.get("href") for a in self.find_all("a")]


class HomepageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.root = Element()
        self.stack = [self.root]
        self.feed((ROOT / "index.html").read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        element = Element(tag, attrs)
        self.stack[-1].children.append(element)
        if tag not in Element.VOID:
            self.stack.append(element)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Element(tag, attrs))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)


PROXY_TOOLS = [
    ("Proxy Error Explainer", "proxy-error-explainer"),
    ("ProxyEnv Matrix", "proxyenv-matrix"),
    ("SOCKS5 DNS Witness", "socks5-dns-witness"),
]


def github(repo):
    return f"https://github.com/crz0614/{repo}"


def pages(repo):
    return f"https://crz0614.github.io/{repo}/"


class PortfolioShowcaseTests(unittest.TestCase):
    def setUp(self):
        self.home = HomepageParser().root

    def card_title(self, card):
        heading = card.one("h3")
        links = heading.find_all("a")
        source = links[0] if links else heading
        return "".join(
            child for child in source.children if isinstance(child, str)
        ).strip()

    def test_homepage_has_two_flagship_zones(self):
        work = self.home.one("section", id="work")
        zones = [c for c in work.children if isinstance(c, Element) and c.tag == "section"]
        self.assertEqual([z.attrs.get("id") for z in zones], ["templates", "projects"])

        # Zone 1: one real flagship commercial template suite, no fabricated products.
        templates = self.home.one("section", id="templates")
        self.assertIn("Commercial template suites", templates.text())
        self.assertIn("Multi-surface Next.js + Tailwind commercial template suites", templates.text())
        suites = templates.find_all("article", cls="suite")
        self.assertEqual(len(suites), 1)
        self.assertEqual(self.card_title(suites[0]), "ProxyGrid Template")
        self.assertEqual(templates.find_all("article", cls="pcard"), [])

        # Zone 2: exactly the four flagship custom full-stack projects, in order.
        projects = self.home.one("section", id="projects")
        self.assertIn("Custom full-stack projects", projects.text())
        cards = projects.find_all("article", cls="pcard")
        self.assertEqual(
            [self.card_title(c) for c in cards],
            ["ProxyFlow", "Deploy Doctor", "SyncBridge", "Remote Gig Desk"],
        )
        self.assertEqual(
            [c.one("span", cls="num").text() for c in cards],
            ["01", "02", "03", "04"],
        )
        expected_links = {
            "Deploy Doctor": github("ruozhu-deploy-doctor"),
            "SyncBridge": github("syncbridge"),
            "Remote Gig Desk": github("remote-gig-desk-vercel"),
        }
        for card in cards:
            title = self.card_title(card)
            with self.subTest(project=title):
                self.assertTrue(any(p.text() for p in card.find_all("p")))
                if title in expected_links:
                    self.assertEqual(card.one("h3").one("a").attrs.get("href"), expected_links[title])
                    self.assertIn(expected_links[title], card.one("div", cls="plinks").links())
        proxyflow = cards[0]
        self.assertIn("HTTP and SOCKS5", proxyflow.text())
        self.assertIn("bilingual admin dashboard", proxyflow.text())
        self.assertFalse(
            any((l or "").startswith("http") for l in proxyflow.links()),
            "ProxyFlow has no verified public URL; do not invent one",
        )

        # No category filter bar and no scattered small-utility cards anywhere on the homepage.
        self.assertEqual(self.home.find_all("div", cls="filters"), [])
        self.assertEqual(self.home.find_all(id="filter-status"), [])
        self.assertEqual(self.home.find_all("section", id="demos"), [])
        source = (ROOT / "index.html").read_text(encoding="utf-8")
        for utility in (
            "Proxy Error Explainer", "ProxyEnv Matrix", "SOCKS5 DNS Witness", "failpack",
            "wt-slot", "Payout Reconciler", "hookdiff", "Marketplace Payment Loop",
            "Vesper Commerce Ops", "AI Freelance Workbench", "proxy-error-explainer",
            "proxyenv-matrix", "socks5-dns-witness", "12 projects",
        ):
            self.assertNotIn(utility, source, f"{utility} should be off the homepage")
        for card in self.home.find_all("article", cls="pcard"):
            self.assertIn("flagship", (card.attrs.get("class") or "").split())

        # One subtle archive line under Zone 2 links to all repositories.
        archive = projects.find_all("p", cls="archive")
        self.assertEqual(len(archive), 1)
        self.assertEqual(archive[0].attrs.get("data-i18n-html"), "archive")
        self.assertEqual(archive[0].links(), ["https://github.com/crz0614?tab=repositories"])

    def test_navigation_and_hero_reflect_two_zones(self):
        expected = ["#templates", "#projects", "#services", "#contact"]
        nav = self.home.one("nav", cls="nav-links")
        self.assertEqual([a.attrs.get("href") for a in nav.find_all("a")], expected)
        self.assertEqual([a.text() for a in nav.find_all("a")], ["Templates", "Projects", "Services", "Contact"])
        menu = self.home.one("div", cls="menu-panel")
        self.assertEqual([a.attrs.get("href") for a in menu.find_all("a")][:4], expected)

        panel = self.home.one("ul", cls="plist")
        rows = panel.find_all("a")
        self.assertEqual(
            [r.one("strong").text() for r in rows],
            ["ProxyGrid Template", "ProxyFlow", "Deploy Doctor", "SyncBridge", "Remote Gig Desk"],
        )
        self.assertEqual(len(self.home.one("div", cls="panel-progress").find_all("i")), len(rows))
        self.assertIn("#templates", self.home.one("div", cls="hero-cta").links())

    def test_homepage_features_proxygrid_with_public_purchase_link(self):
        templates = self.home.one("section", id="templates")
        card = templates.one("article", cls="suite")
        self.assertEqual(card.attrs.get("id"), "proxygrid-template")
        self.assertIn("B2B PROXY STOREFRONT & RESELLER DASHBOARD", card.text())
        links = card.one("div", cls="plinks").find_all("a")
        self.assertEqual(
            [(" ".join(link.text().split()), link.attrs.get("href")) for link in links],
            [
                ("Live demo →", "https://crz0614.github.io/proxygrid-demo/"),
                ("Get template ($99) →", "https://ruozhu.gumroad.com/l/qznqoo"),
            ],
        )
        source = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertNotIn("github.com/crz0614/proxygrid-template", source)
        self.assertNotIn("crz0614.github.io/proxygrid-template", source)

    def test_commercial_demo_pages_remain_published(self):
        for demo in (
            "ai-quote-portal", "ai-support-desk", "client-portal",
            "contract-reviewer", "lead-crm-desk", "booking-checkout", "failpack-demo",
        ):
            self.assertTrue((ROOT / demo / "index.html").is_file(), demo)

    def test_homepage_has_vesper_chen_attribution_and_footer(self):
        email = "chenruozhu0614@gmail.com"
        info = self.home.one("aside", cls="project-info")
        label = info.one("div", cls="pi-label")
        self.assertEqual(label.text(), "PROJECT INFO")
        label.one("span", cls="pi-dot")
        self.assertEqual(info.one("strong", cls="pi-name").text(), "Vesper Chen")
        self.assertEqual(
            info.one("p", cls="pi-role").text(),
            "Developer & Maintainer of this portfolio project.",
        )
        contact = info.one("div", cls="pi-contact").one("a")
        self.assertEqual(contact.text(), f"Contact: {email}")
        self.assertEqual(contact.attrs.get("href"), f"mailto:{email}")

        footer = self.home.one("footer", cls="site-footer")
        bar = footer.one("div", cls="foot-bar")
        self.assertEqual(
            bar.one("p").text(),
            f"© 2026 Vesper Chen Portfolio. Designed & Developed by Vesper Chen. | Email: {email}",
        )
        self.assertIn(f"mailto:{email}", bar.links())
        for href in ("#templates", "#projects", "https://github.com/crz0614?tab=repositories"):
            self.assertIn(href, footer.links())
        for _, repo in PROXY_TOOLS:
            self.assertNotIn(pages(repo), footer.links())

        for block in (info, footer):
            self.assertNotRegex(block.text(), r"[\u3400-\u9fff]")

        contact_section = self.home.one("section", id="contact")
        self.assertTrue(any(
            (link or "").split("?", 1)[0] == f"mailto:{email}"
            for link in contact_section.links()
        ))

    def test_homepage_offers_custom_development_services(self):
        email = "chenruozhu0614@gmail.com"
        services = self.home.one("section", id="services")
        text = services.text()
        for phrase in (
            "Custom development",
            "Custom websites & storefronts",
            "Web & mobile apps",
            "Backend, APIs & databases",
            "Integrations & payments",
            "Proxy & network tooling",
            "Automation, fixes & deployment",
            "Any coding work",
            "Clarify scope first",
            "Written scope & acceptance criteria",
            "Milestone delivery & clean handoff",
        ):
            self.assertIn(phrase, text)
        self.assertEqual(len(services.find_all("article", cls="svc-item")), 6)
        self.assertEqual(len(services.find_all("li", cls="svc-step")), 3)
        inquiry = f"mailto:{email}?subject=Custom%20Development%20Inquiry"
        self.assertIn(inquiry, services.links())
        self.assertEqual(len(services.find_all("button", cls="copy-btn")), 2)
        self.assertNotRegex(text, r"[\u3400-\u9fff]")

        # Placed directly after Selected Work, and reachable from header, mobile menu and footer.
        main = self.home.one("main")
        ids = [c.attrs.get("id") for c in main.children
               if isinstance(c, Element) and c.tag == "section"]
        self.assertEqual(ids[ids.index("work") + 1], "services")
        self.assertNotIn("demos", ids)
        nav = self.home.one("nav", cls="nav-links")
        self.assertIn("#services", nav.links())
        menu = self.home.one("details", cls="menu")
        self.assertIn("#services", menu.links())
        self.assertIn("#services", self.home.one("footer", cls="site-footer").links())
        self.assertIn("#services", self.home.one("p", cls="hero-note").links())

    def test_services_project_type_selector_is_interactive_and_accessible(self):
        from urllib.parse import parse_qs, urlsplit

        services = self.home.one("section", id="services")
        tracks = ["websites", "apps", "backend", "integrations", "proxy", "automation", "other"]

        cards = services.find_all("article", cls="svc-item")
        self.assertEqual([c.attrs.get("data-track") for c in cards], tracks[:6])
        for card in cards:
            self.assertEqual(card.attrs.get("role"), "button")
            self.assertEqual(card.attrs.get("tabindex"), "0")
            self.assertIn(card.attrs.get("aria-pressed"), {"true", "false"})
            self.assertEqual(len(card.find_all("span", cls="svc-check")), 1)
        self.assertEqual([c.attrs.get("aria-pressed") for c in cards].count("true"), 1)

        pills = services.find_all("button", cls="svc-pill-btn")
        self.assertEqual([b.attrs.get("data-track") for b in pills], tracks)
        for pill in pills:
            self.assertEqual(pill.attrs.get("type"), "button")
            self.assertIn(pill.attrs.get("aria-pressed"), {"true", "false"})

        other = services.one(cls="svc-any")
        self.assertEqual(other.attrs.get("data-track"), "other")
        self.assertEqual(other.attrs.get("role"), "button")
        self.assertEqual(other.attrs.get("tabindex"), "0")

        preview = services.one(id="svc-preview")
        self.assertTrue(preview.one(id="svc-preview-title").text())
        self.assertGreaterEqual(len(preview.one(id="svc-deliverables").find_all("li")), 3)
        self.assertGreaterEqual(len(preview.one(id="svc-stack").find_all("li")), 2)
        self.assertEqual(preview.one(id="svc-live").attrs.get("aria-live"), "polite")

        # Both "Discuss your project" buttons carry a pre-filled subject and starter body.
        for cta_id in ("svc-top-btn", "svc-preview-btn"):
            href = services.one("a", id=cta_id).attrs.get("href")
            parsed = urlsplit(href)
            self.assertEqual(parsed.scheme, "mailto")
            self.assertEqual(parsed.path, "chenruozhu0614@gmail.com")
            query = parse_qs(parsed.query)
            self.assertTrue(query["subject"][0].startswith("Inquiry: "))
            body = query["body"][0]
            for prompt in ("Project type:", "What I want to build or fix:", "Timeline:", "Links or current setup:"):
                self.assertIn(prompt, body)

        source = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn("Services: project-type selector", source)
        for key in tracks:
            self.assertIn(f"{key}:{{title:", source)
        self.assertIn("encodeURIComponent(t.subject)", source)
        self.assertIn("encodeURIComponent(body)", source)
        self.assertIn("aria-pressed", source)

    def test_homepage_has_six_language_switcher(self):
        import re

        source = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('<html lang="en">', source)
        self.assertNotRegex(source, r"[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]", "static index.html must stay English")

        languages = ["en", "ja", "zh-Hant", "zh-Hans", "ko", "es"]
        switchers = self.home.find_all(cls="lang-switch")
        self.assertEqual(len(switchers), 2, "expected a desktop and a mobile-drawer language switcher")
        classes = [sw.attrs.get("class", "").split() for sw in switchers]
        self.assertEqual(sum("lang-desktop" in c for c in classes), 1)
        self.assertEqual(sum("lang-mobile" in c for c in classes), 1)
        header = self.home.one("header", cls="site-head")
        self.assertEqual(len(header.find_all(cls="lang-desktop")), 1)
        self.assertEqual(len(header.one("div", cls="menu-panel").find_all(cls="lang-mobile")), 1)
        for switcher in switchers:
            button = switcher.one("button", cls="lang-btn")
            self.assertEqual(button.attrs.get("aria-haspopup"), "listbox")
            self.assertEqual(button.attrs.get("aria-expanded"), "false")
            self.assertEqual(button.one("span", cls="lang-code").text(), "EN")
            options = switcher.one("ul", cls="lang-list")
            self.assertEqual(options.attrs.get("role"), "listbox")
            items = options.find_all("li")
            self.assertEqual([o.attrs.get("data-lang") for o in items], languages)
            self.assertEqual(
                [o.attrs.get("data-lang") for o in items if o.attrs.get("aria-selected") == "true"],
                ["en"],
            )

        self.assertIn('src="assets/i18n.js"', source)
        self.assertIn("i18n-pending", source)
        i18n_path = ROOT / "assets" / "i18n.js"
        self.assertTrue(i18n_path.is_file(), "assets/i18n.js is missing")
        script = i18n_path.read_text(encoding="utf-8")
        for code in languages:
            self.assertIn(f"code: '{code}'", script, f"missing language {code}")
        for marker in ("DICT.ja =", "DICT['zh-Hant'] =", "DICT['zh-Hans'] =", "DICT.ko =", "DICT.es ="):
            self.assertIn(marker, script)
        for native in ("\\u65e5\\u672c\\u8a9e", "\\u7e41\\u9ad4\\u4e2d\\u6587", "\\u7b80\\u4f53\\u4e2d\\u6587", "\\ud55c\\uad6d\\uc5b4", "Espa\\u00f1ol"):
            self.assertIn(native, script)
        self.assertIn("portfolio_lang", script)
        self.assertIn("localStorage", script)
        self.assertIn("get('lang')", script)
        self.assertIn("document.documentElement.lang = lang", script)
        self.assertIn("document.title = m.title", script)
        for hook in ("__portfolioServicesRefresh", "__portfolioFilterStatus", "__portfolioMenuLabel"):
            self.assertIn(hook, source)
            self.assertIn(hook, script)
        for block in ("heroNote", "contactSmall", "archive", "handover"):
            self.assertIn(f'data-i18n-html="{block}"', source)
        for phrase in (
            "Commercial template suites", "Custom full-stack projects", "ProxyGrid Template is the suite available today.",
            "Templates", "Projects", "Source not published",
        ):
            self.assertGreaterEqual(script.count(f'"{phrase}'), 5, f"{phrase} is not translated in all five languages")
        self.assertEqual(script.count("archive:"), 5)
        # The switcher never rewrites the attribution name.
        self.assertIsNone(re.search(r'"Vesper Chen"\s*:', script))

    def test_homepage_links_are_valid(self):
        elements = self.home.find_all()
        ids = [e.attrs["id"] for e in elements if "id" in e.attrs]
        duplicates = [value for value, count in Counter(ids).items() if count > 1]
        self.assertEqual(duplicates, [])

        links = self.home.find_all("a")
        self.assertTrue(links)
        resources = links + self.home.find_all("link")
        resources += [e for e in self.home.find_all("img") + self.home.find_all("script") if "src" in e.attrs]
        for element in resources:
            attr = "src" if element.tag in {"img", "script"} else "href"
            link = element.attrs.get(attr)
            with self.subTest(link=link):
                self.assertTrue(link and link.strip(), "Empty link or resource")
                self.assertEqual(link, link.strip())
                parsed = urlsplit(link)
                if element.tag == "a":
                    self.assertTrue(element.text() or element.attrs.get("aria-label"), "Link has no accessible name")
                if parsed.scheme == "https":
                    self.assertTrue(parsed.hostname)
                    if parsed.hostname == "github.com":
                        parts = parsed.path.strip("/").split("/")
                        self.assertEqual(parts[0], "crz0614")
                    elif parsed.hostname == "crz0614.github.io":
                        self.assertTrue(parsed.path.strip("/"))
                elif parsed.scheme == "mailto":
                    self.assertEqual(parsed.path, "chenruozhu0614@gmail.com")
                else:
                    self.assertFalse(parsed.scheme or parsed.netloc, f"Unexpected link: {link}")
                    path = unquote(parsed.path)
                    if path:
                        self.assertFalse(path.startswith("/"), "Local links must work under the portfolio subpath")
                        target = (ROOT / path).resolve()
                        self.assertTrue(target.is_relative_to(ROOT))
                        if target.is_dir():
                            target = target / "index.html"
                        self.assertTrue(target.is_file(), f"Missing local target: {link}")
                    else:
                        self.assertTrue(parsed.fragment, "Empty anchor")
                        self.assertIn(unquote(parsed.fragment), ids)

    def test_homepage_inquiry_links_use_existing_issue_template(self):
        inquiry = [
            a.attrs["href"] for a in self.home.find_all("a")
            if "/ruozhu-portfolio/issues/new" in (a.attrs.get("href") or "")
        ]
        self.assertTrue(inquiry)
        for link in inquiry:
            parsed = urlsplit(link)
            self.assertTrue(parsed.query.startswith("template="))
            template = parsed.query.split("=", 1)[1]
            self.assertTrue((ROOT / ".github" / "ISSUE_TEMPLATE" / template).is_file())

    def test_playground_is_client_side_and_exposes_required_controls(self):
        page = (ROOT / "failpack-demo" / "index.html").read_text(encoding="utf-8")
        script = (ROOT / "failpack-demo" / "playground.js").read_text(encoding="utf-8")
        self.assertIn('id="logInput"', page)
        self.assertIn('id="budget"', page)
        self.assertIn('min="500"', page)
        self.assertIn('max="3000"', page)
        self.assertIn('id="redact"', page)
        self.assertIn('id="copyPacket"', page)
        self.assertIn("data-sample=\"vitest\"", page)
        self.assertIn("data-sample=\"docker\"", page)
        self.assertIn("data-sample=\"pytest\"", page)
        self.assertIn("ceil(UTF-8 bytes / 3.7)", page)
        self.assertIn("chenruozhu0614@gmail.com", page)
        self.assertIn("packLog", script)
        self.assertIn("sourceText", script)
        self.assertIn("examples/github-actions-vitest.log", script)
        self.assertIn("examples/docker-build-fail.log", script)
        self.assertIn("examples/pytest-fail.log", script)
        self.assertNotIn("fetch(\"/api", script)
        for name in (
            "github-actions-vitest.log",
            "docker-build-fail.log",
            "pytest-fail.log",
        ):
            self.assertTrue((ROOT / "failpack-demo" / "examples" / name).is_file())
        pytest_log = (ROOT / "failpack-demo" / "examples" / "pytest-fail.log").read_text(encoding="utf-8")
        self.assertIn("sk-demoFakePlaygroundKeyOnly1234567890abcd", pytest_log)
        vitest_log = (ROOT / "failpack-demo" / "examples" / "github-actions-vitest.log").read_text(encoding="utf-8")
        self.assertIn("ghp_R4nD0mFakeTokenForDemoOnly1234567xyz", vitest_log)

    def test_playground_engine_matches_published_compaction_behavior(self):
        completed = subprocess.run(
            ["node", str(ROOT / "scripts" / "test_failpack_demo.mjs")],
            cwd=ROOT,
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(completed.returncode, 0, completed.stdout + completed.stderr)
        self.assertIn("failpack playground engine checks passed", completed.stdout)

    def test_commercial_demos_are_labeled_client_side_and_interactive(self):
        pages = {
            "ai-quote-portal": ["Interactive demo estimate, not a binding quote", "Copy proposal brief", "Web App", "1-Week MVP"],
            "ai-support-desk": ["Interactive demo data only", "Damaged item on arrival", "VIP exchange request", "audit trail"],
            "client-portal": ["Interactive demo data only", "Deliverable sign-off", "Change-request log", "USD", "CNY", "EUR"],
            "contract-reviewer": ["Interactive demo data only", "Sample SaaS Master Services Agreement", "Copy review memo", "Export Markdown memo", "not legal advice"],
            "lead-crm-desk": ["Interactive demo data only", "Sample lead table", "Minimum fit score", "Copy sequence", "Export sequence CSV"],
            "booking-checkout": ["Simulated demo checkout", "No credit card fields", "Download calendar invite (.ics)", "Confirm simulated booking"],
        }
        for folder, markers in pages.items():
            page = (ROOT / folder / "index.html").read_text(encoding="utf-8")
            script = (ROOT / folder / "app.js").read_text(encoding="utf-8")
            self.assertIn("chenruozhu0614@gmail.com", page)
            self.assertIn('type="module"', page)
            self.assertNotIn("fetch(\"/api", script)
            for marker in markers:
                self.assertIn(marker, page)
        completed = subprocess.run(
            ["node", str(ROOT / "scripts" / "test_commercial_demos.mjs")],
            cwd=ROOT,
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(completed.returncode, 0, completed.stdout + completed.stderr)
        self.assertIn("commercial demo engine checks passed", completed.stdout)

    def test_new_commercial_demos_engines_and_honesty_labels(self):
        booking = (ROOT / "booking-checkout" / "index.html").read_text(encoding="utf-8").lower()
        for forbidden in ('autocomplete="cc-', 'name="card', 'id="card', 'id="cvv"', 'id="cvc"', "name on card"):
            self.assertNotIn(forbidden, booking)
        self.assertNotIn('type="tel"', booking)
        self.assertIn("no credit card fields", booking)
        contract = (ROOT / "contract-reviewer" / "index.html").read_text(encoding="utf-8")
        leads = (ROOT / "lead-crm-desk" / "index.html").read_text(encoding="utf-8")
        self.assertIn("Sample contracts are fictional", contract)
        self.assertIn("Sample companies, contacts and scores are fictional", leads)
        completed = subprocess.run(
            ["node", str(ROOT / "scripts" / "test_new_commercial_demos.mjs")],
            cwd=ROOT,
            check=False,
            capture_output=True,
            text=True,
        )
        self.assertEqual(completed.returncode, 0, completed.stdout + completed.stderr)
        self.assertIn("new commercial demo engine checks passed", completed.stdout)

    def test_every_html_page_has_english_attribution(self):
        pages = sorted(ROOT.glob("**/index.html"))
        self.assertGreaterEqual(len(pages), 10)
        for page in pages:
            source = page.read_text(encoding="utf-8")
            self.assertIn("PROJECT INFO", source, page)
            self.assertIn("Vesper Chen", source, page)
            self.assertIn("Contact: chenruozhu0614@gmail.com", source, page)
            self.assertIn("Designed &amp; Developed by Vesper Chen.", source, page)
            self.assertIn("mailto:chenruozhu0614@gmail.com", source, page)
            card = source.split('class="project-info', 1)[1].split("</aside>", 1)[0]
            footer = source.split('class="site-footer', 1)[1].split("</footer>", 1)[0]
            for block in (card, footer):
                self.assertNotRegex(block, r"[\u3400-\u9fff]", page)
                self.assertIn("Vesper Chen", block, page)


if __name__ == "__main__":
    unittest.main()
