# Publish to App Store fails: diagnosis + redesign review (Dev Lead, Dec 20, 2026)

Megan, Dec 20: "I've redesigned the entire app this week with chatgpt and gamified it... BUT ! now it won't publish on apple from replit and I don't know why".

Method: read-only. Replit files read with read_app_file / list_app_files, 4 read-only questions to the Replit Agent (ask_question), Replit + Expo docs and status. Nothing sent with update_app_using_prompt, nothing published, no secrets read. App: "ISSUE11 Final", timeUpdated 2026-12-19T23:51Z. All paths under artifacts/issue11/ unless said.
Skills used: replit-app-store-builds, expo-upgrade rules (version match), app-store-review rules (5.2.1, 3.1.2, 2.3.1), react-native-best-practices.

## 1. Root cause

**Symptom (Megan's screenshot):** web app "Live". Both "Publish to App Store" and "Publish to Google Play" show a red box before any build: "Something unexpected happened. If the issue persists, use the support form".

**Most likely cause (confidence: LIKELY, not confirmed): the iOS bundle ID in app.json was changed on Dec 19.**

| Evidence | Source |
|---|---|
| `app.json` line 12 now says `"bundleIdentifier": "app.replit.issue11"`. Through builds 1 to 6 (Dec 11) it said `com.issue11.app`. | app.json today; drafts/replit/2026-12-11-build-fix-no-widgets.md l.17; 2026-12-11-cleanup-audit.md row 21 |
| Changed 2026-12-19 in commit `a43f4c4` "Update TestFlight beta readiness configuration and tests". No App Store publish has started since. | Replit Agent, git log (its answer, not re-run by me) |
| Replit's own doc has a section "App Store publishing fails after Agent changes the bundle ID": "The bundle ID used for your first publish is tied to your Replit project." Fix: ask Agent to undo the change, then publish again. | docs.replit.com/references/troubleshooting/mobile-app |
| Expo Launch has no record of a failed run: `getExpoLaunchLogs()` returns `sessionStatus: "found", launches: []`. So the error happens before a build job exists. It is not Xcode, pods, signing or upload. | Replit Agent |
| The Replit Agent cannot see the pane's error. | Replit Agent, said plainly |

Why the Dec 19 change looked right but was not needed: Launch signs every build as `app.replit.issue11` whatever app.json says (fastlane log, Dec 11). App Store Connect and RevenueCat already sit on `app.replit.issue11`. The Dec 19 "alignment" only changed the text in app.json, which is the value Replit recorded at the first publish.

**What does not fit, honestly:** Google Play shows the same box, and Android was never set up and `android.package` did not change. That can still be one cause (the pane reads the project identity once for both stores), but it can also mean a Replit-side failure. I could not prove which. Similar reports exist on Replit's forum with no code cause and no staff answer (May 2026, embed iframe errors).

**Ruled out (checked):**
- app.json is valid JSON, no duplicate keys, no unknown fields. `expo config --type public` succeeds (Replit Agent).
- Only one app.json, no app.config.*, no eas.json. Entry is still `expo-router/entry`. `.replit-artifact/artifact.toml` still `kind = "mobile"`, version 1.0.0.
- Every plugin in app.json exists: expo-router, expo-notifications, expo-image-picker, expo-sharing, expo-asset, expo-build-properties are in package.json; `./plugins/withIssue11Icons.js` exists. The widget plugin is still excluded.
- Icons: 9 files in assets/icons (default + 8). The repo's preflight script checks 1024x1024 opaque; I did not open the images.
- expo is still there at SDK 58 (`~58.1.3`), react-native 0.88.2, react-native-purchases 11.1.1 pinned. No new native SDK, no analytics.
- Typecheck PASS and 334/0 tests is Replit's claim, not proof.
- Expo status page: all operational, no incident Dec 12 to 19. Replit's status page blocked my fetch (403): not checked.

**Identity fields (asked by the Manager):**
| Field | Now | Before (Dec 11 to 14) | Changed? |
|---|---|---|---|
| ios.bundleIdentifier | app.replit.issue11 | com.issue11.app | **YES, Dec 19** |
| android.package | com.issue11.app | com.issue11.app | no |
| name / slug / scheme | ISSUE11 / issue11 / issue11 | same | no |
| version | 1.0.0 | 1.0.0 | no |
| owner, extra.eas.projectId, updates, runtimeVersion | absent | absent (Dec 11 fact: none existed) | no |
| ios.buildNumber | absent (Launch manages it) | absent | no |

Note for the Manager: "bundleIdentifier must stay app.replit.issue11" is true for App Store Connect, RevenueCat and the signed build. It was never true for the text in app.json, which said com.issue11.app in every build that uploaded.

**Megan's question: is it the 2 app records in her Apple account?** Unlikely. The red box appears before the wizard reaches "Choose Apple app", it also appears for Google Play (nothing to do with Apple), and builds 3 to 6 uploaded on Dec 11 with both records already there. Keep both records; never delete one.

## 2. Fix plan (smallest first)

**Step 0, free, 2 minutes (Megan):** open the Publishing pane in a private Chrome window with no ad blocker, when the Replit Agent is idle (it was busy twice during this check). The App Store pane is an embedded Expo page; blockers can break it. If the red box is gone, stop here.

**Step 1, one Replit message (needs Megan's OK: it edits app.json, a protected file):** drafts/replit/2026-12-20-publish-fix-DRAFT.md. NOT sent.
- Put `ios.bundleIdentifier` back to `com.issue11.app` (one line; the state of builds 3 to 6). Update the 2 checks that assert the new value.
- Fix the 5 Expo patch mismatches (`expo install --fix`): expo 58.1.3 → ~58.1.4, expo-router 58.1.0 → ~58.1.1, expo-notifications 58.1.11 → ~58.1.12, expo-blur 58.0.6 → ~58.0.7, react-native-worklets 0.13.0 → 0.13.3. A mismatch like this crashed build 3 at launch.
- Add the 5-line launch guard (finding B2).
- Nothing in lib/membership.tsx, lib/membershipAccess.ts, components/Paywall.tsx or api-server/src/print/.
Then Megan: Republish → Publish to App Store → Select existing → ISSUE11 · app.replit.issue11.

**Step 2, if the red box is still there after step 1:** it is on Replit's side. Send the support form with: app "ISSUE11 Final", both store panes fail before a build, web publish fine, Expo Launch shows zero launches, last good App Store upload Dec 11 (builds 3 to 6), bundle ID text restored. I can draft that message.

**Protected files:** the fix touches app.json (protected). No payment code.

## 3. Code review of the redesign

### BLOCKER before App Store submission
- **B1. Real celebrity names in onboarding.** lib/capitalOnboardingFlow.ts l.10 to 18, `CAPITAL_MUSES`: Bella Hadid, Zendaya, Sabrina Carpenter, Hailey Bieber, Alix Earle, Dua Lipa, Kendall Jenner. Names only, no photos (Replit Agent, CapitalOnboarding.tsx l.1045 to 1125). Apple 5.2.1 (other people's names and likeness need permission) plus a legal risk outside Apple. Megan's design, so her call. Recommend: swap for style names (for example "The Model", "The Pop Star"); picking a muse only sets a cover style preset, so nothing else changes.
- **B2. One bad saved page can lock the app at launch (open since Dec 14, S1).** lib/store.tsx l.188 to 195: `relayoutBrokenCurrentIssuePages` runs inside loadStorage's one try; the catch at l.222 to 225 shows "We couldn't open your issue" and Retry runs the same code. Our ship bar, not an Apple rule, but a launch lockout in review is a 2.1 rejection. Fix: its own try/catch, keep the pages as they are on failure.
- **B3. 5 Expo version mismatches** (list above). Skill rule 5: versions must match exactly before a build.

### SHOULD FIX
- **S1. Payment files changed on Dec 19 without a logged OK.** Commit d1f0f1f: lib/membership.tsx (+221/-43), components/Paywall.tsx (+19). I read both: entitlement `member`, offering `offerings.all.default`, `purchasePackage` and `restorePurchases` are unchanged; added load-race guards, retry backoff, Restore working after a failed start, "Back to my cover" only when plans fail. Looks like an improvement, but it is protected code: Megan confirms she asked for it, and purchase + Restore must be re-tested on TestFlight.
- **S2. Hard paywall + offline.** app/_layout.tsx l.164: non-member → `<Paywall gate />`, no Close. Gate order is sound (storage error → loading → onboarding → name → paywall) and the membership check times out after 10 s, so no endless spinner. Onboarding completes at CapitalOnboarding.tsx l.550; a force-quit on the paywall reopens the paywall, no loop. Risk: a paying member who opens offline with no cached RevenueCat info sees the paywall with "Plans didn't load". Test in airplane mode on TestFlight.
- **S3. Streaks are now in the app; the rules say none.** components/V7MonthlyCalendarModal.tsx l.62, 151, 159, 162 and VisionBoardsPanels.tsx l.98, 532, 561: "N-day streak", "Week streak", "Next milestone / N active days in a streak". Wording is kind ("One rest day can bridge a gap in your streak. Your level and rewards stay yours."), no guilt lines found by grep. But a day streak that drops to 0 is a reset, and CLAUDE.md + replit.md say "no resets", "never streaks". Megan decides: keep (then update both rule files) or show only never-resetting totals. lib/rewards.ts itself is clean: real completed actions only, "no reroll, no countdown, no loss".
- **S4. replit.md is stale and Replit treats it as the source of truth.** Root replit.md still says bundle `com.issue11.app`, widgets on, Close shows a preview, the old A/B onboarding, "never streaks". The next Replit task may undo the redesign to obey it.
- **S5. Print ordering can stay hidden in the real App Store build.** lib/printBetaGuard.ts: print shows only if `ExpoApplication.getStoreEnvironmentAsync()` returns "production"; null hides it (printBetaPolicy). `expo-application` is not in package.json (it comes in through another package; autolinking does list it today). Safe for review, but if that call fails nobody can order a print. Add the direct dependency and verify on the first production build.
- **S6. Copy rules in the new onboarding** (lib/capitalOnboardingFlow.ts `CAPITAL_CAMPAIGNS`): "showed up for herself.", "took herself out." (rule: "you", never "she/her") and outcome-style lines "got the raise.", "sold out on launch day." (rule: no outcome promises). They are example cover lines. Megan's words, her call.
- **S7. Hidden diagnostics on the paywall.** components/Paywall.tsx `revealDiagnostics`: a 3 second press on the headline shows a "Diagnostics" alert after a crashed session, in production too. Good for TestFlight; remove or mention it in review notes before submission (2.3.1 hidden features).
- **S8. Privacy match: no new data leaving the phone found.** No analytics or tracking SDK; network code only in lib/catalogue.ts (read-only catalogue), lib/files.ts, lib/preload.ts plus the existing Editor and print API. Onboarding answers and the muse stay on the phone. Not checked: the api-server and the live issue11.app/privacy text line by line.

### NICE
- N1. Two finished Replit tasks are not merged: ref 45 (open Instagram Stories with the card) and ref 50 (Win screen headline clipping). Decide before the build; 50 is a pure bug fix.
- N2. Bundled assets are 62 MB (onboarding 18 MB). Fine for Apple; slower download.
- N3. app/_layout.tsx declares 9 stack screens; action-done, cover, finale, pages, print, weeks rely on defaults. Works; check their presentation on device.
- N4. lib/winLoop.ts imports `./actionSuggestions.ts` with the extension. Works, unusual.
- N5. assets/audio is an empty folder (v1 has no audio). Harmless.

## Suggestions
- **Recommended: a 1-line "do not change" list at the top of replit.md** (bundle ID text, version pins, the 6 protected paths). Why: the Dec 19 break came from a well-meant "alignment". Effort: 5 minutes, in the same Replit message.
- Add `expo install --check` to the validation workflow so a mismatch fails the run instead of waiting for build day. Effort: small.
- Ask the hired developer to log each change to protected files in docs/ with Megan's OK quoted. Effort: none in code.

## What I could not verify
- That the bundle ID text is the real cause: only undoing it (or Replit support) proves it.
- The Publishing pane's own error detail; Replit's status page.
- Anything on a device: purchase, Restore, icons, offline paywall, print.
- git history, test counts, expo config and autolinking output are the Replit Agent's answers.
- Files not read in full: CapitalOnboarding.tsx, store.tsx, VisionBoardsPanels.tsx, paywallLogic.ts, api-server.

## What Megan must do
1. Try step 0 (private window, no blocker).
2. Say OK (or not) to the fix message: it changes 1 line in app.json.
3. Decide B1 (celebrity names) and S3 (streaks).
4. Confirm she asked for the Dec 19 paywall/membership change (S1).

Sources: https://docs.replit.com/references/troubleshooting/mobile-app · https://status.expo.dev/ · https://replit.discourse.group/t/unable-to-publish-to-app-store/12044 · https://replit.discourse.group/t/publish-to-app-store-fails-with-unable-to-parse-url-expo-relative-url-in-embed-iframe/12045
