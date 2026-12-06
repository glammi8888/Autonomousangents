# Dev Lead check · Magazine maker (maker round #1)

Checked Dec 5 2026 ~21:55 UTC, read-only (list_app_files, read_app_file, one ask_question).
Brief: `drafts/replit/2026-12-05-magazine-maker-SENT.md` (sent ~18:21 UTC).
Replit status (ask_question 21:52 UTC): "No Agent work is running or queued ... The maker update finished and was saved by 7:43 p.m. UTC". search_apps timeUpdated still shows 08:50Z (known lag, lesson Dec 5); files confirm the landing.

## Verdict: LANDED (code complete, iPhone visual check still open)

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | Layout library as data | done | `artifacts/issue11/lib/layouts/index.ts`: static imports, `LAYOUTS`, `layoutById`. `lib/layouts/defs/`: 116 files = 20 L + 96 Y pages (45 spreads x 2 + Y06/Y11/Y30/Y34/Y40 singles + Y43-R) = all 71 source designs. Plus `engine.ts`, `native.tsx`, `types.ts`, `fontMetrics.ts`. References kept in `attached_assets/issue11-maker-references/`, not bundled. |
| 1b | Pixel match to HTML/PNG | partly | EVIDENCE-NOTES Maker §1, Replit's own words: "Not certified pixel-identical on iPhone ... a native visual audit of all 116 pages was not performed." Serif/script source fonts mapped to Inter Tight (as briefed). |
| 2 | Editor fills, never designs | done | `lib/editor/` (planner.ts, cover.ts, journal.ts, pageBatch.ts, useJournalIdeas.ts, usePageExcerpts.ts). Focal fallback x 0.5 / y 0.35, no new native module, colour from palette/rhythm (Maker §2). |
| 3 | Maker flow | done | `app/maker.tsx`: input → "Laying out page..." (min 1 s) → Keep · Try another layout · Swap photo · Edit words · Change colour · Flip. No stickers/fonts/drag. Spread preview via MakerSpread + `spreadPartner`; paired Y saves via `addSpread`. MemberGate kept. |
| 3b | PDF 612x792 | done | `lib/issuePdf.ts` `printToFileAsync({ width: 612, height: 792 })`, 8 Inter Tight weights embedded; `lib/pdfDocument.ts` `@page{size:612pt 792pt}`, each page via `layout.toHtml(content, 816)`; refuses overflow instead of cutting words. |
| 4 | Page ideas behind consent | done | `components/JournalPageIdeas.tsx` + `lib/editor/useJournalIdeas.ts`: requires `aiConsent === true && aiOn && readJournal && EDITOR_AVAILABLE`, max 3 current-Issue entries, quote must be an exact substring, crisis → CrisisPanel. "Make this a page" in `app/write.tsx` read view. |
| 4b | API contract | done | `lib/api-spec/openapi.yaml` screen enum `[home, explore, issue, journal, page, ideas]`, new fields bounded (maxLength / maxItems 3). Codegen run (Maker §4). |
| 5 | Issue type | done | `components/IssueTypeSheet.tsx`, "Who's this Issue for?" row in `app/(tabs)/issue.tsx`; `issueNumber` on JournalEntry (`app/write.tsx`); gift question via `giftQuestion(forName)`. |
| 6 | Order screen consent + privacy | done | `app/(tabs)/issue.tsx`: unticked checkbox (13pt), Order disabled until ticked, approved privacy line word for word. |
| 7 | Rating prompt | done | `expo-store-review ~58.0.3` in `artifacts/issue11/package.json`; `lib/reviewPrompt.ts` once, 2 s delay, `isAvailableAsync`, `reviewAsked` saved, skips cold launch (<10 s) and recent errors; mounted only in MemberIssue. |
| 8 | Round 6 drift | done | Maker §8: Home greeting 222 vs 219, Issue title 265/112 vs 266/113, Journal 219/258 vs 219/262, all within 6 px. |
| 9 | Evidence + checks | done | `attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md` "## Maker" §1-8. Typecheck PASS, 116/116 tests PASS (Replit logs `2026-12-05-maker/typecheck.txt`, `checks.txt`). |
| 10 | Protected files | done | Replit SHA-256 PASS for Paywall.tsx, membership.tsx, membershipAccess.ts. I re-hashed `lib/membershipAccess.ts` as read today: `e9c35cfa...` = same as round 5. |

## Open (not maker bugs)
- **Order my print still opens the issue11.app homepage** (`orderPrint` in `app/(tabs)/issue.tsx`). No print file reaches us. Fixed by the print-order message sent today (round #1 of print order).
- **Live API not updated:** the new "page" and "ideas" AI calls need the API server republished (Megan's step, Maker §4 "Not published"). Until then the app falls back to local picks and shows no ideas; nothing breaks.
- **116 layouts not seen on an iPhone.** Asked Replit for a contact sheet of every native render vs its PNG in the print-order message (item 5).

## TestFlight blockers
None from the maker code. Before submit: the print-order fix must land (otherwise "Order my print · $29.99" opens the homepage = broken paid flow for App Review), and Megan's iPhone pass on a few maker pages + PDF share.

## Suggestions
1. **Contact sheet of all 116 layouts** (what: Replit renders every layout at 390 pt with test content next to its PNG; why: no one has looked at them natively and a clipped headline in a printed $29.99 Issue is a refund; effort: small, already in the sent message as item 5). **Recommended**: cheapest way to catch layout bugs before Megan's iPhone pass.
2. Hold the rating prompt until after the print order step on the 40/40 screen (what: ask after "I've ordered it" instead of on arrival; why: the prompt lands 2 s after the user sees a $29.99 decision; effort: one line). Changes a flow Megan approved ("after a finished Issue"), so it waits for her OK.
3. PDF refusal message names the page (p.N) but does not open it (what: a "Fix p.N" button that opens the maker on that page; why: one bad fit blocks the whole print order; effort: small). Needs her OK as a new button.
