# Replit message: designed back cover prints (CURRENT build) + splash fix (Grok round 2)

Megan, Dec 10, word for word (relayed by OPS): "1. Yes of course... why would it be plain grey ??" = explicit OK to touch api-server/src/print/ for THIS change only. Founder's letter NOT approved, not included.
Source: drafts/replit/2026-12-10-backcover-print-proposal.md part 1. Back cover = print round 1 of 3. The splash fix is Grok round 2 of 3 (bug found in drafts/replit/2026-12-10-grok-round-check.md), batched here to save a message.

---

Two changes for the CURRENT build (main workspace, not a background task). Write results to artifacts/issue11/docs/2026-12-10-backcover-print.md.

A. Print the back cover she designed (I approve touching artifacts/api-server/src/print/ for this change only).
1. App: the print PDF (lib/pdfDocument.ts, lib/issuePdf.ts) gets one more page at the end: her designed back cover from the app (back layout, her photo or colour, her back line), built with the same renderer as the in-app back cover (magazineBackCover in lib/editor/cover.ts). If she never touched the back cover, use that default (L40 with her front cover photo and the issue name or "Issue 01"). PDF = front cover + 40 pages + back cover = 42 pages. The free PDF download gets the same back page.
2. Server (documents.ts and worker.ts only as needed): accept 41 OR 42 pages. With 42, place page 42 on the back panel of the Lulu cover wrap the same way the front cover is placed today (same scaling to fill the bleed, clipped at the spine, back first in the wrap). With 41 (older app builds), keep today's grey #F3F3F1 back with the wordmark. Refuse any other count. The 40 interior pages and the front cover must not change.
3. The interior stays 40 pages, so lulu.ts (dimensions, shipping, cost) should not need changes. If it does, change only what the back cover needs and say why.
4. Safety margin: in back layouts B04, B07, B10 and B14, the bottom line sits 32.7 pt from the page edge, about 0.34 in from the trim after print scaling. Move it up so every text line lands at least 0.5 in inside the trim after scaling (about 45 pt from the page edge). No other visual change. Then measure the same thing on all front cover layouts and list any under 0.5 in (report only, don't change them).
5. Don't add a founder's letter or any opening pages.
6. Tests: a 42-page PDF puts page 42 on the back panel; a 41-page PDF still gets grey + wordmark; 40 and 43 pages are refused; the 4 fixed layouts keep text at least 0.5 in inside the trim.
7. Prove it with ONE Lulu SANDBOX order of a full 40-page test issue with a photo back cover (Stripe test mode + Lulu sandbox only; Lulu's sandbox test card). Never a live order: if the environment only has live keys, stop and tell me. Put the sandbox job id and the cover PDF check in the results file: back photo reaches the outer edge, nothing crosses the spine, back text well inside the edge, front unchanged.

B. Splash fix (app/_layout.tsx, from the last round): Gate hides the splash only when assetsReady && loaded. If reading saved data fails, loaded stays false and the "We couldn't open your issue" Retry screen stays hidden behind the splash forever. Hide the splash when assetsReady && (loaded || storageError), and also from the ErrorBoundary fallback, so the splash can never stay up over an error screen. Add a test.

Don't touch: Paywall purchase logic, lib/membership.tsx, lib/membershipAccess.ts, lib/billingTerms.ts, onboarding, app/win.tsx, lib/winLoop.ts. In api-server/src/print/, change only what A needs.
Run typecheck + all tests, give the counts, and list every file you changed.

Save everything. Don't publish.
