# Maker fixes round 1: check (Dev Lead, Dec 10, 2026)

Brief: drafts/replit/2026-12-10-maker-fixes-SENT.md. Read the code myself in Replit; Replit's own summary was not taken on trust.
Replit's reply (via ask_question): finished, nothing published. Typecheck 0 errors, tests 147/147 (was 145). Changed files:
- lib/editor/planner.ts
- lib/layouts/native.tsx
- app/maker.tsx
- app/reader.tsx
- app/(tabs)/issue.tsx
- components/LayoutGallerySheet.tsx
- tests/maker-planner.test.cjs

Screenshots exist in testing_screenshot/2026-12-10-maker/ (7 files: a, b, c1–c3, d1, d2). The connector can't open images over about 100 KB, so they were not eyeballed. Megan should glance at them.

Result: **9 done · 2 partly · 0 missing**

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Pairing rule: p.1 right, 2–3 … 38–39, p.40 left | done | planner.ts `canSpreadStartOnPage` (`n % 2 === 0 && n >= 2 && n <= 38`), `pageSide`; `canStartSpread` and the `shortlistLayouts` right-half filter both use it |
| 1 | Maker side and facing page | done | maker.tsx `side={currentSide}` (`pageSide(n)`). Facing page: n=1 none, even n → `pages[index+1]`, odd n → `pages[index-1]`. Labels updated (p.1 "Right-hand opening page", p.40 "Final left-hand page") |
| 1 | Issue strip | done | issue.tsx pairs only when `pageNum % 2 === 0 && pageNum <= 38` and the same spreadGroup. Old odd-start spreads now show as two singles (display only) |
| 1 | Reader | done | reader.tsx uses `buildReaderSlides` → [cover], [_,1], [2,3] … [38,39], [40,_]; `readerSlideIndexForPage` for deep links |
| 1 | Gallery copy | done | LayoutGallerySheet `emptyCopy` (p.1, p.39–40, odd n) |
| 1 | Tests | done | tests/maker-planner.test.cjs: "print spread pairing…" (n = 1..40), "Reader slide list for 40 pages…" (22 slides), the facing-pair accent test moved to p.2/p.3 |
| 1 | Store-level guard | **partly** | `pageBatch` (store) still accepts a spread at 38 pages, so p.39–40 is possible, and the existing test asserts it ("paired pages are all-or-nothing at 40…", `pageBatch(..., 38, ...)` returns 2 pages). The planner never offers it, but the store doesn't refuse it. Fix next round: reject an odd start in `pageBatch`/`addSpread` and update that test |
| 2 | Old odd-start spreads: propose only | done | Count = 0 in workspace and fixtures. Real issues live on each iPhone, so Megan's own test issue may have some. Proposal: on load, split any odd-start spread into two singles (clear `spreadGroup`, words and photos kept). Nothing changed. **Waiting for Megan's OK** |
| 3 | Covers tab removed | done | LayoutGallerySheet has `Tab = 'spread' \| 'single'` and no `coverChoices`. maker.tsx `isCoverLayout` guard in `selectLayout` and `keep`. Test: "cover and back-cover layouts are never offered or planned as inside pages" |
| 4 | Step 1 presets for a new user | done | maker.tsx `showingPresets = library.length === 0` → VISION_IMAGES in the grid + "Upload from your camera roll" pill. The hint shows only when there are no saves and no presets |
| 4 | Step 3: one primary, "Try another", em dash | done | `Keep page` is the only filled Pill. Photos/Words/Colour/Flip/Try another are 36 pt outline chips. The em dash string now reads "…added). Add Z more…". Colour swatches are behind the "Colour" chip |
| 4 | US spelling | **partly** (not in this brief) | Still "Colour" / "Page colour". Covered by the next round (AI-tells A7) |
| 5 | Template strip, 6 + See all | done | maker.tsx `stripChoices = choices.slice(0, 6)`, memoized `TemplateStripTile` filled with her content. Tap = `selectLayout`. Last tile "See all" opens the gallery |
| 5 | Grouped, virtualized gallery | done | LayoutGallerySheet `SectionList` by `FAMILY_ORDER`, 2-column rows, `initialNumToRender 6`, `windowSize 5`, `removeClippedSubviews` (native), memoized `GalleryTile` |
| 5 | Lazy thumbnails | done (note) | native.tsx: expo-image `cachePolicy="memory-disk"` + `recyclingKey`. No explicit thumbnail size; expo-image already decodes at view size on iOS |

Out-of-scope files: Replit's list doesn't include print, Paywall, membership or onboarding files.

## Leftovers for the next round
1. Store guard: `pageBatch`/`addSpread` must reject a spread that starts on an odd page, and the "all-or-nothing at 40" test must be updated to match.
2. 2b migration: waits for Megan's OK on "split odd-start spreads into two singles on load".

## Suggestions
- On step 3, Keep page now sits below the strip and chips. On small iPhones (SE, mini) check that it's visible without scrolling; if not, pin it to the bottom like step 1's "Next". **Recommended**: cheap, and the primary action must never be hidden.
