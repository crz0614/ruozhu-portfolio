"""Fail CI when the public portfolio regresses to local-only demos or broken links."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import re


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
DEMO = ROOT / "failpack-demo" / "index.html"
COMMERCIAL_DEMOS = [
    ROOT / "ai-quote-portal" / "index.html",
    ROOT / "ai-support-desk" / "index.html",
    ROOT / "client-portal" / "index.html",
    ROOT / "contract-reviewer" / "index.html",
    ROOT / "lead-crm-desk" / "index.html",
    ROOT / "booking-checkout" / "index.html",
]
EXTRA_PAGES = [
    ROOT / "commerce-ops" / "index.html",
    ROOT / "marketloop" / "index.html",
]
CANONICAL_REPOS = {
    "remote-gig-desk-vercel",
    "ruozhu-deploy-doctor",
    "distributed-job-runner",
    "ai-freelance-workbench",
    "multilingual-support-copilot",
    "marketplace-payment-loop",
    "failpack",
    "wt-slot",
    "payout-reconciler",
    "hookdiff",
}
CJK = re.compile(r"[\u3400-\u9fff]")
ATTRIBUTION_MARKERS = (
    "PROJECT INFO",
    "Vesper Chen",
    "Developer &amp; Maintainer of this",
    "Contact: chenruozhu0614@gmail.com",
    "mailto:chenruozhu0614@gmail.com",
    "Designed &amp; Developed by Vesper Chen.",
    "© 2026",
)


class Links(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.values: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        key = "href" if tag in {"a", "link"} else "src" if tag in {"img", "script"} else None
        if key and values.get(key):
            self.values.append(values[key] or "")


def collect_links(path: Path) -> tuple[str, list[str]]:
    source = path.read_text(encoding="utf-8")
    parser = Links()
    parser.feed(source)
    return source, parser.values


def resolve_local(page: Path, link: str) -> Path:
    clean = link.split("#", 1)[0].split("?", 1)[0]
    if clean.endswith("/"):
        clean = clean + "index.html"
    return (page.parent / clean).resolve()


def attribution_blocks(source: str) -> str:
    chunks: list[str] = []
    for pattern in (
        r'<aside class="project-info[^"]*"[\s\S]*?</aside>',
        r'<footer class="site-footer[^"]*"[\s\S]*?</footer>',
    ):
        chunks.extend(re.findall(pattern, source))
    return "\n".join(chunks)


def main() -> None:
    assert DEMO.exists(), "failpack playground page is missing"
    for demo in COMMERCIAL_DEMOS:
        assert demo.exists(), f"commercial demo page is missing: {demo.relative_to(ROOT)}"
    for extra in EXTRA_PAGES:
        assert extra.exists(), f"published page is missing: {extra.relative_to(ROOT)}"
    pages = [INDEX, DEMO, *COMMERCIAL_DEMOS, *EXTRA_PAGES]
    github_repos: set[str] = set()
    link_count = 0
    forbidden = ("open demo · 打开演示", "stores sample activity locally", "six bilingual product demos")

    for page in pages:
        source, links = collect_links(page)
        lowered = source.lower()
        for phrase in forbidden:
            assert phrase not in lowered, f"browser-only demo claim returned: {phrase}"
        for marker in ATTRIBUTION_MARKERS:
            assert marker in source, f"missing attribution marker on {page.relative_to(ROOT)}: {marker}"
        blocks = attribution_blocks(source)
        assert blocks, f"missing PROJECT INFO card or footer on {page.relative_to(ROOT)}"
        assert "Vesper Chen" in blocks, f"attribution must name Vesper Chen on {page.relative_to(ROOT)}"
        assert not CJK.search(blocks), f"Chinese characters found in attribution on {page.relative_to(ROOT)}"
        if page == INDEX:
            for marker in ('id="templates"', 'id="projects"', 'https://github.com/crz0614/syncbridge', 'https://github.com/crz0614/ruozhu-deploy-doctor',
                           'https://github.com/crz0614/remote-gig-desk-vercel',
                           'https://github.com/crz0614?tab=repositories'):
                assert marker in source, f"homepage is missing two-zone marker: {marker}"
            for removed in ('class="filters"', 'id="demos"', 'proxy-error-explainer/', 'proxyenv-matrix/',
                            'socks5-dns-witness/', 'failpack-demo/'):
                assert removed not in source, f"scattered item returned to the homepage: {removed}"
            assert "github.com/crz0614/proxygrid-template" not in source, "private template repo must not be linked"
            for filename in ('index.html', 'assets/store.js', 'assets/i18n.js'):
                content = (ROOT / filename).read_text(encoding='utf-8').lower()
                for withdrawn in ('proxygrid', 'qznqoo'):
                    assert withdrawn not in content, f'withdrawn template remains in {filename}'
        link_count += len(links)
        for link in links:
            parsed = urlparse(link)
            if parsed.scheme in {"http", "https", "mailto"} or link.startswith("#"):
                if parsed.netloc == "github.com" and parsed.path.startswith("/crz0614/"):
                    github_repos.add(parsed.path.strip("/").split("/")[1])
                continue
            target = resolve_local(page, link)
            assert target.exists(), f"broken local link on {page.relative_to(ROOT)}: {link}"

    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    documented = {repo for repo in CANONICAL_REPOS if f"https://github.com/crz0614/{repo}" in readme}
    missing = CANONICAL_REPOS - github_repos - documented
    assert not missing, f"missing canonical repository links: {sorted(missing)}"
    print(f"verified {link_count} links and {len(github_repos)} project repositories")


if __name__ == "__main__":
    main()
