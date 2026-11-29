#!/usr/bin/env python3
"""The 2027 Bucket List: 11-page US Letter printable (Nov 29, 2026).
Same look as the Rebrand Kit v3 (../../issue11-gift/rebrand-kit/v3/ART-DIRECTION.md, full/gen_kit.py).
ALL copy comes from copy.json at build time (lesson Nov 29: never paste copy into the layout by hand).
Usage:
  python3 gen_bucket.py                -> bucket-list.html + pages/page-XX.html + pages/phone-XX.html
  python3 gen_bucket.py dc blobs.json  -> canvas/project/*.dc.html artboards using /_blob/ urls
"""
import json, os, re, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
COPY = json.load(open(os.path.join(HERE, "copy.json")))

INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK = "#F8DCEB"; PINK_TXT = "#C2207E"; GREY_TXT = "#4A4A4A"
F = "'Inter Tight', Arial, sans-serif"
PHOTO_FX = "filter: contrast(1.04) saturate(0.95)"

IMG = {"logo": "img/logo-black.png", "cover": "img/cover-tropical.jpg", "go": "img/go-agave.jpg"}
ALT = {
    "cover": "Person in a silver puffer jacket stepping out of a white curved doorway into tropical plants",
    "go": "Person in a shiny green and silver jacket among agave leaves under a blue sky",
}


def smart(s):
    s = re.sub(r"(\w)'(\w)", "\\1\u2019\\2", s)
    s = re.sub(r"(^|[\s(\[])'", "\\1\u2018", s)
    s = s.replace("'", "\u2019")
    s = re.sub(r'(^|[\s(\[:])"', "\\1\u201c", s)
    return s.replace('"', "\u201d")


def e(s):
    return html.escape(smart(s), quote=False)


def footer(label, page_no, a):
    return f'''<div style="position: absolute; left: 56px; right: 56px; bottom: 36px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; font-family: {F}; color: {INK}">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 6px; flex: 0 0 62px">
<img src="{a['logo']}" alt="ISSUE11" style="width: 62px; height: auto; display: block">
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.04em">issue11.app</div>
</div>
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; text-align: center; flex: 1; padding-bottom: 2px">{e(label)}</div>
<div style="font-size: 11px; font-weight: 500; padding-bottom: 2px; flex: 0 0 62px; text-align: right">{page_no}</div>
</div>'''


def page(inner, pid):
    return f'''<div class="kit-page" id="{pid}" style="width: 816px; height: 1056px; position: relative; overflow: hidden; background: {PAPER}; color: {INK}; font-family: {F}">
{inner}
</div>'''


def framed(src, alt, pos, w, h, style):
    return f'''<div style="position: absolute; {style}; width: {w}px; height: {h}px; background: {PAPER}; padding: 6px; box-sizing: border-box">
<img src="{src}" alt="{alt}" style="width: {w-12}px; height: {h-12}px; object-fit: cover; object-position: {pos}; display: block; {PHOTO_FX}">
</div>'''


# 01 cover -----------------------------------------------------------------
def p_cover(a):
    c = COPY["cover"]
    l1, l2 = COPY["name"].rsplit(" ", 2)[0], " ".join(COPY["name"].rsplit(" ", 2)[1:])  # "the 2027" / "bucket list"
    cl = "".join(f'<div><span style="font-weight: 700">{e(b)}</span>{e(r)}</div>' for b, r in c["lines"])
    return page(f'''<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">{e(c['free'])}</div>
</div>
<h1 style="position: absolute; left: 48px; top: 168px; margin: 0; font-size: 120px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">{e(l1)}<br>{e(l2)}</h1>
<div style="position: absolute; left: 56px; top: 380px; font-size: 26px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(COPY['subline'])}</div>
<img src="{a['cover']}" alt="{ALT['cover']}" style="position: absolute; left: 0; top: 440px; width: 816px; height: 482px; object-fit: cover; object-position: 50% 16%; display: block; {PHOTO_FX}">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em">{cl}</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>{e(c['footer_left'])}</div><div>{e(c['footer_right'])}</div>
</div>''', "p01")


