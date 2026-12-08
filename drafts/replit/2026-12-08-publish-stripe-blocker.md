# Publish blocker: "Stripe sandbox connection" (Dec 8, 2026)

Dev Lead, read-only. No Replit message sent, nothing published. The code answered every question, so ask_question was not needed (Replit is busy with the onboarding fix).

## 1. What the iPhone app calls

| Fact | Evidence |
|---|---|
| Release builds call **https://issue-11-final.replit.app** | `.replit` → `[userenv.production] EXPO_PUBLIC_DOMAIN = "issue-11-final.replit.app"` |
| That domain is the base URL for every API call (Editor + print) | `artifacts/issue11/lib/editorEndpoint.ts`: `EDITOR_ORIGIN = editorApiOrigin(process.env.EXPO_PUBLIC_DOMAIN, __DEV__)` (blocks replit.dev in release); `artifacts/issue11/app/_layout.tsx`: `if (EDITOR_ORIGIN) setBaseUrl(EDITOR_ORIGIN);` |
| Print checkout, Stripe webhook and Lulu all live on that same server | `artifacts/issue11/app/(tabs)/issue.tsx` calls `getPrintConfig`, `createPrintOrder`, `createPrintCheckout`, `getPrintOrder` (generated client); server: `artifacts/api-server/src/routes/print.ts` (`/api/print/*`, webhook `/api/print/stripe-webhook`), `src/print/lulu.ts`, `src/print/worker.ts`; `policy.ts publicPrintOrigin()` returns `https://issue-11-final.replit.app` when deployed |
| The live server (published Dec 4) has **no print endpoints** | curl Dec 8: `/api/healthz` 200 `{"status":"ok"}`; `/api/print/config` **404** "Cannot GET /api/print/config" |

Correction to the worry: Apple would **not** see a broken print flow on the old server. `issue.tsx` treats a failed `getPrintConfig` as `printEnabled = false`, so the print consent, "Order my print · $29.99" and "I've ordered it" are hidden. Apple would see "Download my issue (PDF)" and "Read my issue" only. Print simply would not exist for review.

Also: even after a republish, print stays hidden in production until `PRINT_ENABLED=true` is set for production. `.replit` sets `PRINT_ENABLED = "true"` under `[userenv.development]` only.

## 2. What Replit's Stripe step requires

- The print server gets its Stripe key only from **Replit's Stripe connector** (`src/print/stripeClient.ts`: "Replit's connected account, never an app-supplied or separately requested key"). In the workspace that connector is a Stripe **sandbox**.
- Replit: "Agent starts with a Stripe sandbox... **switch to your live Stripe account to publish** and accept real payments." Setup: select **Publish**, install the **Replit Integrated Payments** app in Stripe, choose your **live** account ("not a sandbox or test account"). No keys to copy. Source: https://docs.replit.com/references/monetization/stripe-payments
- If production uses your own keys instead, "the published key must start with `sk_live_` or `rk_live_`. Otherwise, publishing stops with 'Connect a live Stripe account before publishing.'" Also "Use only one method in each environment." Source: https://docs.replit.com/help/payments-and-stripe
- Neither page offers a way to publish in test mode. **Conclusion: Replit will not publish this app with Stripe in test mode.** Megan's Dec 7 decision "Apple reviews print in Stripe test mode" cannot happen on the published replit.app. Development (the workspace) stays on the sandbox, so test orders there keep working.
- Side effects of connecting live (from the code, these touch payments, Megan OK needed):
  - On every server start, `src/print/bootstrap.ts initializePrint()` runs whether print is on or off. In her **live** Stripe account it creates a "Printed Issue" product, a $29.99 price and a webhook endpoint `https://issue-11-final.replit.app/api/print/stripe-webhook` (for checkout.session.completed). Harmless, but real objects in her live account.
  - `orders.ts requirePrintReady()` + `policy.ts printModeMatches()`: live Stripe works only with **live Lulu** (`LULU_ENV` not `sandbox`). Live Stripe + Lulu sandbox returns 503 "Print provider environments do not match". The guard is good: no real payment can flow into a sandbox print.
  - The republish copies the new print tables (print_orders, print_config, ...) to the production database. That is a live database change: Megan approves it in the publish dialog.

## 3. Recommendation (easiest, keeps Dec 14)

**Connect live Stripe now, publish with print OFF in production, submit. Turn print on later.** Megan already approved this fallback on Dec 7 ("else PRINT_ENABLED off and it ships after"). It's the easiest path because she needs no Lulu live account, no live keys and no refunds before launch. No real charges are possible because print stays off.

Steps for Megan (after Replit's onboarding task shows finished):
1. In Replit, open **Publish** → in the Stripe step, install **Replit Integrated Payments** and pick your **live** Stripe account (not a sandbox). Finish any Stripe identity check it asks for.
2. Check the Publish pane shows the live account connected. Do **not** add `PRINT_ENABLED` to production secrets.
3. Press **Republish**. If it asks to apply database changes (the print tables), approve.
4. Tell OPS "published". Dev Lead re-runs curl: `/api/print/config` should return `{"enabled":false,...}`.
5. Build/submit to TestFlight and App Store as planned. Review Notes: no mention of print needed (it is hidden).
6. Print go-live (after approval): Lulu live keys + `LULU_ENV` removed in production, `PRINT_ENABLED=true` in production, republish. Ship it with an app update and describe print in its Review Notes: "Printed copies are physical goods paid by Stripe (3.1.3(e)). Real charge; we refund any review order."

Alternative (not recommended for Dec 14): set up live Lulu today and review print live, refunding any Apple order. Apple sees print in v1.0, but it needs Lulu live setup + a refund plan before Dec 14.

Why print later rather than test mode: Replit forbids test mode in production, and switching a server flag after review to open an unreviewed purchase flow is a 2.3.1 risk. So print's first Apple review should come with an app update that names it.

## Needs Megan (payments, CLAUDE.md rule 4)
- OK to connect her **live** Stripe account to Replit (auto-creates product, price and webhook in live Stripe).
- OK to replace her Dec 7 "Apple reviews print in test mode" with "print hidden at launch, reviewed live in the first update".

## Suggestions
- After the live connection, ask Replit in the next batched round to skip `initializePrint()` when `PRINT_ENABLED` is not `true`, so nothing is created in live Stripe until print launches (why: fewer surprises in her live dashboard; effort: 2 lines). Wait for her OK first because it touches payments.
