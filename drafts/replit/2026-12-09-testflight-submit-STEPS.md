# From "Publish" in Replit to "Submit for Review": Megan's click-by-click (Dec 9, 2026)

Dev Lead, for Megan. Agents never publish, build, log in to App Store Connect or submit. You press every button.
Skills used: expo-app-stores (reference only, no EAS commands), app-store-review, review-ready-precheck, asc-submission-health (checklist only).
Reused: `2026-12-05-ASC-SUBMIT-STEPS.md` (full App Store Connect walk-through; still valid except the changes marked **NEW** below), `2026-12-05-TESTFLIGHT-TEST-CARD.md`.

## How this app builds for iPhone (read today)
- No `eas.json`. The app uses **Replit's own App Store publishing** (Expo Launch: `create-launch` in `artifacts/issue11/package.json`, a "mobile" artifact in `.replit-artifact/artifact.toml`). The build runs on Expo's servers and lands in App Store Connect. Replit: it "can take up to 45 minutes" (docs.replit.com/build/mobile-upload-ios, read today).
- `artifacts/issue11/app.json`: name ISSUE11, bundle ID `com.issue11.app`, version `1.0.0`, iPhone only (`supportsTablet: false`), photo string set, camera/mic off, encryption flag `false`, privacy manifest declared, 8 alternate icons via `plugins/withIssue11Icons.js`.
- Build number: not in `app.json`. Replit's docs don't say how Launch numbers builds. If App Store Connect refuses a build as a duplicate number, stop and tell Dev Lead.
- Server address in the build: `EXPO_PUBLIC_DOMAIN = issue-11-final.replit.app` (production env, `.replit`).
- RevenueCat key: the app needs `EXPO_PUBLIC_REVENUECAT_IOS_KEY` starting `appl_` (`lib/membership.tsx`), or the paywall says "Plans didn't load". It's set as a Replit **Secret**, and Replit says it is **"not sure"** whether Launch bakes Secrets into the iPhone build. Step 2 handles this.

## Before you start (tonight)
- [ ] Print live is done: `2026-12-09-print-live-READY.md` steps A to C, and `/api/print/config` shows `"enabled":true`.
- [ ] The HTML port round is checked by Dev Lead, and you've looked at the app in Expo Go and are happy. If not, you decide: submit with today's screens, or wait.

## Tomorrow

### 1. Publish the server (5 min)
1. ISSUE11 Final → wait until no task is running → **Publish** → **Republish** (skip if you just did it tonight and nothing changed since).
2. Safari: `https://issue-11-final.replit.app/api/healthz` shows `status`, and `/api/print/config` shows `"enabled":true`.

### 2. Make sure the RevenueCat key reaches the build (3 min)
3. In the publishing settings, production **environment variables** (the same place as `EXPO_PUBLIC_DOMAIN`), add `EXPO_PUBLIC_REVENUECAT_IOS_KEY` with your RevenueCat **Apple** public key (starts `appl_`, from RevenueCat → Project settings → API keys; not the Test Store key). This is RevenueCat's public app key, made to ship inside the app, so a plain variable is fine. Never paste it in chat.
   Why: Replit couldn't confirm that Launch reads Secrets. A production variable is how the server address already gets in.

