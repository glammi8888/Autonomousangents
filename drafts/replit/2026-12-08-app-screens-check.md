# App screens check (Dec 8, 2026)

Dev Lead, read-only. Brief: `drafts/replit/2026-12-08-app-screens/PASTE-IN-REPLIT.md` (49-JPG zip). No message sent to Replit (no update_app_using_prompt).
Method: Replit connector file reads, 3 read-only ask_question calls (task state, sha256 + git diff --stat, grep), PIL measurements of our local copies in `design/app-v1-screens/` (2x of 390, so all numbers below are pt).

## Did it land?
- Yes, partly. The zip is in `attached_assets/issue11-app-screens-49_1796759633609.zip` (uploaded 19:53 UTC). App timeUpdated 20:16 UTC. Replit: "No agent task is running right now. Task 20 finished and merged to main (commit 7736940b)."
- Commit 7736940 "Update tab navigation screens" changed 11 files (+811 / -230): `app/(tabs)/explore.tsx, issue.tsx, journal.tsx, you.tsx`, `app/focus.tsx, maker.tsx, reader.tsx, write.tsx`, `components/Editor.tsx`, new `components/YouPanels.tsx`, `lib/content.ts`.
- The JPGs were unzipped to `/tmp/app-v1-screens/`, not `attached_assets/app-screens/` as briefed. /tmp does not survive a restart; the zip itself is still in attached_assets.
- **`attached_assets/testing_screenshot/2026-12-08-app/` does NOT exist.** Replit: the web preview "stops at onboarding because membership is not mocked", so no member screenshots were taken. "Not matched" list: not delivered.
- Replit says typecheck passed and 136 tests passed; not re-run by me. Note: the Dec 8 onboarding round reported 139/139, so 3 fewer tests. Ask why (removed or skipped?).

## 1. Coverage (49 = 48 screens + 00-all-screens overview)
Today = changed in 7736940. Kept = unchanged since the Dec 5 fidelity rounds (Replit says already matched). Status is from code reading; only the 6 spot-checks were measured.

| Code | Status | File | Note |
|---|---|---|---|
| MH2 Home | done (kept) | `app/(tabs)/index.tsx` | measured, see 2 |
| WG1 Home widget | excluded | none | no widgets in v1 |
| IS1 Issue | done (kept) | `app/(tabs)/issue.tsx`, `components/IssueHero.tsx` | measured, see 2 |
| IS2 Reader | done (kept; file touched today for IS6) | `app/reader.tsx` | not measured |
| IS3 Pick | done (today) | `app/maker.tsx` | not measured |
| IS4 Layout | done (kept) | `app/maker.tsx`, `lib/layouts` | 116-layout engine untouched |
| IS5 Added | done (kept) | `components/ui.tsx` Toast | |
| IS6 Edit | done (today) | `app/reader.tsx`, `app/maker.tsx` | not measured |
| IS7 Print | done (kept, visual only) | `app/(tabs)/issue.tsx` 40/40 branch | print logic untouched |
| IS8 Name | done (today) | `app/(tabs)/issue.tsx` title Sheet | |
| EX1 Images | partly (kept) | `app/(tabs)/explore.tsx` | heading size, see 2 |
| EX2 Close-up | done (kept) | `app/closeup.tsx` | |
| EX3 Sessions, EX4 Player | excluded | none | no audio in v1 |
| EX5 Saved | done (kept) | `explore.tsx` boards | |
| EX6 Search | done (today) | `explore.tsx` NoResults | |
| EX7 Missing | done (today) | `explore.tsx` MissingCard | |
| JR1 Wall | partly (touched today) | `app/(tabs)/journal.tsx` | see 2 |
| JR2 Write | done (kept) | `app/write.tsx` | |
| JR3 Done | done (today) | `app/write.tsx` saved sheet | |
| JR4 Entry | done (today) | `app/write.tsx` | |
| JR5 Empty | done (today) | `journal.tsx` empty branch | |
| JR6 Editor | done (kept) | `components/Editor.tsx` journal card | |
| FC1 Pick | done (kept) | `app/focus.tsx` | not measured |
| FC2 Own, FC4 Smaller, FC5 Lands, FC6 Done | done (today) | `app/focus.tsx` | not measured |
| FC3 Not yet | done (kept) | `app/focus.tsx` | |
| YO1 You | partly (today) | `app/(tabs)/you.tsx` | see 2 |
| YO2 Improve, YO3 Thanks | done (today) | `components/YouPanels.tsx` | |
| YO4 Notifications | partly (today) | `YouPanels.tsx` | copy is not the design's (below) |
| YO5 Issues, YO7 Icon | done (today) | `YouPanels.tsx` | |
| YO6 Membership | partly (today) | `YouPanels.tsx` | no live price / renewal line (below) |
| ED0 Home / Explore / Issue | done (kept) | `components/Editor.tsx` (11 button + cards) | |
| ED1 Open | done (kept) | `components/Editor.tsx` | measured, see 2 |
| ED2 Chat | done (today) | `components/Editor.tsx` | |
| ED4 Suggest | done (kept) | `Editor.tsx` home featured card | |
| ED5 Settings | done (today) | `YouPanels.tsx` 'ai' panel | |
| CP1 Sign in, CP2 Paywall | excluded | `components/Paywall.tsx` (protected) | |
| CP3 Delete | done (today) | `you.tsx` delete Sheet | "Delete all my data", Apple subscription note, Manage subscription |
| CP4 Deleted | missing (by choice) | none | Replit: delete resets to onboarding, no "Deleted" screen. Megan's call: fine for v1 |
| CP5 Consent | done (kept) | `components/AIConsentSheet.tsx` | |

