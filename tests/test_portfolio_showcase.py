import subprocess
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class PortfolioShowcaseTests(unittest.TestCase):
    def test_homepage_showcases_failpack_and_wt_slot(self):
        homepage = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('id="tools"', homepage)
        self.assertIn("https://github.com/crz0614/failpack", homepage)
        self.assertIn("https://github.com/crz0614/wt-slot", homepage)
        self.assertIn('href="failpack-demo/"', homepage)
        self.assertIn("1,318 → 69 lines", homepage)
        self.assertIn("~98.4% saved", homepage)
        self.assertIn("429 → 41 lines", homepage)
        self.assertIn("~93.5% saved", homepage)
        self.assertIn("384 → 60 lines", homepage)
        self.assertIn("~93.7% saved", homepage)
        self.assertIn("23/23", homepage)
        self.assertIn("27/27", homepage)
        self.assertIn("ghp_", homepage)
        self.assertIn("River studio", homepage)
        self.assertIn("chenruozhu0614@gmail.com", homepage)
        self.assertIn('id="commercial"', homepage)
        self.assertIn('href="ai-quote-portal/"', homepage)
        self.assertIn('href="ai-support-desk/"', homepage)
        self.assertIn('href="client-portal/"', homepage)
        self.assertIn('href="contract-reviewer/"', homepage)
        self.assertIn('href="lead-crm-desk/"', homepage)
        self.assertIn('href="booking-checkout/"', homepage)
        self.assertIn("AI Quote & Scope Intake Portal", homepage)
        self.assertIn("E-commerce AI Support & Order Ops Desk", homepage)
        self.assertIn("Client Delivery & Milestone Portal", homepage)
        self.assertIn("AI Contract & PDF Risk Reviewer", homepage)
        self.assertIn("AI Lead Scoring & Outreach CRM Desk", homepage)
        self.assertIn("Booking Calendar & Checkout Conversion Flow", homepage)
        self.assertIn("mailto:chenruozhu0614@gmail.com?subject=Contract%20reviewer%20build", homepage)
        self.assertIn("mailto:chenruozhu0614@gmail.com?subject=Lead%20CRM%20desk%20build", homepage)
        self.assertIn("mailto:chenruozhu0614@gmail.com?subject=Booking%20checkout%20build", homepage)
        self.assertIn("https://crz0614.github.io/payout-reconciler/", homepage)
        self.assertIn("https://github.com/crz0614/payout-reconciler", homepage)
        self.assertIn("https://crz0614.github.io/hookdiff/", homepage)
        self.assertIn("https://github.com/crz0614/hookdiff", homepage)
        self.assertIn("Payout Reconciler", homepage)
        self.assertIn("hookdiff", homepage)
        self.assertIn("PROJECT INFO", homepage)
        self.assertIn("Designed &amp; Developed by Vesper Chen.", homepage)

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
