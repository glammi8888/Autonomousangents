#!/usr/bin/env python3
"""2027 Vision Board Kit: 10-page US Letter draft (Nov 29, 2026).
Built by the Pinterest agent from drafts/issue11-gift/rebrand-kit/v3/ART-DIRECTION.md and v3/full/gen_kit.py.
All copy lives in copy.json (one place to edit).
Usage:
  python3 gen_vb.py               -> kit.html + pages/page-XX.html + pages/phone-XX.html
  python3 gen_vb.py dc blobs.json -> canvas/project/*.dc.html (Claude Design boards, /_blob/ urls)
"""
import json, os, re, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
COPY = json.load(open(os.path.join(HERE, "copy.json")))

INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK = "#F8DCEB"; PINK_TXT = "#C2207E"; GREY_TXT = "#4A4A4A"
F = "'Inter Tight', Arial, sans-serif"
PHOTO_FX = "filter: contrast(1.04) saturate(0.95)"

IMG = {k: f"img/{v}.jpg" for k, v in {
    "cover": "cover-d35", "howto": "howto-d44", "back": "back-magazine-float",
    "mj02": "pack-mj02", "mj15": "pack-mj15", "mj13": "pack-mj13", "mj01": "pack-mj01", "mj10": "pack-mj10", "e13": "pack-e13",
    "d33": "pack-d33", "d50": "pack-d50", "d41": "pack-d41", "d47": "pack-d47", "n16": "pack-n16", "d38": "pack-d38",
    "e14": "pack-e14", "e22": "pack-e22", "walk": "pack-walk", "l19": "pack-l19", "e4": "pack-e4", "d46": "pack-d46",
}.items()}
IMG["logo"] = "img/logo-black.png"

ALT = {
    "cover": "Woman with long blonde hair flying, white top, dark grey background",
    "howto": "Woman with long wet dark hair in a white jacket",
    "back": "An open magazine with shiny silver pages floating in a blue sky",
    "mj02": "A stack of dollar bills falling through a blue sky above the clouds",
    "mj15": "Stacks of cash floating on pink clouds",
    "mj13": "Pink and gold dollar bills, close-up",
    "mj01": "A hand wearing a big diamond ring",
    "mj10": "Woman in a pink suit lounging in a pink vault full of cash",
    "e13": "A rose-gold chrome sports car",
    "d33": "Woman with long braids, red eyeliner and a red glossy top on a red background",
    "d50": "Woman with glowing skin and blue eyeliner, close-up",
    "d41": "Woman with long blonde hair over a bare shoulder",
    "d47": "Woman in a glossy pink jacket on a pile of pink money",
    "n16": "Woman in a brown fur coat on a city street at night",
    "d38": "Woman in a white fur coat holding cash, close-up",
    "e14": "A pink chrome sports car",
    "e22": "A bright dream closet with chandeliers and a fur rug",
    "walk": "Woman in a long white coat walking",
    "l19": "A couple walking hand in hand, seen from behind",
    "e4": "A man in white writing in a big notebook",
    "d46": "Woman resting on a bed covered in cash",
}
# focal points (object-position): faces kept whole, checked in Visual QA
POS = {"cover": "50% 18%", "howto": "50% 20%", "back": "50% 50%",
       "mj02": "50% 45%", "mj15": "50% 50%", "mj13": "40% 40%", "mj01": "55% 45%", "mj10": "55% 40%", "e13": "40% 50%",
       "d33": "50% 25%", "d50": "50% 30%", "d41": "88% 25%", "d47": "50% 20%", "n16": "50% 45%", "d38": "50% 25%", "e14": "45% 50%", "e22": "50% 60%", "walk": "60% 40%", "l19": "50% 30%", "e4": "50% 35%", "d46": "55% 40%"}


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


def framed(a, key, w, h, style):
    return f'''<div style="position: absolute; {style}; width: {w}px; height: {h}px; background: {PAPER}; padding: 6px; box-sizing: border-box">
<img src="{a[key]}" alt="{ALT[key]}" style="width: {w-12}px; height: {h-12}px; object-fit: cover; object-position: {POS[key]}; display: block; {PHOTO_FX}">
</div>'''


def display(text, size, style):
    return f'<h1 style="position: absolute; {style}; margin: 0; font-size: {size}px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap">{e(text)}</h1>'


