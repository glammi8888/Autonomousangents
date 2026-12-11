Three jobs in one message. All are approved by the owner. Read the code first, then build. Write your results to artifacts/issue11/docs/2026-12-11-cover-margin-win-loop.md (a file, not only chat).

## A. Print PDF only: front cover text at least 0.5 in inside the trim
Problem (your Dec 10 audit in docs/2026-12-10-print-cover-letter.md): on 24 of 25 front cover layouts, some text lands under Lulu's 0.5 in safety margin after the cover-wrap scaling (closest about 0.2 in: C02 and X47 lower headline, C05 body, V01 headline).

Goal: in the PDF only, every piece of front cover text and the ISSUE11 wordmark sit at least 0.5 in inside the trim on all 25 cover layouts. Photos and backgrounds still bleed to the edge. The in-app cover (native renderer, Cover screen, picker, Home, Reader) must look exactly as it does now.

Where: the PDF is built on the phone by lib/pdfDocument.ts issueDocument -> layout.toHtml -> specToHtml in lib/layouts/engine.ts. The server (artifacts/api-server/src/print/) cannot move text inside a flattened page, so do not change any file in api-server/src/print/. Add an optional print-only option to specToHtml (default off, so every other caller is unchanged) and pass it ONLY for the front cover article in issueDocument.

Method (recommended, keep the design intact):
1. Safe rectangle in source page units, derived from documents.ts makeLuluDocuments (scale = max(621/612, 810/792), x offset -2.455 pt, 9 pt bleed top/bottom/outer, no bleed at the spine fold): every trim line plus 0.5 in (36 pt after scaling). Compute it from those constants in one helper, with a comment; do not guess.
2. Keep nodes that touch a page edge (full-bleed photo, background colour, gradients, grain, edge bands) at their exact geometry.
3. Draw everything else (text, wordmark/logo, svg, barcode box, stickers, inner photo frames) as one group, scaled uniformly (position and font size together, no re-wrapping) about the centre of the safe rectangle, with the smallest shrink that puts every glyph's ink and the wordmark inside the safe rectangle. Measure ink, not box edges (full-width centred boxes are not a problem by themselves).
4. Keep blend modes and overlays looking the same. If a cover would need a shrink below 0.90, do not change it: list it in the results file with the numbers.
5. C00 (600 x 776 spec with 816 x 1056 coordinates): apply the same if it works; if the mismatch blocks it, list it. Do not change C00 in the app.

Proof (all into the results file):
- Per cover (all 25): closest distance to the trim in inches, before -> after, the edge, and the shrink factor. Measure on generated PDFs: render issueDocument HTML with /repl/tools/bin/chromium --print-to-pdf (sample issue with the LONGEST cover lines each layout accepts, plus a name), pass it through makeLuluDocuments, then measure glyph boxes on the final cover-wrap PDF (pdftotext -bbox-layout or pdfjs) and the wordmark image rectangle. Text = 0 boxes under 0.50 in.
- Images: render page 1 of the cover wrap (front panel) before | after for C02, X47, C05, V01, L02 into generated-artifacts/cover-safe-margin/ as JPEG, 600 px wide, quality ~60. ALSO save each JPEG as base64 text (same name + .b64.txt, under 90 KB each) so it can be reviewed outside Replit.
- One Lulu SANDBOX validation: confirm in the shell that LULU_ENV is sandbox, the sandbox API host is used and REPLIT_DEPLOYMENT is unset. Validate the interior and the cover only (no Stripe charge, no live keys, no order). Report the validation ids, status and errors. If sandbox keys are not available in the workspace, stop and say so; never use production keys.
- Test: a node test that, for all 25 front covers, the print-only option keeps every text box and the wordmark inside the safe rectangle, and that specToHtml without the option returns the same HTML as before (snapshot one cover).

## B. Reconnect the win loop on Home (without undoing the weekly action from Task #40)
The Task #40 merge rewrote app/(tabs)/index.tsx, so the approved v1.1 win loop Home is gone: "I did it" routes to /action-done, the cover-line kicker and "N wks" are gone, and app/win.tsx is unreachable. Design source: attached_assets/ISSUE11_v1.1_win_loop_1796924237536.html (Home hybrid and "You did it!") plus attached_assets/ISSUE11_weekly_action_v2_1796872651108.html for the flow after the win. Do not touch the Issue tab win loop (unlock tick, contact sheet, Read my issue).

