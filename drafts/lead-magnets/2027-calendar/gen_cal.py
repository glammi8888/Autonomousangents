#!/usr/bin/env python3
"""The 2027 Calendar (ISSUE11 lead magnet), 16 pages, US Letter, Sunday start. Nov 29, 2026.
Template: drafts/issue11-gift/rebrand-kit/v3/full/gen_kit.py (same look, ART-DIRECTION.md v3).
Copy: copy.json. Dates: Python's calendar module (2027 is not a leap year). Holidays checked against opm.gov (Nov 29).
Usage:
  python3 gen_cal.py               -> calendar.html + pages/page-XX.html + pages/phone-XX.html + measure.html
  python3 gen_cal.py dc blobs.json -> canvas/project/*.dc.html (Claude Design boards with /_blob/ urls)
"""
import calendar, datetime as dt, html, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
COPY = json.load(open(os.path.join(HERE, "copy.json")))
YEAR = 2027
assert not calendar.isleap(YEAR) and dt.date(YEAR, 1, 1).weekday() == 4  # Friday

INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK = "#F8DCEB"; PINK_TXT = "#C2207E"; GREY_TXT = "#4A4A4A"
F = "'Inter Tight', Arial, sans-serif"

IMG = {"logo": "assets/logo-black.png", "cover": "assets/cover.jpg"}
PHOTOS = {1: "jan", 3: "mar", 4: "apr", 8: "aug", 9: "sep", 11: "nov", 12: "dec"}  # months with a photo
for m, k in PHOTOS.items():
    IMG[k] = f"assets/{k}.jpg"
ALT = {
    "cover": "Woman with long hair in a camel fur coat holding two big bags, face whole",
    "jan": "Close-up of a fresh face with pale blue eyeliner",
    "mar": "Woman in a lilac suit and white boots lounging on a pile of cash",
    "apr": "A bright walk-in closet with a chandelier and a clear glass table",
    "aug": "Close-up of glowing freckled skin with red eyeliner",
    "sep": "Woman with long black hair at a white table with an open notebook",
    "nov": "Woman in a fur coat by a white car on a street with fairy lights",
    "dec": "Two women in winter coats walking with shopping bags under holiday lights",
}
MONTHS = [calendar.month_name[m].lower() for m in range(1, 13)]


def smart(s):
    s = re.sub(r"(\w)'(\w)", "\\1\u2019\\2", s)
    s = re.sub(r"(^|[\s(\[])'", "\\1\u2018", s)
    return s.replace("'", "\u2019")


def e(s):
    return html.escape(smart(s), quote=False)


def footer(label, page_no, a):
    return f'''<div style="position: absolute; left: 56px; right: 56px; bottom: 36px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; font-family: {F}; color: {INK}">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 6px; flex: 0 0 62px">
<img src="{a['logo']}" alt="ISSUE11" style="width: 62px; height: auto; display: block">
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.04em">issue11.app</div>
</div>
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; text-align: center; flex: 1; padding-bottom: 2px">{label}</div>
<div style="font-size: 11px; font-weight: 500; padding-bottom: 2px; flex: 0 0 62px; text-align: right">{page_no}</div>
</div>'''


def page(inner, pid):
    return f'''<div class="cal-page" id="{pid}" style="width: 816px; height: 1056px; position: relative; overflow: hidden; background: {PAPER}; color: {INK}; font-family: {F}">
{inner}
</div>'''


def framed(src, alt, w, h, style):
    return f'''<div style="position: absolute; {style}; width: {w}px; height: {h}px; background: {PAPER}; padding: 6px; box-sizing: border-box">
<img src="{src}" alt="{alt}" style="width: {w-12}px; height: {h-12}px; object-fit: cover; display: block">
</div>'''


def weeks(m):
    return calendar.Calendar(firstweekday=6).monthdayscalendar(YEAR, m)  # Sunday start


