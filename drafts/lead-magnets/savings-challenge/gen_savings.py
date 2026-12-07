#!/usr/bin/env python3
"""2027 Savings Challenge: 8-page US Letter printable (Nov 29, 2026).
Same look as the 2027 Personal Rebrand Kit v3 (drafts/issue11-gift/rebrand-kit/v3/ART-DIRECTION.md,
patterns from v3/full/gen_kit.py). Every tracker total is checked below; the build stops if one is off.
Usage:
  python3 gen_savings.py               -> savings-challenge.html + pages/page-XX.html + pages/phone-XX.html
  python3 gen_savings.py dc blobs.json -> canvas/project/*.dc.html with /_blob/ urls
"""
import datetime as dt, html, json, os, random, sys

HERE = os.path.dirname(os.path.abspath(__file__))
INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK = "#F8DCEB"; PINK_TXT = "#C2207E"; GREY = "#4A4A4A"; LIGHT = "#9A9A9A"
F = "'Inter Tight', Arial, sans-serif"
PHOTO_FX = "filter: contrast(1.04) saturate(0.95)"

IMG = {"logo": "img/logo-black.png", "cover": "img/cover-d39.jpg", "tips": "img/tips-d37.jpg", "back": "img/back-d36.jpg"}
ALT = {
    "cover": "Woman in rimless pink sunglasses and a silver jacket under a blue sky, a dollar bill flying past",
    "tips": "Woman with a black bob resting her head on a pile of dollar bills",
    "back": "Woman in a white suit lying back on a bed of dollar bills",
}

# ---- the money, checked -------------------------------------------------------
FRIDAYS = [dt.date(2027, 1, 1) + dt.timedelta(days=i) for i in range(365)]
FRIDAYS = [d for d in FRIDAYS if d.weekday() == 4]
assert len(FRIDAYS) == 53 and FRIDAYS[0] == dt.date(2027, 1, 1) and FRIDAYS[-1] == dt.date(2027, 12, 31)
FRIDAY_OPTS = [(5, 5 * 53), (10, 10 * 53), (20, 20 * 53)]
assert FRIDAY_OPTS == [(5, 265), (10, 530), (20, 1060)]

MINI = [5] * 20 + [10] * 15 + [15] * 10 + [20] * 5
assert len(MINI) == 50 and sum(MINI) == 500
random.Random(2027).shuffle(MINI)

PAYDAY = [78] * 25 + [77]
assert len(PAYDAY) == 26 and sum(PAYDAY) == 2027
PAY_RUN = [sum(PAYDAY[:i + 1]) for i in range(26)]
assert PAY_RUN[-1] == 2027


def money(n):
    return f"${n:,}"


def e(s):
    return html.escape(s, quote=False).replace("'", "’")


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


def title_block(big, big_size, rest, rest_left, rest_top=60, rest_w=300):
    return f'''<div style="position: absolute; left: 44px; top: 40px; font-size: {big_size}px; font-weight: 600; letter-spacing: -0.07em; line-height: 0.8; white-space: nowrap">{e(big)}</div>
<div style="position: absolute; left: {rest_left}px; top: {rest_top}px; width: {rest_w}px; font-size: 44px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">{e(rest)}</div>'''


# 01 cover -----------------------------------------------------------------------
def p_cover(a):
    lines = [("3 trackers:", " $500 to $2,027"), ("53 fridays", " in 2027"), ("i’m saving for:", " your goal page")]
    cl = "".join(f'<div><span style="font-weight: 700">{e(b)}</span>{e(r)}</div>' for b, r in lines)
    return page(f'''<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">free</div>
</div>
<h1 style="position: absolute; left: 50px; top: 212px; margin: 0; font-size: 98px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84; white-space: nowrap">the 2027<br>savings challenge</h1>
<div style="position: absolute; left: 56px; top: 400px; font-size: 26px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">pick a number. color it in.</div>
<img src="{a['cover']}" alt="{ALT['cover']}" style="position: absolute; left: 0; top: 456px; width: 816px; height: 466px; object-fit: cover; object-position: 50% 30%; display: block; {PHOTO_FX}">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em">{cl}</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>not financial advice</div><div>issue11.app</div>
</div>''', "p01")


