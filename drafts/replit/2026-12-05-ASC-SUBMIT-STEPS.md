# ISSUE11 · App Store Connect, step by step to "Submit for Review"
🛠 Dev Lead · Dec 4, 2026 · for you to do by hand. Agents never log in to App Store Connect and never submit.

Skills used: asc-submission-health (readiness checklist only, no `asc` commands), app-store-review, revenuecat-testing-purchases.
Reused: `drafts/replit/2026-12-04-round1-check.md`, `drafts/aso/2026-11-20-asc-submission-checklist.md`, `drafts/aso/2026-11-30-APP-STORE-CONNECT-PASTE.md` (paste sheet: name, subtitle, keywords, promo text, captions). Facts about the build come from the Replit files I read on Dec 4 (`app.json`, `lib/membership.tsx`, `you.tsx`, `editor.ts`).

**Do this only after the TestFlight test card passes checks 1 to 15** (`drafts/replit/2026-12-05-TESTFLIGHT-TEST-CARD.md`).
Button names are as I know them and may have moved. If one is missing, look for the closest match and tell me.

---

## A. Before the version page (10 min)

1. **Open it.** Go to appstoreconnect.apple.com → **Apps** → **ISSUE11**.
2. **Agreements.** Home → **Business** (Agreements, Tax and Banking).
   Pass: the **Paid Apps** agreement is **Active**. Without it, subscriptions can't be sold or reviewed.
3. **Check the two subscriptions.** In the left menu go to **Monetization → Subscriptions** → your group (ISSUE11 Membership). Open each one and check:
   - **Yearly**: Product ID `issue11_yearly`, 1 year, **$39.99**, introductory offer **Free · 1 week** (all countries).
   - **Monthly**: Product ID `issue11_monthly`, 1 month, **$9.99**, no offer.
   - Each one has a display name, a description, and under **Review Information** a **screenshot of the paywall**. Use a TestFlight screenshot of the real paywall.
   - The group has a localized display name.
   - Pass: both show the status **Ready to Submit**. If one says "Missing Metadata", the missing field is marked in red.
4. **Pricing and availability.** Left menu → **Pricing and Availability**.
   - App price: **Free** ($0.00). Members pay through the subscriptions.
   - Availability: the countries you want (all, or your list). Check that both subscriptions are available in those countries too.
   - Don't schedule the $69.99 change yet. That's for Jan 11, for new members only (`drafts/replit/SUBSCRIPTIONS-SETUP.md`, step 13).

## B. App Information (5 min)

5. **App Information** (left menu). Name, subtitle and categories come from the paste sheet, section 1. Also:
   - **Content Rights**: answer honestly about the images you ship (Explore and onboarding pictures). If you licensed them: "Yes, and I have the rights".
   - **License Agreement**: leave Apple's standard EULA.
6. **Age Rating** → **Edit**. Answer honestly (paste sheet, section 5): No to violence, sexual content, profanity, gambling, dating, user-to-user messaging and shared location. If it asks about AI or generated content: yes, an Editor that writes short suggestions, and crisis words stop it and show the 988 Lifeline. Then set **16+**. If the form offers no way to pick a higher rating than it calculated, tell me what it shows. I'm not sure of the current option name.

## C. App Privacy (5 min, then Publish)

