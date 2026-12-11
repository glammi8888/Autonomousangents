# UI/UX pass: 9 screens not yet redesigned (Dev Lead, Dec 11, 2026)

Why: Megan, Dec 11: "and also the UI UX". Ships in the first update right after launch. **Drafts only: nothing sent to Replit, app not edited.**
Board: `drafts/replit/skills-preview/uiux-pass.html` (self-contained) · `drafts/replit/skills-preview/BOARD-uiux-pass.png` (2x, 3192 x 18364).
Skills: vibe-to-pro-ui, ui-ux-pro-max, expo-native-ui (HIG), graphify (graphs/app maps only the starter repo, so the Replit app was read live). Visual QA: design/VISUAL-QA.md (desktop 1596 px and phone 390 px checked, no horizontal scroll, no console errors).

**"Before" = real renders**, not rebuilt: Replit dev preview (URL from `ask_question`, read-only), Playwright 390 x 844, `?memberPreview=1&sampleIssue=1`, Dec 11 ~02:20 UTC. Limits: the Paywall's plans can't load in a browser (RevenueCat), so only its header, error state and footer were reviewed; the Reader didn't turn pages under a simulated swipe, so only the cover view was shot; the web dev overlay ("button cannot contain a nested button") was hidden for the shots and is logged as J6.
**"After"** = HTML mockups built from the same renders and the app's own image assets (assets/images/reference, assets/launch).
De-duplicated against: `2026-12-10-pro-ui-audit.md` (P1 to P7), Grok triage (hearts 44 pt, grey #8A8A8A, tab bar labels), `2026-12-10-cover-pages-check.md` (C2 is that check's open item (d), repeated only because it is still visible).

Tags: **visual** (just do it) · **copy (needs OK)** · **behavior (needs OK)**. Rank: H High · M Medium · P Polish.
Totals: **44 fixes**: 35 visual · 4 copy (needs OK) · 5 behavior (needs OK) (incl. 1 check).

## Journal (6)
1. H · visual · The hero photo (`journal-cover.jpg`) is another magazine's cover with its name and body text readable. Swap for an own still life (e.g. `assets/launch/ccbac76…jpg`, the room with papers).
2. H · visual · The wall sits on cream `#FBFAF7`; use paper `#F3F3F1`.
3. M · visual · Uneven card heights leave a hole on the right. Newest entry full width (the one black card), then 2 even columns.
4. M · visual · "Make this a page": 13 pt text link → 44 pt outline pill with "+", same words.
5. M · visual · The 11 mark covers the last card. Bottom inset under the wall = 11 mark + 16 pt.
6. P · behavior (needs OK) · Card (button) contains the "Make this a page" button: nested buttons (web warning; VoiceOver reads them as one). Make them two sibling targets. Likely side effect of P3 (card got `accessibilityRole="button"`).

## Explore (5)
1. M · visual · Chips ALL CAPS ("01 LOVE") → sentence case, number in grey ("01 Love"). Same words.
2. P · visual · Chip row cut at the right edge: add a fade into the paper.
3. M · visual · Dashed "Upload your own" box reads as a placeholder → solid paper tile with a photo icon, first tile (Instagram camera roll pattern).
4. H · visual · Catalogue images break Megan's rules: `explore-01` has a white Polaroid-style frame; `explore-03` and `explore-05` are other magazines' pages with readable body text. Crop or swap these 3. (`explore-03` is also the You tab hero; its text sits off-screen there.)
5. M · visual · The 11 mark's halo sits on a heart. Same bottom inset as Journal 5.

## Reader (6)
1. H · visual · Beige top band `#DEDCD5` + cream page area `#FBFAF7` (old look) → paper `#F3F3F1`, hairline, ink type.
2. H · visual · Cover shown in a half-empty frame with a big empty band below. A page shown alone (front/back cover) is centred at full size; spreads fill the width. Print order unchanged.
3. H · behavior (needs OK) · Swipe is the only way to turn. Add left/right-third tap zones + ‹ › buttons by the slider; swipe stays.
4. M · copy (needs OK) · Slider says "p.1" on the cover → "Cover" (and "Back cover" at the end).
5. M · behavior (needs OK) · Hide the 11 mark while reading.
6. P · visual · Soft page shadow; thin centre fold on spreads.

## Page maker, step 1 (6)
1. H · visual · Photo header 300 pt on a picking step → 204 pt; a third row of photos shows. Same title and words.
2. M · visual · Header photo `closeup-beauty.jpg` has a pink block of tiny readable text top-left. Crop to the face.
3. M · visual · "Upload from your camera roll" button repeats the Upload tab → Camera roll as the first grid tile. Same action.
4. M · visual · Thin white select rings vanish on light photos → ring with soft shadow; picked = ink frame + order number.
5. P · visual · Disabled Next is mid-grey `#A2A2A0` with white text → the standard disabled Pill (ink at 35%).
6. P · visual · 3-part progress bar under "Step 1 of 3".

## Focus (5)
1. H · visual · No visible back (the wordmark is the back button; P5 only labelled it) → ‹ chevron before the wordmark, 44 pt.
2. M · visual · Buttons float mid-screen over 200 pt of empty paper → photo runs down, action at the bottom on ink, in thumb reach.
3. M · visual · Stronger top gradient so "Imagine it. Act on it. Evolve into it." reads on the busy fabric. Same words, same sizes.
4. M · visual · "I did it" and "Not yet" equal → full-width "I did it", "Not yet" as a 44 pt text button below.
5. P · behavior (needs OK) · Tab bar shows "Home" on this full-screen moment → hide it here, like "You did it!".

## You / Settings (6)
1. P · visual · Remove the "YOU" label (repeats the tab name).
2. H · visual, Megan's call · Membership is plain text while "Tell us what you need." is the black standout. For non-members: "Become a member" becomes the one black card (same words), feedback becomes a normal row; members see no card.
3. M · visual · Black → arrows on every row → light grey › chevrons (iPhone settings).
4. M · copy (needs OK) · Group 13 rows under 3 small grey headers: "Your issue", "Membership and the Editor", "Help and privacy" (3 new header phrases).
5. M · visual · "Delete all my data": red text, last in its group. Look only; the flow is untouched (account deletion is a protected area).
6. P · behavior (check) · "Clear sample" (dev tool) must never show in the App Store build. Verify the guard in code.

## Paywall, look only (4)
Plans, prices, purchase logic and legal text: not reviewed, not touched, no proposal.
1. H · visual · Cover 128 pt wide → the hero, ~170 x 226 pt, straight, soft shadow (no tilt, no frame).
2. M · visual · "Close": grey on pink → ink semibold, 44 pt tap area.
3. P · visual · "Plans didn't load" in a bordered white box → calm centred message above Retry. Same words.
4. M · visual · Restore purchases / Terms (EULA) / Privacy ~20 pt tall → 44 pt tap areas, more space. Same words.

## See all pages (3) (approved v2 layout stays)
1. M · visual · Spread halves are separate tiles with a gap → one shared shadow + soft centre fold.
2. P · copy (needs OK) · "Front cover · Edit" 13 pt link → outline pill "Edit cover", 44 pt.
3. M · visual · Sample pages: empty white photo boxes and vertical words cut off ("Slo…", "Bui…"). Check the layout's vertical type fits at thumbnail size (shrink to fit) and give sample pages a sample photo.

## Cover (3) (approved v2 layout stays)
1. H · copy (needs OK) · Tile names show an internal code ("Front C06_Minimal …") and truncate ("Paper masthead co…") → Classic · Paper masthead · Minimal.
2. M · visual · No tile marks the cover in use → ink ring + tick; if it isn't in the first 6, it goes first. (Open from the Dec 10 cover check, item (d).)
3. M · visual · Tiles 111 pt → 146 pt (2½ visible), using the empty band above Done.

## Top 3
1. Reader fills the screen in the new look (R1 + R2 + R3): the magazine is the hero exactly where it's read.
2. Journal wall (J1 to J5): own photo, paper, even layout, real buttons.
3. You tab: membership as the one standout (Y2) + grouped iPhone settings (Y3, Y4).

## Questions for Megan
1. You tab: "Become a member" as the one black card for non-members, feedback as a row? **Recommend yes**: one standout per page, and it should be the one that pays for the magazine.
2. Reader: tap the left/right side to turn, and hide the 11 mark while reading? **Recommend yes to both**: most intuitive (Apple Books, Stories), and the AI stays invisible until useful.

## Next step (after Megan's OK)
Apply the approved fixes to a v2 HTML copy, re-render a v1 | v2 board, then ONE Replit message pointing at the v2 file in attached_assets/ (reuse `Pill`, `AppIcon`, `Sheet`; Paywall purchase logic, membership files, onboarding untouched; typecheck + tests; "Save everything. Don't publish."). Not before the App Store submission is through.
