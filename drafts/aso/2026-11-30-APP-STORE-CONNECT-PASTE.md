# App Store Connect · paste sheet for the Dec 4 submission (Nov 30, 2026)
Made by 🩶 OPS from the approved files (drafts/aso/2026-11-18-listing-v15.md, 2026-11-22-keyword-optimization.md, 2026-11-20-asc-submission-checklist.md, drafts/launch-prep/privacy-app-section-DRAFT.md) and the live build (replit.md, Nov 29). Megan pastes and submits; agents never touch App Store Connect.
✅ = approved, paste as is · ⭐ = needs your yes first · 🔧 = still to make

## 1. App information (App Store Connect → your app → App Information)
| Field | Paste | |
|---|---|---|
| Name | `ISSUE11: Manifestation Journal` | ✅ v15 |
| Subtitle | `Manifest with a Vision Board` | ✅ v15 |
| Primary category | Health & Fitness | ⭐ standing plan, never checked; I'd keep it (Lifestyle is the safer pick if Apple asks about health claims) |
| Secondary category | Lifestyle | ✅ |
| Age rating | Answer the questionnaire honestly (below), then choose **16+** | ✅ your call |
| Copyright | `2026 ISSUE11` | ✅ |

## 2. Version page (iOS App → 1.0)
**Promotional text** (161/170) ⭐ Nov 22 version, still waiting on your yes:
```
Make your own personal magazine from your vision board, saved photos and journal lines: 40 pages, with you on the cover. Then one small action a week, your pace.
```
Fallback if no: the v15 text (approved): "Turn your vision board, saved photos and journal lines into your own 40-page magazine, with you on the cover. Then take one small step a week toward the life you want."

**Description:** ✅ keep **your own published description** (you wrote it Nov 12; it isn't in the repo). ⭐ Optional: swap its first 3 lines for:
```
Make your own personal magazine from the life you want.
Save images to your vision board, write a few lines in your journal, and they become your 40-page Issue, with you on the cover.
Then pick one small action a day, week or month, at your own pace. There are no streaks to break.
```
⚠️ Before pasting, check your description for: any audio / sessions / meditations mention (no audio at launch, Dec 1), "move" (→ "action"), sign-in or accounts (the app has none now), "one move a week" (→ your pace), the old $69.99 price, and Lucky Star (→ the Editor). Must end with the subscription terms + Terms of Use (Apple standard EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) + Privacy: https://issue11.app/privacy

**Keywords** (98/100) ✅ FINAL from the Dec 1 recheck (your rule: "As long as it is ASO friendly and will make us rank then yes if not no"). `free` is out (Apple 2.3.7 price-term risk), `personal` and `zine` are out (~0 searches), and `collage`, `digital`, `daily` are in. Why: drafts/aso/2026-12-01-dec1-recheck.md. Applyra check: valid, no warnings.
```
magazine,moodboard,mood,scrapbook,prompts,journaling,dream,manifesting,maker,collage,daily,digital
```
Fallback (v15, approved): `magazine,moodboard,mood,scrapbook,prompts,journaling,dream,manifesting,zine,scripting,daily`

| Field | Paste | |
|---|---|---|
| Support URL | `https://issue11.app/support` | ✅ live Nov 30 |
| Marketing URL | `https://issue11.app` | ✅ |
| Privacy Policy URL | `https://issue11.app/privacy` | ⭐ publish the app section first (your OK) |

## 3. Screenshots 🔧 (the one big gap)
Apple needs **real app captures**. The 6 files in design/app-store/screenshots/ are October mockups (old copy "One small move a week", and screen 2 is the onboarding cover reveal, which isn't in this build). Plan:
1. On TestFlight, take iPhone screenshots of: Home · Issue · Journal · Explore (or My saves) · Focus · You/Membership-free screen of your choice.
2. Send them to me; the Design agents put the v15 captions on them (with "action", never "move") at 1320 × 2868.
Captions (v15 + fixes): 1 "Your vision board, made into your own magazine." · 2 "Make your own personal magazine." · 3 "Your manifestation journal, one small action a week." · 4 "Journal prompts that turn into pages." · 5 "Save it to your mood board. It fills your Issue." · 6 "40 pages, like a scrapbook you can hold. (Printed Issue sold separately)"

## 4. App Privacy (the "nutrition label") ⭐ must match the privacy page
- Tracking: **No**
- Purchases → Purchase history: App Functionality · Not linked to you
- Identifiers → User ID: App Functionality · Not linked to you (RevenueCat's random ID)
- User Content → Other user content: App Functionality · Not linked to you (only when the Editor's AI is on)
- Everything else: Not collected

## 5. Age rating questionnaire (honest answers for this build)
No to: violence, sexual content, nudity, profanity, horror, drugs/alcohol/tobacco, gambling, contests, mature themes, medical treatment info, unrestricted web access, shared location, dating and relationships, user-to-user messaging or sharing.
If asked about AI: yes, an AI feature (the Editor) that writes short suggestions; crisis words stop it and show the 988 Lifeline.
Then pick the higher rating **16+**.

## 6. App Review notes (paste in App Review Information → Notes)
```
ISSUE11 has no accounts or sign-in. Everything the user creates stays on the device.

Subscriptions: on first open the app shows the subscription screen (Yearly with a 1-week free trial, or Monthly), with Restore Purchases, Terms (Apple standard EULA), Privacy and a Close button. Please use a sandbox Apple ID to start the free trial; it unlocks the app.

The Editor (AI): tap the round 11 button. Before any AI use the app asks for consent and explains that the request goes to an AI provider. You can decline and the app uses fixed suggestions instead. AI can be turned off in You > The Editor & AI. Text with crisis words stops AI processing and shows the 988 Suicide & Crisis Lifeline.

Content: journal questions, action ideas and images load read-only from our server and are cached for offline use.

Printed magazines are sold on our website (physical goods), not in the app.

Contact: support@issue11.app
```
Contact info for App Review: your name, phone and email (you fill these in; I don't keep them in the repo).

## 7. Subscriptions ✅ done Nov 28 (you finished name, description and review screenshot)

## Order for you (about 45 min once screenshots exist)
1. OK the privacy app section → I publish it. 2. Yes/no on keywords + promo text + description opening. 3. TestFlight screenshots → captions → upload. 4. Paste sections 1, 2, 4, 5, 6. 5. Submit Fri Dec 4.
