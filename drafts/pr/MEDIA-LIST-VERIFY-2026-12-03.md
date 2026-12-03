# Media list email check · Dec 3, 2026

Tool: Warmerly `verify_email`, one check per address (no force). 242 unique emails from `MEDIA-LIST.md`. All 242 checks returned, with no errors and no quota or rate-limit messages. The results are now in the "Verified" column of `MEDIA-LIST.md`. The 72 rows with no email are marked "—".

## Counts

| Result | Count | Meaning |
|---|---|---|
| ✅ valid | 109 | The mailbox accepted the address (or Microsoft/Outlook confirmed the account exists) |
| ⚠️ catch-all | 54 | The domain accepts any address, so this one can't be confirmed |
| ⚠️ risky | 45 | Only the MX record could be checked (see the note below) |
| ? unknown | 31 | The server blocked the check |
| ❌ invalid | 3 | The mailbox does not exist or is disabled. Do not send |
| **Total** | **242** | |

Role-based (shared inboxes like info@, hello@, editors@, press@, tips@): **52** by name. Warmerly itself flagged only 29 of them. Results for these 52: 14 valid, 19 catch-all, 9 risky, 10 unknown. A role inbox is fine for pitching, but it bounces and gets marked as spam more often, so send to it last.

## ❌ Invalid. Remove these or find a new address

| # | Outlet | Person | Email | Server reply |
|---|---|---|---|---|
| 71 | Mashable | Christianna Silva | christianna.silva@mashable.com | 550 5.2.1 DisabledUser |
| 72 | Lifehacker | Lindsey Ellefson | lellefson@lifehacker.com | 550 5.2.1 DisabledUser |
| 295 | iMore | Bryan M. Wolfe | bryan.wolfe@futurenet.com | 550 5.1.1 NoSuchUser |

## Read before sending

- **Most "unknown" and "risky" results come from the checker, not the address.** Warmerly's probe IP (135.125.14.106) is on Spamhaus. Because of that, these servers refused the check:
  - Hearst, Rolling Stone, LAist and Stylist, which use Microsoft 365
  - TechCrunch and Refinery29, which use Mimecast
  - iCloud
  - NBCUniversal, PureWow and Gallery Media, which use Proofpoint

  These addresses could still be fine. They are just unconfirmed. Warmerly marks the blocked checks as "retryable", so a re-check later may give a real answer.
- **Futurenet "risky" results are odd.** These are Who What Wear, Marie Claire UK, iMore, Tom's Guide and Creative Bloq. Google accepted each address (250 OK), but Warmerly still rated them "mx_only_unverified". They are likely deliverable, except bryan.wolfe@, which is invalid.
- **Warmerly's account lookup found no account for 4 "unknown" addresses.** That is a soft warning, so double-check each one before pitching:
  - #6 mgarvey@laist.com (LAist)
  - #127 tips@laist.com (LAist)
  - #16 holly.bullock@stylist.co.uk (Stylist)
  - #36 stylist@dcthomson.co.uk (Stylist)
- **Catch-all domains:** LA Times, Business Insider, 9to5Mac, MacRumors, MacStories, Bustle, Her Campus and several personal domains. Send to them, but watch for bounces, and send these after the ✅ valid ones.
- **Sending order to protect issue11.app:**
  1. ✅ valid
  2. ⚠️ catch-all and ⚠️ risky
  3. ? unknown, last and in small numbers
  4. Never ❌ invalid
