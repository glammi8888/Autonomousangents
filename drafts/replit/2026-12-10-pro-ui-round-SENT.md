# Pro-UI + cover round 2: message to Replit (Dev Lead, Dec 10, 2026)

Why: Megan, Dec 10, word for word: "Ok let's apply all of that" (pro-UI research) + the cover round 2 fixes in `drafts/replit/2026-12-10-cover-pages-check.md`.
Round: pro-UI round 1 of 3 · cover round 2 of 3. Task #40 (weekly action v2) is NOT merged (Replit, Dec 10: "still IMPLEMENTED and awaiting your merge approval"), so its fixes are not in this message.
Source check (Dec 9 rule): the only layout change is the cover editor (1C + "Issue and date"); its source `attached_assets/ISSUE11_cover_and_pages_v2_1796871061999.html` is present (listed Dec 10). Pro-UI items change no layout.
Not included on purpose: the Grok round (`grok-review/2026-12-10-grok-triage.md`), except its item 15 (haptics), now P2 here.
Before send: ask_question answered (not busy); replit.md round verified in the file.

---

Pro-UI behaviour round + cover round 2. Follow the new "## Design rules (Megan)" section in replit.md. Keep every look 1:1 (fonts, colors, spacing, copy): these are behaviour, accessibility and bug fixes only. Paths are in artifacts/issue11/. Write the results table to `artifacts/issue11/docs/2026-12-10-pro-ui-round.md` (item → file → done / not done, why).

DON'T TOUCH: `components/Paywall.tsx`, `lib/membership.tsx`, `lib/membershipAccess.ts`, `lib/billingTerms.ts`, onboarding (`components/launch/`, `components/LaunchOnboarding.tsx`), `artifacts/api-server/src/print/`, `routes/print.ts`, any price, privacy or AI wording. Task #40 (weekly action) is waiting for merge and also edits `lib/store.tsx` and `app/(tabs)/index.tsx`: keep your edits in those two files small and local so that merge stays clean. Don't do other items from the docs.

A. Pro-UI fixes
1. Reduce Motion: add one `useReduceMotion()` hook in `components/ui.tsx` (`AccessibilityInfo.isReduceMotionEnabled()` plus the `reduceMotionChanged` listener). When on: `Toast` fades only (no slide); `Sheet` uses `animationType="fade"` and closes without the drag animation. Reuse the hook in `components/Editor.tsx` and the Home `Cover` instead of their own copies.
2. One haptic per tap: give `Pill` a `haptic?: boolean` prop (default true). Set `haptic={false}` where the handler already calls `tap()` or `success()`: `app/(tabs)/index.tsx` "I did it"; `app/focus.tsx` "I did it", both "This is my action", "Make it smaller", the "Keep it for…" button; `app/maker.tsx` "Keep page"; `app/(tabs)/issue.tsx` "Save title".
3. Journal wall (`app/(tabs)/journal.tsx`): replace the `ScrollView` + `journal.map` with a `FlatList` (`numColumns={2}`, `columnWrapperStyle` gap 8), the photo hero and "Your wall." heading as `ListHeaderComponent`, same card look and order. Entry photos: `cachePolicy="memory-disk"` and `recyclingKey={j.id}`. Each card: `accessibilityRole="button"`, label "Journal entry, {date}"; "Make this a page" gets `accessibilityLabel="Make this a page"`.
4. Issue tab thumbnail strip (`app/(tabs)/issue.tsx`): build the same items array, render it in a horizontal `FlatList` (`initialNumToRender` about 6). The "New" tile opens `/maker` with `slot: String(nextN)` like "Make p.N", and is hidden when `nextN` is null.
5. VoiceOver: Issue title-sheet idea rows and Focus idea rows get `accessibilityRole="radio"`, `accessibilityState={{ selected }}` and the idea text as label; title-idea rows `minHeight: 44`. The two Focus wordmark Pressables that go back get `accessibilityRole="button"`, label "Back". Explore: Upload tile label "Upload your own photo"; board image tiles label "Image, {board name}".
6. Tap target: Focus "Write my own action" sheet "Cancel" gets `minHeight: 44`, `minWidth: 44`, look unchanged.
7. Tokens: move the raw colors in `app/(tabs)/issue.tsx` (`#3A3A3A`, `rgba(13,13,13,0.3)`) and `app/pages.tsx` (`#111111`, `#262626`, `#1B1B1B`, `rgba(13,13,13,0.05)`, `rgba(13,13,13,0.03)`, the white alphas in the Read modal) into named tokens in `constants/colors.ts` with the exact same values. No visual change.
8. Add a test in `tests/` that fails if a file in `app/` or `components/` (excluding `components/launch/`) contains a raw `#RRGGBB` hex color, with an allow-list for anything that must stay.

B. Cover round 2 (design: `attached_assets/ISSUE11_cover_and_pages_v2_1796871061999.html`, screens 1C and 2A-2G)
9. 1C 1:1: outline each line on the cover itself and edit it by tapping it there, using each cover layout's text slot frames. Keep the list rows only as a fallback for layouts without slot frames.
10. Add the missing editable "Issue and date" field from the design. When a line is cleared, keep the other lines in their positions (no shifting up; remove the `filter(Boolean)` shift in `saveEditField`).
11. Fit check: on cover layout switch and before download or print, run `layoutTextFits` on the person's own cover text. If a line does not fit, show "Shorten this line to fit this cover" on that line and block download/print. Never cut words.
12. See all pages only (`app/pages.tsx`): the Undo toast sits at the bottom, above "Make p.N", as in the design.
13. Bug: Undo on the 40th page leaves the issue "complete" (`completedAt` stays). `downloadableIssue` and the order button must require `filledPageCount === 40`, and `issueDocument` must throw instead of silently skipping an empty slot. Add a test: fill 40, delete or undo one, expect not downloadable.
14. Bug: the widget snapshot in `lib/store.tsx` uses `issue.pages.length`; use `filledPageCount(issue.pages)`. Add a test.

PROVE IT: run typecheck and all tests, give the counts. Screenshots (web with `?memberPreview=1` is fine) to `testing_screenshot/2026-12-10-pro-ui/`: (1) Journal with at least 3 entries, (2) Issue tab with the thumbnail strip, (3) the cover editor 1C with a line outlined on the cover. If a screenshot is blocked, say why in the results file.

Save everything. Don't publish.
