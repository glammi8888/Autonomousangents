Mode A: Pre-submission audit

# ISSUE11 Final · Round 1 check of the Dec 4 rebuild
🛠 Dev Lead · Dec 4, 2026 · read-only

- **App:** Replit "ISSUE11 Final", replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, Expo app at `artifacts/issue11/` (Expo SDK 58, RN 0.88, react-native-purchases 12).
- **How I read it:** `list_app_files` and `read_app_file` only. I made no update, published nothing and asked Replit nothing.
- **Skills loaded:** app-store-review, review-ready-precheck, revenuecat-paywall, revenuecat-purchase-flow, revenuecat-entitlements-gate, expo-overview, expo-router, asc-submission-health.
- **Map:** `graphs/app/GRAPH_REPORT.md` maps the old local starter, not the Replit app, so I read the Replit files directly.
- **Not run:** the deterministic scanner, which is not installed (skill override 7).
- **Policy dates:** bundled App Review references were last verified 2026-08-10. I did not re-fetch Apple's pages in this round.
- **Checked against:** `drafts/replit/2026-12-04-ONE-update-REBUILD.md`, line by line, and `design/onboarding/final-2026-12-03/` (README plus screens).

**Verdict: NEEDS REVIEW.** The rebuild is really saved this time: the files are there and they match the brief. I found no code BLOCKER. Four items are partly done, and the purchase test on a real iPhone is still open.

**Count:** 27 done · 4 partly · 0 missing (31 brief items).

## Brief → build

All paths below are under `artifacts/issue11/`.

