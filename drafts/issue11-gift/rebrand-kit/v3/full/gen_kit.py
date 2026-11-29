#!/usr/bin/env python3
"""2027 Personal Rebrand Kit v3: full 11-page review draft (Nov 29, 2026).
Built by The Editor from ../ART-DIRECTION.md (sections 5, 8, 11) and ../gen_samples.py patterns.
ALL copy comes word for word from ../prompts-v4.json (straight quotes are only set as curly quotes).
Usage:
  python3 gen_kit.py                -> kit-v3.html + pages/page-XX.html (+ phone-XX.html) for screenshots
  python3 gen_kit.py dc blobs.json  -> canvas/*.dc.html artboards using /_blob/ urls
"""
import json, os, re, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
COPY = json.load(open(os.path.join(HERE, "..", "prompts-v4.json")))

INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK = "#F8DCEB"; PINK_TXT = "#C2207E"; GREY_TXT = "#4A4A4A"
F = "'Inter Tight', Arial, sans-serif"
PHOTO_FX = "filter: contrast(1.04) saturate(0.95)"

# local paths, relative to v3/full/
IMG = {
    "logo": "../img/logo-black.png",
    "logo_white": "../../img/logo-white.png",
    "cover": "../img/cover-final.jpg",
    "letter": "../../img/e4.jpg",
    "my2027": "../../img/e20.jpg",
    "physical": "../img/physical-megan-pilates.jpg",
    "money": "../img/money-megan-shadow.jpg",
    "love": "../../img/l23.jpg",
    "fashion": "../img/fashion-megan-yellow.jpg",
    "beauty": "../img/beauty-d50.jpg",
    "finances": "../../img/e29.jpg",
    "challenge": "../img/challenge-megan-multiface.jpg",
    "back": "../img/back-magazine-shades.jpg",
}
ALT = {
    "cover": "Woman in a cream sports set, one foot up on a pilates chair by a bright window",
    "letter": "Person in a white shirt writing in a big notebook",
    "my2027": "A walk-in closet with shelves of shoes and a pink round seat",
    "physical": "Woman in a pink ribbed sports set on a pilates box",
    "money": "Woman in a black turtleneck, hand on hip, half in shadow",
    "love": "A couple kissing on a city street",
    "fashion": "Woman in a yellow knit and yellow gloves with space buns",
    "beauty": "Close-up of glowing skin with blue eyeliner and glossy lips",
    "finances": "Woman in a white knit sitting calmly at a white desk",
    "challenge": "A row of repeated faces in a black knit",
    "back": "An open magazine with a portrait of a woman in sunglasses on a shiny silver page",
}
POS = {"physical": "50% 30%", "money": "50% 25%", "love": "52% 30%", "fashion": "50% 25%", "beauty": "50% 30%",
       "finances": "55% 0%", "challenge": "50% 30%", "letter": "50% 30%", "my2027": "50% 40%"}

# chapter word sizes, measured so the word fits beside the 196 px photo (max 168 px)
WORD_SIZE = {}


def smart(s):
    """Typesetting only: straight quotes/apostrophes -> curly. No word changes."""
    s = re.sub(r"(\w)'(\w)", "\\1\u2019\\2", s)
    s = re.sub(r"(^|[\s(\[])'", "\\1\u2018", s)
    s = s.replace("'", "\u2019")
    s = re.sub(r'(^|[\s(\[:])"', "\\1\u201c", s)
    s = s.replace('"', "\u201d")
    return s


def nest(s):
    """Typesetting only: quotes inside a quoted prompt become single quotes."""
    return re.sub(r'"([^"]*)"', "\u2018\\1\u2019", s)


def e(s):
    return html.escape(smart(s), quote=False)


def footer(label, page_no, a, white=False):
    logo = a["logo_white"] if white else a["logo"]
    col = PAPER if white else INK
    return f'''<div style="position: absolute; left: 56px; right: 56px; bottom: 36px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; font-family: {F}; color: {col}">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 6px; flex: 0 0 62px">
<img src="{logo}" alt="ISSUE11" style="width: 62px; height: auto; display: block">
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.04em">issue11.app</div>
</div>
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; text-align: center; flex: 1; padding-bottom: 2px">{label}</div>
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


# 01 cover ---------------------------------------------------------------
def p_cover(a):
    c = COPY["cover"]
    name = COPY["name"]  # "the 2027 personal rebrand kit"
    l1, l2 = name.rsplit(" Rebrand ", 1)[0], "Rebrand " + name.rsplit(" Rebrand ", 1)[1]
    leads = [("30 chatgpt prompts", c["lines"][0]), ("my 2027:", c["lines"][1]), ("30 days", c["lines"][2])]
    cl = "".join(f'<div><span style="font-weight: 700">{e(b)}</span>{e(full[len(b):])}</div>' for b, full in leads)
    return page(f'''<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">{e(c['free'])}</div>
