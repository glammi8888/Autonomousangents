# Auto-print SPEC · Stripe Checkout -> server -> Lulu Print API (no human step)

Owner: Dev Lead. Written Dec 6 2026, 08:25 UTC.
Approval: Megan, word for word "why cant we set that up today", then "ok" (`.pipeline/lessons.md` 2026-12-06 DECISION). RULE (Megan): never any manual per-order step for her.
Cutoff: not fully working by Sun Dec 6, 3pm PT -> submit with `PRINT_ENABLED` off (print hidden), switch on in the first update.
Replit message: `drafts/replit/2026-12-06-auto-print-NEXT.md` (round 1, not sent yet: Replit busy with round 2 at 08:20 UTC).

## Logic (what you see · what you can do · where it goes · underneath)

| Step | User sees / does | Underneath |
|---|---|---|
| 1 | 40/40 screen: consent checkbox (unticked), privacy line, "Order my print · $29.99" | App asks `GET /api/print/config`. `enabled:false` or no answer = the whole print block is hidden (checkbox, privacy line, Order button, "Printed and shipped" line). Download PDF and Read stay. |
| 2 | Ticks consent, taps Order | App builds the PDF (existing `useIssuePdf().withPdf`, same "Fix page N" errors), gets/keeps `printOrderCode`, then `POST /api/print/orders` -> server returns an order id + a short-lived signed upload URL in Replit Object Storage (private, unguessable key). App uploads the PDF straight to storage (never through the 12kb JSON body). |
| 3 | Stripe Checkout opens in an in-app browser sheet | `POST /api/print/orders/:id/checkout`: server checks the file exists, is a PDF, 41 pages of 612x792 (cover + 40), then creates a Stripe Checkout Session: mode payment, one line "Printed Issue" $29.99 USD (price set on the server, never from the app), `shipping_address_collection`, phone collection on (Lulu needs a phone), metadata `printOrderCode` + `fileKey`, `client_reference_id` = code, success_url and cancel_url on the API server. App opens it with `WebBrowser.openAuthSessionAsync(url, 'issue11://print')`. |
| 4 | Pays (Apple Pay or card, Stripe's page) | Server success page 302-redirects to `issue11://print?code=...&status=success`; cancel -> `status=cancel`. |
| 5 | Back in the app: "Archive Issue NN?" alert opens by itself after a confirmed payment | App calls `GET /api/print/orders/:code` and shows the alert only when status is `paid` or later. Confirm -> `archiveIssue()` + `requestReviewAfterOrder()` (round 2 guards unchanged). "I've ordered it" button stays as a fallback when the return link was missed, and also checks status first. Cancel return: nothing changes, no archive. |
| 6 | Nothing (no email, no manual step) | Stripe webhook `checkout.session.completed` -> verify signature -> idempotent on session id -> build cover wrap + bleed interior -> Lulu print job -> save Lulu job id + status on the order. |

## Server pieces (artifacts/api-server, Express 5)

- **Routes** `artifacts/api-server/src/routes/print.ts`: `GET /print/config`, `POST /print/orders`, `POST /print/orders/:id/checkout`, `GET /print/orders/:code`, `GET /print/return`, `POST /print/stripe-webhook`.
- **Webhook raw body:** mount the webhook with `express.raw({ type: 'application/json' })` BEFORE the global `express.json`. Keep the global 12kb JSON limit.
- **Signature:** `stripe.webhooks.constructEvent(raw, sig, secret)`. Bad signature = 400, nothing done.
- **Idempotency:** `print_orders` table with UNIQUE `stripe_session_id`; states `created -> uploaded -> checkout -> paid -> lulu_submitted -> (lulu status) | failed`. Insert-or-skip on the session id; a replayed event never makes a second Lulu job. Also pass `external_id = printOrderCode` to Lulu. Retry a failed Lulu call with backoff, no duplicate job.
- **Webhook secret, no step for Megan:** on startup, if `STRIPE_WEBHOOK_SECRET` is not set, the server lists Stripe webhook endpoints and, if none points at its own `<public base URL>/api/print/stripe-webhook`, creates one (event `checkout.session.completed`) through Stripe's API and stores the returned signing secret in the database (one row, never logged, never returned by any route). If `STRIPE_WEBHOOK_SECRET` is set, it wins. Base URL: published domain when deployed, `REPLIT_DEV_DOMAIN` in the workspace. Test and live keys each get their own endpoint.
- **Cover:** take page 1 of the uploaded PDF (the front cover). `POST /cover-dimensions/` with the pod_package_id and the interior page count (40) gives the full wrap size. Build one PDF page: back | spine (0 or Lulu's value) | front, with bleed. Front = page 1 scaled to fill the front panel. Back = plain cover in the brand paper colour `#F3F3F1` with the ISSUE11 wordmark small and centred (default, see Megan question 2). Use `pdf-lib`.
- **Interior bleed:** Lulu needs 0.125 in bleed on every side (US Letter with bleed = 8.75 x 11.25 in = 630 x 810 pt). Server makes the interior from pages 2-41: each 612x792 page scaled to fill 630x810 (about 2.9 percent, centred), so backgrounds reach the trim. Replit confirms the exact bleed and safety margin in Lulu's current docs and runs Lulu's interior and cover validation endpoints on the sandbox job.
- **pod_package_id:** US Letter (8.5 x 11 in), full colour, binding that fits 40 interior pages. Saddle stitch is the likely fit, but sources disagree on its max (48 vs 44). Replit confirms the code and the page limits from Lulu's current docs or product endpoint and must not guess. Paper/finish: Lulu's standard colour stock, gloss cover (default).
- **Shipping:** Lulu shipping levels (MAIL, PRIORITY_MAIL, GROUND, EXPEDITED, EXPRESS). Pick the cheapest level that has tracking, confirmed from Lulu docs and a sandbox cost calculation, not guessed. Stripe `allowed_countries`: US only for launch (default, Megan question 1).
- **Lulu auth/host:** `LULU_ENV=sandbox` -> `https://api.sandbox.lulu.com`, anything else -> `https://api.lulu.com`. OAuth client credentials with `LULU_CLIENT_KEY` + `LULU_CLIENT_SECRET`; cache the token until it expires.
- **File URLs for Lulu:** signed GET URLs from Object Storage, valid long enough for Lulu to fetch (7 days). Keys are random (UUID), never the order code.
- **Clean-up:** unpaid uploads deleted after 24 h; files of shipped orders deleted 30 days after Lulu reports shipped (default). Shipping addresses are not kept on our server beyond what the Lulu job needs (Stripe and Lulu keep their own records).
- **Abuse limits (no accounts in v1):** max PDF size (100 MB), PDF magic bytes, page count/size check, rate limit per installId and IP.
- **Secrets by name only:** `LULU_CLIENT_KEY`, `LULU_CLIENT_SECRET`, `LULU_ENV`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` (optional). Never logged, never returned. Server flag `PRINT_ENABLED` (env var, default false).
- **Database:** new `print_orders` table (+ one config row for the webhook secret) in the DEVELOPMENT database only. The production database change happens when Megan publishes (Production Safety Rule).

## App pieces (artifacts/issue11)

- Remove the mail step entirely: `deliverPrintOrder` mail/share ports, the "Send your Issue" alert, `expo-mail-composer` (package.json + app.json plugin). No email to support@issue11.app anywhere in the order flow.
- `lib/printOrder.ts`: keep `newPrintOrderCode`; replace `printOrderUrl`/`PRINT_PAYMENT_LINK` with the server calls (create order, upload, checkout, status).
- Privacy line back to the ORIGINAL approved line, word for word: "To print and mail your copy, your Issue file (your photos and words) and your shipping details go to our payment provider and our print partner. They're used only for this order."
- Keep: consent checkbox text and unticked default, disabled Order button until ticked, "Fix page N", round 2 rating guards.
- Do not touch: `Paywall.tsx`, `lib/membership.tsx`, `lib/membershipAccess.ts`, onboarding, RevenueCat, layouts.

## Evidence required (Replit)

- One end-to-end run in Stripe TEST mode + Lulu SANDBOX: test card 4242..., the webhook event id, the order row, the Lulu sandbox print job id and its status, and Lulu's cover/interior validation result.
- Replay the same webhook event: still one Lulu job.
- Bad signature -> 400, no job. `PRINT_ENABLED=false` -> app hides the print block (screenshot).
- Typecheck + all tests pass (counts). Protected-file SHA-256 unchanged.
- Section "## Auto print round 1" in `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md`.

## What Megan must do (one-time, never per order)

1. **Lulu sandbox keys.** Go to developers.sandbox.lulu.com, sign up (free), open the API Keys page, keep the Client Key and Client Secret open in that tab. If the sandbox asks for a payment method, add Lulu's test card there (sandbox only, nothing is charged).
2. **Stripe test key.** Stripe Dashboard -> switch on "Test mode" (top right) -> Developers -> API keys -> "Secret key" (starts with `sk_test_`) -> Reveal -> copy.
3. **Put them in Replit Secrets.** Open the "ISSUE11 Final" app in Replit -> left sidebar "Tools" -> "Secrets" (padlock icon) -> "New secret", one at a time:
   - `LULU_CLIENT_KEY` = the Lulu Client Key
   - `LULU_CLIENT_SECRET` = the Lulu Client Secret
   - `LULU_ENV` = `sandbox`
   - `STRIPE_SECRET_KEY` = the `sk_test_...` key
   Never paste keys into chat or into any message to an agent.
4. **Nothing for the webhook.** The server registers its own Stripe webhook and keeps the signing secret. `STRIPE_WEBHOOK_SECRET` stays empty.
5. **Later, before going live (not today's test):** a Lulu production account with a card on file (Lulu bills each print job to it automatically), production Lulu keys + `LULU_ENV` = `production`, the Stripe live secret key, `PRINT_ENABLED` = `true`, then publish. Also update the App Store privacy answers (Contact Info: name, address, email, phone; User Content: photos) and the privacy policy (Stripe + Lulu).

## Questions only Megan can answer (defaults used until she says otherwise)
1. Ship to US only at launch? (default yes: $29.99 must cover print + shipping; Lulu international shipping can exceed the margin)
2. Back cover: plain paper colour with a small ISSUE11 wordmark? (default yes)

## Apple payment rule
Guideline 3.1.3(e), checked live Dec 6 2026 on developer.apple.com/app-store/review/guidelines: "If your app enables people to purchase physical goods or services that will be consumed outside of the app, you must use purchase methods other than in-app purchase to collect those payments, such as Apple Pay or traditional credit card entry." A printed, mailed magazine is a physical good, so Stripe Checkout (card or Apple Pay) is the required path; RevenueCat/IAP must NOT be used for print. OK.

## Risks
- Deadline: 3pm PT is tight for Lulu sandbox validation of bleed and cover. Fallback is ready: `PRINT_ENABLED` off.
- New native build: removing `expo-mail-composer` and adding the browser return means a new EAS build (Megan builds).
- Production DB table appears only when Megan publishes; the published server needs the secrets too.
- Privacy: the server now briefly holds the Issue PDF; App Store privacy answers and the privacy policy must say so before print goes live.
- Unauthenticated upload endpoint: limits above are required, not optional.
