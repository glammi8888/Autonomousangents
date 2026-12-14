# Page maker round 2 + corrections: narrow code check (Dev Lead, Dec 14, 2026)

Sent text: drafts/replit/2026-12-14-page-maker-round2-SENT.md. Replit results: artifacts/issue11/docs/2026-12-14-page-maker-round2.md (says C1 to C4 and R1 to R10 all done).
Method: read-only, 13 files read with read_app_file, only the ones named in the task plus lib/safeStorage.ts (needed for the timeout question). No message to Replit. Skills: replit-app-store-builds, react-native-best-practices.
Landed: yes. App timeUpdated 2026-12-14T09:10Z (after the send). Telltales: `planPageOrContinuation` (lib/editor/planner.ts), `PAGE_BACKUPS_KEY` (lib/backup.ts), `planFutureIssueReminder` (lib/futureIssue.ts).
All paths under artifacts/issue11/. Line numbers are counted from the file text: about right.
Not provable from here: I can't run tests, git, typecheck or expo-doctor. Counts and diffs are what Replit pasted.

**Verdict: OK TO BUILD for TestFlight.** No blocker found for a test build. **Not OK to submit to the App Store yet:** 1 launch guard is missing (S1 below). It is a 5-line fix. I recommend sending it together with Megan's TestFlight feedback as round 3 (the last page maker round), not as its own message now. Draft: drafts/replit/2026-12-14-round3-guards-DRAFT.md (not sent).

If the first open on TestFlight shows "Your saved issue could not be opened", don't delete the app: send a screenshot. That would be S1.

## 1. Launch path

| Point | Status | Evidence |
|---|---|---|
| C1a bad pace no longer throws | **done** | lib/store.tsx l.119 to 193: the `Invalid saved pace` throw is gone. lib/backup.ts `sanitizeSavedPaceSettings`: a bad `actionPace` becomes the default, a bad `pendingPace` is dropped, both original values go to the quarantine entry's `settings`. The error screen stays only for unparseable JSON or a missing `issue` / `pages` / `journal` / `actions` list. |
| C1b quarantine write awaited | **done** | lib/backup.ts `processQuarantineOnLoad`: `await flushQuarantineEntries(...)` inside try/catch, before `setData` and so before the first save. On failure the entries stay in `quarantinePending` on the blob (store.tsx l.143, l.164) and are flushed first on the next load. |
| C1c delete clears all 3 keys | **done** | lib/backup.ts `clearAllStoreKeys`: `issue11:v1`, `issue11:v1:quarantine`, `issue11:v1:page-backups`. Called from store.tsx `deleteAllData` l.374. |
| R9 failed backup write leaves the page unchanged | **done** | lib/editor/pageBackups.ts `backupPagesBeforeRelayout` is all inside try/catch and returns false; every caller then pushes the original page. |
| R9 backup read back before any change | **done** | Same function: after the write it reads the key again and checks every page id; only then does the caller change the page. |
| R9 first original never overwritten | **done** | `if (!map[page.id])` before writing. A corrupt backup key makes the read throw, so nothing is re-laid out and nothing is overwritten. |
| R9 current issue only | **done** | store.tsx l.157: only `safeP.issue.pages` goes through `relayoutBrokenCurrentIssuePages`. Archived issues get `migratePages` only (l.168), as before. |
| R9 doesn't re-run on fine pages | **done by reading** | Each launch only checks each filled page (`contentFits`, no storage call). It writes only for a page that fails the check and has a fitting layout. The check uses the same hidden-layout sets and fit rules as `planPage`, so a re-laid page passes next time. Pages nothing fits are re-tried every launch (compute only, no write). |
| R9 a failing storage call can't block opening | **done** | Backup read and write failures are caught (see above). |
| R9 anything else that can throw at start | **NOT guarded (S1)** | store.tsx l.157: the re-layout runs inside `loadStorage`'s one big try. The planner calls in pageBackups.ts (`contentFits`, `planPage`, `planPageOrContinuation`) have no try/catch. If the layout engine throws on one old page (for example a page saved without a `photos` list or `words`), the catch at l.189 shows "Your saved issue could not be opened" and Retry runs the same code. Before R9 such a page loaded. This is the same kind of lockout C1 just removed. |
| Timeouts | **none, same as before** | lib/safeStorage.ts has no timeout. A hung AsyncStorage read of `issue11:v1` would already hang the launch before this round. R9 adds storage calls only when a page really needs a new layout. Not new, not a blocker. |

