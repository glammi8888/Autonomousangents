# Round 3: check (Dev Lead, Dec 10, 2026)

Brief: drafts/replit/2026-12-10-round3-SENT.md.

Replit says the round is finished and nothing was published:
- typecheck 0 errors;
- tests 153/153 (was 147).

I read AIConsentSheet.tsx and docs/2026-12-10-polish-audit.md in full, plus raw `sed` and `grep` output from Editor.tsx, you.tsx, store.tsx, planner.ts and index.tsx.

Result: **10 done · 1 partly · 0 missing**

## The 4 privacy strings, verbatim against design/EDITOR-LOGIC.md section E

| Line | Where | Match |
|---|---|---|
| Editor landing | components/Editor.tsx:379 "Your Editor helps with your issue and your action. It reads your journal only if you turn on Read my journal." | exact |
| Issue card | components/Editor.tsx:294 "Layouts are chosen on your phone. With AI on, your page words are shared with an AI provider to pick a headline." | exact |
| Help | app/(tabs)/you.tsx:194 "Your journal stays on your phone. It is shared with an AI provider only if you turn on Read my journal." | exact |
| Consent body | components/AIConsentSheet.tsx:21 "Your Editor uses an AI provider. What you type to it, your action and your page words are shared to make a suggestion. Journal words are shared only if you turn on Read my journal. Your photos are never shared." | exact |

The consent structure is unchanged: Allow and continue · Not now · "How we use your data" link · footer.

The sheet heading above the consent body still says "Your Editor uses AI." That's fine: it names no brand and fits the body.

## Everything else

| Item | Status | Evidence |
|---|---|---|
| Audit table + "for Megan" list in a file | done | artifacts/issue11/docs/2026-12-10-polish-audit.md (38 items + round 3 notes) |
| SF Symbols everywhere | done | Audit A3: no direct `<Feather name=` left outside ui.tsx (`AppIcon`). AppTabBar is among the changed files. Not re-grepped by me after the round |
| Sheet swipe fix | done | The swipe is bound to the grabber only, so scroll views inside a sheet scroll freely (audit A2 + manual note on the title sheet). Still to confirm on a real iPhone |
| Copy grep: "…", "Color" | done | Audit "Round 3 copy" list (explore, focus, maker, Editor) |
| Split old odd-start spreads | done | lib/editor/planner.ts:143 in `migratePages`. It clears `spreadGroup`; a page whose layout is a spread half gets a single layout re-picked by `planPage(..., spanMode 'single')` with the same words and photos. Even-start spreads are untouched. Tests: +6 total |
| Undo on "Lay out my N pages" | done | store.tsx:472 `showToast('Laid out by your Editor', undo)` → `restorePageLayouts(pages, before)` |
| "Find a cover line in my journal" | **partly** | The row is replaced and quotes exactly (`extractExactJournalCoverLine`). When Read my journal is off or there is no entry, the row is disabled with no explanation, because I told Replit not to invent copy. Megan needs to supply a hint line (see below). "affirmations" is now only in onboarding Intro.tsx ("no fake affirmations", locked, fine) |
| Home label | done | app/(tabs)/index.tsx:137 `Issue NN · N action(s) · N of 40 pages` |
| Don't-touch list | done | Not in the changed-file list: print, Paywall, membership, onboarding |

## For Megan (from Replit's audit file, flagged only)
1. The disabled "Find a cover line in my journal" row needs a hint line, or it is a silent dead control (an AI tell and a 2.1 risk). Suggested: "Turn on Read my journal in You › The Editor & AI to use this." Her OK needed.
2. "Unlock" appears 3 times (You, LimitedPreview, issuePdf "Downloads unlock at 40 of 40 pages."). It's a hype word, so keep it or reword.
3. Two decorative uppercase labels: closeup "Your vision", You "Help us improve ISSUE11".

## Suggestions
- **Recommended:** approve the hint line in item 1, so the row is never a dead tap. It's one string in the next small round.
- Test on her iPhone in one pass: swipe a sheet from its top grabber, scroll the title sheet, and turn on Reduce Motion and watch the 11.
