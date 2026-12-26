#!/usr/bin/env python3
"""Assemble index.html from src/ + assets/scenes/.

Two modes:

  python tools/build_page.py            # web build (default)
      CSS and JS are inlined; the five panoramas stay in assets/scenes/
      and are referenced by relative URL.  Small HTML (~75 KB), fast first
      paint, one JPEG fetched per scene -- this is what GitHub Pages serves.

  python tools/build_page.py --inline   # single-file offline build
      The five panoramas are embedded as base64 data URIs, producing one
      self-contained HTML (~14 MB) that works when double-clicked from disk.
      It is written to offline.html by default, so the web build in
      index.html is left untouched (use -o to choose another path).

Only the standard library is required.
"""
from __future__ import annotations

import argparse
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
SCENES = ROOT / "assets" / "scenes"
OUT_WEB = ROOT / "index.html"
OUT_INLINE = ROOT / "offline.html"

# keys are the placeholders used in src/app.js, values are files under assets/scenes/
PLACEHOLDERS = {
    "__IMG_TIantai__": "tiantai.jpg",
    "__IMG_Huangshan__": "huangshan.jpg",
    "__IMG_Huashan__": "huashan.jpg",
    "__IMG_Lijiang__": "lijiang.jpg",
    "__IMG_Jizushan__": "jizushan.jpg",
}


def main() -> None:
    ap = argparse.ArgumentParser(description="Build index.html for web or offline use.")
    ap.add_argument("--inline", action="store_true",
                    help="embed the panoramas as base64 and write a single offline HTML file")
    ap.add_argument("-o", "--out", default=None,
                    help="output path (default: index.html for web, offline.html for --inline)")
    args = ap.parse_args()

    target = Path(args.out) if args.out else (OUT_INLINE if args.inline else OUT_WEB)
    if not target.is_absolute():
        target = ROOT / target

    html = (SRC / "index.template.html").read_text(encoding="utf-8")
    css = (SRC / "styles.css").read_text(encoding="utf-8")
    js = (SRC / "app.js").read_text(encoding="utf-8")

    for token, filename in PLACEHOLDERS.items():
        path = SCENES / filename
        if not path.exists():
            raise SystemExit(f"missing panorama: {path}")
        if args.inline:
            raw = path.read_bytes()
            value = "data:image/jpeg;base64," + base64.b64encode(raw).decode("ascii")
            print(f"embed  {filename}: {len(raw) / 1024 / 1024:.2f} MiB")
        else:
            value = f"assets/scenes/{filename}"
            print(f"link   {filename}: {path.stat().st_size / 1024 / 1024:.2f} MiB")
        js = js.replace(token, value)

    if "__IMG_" in js:
        raise SystemExit("unreplaced image placeholder in app.js")
    if "__CSS__" not in html or "__JS__" not in html:
        raise SystemExit("template placeholder missing")

    out = html.replace("__CSS__", css).replace("__JS__", js)
    if args.inline:
        fav = ROOT / "favicon.svg"
        if fav.exists():
            b64 = base64.b64encode(fav.read_bytes()).decode("ascii")
            out = out.replace('href="favicon.svg"', 'href="data:image/svg+xml;base64,' + b64 + '"')
    target.write_text(out, encoding="utf-8")
    mode = "offline single file" if args.inline else "web (external assets)"
    print(f"wrote {target} [{mode}] {target.stat().st_size / 1024:.0f} KiB")


if __name__ == "__main__":
    main()