# 02 pick your challenge ------------------------------------------------------------
def p_pick(a):
    rows = [
        ("03", "The $500 one", "50 boxes from $5 to $20. Any order, any week.", money(sum(MINI))),
        ("04", "Every Friday in 2027", "53 Fridays. You pick the amount: $5, $10 or $20.", "$265 to $1,060"),
        ("05", "$2,027 on payday", "26 paychecks. $78 each, the last one $77.", money(sum(PAYDAY))),
        ("06", "What I’m saving for", "A picture of your goal and a bar to color.", ""),
        ("07", "Small money tips", "Six of them. Short.", ""),
    ]
    rh = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr) 150px; align-items: baseline; padding: 11px 0 12px; border-top: 1px solid {INK}">
<div style="font-size: 17px; font-weight: 600; color: {PINK_TXT}">{n}</div>
<div><div style="font-size: 19px; font-weight: 600; letter-spacing: -0.025em">{e(t)}</div><div style="font-size: 15px; line-height: 1.36; margin-top: 2px">{e(d)}</div></div>
<div style="font-size: 19px; font-weight: 600; letter-spacing: -0.03em; text-align: right">{e(tot)}</div></div>''' for n, t, d, tot in rows)
    body = ["Three trackers, three budgets. Print the one that fits your month.",
            "Color a box each time you put that money away.",
            "Skip a week? Fine. The boxes wait. There’s no streak to lose.",
            "Saving for one thing? Fill in page 6 first. It helps to see what the money is for."]
    bh = "".join(f'<p style="margin: 0 0 10px">{e(p)}</p>' for p in body)
    return page(f'''<div style="position: absolute; left: 560px; top: 0; width: 256px; height: 470px; background: {LILAC}"></div>
<div style="position: absolute; left: 584px; top: 48px; font-size: 156px; font-weight: 600; letter-spacing: -0.07em; line-height: 0.8">53</div>
<div style="position: absolute; left: 588px; top: 196px; width: 196px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">Fridays in 2027.</div>
<div style="position: absolute; left: 588px; top: 270px; width: 196px; font-size: 22px; font-weight: 300; font-style: italic; letter-spacing: -0.02em; line-height: 1.15">it starts on a Friday and ends on one.</div>
<h1 style="position: absolute; left: 54px; top: 44px; width: 470px; margin: 0; font-size: 60px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; text-wrap: balance">Pick a number you can live with.</h1>
<div style="position: absolute; left: 56px; top: 236px; width: 440px; font-size: 15px; line-height: 1.4">{bh}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 500px; border-bottom: 1px solid {INK}">{rh}</div>
<div style="position: absolute; left: 56px; top: 920px; width: 600px; font-size: 12px; line-height: 1.35; color: {GREY}">Printable trackers for your own use. Not financial advice. Your money, your call.</div>
{footer("pick your challenge · not financial advice", "02", a)}''', "p02")


# 03 the $500 one ---------------------------------------------------------------------
def p_mini(a):
    cells = "".join(f'''<div style="border-right: 1px solid {INK}; border-bottom: 1px solid {INK}; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 500; letter-spacing: -0.03em; color: {INK}">${v}</div>''' for v in MINI)
    return page(f'''{title_block("$500", 190, "the small one.", 500, 52, 260)}
<div style="position: absolute; left: 56px; top: 210px; width: 600px; font-size: 15px; line-height: 1.4">Color a box when you save that amount. Any box, any order. 50 boxes add up to $500.</div>
<div style="position: absolute; left: 56px; right: 56px; top: 270px; height: 600px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); grid-template-rows: repeat(10, 1fr); border-top: 1px solid {INK}; border-left: 1px solid {INK}">{cells}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 896px; display: flex; gap: 40px; font-size: 14px; font-weight: 500">
<div>started: ____________________</div><div>done: ____________________</div></div>
{footer("03 the $500 one · printable", "03", a)}''', "p03")


# 04 every friday in 2027 --------------------------------------------------------------
def p_friday(a):
    months = []
    for m in range(1, 13):
        ds = [d for d in FRIDAYS if d.month == m]
        circ = "".join(f'''<div style="width: 34px; height: 34px; border: 1.2px solid {INK}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 500">{d.day}</div>''' for d in ds)
        months.append(f'''<div style="border-top: 1px solid {INK}; padding: 10px 0 0">
