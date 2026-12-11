# Front cover safe margin in the print PDF: build check (Dev Lead, Dec 11, 2026)

Megan, Dec 11, word for word: "ok let's definitely fix that pls".
Sent: round 1 drafts/replit/2026-12-11-cover-margin-and-win-loop-SENT.md (part A), round 2 drafts/replit/2026-12-11-round2-cover-margin-11-mark-SENT.md (A2). Replit results: artifacts/issue11/docs/2026-12-11-cover-margin-win-loop.md and artifacts/issue11/docs/2026-12-11-round2.md. Code and tests read with read_app_file.
Skills: vibe-to-pro-ui, anthropic-skills:pdf, graphify (graphs/app).

## Where the fix had to live (scope note)
The print PDF is rendered ON THE PHONE (lib/pdfDocument.ts issueDocument -> layout.toHtml -> expo-print). The server (api-server/src/print/documents.ts) only embeds the flattened page into the Lulu wrap, so it cannot move text. The fix is therefore in the app's print render (lib/layouts/engine.ts print-only option + lib/pdfDocument.ts front cover only). api-server/src/print/ is untouched. Consequence: it reaches customers with the next app build, not with an API republish.

## Acceptance criteria
| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | All 25 covers: text >= 0.5 in from trim, measured on the generated PDF | done | round2.md table: 75/75 rows (25 covers x "MEGAN", "MEGAN SCOTT", longest accepted name) pass, 0 skipped; Chromium --print-to-pdf -> makeLuluDocuments -> pdftotext -bbox-layout + wordmark rect. Lowest: V01 0.511 in (longest name), V02 0.519, C00 0.520, L03 0.521. Before: as low as -0.063 in (X47, name past the trim) |
| 2 | On-brand, not squashed or overlapping | partly | Uniform group shrink 0.90 to 1.00 (most 0.93 to 0.98), font sizes scale with positions, no rewrap; long masthead names on C02/X47/X49 get a smaller size on that one line. Before/after JPEGs exist in Replit generated-artifacts/cover-safe-margin/ (C02, X47, C05, V01, L02 + C02/X47 longest name) but I could not open images through the connector (text only), so the VISUAL-QA look is still owed: Megan or OPS opens those 7 JPEGs in Replit, or a device print preview |
| 3 | Lulu sandbox validation, 0 errors | done | Round 1: interior 1154492 + cover 1154493 NORMALIZED, errors null (L02). Round 2: interior 1154514 + cover 1154515 NORMALIZED, errors null (C02 + longest name). LULU_ENV sandbox, api.sandbox.lulu.com, REPLIT_DEPLOYMENT unset, validation only |
| 4 | All tests pass | done (app) / 1 known red (api) | app 202/202, typecheck 0 + 0; api-server 24/25: print-worker.test.ts:448 readiness expects deploymentTarget "vm", .replit says "cloudrun" (not caused by this change, see below) |
| 5 | Protected files untouched | done | changed files (both rounds): lib/layouts/engine.ts, types.ts, index.ts, defs/C02, C04, X42, X47, X49, W05, V02, lib/pdfDocument.ts, tests, docs. No Paywall, membership, onboarding locks, pricing, Stripe, api-server/src/print/, .replit |

Code evidence: lib/layouts/engine.ts `frontCoverSafeRect`, `computeCoverSafeMargin`, `preparePrintSafeTree`, `PRINT_COVER_MIN_SHRINK = 0.90`, specToHtml option `printSafeMargin` (default off); lib/pdfDocument.ts passes `{ printSafeMargin: true }` only on `coverLayout.toHtml`. Tests: tests/cover-margin-win-loop.test.cjs (safe rect math, all 25 covers x 3 names, default HTML unchanged, only the front cover article wrapped).

## Side effects to know
- C00 is cropped IN THE APP today (816 x 1056 tree in a 600 x 776 page, cut on the right and bottom). Print is now fixed; the app is not (not in scope).
- Megan's overlap bug A also moved the caption line down a few units on 7 layout covers (C02, C04, X42, X47, X49, W05, V02), in the app and the PDF, so "LOVE & ANNIVERSARY" no longer sits on the cover line. That is a small visible change she asked for.

## BLOCKER found on the way (production infrastructure, Megan only)
The live API runs as **Autoscale** (Replit getDeploymentInfo: autoscale; .replit deploymentTarget "cloudrun"), but the print worker is a 30 s in-process timer that expects a **Reserved VM**. On Autoscale, once traffic stops, paid orders stay safely saved but Lulu submission retries, shipping-status polling and file cleanup pause until the next request wakes the app. Print is live since Dec 11. Easiest fix: Megan switches the deployment to Reserved VM in Replit Publishing and republishes (small monthly cost; Megan decides). Agents must not change it.

## What Megan must do
1. Look at the 7 before/after JPEGs in Replit (generated-artifacts/cover-safe-margin/) and say OK.
2. Decide Autoscale -> Reserved VM for the print worker (recommended), then republish.
3. Ship a new app build (EAS) for the cover fix to reach customers; the API republish alone does not carry it.

## Suggestions
- **Recommended: fix C00 in the app too, or hide it from the picker** (what: normalise its coordinates in defs/C00.ts like the print path does · why: users can pick a cover that shows cropped today · effort: one line in the next round, but it changes how C00 looks in the app, so Megan's OK first).
- Add a dev-only "print preview" button that renders the cover-wrap front panel PNG on the phone (what · why: lets Megan see the trim and safe lines herself without Replit · effort: medium).