# 02 how it works + contents --------------------------------------------------
def p_intro(a):
    I = COPY["intro"]
    steps = "".join(f'''<div style="display: grid; grid-template-columns: 34px minmax(0, 1fr); padding: 12px 0; border-top: 1px solid {INK}">
<div style="font-size: 19px; font-weight: 600; color: {PINK_TXT}">{i}</div>
<div style="font-size: 17px; line-height: 1.3"><span style="font-weight: 600">{e(h)}</span> {e(t)}</div></div>''' for i, (h, t) in enumerate(I["steps"], 1))
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 9px 0 10px; border-top: 1px solid {INK}; font-size: 17px; line-height: 1.2; letter-spacing: -0.02em">
<div style="font-weight: 600; color: {PINK_TXT}">{n}</div><div style="font-weight: 500">{e(t)}</div></div>''' for n, t in I["contents"])
    so = I["signoff"].rsplit(" ", 1)
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 300px; background: {LILAC}"></div>
<h1 style="position: absolute; left: 54px; top: 52px; width: 640px; margin: 0; font-size: 64px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(I['headline'])}</h1>
<div style="position: absolute; left: 56px; right: 56px; top: 330px; border-bottom: 1px solid {INK}">{steps}</div>
<div style="position: absolute; left: 56px; top: 532px; width: 600px; font-size: 15px; line-height: 1.4">{e(I['note'])} <span style="font-weight: 600">{e(so[0])}</span> {e(so[1])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 600px; border-bottom: 1px solid {INK}">{rows}</div>
{footer("how it works · contents", "02", a)}''', "p02")


# 03-07 idea chapters -----------------------------------------------------------
def p_chapter(a, idx):
    ch = COPY["chapters"][idx]
    mirror = idx % 2 == 1
    tint = PINK if mirror else LILAC
    photo = ch.get("photo")
    words = ch["word"]
    size = 168 if len(words) <= 6 else (120 if len(words) <= 12 else 104)
    if not photo and len(words) > 6:
        size = 128 if len(words) <= 12 else 104
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 30px minmax(0, 1fr); padding: 9px 0 10px; border-top: 1px solid {INK}">
<div style="width: 16px; height: 16px; border: 1.5px solid {INK}; border-radius: 50%; margin-top: 3px"></div>
<div style="display: flex; flex-direction: column; gap: 2px">
<div style="font-size: 18px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.2">{e(t)}</div>
<div style="font-size: 14px; line-height: 1.35; color: {GREY_TXT}"><span style="font-weight: 600; color: {PINK_TXT}">first step:</span> {e(s)}</div>
</div></div>''' for t, s in ch["ideas"])
    align = "right" if mirror else "left"
    side = "right: 56px" if mirror else "left: 56px"
    wside = "right: 52px" if mirror else "left: 48px"
    photo_side = "left: 56px" if mirror else "right: 56px"
    ph = framed(a[photo], ALT[photo], "50% 20%", 196, 245, photo_side + "; top: 30px") if photo else ""
    pno = f"{idx + 3:02d}"
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 294px; background: {tint}"></div>
<h1 style="position: absolute; {wside}; top: 44px; margin: 0; font-size: {size}px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap; text-align: {align}">{e(words)}</h1>
<div style="position: absolute; {side}; top: 228px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; text-align: {align}">{e(ch['subtitle'])}</div>
{ph}
<div class="flow" style="position: absolute; left: 56px; right: 56px; top: 318px; display: flex; flex-direction: column; border-bottom: 1px solid {INK}">{rows}</div>
{footer(f"{pno} {words} · bucket list ideas", pno, a)}''', f"p{pno}")


