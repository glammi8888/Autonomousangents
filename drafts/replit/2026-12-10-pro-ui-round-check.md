# Pro-UI round 1 + cover round 2: check (Dev Lead, Dec 10, 2026)

Brief: `drafts/replit/2026-12-10-pro-ui-round-SENT.md` (audit: `2026-12-10-pro-ui-audit.md`). replit.md step: `2026-12-10-replit-md-design-rules-SENT.md`.
Landed? Yes. New `artifacts/issue11/docs/2026-12-10-pro-ui-round.md`, new `tests/pro-ui-round.test.cjs`, telltales `useReduceMotion`, `haptic={false}`, `checkCoverFit`, `coverDateLabel` in code. (search_apps `timeUpdated` did NOT move; read the files instead.)
Read in Replit after the round: `components/ui.tsx`, `app/(tabs)/journal.tsx`, `app/(tabs)/issue.tsx`, `app/focus.tsx`, `lib/pdfDocument.ts`, `tests/pro-ui-round.test.cjs`, the results doc. Not read line by line: `app/cover.tsx`, `lib/editor/cover.ts`, `lib/store.tsx` (checked through the tests that read their source).
Replit's numbers (not re-run by me): typecheck 0, tests 162/162 (+4). Replit: clean working tree, 0 changes in protected paths. Not published.

Result: **12 done · 2 partly (need a device look) · 0 missing.**

| # | Item | Status | Evidence |
|---|---|---|---|
| 0 | replit.md "## Design rules (Megan)" | done | 33 lines above "## Design tokens", read in the file; "Laying out page…" line now says no minimum wait |
| 1 | Reduce Motion | done | `ui.tsx` `useReduceMotion()` (isReduceMotionEnabled + `reduceMotionChanged`); Sheet `animationType={reduceMotion ? 'fade' : 'slide'}` + instant drag close; Toast drops the slide. Bonus: Toast calls `announceForAccessibility` (Grok item 11, part) |
| 2 | One haptic per tap | done | `Pill` `haptic = true` prop; `haptic={false}` on Focus I did it, both "This is my action", Make it smaller, Keep it for…, Issue Save title (read); Home and maker per results doc |
| 3 | Journal wall virtualized | done | `journal.tsx` `FlatList numColumns={2}`, header as `ListHeaderComponent`, `cachePolicy="memory-disk"` + `recyclingKey={j.id}`, card label "Journal entry, {date}", "Make this a page" label |
| 4 | Issue strip + New tile | done | `issue.tsx` horizontal `FlatList initialNumToRender={6}`; New tile = `{ slot: String(item.slot) }`, only when `nextN !== null`, label "Make p.N" |
| 5 | VoiceOver roles | done | title ideas + Focus ideas `accessibilityRole="radio"` + selected + label; title rows `minHeight: 44`; Focus wordmarks "Back" (both). Explore labels per results doc |
| 6 | Cancel tap target | done | `focus.tsx` Cancel `minHeight: 44, minWidth: 44` |
| 7 | Raw colors to tokens | done | `issue.tsx` now `C.ideaMuted`, `C.radioRing` |
| 8 | Hex guard test | done | `tests/pro-ui-round.test.cjs`; allow-list: Paywall.tsx (protected), write.tsx, maker.tsx |
| 9 | 1C lines outlined on the cover | partly | Results doc: dashed tappable overlays from each layout's `slots.text`, rows kept as fallback. Not seen rendered: screenshots blocked (web starts at onboarding) |
| 10 | "Issue and date" + no line shift | done | test: `coverLines ['', 'Still in slot two', …]` keeps slot positions; `coverDateLabel` reaches `magazineCover` |
| 11 | Cover fit check | partly | `pdfDocument.ts` `issueDocument` throws "Shorten this line to fit this cover." + test; the on-screen red line in 1C is not seen rendered |
| 12 | Undo toast at the bottom on See all pages | done | `ui.tsx` Toast `bottom: … + 84` when `usePathname() === '/pages'` |
| 13 | 40th-page Undo bug | done | `downloadableIssue` = `filledPageCount(...) === 40`; `issueDocument` throws on empty slots; test fills 40, deletes/undoes one, expects not downloadable |
| 14 | Widget count | done | test asserts `pageCount: filledPageCount(data.issue.pages)` in `store.tsx` |

Task #40 (weekly action v2): still not merged (Replit, Dec 10: awaiting merge approval), so its checklist (`2026-12-10-weekly-action-check.md`) was not run. After Megan merges, that merge must reconcile with this round's edits to `lib/store.tsx` and `app/(tabs)/index.tsx` (kept small on purpose).
Grok round (`grok-review/2026-12-10-grok-triage.md`): drop item 15 (done here) and the Toast-announce part of item 11 before sending.

Screenshots: none. Replit could not capture member screens (a fresh browser lands on onboarding). Per the Dec 8 rule, nothing visual here is "done" until Megan has looked on Expo Go or the live preview (Stop → Run first): Journal wall, Issue strip, Cover 1C with a line outlined, See all pages Undo toast at the bottom.

## Suggestions
| What | Why | Effort |
|---|---|---|
| **A dev-only "seed demo issue" switch behind the existing `__DEV__` member preview (3 journal entries, 12 pages, a cover line)** | Every round today ended with "screenshots blocked". With seeded data Replit can screenshot member screens itself, so Megan reviews pictures instead of testing each state by hand. Release builds strip it. | S |
| Shrink the hex-guard allow-list (write.tsx, maker.tsx) in the Grok round | Keeps the rule honest everywhere | XS |

Recommended: the first one. It removes the most repeated blocker of the day, and it touches no payment or user-data logic (needs Megan's OK only because it is a test-mode data path).
