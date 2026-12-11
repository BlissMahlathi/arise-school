#!/usr/bin/env python3
"""Basic SEO check of built HTML files. Does not run JavaScript and does not predict rankings."""
import argparse, pathlib, sys
from html.parser import HTMLParser
from typing import Dict, List, Optional, Tuple

class Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.lang = ""
        self.title = ""
        self.meta: Dict[str, str] = {}
        self.canonical = ""
        self.headings = 0
        self.images_without_alt = 0
        self._in_title = False

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]) -> None:
        values = {name: value or "" for name, value in attrs}
        if tag == "html":
            self.lang = values.get("lang", "")
        elif tag == "title" and not self.title:
            self._in_title = True
        elif tag == "meta":
            key = values.get("name") or values.get("property") or ""
            self.meta[key.lower()] = values.get("content", "")
        elif tag == "link" and values.get("rel") == "canonical":
            self.canonical = values.get("href", "")
        elif tag == "h1":
            self.headings += 1
        elif tag == "img" and "alt" not in values:
            self.images_without_alt += 1

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self.title += data

def check(text: str) -> Tuple[List[str], List[str]]:
    page = Page()
    page.feed(text)
    errors: List[str] = []
    warnings: List[str] = []
    if not page.lang:
        errors.append("missing lang on <html>")
    if not page.title.strip():
        errors.append("missing <title>")
    elif len(page.title.strip()) > 60:
        warnings.append("title is longer than 60 characters")
    for name in ("description", "viewport"):
        if not page.meta.get(name, "").strip():
            errors.append(f"missing meta {name}")
    if page.images_without_alt:
        errors.append(f"{page.images_without_alt} image(s) without alt")
    if "noindex" in page.meta.get("robots", ""):
        warnings.append("page is set to noindex")
    if not page.canonical:
        warnings.append("no canonical link")
    for name in ("og:title", "og:description", "og:image"):
        if not page.meta.get(name):
            warnings.append(f"missing {name}")
    if page.headings != 1:
        warnings.append(f"{page.headings} <h1> in the HTML (content added by JavaScript is not seen here)")
    return errors, warnings

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", help="built site folder, for example frontend/dist")
    root = pathlib.Path(parser.parse_args().folder)
    pages = sorted(root.rglob("*.html"))
    if not pages:
        sys.exit(f"No HTML files in '{root}'. Build the site first.")
    failed = False
    for path in pages:
        errors, warnings = check(path.read_text(errors="replace"))
        failed = failed or bool(errors)
        for message in errors:
            print(f"ERROR {path}: {message}")
        for message in warnings:
            print(f"warn  {path}: {message}")
    for name in ("robots.txt", "sitemap.xml"):
        if not (root / name).is_file():
            print(f"warn  {root}: no {name}")
    if failed:
        sys.exit("SEO check failed.")
    print("SEO check passed (review the warnings).")

if __name__ == "__main__":
    main()