Count (44 in scope): 35 done · 5 partly · 1 missing (CP4) · plus WG1, EX3, EX4, CP1, CP2 excluded. The 6 named screens: MH2, IS1, IS2, FC1 were already matched and left alone; EX1 and JR1 were touched and still drift a little.

## 2. Fidelity spot-check (PIL cap height / 0.727 = font size; calibrated on Home greeting 24 = 24 and IS1 title 50 vs 49)
| Screen | Matches | Drift (design vs code) | Verdict |
|---|---|---|---|
| MH2 | cover 520 tall (code 477+43), Focus band 300, Write photo 140x180, greeting 24, pills 54 | section titles "01 / Focus." ~41 vs 44; headline "Become the person" ~30 / pitch 33.5 vs 32 / 30; "15 of 40" ~59 vs 64; Vision tiles have ~6pt corners in design, none in code | close. Mini player in design = audio, correctly left out |
| IS1 | hero 499 (1.28w), title 50/47 vs 49/47, count 34, thumbs 62 | "Who's this Issue for?", page ideas and PDF row sit between buttons and thumbnails (approved features, not in JPG) | match |
| EX1 | search 44 at y172, columns 166 + gutter 10, Upload tile, hearts | "Images." ~30 (underline 95pt) vs 34; chips 32 vs 34; 2 tabs instead of 3 (no Sessions, correct) | close |
| JR1 | hero 580 (870/585), question 43 vs 46 / pitch 42 vs 43, cards 166 wide | "Your wall." ~28 vs 34 (h1); wall quotes ~19 / pitch 21.5 vs 22 / 26; extra issue-title label above "Today's question" (not in JPG); "Make this a page" row on cards (approved feature) | partly |
| YO1 | hero 470, rows 53 (69 with subline), 24 gap | name "Megan." ~64 vs 60; feedback card "Tell us what you need." ~26 / pitch 29 vs 24 / 24 (lines too tight); Sign out / Delete account correctly replaced by "Delete all my data" | partly |
| ED1 | hero 400, badge 44 at 214, "Hi Megan." 40 at 277, rows 48 + 8, pill 51, Issue hero photo | lines pitch 38 vs 40; first row starts at 442 vs 452 (no gap under the grey line) | close |

Verdict: geometry (heroes, photo frames, rows, pills, columns) is right on all 6. Remaining drift is type size and line spacing (2 to 6pt) on headings in Explore, Journal wall and You, plus 3 small items. None blocks testing.