<div style="font-size: 17px; font-weight: 600; letter-spacing: -0.025em; color: {PINK_TXT}; margin-bottom: 9px">{dt.date(2027, m, 1).strftime('%B').lower()}</div>
<div style="display: flex; gap: 6px">{circ}</div></div>''')
    opts = " · ".join(f"${x} a Friday = {money(t)}" for x, t in FRIDAY_OPTS)
    return page(f'''{title_block("53", 220, "Fridays in 2027.", 300, 60, 300)}
<div style="position: absolute; left: 56px; top: 220px; width: 560px; font-size: 15px; line-height: 1.4">2027 starts on a Friday and ends on one. Pick your Friday amount. Color a circle every Friday you save it.</div>
<div style="position: absolute; left: 56px; right: 56px; top: 290px; display: flex; justify-content: space-between; align-items: center; border: 1.5px solid {INK}; padding: 12px 16px">
<div style="font-size: 17px; font-weight: 600; letter-spacing: -0.02em">my Friday amount: $________</div>
<div style="font-size: 13px; font-weight: 500">{e(opts)}</div></div>
<div style="position: absolute; left: 56px; right: 56px; top: 374px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 28px; row-gap: 22px">{''.join(months)}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 800px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; font-size: 14px; font-weight: 500">
<div style="border-bottom: 1px solid {INK}; padding-bottom: 8px">saved by june 25: $__________</div>
<div style="border-bottom: 1px solid {INK}; padding-bottom: 8px">saved by december 31: $__________</div></div>
{footer("04 every friday in 2027 · printable", "04", a)}''', "p04")


# 05 $2,027 on payday ---------------------------------------------------------------------
def p_payday(a):
    boxes = []
    for i, (v, run) in enumerate(zip(PAYDAY, PAY_RUN), 1):
        span = "grid-column: 2 / span 5;" if i == 26 else ""
        extra = f'<div style="font-size: 15px; font-weight: 600; margin-top: 4px">the last one. {money(run)}.</div>' if i == 26 else f'<div style="font-size: 11px; color: {LIGHT}; margin-top: 2px">total {money(run)}</div>'
        boxes.append(f'''<div style="{span} border-right: 1px solid {INK}; border-bottom: 1px solid {INK}; padding: 9px 10px; position: relative; min-width: 0">
<div style="font-size: 13px; font-weight: 600; color: {PINK_TXT}">{i:02d}</div>
<div style="font-size: 26px; font-weight: 500; letter-spacing: -0.04em; margin-top: 6px">${v}</div>{extra}
<div style="position: absolute; left: 10px; right: 10px; bottom: 12px; border-bottom: 1px solid {LIGHT}"></div>
</div>''')
    return page(f'''{title_block("$2,027", 168, "on payday.", 590, 46, 180)}