1. Home kicker in the 'open' state: "This week's cover line" (shown as a label, like now). Add coverLineLabel to paceUnitCopy in lib/weeklyAction.ts: daily "Today's cover line", weekly "This week's cover line", monthly "This month's cover line", every3days "Your cover line".
2. Count row: "Issue NN · N actions · N of 40 pages · N wks" with N wks = showingUpWeeks(actions) from lib/winLoop.ts (never resets). Keep the existing rhythm toggle behaviour.
3. "I did it" (open and smaller states): success haptic -> markDone -> router.push('/win', { actionId }). Decision: /win REPLACES the lift and keep steps of /action-done; /action-done keeps its next-action picker, milestone surprise, finale and the skipLift path ("See my page" when done without a page stays exactly as it is).
   On /win:
   - Keep = addPage({ source: 'action' }) + linkActionPage (as now), success haptic, plus the milestone haptic it already has. Share appears after Keep (as now).
   - If that Keep fills page 40: go to /finale, as action-done does today.
   - After Keep, the primary button reads "Next" and opens /action-done with a new param step=next (plus kept page number and any pending milestone from pendingMilestone, so the milestone surprise still shows once and markMilestoneSeen still runs).
   - Not now = action stays done, no page, then the same /action-done step=next.
4. Haptics only on wins: I did it, Keep, the milestone. No haptic on navigation taps (Next, Not now, Change photo).
5. Tests: Home's "I did it" routes to /win (not /action-done) after markDone; the 'open' kicker uses coverLineLabel; the count row includes showingUpWeeks; /action-done honours step=next and still honours skipLift; Not now on /win adds no page.

## C. Two onboarding bugs the owner reported (fix ONLY these; onboarding screens, order and copy stay locked)
C1. Text overlap on the cover preview ("We've started your magazine.", Build.tsx Started, components/launch/MagazineCover.tsx). A 2-line lead topic ("LOVE & ANNIVERSARY") overlaps the cover line ("The year it started over") because the story Text uses a fixed top (146.9 + rest.length * 22) that assumes a 1-line lead. Fix: put lead topic, the other topics and the story in ONE flowing column so the story always sits below the title whatever its length; keep sizes, fonts and positions identical when the lead fits on 1 line. Lead max 2 lines (auto-shrink if longer). Then check the layout covers in lib/editor/cover.ts / magazineCover (in app and in the PDF) for the same 2-line-title overlap, and confirm part A's safe margin still passes. Test: a 2-line lead plus a cover line gives no overlap (MagazineCover layout math, and the PDF cover for the layout covers).
C2. "Pick your icon." (IconPicker, lib/appIcons.ts setAppIcon): every tap shows "App icon · Your icon couldn't change. Please try again." on web preview and Expo Go.
  1. Check the real iOS setup: plugins/withIssue11Icons.js registers all 8 alternate icons (Issue11Glitter, Glow, Blur, Tinsel, PlasticWrap, Shimmer, WordmarkWhite, plus default for Wordmark), the image files exist, the names match NATIVE_NAMES, and the Issue11Icons native module is created in a dev/EAS build. Report what you find in the results file.
  2. Unsupported (web, Expo Go storeClient, module missing, or supportsAlternateIcons false): save her choice quietly, keep it shown as selected, no alert, she continues.
  3. Only a real failure on a supported iPhone shows an alert, worded: "App icon" / "Your icon couldn't change on this phone. Your choice is saved." (no "Please try again").
  4. Test: the unsupported path returns without calling Alert.alert and the choice stays saved.

## Rules for all
- Do not touch: Paywall purchase logic, lib/membership.tsx, lib/membershipAccess.ts, onboarding (except the two C fixes: MagazineCover.tsx stacking and lib/appIcons.ts / IconPicker error handling), pricing, Stripe checkout, anything in artifacts/api-server/src/print/ (Lulu order flow included), the native layout renderer.
- No em dashes in any copy. New copy only as written above.
- Typecheck 0 for both packages, all tests pass (app + api-server). List every changed file in the results file.
- Do this in the main workspace, not a background task branch. Tasks #45 and #46 own components/StoryShareSheet.tsx, app.json and lib/winLoop.ts: do not edit those three files (read them only).

Save everything. Don't publish.
