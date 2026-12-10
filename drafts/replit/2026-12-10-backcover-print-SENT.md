# Replit message: designed back cover + founder's letter in print (CURRENT build) + splash fix (Grok round 2)

Megan, Dec 10, word for word (relayed by OPS): back cover "1. Yes of course... why would it be plain grey ??"; founder's letter placement "A works". Both are her explicit OK to touch api-server/src/print/ for THESE changes only.
Sources: drafts/replit/2026-12-10-backcover-print-proposal.md (part 1 + part 2 option b), design/copy/2026-12-10-founder-letter.md (word for word).
Batched on purpose: OPS asked for the letter "after the back-cover message", but the back-cover message had not been sent yet and both change the same print files (documents.ts, worker.ts, pdfDocument.ts), so one message = one sandbox order instead of two (the proposal's own recommendation). Print round 1 of 3. The splash fix is Grok round 2 of 3 (bug in drafts/replit/2026-12-10-grok-round-check.md).
Page math: PDF = front cover + title page + letter + 40 pages + back cover = 44. Lulu interior = 42 (title = interior 1, right; letter = interior 2, left; p.1 = interior 3, right; p.2|p.3 = interior 4|5; p.40 = interior 42, left). Spreads 2|3 … 38|39 stay correct; 42 is even and inside Lulu's 32-800 perfect-bound range.

---

Three changes for the CURRENT build (main workspace, not a background task). Write results to artifacts/issue11/docs/2026-12-10-print-cover-letter.md. I approve touching artifacts/api-server/src/print/ for A and B only.

A. Print the back cover she designed.
1. App: the print PDF (lib/pdfDocument.ts, lib/issuePdf.ts) ends with her designed back cover from the app (back layout, her photo or colour, her back line), using the same renderer as the in-app back cover (magazineBackCover in lib/editor/cover.ts). If she never touched it, use that default (L40 with her front cover photo and the issue name or "Issue 01").
2. Server: place the last PDF page on the back panel of the Lulu cover wrap the same way the front cover is placed today (same scaling to fill the bleed, clipped at the spine, back first in the wrap). PDFs from older app builds (41 pages: front + 40) keep today's grey #F3F3F1 back with the wordmark.
3. Safety margin: in back layouts B04, B07, B10 and B14 the bottom line sits 32.7 pt from the page edge, about 0.34 in from the trim after print scaling. Move it up so every text line lands at least 0.5 in inside the trim after scaling (about 45 pt from the page edge). No other visual change. Then measure the same on all front cover layouts and list any under 0.5 in (report only, don't change them).

B. Founder's letter: two fixed opening pages before her p.1, in print.
1. Interior page 1 (right-hand): a simple title page with the ISSUE11 wordmark. Interior page 2 (left-hand): the letter, facing her p.1. Her p.1 becomes interior page 3 and stays on the right; spreads 2|3 … 38|39 keep pairing exactly as today. These two pages don't count toward her 40 pages.
2. Letter text, word for word, three lines, then the signature on its own line (no dash):
   At ISSUE11, we believe everyone holds the power to create their reality.
   This app was made to walk beside you as you become the creator of your own story, your own dream girl, and your personal magazine.
   And if someone made this issue for you, it's because your story matters to them.
   Megan, Founder
3. Calm type in Inter Tight (already bundled), ink on paper, generous margins; all text at least 0.5 in inside the trim. No photo.
4. Print PDF = front cover + title page + letter + 40 pages + back cover = 44 pages. Lulu interior = 42 pages. Update lulu.ts (cover dimensions, shipping, cost) and worker.ts to use the real interior page count instead of a hard-coded 40.
5. If it's simple, also add the title page and letter to the "Download my issue" PDF. Don't change the in-app Reader, See all pages or the 40-page count anywhere in the app.

Server page rules: accept 41 (old builds: grey back, interior 40), 42 (front + 40 + back, interior 40) and 44 (front + title + letter + 40 + back, interior 42). Refuse any other count. The front cover and her 40 pages must not change.

Tests: 44 pages gives interior 42 with p.1 on a right-hand page and the last page on the back panel; 42 and 41 still work as described; 40, 43 and 45 are refused; lulu.ts gets the real interior count; the 4 fixed back layouts keep text at least 0.5 in inside the trim; the letter text matches the 4 lines above exactly.

Prove it with ONE Lulu SANDBOX order of a full 40-page test issue with a photo back cover (Stripe test mode + Lulu sandbox only, Lulu's sandbox test card). Never a live order: if the environment only has live keys, stop and tell me. In the results file: the sandbox job id, the interior page count and cost Lulu returned, and a check of the cover and interior PDFs (back photo to the outer edge, nothing across the spine, back text well inside the edge, front unchanged, title page right, letter left facing p.1).

C. Splash fix (app/_layout.tsx, from the last round): Gate hides the splash only when assetsReady && loaded. If reading saved data fails, loaded stays false and the "We couldn't open your issue" Retry screen stays hidden behind the splash forever. Hide the splash when assetsReady && (loaded || storageError), and also from the ErrorBoundary fallback, so the splash can never stay up over an error screen. Add a test.

Don't touch: Paywall purchase logic, lib/membership.tsx, lib/membershipAccess.ts, lib/billingTerms.ts, onboarding, app/win.tsx, lib/winLoop.ts. In api-server/src/print/, change only what A and B need.
Run typecheck + all tests, give the counts, and list every file you changed.

Save everything. Don't publish.