Two smaller notes:
- The backup holds the page as it is after `migratePages` and the name / issue fields are added (store.tsx l.153 to 156), not the raw stored object. Words, photos, ids, dates, stickers and layout ids are the same; it is the record the app would have shown. Fine.
- lib/backup.ts `flushQuarantineEntries`: if reading the existing quarantine fails but the write then works, earlier quarantine entries are replaced by the new ones. Very unlikely (read fails, write succeeds, same second). In the draft as S3.

## 2. R8 overflow

| Point | Status | Evidence |
|---|---|---|
| Words kept character for character | **done by reading, 1 dependency** | lib/editor/planner.ts `planPageOrContinuation`: page 1 = `sentences.slice(0, i).join('')`, page 2 = the rest, or all words on one page. No trim, no edit. It relies on `splitSentences` (lib/layouts/engine.ts, not in scope) returning pieces that join back to the original; the engine diff Replit pasted uses it that way (`rest.slice(firstSentence.length)`). |
| Never split inside a sentence | **done** | Split points are sentence indexes only. |
| No photo dropped, exact count | **done** | `photos.slice(0, k)` + `photos.slice(k)`; each page goes through `planPage` → `contentFits`, which requires photo count = frame count. |
| Keep saves both or neither | **partly (S2)** | app/maker.tsx `keep` l.235 to 255: checks 2 free slots, saves page 1, then page 2. If the second `addPage` returns null, it returns with page 1 saved, no message, and a second Keep would save page 1 again. In practice page 2 can only fail if a slot vanishes between the two calls, so this is a missing safety net, not a live bug. |
| Only one Undo | **note** | Each `addPage` shows its own "Added to your issue" toast; the second replaces the first, so Undo removes page 2 only. |
| Page numbers in the label | **note** | The preview says "Pages N–N+1". Page 2 is saved in the next empty slot (as the brief said), which is N+1 unless that slot is already filled. |
| Inline message, no Alert | **done** | maker.tsx l.490 to 495, `testID="maker-overflow-inline"`; `Alert.alert` is gone from this path. |

**New copy from R8: none.** The inline lines are the same two lines the old Alert showed (quoted in drafts/replit/2026-12-12-page-maker-check.md l.37):
- "Your words need more room"
- "Nothing has been cut. Keep these words here and use fewer photos, or put some of them on another page."

Nothing for Megan to approve here. She may still want to re-read line 2 now that the Editor continues on a second page by itself: "put some of them on another page" is what the app now does for her in most cases.

## 3. C2 reminder

**Done.** lib/futureIssue.ts `planFutureIssueReminder` + lib/notify.ts `applySchedule`:
- First time: `schedule_new` for tomorrow at the reminder time, and the callback saves `lastFutureIssueReminderAt`, `futureIssueReminderAbsenceKey`, `futureIssueReminderDueAt` (store.tsx l.230 to 245).
- Every later run, including after a relaunch (the 3 values are in saved settings): cancel-all, then `reschedule` for the same due date, no callback, no new timestamp. So it survives.
- After the due date: `none`. Same absence: `none`. A new absence: only if 30 days have passed since `lastFutureIssueReminderAt`. Switch off or card dismissed: `none`, so 0 pending.
- Only one pending at any time (cancel-all first, runs are serialized).
Not checked on a device: that iOS really delivers it. Megan can't easily test a 7-day absence on TestFlight; the human dev can by editing `lastOpenedAt`.

## 4. Paywall files

**Unchanged in content from the approved P1 state.** Every row of the P1 table in drafts/replit/2026-12-14-fix-round-check.md is still true:
- lib/membership.tsx: `plansLoading` state, set true before `getOfferings()`, false right after `setPackages`, false when the store isn't available and in both catches; eligibility in its own try/catch with no `setError`; `offerings.all.default`; `transact` (buy / restore) as before; `plansLoading` in the returned object.
- components/Paywall.tsx: `notReady = !m.loading && !m.plansLoading && ordered.length === 0`; placeholders on `(m.loading || m.plansLoading) && ordered.length === 0`; same strings, same 3 footer links.
I can't run a byte diff. Replit's protected-paths diff says 0 files, and I found no line outside the P1 diff.

