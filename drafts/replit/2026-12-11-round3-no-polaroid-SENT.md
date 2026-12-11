Round 3 (last, small). The owner's rule, repeated today: no Polaroid on the "I did it" flow. The approved look is full bleed, her own photo, story style (app/win.tsx as it is now). Write results to artifacts/issue11/docs/2026-12-11-round3.md (a file).

1. Action pages never get a Polaroid-style layout. In lib/editor/planner.ts, exclude K02 (Polaroid wall), K01-L/K01-R (Scrapbook) and W10-L/W10-R (Photo Album) from planPage and shortlistLayouts when the page source is 'action' (the /win Keep path through addPage, and the action-done keep step including "Change layout"). Everywhere else (maker, layout gallery) they stay available. Put the excluded ids in one exported constant.
2. Guard test (new file tests/no-polaroid-win-flow.test.cjs) that fails if the Polaroid look comes back in the "I did it" flow:
   - app/win.tsx keeps the action photo full bleed (StyleSheet.absoluteFill + contentFit="cover") and has no rotate transform, no white border around the photo and no caption strip under it;
   - app/action-done.tsx, app/win.tsx and every component they import (including components/StoryShareSheet.tsx, read only) do not import or render K02/K01/W10 or any component or style named polaroid, and use no rotate transform on a photo;
   - for a 1-photo action page, planPage and every entry of shortlistLayouts (source 'action') return none of the excluded ids.
3. Do not edit components/StoryShareSheet.tsx, app.json or lib/winLoop.ts; do not touch Paywall, lib/membership.tsx, lib/membershipAccess.ts, onboarding, pricing, Stripe, artifacts/api-server/src/print/, .replit or deployment settings. No new copy, no em dashes.
4. Typecheck 0 for both packages, all app tests pass (the .replit readiness test may stay red; say so). List every changed file.

Save everything. Don't publish.
