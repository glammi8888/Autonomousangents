# 2027 Personal Rebrand Kit v3: full review draft (Nov 29, 2026)

Built by The Editor from `../ART-DIRECTION.md` (Pinterest agent). Review draft only: nothing is live, nothing committed, the live kit (`../../kit.html`, `../../2027-Personal-Rebrand-Kit.pdf`) and issue11.app are untouched.

## Files
- `kit-v3.html`: all 11 pages, US Letter 816×1056 each (prints to Letter, margin 0).
- `2027-Personal-Rebrand-Kit-v3.pdf`: 11 pages, 612×792 pt (Letter), ~2.0 MB, Inter Tight upright + italic embedded, PDF title "2027 Personal Rebrand Kit".
- `page-01.png` … `page-11.png` (816 px), `pages/phone-XX.png` (390 px phone width), `pages/phones-sheet.png`, `contact-sheet.png`.
- Source: `gen_kit.py` (reads `../prompts-v4.json` at build time), `render.sh` (rebuild + screenshots), `word-sizes.json` (chapter word sizes), `blobs-full.json` + `canvas/project/` (the canvas boards).
- Canvas: https://claude.ai/artifact/Tp9NTYBDAJ2foZP3z7eCFr, second row, boards `Kit01Cover` … `Kit11Back` (Megan's earlier boards untouched).

## Decisions and changes from the brief
- **Name** (Megan: "No no the name kit should be the same"): the original name everywhere, set lowercase: "the 2027 personal rebrand kit". No "life glow up kit" anywhere (checked by script). PDF file `2027-Personal-Rebrand-Kit-v3.pdf`, metadata title "2027 Personal Rebrand Kit".
- **Copy**: every line from `prompts-v4.json` word for word (latest version after Megan's "make the copy more human", "no fluff words" and "ok and the prompts too"). Checked by script: all 140+ strings found in the HTML, no em dashes, no "Megan". Typesetting only: straight quotes set as curly quotes, quotes inside a quoted prompt set as single quotes (prompt 12), "My 2027:" shown lowercase per art direction §3.
- **Cover title** set at 98 px (art direction says 104–120) because "the 2027 personal" is longer than "the 2027 life" and must stay inside the margins.
- **Chapter words** fitted beside the photo: physical 150 px, finances 144 px, fashion 166 px, others 168 px (art direction 150–180; finances is 6 px under).
- **Chapter block** 294 px tall (art direction 318) and prompt rows a little tighter, so Finances (5 prompts + recap + CTA) clears the footer.
- **"Before you start" tip** moved as-is to page 2 (lilac column under the photo), as art direction §8 allows. It did not fit on Physical.
- **Recap line** stays on Finances, after prompt 30 (same place as the live kit).
- **Back page**: art direction wanted the headline in white on the photo's dark area. The d35 photo has no big empty dark area (hair and face fill it), so the headline would sit on hair/face. Changed to: photo band on top (face whole), headline, body and CTA on white below. Same copy.
- **Love photo = PLACEHOLDER photo**: `img/l23.jpg` (couple kissing on a street, colour, both heads whole; the red sign on the far left is cropped out). Chosen over `l19` (backs, heads cut at the top). Swap for Megan's friends photo when she sends it (3:4 portrait, 2–3 friends, faces whole).
- **Photo treatment** (contrast 1.04, saturation 0.95) is on in the HTML/PNG/canvas but turned off in the PDF only: with the CSS filter Chrome rasterized every photo and the PDF was 9.6 MB (target under 8 MB). Without it: 2.0 MB. The difference is barely visible.
- **No bleed**: the PDF is trim size (8.5×11) so it prints on a home printer and reads on a phone. A print-shop bleed version (8.75×11.25) can be made if ever needed.
- **No paper grain / spine shadow** (MISE-EN-PAGE checklist 9): the newer art direction (CAR5, clean white paper) and Megan's approved samples have none, and grain hurts the two printables.

## Visual QA (design/VISUAL-QA.md), every page at 816 px and 390 px
| Page | Result |
|---|---|
| 01 cover | Pass. Megan's pick, face whole, no text on photo, window unit's maker logo stays cropped out. Title reads at 390 px. |
| 02 letter + contents | Pass. Fixed: headline orphan ("page.") → balanced 3 lines. e4 photo fits "start on one page". |
| 03 my 2027 | Pass. Fixed: intro line broke before "·", now one item never splits; 12 tick lines fill the page. Printable: white, black lines. |
| 04 physical | Pass. Face whole. Note: a tiny unreadable oval mark on the pilates box (not a readable logo). |
| 05 money | Pass. Fixed: the "y" of "money" touched the subtitle, subtitle and quote moved down 10 px. |
| 06 love | Pass with PLACEHOLDER photo. Fixed: double closing quote in prompt 12 → nested single quotes. |
| 07 fashion | Pass. Face whole, the nozzle she holds has no marks. |
| 08 beauty | Pass. Now uses the v4 "why" lines (the sample page still had old ones). |
| 09 finances | Pass. Fixed: crown of the head touched the frame, crop moved to the top. Desk paper is too small to read. |
| 10 30 days of future you | Pass. Fixed: footer said "08 DAYS OF FUTURE YOU", now "08 30 DAYS OF FUTURE YOU · PRINTABLE"; title orphan "you." balanced. |
| 11 back | Pass after layout change (see above). The source photo itself crops the top of her hair; forehead, face and chin are whole. |
Phone (390 px): titles, chapter words, prompt titles and CTAs read without zooming; prompt body (~7 px) needs a pinch-zoom, the floor art direction §3 accepts. PDF re-rendered with pdftoppm and matches the PNGs. Canvas boards are generated from the same source; not screenshotted on the canvas (no logged-in browser here), so Megan should glance at the canvas row once.

## Needs Megan
1. Contents list (from prompts-v4.json) still says "30-day future self challenge" while page 10 and the cover now say "30 days of future you". Copy owner should align `letter.contents[7]` (the generator picks it up on rebuild).
2. Cover: "the 2027 personal rebrand kit" + subline "rebrand your life" repeats "rebrand". Keep, or drop the subline?
3. Love: send the friends photo (3:4, faces whole) to replace the placeholder.
- Nov 29: back page photo is now a real magazine (Megan: "last picture should be a magazine picture"): Drive indie-magazine-shades-7cb5ba37_2 (img/back-magazine-shades.jpg). Don't reuse it on a blog cover.
