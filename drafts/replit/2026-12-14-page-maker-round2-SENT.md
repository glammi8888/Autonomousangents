ISSUE11: page maker round 2 of max 3, plus 4 corrections to the Dec 14 fix round. One message. Do the items in order.

Rules for the whole message:
- Fixes and owner-approved behaviour only. No new packages. No em dashes. "You", never "she/her". 44 pt tap targets, VoiceOver labels and states, Reduce Motion for every animation.
- No new copy. If an item seems to need a new line of text, do NOT ship it: list the line in the results doc under "Copy needed" and leave that part undone.
- Keep every feature from the Dec 14 motion + rewards work: fix, never remove. Explore stays on the full-screen feed. The You in 12 months AI request in app/future-issue.tsx `handleAssemble` stays exactly as it is.
- Do not touch: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json. package.json changes only in item C4.
- Design sources, already in attached_assets/ (same files as round 1, follow them 1:1): `ISSUE11_page_maker_v2_1797208805872.html`, `uiux-pass_1797208803091.html`, `app-screens-html/ISSUE11_app_screens_final_html/01_Home/Home_v2_full_scroll.html`, `ISSUE11_cover_and_pages_v2_1796872648583.html`.
- Tests must run the real function, not a copy of it inside the test and not "the word exists in the file". When a file can't be imported by node:test because of React Native imports, move the logic into a pure function in lib/ that the screen or hook calls, and test that function. The fix round tests for F3, F6 and P1 re-implemented the logic inside the test: don't repeat that.
- First, before changing any code: create `artifacts/issue11/docs/2026-12-14-page-maker-round2.md` with the current git HEAD on its first line. After each item add one line: item · done / partly / not done · files · tests. Don't start an item you can't finish.

==================================================
PART A · Corrections to the Dec 14 fix round
==================================================

**C1 · Launch and saved data (lib/store.tsx `loadStorage`, `deleteAllData`, lib/backup.ts)**
a. One lockout is left: `throw new Error('Invalid saved pace')`. A bad `settings.actionPace` or `settings.pendingPace` must not stop the app from opening. Use the default pace from `initial.settings` for a bad `actionPace`, drop a bad `pendingPace`, and put the original values, untouched, in the quarantine entry (add a `settings` field to it). The error screen stays only for a blob that can't be parsed or has no `issue`.
b. The quarantine write is fire-and-forget (`void appendQuarantinedRecords(...).catch(() => {})`), and the next save writes the blob without the bad records. If the quarantine write fails, they are gone. Await the write before the first save can happen. If it fails, keep the bad records in the saved blob under `quarantinePending` and try again on the next load. Nothing is ever lost.
c. "Delete all my data" removes only `issue11:v1`. It must also remove `issue11:v1:quarantine` and the page backup key from R9.
Tests: a blob with `actionPace: 'hourly'` opens with the default pace and the bad value is in quarantine; a failing quarantine write keeps the bad records in the blob; after `deleteAllData` both extra keys are gone.

**C2 · The You in 12 months reminder cancels itself (lib/notify.ts `applySchedule`, lib/store.tsx)**
Today: `applySchedule` schedules the reminder and calls `onFutureScheduled`. That writes `lastFutureIssueReminderAt`, which re-runs the store effect. `applySchedule` runs again, starts with `cancelAllScheduledNotificationsAsync()`, and now `shouldScheduleFutureIssueReminder` is false. So the reminder is cancelled about a second after it is set, and any later launch cancels it too. It never arrives.
Fix: also save the date it is due (`futureIssueReminderDueAt`). On every `applySchedule`, while that date is in the future, the switch is on and the card is not dismissed, schedule the same notification again for the same date (this is not a new reminder: no callback, no new timestamp). The 30-day rule and "once per absence" stay as they are.
Put the decision in a pure function in lib/futureIssue.ts that lib/notify.ts calls. Test that function: 10 launches on 10 days, each starting with a cancel-all, end with exactly 1 reminder delivered in total, on the first due date; turning the switch off or dismissing the card leaves 0 pending.

