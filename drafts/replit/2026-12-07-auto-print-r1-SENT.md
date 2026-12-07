# Replit message · Auto print round 1 (SENT, Dec 7)

SENT: 2026-12-07 18:03 UTC via update_app_using_prompt, text below sent verbatim. turnId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc/01a1fb12-907a-700a-861e-cb7ae62fcb41/01a251ac-5d5a-7768-824d-e3472a77ee1d, phase "updating". Not yet confirmed landed: check timeUpdated, EVIDENCE-NOTES "## Auto print round 1" and artifacts/api-server/src/routes/print.ts before calling it done.
Round 1 of max 3. Replaces the paused Dec 6 send (`2026-12-06-auto-print-SENT.md`, no code written; see `2026-12-06-auto-print-check.md`).
Approval: Megan Dec 6 ("why cant we set that up today", "ok"), Apple Pay Dec 6, print in the launch build Dec 7 ("we are going to add the print to the app we are submitting").
Preflight (ask_question, Dec 7, read-only): "Idle; Stripe is connected in test mode; LULU_CLIENT_KEY, LULU_CLIENT_SECRET, and LULU_ENV are all present in Secrets."
Changes vs Dec 6 text: opener; Stripe via Replit's connected integration ("ISSUE11 Final Sandbox", test mode), no STRIPE_SECRET_KEY; webhook self-registration through the connector; no pausing for connections. Everything else verbatim (privacy line, APPLE PAY section).

---

## Message sent (everything between the lines)

---

Stripe is connected (test mode) and the Lulu sandbox secrets are added. Build auto-print round 1 now, end to end.

ISSUE11 automatic print orders, round 1. ONE update. This replaces the paused Dec 6 task (no code was written then). Goal: a paid print order reaches Lulu with no human step. Do NOT touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, RevenueCat, entitlements, purchase/Restore, onboarding, or any layout in lib/layouts/defs/. No other features.

A. App (artifacts/issue11)
1. "Order my print · $29.99" (40/40 screen, app/(tabs)/issue.tsx): build the PDF with the existing useIssuePdf().withPdf (keep the "Fix page N" errors), keep the order code (ensurePrintOrderCode), then call the API server: POST /api/print/orders (returns order id + a short-lived signed upload URL in Replit Object Storage), upload the PDF file directly to that URL (never through the JSON body), then POST /api/print/orders/:id/checkout (returns the Stripe Checkout URL). Open it with WebBrowser.openAuthSessionAsync(url, 'issue11://print').
2. Remove the email step completely: the mail composer and share fallback in lib/printOrder.ts deliverPrintOrder, the "Send your Issue" alert, and expo-mail-composer from package.json and the app.json plugins. Nothing is emailed to support@issue11.app anywhere in the order flow. Replace printOrderUrl and PRINT_PAYMENT_LINK with the server calls.
3. Return: on issue11://print?status=success the app calls GET /api/print/orders/:code; only when the status is paid or later it shows the existing "Archive Issue NN?" alert; confirm = archiveIssue() + requestReviewAfterOrder() (keep every round 2 guard). On cancel, nothing changes. Keep the "I've ordered it" button as a fallback after checkout opened; it also checks the status first and says "We haven't received your payment yet." if not paid.
4. Privacy line under the consent checkbox goes back to this, word for word:
"To print and mail your copy, your Issue file (your photos and words) and your shipping details go to our payment provider and our print partner. They're used only for this order."
Keep the checkbox text, the unticked default and the disabled Order button until ticked.
5. PRINT_ENABLED: the app calls GET /api/print/config. If enabled is false, or the call fails, hide the whole print block (checkbox, privacy line, Order button, "Printed and shipped" line). Download PDF and Read stay.