def hol(m, d):
    return COPY["holidays"].get(f"{m}-{d}")


# 01 cover ------------------------------------------------------------------
def p_cover(a):
    c = COPY["cover"]
    lines = "".join(f'<div>{e(t)}</div>' for t in c["lines"])
    return page(f'''<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">{e(c['free'])}</div>
</div>
<h1 style="position: absolute; left: 38px; top: 184px; margin: 0; font-size: 250px; font-weight: 600; letter-spacing: -0.07em; line-height: 0.8; white-space: nowrap">{e(c['title'])}</h1>
<div style="position: absolute; left: 56px; top: 394px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">{e(c['deck'])}</div>
<div style="position: absolute; left: 56px; top: 430px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(c['sub'])}</div>
<img src="{a['cover']}" alt="{ALT['cover']}" style="position: absolute; left: 0; top: 478px; width: 816px; height: 446px; object-fit: cover; object-position: 50% 0%; display: block">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 600; letter-spacing: -0.01em">{lines}</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>{e(c['footer_left'])}</div><div>{e(c['footer_right'])}</div>
</div>''', "p01")


# 02 how to use + the 12 lines ------------------------------------------------
def p_howto(a):
    H = COPY["howto"]
    body = "".join(f'<p style="margin: 0 0 10px">{e(p)}</p>' for p in H["body"])
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px 150px minmax(0, 1fr); padding: 10px 0 11px; border-top: 1px solid {INK}; font-size: 17px; line-height: 1.2; letter-spacing: -0.02em">
<div style="font-weight: 600; color: {PINK_TXT}">{i + 1:02d}</div><div style="font-weight: 600">{MONTHS[i]}</div><div style="font-weight: 400">{e(mo['line'])}</div></div>''' for i, mo in enumerate(COPY["months"]))
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 236px; background: {LILAC}"></div>
<h1 style="position: absolute; left: 54px; top: 48px; width: 640px; margin: 0; font-size: 64px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(H['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 266px; width: 640px; font-size: 17px; line-height: 1.4">{body}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 392px; border-bottom: 1px solid {INK}">{rows}</div>
{footer("how to use it · 12 fresh starts", "02", a)}''', "p02")


# 03 year at a glance -------------------------------------------------------------
def mini(m):
    head = "".join(f'<div style="color: {GREY_TXT}">{d}</div>' for d in "smtwtfs")
    cells = []
    for wk in weeks(m):
        for d in wk:
            if d == 0:
                cells.append("<div></div>")
            elif hol(m, d):
                cells.append(f'<div style="color: {PINK_TXT}; font-weight: 700">{d}</div>')
            else:
                cells.append(f"<div>{d}</div>")
    return f'''<div style="min-width: 0">
<div style="font-size: 18px; font-weight: 600; letter-spacing: -0.03em; padding-bottom: 5px; border-bottom: 1px solid {INK}; margin-bottom: 6px">{MONTHS[m - 1]}</div>
<div style="display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 2px; text-align: center; font-size: 11.5px; font-weight: 500; font-variant-numeric: tabular-nums">{head}{''.join(cells)}</div>
</div>'''


def p_glance(a):
    G = COPY["glance"]
    grid = "".join(mini(m) for m in range(1, 13))
    return page(f'''<h1 style="position: absolute; left: 44px; top: 36px; margin: 0; font-size: 150px; font-weight: 600; letter-spacing: -0.07em; line-height: 0.8">{e(G['title'])}</h1>
<div style="position: absolute; right: 56px; top: 104px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; text-align: right">{e(G['deck'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 182px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 40px; row-gap: 18px">{grid}</div>
<div style="position: absolute; left: 0; right: 0; top: 856px; height: 112px; background: {PINK}"></div>
<div style="position: absolute; left: 56px; right: 56px; top: 874px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">{e(G['question'])}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 938px; border-bottom: 1px solid {INK}"></div>
{footer("2027 at a glance · <span style='color: " + PINK_TXT + "'>pink</span> = holiday", "03", a)}''', "p03")


