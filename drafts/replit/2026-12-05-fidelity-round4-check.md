# Dev Lead check · Fidelity round 4 (Dec 5)

Brief checked: `drafts/replit/2026-12-05-fidelity-round4-sent.md`. Previous check: `drafts/replit/2026-12-05-fidelity-round3-check.md`.
Method: read-only (read_app_file, list_app_files) + ONE ask_question (idle status only, before sending round 5). Design copies in `design/app-v1-screens/` (JR2Write, FC1Pick, ED1Open, ED2Chat, EX5Saved), pixel-measured with PIL at 2x of 390.
Skills: ui-ux-pro-max (readability, touch targets, spacing), expo-native-ui, expo-router, app-store-review (human-craft lens). Map `graphs/app/GRAPH_REPORT.md` (old starter map; not useful for the Replit app). Visual rules `design/VISUAL-QA.md`.

## Did round 4 save?
Yes. Evidence:
- `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md` has a full "## Round 4" section (scope, method, before/after table, long question, checks).
- Telltale in code: `artifacts/issue11/app/write.tsx` hero question `fontSize: 33, lineHeight: 31, letterSpacing: -1.8` (was 40/38/-2.2). Nothing else in the file changed (label, hero height, 20/30 body, buttons, MemberGate all as before).
- Evidence folder `attached_assets/testing_screenshot/2026-12-05-r2/round4/` (heading-measure.html, measure.cjs, measurements.json, before/after/long PNGs).
- ask_question: "Round 4's requested changes are finished and saved ... No Agent work is running or queued."

## Grades (4 done · 0 partly · 0 missing, plus 1 gap found)

| # | Item | Grade | Evidence |
|---|---|---|---|
| A1 | EVIDENCE-NOTES "Round 4" | done | Section present, numbered, method stated (isolated heading render with the bundled InterTight SemiBold, viewport asserted 390x844, no MemberGate bypass). |
| A2 | Heading 33/31, tracking -1.8 | done | `app/write.tsx` line with `fontSize: 33, lineHeight: 31, letterSpacing: -1.8, ...shadowText`; InterTight via `T v="h1"`, white, 24/24/24 inset kept. |
| A3 | "future you do?" 193pt ±6 | done | Round 4 table: 188.05pt (4.95 under, inside ±6). Line pitch 31pt. |
| A4 | Long question max 3 lines | done | Longest bundled question renders 3 lines, 93pt tall, 72pt clear of the close / "Private · Saved" row. No numberOfLines, no clipping. Typecheck PASS, 77 tests PASS. |
| Gap | Line break vs design | real gap → sent in round 5 | Replit flagged it honestly: at 342pt width the short question wraps "What would future you / do?"; JR2Write breaks "What would / future you do?". The design box is narrower (between 193 and ~243pt). Fix: maxWidth 236 on the question, 24pt clearance rule. |

Bug found while reading: `app/(tabs)/explore.tsx` Saved board count prints `{list.length} images`, so one save reads "1 images". Sent as a bug fix.

## What I sent
Round 5, ONE message, `drafts/replit/2026-12-05-fidelity-round5-sent.md`. Idle confirmed first. Ends "Save everything. Don't publish." Replit phase after send: "updating" (landing NOT yet verified).
1. Write heading maxWidth 236 so it breaks like JR2Write (round 4 follow-up).
2. Focus header label "Week {n} · {Weekday}" (FC1 "WEEK 7 · MONDAY"), formatter in lib/ with tests. Megan OK Dec 5.
3. Saved subline "Your saves, sorted into boards by your Editor." + "1 image" singular. Megan OK Dec 5 + bug fix.
4. Editor full-screen ED1 (numbers measured from ED1Open: hero 400, badge 44 at top 214, 40/40 headline at 277, rows 48pt tall / 8 gap from 452, pill input 51pt), ED2-style chat after a send. Consent sheet, crisis, offline fallback, rest message, aiOn/aiConsent checks kept. Megan OK Dec 5.
5. Dev-only member preview: `lib/devMemberPreview.ts` (`__DEV__ && EXPO_PUBLIC_DEV_MEMBER_PREVIEW === '1'`), `useMemberAccess()` used only at view gates; Paywall, membership, membershipAccess, RevenueCat, purchase/Restore, store untouched; test proves the flag is false without `__DEV__` and a production bundle has no sentinel string. Megan OK Dec 5.
6. Evidence pass: 12 member screens via the preview, one MATCH/DRIFT line per screen with app/design pairs.

## Things the next check must verify (security and trust)
- `lib/devMemberPreview.ts` reads `__DEV__` first; the production-bundle sentinel check actually ran (result in EVIDENCE-NOTES Round 5 §5).
- `git diff` note: Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, lib/store.tsx, AIConsentSheet.tsx unchanged.
- You › Membership panel still shows the real status with the preview on.
- Editor: consent sheet still appears before any AI call; offline fallback label kept; no provider name anywhere.

## Release-relevant notes (not fidelity)
- The env var `EXPO_PUBLIC_DEV_MEMBER_PREVIEW` must never be set in the EAS production profile (even though `__DEV__` already blocks it). Add to Megan's pre-submit checklist.
- Editor full-screen rows send fixed sentences through the existing ask path; with AI off they fall back to fixed cards, so App Review sees working rows without AI consent.

## Suggestions
| What | Why | Effort |
|---|---|---|
| **Megan does one 15-minute TestFlight sandbox walk** after round 5 lands | the only real-iPhone look at fonts, safe areas and the new full-screen Editor; closes fidelity without credits | 15 min, no credits |
| Darken `C.inactive` (#8A8A8A, about 3.3:1 on paper) to about #767676 (4.5:1) | placeholders like "Ask your Editor..." and inactive Explore tabs pass contrast (ui-ux-pro-max priority 1) | tiny; colour change to her design, so her OK |
| Editor rows: add `accessibilityRole="button"` + label on each 48pt row and the send button | VoiceOver users hear what each row does; Apple's craft review checks this | tiny; pure accessibility, can go in the next bug-fix batch |

Recommended: the TestFlight sandbox walk, because the remaining risk (the new full-screen Editor on a real notch and keyboard, real fonts) only shows on a phone and it costs no Replit credits.

## Verdict
**Fidelity NOT DONE** (excluding real-iPhone checks). Round 4 is done, but round 5 is in progress and carries 1 open fidelity gap (Write line break) plus the 3 approved design items (Focus label, ED1 Editor, Saved wording). If the next check confirms round 5 landed and the 12-screen evidence shows no layout DRIFT, fidelity is DONE.
