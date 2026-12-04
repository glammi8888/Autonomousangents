Mode B: Rejection recovery (prepared in advance, no rejection received yet)

# Apple rejection kit: the 5 likeliest reasons for ISSUE11
🛠 Dev Lead · Dec 4, 2026 · approved to draft by Megan ("yes", Dec 4)

- **App:** Replit "ISSUE11 Final" (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc). No accounts. Subscription via RevenueCat (yearly with 7-day trial, monthly). Print $29.99 sold outside in-app purchase. The Editor uses an AI provider after consent.
- **Based on:** `drafts/replit/2026-12-04-round1-check.md` (code read Dec 4), `drafts/product/2026-12-04-ios-ux-review.md`, `design/PRINT-PURCHASE.md`.
- **Apple text:** quoted lines re-fetched from developer.apple.com/app-store/review/guidelines on Dec 4, 2026. The 3.1.2 EULA and disclosure details come from the skill's bundled references (verified 2026-08-10) and Schedule 2: recheck before relying on them.
- **Evidence labels:** OFFICIAL = Apple's text · OBSERVED PATTERN = common in reported rejections · INFERENCE = our judgment.
- **Replies are drafts for Megan to send** in App Store Connect → Resolution Center. Edit the [brackets]. Never invent a fix you didn't ship.

---

## 1. Guideline 3.1.2: subscriptions and paywall
**Why it might happen (OBSERVED PATTERN):** missing EULA link in the App Store description; paywall terms that don't match the selected plan; paywall shows no plans ("Plans didn't load") because the RevenueCat key or products aren't live; subscriptions not attached to the version; "Founding member price" read as fake urgency.
**Prevent before submitting:**
- [ ] Version 1.0 → "In-App Purchases and Subscriptions": Yearly and Monthly selected, each "Ready to Submit" with a paywall review screenshot.
- [ ] Description ends with a Terms of Use (EULA) link and the Privacy Policy link (OFFICIAL, 5.1.1(i) for privacy).
- [ ] TestFlight: Yearly selected and Monthly selected each show their own price, length, renewal and cancel terms (code OK per round 1, check on device).
- [ ] `EXPO_PUBLIC_REVENUECAT_IOS_KEY` set for the release build (name only).
- [ ] "Founding member price": true rule written down, or removed (Megan).
- [ ] Prices in App Store Connect = RevenueCat = paywall ($39.99/year, $9.99/month).

**Reply draft (FIX):**
> Thank you for the review. We have updated the subscription screen in build [number]. Each plan now shows its title, length, full price and renewal terms, and the text updates when the user selects Monthly or Yearly. Restore Purchases, Terms of Use (EULA) and Privacy Policy links are on the paywall and in You → Membership. We also added the Terms of Use link to the App Store description. To reach the paywall: finish onboarding and tap "See my sneak peek." We'd be grateful for another look.

---