B. Server (artifacts/api-server, new routes/print.ts)
6. POST /api/print/orders: rate limit per installId and IP; create a print_orders row (state created) and a random UUID file key; return a signed PUT URL (Replit Object Storage, private bucket, about 15 min). Max 100 MB.
7. POST /api/print/orders/:id/checkout: check the file exists, starts with %PDF, has 41 pages of 612x792 pt (cover + 40). Create a Stripe Checkout Session through Replit's connected Stripe integration (the "ISSUE11 Final Sandbox" account, test mode; use the connector's client, do not ask for a STRIPE_SECRET_KEY secret): mode payment, one line "Printed Issue" 2999 USD set on the server (never taken from the app), shipping_address_collection allowed_countries ['US'], phone_number_collection enabled, client_reference_id and metadata.printOrderCode = the order code, metadata.fileKey = the file key, success_url and cancel_url = GET /api/print/return on this server, which 302-redirects to issue11://print?code=<code>&status=success|cancel. Return the session URL.
8. POST /api/print/stripe-webhook for checkout.session.completed: mount it with express.raw({ type: 'application/json' }) BEFORE the global express.json (keep the 12kb JSON limit for everything else). Verify the signature with stripe.webhooks.constructEvent; invalid = 400 and nothing else. Idempotent: UNIQUE stripe_session_id on print_orders; a replayed or concurrent event never creates a second Lulu job. Answer Stripe 200 quickly and process in the background with retries and backoff.
9. Webhook secret with no manual step (use the connected Stripe integration for these API calls): on startup, if STRIPE_WEBHOOK_SECRET is not set, list Stripe webhook endpoints; if none points to <this server's public URL>/api/print/stripe-webhook, create one for checkout.session.completed through Stripe's API and store its signing secret in one database config row. Never log it, never return it from any route. If STRIPE_WEBHOOK_SECRET is set, it wins. Only if self-registration is truly impossible with the connector, say so and name the one secret Megan must add (by name). Public URL = the published domain when deployed, REPLIT_DEV_DOMAIN in the workspace.
10. After payment: (a) Cover: take page 1 of the uploaded PDF (the front cover). Call Lulu POST /cover-dimensions/ with the pod_package_id and interior page count 40. Build ONE wrap page with pdf-lib: back, spine, front, with Lulu's bleed. Front = page 1 scaled to fill the front panel. Back = solid #F3F3F1 with the ISSUE11 wordmark (assets/images/reference/wordmark-white.png tinted to ink, or the existing ink wordmark) small and centred. (b) Interior: pages 2-41, each 612x792 page scaled to fill 630x810 pt (US Letter + 0.125 in bleed each side), centred. Confirm the bleed and safety margin in Lulu's current docs. (c) Run Lulu's interior and cover validation endpoints. (d) Create the Lulu print job: external_id = order code, line item with signed GET URLs (7 days) for the interior and cover, quantity 1, the shipping address, name, phone and email from the Stripe session, and the shipping level. (e) Save the Lulu job id, status and state lulu_submitted on the order.
11. pod_package_id: US Letter 8.5 x 11 in, full colour, standard colour paper, gloss cover, and the binding that fits 40 interior pages (saddle stitch is likely; sources disagree on its max, 44 vs 48). Confirm the exact pod_package_id and the binding's page-count limits from Lulu's CURRENT docs or API. Do not guess. Write the source URL in EVIDENCE-NOTES.
12. Shipping level: the cheapest Lulu shipping level that includes tracking, confirmed from Lulu's docs and a sandbox print-job cost calculation. Write the costs you saw in EVIDENCE-NOTES.
13. Lulu: LULU_ENV=sandbox -> https://api.sandbox.lulu.com, otherwise https://api.lulu.com. OAuth client credentials with LULU_CLIENT_KEY and LULU_CLIENT_SECRET; cache the token until expiry.
14. Clean-up job: delete unpaid uploads after 24 h and order files 30 days after Lulu reports shipped. Keep only what the order needs.
15. PRINT_ENABLED env var (default false) drives GET /api/print/config. Set it true in the development environment only after the end-to-end test passes.
16. Stripe = Replit's connected Stripe integration (test mode). Secrets by name only: LULU_CLIENT_KEY, LULU_CLIENT_SECRET, LULU_ENV (= sandbox), optional STRIPE_WEBHOOK_SECRET. Never log, print or return any value. Never read or commit .env files. Database changes in the development database only.

C. Evidence and tests
- End-to-end in Stripe TEST mode + Lulu SANDBOX: pay with test card 4242 4242 4242 4242 and a US address; report the Stripe event id, the order row (no secrets), the Lulu sandbox print job id and its status, and Lulu's cover and interior validation results.
- Replay the same webhook event: still exactly one Lulu job. Bad signature: 400, no job. PRINT_ENABLED=false: screenshot of the 40/40 screen with no print block.
- Unit tests: privacy line text exact; no mail composer import left; price comes from the server; idempotency; cover wrap size equals Lulu's cover-dimensions; interior page size 630x810; LULU_ENV host switch.
- Add "## Auto print round 1" to attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md with all of the above and the files changed.
- Run pnpm run typecheck and TZ=America/Los_Angeles node --test artifacts/issue11/tests/*.test.cjs scripts/security-dependencies.test.cjs, plus the new server tests. Report pass counts. SHA-256 check that Paywall.tsx, lib/membership.tsx and lib/membershipAccess.ts are unchanged.
- Do not pause to ask for a connection or a secret: Stripe is connected and the Lulu secrets are present. If a live call still fails, build every file and test anyway, skip only that call, and say exactly what is missing (by name).

APPLE PAY (Megan, Dec 6, word for word: "i def want apple pay for payments too (and stripe) for magazine"): the $29.99 print checkout must offer Apple Pay AND card. Use Stripe Checkout with Apple Pay enabled (payment_method_types or automatic payment methods incl. card + apple_pay/wallets). Apple Pay only shows in a Safari-based view: confirm on a real iPhone that Apple Pay appears on the Stripe page. If it does not appear inside WebBrowser.openAuthSessionAsync, open with WebBrowser.openBrowserAsync (SFSafariViewController) and return via the issue11://print deep link from Stripe's success_url. Do NOT use Apple in-app purchase for print (App Store guideline 3.1.3(e), physical goods). Add a line to the evidence: screenshot of the Stripe page showing Apple Pay.

Reply with files changed, the Lulu sandbox job id and status, and test counts. Save everything. Don't publish.


---
