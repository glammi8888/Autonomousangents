# DRAFT, NOT SENT: publish fix (round 1 of 3). Needs Megan's OK first: item 1 edits app.json (protected).

Why: both store panes fail before a build since Dec 19. Diagnosis: drafts/replit/2026-12-20-publish-diagnosis.md. No screens change, so no design source is needed.

## Message for Replit (paste as one message)

Small release fix. Change only what is listed. Do not touch lib/membership.tsx, lib/membershipAccess.ts, lib/billingTerms.ts, components/Paywall.tsx, components/CapitalOnboarding.tsx, artifacts/api-server/src/print/, or any design, copy or layout.

1. artifacts/issue11/app.json: set expo.ios.bundleIdentifier back to "com.issue11.app" (the value used for App Store builds 1.0.0 (3) to (6)). Change nothing else in app.json. Reason: Replit ties the bundle ID of the first publish to the project; commit a43f4c4 changed it and publishing has failed since. The signed app stays app.replit.issue11 (Launch sets that), so App Store Connect and RevenueCat need no change.
2. Update the checks that assert the other value so they expect "com.issue11.app" in app.json: artifacts/issue11/scripts/ios-testflight-preflight.cjs and any test in artifacts/issue11/tests/. Add one comment there: "app.json keeps com.issue11.app; Launch signs as app.replit.issue11. Never change this line."
3. In artifacts/issue11 run `npx expo install --fix`, then `npx expo install --check` and `npx expo-doctor`, until both are clean. Expected: expo ~58.1.4, expo-router ~58.1.1, expo-notifications ~58.1.12, expo-blur ~58.0.7, react-native-worklets 0.13.3. Keep react-native-purchases at exactly 11.1.1. Do not upgrade the Expo SDK or anything not flagged.
4. artifacts/issue11/lib/store.tsx, loadStorage (about l.188 to 195): wrap the relayoutBrokenCurrentIssuePages call in its own try/catch. If it throws, keep the pages exactly as loaded and continue. A layout error must never show "We couldn't open your issue". Add one test with a page that has no photos list and no words.
5. replit.md, top of the file, add: "Never change: app.json ios.bundleIdentifier (com.issue11.app), version pins, and the protected files, without the owner's written OK."
6. Write artifacts/issue11/docs/2026-12-20-publish-fix.md with: the app.json diff, the raw output of `expo install --check` and `expo-doctor`, typecheck and test summary lines, and `git diff --stat` for this change.

Save everything. Don't publish.

## After Replit answers (Dev Lead)
Confirm it landed (timeUpdated, the docs file, app.json line 12, package.json versions) before telling Megan to Republish → Publish to App Store → Select existing → ISSUE11 · app.replit.issue11.
