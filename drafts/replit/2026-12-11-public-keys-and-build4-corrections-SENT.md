# SENT to Replit, Dec 11, 2026, about 20:35 UTC (Dev Lead). Round 2 of 3 for the build 4 fixes; round 1 for the key fix.

Approval: Megan "ok" (lessons.md, Dec 11, "APPROVED: key fix"). One message, two parts.

PART 1 = the message in 2026-12-11-public-keys-in-build-PROMPT.md (4 public values in app.json expo.extra, one-line fallbacks in lib/membership.tsx line 13, lib/catalogue.ts, lib/editorEndpoint.ts, secrets test, expo config proof with names only, .env question).

PART 2 = corrections after reading round 1 code:
- A. lib/displayText.ts raised lineHeight 0.94x -> 1.08x (about 15 % looser headlines = design change). Screenshots show only line 1 is clipped. Correction: leave lineHeight as designed; top guard only, ascentPad = ceil(fontSize * 0.16) with equal negative marginTop; test updated.
- B. Breadcrumbs also on tab press, tab mount, paywall open/close, notify.reschedule (names only).
- C. Report only: every ObjC module and its queue (New Architecture gives each legacy module without methodQueue its own serial queue), which are called on tab change, paywall Modal, StatusBar style change, native-driver Animated, KeyboardProvider; most likely crash module + confidence.

Fences: Paywall purchase logic, membershipAccess.ts, membership.tsx except line 13, api-server, onboarding, copy, package.json + lockfile. Ends "Save everything. Don't publish."

## Round 3 of 3 (sent about 20:50 UTC, Dev Lead): JS error capture
Why: Replit's module audit (docs/2026-12-11-public-keys-in-build.md, 2C) says the crash signature fits an unhandled JS exception sent through RCTExceptionsManager.reportException -> RCTFatal on React Native's shared serial queue (about 65 %), not AsyncStorage. The crash log never holds the JS message.
Sent: recordError() in lib/breadcrumbs.ts (name + message + 2 stack lines, 300 characters, on device only); ErrorUtils global handler in app/_layout.tsx that records then calls the default handler; ErrorBoundary records too; hidden reveal by a 3 second long-press on the Home tab (Alert) because the You tab itself crashed; tests; a true/false-only prefix check of app.json extra; git diff stat of the protected files; expo install --check + expo-doctor. Fences as before. Ends "Save everything. Don't publish."
No further Replit round for this feature without OPS/Megan.
