# Build 1.0.0 (4): empty paywall + non-member tab crashes (Dev Lead, Dec 11, 2026, read-only)

Megan: "The paywall isn't working, and because of that the app is loading the wrong app (old screens) which crashes when i try to open ISSUE, EXPLORE or YOU or JOURNAL" · "Well in replit it does show a warning about revenuecat so i assume there is an issue there". No Replit change sent. Skills: revenuecat-troubleshooting, revenuecat-testing-purchases, react-native-best-practices, expo-router, expo-native-ui, graphify.

## Problem 1: paywall shows no plans
Code (protected, read only): lib/membership.tsx:13-15 `available` = iOS + not Expo Go + key starts with "appl_"; configure inside try/catch (l.36-40); plans = `offerings.all.default` packages with priceString + subscriptionPeriod + packageKind (l.44-45). lib/billingTerms.ts packageKind accepts product id issue11_yearly/issue11_monthly or package type ANNUAL/MONTHLY, so valid packages are not dropped.
Publishing-pane warning: **not the cause.** Replit: it is REVENUECAT_PROJECT_ID, a non-secret env var used only by Replit's optional "Sync RevenueCat to App Store Connect" tool; the app never reads it and Launch does not swap keys. Safe to set (RevenueCat -> Project Settings -> General -> Project ID, as a Shared env var) only to clear the notice. Replit cannot see which EXPO_PUBLIC_* names reached build 4 (Launch keeps 0 log lines) and may not read secret values.
Ranked causes:
1. **App Store side not serving the products to app.replit.issue11 yet** (bundle ID changed today): Paid Apps agreement not Active, subscriptions not "Ready to Submit" (missing localization, price, review screenshot, or group localization), or same-day propagation. StoreKit then returns no products and RevenueCat's offering has 0 packages.
2. **RevenueCat config:** iOS app bundle ID / App Store Connect API key (In-App Purchase key .p8) or shared secret not set after the bundle change; products not imported, not attached to entitlement "member" and offering identifier not exactly "default".
3. **Key not inlined in the Launch build** (Production app secrets): then `available` is false and the paywall shows "Plans didn't load..." instantly, with no network call.
Checks for Megan (5 minutes):
- RevenueCat -> Customers: open the app once on TestFlight, then look for a new anonymous customer (or Project -> Overview "last seen"). **A new customer = the key is in the build** (rules out 3).
- RevenueCat -> Products: issue11_yearly + issue11_monthly show status "Ready" (not "Could not check"); Entitlements -> member has both; Offerings -> the identifier is exactly `default`, marked Current, with 2 packages; App settings -> bundle ID app.replit.issue11 and the In-App Purchase key uploaded.
- App Store Connect -> Business -> Agreements: Paid Apps = Active. App -> Subscriptions -> group: has a localization; each subscription "Ready to Submit" with price, localization and review screenshot.
- If all green: wait a few hours after today's bundle change and retry on TestFlight.

## Problem 2: crashes on Issue, Explore, Journal, You (non-member)
Code facts: Home and Issue both render the same `LimitedPreview` for non-members (index.tsx:53-56, issue.tsx:39-42). Explore and Journal are wrapped in `MemberGate` (LimitedPreview.tsx:63-67), but the tab bar never navigates there for non-members: AppTabBar `onPress` opens the paywall modal instead (`openPaywall(); return;`). You renders its normal screen. So the common action is not a screen's content: it is **opening a second tab (navigation) or presenting the paywall Modal**. A JS render error would show the ErrorBoundary, not close the app.
Ranked causes:
1. **Native crash in navigation / modal presentation after today's native changes** (react-native-screens ~4.30 -> ~4.31.0, expo-router -> ~58.0.35, RN 0.88.2 built from source; RN's Fabric modal host is the code that uses RCTStatusBarAppearance). Crash-log signature: crashed thread with `RNSScreen`/`RNScreens`/`RNSScreenStack` frames, or `RCTFabricModalHostViewController` / `RCTModalHostView`.
2. **Uncaught JS exception outside render** (event handler or promise, e.g. in the paywall Modal's purchase setup or a tab press) -> release builds call RCTFatal and abort. Signature: `EXC_CRASH (SIGABRT)` with `RCTFatal` / "Unhandled JS Exception: <message>" in the last exception backtrace; the message names the cause.
3. A native view inside the Paywall (react-native-svg in components/Paywall.tsx:2, expo-symbols via AppIcon) failing to mount. Signature: `RNSVG*` or `ExpoSymbols`/`SymbolView` frames. Lower: Home already renders AppIcon and the tab bar fine.
Product logic: a non-member should land on Home (LimitedPreview) with the paywall closable; Apple's reviewer will close the paywall and tap every tab, so these taps must never crash.
Smallest fix proposal (NOT sent; depends on the crash signature):
- If 1: pin react-native-screens back to the build-3-era 4.30.x only if Expo allows, or keep 4.31 and set `presentationStyle` of the paywall Modal to "pageSheet"; decide after the frames are known.
- If 2: wrap the paywall open + tab press path so a thrown error becomes the existing "Plans didn't load" state (touches Paywall/membership: Megan's OK first).
- In both cases add a TestFlight smoke list: tap all 5 tabs as a non-member, open and close the paywall twice.