# 04-15 months ---------------------------------------------------------------------
def word_size(word, has_photo):
    room = 704 - (196 if has_photo else 0)
    return min(150, int(room / (0.53 * len(word))))


def p_month(a, m):
    mo = COPY["months"][m - 1]
    word = MONTHS[m - 1]
    tint = LILAC if m % 2 else PINK
    key = PHOTOS.get(m)
    size = word_size(word, bool(key))
    wk = weeks(m)
    rh = 452 // len(wk)
    head = "".join(f'<div style="padding: 0 0 6px 8px">{d}</div>' for d in ["sun", "mon", "tue", "wed", "thu", "fri", "sat"])
    cells = []
    for w in wk:
        for d in w:
            if d == 0:
                cells.append(f'<div style="border-right: 1px solid {INK}; border-bottom: 1px solid {INK}"></div>')
                continue
            h = hol(m, d)
            num_col = PINK_TXT if h else INK
            lab = f'<div style="position: absolute; left: 8px; right: 6px; bottom: 6px; font-size: 10px; line-height: 1.15; color: {PINK_TXT}; font-weight: 500">{e(h)}</div>' if h else ""
            cells.append(f'''<div style="position: relative; border-right: 1px solid {INK}; border-bottom: 1px solid {INK}; min-width: 0">
<div style="position: absolute; left: 8px; top: 6px; font-size: 16px; font-weight: 600; letter-spacing: -0.02em; color: {num_col}">{d}</div>{lab}</div>''')
    photo = framed(a[key], ALT[key], 172, 215, "right: 56px; top: 36px") if key else ""
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 268px; background: {tint}"></div>
<h1 style="position: absolute; left: 46px; top: 44px; margin: 0; font-size: {size}px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap">{word}</h1>
<div style="position: absolute; left: 56px; top: 196px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">{e(mo['line'])}</div>
<div style="position: absolute; left: 56px; top: 232px; font-size: 15px; font-weight: 500; color: {PINK_TXT}">{m:02d} · {YEAR}</div>
{photo}
<div style="position: absolute; left: 56px; right: 56px; top: 290px; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">{head}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 310px; height: {rh * len(wk)}px; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); grid-template-rows: repeat({len(wk)}, {rh}px); border-top: 1px solid {INK}; border-left: 1px solid {INK}">{''.join(cells)}</div>
<div class="flow" style="position: absolute; left: 56px; right: 56px; top: 784px; display: grid; grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr); gap: 28px">
<div style="min-width: 0">
<div style="font-size: 22px; font-weight: 300; font-style: italic; letter-spacing: -0.02em; line-height: 1.15">\u201c{e(mo['question'])}\u201d</div>
<div style="height: 34px; border-bottom: 1px solid {INK}"></div><div style="height: 34px; border-bottom: 1px solid {INK}"></div><div style="height: 34px; border-bottom: 1px solid {INK}"></div>
</div>
<div style="min-width: 0; border: 1.5px solid {INK}; padding: 14px 16px; align-self: start; display: flex; gap: 12px; align-items: flex-start">
<div style="width: 18px; height: 18px; border: 1.5px solid {INK}; border-radius: 50%; flex: 0 0 18px; margin-top: 1px"></div>
<div style="font-size: 16px; line-height: 1.3; letter-spacing: -0.01em"><span style="font-weight: 600">small step:</span> {e(mo['step'])}</div>
</div>
</div>
{footer(f"{word} {YEAR} · printable", f"{m + 3:02d}", a)}''', f"p{m + 3:02d}")


# 16 back ----------------------------------------------------------------------------
def p_back(a):
    B = COPY["back"]
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 560px; background: {LILAC}"></div>
<img src="{a['logo']}" alt="ISSUE11" style="position: absolute; left: 56px; top: 56px; width: 300px; height: auto; display: block">
<h1 style="position: absolute; left: 54px; top: 340px; width: 680px; margin: 0; font-size: 60px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(B['headline'])}</h1>
<div style="position: absolute; left: 56px; top: 600px; width: 560px; font-size: 18px; line-height: 1.4">{e(B['body'])}</div>
<div style="position: absolute; left: 56px; top: 700px; width: 560px; font-size: 18px; line-height: 1.4; font-weight: 600">{e(B['launch'])}</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; position: absolute; left: 56px; top: 760px; background: {INK}; color: {PAPER}; padding: 14px 20px; font-size: 17px; font-weight: 600; letter-spacing: -0.02em">{e(B['cta'])} \u2192</a>
{footer("", "16", a)}''', "p16")


