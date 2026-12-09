# App screens fix round 1 of 3: READY, NOT SENT (Dec 9, 2026)

Status: **held**. Before sending I asked Replit (ask_question, read-only) whether it was idle. Its answer: "Task 5 — Prepare an app privacy policy for submission" is "marked in progress (not waiting for input), meaning a background task agent may be actively working on it". The Dev Lead rule says never message while a Replit task is in progress, so this was not sent.
Approval: Megan's Dec 9 tap answers, logged in `.pipeline/lessons.md` ("Yes, send now" · YO6 "Yes, show it" · CP4 "Add it").
Open question for Megan: CP4's JPG says "Your account is deleted." and "gone from our servers". v1 has no accounts and keeps data on the phone, so those words would be untrue. The message below swaps in the minimum fix (marked). Megan OKs this wording, or gives her own, before it goes out.
Based on: `drafts/replit/2026-12-08-app-screens-check.md` (measurements in pt at 390 wide, from `design/app-v1-screens/`).
When sent: rename this file to `2026-12-09-app-screens-r1-SENT.md` and log one line in `.pipeline/lessons.md`.

---

## Message to paste (one message)

Fix round 1 for the 49 app screens (Task 20). Design source: issue11-app-screens-49 zip in attached_assets. Fidelity fixes only, plus two screens I approved (YO6 live price, CP4).

Do NOT touch: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, any print/Stripe/Lulu code (lib/printOrder.ts, lib/issuePdf.ts, app/print.tsx, api-server print routes), lib/layouts, components/launch/* or anything in onboarding. Don't touch the privacy-policy files Task 5 is working on. If any item below would need an edit in a protected file, stop that item and tell me instead.

0. Unzip the 49 JPGs to attached_assets/app-screens/ (not /tmp) and keep them there.

1. YO4 Notifications (components/YouPanels.tsx), 1:1 to YO4Notifications.jpg. Copy exactly as in the image. Nothing invented:
   - Hero photo 300pt tall, back chevron top left, no label in the top bar. Headline on the photo, bottom left: "Notifications." (44pt semibold, white).
   - Below the photo, grey 13pt: "Each one opens the exact screen. Nothing more."
   - Rows (title 16 semibold, subline 13 grey, switch right):
     "This week's action" / "Mondays at 9:00" (keep these live from the person's pace and reminder time, as today),
     "Journal question" / "Daily · optional",
     "New page in your issue" / "When a page lands",
     "The Editor" / "Once a day, at most",
     "Quiet hours" / "22:00 – 7:00".
   - Remove "Gentle. Never about streaks." and the other lines that are not in the image.

2. Heading sizes and line spacing, measured from the JPGs:
   - EX1 (app/(tabs)/explore.tsx): "Images." / "Saved." 30pt (was 34), same tracking feel; topic chips 32pt high (was 34).
   - JR1 (app/(tabs)/journal.tsx): "Your wall." 28pt (was h1 34). Wall card quotes 19pt light italic, lineHeight 22 (was 22/26). Today's question 43pt, lineHeight 42 (was 46/43).
   - JR1: remove the extra issue-title label above "Today's question" (not in the image).
   - YO1 (app/(tabs)/you.tsx): name "Megan." 64pt (was 60). Feedback card "Tell us what you need." 26pt, lineHeight 29 (was 24/24).

3. MH2 Home (app/(tabs)/index.tsx): the three Vision photos get 6pt rounded corners (R.tile), as in MH2Home.jpg.

4. ED1 Editor (components/Editor.tsx): add 10pt between "Your Editor knows your issue, your actions and your journal." and the first row, so the rows start at 452 (now 442).

5. YO6 Membership (YouPanels.tsx / you.tsx only), 1:1 to YO6Membership.jpg. Display only:
   - Remove the "Membership" label in the top bar (back chevron only).
   - Label "MEMBERSHIP · YEARLY" (or "· MONTHLY", from the live plan), headline "Gorgeous, gifted & well paid." 45pt, lineHeight 41.
   - Glass card: plan name left ("Yearly"), live price right, read from the existing useMembership() values: the package in `packages` whose product.identifier matches info.entitlements.active.member.productIdentifier, show its product.priceString. Line 2: "Renews <Mon D, YYYY>" from the member entitlement's expirationDate when willRenew is true, "Ends <date>" when false. Divider. "Printed copies" left, "$29.99 each" right.
   - If the price or date is missing (not a member, offline, Expo Go), hide that piece. Never hard-code or guess a subscription price.
   - Keep Manage membership (white pill), Restore purchases, and Become a member for non-members.
   - No change to purchase, restore or entitlement logic. Only read existing values from useMembership().

6. CP4 Deleted, new screen 1:1 to CP4Deleted.jpg. Show it after "Delete all my data" succeeds, before the app resets to onboarding. Close goes to onboarding.
   - Paper background. Headline 44pt semibold, lineHeight 41, left 24, top about 304. Body 15pt grey, lineHeight 21, 16pt under it. Ink "Close" pill 54pt high at the bottom (top about 708), 24pt side margins.
   - Copy (the image says "account" and "our servers", which is wrong for this app: there are no accounts and data lives on the phone):
     "Your data is deleted."
     "Your issues, photos and journal are gone from this phone. Thank you for being here."
     [CP4 COPY: confirm with Megan before sending]
   - The delete itself stays exactly as it is now.

7. Screenshots: capture the member screens with the existing dev member preview (lib/devMemberPreview.ts: `?memberPreview=1` on the web preview, or EXPO_PUBLIC_DEV_MEMBER_PREVIEW=1 in the development workflow only). Never set it in a production or build environment, and remove it afterwards. Save every screen at 390x844 next to its design as attached_assets/testing_screenshot/2026-12-09-app/<CODE>-app.png, plus <CODE>-design.jpg copied from attached_assets/app-screens/. Include at least MH2, IS1, IS2, EX1, JR1, YO1, YO4, YO6, ED1, CP4. In a NOTES.md there, list any screen you could not match and why.

8. Tests: the onboarding round reported 139/139 and Task 20 reported 136. Say which 3 tests were removed or skipped, and why. Run typecheck and tests and paste the counts.

9. Write down the sha256 of Paywall.tsx, lib/membership.tsx and lib/membershipAccess.ts, before and after. They must not change.

10. Restart the expo workflow so the Expo Go QR serves the new code.

Save everything. Don't publish.
