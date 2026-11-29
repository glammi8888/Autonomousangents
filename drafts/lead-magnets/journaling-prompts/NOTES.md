# 2027 Journal Prompts + Letter from Future You · review draft (Nov 29, 2026)

Built by the Pinterest SEO agent from `LOGIC.md` (step 1) and the v3 Rebrand Kit look (`drafts/issue11-gift/rebrand-kit/v3/ART-DIRECTION.md`). Review draft: nothing live, no Framer page, nothing committed.

## Files
- `LOGIC.md`: who, what's inside, Pinterest searches, after download.
- `copy.json`: all copy (30 prompts, letter guide, letter starters, cover, back).
- `gen.py` + `render.sh`: rebuild HTML, page PNGs (816 px), phone PNGs (390 px) and the PDF. `python3 gen.py dc blobs.json canvas/project` rebuilds the canvas boards.
- `journal-prompts.html` (all pages), `pages/page-XX.html`, `page-01.png` … `page-10.png`, `pages/phone-XX.png`, `pages/phones-sheet.png`, `contact-sheet.png`.
- `2027-Journaling-Prompts.pdf`: 10 pages, US Letter 612×792 pt, 0.9 MB, Inter Tight upright + italic embedded.
- `img/`: logo, cover crop (d34), letter photo (d33). `blobs.json`: canvas asset ids.
- Canvas: https://claude.ai/artifact/MZr3GzSS5YdENf5x4D3DrT, new bottom row (y 172550) under the title "2027 Journal Prompts + Letter from Future You", boards `JP01Cover` … `JP10Back`. No other board touched (canvas.json re-read and merged right before publishing).
- Raw Pinterest autocomplete: `drafts/pinterest/2026-11-29-journaling-prompts-keywords.json` (85 rows, 5 seeds).

## Page by page
1 cover · 2 how to use + contents · 3 2026 (7 prompts) · 4 you, self discovery (6) · 5 ouch, the uncomfortable ones (6) + support note · 6 money, work and time (5, three lines each) · 7 2027, future self (6) · 8 dear me, how to write the letter (6 steps) · 9 the letter, printable · 10 back page CTA.

## Decisions
- **Title:** "2027 journal prompts" (keyword first; Google says "journal prompts" 38,200/mo). File name stays `2027-Journaling-Prompts.pdf` as briefed. Subline "the honest ones" = the viral format.
- **Prompts are new.** A first draft had 11 lines too close to our live blog lists (e.g. "still carrying… put down", "compliment you brush off", "story about yourself that is out of date", "waiting for permission"). All rewritten. Checked against 09, 20, 27, 28, 40 and 02 in `drafts/issue11-blog/`.
- **Mental health:** page 5 says go slow, skip any, talk to someone you trust or a licensed therapist, and "In the US you can call or text 988 any time". Prompt pages carry "for reflection, not therapy" in the footer. No clinical claims.
- **Copy checks (script):** no em dashes, no Oxford comma, no "move", no "Megan", no honestly/actually/really/just/so much. "got in the way" is kept (an idiom, not filler).
- **Prompt pages are printables:** white page, one tint band, mid-grey writing lines (#8C8C8C) so they print on a home printer; ink hairline only on top of each list (a hairline between prompts doubled up with the writing lines, removed).
- **Mirror pages** (you, money): big word on the right, subtitle on the left. The "y" descender hit a right-aligned subtitle.
- **Only 2 photos** (cover, letter guide). Prompt pages, the letter and the back page have none. The back page uses the big wavy logo on pink instead of a photo.
- Photo filter is on in PNGs and canvas, off in the PDF (same as the kit, keeps the PDF small).

## Visual QA (design/VISUAL-QA.md), 816 px and 390 px
| Page | Result |
|---|---|
| 01 cover | Pass. Fixed: logo touched the "2" of the title, title moved down. Face whole (forehead to chin, top of hair cropped). No text on the photo, no logos. Title reads at 390 px. |
| 02 how to use | Pass. Steps and contents read; tip text 13 px. |
| 03 2026 | Pass. Fixed: 7 prompts ran into the footer, rows tightened (list ends at 924, footer at 955). |
| 04 you | Pass. Fixed: "y" descender sat on the subtitle. |
| 05 ouch | Pass. Fixed: the support note overlapped the footer logo. Note is lilac, same tint as the band. |
| 06 money | Pass. Fixed: "y" descender on the subtitle; 3 lines per prompt to fill the page. |
| 07 2027 | Pass. |
| 08 dear me | Pass. Fixed: "dear me," ran under the photo (124 px now) and the subtitle orphan "you". Face whole, colour, no logos. |
| 09 letter | Pass. Printable: white, grey lines, 36 px line spacing for handwriting. |
| 10 back | Pass. One CTA, launch line, logo fully visible. |
Phone (390 px): titles, big words and starters read without zooming; prompt text (~8 px) needs a pinch-zoom, the same floor the kit accepts. PDF re-rendered with pdftoppm and matches the PNGs. Canvas boards come from the same generator with the canvas's blob urls (checked by script); not screenshotted on the canvas (no logged-in browser here), so glance at the canvas row once.

## Photos (PHOTO-CLAIMS.md)
Claimed: `drafts/pinterest/color-test/drive/d34-curls.jpg` (cover; it was Rebrand Kit cover option C, not picked) and `drafts/pinterest/color-test/drive/d33-red.jpg` (letter guide). Both are beauty portraits picked as "look yourself in the eye", the closest honest fit. Every journaling or writing photo we have is already a blog cover.
Asks for Megan (3:4 portrait, colour, faces whole, no logos or readable text):
1. Hands writing in a notebook at night, warm lamp, a mug (for the cover or page 2).
2. A folded letter or envelope with "open December 2027" style handwriting, no face (page 8 or 9).
3. A woman reading a handwritten page on a sofa or by a window in December light (back page).

## Needs Megan
1. OK the PDF (pages, prompts, title "2027 journal prompts" + "the honest ones").
2. Send journaling photos (above) or OK the two beauty portraits for now.
3. Landing page: issue11.app/journal-prompts (clone of /rebrand-kit) when she says go.
