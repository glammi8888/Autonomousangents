# Onboarding fixes, SENT (Dec 8, 2026)

Sent by Dev Lead with update_app_using_prompt after ask_question confirmed idle ("No — idle, with no Replit Agent task running or queued right now."). Replit phase after send: "updating". turnId 01a256f0-9abe-76da-8636-522dbf149154.
Why: Megan, Dec 8: "None of my criticisms have gone through" + "Ok send the fixes right now" (relayed by OPS). Analysis: drafts/replit/2026-12-08-onboarding-fidelity-check.md.
Not included on purpose: A19 photo crop (waits on Megan), paywall changes (no routing bug found; payments area).
Note: A38/B15, A39/B16, B11 solid black follows the OPS "black stage" rule (Megan named A07, A24, A28, A36); easy to revert.

```
ISSUE11 onboarding fixes. ONE update. Layout, loading and dev-only fixes only. Do NOT change any copy, screen order or onboarding logic. Do NOT touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, RevenueCat, entitlements, purchase/Restore, or any print, Stripe or Lulu code (api-server print routes, lib/printOrder.ts, app/print.tsx). Megan tests on an iPhone: check every item on iOS, not only on web.

1. TOP PRIORITY. The name on the magazine cover is cut off at the top on iPhone (Megan: "Name on the magazine is cropped"). components/launch/MagazineCover.tsx, "The cover star" name Text (used on A03/B03, A07/B07, A28/B10, B11, A38/B15, A39/B16, the 40x52 mini cover in PaperTop, and every Home/Issue cover). Today lineHeight is 63.6k*0.86, below the font size, plus textTransform uppercase and adjustsFontSizeToFit.
- Render name.toUpperCase() in JS; remove textTransform.
- lineHeight at least 1.0x the font size (never lower). Keep the name's baseline where it is now (adjust bottom/marginBottom), add paddingTop if Inter Tight's ascent needs it.
- numberOfLines={1}, adjustsFontSizeToFit, minimumFontScale 0.4, box width = cover width - 11.5k left - 60k barcode column.
- No overflow:hidden on a parent that cuts the glyphs (the cover's own frame may clip only the photo).
- Leave at least 6pt between the name and the barcode: reserve 66k on the right instead of 60k (today the gap is under 1pt).
Acceptance: "MIA", "MEGAN", "ALEXANDRIA" and a 24-character name show in full, no top, bottom or side clipping, at 375, 390 and 430pt widths, on the iOS simulator. The ISSUE11 masthead stays fully visible.

1b. The "Hi {name}. Your cover's waiting." pill on A03/B03 must sit under the date row and never touch the ISSUE11 masthead (Intro.tsx Reward, top 150*(w/280) today). Megan's phone still shows it on the logo, most likely an old bundle. Prove it on the iOS simulator (375, 390, 430pt): pill top below the date row, logo fully visible. Make sure Expo Go serves this new bundle (no stale cache).

2. Text and image appear together on every slide (Megan: "There is a lag between text and image").
a. kit.tsx RevealProvider: one reveal per screen for everything: photo, text, buttons, TopChrome, the A01 logo and progress bar. Wrap the Pain screens' (Intro.tsx A13-A18) text and buttons in RevealView too (today only their photo waits).
b. Stage screens: after item 11 there is no stage image, so they reveal at once on solid black (nothing to wait for).
c. Cap 300 ms instead of 600.
d. PhotoBg: transition 0. The reveal fade (180 ms) is the only fade, so text and image move together.

3. Every slide's image is instant (Megan: "The images are loading slowly between every slide").
a. Resize every photo in assets/launch to a longest side of max 1800 px, JPEG quality 80, same file names. Write before/after KB per file in attached_assets/testing_screenshot/2026-12-08/EVIDENCE-NOTES.md.
b. During the splash (app/_layout.tsx preloadFirstPaint, keep the 3 s cap): load the A01-A04 and B01-B04 photos and the logos; then keep loading every other onboarding photo in flow order in the background. Use Asset.loadAsync, then expo-image Image.prefetch(localUri, 'memory-disk'), and pass expo-image the local file uri, so it never fetches the same image again from the dev server.
c. LaunchOnboarding.tsx: prefetch the next 3 screens with the same helper, including the A26/A27 vision images.

4. Readability, layout only (Megan: "readability"). Keep her font sizes, colours, line heights and tracking.
a. Dynamic Type: MagazineCover text allowFontScaling={false} (the cover is a fixed-size object). Onboarding Hd maxFontSizeMultiplier 1.2, Lbl/Sub/Opt/Chip/Btn 1.4. At the largest iOS text size no text may overlap, clip or leave the screen (BleedScreen and PaperScreen already scroll).
b. No text truncated: check every onboarding headline and answer at 375pt wide breaks like the HTML (fix with maxWidth, never by shrinking type).

5. Dev-only member preview reachable on a phone (Megan approved Dec 5: dev builds only, __DEV__, stripped from release; paywall/RevenueCat untouched). In lib/devMemberPreview.ts keep today's checks and add an in-memory toggle with a subscribe hook so useMemberAccess() re-renders. Inside if (__DEV__) only, show a small "Dev: member preview on/off" text button at the bottom of components/LimitedPreview.tsx. Never write it to storage, never change membership state. Re-run the production-strip test: no sentinel in a release bundle.

6. Payoff + Reward background. Megan changed her own design, Dec 8: "Either all black or a blurry image" (and all black on 3 screens since). On A07/B07 Payoff ("Your Issue is already taking shape."), and on A03/B03 Reward, solid black #0B0B0B (done by item 11). The cover reflection keeps fading into #0B0B0B.

7. Early onboarding covers have NO photo (Megan, Dec 8: "the cover shouldn't have an image on it yet"). Today coverOf(c) falls back to DEFAULT_COVER_PHOTO (a model photo) whenever she has not added her own. Change components/launch/types.ts coverOf: blank: true when c.state.coverPhoto is empty and the style is 'photo'. Red and Noir styles stay as they are. Result on A07/B07 Payoff: the blank cream paper cover like A03, with the ISSUE11 masthead in ink, the date row, the topic cover lines (e.g. MY OWN THING, GLOW-UP, MONEY & FREEDOM), the INSIDE list, THE COVER STAR and the name, all in ink. The same applies to every onboarding cover before she adds her own photo (A28/B10): the PaperTop mini cover on A05-A35 and B05-B14, A28/B10 until a photo is picked, B11, A38/B15, A39/B16. Her photo shows only once she adds one. Do not change covers outside onboarding (Home, Issue) in this update.

8. Readability on photo question screens (Megan, Dec 8, on A12: "Readability issue here"). Applies to every screen with white text on a photo: A01/B01, A04/B04, A08, A10, A11, A12, A19, A20, A21 (bottom pills over white fabric), A22, A25, and the no-scrim ones A02/B02, A32, A37.
- Scrim: keep the existing SVG scrim (kit.tsx SCRIMS, already 88% black at the bottom) and make sure it renders on iOS. On fade "none" screens (A02/B02, A08, A32, A37) add a bottom-up black scrim: 0 at 35% of the screen height, 70% at the bottom.
- Answer pills (kit.tsx Opt, glass Btn, glass/dark Chip): dark glass rgba(0,0,0,0.45) + BlurView intensity 30, 1px rgba(255,255,255,0.25) border, white text weight 600. Selected stays white.
- Headline and label: kit shadowText on the Ask screens (A12, A19, A21, A22), as on A02.
- Must hold on web AND iOS: the dark fill is a plain View background (works without BlurView); BlurView is extra on iOS only. Screenshot A12, A19, A21 in the web preview AND the iOS simulator.
Acceptance: 4.5:1 on every word, measured on the lightest part of each photo, on the iOS simulator. Write the numbers in EVIDENCE-NOTES.md.

9. A24 "You can't control the outcome..." (Megan, Dec 8: "background should be all black here"). Intro.tsx HowItWorks: remove the PinkBloom bg (the plum curved panel, which also overlaps "04 Proof" and its divider). Whole screen solid #0B0B0B. Keep the pink "YOUR ISSUE + YOUR ACTIONS = YOUR WAY THERE" label and the white "Build my Issue" button. The mini cover top right follows item 7 (blank cream, no photo).

10. A28/B10 "Make it your cover." (Megan, Dec 8: "background is ugly, needs to be all black or something else. Also magazine shouldn't have a cover yet on that screen either").
- Solid #0B0B0B background (item 11).
- Cover: no stock photo. Until she adds a photo: "Over a photo" = blank cream cover with ink text (item 7); Cream on Red and Noir as designed. The moment she adds and taps a photo, the cover shows HER photo live. No stock or editorial photo on any onboarding cover at any step (remove the DEFAULT_COVER_PHOTO fallback from every onboarding cover).
- Spacing: the horizontal photo ScrollView must not stretch (flexGrow: 0, as on the Vision filter row). HTML: label 452, photo row 476 to 560, then Style 20pt below. No big empty gap.

11. Black stage everywhere (Megan, Dec 8, 4 screens: Payoff "Either all black or a blurry image", A24 "background should be all black here", A28 "background is ugly, needs to be all black", A36 "same here. Ugly background"). Every stage screen becomes solid #0B0B0B (L.stage): remove DarkStage and assets/launch/stage-bg.webp usage entirely (drop the `stage` prop and the DarkStage import; delete stage-bg.webp from the FIRST_PAINT preload in app/_layout.tsx). Screens touched: A03/B03 Reward, A07/B07 Payoff (Intro.tsx); A28/B10 CoverScreen, A36 Editor, A38/B15 Loading, A39/B16 Started, B11 CoverLine (Build.tsx); A24 HowItWorks PinkBloom (item 9). A33 Day1 is already a flat #0C0E0D: leave it. Photo screens are unchanged. On A36 keep the white 11 circle and only the thin 2px ring (rgba(246,170,198,0.6)); remove the 40px and 90px pink glow layers. List every file and screen you changed in EVIDENCE-NOTES.md. No copy change.

Then restart the expo workflow so the preview serves the latest code (Megan's preview still shows pre-Dec 5 code: the A03 pill on the logo and clear A12 pills).

Checks: typecheck, artifacts/issue11/tests, scripts/security-dependencies.test.cjs, protected SHA-256 unchanged. Screenshots at 390x844 of A01, A02, A03 (names "Mia" and "Alexandria"), A07, A12, A13, A19, A21, A24, A28, A36, A39, in the web preview and, where you can, the iOS simulator, next to design/onboarding/final-2026-12-03 HTML. One line per item in EVIDENCE-NOTES.md. Save everything. Don't publish.
```
