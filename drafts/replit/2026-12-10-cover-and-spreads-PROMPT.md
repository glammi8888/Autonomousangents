# Cover (front + back) and side-by-side spreads: Replit prompt (Dec 10, 2026)

Megan, Dec 10: "I want a cover section (front and back)" and "the pages should look side by side so people understand the full picture of an opened magazine when they're building every page".
Status: drafted for Megan to paste. Send it only AFTER the current screen rebuild is finished and checked.
Updated Dec 10 by Dev Lead after the UX review (drafts/replit/2026-12-10-ux-review.md). The prompt now points at what already exists and fixes the spread pairing.

**Design source (Dec 10, Dev Lead):** `design/app-v1-screens/cover-and-pages-2026-12-10/ISSUE11_cover_and_pages.html` (Megan's Claude Design export: Cover 1A to 1D, See all pages 2A to 2E). Upload it to Replit as `attached_assets/ISSUE11_cover_and_pages.html` with the message. The source check passes for both screens once it is attached.
**Before sending:** see `drafts/replit/2026-12-10-cover-pages-design-review.md`. Megan answers #2 (delete leaves an empty page) and #7 (text-only cover lines), pastes the 3 notes into Claude Design, and re-exports to the same path. Then send this as ONE message. Parts 2a and 2b are bug fixes and can go on their own without the design.

Facts from the code (read-only, Dec 10):
- `lib/layouts/index.ts` already registers 25 front covers (`role: 'cover'`), 18 back covers (`role: 'back-cover'`), 179 two-page spreads (`spreadPartner`) and 69 singles.
- The app's cover is hard-coded to L02/L01 in `lib/editor/cover.ts`. The cover templates only show up in the inside-page Layout gallery ("Covers" tab), the wrong place.
- `MakerSpread` + `PageView` already draw spreads (maker preview, gallery, Reader).
- The spreads are paired p.1–2, 3–4. In print (Lulu interior PDF, documents.ts) p.1 is a RIGHT page, so facing pages are 2–3, 4–5 … 38–39. Today's spreads print back to back.
- The print PDF is 41 pages (front cover + 40). The back cover prints plain light grey (#F3F3F1) with the wordmark (documents.ts).

## Prompt (paste in Replit)

> **New feature: Cover section + side-by-side spreads.** Don't start if a task is in progress; finish it first. Reuse what exists: the registered layouts in `lib/layouts/index.ts`, `MakerSpread`, `PageView`, `magazineCover`. Don't build a new renderer.
>
> **1. Cover section (front and back)**
> - Add a "Cover" section at the start of the Issue tab, with the front and back cover side by side, like a closed magazine laid open. Follow `attached_assets/ISSUE11_cover_and_pages.html` (screens 1A to 1D) 1:1.
> - The template tiles in the HTML are drawings. Render the real registered layouts with `PageView` (the HTML's "Classic" is C01). Show the top 6, filled with the user's photo and words, then an "All covers" tile.
> - Tap-to-edit cover lines: save them as `issue.coverLines`, which overrides the lines `magazineCover` derives today. Respect each slot's `maxCharacters` and show the count while typing.
> - Front: the user picks a photo (her own or a preset) and one of the registered front cover layouts (`role: 'cover'` in lib/layouts/index.ts), and edits the cover lines. The ISSUE11 masthead always stays fully visible.
> - Back: the user picks a photo or a plain colour, plus one of the registered back cover layouts (`role: 'back-cover'`), and can add one short line. The ISSUE11 wordmark stays on the back, small.
> - Save `coverLayoutId`, `backCoverLayoutId` and the back photo/colour/line on the issue. `magazineCover` (lib/editor/cover.ts) uses the chosen front layout. Keep L02/L01 as the default so existing issues don't change.
> - Also check: onboarding's `coverStyle` (red/noir) is ignored by `magazineCover` today. Tell me if a red or noir cover prints as a photo cover.
> - Remove the "Covers" tab from the inside-page Layout gallery (LayoutGallerySheet / maker `coverChoices`). Covers are chosen only in the Cover section.
>
> **2. Inside pages as spreads (match the printed book)**
> - 2a. Fix the pairing everywhere (planner `canStartSpread` + `shortlistLayouts`, maker `canSpreadAtN` and `side`, Issue strip, Reader, gallery copy):
>   - p.1 alone on the right (inside cover blank on its left);
>   - then 2–3, 4–5 … 38–39;
>   - p.40 alone on the left.
>   - A 2-page spread can start only on an even page up to 38, and its left half is the even page. Add a test for this.
> - 2b. Count the pages already saved as spreads on the old pairing. Propose how to fix them (split to singles or shift) and wait for my OK. Never re-lay-out pages silently.
> - 2c. Add "See all pages" in the Issue tab, following `attached_assets/ISSUE11_cover_and_pages.html` (screens 2A to 2E) 1:1. Use a FlatList with fixed row heights:
>   - spreads stacked like an opened magazine (cover, [ | 1], [2|3] … [40 | ], back);
>   - the next empty page shows as a dashed "p.N · New page";
>   - tap a page → the existing Edit sheet, plus "Delete page" (confirm, then the existing Undo toast; deleting half of a spread deletes both halves and says so). `removePage` already exists in store.tsx, but today it shifts every later page by one. That swaps left and right pages, so do what the design shows (as approved by Megan) and tell me how Undo restores the page in place.
>   - both covers are tappable and open the Cover section.
>   - Every tap target is at least 44 pt. Use haptics on apply, delete and undo only.
> - The Reader uses the same pairing and ends on the back cover.
>
> **3. Print must keep working**
> - The print file today is the front cover + 40 pages, and the back cover is printed plain grey with the wordmark (documents.ts).
> - Tell me exactly what you'd change so the designed back cover prints too, and wait for my OK before changing anything in api-server/src/print/.
> - Do not touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts or the onboarding.
>
> **4. Prove it.** Screenshot the Cover section, the all-pages view and 3 spreads (incl. p.1 and p.40) next to my designs, and list anything that differs. Run typecheck and tests.
>
> Save everything. Don't publish.
