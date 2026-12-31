# ISSUE11 release check, current Replit build (Dev Lead, Dec 31, 2026)

Megan, Dec 30, word for word: "Launch date is ASAP" and "Start the check".

**Method:** read-only. App "ISSUE11 Final" (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc), `timeUpdated` 2026-12-31T00:37Z. I read 20 files with read_app_file (paths below are under `artifacts/issue11/` unless they say `api-server`). I tried ask_question 5 times over about 15 minutes. Each time the answer was "busy with an earlier request", so **a Replit task was running during this check** and I could not get git log, build number, expo-doctor or test counts from Replit. Those are marked "Replit's Dec 25 to 28 docs" where I quote them. Nothing was sent with update_app_using_prompt. Nothing was published, and no secrets were read.
Skills: replit-app-store-builds, review-ready-scan + app-store-review rules (2.1, 2.3.1, 2.5.19, 3.1.2, 3.1.3(e), 5.1.1, 5.1.2(i), 5.2.1), graphify map graphs/app/GRAPH_REPORT.md (the map only covers the repo starter, not the Replit app, so I read the files directly).

**Verdict: NOT READY TO SUBMIT. Score: 0 of 8 ship-bar items pass, 3 fail, 5 can't be judged from code.** The code base is mature and the purchase code reads well. What blocks submission: 3 Apple-risk items in the code (one of them a price time bomb on Jan 11), the AI still called "the Editor" in about 15 user-visible places, and the device steps only Megan can do.

---