PAGES = [p_cover, p_howto, p_glance] + [lambda a, m=m: p_month(a, m) for m in range(1, 13)] + [p_back]
NAMES = ["Cal01Cover", "Cal02HowTo", "Cal03Glance"] + [f"Cal{m + 3:02d}{calendar.month_abbr[m]}" for m in range(1, 13)] + ["Cal16Back"]

FONTS = '''@font-face{font-family:'Inter Tight';src:url('assets/InterTight.ttf');font-weight:100 900;font-style:normal}
@font-face{font-family:'Inter Tight';src:url('assets/InterTightItalic.woff2');font-weight:100 900;font-style:italic}'''

MEASURE = '''<script>
window.addEventListener('load', () => document.fonts.ready.then(() => {
  const out = [];
  document.querySelectorAll('.cal-page').forEach(p => {
    const pr = p.getBoundingClientRect();
    const ft = p.lastElementChild; out.push(p.id + ' footTop=' + Math.round(ft.getBoundingClientRect().top - pr.top));
    p.querySelectorAll('.flow').forEach(f => out.push(p.id + ' flowBottom=' + Math.round(f.getBoundingClientRect().bottom - pr.top)));
    p.querySelectorAll('h1').forEach(h => out.push(p.id + ' h1right=' + Math.round(h.getBoundingClientRect().right - pr.left) + ' h1bottom=' + Math.round(h.getBoundingClientRect().bottom - pr.top)));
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
    if len(sys.argv) > 1 and sys.argv[1] == "dc":
        blobs = json.load(open(sys.argv[2]))
        a = {k: blobs[v] for k, v in IMG.items()}
        out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, "canvas", "project"); os.makedirs(out, exist_ok=True)
        for n, fn in zip(NAMES, PAGES):
            open(os.path.join(out, n + ".dc.html"), "w").write(DC.format(t="2027 Calendar " + n[5:].lower(), body=fn(a)))
        sys.exit()
    a = dict(IMG)
    pages = [fn(a) for fn in PAGES]
    css = '''@page{size:8.5in 11in;margin:0}
.cal-page{margin:24px auto;box-shadow:0 2px 14px rgba(0,0,0,.12)}
@media print{html,body{background:#fff}.cal-page{margin:0;box-shadow:none;break-after:page}.cal-page:last-child{break-after:auto}}'''
    open(os.path.join(HERE, "calendar.html"), "w").write(doc("The 2027 Calendar · ISSUE11", "\n".join(pages), css))
    open(os.path.join(HERE, "measure.html"), "w").write(doc("measure", "\n".join(pages), "", MEASURE))
    pd = os.path.join(HERE, "pages"); os.makedirs(pd, exist_ok=True)
    for i, p in enumerate(pages, 1):
        pp = p.replace('src="assets/', 'src="../assets/')
        ff = lambda s: s.replace("url('assets/", "url('../assets/")
        open(os.path.join(pd, f"page-{i:02d}.html"), "w").write(ff(doc(f"page {i}", pp)))
        open(os.path.join(pd, f"phone-{i:02d}.html"), "w").write(ff(doc(f"phone {i}", f'<div style="zoom:{390/816:.6f}">{pp}</div>')))
