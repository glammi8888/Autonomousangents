# NEXT Replit message · Print order file (READY, send only after the magazine maker build is idle and checked)

Megan, Dec 5, word for word: "1" (to: the button makes the PDF, opens an email to support@issue11.app with the PDF + an order code, then opens the Stripe link carrying that code; button points to /order).
Area: payments + user data (CLAUDE.md rule 4) → approved by Megan for this exact flow. No change to price, Paywall, RevenueCat or membership.
Gap found by Dev Lead check 6 (drafts/replit/2026-12-05-fidelity-round6-check.md): "Order my print" opens the homepage, no print file reaches Megan, PDF has no bleed.
Wording note for Megan: the approved privacy line says the file goes to "our payment provider and our print partner". With this flow it also goes to ISSUE11 by email first. Proposed accurate line below; it needs her OK (send the old line if not OK'd).

---

## Message to paste in Replit

---

ISSUE11 print order fix. ONE small update. Do NOT touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, RevenueCat, entitlements, purchase/Restore, auth or the magazine maker layouts.

1. "Order my print" (the Order screen after the 40-page Issue): the button must not open the homepage. New flow, in order:
a) Make the print PDF with lib/issuePdf.ts at 612x792pt (same layouts as the reader), cover first, pages in order.
b) Make an order code: "I11-" + 6 random uppercase letters/digits. Save it on the Issue (issue.printOrderCode) so the same Issue keeps the same code.
c) Open the mail composer (expo-mail-composer) to support@issue11.app, subject "Print order <code>", body "Order code: <code>", PDF attached. If mail isn't available on the device, use the share sheet with the PDF and show "Send this file to support@issue11.app with code <code>".
d) After the composer closes (sent or not), open the Stripe Payment Link with ?client_reference_id=<code> appended (use the existing link constant; if the app has none, use https://issue11.app/order?code=<code>).
2. Keep the approved consent checkbox: the button stays disabled until it is ticked.
3. Privacy line under it, replace with: "To print and mail your copy, your Issue file (your photos and words) is emailed to ISSUE11 and shared with our print partner, and your shipping details go to our payment provider. They're used only for this order."
4. Evidence: add "Print order" to attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md (no real purchase, no real email sent: cancel the composer; screenshot the composer with the attachment and the URL that would open). Typecheck + tests (artifacts/issue11/tests, scripts/security-dependencies.test.cjs). Reply with files changed. Save everything. Don't publish.
