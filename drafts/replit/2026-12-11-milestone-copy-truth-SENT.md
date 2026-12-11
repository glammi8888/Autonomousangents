Small copy fix for the launch build, in the MAIN workspace (not a background task). Approved by the owner. Nothing unlocks at 5, 10, 15... (every layout and spread is open from p.2), so these lines must stop promising unlocks. Change only these strings, nothing else. Write results to artifacts/issue11/docs/2026-12-11-milestone-copy.md (a file) with each string before -> after.

1. lib/winLoop.ts MILESTONE_LABELS (edit only this block, Task #46 also touches this file):
   5 'first spread' -> 'five pages in'
   10 'editorial layouts' -> 'ten pages in'
   15 'photo story layouts' -> 'fifteen pages in'
   20 'your cover story' -> 'halfway to print'
   25 'feature layouts' -> 'the second half'
   30 'double-page spreads' -> 'ten pages to go'
   35 'final chapter layouts' -> 'the final five'
   40 'ready to print' -> unchanged. Fallback 'new layouts' -> 'your next milestone'.
2. app/(tabs)/issue.tsx line "{n} page(s) to your next layout · p.{m} {label}" -> "{n} page(s) to p.{m} · {label}" (example: "3 pages to p.20 · halfway to print").
3. lib/weeklyAction.ts milestoneCopy:
   - 5 nextHint "Next at 10: your first 2-page spread. At 15: a new layout." -> "Next at 10. At 20: halfway to print."
   - 10 title "Your first 2-page spread is ready." -> "Ten pages of your story."
   - 10 body "p.10 and p.11 face each other, like a real magazine. Your next page can run across both." -> "p.10 and p.11 face each other, like a real magazine. p.11 comes next."
   - 10 nextHint "Next at 15: a new layout. At 20: your cover story." -> "Next at 15. At 20: halfway to print."
   - 15 body "Your Editor has fresh editorial spreads waiting for your next few pages." -> "Fifteen pages of your own story, in your own words."
   - All other milestone strings stay as they are.
4. Update any test that asserts the old strings, and add one test: no milestone string or label contains "unlock", "waiting", "new layout", "spread is ready" or "editorial layouts". Typecheck 0, all app tests pass.
5. No em dashes. Do not touch Paywall, membership, onboarding, pricing, Stripe, api-server, .replit, app.json, components/StoryShareSheet.tsx.

Save everything. Don't publish.