**C3 · Paste one diff (no code change)**
The fix round listed `lib/layouts/engine.ts` with 50 changed lines since a50ab4c. Paste `git diff a50ab4c..HEAD -- artifacts/issue11/lib/layouts/engine.ts` in the results doc, and say in one line whether `layoutTextFits` or `allocateText` now accept anything they rejected at a50ab4c.

**C4 · Expo versions must match before any build (package.json, lockfile)**
`npx expo install --check` reported 3 mismatches: expo 58.1.2 (expected ~58.1.3), expo-router 58.0.35 (expected ~58.1.0), expo-file-system 58.0.17 (expected ~58.0.18). Run `npx expo install --fix` for exactly these three. Nothing else in package.json may change: `react-native-purchases` stays 11.1.1, no package added or removed. Do this item LAST, after every other item passes. Then typecheck and the full test run again. If anything fails after the bump, revert the bump and report it. Paste the package.json diff.

P1 (lib/membership.tsx, components/Paywall.tsx): no change. Both files are frozen again.

==================================================
PART B · Page maker round 2
==================================================

**R1 · Templates: bring back good spreads, rerun health**
41 of the owner's 71 launch layouts (L01–L20, Y01–Y51) are hidden, most of them by one rule.
a. `isSpreadBalanced()` (lib/editor/planner.ts) and scripts/template-health.cjs: a spread fits when every photo frame is filled, all words fit (round 1 text rules, unchanged), and each half has at least one filled element (a photo OR words). A full-photo left half with words on the right is valid. Drop the "photo AND text on each half" rule. `canKeepCurrent` in app/maker.tsx follows the same rule.
b. Test every spread half as a single page on its own (its own photo count, the 3 sample texts). Hide a half as a single only if it fails as a single.
c. Regenerate `HIDDEN_TEMPLATE_IDS` and the coverage table. In the results doc, list all 71 launch layouts: visible before → visible after, and for each one still hidden the failing case (cut text / split sentence / empty frame / empty half). Give the two totals.
d. `LEGACY_LAYOUTS` and the `migratePages` fallback must point to visible templates with the same photo count (today: hidden Y18-L and Y39-R).
e. `lib/rewards.ts` `SURPRISE_LAYOUT_POOL`: a surprise layout is used only if `contentFits` passes for the real words and photo. Otherwise fall back to `planPage`.

**R2 · Home (app/(tabs)/index.tsx, components/ui.tsx)**
a. The Home logo uses the constant: `<Wordmark size={HOME_MASTHEAD_HEIGHT} />` (118 pt tall, about 155 × 118 at 390 pt width, whole logo visible, ink on paper, as in `Home_v2_full_scroll.html`). Today it is `size={40}`. Place the "Issue NN · …" label as drawn there.
b. `TAB_SCROLL_BOTTOM_PAD` is 158. It must be the 11's real footprint + 16: Pulse11 halo (54 + 18) + Editor `bottom` 4 + 16 = 92. Derive it from those constants and fix the comment.
c. Tests: the Home Wordmark's `size` prop is `HOME_MASTHEAD_HEIGHT`; the pad equals the derived value.