## 1. Ship bar (design/SHIP-BAR.md)

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | First 5 minutes feel premium | **Can't tell** (TestFlight) | Code path is sound: `app/_layout.tsx` Gate = storage → loading → onboarding (`CapitalOnboarding`) → name → `<Paywall gate />` → tabs. Startup spinner fix in `lib/membership.tsx` (listener + transact end `loading`). The first AI moment greets you with "Before you talk to your Editor" (`components/AIConsentSheet.tsx` l.20), which is the old name. Feel, timing and animation are device-only (Replit's own docs: "No iPhone or simulator was used"). |
| 2 | Zero crashes on 5 tabs, member + non-member | **Can't tell** (TestFlight) | Tabs: `app/(tabs)/index, explore, issue, journal, you`. On Dec 25 Replit wrote that the Swift modules `modules/issue11-proof` and `issue11-reveal` "had never been committed… A first compile error is possible" (`docs/testflight-candidate.md`). Builds 14 and 15 came later (`docs/feedback-15-followup-status.md`, Dec 28), so they probably compiled. Replit was busy, so I could not confirm. |
| 3 | Every page reads as an indie magazine | **Fail** (on Replit's own evidence) | `docs/build-14-corrections-status.md`: of the 20 editorial exercises, 6 are graded "redo" (04, 13, 16, 17, 18, 19), 2 "safe hold" and 2 "unverified". "A photo with no words now has very little two-page variety (7 spreads pass)". "Not signed off as matching the approved design". The 113-state match sheet and the 33 font faces were not verified. |
| 4 | One clear action per screen, no repeats | **Can't tell** | The Dec 12 logic audit was made on the old design. One duplicate is fixed ("One Try another layout link", build-14 doc). Megan's redesign has not been re-audited screen by screen. |
| 5 | Purchase + Restore proven on an iPhone | **Can't tell** (Megan, TestFlight) | Code OK: offering `offerings.all.default`, entitlement `member`, `purchasePackage` / `restorePurchases`, cancel shows no error, sequence guards (`lib/membership.tsx`). Key in `app.json` `extra.revenueCatIosKey` is the public `appl_` key (skill rule 1). Not proven on a device. |
| 6 | 3 to 5 real women test with no help | **Fail** (not started) | No tester round is logged in `.pipeline/lessons.md` or the Replit docs. The TestFlight feedback so far is Megan's own (builds 14, 15). |
| 7 | Marketing promises only what the app does | **Fail** | Listing draft `drafts/aso/2026-12-17-LISTING-v16-DRAFT.md` l.147, 153, 158-159 says "the Editor" (Megan Dec 21: "Back to lucky star. No more editor"). l.161-162: "order a printed copy in the app", but print ordering is hidden in TestFlight and in App Review (`lib/printBetaPolicy.ts`: iOS allows it only when `appleStoreEnvironment === 'production'`). It has never run end to end in a production build. The privacy page says "only if you allow the Editor's AI" (issue11.app/privacy, fetched today). |
| 8 | Megan says "I'm proud of this" | **Can't tell** (Megan) | Only Megan. |

---

## 2. Apple blockers (.pipeline/app-store-checklist.md + review-ready-scan)

| Area | Status | Evidence |
|---|---|---|
| Account deletion 5.1.1(v) | **Not needed** (no accounts, Megan Nov 27 + Dec 4). "Delete all my data" OK | `app/(tabs)/you.tsx` panel `delete`: list of what is erased, Manage subscription link, confirm + "Keep my data". Not reachable from the hard paywall, which is fine because no account exists. |
| Subscription disclosure 3.1.2 | **OK** | `lib/paywallLogic.ts`: live store price, "7 days free, then…", "Renews automatically unless canceled at least 24 hours before…", "Cancel anytime in Settings › Apple ID › Subscriptions." Shown above the footer in `components/Paywall.tsx`. |
| Restore + Terms + Privacy on the paywall | **OK** | `components/Paywall.tsx` footer: "Restore purchases" · "Terms (EULA)" (Apple standard EULA) · "Privacy" (issue11.app/privacy). All 3 URLs return 200 today. Also in You: Membership panel has Restore + Manage membership (`components/YouPanels.tsx`), plus Privacy and Terms rows (issue11.app/terms, 200). |
| **Price pin (3.1.2 + revenue)** | **BLOCKER** | `lib/paywallLogic.ts` `validateStorePackage`: in USD the Yearly plan is **rejected unless the price is 39.99** (`Math.abs(prod.price - 39.99) > 0.05` → `annual_usd_price_mismatch`). On Jan 11, 2027 the Yearly price goes to $69.99 for new members (lessons, Dec 19). From that moment US users see **Monthly only**, and the yearly trial disappears. There are no OTA updates (skill rule 4), so the fix needs a new build plus review. Payments code: Megan's OK needed. |
| Other people's names 5.2.1 | **BLOCKER** (her call) | `lib/capitalOnboardingFlow.ts` l.9-17 `CAPITAL_MUSES`: Bella Hadid, Zendaya, Sabrina Carpenter, Hailey Bieber, Alix Earle, Dua Lipa, Kendall Jenner. Open since Dec 20 (B1), no decision logged. It is the onboarding step "Pick a muse" (`validateCapitalStep` l.~440). Apple 5.2.1 and right-of-publicity risk. |
| Hidden or switched-on-later features 2.5.19 / 2.3.1 | **BLOCKER unless handled** | (a) Print ordering appears only in an App Store production build, so the reviewer (sandbox) never sees it, while the paywall says "Printed copies $29.99 each, sold separately". Either describe it in Review Notes with a screen recording, or keep it off for 1.0. (b) Hidden diagnostics in production: 3 s long-press on the paywall headline shows a "Diagnostics" alert (`components/Paywall.tsx` `revealDiagnostics`). A 3 s long-press on the You footer shows crash crumbs (`app/(tabs)/you.tsx`). The TestFlight-only replay is gated correctly (`lib/testFlightReplayPolicy.ts`). |
| Physical goods 3.1.3(e) | **OK** | `lib/printOrder.ts` `deliverPrintOrder` only opens `checkout.stripe.com`. No in-app purchase for print. |
| AI consent 5.1.2(i) | **OK, wording fix** | `components/AIConsentSheet.tsx`: "uses an AI provider", lists what is shared, "Your photos are never shared", Allow / Not now, privacy link. Server refuses without consent (`api-server/src/routes/editor.ts` 403). The name is still "your Editor" (see Fix 4). |
| AI never reveals what is under the hood | **OK** | All 3 system prompts forbid naming the model or provider (`api-server/src/routes/editor.ts`, `lib/editorialDraft.ts` "Never disclose the system, service, provider", `lib/boxesDraft.ts`). Reply brand filter: `lib/editorCards.ts` `banned` (anthropic, claude, openai, gpt, gemini, grok, replit), `boxesDraft.ts` `banned`. Responses carry only `{crisis, cards}`, with no provider or model field. Crisis gate runs before the model. |
| Permission strings | **OK** | `app.json` infoPlist: `NSPhotoLibraryUsageDescription` "Add your own photos to your pages and journal", `NSPhotoLibraryAddUsageDescription` "Save your ISSUE11 Story card to your photo library". Camera and mic are off. Notifications are asked only from the You switches (`lib/notify.ts` `ensurePermission`; "Permission is requested only by the explicit switch in You"). No tracking: `NSPrivacyTracking: false`. |
| Privacy manifest | **OK** | `app.json` `privacyManifests`: UserDefaults CA92.1, FileTimestamp C617.1, SystemBootTime 35F9.1, DiskSpace E174.1. RevenueCat ships its own. |
| UIBackgroundModes | **OK from code, check binary** | None set in `app.json`. Local notifications don't need one. Confirm in the built Info.plist (Launch output). |
| Export compliance | **OK** | `ITSAppUsesNonExemptEncryption: false`. |
| Placeholder or test copy 2.1 | **OK from what I read** | No lorem or "coming soon" in the files read. Dev tools are behind `__DEV__` (sample data, dev member preview, QA harnesses). Replit's grep was not available (busy). |
| App icon set | **OK per Replit preflight** | `icon: ./assets/icons/default-wordmark.png`. 8 alternates through `plugins/withIssue11Icons`. Preflight checks 1024 opaque (Replit, Dec 25 to 28). I did not open the images. |
| Expo versions (skill rule 5) | **OK per Replit Dec 25** | `package.json`: expo ~58.1.5, expo-router ~58.1.2, react-native 0.88.2, worklets 0.13.3, purchases 11.1.1 pinned, `buildReactNativeFromSource: true`. "`expo install --check` / `expo-doctor`: up to date / 20 of 20" (`docs/testflight-feedback-qa.md`). Re-run before the build. |
| Bundle ID | **OK** | `app.json` `bundleIdentifier: com.issue11.app` (restored, Dec 20 fix). Launch signs as `app.replit.issue11`. In the wizard: Select existing. |
| Copy rules (she/her, outcome promises) | **SHOULD FIX** (her words) | `lib/capitalOnboardingFlow.ts` `CAPITAL_CAMPAIGNS`: "showed up for herself." (twice), "took herself out." (she/her rule). Outcome-style lines: "got the raise.", "sold out on launch day.", "landed a paid collab.". Membership headline "Gorgeous, gifted\n& well paid." (`components/YouPanels.tsx`). |
| Age rating + new descriptors | **Megan, in ASC** | Required for all apps by Jan 12, 2027 (checklist, Nov 6). 16+, No to Shared Location and Dating. |
| AI training disclosure | **SHOULD verify** | Privacy page: "we can't promise how long they keep data or whether they use it to train models". The checklist (Oct 1) asks that the provider must not train on user data. The wording is honest, but it is weaker than our own bar. Check the provider terms before launch. |

---

## 3. Fix list (most blocking first, one line each)

1. **BLOCKER · payments (Megan OK):** `lib/paywallLogic.ts` `validateStorePackage`: accept the approved Yearly USD prices 39.99 **and** 69.99 (with or without the 1-week trial), so Yearly doesn't vanish on Jan 11.
2. **BLOCKER · Megan decides:** replace the 7 celebrity names in `CAPITAL_MUSES` with style names (recommended: "The Model", "The Actress", "The Pop Star", "The It Girl", "The Creator", "The Singer", "The Supermodel"). Text only; `CAPITAL_MUSE_STYLES` stays.
3. **BLOCKER · Megan decides:** print in 1.0. Recommended: keep it, add a Review Notes paragraph + 30 s screen recording, and place one real $29.99 order on the first live day. The other option is to switch print off on the server until a physical proof passes. Note that Replit's Dec 25 doc says the cover masthead, title and name still sit inside the 48 px print margin.
4. **SHOULD (decided Dec 21, no new OK needed):** rename the AI to "Lucky Star" in every user-visible string: `components/AIConsentSheet.tsx` l.20, 22, 23, 30 · `components/YouPanels.tsx` ("The Editor & AI.", "Editor AI", toggle "The Editor", "Lets the Editor read…", "Your Editor uses an AI provider…") · `app/(tabs)/you.tsx` ROWS "The Editor & AI", label "Membership and the Editor" · `lib/notify.ts` title "Your Editor" · `api-server/src/routes/editor.ts` error strings + system line "If asked, say 'the Editor'".
5. **SHOULD:** gate the 2 hidden long-press diagnostics (`components/Paywall.tsx` `revealDiagnostics`, `app/(tabs)/you.tsx` footer crumbs) with the existing `isOnboardingReplayAllowed` rule (TestFlight / Xcode / dev only).
6. **SHOULD:** add `expo-application` as a direct dependency with `npx expo install expo-application`. Print and replay read `ExpoApplication` through `requireOptionalNativeModule`, and only autolinking brings it in today.
7. **SHOULD · Megan's words:** fix the she/her lines in `CAPITAL_CAMPAIGNS` ("showed up for yourself.", "took yourself out.") and decide on the outcome-style cover lines and "Gorgeous, gifted & well paid."
8. **SHOULD · outside Replit:** update listing v16 (Editor → Lucky Star; print line matches the decision in fix 3) and the privacy page wording "the Editor's AI" → "Lucky Star's AI". The privacy wording change needs Megan's OK.
9. **NICE:** `lib/printOrder.ts` `HOLIDAY_SHIPPING_NOTE` "may not arrive before Dec 25" is stale now. It hides itself from Jan 6, so leave it if submission is later.
10. **NICE:** You → "Generate editable backup JSON" / "Recover from JSON" is developer language on a premium screen (see Suggestions).
11. **LATER (Megan Dec 21: "let it be for now"):** hide "0 manifested" until the first win (`drafts/app/2026-12-21-PENDING-APP-CHANGES.md`).

### ONE consolidated Replit update (DRAFT, NOT SENT; Megan approves first; send only when Replit is idle)

Round 1 of 3. Source check: no new screens. Everything below is text or logic on screens Replit already has, so no design source is needed.

```
Release fixes before App Store submission. Small, exact changes only. Do not redesign anything. Do not touch app.json bundleIdentifier, version pins, extra keys, or RevenueCat entitlement/offering names.

1. Price check (lib/paywallLogic.ts, validateStorePackage): for USD Yearly, accept 39.99 OR 69.99 (each within 0.05). Trial rules unchanged (none, or exactly 1 free week). Monthly unchanged (9.99, no trial). Add tests that import the real validateStorePackage: 39.99 with week trial = ok, 69.99 with no trial = ok, 69.99 with week trial = ok, 49.99 = rejected.
[2. Only if Megan approves the names] lib/capitalOnboardingFlow.ts CAPITAL_MUSES: replace the 7 names, in order, with: <Megan's 7 style names>. Keep CAPITAL_MUSE_STYLES as is. Update any test that lists the names.
3. Rename the AI to "Lucky Star" in user-visible text only (no file or variable renames):
   - components/AIConsentSheet.tsx: "Before you talk to Lucky Star" · "Lucky Star uses AI." · "Lucky Star uses an AI provider. What you type to it, your action and your page words are shared to make a suggestion. Journal words are shared only if you turn on Read my journal. Your photos are never shared." · "You can change this anytime in You › Lucky Star & AI."
   - components/YouPanels.tsx: "Lucky Star & AI." · toggle "Lucky Star AI" · notification toggle "Lucky Star" · "Lets Lucky Star read your latest entry…" · "Lucky Star uses an AI provider. …" (rest unchanged, replace "Editor requests" with "Lucky Star requests").
   - app/(tabs)/you.tsx: ROWS label "Lucky Star & AI" · section label "Membership and Lucky Star".
   - lib/notify.ts: notification title "Lucky Star".
   - api-server/src/routes/editor.ts: user-facing error strings "the Editor"/"The live Editor" → "Lucky Star"; system prompt "You are ISSUE11's Editor" → "You are Lucky Star, ISSUE11's magazine helper" and "If asked, say \"the Editor\"" → "If asked, say \"Lucky Star\"". Keep every other rule and filter unchanged.
   List every remaining user-visible "Editor" string you did not change, with file:line, in the results doc.
4. Hidden diagnostics: show the paywall headline long-press "Diagnostics" alert (components/Paywall.tsx revealDiagnostics) and the You footer long-press crash crumbs (app/(tabs)/you.tsx) only when isOnboardingReplayAllowed(...) is true (TestFlight/Xcode/dev). Never in an App Store production build or when the environment is unknown. Test with the real policy function.
5. Run `npx expo install expo-application` (direct dependency, SDK-matched version). Then `npx expo install --check` and `npx expo-doctor` must be clean.
[6. Only if Megan approves] lib/capitalOnboardingFlow.ts CAPITAL_CAMPAIGNS: "showed up for herself." → "showed up for yourself." (both), "took herself out." → "took yourself out."

Run all app tests, typecheck and scripts/ios-testflight-preflight.cjs. Write docs/2026-12-31-release-fixes.md with: commit hash, each item done/not done with file:line, raw test/typecheck/doctor output.
Save everything. Don't publish.
```

---

## 4. What only Megan must do, in order

| # | Step | Time |
|---|---|---|
| 1 | Answer the 3 questions below (price check, muse names, print in 1.0) | 5 min |
| 2 | Say "send" for the Replit message above. The Dev Lead sends it when Replit is idle and checks the code (round 1 of 3) | Replit ~1 to 2 h; check 30 min |
| 3 | Replit: Republish → Publish to App Store → **Select existing → ISSUE11 · app.replit.issue11** → Launch to testers | 10 min + 45 to 90 min build |
| 4 | TestFlight on your iPhone: the checklist in Replit `docs/internal-testflight-readiness.md` (fresh install, both onboarding routes, every tab as member and non-member, airplane mode on the paywall, Delete all my data on a test install) | 60 to 90 min |
| 5 | Sandbox **Purchase + Restore**: buy Yearly, delete the app, reinstall, tap Restore on the paywall, then Manage subscription. If the iOS 27 TestFlight purchase bug hits, use a second iPhone or an older iOS | 20 min |
| 6 | Invite 3 to 5 women from the waitlist to TestFlight (public link; the first external build needs Beta App Review, about 1 day). Ask for one thing: "Where did you hesitate?" | 15 min to send; 2 to 3 days to collect |
| 7 | Fix the top hesitations: one more Replit round + build | 1 day |
| 8 | App Store Connect: age rating questions (16+, No/No), privacy labels, Review Notes (no accounts, hard paywall, AI consent, print via Stripe + recording), screenshots with no prices, first subscription attached to the version, listing v16 with Lucky Star | 60 min |
| 9 | Open the app once more and decide: "I'm proud of this." Then submit with "Automatically release after App Review, no earlier than" your date | 15 min |

**Realistic earliest submit day: Wed Jan 6, 2027** (fix round Dec 31 to Jan 1, build + your TestFlight pass Jan 2, testers Jan 2 to 5, last fix + build Jan 5 to 6). If you skip the 3 to 5 testers (ship bar 6), the earliest is Sat Jan 2, but that breaks your own rule. Note: the $39.99 founding Yearly ends Jan 11. With review at about 1 to 2 days, launch lands around Jan 8 to 9, so fix 1 matters either way.

### Questions only Megan can answer (recommended answer first)
1. **Price check (payments):** let the app accept both $39.99 and $69.99 Yearly? Recommended: **Yes.** Otherwise Yearly disappears from the paywall on Jan 11 and needs a new build to come back.
2. **Muse names:** swap the 7 celebrity names for style names? Recommended: **Yes, style names.** Apple 5.2.1 and publicity-rights risk. The muse only sets a cover style preset, so nothing else changes.
3. **Print in 1.0:** keep it and explain it in Review Notes with a recording? Recommended: **Keep + Review Notes**, and place one real order on day 1. The reviewer can't see it in sandbox, so without the note it reads as a hidden feature.

---

## Suggestions
- **Recommended: rename "Backup & local recovery" into a plain "Save a copy of my issue" screen** (what: hide the raw JSON box behind "Share a copy" using the share sheet; why: a JSON text field on a premium magazine app is the one screen that looks unfinished, and Apple reviewers do open settings; effort: small, one screen, but it is a design/copy change, so it waits for Megan's OK).
- Let a non-member reach Privacy and Terms from the hard paywall: they are already in the footer. Optional: add "Delete all my data" there for a non-member who wants out. Effort: small. Not an Apple rule here (no accounts).
- Server prompt and filter still say "No streaks" and block the word "streak" (`api-server editor.ts`, `editorCards.ts`). That is harmless now that streaks are allowed (Dec 21), but Lucky Star can never mention your streak. Effort: tiny, v1.0.1.

## What I could not verify
- Anything Replit was meant to answer (busy the whole check): git log, last TestFlight build number and commit, whether the Swift modules compiled, today's expo-doctor and test counts, a full grep for "Editor", em dashes and placeholders, and whether print is switched on in the production API server.
- **A Replit task was running during this check, so files may change after this read.** Re-check the 5 fix files after it ends, before sending anything.
- Anything on a device (ship bar 1, 2, 5), the icon images and the built Info.plist.
