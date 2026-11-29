# 2027 Savings Challenge: review draft v1 (Nov 29, 2026)

Megan, Nov 29: "And Savings challenge". Built by the Pinterest SEO agent in the 2027 Personal Rebrand Kit v3 look (`drafts/issue11-gift/rebrand-kit/v3/ART-DIRECTION.md`). Review draft only: nothing is live, nothing committed, no Framer page.

## Files
- `LOGIC.md`: who, what's inside, searches, what happens after download (step 1).
- `gen_savings.py`: every page and every number (asserts stop the build if a total is off). `render.sh`: rebuild HTML, PNGs, PDF.
- `2027-Savings-Challenge.pdf`: 8 pages, US Letter 612×792 pt, 1.1 MB, Inter Tight upright + italic embedded.
- `page-01.png` … `page-08.png` (816 px), `pages/phone-XX.png` (390 px), `pages/phones-sheet.png`, `pages/feed-cover-236.png`, `contact-sheet.png`.
- `img/`: logo + 3 photo crops. `blobs.json`: canvas asset ids (empty, see Canvas).
- Raw Pinterest data: `raw-kw.json`, `raw-pins.json`, combined in `drafts/pinterest/2026-11-29-savings-challenge.json`.

## Pages
01 cover · 02 pick your challenge · 03 the $500 one (printable) · 04 every Friday in 2027 (printable) · 05 $2,027 on payday (printable) · 06 what I'm saving for (printable) · 07 small money tips · 08 back.

## The numbers (checked in Python at build time)
- $500 one: 20 × $5 + 15 × $10 + 10 × $15 + 5 × $20 = 50 boxes, $500. Order shuffled with a fixed seed.
- Every Friday: Jan 1 and Dec 31, 2027 are Fridays, so there are 53 Fridays (5 in Jan, Apr, Jul, Oct, Dec). $5 → $265, $10 → $530, $20 → $1,060. "Saved by June 25" line = the 26th Friday.
- Payday: 25 × $78 + 1 × $77 = 26 boxes, $2,027. Each box shows the running total ($78 … $1,950, then $2,027).
- No dream line ($20,000 not used), no promised result, "not financial advice" on the cover, pages 2 and 7 and the back footer.

## Photos (claimed in PHOTO-CLAIMS.md before placing)
- Cover: `drive/d39-sky.jpg` (crop x 0, y 20, 928×553): flying dollar bill, blue sky, head and face whole.
- Tips: `drive/d37-bobcash.jpg` (crop top 928×1160): head on dollar bills, face whole (source cuts the top of her hair).
- Back: `drive/d36-cashpile.jpg` (crop x 120, y 250, 688×438): head to blazer only. Wider crops showed her underwear; cut out.
- No photos on the 4 printables (light ink). Page 2 uses a big "53" in a lilac block instead of a photo (a fact, not a picture).
- mj-11 and mj-14 (the pink money shots) were skipped: they're in the landing page files (`design/landing/index.html`).

## Visual QA (design/VISUAL-QA.md), 816 px + 390 px + 236 px feed
| Page | Result |
|---|---|
| 01 cover | Pass after fixes: the logo overlapped the title and "challenge" ran past the margin → title moved down and set at 98 px; cover lines shortened (they wrapped). Face whole, no text on photo. Title reads at 236 px. |
| 02 pick | Pass after fix: the "53" was clipped at the right edge → 156 px. |
| 03 $500 | Pass. Amounts read without zooming on a phone. |
| 04 Fridays | Pass. Dates checked against the 2027 calendar by script. |
| 05 payday | Pass after fix: the comma of "$2,027" touched the intro → intro and grid moved down. Running totals are 11 px light grey (pinch-zoom on a phone, fine on paper). |
| 06 goal | Pass after fix: the "g" of "saving" touched the intro → moved down. |
| 07 tips | Pass. Pink block, one framed photo. |
| 08 back | Pass after 2 re-crops (see Photos). Headline break set by hand. |
Copy check (script): no em dashes, "just", "actually", "really", "honestly", "way", "so much", "move", "Megan", "unlock", "journey", "elevate". PDF re-rendered with pdftoppm and matches the PNGs.
Phone (390 px): titles, amounts, dates and CTAs read; the 15 px body needs a pinch-zoom (same floor as the Rebrand Kit).

## Canvas
New Design canvas created: https://claude.ai/artifact/53RihrPH43AspV4yPoUSD9 (private, "2027 Savings Challenge"). It is EMPTY: the image upload to it was blocked by the permission check, so no boards are published. Ready to publish once allowed: upload the 4 files in `img/` as assets, put the returned `/_blob/` urls in `blobs.json`, run `python3 gen_savings.py dc blobs.json`, then publish `canvas/project/canvas.json` + `Main.dc.html` first, then the other 7 boards (`Save02Pick` … `Save08Back`).

## Open for Megan
1. Photos: the library only has luxury cash-pile shots. They fit the money pillar but feel bigger than a $500 tracker. Shots to make, if you want them (colour, faces whole, 3:4): a hand coloring a printed tracker on a desk with a coffee; pink cash envelopes or a glass jar of folded bills on a vanity; a girl at a window with a passport or keys (the goal).
2. Canvas: allow the asset upload (or upload the 4 images yourself) so the boards can go up.
3. A6 tracker version (Etsy buyers like A6 for cash stuffing): skip for now, or add?
