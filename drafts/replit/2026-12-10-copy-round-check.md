# Small copy round: check (Dev Lead, Dec 10, 2026)

Brief: drafts/replit/2026-12-10-copy-round-SENT.md.

Replit says the round is finished and nothing was published:
- typecheck 0 errors;
- tests 153/153.

Evidence: raw grep and sed output from Replit, quoted below.

Result: **4 done · 0 partly · 0 missing**

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Page reminder copy per pace | done | lib/notify.ts:8–13 `PAGE_REMINDER_COPY` covers all four paces (see the strings below). It's used by the existing page-nudge scheduling (notify.ts:74–90, `s.remindPage && s.pageNudge !== 'off'`), so it stays opt-in. The period follows the page-nudge setting, as before. The action reminder (":60/:69") and the journal reminder are unchanged |
| 2 | Cover-line hint | done | components/Editor.tsx:275 `hint: !settings.readJournal ? 'Turn on Read my journal in You › The Editor & AI to use this.' : undefined`. It shows only when Read my journal is off. With the switch on and no journal entry yet, the row is greyed out with no hint (Replit didn't say otherwise) |
| 3 | "Downloads unlock at 40 of 40 pages." kept | done | lib/issuePdf.ts:99, unchanged |
| 4 | Home count from 0 (report only) | done, nothing changed | The count (`issue.pages.length`) is inside pages only, with no cover. Onboarding (paths A and B) saves page 1 before it completes (store.tsx:260–268, `launch.firstPageId`), so a new user lands on Home at **1 of 40**, never 0 |

The four reminder strings (notify.ts:8–13):
- daily: "Your page for today is waiting."
- every3days: "Your page for these 3 days is waiting."
- weekly: "Your page for this week is waiting."
- monthly: "Your page for this month is waiting."

## Suggestions
- With Read my journal on but no entry, the cover-line row is still a silent greyed-out row. Option: hide it until there is at least one entry, so there's no dead control and no new copy. **Recommended.** Effort S, and it's a behaviour change, so it needs Megan's OK.
