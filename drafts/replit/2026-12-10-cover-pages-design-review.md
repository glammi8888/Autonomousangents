# Design review: Cover + See all pages (Claude Design export, Dec 10, 2026)

Dev Lead, read-only. No Replit message sent (another Dev Lead round is in progress there).
Source: `design/app-v1-screens/cover-and-pages-2026-12-10/ISSUE11_cover_and_pages.html` (3.1 MB, self-contained, 9 working phones, no console errors).
Skills: ui-ux-pro-max, expo-native-ui, graphify (graphs/app/GRAPH_REPORT.md has no screen nodes, so Replit files were read directly). Checked against design/VISUAL-QA.md.
Screens: `drafts/replit/2026-12-10-cover-pages-shots/` (1A to 2H at 1x; `feedback-NN-before/after.png` at 2x; `FEEDBACK-BOARD-1..5.png`, the boards for Megan).

## Verdict

**Strong design. It needs one round of fixes before it goes to Replit.** Two things need Megan's call first (#2 delete logic, #7 the cover text editor). Everything else is fidelity or HIG work. Recommended: paste the 3 notes below into Claude Design, re-export, then send the prompt (`2026-12-10-cover-and-spreads-PROMPT.md`, already updated to point at this file).

## What's great

- **Print order is exactly right** (critical check passed). The book renders front cover (right), [ | p.1], [2|3] … [38|39], [p.40 | ], back cover. Even pages are on the left and odd pages on the right, which matches Lulu (p.1 on the right). Screens 2A, 2G, 2F.
- **The closed magazine laid flat** (back on the left, front on the right) is the right mental model. The dimmed inactive side shows which side you are editing.
- **The TikTok "use template" strip is real.** Every tile already shows your photo and your words, and one tap applies it (1A, 1E). The back has 9 photo or colour options (1B).
- **The masthead is never cropped** on any of the 6 fronts or 9 backs. The wordmark stays on every back.
- **One main button** on Cover ("Done"). The next empty page is dashed: "p.18 · New page" (2B).
- **Page sheet with Edit · Change layout · Delete**, the Delete confirm ("Delete page" / "Keep it") and "Page deleted · Undo" (5 s) are all there (2C, 2D, 2E).
- **It matches the app:** Inter Tight, #F3F3F1, #0D0D0D pills, uppercase tracked labels, the sheet with grabber, 44 pt icon buttons. Same family as IS1 Issue / IS6 Edit.
- **Copy is clean:** no em dashes in app copy (the en dashes only appear in the board captions), no hype words, no lorem ipsum.

## Brief checklist (drafts/claude-design/2026-12-10-cover-and-all-pages-PROMPT.md)

