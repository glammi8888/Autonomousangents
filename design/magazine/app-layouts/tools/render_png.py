"""Render .dc.html artboards to PNG with Playwright (no Design runtime needed).

Usage: RENDER_PAGE_W=828 python3 render_png.py <blob_dir> <out_dir> <file.dc.html>[:name] ...
- /_blob/<id> sources are mapped to <blob_dir>/<id>.(jpg|png)
- {{hole}} values come from the data-props defaults
- Each output page is scaled so its width is RENDER_PAGE_W px (default 828, phone 1x), then
  quantized to 256 colours (dithered) to keep the package small.
- Artboards wider than tall (spreads) are split into two portrait pages: <name>-L.png, <name>-R.png
"""
import json, os, re, sys, html as H
from playwright.sync_api import sync_playwright

def build(path, blob_dir):
    s = open(path, encoding='utf-8').read()
    helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S)
    helmet = helmet.group(1) if helmet else ''
    body = re.search(r'<x-dc>(.*?)</x-dc>', s, re.S).group(1)
    body = re.sub(r'<helmet>.*?</helmet>', '', body, flags=re.S)
    props = {}
    m = re.search(r"data-props='(.*?)'", s, re.S)
    if m:
        props = json.loads(H.unescape(m.group(1)))
    vals = {k: v.get('default') for k, v in props.items() if isinstance(v, dict) and 'default' in v}
    body = re.sub(r'\{\{\s*([\w.]+)\s*\}\}', lambda mm: str(vals.get(mm.group(1), '')), body)
    def blob(mm):
        bid = mm.group(1)
        for ext in ('.jpg', '.png'):
            p = os.path.join(blob_dir, bid + ext)
            if os.path.exists(p):
                return 'file://' + p
        raise SystemExit(f'missing blob {bid} in {path}')
    body = re.sub(r'/_blob/([0-9a-f]{32})', blob, body)
    pv = props.get('$preview', {})
    w, h = pv.get('width', 816), pv.get('height', 1056)
    doc = f'<!doctype html><html><head><meta charset="utf-8">{helmet}</head><body style="margin:0">{body}</body></html>'
    return doc, w, h

PAGE_W = int(os.environ.get('RENDER_PAGE_W', '828'))

def squash(path):
    from PIL import Image
    im = Image.open(path).convert('RGB')
    im.quantize(256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(path, optimize=True)

def main():
    blob_dir, out_dir = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
    os.makedirs(out_dir, exist_ok=True)
    tmp = os.path.join(out_dir, '_tmp.html')
    with sync_playwright() as pw:
        br = pw.chromium.launch()
        for arg in sys.argv[3:]:
            path, _, name = arg.partition(':')
            name = name or os.path.basename(path).split('.')[0]
            doc, w, h = build(path, blob_dir)
            open(tmp, 'w', encoding='utf-8').write(doc)
            page_w = w // 2 if w > h else w
            pg = br.new_page(viewport={'width': w, 'height': h}, device_scale_factor=PAGE_W / page_w)
            pg.goto('file://' + tmp, wait_until='networkidle')
            pg.evaluate('document.fonts.ready')
            pg.wait_for_timeout(300)
            bad = pg.evaluate('[...document.images].filter(i=>!i.complete||!i.naturalWidth).length')
            if w > h:
                half = w // 2
                for side, x in (('L', 0), ('R', half)):
                    out = os.path.join(out_dir, f'{name}-{side}.png')
                    pg.screenshot(path=out, clip={'x': x, 'y': 0, 'width': w - half if side == 'R' else half, 'height': h})
                    squash(out)
                print(name, w, h, 'spread', 'broken_imgs', bad)
            else:
                out = os.path.join(out_dir, f'{name}.png')
                pg.screenshot(path=out, clip={'x': 0, 'y': 0, 'width': w, 'height': h})
                squash(out)
                print(name, w, h, 'page', 'broken_imgs', bad)
            pg.close()
        br.close()
    os.remove(tmp)

if __name__ == '__main__':
    main()
