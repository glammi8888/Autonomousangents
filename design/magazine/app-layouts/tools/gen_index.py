import json
rows = [
 ("Covers", [("Main","L01 · Paper masthead cover"),("L02","L02 · Full-bleed photo cover"),("L03","L03 · Framed photo cover on colour"),("L04","L04 · Overprint number cover")]),
 ("Openers and chapter starts", [("L05","L05 · Framed photo opener"),("L06","L06 · Scattered letters opener"),("L07","L07 · Big word at the bottom"),("L08","L08 · Photo + colour band with giant number")]),
 ("Full photo and breathers", [("L09","L09 · Full-bleed photo + caption box"),("L10","L10 · Framed photo breather"),("L11","L11 · Full-bleed photo + vertical credits")]),
 ("Photo + text", [("L12","L12 · Photo, headline, 2 columns + colour bar"),("L13","L13 · Stacked title + half photo"),("L14","L14 · Tall photo + one column"),("L15","L15 · Three columns + round photo")]),
 ("Photo grids", [("L16","L16 · Two photos side by side"),("L17","L17 · Three staggered photos on colour"),("L18","L18 · Four-photo grid"),("L19","L19 · Contact sheet, 6 photos"),("L20","L20 · Vision board grid, 12 photos")]),
 ("Big type", [("L21","L21 · One giant word"),("L22","L22 · Stacked giant letters + portrait"),("L23","L23 · Repeated word + ID card")]),
 ("Pull quotes", [("L24","L24 · Quote on paper + column"),("L25","L25 · Quote over full-bleed photo"),("L26","L26 · Scattered quote on colour")]),
 ("Lists", [("L27","L27 · What's in my bag"),("L28","L28 · My 2027 list"),("L29","L29 · Top five with photos")]),
 ("Journal pages", [("L30","L30 · Journal entry as the hero"),("L31","L31 · Journal entry + pulled line"),("L32","L32 · Prompt + ruled answer")]),
 ("Gift issue pages", [("L33","L33 · Funny text exchanges"),("L34","L34 · Her best outfits"),("L35","L35 · Fun night in Bangkok"),("L36","L36 · A letter to her"),("L37","L37 · Birthday opener")]),
 ("Closing and back page", [("L38","L38 · Ruled word stack"),("L39","L39 · Recap notes"),("L40","L40 · Back cover")]),
]
boards, order, notes = {}, [], {}
for i,(fam,items) in enumerate(rows):
    y = i*1440
    w = len(items)*816 + (len(items)-1)*80
    notes[f"row{i+1:02d}"] = {"x":0,"y":y-250,"text":f"{i+1:02d} · {fam}","kind":"title1","maxW":w}
    for j,(f,t) in enumerate(items):
        p = f + ".dc.html"
        boards[p] = {"x":j*896,"y":y,"w":816,"h":1056,"title":t,"paper":"letter"}
        order.append(p)
notes["pick"] = {"x":-620,"y":0,"w":480,"size":"l","fill":"yellow" if False else "orange","text":"Pick your favourites: comment ✅ on a layout, ✏️ + one line to fix, ❌ to drop."}
idx = {"v":3,"createdOnFiles":{"v":1,"at":"2026-12-03T18:35:00Z"},"title":"ISSUE11 Magazine Layouts","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":order,"notes":notes,"designSystems":[]}
json.dump(idx, open('/home/user/Autonomousangents/design/magazine/app-layouts/project/canvas.json','w'), ensure_ascii=False, indent=1)
print(len(order))
