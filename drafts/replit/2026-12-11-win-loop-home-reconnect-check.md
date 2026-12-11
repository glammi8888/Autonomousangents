# Win loop Home reconnect + Megan's 3 bugs + no Polaroid: build check (Dev Lead, Dec 11, 2026)

Megan, Dec 11: "ok keep looping (without wasting too many credits please)" · onboarding bugs reported with screenshots · "the 11 has been looking cropped" · "Remember no Polaroid on the "I did it"".
Sent in 3 rounds (max), each batched with the cover margin job: drafts/replit/2026-12-11-cover-margin-and-win-loop-SENT.md (r1), 2026-12-11-round2-cover-margin-11-mark-SENT.md (r2), 2026-12-11-round3-no-polaroid-SENT.md (r3). Replit results: artifacts/issue11/docs/2026-12-11-cover-margin-win-loop.md, 2026-12-11-round2.md, 2026-12-11-round3.md.
Source check: attached_assets/ISSUE11_v1.1_win_loop_1796924237536.html (1.72 MB final, has Share + Featured) and ISSUE11_weekly_action_v2_1796872651108.html present. Skills: vibe-to-pro-ui, addictive-apps, graphify (graphs/app). Code read with read_app_file, not Replit's summary.

## Win loop on Home (on top of Task #40)
| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Open-state kicker "This week's cover line" (pace-aware) | done | lib/weeklyAction.ts paceUnitCopy `coverLineLabel` (daily "Today's cover line", weekly "This week's cover line", monthly "This month's cover line", every3days "Your cover line"); app/(tabs)/index.tsx `state === 'open' ? unit.coverLineLabel` |
| 2 | "N actions · N of 40 pages · N wks", never resets | done | index.tsx imports `showingUpWeeks` from lib/winLoop.ts, `· ${weeksCount} wks`; rhythm toggle kept |
| 3 | I did it -> success haptic -> markDone -> /win | done | index.tsx `onDidIt`: success(), markDone(), pathname '/win' (test asserts no '/action-done' in it) |
| 3a | Decision: /win REPLACES action-done's lift + keep steps | done | win.tsx `openNextAction` -> router.replace('/action-done', { step: 'next', keptPage, milestone }); action-done.tsx `paramStep === 'next' ? 'next' : skipLift === '1' ? 'keep' : 'lift'` |
| 3b | Keep adds the page, Share after Keep, p.40 -> /finale | done | win.tsx handleKeep: addPage({ source: 'action' }) + linkActionPage, success(), milestone haptic 180 ms later, `expectedFilled >= MAX_PAGES` -> /finale, pendingMilestone passed on; `win-share-btn` only when keptPageNumber set |
| 3c | Not now = done, no page | done | win.tsx handleNotNow -> openNextAction(null, null), no addPage, no haptic |
| 3d | #40 kept working: next-action picker, milestone surprise once, finale, "See my page" skipLift | done | action-done.tsx next + surprise steps unchanged, markMilestoneSeen(milestone); index.tsx "See my page" still pushes /action-done skipLift '1' |
| 4 | Haptics only on wins | done | win.tsx has no tap(); success() only on Keep (+ milestone). Home pills haptic={false} |
| 5 | Tests | done | tests/cover-margin-win-loop.test.cjs Part B (4 tests); app 205/205, typecheck 0 + 0 |

Copy change to tell Megan: after Keep the primary button reads "Next" (was "Back to Home"), because the #40 next-action picker comes next.

