# Replit message · Auto print round 2 of 3 (tax)

SENT: Dec 8, 15:17 UTC via update_app_using_prompt (turn 01a2563a-81bd-7072-9a15-752b28ba7b17, phase "updating"). Not yet checked: run the r2 check after ask_question says idle.
Approval: Megan Dec 7, word for word: "And I think we should charge tax" (lessons.md: Stripe Tax automatic tax, shown as $29.99 + tax, behind a switch, off in test mode until her own Stripe account has Stripe Tax set up). Payments change, approved by Megan.
Preflight (ask_question, Dec 8 ~15:15 UTC, read-only): "IDLE".
Round 1 PASS 8/8: drafts/replit/2026-12-07-auto-print-r1-check.md. Everything it verified must stay intact.
Tax code verified Dec 8 at https://docs.stripe.com/tax/tax-codes: `txcd_35010000`, listed as "Books": "Books or booklets consisting of text or illustrations bound in a stiffer cover than the pages." (Physical goods). Note: Stripe's name is "Books", not "Books - printed"; it is the physical-goods books code.

---

## Message sent (everything between the lines)

---

ISSUE11 auto-print round 2 (sales tax). ONE small update. Round 1 passed; keep everything it built exactly as it is (Stripe Checkout, webhook, Lulu worker, return flow, PRINT_ENABLED, consent checkbox, privacy line). Do NOT touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, RevenueCat, entitlements, purchase/Restore, onboarding, or lib/layouts/defs/. No other changes.

1. Server (artifacts/api-server, the Stripe Checkout Session creation in src/print/orders.ts checkoutOrder):
- Add a server env flag PRINT_AUTO_TAX, read as true only when it is exactly "true". Default false (unset = false). The test-mode sandbox has no Stripe Tax setup, so with the flag off the session params must be exactly what they are today.
- When PRINT_AUTO_TAX is true: add automatic_tax: { enabled: true } to the Checkout Session. Tax is calculated from the shipping address Checkout already collects (keep shipping_address_collection US); if the session needs a customer address source for tax, use the shipping address (for example customer_update / tax settings as Stripe requires for automatic tax in Checkout), never a guessed address.
- When PRINT_AUTO_TAX is true, set the line item's product tax code to txcd_35010000 (Stripe "Books": books or booklets bound in a stiffer cover than the pages, physical goods). Add this code comment next to it: "// Tax code txcd_35010000 (Books, physical goods). Source: https://docs.stripe.com/tax/tax-codes (checked Dec 8, 2026)". If the price comes from print_config.stripe_price_id, set the tax code in the way Stripe allows for that price/product (product tax_code, or price_data.product_data.tax_code); keep the existing checks that the price is active, one_time, usd and unit_amount === PRINT_CENTS.
- The price stays $29.99 (2999 cents), always set by the server, never taken from the app.
- GET /api/print/config adds autoTax: true|false (the PRINT_AUTO_TAX value). Nothing else in that response changes.

2. App (artifacts/issue11, the order block in app/(tabs)/issue.tsx):
- Next to the price, show this text, word for word: "plus tax where it applies". Show it ONLY when /api/print/config returns autoTax true. When autoTax is false or missing, the screen looks exactly as it does now.
- Keep the consent checkbox, its unticked default, the disabled Order button until ticked, and the privacy line exactly as they are, word for word.

3. Tests (add to the existing server and app test suites):
- flag off: the Checkout Session params have no automatic_tax and no tax code.
- flag on: automatic_tax.enabled is true and the line item carries tax code txcd_35010000.
- the amount is still 2999 cents in both cases.
- the "plus tax where it applies" text appears only when autoTax is true.
Then run the full test suite (app + security + server) and the typecheck, and report the counts (tests / pass / fail, typecheck exit code).

4. SHA-256: run sha256sum on Paywall.tsx, lib/membership.tsx and lib/membershipAccess.ts and confirm they still equal protected-before.sha256.

5. Evidence: add a section "## Auto print round 2 (tax)" to the evidence notes with the files changed, the test counts, the typecheck exit code and the three hashes.

Reply with files changed and test counts. Save everything. Don't publish.

---
