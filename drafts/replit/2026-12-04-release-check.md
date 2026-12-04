# ISSUE11 release check (Replit build, read-only) · Dec 4, 2026
🛠 Dev Lead · skills: expo-app-stores (installed today, iOS parts), graphify (graphs/app/GRAPH_REPORT.md maps the old local starter, not the Replit app, so files were read in Replit directly).
App: Replit replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, Expo app at `artifacts/issue11/` (Expo SDK 58, RN 0.88, react-native-purchases 12). Read with `list_app_files` / `read_app_file` only. Nothing was changed in Replit, no credits spent, `ask_question` not used.
Checked against: `drafts/replit/2026-12-03-ONE-update-onboarding-paywall.md`, Megan's Dec 4 decisions, `design/onboarding/final-2026-12-03/README.md`, Apple guideline 3.1.2 and the expo-app-stores checklist.

## Headline
**The Dec 3 ONE update is not in the build yet.** The app still runs the Dec 1 13-screen onboarding (`components/LaunchOnboarding.tsx`, `const TOTAL = 13`), audio is on, the old Focus ideas are there, and there are no alternate icons. `attached_assets/` holds no onboarding zip and `replit.md` still describes the Dec 1 scope. So either the message was never pasted, or Replit hasn't run it. Everything below assumes the build as it is right now.

