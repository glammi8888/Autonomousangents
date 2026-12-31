# ISSUE11 pre-TestFlight test (Dev Lead, Dec 31, 2026)

**PHASE 1, print still being fixed, no GO/NO-GO yet.**

Megan, Dec 31, word for word: "i want to get our dev agent to to a test for our app before sending to testflight" · "with Fable" · "it's a new code because i added animations etc" · "But right now im trying to fix the print feature".

## What this phase is, and is not

- **Only read:** about 75 files of the Replit app "ISSUE11 Final" (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc) with `list_app_files` / `read_app_file`. Paths below are under `artifacts/issue11/` unless they say otherwise.
- **Nothing was run.** No typecheck, tests, expo-doctor, export, preview, screenshot or iPhone. Every test count below is quoted from Replit's own docs and is marked "Replit says".
- **Nothing was sent.** No `ask_question`, no `update_app_using_prompt`, no publish, no build, no secrets opened.
- **Snapshot:** app `timeUpdated` was 2026-12-31T23:05:47Z at the start and at the end of the read. Megan is editing print, so any file can change after this.
- **Not read (too large or out of time):** `components/HomeApprovedExperience.tsx`, `CapitalOnboarding.tsx`, `IssuePinkEditor.tsx`, `WarmJournalScreen.tsx`, `WarmYouScreen.tsx`, `app/maker.tsx`, `app/studio.tsx`, the Home, Explore and Journal tabs, `lib/store.tsx`, the API server's `editor.ts`, `print/orders.ts`, `print/worker.ts`, `print/lulu.ts`. Animation findings cover the motion components, not every screen that uses them.
- **git log was not available** (the connector does not expose `.git`). "What changed" below comes from Replit's dated docs.

## 1. What changed since the last TestFlight build (from Replit's docs, not from git)

Last TestFlight builds: 14 and 15, about Dec 27 to 28 (`docs/feedback-15-followup-status.md`, 642 tests then). Since then, all dated Dec 31:

| Change | Source doc | Replit says |
| --- | --- | --- |
| First visit flow: chrome splash, cover reveal, page turn, gift sheet (`components/firstVisit/`, 10 files) | `docs/first-visit-approved-qa.md` | 815 tests pass; iPhone not checked |
| Release sprint: Browse layouts past 30, fonts on designed layouts, sticker gift player (8.4 MB bundled), tab speed | `docs/overnight-release-status.md` | 835 of 835; revision 9c8d127 |
| P1 repair + code freeze: Lucky Star fallback writing, lettering tracking, PDFs with first-visit pages, tab highlight | `docs/p1-repair-results.md`, `docs/freeze-status.md` | 862 of 862; revision 10db85f; "There is no iOS build, nothing was checked on an iPhone, and the published app does not have these changes yet" |
| Print proof and ordering follow-up | `docs/print-followup-verification.md`, root `PRINT-CHECK.md` | 778 pass at that point; order button "not run inside a rendered screen" |

No new package can be proven from code alone. Native modules in `package.json` today: react-native-webview 14.0.1, react-native-view-shot ^6.1.1, expo-media-library ^58.0.15, expo-print, expo-sharing, expo-file-system, expo-image-manipulator, expo-notifications, expo-store-review, plus two local Swift modules (`modules/issue11-proof`, `modules/issue11-reveal`). Phase 2 asks Replit which of these are new since build 15.

## 2. New animations (read carefully)

**Good news first.** Almost all motion uses React Native's built-in `Animated` with the native driver, so it runs off the JavaScript thread. Reanimated is used for only three things: the Reduce Motion hook, one `useAnimatedStyle` (stickers) and one Gesture Handler v3 hook. So the classic Reanimated failures (a JS function called from the UI thread, a missing worklet marker, a wrong Babel plugin) have almost no surface here. There is no `babel.config.js`, which is correct for Expo (`babel-preset-expo` adds the worklets plugin). No Skia, no Lottie.

