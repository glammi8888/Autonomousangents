# 2027 Life Glow Up Kit · v3 art direction (Nov 29, 2026)

Art director: 💚 Pinterest SEO agent. Builder: 🖋 The Editor (step 2).
Megan's brief: "can we revamp the design of it based off new brand guidelines please, you can ask pinterest agent maybe" · "the pinterest agent knows my branding taste better" · "maybe they can work together".

Samples (Claude Design canvas, private until Megan shares it): https://claude.ai/artifact/Tp9NTYBDAJ2foZP3z7eCFr
- Cover: `#artboard-Main` · PNG `sample-cover.png` (phone `phone-cover-390.png`, feed `feed-cover-236.png`)
- Inside, Beauty chapter: `#artboard-Beauty` · PNG `sample-beauty.png` (phone `phone-beauty-390.png`)
- Source: `gen_samples.py` (local preview HTML + `.dc.html`), canvas copy in `claude-design/project/`, photo crops in `img/`, blob ids in `blobs.json`.

Not touched: the live PDF, issue11.app/rebrand-kit, kit.html. Nothing is committed.

---

## 0. The direction in one line
**A printed indie magazine in the CAR5 family:** white paper, black Inter Tight set huge and lowercase, colour photos in clean white frames, one soft lilac or pastel-pink block per page, the wavy logo on every page. Loud type, quiet page, real photos. No gradients, no hot pink, no eyebrows.

Why CAR5: it's the newest look Megan called perfect ("the last carousel's aesthetic is literally PERFECT", Nov 17), and the kit is what those carousels point to. Same family = she recognises the kit as the thing the pin promised.

## 1. Which source I followed where they conflict (newest wins)

| Topic | Older rule | Newer rule (followed) |
|---|---|---|
| Fonts | BRAND-GUIDE: Archivo Black / Narrow + IBM Plex Mono labels (Oct) | **Inter Tight only** (ELECTRIC-SOFT-HANDOFF Nov 7, MISE-EN-PAGE Nov 14, lessons Nov 14 "Make sure the fonts match the landing page"). No mono labels. |
| Gradient | Electric Soft gradient official for site hero / special screens (Nov 7) | **No gradient or ombré in the kit.** See §4. |
| Pastel backgrounds | My pin rules: "no pastel backgrounds" (Nov 14–15) | **Light lilac + pastel pink blocks allowed** (Megan Nov 17: "I like the pastel pink and pastel purple"; CAR5 = white / lilac / pink). My agent file is out of date on this; flagged in the report. |
| Black and white | Pins: "high-contrast black and white" (Nov 15) | Nov 16: "less black and white" + "more variety and colors". So: **type and frames black and white, photos always colour, one soft colour block per page.** |
| Headline case | MISE-EN-PAGE: sentence case | **Display words and the cover title lowercase** (CAR5, and Megan on pins: "No capital letters"). Prompt titles and body stay sentence case so they read easily. |
| Format | Live PDF is **A4** (595×842 pt) | **US Letter** 8.5×11 (Megan Nov 14: "Ok so everything gotta be US letter then"). v3 fixes this. |
| Eyebrows | Old kit: mono kicker strips at the top | **None.** Megan today: "I also want to remove the eyebrow from the top". See §6. |

## 2. Format, grid, margins
- Page: US Letter portrait, 816×1056 px (96 px = 1 in). Single pages, not spreads: on a phone a PDF scrolls one page at a time, and most people print single sheets.
- Margins: 56 px left/right, 40–48 px top, 36 px to the footer baseline. Text never goes past them. Full-bleed photos and colour blocks may.
- Grid: 6 columns, 24 px gutter, 8 px baseline steps. Prompt rows use a 44 px number column + one text column.
- Print: export with 0.125 in bleed (12 px each side, 840×1080) for any page with a full-bleed photo or block. Keep text 0.5 in (48 px) inside the trim.
- File: photos at 2× their display size, JPEG quality ~84. Target under 8 MB so it opens fast on a phone (the live PDF is 2.6 MB).

