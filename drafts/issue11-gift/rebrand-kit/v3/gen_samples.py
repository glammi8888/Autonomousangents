#!/usr/bin/env python3
"""v3 Glow Up Kit art-direction samples (cover + Beauty chapter page).
Writes local preview HTML (for Chrome screenshots) and Claude Design .dc.html artboards.
Usage: python3 gen_samples.py <out_dir> [blobs.json]
blobs.json maps local asset names (img/cover-d52.jpg ...) to /_blob/<id> urls for the .dc.html version.
Copy is the live kit's copy (kit.html / prompts.json), unchanged except the new kit name (pending Megan)."""
import json, os, sys, html

INK = "#0D0D0D"; PAPER = "#FFFFFF"; LILAC = "#F1EBFF"; PINK_TXT = "#C2207E"; GREY_TXT = "#4A4A4A"
F = "'Inter Tight', Arial, sans-serif"

def e(s): return html.escape(s, quote=False)

BEAUTY = [
 ("21", "My version of polished.", "“Ask what makes me feel put together, what I’d happily skip, and how much time and money I want to spend. Build an everyday routine and a going-out version from what I already use.”", "Your own definition of a goal is the one you’ll keep."),
 ("22", "Edit my beauty routine.", "“Here’s what I use: [list]. Sort it into love it, not sure, and could simplify. Don’t diagnose skin or hair concerns. Give me questions to ask a professional instead.”", "A simpler routine is an easier one to keep."),
 ("23", "Try something new with my look.", "“I’m curious about [hair, makeup, color]. Suggest three ways to try it, starting with the easiest to undo.”", "Small, reversible experiments make change feel safe."),
 ("24", "Make getting ready fun again.", "“Ask which parts of getting ready feel rushed. Pair my routine with something I love, like a playlist or podcast, and give me a 5-minute version for busy days.”", "Temptation bundling: the routine comes with a reward built in."),
 ("25", "What my glow up really costs.", "“Here are the treatments and products I’m considering: [list]. Map the full yearly cost, upkeep included, and help me fit what I’ll enjoy most into a budget I choose.”", "Seeing the full cost up front helps you spend on what you’ll love most."),
]

def footer(left_label, page_no, logo):
    return f'''<div style="position: absolute; left: 56px; right: 56px; bottom: 36px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; font-family: {F}; color: {INK}">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 6px">
<img src="{logo}" alt="ISSUE11" style="width: 62px; height: auto; display: block">
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.04em">issue11.app</div>
</div>
<div style="font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; text-align: center; flex: 1; padding-bottom: 2px">{left_label}</div>
<div style="font-size: 11px; font-weight: 500; padding-bottom: 2px">{page_no}</div>
</div>'''

def cover(a):
    return f'''<div style="width: 816px; height: 1056px; position: relative; overflow: hidden; background: {PAPER}; color: {INK}; font-family: {F}">
<div style="position: absolute; left: 56px; top: 44px; right: 56px; display: flex; justify-content: space-between; align-items: flex-start">
<img src="{a['logo']}" alt="ISSUE11" style="width: 150px; height: auto; display: block">
<div style="font-size: 64px; font-weight: 600; letter-spacing: -0.06em; line-height: 0.8; color: {PINK_TXT}; margin-top: 10px">free</div>
</div>
<h1 style="position: absolute; left: 50px; top: 176px; margin: 0; font-size: 112px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.84">the 2027 life<br>glow up kit</h1>
<div style="position: absolute; left: 56px; top: 382px; font-size: 26px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">rebrand your life</div>
<img src="{a['cover']}" alt="{a.get('alt', 'Woman with big dark curly hair in a cream knit, soft grey studio background')}" style="position: absolute; left: 0; top: 436px; width: 816px; height: 486px; object-fit: cover; object-position: {a.get('pos', '50% 18%')}; display: block; filter: contrast(1.04) saturate(0.95)">
<div style="position: absolute; left: 56px; right: 56px; top: 944px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; font-size: 15px; line-height: 1.25; font-weight: 500; letter-spacing: -0.01em">
<div><span style="font-weight: 700">30 chatgpt prompts</span> to become your own dream girl</div>
<div><span style="font-weight: 700">my 2027:</span> the list</div>
<div><span style="font-weight: 700">the 30-day</span> future self challenge</div>
</div>
<div style="position: absolute; left: 56px; right: 56px; bottom: 32px; display: flex; justify-content: space-between; font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase">
<div>same girl, bigger dreams</div><div>issue11.app</div>
</div>
</div>'''