Not 1:1 copy in today's panels (fidelity fixes, design copy wins):
- YO4: code headline "Gentle. Never about streaks." + rows "Daily journal / An evening nudge...", "Your Editor / At most once a day". Design: "Notifications." + "Each one opens the exact screen. Nothing more." + "Journal question / Daily · optional", "New page in your issue / When a page lands", "The Editor / Once a day, at most". "Gentle. Never about streaks." is invented copy.
- YO6: design card shows "Yearly $69.99 / Renews Nov 20, 2027". Code shows only the plan name. Correct not to hard-code; a live price + renewal date from RevenueCat customerInfo is possible but touches membership display: Megan decides.

## 3. Protected files and print
- sha256 (Replit shell): Paywall.tsx `1998f21a…`, lib/membership.tsx `42c1722b…`, lib/membershipAccess.ts `e9c35cfa…` = the Dec 7 record. I re-hashed membershipAccess.ts from its content myself: `e9c35cfad3ac2b32…` match.
- `git diff --stat 7736940b~1 7736940b` on printOrder.ts, issuePdf.ts, app/print.tsx, api-server, Paywall, membership*, components/launch, lib/layouts: empty. Print and layout code unchanged.
- issue.tsx changed (45 lines). Its 40/40 print block still has the unticked consent, "Order my print · $29.99", deliverPrintOrder (Stripe checkout via lib/printOrder.ts, unchanged), server-checked archive. I did not line-diff that block against Dec 7.

## 4. Onboarding fixes
- `components/launch/*` not in the commit, so the Dec 8 fixes stand. `components/launch/types.ts` coverOf still has `blank: !c.state.coverPhoto && c.state.coverStyle === 'photo'`. MagazineCover and launchAssets (no stage-bg) were verified in `2026-12-08-onboarding-fixes-check.md` and are untouched since.

## 5. Screenshots folder
- `attached_assets/testing_screenshot/2026-12-08-app/`: missing. Only folders up to `2026-12-08/` (onboarding) exist.

## 6. Member screens on Megan's phone (Expo Go)
- Toggle: `components/LimitedPreview.tsx`, under "Become a member" and "Unlock every page, your journal and print.", small grey text "Dev: member preview off". Inside `{__DEV__ ? … : null}`, so it exists only in Expo Go / dev builds, never in TestFlight or the App Store.
- `lib/devMemberPreview.ts`: in memory only, flips view access (`useMemberAccess`), never touches purchases or data. It resets to off when the app reloads.
- Note: the You tab's "Become a member" row and Membership panel still read the real RevenueCat state, so they keep saying not a member. Expected.

## Regressions
- None blocking. No protected, print, layout or onboarding file changed.
- Tests 139 → 136 (unexplained).
- Invented copy on YO4 (above).

## Next Replit round (fidelity fixes only, batch into ONE message when Megan wants it; round 1 of 3 for this feature)
1. YO4 copy and rows exactly as the JPG.
2. Type sizes: Explore "Images./Saved." 30; chips 32 high; Journal "Your wall." 28; wall quotes 19 / 21.5; You name 64; feedback card heading 26 / 29; Home section titles 41, headlines 30 / 33.5, "15 of 40" 59; Editor rows marginTop 10.
3. Home Vision tiles corner radius 6 (R.tile).
4. Remove the extra issue-title label above "Today's question" on Journal.
5. Unzip the 49 JPGs to `attached_assets/app-screens/` (not /tmp) and save the 390x844 captures with the dev member preview on (EXPO_PUBLIC_DEV_MEMBER_PREVIEW=1 or `?memberPreview=1` on web, already built in `lib/devMemberPreview.ts`), so "membership is not mocked" no longer blocks screenshots.
6. Say why tests went from 139 to 136.

## Suggestions
- **Turn on the web `?memberPreview=1` capture for Replit's screenshots** · the dev preview already supports it on web, Replit just did not use it, so we get 44 member screenshots instead of none · tiny, no credits beyond the next round. **Recommended**: without member captures every check stays guesswork from code.
- Live price + renewal date on YO6 from RevenueCat (what · matches her design · small, but it touches membership display, so Megan's OK first).
- CP4 "Deleted" confirmation before onboarding restarts (what · reassures the person the delete worked · small; new screen, Megan's OK).
