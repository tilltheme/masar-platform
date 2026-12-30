"""Builds index.html (a single self-contained file) from src/ and assets/."""
import base64, pathlib, urllib.parse
root = pathlib.Path(__file__).parent
src, assets = root / "src", root / "assets"
logo = (assets / "ramz-mark.svg").read_text().replace("currentColor", "#0f2a3d")
wm = "data:image/svg+xml," + urllib.parse.quote(logo)
tile = base64.b64encode((assets / "ramz-wordmark-tile.png").read_bytes()).decode()
css = (src / "fonts.css").read_text() + "\n" + (src / "app.css").read_text().replace("__WM__", wm)
css += ".rz-wm2{position:fixed;inset:0;z-index:901;pointer-events:none;background:url(data:image/png;base64," + tile + ") repeat;background-size:400px 229px}"
js = (src / "data.js").read_text() + "\n" + (src / "app.js").read_text()
html = ('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        '<meta name="theme-color" content="#0e2638"><title>مسار | منصة رحلة الطفل بين الجهات</title><style>' + css + '</style></head><body>'
        '<div id="app"></div><div id="ov"></div><div class="rz-wm" aria-hidden="true"></div><div class="rz-wm2" aria-hidden="true"></div>'
        '<script>' + js + '</script></body></html>')
(root / "index.html").write_text(html, encoding="utf-8")
print("built index.html", len(html))