def beauty(a):
    rows = []
    for n, t, p, w in BEAUTY:
        rows.append(f'''<div style="display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 0; padding: 12px 0 13px; border-top: 1px solid {INK}">
<div style="font-size: 19px; font-weight: 600; color: {PINK_TXT}; letter-spacing: -0.02em; line-height: 1.2">{n}</div>
<div style="display: flex; flex-direction: column; gap: 4px">
<div style="font-size: 19px; font-weight: 600; letter-spacing: -0.025em; line-height: 1.2">{e(t)}</div>
<div style="font-size: 15px; font-weight: 400; line-height: 1.36">{e(p)}</div>
<div style="font-size: 12px; font-weight: 400; line-height: 1.35; color: {GREY_TXT}"><span style="font-weight: 600; color: {INK}">why it works:</span> {e(w)}</div>
</div>
</div>''')
    return f'''<div style="width: 816px; height: 1056px; position: relative; overflow: hidden; background: {PAPER}; color: {INK}; font-family: {F}">
<div style="position: absolute; left: 0; top: 0; width: 816px; height: 318px; background: {LILAC}"></div>
<h1 style="position: absolute; left: 48px; top: 40px; margin: 0; font-size: 168px; font-weight: 600; letter-spacing: -0.065em; line-height: 0.8">beauty</h1>
<div style="position: absolute; left: 56px; top: 196px; font-size: 30px; font-weight: 500; letter-spacing: -0.04em; line-height: 1">glowing up</div>
<div style="position: absolute; left: 56px; top: 240px; font-size: 24px; font-weight: 300; font-style: italic; letter-spacing: -0.02em">“it’s giving future you.”</div>
<div style="position: absolute; right: 56px; top: 40px; width: 196px; height: 245px; background: {PAPER}; padding: 6px; box-sizing: border-box">
<img src="{a['beauty']}" alt="Close-up of glowing skin with blue eyeliner and glossy lips" style="width: 184px; height: 233px; object-fit: cover; object-position: 50% 30%; display: block; filter: contrast(1.04) saturate(0.95)">
</div>
<div style="position: absolute; left: 56px; right: 56px; top: 340px; display: flex; flex-direction: column">
{''.join(rows)}
<div style="display: flex; justify-content: space-between; align-items: center; gap: 16px; border: 1.5px solid {INK}; padding: 11px 16px; margin-top: 4px">
<div style="font-size: 15px; font-weight: 600; letter-spacing: -0.02em">Glowing up? Make it the cover story.</div>
<div style="font-size: 13px; font-weight: 500">Start your issue · issue11.app →</div>
</div>
</div>
{footer("06 beauty · prompts 21–25 · not therapy, medical or financial advice", "08", a['logo'])}
</div>'''

LOCAL_HEAD = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{t}</title><style>
@font-face{{font-family:'Inter Tight';src:url('../InterTight.ttf');font-weight:100 900;font-style:normal}}
@font-face{{font-family:'Inter Tight';src:url('../../../pinterest/styles/fonts/InterTightItalic.woff2');font-weight:100 900;font-style:italic}}
body{{margin:0}}</style></head><body>'''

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
a{{color:#0D0D0D}}a:hover{{color:#C2207E}}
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
    out = sys.argv[1]
    blobs = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else None
    local = {"logo": "img/logo-black.png", "cover": "img/cover-d52.jpg", "beauty": "img/beauty-d50.jpg"}
    os.makedirs(out, exist_ok=True)
    pages = [("Cover", "Glow Up Kit v3 cover", cover), ("Beauty", "Glow Up Kit v3 beauty page", beauty)]
    OPTS = [("A", "img/cover-A-megan-pilates.jpg", "Woman in a pink ribbed sports set posing on a pilates box, beige studio with reformer bars"),
            ("B", "img/cover-B-d44.jpg", "Woman with long wet-look dark hair and dewy skin in a white jacket, light grey background"),
            ("C", "img/cover-C-d34.jpg", "Woman with big glossy curls and dewy skin, light grey background")]
    for k, img, alt in OPTS:
        la = dict(local, cover=img, alt=alt, pos="50% 50%")
        if blobs is None:
            open(os.path.join(out, f"cover-option-{k}.html"), "w").write(LOCAL_HEAD.format(t=f"Glow Up Kit v3 cover {k}") + cover(la) + "</body></html>")
        elif img in blobs:
            da = {kk: blobs[vv] for kk, vv in local.items()}; da.update(cover=blobs[img], alt=alt, pos="50% 50%")
            open(os.path.join(out, f"CoverOption{k}.dc.html"), "w").write(DC.format(t=f"Glow Up Kit v3 cover option {k}", body=cover(da)))
    FINAL = ("img/cover-final.jpg", "Woman in a cream latex sports set, one foot up on a pilates chair by a bright window, white wall and reformer bars")
    fa = dict(local, cover=FINAL[0], alt=FINAL[1], pos="50% 50%")
    phys = lambda a: f'''<div style="width: 600px; height: 750px; background: {LILAC}; display: flex; align-items: center; justify-content: center; font-family: {F}">
<div style="background: {PAPER}; padding: 6px"><img src="{a['phys']}" alt="Woman in a pink ribbed sports set on a pilates box, beige studio" style="width: 392px; height: 490px; object-fit: cover; object-position: 50% 30%; display: block; filter: contrast(1.04) saturate(0.95)"></div>
</div>'''
    if blobs is None:
        open(os.path.join(out, "cover-final.html"), "w").write(LOCAL_HEAD.format(t="Glow Up Kit v3 cover final") + cover(fa) + "</body></html>")
        open(os.path.join(out, "physical-photo.html"), "w").write(LOCAL_HEAD.format(t="Physical photo") + phys({"phys": "img/physical-megan-pilates.jpg"}) + "</body></html>")
    elif FINAL[0] in blobs:
        da = {kk: blobs[vv] for kk, vv in local.items()}; da.update(cover=blobs[FINAL[0]], alt=FINAL[1], pos="50% 50%")
        open(os.path.join(out, "CoverFinal.dc.html"), "w").write(DC.format(t="Glow Up Kit v3 cover final", body=cover(da)))
        open(os.path.join(out, "PhysicalPhoto.dc.html"), "w").write(DC.format(t="Physical page photo", body=phys({"phys": blobs["img/physical-megan-pilates.jpg"]})).replace('"width":816,"height":1056', '"width":600,"height":750'))
    if blobs is None:
        for name, title, fn in pages:
            open(os.path.join(out, f"sample-{name.lower()}.html"), "w").write(LOCAL_HEAD.format(t=title) + fn(local) + "</body></html>")
    else:
        dca = {k: blobs[v] for k, v in local.items()}
        for name, title, fn in pages:
            fname = "Main.dc.html" if name == "Cover" else f"{name}.dc.html"
            open(os.path.join(out, fname), "w").write(DC.format(t=title, body=fn(dca)))