## Brief check (Dec 3 message + Dec 4 decisions)
| Item | Status | Evidence (Replit path) |
|---|---|---|
| 1. 56-screen onboarding (A01–A39, B01–B16, paywall C01), two paths | **missing** | `artifacts/issue11/components/LaunchOnboarding.tsx` (13 steps, no Part B, no own photos, no icon / reminders / Meet the Editor screens) |
| 2. RevenueCat "default" offering, store prices | **done** | `lib/membership.tsx` (`offerings.current`, entitlement `member`); `lib/billingTerms.ts` (prices from `priceString`, trial from `introPrice` + eligibility). No hardcoded subscription prices. |
| 2. "$3.33/month after the free trial · Founding member price" | **partly** | `lib/billingTerms.ts` shows "{pricePerMonth}/month after the free trial" without "· Founding member price" |
| 2. Fine print, Restore, Terms (EULA), Privacy on the paywall | **done** | `components/Paywall.tsx` (disclosure + "Printed copies $29.99 each, sold separately."; EULA = Apple standard EULA; Privacy = issue11.app/privacy) |
| 2. Paywall cover = the person's own cover | **missing** | `components/Paywall.tsx` uses static `reference/paywall-cover-art.png` |
| 2. Close works | **done, wrong behavior** | `app/_layout.tsx` `MembershipClosed`: a hard wall ("Membership opens ISSUE11…"), not the limited preview |
| Dec 4: Close = limited preview (cover + page 1), locked taps reopen paywall, pop-up once after page 1, then max once a week on app open | **missing** | `app/_layout.tsx` (`Gate` shows only Paywall or MembershipClosed to non-members) |
| Dec 4: "Become a member" row at top of You + grey "Unlock every page, your journal and print.", hidden for members | **missing** | `app/(tabs)/you.tsx` `ROWS` starts with My Issues |
| 3. No audio: hide Listen, player, session cards, Sessions tab, session suggestions | **missing** | `lib/content.ts` (bundled `sample.wav` sessions labelled "Audio example"; `FIXED.explore` "Tonight's session"); `app/_layout.tsx` renders `FloatingMiniPlayer`; `replit.md` "03 / Listen" |
| 3. app.json: UIBackgroundModes audio off, expo-audio background playback off | **missing** | `artifacts/issue11/app.json`: `"UIBackgroundModes": ["audio"]`, `"enableBackgroundPlayback": true` |
| 4. Focus starters (lipstick, solo coffee date) | **missing** | `lib/content.ts` `ACTION_IDEAS` still has "Go to the gym twice this week." and "Limit social media scrolling to 1 hour per day." |
| 5. Print screen (pale pink, wavy masthead, print-spread image) | **not verified** (copy "40 of 40." / "Your issue is ready to print." / "Order my print · $29.99" exists per `replit.md`; new design needs the attached image, which isn't in `attached_assets/`) | `replit.md` → Issue section |
| 6. Wordmark-black app icon + exactly 8 alternate icons + icon picker unhidden | **missing** | `app.json` has one `icon.png`, no alternate-icon plugin; `you.tsx` has an `'icon'` panel type but no row ("App icon row is hidden" in `replit.md`) |

## 🚨 BLOCKER (fix before Megan submits)
1. **The Dec 3 update itself.** Not built (table above). Without it the build has the old onboarding, a hard wall after Close, and no icons. → Megan pastes the ONE message below with the 3 attachments.
2. **Audio ships with placeholder clips.** Sessions play a bundled `assets/audio/sample.wav` labelled "Audio example" (`lib/content.ts`), with `UIBackgroundModes: audio` on (`app.json`). Placeholder content and demo features are a common rejection (App Review 2.1 / 2.3; the expo-app-stores checklist: "Remove lorem ipsum and test data"). → Hide all audio and turn both background flags off (in the message).
3. **Native purchase test not done.** `docs/app-store-review.md` says no signed build, StoreKit sandbox purchase, trial, Restore or Manage subscription has been verified yet. Apple reviews purchases on a real device. → Megan tests on her iPhone through TestFlight after the update (only she can).

## ⚠️ SHOULD FIX
1. **You → Terms opens the website terms** (`you.tsx` → `TERMS_URL` = issue11.app/terms). Live page checked Dec 4: "These terms cover your use of issue11.app, including the blog and the early access waitlist" and "ISSUE11 is invite-only" (updated Nov 7). → Point You → Terms at the same Apple standard EULA as the paywall (in the message); Megan updates /terms after launch.
2. **Privacy manifest not declared.** `app.json` has no `ios.privacyManifests`. Expo's docs (checked Dec 4) say Apple doesn't parse all manifests from static CocoaPods dependencies, so the app may need to declare the required-reason APIs (UserDefaults, file timestamp, system boot time, disk space). → Declare them in app.json (in the message). If Apple emails about missing reasons after upload, add what it names.
3. **Editor backend for the release build.** `app/_layout.tsx` sets the API from `EXPO_PUBLIC_DOMAIN`, which `package.json` `dev` sets to the *dev* domain. A release build must point to the published API, or the Editor silently falls back to fixed ideas. → Confirm in the message; Megan tests one Editor reply on TestFlight.
4. **Fixed Editor ideas are all gym** (`lib/content.ts` `FIXED.home`: "Go to the gym once this week.", "Book one class for Saturday.", "Pack your gym bag tonight."). Megan removed the gym idea from Focus; same reason applies here. → Swap for the new starter actions (in the message).
5. **Icon file not verified.** Only `assets/images/icon.png` exists. Apple needs the 1024 × 1024 default icon with **no alpha channel** (expo-app-stores, native-ios.md). → In the message.
6. **App Store Connect EULA link (Megan, in App Store Connect).** Because the app uses Apple's standard EULA, Apple's 3.1.2 rule wants a Terms of Use (EULA) link in the App Store listing too: add the Apple EULA link at the end of the description (or set it in the EULA field). Check Apple's current wording when filling it in.

## ✅ OK
- **Info.plist usage strings:** photo string exactly "Add your own photos to your pages and journal"; camera and microphone off in the expo-image-picker plugin; no location. Notifications need no Info.plist string; permission is asked only when a reminder is turned on (`you.tsx` `setReminder` → `ensurePermission`). `ITSAppUsesNonExemptEncryption: false` (HTTPS only). (`app.json`)
- **RevenueCat:** offering `default` via `offerings.current`, entitlement `member`, prices / periods / trial from the store, trial shown only when Apple says eligible. Close never grants membership. Restore on the paywall, the closed screen and You → Membership. Manage membership opens Apple's subscriptions page. (`lib/membership.tsx`, `lib/billingTerms.ts`, `components/Paywall.tsx`)
- **3.1.2 disclosures on the paywall:** plan name, length, billed price as the main price ("$39.99/year"), trial length, auto-renew + 24-hour cancel line, how to cancel, working Restore, Terms (EULA), Privacy. (`lib/billingTerms.ts` `termsFor`, `components/Paywall.tsx`)
- **Privacy policy:** issue11.app/privacy (checked live Dec 4, updated Nov 30) now covers the iPhone app: local data, subscription service, optional AI via "an AI provider", photos, notifications. The blocker in Replit's own `docs/app-store-review.md` is out of date.
- **Account deletion:** not needed. The app has no accounts or sign-in (`replit.md` Scope; `docs/app-store-review.md`), so Apple's in-app deletion rule (5.1.1(v)) doesn't apply. All personal data stays on the phone.
- **AI consent:** "Your Editor uses an AI provider." No provider or model names in the consent sheet, You → The Editor & AI or the Editor. Journal text only with "Read my journal". Crisis words stop AI and show 988. (`components/AIConsentSheet.tsx`, `components/Editor.tsx`, `app/(tabs)/you.tsx`)
- **No lorem / test copy** in the files read (besides the audio examples above).
- **Copy rules** in the files read: no "she/her", no "move" in user-facing text, no em dashes, no AI brand names.

## Replit's own copy (strings not in the onboarding export)
Checked against the copy rules ("you", "action", no em dashes, no outcome promises, "an AI provider", no "becoming her"). These are all in the current build; most of the onboarding ones go away once the 56-screen onboarding replaces it.

| String | File | Verdict |
|---|---|---|
| "Most people do. That's why your Issue meets you every day." | `LaunchOnboarding.tsx` (pain reply) | OK, but replaced by the export's replies |
| "Fair. No 'I'm a millionaire' here. Just your next real step." | same | OK, replaced |
| "It doesn't start later. It starts with what you do this week." | same | OK, replaced |
| "Pick 3 or more" · "This week I will…" · "That didn't save. Try again." · "Your changes couldn't be saved. Try again." · "Opening…" | same | OK |
| "Choosing tonight's session for you…" | same | ❌ audio. The export already replaced it with "Laying out page 1…" |
| "Not set up yet" · "Membership plans aren't available on this device right now." · "One moment" · "Retry" | `Paywall.tsx` | OK |
| "{n} free if eligible" · "If eligible, {n} free, then {price}. Apple confirms eligibility at purchase." · "Then {price} after the free trial" | `billingTerms.ts` | OK (honest trial wording) |
| "Your membership is not active yet. Restore purchases or try again." · "No active membership was found for this Apple Account." · "We couldn't finish. Please try again." | `membership.tsx` | OK |
| "Your personal magazine." · "Membership opens ISSUE11. Your existing pages stay on this phone." · "View membership" | `_layout.tsx` `MembershipClosed` | Replace with the limited preview (Dec 4) |
| "What should we call you?" · "Just your first name. It stays on this phone." · "Start my issue" | `_layout.tsx` `FirstName` (fallback) | OK |
| "We couldn't open your issue." · "Your pages are still on this phone. Nothing has been reset. Try again in a moment." | `_layout.tsx` | OK |
| "Before you talk to your Editor" · "Your Editor uses AI." · "Your Editor uses an AI provider. Only what a reply or action idea needs is shared. Journal words are sent only if you turn on Read my journal." · "How we use your data" · "You can change this anytime in You › The Editor & AI." | `AIConsentSheet.tsx` | OK |
| "Your Editor uses an AI provider. With permission, Focus can request action ideas for your pace, and the 11 sends only what its card needs. ISSUE11 does not store Editor requests on its server. Off or offline, you get fixed suggestions." | `you.tsx` | OK |
| "Gentle, local, and never about streaks." · "22:00 – 07:00, nothing arrives" | `you.tsx` | OK (en dash in a time range, not an em dash) |
| "Thinking about this one card…" · "A smaller step?" · "Suggestions only. Nothing changes unless you choose it." · "Hold the 11 to talk" · "Fixed suggestions · available offline" · "Laid out by your Editor" | `Editor.tsx` | OK |
| "Go to the gym once this week." · "Book one class for Saturday." · "Pack your gym bag tonight." | `content.ts` `FIXED.home` | ⚠️ swap (gym, see SHOULD FIX 4) |
| "Tonight's session" · "Choose a session to listen to at your own pace." | `content.ts` `FIXED.explore` | ❌ audio, hide |
| Crisis panel ("Please reach out now." … 988 / 911) | `Editor.tsx` | OK, keep |

## What only Megan can do
1. Paste the ONE message below into Replit **with the Dec 3 attachments** (ISSUE11-onboarding-paywall-final.zip, icon-wordmark-black-1024.png, print-spread-megan.webp, plus ISSUE11-app-icons-1024.zip). It runs the Replit Agent and uses credits.
2. After Replit finishes: ask OPS / Dev Lead to re-check, then test on her iPhone through TestFlight (purchase, trial, Restore, Close → preview, icons, Editor reply).
3. App Store Connect: Apple EULA link in the description, privacy nutrition label, age rating, subscription products, then submit. Agents never submit.

---

## Paste-ready Replit message (DRAFT, not sent; goes in the same message as the Dec 3 text = ONE update)

> Paste the Dec 3 message (`drafts/replit/2026-12-03-ONE-update-onboarding-paywall.md`) first, then this text right under it, in the same message, with the same attachments.

```
7. CLOSE ON THE PAYWALL = LIMITED PREVIEW (replaces the "Membership opens ISSUE11" screen)
- Close takes a non-member into the app with only their cover and page 1 open. Everything else is visible but locked.
- Any tap on a locked page, tab or feature reopens the paywall (C01).
- Show the paywall as a pop-up once, right after they finish page 1. After that, at most once a week, on app open.
- Restore purchases, Privacy and Terms (EULA) stay reachable. Close never unlocks membership.

8. "BECOME A MEMBER" ROW
- At the top of You, above My Issues: a row "Become a member" with the grey line "Unlock every page, your journal and print." Tapping it opens the paywall.
- Hide the row for members.

9. APP ICONS
- Exactly 8 iOS alternate icons, matching the "Your icon" screen: Glitter, Glow, Blur, Tinsel, Plastic wrap, Shimmer, Wordmark, Wordmark white. Wordmark (black) is the default app icon.
- The default 1024×1024 icon must have no transparency (no alpha channel).

10. RELEASE FIXES
- You → Terms opens Apple's standard EULA (the same link as the paywall), not issue11.app/terms.
- Paywall yearly line: add " · Founding member price" after "/month after the free trial".
- Editor fixed ideas on Home (shown when AI is off or offline): replace the 3 gym ideas with "Wear the red lipstick to dinner.", "Take yourself on a solo coffee date." and "Book yourself a facial."
- Remove the Explore fixed idea "Tonight's session" and any other session line while audio is hidden.
- Add ios.privacyManifests to app.json declaring the required-reason APIs the app and its libraries use (UserDefaults, file timestamp, system boot time, disk space), with NSPrivacyTracking false.
- Make sure the release build's EXPO_PUBLIC_DOMAIN points to the published API, not the dev preview, so the Editor works on TestFlight.

Don't publish or submit anything. When you're done, tell me in plain words what you built, what you couldn't match, and what I need to test on my iPhone.
```