7. **App Privacy** (left menu).
   - **Privacy Policy URL**: `https://issue11.app/privacy`.
   - **Do you or your partners collect data?** Yes.
   - **Tracking**: **No**. The app has no ads or tracking (`app.json` privacy manifest: NSPrivacyTracking false).
   - Fill in only these 3, each one **Used for: App Functionality · Not linked to you · Not used for tracking**:
     - **Purchases → Purchase History**: Apple and RevenueCat check your membership.
     - **Identifiers → User ID**: RevenueCat's random ID. There's no account, no name and no email.
     - **User Content → Other User Content**: only when the Editor is on and you said yes. The words a card needs go through our server to an AI provider. Our server doesn't store them.
   - Everything else: **Not collected**. That includes **Photos**: they stay on the phone (`Build.tsx`: "Your photos stay on your phone."), and the journal is never sent unless "Read my journal" is on (that's covered by Other User Content). Name, onboarding answers, pages and saves stay on the phone too.
   - Press **Publish**. Pass: App Privacy shows as published, not as a draft.

## D. The version page (iOS App → 1.0) (15 min)

8. **Screenshots.** Upload the 6.9-inch iPhone set (1320 × 2868), made from real TestFlight screenshots (test card check 20) plus the captions. No iPad set is needed: `app.json` has `supportsTablet: false`.
9. **Text.** Promotional text, keywords, support URL `https://issue11.app/support`, marketing URL `https://issue11.app`, and copyright `2026 ISSUE11` all come from the paste sheet, section 2.
   **Description**: use your own text, then end it with these lines (no prices in the description; Apple shows them):
   ```
   ISSUE11 Membership: Yearly with a 1-week free trial, or Monthly. Payment is charged to your Apple Account. The subscription renews automatically unless you cancel at least 24 hours before the end of the period. Manage or cancel it in your Apple Account settings.
   Terms of Use (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
   Privacy Policy: https://issue11.app/privacy
   ```
   Before pasting, check your description has no audio or sessions, no "move", no sign-in or accounts, no $69.99 and no "Lucky Star".
10. **Build.** Scroll to **Build** → **(+)** → choose the **same build you tested** on TestFlight.
11. **Export compliance.** If it asks about encryption, pick the answer that means "no encryption beyond Apple's standard HTTPS": **No**, or "None of the algorithms mentioned above". The build already says so (`ITSAppUsesNonExemptEncryption: false` in `app.json`), so it may not ask at all.
12. **Attach the subscriptions.** On the same version page, scroll to **In-App Purchases and Subscriptions** → **Select In-App Purchases or Subscriptions** → tick **Yearly** and **Monthly** → **Done**.
   Pass: both are listed on the version page. This is the step Apple checks for a first subscription. If you skip it, the subscriptions aren't reviewed with the app and the paywall can show no plans to the reviewer. If you don't see the section, add the build first (step 10) and reload.
13. **App Review Information.**
   - **Sign-in required**: off (no accounts).
   - **Contact**: your name, phone and email (you fill these in; they aren't kept in the repo).
   - **Notes**: paste this:
   ```
   No account needed. Finish onboarding, then tap "See my sneak peek" to reach the paywall.

   The paywall loads Yearly (1-week free trial) and Monthly from the App Store, with Restore Purchases, Terms (Apple standard EULA), Privacy and Close. Close opens a preview of your cover and page 1 only; locked pages and tabs reopen the paywall. Restore Purchases is also in You > Membership. Please use a Sandbox account to start the trial.

   The Editor: tap the round 11 button. Before any AI use the app asks for consent and explains that the request goes to an AI provider. "Not now" keeps fixed suggestions. It can be turned off in You > The Editor & AI. Crisis words stop AI processing and show the 988 Suicide & Crisis Lifeline.

   Your data stays on the phone. You > Delete all my data erases it; the subscription is managed by Apple.

   Printed magazines are a physical product sold on our website, not in the app.

   Contact: support@issue11.app
   ```
   If test card check 16 failed (Editor not connected), add one line: "The Editor currently shows fixed suggestions only." Don't claim live AI if it isn't live.
14. **Version Release.** Choose **Manually release this version**. Then approval doesn't put it live before Dec 14, and you press Release yourself.

## E. Submit (2 min)

15. **Final look.** Press **Save** at the top right. Pass: no red warnings on the version page, App Privacy, Age Rating or either subscription.
16. Press **Add for Review**. On the next page check the list: the version 1.0 **and** both subscriptions. Then press **Submit for Review**.
    Pass: the status changes to **Waiting for Review**. You'll get an email.

---

## Open items before you press Submit

- **Editor address in the build** (test card, Part 0 step 2). If it's missing, the Editor shows fixed ideas only. That's OK for review if the notes say so.
- **Print order link**: it still opens the issue11.app home page (`app/(tabs)/you.tsx`, and the print screen per the round 1 check). A $29.99 button that lands on a page with nothing to buy can look broken. The order page URL is still needed.
- **AI brand leak fixes** (test card, Leak note). No screen shows a brand today. The "What AI are you?" risk is the one a reviewer could hit. Recommend fixing it in the next Replit update, before submitting if that update lands in time.
- **New magazine maker**: it's not in the code yet as of Dec 4. Keep to the safety net from `.pipeline/lessons.md`: if it isn't solid by Sun Dec 6 noon, submit without it.
