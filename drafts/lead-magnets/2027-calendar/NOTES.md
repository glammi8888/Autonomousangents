# 2027 Calendar · review draft (Nov 29, 2026)

Built by the Pinterest SEO agent. Review draft only: nothing is live, no landing page, nothing committed.

## Files
- `LOGIC.md`: who, what's inside page by page, why it earns an email, searches, after download.
- `copy.json`: every word on the pages (from `COPY.md` v1, tightened, see below).
- `gen_cal.py` (HTML + canvas boards), `crop.py` (photo crops with focal points, run with python3.12), `render.sh` (rebuild + PNGs + PDF).
- `calendar.html`, `2027-Calendar.pdf` (16 pages, US Letter 612×792 pt, 2.2 MB, Inter Tight upright + italic embedded).
- `page-01.png` … `page-16.png` (816 px), `pages/phone-XX.png` (390 px), `pages/phones-sheet.png`, `contact-sheet.png`.
- `assets/` (logo, fonts, photo crops), `blobs.json` (canvas asset ids), `canvas/project/` (16 `.dc.html` boards + merged `canvas.json`, ready to publish).
- Pinterest data: `drafts/pinterest/2026-11-29-2027-calendar-pins.json` (100 top pins, 2 searches).

## Dates
Checked with Python's `calendar` module: 2027 is not a leap year, Jan 1 is a Friday, every month's start day and length come from the module (Sunday start). Holidays marked in pink, checked against opm.gov federal holidays 2027 (MLK Jan 18, Presidents' Day Feb 15, Memorial Day May 31, Juneteenth Jun 19, Independence Day Jul 4, Labor Day Sep 6, Veterans Day Nov 11, Thanksgiving Nov 25, Christmas Dec 25) plus fixed or rule dates: Valentine's Feb 14, Mother's Day May 9, Father's Day Jun 20, Halloween Oct 31, Christmas Eve Dec 24, New Year's Eve Dec 31. Columbus Day (Oct 11) is left off on purpose; add it if Megan wants every federal holiday.

## Copy changes from COPY.md v1 (Megan's rules: no filler, no "really/just/actually", "you", human)
- Feb question "if you really liked yourself" → "if you were your favorite person".
- Mar step "open the bank app and look. that's it." → "open your bank app and look at the balance."
- Apr step "one group chat" → "mute one group chat" (clear a chat sounded like deleting friends).
- May "check your board" → "check your saves" + "print it and stick it next to this page" (not everyone has a vision board; "saves" is the app's word).
- Jun step "cut one thing" → "drop one thing".
- Sep step "do the first 10 minutes today" → "give it 10 minutes today".
- Oct question "what would you do then?" → "what will you do then?"
- Dec step "write her a letter" → "write january you a letter" (always "you").
- Year page line: "your word for 2027:" (January already asks how the year should feel).
- How-to adds "Missed a month? Start again on the 1st." (your own pace, no guilt).
- Back page reuses the approved Rebrand Kit back copy + "It launches on the App Store on December 11, 2026."
- Checked by script: no em dashes, no "Megan", no banned words ("way" appears once as "get in the way", a literal use).

## Visual QA (design/VISUAL-QA.md), 816 px and 390 px
| Page | Result |
|---|---|
| 01 cover | Pass after fix: the logo touched "2027", title moved down 34 px. Face whole, nothing on the face, neckline checked at zoom. |
| 02 how to use | Pass after fix: the December row ran into the footer logo; lilac block shortened, list moved up. "ready." orphan fixed. |
| 03 at a glance | Pass after fix: the pink band covered the last week of Oct–Dec (Halloween hidden); grid tightened, band moved down. |
| 04 january | Pass. Beauty close-up: top of the head is cropped in the source (same as the Rebrand Kit's beauty photo), eyes, mouth, chin whole. |
| 05 february | Pass, no photo (d31 dropped: chin cut). |
| 06 march | Pass. Money photo fits "look at the number". |
| 07 april | Pass. Closet, no people, no logos. |
| 08–10 may, june, july | Pass, no photo yet. |
| 11 august | Pass. Beauty close-up, hair covers one side by design, eyes, mouth, chin whole. |
| 12 september | Pass. Desk + notebook = starting. A second person's shoulder at the left edge, no face. |
| 13 october | Pass, no photo yet. |
| 14 november | Pass. White car, no badge visible; background faces tiny. |
| 15 december | Pass. Two women from the back, heads whole, holiday lights. |
| 16 back | Pass. Big logo + footer logo. |
Phone (390 px): month words, lines and questions read without zooming. Day numbers and the small step (~7 px) need a pinch-zoom, the same floor as the Rebrand Kit. It's a printable.
Canvas boards: generated from the same source, NOT published (see below), so not checked on the canvas.

## Not done
- Canvas publish was blocked by the permission check. The 9 images are uploaded to the Lead Magnets canvas asset store (ids in `blobs.json`), and the 16 boards + merged `canvas.json` (boards at y 175000, note "2027 Calendar (lead magnet)") are ready in `canvas/project/`. Re-read the live `canvas.json` before publishing: other agents publish to the same canvas.
- No commit (brief).

## Photos (claimed in drafts/lead-magnets/PHOTO-CLAIMS.md)
cover n17 · jan d32-blue · mar d45-suit · apr e21 · aug d49-redhair · sep e27 · nov n14 · dec n18.
Ask Megan for 5 (portrait 4:5, colour, faces whole, no logos):
1. February "be your own valentine": a woman alone at a nice restaurant table or with flowers she bought herself.
2. May "check your saves": printed photos pinned on a wall or mirror, no faces needed.
3. June "halfway there": golden-hour balcony or rooftop, summer clothes.
4. July "make it easy": a slow morning, reading in bed or by a pool.
5. October "plan for the hard part": a woman writing in a notebook at a café, autumn coat.