Versions in `package.json`: expo ~58.1.5 · react-native 0.88.2 · reanimated 4.7.1 · worklets 0.13.3 · gesture-handler ~3.3.0 · react-native-purchases 11.1.1 (pinned) · `buildReactNativeFromSource: true` in `app.json`. They match the launch rules in the `replit-app-store-builds` skill. **Not verified against Expo's own check** (`expo install --check`, `expo-doctor`): Phase 2.

Cleanup and Reduce Motion were present in every motion file read: `ColdLaunchReveal`, `FallingMarksOverlay`, `DirectorRevealOverlay`, `PaperGlint`, `MagazineDropModal`, `HomeTodayCelebration`, `HomeTodayPopup`, `HomeRewardLift`, `InkMotion`, `LuckySweep`, `LuckyReveal`, `WarmChromeMotion`, `PaywallChromeStar`, `BindingTurn`, `useCoverFlight`, `V7ChromeMedia`, `Idle`, `OnboardingReveal`, `IssueCoverCard`, `GiftPlayer`, `firstVisit/{motion,PageTurn,Jacket,VisitGift,FirstVisit}`. Loops stop on tab blur or app background in `Idle`, `WarmChromeMotion`, `PaywallChromeStar`, `V7ChromeMovie`. Every full-screen overlay is either tap-to-skip or does not take touches.

**Risks found. None can be confirmed without an iPhone.**

| # | Risk | Evidence | Where it goes |
| --- | --- | --- | --- |
| A1 | Cover reveal animates size and position on the JavaScript thread (`useNativeDriver:false`, left/top/width/height of a full-screen photo). Can stutter on a real phone while the app is still loading. | `components/firstVisit/FirstVisit.tsx`, `Cover`: `Animated.timing(time, {… useNativeDriver:false})` and `lerp()` on left/top/width/height | Test in TestFlight |
| A2 | Onboarding reveal covers the last onboarding screen with an opaque black layer for about 5 seconds but lets touches through (`pointerEvents="none"`). A tap during the reveal can press a button you cannot see. | `components/OnboardingReveal.tsx`, the returned `Animated.View` | Test in TestFlight |
| A3 | First-win shower restarts if its `onDone` function changes identity. It is passed inline and relies on the React Compiler to keep it stable. | `components/FallingMarksOverlay.tsx` effect deps `[…, onDone]`; `app/win.tsx` `onDone={() => {…}}` | Test in TestFlight |
| A4 | Lucky Star full reveal loads four images and one video as base64 text into a WebView. Memory spike on older iPhones. It has a watchdog and falls back cleanly. | `components/LuckyReveal.tsx` `warmRunway()` | Test in TestFlight |
| A5 | Many 108-frame animated WebP loops (chrome star, 11, heart, cover masthead). The cover masthead loop is not paused when you leave the Issue tab. | `components/IssueCoverCard.tsx` `renderMasthead` (`autoplay={!flat && !reduceMotion}`, no focus check) | Test in TestFlight (heat, battery, scroll) |
| A6 | Dragging a floating label re-renders React on every frame (`runOnJS:true` + `setTemp`). Sticker drag and cover tilt use `PanResponder` (JavaScript thread). Can lag under load. | `components/FloatingWords.tsx` `Drag`; `components/StickerOverlay.tsx`; `components/IssueCoverCard.tsx` | Test in TestFlight |
| A7 | Saved gallery tilt has no Reduce Motion check. | `components/EditorialDiscoverFeed.tsx` `HolographicSavedGallery` | Fix before the App Store (small) |
| A8 | No splash screen is configured (no `splash` key, `expo-splash-screen` is not in `plugins`). The phone shows a blank white launch screen, then the pink view. | `app.json` | Test in TestFlight; fix before the App Store if it flashes |
| A9 | Page turns use 3D transforms with `skewY`, `transformOrigin` and `backfaceVisibility` on the native driver. Correct on paper; these are the transforms that most often look different on iOS than in a browser. | `components/BindingTurn.tsx`, `components/firstVisit/PageTurn.tsx` | Test in TestFlight |

