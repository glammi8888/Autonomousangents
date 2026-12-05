# Dev Lead check · Fidelity round 2 (Dec 5)

Brief checked: `drafts/replit/2026-12-05-fidelity-round2-sent.md`.
Method: read-only (list_app_files, read_app_file) + ONE ask_question (status only). Design files compared: `design/app-v1-screens/` EX1Images, EX5Saved, JR1Wall, FC1Pick, YO1You, ED1Open (our copies of Megan's designs; Replit's 01-16.jpg are too large for the connector to open).
Skills: expo-native-ui, expo-router, app-store-review (human-craft lens), graphify map `graphs/app/GRAPH_REPORT.md` (old starter map, not useful for the Replit app). Visual QA: `design/VISUAL-QA.md`.

## Did it save?
- Yes. Telltales: new `artifacts/issue11/lib/stageRhythm.ts`; `BleedScreen` in `components/launch/shells.tsx` uses it; new folder `attached_assets/testing_screenshot/2026-12-05-r2/` (EVIDENCE-NOTES.md, 49 comparisons, app-raw/, ref-html/, part2-gates/); `assets/launch/stage-bg.webp` replaced the PNG.
- ask_question: "No Agent work is running or queued; fidelity round 2 is finished and saved, with member-only iPhone visual checks still pending."
- Screenshots: the connector refuses image files over ~100 KB, so I could not open Replit's PNG/JPGs myself. Graded from EVIDENCE-NOTES measurements + code + our local design files. Open `attached_assets/testing_screenshot/2026-12-05-r2/` on replit.com to eyeball them.

## Grades (8 done · 6 partly · 3 missing)

