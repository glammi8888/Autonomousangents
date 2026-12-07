# 2027 Vision Board Kit: draft v1 (Nov 29, 2026)

Built by the Pinterest agent. Logic: `LOGIC.md`. Review draft only: nothing live, nothing committed, no Framer page, the live site untouched.

## Files
- `2027-Vision-Board-Kit.pdf`: 10 pages, US Letter 612×792 pt, 3.9 MB, Inter Tight upright + italic embedded, PDF title "2027 Vision Board Kit".
- `page-01.png` … `page-10.png` (816 px), `pages/phone-XX.png` (390 px), `pages/phones-sheet.png`, `contact-sheet.png`.
- Source: `gen_vb.py` (layout), `copy.json` (every word, edit here), `render.sh` (rebuild PNGs + PDF + sheets), `img/` (JPG copies of the claimed photos), `blobs.json` + `canvas/project/` (Claude Design boards).
- Canvas: https://claude.ai/artifact/Tp9NTYBDAJ2foZP3z7eCFr (the Rebrand Kit v3 canvas), new 4th section "2027 vision board kit · draft v1", boards `VB01Cover` … `VB10Back`. Earlier boards untouched (canvas.json re-read before publishing, only new keys added).
- Photos claimed in `drafts/lead-magnets/PHOTO-CLAIMS.md` before placing.

## Design decisions
- Same look as Rebrand Kit v3 (ART-DIRECTION.md): white paper, Inter Tight only, lowercase display words, one lilac or pink block per page, colour photos, wavy logo bottom left on every page, no eyebrows. The three printables (pages 3, 4, 9) are white with black lines, no tint, no photo.
- Picture pack tiles have dashed cut lines and no text on photos.
- Page 7 (your life) has 6 labelled PHOTO NEEDED boxes: our library has no unused travel, home, wellness, friends, work or rest photos (closets and offices are all on blog covers).
- Back page: a real magazine photo (open magazine floating in the sky, Drive art-magazine-float), no fake mockup. CTA "Get on the guest list at issue11.app" (switch to the App Store once live, Dec 14).
- Words sheet: lexicon words + lines from `drafts/pinterest/affirmations/BANK.md` word for word (set lowercase). Megan's personal lines (married, wife, etc.) left out.

## Visual QA (design/VISUAL-QA.md), every page at 816 px and 390 px
| Page | Result |
|---|---|
| 01 cover | Pass. d35 face whole (the source crops the top of the hair, forehead whole), no text on photo. Title reads at 390 px. |
| 02 how to use | Pass. d44 framed, face whole. |
| 03 nine boxes | Pass. Printable, ink-light. |
| 04 big picture | Pass. Fixed: "p/g" descenders touched the intro line, moved down 18 px. |
| 05 money | Pass. Cash, ring, pink car (no readable badge or plate), pink vault (face whole). |
| 06 glow up | Pass after fixes: d40 and d51 cut the forehead in the source, swapped for d33 and d52 (heads whole); d43 crop moved to the top; "glow up" descenders touched "+ style", subtitle moved down 22 px. |
| 07 your life | Placeholders until Megan's photos. |
| 08 words | Pass after fix: chips stretched to row height (text sat at the top), now sized to their text and grouped big → small; "booked" removed (not in her lexicon). |
| 09 next steps | Pass. Fixed: intro touched the "p" descender. |
| 10 back | Pass after fix: first photo (indie-plastic) showed skin through the plastic at the bottom and didn't read as a magazine; swapped for the floating magazine. |
Phone (390 px): display words, headlines, CTAs and photos read without zooming; 15 px body needs a pinch-zoom (same floor as the Rebrand Kit). PDF re-rendered with pdftoppm and matches the PNGs. Canvas boards come from the same source; not screenshotted on the canvas (no logged-in browser here), so glance at the canvas section once.

## Needs Megan
1. Six photos for page 7 (portrait 3:4, colour, faces whole, no logos or readable signs): travel (a plane window: the top "2027 vision board pictures" pin is one, 2,869 reactions), home (a bright calm room), body (pilates or a walk outside), friends (2 to 3 laughing), work (laptop + coffee at a café or her own desk), rest (a bath or flowers).
2. OK the copy and the page list, then the Framer opt-in page /vision-board-kit can be cloned from /rebrand-kit.

## Nov 30 · page 6 photo mix (Megan: "less black girls, still a few but not the majority")
Swapped d52, d43 and ed11 for d50 (blue eyeliner close-up), d41 (blonde hair, crop moved right so the face shows) and d38 (fur and cash). Page 6 now: d41, n16, d33, d47, d50, d38 (2 of 6 Black women). PDF, PNGs and contact sheet rebuilt. The Claude Design canvas board VB06PackGlowUp still shows the old photos; regenerate it with `python3 gen_vb.py dc blobs.json` after uploading the 3 new photos to the canvas.
