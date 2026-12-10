# Replit prompt: Weekly action v1.1, the "irresistible" loop (DRAFT, not sent)

Dec 10, 2026 · Dev Lead. NOT SENT: another Dev Lead round is running in Replit. Send only when that task has finished (check timeUpdated first), and only after Megan has uploaded the v2 HTML to Replit.
Approved by Megan (Dec 10, word for word): "Yes let's make the app addictive and irresistible", "ok let's do all of it", then "yes to all" (all 23 review fixes, recommended answers, "whichever is the most intuitive to humans" for any other call).
Logic: design/SMALL-ACTION-GAME-LOGIC.md, drafts/research/2026-12-10-irresistible-app-playbook.md (top 7), design/EDITOR-LOGIC.md. Review: drafts/replit/2026-12-10-weekly-action-design-review.md. Board: drafts/replit/2026-12-10-weekly-action-shots/v2-BOARD-1.png and -2.png.

**Source check (Megan, Dec 9):** every screen in scope is in ONE design source file, `design/app-v1-screens/weekly-action-2026-12-10/ISSUE11_weekly_action_v2.html` (17 phones: Home ×5 states, build-up, page lands, keep, next action, 10 pages, your weeks, your days, your rhythm, finale ×2, widgets, lock screen). **Today it is NOT in Replit's attached_assets/.** Megan uploads it first; then check that `attached_assets/` lists it before sending.

Round 1 of max 3. Log it in .pipeline/lessons.md when sent, and save the sent copy as `drafts/replit/<date>-weekly-action-SENT.md`.

---

## Paste into Replit

Build the weekly action loop for v1.1 from my design file `attached_assets/ISSUE11_weekly_action_v2.html`. Open it in a browser: each phone is one screen, and the caption under each phone is the spec. Match it 1:1 (layout, sizes, copy, colours). Don't redraw anything from memory, and don't rebuild the HTML in React. Use my existing components and code.

**Rules for the whole loop (never break these)**
- One action per period, chosen by me. No task lists, scores, points, badges, flames or leaderboards.
- No count ever goes down or resets. "Showing up · N weeks" = the number of periods with a done action, ever.
- A skipped period is a neutral blank frame: no red, no X, no "missed", no guilt copy anywhere.
- Nothing is added to my issue without my tap: the new page needs one tap on "Keep this page", and Undo works after it. Never auto-add.
- Copy: "you" (never she/her), "action" (never "move"), no em dashes, no outcome promises, no "unlocked". Every button is at least 44 pt.
- Reduce Motion: every animation becomes a crossfade. Haptics: one `success()` on "I did it" only.
- Everything stays on the phone. No new network calls, no AI in this loop, no new push types.
- Don't touch: Paywall, membership/MemberGate, RevenueCat, onboarding, auth, Delete all my data (except clearing the new flags below), or `api-server/src/print/`. If print code needs a change, write me a proposal and wait.

**1. Home, action first** (`app/(tabs)/index.tsx`, phones "Home · this week / done / no action yet / smaller / below the cover")
- Replace the stock cover block (`ART.cover` + "Who told you…") with my real cover (`lib/editor/cover.ts`) as the hero. My current action is its cover line.
- Draw all 4 states from the existing `current.status` logic: open (I did it + small "Not yet"), done ("Done this week", next action, "See p.N"), none ("Pick this week's action"), smaller ("I did it" only, because Not yet is used once).
- Under the cover: "Issue 01 · N actions · N of 40 pages" (existing `actionsDone` + `issue.pages.length`), which opens Your weeks; last 3 page thumbs (44 pt wide) + the dashed next page.
- Tapping the cover line opens Focus. Keep "02 Write", "03 Vision" and "Your issue" below, renumbered 01 Write and 02 Vision as in the file. The 01 Focus section goes away because the cover now holds it.
- All labels follow my pace (`PACE_COPY` in `lib/pace.ts`): today / these 3 days / this week / this month.