# 08 every season ------------------------------------------------------------------
def p_seasons(a):
    S = COPY["seasons"]
    cols = "".join(f'''<div style="min-width: 0; border-top: 1.5px solid {INK}; padding-top: 14px">
<div style="font-size: 56px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.9; margin-bottom: 18px">{e(name)}</div>
{''.join(f'<div style="display: grid; grid-template-columns: 26px minmax(0, 1fr); padding: 10px 0; border-top: 1px solid {INK}; font-size: 17px; font-weight: 500; line-height: 1.25; letter-spacing: -0.02em"><div style="width: 15px; height: 15px; border: 1.5px solid {INK}; border-radius: 50%; margin-top: 2px"></div><div>{e(i)}</div></div>' for i in items)}
</div>''' for name, items in S["list"])
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 294px; background: {PINK}"></div>
<h1 style="position: absolute; left: 48px; top: 44px; margin: 0; font-size: 128px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap">{e(S['word'])}</h1>
<div style="position: absolute; left: 56px; top: 228px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">{e(S['subtitle'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 330px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px; row-gap: 34px">{cols}</div>
{footer("08 every season · bucket list ideas", "08", a)}''', "p08")


# 09 my list (printable) ---------------------------------------------------------------
def p_mylist(a):
    M = COPY["mylist"]
    head = f'''<div style="display: grid; grid-template-columns: 30px minmax(0, 1.1fr) minmax(0, 1fr); column-gap: 16px; padding-bottom: 8px; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase"><div></div><div>{e(M['col_dream'])}</div><div>{e(M['col_step'])}</div></div>'''
    lines = "".join(f'''<div style="display: grid; grid-template-columns: 30px minmax(0, 1.1fr) minmax(0, 1fr); column-gap: 16px; align-items: center; height: 44px; border-top: 1px solid {INK}">
<div style="width: 16px; height: 16px; border: 1.5px solid {INK}; border-radius: 50%"></div><div style="height: 100%; border-right: 1px solid {INK}"></div><div></div></div>''' for _ in range(M["rows"]))
    t1, t2 = M["title"].rsplit(" ", 2)[0], " ".join(M["title"].rsplit(" ", 2)[1:])
    return page(f'''<h1 style="position: absolute; left: 48px; top: 44px; margin: 0; font-size: 104px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">{e(t1)}<br>{e(t2)}</h1>
<div style="position: absolute; left: 56px; top: 236px; width: 600px; font-size: 15px; line-height: 1.4">{e(M['intro'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 300px; border-bottom: 1px solid {INK}">{head}{lines}</div>
{footer("09 my 2027 bucket list · printable", "09", a)}''', "p09")


# 10 bingo (printable) ---------------------------------------------------------------------
def p_bingo(a):
    B = COPY["bingo"]
    cells = "".join(
        (f'<div style="border-right: 1px solid {INK}; border-bottom: 1px solid {INK}; background: {LILAC}; display: flex; align-items: center; justify-content: center; text-align: center; padding: 10px; font-size: 14px; font-weight: 600; line-height: 1.2; min-width: 0">{e(B["free"])}</div>'
         if s == "FREE" else
         f'<div style="border-right: 1px solid {INK}; border-bottom: 1px solid {INK}; display: flex; align-items: center; justify-content: center; text-align: center; padding: 10px; font-size: 16px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.2; min-width: 0">{e(s)}</div>')
        for s in B["squares"])
    t1, t2 = B["title"].rsplit(" ", 1)[0], B["title"].rsplit(" ", 1)[1]
    return page(f'''<h1 style="position: absolute; left: 48px; top: 44px; margin: 0; font-size: 92px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">{e(t1)}<br>{e(t2)}</h1>
<div style="position: absolute; left: 56px; top: 222px; width: 600px; font-size: 15px; line-height: 1.4">{e(B['intro'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 272px; height: 650px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); grid-template-rows: repeat(5, 1fr); border-top: 1px solid {INK}; border-left: 1px solid {INK}">{cells}</div>
{footer("10 2027 bucket list bingo · printable", "10", a)}''', "p10")


# 11 back --------------------------------------------------------------------------------
def p_back(a):
    B = COPY["back"]
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 1056px; background: {LILAC}"></div>
<img src="{a['logo']}" alt="ISSUE11" style="position: absolute; left: 56px; top: 56px; width: 150px; height: auto; display: block">
<h1 style="position: absolute; left: 52px; top: 300px; width: 700px; margin: 0; font-size: 72px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(B['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 560px; width: 540px; font-size: 18px; line-height: 1.45">{e(B['body'])}</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; position: absolute; left: 56px; top: 700px; background: {INK}; color: {PAPER}; padding: 14px 20px; font-size: 18px; font-weight: 600; letter-spacing: -0.02em">{e(B['cta'])} →</a>
{footer("", "11", a)}''', "p11")


PAGES = [p_cover, p_intro] + [lambda a, i=i: p_chapter(a, i) for i in range(5)] + [p_seasons, p_mylist, p_bingo, p_back]
NAMES = ["Main", "BL02HowItWorks", "BL03Go", "BL04Try", "BL05People", "BL06Solo", "BL07MakeLearn", "BL08Seasons", "BL09MyList", "BL10Bingo", "BL11Back"]

FONTS = '''@font-face{font-family:'Inter Tight';src:url('img/InterTight.ttf');font-weight:100 900;font-style:normal}
@font-face{font-family:'Inter Tight';src:url('img/InterTightItalic.woff2');font-weight:100 900;font-style:italic}'''

MEASURE = '''<script>
window.addEventListener('load', () => document.fonts.ready.then(() => {
  const out = [];
  document.querySelectorAll('.kit-page').forEach(p => {
    const pr = p.getBoundingClientRect();
    const ft = p.lastElementChild; out.push(p.id + ' footTop=' + Math.round(ft.getBoundingClientRect().top - pr.top));
    p.querySelectorAll('.flow,[style*="border-bottom: 1px solid"]').forEach(f => out.push(p.id + ' blockBottom=' + Math.round(f.getBoundingClientRect().bottom - pr.top)));
    p.querySelectorAll('h1').forEach(h => out.push(p.id + ' h1right=' + Math.round(h.getBoundingClientRect().left - pr.left + h.scrollWidth) + ' h1bottom=' + Math.round(h.getBoundingClientRect().bottom - pr.top)));
  });
  const m = document.createElement('pre'); m.id = 'measure'; m.textContent = out.join('\\n'); document.body.appendChild(m);
}));
</script>'''


def doc(title, body, extra_css="", script="", fonts=FONTS):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>
{fonts}
html,body{{margin:0;background:#E9E6E1}}
{extra_css}</style></head><body>{body}{script}</body></html>'''


DC = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{t}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300..700;1,300..500&amp;display=swap">
<style>
body{{margin:0}}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":816,"height":1056}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "dc":
        blobs = json.load(open(sys.argv[2]))
        a = {k: blobs[v] for k, v in IMG.items()}
        out = os.path.join(HERE, "canvas", "project"); os.makedirs(out, exist_ok=True)
        for n, fn in zip(NAMES, PAGES):
            open(os.path.join(out, n + ".dc.html"), "w").write(DC.format(t="2027 Bucket List " + n[4:].lower(), body=fn(a)))
        sys.exit()
    a = dict(IMG)
    pages = [fn(a) for fn in PAGES]
    css = '''@page{size:8.5in 11in;margin:0}
.kit-page{margin:24px auto;box-shadow:0 2px 14px rgba(0,0,0,.12)}
@media print{html,body{background:#fff}img{filter:none!important}.kit-page{margin:0;box-shadow:none;break-after:page}.kit-page:last-child{break-after:auto}}'''
    open(os.path.join(HERE, "2027-bucket-list.html"), "w").write(doc("The 2027 Bucket List", "\n".join(pages), css))
    open(os.path.join(HERE, "measure.html"), "w").write(doc("measure", "\n".join(pages), "", MEASURE))
    pd = os.path.join(HERE, "pages"); os.makedirs(pd, exist_ok=True)
    fonts_up = FONTS.replace("url('img/", "url('../img/")
    for i, p in enumerate(pages, 1):
        pp = p.replace('src="img/', 'src="../img/')
        open(os.path.join(pd, f"page-{i:02d}.html"), "w").write(doc(f"page {i}", pp, fonts=fonts_up))
        open(os.path.join(pd, f"phone-{i:02d}.html"), "w").write(doc(f"phone {i}", f'<div style="zoom:{390/816:.6f}">{pp}</div>', fonts=fonts_up))