<div style="position: absolute; left: 56px; top: 206px; width: 620px; font-size: 15px; line-height: 1.4">For a paycheck every two weeks, about 26 a year. Put $78 away on payday and color the box. Write the date on the line. The last box is $77, and the 26 boxes make $2,027.</div>
<div style="position: absolute; left: 56px; right: 56px; top: 292px; height: 628px; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(5, 1fr); border-top: 1px solid {INK}; border-left: 1px solid {INK}">{''.join(boxes)}</div>
{footer("05 $2,027 on payday · printable", "05", a)}''', "p05")


# 06 what i'm saving for -------------------------------------------------------------------
def p_goal(a):
    fills = [("I’m saving for:", 2), ("It costs: $", 1), ("By (only if you want a date):", 1), ("Why I want it:", 3)]
    fh = "".join(f'''<div style="margin-bottom: 18px"><div style="font-size: 15px; font-weight: 600; letter-spacing: -0.02em">{e(t)}</div>{''.join(f'<div style="height: 34px; border-bottom: 1px solid {INK}"></div>' for _ in range(n))}</div>''' for t, n in fills)
    seg = "".join(f'''<div style="display: flex; flex-direction: column; align-items: center; gap: 5px"><div style="width: 100%; height: 44px; border: 1px solid {INK}; box-sizing: border-box"></div><div style="font-size: 10px; font-weight: 500; color: {GREY}">{p}%</div></div>''' for p in range(5, 101, 5))
    return page(f'''<h1 style="position: absolute; left: 48px; top: 40px; margin: 0; font-size: 120px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap">i’m saving for</h1>
<div style="position: absolute; left: 56px; top: 172px; width: 600px; font-size: 15px; line-height: 1.4">Stick a picture of it in the frame, or draw it. The rent deposit, the trip, the car, debt free, your own business.</div>
<div style="position: absolute; left: 56px; top: 236px; width: 330px; height: 410px; border: 1px solid {INK}; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 13px; color: {LIGHT}">your picture<br>goes here</div>
<div style="position: absolute; left: 420px; right: 56px; top: 236px">{fh}</div>
<div style="position: absolute; left: 56px; right: 56px; top: 690px">
<div style="font-size: 19px; font-weight: 600; letter-spacing: -0.025em">Color a block for every 5% you save.</div>
<div style="font-size: 15px; line-height: 1.4; margin: 4px 0 14px">5% of my number = $__________</div>
<div style="display: grid; grid-template-columns: repeat(20, minmax(0, 1fr)); gap: 3px">{seg}</div></div>
<div style="position: absolute; left: 56px; top: 880px; width: 600px; font-size: 15px; line-height: 1.4">Halfway counts. So does 5%.</div>
{footer("06 what i’m saving for · printable", "06", a)}''', "p06")


# 07 small money tips -----------------------------------------------------------------------
TIPS = [
    ("Give it its own account.", "Name it after the goal. “Tokyo, May 2027” is easier to leave alone than “Savings 2”."),
    ("Save on payday.", "Set an automatic transfer for the day you get paid. It’s saved before you see it."),
    ("Count found money.", "A refund, birthday cash, the jacket you sold. Put it toward the goal and color a box."),
    ("Round up.", "Spent $7.40? Put 60 cents in a jar. Count the jar at the end of the month."),
    ("Missed a week?", "Leave the box blank and keep going. The tracker isn’t a test."),
    ("Wait a day on big unplanned buys.", "Still want it tomorrow? Buy it and enjoy it."),
]


def p_tips(a):
    rows = "".join(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 12px 0 13px; border-top: 1px solid {INK}">
<div style="font-size: 19px; font-weight: 600; color: {PINK_TXT}; letter-spacing: -0.02em; line-height: 1.2">{i:02d}</div>
<div><div style="font-size: 19px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.2">{e(t)}</div>
<div style="font-size: 15px; line-height: 1.36; margin-top: 3px">{e(b)}</div></div></div>''' for i, (t, b) in enumerate(TIPS, 1))
    return page(f'''<div style="position: absolute; left: 0; top: 0; width: 816px; height: 294px; background: {PINK}"></div>
<div style="position: absolute; left: 56px; top: 40px; width: 196px; height: 245px; background: {PAPER}; padding: 6px; box-sizing: border-box">
<img src="{a['tips']}" alt="{ALT['tips']}" style="width: 184px; height: 233px; object-fit: cover; object-position: 50% 0%; display: block; {PHOTO_FX}"></div>
<h1 style="position: absolute; right: 52px; top: 40px; margin: 0; font-size: 168px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8; white-space: nowrap; text-align: right">tips</h1>
<div style="position: absolute; right: 56px; top: 206px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1; text-align: right">small money ones</div>
<div style="position: absolute; right: 56px; top: 248px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em; text-align: right">not financial advice</div>
<div style="position: absolute; left: 56px; right: 56px; top: 316px; display: flex; flex-direction: column">{rows}
<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 1.5px solid {INK}; padding: 11px 16px; margin-top: 18px">
<div style="font-size: 15px; font-weight: 600; letter-spacing: -0.02em">Saving for something big? Make it the cover story.</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; font-size: 13px; font-weight: 500; white-space: nowrap">Start your issue · issue11.app →</a></div></div>
{footer("07 small money tips · not financial advice", "07", a)}''', "p07")


