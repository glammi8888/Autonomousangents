# Dev Lead check · Print order round 2 (INTERIM, Replit still working)

Checked Dec 6 2026, 08:20 UTC (00:20 PT), read-only (ask_question, list_app_files, read_app_file).
Brief: `drafts/replit/2026-12-06-round2-SENT.md` (sent ~08:12 UTC).
Replit status: ask_question returned phase "busy" ("Replit Agent is still busy with an earlier request for this app"). Round 2 is mid-run, so this is an interim read of the code as it stands.

## Verdict: PARTLY. Code for items 1-4 is in place; evidence and test counts are not in yet.

| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | New privacy line word for word | DONE (code) | `artifacts/issue11/app/(tabs)/issue.tsx`, 13pt line under the consent checkbox: "To print and mail your copy, your Issue file (your photos and words) is emailed to ISSUE11 and shared with our print partner, and your shipping details go to our payment provider. They're used only for this order." Checkbox text, unticked default and disabled Order button unchanged. Superseded by the auto-print spec (back to the original line once nothing is emailed). |
| 2 | Rating prompt only after "I've ordered it" confirm | DONE (code) | `lib/reviewPrompt.ts` now exports `useReviewAfterOrder` ("focus alone never asks"), backed by `lib/reviewAfterOrder.ts` `createOrderReview`. `issue.tsx` confirm onPress: `success(); archiveIssue(); requestReviewAfterOrder();`. `useFinishedIssueReview` is gone from MemberIssue. Guards (reviewAsked, installId, focused, storageError, noteError) passed in; I did not open `reviewAfterOrder.ts` to confirm the 1 s delay and 10 s launch guard. |
| 3 | "Fix page N" button | DONE (code) | `lib/pdfError.ts` `PdfPageError` carries `pageIndex`; `pdfFailureAlert` returns "Not now" + "Fix page N" opening `pages[index].id`; no button when there is no page index. `lib/issuePdf.ts` routes it with `router.push({ pathname: '/maker', params: { id } })`. Shared by Download and Order. |
| 4 | `PRINT_PAYMENT_LINK` | DONE (code) | `lib/printOrder.ts`: `export const PRINT_PAYMENT_LINK = '';` with the comment, passed as `printOrderUrl(code, PRINT_PAYMENT_LINK \|\| undefined)`. Superseded by auto-print (Stripe Checkout from the server). |
| 5 | EVIDENCE-NOTES "## Print order round 2" | MISSING (so far) | `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md` last section is still "## Print order". |
| 6 | Typecheck + tests | MISSING (so far) | No counts reported yet. |
| 7 | Protected files | PASS | `lib/membershipAccess.ts` re-hashed as read: `e9c35cfad3ac...` (unchanged). |

## Next
- Re-check rows 5-6 once ask_question says idle, then send the auto-print message: `drafts/replit/2026-12-06-auto-print-NEXT.md` (not sent; Replit busy).

## Suggestions
1. Skip a separate round 2 re-check round: fold rows 5-6 into the auto-print check (what · why: the mail step, privacy line and payment-link constant are all replaced by auto-print anyway · effort: none). **Recommended**: saves a Replit run.
