# Replit message · Print order fix + maker contact sheet (SENT)

Sent by Dev Lead. Call issued Dec 5 ~21:56 UTC, Replit returned phase "updating" at Dec 6 03:32 UTC (the connector call blocked until then; treat 03:32 UTC as the start). turnId 5ab9cbce-.../01a24831-5dfd-769e-af67-0792aa786669. Round #1 of the print-order fix.
Why: maker landed (`drafts/replit/2026-12-05-maker-check.md`); Replit idle at 21:52 UTC ("No Agent work is running or queued"). Megan approved this flow Dec 5 ("1"). Privacy line: Megan has NOT OK'd the new wording, so item 3 keeps the approved line. Item 5 = fidelity check Replit itself flagged as not done (no design change).
Next check must confirm: `expo-mail-composer` in artifacts/issue11/package.json, `printOrderCode` in lib/store.tsx, `orderPrint` in app/(tabs)/issue.tsx no longer opens https://issue11.app alone, `client_reference_id` in the URL, privacy line unchanged, EVIDENCE-NOTES "Print order" section, contact sheets in attached_assets/testing_screenshot/2026-12-05-maker/contact/, protected SHA-256 PASS (membershipAccess `e9c35cfa...`).

FOLLOW-UP for the next round (Megan approved the new line after this was sent, "1. Yes"): replace the Order screen privacy line with "To print and mail your copy, your Issue file (your photos and words) is emailed to ISSUE11 and shared with our print partner, and your shipping details go to our payment provider. They're used only for this order."

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 print order fix. ONE small update. Do NOT touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, RevenueCat, entitlements, purchase/Restore, auth or the magazine maker layouts (item 5 is a check only; fix a layout file only if it clips or overlaps text).

1. "Order my print" (the 40/40 screen in artifacts/issue11/app/(tabs)/issue.tsx, orderPrint today opens https://issue11.app): the button must not open the homepage. New flow, in order:
a) Make the print PDF with lib/issuePdf.ts at 612x792pt (same layouts as the reader), cover first, pages in order. Reuse the existing PDF builder; if it refuses a page, show its existing message and stop.
b) Make an order code: "I11-" + 6 random uppercase letters/digits. Save it on the Issue (issue.printOrderCode) so the same Issue keeps the same code.
c) Open the mail composer (expo-mail-composer, install with npx expo install expo-mail-composer, the SDK 58 version) to support@issue11.app, subject "Print order <code>", body "Order code: <code>", PDF attached. If mail isn't available on the device, use the share sheet with the PDF and show "Send this file to support@issue11.app with code <code>".
d) After the composer closes (sent or not), open the Stripe Payment Link with ?client_reference_id=<code> appended (use the existing link constant; if the app has none, use https://issue11.app/order?code=<code>). Keep markPrintOpened() so "I've ordered it" still appears.
2. Keep the approved consent checkbox: the button stays disabled until it is ticked.
3. Keep the privacy line under it exactly as it is now: "To print and mail your copy, your Issue file (your photos and words) and your shipping details go to our payment provider and our print partner. They're used only for this order."
4. Evidence: add "Print order" to attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md (no real purchase, no real email sent: cancel the composer; screenshot the composer with the attachment and the URL that would open). Typecheck + tests (artifacts/issue11/tests, scripts/security-dependencies.test.cjs). Protected-file SHA-256 check for Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts.
5. Maker check (from your Maker notes: "a native visual audit of all 116 pages was not performed"): render each of the 116 layouts natively at 390pt wide with test content (no sample photos or words from the zip) next to its reference PNG, as contact sheets in attached_assets/testing_screenshot/2026-12-05-maker/contact/. In EVIDENCE-NOTES "Print order" list any layout whose text is clipped, overlaps a photo, or runs off the page, and fix only those (fidelity fixes, no new layouts, no design changes).

Reply with files changed. Save everything. Don't publish.

---

## FOLLOW-UP for the next round (Megan, Dec 5 evening: "1. Yes")
Megan OK'd the NEW privacy line. Next Replit message must replace the Order screen privacy line with, word for word:
"To print and mail your copy, your Issue file (your photos and words) is emailed to ISSUE11 and shared with our print partner, and your shipping details go to our payment provider. They're used only for this order."

## ALSO in the next round (Megan, Dec 5 evening, word for word: "Yes" + "Yes let's a add a fix page button")
2. Rating prompt: ask only after she taps "I've ordered it" on the 40/40 screen, not 2 s after arrival. Keep once-only + all existing guards.
3. "Fix p.N" button: when the PDF refuses a page that doesn't fit, the message gets a button "Fix page N" that opens the maker on that page. Nothing else changes.
