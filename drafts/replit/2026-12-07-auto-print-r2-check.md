# Auto print round 2 (tax) · check (Dec 8, ~16:20 UTC)

Brief: drafts/replit/2026-12-07-auto-print-r2-SENT.md (sent Dec 8 15:17 UTC). ask_question 16:18 UTC = **idle**, nothing published.
Verdict: **PASS, all items. No round 3 sent.** Evidence = files I read (read_app_file) + raw command output Replit pasted (read-only asks).

| Item | Verdict | Evidence |
|------|---------|----------|
| PRINT_AUTO_TAX defaults to false | **PASS** | `api-server/src/print/policy.ts`: `printAutoTaxEnabled = env => env.PRINT_AUTO_TAX === 'true'` (unset = false). Flag off: `buildCheckoutSessionParams` returns the round 1 params unchanged (`line_items: [{ price: stripePriceId }]`, no automatic_tax). |
| Flag on: automatic_tax + txcd_35010000 | **PASS** | `print/orders.ts buildCheckoutSessionParams`: autoTax adds `automatic_tax: { enabled: true }`; the line item becomes `price_data` with `tax_behavior: 'exclusive'`, `product_data.tax_code: PRINT_TAX_CODE` (= 'txcd_35010000' in policy.ts), plus the required source comment. Tax uses the address Checkout collects (US shipping collection kept). |
| Price 2999, set by the server | **PASS** | `PRINT_CENTS = 2999` (policy.ts). Flag off: stored Stripe price, still checked active/one_time/usd/unit_amount === PRINT_CENTS. Flag on: `unit_amount: PRINT_CENTS`. The app never sends a price. `recordPaid` now requires subtotal === 2999 and total === 2999 + tax (tax >= 0). |
| "plus tax where it applies" only when the flag is on | **PASS** | `/api/print/config` returns `{ enabled, autoTax }` (`routes/print.ts`). `lib/printOrder.ts printTaxNote` returns the text only if `autoTax === true`; `app/(tabs)/issue.tsx` L59 sets it from config, L188 renders only when it is non-null. |
| Round 1, 8 items | **PASS** | Webhook (raw body, constructEvent, 400), idempotency (`recordPaid` FOR UPDATE + COALESCE), return route issue11://print, `openAuthSessionAsync(url,'issue11://print')` (L148), privacy line word for word (L186), consent checkbox (L179), all unchanged. documents.ts, worker.ts, lulu.ts, app.ts, package.json and app.json are not in the round 2 changed list. |
| Tests + typecheck | **PASS** | Raw output: app+security `tests 138 · pass 138 · fail 0` (was 137); server `tests 14 · pass 14 · fail 0` (was 13); `TYPECHECK_EXIT=0`. |
| Protected hashes | **PASS** | Paywall.tsx 1998f21a..., membership.tsx 42c1722b..., membershipAccess.ts e9c35cfa... = protected-before.sha256. |

Files changed (Replit's list, matches what I read): api-server print/orders.ts, print/policy.ts, routes/print.ts, tests/print.test.ts; issue11 app/(tabs)/issue.tsx, lib/printOrder.ts, tests/print-order.test.cjs; regenerated API spec/clients; EVIDENCE-NOTES.md.

## Open (Megan, not code)
- Before turning on PRINT_AUTO_TAX: set up Stripe Tax in her own Stripe account (origin address + registrations where she must collect). Stripe refuses automatic_tax sessions without it, so keep the flag off until then.
- Still open from round 1: add a card to the Lulu account (job stays UNPAID without it) and do the iPhone test (Apple Pay, return to the app).

## Suggestions
- **Recommended:** once Stripe Tax is set up, run one test-mode checkout with PRINT_AUTO_TAX=true and a taxed US address (e.g. NY) and confirm the webhook still accepts amount_total = 2999 + tax (why: this is the only new path the sandbox run has not exercised; effort: one Replit test run, no code change).
