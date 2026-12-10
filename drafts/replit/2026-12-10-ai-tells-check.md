# AI-tells polish round: check (Dev Lead, Dec 10, 2026)

Brief: drafts/replit/2026-12-10-ai-tells-SENT.md. Read the code in Replit (ui.tsx, pageBatch.ts in full; narrow greps for Editor.tsx, maker.tsx, Feather use and the protected files).

Replit says the round is finished, nothing published:
- typecheck 0 errors;
- tests 147/147;
- 14 files changed;
- screenshots in testing_screenshot/2026-12-10-polish/ (issue-tab, sheet-open, maker-step1, maker-step3).

**Gap:** Replit put the item table (0, A1…C12) and the "for Megan" copy list only in its chat reply, not in a file, so they can't be read from here. Next round: ask it to write both to `artifacts/issue11/docs/2026-12-10-polish-audit.md`.

Result for Part 0 + A: **6 done · 2 partly · 0 missing**

| Item | Status | Evidence |
|---|---|---|
| 0 Store guard for spreads | done | lib/editor/pageBatch.ts: `startPage % 2 !== 0 \|\| startPage < 2 \|\| startPage > 38` returns null. Test updated (tests/maker-planner.test.cjs) |
| A1 VoiceOver | done (core) | ui.tsx: Pill gets `accessibilityRole="button"`, label and disabled state. IconBtn gets a **required** `label`. LinkRow, Toast Undo and the sheet scrim are labelled. Editor.tsx Pulse11 is labelled "Open your Editor". maker.tsx tabs use `accessibilityRole="tab"`. Photo-tile labels were not grepped one by one |
| A2 iOS sheet | done, with a risk | ui.tsx Sheet: `animationType="slide"`, PanResponder swipe-down (closes past 72 pt or on a fast flick), scrim tap and Cancel still work. Risk: sheets with a scroll view inside (title sheet, Edit sheet) may close when you scroll back up. Megan to test on her iPhone |
| A3 SF Symbols | **partly** | ui.tsx `AppIcon` maps about 35 Feather names to SF Symbols on iOS, with Feather as fallback. Still raw Feather in AppTabBar (tab bar icons, the most visible), IssueHero, YouPanels, LimitedPreview, ErrorFallback |
| A4 No fake wait | done | No `setTimeout` left in maker.tsx (grep) |
| A5 Pulse11 motion | done | Editor.tsx: `isReduceMotionEnabled` + `reduceMotionChanged` listener, and `iterations: 3` |
| A6 Virtualized photo grid | done | maker.tsx FlatList with `getItemLayout` (3 columns) |
| A7 Copy consistency | **partly** | "Color" / "Page color" done. No `..."` left in maker.tsx. Other files were not grepped for "..." or "colour" |
| Don't-touch list | done | `git diff --stat` on print, Paywall, membership and launch: empty. The Editor privacy line is unchanged (Editor.tsx:328) |
| Part B audit (38 items) | not verifiable | Replit's table was not saved to a file (see Gap above) |

## Next round (round 2 of 3 for this feature; send only with OPS's go)
1. Write the item table and the "for Megan" copy list to `artifacts/issue11/docs/2026-12-10-polish-audit.md`.
2. Use `AppIcon` in AppTabBar, IssueHero, YouPanels, LimitedPreview and ErrorFallback.
3. Sheet: start the swipe-to-close only when the inner scroll view is at the top, or only from the grabber area.
4. Grep the whole app for "..." and "colour" in user-facing strings.

## Suggestions
- **Recommended:** fix the sheet swipe conflict (item 3) before TestFlight. A sheet that closes while you scroll and loses a half-typed title is the worst-feeling bug in this round. Effort S.
