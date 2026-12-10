# Pro-UI audit: ISSUE11 app vs the general research (Dev Lead, Dec 10, 2026)

Why: Megan, Dec 10, word for word: "Ok let's apply all of that".
Against: the 20-item pre-ship audit + 40 principles in `.claude/skills/vibe-to-pro-ui/references/general-web-research.md`, **behaviour only**. Her visuals (Inter Tight, her colors, her approved layouts) already satisfy the "change the AI defaults" advice and are not restyled.
Skills: vibe-to-pro-ui, ui-ux-pro-max, expo-native-ui, react-native-best-practices, app-store-review, graphify (graphs/app/GRAPH_REPORT.md maps the repo starter only, not the Replit app, so files were read in Replit).
Read in Replit (main, Dec 10 ~15:50 UTC): `replit.md`, `constants/colors.ts`, `components/ui.tsx`, `app/(tabs)/index.tsx`, `explore.tsx`, `issue.tsx`, `journal.tsx`, `app/focus.tsx`, `app/pages.tsx`, `lib/issuePdf.ts`, plus a read-only grep run by Replit (reduce motion, ScrollView vs FlatList, Alert count, offline, spinners, loops, em dashes). Not re-read this pass: maker, cover, reader, closeup, write, you (covered by today's maker, AI-tells, round 3, cover and Grok checks).
Paths are relative to `artifacts/issue11/`.
De-duplicated against: `drafts/replit/2026-12-10-cover-pages-check.md` (cover round 2, goes in the same message) and `drafts/replit/grok-review/2026-12-10-grok-triage.md` (Grok round, ready but not sent; items 1 and 6 wait for Megan's call 2). Where Grok already has an item, it is marked GROK and not repeated.

**Counts (20 audit items): 9 OK · 5 GROK round · 4 fixed in this round · 2 Megan's design (keep).**
**New behaviour fixes sent in this round: 7 (P1 to P7).** Grok item 15 (double haptics) moves into this round as P2.

## 1. The 20-item pre-ship audit

| # | Item | Status | Evidence | Fix |
|---|---|---|---|---|
| 1 | Swap test | OK | Magazine masthead, folios "p.01", issue counts, her photography: nothing generic | none |
| 2 | Reverse squint | OK | Her design system, not a builder default | none |
| 3 | Deliberate font | OK | `constants/colors.ts` `F` = Inter Tight only; display vs body contrast in `ui.tsx` `T` | none |
| 4 | One accent, only for the primary action | OK | Ink `#0D0D0D` is the action color; pink only on launch, paywall, 40/40, Editor halo | none |
| 5 | Radius and spacing from tokens | MEGAN (keep) | `R` scale exists; 8/10/12 still used (Grok #38, her call 4). Raw hex in screens: `issue.tsx` `#3A3A3A`, `pages.tsx` `#111111` `#262626` `#1B1B1B` | P7: move raw values into named tokens, same values (no visual change) |
| 6 | One icon set, no emoji in controls | OK | `ui.tsx` `AppIcon` SF Symbols + Feather fallback; 💗 only in locked onboarding (Grok #41, her call) | none |
| 7 | No card in a card | OK | Wall cards, Issue cover row, Focus page card are single level | none |
| 8 | One primary per screen | MEGAN (keep) | Home has 4 ink Pills (I did it, Write today's page, Explore your vision, Open my issue), 1:1 to her Home design; 40/40 block is Grok #39 call 4 | none (her design) |
| 9 | Content-driven layout | OK | Long-scroll magazine sections, staggered Vision, masonry Explore | none |
| 10 | Loading, empty, error, offline states | OK (mostly) | Empty: Journal JR5, Explore "Nothing saved yet." + Browse images, Issue "Page one is waiting.", NoResults. Offline: catalogue cache + bundled fallback (`lib/catalogue.ts`), Editor "Fixed suggestions · available offline". Errors: print + PDF alerts say what to do (`issuePdf.ts`, `pdfError`). Gap: feedback mail failure (GROK 1) | GROK 1 |
| 11 | Skeletons, no show spinners | OK | Fake 1 s maker wait removed (AI-tells A4); spinners only while real work runs (`maker.tsx` "Laying out page…", Editor card). Launch blank flash = GROK 18 | GROK 18 |
| 12 | Pressed, focus, disabled states | OK | `Pill` pressed opacity + scale, disabled 0.35 + `accessibilityState`; rows use pressed opacity | none |
| 13 | Motion under 300 ms + Reduce Motion | **FIX** | Reduce Motion is read only in `index.tsx` Cover and `components/Editor.tsx`. Not in `ui.tsx` Toast (220 ms slide), Sheet (Modal slide + drag close), Progress (GROK 16) | **P1** |
| 14 | Haptics with meaning, one per tap | **FIX** | `Pill` always calls `tap()`; double haptics in `index.tsx` I did it, `focus.tsx` I did it / This is my action (x2) / Make it smaller / Keep it for next…, `maker.tsx` Keep page, `issue.tsx` Save title (Grok #31 named only 3 of these) | **P2** (takes over Grok item 15) |
| 15 | Copy: no hype, no em dash, no lorem | OK | Replit grep: em dashes only in code comments; copy checked in today's copy round and AI-tells round | none |
| 16 | Real images | OK | Her editorial photos and the person's own photos | none |
| 17 | Dark mode | N/A | App is light only by design (paper `#F3F3F1`); `app.json` should keep `userInterfaceStyle: light` | check at release |
| 18 | VoiceOver names, 44 pt, AA contrast | **FIX** + GROK | Grok #26/#28 cover tab bar, paywall rows, Explore tiles/heart/segments, Toast announce, 7 small targets. **Not in Grok:** Issue title-idea rows (no radio role/selected, ~41 pt tall); Focus idea rows (no radio role/selected); Focus wordmark "back" Pressables (no label, 2 places); Explore Upload tile and board image tiles (no label); Journal wall cards (no role/label); Focus "Write my own action" sheet Cancel (11 pt label + hitSlop 8, under 44 pt). Contrast `#8A8A8A` = Grok call 4 | **P5, P6**; rest GROK 10, 11 |
| 19 | Largest Dynamic Type | GROK | Fixed heights in Pill, tab bar, chips (Grok #29) | GROK 12 |
| 20 | Native feel: swipe back, sheets, long lists, keyboard, work survives offline | **FIX** + GROK | Sheets swipe from the grabber (round 3). **Unvirtualized lists that grow:** `journal.tsx` Your wall (`ScrollView` + `journal.map`, grows every day, each card can hold a photo); `issue.tsx` thumbnail strip (horizontal `ScrollView`, up to 40 live `PageView`s). Explore masonry repeats (GROK 5). Keyboard and journal save (GROK 2, 3). Maker swipe-down discard (GROK 6) | **P3, P4** |

## 2. Principles (behaviour) with a finding not covered above

| Principle | Finding | Evidence | Fix |
|---|---|---|---|
| 21 Pressed/disabled states | OK | `Pill`, `IconBtn`, rows | none |
| 23 Unhappy path | Issue tab strip "New" tile opens `/maker` with no slot, while "Make p.N" targets the first empty slot. After a delete, the two disagree about where the new page goes | `issue.tsx` `strip-new-page` → `router.push('/maker')` vs `new-page` → `{ slot: nextN }` | **P4** (point "New" at `nextN`, hide at 40/40) |
| 31 Never lose work | Journal and maker discard = GROK 3, 6 | grok triage | GROK |
| 32 Optimistic UI, low stakes only | Heart = GROK 4; print, delete, payments wait for the server (correct) | `issue.tsx` `verifyPaidPrint` | GROK 4 |
| 33 First screen loads only what it needs | OK (`_layout.tsx` FIRST_PAINT, Grok #18 fixed) | grok triage | none |
| 36 The fix is a file | **Done today**: `replit.md` "## Design rules (Megan)", 33 lines, verified by reading the file in Replit | `drafts/replit/2026-12-10-replit-md-design-rules-SENT.md` | done |
| 40 Enforce with checks | No automated check for raw hex in screens | — | Suggestion below |

## 3. Fixes sent in this round (no Megan decision needed: bug, accessibility, performance, no visual or copy change)

- **P1 Reduce Motion:** one `useReduceMotion()` hook in `components/ui.tsx` (reads `AccessibilityInfo.isReduceMotionEnabled()` + listens to `reduceMotionChanged`). Toast: opacity only, no slide, when on. Sheet: `animationType="fade"` and instant drag-close when on. Reuse it in `Editor.tsx` and the Home Cover.
- **P2 One haptic per tap:** `Pill` gets `haptic?: boolean` (default true). Set `haptic={false}` where the handler already calls `tap()` or `success()`: `index.tsx` I did it; `focus.tsx` I did it, both "This is my action", Make it smaller, Keep it for next…; `maker.tsx` Keep page; `issue.tsx` Save title.
- **P3 Journal wall:** `FlatList` with `numColumns={2}`, hero + "Your wall." as `ListHeaderComponent`, same card look; entry photos get `cachePolicy="memory-disk"` + `recyclingKey`. Cards get `accessibilityRole="button"` and a label with the date; "Make this a page" gets its label.
- **P4 Issue thumbnail strip:** horizontal `FlatList` over the same items (`initialNumToRender` ~6). "New" tile opens `/maker?slot=nextN`, hidden when `nextN` is null.
- **P5 VoiceOver:** title-idea rows and Focus idea rows `accessibilityRole="radio"` + `accessibilityState={{ selected }}` + label; title-idea rows `minHeight: 44`. Focus wordmark Pressables `accessibilityRole="button"`, label "Back". Explore Upload tile label "Upload your own photo"; board image tiles label "Image, {board}".
- **P6 Tap target:** Focus "Write my own action" sheet Cancel `minHeight: 44`, `minWidth: 44` (look unchanged).
- **P7 Tokens:** move the raw colors in `issue.tsx` and `pages.tsx` into named tokens in `constants/colors.ts` with the exact same values. No visual change.

## 4. Needs Megan (already queued, not new)
- Grok calls 1 to 6 (`grok-triage.md` section 3): "Founding member price", 4 copy lines, privacy rate-limit line, keep 1:1 visuals (incl. placeholder grey `#8A8A8A` → `#6E6E6E`), onboarding stays, cover video.
- Cover round: honor the onboarding red/noir cover choice (cover-pages-check Suggestions).

## Suggestions
| What | Why | Effort |
|---|---|---|
| **A tiny test in `tests/` that fails when a screen file under `app/` or `components/` (not `launch/`) contains a raw `#` hex color or a `height:` on a Pill/chip with text** | Principle 40: rules drift without a check. The replit.md rules now say "no raw hex"; a test makes Replit keep them in every future task, at zero cost. | S |
| Explore: once Grok item 5 stops the image repeat, switch the masonry to `@shopify/flash-list` masonry if the catalogue passes ~150 images | Keeps scrolling smooth as the catalogue grows; today the list is bounded by the catalogue size | M, v1.1 |
| Add `accessibilityHint` to the long-press page thumbnails ("Hold for Edit and Share") | Makes the hidden long-press menu discoverable for VoiceOver users without new visible copy | XS |

Recommended: the first one. It is the cheapest way to make the design rules stick after this round, which was the point of the replit.md file.