**R3 · Issue grid in book order (app/(tabs)/issue.tsx)**
Build the grid from the same book order as app/pages.tsx `BOOK_ROWS` and the PDF, not from `buildContactSheet`. Rows of 4 cells = 2 pairs: [cover | p.1] [p.2 | p.3], then [p.4 | p.5] [p.6 | p.7] … The two halves of a pair share one shadow and a centre fold (reuse the Reader's fold gradient). The same shared shadow and fold on the All pages screen. Empty slots use the existing blank cell, the next slot uses the existing "New page" cell. Skipped-week blanks stay on the Your weeks screen only. Keep the "Contact sheet · Showing up N weeks" label and every block above the grid as it is.
Test (pure function): for every pair (2k, 2k+1) both cells are in the same row; cell 0 is the cover.

**R4 · Watch the Editor work: the page is built step by step (app/maker.tsx, lib/editor/watchEditor.ts, components/PageView.tsx, components/DirectorRevealOverlay.tsx)**
Today the whole page fades in as one block, then nothing moves until the 11 stamps. On top of that, `DirectorRevealOverlay` plays labels ("Selecting photo", "Adjusting crop", "Fitting headline", "Flowing text", "Setting folio", "Finishing layout") that match nothing happening on the page.
a. Remove the "Laying out page…" spinner step (`step === 'planning'`). While composing, show the blank page on the dark stage. No artificial delay.
b. Animate the REAL `PageView` nodes by role, with Reanimated shared values passed into PageView (transform + opacity only, UI thread, no setState per frame): photos drop and settle (scale 0.95 → 1, translateY, opacity), headline reveals left to right (a mask over the laid-out text, so nothing reflows), intro and body blocks fade + rise in reading order, page colour layer `washOpacity` 0 → 1 (it exists and is bound to nothing today), page number and furniture, then the 11 stamp. No gap longer than 400 ms between steps.
c. Keep `DirectorRevealOverlay` and its existing labels and durations (4.3 s the first time, 1.6 s after). Drive it from the SAME timeline as b (one clock, one source of step times): a label is on screen only while its step is really playing. "Selecting photo" and "Adjusting crop" with the photo step, "Fitting headline" with the headline, "Flowing text" with the body, "Setting folio" with the page number, "Finishing layout" with the stamp. A page with no photo shows no photo label; a page with no words shows no text label. No scrim that hides the page being built.
d. Print-proof marks (round 1 item 3b g, not built): corner crop marks, a slim colour bar and the slug "PROOF · ISSUE11 · NO. 01" (issue number from the issue) around the page at 60% ink. They appear with step 1 and fade out the moment the 11 stamps. Never in the kept page, the PDF or print. Not shown with Reduce Motion.
e. Keep, Another look, Tweak and the chips: while the reveal plays they are hidden AND not pressable; they appear together when it ends. Today Keep is pressable but invisible until 4.05 s. Tap anywhere on the stage still skips.
f. Haptics, exactly: 1 Light per play (first photo frame, or first step when there is no photo). Pressing Another look or a chip fires no extra tap of its own (today 2 taps: `tap()` in the handler, then `onFirstPhoto`). The Medium stamp fires once per play, never again on a skip after the stamp, and never when Keep ends the reveal. 1 Success per Keep. None on Tweak.
g. Reduce Motion: one 500 ms fade, no translate or scale, no labels, no proof marks.
h. Tests on the real timeline function: step start times have no gap > 400 ms; each label's window equals its step's window; mock expo-haptics and count calls for play, skip before stamp, skip after stamp, Another look, chip, Keep.

**R5 · Quick chips, no unapproved copy (lib/editor/watchEditor.ts, app/maker.tsx)**
Remove "This is the best fit for your photos and words." and "No other layout fits this page yet." When a chip has no other fitting layout, show it disabled (`accessibilityState.disabled`). The only note is the approved line for Bolder: "That's the boldest version for these photos". Test each of the 6 chips: it changes the result or it is disabled, and no empty frame or split sentence either way.

**R6 · Page maker step 1 (app/maker.tsx)**
a. "New page · Step 1 of 2" with a 2-part progress bar (today "Step 1 of 3", 3 parts).
b. Remove the "Upload" tab. Tabs are 'Your saves' and 'Words'. The Camera roll tile stays the first tile in Your saves and still calls `upload()`.

**R7 · Reader and All pages sheets**
If these 4 subtitle lines were added in round 1, remove them: "Try a fresh layout from your Editor.", "From your saves or your camera roll.", "Your words, exactly as you wrote them.", "Pick from layouts that fit this page." If they existed before round 1, keep them and say so with the commit.

**R8 · Content overflow: continue onto a second page automatically (owner-approved Dec 14)**
When `planPage` finds no single page and no spread for the content, the Editor plans 2 consecutive pages instead of stopping.
- A spread when the page starts on an even page 2 to 38 and the next slot is empty; otherwise 2 single pages, the second in the next empty slot.
- Words split ONLY between sentences. Never inside a sentence. Joined back together, the two pages' words equal the original, character for character.
- Photos are shared across both pages. Each page has its exact photo count. No empty frame, no dropped photo.
- Preview shows both pages with the existing "Pages N–N+1" label. Watch the Editor plays on both. One Keep saves both (`addSpread` or 2 `addPage`), linked to the same action or journal entry as today.
- Only when even 2 pages can't hold it, or only 1 slot is left: show the existing words ("Your words need more room" and its existing second line) inline on Step 1, not in `Alert.alert`.
Test on the real planner: 4 photos × medium, 6 × medium, 2 × long, 3 × long and 0 × long (1,200 characters) each give kept pages with all words and all photos; no split falls inside a sentence.

**R9 · Old pages: reformat, keep everything, keep a recoverable backup (owner-approved Dec 14; the backup is a HARD requirement)**
Pages saved before round 1 can fail `layoutTextFits` or sit on a hidden layout, and then Download PDF throws `PdfPageError` (lib/pdfDocument.ts `issueDocument`).
a. Backup FIRST. Before any saved page is re-laid out, write its original record, untouched (the exact object as loaded: words, photos, layout ids, focal, stickers, dates, ids), to storage key `issue11:v1:page-backups` through `safeSetItem`: `{ backedUpAt, issueNumber, pageIndex, page }`. Then read the key back and confirm the record is there. Only then re-lay out that page. If the write or the read-back fails, leave the page exactly as it is.
b. One backup per page id. The first original wins: never overwritten by a later load, never deleted (only "Delete all my data" removes the key, see C1c).
c. Re-layout: `planPage` with the same words, photos, source and slot. A spread stays a spread when one fits; otherwise the R8 rules. Never change words, photos, ids, dates, stickers on single pages, or the links to actions and journal entries. If nothing fits, leave the page untouched (the existing print check still catches it). Current issue only: archived (printed) issues are never re-laid out.
d. Recovery: add a store function `restorePageFromBackup(pageId)` that puts the original record back exactly. No new screen, no new button, no new copy in this round.
e. Tests, all required: (1) the backup deep-equals the original record and is written before the page changes; (2) a failing backup write leaves the page byte for byte unchanged; (3) a second load does not overwrite the backup; (4) after migration every page of a fixture with old pages (include L05 + "Page N of 40." and one hidden spread pair) passes `issueDocument` without a throw, with words and photos identical; (5) `restorePageFromBackup` returns the page to its original record (deep-equal); (6) every `planPage` result for 0 to 6 photos × short / medium / long prints through `issueDocument` without a throw.

**R10 · Sticker drag (components/StickerOverlay.tsx only; small; skip and say so if it doesn't fit this round)**
Today: `PanResponder` with a `setState` on every move, which re-renders the whole page maker each frame. Move the drag to Gesture Handler v3 (hook form, `usePanGesture`) with Reanimated shared values. Call `onChange` once, on release. Same look, same clamp (`clampSticker`), same saved x / y / scale / rotation, same PDF output.

**Finish**
Typecheck 0. ALL app tests pass (the hard paywall "byte-identical to git HEAD" test included): paste the count and every failure. Paste `npx expo install --check` and `npx expo-doctor` (expected: no mismatch, 20/20). Paste `git diff <HEAD on line 1 of the results doc>..HEAD --stat` for: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json, package.json. Expected: only package.json (C4). Paste the diff of every existing test whose assertions changed.

Save everything. Don't publish.