| Ask | Result |
|---|---|
| Template strip filled with real content | done (6 fronts, 9 backs) |
| Tap-to-edit cover lines | partly: works, but lines are 3 to 5 pt tall on the spread (#1) |
| Front · Back toggle | done (38 pt tall, #13) |
| Masthead always fully visible | done |
| One main button | done on Cover; missing on See all pages (#3) |
| Next empty page dashed | done |
| Edit · Change layout · Delete | done (wording differs from the existing Edit sheet, #9) |
| Delete confirm + Undo | done for a single page; the 2-page spread case is missing (#5) |
| Print order | done |

## Improvements (22, ranked; numbers match the boards)

**High**
1. Cover lines are 3 to 5 pt tall on the spread, too small to tap. Tapping the cover opens it full width, then you tap a line. (board 1)
2. **Needs Megan's OK (logic).** Delete moves every later page up one, so left and right swap and every later 2-page spread prints across the wrong fold (2E shows "The year in photos" jumping sides). Fix: the deleted page becomes an empty page in place; nothing moves. (board 1)
3. See all pages opens with no main action in view; the dashed p.18 is far below. Add one pinned "Make p.18" button. (board 1)
4. Change photo only offers sample photos. Add a Camera roll tile first, then saves. (board 1)

**Medium**
5. Half of a 2-page spread: the confirm must say both pages go ("Delete p.12 and p.13?"). `removePage` already deletes both halves. (board 2)
6. The covers in See all pages are not tappable. Tap either cover to open Cover. (board 2)
7. **Needs Megan's OK.** The story editor adds 7 colours and 3 type styles per line. Cover layouts fix font and colour per slot (e.g. C01), so this means new data and new print code. Keep it text only and show the slot's letter limit (C01's name slot holds 7 letters). (board 2)
8. Reuse the app's existing toast (IS5: rounded rectangle, check, grey "Undo") instead of the new pill toast. (board 2)
9. Reuse the existing Edit sheet rows (Pick a layout · Swap a photo · Edit my words) and add Delete page. (board 2)
10. 6 hand-drawn covers vs 25 front + 18 back registered layouts. Show the top 6 filled with your content, then an "All 25 covers" tile. (board 3)
11. X says "Closed without changes" and drops your picks. Save each change as you go; back arrow + "Saved". (board 3)
12. Label "Inside cover" next to p.1 and "Inside back cover" next to p.40, so the print order explains itself. (board 3)
13. Front · Back buttons: 38 pt to 44 pt. (board 3)

**Polish** (annotation only, boards 4 and 5)
14. The Undo button is 40 pt tall. Make it 44 pt.
15. "17 of 40 pages · 23 to go" vs the Issue tab's "17 / 40 pages · 23 to print". Use one wording.
16. The delete sheet has a tall empty gap. Make the sheet shorter.
17. The default back line "See you in Issue 02." reads like a promise, and gift issues have no Issue 02. Start empty, or use the issue name (Megan's copy call).
18. The "2027" template hard-codes the year. Use the issue's year.
19. About 11 rows of blank paper after the next empty page. Keep them (full book), or fold them into one row (Megan's call).
20. On close-up photos the masthead sits over the eyes. Use the photo `focal` point already in the data model.
21. Later, for the TikTok feel: tap a spread to open it full screen and swipe up for the next one.
22. VISUAL-QA on sample content: the p.17 photo is a shot of another magazine's page (its name and body text are readable), lips sit on a "Travel" page, and the kicker "Your body · p." looks cut off. This is fine as a mock, but don't reuse these as presets or store screenshots.

## Notes Megan can paste into Claude Design (max 3, exact wording)

> 1. Cover screen: when I tap the front or back cover, open it full width (Cancel · Front cover · Done at the top) with each cover line outlined, and "Tap a line to change it. Tap the photo to swap it." under it. The line editor is text only, with no colours or type styles, and shows a letter count like "18 / 24 letters". In Change photo, make the first tile "Camera roll". Make Front · Back 44 pt tall. The top left is a back arrow plus a small "Saved" on the right, because every change saves as I go.

> 2. See all pages: deleting a page leaves an empty dashed page in its place ("p.12 · Empty page") and nothing else moves, so every page keeps its side. Add the state for a 2-page spread: "Delete p.12 and p.13?", "They are one 2-page spread, so both pages go. They become empty pages. Nothing else moves.", with "Delete 2 pages" and "Keep them". Use my existing toast (rounded rectangle, check icon, grey Undo) and my existing Edit sheet rows (Pick a layout, Swap a photo, Edit my words) plus a red "Delete page" row.

> 3. See all pages: add one pinned black button at the bottom, "Make p.18", always visible. Both covers are tappable and open the Cover screen ("Front cover · Edit"). Put a faint "Inside cover" page to the left of p.1 and "Inside back cover" to the right of p.40. Make every button at least 44 pt tall, including Undo.

## Ready for Replit?

**Not yet.** Steps:
1. Megan answers #2 (delete leaves an empty page) and #7 (text-only cover lines). These are logic and design calls.
2. She pastes the 3 notes above, re-exports, and saves the file over this one (same path).
3. Then the prompt can go as ONE consolidated message, with the HTML attached in Replit's `attached_assets/`. The source check passes for both screens once the HTML is attached; today Replit has no copy of it.

If Megan prefers to send it as-is, it is buildable. Replit would then build the pill toast, per-line styles and page shifting exactly as drawn, and #2 would ship a print bug.

## Buildability in the existing code (read in Replit, read-only)

- `lib/store.tsx`: `removePage(id)` exists and already removes both halves of a `spreadGroup`, but it filters the page out, which shifts every later page (that is #2). It has no Undo; the Undo needs a restore-at-index or a placeholder. `Issue` has `coverPhoto`, `coverLine`, `coverStyle` and `coverName`, but no `coverLayoutId`, no back-cover fields and no per-line cover text.
- `lib/editor/cover.ts`: `magazineCover` hard-codes `L02`/`L01` and derives the cover lines from the last 3 page headlines. Editable lines need an `issue.coverLines` override that falls back to today's derivation.
- `lib/layouts/index.ts`: covers are registered (for example C01 "Masthead" `role:'cover'`, B01 "Back Soon" `role:'back-cover'`) with per-slot `maxCharacters`. The design's "Classic" is visually C01. The 6 drawn templates must map to registered layouts rendered with `PageView`, not be rebuilt from the HTML.
- `MakerSpread` + `PageView` can draw every row of the book. The list of about 23 rows should be a FlatList (fixed row height, thumbnails), not a ScrollView.
- A plain colour back cover: check that the back-cover layouts render with no photo (accent background); otherwise this needs a small engine change.

## Update: v2 made (Dec 10, later)
Megan, relayed by OPS: "ok so let's fix it" (yes to all 22) and "whichever is the most intuitive to humans" for every open call. Dev Lead applied all 22 fixes to a copy: `design/app-v1-screens/cover-and-pages-2026-12-10/ISSUE11_cover_and_pages_v2.html` (v1 untouched, no em dashes, 0 buttons under 44 pt, no console errors; delete, spread delete, undo and the letter limit were tested in Playwright). Calls under the intuitive rule: #2 empty page in place, #7 text only with a letter count, #17 the issue name as the default back line, #19 all blank pages stay. Two additions: "Tap to edit" under the active cover (#1, so the tap is never hidden) and a text "Read" button instead of an icon (#21). #20 cannot be fixed with this close-up photo, so the rule goes to the build (focus point + drag to move). Board: `drafts/replit/2026-12-10-cover-pages-shots/v2-BOARD.png`. Screens: `drafts/replit/2026-12-10-cover-pages-shots/v2/`. The 3 Claude Design notes above are no longer needed.
