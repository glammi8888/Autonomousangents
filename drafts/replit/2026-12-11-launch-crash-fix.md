# TestFlight launch crash fix + native-build readiness audit (Dev Lead, Dec 11, 2026)

Megan: "right when i opened it" · "and let's make sure there aren't any other bugs". Crash log (build 1.0.0 (3), app.replit.issue11): `DYLD 4 Symbol missing · _OBJC_CLASS_$_RCTStatusBarAppearance · Referenced from ExpoModulesCore.framework · Expected in React.framework`.
Sent: drafts/replit/2026-12-11-launch-crash-fix-SENT.md (round 1). Replit results: artifacts/issue11/docs/2026-12-11-launch-crash-fix.md (all command output pasted). Skills: expo-upgrade, expo-app-stores, react-native-best-practices, review-ready-precheck, app-store-review, graphify.

## Root cause
react-native was 0.88.0 while expo resolved to 58.0.26 and SDK 58.1 expects react-native **0.88.2**. The precompiled ExpoModulesCore was built against 0.88.2 (which has RCTStatusBarAppearance); the precompiled React.framework 0.88.0 does not export it. `expo install --check` listed 14 mismatches before the fix.

## What changed (main, read by me in app.json; versions from Replit's command output)
- react-native 0.88.0 -> 0.88.2 · expo ~58.0.16 (58.0.26) -> ~58.1.2 · expo-file-system ~58.0.14 -> ~58.0.17 · expo-notifications ~58.1.9 -> ~58.1.11 · expo-image -> ~58.0.19 · expo-router -> ~58.0.35 · expo-splash-screen -> ~58.0.15 · expo-status-bar -> ~58.0.6 · expo-web-browser -> ~58.1.0 · expo-glass-effect -> ~58.0.6 · react-native-safe-area-context ~5.10.1 -> ~5.11.1 · react-native-screens ~4.30 -> ~4.31.0 · react-native-view-shot ^6.4.0 -> 6.1.1 (SDK expected; captureRef with result 'tmpfile' still exported) · @types/react-dom -> ~19.3.0 · expo-build-properties new ~58.0.12. react-native-purchases stays 11.1.1.
- app.json: added `["expo-build-properties", { "ios": { "buildReactNativeFromSource": true, "usePrecompiledModules": false } }]` (belt and braces: React Native and Expo modules compiled from the same sources; costs build time). Everything else identical (key order reformatted only). Widget plugin still out. bundleIdentifier unchanged.
- Changed files: package.json, pnpm-lock.yaml, app.json, doc. No protected file.

## Evidence the symbol will exist
- node_modules/react-native (0.88.2) React/Base/RCTStatusBarAppearance.h:15 `@interface RCTStatusBarAppearance`, .mm:17 `@implementation`.
- Temp prebuild: Podfile.properties.json `ios.buildReactNativeFromSource: "true"`, `EXPO_USE_PRECOMPILED_MODULES: "false"`; Podfile lines 18-19 set RCT_USE_RN_DEP=0 and RCT_USE_PREBUILT_RNCORE=0. Temp ios/ deleted.
- Post-fix `expo install --check`: "Dependencies are up to date". Only TestFlight can prove the launch.

## Native-build readiness audit
| Check | Result | Fixed or needs Megan |
|---|---|---|
| expo-doctor / expo install --check | 14 mismatches before, "up to date" after | fixed |
| pnpm peer warnings | only @react-native/metro-config missing peer; metro.config.js uses expo/metro-config, so harmless | none |
| reanimated 4.7.1 + worklets 0.13.0 | matching pair (reanimated peer "worklets 0.13.x", "react-native 0.86 - 0.88") | ok |
| keyboard-controller 1.22.7, gesture-handler, svg, async-storage | peers satisfied (keyboard-controller: RN "*", reanimated >=3) | ok |
| react-native-purchases 11.1.1 | legacy ObjC module, no codegenConfig; runs via the New Architecture interop layer; peer RN >= 0.80. Pod install passed in build 2 | ok, proven only on TestFlight (paywall plans load) |
| Native modules in devDependencies | autolinking in build 2 linked them (ExpoModulesCore, React, worklets frameworks present in the crash log's app); not moved | ok (proven by the crash log's framework list) |
| app.json plugins | expo-router, notifications, image-picker, sharing, asset, icons, build-properties. Photo strings set manually in infoPlist (media-library needs no extra plugin); fonts load at runtime | ok |
| Info.plist strings | NSPhotoLibraryUsageDescription + NSPhotoLibraryAddUsageDescription present and honest; camera off; notifications need no string; scheme "issue11" for issue11://print | ok |
| Startup JS | membership.tsx configure only when key starts with appl_ and inside try/catch; widgets gated off; dev preview + sample code gated on __DEV__ | ok |
| Env at build time | EXPO_PUBLIC_DOMAIN in .replit [userenv.production] (issue-11-final.replit.app). EXPO_PUBLIC_REVENUECAT_IOS_KEY, EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY are workspace Secrets; Replit cannot confirm they reach the Launch build | **needs Megan** |
| Icons plugin log | Launch run kept 0 log lines; cannot confirm | proven only on TestFlight (pick an icon in onboarding) |
| babel-plugin-react-compiler beta (Jan 2025) on React 19.3 | not flagged by expo-doctor; cannot prove release behavior statically | TestFlight smoke test |

## What Megan must do before building
1. Replit -> Publishing -> Adjust settings -> Production app secrets: make sure EXPO_PUBLIC_REVENUECAT_IOS_KEY, EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY are there (names only; the Publishing pane said "RevenueCat project ID is not set"). Without the RevenueCat key the paywall shows no plans and Apple rejects.
2. Bundle ID check from the earlier note still stands (App Store Connect + RevenueCat on app.replit.issue11).
3. Republish + build. Then a 5-minute TestFlight smoke test: opens, onboarding icon pick, paywall shows 2 plans with prices, Restore, Story share, Save image, PDF download.
