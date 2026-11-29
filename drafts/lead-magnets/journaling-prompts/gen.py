#!/usr/bin/env python3
"""2027 Journal Prompts + Letter from Future You (Nov 29, 2026). Pinterest SEO agent.
Template: ../../issue11-gift/rebrand-kit/v3/full/gen_kit.py (same look, ART-DIRECTION.md v3).
All copy comes from copy.json (straight quotes are set as curly quotes, nothing else changes).
Usage:
  python3 gen.py                 -> journal-prompts.html + pages/page-XX.html + pages/phone-XX.html
  python3 gen.py dc blobs.json   -> canvas/*.dc.html artboards using /_blob/ urls
"""
import json, os, re, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
C = json.load(open(os.path.join(HERE, "copy.json")))

INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK = "#F8DCEB"; PINK_TXT = "#C2207E"; GREY_TXT = "#4A4A4A"
LINE = "#8C8C8C"  # writing lines: mid grey, visible on a home printer, quieter than the ink hairlines
F = "'Inter Tight', Arial, sans-serif"
PHOTO_FX = "filter: contrast(1.04) saturate(0.95)"

IMG = {"logo": "img/logo-black.png", "cover": "img/cover-ethereal.jpg", "letter": "img/letter-stairs.jpg"}
ALT = {"cover": "Woman with closed eyes and glossy skin in a shimmering silver top, dark background",
       "letter": "Woman in a long black gown climbing a red spiral staircase, seen from behind"}


def smart(s):
    s = re.sub(r"(\w)'(\w)", "\\1\u2019\\2", s)
    s = re.sub(r"(^|[\s(\[])'", "\\1\u2018", s)
    s = s.replace("'", "\u2019")
    s = re.sub(r'(^|[\s(\[:])"', "\\1\u201c", s)
    s = s.replace('"', "\u201d")
    return s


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


def lines(n, gap=30):
    return "".join(f'<div style="height: {gap}px; border-bottom: 1px solid {LINE}"></div>' for _ in range(n))


# 01 cover ---------------------------------------------------------------
def p_cover(a):
    c = C["cover"]
    cl = "".join(f'<div><span style="font-weight: 700">{e(b)}</span>{e(r)}</div>' for b, r in c["lines"])
    return page(f'''<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">{e(c['free'])}</div>
</div>
<h1 style="position: absolute; left: 50px; top: 186px; margin: 0; font-size: 108px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">{e(c['title'][0])}<br>{e(c['title'][1])}</h1>
<div style="position: absolute; left: 56px; top: 400px; font-size: 26px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(c['subline'])}</div>
<img src="{a['cover']}" alt="{ALT['cover']}" style="position: absolute; left: 0; top: 448px; width: 816px; height: 476px; object-fit: cover; object-position: 50% 30%; display: block; {PHOTO_FX}">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em">{cl}</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>{e(c['footer_left'])}</div><div>{e(c['footer_right'])}</div>
</div>''', "p01")


# 02 how to use + contents --------------------------------------------------
def p_howto(a):
    H = C["howto"]
    steps = "".join(f'''<div style="display: grid; grid-template-columns: 36px minmax(0, 1fr); padding: 9px 0 10px; border-top: 1px solid {INK}; font-size: 16px; line-height: 1.35">
<div style="font-weight: 600; color: {PINK_TXT}">{i}</div><div>{e(s)}</div></div>''' for i, s in enumerate(H["steps"], 1))
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 9px 0 10px; border-top: 1px solid {INK}; font-size: 17px; line-height: 1.2; letter-spacing: -0.02em">
<div style="font-weight: 600; color: {PINK_TXT}">{n}</div><div style="font-weight: 500">{e(t)}</div></div>''' for n, t in H["contents"])
    return page(f'''<div style="position: absolute; left: 560px; top: 0; width: 256px; height: 560px; background: {LILAC}"></div>
