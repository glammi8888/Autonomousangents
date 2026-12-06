# Dev Lead check · Print order fix (print-order round #1)

Checked Dec 6 2026, read-only (ask_question, list_app_files, read_app_file).
Brief: `drafts/replit/2026-12-05-print-order-fix-SENT.md`.
Replit status (ask_question, Dec 6): "No Agent work is running or queued ... The implementation and available evidence were saved by 03:56 UTC on December 6, 2026. Typecheck and all 126 tests passed."

## Verdict: LANDED in code. One live blocker outside the app: the order page is a 404.

| # | Check (from "Next check must confirm") | Result | Evidence |
|---|---|---|---|
| 1 | `expo-mail-composer` in package.json | PASS | `artifacts/issue11/package.json` dependencies: `"expo-mail-composer": "~58.0.4"` (SDK 58). |
| 2 | `printOrderCode` in lib/store.tsx | PASS | `artifacts/issue11/lib/store.tsx`: `Issue.printOrderCode?: string`; `ensurePrintOrderCode()` reuses the saved code or makes a new one, written durably via `commitOnboarding` before mail opens. Code format `I11-` + 6 chars (`lib/printOrder.ts` `newPrintOrderCode`). |
| 3 | `orderPrint` no longer just opens https://issue11.app | PASS | `app/(tabs)/issue.tsx` `orderPrint`: `pdf.withPdf` → `ensurePrintOrderCode` → `deliverPrintOrder` (mail to support@issue11.app, subject "Print order <code>", body "Order code: <code>", PDF attached; share-sheet fallback with "Send this file to support@issue11.app with code <code>") → opens order URL → `markPrintOpened`. |
| 4 | `client_reference_id` in the URL | PARTLY | `lib/printOrder.ts` `printOrderUrl(code, paymentLink?)` supports it, but `deliverPrintOrder` calls `printOrderUrl(code)` with no link, so the app opens `https://issue11.app/order?code=<code>`. Replit found no Stripe Payment Link constant in the app (correct per brief fallback). |
| 4b | Order page exists | FAIL (outside app) | `curl https://issue11.app/order?code=I11-TEST00` → **404** on Dec 6 (also 404 on Dec 4, lessons.md). The paid button lands on a 404. |
| 5 | Privacy line unchanged | PASS | `app/(tabs)/issue.tsx` still shows the old approved line word for word. Megan's new line goes in round 2. |
| 6 | EVIDENCE-NOTES "Print order" section | PASS | `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md` "## Print order" §1-4. Native composer screenshot blocked (no iOS device), stated honestly. |
| 7 | Contact sheets | PASS (web render, not iPhone) | `attached_assets/testing_screenshot/2026-12-05-maker/contact/contact-01..39.jpg` + `audit-results.csv` (116 rows). Rendered with React Native Web, not iOS. Clipping fixed: L05, L12, L16, L25, L37, Y04-R, Y13-R, Y15-L, Y18-R, Y33-L, Y39-L, Y43-R. Remaining flags: intended spread-gutter crossings (Y08-L/R, Y27-R, Y36-R, Y46-R) and text/photo overlaps that are in the source designs (left as designed). I can't open JPGs through the connector, so the per-layout CSV is my evidence. |
| 8 | Protected files | PASS | I re-hashed `lib/membershipAccess.ts` as read today: `e9c35cfad3ac...` = same as round 5. Replit SHA-256 PASS for Paywall.tsx, membership.tsx, membershipAccess.ts. |
| 9 | Typecheck + tests | PASS (Replit's log) | EVIDENCE-NOTES Print order §4: typecheck PASS, 126/126 tests. |

## Blockers
- **issue11.app/order is a 404.** "Order my print · $29.99" opens a dead page after the email. App Review will tap it. Fix = Megan creates the $29.99 Stripe Payment Link (payments, her step) and either puts it on issue11.app/order or gives us the link so the app opens it directly (round 2 adds an empty `PRINT_PAYMENT_LINK` constant so it's a one-line change).

## Round 2
Sent Dec 6: `drafts/replit/2026-12-06-round2-SENT.md` (new privacy line, rating prompt after "I've ordered it", "Fix page N" button, payment-link constant).

## Suggestions
1. **Payment link straight in the app** (what: Megan pastes the Stripe Payment Link into `PRINT_PAYMENT_LINK`; the app opens Stripe with `client_reference_id=<code>`, so every Stripe payment carries the order code; why: no website page to build, and the code matches the email automatically; effort: one line once she has the link). **Recommended**: easiest path, no Framer/website work.
2. Native check on her iPhone of 5 pages (L05, L25, Y18-R, Y43-R, Y08 spread) plus one PDF share (what · why: the 116-page audit ran in a browser, not iOS · effort: 10 min in TestFlight).
