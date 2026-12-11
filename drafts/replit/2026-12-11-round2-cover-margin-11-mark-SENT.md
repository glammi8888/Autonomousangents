Round 2. Thank you, the round 1 results file is read and the code checked. Four things left. Write results to artifacts/issue11/docs/2026-12-11-round2.md (a file).

## A2. The last 4 front covers must also pass 0.5 in (PDF only, app unchanged)
Your table: C02 (-0.038 in), X47 (-0.063 in), X49 (-0.035 in) are skipped with an 11-character name, so the name prints PAST the trim, and C00 is skipped. All 25 must pass.
1. C02, X47, X49: in the print-only path, fit the full-width masthead name line to the safe width first (smaller font size for that one line only, same font, centred as now), then apply the uniform group shrink (still >= 0.90). Nothing changes in the app.
2. C00: in the print-only path, normalise its 816 x 1056 coordinates into its 600 x 776 page (one uniform factor 600/816) and then apply the same safe margin. Do not change C00 in the app. In the results file, tell me in one line what C00 looks like in the app today (cropped or not).
3. Re-measure all 25 on generated cover-wrap PDFs, the same way as round 1, with 3 names: "MEGAN", "MEGAN SCOTT", and the longest name the cover editor accepts. Table: layout, name, closest text and wordmark distance to trim (in), edge, shrink. Every row must be >= 0.50 in.
4. Render C02 and X47 with the longest name, before | after, into generated-artifacts/cover-safe-margin/ (JPEG + .b64.txt, same as round 1).
5. One Lulu SANDBOX validation of a 44-page PDF with the C02 cover and the longest name (same environment checks as round 1, validation only, no order). Report ids, status, errors.
6. Update tests/cover-margin-win-loop.test.cjs: no cover may be skipped, for all 3 names.

## C1b. Cover text overlap on the layout covers
Round 1 said C02, C04, X42, X47, X49, W05 and V02 "sit close/layered by design" with "LOVE & ANNIVERSARY" + "The year it started over". Answer per layout, yes or no: does any text line overlap another text line (glyph boxes intersect) in the app render and in the PDF? For any "yes", fix it in the shared layout data or renderer so the lines never overlap (stack or auto-shrink), and add that layout to the test. Report the result per layout.

## D. The round Editor button shows only one "1"
components/Editor.tsx Pulse11 draws assets/images/reference/eleven-mark.png with contentFit="contain" in a box of size*0.21 by size*0.5 inside the 54 pt white circle (also the 44 pt and 30 pt marks in the same file). The owner sees only ONE "1": the mark looks cropped.
1. Find the cause: check the PNG's pixel size and its visible (non-transparent) area, and whether the box aspect cuts the second "1".
2. Fix: both 1s fully visible and optically centred in the circle with even padding, in all 3 places. Keep the circle size, the 44 pt+ tap target, the halo and the glow exactly as they are. If the PNG itself is cut, fix the image (trim to the real mark) rather than stretching it.
3. Proof: measure the drawn mark bounds against the circle at the default size and the largest Dynamic Type (numbers in the results file), plus a test that the mark box keeps the PNG's real aspect ratio.

## Report only, do not change
- The api-server readiness test fails because .replit now says deploymentTarget = "cloudrun" while the print readiness check expects "vm" (Reserved VM, always-on print worker). Do not edit .replit or deployment settings. In the results file, say which deployment type the live app is using now, if you can see it, and what happens to a paid print order while an Autoscale app is asleep.

## Rules
- Do not touch: Paywall purchase logic, lib/membership.tsx, lib/membershipAccess.ts, onboarding, pricing, Stripe checkout, artifacts/api-server/src/print/, .replit, deployment settings, components/StoryShareSheet.tsx, app.json, lib/winLoop.ts.
- No em dashes. No new copy.
- Typecheck 0 for both packages, all tests pass (the .replit readiness test may stay red; say so). List every changed file.
- Main workspace, not a background task.

Save everything. Don't publish.