## 5. C4 package.json

**Done, as far as the file shows.** expo `~58.1.3`, expo-router `~58.1.0`, expo-file-system `~58.0.18`, react-native-purchases `11.1.1`, react-native `0.88.2`. The other versions match Replit's pasted diff context. Not visible from here: the lockfile, and the real output of `npx expo install --check` and `npx expo-doctor` (Replit says 0 mismatches, 20/20).

What the replit-app-store-builds skill says a minor expo-router bump can break:
- **Rule 4: Launch builds from the published checkpoint.** Republish first, then Publish to App Store. Otherwise the build still has the old versions and the old mismatch.
- **Rule 5: versions must match exactly** (build 3 crashed at launch on a mismatch). The check is Replit's paste, not mine. expo-router is native navigation code, paired with react-native-screens `~4.31.0`; `buildReactNativeFromSource` must still be on in app.json (protected file, Replit says untouched).
- **Rule 6: the preview never shows native bugs.** A crash at launch or on a screen change would only show on TestFlight. First things to open: all 4 tabs, the page maker, the Reader, a sheet, swipe back, the paywall open and close twice, a tap on a notification, and the return from print checkout (`issue11://print`).
- **Rule 4 again: no over-the-air updates.** Anything missed costs a new build.

## 6. Quick look

- R2: **done.** app/(tabs)/index.tsx `<Wordmark size={HOME_MASTHEAD_HEIGHT} />` with `HOME_MASTHEAD_HEIGHT = 118`; components/ui.tsx `TAB_SCROLL_BOTTOM_PAD` = 54 + 18 + 4 + 16 = 92, derived from 4 constants.
- R3: **done.** app/(tabs)/issue.tsx builds the grid from `buildBookGridRows(issue.pages, nextN, MAX_PAGES)`; pairs share one shadow and a fold gradient.
- R6: **done.** app/maker.tsx "New page · Step 1 of 2", 2-part bar, tabs are 'Your saves' and 'Words', Camera roll tile first and calls `upload()`.
- R4, R5, R7, R10: not read. Megan judges them on TestFlight.

## Should fix before the App Store build (one message, drafted, not sent)

- **S1 · Guard the re-layout at launch.** A throw in the layout engine on one old page must leave that page as it is and let the app open. Never the error screen.
- **S2 · Keep is all or nothing for 2 pages.** If page 2 can't be saved, take page 1 back out and stay on the preview. One "Added to your issue" toast whose Undo removes both.
- **S3 · Quarantine never replaces earlier entries.** If the existing quarantine can't be read, don't write; keep the entries in `quarantinePending`.

## What stays unverified (for the human dev)

1. Test count (291 / 291), typecheck, `expo install --check`, expo-doctor 20/20, the lockfile and the protected-files diff: Replit's paste only.
2. `splitSentences` keeps every character (lib/layouts/engine.ts not read).
3. Speed: the planner runs on the JS thread. A long text that fits nowhere tries every sentence split × photo split × all layouts, on Next in the page maker and at launch for an old spread nothing fits. Time it on a real phone with 1,200 characters + 6 photos.
4. First launch over real old data: R9 changes old pages the first time this build opens. Backups exist, but there is no button to bring one back (`restorePageFromBackup` is a function only).
5. R4, R5, R7, R10 and the native behaviour of expo-router 58.1.
6. That iOS delivers the You in 12 months reminder once.

## What Megan must do

1. Republish, then Publish to App Store (Select existing → ISSUE11), "Launch to testers".
2. Open the build over her existing TestFlight data (don't delete the app first): this is the only real test of R9 on old pages.
3. Test the paywall as listed in the fix round check (slow Wi-Fi, airplane mode, buy Yearly, reinstall + Restore).

## Suggestions

- **Send S1 to S3 with her TestFlight feedback as round 3 (recommended).** What: one message after she has seen R4, R5, R7, R10. Why: round 3 is the last page maker round, and a separate message now would spend it on 3 small guards. Effort: small.
- A "Bring back the original page" row in You. What: a button for the backup R9 already keeps. Why: today only a developer can undo a re-layout she doesn't like. Effort: small, needs one line of copy and Megan's OK.
- Re-read line 2 of the overflow message. What: "…or put some of them on another page." Why: the Editor now does that by itself, so the line only shows when even 2 pages are not enough. Effort: one line, Megan's copy.
