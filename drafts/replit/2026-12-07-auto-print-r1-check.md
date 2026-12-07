# Auto print round 1 · check (Dec 7, 19:52 UTC re-check)

Brief: drafts/replit/2026-12-07-auto-print-r1-SENT.md (sent 18:03 UTC). 19:05: Replit busy. 19:52: ask_question = **idle**, nothing published.
Verdict: **PASS on all 8 items. No round 2 sent.** Evidence below is from files I read (read_app_file) plus raw command output Replit pasted (read-only asks).

| # | Item | Verdict | Evidence |
|---|------|---------|----------|
| 1 | Stripe Checkout $29.99, server-priced, Apple Pay + card, connected Stripe test mode, return via issue11://print | **PASS** (Apple Pay on iPhone still a device check) | `api-server/src/print/orders.ts` checkoutOrder: price from `print_config.stripe_price_id`, rejects unless active, one_time, usd, unit_amount === PRINT_CENTS; `allowed_payment_method_types: ['card']` (Apple Pay rides on card in hosted Checkout); shipping US, phone on; success/cancel -> `/api/print/return` -> 302 `issue11://print?code=&status=` (`routes/print.ts`). App: `app/(tabs)/issue.tsx` `WebBrowser.openAuthSessionAsync(url, 'issue11://print')`, fallback openBrowserAsync; `app/print.tsx` forwards to Issue tab, which verifies with GET /api/print/orders/:code before the archive alert. Stripe client via `stripeClient.ts` (connector). Evidence image `stripe-checkout-apple-pay-desktop.jpg` is desktop only. |
| 2 | Webhook signature + each session handled once | **PASS** | `app.ts` mounts `express.raw` for `/api/print/stripe-webhook` before `express.json({limit:'12kb'})`; `printStripeWebhook` uses `Stripe.webhooks.constructEvent`, bad = 400. `recordPaid` SELECT ... FOR UPDATE, `paid_at=COALESCE`, print_events ON CONFLICT DO NOTHING; `worker.ts fulfilOrder` advisory lock, exits if `lulu_job_id` set, reconciles by external_id after a lost response (never a second POST). sandbox-result.json: replays 200/200/200, `matchingLuluJobs: 1`, badSignatureStatus 400. |
| 3 | Lulu sandbox job id + status | **PASS** | `attached_assets/testing_screenshot/2026-12-07-auto-print/sandbox-result.json` (18:35 UTC): Stripe event evt_1Uk6ijCczabwwagTxgn5rB82, order I11-4FE4KH state lulu_submitted, **Lulu job 376630, status UNPAID**, interior 1145311 + cover 1145312 both NORMALIZED. UNPAID = Lulu has not charged the Lulu account yet (needs a payment method on the Lulu account). Shipping chosen MAIL $6.04 (code keeps only `traceable === true` options), total Lulu cost $11.51. |
| 4 | Cover wrap from cover-dimensions, interior with bleed | **PASS** | `lulu.ts dimensions()` POST /cover-dimensions/ (40 pages, pt); `documents.ts makeLuluDocuments` page = Lulu width x height (1253 x 810 in the test), front panel = right 621 pt, back #F3F3F1 + wordmark; interior pages 630 x 810 (612x792 scaled to fill). |
| 5 | Privacy line exact | **PASS** | `app/(tabs)/issue.tsx`: "To print and mail your copy, your Issue file (your photos and words) and your shipping details go to our payment provider and our print partner. They're used only for this order." Checkbox unticked default, Order disabled until ticked, whole block hidden unless GET /api/print/config enabled. |
| 6 | expo-mail-composer + support@ email removed from order flow | **PASS** | Not in `artifacts/issue11/package.json` or `app.json` plugins; `lib/printOrder.ts` has no mail/share. grep: support@ remains only in the You Help feedback (`you.tsx:229`) and the Explore feedback mailto (`explore.tsx:21`) plus 2 tests; neither is the order flow. |
| 7 | Test + typecheck counts | **PASS** | Raw output: app+security `tests 137 · pass 137 · fail 0`; server `tests 13 · pass 13 · fail 0`; `TYPECHECK_EXIT=0`. |
| 8 | Protected hashes | **PASS** | sha256sum now: Paywall.tsx 1998f21a..., membership.tsx 42c1722b..., membershipAccess.ts e9c35cfa... = `protected-before.sha256`. I also re-hashed membershipAccess.ts locally from its read content: e9c35cfad3ac2b32... match. |

## Open (not code fails, need Megan or a device)
- Real-iPhone test: Apple Pay shows on the Stripe page, the PDF uploads, the app returns through issue11://print and shows the archive alert.
- Lulu job stays UNPAID until the Lulu account has a payment method (sandbox: Lulu sandbox test card on the sandbox account; production: real card + Lulu live keys).
- Live: webhook self-registers against the public URL; when Megan publishes, it registers the published domain. Stripe live mode + LULU_ENV=production must match (code refuses mismatched modes).
- PRINT_ENABLED: confirm it is true in the dev environment so the print block shows on her phone.

## Suggestions
- **Recommended:** have the "We haven't received your payment yet." check retry once after 3 s before showing the message (why: Stripe webhooks can land a second after Safari returns, so a paid customer may see a false "not received"; effort: tiny, one fix line in the next batch). Pure reliability fix, no copy change.
- Show the Lulu tracking link in the order status later (v1.1; needs Megan's OK, new copy).
