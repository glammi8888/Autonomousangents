# Printing the designed back cover: Replit's proposal, in plain words (Dev Lead, Dec 10, 2026)

Status: **NOT approved, nothing changed.** `artifacts/api-server/src/print/` is untouched (Replit says so in `artifacts/issue11/docs/2026-12-10-cover-pages.md`, and the file still has the old code: I read `documents.ts` myself).
Megan decides. Rule: changes to `api-server/src/print/` need her explicit OK first.

## What happens today
- The app sends Lulu one PDF: the front cover + your 40 pages (41 pages, each 8.5 x 11 in).
- The server builds Lulu's cover wrap. Lulu wants ONE wide sheet: **back cover, then spine, then front cover**, with 0.125 in bleed around the outside (Lulu help: "Your back cover should come first in your file").
- The back half is painted **plain light grey with a small ISSUE11 wordmark**. So whatever you design on the back cover in the app does **not** print today.

## What Replit would change
1. **App:** the PDF gets one more page at the end: your designed back cover (layout, photo or colour, your back line). 42 pages instead of 41.
2. **Server:** it accepts 41 OR 42 pages (so phones on an older build still print, with the grey back as today).
3. **Server:** when page 42 is there, it places it on the back panel of the wrap, the same way the front cover is placed today (scaled up about 2% to fill the bleed, cut off at the spine). The front cover and the 40 inside pages do not change.
4. Issues where you never touched the back cover: the app still sends a back page, using the default back layout (L40) with your front cover photo and the issue name (or "Issue 01") as the line (`magazineBackCover` in `lib/editor/cover.ts`). So every new order gets a designed back. Older builds without page 42: grey + wordmark, as today.

## Facts I checked (Lulu, live docs, Dec 10)
- Wrap = back + spine + front, as one PDF; back comes first. Width depends on page count because the spine does. Paperback spine = pages / 444 + 0.06 in. For 40 pages: **about 0.15 in (11 pt)**, so the wrap is about 17.4 x 11.25 in. Our server already asks Lulu's cover-dimensions API for the exact numbers (`print/worker.ts` → `lulu.dimensions()`), so nothing is hard-coded.
- Bleed 0.125 in on every side. **Keep text 0.5 in inside the trim** (Lulu safety margin).
- Barcode area: "Optional. Books not intended for Retail Distribution do not require a barcode or ISBN." Our printed issues are private copies, so no barcode space is needed.

## The one real risk
Replit measured the back-cover layouts: the closest text sits **32.7 pt from the page edge** (B04, also B07, B10, B14, bottom line). After the print scaling, that line lands about **0.34 in from the trim**, inside Lulu's 0.5 in safety margin. Lulu's cutting can drift a little, so that line could print very close to the edge or get nicked.
Fix (small, no design change you would notice): in those 4 back layouts, move the bottom line up so it sits at least 45 pt from the page edge. (The same check should be run on the 25 front covers, which already print with this scaling.)

## How to test it (Lulu sandbox, no real money)
1. Replit makes the change behind the 41-or-42 rule, with tests: a 42-page PDF puts page 42 on the back panel; a 41-page PDF still gets grey + wordmark; 40 or 43 pages are refused.
2. One sandbox order of a full 40-page test issue with a photo back cover (Lulu sandbox card 4111 1111 1111 1111, 03/30, 737, our Dec 8 lesson).
3. Open the cover PDF Lulu's sandbox shows for that job and look at: back photo fills to the outer edge, nothing crosses onto the spine, the back line is well inside the edge, the front looks exactly as before.

## Recommendation: YES, with the safety-margin fix
Why: today the back you design in the app is not what arrives in the mail. That breaks trust on a $29.99 printed product, and it is the kind of mismatch customers write to us about. The change is small, keeps old builds working, and is tested in the sandbox before any real order.
Risk if yes: one more page in the PDF and one more code path on the print server, 3 to 4 days before launch. Contained by the fallback and the sandbox order.
Risk if no: the app shows a designed back cover that prints grey. Then the honest option is to hide back-cover editing until it prints.

**Megan, one tap:** "Yes, print the designed back cover (with the safety-margin fix and a sandbox test)" or "No, keep the grey back for v1".