## 3. Type scale (Inter Tight only, at 816 px page width)
| Role | Size | Weight | Tracking | Line height | Case |
|---|---|---|---|---|---|
| Cover title | 104–120 px | 600 | -0.065em | 0.84 | lowercase |
| Chapter word (display) | 150–180 px | 600 | -0.065em | 0.80 | lowercase, one word |
| Headline (letter, CTA page) | 56–72 px | 500 | -0.05em | 0.92 | sentence case |
| Deck / subtitle | 28–30 px | 500 | -0.04em | 1.0 | lowercase |
| Pull quote / italic line | 24–26 px | 300 italic | -0.02em | 1.1 | lowercase, in “quotes” |
| Prompt title | 19 px | 600 | -0.025em | 1.2 | sentence case |
| Prompt body | **15 px minimum** (11.25 pt) | 400 | 0 | 1.36 | sentence case |
| "why it works" line | **12 px minimum** (9 pt) | 400 (label 600) | 0 | 1.35 | sentence case |
| Footer label | 10 px | 500 | 0.14em | 1 | UPPERCASE (footer only) |
| Page number | 11 px | 500 | 0 | 1 | — |
- Max 3 text sizes per page plus the footer.
- Phone check: at 390 px wide the prompt body is ~7 px, so it needs a pinch-zoom. That's the floor. Don't shrink it to fit more. The copy buttons on issue11.app/rebrand-kit/download are the phone-first way to use the prompts. Cover, chapter words and prompt titles read without zooming (checked at 390 px and 236 px).

## 4. Colour
| Token | Hex | Use |
|---|---|---|
| Ink | #0D0D0D | all type, hairlines, frames, CTA box |
| Paper | #FFFFFF | every page background |
| Lilac | #F1EBFF | one colour block per page (chapter top, letter) |
| Pastel pink | #F8DCEB | the alternate block (every other chapter) |
| Text pink | #C2207E | small accents only: prompt numbers, the word "free", day numbers |
| Grey text | #4A4A4A | "why it works" lines (7.9:1 on white) |
- Max 1 tint per page. Alternate lilac and pink chapter to chapter.
- Never flat hot pink #FF4DB8 / #F65AAD (Megan, Nov 7: "i'm starting to get allergic to that hot pink"). Never the old red #D40806 or black colour-block pages.
- **The Electric Soft gradient stays off the kit.** Reasons: (1) Megan removed the ombré from the kit pages before ("no the before layout was better" → ombré removed, Nov 14) and MISE-EN-PAGE says flat only; (2) gradients band and burn ink on home printers, and two pages of the kit are meant to be printed; (3) the gradient already greets her on issue11.app where she downloads it, so the brand link is there. Inside the kit, Electric Soft shows up only as its flat pastel tints.
- Printables (My 2027 list, 30-day challenge) are white with black lines: no tint, no full-bleed photo.

## 5. Photos
Rules (Megan's words where they exist):
- Colour only: "Also no images in black and white". Treatment: contrast 1.04, saturation 0.95, nothing else.
- Clean placement: full-bleed band, or framed (6 px white frame on a tint, or 1 px ink hairline on white). Never collage, tilt, cut-out or stickers ("no collage-like pictures").
- Never cut a face (forehead, chin, mouth) and never put text on a face. Text only on white, on a tint, or on a calm empty photo area.
- The photo matches the chapter: "make sure the images correlate with the text". Never a money picture for a beauty page.
- No stray logos, car badges or readable signs. Zoom in on every portrait for nudity before showing Megan (cover with a small black rectangle if needed).
- One photo per page minimum, except the two printables (one small framed photo is fine there).
- Most library photos are AI-generated: never present them as real readers or results.

Photo per section (`img/…` = `drafts/issue11-gift/rebrand-kit/img/`, `drive/…` = `drafts/pinterest/color-test/drive/`):
| Page | Photo | Why | Status |
|---|---|---|---|
| Cover | **Megan's photo** `v3/img/src-megan-cover-final.webp` (crop `v3/img/cover-final.jpg`: x 270, y 10, 900×536; the window AC unit's maker logo is cropped out, only a plain grille sliver stays bottom-left) | her pick ("actually this one as a cover"): pilates, cream set, bright window = the body + life glow up | **final** |
| Editor's letter + contents | `drafts/issue11-gift/rebrand-kit/img/e4.jpg` (writing in a notebook) | "start on one page" | proposed |
| My 2027 (printable) | small framed `img/e20.jpg` (closet) | the dream-life list | proposed |
| Physical | **Megan's photo** `v3/img/src-megan-pilates-cover.webp` (crop `v3/img/physical-megan-pilates.jpg`: x 290, 742×928 portrait, face whole, body down to the box) | pink sports set on a pilates box = energy, a workout you actually like | **final** |
| Money | **Megan's photo** `v3/img/src-megan-inside-black-shadow.webp` (crop `v3/img/money-megan-shadow.jpg`: x 160, 742×928) | black turtleneck, hand on hip, half-shadow power pose = "business popping OFF", "I'm in my building era" | **final** |
| Love | `img/l19.jpg` (two people walking, backs to camera) | a couple; the chapter is "my people, my circle", so **ask Megan for a friends shot** | stopgap |
| Fashion | **Megan's photo** `v3/img/src-megan-inside-yellow-knit.webp` (crop `v3/img/fashion-megan-yellow.jpg`: x 490, 742×928; most of the vacuum and the boots cropped out, the black nozzle she holds has no marks) | yellow knit, gloves, space buns = a styled look, "dress for the life you want" | **final** |
| Beauty | `drafts/pinterest/color-test/drive/d50-blueclose.jpg` (crop in `v3/img/beauty-d50.jpg`); spares d51, d31, `img/e10.jpg` | makeup close-up = beauty | used in sample |
| Finances | `img/e29.jpg` (calm, at a white desk) | "money that feels calm"; spare `brand/imagery/mj-15.webp` (cash in clouds, no face) | proposed |
| 30-day future self challenge (printable) | **Megan's photo** `v3/img/src-megan-inside-multi-face.webp` (crop `v3/img/challenge-megan-multiface.jpg`: x 400, 742×928), small and framed so the page stays printable | a row of repeated faces = you, day after day, turning into future you | **final** |
| Back / CTA | `drive/d35-hair.jpg` (hair flip, dark grey ground; text on the empty upper-left) | the "cover star" feeling | proposed |
Each photo goes on ONE asset only. Cover options B (`v3/img/cover-B-d44.jpg`) and C (`v3/img/cover-C-d34.jpg`) were alternatives Megan didn't pick, and option A's photo now belongs to Physical. Avoid: `drive/d52-bighair.jpg` (first sample cover, replaced), `drive/d41-shoulder.jpg` (bare back), the cash-bed shots (m24–m28, d36, d42, d46) outside Money, and `e36` (the old cover, which ties v3 to the look Megan wants gone).

