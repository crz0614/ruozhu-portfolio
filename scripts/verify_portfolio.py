"""Fail CI when the public portfolio regresses to local-only demos or broken links."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse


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
CANONICAL_REPOS = {
    "remote-gig-desk-vercel",
    "ruozhu-deploy-doctor",
    "distributed-job-runner",
    "ai-freelance-workbench",
    "multilingual-support-copilot",
    "marketplace-payment-loop",
    "failpack",
    "wt-slot",
}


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


def main() -> None:
    assert DEMO.exists(), "failpack playground page is missing"
    for demo in COMMERCIAL_DEMOS:
        assert demo.exists(), f"commercial demo page is missing: {demo.relative_to(ROOT)}"
    pages = [INDEX, DEMO, *COMMERCIAL_DEMOS]
    github_repos: set[str] = set()
    link_count = 0
    forbidden = ("open demo · 打开演示", "stores sample activity locally", "six bilingual product demos")

    for page in pages:
        source, links = collect_links(page)
        lowered = source.lower()
        for phrase in forbidden:
            assert phrase not in lowered, f"browser-only demo claim returned: {phrase}"
        if page == INDEX:
            assert "failpack-demo/" in source, "homepage must link the failpack playground"
            assert "ai-quote-portal/" in source, "homepage must link the quote portal demo"
            assert "ai-support-desk/" in source, "homepage must link the support desk demo"
            assert "client-portal/" in source, "homepage must link the client portal demo"
            assert "contract-reviewer/" in source, "homepage must link the contract reviewer demo"
            assert "lead-crm-desk/" in source, "homepage must link the lead CRM desk demo"
            assert "booking-checkout/" in source, "homepage must link the booking checkout demo"
            assert "github.com/crz0614/failpack" in source
            assert "github.com/crz0614/wt-slot" in source
        link_count += len(links)
        for link in links:
            parsed = urlparse(link)
            if parsed.scheme in {"http", "https", "mailto"} or link.startswith("#"):
                if parsed.netloc == "github.com" and parsed.path.startswith("/crz0614/"):
                    github_repos.add(parsed.path.strip("/").split("/")[1])
                continue
            target = resolve_local(page, link)
            assert target.exists(), f"broken local link on {page.relative_to(ROOT)}: {link}"

    missing = CANONICAL_REPOS - github_repos
    assert not missing, f"missing canonical repository links: {sorted(missing)}"
    print(f"verified {link_count} links and {len(github_repos)} project repositories")


if __name__ == "__main__":
    main()
