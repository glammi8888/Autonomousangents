# App screens fix round 1 check (Dec 9, 2026)

Dev Lead, read-only. Brief: `drafts/replit/2026-12-09-app-screens-r1-SENT.md`. No message sent to Replit.
Method: Replit connector file reads (YouPanels.tsx, you.tsx, journal.tsx, explore.tsx, index.tsx, Editor.tsx, DeletedScreen.tsx, _layout.tsx, LimitedPreview.tsx, IssueHero.tsx, IconPicker.tsx, api-server print/documents.ts, NOTES.md), plus ask_question for sha256, git log/diff --stat and a narrow grep. One broad diff question timed out at 60s and blocked the agent for a few minutes; narrow greps worked.

## Did it land?
Yes. HEAD is `2178bb5`. Commits after round 0 (`7736940`), oldest first:
- `300010c` privacy policy copy (Task 5)
- `9301733` print cover wordmark 300 DPI (separate print task)
- `fde3b38` round 1 tabs
- `a40561e` icons + launch
- `2178bb5` issue components

30 files changed. Replit reports no task running (6, 15, 21 and 23 paused).

## Item by item
| # | Item | Status | Evidence |
|---|---|---|---|
| 0 | JPGs in `attached_assets/app-screens/` | done | `ls | wc -l` = 49 |
| 1 | YO4 copy 1:1 | done | `YouPanels.tsx` notifications: hero `height: 300`, HeroBar with no title, "Notifications." 44/42, "Each one opens the exact screen. Nothing more." 13 grey, rows: pace label/reminder (live), "Journal question / Daily · optional", "New page in your issue / When a page lands", "The Editor / Once a day, at most", "Quiet hours / 22:00 – 7:00". "Gentle. Never about streaks." is gone |
| 2a | EX1 sizes | done | `explore.tsx`: tabs `fontSize: 30`, chips `height: 32` |
| 2b | JR1 sizes + label | done | `journal.tsx`: "Your wall." 28/30; quotes 19/22; question 43/42; the issue-title label above "Today's question" is removed |
| 2c | YO1 sizes | done | `you.tsx`: name 64/60; feedback heading 26/29 |
| 3 | MH2 Vision corners | done | `index.tsx`: all 3 Vision images `borderRadius: R.tile` |
| 4 | ED1 +10 | done | `Editor.tsx`: rows container `marginTop: 10` (rows now at 452) |
| 5 | YO6 live price + renewal, display only | done | `YouPanels.tsx` membership: price = `packages.find(p => p.product.identifier === info.entitlements.active.member.productIdentifier)?.product.priceString`; "Renews"/"Ends" + date from `expirationDate`/`willRenew`; each hidden when missing; label "Membership · Yearly"; no top-bar label; "Printed copies / $29.99 each"; Manage membership, Restore, Become a member kept. Only reads `useMembership()` values; `you.tsx` passes the existing object. No purchase or entitlement logic changed |
| 6 | CP4 with Megan's copy | done | New `components/DeletedScreen.tsx`: "Your data\nis deleted." 44/41, top 304/844 of height, body "Your issues, photos and journal are gone from this phone. Thank you for being here." 15/21 grey, Close pill at the bottom. `_layout.tsx` Gate: `if (store.deletedAck) return <DeletedScreen onClose={store.dismissDeleted} />` before onboarding. `lib/store.tsx:73` `deletedAck` is in-memory `useState`, so killing the app on that screen goes straight to onboarding (fine) |
| 7 | Member screenshots in `testing_screenshot/2026-12-09-app/` | missing | Folder holds the 10 `<CODE>-design.jpg` + NOTES.md, **no `-app.png`**. NOTES: the web capture tool starts with empty storage, cannot click through onboarding, so `?memberPreview=1` still lands on A01. Replit chose not to fake them. Honest, but there is still no visual proof |
| 8 | Why 139 → 136 tests | missing | Not in NOTES.md or any file I read. Replit may have told the coordinator in its chat summary; I did not see it |
| 9 | Protected sha256 | done | Paywall.tsx `1998f21a…`, lib/membership.tsx `42c1722b…`, lib/membershipAccess.ts `e9c35cfa…` = Dec 7 record |
| 10 | Expo restart | unverified | Not checked from here |

## Extra follow-ups (not in my round 1 message)
| Change | Files | In scope? | __DEV__ |
|---|---|---|---|
| Long-press wordmark toggles member preview | `components/IssueHero.tsx` (new optional `onWordmarkLongPress`), `LimitedPreview.tsx` passes it only `__DEV__ ? … : undefined`; `you.tsx` wraps the wordmark in a Pressable only inside `{__DEV__ ? … : …}` | Dev tool, fine | Yes, both guarded. In release builds the prop is undefined and You renders a plain Wordmark. `toggleDevMemberPreview` also returns early when `!__DEV__` |
| A33 "01" clip, A39 rectangles | `components/launch/Build.tsx` (+2 / -5: Day1 "01" text; Started stacked rectangles) | Outside round 1 ("don't touch onboarding"). Small fidelity fixes to her onboarding design | n/a |
| App icon thumbnails | 8 new `assets/icons/thumbs/*.jpg`, `lib/launchAssets.ts` (17 lines), `IconPicker.tsx` (1 line) | Outside round 1, fidelity only. The `IconPicker.tsx` I read has the same 8 approved names | n/a |
| Print cover wordmark 300 DPI, back-cover wordmark +9pt bleed offset | `api-server/src/print/documents.ts` (1 line: `x: 9 + (612 - logoWidth) / 2`), `print-wordmark.png`, `print.test.ts` (+15), app `wordmark-ink/white.png` | Separate commit `9301733`, before round 1. Print code changed. Validation (41 pages, 612x792, Lulu dims) unchanged | n/a |

Note: OPS should confirm Megan asked for the A33/A39/icon and print-wordmark changes (Task 15 proof prep?). They are not from my message. All look like fidelity or print-quality fixes, and none touch payments, consent or data.

## Regressions
- None found in the files read. Protected files unchanged; delete logic unchanged (you.tsx still `deleteAllData(); queryClient.clear()`).
- Not re-run: typecheck and tests.

## Megan: turn on the member preview in Expo Go
1. Force-quit Expo Go, then scan the Replit QR again so it loads the new code.
2. Finish onboarding to the paywall and tap Close. You land on your cover + page 1.
3. **Press and hold the white ISSUE11 wordmark at the top left for about half a second.** All tabs unlock. On the You tab, the same long-press works on the wordmark there.
4. The small grey "Dev: member preview off" text under "Become a member" still works as a tap.
5. It resets when the app reloads, so hold again after that. It never appears in TestFlight or the App Store.

## Suggestions
- **Get member screenshots from Megan's phone, not Replit** · Replit's capture tool cannot pass onboarding, so 2 rounds have produced none · 5 minutes of her time: 10 screenshots (MH2, IS1, IS2, EX1, JR1, YO1, YO4, YO6, ED1, CP4) with the long-press on · free. **Recommended**: it is the only real iPhone evidence, and it closes this feature without a round 2.
- Ask Replit once (ask_question, free) for the 3 missing tests.
