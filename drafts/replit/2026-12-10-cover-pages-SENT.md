# Cover section + See all pages (v2) (Dev Lead, Dec 10, 2026)

Approved by Megan: A in "Yes let's make the app addictive and irresistible" (Dec 10). Upload confirmed by her "uploaded".
Source check: `attached_assets/ISSUE11_cover_and_pages_v2_1796871061999.html` is in Replit (list_app_files, Dec 10). Local copy: design/app-v1-screens/cover-and-pages-2026-12-10/ISSUE11_cover_and_pages_v2.html.
Based on drafts/replit/2026-12-10-cover-and-spreads-PROMPT.md (current version). Parts already done in the maker and round 3 rounds are marked "already done, don't redo".
Idle check: on the first check, Replit tasks #37 and #38 (font/layout) were in progress, so the send waited. Sent once ask_question said both were finished (they, and #35 and #36, are now implemented and waiting for Megan's merge in Replit). Phase "updating" after the send.

## Message sent

New feature: Cover section + See all pages. Design source: attached_assets/ISSUE11_cover_and_pages_v2_1796871061999.html (screens 1A to 1E = Cover, 2A to 2G = See all pages). Follow it 1:1. Reuse what exists: the registered layouts in lib/layouts/index.ts, MakerSpread, PageView, magazineCover, the Edit sheet, the existing Undo toast. Don't build a new renderer.

ALREADY DONE, DON'T REDO: the spread pairing (p.1 right, 2–3 … 38–39, p.40 left), the Covers tab removal from the inside-page gallery, the split of old odd-start spreads, the template strip and grouped gallery.

1. COVER SECTION (screens 1A–1E)
- Add a "Cover" section at the start of the Issue tab: front and back cover side by side, like a closed magazine laid open.
- The template tiles in the HTML are drawings. Render the real registered layouts with PageView (the HTML's "Classic" is C01). Show the top 6, filled with the user's photo and words, then an "All covers" tile.
- Tap the cover ("Tap to edit"): it opens full width with every line outlined (1C). Tap a line to edit it, tap the photo to swap it. Camera roll comes first in Change photo.
- Cover line editor rule: text only, no per-line colours or fonts (the chosen layout sets them and print must match). Show "N / max letters" while typing, where max is that slot's maxCharacters in the layout, and stop input at the max. Save the lines as issue.coverLines, which override the lines magazineCover derives today (keep today's derivation as the fallback).
- Every change saves as you make it (back arrow + "Saved"). The default back line is the issue name; the user can change it. If a close-up face sits under the masthead, use the photo's focal point and let the user drag the photo to move it.
- Front: photo (her own or a preset) + one registered front cover layout (role 'cover'), + cover lines. The ISSUE11 masthead always stays fully visible.
- Back: photo or plain color + one registered back cover layout (role 'back-cover') + one short line. The ISSUE11 wordmark stays on the back, small.
- Save coverLayoutId, backCoverLayoutId, coverLines and the back photo/color/line on the issue. magazineCover (lib/editor/cover.ts) uses the chosen front layout; keep L02/L01 as the default so existing issues don't change.
- Check and tell me: onboarding's coverStyle (red/noir) is ignored by magazineCover today. Does a red or noir cover print as a photo cover? Don't change onboarding.

2. SEE ALL PAGES (screens 2A–2G)
- Add "See all pages" in the Issue tab. Use a FlatList with fixed row heights. Spreads are stacked like an opened magazine: cover, [Inside cover | 1], [2|3] … [38|39], [40 | Inside back cover], back. All blank pages stay visible.
- The next empty page shows as a dashed "p.N · New page". One pinned "Make p.N" button (N = the first empty page) opens the maker for that page.
- Both covers are tappable and open the Cover section.
- Tap a page → the existing Edit sheet, plus "Delete page".
- DELETE RULE (Megan): a deleted page becomes an empty page in the same place ("p.12 · Empty page", dashed). Nothing else moves and no page changes side. Today removePage shifts every later page by one, which swaps left and right pages: don't use that behaviour. Deleting half of a 2-page spread empties both halves, and the confirm says "Delete p.4 and p.5?". Undo (5 s, the existing toast) puts the page(s) back in the same place. The next empty page, the "Make p.N" button and the "N / 40 pages" count all count empty pages as empty. Making a page into an empty slot fills that slot (right side/left side by its number, spreads only on even starts with an empty partner). Print and Order stay locked until all 40 pages are filled. Make sure the PDF/print code never receives an empty slot (it gets the 40 filled pages in order).
- Tests: deleting p.12 keeps p.13 on the right and p.13 keeps its number; Undo restores p.12; deleting p.4 of a p.4–5 spread empties both; "Make p.N" targets the first empty page; the 40-page check counts only filled pages.
- "Read" (top right) opens one spread per screen with vertical paging (swipe up, like TikTok) and an Edit button under each spread. The existing Reader keeps working and now ends on the back cover.
- Every tap target is at least 44 pt. Haptics on apply, delete and undo only.

3. PRINT MUST KEEP WORKING
- The print file today is the front cover + 40 pages, and the back cover prints plain grey with the wordmark (api-server/src/print/documents.ts). Tell me exactly what you'd change so the designed back cover prints too, and WAIT for my OK before changing anything in api-server/src/print/. The front cover must print the chosen front layout and cover lines (app-side magazineCover / pdfDocument), so check that path and tell me.
- Don't touch components/Paywall.tsx purchase logic, lib/membership.tsx, lib/membershipAccess.ts or onboarding (components/launch/, LaunchOnboarding.tsx).

4. PROVE IT
- Run typecheck and all tests; give the counts.
- Screenshots to testing_screenshot/2026-12-10-cover-pages/ (web, ?memberPreview=1): Cover section (1A), cover edit (1C) with the letter counter, See all pages (2A) with an empty page after a delete, p.1 and p.40 spreads. List anything that differs from the HTML.
- Write the changed files, the coverStyle answer and the print proposal to artifacts/issue11/docs/2026-12-10-cover-pages.md.

Save everything. Don't publish.