| # | Brief item | Status | Evidence |
|---|---|---|---|
| 1 | 56 screens, native, not HTML. Two paths split on screen 1 (A01–A39, B01–B16). Both end on C01 | done | `components/LaunchOnboarding.tsx` (SCREENS map), `lib/launchFlow.ts` (LAUNCH_A, LAUNCH_B; A27 and A29 are states of A26 and A28, as the README says), `components/launch/Intro.tsx`, `components/launch/Build.tsx` |
| 2 | Copy exactly as written | done (24 screens spot-checked, see below) | `components/launch/Intro.tsx`, `components/launch/Build.tsx` |
| 3 | Pixel match: layout, type, colors, images | MANUAL CHECK on iPhone | Tokens come from the HTML (`constants/colors.ts` `L`), and the 66 zip images are in `assets/launch/`. Only screenshots can prove the match |
| 4 | The cover star name and topics carry through to every cover | done | `lib/store.tsx` `prepareLaunch('cover')` sets coverName and coverTopics. `MagazineCover` is used on Home, Issue, Paywall and the preview |
| 5 | Up to 10 own photos, one picked as the cover, photos stay on the phone | done | `lib/useLaunchController.ts` `choosePhotos` (`slice(0, 10)`), `Build.tsx` `CoverScreen` ("Your photos stay on your phone.") |
| 6 | Notification screens A35 and B14: "Continue", not "Allow" | done | `Build.tsx` `PermissionShell`: `title={'Continue'}` |
| 7 | AI consent (A36) says "an AI provider" | done | `Build.tsx` `Editor` (A36 copy word for word), `components/AIConsentSheet.tsx` |
| 8 | The new onboarding replaces the old one | done | `app/_layout.tsx` `Gate` → `LaunchOnboarding`. `FirstName` only remains as a fallback for old installs |
| 9 | RevenueCat "default" offering | done | `lib/membership.tsx` `offerings.all.default`, entitlement `member` |
| 10 | Prices from the store, never hardcoded. Yearly line: "/month after the free trial · Founding member price" | done | `lib/billingTerms.ts` `termsFor` (`priceString`, `pricePerMonthString`, intro offer plus eligibility) |
| 11 | Fine print, Restore purchases, Terms (EULA), Privacy | done | `components/Paywall.tsx`. The fine print matches C01 word for word |
| 12 | "Close" works | done | `Paywall.tsx` `paywall-close` → `closePaywall` |
| 13 | No audio: hide (don't delete) the Audio/Listen screens, player, session cards, Sessions tab and session suggestions. Turn off the background-audio flags | partly | Nothing audio is left. `app.json` has no UIBackgroundModes, `package.json` has no expo-audio, `assets/audio/` is empty and Explore shows Images and Saved only. But it was **deleted, not hidden**: `lib/launchMigration.ts` `retireAudioData` also drops saved sessions. Nothing to fix for v1. Adding audio back later means rebuilding it |
| 14 | Focus starters: red lipstick, solo coffee date, facial, "Write my own action" | done | `lib/starterActions.ts`, `lib/content.ts` `ACTION_IDEAS`, `app/focus.tsx` |
| 15 | Print screen (40 of 40) | partly | `app/(tabs)/issue.tsx`: pale pink background (`C.brandA` #F4E4E4), "Issue 01 · Complete / Your personal magazine" with a rule, `print-hero.webp`, "40 of 40.", the ready line, the ink pill "Order my print · $29.99" and the grey line are all there. The order button opens the issue11.app **home page**, not the order page. The "wavy" masthead is the generic `Wordmark` component, so this needs a screenshot check |
| 16 | App icon is the Wordmark black, 1024 square, no alpha | partly | `app.json` `icon: ./assets/icons/default-wordmark.png`. The tool reads text only, so I can't check size or alpha |
| 17 | 8 iOS alternate icons. Picker unhidden in You → App icon and on A34/B13, Wordmark preselected | done | `plugins/withIssue11Icons.js` (8 names), `lib/appIcons.ts`, `app/(tabs)/you.tsx` row `icon`, `lib/store.tsx` default `icon: 'Wordmark'` |
| 18 | Close = limited preview: only the cover and page 1 open, everything else locked, any locked tap reopens C01 | done | `components/LimitedPreview.tsx` (cover, page 1, locked p.2–40 → `openPaywall`, plus `MemberGate`). Home and Issue show the preview. Explore and Journal tabs open the paywall (`components/AppTabBar.tsx`). Focus, reader, maker and write are gated |
| 19 | Paywall pop-up once right after page 1, then at most once a week on app open | done | Page 1 is built before C01 (`store.prepareLaunch('page')`). After that: `app/_layout.tsx` `paywallDue` + `recordPaywall`, `lib/launchFlow.ts` `PAYWALL_INTERVAL` 7 days |
| 20 | Restore, Privacy and Terms stay reachable. Close never unlocks | done | `you.tsx` row filter allows membership, help, feedback, delete, privacy and terms. The modal renders only when `!membership.member` |
| 21 | "Become a member" row at the top of You, with the grey line, hidden for members | done | `you.tsx` `testID="become-member"` above the rows |
| 22 | Paywall Terms = Apple EULA. You → Terms = issue11.app/terms | done | `lib/membership.tsx` `EULA_URL`, `TERMS_URL` |
| 23 | Editor fixed ideas on Home = the 3 new starters | done | `components/Editor.tsx` `fixed()` → `STARTER_ACTIONS`, `content.ts` `FIXED.home` |
| 24 | Remove "Tonight's session" and every session line | done | `content.ts` `FIXED.explore` (2 board ideas only) |
| 25 | `ios.privacyManifests` with UserDefaults, file timestamp, boot time and disk space, NSPrivacyTracking false | done | `app.json` (CA92.1, C617.1, 35F9.1, E174.1) |
| 26 | Release build: EXPO_PUBLIC_DOMAIN = the published API | partly | `lib/editorEndpoint.ts` now refuses dev domains in release builds, which is good. But nothing in the files sets the published domain for the App Store build, and there's no eas.json. If it isn't set, the Editor quietly falls back to fixed ideas on TestFlight |
| 27 | Paywall: 3 inclusion lines. Monthly selected switches the button and fine print | done | `Paywall.tsx` inclusion lines. `termsFor` monthly: `cta: Continue · {price}` plus a monthly disclosure |
| 28 | Close, Back and footer links have tap areas of at least 44×44pt | done | `Paywall.tsx` (Close 68×44, `footerTarget` 44×44), `Intro.tsx` Pain back button 44×44 |
| 29 | "Delete all my data" → confirm screen → erase. "Your subscription is managed by Apple" plus a link | done | `you.tsx` panel `delete`, `store.deleteAllData` (cancels reminders, erases files and storage), `membership.manage` → apps.apple.com/account/subscriptions |
| 30 | Path A without a page 1: after Close, cover plus a page 1 built from onboarding answers | done | `store.prepareLaunch('page')` Path A: dream sentence, vision words and action, with own photos or vision photos |
| 31 | Remove the placeholder "Audio example" clips | done | `assets/audio/` is empty, and `content.ts` has no clips |

### Copy spot-check (word for word against `screens/*.html`)

**Matches exactly:** A01, A02, A03, A04, A08, A10, A11, A12, A13, A19, A23, A24, A25, A34, A36, A39, B06, B11, B12, B13, B16 and **C01**. On C01 that covers the title, lede, both plan rows, "Start 7 days free", the full fine print, Restore purchases, Terms (EULA) and Privacy.

**Intended differences:**
- **A35 button:** says "Continue" instead of the mockup's "Allow", as the brief asks.
- **A35 lock-screen line:** "the woman who shares her work" became "the future you who shares your work". This follows the "you" copy rule, so keep it.
- **B14 button:** "Continue", as the brief asks.

## 🚨 BLOCKER
None found in the code.

Two items still have to pass before submitting. Only Megan can do them:
1. **Real-device purchase test on TestFlight.** Buy yearly with the trial, buy monthly, Restore on a fresh install, Manage subscription, Close → preview. Apple reviews purchases on a device. Evidence: INFERENCE.
2. **Release environment variables.** `EXPO_PUBLIC_REVENUECAT_IOS_KEY` must be set for the App Store build, checked by name only. If it is missing, `lib/membership.tsx` shows the "no plans" state, and an empty paywall is a likely 2.1 rejection. Evidence: OBSERVED PATTERN.

## ⚠️ SHOULD FIX (in the Replit message below)
1. **Developer wording shown to users: "Not set up yet."**
   - Where: `components/Paywall.tsx` (no-plans row), `lib/membership.tsx` (error strings), `lib/appIcons.ts` (alerts), `app/(tabs)/you.tsx` (`openLegal` alert title), `app/(tabs)/issue.tsx` ("Not set up yet · Fixed idea").
   - Why it matters: a reviewer who meets this on the paywall reads it as an unfinished app (2.1). Evidence: OBSERVED PATTERN.
2. **The print order link goes to the home page.**
   - Where: `issue.tsx` `orderPrint` and `you.tsx` "Printed copies · $29.99 each" both open `https://issue11.app`.
   - Why it matters: the brief says the order page. A $29.99 button that lands on a page with nothing to buy looks broken.
   - Needed: the order page URL from Megan.
3. **Editor domain for the release build** (brief item 26). Replit should set it and say where.
4. **Gym leftover.** `app/(tabs)/index.tsx` still has `exactFocusArtwork` (matches "Go to the gym twice this week.") and `ART.focus` (`reference/home-focus-art.jpg`). The code can't be reached, but that artwork may show the old gym line. Remove both.
5. **Screenshot checks for things text can't prove:**
   - the print screen's wavy masthead;
   - the default icon is 1024×1024 with no alpha;
   - pixel match on the 56 screens.

## ℹ️ Notes (no action now)
- **Audio was deleted, not hidden** (item 13). That's fine for v1. Adding audio back later means a rebuild.
- **The icon switcher is an Objective-C bridge module** (`plugins/withIssue11Icons.js`) running on RN 0.88. If it fails, the app shows an alert and doesn't crash. Test one icon change on TestFlight anyway.
- **`lib/actionSuggestions.ts` imports `./starterActions.ts` with the extension.** Metro handles it. `tsc` typecheck may complain. It won't cause a crash.

## ✅ OK (release check)
- **Info.plist:**
  - The photo string reads "Add your own photos to your pages and journal".
  - Camera and microphone are off (`expo-image-picker` plugin).
  - Notifications need no Info.plist string.
  - `ITSAppUsesNonExemptEncryption: false`.
  - No UIBackgroundModes. (`app.json`)
- **Privacy manifest:** declared (item 25).
- **3.1.2 subscription disclosures** (`Paywall.tsx`, `billingTerms.ts`):
  - plan name, length and full price from the store;
  - trial length, then the price;
  - auto-renew and cancel wording;
  - Restore purchases;
  - Terms (EULA) and Privacy links;
  - the buy button is disabled while a purchase is running;
  - a cancelled purchase shows no error.
  
  Evidence: OFFICIAL (Apple 3.1.2 as bundled 2026-08-10).
- **Prices:** no subscription price is hardcoded. The only fixed price is the physical print at $29.99, which is sold outside the app, as Apple allows for physical goods (3.1.3(e)). Evidence: OFFICIAL.
- **Data deletion:** "Delete all my data" erases everything on the phone and points to Apple for the subscription. There are no accounts, so there's no server account to delete.
- **Copy rules** (in the files I read):
  - talks to "you";
  - "action";
  - no em dashes (the en dashes are in age ranges and quiet hours);
  - "an AI provider", with no AI brand name.
  
  The outcome-style lines ("See that it's working.", "proof that you're changing") are Megan's locked onboarding copy, kept as designed.
- **Placeholder or test copy:** none, apart from "Not set up yet" (SHOULD FIX 1).
- **Crash-prone TODOs:** no TODO or FIXME in the files I read. Storage errors show a retry screen instead of wiping data (`lib/store.tsx`).

## 📨 ONE fix message for Replit (paste-ready, not sent; Megan fills in [ORDER URL] first)

```
Round 1 check of ISSUE11 Final: the rebuild is saved and almost everything matches the brief. Please fix only these 5 things in this app, save, and don't publish:

1. Replace every user-facing "Not set up yet":
- components/Paywall.tsx no-plans row: title "Plans didn't load", line "Check your connection and tap Retry."
- lib/membership.tsx errors: "Plans didn't load. Check your connection and try again."
- lib/appIcons.ts alerts: title "App icon", body "Your icon couldn't change. Please try again."
- app/(tabs)/you.tsx openLegal alert title: "Couldn't open the page"
- app/(tabs)/issue.tsx titleNote "Not set up yet · Fixed idea" → "Fixed idea"

2. Print order link: app/(tabs)/issue.tsx orderPrint and the "Printed copies · $29.99 each" row in app/(tabs)/you.tsx open https://issue11.app. Point both to [ORDER URL].

3. Release Editor domain: lib/editorEndpoint.ts correctly refuses *.replit.dev in release builds. Set EXPO_PUBLIC_DOMAIN for the App Store build to the published API domain, and tell me where you set it. Also confirm EXPO_PUBLIC_REVENUECAT_IOS_KEY is set for that build (name only, never the value).

4. app/(tabs)/index.tsx: delete exactFocusArtwork (the "Go to the gym twice this week." check) and ART.focus (reference/home-focus-art.jpg). Always use the clean focus image.

5. Confirm, don't change unless wrong:
- assets/icons/default-wordmark.png is 1024×1024 with no alpha channel (flatten on white if it has one).
- The 40 of 40 print screen masthead is the ink wavy ISSUE11 wordmark from the design.

Don't change anything else. Reply with the files you changed and anything you couldn't do.
```
(about 1,630 characters)

## Megan's App Store Connect steps (plain words)
1. **Attach the subscriptions.**
   - Open the app, then version 1.0, then "In-App Purchases and Subscriptions", and select both Yearly and Monthly.
   - Each one needs: display name, description, price ($39.99 with a 7-day free trial, $9.99), a review screenshot of the paywall, and the status "Ready to Submit".
2. **App Privacy.**
   - Answer the questions and press **Publish**.
   - What you write can be sent to an AI provider through our server when the Editor is on.
   - Purchases go through Apple and RevenueCat.
   - Photos stay on the phone.
   - No tracking.
   - Privacy Policy URL: issue11.app/privacy.
3. **Description.** End it with a "Terms of Use (EULA)" link to Apple's standard EULA. Apple's 3.1.2 rule wants it in the listing.
4. **App Information.**
   - Age rating questionnaire (16+).
   - Content Rights.
   - Export compliance answered "No": HTTPS only, which matches the app setting.
5. **App Review notes.**
   - No account needed.
   - Finish onboarding, then tap "See my sneak peek" to reach the paywall.
   - Close opens a preview: your cover and page 1.
   - Restore purchases is on the paywall and in You → Membership.
   - The Editor uses an AI provider and asks first.
6. **Test before you press Submit.** Install the TestFlight build. Run a sandbox purchase, Restore, Close → preview, and one Editor reply.

## Needs Megan
- The print **order page URL** for fix 2. If there is none yet, say so, and the button can open the home page until it exists.
