# Print live in production: what to set and click (Dev Lead, Dec 9, 2026)

Decision: Megan, Dec 9 tap answer: "A: print in v1" with live Stripe + live Lulu. Apple reviews print with real payments, and we refund any review order (`.pipeline/lessons.md`).
Method: read-only. Code read with `read_app_file` today; secret names checked with one free `ask_question` (names only, no values). No Replit message sent, nothing published.
Builds on: `2026-12-08-publish-stripe-blocker.md` (why Replit won't publish on a Stripe sandbox).
No code change is needed. Print turns on with Megan's settings and one republish.

## 1. How the code decides (evidence)

| Rule in the code | File |
|---|---|
| The app shows the print block only when `GET /api/print/config` returns `enabled: true`, which is `PRINT_ENABLED === 'true'` on the server | `api-server/src/routes/print.ts`; `issue11/app/(tabs)/issue.tsx` (`getPrintConfig`) |
| Every order and checkout first runs `requirePrintReady()`: Stripe live + Lulu live + deployed, or Stripe test + Lulu sandbox. A mismatch returns 503 "Print provider environments do not match." | `api-server/src/print/orders.ts`, `policy.ts printModeMatches()` |
| Lulu host: `LULU_ENV=sandbox` → api.sandbox.lulu.com, anything else → api.lulu.com | `policy.ts luluHost()` |
| Lulu login uses `LULU_CLIENT_KEY` + `LULU_CLIENT_SECRET` | `api-server/src/print/lulu.ts` |
| Stripe key comes only from Replit's Stripe connection, never from a secret | `api-server/src/print/stripeClient.ts` |
| On server start (live Stripe), it creates "Printed Issue", a $29.99 price and a webhook to `https://issue-11-final.replit.app/api/print/stripe-webhook` by itself, unless `STRIPE_WEBHOOK_SECRET` is set | `api-server/src/print/bootstrap.ts` |
| Sales tax only when `PRINT_AUTO_TAX === 'true'` | `policy.ts printAutoTaxEnabled()` |
| Published app has its own production database (Replit, Dec 9), so the live product, price and webhook are made fresh there | `ask_question`, Dec 9 |

What is set today (Replit, Dec 9, names only): `LULU_CLIENT_KEY`, `LULU_CLIENT_SECRET`, `LULU_ENV` = set as Secrets (the **sandbox** ones). `PRINT_ENABLED` = development only, **not production**. `PRINT_AUTO_TAX`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_SECRET_KEY` = not set. `EXPO_PUBLIC_DOMAIN` = production.

## 2. Production settings (names only, values never in the repo)

Set these for the **published app (production)**, not the workspace. The workspace keeps its sandbox values so test orders in the preview keep working.

| Name | Production value | Why |
|---|---|---|
| `LULU_CLIENT_KEY` | your **live** Lulu client key | live login (the sandbox key won't work on api.lulu.com) |
| `LULU_CLIENT_SECRET` | your **live** Lulu client secret | same |
| `LULU_ENV` | `production` | Any value but `sandbox` means live. Set it explicitly rather than deleting it, so the workspace's `sandbox` can't carry over |
| `PRINT_ENABLED` | `true` | turns the print block on |

Leave these **unset** in production:
- `PRINT_AUTO_TAX`: tax stays off until your accountant answers (see 4).
- `STRIPE_WEBHOOK_SECRET`: the server registers its own live webhook. Setting the sandbox one here would make every live payment fail its signature check, and no order would print.
- `STRIPE_SECRET_KEY`: Replit allows one Stripe method per environment; we use the connection.

## 3. Megan's click steps (tonight, about 45 minutes)

**A. Lulu live (about 15 min)**
1. Go to **developers.lulu.com** (the live one, not developers.sandbox.lulu.com). Sign in with your real Lulu account.
2. Open **API Keys**. Copy the **client key** and **client secret** somewhere private. Don't paste them in chat or a doc.
3. Add a card for print jobs: set up **Automatic Payments** (Lulu's help: "We require a print job to be paid with a credit or debit card before printing begins"). Without it, every paid order stays **UNPAID** at Lulu and never prints (our sandbox job 376630 did exactly that until a card was added).
4. Optional: upload the packing-slip logo `drafts/print/lulu-packing-slip-logo.png`.

**B. Stripe live (about 15 min, longer if Stripe asks for ID)**
5. In Stripe, finish **Activate payments** (business details, bank account, identity).
6. **Settings → Payment methods**: check **Apple Pay** is on.
7. **Settings → Public details**: business name ISSUE11, support email support@issue11.app.
8. **Settings → Customer emails**: turn on **Successful payments** (the buyer's receipt).
9. **Settings → Notifications** (your own email): turn on **Successful payments**. This is how you see a review order (step 5 below).

**C. Replit (about 10 min)**
10. In ISSUE11 Final, wait until no task is running. Open **Publish**.
11. In the Stripe step, install **Replit Integrated Payments** and pick your **live** Stripe account, not a sandbox.
12. In the publishing settings, open the production **Secrets / environment variables** and set the 4 names in section 2. Don't touch the workspace Secrets pane.
13. Press **Republish**. If it asks to apply database changes (the print tables), approve.
14. In Safari, open `https://issue-11-final.replit.app/api/print/config`. Pass: `{"enabled":true,"autoTax":false}`. Tell OPS "published" and Dev Lead re-checks it.
15. Look in Stripe live → **Products**: "Printed Issue" $29.99 exists, and **Developers → Webhooks**: one endpoint ending `/api/print/stripe-webhook`. Both are made by the server on start.

**D. Prove it with one real order (tomorrow, on the TestFlight build)**
16. On TestFlight, finish a 40-page Issue, tick the consent box, tap **Order my print · $29.99**, pay with Apple Pay. **Screen-record the whole order** (Control Center → Screen Recording). The recording goes to Apple as the review demo (see `2026-12-09-testflight-submit-STEPS.md`).
17. Pass: the app shows "Archive Issue NN?", Stripe shows the payment, and developers.lulu.com → **Print Jobs** shows the job as paid, not UNPAID.
18. Recommended: keep this order. It's your first real proof copy (about $11.51 Lulu cost incl. shipping, from the Dec 8 sandbox), and it proves the whole chain works for real.

## 4. Sales tax is OFF (flag)
`PRINT_AUTO_TAX` is not set, so checkout charges $29.99 with no sales tax (`policy.ts`, `orders.ts buildCheckoutSessionParams`). Megan, Dec 7: "And I think we should charge tax"; her accountant hasn't answered yet. Turning it on later = set up Stripe Tax for the states she's registered in, then `PRINT_AUTO_TAX=true` in production and republish. The app then shows "plus tax where it applies" by itself. No new app build or review needed.
Risk while off: if she owes sales tax in a state, it comes out of the $29.99. Ask the accountant this week.

## 5. Review-order refund plan (flag)
- What happens: if the reviewer orders, Apple's card is charged $29.99 for real and the server sends a real job to Lulu within minutes. Nothing about this is manual for normal customers.
- What Megan does, during review only: when the "successful payment" email arrives while the app is **In Review** (a Cupertino, CA shipping address is a likely sign, not a rule), open Stripe → **Payments** → that payment → **Refund** → full amount.
- Lulu: let it print and ship (no race against Lulu's ~1 hour cancel window). Cost if it ships: about $11.51 Lulu plus Stripe's fee, which Stripe doesn't return on refunds.
- This is a one-off for the review, not a per-order chore. If she'd rather not do it by hand, the alternative is a small "auto-refund review orders" code change, but that touches payments, needs her OK and a Replit round. Not recommended for tomorrow.
- The review note says it plainly: real charge, we refund.

## 6. Risks I could not close from here
- Whether Replit copies workspace Secrets into production. That's why step 12 sets all 4 production values explicitly.
- `PRIVATE_OBJECT_DIR` (the print file storage) must exist in production. Replit sets it with App Storage. Step 16 proves it: the order fails before checkout if storage is missing.
- Apple Pay inside Stripe Checkout is the hosted Safari page; Dec 6 code comment says card includes Apple Pay there. Step 16 proves it on a real phone.
