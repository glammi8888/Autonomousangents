# Maker fixes, round 1 of 3 (Dev Lead, Dec 10, 2026)

Approved by Megan, Dec 10 (word for word): "yes", and "Let's make it as intuitive as great as of an experience as possible, and similar to tiktok".
Source: drafts/replit/2026-12-10-ux-review.md, fixes 1, 2 (Covers tab only), 3 and 5. The Cover section and "See all pages" wait for designs.
Idle check before the send: ask_question said no task was running (#21, #6 and #15 wait on Megan; #33 and #34 wait for her merge).

## Message sent

Magazine maker fixes (one round). Reuse what exists; no new look. Keep every font, colour and spacing of the current maker and Layout gallery 1:1.

1. SPREAD PAIRING MUST MATCH THE PRINTED BOOK
In print, interior p.1 is a RIGHT-hand page (Lulu prints page 1 of the interior PDF on the right, facing the inside cover). Today the app pairs p.1–2, 3–4, so every 2-page spread prints back to back.
New rule everywhere:
- p.1 stands alone on the right (a blank inside-cover half on its left).
- Then 2–3, 4–5 … 38–39.
- p.40 stands alone on the left (blank half on its right).
- A 2-page spread may start only on an even page n with n <= 38, and its left half is that even page.
Apply it in:
- lib/editor/planner.ts: canStartSpread, and the right-half filter + score in shortlistLayouts.
- app/maker.tsx: canSpreadAtN, and side: even n = left, odd n = right; the facing page in the preview is the real facing page.
- app/(tabs)/issue.tsx: the thumbnail strip pairs pages the same way.
- app/reader.tsx: slides = [cover] [blank | p.1] [2|3] … [38|39] [p.40 | blank]; keep the cover slide as it is.
- components/LayoutGallerySheet.tsx: the empty-state copy ("2-page spreads start on p.N") must match the new rule.
Add tests:
- the left half of every planned/saved spread is an even page;
- no spread starts on p.1, p.39 or p.40;
- the Reader slide list for 40 pages is [cover], [_,1], [2,3] … [38,39], [40,_].

2. PAGES ALREADY SAVED ON THE OLD PAIRING: PROPOSE ONLY
Count how many saved pages (current issue + archive, in any local/test data you can see) are spreads that start on an odd page. Write the count and your proposed fix (for example: split into two singles, or shift) in your reply. Do NOT change, migrate or re-lay-out any saved page. Wait for my OK.

3. REMOVE THE COVERS TAB FROM THE INSIDE-PAGE GALLERY
In LayoutGallerySheet keep only "2 pages" and "Single page". In app/maker.tsx stop passing coverChoices. A cover layout (role 'cover' / 'back-cover' / family 'cover') must never be offered or saved as an inside page. Add a test for that.

4. MAKER STEP 1 AND STEP 3
- Step 1, new user: if the user has no saves, the "Your saves" grid must not be empty. Show the preset editorial images (VISION_IMAGES in lib/launchAssets.ts) in that grid so they can pick right away, with an "Upload from your camera roll" button at the top of the grid that calls the existing upload(). Keep the current hint text off when presets are shown. Users with saves see their saves first, as today.
- Step 3: one clear primary action, "Keep page" / "Keep 2-page spread" (filled pill, as today). Everything else is secondary and visually quieter: the template strip (item 5) directly under the preview, then one row of small outline chips: Photos · Words · Colour · Flip (same font and outline style as the current outline pills, just smaller). Page colour opens the existing swatch row when "Colour" is tapped. Rename "Next (i/N)" to "Try another".
- Copy fix (no em dashes in the app): replace
  `This layout holds X photos (Y of X added) — add Z more to fill every frame.`
  with
  `This layout holds X photos (Y of X added). Add Z more to fill every frame.`
  Search the maker, gallery, Issue tab and Reader for any other user-facing "—" and replace it with a period or comma.

5. "USE THIS TEMPLATE" FEEL (like picking a template on TikTok/CapCut, in ISSUE11's own style)
- Under the step 3 preview, add a horizontal strip of the 6 best-fit layouts from shortlistLayouts (already ranked). Each tile is already filled with the user's own photos and words (use the existing PageView / MakerSpread tile rendering). The current layout is marked with the existing check badge.
- One tap on a tile = use it: the preview swaps in place (same as selectLayout). No extra confirm.
- The last tile is "See all": it opens the existing Layout gallery, now grouped by layout family (LayoutFamily in lib/layouts/types.ts: opener, photo-text, big-type, quote, grid, breather, list, journal, gift, closing). Use a section header per family in the gallery's existing header style; inside each section, list layouts in shortlist order. Keep the 2 pages / Single page tabs and occasion chips.
- Kill the lag:
  - render the gallery with a virtualized list (SectionList or FlatList, 2 columns, initialNumToRender about 6, windowSize about 5, removeClippedSubviews);
  - memoize the tiles (React.memo keyed by layout id + content);
  - load the strip and gallery thumbnails lazily at thumbnail size with expo-image (recyclingKey, cachePolicy "memory-disk"), not the full-size photo;
  - opening the gallery with 1 photo must feel instant on a mid-range iPhone.

DON'T TOUCH: api-server/src/print/, components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, anything in onboarding (components/launch/, LaunchOnboarding.tsx). No Cover section and no "See all pages" view in this round.

PROVE IT:
- Run typecheck and all tests, and give the counts.
- Screenshots (web is fine, use ?memberPreview=1 for member screens) saved to testing_screenshot/2026-12-10-maker/:
  (a) step 3 with the template strip;
  (b) the grouped gallery;
  (c) the maker preview for p.1 (right side), p.2–3 as a spread, and p.40 (left side);
  (d) the Reader on slides p.1 and 2–3.
- In your reply, list each file you changed and the answer to item 2.

Save everything. Don't publish.
