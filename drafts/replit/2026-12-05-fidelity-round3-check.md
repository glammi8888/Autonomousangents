# Dev Lead check · Fidelity round 3 (Dec 5)

Brief checked: `drafts/replit/2026-12-05-fidelity-round3-sent.md`. Previous check: `drafts/replit/2026-12-05-fidelity-round2-check.md`.
Method: read-only (read_app_file, list_app_files, search_apps) + ONE ask_question (idle status only, before sending round 4). Design copies: `design/app-v1-screens/` JR2Write, CP5Consent, FC1Pick (pixel-measured with PIL at 2x).
Skills: expo-native-ui, expo-router, app-store-review (human-craft lens). Map `graphs/app/GRAPH_REPORT.md` (old starter map, not useful for the Replit app). Visual rules `design/VISUAL-QA.md`.

## Did round 3 save?
Yes. Evidence:
- `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md` has a full "## Round 3" section (items 1 to 8 + checks).
- New `artifacts/issue11/lib/journalDate.ts` (`footDate`), imported by `app/(tabs)/journal.tsx`.
- New folder `attached_assets/testing_screenshot/2026-12-05-r2/round3/` (app/, ref/, A36 comparison + diff, You comparison).
- Note: search_apps timeUpdated still reads 02:58Z, earlier than the round 3 send. timeUpdated is not a reliable "saved" signal; the files are.

## Grades (11 done · 0 partly · 0 missing)

| # | Item | Grade | Evidence |
|---|---|---|---|
| 1 | Image size table (attempt 2) | done | EVIDENCE-NOTES Round 3 §1: 122 images audited, "none over limit"; three largest listed (1232x928 at 354, 341 KB; 928x1232 at 335 KB). |
| 2 | EXPO_PUBLIC_DOMAIN yes/no (attempt 2) | done | Round 3 §2: "yes". No value printed. |
| 3 | Screen = reference mapping | done | Round 3 §3: every screen and You panel mapped or "no reference". |
| 4 | Explore saved heart filled ink | done | `app/(tabs)/explore.tsx` Heart: react-native-svg Feather path, `fill={on ? C.ink : 'none'}`, ink stroke, 30pt white circle. |
| 5 | Journal card dates "Today"/"Mon" sentence case | done | `journal.tsx` uses `footDate(j.date)` with `v="small"` (no uppercase), 13pt regular, `C.grey` / `C.whiteDim` on ink; `lib/journalDate.ts` Today / short weekday 1-6 days / "Nov 20", DST-safe. "In issue" kept. 6 new tests. |
| 6a | Editor & AI icon = Feather loader | done | `app/(tabs)/you.tsx` ROWS `ai` icon `'loader'`. |
| 6b | App icon right value | done | `rights.icon` = current icon name (Paper maps to Wordmark). |
| 6c | My Issues subline, no count | done | `row(..., sub)` "Reread every issue you've printed"; `rights` has no `issues` key. |
| 7 | A36 same-element measure | done | Round 3 §7: HTML heading and app H1 both top 376pt, 24 left, 342 wide, 44/41.36. 0pt difference. The old 352 was a different wrapper. |
| 8 | Member-only code-vs-reference lines | done | Round 3 §8: one line per screen. It flagged Write type drift itself (see round 4). |
| Checks | typecheck + tests | done | Round 3 Checks: typecheck PASS, 77 tests PASS (incl. date cases), protected files unchanged. |

Untouched as instructed: Delete all my data panel wording and logic, membership/Restore/Manage, paywall, MemberGate, maker (read in `you.tsx` and Replit's protected-file diff note).

## My own measurements (to decide round 4)
- **Write question heading (JR2Write vs `app/write.tsx`)**: design ascender 24.5pt, line pitch 31pt, line widths 163 / 193pt → about 33/31. App 40/38. About 22% too big and 7pt looser per line. Real fidelity gap, visible on a core screen, and a long question risks a third line crowding the close row. → sent.
- Write body: design line pitch 29pt, about 20pt type. App 20/30. Match.
- AI consent headline (CP5 vs `components/AIConsentSheet.tsx` 33/36): visually matches. Keep.
- Focus numerals (FC1 "01" about 24pt vs app 26pt): nit, not sent.
- Explore Heart has an unused `baked` prop: dead code, harmless, not sent.

## What I sent
Round 4, ONE message, one fix + evidence: `drafts/replit/2026-12-05-fidelity-round4-sent.md` (Write heading 33/31, tracking -1.8, verify "future you do?" = 193pt ±6, long question max 3 lines). Idle confirmed first by ask_question ("Fidelity round 3 is finished and saved; no Agent work is running or queued."). Ends "Save everything. Don't publish."
Status at time of writing: Replit phase "updating". Landing NOT yet verified; the next check must confirm it (EVIDENCE-NOTES "Round 4" + `app/write.tsx` heading style).

## Needs Megan's OK (unchanged, not sent)
1. Focus header label: design "WEEK 7 · MONDAY", app "Actions done · N".
2. ED1 full-screen Editor vs the shipped tap card / hold chat.
3. Saved boards line: design "by your Editor", app "by topic".
4. Dev-only member preview (sits next to the paywall gate).

## Release-relevant notes (for the release check, not fidelity)
- You › Delete panel: "Your subscription is managed by Apple" has no full stop; harmless.
- Printed copies opens `https://issue11.app` (web checkout, not IAP): consistent with 3.1.3(e).
- AI wording in the You AI panel and consent sheet says "an AI provider". OK.

## Suggestions
| What | Why | Effort |
|---|---|---|
| **Megan does one 15-minute TestFlight sandbox walk** of Explore, Journal, Write, Focus, You (sandbox member) | Member screens are only code-verified; this is the only real-iPhone look, and it closes fidelity without any code change or bypass | 15 min of her time, no credits |
| Darken `C.inactive` (#8A8A8A, ~3.3:1 on paper) to ~#767676 (4.5:1) | small grey text and placeholders readable outdoors; accessibility and App Review craft | Tiny; colour change to her design, so her OK |
| Dev-only member preview (`__DEV__`, stripped from release) | lets Replit screenshot member screens in the browser | Small; next to the paywall gate, so her OK |

Recommended: the TestFlight sandbox walk. Code fidelity is now complete apart from round 4, and the remaining risk (fonts, safe areas, real images on a phone) only shows on a real iPhone. It costs no credits and needs no change near the paywall.

## Verdict
**Fidelity NOT DONE**, by one item: round 4 (Write heading) is sent but not yet verified as landed. Everything else in code is done. Excluded from this verdict: real-iPhone checks and the 4 items waiting on Megan. If the next check confirms round 4, fidelity is DONE.