**2. The "I did it" moment** (`app/focus.tsx`, phones "Build-up", "Your page lands", "Keep it")
- Replaces the current "You did the thing." screen. The build-up is a 1 s cover lift with no loader, and tapping it skips.
- The page lands already laid out: the headline is my action **exactly as I wrote it** (never rewritten), with the kicker "Done · Week N". Use the planner (`planPage`) and `PageView`. The photo is my latest saved image for that topic, or a type-only layout if I have none.
- Buttons: "Keep this page" → `addPage({ source: 'action' })` + `linkActionPage`, then the existing toast with Undo. "Change photo" (Camera roll first, then my saves). "Change layout" (existing shortlist). "Not now" keeps the action done and adds no page.
- If my issue already has 40 pages, show "Start Issue 02" instead of Keep.

**3. Next action** (phone "Next week")
- Shown right after Keep. Rows: "Same again" (this action), then the 3 ideas from `useActionSuggestions`, then "Or write my own". "Set it" stores an open action for the NEXT period (`periodStart` = next period, the queued-action path in `pace.ts`). "Not now" goes Home and changes nothing.

**4. Every 5 pages** (phone "10 pages")
- Full screen, once per milestone per issue (a seen flag in the store), right after the page that reaches 5, 10, 15… Never on launch, never as a push.
- Print rule: page 1 is a right-hand page, so spreads start on even pages only (`canSpreadStartOnPage`, 2 to 38). The first spread is p.10 | p.11. Say what really opens at each milestone. Before you write the copy, check `lib/layouts` and tell me what exists for 5, 15, 25, 30 and 35.

**5. Your weeks** (new route, phones "Your weeks", "Your days")
- Computed from `actions` (status done + `periodStart` + `pageId`) and `issue.startDate`. Done with a page = that page's photo. Done without a page = my action words on paper. Skipped = a neutral blank. Current = dashed. Future = dark. Tap a frame → that page in the Reader.
- The unit follows my pace (days, 3-day periods, weeks, months). Use a FlatList with fixed frame sizes. It opens from Home's count line and from the Issue tab.
- In You, add "Show my rhythm" (phone "You · Your rhythm"), on by default. Off hides the Showing up line and the sheet. Nothing is deleted.

**6. The 40/40 finale** (phones "Flip-through", "Issue 01 is complete.")
- When page 40 is kept: the issue flips in print order (inside cover | p.1, then 2 | 3 … 38 | 39, then 40 | back cover), then the cover. Tap to skip.
- Buttons: "Order my print" (the existing print flow, unchanged) · "Download my issue" (existing `lib/issuePdf.ts`, free) · "Start Issue 02" (text link).

**7. Widgets and reminder** (phones "Home Screen widgets", "Lock screen reminder")
- Restyle only the existing widget extension (`plugins/withIssue11Widgets.js`): no new targets, App Group or entitlements. Small paper and medium widgets as in the file. The medium widget uses my cover (`widget-cover.jpg`) instead of `WidgetActionFallback`. Replace the check circle with "p.N next" (add `nextPage` to `widgetSnapshot.ts`). Keep the existing deep links. Downscale the cover written to the App Group (max 600 px).
- Reminder (`lib/notify.ts`): the page reminder body becomes "p.N is ready when you are." Never put my action text in a notification. Still opt-in, one per period, quiet hours as today.

**Data**
- New stored fields: the milestone seen flags per issue and `showRhythm`. "Delete all my data" must clear both. No migration of existing actions or pages.

**Before you say done**
- Run the typecheck and all tests. Add tests for: the Showing up count (never decreases; skipped periods), the frame states, the next-period action, the milestone firing once, and "Not now" adding no page.
- Reply with a list of the files you changed and anything you couldn't match from the HTML. The widget and notification changes only show in a real iOS build, so tell me what to check there.

Save everything. Don't publish.
