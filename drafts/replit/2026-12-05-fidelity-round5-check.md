# Dev Lead check · Fidelity round 5 (Dec 5)

Brief checked: `drafts/replit/2026-12-05-fidelity-round5-sent.md`. Previous check: `drafts/replit/2026-12-05-fidelity-round4-check.md`.
Megan, word for word: "dev agent should keep looping and match design 1 to 1".
Method: read-only (read_app_file, list_app_files) + ONE ask_question (idle only) + ONE update (round 6). Design copies in `design/app-v1-screens/` measured with PIL at 2x of 390.
Skills: ui-ux-pro-max (touch targets, contrast, spacing), expo-native-ui, expo-router, app-store-review (human-craft lens). Map `graphs/app/GRAPH_REPORT.md` (old starter map, not the Replit app). Visual rules `design/VISUAL-QA.md` (Replit's screenshots are over the connector's ~100 KB limit, so grading is from code + Replit's numbers + our designs).

## Did round 5 save?
Yes. `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md` has "## Round 5" (items 1 to 6 + checks), `round5/` holds 12 `compare-NN` pairs, `capture-report.md`, `production-strip.json`, `protected-before.sha256`. Telltales in code: `lib/devMemberPreview.ts`, `lib/issueWeek.ts`, `issueWeekLabel` in `app/focus.tsx`, "Hi" headline in `components/Editor.tsx`. ask_question: "Round 5's requested changes and evidence are finished and saved; no Agent work is running or queued."

## Grades (8 done · 1 partly · 0 missing)

| # | Item | Grade | Evidence |
|---|---|---|---|
| 1 | EVIDENCE-NOTES "Round 5" | done | Section present, numbered 1 to 6, typecheck PASS, 85 tests PASS (77 + 4 week + 4 preview). |
| 2 | `lib/devMemberPreview.ts` behind `__DEV__` + production test ran | done (1 bug sent) | Flag is `false` unless `__DEV__`; `useMemberAccess()` = `membership.member \|\| DEV_MEMBER_PREVIEW`, no writes. `round5/production-strip.json`: ios, development false, minified, 5,384,183-byte bundle, `sentinelAbsent: true`, env flag set only in the export child process. Bug: the query read `new URLSearchParams(window.location.search)` is not limited to web; on a native dev build `window.location` may be undefined and throw at import. Dev only (never in release), sent as round 6 item 2. |
| 3 | Protected files unchanged | done | Replit SHA-256 check vs `round5/protected-before.sha256` PASS for Paywall, membership, membershipAccess, store, maker, AIConsentSheet. I independently re-hashed `lib/membershipAccess.ts` as read today: `e9c35cfa...` matches. `AIConsentSheet.tsx` read: wording intact ("Your Editor uses an AI provider..."). |
| 4 | Write heading "What would / future you do?" | done | `app/write.tsx` question Text `maxWidth: 236, fontSize: 33, lineHeight: 31, letterSpacing: -1.8`. Measured lines 164.67 / 188.05pt; longest question 4 lines, 41pt clear (rule was 24). |
| 5 | "Week {n} · {Weekday}" in `app/focus.tsx` | done | Hero right label `{issueWeekLabel(issue.startDate)}`; `lib/issueWeek.ts` counts local calendar days via `Date.UTC(y,m,d)` (DST-safe), week = floor(days/7)+1; "Actions done · {n}" kept in the Done body. 4 tests incl. DST + year boundary. |
| 6 | One save shows "1 image" | done | `app/(tabs)/explore.tsx`: `{list.length} {list.length === 1 ? 'image' : 'images'}` and the same in the accessibilityLabel; subline exactly "Your saves, sorted into boards by your Editor." |
| 7 | Editor full screen = ED1, consent first, no provider shown | partly | Geometry matches my numbers (hero 400, X + "THE EDITOR" centre ~71, 44pt badge at 214, 40/40 headline at 277 "Hi {name}." / "Hi.", rows 48pt from 452 with 8 gaps, text left 40, arrow right 24, pill 17 to 373 x 51, "Ask your Editor..." / "Reply..."). Consent: `ask()` returns `fixed` if `aiOn` is off and opens `AIConsentSheet` when `aiConsent === null` before any `mutateAsync`; `askAfterConsent` re-checks; crisis scan before any call; offline label and rest message kept; mic line removed. No provider name in any user-visible string. DRIFT vs ED1Open: hero photo is `HERO.write` (lilies still life) but ED1 uses the Issue hero photo; grey line glyphs at ~416 vs design 427; ED2 user box has radius 18 (design square) and no header divider (design 1pt line at y96). All sent in round 6 item 1. |
| 8 | 12 member-screen MATCH/DRIFT lines | done (as evidence) | All 12 lines present with app/design pairs. My triage below. |

### Triage of the 12 DRIFT lines

| Screen | Real DRIFT? | Action |
|---|---|---|
| Home 01 | Unquantified ("slightly lower") | Round 6 item 9: measure, fix anything over 6pt |
| Issue 09 | Partly (cover crop is fixture data; header/title placement unquantified) | Round 6 item 9 |
| Reader 10 | Yes (kicker at top "ACTION · P.N" vs design "YOUR BODY · P.15" above the title) | Held: page rendering is the magazine maker, on hold |
| Explore Images 02 | No: default chip = onboarding topic, approved 7 topics, no Sessions | None |
| Saved 06 | Yes: empty grey cells on boards with 1 or 2 saves | Round 6 item 7 |
| Close-up 03 | Yes: no "See all", outline heart in "Saved", no tab bar | Round 6 item 6 |
| Journal wall 13 | Unverified (different question text) | Round 6 item 10: re-measure with the same question |
| Write 14 | Yes: footer sits ~32pt low (app buttons end ~796 vs 764) | Round 6 item 3 |
| Focus pick 07 | Yes: CTA full width (design 274 wide beside the 11); hero photo differs | Item 4 sent; photo: no matching bundled asset confirmed, see Suggestions |
| Focus Not yet 08 | Yes: title break, buttons lower | Round 6 item 5 |
| You 16 | Small: header "15 OF 40 PAGES" vs "15 OF 40"; "Your pace" row is approved | Round 6 item 8 |
| Editor ED1 | Yes (photo, line, ED2 box) | Round 6 item 1 |

## What I sent
Round 6, ONE message, `drafts/replit/2026-12-05-fidelity-round6-sent.md` (~5,100 characters). Idle confirmed first. Ends "Save everything. Don't publish." Phase after send: "updating" (landing NOT yet verified). Items: Editor photo/line/ED2 box · dev-preview web-only query guard (bug) · Write footer numbers · Focus CTA width · Not yet title break + button heights · Close-up See all / filled heart / tab bar · Saved no grey cells · You header "15 OF 40" · Home/Issue measure-and-fix over 6pt · Round 6 evidence + Journal same-question re-measure. Protected files, paywall, RevenueCat, auth, user data: explicitly excluded. No item has failed twice.

## Release-relevant notes (not fidelity)
- `EXPO_PUBLIC_DEV_MEMBER_PREVIEW` must never be set in the EAS production profile (already on Megan's pre-submit list from round 4; `__DEV__` blocks it anyway, and the strip check proves it).
- Full-screen Editor: native keyboard inside a `Modal`, nested consent sheet over a full-screen modal, and the safe-area close position are iPhone-only checks.

## Suggestions
| What | Why | Effort |
|---|---|---|
| **Re-route two Editor rows to real screens**: "Name my issue" opens the Issue tab's existing "Name your issue" sheet (IS8Name); "Turn my journal into affirmations" asks with the journal context (screen "journal") instead of the current screen | Today both rows send a sentence through the ask path of whatever screen you are on; on Home with AI off, "Name my issue" returns three action ideas ("Wear the red lipstick..."), which reads broken to a reviewer and to you | small; flow change, needs Megan's OK |
| Megan's 15-minute TestFlight sandbox walk after round 6 lands | The rest of the risk (Editor modal + keyboard, nested consent sheet, safe areas, real fonts) only shows on a phone; costs no credits | 15 min |
| Decide the floating 11 on Write (JR2) and Close-up (EX2) | Her designs show no 11 on those two screens; the app keeps it everywhere. Removing it on Write keeps the writing page calm | tiny; her design call |
| Focus hero photo: Megan drops the FC1 photo (blonde, pink light) into Replit | No bundled asset matches; the app uses the glitter close-up | 2 min for Megan, then one line in the next round |

Recommended: re-route the two Editor rows, because it is the only place a reviewer can tap a promised action and get an unrelated answer (human-craft and 2.1 completeness), and it reuses screens that already exist.

## Verdict
**Fidelity NOT DONE** (excluding real-iPhone checks). Round 5 is done (8 done, 1 partly), but the 12-screen pass exposed real layout DRIFT on 7 screens; all are in round 6 except Reader (held with the magazine maker) and the Focus photo (needs Megan's file). If the next check confirms round 6 landed and its MATCH/DRIFT lines show no layout DRIFT over 6pt, fidelity is DONE apart from those two held items.

## Next check should look at
1. Landing first: EVIDENCE-NOTES "## Round 6"; `components/Editor.tsx` `marginTop: 22` and `HERO.issue`; `lib/devMemberPreview.ts` `EXPO_OS === 'web'`; `app/write.tsx` `insets.bottom + 46` (or `ins.bottom`); `app/closeup.tsx` `AppTabBar`.
2. Item 9 table (Home/Issue app y vs design y) and the Journal same-question measurement.
3. Strip check re-run PASS and protected SHA-256 PASS.