### 3. Build and upload (10 min of clicks, up to 45 min waiting)
4. **Publishing** tab → **Start publishing to the App Store** (on later runs it may say Publish to App Store).
5. Confirm the Expo project → **Sign in with Apple** (your Developer account; Replit says it doesn't keep the password).
6. **Use existing** app → ISSUE11, bundle ID `com.issue11.app`. This bundle ID can't change after the first publish.
7. Let it pick or create the certificate → **Launch to App Store**. Go do something else; Replit notifies you. If it seems stuck, check **Builds** in your Expo dashboard.

### 4. Test on your iPhone (about 45 min, most of it making 40 pages)
8. Email "...invited you to test ISSUE11" → **View in TestFlight** → **Install**. No email: App Store Connect → ISSUE11 → **TestFlight** → add yourself to **Internal Testing**.
9. Must pass, or stop and send Dev Lead a screenshot:
   - Paywall shows **real prices** (not "Plans didn't load"). If it says that, the key didn't reach the build: stop.
   - Sandbox: start the Yearly trial, then **Restore purchases** works, and You → Membership shows the price and renewal date.
   - One Editor reply works (tap the 11).
   - **Print, for real:** finish 40 pages, order with Apple Pay while **screen recording**. Pass: "Archive Issue NN?" appears; Stripe shows the payment; Lulu Print Jobs shows it paid (`2026-12-09-print-live-READY.md` step 16-17). Save the recording; it goes to Apple in step 14.
   - Take the App Store screenshots now (6.9-inch, 1320 x 2868) if your current set doesn't match the new screens.

### 5. App Store Connect (35 min)
Follow `2026-12-05-ASC-SUBMIT-STEPS.md` sections A to E, with these changes:

10. **Text fields:** paste from `drafts/aso/2026-12-07-APP-STORE-CONNECT-PASTE.md` section 2 (Name, Subtitle, Keywords, Promotional Text, Description). That description already ends with the subscription lines, the EULA and the privacy link.
11. **NEW · App Privacy:** use `drafts/legal/2026-12-07-print-legal-DRAFT.md` **section 3** instead of the old 3-row answer. Name, Email, Phone, Physical Address, Photos, Other User Content, Purchase History: all **Linked**, App Functionality, no tracking.
    Settle the open row: **Identifiers → User ID = Linked.** The app sends its install ID with each print order (`issue.tsx` → `createPrintOrder(... installId)`), and the server keeps it with the order (`orders.ts`, `install_hash`). Then **Publish** the privacy answers.
12. **Build:** pick the build you just tested. Attach **Yearly** and **Monthly** on the version page (step 12 of the old sheet; Apple checks this for a first subscription).
13. **NEW · App Review notes:** paste this whole block (it replaces the Dec 5 notes and the section 4 draft, which assumed test mode):
```
No account needed. Finish onboarding, then tap "See my sneak peek" to reach the paywall.

The paywall loads Yearly (1-week free trial) and Monthly from the App Store, with Restore Purchases, Terms (Apple standard EULA), Privacy and Close. Close opens a preview of your cover and page 1 only; locked pages and tabs reopen the paywall. Restore Purchases is also in You > Membership. Please use a Sandbox account to start the trial.

The Editor: tap the round 11 button. Before any AI use the app asks for consent and explains that the request goes to an AI provider. "Not now" keeps fixed suggestions. It can be turned off in You > The Editor & AI. Crisis words stop AI processing and show the 988 Suicide & Crisis Lifeline.

Printed copies (physical goods, guideline 3.1.3(e)): when an Issue has all 40 pages, the Issue screen shows "Order my print · $29.99". This is a printed magazine mailed to a US address, paid with Stripe Checkout (Apple Pay or card) in a Safari view, not with in-app purchase. It does not unlock any digital content or membership. Before ordering, you tick a consent box; the Issue PDF and shipping details then go to our payment provider (Stripe) and our print partner (Lulu) for that order only.
Print runs live during review: an order is a real charge and a real print job. We will refund in full any order placed during review. Reaching 40 pages takes a while, so the attached screen recording shows the full order on this build.

Everything else in the app stays on the phone. You > Delete all my data erases it; the subscription is managed by Apple.

Contact: support@issue11.app
```
14. **NEW · Attachment:** in App Review Information, attach the screen recording from step 9.
15. **Version Release:** **Manually release this version**, so approval doesn't put it live before Dec 14.
16. **Save** → no red warnings → **Add for Review** → check the list shows version 1.0 **and** both subscriptions → **Submit for Review**. Pass: status **Waiting for Review**.

### 6. During review
- A "successful payment" email from Stripe while ISSUE11 is **In Review**: refund it in Stripe (`2026-12-09-print-live-READY.md` section 5).

## Your minutes tomorrow
Publish 5 · key 3 · Launch clicks 10 (+ up to 45 waiting) · TestFlight test incl. 40 pages and the print order 45 · App Store Connect 35 = **about 100 minutes of your time**, plus the build wait.