<div style="position: absolute; left: 588px; top: 56px; width: 196px; font-size: 40px; font-weight: 300; font-style: italic; letter-spacing: -0.04em; line-height: 1.0">{e(H['side'])}</div>
<div style="position: absolute; left: 588px; top: 404px; width: 196px; font-size: 13px; line-height: 1.38">{e(H['tip'])}</div>
<h1 style="position: absolute; left: 54px; top: 48px; width: 470px; margin: 0; font-size: 60px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(H['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 270px; width: 460px; border-bottom: 1px solid {INK}">{steps}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 600px; border-bottom: 1px solid {INK}">{rows}</div>
{footer("how to use · contents", "02", a)}''', "p02")


# 03-07 prompt pages ------------------------------------------------------------
def p_section(a, idx):
    s = C["sections"][idx]
    mirror = idx % 2 == 1
    tint = PINK if mirror else LILAC
    align = "right" if mirror else "left"
    side = "left: 56px"
    wside = "right: 52px" if mirror else "left: 48px"
    start = sum(len(x["prompts"]) for x in C["sections"][:idx])
    many = len(s["prompts"]) >= 7
    tight = many or bool(s.get("note"))
    gap = 26 if many else (27 if tight else 30)
    n_lines = 3 if len(s["prompts"]) <= 5 else 2
    if n_lines == 3: gap = 26
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: {12 if tight else 16}px 0 {6 if tight else 10}px">
<div style="font-size: 17px; font-weight: 600; color: {PINK_TXT}; letter-spacing: -0.02em; line-height: 1.25">{start + i + 1:02d}</div>
<div><div style="font-size: 17px; font-weight: 500; letter-spacing: -0.015em; line-height: 1.25">{e(p)}</div>{lines(n_lines, gap)}</div>
</div>''' for i, p in enumerate(s["prompts"]))
    note = ""
    if s.get("note"):
        note = f'<div style="margin-top: 10px; background: {tint}; padding: 12px 16px; font-size: 13px; line-height: 1.38">{e(s["note"])}</div>'
    lo, hi = start + 1, start + len(s["prompts"])
    pno = f"{idx + 3:02d}"
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 252px; background: {tint}"></div>
<h1 style="position: absolute; {wside}; top: 34px; margin: 0; font-size: 168px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap; text-align: {align}">{e(s['word'])}</h1>
<div style="position: absolute; {side}; top: 184px; font-size: 28px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">{e(s['sub'])}</div>
<div style="position: absolute; {side}; top: 216px; font-size: 20px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(s['line'])}</div>
<div class="flow" style="position: absolute; left: 56px; right: 56px; top: 270px; display: flex; flex-direction: column; border-top: 1px solid {INK}">
{rows}
{note}
</div>
{footer(f"{s['label']} · prompts {lo:02d}–{hi:02d} · {C['footer_safety']}", pno, a)}''', f"p{pno}")


# 08 letter guide -----------------------------------------------------------------
def p_guide(a):
    G = C["letter_guide"]
    steps = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 13px 0 14px; border-top: 1px solid {INK}">
<div style="font-size: 19px; font-weight: 600; color: {PINK_TXT}; line-height: 1.2">{i}</div>
<div><div style="font-size: 19px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.2">{e(t)}</div>
<div style="font-size: 15px; line-height: 1.36; margin-top: 3px">{e(b)}</div></div></div>''' for i, (t, b) in enumerate(G["steps"], 1))
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 420px; background: {PINK}"></div>
<h1 style="position: absolute; left: 48px; top: 46px; margin: 0; font-size: 124px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap">{e(G['word'])}</h1>
<div style="position: absolute; left: 56px; top: 186px; width: 400px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1.0; text-wrap: balance">{e(G['sub'])}</div>
<div style="position: absolute; left: 56px; top: 270px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(G['intro'])}</div>
{framed(a['letter'], ALT['letter'], '50% 30%', 264, 330, 'right: 56px; top: 40px')}
<div class="flow" style="position: absolute; left: 56px; right: 56px; top: 440px; border-bottom: 1px solid {INK}">{steps}</div>
{footer(G['label'], "08", a)}''', "p08")


# 09 the letter (printable) ---------------------------------------------------------
def p_letter(a):
    L = C["letter"]
    rows = "".join(f'''<div style="margin-top: 14px"><div style="font-size: 15px; font-weight: 600; letter-spacing: -0.01em; height: 0; position: relative; top: 8px">{e(s)}</div>{lines(2, 36)}</div>''' for s in L["starters"])
    return page(f'''<div style="position: absolute; right: 56px; top: 56px; font-size: 15px; font-weight: 500">{e(L['date'])}</div>
