# Page maker round 1: code check (Dev Lead, Dec 14, 2026)

Brief: drafts/replit/2026-12-12-PAGE-MAKER-UPDATE-PROMPT-SENT.md (round 1 of 3). Replit results: artifacts/issue11/docs/2026-12-12-page-maker.md (says every part done).
Read-only check: code read with read_app_file, no message sent to Replit. Skills: vibe-to-pro-ui, expo-animation, react-native-best-practices, app-store-review, graphify (graphs/app/GRAPH_REPORT.md).
Landed: yes. Telltales present: `HIDDEN_TEMPLATE_IDS` (lib/layouts/templateHealth.ts), `PAGE_CHOICES` + `WATCH_EDITOR_STEPS` (lib/editor/watchEditor.ts), `HOME_MASTHEAD_HEIGHT = 118` (app/(tabs)/index.tsx). App timeUpdated 2026-12-14T00:43Z.

**Verdict: PARTLY.** Parts 1, 2 and 5 are solid. But 3 things are broken or missing: the Home logo is still 40 pt, the Issue grid isn't in book order, and Watch the Editor is a whole-page fade followed by about 3 s with nothing moving. Round 1 also broke 2 tests that Replit called "pre-existing": the PDF safety test and the hard paywall test. And some photo + words combinations end in a dead end. **TestFlight: wait for round 2.**

## Results by part

