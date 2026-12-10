# Design review: Weekly action, v1.1 "irresistible" screens (Claude Design export, Dec 10, 2026)

Dev Lead, read-only. No Replit message sent (another Dev Lead round is running there). No fixes applied to Megan's file: she approves the numbers first.
Source: `design/app-v1-screens/weekly-action-2026-12-10/ISSUE11_weekly_action.html` (3.3 MB, 11 phones, no console errors, no em dashes, every control at least 44 pt).
Brief: `drafts/claude-design/2026-12-10-irresistible-v1.1-PROMPT.md`.
Skills: ui-ux-pro-max, expo-native-ui, marketing-psychology, app-store-review, graphify (`graphs/app/GRAPH_REPORT.md` has no screen nodes, so the Replit files were read directly). Checked against design/VISUAL-QA.md.
Boards (before with red notes | after): `drafts/replit/2026-12-10-weekly-action-shots/FEEDBACK-BOARD-1.png` to `-4.png`. Single shots: `feedback-NN-before/after.png`. The after mockups are a copy with an added script: `ISSUE11_weekly_action_AFTER-mockups.html` (Megan's file is untouched).

## Verdict

**A strong loop, it feels like ISSUE11 and it's buildable. It needs one round of fixes before Replit.** Two print-rule errors (#4, #5) and three missing states (#1, #2, #13) would ship as bugs. Two calls are Megan's (#3, #6). The rest is fidelity work.

## What's great

- **The loop is right:** see it (cover line) → do it (one button) → page lands → keep → next action. Same order as SMALL-ACTION-GAME-LOGIC.md and playbook items 3 to 7.
- **White-hat:** no flames, points, badges or red. A skipped week is a quiet grey frame, "Showing up · 12 weeks" never resets, and the reminder names the reward ("Your page for this week is waiting."), which is already the `remindPage` copy in `lib/notify.ts`.
- **The contact sheet** is the best new idea: a real photographer's object, nothing like a streak chain. Blanks look normal on film.
- **The action as the cover line** answers Megan's "more obvious" in the most magazine way. It's huge, in her words, with "I did it" in the thumb zone.
- **The page landing** (B) is the peak moment, made from her own content. The variable reward is honest (which layout), with nothing tied to money.
- **Same family as her app:** Inter Tight, #F3F3F1, black pills, uppercase labels, the same 5 tabs, 44 pt controls.

## Brief checklist

| Ask | Result |
|---|---|
| 1 Home action first, button in thumb zone, "Issue 01 · 12 actions · 9 of 40 pages" | done; done/not-yet states missing (#1, #13) |
| 2 "I did it" in 3 frames | done; fake loader (#7), no way out (#2), words rewritten (#3) |
| 3 Next action, 3 suggestions + own, "Set it" | done; no skip or repeat (#10) |
| 4 Surprise every 5 pages | done; wrong spread pages (#4) |
| 5 Contact sheet, "Showing up · N weeks" | done; frames not tappable, pace (#11, #12) |
| 6 40/40 finale | done; flip order (#5), no free path (#6) |
| 7 Widgets + lock-screen reminder | done; fake button (#9), privacy (#8) |

## Improvements (23, ranked; numbers match the boards)

**High**
1. Home only shows the "not done yet" state. With a weekly pace she sees the done state most days. Add: "Done this week", her line, "Next week: [action]", a "See p.10" button and the new page outlined in the strip. Also draw the "no action yet" and "smaller" states (they exist in `index.tsx`). (board 1)
2. The kept-page frame has no way out and no photo choice. Add "Not now" top left (the action stays done, no page, as in the logic doc) and "Change photo" (Camera roll first) next to "Change layout". (board 1)
3. **Megan's call.** The headline rewrites her action in the past tense ("I went to the gym twice this week."). EDITOR-LOGIC says her words are used exactly as written, never rewritten, and doing this with AI would need consent. **Recommended: her exact words plus a "Done · Week 14" kicker.** (board 1)
4. **Print rule.** "Pages 9 and 10 now open side by side" can't happen: with p.1 on the right, 9 and 10 are the two sides of one sheet. Spreads start on even pages (`canSpreadStartOnPage`), so the first one is 10 | 11. Also the next milestone is 15, but the line says "Next at 20". (board 1)
5. **Print rule.** In the finale flip, the odd pages land on the left (shot: p.9 | p.10). It must open like the print: p.1 alone on the right, then 2 | 3 … 38 | 39, then 40 | back cover. (board 2)
6. **Megan's call.** The finale offers only "Order my print" or "Start Issue 02". The logic doc and the never-do list say finishing never needs buying, and the PDF is already built (`lib/issuePdf.ts`). **Recommended: Order my print (first) · Download my issue · Start Issue 02 as a text link.** (board 2)

**Medium**
7. Build-up: the looping loading line under "Making your page." reports work that isn't happening (AI tell: fake loading). Keep a 1 s lift with one success haptic, tap to skip, and a crossfade with Reduce Motion. Copy: "Week 14. Done." (board 2)
8. The lock-screen reminder prints her action ("Go to the gym...") where anyone can read it. Actions can be about body or money. Body: "p.10 is ready when you are." (board 3)
9. Widgets: the check circle on the small paper widget looks like a button, but a tap only opens the app (and should: the reward is in the app). Show "p.10 next". (board 3)
10. Next action: add "Same again" as the first row (the easiest choice), plus a "Not now" skip. Replace "Limit social media scrolling to 1 hour per day." with a one-time action ("Phone in another room for one evening."). (board 3)
11. Contact sheet: frames must open their page. 12 done weeks but only 9 pages means some weeks have no page. Show those as her words on paper. Frame labels are 9 px mono, so use 11 px. (board 3)
12. Pace: the app has daily, every 3 days, weekly and monthly (`lib/pace.ts`). "Showing up · 12 weeks", "next week" and "This week" must follow her pace (`PACE_COPY` exists). (board 3)
13. "Not yet" is gone from Home, so there's no visible way to say "not yet" or change the action. Keep a small outline "Not yet" next to "I did it", and make the line open Focus ("Tap to change it"). (board 2)

**Polish** (annotation only, board 4)
14. "Unlocked" is on the hype-word list (checklist 3.2). Use "is ready". This is Megan's own prompt word, so it's her call.
15. The page thumbs on Home are 40 pt wide. Make them 44 pt.
16. One calendar: Week 14 counted from September 1 is Dec 1, but the cover says Nov 2026 and the lock screen says "Sunday, November 23" (a Monday in 2026).
17. "40 pages. Every one of them, you made happen." reads machine-made. Try "40 pages. All yours." (copy call).
18. VISUAL-QA: a polka-dot fashion shot sits on the gym page, and a pile of money on "One action a week". The real build uses her photo, so don't reuse these as presets.
19. Finale: tap to skip, and Reduce Motion = one crossfade to the cover. The 260 ms flips are fast.
20. IBM Plex Mono in amber adds a 6th font. It's fine as film edge print, but load it for this screen only, or use Inter Tight.
21. Add a "Hide my rhythm" switch in You when the contact sheet ships (EU DFA direction, playbook).
22. Haptics: one success haptic on "I did it" only, none on the landing or "See it".
23. Entry point for "Your weeks": the logic says the Issue tab. Also let a tap on "12 actions" on Home open it.

## Calls Megan must make (recommended first)

1. **#3 Headline:** her exact words + "Done · Week 14" (recommended), or the past-tense rewrite (needs a rule or AI consent, and breaks the Editor rule).
2. **#6 Finale:** Order my print · Download my issue · Start Issue 02 (recommended), or keep print as the only main button.
3. **Home below the fold:** keep 02 Write, 03 Vision and Your issue under the new cover (recommended; the design doesn't show them, and Home today has them), or make Home the cover only.

Under her rule "whichever is the most intuitive to humans": #2 Not now, #10 Same again and #13 Not yet are each the plain escape a person looks for, so I'd treat them as fidelity, not new features.

## Ready for Replit?

**Not yet.** Steps:
1. Megan answers the 3 calls and approves the numbers.
2. The fixes go into a v2 of the HTML (as with the cover review), and Megan checks the boards again.
3. Source check before any brief: Replit has no copy of this HTML in `attached_assets/` today. Attach v2, then send ONE consolidated message (logic is already approved in SMALL-ACTION-GAME-LOGIC.md, pending her OK on the architecture wording).

## Buildability (read in Replit, read-only)

- **Home** (`app/(tabs)/index.tsx`): today the action is section "01 / Focus" below a stock cover (`home-cover-clean.jpg`) and "Who told you your destiny...". The new Home needs her real cover (`lib/editor/cover.ts magazineCover`) as the hero, the action as its line, and the existing states (`done`, `smaller`, `moved`, none) drawn. `markDone` + `actionsDone` + `issue.pages.length` already give "12 actions · 9 of 40 pages". Small to medium.
- **"I did it" reveal** (`app/focus.tsx`): today it shows "You did the thing." then "See my page" opens the maker with the words prefilled. The reveal needs the maker's page made without the editor UI (`planPage` + `addPage({source:'action'})` + `linkActionPage`), a photo source (her saves or a Camera roll pick; `expo-image-picker` and the photo permission are already set), and Undo. Medium.
- **Next action:** `useActionSuggestions` and the picker UI already exist (FC1). Setting next period's action means storing an open action with next period's `periodStart` (the queued-action logic in `pace.ts chooseActionPace` handles one). Small.
- **Milestones:** a seen-flag per issue in the store. Check what "opens" at 5/15/25 in `lib/layouts` before the brief (not checked today).
- **Contact sheet:** computed from `actions` (done + `periodStart` + `pageId`) and `issue.startDate`. Use a FlatList with fixed frame sizes. Medium.
- **Finale:** `MakerSpread`/`PageView` can draw the pages. Use Reanimated for the flips. `lib/issuePdf.ts` gives Download. Medium.
- **Widgets: already built.** `plugins/withIssue11Widgets.js` adds a WidgetKit extension (`Issue11Widgets`, SwiftUI) with 2 widgets in 5 sizes (small, medium, large, lock screen circular and rectangular), an App Group `group.com.issue11.app` shared by the app and the widget, a native bridge `setSnapshot`, and a widget privacy manifest. So v1.1 is a **restyle of the SwiftUI views** to this design (cover thumbnail on paper, "9 of 40", no fake button), plus `widgetSnapshot.ts` gaining the next page number. What it takes: the widget only exists in a real EAS build (not Expo Go, not Replit's preview), the App Group must be on both bundle IDs in the Apple Developer account (EAS sets it on build), and Megan tests it on her phone from a TestFlight or dev build. Check before v1.1: the medium widget still uses a stock photo (`WidgetActionFallback`), and the cover file copied into the App Group should be downscaled (widgets have a tight memory limit).
- **Reminder:** the copy already exists (`PAGE_REMINDER_COPY`). Adding the page number and dropping the action text is a copy change. A cover thumbnail on the notification needs an attachment, which is optional (skip it in v1.1).

## v1.1 vs later

- **v1.1 (one Replit update):** #1 Home cover line + states, the reveal (#2, #3, #7), next action (#10), milestones every 5 (#4), contact sheet (#11, #12), reminder copy (#8), widget restyle (#9).
- **v1.1, last:** the 40/40 finale (#5, #6). Nobody reaches 40 pages for months, so it can follow in the next build without blocking.
- **Later (v1.2):** month in review spread, "Hide my rhythm" switch (#21), notification thumbnail.

## App Store check

- 4.5.4: the reminder stays opt-in, one per period, functional, with no promotion. OK.
- 5.6 / 5.6.1: no manipulation, no fake urgency, no paid streak protection. Any review prompt goes after the finale only through Apple's API (`lib/reviewPrompt.ts` exists).
- 3.1.3(e): print stays Stripe/Apple Pay outside IAP. #6 keeps finishing free.
- Widgets: no special review rule beyond accurate content. The fallback stock photo must not suggest content she didn't make (fine).

## Suggestions

- **Recommend first: #1 + #13 (the Home states).** They're the screen she sees 6 days out of 7, and the cheapest fix with the biggest daily effect. Effort small.
- Track one number from v1.1: the share of "I did it" taps that end in a kept page. If it's low, the reveal has too many steps.
- Megan's TikTok feel: on the contact sheet, a long press on a frame could peek the page (native context menu). Polish, later.

## Update: v2 made (Dec 10, later)
Megan, relayed by OPS: "yes to all" (all 23, with the recommended answers; "whichever is the most intuitive to humans" for anything else). Dev Lead applied all 23 to a copy: `design/app-v1-screens/weekly-action-2026-12-10/ISSUE11_weekly_action_v2.html`. The v1 checksum is unchanged. v2 has no em dashes, no control under 44 pt and no console errors. Print order was tested in Playwright (the flip shows p.2 | p.3; the first spread is p.10 | p.11).
- New phones: Home done / no action yet / smaller / below the cover, Your days, You · Your rhythm.
- Calls made under the intuitive rule: Write and Vision are renumbered 01 and 02 under the cover; a done week with no page shows the words on paper.
- One calendar: the issue starts Sep 1, Week 14 = Nov 30 to Dec 6, and the reminder fires Monday at 9:00.
- Photo swaps for VISUAL-QA: gym page = runway walk; money photo moved to the Money page.

Boards: `drafts/replit/2026-12-10-weekly-action-shots/v2-BOARD-1.png`, `v2-BOARD-2.png`. Replit prompt (not sent): `drafts/replit/2026-12-10-weekly-action-PROMPT.md`.
