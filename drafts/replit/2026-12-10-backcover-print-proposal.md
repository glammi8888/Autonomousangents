# Printing the designed back cover: Replit's proposal, in plain words (Dev Lead, Dec 10, 2026)

Status: **NOT approved, nothing changed.** Covers 2 print changes for one approval: the designed back cover (part 1) and the founder's letter (part 2). `artifacts/api-server/src/print/` is untouched (Replit says so in `artifacts/issue11/docs/2026-12-10-cover-pages.md`, and the file still has the old code: I read `documents.ts` myself).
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

## Part 1 recommendation: YES, with the safety-margin fix
Why: today the back you design in the app is not what arrives in the mail. That breaks trust on a $29.99 printed product, and it is the kind of mismatch customers write to us about. The change is small, keeps old builds working, and is tested in the sandbox before any real order.
Risk if yes: one more page in the PDF and one more code path on the print server, 3 to 4 days before launch. Contained by the fallback and the sandbox order.
Risk if no: the app shows a designed back cover that prints grey. Then the honest option is to hide back-cover editing until it prints.
(Megan's one-tap answer for both parts is at the end of part 2.)

---

# Part 2: where your founder's letter goes (added Dec 10, same approval)

Copy: design/copy/2026-12-10-founder-letter.md, word for word, signature "Megan, Founder" on its own line. It opens every issue, in the app and in print.
Rules it must not break: your 40 pages stay 40, onboarding's page 1 stays page 1, p.1 stays a right-hand page, spreads stay 2|3 … 38|39.

## The 3 options, checked
- **(a) Inside front cover: not possible.** We print Lulu's 8.5 x 11 full-colour **perfect-bound paperback** (`POD_PACKAGE_ID 0850X1100.FC.STD.PB…` in print/policy.ts). Lulu's Book Creation Guide: inside-cover printing exists only for "Magazine & Comic Book" formats, with a two-page cover file. Our book's inside covers stay blank.
- **(b) Two fixed opening pages before your p.1: works.** In a printed book odd pages sit on the right and even on the left (Lulu help). So: interior page 1 (right) = a simple title page with the ISSUE11 wordmark; interior page 2 (left) = the letter, facing your p.1 (now interior page 3, still on the right). Everything after stays exactly as today. Interior = 42 pages: even, inside Lulu's 32-800 range for perfect binding. (One page alone would push p.1 to the left and break every spread, so it has to be two.)
- **(c) App-only panel on the front cover: not enough.** You want it in print too.

## How it looks
App (See all pages and the Reader): [Inside cover | Title page], then [Founder's letter | p.1], then [2|3] … [40 | Inside back cover], back cover. The two fixed pages can't be edited or deleted.
Print: front cover, title page, letter, your 40 pages, designed back cover.

## What Replit would change (its read-only answer, Dec 10)
- App: lib/pdfDocument.ts, lib/issuePdf.ts, app/pages.tsx, app/reader.tsx, plus one renderer for the two fixed pages.
- Print server: documents.ts (accept 41 old builds, 42, or 44 pages), **lulu.ts** (today it hard-codes 40 pages in the cover-dimensions, shipping and cost calls) and worker.ts (pass the real interior count to Lulu).
- The PDF becomes 44 pages: front cover + 2 opening pages + your 40 + back cover. Older app builds (41 pages) keep printing as today.

## Extra risk from the letter
- Lulu's print cost goes up slightly for 2 more colour pages (still inside $29.99; the sandbox cost call shows the exact number).
- More of the print server changes (lulu.ts + worker.ts, not just documents.ts), 3 to 4 days before launch. Same safety net: old builds keep working, one sandbox order checks the cover PDF, the spine and the cost before any real order.
- The free PDF download will also have the 2 opening pages (44 pages). That's what we want: the same issue as the print.

## Recommendation: (b), built together with the back cover in ONE Replit round
Why: it is the only option that prints, and it is how real magazines open (an editor's letter facing the first story). Doing both print changes in one round means one sandbox test, not two.

**Megan, one tap:**
1. "Yes to both: designed back cover (with the safety-margin fix) + the founder's letter as 2 opening pages, one round, sandbox test first", or
2. "Back cover only, letter later", or
3. "Neither for v1".