| # | Item | Grade | Evidence |
|---|---|---|---|
| 1.1 | Flexible spacers on tall iPhones | done | `lib/stageRhythm.ts` equal spacers, lower gap clamped to the measured HTML gap per stage (`STAGE_REF_GAP`), 0 at 844; `shells.tsx` BleedScreen measures viewport + group. Raster: A03 gap 119 px and A36 109 px at BOTH 390 and 430 (HTML also 119/109); A39 55 px both. |
| 1.1b | Captures at 390x844 + 430x932 | done | `r2/app-raw/A03-app-430x932.jpg`, `A36-app-430x932.jpg`, `A39-app-430x932.jpg` + 390 versions |
| 1.2 | One line per onboarding screen | done | EVIDENCE-NOTES "Per-ID lines" A04-A38, B04-B15. Real drifts fixed and re-captured: A07/B07 headline, A14-A18 photo bands, A23 arrows, A34/B13 label wrap, A35/B14 band 440, A03 barcode. A29 = iOS picker (not web-capturable). Remaining = fixture state/data only. |
| 1.2b | A36 re-capture after Not now fix | partly | Recaptured; heading 376 (app) vs 352 (r1 HTML figure) measured on different elements, so unresolved. Round 3 item 7. |
| 1.3 | Image sizes before/after | missing | Only `stage-bg.png` -> `stage-bg.webp`. No size table. Round 3 item 1 (attempt 2). |
| 1.4 | installId reset on "Delete all my data" | done | `artifacts/issue11/lib/store.tsx` deleteAllData: `settings: { ...initial.settings, installId: newInstallId() }`; load path creates one when missing. `lib/editorLimits.ts` newInstallId (Math.random, fine for anonymous rate-limit bookkeeping). |
| 1.5 | EXPO_PUBLIC_DOMAIN yes/no | missing | Not written anywhere I can read. Round 3 item 2 (attempt 2). |
| 2.0 | Screen = file mapping | partly | Code comments cite refs (explore 02/06, focus 07, journal 13, Editor 15, You 16); no written mapping. Round 3 item 3. |
| 2.1 | Explore | partly | `app/(tabs)/explore.tsx`: Images./Saved. only (sessions gone), 10pt gutter, 24 margins, search pill, numbered chips, dashed upload tile, board triptych ratio 1.14, labels: match EX1/EX5. Gap: saved heart is a red (#B42318) outline; design = filled black heart. Not screenshotted (member-gated). |
| 2.2 | Journal | partly | `app/(tabs)/journal.tsx`: hero 580pt (= design), date label, Today's question, white pill, two-column alternating cards: match JR1. Gap: card date is uppercase "FRIDAY, DEC 4"; design "Today" / "Mon" in sentence case. Not screenshotted. |
| 2.3 | Focus | done (code) | `app/focus.tsx`: hero 300, 60pt thumbs, 24pt radios, Write my own row, black CTA: match FC1. Header right label differs (see Needs Megan's OK). Not screenshotted. |
| 2.4 | You + panels | partly | `app/(tabs)/you.tsx`: hero 470, row 53pt, black "Tell us what you need." card, right values: match YO1. Gaps: Editor & AI icon "circle" (design sparkle), App icon row has no right value ("Black"), My Issues lacks the subline "Reread every issue you've printed". Membership, Help, Feedback, Delete panels captured (`r2/part2-gates/`); gated panels not. |
| 2.5 | Editor sheets | done (code) | `components/Editor.tsx` Pulse11: 2pt halo ring (haloA/B) around 54pt white circle, card panel 18 padding, pill input bar with ink send button. Consent wording untouched. Matches Replit's 15.jpg card template; differs from our ED1Open full-screen design (see Needs Megan's OK). |
| 2.6 | Consistency pass | partly | `constants/colors.ts` R scale (tile 6, thumb 4, card 14, sheet 22, pill 54) + X tokens. `C.inactive` #8A8A8A on paper is ~3.3:1: fine for 34pt segment titles and placeholders, not for small text. No written pass result. |
| P2 shots | Part 2 screenshots vs reference | missing | EVIDENCE-NOTES P01-P12: blocked by the paywall gate (correct: no membership bypass). Round 3 item 8 asks for a code-vs-reference line per screen. |
| Tests | typecheck + tests | done | EVIDENCE-NOTES: root + mobile typecheck passed, 71 app/security tests passed. |
| Safety | membership, maker, delete, API untouched | done | EVIDENCE-NOTES final section; store.tsx delete logic matches round 1. |

## Release-relevant notes
- Delete all my data now also rotates the installId (Editor cap resets with the data). OK for the release check.
- No AI brand strings, prices or paywall wording changed in this round.

## Needs Megan's OK (not sent)
1. Focus header right label: design "WEEK 7 · MONDAY", app "Actions done · N" (pace-aware; "Week 7" makes no sense on a Daily pace).
2. Editor: our ED1Open design is a full-screen "Hi Megan. What do you need?" with 4 shortcuts; the app ships the approved tap = one card / hold = chat sheet. Flow change.
3. Saved boards line: design "sorted into boards by your Editor", app "by topic" (more honest: no AI sorts them). Keep app wording unless she says otherwise.

## Decision
Replit idle (ask_question), real gaps (1.3, 1.5, 2.0, Explore heart, Journal date, 3 You rows, A36 measure, Part 2 code pass) → ONE batched round 3: `drafts/replit/2026-12-05-fidelity-round3-sent.md`. Items 1.3 and 1.5 are attempt 2; if they fail again, report instead of resending.

## Suggestions
| What | Why | Effort |
|---|---|---|
| **Dev-only member preview** (`__DEV__` flag, stripped from release builds) so Replit can screenshot member screens in the browser | 12 Part 2 screens can't be visually verified today; every round ends "member checks pending" | Small; touches entitlement gating, so Megan's OK first |
| Darken `C.inactive` to ~#767676 (4.5:1 on paper) | small grey text and placeholders stay readable in sunlight; App Review human-craft and accessibility | Tiny |
| Ionicons filled heart + haptic on save | the save feels "done" at a glance, closer to the design | Tiny (in round 3) |
| Megan does one TestFlight sandbox walk of Explore/Journal/Focus/You | only real-iPhone check of member screens without any code change | 15 min of her time |

Recommended: the dev-only member preview. It is the only way to close the Part 2 visual loop in Replit without spending Megan's time, and it never ships to users. Needs her OK because it sits next to the paywall gate.
