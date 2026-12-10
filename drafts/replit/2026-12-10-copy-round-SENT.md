# Small copy round (Dev Lead, Dec 10, 2026)

Approved by Megan, Dec 10 (word for word): "ok let's do all of it".
Idle check: ask_question said "No" task running, right before the send.

## Message sent

Small copy round. Change only what is listed; nothing else.

1. Page reminder notification copy (lib/notify.ts, existing reminder logic; copy only, keep it opt-in and max one per period exactly as today). The text depends on the user's pace:
   - Daily: "Your page for today is waiting."
   - Every 3 days: "Your page for these 3 days is waiting."
   - Weekly: "Your page for this week is waiting."
   - Monthly: "Your page for this month is waiting."
   Reply with the exact strings you used and where (file:line), and confirm nothing else in the reminder logic changed.
2. "Find a cover line in my journal" (components/Editor.tsx): when the row is greyed out because Read my journal is off, show this hint under it, exactly: "Turn on Read my journal in You › The Editor & AI to use this." If it's greyed out because there is no journal entry yet, don't show this hint; tell me what shows in that case.
3. Keep "Downloads unlock at 40 of 40 pages." exactly as it is.
4. Report only: does the Home page count ("N of 40 pages") count the cover, so a new user never starts at 0? Tell me what a brand-new user sees right after onboarding (does onboarding already add page 1?). Change it only if it is a one-line display tweak, and tell me exactly what you changed.

Add the changes to artifacts/issue11/docs/2026-12-10-polish-audit.md. Run typecheck and all tests and give the counts. Don't touch api-server/src/print/, Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, onboarding or consent logic.

Save everything. Don't publish.
