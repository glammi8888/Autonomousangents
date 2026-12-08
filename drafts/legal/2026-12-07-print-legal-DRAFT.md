# Printed copies: legal and App Store paperwork

**Sections 1 and 2: PUBLISHED December 8, 2026** on https://issue11.app/terms and https://issue11.app/privacy (Framer version cf69f442e, "Last updated: December 8, 2026"), Megan: "Add all the terms yes". Sections 3 and 4 are still Megan's to paste in App Store Connect.

**Megan, Dec 7:** (1) name Stripe and Lulu: YES. (2) Apple reviews print in test mode, live keys after approval: YES. (3) Sales tax: YES, charge it ("And I think we should charge tax"): Stripe Tax at checkout, $29.99 + tax; states per her accountant.

Status: sections 1 and 2 live (Dec 8). Sections 3 and 4 not applied; App Store Connect and the app are unchanged.
Written: Dec 7, 2026 (OPS legal draft). Launch: Mon Dec 14, 2026.
Sources read first: live https://issue11.app/terms (last updated Nov 7, 2026), live https://issue11.app/privacy (last updated Nov 30, 2026), `drafts/replit/2026-12-06-auto-print-SPEC.md`, `drafts/replit/2026-12-07-auto-print-r1-SENT.md`, `drafts/replit/2026-12-05-ASC-SUBMIT-STEPS.md` (section C and step 13), `.pipeline/lessons.md` (CURRENT FACTS, Dec 5 to 7 decisions).

Facts this draft relies on (check before pasting):
- $29.99, free standard shipping, US only. Stripe Checkout (Apple Pay and card) in a Safari view, not in-app purchase. Lulu prints and mails automatically.
- From the SPEC (built by Replit, not yet verified in the app as of the Dec 6 check): the app uploads the Issue PDF to our server's private storage; Stripe Checkout collects the shipping address, name, email and phone (Lulu needs a phone); our server sends the PDF, name, address, phone and email to Lulu. Unpaid uploads are deleted after 24 hours; order files 30 days after Lulu reports shipped.

---

## 1. Terms: "Printed copies" (ready to paste)

Checked against Lulu on Dec 8, 2026 (Megan: "Wait make sure it matches lulu"). Our promises stay inside Lulu's: replacement claims must reach Lulu within 30 days of the shipment date (Lulu Shipping FAQ, https://help.api.lulu.com/en/support/solutions/articles/64000290027-shipping-faq); replacements are at Lulu's discretion based on photos, refunds at Lulu's discretion, and Lulu may ask for damaged copies back (Lulu Terms section 6, revised Oct 8, 2026, https://www.lulu.com/terms-and-conditions); production 3 to 5 days, 7 to 10 business days or more near the holidays, not guaranteed (https://help.api.lulu.com/en/support/solutions/articles/64000254637-what-is-the-production-time-for-an-order-); photos must clearly show the issue (https://help.lulu.com/en/support/solutions/articles/64000255314-providing-digital-defect-images). US only is our choice (the code allows US addresses only); Lulu ships worldwide.

Matches the live Terms: H3 headings with numbers, short sentences, "we" and "you".

**Also change the intro line** (today it only covers the website):

> These terms cover your use of issue11.app, including the blog and the early access waitlist, and printed copies of your Issue that you order from the ISSUE11 app.

**New section.** Paste it after "7. Privacy" as "8. Printed copies" and renumber Changes, Law and Contact to 9, 10 and 11. Then update "Last updated" to the publish date.

