# DRAFT · issue11.app/privacy · add the ISSUE11 app (Nov 29, 2026)
Status: **DRAFT, needs Megan's OK** (user data = her approval, CLAUDE.md rule 4). Apple needs the privacy policy to cover the app before the Dec 4 submission (Guideline 5.1.1).
Facts checked against the live build (Replit replit.md + app package.json, Nov 29): no accounts, no analytics/ads/tracking SDKs, personal data stays on the phone, AI only after consent and nothing saved on our server, RevenueCat anonymous ID, Supabase read-only, local notifications, photo access only when you add a photo.

## Changes to the page (only these; the website sections stay as they are)

**Intro: replace** "It covers the website, the waitlist and our free downloads only. The ISSUE11 app will have its own privacy policy before it launches."
**with:** "It covers the website, the waitlist, our free downloads and the ISSUE11 iPhone app. The app section is below."

**Last updated:** the publish date.

**New section, after "1. Who we are": "The ISSUE11 app"**

The app has no accounts. You don't sign up or log in.

What stays on your phone: your name, journal, pages, photos, saves, actions and settings. We don't receive them and we can't see them. If you delete the app, they are deleted too, so download your issue or order a print to keep it.

What leaves your phone, and why:
- **The Editor (AI), only if you turn it on.** Before the Editor uses AI the first time, the app asks you. If you say yes, the app sends only what the Editor needs for that request (for example your current action, a page or, only if you allow it separately, a journal entry) through our server to an AI provider, which sends back suggestions. We don't store this on our server. You can turn the Editor's AI off anytime in You → The Editor & AI. Without AI the Editor uses fixed suggestions written by us.
- **Your membership.** Payments go through Apple. Apple handles your payment details; we never see them. We use RevenueCat to check whether your membership is active. RevenueCat receives a random app ID (not your name or email), your purchase and subscription status and basic device information. Manage or cancel your membership in your iPhone settings.
- **Content we publish.** The app downloads our journal questions, action ideas, sessions and images from our content service (Supabase). These requests carry only standard technical information, like your IP address. We never send your personal content there.
- **Photos.** The app asks for photo access only when you add a photo. Photos stay on your phone.
- **Reminders** are scheduled on your phone. You choose them and can turn them off anytime.

The app has no ads and doesn't track you across other apps or websites.

**Section 4 "Who we share it with": add** "For the app: Apple (payments), RevenueCat (membership status), Supabase (our app content) and, only if you turn on the Editor's AI, our AI provider."

**Section 8 "Children": replace** "This website isn't meant for children under 13" **with** "This website and the app aren't meant for children under 13. The app is rated 16+ on the App Store."

## App Store privacy label (App Store Connect → App Privacy), for Megan to fill
- **Purchases → Purchase history:** App Functionality · Not linked to you · No tracking (RevenueCat).
- **Identifiers → User ID:** App Functionality · Not linked to you · No tracking (RevenueCat's random app ID).
- **User Content → Other user content:** App Functionality · Not linked to you · No tracking (only when the Editor's AI is on).
- **Tracking:** No.

## One question for Megan
Name the AI company in the policy, or keep "an AI provider"? Recommended: **keep "an AI provider"** (your rule for the app; Apple asks that sharing with third-party AI is disclosed and consented to, which this text does). Naming it is also fine if you'd rather be extra transparent.