| Part | Status | Evidence (all paths under artifacts/issue11/) |
|---|---|---|
| 1 Text fit | **done** | lib/layouts/engine.ts `allocateText`: captions only show `content.captions`, headline and intro take whole sentences, a headline that can't fit is "not a fit", `consumed.join('') === words`. lib/editor/planner.ts `exactExcerpt` returns undefined instead of cutting. Headline order (user, then Editor on a sentence boundary, then first sentence) is in `contentFor`. The p.3 case is tested (tests/text-fit-no-split.test.cjs). |
| 2a exact photo count | done | planner.ts `contentFits`: `content.photos.length !== slots.photos.length` returns false |
| 2b spreads fill both pages | **done but too strict (my brief's wording)** | `isSpreadBalanced` requires a photo AND text on each half. A classic spread (full photo left, words right) fails. That one rule hides most spreads. Megan's words were "Spreads only when your content fills both pages". |
| 2c template test + HIDDEN ids | done | scripts/template-health.cjs, lib/layouts/templateHealth.ts (330 ids), `shortlistLayouts` and Browse skip hidden ids |
| 2d coverage | done (report) | 7 zero cells, see "Coverage gaps" below |
| 2e L8/L7/L6 | done | components/PageView.tsx falls back to `'Y34'` (visible single). L7 and L6 are reported only. |
| 2f variety | done | last 2 pages, breather/opener and `ACTION_EXCLUDED_LAYOUT_IDS` are unchanged |
| 3 Page screen | **partly** | Done: Keep · Another look · Tweak, "Page 7" / "Pages 6–7", Keep disabled on an empty frame (`canKeepCurrent`), Tweak sheet with 3 rows, retired controls gone, All pages "Swap a photo" passes `mode: 'photo'`. Missing: the "Laying out page…" spinner step is still there (app/maker.tsx `step === 'planning'`, brief 3a said remove it). The no-AI path and PDF parity have no tests (tests/page-screen.test.cjs is regex on source only). Reader and All pages sheets add 4 subtitle lines that may be new copy ("Try a fresh layout from your Editor." etc.). |
| 3b Watch the Editor | **partly** | lib/editor/watchEditor.ts animates the whole page as one block: fade + scale + translate, 150 to 1000 ms. Only the 11 stamp moves after that (3700 ms). `washOpacity` is never bound in maker.tsx. Steps 2 to 5 (headline types in, words flow in, color wash, page number) are not built, so the page sits still for about 2.7 s while Keep stays disabled. That is an artificial wait, which 3a forbids. Print-proof marks (3b g): **missing**. Reduce Motion 0.5 s fade: done. Skip: done. Chrome hidden while playing: done. |
| 3b haptics | **mostly done** | Start = `tap()` Light at 150 ms, stamp = `firmTap()` Medium at 3700 ms, Keep = `success()` after save (components/ui.tsx: Light / Success). Bugs: (1) pressing Another look or a chip fires `tap()`, then the replay fires another Light tap 150 ms later, so you feel 2 taps. (2) Skipping after 3700 ms fires the stamp haptic a second time. No haptic count test (brief 3b asked for one). |
| 3c-bis chips | **partly** | 6 chips are on the phone only, no network (watchEditor.ts `applyQuickChip`). New copy that wasn't approved: "This is the best fit for your photos and words." and "No other layout fits this page yet." The approved line "That's the boldest version for these photos" isn't used. Chips are 40 pt tall + 4 pt hitSlop (OK). No guarantee tests per chip. |
| 3d indie feel | partly (report only) | 333 of about 400 templates are flagged, so the list tells us nothing. Most "shadow/gradient" flags look like photo scrims. The planner applies no indie rules. |
| 4 One way into a page | done (spot-checked) | "Add to my issue" on Win (app/win.tsx), "New page" in the Issue "+" cell, the All pages pinned button and the Reader empty state. journal.tsx and closeup.tsx not re-read. |
| 5 One "You did it!" | done | Home and Focus "I did it" go to `/win`. Focus done-without-page goes to `/win` (app/focus.tsx effect). Win "Not now" goes to `router.replace('/(tabs)')`. "Tap to change it" opens `/focus?change=1` with the current action pre-selected. |
| 6a Home logo ~118 pt | **missing** | index.tsx still has `<Wordmark size={40} />`. `HOME_MASTHEAD_HEIGHT` is only the container's `minHeight`. The test checks the constant exists, not that the logo uses it. |
| 6b quiet Home cards | done | "Your issue" block, "Open my issue" and both pills are gone. Write and Vision are tappable cards. |
| 6c no bottom gap | **wrong** | components/ui.tsx `TAB_SCROLL_BOTTOM_PAD = 158` (the comment assumes an 88 pt offset). The 11 actually sits at `bottom: 4` (`Editor containedAboveTabs`, halo 72 pt). The right value is 4 + 72 + 16 = **92**. The gap got bigger, not smaller. |
| 6d Issue grid in book order | **missing** | app/(tabs)/issue.tsx `numColumns={4}` over `buildContactSheet` (chronological, with blanks for skipped weeks). There is no cover cell, and p.4 sits at the end of row 1 with p.5 at the start of row 2, **so the 4–5 spread is split**. No shared shadow or fold. |
| 6e Reader | done | app/reader.tsx header shows `p.6–7` on spreads, single pages are centred, pages.tsx "Read" opens /reader |
| 6f Close-up heart | done (per test) | tests/home-and-grid.test.cjs |
| 7 UI/UX pass | **partly** | Done: J/E/R/F/P/C items read in maker, reader, focus, paywall and pages. Missing: **M3** (the "Upload" tab is still there next to the Camera roll tile) and **M6** (still "New page · Step 1 of 3" with a 3-part bar; Megan approved "Step 1 of 2"). **Y2 broke the hard paywall**: app/(tabs)/you.tsx adds a non-member "Become a member" card with new copy, "Unlock every page, your journal and print." That copy wasn't approved, and print is sold separately at $29.99. The hard paywall means non-members never reach You anyway, so the card is dead. My brief's Y2 predates the Dec 11 hard paywall. S1 is only partly done (1 px divider, no shared shadow). E4 was skipped correctly (the brief closed it). |
| Finish | partly | expo-doctor 19/20 (it was 20/20 on Dec 11) and no output pasted. No `git diff --stat` pasted. 245/252 tests pass. |

## The template coverage gaps (what happens with 4 photos + medium text)
- Path: app/maker.tsx `prepare()` → `planPage()` returns null (no visible template takes 4 photos and about 300 characters; on odd pages no spread can help). The user then gets a system Alert, "Your words need more room · Nothing has been cut. Keep these words here and use fewer photos, or put some of them on another page.", and lands back on Step 1.
- So: **no broken page, no dropped photo, no cut text, but it is a dead end.** The same happens for 2 or 3 photos with long text, 6 photos with medium text, and **0 photos with long text**. That last one covers a long journal entry or a Write page sent with "Add to my issue" (about 1,200 characters), the most common way in.
- Root causes: (1) the spread rule in 2b hides most spreads (my brief's wording); (2) spread halves are only tested as a pair, so a half that works fine as a single page is hidden too; (3) captions no longer take words, so multi-photo templates have little text room.
- **Smallest fix (recommended):** in round 2, (a) relax the spread rule to "each half has at least one filled element (photo or words), and no empty frame", (b) test spread halves as singles on their own, (c) regenerate the hidden ids and the coverage table. Then (d), only if Megan says yes (Q1): when nothing fits, the Editor **continues on the next page**: 2 pages (a spread when it starts on an even page), words split only between sentences, photos shared out, labelled "Pages 6–7", one Keep saves both. The "need more room" message stays only for content that still doesn't fit on 2 pages. It shows inline in the same words instead of a system Alert.

## Hidden templates vs Megan's curated set
Megan's launch set (Dec 5, "71 at launch") is L01–L20 + Y01–Y51. **45 of those 71 are now hidden:** 5 L (L05, L06, L07, L10, L20) and 40 Y. Only Y07, Y08, Y11, Y23, Y30, Y31, Y34, Y40, Y41, Y43 and Y44 are left. Most Y layouts are spreads, so the 2b rule hid them, not a real text failure. Also, `LEGACY_LAYOUTS` (photo → `Y18-L`, words → `Y39-R`) and the `migratePages` fallback still point at hidden ids. The round 2 fix above should bring most of them back. Round 2 must report before and after for these 71, with the reason for each one still hidden.

## The 7 failing tests: legacy or broken?
| Test | Replit says | Actual |
|---|---|---|
| tests/win-loop.test.cjs "I did it -> /action-done" | legacy | **legacy, fine**: Part 5 sends Home to /win. Update the assertion, don't delete it. |
| tests/cover-margin-win-loop.test.cjs Part B "/win … Not now → openNextAction" | legacy | **legacy, fine**: Part 5c now sends Not now Home |
| same file, Part B "action-done skipLift=1 → 'keep'" | legacy | **legacy, fine**: Part 5a retired lift and keep |
| tests/no-polaroid-win-flow.test.cjs "K02 must remain available for non-action pages" | legacy | **not a Polaroid regression.** K02 (Polaroid wall) is now hidden everywhere by template health, which is stricter. The action exclusion (`ACTION_EXCLUDED_LAYOUT_IDS`) and the full-bleed win photo are intact (app/win.tsx `StyleSheet.absoluteFill` + `contentFit="cover"`, no rotate). The rule "no Polaroid on I did it" holds. Update the assertion: never offered for action pages; for other pages, offered or hidden by health. |
| same file, "issueDocument applies printSafeMargin only to the front cover" | pre-existing | **broken by round 1.** lib/pdfDocument.ts `issueDocument` throws `PdfPageError` when `layoutTextFits` fails. The fixture puts "Page N of 40." on L05, which is now hidden. Under the new text rules, words have no slot there, so the PDF builder throws. That means **pages saved before round 1 can block Download PDF and Print** until each one gets Another look. See Q2. |
| tests/hard-paywall.test.cjs "LimitedPreview removed …" | pre-existing | **broken by round 1.** The test also checks that you.tsx has no "Become a member" or non-member branch. Round 1 (Y2) added one. |
| "serif italic TTFs" | pre-existing | **unproven.** Replit's own count was 225/225 green after the hard paywall on Dec 11. Round 2 must name the test and show it failing on the commit before round 1. |

## Protected files
I can't run git through the connector. Replit's claim of 0 diffs is not proven: the hard paywall test compares lib/membership.tsx to git HEAD, which always passes after a commit. Content checks I did:
- components/Paywall.tsx: `buy`, `restore` and the `!gate` handling are character for character the lines the Dec 11 hard paywall test pins. Restore, Terms (EULA) and Privacy are present. The look changes are P1 (170 × 226 cover), P2 and P3. **OK.**
- app.json: same config as Dec 11 (expo-build-properties, no widget, privacy manifest, the 2 photo usage strings, `ITSAppUsesNonExemptEncryption: false`). **OK.**
- package.json: `react-native-purchases` still 11.1.1, no new packages. **OK.**
- lib/membershipAccess.ts: one entitlement check, unchanged in meaning. **OK.**
- lib/membership.tsx, components/launch/, api-server/src/print/: not diffed. Round 2 must paste `git diff <commit before round 1>..HEAD --stat` for every do-not-touch path.

## Behaviors Megan asked for
| Ask | Status |
|---|---|
| Light tap at start | done (Light at the first frame), but a 2nd Light tap fires on Another look and chips |
| Firm tap at the 11 stamp | done (Medium), but it can fire twice on a late skip |
| Success on Keep | done (`success()` after save, also when editing) |
| Full bleed | done: 8 singles + 5 spreads pass (targets 3 + 2), and the planner scores full bleed +25 for 1 photo |
| Home logo ~118 pt | **missing** (40 pt) |
| No bottom gap | **wrong** (158 pt padding, should be 92) |
| Spreads never empty | done for new pages (Keep is disabled and the store guard exists per test), but the rule is too strict (see 2b) |

## App Store eyes (reviewer-visible)
- Unapproved paywall-adjacent copy in You ("Unlock every page, your journal and print.") implies print comes with membership. Print is $29.99 separately (3.1.2 accuracy). The fix removes the card.
- A system Alert dead end when photos + words don't fit (reviewers try 4 to 6 photos). The round 2 fix removes it.
- Paywall footer links (Restore, Terms (EULA), Privacy) have no accessibilityRole. They are 44 pt and fine to tap, but VoiceOver reads them as plain text. A small fix.

## What Megan must do
Nothing in Replit yet. Don't publish to TestFlight from this checkpoint: the next build should include round 2 (one build, not two).

## What I need from Megan (2 questions, recommended first)
1. **When photos + words don't fit on one page, should the Editor continue on the next page?** 2 pages (or a spread), words split only between sentences, one Keep saves both. **Yes (recommended):** it removes the dead end for long journal entries and 4 to 6 photos, with no new copy. If no, the "Your words need more room" message stays.
2. **Should pages made before this update be re-laid out automatically, with the same words and photos, so Download and Print never block?** **Yes (recommended):** only the layout changes, nothing is cut. This changes saved pages, so it needs your OK. If no, you tap Another look on each old page.

## Suggestions
- **Re-run the template health check with Megan's 71 first:** report the launch set separately, and never hide one of her 71 without listing the reason. Why: "hidden" quietly removed 45 of her picks. Effort: small (part of round 2). **Recommended**, because her curated set is the product's look.
- Make the indie check useful: ignore photo scrims when flagging "shadow/gradient", so the list names real problems. Effort: small.
- Replace the source-regex tests with behavior tests (mock expo-haptics and count calls, run `issueDocument` on every planner result). Why: 3 of the "done" items passed tests that couldn't fail. Effort: medium.

## Round 2 message (DRAFT, NOT SENT; round 2 of 3)
Source check: every screen in scope has its design source in attached_assets/ (`ISSUE11_page_maker_v2_1797208805872.html`, `uiux-pass_1797208803091.html`, `app-screens-html/ISSUE11_app_screens_final_html/01_Home/Home_v2_full_scroll.html`, `ISSUE11_cover_and_pages_v2_1796872648583.html`). Before sending: check Replit is idle, fill in Megan's answers to Q1 and Q2 (delete the item if she says no), then save as `-SENT.md` only after Replit acknowledges.

---
ISSUE11 page maker, round 2 of max 3: fixes from the owner's code check of round 1. The same design files and the same hard rules as round 1 apply (do-not-touch list, no new packages, no new copy, no em dashes, "you" not "she/her", 44 pt targets, VoiceOver labels, Reduce Motion). Do the items in order. After each item, add one line to `artifacts/issue11/docs/2026-12-12-page-maker.md` under "## Round 2": item · done/partly/not done · files · tests. Don't start an item you can't finish.

**R1 · Templates: bring back good spreads, rerun health**
a. `isSpreadBalanced()` (lib/editor/planner.ts) and scripts/template-health.cjs: a spread fits when every photo frame is filled, all words fit (Part 1 rules), and each half has at least one filled element (a photo OR words). A full-photo left half with words on the right is valid. Drop the "photo AND text on each half" rule.
b. Test every spread half as a single page on its own (its own photo count, the 3 sample texts). Hide a half as a single only if it fails as a single.
c. Regenerate `HIDDEN_TEMPLATE_IDS` and the coverage table. In the results file, list L01–L20 and Y01–Y51 (the owner's launch set): visible before → after, and for each one still hidden, the failing case (cut text / split sentence / empty frame / empty half).
d. `LEGACY_LAYOUTS` and the `migratePages` fallback must point to visible templates with the same photo count.

**R2 · Home**
a. The Home logo uses the constant: `<Wordmark size={HOME_MASTHEAD_HEIGHT} />` (about 155 × 118 pt at 390 pt width, whole logo visible, ink on paper, as in `Home_v2_full_scroll.html`). Place the "Issue NN · …" label as drawn there.
b. `TAB_SCROLL_BOTTOM_PAD` = the 11's real footprint + 16: Pulse11 halo (54 + 18) + Editor `bottom` 4 + 16 = 92. Derive it from those constants and fix the comment. The tab bar is not floating.
c. Test: the Home Wordmark's `size` is `HOME_MASTHEAD_HEIGHT`; the pad equals the derived value.

**R3 · Issue grid in book order (Part 6d, not done)**
`app/(tabs)/issue.tsx`: build the grid from the same book order as `app/pages.tsx` `BOOK_ROWS` and the PDF. Rows of 4 cells = 2 pairs: [cover | p.1] [p.2 | p.3], then [p.4 | p.5] [p.6 | p.7] … The two halves of a pair share one shadow and a centre fold (reuse the Reader's fold gradient). Empty slots use the existing blank cell, the next slot uses the existing "+ New page" cell. Skipped-week blanks stay on the Your weeks screen only. Keep the "Contact sheet · Showing up N weeks" label. Test: for every pair (2k, 2k+1), both cells are in the same row; cell 0 is the cover.

**R4 · Watch the Editor work: make every step visible (Part 3b)**
a. Remove the "Laying out page…" spinner step. While composing, show the blank page on the dark stage (no artificial delay).
b. Animate the REAL `PageView` nodes by role, using shared values passed into PageView (transform + opacity only, UI thread): photos drop and settle (0.95 → 1, translateY, opacity), headline reveal left to right (a mask over the laid-out text, so nothing reflows), intro and body blocks fade + rise in reading order, page color layer `washOpacity` 0 → 1, page number and furniture, then the 11 stamp. No gap longer than 400 ms between steps. Keep the total within 3 to 5 s.
c. Print-proof marks (3b g): corner crop marks, a slim color bar and the slug "PROOF · ISSUE11 · NO. 01" around the page at 60% ink. They appear with step 1 and fade out the moment the 11 stamps. Never in the kept page, PDF or print. Not shown with Reduce Motion.
d. Haptics: exactly 1 Light per play (the first photo frame). Pressing Another look or a chip fires no extra tap. The Medium stamp fires once per play, including a skip after the stamp (guard with a ref). 1 Success per Keep. None on Tweak.
e. Tests (behavior, not source regex): mock expo-haptics and count calls for play, skip-before-stamp, skip-after-stamp, Another look, chip, Keep. Assert the step start times have no gap > 400 ms. Reduce Motion = one 500 ms fade, no translate or scale.

**R5 · Quick chips, no new copy**
Remove "This is the best fit for your photos and words." and "No other layout fits this page yet." When a chip has no other fitting layout, show it as disabled (`accessibilityState.disabled`). The only note is the approved line for Bolder: "That's the boldest version for these photos". Test each chip: it changes the result, or it is disabled, and no empty frame or split sentence either way.

**R6 · Page maker step 1 (approved M3, M6, not done)**
M3: remove the "Upload" tab (Camera roll is already the first tile). M6: "New page · Step 1 of 2" with a 2-part progress bar.

**R7 · You tab: remove the non-member card**
Delete the `you-become-member-card` block in `app/(tabs)/you.tsx` and its copy. The hard paywall (Dec 11) means non-members never see You. `tests/hard-paywall.test.cjs` must pass unchanged.

**R8 · No dead end when content doesn't fit** (ONLY IF THE OWNER SAID YES TO Q1)
When `planPage` finds no single page (and no spread) for the content, plan 2 consecutive pages: a spread if it starts on an even page 2–38, else 2 singles. Split the words only between sentences, share the photos across both (each page exact photo count, no empty frame), label "Pages N–N+1", play Watch the Editor on both, one Keep saves both (`addSpread` or 2 `addPage`). Only when even 2 pages can't hold it, show the existing words "Your words need more room …" inline on Step 1 instead of a system Alert. Test: 4 photos × medium, 6 × medium, 2 × long, 3 × long, 0 × long each produce kept pages with all words and all photos.
(If the owner said no: keep the message, but show it inline with the same words instead of `Alert.alert`.)

**R9 · Old pages and the PDF** (ONLY IF THE OWNER SAID YES TO Q2)
On load, `migratePages` re-plans any saved page whose layout no longer passes `layoutTextFits` (or is hidden), using `planPage` with the same words, photos, source and position. Never edit words, photos, ids or dates. Action pages keep the Polaroid exclusion. Test: every page passes `issueDocument` after migration.
(In all cases: fix the `issueDocument` test fixture to use a visible words-only layout, and add a test that every `planPage` result for 0–6 photos × short/medium/long prints through `issueDocument` without a throw.)

**R10 · Tests: update, don't delete**
- tests/win-loop.test.cjs and tests/cover-margin-win-loop.test.cjs Part B: assert the round 1 flow (Home and Focus → /win, Win "Not now" → Home, no lift/keep steps).
- tests/no-polaroid-win-flow.test.cjs: keep every Polaroid guard. Change only the K02 line to "never offered for action pages; for other pages offered or listed in HIDDEN_TEMPLATE_IDS".
- "serif italic TTFs": name the test, and show it failing on the commit before round 1 (paste the output), or fix it.
- Reader and All pages sheets: if the 4 subtitle lines ("Try a fresh layout from your Editor.", "From your saves or your camera roll.", "Your words, exactly as you wrote them.", "Pick from layouts that fit this page.") were added in round 1, remove them. If they existed before, keep them and say so.
- Paywall footer: add `accessibilityRole="link"` and a label to Restore purchases, Terms (EULA) and Privacy. No visual, copy or logic change.
- All pages S1: the two halves of a spread share one shadow and a centre fold (same as R3).

**Finish**
Typecheck 0 for both packages. ALL app tests pass (paste the count and the full list of failures, if any). Paste `npx expo-doctor` (say which check fails, if any). Paste `git diff <commit before round 1>..HEAD --stat` for: components/Paywall.tsx purchase logic, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/src/print/, app.json, artifacts/api-server/src/routes/editor.ts, artifacts/api-server/src/lib/editorCards.ts, lib/editor/usePageExcerpts.ts, components/StoryShareSheet.tsx, lib/winLoop.ts. Expected: only Paywall look lines.

Save everything. Don't publish.
---