# 01 cover ---------------------------------------------------------------
def p_cover(a):
    c = COPY["cover"]
    cl = "".join(f'<div><span style="font-weight: 700">{e(b)}</span>{e(r)}</div>' for b, r in c["lines"])
    return page(f'''<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">{e(c['free'])}</div>
</div>
<h1 style="position: absolute; left: 50px; top: 176px; margin: 0; font-size: 108px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">{e(c['title'][0])}<br>{e(c['title'][1])}</h1>
<div style="position: absolute; left: 56px; top: 368px; font-size: 26px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(c['subline'])}</div>
<img src="{a['cover']}" alt="{ALT['cover']}" style="position: absolute; left: 0; top: 436px; width: 816px; height: 486px; object-fit: cover; object-position: {POS['cover']}; display: block; {PHOTO_FX}">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em">{cl}</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>{e(c['footer_left'])}</div><div>{e(c['footer_right'])}</div>
</div>''', "p01")


# 02 how to use + contents --------------------------------------------------
def p_howto(a):
    H = COPY["howto"]
    steps = "".join(f'''<div style="display: grid; grid-template-columns: 30px minmax(0, 1fr); margin: 0 0 9px">
<div style="font-weight: 600; color: {PINK_TXT}">{i}</div><div>{e(s)}</div></div>''' for i, s in enumerate(H["steps"], 1))
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 9px 0 10px; border-top: 1px solid {INK}; font-size: 17px; line-height: 1.2; letter-spacing: -0.02em">
<div style="font-weight: 600; color: {PINK_TXT}">{n}</div><div style="font-weight: 500">{e(t)}</div></div>''' for n, t in H["contents"])
    tip_h, tip_b = H["tip"].split(":", 1)
    so = H["signoff"].rsplit(" ", 1)
    return page(f'''<div style="position: absolute; left: 560px; top: 0; width: 256px; height: 560px; background: {LILAC}"></div>
{framed(a, 'howto', 200, 250, 'left: 588px; top: 48px')}
<div style="position: absolute; left: 588px; top: 318px; width: 200px; font-size: 13px; line-height: 1.38"><span style="font-weight: 600">{e(tip_h)}:</span>{e(tip_b)}</div>
<h1 style="position: absolute; left: 54px; top: 48px; width: 470px; margin: 0; font-size: 60px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(H['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 236px; width: 440px; font-size: 15px; line-height: 1.4">
<p style="margin: 0 0 16px">{e(H['intro'])}</p>
{steps}
<p style="margin: 14px 0 0"><span style="font-weight: 600">{e(so[0])}</span> {e(so[1])}</p></div>
<div style="position: absolute; left: 56px; right: 56px; top: 600px; border-bottom: 1px solid {INK}">{rows}</div>
{footer(H['footer'], "02", a)}''', "p02")


# 03 nine boxes (printable) ---------------------------------------------------
def p_nine(a):
    N = COPY["nine"]
    cells = []
    for i, lab in enumerate(N["labels"]):
        mid = i == 4
        cells.append(f'''<div style="border: {'2px' if mid else '1px'} solid {INK}; position: relative; min-width: 0">
<div style="position: absolute; left: 12px; right: 12px; bottom: 10px; display: flex; align-items: flex-end; gap: 8px; font-size: {'14px' if mid else '13px'}; font-weight: {'600' if mid else '500'}; letter-spacing: -0.01em">
<span style="white-space: nowrap">{e(lab)}</span><span style="flex: 1; border-bottom: 1px solid {INK}; margin-bottom: 3px"></span></div>
{'<div style="position: absolute; left: 0; right: 0; top: 54px; text-align: center; font-size: 64px; font-weight: 600; letter-spacing: -0.06em; color: ' + PINK_TXT + '">2027</div>' if mid else ''}
</div>''')
    return page(f'''{display(N['title'], 140, 'left: 48px; top: 40px')}