Nothing in the motion code read looks like a launch crash.

## 3. TestFlight checks readable from code

| Check | Result | Evidence |
| --- | --- | --- |
| Bundle ID | OK | `app.json` `com.issue11.app`; Launch signs as `app.replit.issue11` (skill rule 3). In the wizard: **Select existing → ISSUE11 · app.replit.issue11** |
| Version / build number | Version 1.0.0. No build number in source, Launch assigns it. **Last build number not verified** | `app.json`; `scripts/ios-testflight-preflight.cjs` requires `buildNumber` to be absent |
| Encryption flag | OK | `ITSAppUsesNonExemptEncryption: false` |
| Permission strings | OK | Photo library read + add strings present; camera and microphone off; no tracking |
| Privacy manifest | OK in source | 4 required-reason entries in `app.json`. Binary not checked |
| Background modes | None set | `app.json` |
| RevenueCat key | OK | `lib/membership.tsx`: the store only switches on when the key starts with `appl_` (the public App Store key). A test-store key cannot ship. Key lives in `app.json` `extra` (skill rule 1) |
| Purchase + Restore code | Reads correctly; **not proven on a device** | `lib/membership.tsx` (offering `default`, entitlement `member`) |
| Icons | Not opened. Replit's preflight checks 9 PNGs, 1024 px, opaque | `scripts/ios-testflight-preflight.cjs` |
| Swift modules compile | **Unknown.** Only a real build proves it | `modules/issue11-proof/ios/*.swift`, `modules/issue11-reveal/ios/*.swift` |
| **Republish first** | **Required.** Launch builds from the published checkpoint, and Replit says the published app does not have today's changes | `docs/freeze-status.md`; skill rule 4. Republishing also puts today's server changes live (Lucky Star writing, print server) |

## 4. The older check's claims, re-verified against today's code (print excluded)

| Claim (Dec 31, 00:50 UTC check) | Today | Evidence | Blocks TestFlight? |
| --- | --- | --- | --- |
| Paywall accepts only a $39.99 Yearly price | **Still true** | `lib/paywallLogic.ts` `validateStorePackage`: `Math.abs(prod.price - 39.99) > 0.05` → rejected | **No, today.** The store price is still $39.99. From Jan 11 the Yearly plan vanishes from any build without the fix, TestFlight included. Fix before the App Store. Needs Megan's yes (payments) |
| 7 celebrity names in onboarding | **Still true** | `lib/capitalOnboardingFlow.ts` `CAPITAL_MUSES`, lines 9 to 17 | **No** for internal testers. Risk for external testers (Beta App Review) and for the App Store. Needs Megan's yes |
| "the Editor" still in user-visible text | **Still true, and now mixed.** New screens say "Lucky Star", older ones say "Editor" | `components/AIConsentSheet.tsx` (4 strings) · `components/YouPanels.tsx` ("The Editor & AI.", "Editor AI", "The Editor", "Lets the Editor read…", "Your Editor uses an AI provider…") · `app/(tabs)/you.tsx` ("The Editor & AI", "Membership and the Editor") · `lib/notify.ts` (title "Your Editor") · `app/(tabs)/issue.tsx` (4 title notes) · `components/DirectorRevealOverlay.tsx` (label). Versus `firstVisit/FirstVisit.tsx` "Made by Lucky Star" | No. Fix before the App Store (decided Dec 21) |
| 2 hidden long-press diagnostics | **Now 3** | `app/(tabs)/you.tsx` footer (always) · `components/Paywall.tsx` headline (only after a crash) · `components/AppTabBar.tsx` Home tab (only after a crash) | No. Useful in TestFlight. Hide before the App Store |
| 6 of 20 layouts graded "redo" | **Stale.** Replit reworked layout choice on Dec 26 to 31 | `docs/lucky-star-direction-status.md`: 18 of 20 briefs now get a first pick that passes Replit's own judge; briefs 15 and 20 offer nothing; 04, 10, 13, 18 "set the line small"; 16 and 19 "a tiny line on an otherwise white page". `docs/overnight-release-status.md`: L09 cannot hold a headline and a story together | **Cannot be judged by reading.** Needs Phase 2 screenshots and Megan's eye on TestFlight |
| she/her lines in cover copy | Still true | `lib/capitalOnboardingFlow.ts` `CAPITAL_CAMPAIGNS` ("showed up for herself.", "took herself out.") | No. Megan's words, her call |

