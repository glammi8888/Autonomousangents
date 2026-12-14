ISSUE11 fix round after the Dec 14 motion + rewards work (checkpoint be7855c). Fixes only: no new features, no new packages, no new copy, no em dashes. Keep every feature from the Dec 14 work: fix, don't remove.

Do not touch: lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json. components/Paywall.tsx and lib/membership.tsx are also protected, with ONE exception: the change in part P1 below, approved by the owner. Anything else in those two files is still forbidden.

Do the items in order. For each, add one line to a new file `artifacts/issue11/docs/2026-12-14-fix-round.md`: item · done / partly / not done · files · tests. Create that file first, with the current git HEAD on its first line, before you change any code.

**F1 · Never lock the owner out at launch (lib/store.tsx `loadStorage`)**
One malformed action or journal record must not stop the app from opening. Load every valid record. Move each invalid record, untouched, into a separate storage key `issue11:v1:quarantine` (through `safeSetItem`). Never delete it. Keep the "We couldn't open your issue." screen only when the whole saved blob can't be parsed. Test: a store with 1 bad action and 1 bad journal entry among good ones opens with the good ones, and the bad ones are in quarantine.

**F2 · Backup recovery must not delete anything (lib/store.tsx `applyEditableBackup`)**
Merge, don't replace. Add actions, journal entries and future editions whose `id` isn't already on the phone. Never overwrite or remove an existing record. Leave the name and issue title as they are when they are already set. Rewards: union of owned packs, keep existing treats and claims. Test: recovering an older backup leaves every newer record in place and never lowers the completed action count.

**F3 · Make "at most once every 30 days" true (lib/notify.ts, lib/store.tsx)**
When the You in 12 months reminder is scheduled, save `lastFutureIssueReminderAt`. Schedule it at most once per absence and never within 30 days of the last one, however often the app is opened. Test: 10 launches on 10 days with the card not dismissed schedule exactly 1.

(There is no F4. The You in 12 months AI request in app/future-issue.tsx `handleAssemble` stays exactly as it is.)

**F5 · Remove placeholder text (app/(tabs)/you.tsx `onStyleWithPack`)**
Don't pass a `words` param. Open the page maker with the cover photo if there is one, otherwise empty.

**F6 · Make the launch reveal seamless (components/ColdLaunchReveal.tsx, app/_layout.tsx)**
Keep `ColdLaunchReveal` and keep it mounted. Keep its three passes, its timing and the 800 ms hard stop. Fix these four things only:
a. No black flash. Today the order is paper splash → full black cover → Home. The reveal's first frame must be identical to the last frame of the native splash: read the splash settings in app.json (read only, `backgroundColor` #F3F3F1 and the splash image if one is set) and start from exactly that. The shell colour is the paper colour (`C.paper`), never `C.ink`, for the whole reveal. Use the ink versions of the 11 mark and the wordmark so they read on paper. No full-screen dark frame at any point.
b. Reduce Motion is known before the first frame. Today `visible` starts true and the setting arrives later, so the cover flashes. Use `useReducedMotion()` from react-native-reanimated (already installed, synchronous) or read the setting at module load. With Reduce Motion on, the component renders nothing at all, from the first render. If the answer is not known when the component mounts, render nothing and skip the reveal for this launch.
c. Real cold start only. It may play only when the member's Home is the first screen the app shows after loading in this process. If `Gate` in app/_layout.tsx has shown onboarding, the first name screen, the paywall, the deleted screen or the storage error screen in this process, the reveal must not play (set the latch). So: never after a purchase or a restore, never after onboarding, never on resume from the background.
d. `SplashScreen.preventAutoHideAsync()` and the single `SplashScreen.hideAsync()` in `Gate` stay exactly as they are. Don't add, move or remove a splash call. Still `pointerEvents="none"`, opacity only, native driver.
Tests (behaviour, not "the word exists"): the shell background is `C.paper`; with Reduce Motion on, the first render returns null; paywall → purchase → Home does not render the reveal; a second mount in the same process does not render it; the two splash calls in app/_layout.tsx are unchanged. Update the existing test that expects the old behaviour.