# 08 back -----------------------------------------------------------------------------------
def p_back(a):
    return page(f'''<img src="{a['back']}" alt="{ALT['back']}" style="position: absolute; left: 0; top: 0; width: 816px; height: 520px; object-fit: cover; object-position: 50% 30%; display: block; {PHOTO_FX}">
<h1 style="position: absolute; left: 54px; top: 568px; width: 680px; margin: 0; font-size: 56px; font-weight: 500; letter-spacing: -0.05em; line-height: 0.95; ">Saving for it?<br>Put it on the cover.</h1>
<div style="position: absolute; left: 56px; top: 698px; width: 560px; font-size: 16px; line-height: 1.4">ISSUE11 turns what you save on Pinterest into your own magazine, with one small action a week. It launches on the App Store on December 14, 2026.</div>
<a href="https://issue11.app" style="display: block; text-decoration: none; color: inherit; position: absolute; left: 56px; top: 794px; background: {INK}; color: {PAPER}; padding: 14px 20px; font-size: 17px; font-weight: 600; letter-spacing: -0.02em">Start your issue at issue11.app →</a>
{footer("the 2027 savings challenge · not financial advice", "08", a)}''', "p08")


PAGES = [p_cover, p_pick, p_mini, p_friday, p_payday, p_goal, p_tips, p_back]
NAMES = ["Main", "Save02Pick", "Save03Mini", "Save04Friday", "Save05Payday", "Save06Goal", "Save07Tips", "Save08Back"]


def fonts(pre):
    return f'''@font-face{{font-family:'Inter Tight';src:url('{pre}../../issue11-gift/rebrand-kit/InterTight.ttf');font-weight:100 900;font-style:normal}}
@font-face{{font-family:'Inter Tight';src:url('{pre}../../pinterest/styles/fonts/InterTightItalic.woff2');font-weight:100 900;font-style:italic}}'''


def doc(title, body, pre="", extra_css=""):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{title}</title><style>
{fonts(pre)}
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
            open(os.path.join(out, n + ".dc.html"), "w").write(DC.format(t="2027 Savings Challenge " + (n[6:].lower() or "cover"), body=fn(a)))
        sys.exit()
    a = dict(IMG)
    pages = [fn(a) for fn in PAGES]
    css = '''@page{size:8.5in 11in;margin:0}
.kit-page{margin:24px auto;box-shadow:0 2px 14px rgba(0,0,0,.12)}
@media print{html,body{background:#fff}img{filter:none!important}.kit-page{margin:0;box-shadow:none;break-after:page}.kit-page:last-child{break-after:auto}}'''
    open(os.path.join(HERE, "savings-challenge.html"), "w").write(doc("2027 Savings Challenge", "\n".join(pages), "", css))
    pd = os.path.join(HERE, "pages"); os.makedirs(pd, exist_ok=True)
    for i, p in enumerate(pages, 1):
        pp = p.replace('src="img/', 'src="../img/')
        open(os.path.join(pd, f"page-{i:02d}.html"), "w").write(doc(f"page {i}", pp, "../"))
        open(os.path.join(pd, f"phone-{i:02d}.html"), "w").write(doc(f"phone {i}", f'<div style="zoom:{390/816:.6f}">{pp}</div>', "../"))
    print("ok: 8 pages; totals", sum(MINI), [t for _, t in FRIDAY_OPTS], sum(PAYDAY))