## Bug A: cover preview overlap ("LOVE & ANNIVERSARY" on "The year it started over")
| Item | Status | Evidence |
|---|---|---|
| Onboarding cover preview | done | components/launch/MagazineCover.tsx: fixed top `146.9 + rest.length * 22` removed, lead + topics + story in one flowing column, lead `numberOfLines={2} adjustsFontSizeToFit`; 1-line lead keeps the old position (test) |
| Same bug on layout covers (app + PDF) | done | round2.md C1b: real overlaps on C02, C04, X42, X47, X49, W05, V02, fixed in defs/*.ts (caption moved down / lines stacked); 7-layout test added. Small visible shift on those 7 covers in the app |
| PDF + safe margin still correct | done | round2 75/75 safe-margin rows pass after the change |

## Bug B: "Pick your icon." alert
| Item | Status | Evidence |
|---|---|---|
| Real iOS setup | done (report) | app.json plugin ./plugins/withIssue11Icons; plugin registers 8 icons, copies assets/icons/icon-<slug>-1024.png, writes the Issue11Icons native module; NATIVE_NAMES match (test checks files on disk + name match). Works only in an EAS/dev build, never in Expo Go or web |
| Unsupported = quiet, choice saved | done | lib/appIconsLogic.ts applyAppIconChoice: web, Expo Go storeClient, missing module, code 'unavailable' return true with no alert |
| Real failure = kinder alert | done | "Your icon couldn't change on this phone. Your choice is saved." (no "Please try again") |
| Test | done | tests/cover-margin-win-loop.test.cjs Part C2 (4 unsupported paths, 0 alerts) |

## Bug C: Editor "11" showed one "1"
| Item | Status | Evidence |
|---|---|---|
| Cause | found | the PNG itself was cut: assets/images/reference/eleven-mark.png 44 x 178 px with the left "1" cropped off |
| Fix | done | new eleven-mark.png 232 x 658 px cut from wordmark-ink.png (both wavy 1s); components/Editor.tsx:50-54 `ELEVEN_MARK_ASPECT = 232 / 658`, `elevenMarkBox(circleSize)`; used at lines 87 (54 pt button), 377 (44 pt), 415 (30 pt). Circle, tap target, halo, glow unchanged |
| Bounds | done | round2.md: 54 pt circle -> mark 9.52 x 27 pt, 13.5 pt top/bottom, 22.2 pt sides; same at the largest Dynamic Type (fixed pt image) |
| Look | owed | I could not view images through the connector. Megan or OPS checks the button on a device or the Replit preview (VISUAL-QA: logo fully visible) |

## No Polaroid on the "I did it" flow (Megan, Dec 10 + Dec 11)
| Where | Status | Evidence |
|---|---|---|
| app/win.tsx | none | full-bleed photo lines 134-140 (`StyleSheet.absoluteFill`, `contentFit="cover"`), no border, rotation or caption strip |
| app/action-done.tsx next + surprise steps, skipLift keep step | no Polaroid frame | Replit file:line read: keep step = flush page preview on a white page rectangle (line 285), next = 56 x 56 square thumbnails (line 396), surprise = page spread (line 446). These are magazine pages, not photo cards |
| components/StoryShareSheet.tsx | none | StoryShareCard full bleed 9:16 (lines 54-60) |
| Polaroid-style LAYOUTS for the action page | was reachable, now blocked | K02 (Polaroid wall), K01-L/R (Scrapbook), W10-L/R (Photo Album) could be cycled to via "Change layout" on the action-done keep step. lib/editor/planner.ts:21 `ACTION_EXCLUDED_LAYOUT_IDS`, filtered at line 95 when source is 'action'; still available in the maker |
| Guard test | done | tests/no-polaroid-win-flow.test.cjs (3 tests): win photo full bleed, no polaroid/K02/K01/W10/rotate in win.tsx, action-done.tsx or any component they import (StoryShareSheet included), planner never returns the excluded ids for action pages |

## Tests and protected files
- app 205/205, typecheck 0 + 0. api-server 24/25: the 1 red test is the print readiness check expecting a Reserved VM (see below), not caused by this work.
- Changed files: index.tsx, win.tsx, action-done.tsx, weeklyAction.ts, MagazineCover.tsx, appIcons.ts, appIconsLogic.ts (new), Editor.tsx, eleven-mark.png, planner.ts, layout defs (7) + engine.ts/pdfDocument.ts for the cover job, tests, docs, plus .agents/memory notes by Replit. Not touched: Paywall, lib/membership.tsx, lib/membershipAccess.ts, pricing, Stripe, api-server/src/print/, .replit, StoryShareSheet.tsx, app.json, lib/winLoop.ts. Onboarding changed only in the 2 approved bug fixes.

## Needs Megan
1. **Print worker on Autoscale (BLOCKER for live print):** the live API is Autoscale, the print worker needs an always-on Reserved VM. Paid orders are saved but Lulu retries, status polling and cleanup pause while the app sleeps. Switch to Reserved VM in Publishing (small monthly cost, her call), then republish.
2. Tasks #45 and #46 (Instagram Stories handoff, Save image recovery) are IMPLEMENTED and waiting for her review/merge in Replit.
3. One look on a device: Home kicker + "N wks", I did it -> You did it! -> Keep -> Next, the onboarding cover preview with a long topic, the 11 button.

## Suggestions
- **Recommended: undo toast copy check on /win Keep** (what: confirm addPage's "Added to your issue · p.N" toast with Undo still shows on /win before Next · why: Undo is the safety net for a wrong photo · effort: one read on device, no code if it shows).

## Addendum: milestone copy made true (launch build, main workspace)
Sent: drafts/replit/2026-12-11-milestone-copy-truth-SENT.md (round 1 of 3). Megan: "and i approve to all yes". Replit: nothing unlocks by page count (planner.ts canSpreadStartOnPage allows spreads from p.2); only p.40 gates download/print. Read in code: lib/weeklyAction.ts milestoneCopy (verified), results artifacts/issue11/docs/2026-12-11-milestone-copy.md. App 206/206, typecheck 0. New guard test in tests/win-loop.test.cjs (no "unlock", "waiting", "new layout", "spread is ready", "editorial layouts").
| Where | Before | After |
|---|---|---|
| Issue tab line | "{n} pages to your next layout · p.{m} {label}" | "{n} pages to p.{m} · {label}" |
| Labels 5/10/15/20/25/30/35 | first spread / editorial layouts / photo story layouts / your cover story / feature layouts / double-page spreads / final chapter layouts | five pages in / ten pages in / fifteen pages in / halfway to print / the second half / ten pages to go / the final five (40 "ready to print" unchanged) |
| p.5 hint | "Next at 10: your first 2-page spread. At 15: a new layout." | "Next at 10. At 20: halfway to print." |
| p.10 title | "Your first 2-page spread is ready." | "Ten pages of your story." |
| p.10 body | "...like a real magazine. Your next page can run across both." | "...like a real magazine. p.11 comes next." |
| p.10 hint | "Next at 15: a new layout. At 20: your cover story." | "Next at 15. At 20: halfway to print." |
| p.15 body | "Your Editor has fresh editorial spreads waiting for your next few pages." | "Fifteen pages of your own story, in your own words." |
The p.5 vs p.10 "first spread" clash is gone: neither line claims a first spread now (both were untrue).