New, not in the older check: Replit's own instruction file `replit.md` (root) still says 'All visible Editor source headings say "Your Editor"' and "never streaks". Both decisions were reversed on Dec 21. As long as that file says so, Replit will keep writing "Editor". It needs one line each in the next message.

## 5. Print code as it is now (snapshot of code Megan is editing)

Read: `app/print.tsx`, `app/proof.tsx`, `app/(tabs)/issue.tsx` (print parts), `lib/printOrder.ts`, `lib/printBetaPolicy.ts`, `lib/printBetaGuard.ts`, `lib/printEntry.ts`, `lib/issuePdf.ts`, `lib/print/{order,prepare,review}.ts`, `lib/editor/nativeProof.ts`, `components/PrintSheet.tsx`, `modules/issue11-proof/ios/Issue11ProofModule.swift`, API server `routes/print.ts`, `print/{availability,readiness,policy}.ts`, `.replit`, root `PRINT-CHECK.md`.

What looks broken or will look broken to Megan:

1. **Ordering is switched off everywhere except a public App Store build. On purpose.** `lib/printBetaGuard.ts` `loadPrintAvailability`: a development build, Expo Go or the Replit preview returns `preview`; on iPhone anything where StoreKit does not answer `production` (TestFlight answers `sandbox`) returns `preview`. The print hub then shows "This preview lets you review your proof and save your PDF. Physical orders are off in this version." (`lib/print/review.ts` `printAvailability`). So the "Order my print · $29.99" button can never appear in the preview or in TestFlight. If that is what Megan is trying to fix, it is the policy, not a bug. Changing it is a payments change (her explicit yes).
2. **So the paid flow has never run on a phone and cannot before launch.** Upload, Stripe Checkout, the return link, the paid check and the archive alert first run for real customers. `docs/print-followup-verification.md`: "The order button handler itself was not run inside a rendered screen."
3. **PDFs cannot be made in the Replit preview either.** `lib/editor/nativeProof.ts` throws "This issue needs the iPhone build with the magazine proof renderer" for a print copy on web; `lib/issuePdf.ts` shows "PDF sharing is available in the iPhone app" on web. Only the proof screen works in a browser.
4. **The server only says "enabled" when 6 settings and 1 database row are all right.** `artifacts/api-server/src/print/availability.ts` `printSettingsProblems`: `LULU_ENV` = production, a published deployment, `PRINT_ENABLED` = true, both Lulu keys, the Stripe connector, `PRIVATE_OBJECT_DIR`; plus `print_config` row 1 with a Stripe price and a webhook for `https://issue-11-final.replit.app/api/print/stripe-webhook`. `.replit` sets `PRINT_ENABLED` for development only; the production value is not visible to me (names only, no secrets read). Any one missing shows "Print ordering isn't available right now."
5. **The readiness check and the app disagree.** `print/readiness.ts` demands deployment target `vm`; `.replit` says `autoscale`. The readiness report therefore always says "not ready", and one API test fails for that reason (`docs/internal-testflight-readiness.md`: "'autoscale' !== 'vm'"). The app's own switch (`/api/print/config`) does not check this. On autoscale the order queue is only pushed when a webhook or a status check arrives (`routes/print.ts`, `void drainPrintQueue()`); I did not read `worker.ts`, so whether retries run on their own is not confirmed.
6. **`expo-application` is not a direct dependency.** `lib/printBetaGuard.ts` reads the App Store environment through it. It arrives only through `expo-notifications` (`PRINT-CHECK.md`). If it is not linked in the build, print shows "We couldn't check this app with the App Store. Try again." forever, in the App Store build too. One-line fix.
7. **Every earlier proof approval is void.** `docs/print-followup-verification.md`: "Approvals saved before this change no longer match, so the proof needs to be approved again once."
8. **The proof check is heavy and has never run on iOS.** `app/proof.tsx` renders 44 hidden WebViews one after another, each with a 30 second timeout. `docs/build-14-corrections-status.md`: "It has never run on iOS."
9. **The native PDF renderer accepts exactly 44 sheets.** `Issue11ProofModule.swift`: `guard self.active == nil, count == 44`. `lib/issuePdf.ts` sends `filledPages.length + 4`. Fine for 40 pages; any change to the extra leaves fails with "Check that all 40 pages are ready and no export is running."
10. **Open points Replit lists itself** (`PRINT-CHECK.md`): held orders (`needs_review`) have no alert and no release tool; a refund after submission is not noticed; ten failed attempts (about 43 minutes) hold an order; the two integration test files were never run and one has 4 type errors.
11. **The paywall and Membership screen promise "Printed copies $29.99 each"** (`lib/paywallLogic.ts`, `components/YouPanels.tsx`) while the reviewer cannot see print. Same point as the older check; still open.

