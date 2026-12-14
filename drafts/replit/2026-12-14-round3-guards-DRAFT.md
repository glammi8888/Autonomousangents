DRAFT, NOT SENT (Dev Lead, Dec 14, 2026). To be merged into page maker round 3 of max 3, together with Megan's TestFlight feedback. Source: drafts/replit/2026-12-14-round2-check.md (S1 to S3).

---

ISSUE11: 3 small safety guards from the round 2 code check. Fixes only. No new copy, no new packages, no em dashes.

Do not touch: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json, package.json.

**S1 · The re-layout of old pages must never stop the app from opening (lib/store.tsx `loadStorage`, lib/editor/pageBackups.ts)**
Today `relayoutBrokenCurrentIssuePages` runs inside `loadStorage`'s try. Its planner calls (`contentFits`, `planPage`, `planPageOrContinuation`, `isSpreadBalanced`) are not guarded. If one of them throws on one old page, the user sees "Your saved issue could not be opened" and Retry does the same.
a. In pageBackups.ts, wrap the work for each page (and each spread pair) in try/catch. On a throw, push that page (or both halves) exactly as loaded and go on to the next page.
b. In `loadStorage`, wrap the `relayoutBrokenCurrentIssuePages` call in its own try/catch. On a throw, use `currentMigrated` unchanged.
c. Treat a page whose `photos` is not an array or whose `words` is not a string as "leave untouched": no re-layout, no backup write.
Tests on the real function: a fixture where page 3 has `photos: undefined` and page 5 has `words: undefined` loads with all pages returned, pages 3 and 5 deep-equal to the input, and the other pages handled as before; a planner stub that throws leaves every page deep-equal to the input.

**S2 · Keep saves both continuation pages or neither (app/maker.tsx `keep`, lib/store.tsx)**
Today: `addPage` for page 1, then `addPage` for page 2. If the second returns null, page 1 stays saved, nothing is shown, and a second Keep saves page 1 again.
a. Add one store function that inserts both pages in a single `setData` and returns both or null (same slots as today: page 1 in the target slot, page 2 in the next empty slot). If either can't be placed, nothing is saved and the preview stays open.
b. One "Added to your issue · p.N" toast for the pair. Its Undo removes both pages and clears the action or journal link.
Test on the real function: with 1 free slot nothing is saved; with 2 free slots both are saved and one undo removes both.

**S3 · A quarantine write never replaces earlier entries (lib/backup.ts `flushQuarantineEntries`)**
Today: if reading `issue11:v1:quarantine` throws, or its content can't be parsed, the function starts from an empty list and overwrites the key. Change: if the read throws, throw (the entries then stay in `quarantinePending` and are retried on the next load). If the content exists but can't be parsed, keep it: write the new entries under `issue11:v1:quarantine:2` and add that key to `clearAllStoreKeys`.
Test: a failing read leaves the key untouched and returns the entries in `quarantinePending`.

**Finish**
Typecheck 0. All app tests pass: paste the count and every failure. Paste `npx expo install --check` and `npx expo-doctor`. Paste `git diff --stat` for the "do not touch" list (expected: empty). Add the results to `artifacts/issue11/docs/` in a new dated file, with the starting git HEAD on its first line.

Save everything. Don't publish.