## 2. Guideline 3.1.1 vs 3.1.3(e): physical print sold outside in-app purchase
**Apple's text (OFFICIAL, 3.1.3(e)):** "If your app enables people to purchase physical goods or services that will be consumed outside of the app, you must use purchase methods other than in-app purchase to collect those payments, such as Apple Pay or traditional credit card entry."
**Why it might happen (INFERENCE):** a reviewer sees "$29.99" plus a web payment link and reads it as buying digital content outside IAP (3.1.1). Risk grows if the print also unlocks anything digital, or if the "Become a member" line promises print.
**Prevent before submitting:**
- [ ] The print order unlocks nothing in the app. It only ships a printed copy.
- [ ] Order screen says plainly: "A printed, mailed copy of your Issue. Ships in the US."
- [ ] "Become a member" copy doesn't include print (UX review #8).
- [ ] Order button opens the real order page, not the home page (round 1 SHOULD FIX 2).
- [ ] Review notes explain the print order (the button is active only at 40 of 40 pages, so a reviewer won't reach it on a fresh install) and attach a screenshot or short video of the order flow.

**Reply draft (CLARIFY):**
> Thank you for the review. The $29.99 purchase is a printed paper copy of the user's magazine, printed by our print partner and mailed to a US address. It is a physical good consumed outside the app, so under Guideline 3.1.3(e) we collect payment with card or Apple Pay through our payment processor. The print purchase unlocks no digital content or features. All digital features are sold only through the in-app subscription. A screenshot of the order flow is attached. Please let us know if you'd like any wording on the order screen changed.

---

## 3. Guideline 5.1.1 / 5.1.2(i): data, permissions and AI consent
**Apple's text (OFFICIAL, 5.1.2(i)):** "You must clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so."
**Why it might happen (OBSERVED PATTERN):** App Privacy labels don't list what the Editor sends to the AI provider; "Not now" still sends text; the privacy policy doesn't name the AI provider and the data; "Your photos stay on your phone" conflicts with the print upload; a pre-permission screen looks like a system prompt.
**Prevent before submitting:**
- [ ] A36 consent appears before any AI call; "Not now" sends nothing (test on TestFlight with the Editor off).
- [ ] AI on/off reachable in You.
- [ ] Privacy policy (issue11.app/privacy) names the provider and the data sent. In-app copy stays "an AI provider".
- [ ] App Privacy published: user content sent for the Editor; purchases; print order data (name, address, email, Issue file with photos) if the print flow is live.
- [ ] The print order screen says the Issue file is sent to the print partner.
- [ ] A35 and B14 buttons say "Continue" (done per round 1).

**Reply draft (FIX or CLARIFY):**
> Thank you for the review. Before any text is sent to an AI provider, ISSUE11 shows a consent screen that explains what is shared and why, with a clear "Not now" choice. If the user declines, nothing is sent and the app uses built-in ideas instead. Users can turn this off at any time in You. Our privacy policy at issue11.app/privacy and our App Privacy details describe the data shared and the provider. [In build (number) we also clarified: (change).] Photos stay on the device unless the user orders a printed copy, and the order screen says so.

---

## 4. Guideline 2.1: app completeness
**Apple's text (OFFICIAL, 2.1(a)):** "placeholder text, empty websites, and other temporary content should be scrubbed before submission."
**Why it might happen (OBSERVED PATTERN):** "Not set up yet" strings on the paywall, icons and You (round 1 SHOULD FIX 1); the Editor falls back to fixed ideas because the release domain isn't set (`EXPO_PUBLIC_DOMAIN`), so the AI feature looks broken; the server is asleep during review; empty paywall; the print link lands on a page with nothing to buy; the gym leftover artwork.
**Prevent before submitting:**
- [ ] Round 1 Replit fix message sent and re-checked (all 5 items).
- [ ] The published API is always on (Replit deployment, not a dev URL) for the full review window.
- [ ] TestFlight on a real iPhone: onboarding both paths, paywall loads plans, sandbox purchase, Restore, Close → preview, one Editor reply, Delete all my data, App icon change.
- [ ] issue11.app/terms, /privacy and the print order page are live and finished.
- [ ] Review notes: no account needed, how to reach the paywall, Close gives a limited preview, the Editor asks first.

**Reply draft (FIX):**
> Thank you for the review, and sorry for the trouble. We found the cause: [our server was unreachable during review / a message was left from development]. In build [number] we fixed it and tested the full flow on a physical iPhone: onboarding, the subscription screen, purchase and Restore, the Editor and data deletion. The server is now on a production host and monitored. No account is needed. To reach the paywall, finish onboarding and tap "See my sneak peek." We'd be grateful for another review.

---

## 5. Guideline 4.3 / 4.2 / 2.3: similarity, minimum functionality and metadata
**Apple's text (OFFICIAL):** 4.3(b) "Don't submit apps that are indistinguishable from what's already widely available." · 2.3.7 "don't try to pack any of your metadata with trademarked terms, popular app names, pricing information, or other irrelevant phrases."
**Why it might happen (INFERENCE):** vision board and journaling apps are a crowded category; screenshots that look like a template; celebrity names in the app (A09, B08) leaking into screenshots or keywords; prices or "AI" brand names in the title, subtitle or keywords; screenshots that show features not in the build (audio, accounts).
**Prevent before submitting:**
- [ ] Screenshots show the real build: your cover, a magazine page, the 40-page print screen. Nothing that isn't in v1 (no audio).
- [ ] No celebrity names or photos in screenshots, keywords or description.
- [ ] No prices, competitor names or AI brand names in title, subtitle or keywords.
- [ ] Review notes describe what is unique in one line: a personal magazine you build page by page and can order as a printed copy.
- [ ] Description makes no outcome promises.

**Reply draft (CLARIFY):**
> Thank you for the review. ISSUE11 is a personal magazine maker. Each user builds a 40-page Issue about their own life: they pick the cover star, add their own photos and write the pages in a journal. The finished Issue can be ordered as a printed, mailed magazine. Layouts are original designs made for this app, and content is generated from each user's own answers and journal, so no two Issues are the same. A short screen recording of the flow is attached. We're happy to answer any questions about the app's functionality.

---

## How to resubmit fast (5 lines)
1. Read Apple's full message and copy it word for word into a new file `drafts/replit/<date>-rejection.md`. Dev Lead maps every sentence to a fix or a reply.
2. Metadata-only issue (description, screenshots, notes): fix it in App Store Connect and reply. No new build needed.
3. Code issue: ONE Replit fix message, Dev Lead re-checks the files, Megan tests on TestFlight, then a new build.
4. Reply in Resolution Center first (polite, factual, what changed, where to find it), then press "Submit for Review" again on the same version.
5. Stuck on a policy reading after one reply: ask for a call (App Review → Contact Us → Request a call) or file an appeal. Never resubmit the same build unchanged.