Photos to ask Megan for (she offered: "If you need a specific type of imagery thst correlates with the content please let me know and I'll create them"):
1. ~~Physical~~: done, Megan sent the pilates-box photo (Nov 29).
2. **Love ("my people, my circle"):** 2–3 friends laughing at a table or on a street at night, faces whole, colour. Portrait 3:4.

## 6. No eyebrows (new rule)
Megan, Nov 29, word for word: **"I also want to remove the eyebrow from the top"**.
- No small kicker or label line above a headline at the top of any page: no "The rebrand issue · 2027 edition · Free" strip, no "Chapter 02 · Prompts 01–05", no "Editor's letter · contents", no "Part 3 · Printable". The page starts with the big word or the photo.
- Where that info went:
  - Chapter number + prompt range → the **footer centre label**: `06 BEAUTY · PROMPTS 21–25 · NOT THERAPY, MEDICAL OR FINANCIAL ADVICE`.
  - "Free" → a **cover line** (the pink word "free", top right of the cover, set at title size, not a label).
  - "2027 edition" → it's in the **title** ("the 2027 life glow up kit").
  - "Printable" → footer label on the two printables (`MY 2027 · PRINTABLE`).
- Same rule on pins already (Megan, Nov 17: "ah no eyebrow please").

## 7. Cover concept (sample 1)
White page. Top left: the wavy ISSUE11 logo at masthead size (150 px wide). Top right: "free" in text pink at 64 px. Then the title in two huge lowercase lines, "the 2027 life / glow up kit", and "rebrand your life" in light italic. The photo is a full-bleed colour band across the lower half (816×486), face whole and centred, with no type on it. Under it, three cover lines in a row (bold lead word + regular): "30 chatgpt prompts to become your own dream girl" · "my 2027: the list" · "the 30-day future self challenge". Footer: "SAME GIRL, BIGGER DREAMS" left, "ISSUE11.APP" right.
Why: the title reads at Pinterest-feed size (checked at 236 px), so the cover can be the pin image and the landing preview. The white top prints cheap, and the face is never under the type.

## 8. Inside-page patterns (for the Editor)
Page list (same content, same order as today: 11 pages):
1 cover · 2 editor's letter + contents · 3 My 2027 (printable) · 4–9 six chapters (Physical, Money, Love, Fashion, Beauty, Finances) · 10 30-day challenge (printable) · 11 back / CTA.

**A. Chapter page (sample 2, one page per chapter).** Tint block full-bleed across the top (318 px tall). In it: the chapter word at 168 px lowercase, top left; below it the subtitle at 30 px ("glowing up") and the chapter's lexicon quote in 24 px light italic. Top right: the framed photo (196×245, 6 px white frame). Below the block: 5 prompt rows with ink hairlines between them, each row = pink number · title 19/600 · prompt 15/400 · "why it works:" line 12 px. Then the soft CTA in a 1.5 px ink box (the chapter's own line, e.g. "Glowing up? Make it the cover story." + "Start your issue · issue11.app →"). Then the footer.
**A-mirror** for alternating chapters (never the same layout twice in a row): photo top left, chapter word right-aligned, pink block instead of lilac. Order: Physical A lilac · Money A-mirror pink · Love A lilac · Fashion A-mirror pink · Beauty A lilac · Finances A-mirror pink.
Physical has the extra "Before you start" tip: if it doesn't fit, move the tip as-is to page 2 (a placement change, not a copy change).

