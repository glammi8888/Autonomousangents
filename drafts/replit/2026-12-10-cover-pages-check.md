# Cover + See all pages: check (Dev Lead, Dec 10, 2026)

Brief: drafts/replit/2026-12-10-cover-pages-SENT.md. Design: attached_assets/ISSUE11_cover_and_pages_v2_1796871061999.html (repo copy design/app-v1-screens/cover-and-pages-2026-12-10/ISSUE11_cover_and_pages_v2.html).
Landed? Yes: app timeUpdated 2026-12-10T03:24Z; new files app/cover.tsx, app/pages.tsx, tests/cover-pages.test.cjs and docs/2026-12-10-cover-pages.md exist; telltale functions `deletePageInPlace`, `nextEmptyPageNumber`, `magazineBackCover` are in the code.
Read in full: app/cover.tsx, app/pages.tsx, lib/editor/pageBatch.ts, lib/editor/cover.ts, lib/store.tsx, lib/pdfDocument.ts, lib/issuePdf.ts, components/ui.tsx (Toast), tests/cover-pages.test.cjs, api-server/src/print/documents.ts.
Replit's claims (not re-run by me): typecheck 0, tests 158/158. The 5 new tests exist and test what the brief asked.
Protected files: Replit lists no change to Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, onboarding or api-server/src/print/ (documents.ts still has the old 41-page code).

Result: **6 done · 3 partly · 0 missing**, plus 3 bugs found in code reading.

## The 7 checks

| # | Check | Status | Evidence |
|---|---|---|---|
| 1 | Layout 1:1 to the v2 HTML | **partly** | Cover (1A/1B): back left + front right, "Back · Tap to edit", Front/Back control, 6 real layout tiles + "All 25 covers", Done: match. See all pages (2A-2G): rows, dashed "p.N · Empty page / New page", progress "N / 40 pages · N to print", action sheet, delete confirm copy, Read flip: match (app/pages.tsx). **Off:** (a) 1C: the design outlines each line ON the cover and you tap it there; Replit lists the lines as rows under the cover (its own choice, doc section 4). (b) The design has 6 editable fields (cover line, 3 lines, cover star, "Issue and date"); the app has cover star + 3 lines, no "Issue and date". (c) The Undo toast sits at the top of the screen; the design puts it at the bottom, above "Make p.N". (d) Default covers use L02/L01 (as briefed), which are not in the top-6 strip, so a new user sees no tick on any tile. |
| 2 | Delete = empty page, nothing shifts | **done** | lib/editor/pageBatch.ts `deletePageInPlace` swaps the page for `{ empty: true }` in the same index; store.tsx `removePage` uses it; 5 s Undo (`restoreDeletedPages`, Toast 5000 ms in components/ui.tsx); test "deleting p.12 keeps p.13 on the right". |
| 3 | Spread delete deletes both halves | **done** | `deletePageInPlace` empties every page with the same `spreadGroup`; pages.tsx confirm "Delete p.4 and p.5?" / "Delete 2 pages" / "Keep them"; test "deleting p.4 of a p.4-5 spread". |
| 4 | Letter limit | **partly** | cover.tsx: `maxLength` + `slice(0, max)`, counter "N / max letters" turns red at max; max from the layout slot's `maxCharacters` (fallback 16 name / 36 line / 40 back). **Gaps:** switching to a cover layout with a smaller limit never re-checks saved lines, and the print path does not check the cover text fits (`magazineCover` only runs `layoutTextFits` for derived lines, not your own). Clearing line 2 shifts line 3 up into line 2 (`filter(Boolean)` in `saveEditField`). |
| 5 | Camera roll first | **done** | cover.tsx Change photo sheet: first tile "Camera roll" (`pickDurablePhoto`), then saves + presets. |
| 6 | "Make p.N" always visible | **done** | pages.tsx: pinned bottom bar whenever `nextEmptyPageNumber` is not null; it targets the first empty slot (`/maker?slot=N`); hidden only at 40/40. |
| 7 | Print order cover, [ \|1], [2\|3]…[40\| ], back | **partly** | App screens: `BOOK_ROWS` = [ \|front], [inside\|1], [2\|3]…[38\|39], [40\|inside back], [back\| ] (pages.tsx), Reader ends on the back cover. PDF: lib/pdfDocument.ts `issueDocument` = cover + filled pages in slot order; download/print blocked while any slot is empty (`downloadableIssue`). **Back cover does not print yet** (grey + wordmark): waits for Megan, see drafts/replit/2026-12-10-backcover-print-proposal.md. |

## Bugs found by reading the code (not in Replit's summary)
1. **Undo on the 40th page leaves the issue "complete".** store.tsx `addPage` sets `completedAt` at 40 pages; its Undo removes the page but keeps `completedAt`. `downloadableIssue` then says yes with 39 pages, the app makes a 40-page PDF, and the print server refuses it ("must contain the cover and 40 pages"). Fix: `downloadableIssue` (and the order button) require `filledPageCount === 40`; `issueDocument` throws instead of silently skipping an empty slot.
2. **Widget count counts empty slots.** store.tsx widget snapshot uses `issue.pages.length`, so after a delete the widget says one page more than the issue has. Use `filledPageCount`.
3. **Cover text can overflow in print** (see check 4).

Also from Replit's doc: onboarding's red/noir cover choice is ignored; every issue prints a photo cover (L02). Not a bug in this round; question for Megan below.

## Screenshots
Replit could not screenshot the member screens (headless web starts at onboarding). Per the Dec 8 rule, nothing here is "done" for Megan until she has looked on the live preview or Expo Go (Stop → Run first, never the .replit.app link): Cover, 1C editor with the counter, See all pages after a delete, p.1 and p.40 rows.

## Fix round (round 2 of 3), to send in ONE message once task #40 is finished
- 1C 1:1: outline each line on the cover itself, tap it there (use each layout's text slot frames); keep the rows only as a fallback for layouts without slot frames.
- Add the missing editable "Issue and date" field, and keep line positions when a line is cleared (no shifting).
- On layout switch and before print, check the cover text fits (`layoutTextFits`); if not, show "Shorten this line to fit this cover" on that line and block print, never cut words.
- On See all pages only: Undo toast at the bottom, above "Make p.N", as in the design.
- Bugs 1 and 2 above.

## Suggestions
| What | Why | Effort |
|---|---|---|
| **Honor the onboarding cover choice: red → a red cover layout, noir → a black cover layout, as the default `coverLayoutId` (in cover.ts, onboarding untouched)** | The user picked red or noir on day one and gets a photo cover. Most intuitive: what you chose is what you see and print. | small |
| Put the user's current cover layout first in the strip | Today a new user sees no tick on any of the 6 tiles (default L02 is not in the top 6). | tiny |
| Run the 0.5 in safety-margin check on all 25 front covers too | Same print scaling as the back; one line could sit near the trim. | small |

Recommended: the first one. It is the only item a customer would notice in hand. Needs Megan's OK (it changes what her existing test issues look like).
