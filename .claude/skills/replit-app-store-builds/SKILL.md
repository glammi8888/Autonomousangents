---
name: replit-app-store-builds
description: ISSUE11's hard-won rules for shipping the Replit-built Expo app to TestFlight and the App Store with Replit's "Publish to App Store" (Expo Launch). Load before any Replit build, TestFlight test, App Store submission, crash investigation or "Plans didn't load" / paywall problem. Written from the Dec 10-11, 2026 launch; every rule cost a failed build or a crash to learn.
---

# Replit App Store builds (Expo Launch): ISSUE11 rules

Written Dec 11, 2026 by OPS after builds 1-4 of ISSUE11 1.0.0. Megan asked for it ("we should write it in a note or create a replit skill that mentions that").

## 1. Secrets do NOT reach the iPhone app
- Replit Secrets and Publishing → Production app secrets reach the **server** only (print, Stripe, the Editor API).
- The iPhone app is built on Expo's servers by "Publish to App Store". Its `EXPO_PUBLIC_*` values are baked into the app at build time, and Launch does **not** pass Replit Secrets to that build (Replit's docs don't say so; build 4 proved it: RevenueCat showed 0 customers, paywall said "Plans didn't load").
- The Replit preview DOES get the secrets (the dev script injects them), so the preview hides this bug.
- Fix: put the **public** client values in `artifacts/issue11/app.json` → `expo.extra` and read them with a fallback `process.env.EXPO_PUBLIC_X || Constants.expoConfig?.extra?.x`. Public only: RevenueCat public SDK key (`appl_`), Supabase URL + publishable key (`sb_publishable_`), API domain. Never `sk_`, `rk_`, Lulu, Stripe or any server secret in the app. Keep a test that blocks secrets in `extra`.

## 2. The paywall never works in the preview
- Web and Expo Go switch the store off by design (`lib/membership.tsx` `available`). "Plans didn't load" in the preview is expected. Test the paywall only on TestFlight (purchases there are free sandbox purchases).
- "Plans didn't load" on TestFlight with 0 RevenueCat customers = the key is missing from the build (rule 1). With customers but no plans = Apple side (Paid Apps agreement, subscription status, bundle ID).
- Replit's Publishing warning "RevenueCat project ID is not set" is only for Replit's optional sync tool. It does not affect the app.

## 3. Choose the existing Apple app
- In the Launch wizard, step 3 "Choose Apple app": always **Select existing → ISSUE11 · app.replit.issue11**. "Create new" made a duplicate record (ISSUE-- (945ca3)).
- Launch signs with the bundle ID `app.replit.issue11` (tied to the Replit project forever), whatever app.json says. App Store Connect's ISSUE11 record and RevenueCat's App Store app were switched to `app.replit.issue11` on Dec 11. The old Replit record was parked on `com.issue11.spare`. Never delete an App Store Connect record: deleting does not free its bundle ID.
- Apple lets you change a record's bundle ID only until its first build is uploaded.

## 4. What Launch can't do
- **App extensions (widgets)**: Launch only provisions the main app, so a widget extension fails signing ("requires a development team"). v1.0 ships without the widget; bringing it back needs its own signing setup.
- **Over-the-air updates**: not set up (no expo-updates, no EAS project). Every fix goes through a new build + App Review.
- Launch builds from the **published** checkpoint: always Republish first, then Publish to App Store. Builds take up to 45+ minutes (longer since React Native is built from source).

## 5. Versions must match Expo exactly
- Build 3 crashed at launch: `DYLD Symbol missing: _OBJC_CLASS_$_RCTStatusBarAppearance` because react-native was 0.88.0 while Expo SDK 58.1 expects 0.88.2. Fixed with `npx expo install --fix` + `expo-build-properties` `buildReactNativeFromSource: true`.
- Before every build, ask Replit to run `npx expo install --check` and `npx expo-doctor` and fix every mismatch.
- Build 1 failed at pod install: react-native-purchases 12.0.0 needs a pod that isn't on CocoaPods. Pinned to 11.1.1 (Megan's OK). Check that native SDK versions exist before build day.

## 6. Native-only bugs the preview never shows
- Big display text with lineHeight < font size gets its letter tops clipped on iPhone (fine on web). Use the shared clipping guard.
- Full-bleed photos must cover the whole window, including the home-indicator area.
- A crash inside an Objective-C native module (log shows `ObjCTurboModule::performVoidMethodInvocation`, SIGABRT on a background queue) bypasses the ErrorBoundary. Suspect bad arguments to AsyncStorage or other legacy modules first; validate arguments in JS.

## 7. Reading crashes
- Megan taps **Share** on the iOS crash pop-up. Then App Store Connect → ISSUE11 → TestFlight → **Crashes** → open the entry → cloud icon → download the zip → send it to OPS. The `.crash` file names the cause.
- TestFlight screenshots + comments also arrive as zips (Feedback → Screenshots). The zip holds `feedback.json` (her comment) + `screenshot_01.jpg`.

## 8. Order of a release (do it days before a launch date, not the night before)
1. Replit: expo check + doctor clean, tests pass, protected files untouched.
2. Megan: Republish → Publish to App Store (Select existing → ISSUE11) → "Launch to testers".
3. TestFlight: app opens; onboarding; paywall shows plans; test purchase + Restore; every tab as member and non-member; open/close paywall twice; Share + Save image; print.
4. Submit with "Automatically release after App Review, no earlier than" the launch date.

## Rules that still apply
Agents never publish, build, submit or merge; Megan does. Never print or paste secret values. Every Replit message ends "Save everything. Don't publish."