<h1 style="position: absolute; left: 50px; top: 44px; margin: 0; font-size: 96px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.9">{e(L['greeting'])}</h1>
<div class="flow" style="position: absolute; left: 56px; right: 56px; top: 150px">{rows}
<div style="margin-top: 22px; font-size: 34px; font-weight: 300; font-style: italic; letter-spacing: -0.03em">{e(L['signoff'])}</div></div>
{footer(L['label'], "09", a)}''', "p09")


# 10 back ----------------------------------------------------------------------------
def p_back(a):
    B = C["back"]
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 600px; background: {PINK}"></div>
<img src="{a['logo']}" alt="ISSUE11" style="position: absolute; left: 56px; top: 56px; width: 300px; height: auto; display: block">
<h1 style="position: absolute; left: 54px; top: 340px; width: 640px; margin: 0; font-size: 64px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(B['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 640px; width: 520px; font-size: 17px; line-height: 1.42">{e(B['body'])}</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; position: absolute; left: 56px; top: 760px; background: {INK}; color: {PAPER}; padding: 14px 20px; font-size: 17px; font-weight: 600; letter-spacing: -0.02em">{e(B['cta'])} →</a>
{footer("", "10", a)}''', "p10")


PAGES = [p_cover, p_howto] + [lambda a, i=i: p_section(a, i) for i in range(5)] + [p_guide, p_letter, p_back]
NAMES = ["JP01Cover", "JP02HowTo", "JP03Year2026", "JP04You", "JP05Ouch", "JP06Money", "JP07Year2027", "JP08DearMe", "JP09Letter", "JP10Back"]

FONTS = '''@font-face{{font-family:'Inter Tight';src:url('{p}../../issue11-gift/rebrand-kit/InterTight.ttf');font-weight:100 900;font-style:normal}}
@font-face{{font-family:'Inter Tight';src:url('{p}../../pinterest/styles/fonts/InterTightItalic.woff2');font-weight:100 900;font-style:italic}}'''

MEASURE = '''<script>
window.addEventListener('load', () => document.fonts.ready.then(() => {
  const out = [];
  document.querySelectorAll('.kit-page').forEach(p => {
    const pr = p.getBoundingClientRect();
    const fl = p.querySelector('.flow'); const ft = p.lastElementChild;
    out.push(p.id + ' footTop=' + Math.round(ft.getBoundingClientRect().top - pr.top) + (fl ? ' flowBottom=' + Math.round(fl.getBoundingClientRect().bottom - pr.top) : ''));
    p.querySelectorAll('h1').forEach(h => out.push(p.id + ' h1 right=' + Math.round(h.getBoundingClientRect().right - pr.left) + ' bottom=' + Math.round(h.getBoundingClientRect().bottom - pr.top)));
  });
  const m = document.createElement('pre'); m.id = 'measure'; m.textContent = out.join('\\n'); document.body.appendChild(m);
}));
</script>'''


def doc(title, body, prefix="", extra_css="", script=""):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>
{FONTS.format(p=prefix)}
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
        a = {k: blobs[k] for k in IMG}
        out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, "canvas", "project"); os.makedirs(out, exist_ok=True)
        for n, fn in zip(NAMES, PAGES):
            open(os.path.join(out, n + ".dc.html"), "w").write(DC.format(t="Journal Prompts " + n[4:], body=fn(a)))
        sys.exit()
    a = dict(IMG)
    pages = [fn(a) for fn in PAGES]
    kit_css = '''@page{size:8.5in 11in;margin:0}
.kit-page{margin:24px auto;box-shadow:0 2px 14px rgba(0,0,0,.12)}
@media print{html,body{background:#fff}img{filter:none!important}.kit-page{margin:0;box-shadow:none;break-after:page}.kit-page:last-child{break-after:auto}}'''
    open(os.path.join(HERE, "journal-prompts.html"), "w").write(doc("2027 Journal Prompts", "\n".join(pages), "", kit_css))
    open(os.path.join(HERE, "measure.html"), "w").write(doc("measure", "\n".join(pages), "", "", MEASURE))
    pd = os.path.join(HERE, "pages"); os.makedirs(pd, exist_ok=True)
    for i, p in enumerate(pages, 1):
        pp = p.replace('src="img/', 'src="../img/')
        open(os.path.join(pd, f"page-{i:02d}.html"), "w").write(doc(f"page {i}", pp, "../"))
        open(os.path.join(pd, f"phone-{i:02d}.html"), "w").write(doc(f"phone {i}", f'<div style="zoom:{390/816:.6f}">{pp}</div>', "../"))
