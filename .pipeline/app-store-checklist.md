# 🍎 App Store readiness checklist (ISSUE11)

Megan's rule: ISSUE11 must qualify for the Apple App Store. The Planner checks new features against this list, and the Reviewer treats a likely rejection as a blocker.
**Last checked:** Jan 1, 2027 by 🩶 OPS Friday retro (sources: developer.apple.com/news items Dec 4 – Dec 31, 2026, titles only; Upcoming Requirements page). No App Review Guidelines change since Oct 16, 2026; no new upcoming requirement. New news items not yet read in full: "Age assurance frameworks and updates" (Dec 23), "Scale your subscriptions with Group Purchases" (Dec 14), "App Replacement" (Dec 14); none is a requirement for 1.0. Reminder: new age-rating questions are due for all apps by Jan 12, 2027. Previous check Dec 4. Re-verify before every submission.

## Build & tooling
- [ ] Built with **Xcode 26 / iOS 26 SDK or later** (required for uploads since Apr 28, 2026). Check that the Despia or Capacitor output meets this. Current release is iOS 27: build and test with the latest Xcode 27.x.
- [ ] Deployment target iOS 13 or later (required since Sep 9, 2026; any modern build meets this).

## Not "just a website" (4.2 minimum functionality + June 2026 "adds value" rule)
- [ ] Feels like a real app, not a wrapped website: native navigation, push notifications, offline basics, haptics/share sheet where natural.
- [ ] Clear reason to exist in a crowded category (journaling): the magazine-cover experience is the differentiator. Say it in the review notes.

## Make Apple happy (featuring)
- [ ] Design follows the current Apple Human Interface Guidelines and the latest iOS design language (iOS 26/27). Checked during app design in October.
- [ ] **iPhone Duo (foldable, on sale Oct 23, 2026, runs iOS 27.1):** layouts adapt to its new screen sizes, poses and orientations (no fixed phone-width layouts). Test in the Xcode 27.1 simulator. Apple is promoting apps "purpose-built" for it: a spread-style magazine view on the open fold is a featuring opportunity. (Apple news, Sep 16 + 18, 2026)
- [ ] Use recent iOS features where they fit naturally (widgets later, notifications, App Intents/Shortcuts). Apple features apps that adopt what's new.
- [ ] Re-checked monthly by the Manager's Friday retro (first Friday).

## Privacy (5.1)
- [ ] Privacy policy link inside the app and in App Store Connect.
- [ ] Accurate App Privacy "nutrition label" (what data is collected and why).
- [ ] Every permission prompt (notifications, photos, etc.) has a clear purpose text and is asked only when needed.
- [ ] **AI:** explicit user permission before sending personal data (journal entries, photos) to any third-party AI service (2026 rule).
- [ ] Privacy manifests present for third-party SDKs.
- [ ] If there are accounts: **account deletion inside the app** (5.1.1(v)). v1 has NO accounts (Megan Nov 27 + Dec 4), so this does not apply; ship "Delete all my data" instead. Re-check if sign-in ever returns.
- [ ] App Tracking Transparency prompt only if we track users across apps or websites.

## Login (4.8)
- [ ] If offering Google/social login, also offer an equivalent privacy-focused option (Sign in with Apple).
- [ ] Demo account + instructions in the review notes if login is required.

## Payments (3.1)
- [ ] Digital subscriptions use Apple in-app purchase (RevenueCat is fine).
- [ ] Before paying, the user sees the price, renewal period, trial terms and how to cancel.
- [ ] "Restore purchases" button. Links to Terms (EULA) and Privacy on the paywall.

## Completeness & honesty (2.1, 2.3)
- [ ] No placeholders, "coming soon", lorem ipsum, broken links or crashes. Note: the beta safety valve (audio/video shown as "coming soon" in TestFlight) is beta only; the Jan App Store build must ship them complete or hide them.
- [ ] Screenshots and description show the real app. No fake reviews or ratings.
- [ ] Wellness wording only: no medical or therapy claims.
- [ ] If users can share content publicly: report, block and moderation (1.2).
- [ ] Age rating questionnaire answered honestly.

## Sources
- https://developer.apple.com/news/ (checked Dec 4, 2026)
- https://developer.apple.com/news/?id=4o5ie73a (Nov 17 tax and price updates)
- https://developer.apple.com/news/upcoming-requirements/
- https://developer.apple.com/app-store/review/guidelines/
- https://9to5mac.com/2026/06/09/apple-tightens-app-review-guidelines-against-apps-that-do-not-add-value-to-the-app-store/