**B. Editor's letter + contents.** White page, a lilac block on the right third holding the framed e4 photo. Headline at 64 px sentence case ("Rebranding your entire life? Start on one page."), body at 15 px in one 400 px column, contents as a hairline list with pink page numbers. Sign-off "Same girl, bigger dreams. — ISSUE11" (never Megan's name).

**C. Printables (My 2027, 30-day challenge).** White, black lines, ink-light. Title as a display word ("my 2027:" / a giant "30" with "day future self challenge"). List rows with 1 px hairlines and empty circles to tick; challenge = 5×6 grid of 1 px ink boxes, day number in text pink, prompt in 12–13 px. No tint, no black boxes (the old black grid burns ink).

**D. Back / CTA.** Full-bleed colour photo (d35), the headline "Want to create your own magazine based off YOU?" in white on the empty dark area only, body at 16 px, one CTA in a white box with ink text. Logo in white, bottom left above issue11.app.

**Footer (every page):** logo (62 px wide) bottom left above `issue11.app` · centre label (chapter / section + "not therapy, medical or financial advice" on prompt pages) · page number bottom right. The logo is never bottom right (pin rule) and always fully visible. Black logo on white/tints, white logo on photos.

## 9. Do / don't
Do
- One loud thing per page (the giant word or the photo), lots of white around it.
- Lowercase display words, real search words: "glow up", "rebrand your life", "my 2027".
- Colour photos, framed or full-bleed, matched to the chapter.
- Hairlines and square corners. Flat everything.
- Footer furniture on every page, logo on every page.
- Run `design/VISUAL-QA.md` on every page: desktop + 390 px phone screenshots, faces, stray logos, nudity zoom, readability, topic fit, then re-check after publishing.

Don't
- Eyebrows or kickers above headlines ("I also want to remove the eyebrow from the top").
- Gradients or ombré, hot-pink blocks, black colour-block pages (the old v2 look Megan called cartoon-y: "Please change the fonts, remember?? Less cartoon-y").
- Archivo, mono, serif or script fonts. Emoji in layouts.
- Black-and-white photos ("Also no images in black and white").
- Text on a face, cropped faces, collage, tilted or cut-out photos ("no collage-like pictures").
- Fake magazine mockups ("I don't want any picture of a magazine that isn't real").
- Megan's name, personal goals or details anywhere in the kit.
- "become her", promised outcomes or dates, "it's not X, it's Y", the word "move" (Megan: "no \"move\" word it's been replaced by \"action\"").

## 10. Copy
The copy pass is done (Megan, Nov 29: "ok and let's make sure the copy sounds human"). The Editor builds from `v3/prompts-v3.json`, and every change is listed in `v3/COPY-EDIT.md`. The notes below are kept for history.

### Earlier copy suggestions
1. **Name:** cover says "the 2027 life glow up kit" + "rebrand your life" (her Nov 14 rename). The PDF file name should follow: `2027-Life-Glow-Up-Kit.pdf`. The landing page link must be updated when the new PDF is uploaded.
2. **Day 17** "one money move this week" → "one money action this week" (her Nov 26 rule bans "move").
3. **CTA after Dec 11:** "Start your issue · issue11.app" → point to the App Store once the app is live (check it's listed first).
4. Cover lines in lowercase ("chatgpt"), to match the lowercase cover title.
5. Physical's "Before you start" tip → page 2 if it doesn't fit the chapter page (no wording change).

## 11. Handoff checklist for the Editor (step 2)
- Reuse `gen_samples.py` patterns. Pages are `.dc.html` artboards at 816×1056 on the same canvas (Tp9NTYBDAJ2foZP3z7eCFr) or the old kit canvas, Megan's pick. Read the live canvas before publishing and never overwrite her edits.
- Copy comes from `v3/prompts-v3.json` (human copy pass, see `v3/COPY-EDIT.md`). The Beauty sample still shows the old line for prompt 21's "why"; use the JSON.
- Export the PDF as US Letter with bleed, check fonts are embedded (Inter Tight upright + italic), under 8 MB.
- Visual QA every page, then a phone contact sheet for Megan.
- The live PDF and /rebrand-kit change only after Megan's OK.