> ### 8. Printed copies
>
> You can order a printed copy of your Issue from the ISSUE11 app. Here's how it works.
>
> **Price.** A printed Issue costs $29.99 in US dollars, with free standard shipping. If sales tax applies, checkout shows it before you pay. You pay through Stripe Checkout with Apple Pay or a card. This isn't an in-app purchase, and it isn't part of your membership.
>
> **Where we ship.** We ship to addresses in the United States only.
>
> **Printing and delivery.** Our print partner, Lulu, prints and mails your copy. Printing takes about 3 to 5 business days, then your copy ships with tracking. All together, most copies arrive in about 5 to 10 business days. This is an estimate, not a guaranteed date. Near the holidays, printing alone can take 7 to 10 business days or more, so orders in December may not arrive before the holidays. Addresses in Alaska, Hawaii and Puerto Rico can take longer.
>
> **What we print.** We print your Issue as you made it, from the file the app creates when you order. Please check your pages, spelling and shipping address before you pay. Printed colors can look a little different from your screen, and a thin strip at the edge of each page is trimmed off in printing.
>
> **Changes and cancellations.** Printing starts automatically soon after you pay, so we usually can't change or cancel an order. If you write to us right away and printing hasn't started yet, we'll cancel it and refund you in full.
>
> **Refunds.** Once printing has started, we can't refund an order, except for the problems below.
>
> **Damaged or misprinted copies.** If your copy arrives damaged, or it's misprinted (for example missing pages, pages out of order, or a print fault that isn't in your file), email us within 10 days of delivery with your order code and a clear photo of the problem. Once our print partner confirms the problem from your photo, we'll send you a free reprint. Please keep the copy until we've sorted it out.
>
> **If your copy doesn't arrive.** If it hasn't arrived 21 days after you ordered, email us with your order code within 27 days of ordering, and we'll look into it with you and our print partner.
>
> **Your content.** You're responsible for what's in your Issue, including having the right to print the photos and words you add. We only use your Issue file to print and mail your copy.
>
> **Questions.** Email support@issue11.app with your order code.
>
> Nothing in this section limits any rights you have under the law.