</div>
<h1 data-fit="704" style="position: absolute; left: 50px; top: 176px; margin: 0; font-size: 98px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">{e(l1)}<br>{e(l2)}</h1>
<div style="position: absolute; left: 56px; top: 352px; font-size: 26px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(COPY['subline'])}</div>
<img src="{a['cover']}" alt="{ALT['cover']}" style="position: absolute; left: 0; top: 436px; width: 816px; height: 486px; object-fit: cover; object-position: 50% 50%; display: block; {PHOTO_FX}">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em">{cl}</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>{e(c['footer_left'])}</div><div>{e(c['footer_right'])}</div>
</div>''', "p01")


# 02 editor's letter + contents -------------------------------------------
def p_letter(a):
    L = COPY["letter"]
    nums = ["03", "04", "05", "06", "07", "08", "09", "10"]
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 9px 0 10px; border-top: 1px solid {INK}; font-size: 17px; line-height: 1.2; letter-spacing: -0.02em">
<div style="font-weight: 600; color: {PINK_TXT}">{n}</div><div style="font-weight: 500">{e(t)}</div></div>''' for n, t in zip(nums, L["contents"]))
    body = "".join(f'<p style="margin: 0 0 12px">{e(p)}</p>' for p in L["body"])
    so = L["signoff"].rsplit(" ", 1)
    return page(f'''<div style="position: absolute; left: 560px; top: 0; width: 256px; height: 560px; background: {LILAC}"></div>
{framed(a['letter'], ALT['letter'], POS['letter'], 200, 250, 'left: 588px; top: 48px')}
<div style="position: absolute; left: 588px; top: 318px; width: 200px; font-size: 13px; line-height: 1.38"><span style="font-weight: 600">{e(COPY['tip'].split(':', 1)[0])}:</span>{e(COPY['tip'].split(':', 1)[1])}</div>
<h1 style="position: absolute; left: 54px; top: 48px; width: 470px; margin: 0; font-size: 60px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(L['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 300px; width: 420px; font-size: 15px; line-height: 1.4">{body}
<p style="margin: 18px 0 0; font-size: 15px"><span style="font-weight: 600">{e(so[0])}</span> {e(so[1])}</p></div>
<div style="position: absolute; left: 56px; right: 56px; top: 580px; border-bottom: 1px solid {INK}">{rows}</div>
{footer("editor’s letter · contents", "02", a)}''', "p02")


# 03 My 2027 printable -----------------------------------------------------
def p_my2027(a):
    M = COPY["my2027"]
    first, rest_ = M["intro"].split(". ", 1)
    head, items = rest_.split(": ", 1)
    intro_html = e(first + ".") + "<br>" + e(head + ":") + " " + " · ".join(f'<span style="white-space: nowrap">{e(i)}</span>' for i in items.split(" · "))
    lines = "".join(f'''<div style="display: flex; align-items: center; gap: 14px; height: 49px; border-bottom: 1px solid {INK}">
<div style="width: 18px; height: 18px; border: 1.5px solid {INK}; border-radius: 50%; flex: 0 0 18px"></div></div>''' for _ in range(12))
    return page(f'''<h1 style="position: absolute; left: 48px; top: 40px; margin: 0; font-size: 144px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; text-transform: lowercase; white-space: nowrap">{e(M['title'])}</h1>
{framed(a['my2027'], ALT['my2027'], POS['my2027'], 150, 188, 'right: 56px; top: 40px; outline: 1px solid ' + INK)}
<div style="position: absolute; left: 56px; top: 220px; width: 520px; font-size: 15px; line-height: 1.4">{intro_html}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 316px; border-top: 1px solid {INK}">{lines}</div>
{footer("01 my 2027 · printable", "03", a)}''', "p03")


