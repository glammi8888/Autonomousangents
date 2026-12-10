# Designed back cover in print + splash fix: build check (Dev Lead, Dec 10, 2026)

Sent: drafts/replit/2026-12-10-backcover-print-SENT.md (print round 1 of 3, batched with the founder's letter, see 2026-12-10-founder-letter-print-check.md). Replit results: artifacts/issue11/docs/2026-12-10-print-cover-letter.md. Code read with read_app_file (read-only).

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Print PDF ends with her designed back cover (magazineBackCover, default L40) | done (per results + tests) | lib/pdfDocument.ts `data-back-cover`, lib/issuePdf.ts checks pages = filled + 4 |
| 2 | Server puts the last page on the back panel, same scaling, clipped at the spine; front unchanged | done | artifacts/api-server/src/print/documents.ts makeLuluDocuments: back drawn in rectangle(0,0,621,h) clip, front code unchanged |
| 3 | Old builds (41 pages) keep grey + wordmark | done | documents.ts `hasBackCover` false for 41 |
| 4 | 41 / 42 / 44 accepted, all else refused | done | documents.ts interiorPageCountForPdf |
| 5 | B04, B07, B10, B14 text inside 0.5 in | done | lib/layouts/defs/B04/B07/B10/B14.ts: bottom box y 696 to 683; 45.9 pt = 0.527 in inside trim after scaling |
| 6 | Front cover audit (report only) | done | 24 of 25 front layouts have at least one text box under 0.5 in (closest about 0.2 in: C02, X47 lower headline); C00 has a broken page spec. Not changed. See Suggestions |
| 7 | Lulu SANDBOX order, never live | done | LULU_ENV sandbox, Stripe livemode false; job 379275, interior + cover validation NORMALIZED, errors [], cover 1253 x 810 pt |
| 8 | Splash fix | done | app/_layout.tsx hides when assetsReady && (loaded or storageError); components/ErrorFallback.tsx calls hideAsync on mount |
| 9 | Tests | done | app 190/190, api-server 25/25 (215 total), typecheck 0 + 0 |
| 10 | Protected files | done | changed-file list: no Paywall, membership, billingTerms, onboarding, win.tsx, winLoop.ts. Print changes limited to documents.ts, lulu.ts, worker.ts (+ tests) |

## What Megan must do
- Print is live only after her republish (the published API still predates the print routes, Grok triage #3). This change ships in that same republish plus the new app build.

## Suggestions
- **Recommended: fix the front cover safe zone before the first real print order** (what: nudge text in the 24 flagged front layouts to at least 0.5 in inside the trim after scaling, same method as B04 · why: Lulu can trim up to about 0.125 in off; lines at 0.2 to 0.35 in (C02, X47, C05, V01) can be nicked on a $29.99 product · effort: one Replit round, small visual shift, so it needs Megan's OK because it touches her cover designs).
- Fix C00's page spec (600 x 776 declared, 816 x 1056 coordinates) or hide C00 from the picker until fixed (pure bug fix).
