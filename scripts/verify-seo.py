"""Check actual HTML/head metadata, canonical routes and image attributes."""
import json
import os
import re
import time
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
ROOT = Path(__file__).resolve().parents[1]
ORIGIN = os.environ.get("SEO_TEST_ORIGIN", "http://127.0.0.1:3100")
PUBLIC = "https://www.shbookalmamlaka.com"
routes = [url.replace(PUBLIC, "") or "/" for url in re.findall(r"<loc>([^<]+)</loc>", (ROOT / "public/sitemap.xml").read_text())]

class Inspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.in_title = False
        self.title = ""
        self.metadata = {}
        self.canonical = []
        self.outside = []
        self.images = []
        self.headings = []
        self.h1_text = ""
        self.in_h1 = False
        self.links = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "head":
            self.in_head = True
        if tag == "title":
            self.in_title = True
            if not self.in_head:
                self.outside.append(tag)
        if tag == "meta":
            if a.get("name") in ("description", "robots"):
                if not self.in_head:
                    self.outside.append("meta " + a.get("name"))
                self.metadata[a["name"]] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical":
            if not self.in_head:
                self.outside.append("canonical")
            self.canonical.append(a.get("href"))
        if tag == "img":
            self.images.append(a)
        if re.fullmatch(r"h[1-6]", tag):
            self.headings.append(int(tag[1]))
        if tag == "h1":
            self.in_h1 = True
        if tag == "a":
            self.links.append(a.get("href", ""))
    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False
        if tag == "title":
            self.in_title = False
        if tag == "h1":
            self.in_h1 = False
    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_h1:
            self.h1_text += data

def read(path, agent="Mozilla/5.0"):
    request = urllib.request.Request(ORIGIN + path, headers={"User-Agent": agent})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8"), response.headers, response.geturl()

def validate():
    titles = set()
    linked = set()
    for route in routes:
        html, headers, final = read(route)
        page = Inspector()
        page.feed(html)
        assert not page.outside, (route, "metadata outside head", page.outside)
        assert page.title and len(page.title) <= 60 and page.title not in titles, (route, page.title)
        titles.add(page.title)
        assert page.metadata.get("description") and len(page.metadata["description"]) <= 155, (route, "description", page.metadata.get("description"))
        assert len(page.canonical) == 1, (route, page.canonical)
        canonical = urlsplit(page.canonical[0])
        assert canonical.scheme == "https" and canonical.netloc == "www.shbookalmamlaka.com" and (canonical.path or "/") == route, (route, page.canonical)
        assert "noindex" not in page.metadata.get("robots", ""), route
        assert page.headings.count(1) == 1 and len(page.h1_text.strip()) <= 70, (route, "H1", page.h1_text)
        previous = 0
        for level in page.headings:
            assert level <= previous + 1, (route, "heading jump", previous, level)
            previous = level
        for image in page.images:
            assert image.get("width") and image.get("height"), (route, "missing image size", image.get("src"))
        for header in ("Content-Security-Policy", "X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options"):
            assert headers.get(header), (route, header)
        assert "0555032052" in html, (route, "phone")
        for link in page.links:
            parsed = urlsplit(link)
            if (not parsed.netloc and parsed.path.startswith("/")) or parsed.netloc == "www.shbookalmamlaka.com":
                linked.add(parsed.path or "/")
    for route in linked:
        if route not in routes:
            _, _, final = read(route)
    for url in re.findall(r"\]\((https://[^)]+)\)", (ROOT / "public/llms.txt").read_text()):
        parsed = urlsplit(url)
        assert parsed.netloc == "www.shbookalmamlaka.com" and parsed.path in routes, url
    assert "[cite:" not in (ROOT / "public/llms.txt").read_text()
    # Verify a second crawler gets head metadata on an article route too.
    html, _, _ = read(next(route for route in routes if route.startswith("/blog/")), "Screaming Frog SEO Spider")
    page = Inspector()
    page.feed(html)
    assert not page.outside and page.canonical
    _, _, final = read("/shbook-riyadh")
    assert urlsplit(final).path == "/services", final
    print(json.dumps({"pages_verified": len(routes), "metadata_in_head": True, "canonical_and_internal_links": "valid", "image_dimensions": "present", "security_headers": "present"}, ensure_ascii=False))

for attempt in range(1, 7):
    try:
        validate()
        break
    except Exception as exc:
        print(json.dumps({"attempt": attempt, "error": str(exc)}, ensure_ascii=False), flush=True)
        if attempt == 6:
            raise
        time.sleep(10)