# 04-09 chapters -------------------------------------------------------------
def p_chapter(a, idx):
    ch = COPY["chapters"][idx]
    key = ch["word"]
    mirror = idx % 2 == 1
    tint = PINK if mirror else LILAC
    size = WORD_SIZE.get(key, 168)
    rows = []
    for p in ch["prompts"]:
        rows.append(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 10px 0 11px; border-top: 1px solid {INK}">
<div style="font-size: 19px; font-weight: 600; color: {PINK_TXT}; letter-spacing: -0.02em; line-height: 1.2">{p['n']}</div>
<div style="display: flex; flex-direction: column; gap: 3px">
<div style="font-size: 19px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.2">{e(p['title'])}</div>
<div style="font-size: 15px; font-weight: 400; line-height: 1.36">“{e(nest(p['prompt']))}”</div>
<div style="font-size: 12px; font-weight: 400; line-height: 1.35; color: {GREY_TXT}"><span style="font-weight: 600; color: {INK}">why it works:</span> {e(p['why'])}</div>
</div></div>''')
    extra = ""
    if key == "physical":
        t = COPY["tip"]; head, rest = t.split(":", 1)
        extra = f'<div style="font-size: 13px; line-height: 1.38; padding: 10px 0 11px; border-top: 1px solid {INK}"><span style="font-weight: 600">{e(head)}:</span>{e(rest)}</div>'
        extra = ""  # tip lives on page 2 (ART-DIRECTION section 8: placement change only)
    if key == "finances":
        t = COPY["recap"]; head, rest = t.split(":", 1)
        rows.append(f'<div style="font-size: 13px; line-height: 1.38; padding: 10px 0 11px; border-top: 1px solid {INK}"><span style="font-weight: 600">{e(head)}:</span>{e(rest)}</div>')
    align = "right" if mirror else "left"
    side = "right: 56px" if mirror else "left: 56px"
    wside = "right: 52px" if mirror else "left: 48px"
    photo_side = "left: 56px" if mirror else "right: 56px"
    lo, hi = ch["prompts"][0]["n"], ch["prompts"][-1]["n"]
    chap_no = f"{idx + 2:02d}"
    pno = f"{idx + 4:02d}"
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 294px; background: {tint}"></div>
<h1 style="position: absolute; {wside}; top: 40px; margin: 0; font-size: {size}px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap; text-align: {align}">{e(ch['word'])}</h1>
<div style="position: absolute; {side}; top: 206px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; text-align: {align}">{e(ch['subtitle'])}</div>
<div style="position: absolute; {side}; top: 248px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em; text-align: {align}">{e(ch['quote'])}</div>
{framed(a[key], ALT[key], POS[key], 196, 245, photo_side + '; top: 40px')}
<div class="flow" style="position: absolute; left: 56px; right: 56px; top: 312px; display: flex; flex-direction: column">
{''.join(rows)}
<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 1.5px solid {INK}; padding: 11px 16px; margin-top: 4px">
<div style="font-size: 15px; font-weight: 600; letter-spacing: -0.02em">{e(ch['cta'])}</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; font-size: 13px; font-weight: 500; white-space: nowrap">{e(ch['cta_link'])} →</a>
</div>
</div>
{footer(f"{chap_no} {ch['word']} · prompts {lo}–{hi} · {COPY['footer']['safety']}", pno, a)}''', f"p{pno}")


# 10 challenge printable ------------------------------------------------------
def p_challenge(a):
    C = COPY["challenge"]
    title = C["title"]  # "30 days of future you."
    big, rest = title.split(" ", 1)
    cells = "".join(f'''<div style="border-right: 1px solid {INK}; border-bottom: 1px solid {INK}; padding: 8px 9px; position: relative; min-width: 0">
<div style="font-size: 15px; font-weight: 600; color: {PINK_TXT}; letter-spacing: -0.02em">{i + 1:02d}</div>
<div style="font-size: 12.5px; line-height: 1.25; margin-top: 4px">{e(d)}</div>
<div style="position: absolute; right: 8px; top: 9px; width: 13px; height: 13px; border: 1.2px solid {INK}; border-radius: 50%"></div>
</div>''' for i, d in enumerate(C["days"]))
    return page(f'''<div style="position: absolute; left: 44px; top: 28px; font-size: 220px; font-weight: 600; letter-spacing: -0.07em; line-height: 0.8">{e(big)}</div>
<div style="position: absolute; left: 300px; top: 60px; width: 270px; font-size: 44px; text-wrap: balance; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95">{e(rest)}</div>
<div style="position: absolute; left: 56px; top: 236px; width: 480px; font-size: 15px; line-height: 1.4">{e(C['intro'])}</div>
{framed(a['challenge'], ALT['challenge'], POS['challenge'], 160, 200, 'right: 56px; top: 40px; outline: 1px solid ' + INK)}
<div style="position: absolute; left: 56px; right: 56px; top: 288px; height: 636px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); grid-template-rows: repeat(6, 1fr); border-top: 1px solid {INK}; border-left: 1px solid {INK}">{cells}</div>
{footer("08 " + title.rstrip('.') + " · printable", "10", a)}''', "p10")


