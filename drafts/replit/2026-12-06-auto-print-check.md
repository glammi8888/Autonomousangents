# Auto print round 1 · Dev Lead check (Dec 6, 2026)

Brief: `drafts/replit/2026-12-06-auto-print-SENT.md` (sent 15:42 UTC, round 1 of max 3).
Skills loaded: app-store-review, react-native-best-practices, graphify.

## Status: NOT BUILT (Replit idle, task paused before any code)

ask_question (Dec 6, read-only), Replit's own words: "Idle. No Agent task is running. Automatic print orders, round 1 is not finished. Work stopped before implementation at the Stripe connection step; that connection was not completed. Files changed: none for this update." Phase reported: `paused`.

I verified this in the code myself instead of trusting the summary:
- `artifacts/api-server/src/routes/` lists only `editor.ts`, `health.ts`, `index.ts`. No `print.ts`.
- `artifacts/issue11/package.json` still has `"expo-mail-composer": "~58.0.4"`.
- `artifacts/issue11/lib/printOrder.ts` is unchanged from round 2: `PRINT_PAYMENT_LINK = ''`, `printOrderUrl`, and `deliverPrintOrder` still emails `support@issue11.app`.

## Items

| # | Item | Verdict | Evidence |
|---|---|---|---|
| 1 | Stripe Checkout $29.99, server price, Apple Pay + card, WebBrowser / openBrowserAsync, issue11://print return | missing | no `routes/print.ts`; `lib/printOrder.ts` still uses the old payment link fallback |
| 2 | Webhook signature check + once-per-session (UNIQUE stripe_session_id) | missing | no webhook route |
| 3 | Lulu client: LULU_ENV host switch, sandbox, cover-dimensions wrap, 630x810 bleed interior | missing | no Lulu code in api-server routes |
| 4 | Privacy line exact text | missing (not touched this round) | round 2 text still in place; the new wording was not applied |
| 5 | expo-mail-composer and support@ email removed | fail | `package.json` line `"expo-mail-composer": "~58.0.4"`; `printOrder.ts` `recipients: ['support@issue11.app']` |
| 6 | PRINT_ENABLED hides print block | missing | no `/api/print/config` route |
| 7 | Test counts | missing | Replit: typecheck, node --test, server tests and Stripe/Lulu e2e all "not run". The 137/137 it mentions are round 2's. No "## Auto print round 1" evidence section exists to read. |
| 8 | Protected files unchanged | pass | Replit: no files changed. I re-hashed `lib/membershipAccess.ts` as read today: `e9c35cfad3ac...` = same as round 5 and round 2. Paywall.tsx and membership.tsx not re-hashed (no change reported). |
| 9 | Secrets (names only) | all missing | LULU_CLIENT_KEY, LULU_CLIENT_SECRET, LULU_ENV, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET (the last one is optional: the brief has the server create it). No values read. |

## Why it stopped

The brief's precondition (Megan's 4 secrets in Replit Secrets) was not met, and Replit paused on its own Stripe connection prompt instead of building with the live calls skipped, as the brief asked.

## Fixes I would send (NOT sent this run)

Send only after Megan adds the secrets. Counts as round 1 resumed (no code was produced), so the round counter stays at 1 of 3 unless OPS rules otherwise.

1. "Resume automatic print orders round 1 exactly as sent. Do NOT use Replit's Stripe connector or integration: read STRIPE_SECRET_KEY from Replit Secrets (test mode key). If any secret is still missing, build every file and test anyway, skip only the live calls, and name the missing secret. Do not pause to ask for a connection."
2. Same evidence list as the brief (EVIDENCE-NOTES "## Auto print round 1", test counts, protected SHA-256). Save everything. Don't publish.

## What Megan must do

Add these 4 in Replit → Secrets (names exactly as written; Stripe in TEST mode first, Lulu from the sandbox developer portal): LULU_CLIENT_KEY, LULU_CLIENT_SECRET, LULU_ENV = `sandbox`, STRIPE_SECRET_KEY (starts `sk_test_`). Then tell OPS "secrets added" and we send the resume message.

## Suggestions

- What: put the Stripe dashboard step "Payment methods → Apple Pay → on" plus domain verification on Megan's list now. Why: Apple Pay will not show on Stripe Checkout until it is enabled in her Stripe account, and the e2e evidence needs that screenshot. Effort: 2 minutes for Megan. Recommended, because it is the only other dashboard step that can block round 1.
- What: in the resume message, ask Replit to ship with PRINT_ENABLED=false by default (already in the brief) so a half-configured print flow never shows in a build. Why: 3.1.3(e) and review risk if a broken checkout is visible. Effort: none (already specified).
