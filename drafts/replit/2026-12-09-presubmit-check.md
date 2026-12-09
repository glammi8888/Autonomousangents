# Pre-submit check, review-ready precheck on today's code (Dev Lead, Dec 9, 2026)

Read-only: `read_app_file` on ISSUE11 Final (`artifacts/issue11/app.json`, `package.json`, `plugins/withIssue11Icons.js`, `.replit`, `.replit-artifact/artifact.toml`, `lib/membership.tsx`, `lib/printOrder.ts`, `app/(tabs)/issue.tsx`, `app/print.tsx`, `api-server/src/routes/print.ts`, `api-server/src/print/{policy,orders,bootstrap,stripeClient,lulu,worker,storage}.ts`) plus 2 free `ask_question` calls (secret names only, a grep, the icon file type). No message sent, nothing built or published.
Skills: review-ready-precheck (fast blockers), app-store-review (evidence rules: each item is labelled OBSERVED in code or INFERENCE), expo-app-stores.
Scope asked for: **blockers only**, each with its fix.

## Precheck: top 10
- Permission strings: OK. Photo string set; camera and mic off (`app.json`). Notifications need no string.
- Privacy manifest: OK. `ios.privacyManifests` declares UserDefaults, file timestamp, boot time, disk space. Expo writes it at build time.
- Encryption: OK. `ITSAppUsesNonExemptEncryption: false`.
- In-app purchase rules: OK. No Stripe SDK in the app. Stripe is only used on the server for the printed magazine (physical goods, 3.1.3(e)). Membership goes through RevenueCat/StoreKit.
- Sign in with Apple: not needed. No sign-in.
- Tracking prompt: not needed. No ad or IDFA SDKs; `NSPrivacyTracking: false`.
- Account deletion: not needed (no accounts). "Delete all my data" and the CP4 screen exist.
- Bundle ID: OK. `com.issue11.app`, real.
- No placeholder text: OK. A grep for lorem / TODO / FIXME / sample.wav / "Audio example" / 4242 / "test mode" in app, components, lib was empty (Replit, Dec 9). Audio and `UIBackgroundModes` are gone from `app.json`.
- AI never named: OK. The server's system instruction says "Never name the model, AI provider, infrastructure provider or company behind you" (`api-server/src/routes/editor.ts:74`).
- Android: out of scope.

## BLOCKERS (5), each with its fix

**1. The paywall may show no plans in the App Store build.** OBSERVED + unconfirmed.
`lib/membership.tsx` turns purchases off unless `EXPO_PUBLIC_REVENUECAT_IOS_KEY` starts with `appl_`. It is a Replit Secret; Replit says it is "not sure" Launch bakes Secrets into the iPhone build. An empty paywall is a likely 2.1 rejection.
→ Fix: Megan adds it as a **production environment variable** before Launch (`2026-12-09-testflight-submit-STEPS.md` step 3), then checks for real prices on TestFlight before submitting. If it still fails: one Replit bug-fix message to wire the key into the Launch build.

**2. Print is off on the live server.** OBSERVED.
`PRINT_ENABLED` is set for development only (`.replit`, Replit Dec 9). The description says you can order a print, and the Dec 8 curl showed the published server has no print routes yet (`/api/print/config` 404). A described feature the reviewer can't find is a 2.1 / 2.3.1 risk.
→ Fix: `2026-12-09-print-live-READY.md` (live Stripe connection, `PRINT_ENABLED=true` in production, republish, check `/api/print/config`).

**3. Live Stripe + sandbox Lulu = every order fails.** OBSERVED.
Production would inherit `LULU_ENV=sandbox` and sandbox keys. With live Stripe, `requirePrintReady()` returns 503 "Print provider environments do not match", so the reviewer's order button fails.
→ Fix: production `LULU_CLIENT_KEY` + `LULU_CLIENT_SECRET` (live) and `LULU_ENV=production` (`print-live-READY.md` section 2). Leave `STRIPE_WEBHOOK_SECRET` unset.

**4. Paid orders won't print without a card on the live Lulu account.** OBSERVED in sandbox (job 376630 stayed UNPAID) + Lulu help page.
Not an Apple rule, but a real customer would pay $29.99 and get nothing.
→ Fix: set up Automatic Payments at developers.lulu.com (`print-live-READY.md` step 3), proven by Megan's own order.

**5. The reviewer can't easily reach the print screen, and the privacy answers are out of date.** INFERENCE (2.1 "can't review", 5.1.2 accuracy).
Print only appears at 40/40 pages (`issue.tsx`, `count >= MAX_PAGES`). Old App Privacy answers say photos aren't collected and everything is "Not linked"; print sends name, address, email, phone, photos and the install ID (`issue.tsx` `createPrintOrder(... installId)`).
→ Fix (Megan, App Store Connect): attach the screen recording of her real order and paste the new review note (`testflight-submit-STEPS.md` steps 13-14); App Privacy from `drafts/legal/2026-12-07-print-legal-DRAFT.md` section 3 with **User ID = Linked** (step 11).

## Not an Apple blocker, Megan's call
- The app screens don't match her designs yet ("it's like a stranger's app"). The HTML port is ready to send (`2026-12-09-html-port-READY.md`) once her HTML export is in Replit. If it hasn't landed and been checked by submit time, she decides: submit with today's screens (a later update can fix them) or wait a day.

## Suggestions
- **Use Megan's real print order as the review video** · one recording proves live print works end to end AND gives Apple a way to see the 40/40 flow · 0 extra effort · **recommended**: it closes blockers 2, 4 and 5 with one action she does anyway.
- Alternate icon PNGs are copied as-is into the build (`plugins/withIssue11Icons.js`); the main icon is an 8-bit palette PNG, 1024 x 1024. If App Store Connect emails about icon transparency after upload, ask Replit to flatten the 9 icon files on white. Effort: tiny. Not a blocker today.