# 11 back / CTA ----------------------------------------------------------------
def p_back(a):
    B = COPY["back"]
    return page(f'''<img src="{a['back']}" alt="{ALT['back']}" style="position: absolute; left: 0; top: 0; width: 816px; height: 560px; object-fit: cover; object-position: 50% 30%; display: block; {PHOTO_FX}">
<h1 style="position: absolute; left: 54px; top: 600px; width: 680px; margin: 0; font-size: 56px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95">{e(B['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 724px; width: 520px; font-size: 16px; line-height: 1.4">{e(B['body'])}</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; position: absolute; left: 56px; top: 800px; background: {INK}; color: {PAPER}; padding: 14px 20px; font-size: 17px; font-weight: 600; letter-spacing: -0.02em">{e(B['cta'])} →</a>
{footer("", "11", a)}''', "p11")


PAGES = [p_cover, p_letter, p_my2027] + [lambda a, i=i: p_chapter(a, i) for i in range(6)] + [p_challenge, p_back]

FONTS = '''@font-face{font-family:'Inter Tight';src:url('../../InterTight.ttf');font-weight:100 900;font-style:normal}
@font-face{font-family:'Inter Tight';src:url('../../../../pinterest/styles/fonts/InterTightItalic.woff2');font-weight:100 900;font-style:italic}'''

MEASURE = '''<script>
window.addEventListener('load', () => document.fonts.ready.then(() => {
  const out = [];
  document.querySelectorAll('.kit-page').forEach(p => {
    const pr = p.getBoundingClientRect();
    const fl = p.querySelector('.flow'); const ft = p.lastElementChild; out.push(p.id + ' footTop=' + Math.round(ft.getBoundingClientRect().top - pr.top));
    if (fl) out.push(p.id + ' flowBottom=' + Math.round(fl.getBoundingClientRect().bottom - pr.top));
    p.querySelectorAll('h1').forEach(h => out.push(p.id + ' h1w=' + Math.round(h.scrollWidth) + ' right=' + Math.round(h.getBoundingClientRect().right - pr.left)));
  });
  const m = document.createElement('pre'); m.id = 'measure'; m.textContent = out.join('\\n'); document.body.appendChild(m);
}));
</script>'''


def doc(title, body, extra_css="", script=""):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>
{FONTS}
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
    ws = os.path.join(HERE, "word-sizes.json")
    if os.path.exists(ws):
        WORD_SIZE.update(json.load(open(ws)))
    if len(sys.argv) > 1 and sys.argv[1] == "dc":
        blobs = json.load(open(sys.argv[2]))
        a = {k: blobs[v] for k, v in IMG.items() if v in blobs}
        a.setdefault("logo_white", a["logo"])
        out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, "canvas", "project"); os.makedirs(out, exist_ok=True)
        names = ["Kit01Cover", "Kit02Letter", "Kit03My2027", "Kit04Physical", "Kit05Money", "Kit06Love", "Kit07Fashion", "Kit08Beauty", "Kit09Finances", "Kit10Challenge", "Kit11Back"]
        for n, fn in zip(names, PAGES):
            open(os.path.join(out, n + ".dc.html"), "w").write(DC.format(t="Rebrand Kit v3 " + n[5:].lower(), body=fn(a)))
        sys.exit()
    a = dict(IMG)
    pages = [fn(a) for fn in PAGES]
    kit_css = '''@page{size:8.5in 11in;margin:0}
.kit-page{margin:24px auto;box-shadow:0 2px 14px rgba(0,0,0,.12)}
@media print{html,body{background:#fff}img{filter:none!important}.kit-page{margin:0;box-shadow:none;break-after:page}.kit-page:last-child{break-after:auto}}'''
    open(os.path.join(HERE, "kit-v3.html"), "w").write(doc("2027 Personal Rebrand Kit", "\n".join(pages), kit_css))
    open(os.path.join(HERE, "measure.html"), "w").write(doc("measure", "\n".join(pages), "", MEASURE))
    pd = os.path.join(HERE, "pages"); os.makedirs(pd, exist_ok=True)
    for i, p in enumerate(pages, 1):
        pp = p.replace('src="../', 'src="../../')
        fonts_fix = lambda s: s.replace("url('../../", "url('../../../").replace("url('../../../../pinterest", "url('../../../../../pinterest")
        open(os.path.join(pd, f"page-{i:02d}.html"), "w").write(fonts_fix(doc(f"page {i}", pp)))
        open(os.path.join(pd, f"phone-{i:02d}.html"), "w").write(fonts_fix(doc(f"phone {i}", f'<div style="zoom:{390/816:.6f}">{pp}</div>')))