**F7 · Punctuation only, 3 strings (no other wording change)**
- app/win.tsx: "We couldn't add this page right now. Your win is saved. Tap Add to my issue to try again."
- app/(tabs)/issue.tsx: "Layout updated. Tap Order my print again to recheck."
- lib/rewards.ts `STICKER_FOUNDER_NOTE`: "ISSUE11 is built by a tiny indie team. Tell us what sticker you want next. Your draft stays saved on this phone (nothing is sent automatically)."

**F8 · Stickers print as shown (lib/pdfDocument.ts, lib/issuePdf.ts, app/maker.tsx)**
a. In the PDF, draw the `11-mark-ink` and `11-mark-white` stickers with the same `eleven-mark.png` image the app uses (embed it like the logos), not the typed text "11".
b. When the chosen layout is a spread, save no stickers (the overlay is hidden there), so nothing invisible prints.
c. Test: for each of the 7 stickers, the PDF element uses the same artwork, centre, size ratio and rotation as `StickerOverlay`.

==================================================
**P1 · PROTECTED FILES · OWNER-APPROVED EXCEPTION (Dec 14) · lib/membership.tsx and components/Paywall.tsx**
==================================================
The do-not-touch rule is lifted for exactly these two files and exactly this change. Nothing else in them may change: no copy, no purchase or restore logic, no offering lookup (keep `offerings.all.default`), no entitlement logic, no styles, no layout, no timeout value, no cleanup of `paywallOpen` / `openPaywall` / `closePaywall`.

The bug: in `refresh`, `getOfferings()` is not awaited, so `loading` turns false as soon as customer info arrives. The paywall then shows "Plans didn't load" while the plans are still on their way.

lib/membership.tsx:
1. Add one state, `plansLoading`. It is true from the start of the `getOfferings()` call until that call settles (plans arrived, came back empty, failed, or timed out), then false. Set it false as soon as the offerings result is in, before the trial eligibility call. When the store is not `available`, it is false. Return it from the hook next to `loading`.
2. Keep `loading` exactly as it is today (it still means customer info arrived), so members get into the app the moment their membership is known.
3. Trial eligibility: if only `checkTrialOrIntroductoryPriceEligibility` fails or times out, do not set the "Plans didn't load" error. The plans stay on screen with no error, and eligibility stays unknown (lib/billingTerms.ts already handles unknown). The error is still set when the offerings call fails or returns no plans.

components/Paywall.tsx:
4. Show the existing grey placeholder rows while `m.loading || m.plansLoading`.
5. `notReady` (the "Plans didn't load" block and the Retry button) is true only when both `m.loading` and `m.plansLoading` are false and there are no plans.
6. Plans that are already on screen stay on screen while a later `refresh` runs (it runs every time the app becomes active, including when the Apple purchase sheet closes). Never swap loaded plans for placeholders.
7. The `buy` and `restore` lines, the CTA, Restore purchases, Terms (EULA), Privacy and every string stay character for character as they are. The pins in tests/hard-paywall.test.cjs must pass without being edited.

3 tests. They must run the logic with a mocked `Purchases`, not check that a word is in the file. If the test setup can't do that, say so in the results doc instead of writing a word-exists test:
- offerings slower than customer info: placeholders, never "Plans didn't load";
- offerings fail or time out: "Plans didn't load" + Retry;
- eligibility fails after plans loaded: plans shown, no error.

In the results doc, paste the FULL diff of both files (`git diff be7855c..HEAD -- artifacts/issue11/lib/membership.tsx artifacts/issue11/components/Paywall.tsx`), every line. The owner reads it before any build.
==================================================

**Finish**
Typecheck 0. ALL app tests pass: paste the count and every failure. Paste `npx expo install --check` and `npx expo-doctor`. Paste `git diff a50ab4c..HEAD --stat` for: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json, package.json, lib/layouts/engine.ts, and `git diff a50ab4c..HEAD -- artifacts/issue11/tests` so the changed assertions are visible. Expected: no protected file in the list except lib/membership.tsx and components/Paywall.tsx, and in those two only the P1 change.

Save everything. Don't publish.
