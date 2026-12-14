"""Exercise the built site beneath a non-root path."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote, urlparse

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

root = Path("book/_book")
pdf = PdfReader(root / "Relations.pdf")
content = " ".join(p.extract_text() for p in pdf.pages)
for chapter in [
    "Visual guide",
    "What a triangle means",
    "Common origins",
    "Three relations, not seven operators",
    "The manipulation handbook",
    "Learning through relationships",
    "Matrix representations and computational applications",
    "Experimental extensions and discarded directions",
    "Path playground",
    "Exercises",
    "Computing with arrows",
    "Research and prior art",
]:
    assert chapter in content, chapter


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


with (
    ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory="book")) as server,
    sync_playwright() as p,
):
    Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/_book/"
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1536, "height": 1024})
    page.set_default_timeout(6000)
    errors = []
    page.on("pageerror", lambda error: errors.append(error))
    ids = {}
    links = []
    for f in sorted(root.glob("*.html")):
        page.goto(url + f.name)
        for diagram in {
            "origins": ["origin"],
            "ame-design": ["parameter", "powers"],
            "paths": ["reversal"],
            "computation": ["cancel", "composition", "compiler"],
        }.get(f.stem, []):
            image = page.locator(f'img[src="assets/{diagram}.svg"]')
            assert image.get_attribute("alt"), diagram
            image.evaluate("img => img.decode()")
        ids[f.name] = page.locator("[id]").evaluate_all("els=>els.map(e=>e.id)")
        for href in page.locator(
            "a[href],img[src],script[src],link[href]"
        ).evaluate_all("els=>els.map(e=>e.href||e.src)"):
            if not isinstance(href, str) or not href.startswith("http://127.0.0.1"):
                continue
            assert href.startswith(url), href
            u = urlparse(href[len(url) :])
            name = unquote(u.path) or "index.html"
            assert (root / name).is_file(), (f, href)
            if u.fragment and name.endswith(".html"):
                links.append((name, unquote(u.fragment)))
    for name, fragment in links:
        assert fragment in ids[name], (name, fragment)
    page.goto(url)
    page.locator("[data-key=p]").press("Enter")
    assert "log" in page.locator(".formula").inner_text()
    page.locator("[data-i='0']").click()
    assert "= 5" in page.locator(".formula").inner_text()
    page.locator(".start").click()
    page.locator("[data-key=p]").click()
    page.locator("[data-input=a]").fill("512")
    assert "= 9" in page.locator(".formula").inner_text()
    with page.expect_download() as download:
        page.locator("[data-save]").click()
    assert "<svg" in download.value.path().read_text()
    page.locator("[data-input=b]").fill("1")
    assert "unique" in page.locator(".triangle [role=alert]").inner_text()
    page.locator("[data-i='1']").click()
    page.locator("[data-input=b]").fill("0")
    page.locator("[data-key=p]").click()
    assert "unique" in page.locator(".triangle [role=alert]").inner_text()
    assert page.locator("[data-save]").is_disabled()
    page.goto(url + "paths.html")
    for move in ["Cross", "Cancel"] * 2:
        page.get_by_role("button", name=move, exact=True).click()
    assert "Only squaring" in page.locator(".rewrite p").inner_text()
    page.goto(url + "playground.html")

    def click(label):
        page.get_by_role("button", name=label, exact=True).click()

    click("Play")
    page.wait_for_function(
        "document.querySelector('.path-lab p').textContent.includes('Step 1')"
    )
    click("Pause")
    click("Back")
    click("Reverse")
    for _ in range(4):
        click("Step")
    assert "= 1" in page.locator(".path-lab p").inner_text()
    click("Reset")
    page.locator(".steps").fill("M0")
    click("Reverse")
    assert "unique" in page.locator(".path-lab p").inner_text()
    for width in [390, 1024]:
        page.set_viewport_size({"width": width, "height": 900})
        for name in ids:
            page.goto(url + name)
            page.evaluate("window.MathJax?.startup?.promise")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), (
                width,
                name,
            )
    assert not errors, errors
    browser.close()
    server.shutdown()
    print("Validated PDF, links, layouts and interactive controls")
