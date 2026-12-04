# Someone paid for a print. Now what?
🛠 Dev Lead · Dec 4, 2026 · approved to draft by Megan ("yes", Dec 4) · one page, plain words

**Status of the flow: PROPOSED SPEC, pending Megan's OK** (payments + user data = CLAUDE.md rule 4). Nothing below is built yet. Today the app's "Order my print · $29.99" button opens the issue11.app home page (`drafts/replit/2026-12-04-round1-check.md`, SHOULD FIX 2).

**Planned flow:** in the app, "Order my print · $29.99" uploads the Issue's print PDF to our server with an order ID, then opens a Stripe Payment Link (`client_reference_id` = order ID). Stripe collects the US shipping address and the payment. You then place the Lulu order by hand.

Book specs (from `design/PRINT-PURCHASE.md`, Lulu menu names checked on lulu.com/products Dec 4): **US Letter 8.5 x 11 in · Paperback Perfect Bound · Premium Color · 80# White (coated) · Glossy or Matte cover (check which you chose for your proof copy) · 40 pages** (Lulu perfect bound allows 32 to 800 pages, so 40 is fine).

---

## The 8 steps (about 10 to 15 minutes per order)

**1. The Stripe email arrives** ("Payment received" or a notification in the Stripe app).
- [ ] Open it in Stripe → Payments → the payment.
- [ ] Copy the **order ID** (shows as "Client reference ID", check the exact label), the **customer email**, the **shipping address** and the **shipping option** she paid for (Standard free, Expedited +$16, Express +$32; Priority +$10 for PO box / APO / FPO).

**2. Find the PDF by order ID.**
- [ ] Open the print order storage (**check**: where Replit saves it, e.g. a folder or bucket named by order ID; Replit must tell us in its build summary).
- [ ] You need **two files**: the **interior PDF (40 pages)** and the **cover PDF** (one wrap file: back + spine + front). Lulu takes them separately. **Check** that the app makes both, sized with Lulu's cover calculator.
- [ ] Open both. Flip through: 40 pages, nothing cut off, no blank page, her cover name right.
- [ ] No PDF for that order ID? Don't order. Email her (template B) and wait.

**3. Place the Lulu order** (lulu.com, logged in, or Print API later).
- [ ] Create → Print Book (**check** menu name) → upload interior → pick the specs above → upload cover → approve Lulu's preview.
- [ ] Quantity 1.

**4. Paste the shipping address** exactly as in Stripe, name included.
- [ ] Pick the shipping level she paid for. Lulu names (**check** at checkout): Mail/Standard, Priority Mail, Ground, Expedited, Express.
- [ ] US only. PO box / APO / FPO: Standard or Priority only. Hawaii, Alaska, Puerto Rico take longer.
- [ ] Pay Lulu with the business card. Expected cost about $16.75 with free standard shipping (your Oct 15 figure, **check** the price Lulu shows today).
- [ ] Copy the **Lulu order number**.

**5. Email her from support@issue11.app** (template A below).

**6. Log the order** (one row per order in a Notion table or sheet, **check** where you want it): date · order ID · Stripe payment ID · Lulu order number · shipping level · what you charged · what Lulu charged · status (Ordered · Shipped · Delivered · Problem). Never paste the address into the repo or Slack.

**7. When Lulu emails tracking**, forward the tracking link to her (one line: "Your print has shipped. Tracking: [link]").

**8. Clean up (data rule, check with your privacy policy):** after delivery, delete the PDFs from our server within 30 days (**proposed**; her photos are in them). Keep only the log row.

---

## Refund and reprint rules (proposed, Megan decides)
| What happened | What you do |
|---|---|
| She asks to cancel **before** you placed the Lulu order | Full refund in Stripe. |
| She asks to cancel **after** the Lulu order | No refund: the print is made just for her. Say it kindly. Put this rule on issue11.app/terms before launch. |
| Misprint or damaged copy (she sends a photo) | Free reprint. File a claim with Lulu (**check** Lulu's time limit for claims). |
| Lost: no delivery 10 business days after the latest estimate | Free reprint, or refund if she prefers. Claim with Lulu. |
| Wrong address she typed | Reprint at her cost: the full $29.99 or Lulu's cost only (your call). |
| A typo she made in her Issue | Not a reprint case. She can order a new copy. |

Note: Stripe usually keeps its fee on refunds (**check** current Stripe rules).

## Email templates (copy rules: "you", no em dashes, no outcome promises)
**A. Order placed** · Subject: Your ISSUE11 print is being made
> Hi [first name], thank you for ordering your printed Issue. Your order [order ID] is now with our print partner. Printing takes 3 to 5 business days, then shipping takes about [11 to 14 / 6 to 9 / 5 to 8] business days. These are estimates, not guarantees. We'll send your tracking link as soon as it ships. Questions? Just reply to this email.
> ISSUE11

**B. PDF missing** · Subject: One quick thing about your ISSUE11 print
> Hi [first name], thank you for your order [order ID]. Your Issue file didn't reach us. Please open ISSUE11 on your phone with a good connection and tap "Order my print" once more. You won't be charged again. Reply here if anything looks wrong and we'll sort it out.
> ISSUE11

(Template B needs a "resend file, don't charge" path in the app. **Check** with Replit, or replace with "reply and we'll help".)

## Before the first real order (for Megan)
1. OK this spec (payments + photos leaving the phone).
2. The app says "Your photos stay on your phone." The print upload sends them to our server. The order screen needs one honest line ("Your Issue file is sent to our print partner to make your copy") and App Privacy must list it. Ties to `drafts/launch-prep/privacy-app-section-DRAFT.md`.
3. Your spec says "purchase happens inside the app". A Stripe Payment Link opens a Stripe page. Apple allows it for physical goods (3.1.3(e)). OK to use the link for v1?
4. Sales tax: turn on Stripe Tax or not (paid, **check** price). Open since Oct 15.
5. One test order end to end in Stripe test mode, then one real $29.99 order to yourself.