## Desktop / web version (added Oct 1, 2026) — DROPPED from V1 by Megan, Oct 1. Keep for later reference.
- [ ] 3.1.3(b): anything sold on the website (subscription) is ALSO available as in-app purchase in the iOS app; web purchases may then unlock the app.
- [ ] 4.2: the iOS app is not just the web editor in a wrapper (native navigation, push, offline, haptics, photo picker, share sheet).

## AI-made magazine (added Oct 1, 2026, spec: design/magazine-ai-spec.md)
- Consent screen before journal text is sent to the AI service; can be turned off in Settings.
- Privacy labels and AI data disclosure updated; the provider must not train on or keep user data (verify its terms).
- Account deletion also deletes generated issues.
- Re-check current App Store guidelines on AI and user data at build start and before submission.
- Lucky Star (AI helper, spec: design/lucky-star-spec.md): "AI can make mistakes" label, crisis-word message with resources, no health/medical/financial advice, app still works with AI turned off.

## New since Oct 2, 2026 (checked Nov 6 by 🩶 OPS)
- [ ] **Age rating questionnaire (from Nov 16, 2026; all apps by Jan 12, 2027):** answer the new "Shared Location" and "Dating and Relationships" descriptors in App Store Connect. ISSUE11 has neither → answer No, but the answers are required before submission.
- [ ] **Guideline 2.5.19 (Oct 16):** no hidden or undocumented features and no feature switch-on after approval. Anything behind a remote flag (e.g. the Editor, print orders) must be visible in review or described in the review notes.
- [ ] **Guideline 2.3.14 (Oct 16):** new rule on creative assets (screenshots, previews). Use real app UI in screenshots; re-read 2.3.14 before making the App Store screenshots.
- [ ] **Guideline 1.2 (Oct 16):** explicitly bans nonconsensual intimate imagery incl. AI-generated. If users can upload photos to their magazine, keep the report/remove path and AI image rules in place.
- [ ] **iPhone Duo (launched Oct 23):** iPhone Duo screenshots required for submissions from April 2027. Submitting before April → optional, but recompile with Xcode 27.1+ and check the layout on Duo.
- [ ] **SDK minimum (from Sep 9 notice):** from April 2027, uploads must use the iOS 27 SDK. Plan the build for that if submission slips past March.
- Opportunity: **Retention messages (Nov 4)** in the subscription cancellation flow (text, image or offer) are configurable in App Store Connect. Worth adding at launch (Revenue Lead).
- Opportunity: **new product page headers / search result assets (Oct 5)** help App Store featuring; add to the ASO plan.

## New since Nov 6, 2026 (checked Dec 4 by 🩶 OPS, for the Dec 6 submission)
- **No App Review Guidelines change since Oct 16** and **no new Upcoming Requirement** (newest is Sep 9, iOS 13 minimum). Nothing new blocks Sunday's submission.
- Live text re-read Dec 4: **5.1.2(i)** "clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so" → our consent screen before journal text goes to an AI provider stays mandatory. **3.1.3(e)** physical goods "must use purchase methods other than in-app purchase" → print $29.99 via Stripe/Apple Pay is correct; never IAP. **5.1.1(v)** only applies "if your app supports account creation" → not us in v1. **3.1.2(c)** describe what the user gets for the price before subscribing. **2.3.14** creative assets must not show "specific or discounted pricing information" → keep prices and "free trial" out of screenshots/previews.
- **Age rating descriptors (Nov 2 notice):** answer the new questions in App Store Connect before submitting (ISSUE11: No to Shared Location and Dating). Rating 16+.
- **Tax and price updates (Nov 17):** price changes Dec 3 in Botswana, Colombia, Egypt, Rwanda, Türkiye (auto-renewable subscriptions excluded); California sales tax on some app categories from Jan 1, 2027 (added at checkout by Apple). No action for us.
- **Retention messages for subscriptions (Nov 4):** live in App Store Connect; add one at launch week (Revenue, optional, not a blocker).
- **SDK/Xcode:** unchanged. Xcode 26+ required now; iOS 27 SDK required from April 2027. Build with the latest Xcode 27.x.
- Opportunity for featuring: **Siri AI open to all developers (Nov 3)** + App Intents ("Add a page to my Issue", "Open today's journal") would fit v1.1. App Store Awards announced Dec 3 (featuring calendar is in holiday mode; the Nov 24 nomination stands).
