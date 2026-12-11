# Build fix: no widget in v1 + bundle ID facts (Dev Lead, Dec 11, 2026)

Megan, Dec 11: "ok no widget for v1 then". Failure: Expo Launch workflow 01a26422-ca9a-77a3-bb42-de366cac7e1e, xcodebuild archive, `Signing for "Issue11Widgets" requires a development team`. Sent: drafts/replit/2026-12-11-build-fix-no-widgets-SENT.md (round 1). Replit results: artifacts/issue11/docs/2026-12-11-no-widgets.md. Skills: expo-app-stores, app-store-review, react-native-best-practices, graphify (graphs/app).

## Step 1: what was found (read-only)
- app.json had: plugin "./plugins/withIssue11Widgets", extra.eas.build.experimental.ios.appExtensions (Issue11Widgets, com.issue11.app.Issue11Widgets), ios.entitlements application-groups ["group.com.issue11.app"].
- App Group used only by the widget (Replit: app.json, withIssue11Widgets.js, lib/widgetSnapshot.ts); icons plugin, storage, notifications, RevenueCat don't use it.
- **User-facing widget mentions: none** in app/, components/, lib/ (only "home screen" lines about the app icon picker and the 404 screen). Nothing hidden, no copy changed, onboarding untouched.
- Store drafts: drafts/aso/ASO-BRIEF-for-skill.md:23 and 2026-11-12-description-v1.md:128 already list widgets as not in V1. "vision board widget" appears only as a keyword research row (not in a listing draft).

## Step 2 + 4: change, verified by reading main
| Check | Result | Evidence |
|---|---|---|
| Widget plugin removed | done | app.json plugins: expo-router, expo-notifications, expo-image-picker, expo-sharing, expo-asset, ./plugins/withIssue11Icons |
| appExtensions removed | done | no "extra" block left (it held only the extension) |
| App Group entitlement removed | done | no ios.entitlements |
| Nothing else changed | done | bundleIdentifier "com.issue11.app", version "1.0.0", infoPlist, privacyManifests, icons plugin, android identical (diff in the results file matches the file I read) |
| JS handles the missing bridge | done | lib/widgets.ts `WIDGETS_AVAILABLE = false`; syncWidgetSnapshot / clearWidgetSnapshot return early, no native call, no log |
| Widget code kept for later | done | plugins/withIssue11Widgets.js, lib/widgetSnapshot.ts kept |
| Tests | done | tests/widgets.test.cjs now asserts no plugin, no appExtensions, no App Group, flag false; app 209/209, typecheck 0 |
| Protected files | done | changed: app.json, lib/widgets.ts, tests/widgets.test.cjs, doc. No Paywall, membership, print, StoryShareSheet; react-native-purchases still 11.1.1 (not touched) |

## Step 3: bundle ID facts (critical for subscriptions)
- **The Launch build is signed and uploaded as `app.replit.issue11`**, not app.json's `com.issue11.app`. Evidence (Replit, from the fastlane log): `Detected provisioning profile mapping: {"app.replit.issue11": ...}`. Launch effectively overrides ios.bundleIdentifier with its project-bound ID; per Replit's docs the bundle ID chosen at the first Launch publish is permanent for that Replit project.
- Replit cannot see which App Store Connect app record or which RevenueCat app config is linked.
- For issue11_yearly / issue11_monthly to load in this build: the App Store Connect app with bundle ID **app.replit.issue11** must own both subscriptions, and the RevenueCat iOS app behind EXPO_PUBLIC_REVENUECAT_IOS_KEY must have bundle ID **app.replit.issue11**, with the products attached to entitlement "member" and the current offering. If they were created under com.issue11.app, the paywall shows no plans (and Apple rejects for 2.1 / 3.1.2).
- No bundle ID was changed.

## What Megan must do
1. In App Store Connect -> the app -> App Information: confirm the Bundle ID is app.replit.issue11 and that issue11_yearly + issue11_monthly sit on that app.
2. In RevenueCat -> the iOS app: confirm the bundle ID is app.replit.issue11.
3. If both match: republish + build. If either says com.issue11.app: stop and tell OPS before building (the fix is in the dashboards or the Launch setup, Megan's call).