### Delivery estimate: where it comes from
- Printing "estimated 3-5 business days": Lulu API Integration Guide, 2025 edition, "Shipping" section (https://assets.lulu.com/media/guides/en/lulu-api-getting-started-guide.pdf, read Dec 7, 2026). Lulu's holiday page says the same: "Most orders Lulu prints take three to five business days from the time of order" and warns printing can take longer near the holidays (https://blog.lulu.com/holiday-shopping-infographic/).
- Print plus shipping: Lulu says it can "usually print and ship a book to most places worldwide in 5-7 business days" (https://blog.lulu.com/international-book-shipping/, undated).
- Lulu's Shipping FAQ (last modified May 17, 2024): "Shipping times are estimates and are not guaranteed", and Mail to Hawaii, Alaska and Puerto Rico takes "at least 14 days for Transit" (https://help.api.lulu.com/en/support/solutions/articles/64000290027-shipping-faq).
- Our "5 to 10 business days" is OUR ESTIMATE: Lulu's 5 to 7, plus a buffer because Lulu publishes no fixed US transit table for its Mail or Ground levels (it points to its price calculator). Before publishing, ask Replit for the delivery dates Lulu's sandbox shipping-options or cost call returned for the shipping level it chose (SPEC item 12), and tighten the line to match.

---

## 2. Privacy policy additions (ready to paste)

Matches the live Privacy Policy: H3 numbered sections, bold-free lead-ins ("What leaves your phone, and why:"), "we" and "you".

Note: the live app section names service categories, not brands (CURRENT FACTS). This draft names Stripe and Lulu because Stripe's checkout page shows its own name and the brief asks for their policy links. See open question 1. If you prefer categories, replace "Stripe" with "our payment provider" and "Lulu" with "our print partner", and keep the links.

**Edit A. Section 2, "What stays on your phone"** (today it says we don't receive your pages or photos, which stops being true once you order a print). Replace that paragraph with:

> What stays on your phone: your name, journal, pages, photos, saves, actions and settings. We don't receive them and we can't see them, unless you order a printed copy (see "Printed copies" below). If you delete the app, they're deleted too, so download your issue or order a print to keep it.

**Edit B. Section 2, "Photos"** line. Replace with:

> Photos. The app asks for photo access only when you add a photo. Photos stay on your phone, unless you order a printed copy of an Issue that includes them.

**Edit C. New paragraph in section 2**, after "Your membership.":

> Printed copies, only if you order one. To print and mail your copy, your Issue file (your photos and words) and your shipping details go to our payment provider and our print partner. They're used only for this order. In detail:
> - Your Issue file (a PDF of your pages, with your photos and words) is uploaded from the app to our server's private storage, then sent to Lulu, our print partner, to print it. Stripe, our payment provider, doesn't receive your Issue file.
> - At checkout, Stripe collects your name, shipping address, email address (for your receipt) and phone number (the print partner needs one for delivery), plus your payment details. We never see your card number. Stripe sends us your name, shipping address, email and phone so we can pass them to Lulu for printing and delivery.
> - We use this only to take your payment, print and mail your copy, send your receipt, and help you if something goes wrong. We don't use it for ads or marketing, and we don't sell it.
> - How long: if you don't finish paying, your Issue file is deleted from our server after 24 hours. After you order, we delete your Issue file from our server 30 days after your copy ships. Our server doesn't store your name, address, email or phone: it reads them from Stripe only to send your order to Lulu. We keep a short order record (your order code, its status and dates) so we can help you with your order. Stripe and Lulu keep their own records of your order (for example for payments, tax, fraud prevention and delivery), as described in their policies: Stripe Privacy Policy (https://stripe.com/privacy) and Lulu Privacy Policy (https://www.lulu.com/privacy-policy).
> - To ask about your order or to delete your order details, email support@issue11.app with your order code.

**Edit D. Section 5, "For the app:" sentence.** Replace with:

> For the app: Apple (payments), a subscription service (membership status), a content hosting service (our app content), only if you turn on the Editor's AI, an AI provider, and only if you order a printed copy, Stripe (payment for printed copies) and Lulu (printing and mailing). Meta's use of information is described in Meta's Privacy Policy.

**Edit E. Section 6, "How long we keep it".** Add:

> For printed copies, see "Printed copies" in section 2.

Then update "Last updated" to the publish date.

Facts checked in the Replit code on Dec 8, 2026 (read-only: api-server/src/print/worker.ts, orders.ts, lulu.ts, routes/print.ts, lib/db/src/schema/print.ts): 24-hour unpaid deletion TRUE (cleanupPrintFiles deletes files and the row); 30-day post-ship deletion TRUE (files deleted 30 days after Lulu reports SHIPPED; the order row stays, without contact details); Stripe Checkout collects phone TRUE (phone_number_collection enabled); no email or address stored on our server TRUE (print_orders has no contact columns, the address is read from Stripe at fulfilment; the stored shipping quote holds only level and cost); nothing about the order goes to the AI provider TRUE (print code never calls the Editor route). Wording changed to match: "order updates" removed (our server sends none), the address line now says what is stored. Gaps: Stripe Tax is not on yet (no automatic_tax in the checkout session); Stripe receipt emails depend on a Stripe dashboard setting (not checkable in code); the order row keeps a hashed install ID, so in App Privacy Identifiers → User ID should be Linked.

Links verified Dec 7, 2026: https://stripe.com/privacy returns 200 ("Last updated: November 20, 2026"); https://www.lulu.com/privacy-policy returns 200 ("Privacy Policy | Lulu"). https://www.lulu.com/privacy is a 404, don't use it.

---

## 3. App Store Connect: App Privacy answers to change

Checked against Apple's live "App privacy details" page (https://developer.apple.com/app-store/app-privacy-details/, read Dec 7, 2026). Evidence label: OFFICIAL for the quoted definitions, INFERENCE for how they apply to us.

Why these change: Apple defines "collect" as "transmitting data off the device in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time." Our server keeps the Issue file up to 30 days after shipping and passes contact details to Lulu, so this is collection. Apple also says "Personal Information" and "Personal Data", as defined under privacy laws, "are considered linked to the user", and print data sits next to a name and address, so it's Linked. Print doesn't qualify for Apple's optional-disclosure exemption with confidence (it's a headline feature, not an "infrequent case not part of your app's primary functionality"), so disclose it.

The `drafts/replit/2026-12-05-ASC-SUBMIT-STEPS.md` section C answers (3 types, all Not Linked, Photos "Not collected") become wrong once print is in the build. New answers:

| Data type (Apple's name) | Collected? | Linked to the user? | Used for | Tracking | Why |
|---|---|---|---|---|---|
| Contact Info → Name | Yes (new) | Linked | App Functionality | No | Shipping name for the print order |
| Contact Info → Email Address | Yes (new) | Linked | App Functionality | No | Receipt and order updates |
| Contact Info → Phone Number | Yes (new) | Linked | App Functionality | No | Lulu needs it for delivery (SPEC: Stripe phone collection on). Drop this row only if the build doesn't collect phone |
| Contact Info → Physical Address | Yes (new) | Linked | App Functionality | No | Shipping address |
| User Content → Photos or Videos | Yes (new, was "Not collected") | Linked | App Functionality | No | Photos inside the Issue PDF |
| User Content → Other User Content | Yes (already) | Change to Linked | App Functionality | No | The words in the Issue PDF (plus the existing Editor AI use) |
| Purchases → Purchase History | Yes (already) | Change to Linked | App Functionality | No | The print order is tied to your name and address (subscriptions stay as before) |
| Identifiers → User ID | Yes (already) | Keep Not Linked, unless the order request sends the install ID with the order, then Linked | App Functionality | No | RevenueCat ID; MANUAL CHECK on the print request |
| Financial Info → Payment Info | Not collected | n/a | n/a | n/a | Apple: if "the payment information is entered outside your app, and you as the developer never have access to the payment information, it is not collected and does not need to be disclosed." Stripe Checkout fits |

Everything else stays "Not collected". Tracking stays No (no data goes to ads, data brokers or other companies' data). Then press Publish in App Privacy.

Apple's labels show one answer per data type, so if any use of a type is Linked, the whole type shows as Linked ("Data Linked to You" on the product page). That's the honest answer, and it's expected for a physical order.

---

## 4. App Review note (draft paragraph to add)

Replace the old last line in the step 13 notes ("Printed magazines are a physical product sold on our website, not in the app.") and the line "Your data stays on the phone." with:

```
Printed copies (physical goods, guideline 3.1.3(e)): when an Issue has all 40 pages, the Issue screen shows "Order my print · $29.99". This is a printed, mailed magazine, so it is paid with Stripe Checkout (Apple Pay or card) in a Safari view, not with in-app purchase. It doesn't unlock any digital content or membership. Before ordering, you tick a consent box; the Issue PDF and shipping details then go to our payment provider (Stripe) and our print partner (Lulu) for that order only. During review the print service runs in test mode: Stripe is in test mode and Lulu is in its sandbox, so nothing is charged, printed or mailed. To test, pay by card with 4242 4242 4242 4242, any future expiry date, any 3-digit CVC, and any US address. After payment the app returns to the Issue screen and confirms the order. Everything else in the app stays on the phone; You > Delete all my data erases it.
```

Check before pasting (MANUAL CHECK, not verified today):
- **What the build uses at review time.** As of the last check (`drafts/replit/2026-12-07-auto-print-r1-SENT.md`), Stripe is connected in TEST mode ("ISSUE11 Final Sandbox") and Lulu is on `LULU_ENV = sandbox`. These are server settings, not in the app binary. The note above is only true if they're still test and sandbox while Apple reviews. Recommendation: keep test and sandbox through review. Don't put live keys on the server during review: a reviewer's test order would then charge a real card and print a real copy, and the 4242 card wouldn't work. Switch the server to the Stripe live key, Lulu production keys and `LULU_ENV = production` after approval and before release on Dec 14, then place one real order yourself.
- **`PRINT_ENABLED` must be true on the server during review.** If it's false, the print block is hidden from the reviewer and appears later. Apple's guidelines say: "Don't include any hidden, dormant, or undocumented features in your app; your app's functionality should be clear to end users and App Review." A feature that switches on after review is a rejection or removal risk (INFERENCE from that OFFICIAL text). If print isn't working end to end in test mode when you submit, take it out of the notes and the description, and ship it in an update instead.
- **Can a reviewer reach 40 pages?** The Order button only shows on the 40/40 screen. If reaching 40 pages takes long, add one line telling the reviewer the fastest path (for example the magazine maker filling pages). Don't invent a path: confirm it in TestFlight.
- **Apple Pay in test mode** may not show on the reviewer's device; the card path is the one to name.

---

## 5. What you must approve

1. The Terms "Printed copies" section and intro line, including the "about 5 to 10 business days" estimate and the 30-day damage window (and whether sales tax is collected; checkout doesn't add it today per the SPEC).
2. The privacy policy edits A to E (naming Stripe and Lulu with links) and the new App Privacy answers in App Store Connect (Name, Email, Phone, Physical Address, Photos, Other User Content, Purchase History, all Linked, no tracking).
3. The App Review note, with the server kept in Stripe test mode and Lulu sandbox with `PRINT_ENABLED` on during review, then switched to live after approval and before Dec 14.
