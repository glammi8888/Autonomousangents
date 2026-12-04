---
name: revenuecat-purchase-flow
description: Implement the RevenueCat purchase and restore flow. Use when the user asks to buy a package, purchase a subscription, fetch offerings, build the purchase logic behind a custom (hand-coded) paywall, handle purchase errors, detect user cancelled, or restore previous purchases on iOS, Android, Kotlin Multiplatform, Flutter, or React Native.
---

# purchase-flow: buy a package and restore purchases

Use this skill when the user wants to complete the purchase side of RevenueCat: fetch offerings, call `purchase`, deal with cancellation and errors, and expose a "Restore" action. It does not cover rendering a paywall UI (that lives in `paywall`) or gating features (that lives in `entitlements-gate`).

If the app has no paywall yet and the user has not asked for a custom one, settle how the paywall is built first (`integrate-revenuecat`, Section 5c). The default is a RevenueCat Paywall, which handles the purchase itself.

## 1. Detect the platform

Inspect the working directory and pick the **first** match, from top to bottom:

1. **React Native**: `package.json` has a `react-native-purchases` entry, or `react-native` as a dependency → read `platforms/react-native.md`. If `expo` is also a dependency, note it as an Expo project.
2. **Flutter**: `pubspec.yaml` exists at the project root → read `platforms/flutter.md`.
3. **Kotlin Multiplatform**: `build.gradle.kts` contains a `kotlin { … }` multiplatform source sets block, or depends on `com.revenuecat.purchases:purchases-kmp*` → read `platforms/kmp.md`.
4. **Android (native)**: `build.gradle(.kts)` applies `com.android.application` (and is not KMP) → read `platforms/android.md`.
5. **iOS (native)**: `Package.swift`, `*.xcodeproj`, `*.xcworkspace`, or `Podfile` at the project root → read `platforms/ios.md`.

If several match (e.g. an `ios/` folder inside a Flutter project), pick the **outermost** project, the one that owns the build. If still ambiguous, ask the user which platform they want to configure.

## 2. Shared concepts (all platforms)

- **Flow.** Call `getOfferings()`, pick a `Package` from the current offering, call `purchase(package)`. When it completes successfully, the returned `customerInfo` already reflects the purchase. Read `customerInfo.entitlements.active["<id>"]` to confirm access.
- **User cancellation is not an application error.** Each SDK surfaces it differently: iOS throws a `purchaseCancelledError` code, Android throws a `PurchasesException` with `PurchasesErrorCode.PurchaseCancelledError`, Flutter surfaces a `PlatformException` with that same code, React Native rejects with `e.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR` (`e.userCancelled` still works but is deprecated). Return silently in this case. Do not show an alert.
- **Errors worth messaging.** Payment declined, network errors, store unavailable, receipt already in use. Everything else should be logged and let the user try again. Never silently succeed when the purchase actually failed.
- **Do not unlock content inside the purchase callback.** Refresh customer info and let your entitlements listener (see `entitlements-gate`) flip the gated UI. This keeps one source of truth for access and avoids drift between the purchase path and the restore path.
- **`restorePurchases()` is a user action, not an automatic step.** It asks the store for the current receipt and syncs it to RevenueCat. Expose it from a visible "Restore purchases" button on the paywall and/or settings screen. Legal requirements on iOS mandate such a button.
- **One purchase at a time.** Disable the paywall buy buttons while a purchase is in flight to prevent double charges.

## 3. Implementation

Read the platform file that matches detection:

- `platforms/ios.md`
- `platforms/android.md`
- `platforms/kmp.md`
- `platforms/flutter.md`
- `platforms/react-native.md`

Each platform file contains a complete purchase function and a restore function.

## 4. Verify

Do not claim the flow works until:

1. A sandbox purchase of the current offering's package succeeds end to end, and the user's entitlement flips to active.
2. Cancelling the store sheet does not show an error alert and does not leave the UI in a loading state.
3. A second purchase attempt for the same active subscription is handled cleanly (StoreKit / Play Billing will surface a `productAlreadyPurchased` / `receiptAlreadyInUse` path; the flow should not crash).
4. The restore button, on a fresh install signed in to the same store account, restores the entitlement and updates the UI.

## ISSUE11 overrides (added Dec 4, 2026 by the OPS install worker; these win over everything above)

Source: github.com/RevenueCat/ai-toolkit, plugin revenuecat 2.6.1, MIT (RevenueCat), pinned sha cf3d9b4fc973a2541611e15e5ea6ccee109192c1. Installed: SKILL.md, platforms/ios.md, platforms/react-native.md. Not installed: android/flutter/kmp platform files, the MCP server (.mcp.json, mcp.json), plugin manifests, other toolkit skills.

1. The ISSUE11 app lives in Replit (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, "ISSUE11 Final"). Read it only through the Replit connector's read tools. Never send Replit an update or any change without Megan's OK.
2. Never run `npx`, `npm install`, `curl`, `eas build`, `eas submit`, `eas update`, fastlane, or any App Store Connect or RevenueCat write. Commands above are reference only: quote them in a brief, never run them.
3. No MCP connections (no Expo MCP, no RevenueCat MCP, no other server this skill mentions).
4. Production Safety Rule: Megan publishes and submits. Agents check, draft and report.
5. Copy rules for any user-facing text: talk to "you"; say "action", never "move"; no em dashes; call the AI "an AI provider".
6. Never read, print or commit secrets, keys or `.env` values. Name them only.
7. Sibling skills are installed under ISSUE11 names: `entitlements-gate` = `revenuecat-entitlements-gate`; `paywall` = `revenuecat-paywall`; `purchase-flow` = `revenuecat-purchase-flow`; `testing-purchases` = `revenuecat-testing-purchases`; `troubleshooting` = `revenuecat-troubleshooting`; `identify-user` = `revenuecat-identify-user`; `integrate-revenuecat` = `revenuecat-integrate`; `customer-center` = `revenuecat-customer-center`. `cli`, `paywall-design`, `project-setup`, `product-store-state`, `sdk-compatibility` and the rest of the toolkit are not installed.
8. No RevenueCat MCP and no `rc` CLI here: every MCP tool or `rc` command above is unavailable. For dashboard facts, ask Megan for a screenshot or read the docs at revenuecat.com/docs (read only).
9. Only the iOS and React Native platform files are installed (`platforms/ios.md`, `platforms/react-native.md`). Links to android, flutter and kmp files are dead on purpose.
10. RevenueCat, subscriptions and payments always need Megan's approval of the spec before building and of the result before merging (CLAUDE.md rule 4). Never create, edit or delete products, entitlements, offerings or paywalls.
11. Public SDK keys (`appl_`, `test_`) are named, never pasted. The secret key (`sk_`) never goes near the app, the repo or a chat.
