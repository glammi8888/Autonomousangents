# Build 4 fix round (PREPARED, not sent; Dev Lead, Dec 11, 2026)

Evidence: crash logs scratchpad crash2/crash3 (read as text), screenshots drafts/replit/testflight-build4/01..06 (looked at each). Notes: drafts/replit/2026-12-11-build4-paywall-tabs-investigation.md.

## Crash analysis (both logs identical)
`EXC_CRASH (SIGABRT)`, crashed thread = a libdispatch serial-queue worker (NOT thread 0 / main), Last Exception Backtrace: `objc_exception_throw` <- `ObjCTurboModule::performVoidMethodInvocation` (RCTTurboModule.mm:544) <- `_dispatch_lane_serial_drain`. So: a legacy ObjC module method that returns void (callback or promise style) ran on that module's OWN background serial queue and threw an NSException. No reason string in the log.
Which modules run on a background serial queue (Replit, read from node_modules):
- **@react-native-async-storage/async-storage 2.2.0: own serial queue `com.facebook.react.AsyncLocalStorageQueue`** (RNCAsyncStorage.mm:218, 456-459). Methods multiGet / multiSet / multiRemove / multiMerge are void + callback. **Top suspect (medium confidence):** a write whose value or key is not a string (undefined/null/number/object) reaches native as NSNull/NSNumber and throws (unrecognized selector / invalid argument). AsyncStorage's JS only warns on non-string input; release builds do not stop it. Writes happen on every store change, paywall open (recordPaywall) and tab/screen state, which fits "crashes when I open a tab" and "7 seconds after launch".
- react-native-view-shot 6.1.1: UIManager background queue (RNViewShot.mm:26-29). Only runs on Share / Save image, so it does not fit these crashes (low).
- Core RCTNetworking (fetch) also runs on its own queue; a non-string header value or malformed request could throw (low-medium; check the You tab and Issue tab fetches).
Ruled out (high confidence): **Issue11Icons** uses `methodQueue = dispatch_get_main_queue()` and `requiresMainQueueSetup YES` (plugins/withIssue11Icons.js bridge), so it cannot crash on a background queue; **RNPurchases** methodQueue is the main queue (RNPurchases.m:36-37). Note for later: RNPurchases getOfferings / getCustomerInfo / checkTrialOrIntroductoryPriceEligibility do not check isConfigured (RNPurchases.m:127, 258, 291); membership.tsx only calls them after configure, so fine today.

## Paywall (06 screenshot)
Paywall renders, is closable, Restore / Terms (EULA) / Privacy present; only the offerings fetch fails. The no-key case and the empty-offering case show the same message (membership.tsx sets "Plans didn't load..." for both), so the screenshot cannot tell them apart. RevenueCat -> Customers (new anonymous customer after opening the app) tells Megan whether the key is in the build.
**Diagnostic proposal (needs Megan's OK, protected files, NOT in the message below):** in TestFlight/dev builds only, one small grey code under the error: RC-1 no key in build · RC-2 no offering "default" · RC-3 offering has 0 packages after the filter · RC-4 fetch failed/timeout. No purchase logic change.

## Product note (needs Megan's OK, not in the message)
Megan: "the Home Screen is incorrect, those are not the screens I designed" = LimitedPreview. Smallest option: a non-member sees HER Home design (MemberHome) read-only behind the paywall, with "Become a member" where actions would start; LimitedPreview retired. Alternative: keep LimitedPreview but restyle it 1:1 to her Home. Recommend the first (one design, less to maintain, matches what she drew).

---

## MESSAGE TO REPLIT (proposed)

TestFlight build 1.0.0 (4) fixes, MAIN workspace. Approved by the owner. Change only what is listed. Results with every changed file in artifacts/issue11/docs/2026-12-11-build4-fixes.md.

A. Crash (both crash logs): NSException thrown inside a legacy ObjC module method on that module's own background serial queue (ObjCTurboModule::performVoidMethodInvocation, RCTTurboModule.mm:544, `_dispatch_lane_serial_drain`), when a non-member opens the Issue or You tab (once 7 s after launch). Issue11Icons and RNPurchases run on the main queue, so they are ruled out. The only app-reachable modules on their own background queue are AsyncStorage (com.facebook.react.AsyncLocalStorageQueue) and RCTNetworking (fetch).
1. Find every AsyncStorage call (setItem, multiSet, mergeItem, multiMerge, removeItem, multiRemove, getItem, multiGet) in artifacts/issue11 (lib/store.tsx and any other file). List them with file:line in the results. Route all writes through one helper that only ever passes string keys and string values (JSON.stringify objects, skip undefined/null with removeItem, never pass a number or an object). Add a test that fails if any file calls AsyncStorage.setItem/multiSet directly instead of the helper.
2. Find every fetch on the Home, Issue, You, Explore and Journal tabs and the paywall (react-query hooks, api-client, Supabase, print config): make sure the URL is a valid absolute https URL and every header value is a string; list them.
3. Report which of these runs when a non-member taps the Issue tab, the You tab, Explore/Journal (paywall opens), and in the first 10 seconds after launch.
4. Add `NSSetUncaughtExceptionHandler` via a tiny config plugin? NO. Do not add native code. Instead, if you can find the exact throwing call, say so with confidence; otherwise say which of 1 or 2 you fixed and why.

B. Onboarding full-bleed photo (owner's screenshot 01, "What should we call our cover star?"): the photo and its gradient stop about 64 pt above the bottom and a black band shows behind "Next". Make the background photo + gradient cover the whole window (StyleSheet.absoluteFill on the root, not the safe-area or KeyboardAvoidingView content), including the home-indicator area, on EVERY onboarding screen with this full-bleed layout, keyboard open and closed. No change to order, copy, sizes or anything else in onboarding.

C. Display text clipped at the top on native iOS (screenshots 02-05: the quote screens, "You know the life you want.", "Your magazine is your first step."; line 2+ is cut). Cause: lineHeight below the font's ascent+descent (about 0.92 to 0.95 x fontSize) clips glyph tops on iOS. Fix ONCE in the shared Text component / display styles (components/ui.tsx T variants and any shared display style), keeping the designed visual spacing: keep the tight lineHeight but stop the clip, for example by raising lineHeight to the font's real line height and pulling lines together with the same visual result, or adding a top padding equal to the missing ascent with an equal negative marginTop. Verify multi-line. Apply to every display style: onboarding headlines and quotes, Home cover line (46/43), section headlines (30/28, 40/38), issue headline (34/32), page count (56/53), the paywall headline ("Gorgeous, gifted & well paid."; style only, no Paywall logic), "You did it!". List every style changed. Add a test: no display Text style may have lineHeight < fontSize without the guard. Replit cannot run a native build: say so; the proof is the next TestFlight build.

D. Do not touch: Paywall purchase logic, lib/membership.tsx, lib/membershipAccess.ts, onboarding order/copy, api-server, app.json (keep expo-build-properties and no widget), react-native-purchases 11.1.1. No new copy. Typecheck 0, all app tests pass.

Save everything. Don't publish.