<div style="position: absolute; left: 56px; top: 172px; width: 600px; font-size: 15px; line-height: 1.4">{e(N['intro'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 236px; height: 700px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, 1fr); gap: 14px">{''.join(cells)}</div>
{footer(N['footer'], "03", a)}''', "p03")


# 04 big picture (printable) ---------------------------------------------------
def p_open(a):
    O = COPY["open"]
    def box(area, lab, big=False):
        return f'''<div style="grid-area: {area}; border: {'2px' if big else '1px'} solid {INK}; position: relative; min-width: 0">
<div style="position: absolute; left: 12px; bottom: 10px; font-size: 13px; font-weight: {'600' if big else '500'}; color: {INK if big else GREY_TXT}">{e(lab)}</div></div>'''
    boxes = box("1 / 1 / 3 / 3", O["big_label"], True) + "".join(box(ar, "") for ar in ["1 / 3 / 2 / 4", "2 / 3 / 3 / 4", "3 / 1 / 4 / 2", "3 / 2 / 4 / 3", "3 / 3 / 4 / 4"])
    lines = "".join(f'<div style="flex: 1; border-bottom: 1px solid {INK}; height: 30px"></div>' for _ in range(3))
    return page(f'''{display(O['title'], 132, 'left: 48px; top: 40px')}
<div style="position: absolute; left: 56px; top: 184px; width: 560px; font-size: 15px; line-height: 1.4">{e(O['intro'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 236px; height: 620px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(3, 1fr); gap: 14px">{boxes}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 880px; display: flex; align-items: flex-end; gap: 18px; font-size: 15px; font-weight: 600"><span style="white-space: nowrap; padding-bottom: 2px">{e(O['words_label'])}</span>{lines}</div>
{footer(O['footer'], "04", a)}''', "p04")


# 05-07 picture pack -----------------------------------------------------------
def p_pack(a, idx):
    P = COPY["packs"][idx]
    tint = PINK if idx % 2 == 1 else LILAC
    tiles = []
    for t in P["photos"]:
        if t.startswith("NEED:"):
            tiles.append(f'''<div style="border: 1.5px dashed {INK}; padding: 8px; min-width: 0"><div style="height: 100%; background: {LILAC}; display: flex; align-items: center; justify-content: center; text-align: center; padding: 14px; box-sizing: border-box; font-size: 14px; font-weight: 600; line-height: 1.3; color: {PINK_TXT}">PHOTO NEEDED<br>{e(t[5:].strip())}</div></div>''')
        else:
            tiles.append(f'''<div style="border: 1.5px dashed {INK}; padding: 8px; min-width: 0"><img src="{a[t]}" alt="{ALT[t]}" style="width: 100%; height: 100%; object-fit: cover; object-position: {POS[t]}; display: block; {PHOTO_FX}"></div>''')
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 272px; background: {tint}"></div>
{display(P['word'], P.get('size', 150), 'left: 48px; top: 40px')}
<div style="position: absolute; left: 56px; top: 190px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">{e(P['subtitle'])}</div>
<div style="position: absolute; left: 56px; top: 228px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(P['quote'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 292px; height: 640px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: repeat(2, 1fr); gap: 12px">{''.join(tiles)}</div>
{footer(P['footer'], f"{idx + 5:02d}", a)}''', f"p{idx + 5:02d}")


# 08 words ---------------------------------------------------------------------
def p_words(a):
    W = COPY["words"]
    chips = []
    for i, (w, s) in enumerate(W["chips"]):
        size = {"xl": 56, "l": 34, "m": 22, "s": 18}[s]
        bg = LILAC if i % 5 == 2 else PAPER
        chips.append(f'<div style="border: 1.5px dashed {INK}; background: {bg}; padding: {size * 0.28:.0f}px {size * 0.42:.0f}px; font-size: {size}px; font-weight: {600 if s in ("xl", "l") else 500}; letter-spacing: {-0.05 if s in ("xl", "l") else -0.02}em; line-height: 1">{e(w)}</div>')
    return page(f'''{display(W['title'], 150, 'left: 48px; top: 40px')}
<div style="position: absolute; left: 56px; top: 176px; width: 600px; font-size: 15px; line-height: 1.4">{e(W['intro'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 232px; display: flex; flex-wrap: wrap; gap: 10px; align-content: flex-start; align-items: flex-start">{''.join(chips)}</div>
{footer(W['footer'], "08", a)}''', "p08")


# 09 next steps (printable) ----------------------------------------------------
def p_next(a):
    X = COPY["next"]
    cols = "grid-template-columns: 170px minmax(0, 1fr) 110px 24px; gap: 16px"
    head = f'<div style="display: grid; {cols}; padding: 0 0 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase">' + "".join(f"<div>{e(h)}</div>" for h in X["head"]) + "<div></div></div>"
    ex = "".join(f'''<div style="display: grid; {cols}; align-items: center; height: 40px; border-top: 1px solid {INK}; font-size: 14px; color: {GREY_TXT}; font-style: italic">
<div>{e(p)}</div><div>{e(s)}</div><div>{e(w)}</div><div style="width: 16px; height: 16px; border: 1.5px solid {INK}; border-radius: 50%"></div></div>''' for p, s, w in X["examples"])
    rows = "".join(f'''<div style="display: grid; {cols}; align-items: center; height: 50px; border-top: 1px solid {INK}">
<div></div><div></div><div></div><div style="width: 16px; height: 16px; border: 1.5px solid {INK}; border-radius: 50%"></div></div>''' for _ in range(10))
    return page(f'''{display(X['title'], 140, 'left: 48px; top: 40px')}
<div style="position: absolute; left: 56px; top: 190px; width: 620px; font-size: 15px; line-height: 1.4">{e(X['intro'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 270px; border-bottom: 1px solid {INK}">{head}{ex}{rows}</div>
{footer(X['footer'], "09", a)}''', "p09")


# 10 back ----------------------------------------------------------------------
def p_back(a):
    B = COPY["back"]
    body = "".join(f'<p style="margin: 0 0 10px">{e(p)}</p>' for p in B["body"])
    return page(f'''<img src="{a['back']}" alt="{ALT['back']}" style="position: absolute; left: 0; top: 0; width: 816px; height: 560px; object-fit: cover; object-position: {POS['back']}; display: block; {PHOTO_FX}">
<h1 style="position: absolute; left: 54px; top: 600px; width: 680px; margin: 0; font-size: 56px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(B['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 724px; width: 540px; font-size: 16px; line-height: 1.4">{body}</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; position: absolute; left: 56px; top: 836px; background: {INK}; color: {PAPER}; padding: 14px 20px; font-size: 17px; font-weight: 600; letter-spacing: -0.02em">{e(B['cta'])} →</a>
{footer("", "10", a)}''', "p10")


PAGES = [p_cover, p_howto, p_nine, p_open] + [lambda a, i=i: p_pack(a, i) for i in range(3)] + [p_words, p_next, p_back]
NAMES = ["VB01Cover", "VB02HowTo", "VB03NineBoxes", "VB04BigPicture", "VB05PackMoney", "VB06PackGlowUp", "VB07PackLife", "VB08Words", "VB09NextSteps", "VB10Back"]

FONTS = '''@font-face{font-family:'Inter Tight';src:url('ROOT/drafts/issue11-gift/rebrand-kit/InterTight.ttf');font-weight:100 900;font-style:normal}
@font-face{font-family:'Inter Tight';src:url('ROOT/drafts/pinterest/styles/fonts/InterTightItalic.woff2');font-weight:100 900;font-style:italic}'''


def doc(title, body, extra_css=""):
    root = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>
{FONTS.replace('ROOT', 'file://' + root)}
html,body{{margin:0;background:#E9E6E1}}
{extra_css}</style></head><body>{body}</body></html>'''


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
            open(os.path.join(out, n + ".dc.html"), "w").write(DC.format(t="Vision Board Kit " + n[4:], body=fn(a)))
        sys.exit()
    a = {k: os.path.join(HERE, v) for k, v in IMG.items()}
    a = {k: "file://" + v for k, v in a.items()}
    pages = [fn(a) for fn in PAGES]
    kit_css = '''@page{size:8.5in 11in;margin:0}
.kit-page{margin:24px auto;box-shadow:0 2px 14px rgba(0,0,0,.12)}
@media print{html,body{background:#fff}img{filter:none!important}.kit-page{margin:0;box-shadow:none;break-after:page}.kit-page:last-child{break-after:auto}}'''
    open(os.path.join(HERE, "kit.html"), "w").write(doc("2027 Vision Board Kit", "\n".join(pages), kit_css))
    pd = os.path.join(HERE, "pages"); os.makedirs(pd, exist_ok=True)
    for i, p in enumerate(pages, 1):
        open(os.path.join(pd, f"page-{i:02d}.html"), "w").write(doc(f"page {i}", p))
        open(os.path.join(pd, f"phone-{i:02d}.html"), "w").write(doc(f"phone {i}", f'<div style="zoom:{390/816:.6f}">{p}</div>'))
