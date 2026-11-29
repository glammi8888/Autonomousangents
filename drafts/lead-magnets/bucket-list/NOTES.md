# The 2027 Bucket List: review draft (Nov 29, 2026)

Megan: "Bucket list ideas too". Built by the Pinterest agent in the Rebrand Kit v3 look. Nothing is live, nothing is committed.

## Files
- `LOGIC.md`: who it's for, page plan, searches it targets, what happens after download.
- `copy.json`: every word on the pages (the generator reads it at build time).
- `gen_bucket.py` + `render.sh`: rebuild HTML, PNGs (816 + 390 phone), PDF, contact sheets. `python3 gen_bucket.py dc blobs.json` rebuilds the canvas boards.
- `2027-Bucket-List.pdf`: 11 pages, US Letter (612×792 pt), ~1.1 MB, Inter Tight embedded.
- `page-01.png` … `page-11.png`, `pages/phone-XX.png`, `pages/phones-sheet.png`, `contact-sheet.png`.
- Raw Pinterest data: `drafts/pinterest/2026-11-29-bucket-list.json` (autocomplete + top pins).
- Canvas (private): https://claude.ai/artifact/4PSe1TjJj9t9PLQfNAfGJy (boards `Main` … `BL11Back`), source in `canvas/project/`.

## Pages
01 cover · 02 how it works + contents · 03 go · 04 try · 05 with your people · 06 solo · 07 make + learn · 08 every season · 09 my 2027 bucket list (printable) · 10 2027 bucket list bingo (printable) · 11 back.
61 ideas (45 with a first step + 16 seasonal). No prices, no invented facts, no Megan.

## Photos (claimed in ../PHOTO-CLAIMS.md)
- Cover: `drafts/issue11-blog/images/drive/travel-tropical-58688bd0.png` (person stepping out of a white curved door into tropical plants = "go somewhere").
- Go: `drafts/issue11-blog/images/drive/travel-agave-0832cda7.png` (agave, blue sky).
- n14 and n18 (night out, friends with bags) were my first picks for Solo and People, but the 2027 Calendar claimed them minutes earlier, so I left them.
- Try, With your people, Solo, Make + learn, Every season run with no photo (big word + tint) until Megan sends shots.

## Photos to ask Megan for (portrait 4:5, colour, faces whole, no logos)
1. With your people: 2–3 friends at a picnic or dinner table, laughing.
2. Solo: a woman alone at a restaurant table or cinema, at ease.
3. Try: someone mid-dance class or at a pottery wheel.
4. Make + learn: hands kneading bread or potting a plant.
5. Every season (optional): one seasonal scene, e.g. outdoor ice skating.

## Visual QA (design/VISUAL-QA.md), every page at 816 px and 390 px
| Page | Result |
|---|---|
| 01 cover | Pass. Face whole, no text on the photo, no logos or signs in the photo. Title reads at 390 px. |
| 02 how it works | Pass. |
| 03 go | Pass. Framed photo, face whole, fits "travel". Fixed: "passport, or renew it" → "Get or renew your passport". |
| 04 try | Pass (no photo). |
| 05 with your people | Pass. Fixed: headline ran past the right margin (794 px), now 104 px type, ends at 717. |
| 06 solo | Pass (no photo). Renamed from "just you" (Megan's no-"just" rule). |
| 07 make + learn | Pass (no photo). |
| 08 every season | Pass. |
| 09 my list | Pass. Fixed: 14 lines touched the footer, now 13. Printable: white, black lines. |
| 10 bingo | Pass. Lilac only on the free square. |
| 11 back | Pass. Launch line as given. |
Phone (390 px): headlines and idea titles read; the first-step lines (~7 px) need a pinch-zoom, the same floor the Rebrand Kit accepts. PDF re-rendered with pdftoppm and matches the PNGs. Canvas boards come from the same source; not screenshotted on the canvas (no logged-in browser here).
Copy checks (script): every copy.json string is on the page; no em dashes, "move", "just", "actually", "really", "honestly", "way", "so much", "Megan", no Oxford comma.

## Open for Megan
1. Approve the page plan and the 61 ideas (or cut any).
2. Send the photos above, or OK the photo-free pages.
3. Next steps (not built): opt-in page cloned from /rebrand-kit, pins.