Not a problem: physical print pays through Stripe only (`lib/printOrder.ts` accepts only `checkout.stripe.com`), never in-app purchase.

## 6. Where each finding goes (provisional until Phase 2)

**Must fix before TestFlight:** nothing found in code so far. Two process steps are required: Republish first, and choose "Select existing" in the Launch wizard. This list is not final: nothing was run yet.

**Test it in TestFlight:** A1 to A6, A8, A9 · purchase, cancel, Restore · both onboarding routes · first visit start to finish · sticker gift (play, tap to skip, Reduce Motion) · first "I did it" shower · Lucky Star reveal on an older iPhone · layouts with one photo and no words · PDF download of a 40-page issue · proof check of 44 sheets · print hub shows the "orders are off" message · Delete all my data on a test install.

**Must fix before the App Store only:** price check accepts 39.99 and 69.99 (Megan's yes) · celebrity names (Megan's yes) · print review note or switch off (Megan's yes) · "Editor" → "Lucky Star" everywhere + `replit.md` · hide the 3 long-press diagnostics · `expo-application` direct dependency · A7 · splash screen if it flashes.

**The three items waiting on Megan:** none of them blocks an internal TestFlight build today.

## 7. Phase 2 (only when OPS says print is done)

1. `timeUpdated`, then ask Replit (read-only) for raw output: git log since build 15 and since revision 10db85f, changed files, new packages, typecheck, full test suite, `expo install --check`, `expo-doctor`, iOS export, last TestFlight build number.
2. Re-read every file named in sections 2, 4 and 5 that changed.
3. Walk the web preview at phone size with screenshots into `drafts/app/pretest-2026-12-31/`, print included, and look at each one (`design/VISUAL-QA.md`).
4. GO / NO-GO, the iPhone steps with minutes, and ONE consolidated Replit fix message (draft, not sent).

## Suggestions

- **Recommended: a TestFlight-only print rehearsal.** What: let a TestFlight build (StoreKit `sandbox`) place an order against Lulu sandbox + Stripe test mode on a development server, never against production. Why: today the first real customer is the first test of upload, checkout and return (section 5, points 1 and 2). Effort: medium, one Replit round. It changes payments code, so it needs Megan's yes on a short spec first.
- Add `expo-application` as a direct dependency now. What: one install line. Why: print and the TestFlight-only replay both depend on it silently. Effort: tiny; needs a new build anyway.
- Update `replit.md` to the Dec 21 decisions (Lucky Star, streaks allowed). Why: it is the file Replit reads first, and it still orders "Your Editor". Effort: tiny.
