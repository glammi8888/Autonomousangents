# UX review: magazine building (Dev Lead, Dec 10, 2026)

Read-only. No Replit update sent. Replit idle at check time (no running tasks; #33 and #34 waiting for Megan's merge).
Skills: ui-ux-pro-max, expo-native-ui, react-native-best-practices, graphify (graphs/app/GRAPH_REPORT.md has no app-screen nodes, so files were read directly in Replit).
Scope (Megan, Dec 10): "I definitely want to focus on the magazine building part of the app... Because I think that is what needs the most work UI/UX wise."
Feel references (Megan, Dec 10), patterns only, ISSUE11 look stays: "Pick a page like a TikTok template, edit it like an Instagram Story, flip through your issue like a real magazine."

Files read (artifacts/issue11/ unless noted): app/(tabs)/issue.tsx, app/maker.tsx, app/reader.tsx, components/LayoutGallerySheet.tsx, components/MakerSpread.tsx, components/PageView.tsx, lib/layouts/index.ts, lib/layouts/types.ts, lib/editor/planner.ts, lib/editor/cover.ts, lib/pdfDocument.ts, app.json, artifacts/api-server/src/print/documents.ts, attached_assets/app-screens-html/.../03_Issue/ (8 HTML screens). Narrow greps via ask_question: coverPhoto, removePage, "Added to your issue".

## The flow today, tap by tap (first-time member)

1. **Issue tab** (issue.tsx). A hero photo with the title, "0 / 40", then "Read my issue" (greyed out), "New page", "Who's this Issue for?", journal ideas, and a dashed box that says "Page one is waiting." That's clear.
2. **New page, step 1** (maker.tsx, `step==='input'`). "What goes on this page?" with 3 tabs. The default tab is **Your saves**, and a new user has none: the grid is empty and says "Heart images in Explore to see them here, or switch to Upload." **This is the first place she gets lost**, because the hint sends her out of the flow.
3. **Next** shows "Laying out page..." for at least 1 s. The Editor picks a layout (planner.ts `planPage`).
4. **Step 3, preview.** Her page shows inside an open spread next to the facing page. **The facing side is wrong**: see fix 1. Below it are 7 controls: Keep page · Layout gallery (N) · Next (i/N) · Page colour · Add/Swap photos · Edit words · Flip. Two buttons say "Next" across the two steps, and they do different things.
5. **Layout gallery** (LayoutGallerySheet.tsx). It has 3 tabs (Covers / 2 pages / Single page) and 8 occasion chips. Every layout that fits her photo count is listed, and it can be dozens or more. Each tile is a live PageView with her photos, in a plain ScrollView (not virtualized). That's too many choices and it lags when it opens. **Covers is a tab here, so a front cover with the ISSUE11 masthead can be saved as p.17.**
6. **Keep page.** She gets the toast "Added to your issue · p.N" with Undo (store.tsx:407, matches 05_Added_to_your_Issue.html), then goes back to the Issue tab.
7. **Seeing the issue.** There's a horizontal strip of 62 px thumbnails, and spreads are paired p.1–2, 3–4. Tapping a page opens the Reader, not the editor. There is no view of the whole magazine.
8. **Editing later.** Reader → Edit → sheet (Pick a layout / Swap a photo / Edit my words) → maker. **She can't delete or reorder a page**: `removePage` exists in store.tsx:446 but no screen calls it.
9. **Cover.** The front cover is always layout L02 (or L01 with no photo), hard-coded in lib/editor/cover.ts. The cover photo can only be set in onboarding (launch/Build.tsx) or it falls back to her first page photo. None of the 25 registered front covers can be chosen as the cover, and the back cover prints plain grey (documents.ts).
10. **40/40.** The print screen (issue.tsx `count >= MAX_PAGES`) has consent, the $29.99 order, PDF and Read. That flow is fine.

## (a) Top 5 fixes, ranked by impact on a first-time user building her magazine

### 1. Spreads are paired one page off from the printed book (BLOCKER for print)
- **Screens:** maker preview, Layout gallery, Issue strip, Reader. **Files:** lib/editor/planner.ts `canStartSpread` (`n % 2 === 1`) and the right-side filter in `shortlistLayouts`, app/maker.tsx `canSpreadAtN` and `side={index % 2 ? 'right' : 'left'}`, app/(tabs)/issue.tsx strip pairing, app/reader.tsx `spreads` (pairs index 0+1, 2+3), LayoutGallerySheet.tsx empty-state copy.
- **What's wrong:** the app treats p.1–2, 3–4 … as facing pages. Print sends the 40 inside pages as a separate interior PDF (documents.ts, loop `i = 1..40`). Lulu prints page 1 of the interior file on the **right**, with the inside cover facing it, and odd pages on the right ([Lulu help](https://help.api.lulu.com/en/support/solutions/articles/64000254618-which-side-of-the-printed-spread-is-the-first-page-of-the-book-)). So every "2-page spread" she builds prints back to back on one sheet, and photos marked `crossesGutter` get cut in half. On screen it looks right; in print it is wrong. That means paid orders, refunds, and trust.
- **Exact fix:**
  - Facing pairs are 2–3, 4–5 … 38–39.
  - p.1 stands alone on the right (an inside-cover blank on its left). p.40 stands alone on the left.
  - A spread may start only on an even n with n ≤ 38. The left half is the even page.
  - Maker side: even n = left, odd n = right.
  - Reader slides: [cover], [blank | p.1], [2|3] … [38|39], [p.40 | blank], [back cover].
  - Issue strip uses the same pairing.
  - Add a test: "the left half of every saved spread is an even page".
  - Pages already saved as p.1–2 style spreads (test data only, pre-launch): count them and propose a fix (split into singles, or shift). Nothing is re-laid-out silently.

### 2. Covers sit in the wrong place: a cover can become an inside page, but the real cover can't be chosen
- **Screens:** Layout gallery (Covers tab), Issue hero, Reader slide 0, print. **Files:** app/maker.tsx `coverChoices` → LayoutGallerySheet `covers` tab, lib/editor/cover.ts (`layoutById(content.photos.length ? 'L02' : 'L01')`), documents.ts (grey back cover).
- **What's wrong:**
  - A user can pick a front or back cover, with the masthead, as an inside page.
  - The 25 front and 18 back cover layouts are never used as the actual cover.
  - The cover photo can't be changed after onboarding.
  - Also to check: `coverStyle` ('red' / 'noir', chosen in onboarding) is passed into print but `magazineCover` ignores it, so a red or noir cover from onboarding may print as a photo cover. Megan or Replit should confirm with one test issue.
- **Exact fix:**
  - Remove the Covers tab from the inside-page gallery (don't pass `coverChoices`; keep the 2 tabs).
  - Build the Cover section from the prompt below, using the registered `role: 'cover'` and `role: 'back-cover'` layouts.
  - Store `coverLayoutId`, `backCoverLayoutId` and the back photo, colour and line on the issue.
  - `magazineCover` uses the chosen layout and keeps L02/L01 as the default.

### 3. Too many layouts at once, and the gallery lags
- **Screens:** maker step 3, Layout gallery. **Files:** app/maker.tsx (buttons `Layout gallery (${choices.length})` and `Next (i/N)`), LayoutGallerySheet.tsx (ScrollView + `shown.map` rendering every PageView/MakerSpread with her photos).
- **What's wrong:** 467 layouts are filtered only by "fits". There are no groups, no "best for you", and "Next (1/86)" cycles through them blind. Every tile renders live with her full-size photos in one non-virtualized pass, which is a likely cause of the lag Megan reported.
- **Exact fix (CapCut "Use template" pattern):**
  - Under the preview, add a horizontal strip of the **top 6** from `shortlistLayouts` (already ranked). Each tile shows her photos and words. Tapping a tile swaps the page in place.
  - Rename "Next (i/N)" to **"Try another"**.
  - "See all layouts" opens the gallery **grouped by `family`** (Opener, Photo + words, Big type, Quote, Grid, Breather, Journal, Gift, Closing): 6 per group, with "More" for the rest.
  - Make the gallery a `FlatList` with `numColumns={2}`, `initialNumToRender={6}`, `windowSize={5}`, `removeClippedSubviews`, and memoized tiles.
  - Tiles load photos with expo-image `recyclingKey` and a small thumbnail size, not the full photo.

### 4. No view of the whole magazine, and no way to remove a page
- **Screens:** Issue tab, Reader. **Files:** app/(tabs)/issue.tsx (62 px strip; tap goes to `/reader`), app/reader.tsx (Edit sheet), lib/store.tsx:446 `removePage` (no caller).
- **What's wrong:** she can't see her issue as a magazine while building it. Pages are tiny and in a single row. Tapping a page opens reading, not editing. A page she regrets stays forever and uses up one of her 40.
- **Exact fix (Apple Photos books pattern):**
  - Add **"See all pages"** under the strip.
  - It opens a vertical list of spreads like an open magazine: cover, [ | 1], [2|3] … [40 | ], back.
  - The next empty slot shows a dashed "p.N · New page" and opens the maker.
  - Tap a page → the Edit sheet (Change layout · Swap photo · Edit words · Page colour · **Delete page**).
  - Delete asks for confirmation first, then shows the same toast with Undo. Deleting one half of a spread deletes both halves and says so.
  - Reorder: not in v1, because moving a page shifts every left/right side.

### 5. Step 1 dead end and a crowded step 3
- **Screens:** maker step 1 and step 3. **File:** app/maker.tsx.
- **What's wrong:**
  - For a new user the default tab is an empty "Your saves" that points her to Explore.
  - Step 3 stacks 7 equal-weight outline buttons.
  - One user-facing string breaks the copy rules (em dash): `` `This layout holds ${totalPhotoSlots} photos (${photos.length} of ${totalPhotoSlots} added) — add ${missingPhotos} more to fill every frame.` ``
- **Exact fix:**
  - If she has no saves (`library.length === 0`), open on **Upload**. In the "Your saves" empty state, add an "Upload from your camera roll" button that calls `upload()`.
  - Replace the em dash with a period: "This layout holds 3 photos (1 of 3 added). Add 2 more to fill every frame."
  - Step 3 order: **Keep page** (primary) → the template strip (fix 3) → one row of 4 small chips: Photos · Words · Colour · Flip.
  - Instagram Stories pattern, later and only with Megan's OK: tap the words on the page to edit them, and drag or pinch a photo to set its `focal` point (already in the data model) instead of using menus.
  - The chip row and direct editing change her design (04_New_page_see_it_in_print_pick_a_layout.html), so they wait for Megan's OK. The empty-state and em dash fixes are bug fixes.

## Ideal flow: logic, not screens (8 steps)

"Pick a page like a TikTok template, edit it like an Instagram Story, flip through your issue like a real magazine."

| # | What you see | What you can do | Where it goes | Behaviour underneath |
|---|---|---|---|---|
| 1 | Issue tab: your front cover, "16 / 40", and "Next: p.17 · right page, faces p.16" | New page · See all pages · Cover | Maker · All pages · Cover | The next page's side (left or right) comes from the print rule (fix 1) |
| 2 | "What goes on this page?" Your photos (saves, or camera roll if you have none) plus a words field | Pick up to N photos, write or paste words | Step 3 | Words are never cut. Nothing is invented |
| 3 | Your page already laid out, inside the open spread next to its real facing page | Keep · tap a template in the strip of 6 (filled with your photos and words) | Toast · in-place swap | The Editor ranks layouts (`shortlistLayouts`). 1 s minimum "Laying out" |
| 4 | "See all layouts", grouped by family, every tile filled with your content | Pick one. On an even page ≤ 38: "Make it a 2-page spread" | Back to step 3 | Covers are never offered here. Spreads only on even pages |
| 5 | Your page | Tap words to edit, drag or pinch the photo, chips: Colour · Flip | Same screen | Edits are saved to the page (`focal`, `accent`, `mirror`) |
| 6 | "Added to your issue · p.17 · Undo" | Undo within the toast | Issue tab, strip scrolled to p.17 | Existing toast (store.tsx:407) |
| 7 | All pages: cover, [ \| 1], [2\|3] … [40 \| ], back, like a book. Swipe or scroll | Tap a page → Edit sheet (layout, photo, words, colour, delete). Tap the cover → Cover | Maker (edit) · Cover | The same pairing as print, so what you see is what prints |
| 8 | Cover: front and back side by side, like a closed magazine laid open. At 40/40, the print screen shows that same pair | Front: photo, cover template (25), cover lines. Back: photo or colour, one line (18 templates) | Print at 40/40 | The cover choice feeds `magazineCover` and the print wrap |

Later (separate approval): the Editor puts one optional card on step 3 or step 7, for example "A breather page would rest the eye here" or "Try this cover", with Accept and Ignore. It never acts on its own (AI invisible until useful).

## (b) Covers and spreads: what exists vs what the prompt needs

| Need | Exists today | Gap |
|---|---|---|
| Front cover templates | 25 registered (`role: 'cover'`) in lib/layouts/index.ts | Not selectable as the cover. Only shown in the inside-page gallery (wrong place) |
| Back cover templates | 18 registered (`role: 'back-cover'`) | Never used. Print draws plain grey (documents.ts) |
| Cover in the app | Reader slide 0 renders `magazineCover` (L02/L01) with a blank left half | No Cover section. No cover photo change after onboarding. No back cover anywhere in the app |
| Spread rendering | `MakerSpread` + `PageView`. 179 spreads via `spreadPartner`. Maker preview and gallery already show spreads | Pairing is one page off from print (fix 1) |
| Spread view while building | Issue strip pairs `spreadGroup` pages. Reader swipes spreads | No "all pages" overview. Strip pairs by spreadGroup only, and the Reader pairs 0+1 |
| Print | 41-page PDF (cover + 40), Lulu interior + wrap | A designed back cover needs a print change (the 42nd page or a back render in the wrap). Megan's OK first |

**Source check (Dec 9 rule):** attached_assets/app-screens-html/.../03_Issue/ has 8 screens (Your Issue, Reader, New page x2, Added, Edit a page, Print at 40, Name your issue). There is **no HTML design source for the Cover section or the all-pages spread view**.
- Fix 1 (pairing) and the removal of the Covers tab are bug fixes and can go without a design.
- The Cover section and the all-pages view need a Claude Design HTML export from Megan (or her OK to reuse 02_Reader.html and 06_Edit_a_page.html as the pattern) before the prompt is sent.

The prompt file was edited to match: drafts/replit/2026-12-10-cover-and-spreads-PROMPT.md.

## (c) App Store risks

- **No new blocker found.** app.json is fine: privacy manifest present, one photo-library string, `ITSAppUsesNonExemptEncryption: false`, no background modes, and the camera permission is off.
- **Review reachability (known):** print appears only at 40/40, so the review notes need the order-flow video or screenshots. Print uses Stripe web checkout, never in-app purchase (3.1.3(e), physical goods): OK.
- **4.2 (web-like, minimum functionality):** low risk. The app uses a native pageSheet modal, haptics, swipe paging and on-device PDF. It would feel more native with pinch-to-zoom on a page in the Reader and SF Symbols instead of Feather icons. Optional.
- **Trust (not an Apple rule, but it costs refunds):** fix 1. The spreads must print the way the app shows them.
- **Copy:** the em dash in the maker string (fix 5).

## Suggestions

| What | Why | Effort |
|---|---|---|
| **Fix 1 + remove the Covers tab as one small bug-fix message now** | Stops wrong prints before the first real order. No design needed | S |
| Template strip + grouped, virtualized gallery (fix 3) | Biggest felt improvement, and it removes the lag | M |
| All-pages magazine view with Delete (fix 4) | Gives her the "real magazine" picture Megan asked for | M (needs a design source) |
| Prefetch the next spread's photos in the Reader (`Image.prefetch`) | Removes the gap between text and image when turning pages | S |

**Recommended:** send fix 1 + the Covers-tab removal + the fix 5 bug parts (empty-state default, em dash) as one bug-fix round now. They are fidelity and print-correctness fixes, not design changes. Then the Cover + spreads feature, once Megan has the two design sources.
