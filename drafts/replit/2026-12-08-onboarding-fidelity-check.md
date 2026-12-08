# Onboarding fidelity check (Dec 8, 2026)

Dev Lead, read-only. Nothing sent to Replit (coordinator HOLD, Dec 8: Megan answered "No" to the summary; clarifying first).
Trigger, Megan Dec 8: "The app doesn't look like what i designed at all", "the corrections I made about the onboarding haven't been fixed", "The images are loading slowly between every slide", "There is a lag between text and image".
Skills: expo-native-ui, react-native-best-practices. Map: graphs/app/GRAPH_REPORT.md. Rules: design/VISUAL-QA.md.
App: "ISSUE11 Final" (5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc), timeUpdated 2026-12-08T16:19:54Z (the auto-print r2 round). Files read today in `artifacts/issue11/`: `components/launch/Intro.tsx`, `Build.tsx`, `kit.tsx`, `shells.tsx`, `MagazineCover.tsx`, `types.ts`, `components/LaunchOnboarding.tsx`, `lib/stageRhythm.ts`, `lib/launchAssets.ts`, `lib/preload.ts`, `lib/devMemberPreview.ts`, `package.json`, `app/write.tsx`, `app/closeup.tsx`.

## Were the Dec 5 fixes ever sent?
Yes. The Dec 5 fix list (marked NOT sent in `2026-12-05-onboarding-screens-2-3-check.md`) went out as item A8 a-i of fidelity round 1 (`drafts/replit/2026-12-05-fidelity-round1.md` L30-39, sent ~02:00 UTC Dec 5). Round 1 check graded it done (`2026-12-05-fidelity-round1-check.md` L22). Today's code still has it.

## The 9 bugs + 2 iPhone items (current code)

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | "Hi name" pill over the masthead | FIXED | `Intro.tsx` Reward: `top: 150 * (w / 280)` (logo ends at 82.7k, date row 86.5k) |
| 2 | Back button over the cover | FIXED (A03) · matches design (A07) | Reward cover top = `ins.top + 72` (`shells.tsx`) `- 6` = ins.top+66, back circle ends ins.top+62 (`kit.tsx` TopChrome). Payoff `marginTop: -22` = ins.top+50 = the HTML (A07_Payoff top 100, left 55): the HTML itself puts the back button over the cover corner, so this matches her design |
| 3 | Big gap under the cover | FIXED | Reward `<View style={{ height: 34 }} />` (flex spacer gone) |
| 4 | Long names run off the pill | FIXED | pill `maxWidth: width - 48`, `numberOfLines={1} adjustsFontSizeToFit` |
| 5 | A02 photo position | FIXED | NameScreen `PhotoBg position="55% 40%" scale={1.23} shiftY={-190}` |
| 6 | KeyboardAvoidingView re-crops A02 | FIXED | `LaunchOnboarding.tsx` has no KeyboardAvoidingView; `shells.tsx` ScrollView `automaticallyAdjustKeyboardInsets`, photo stays outside the ScrollView |
| 7 | Part B progress one step behind | FIXED | `types.ts` `Math.min(1, Number(screen.slice(1)) / 14)` |
| 8 | Dark StatusBar on dark screens | FIXED | `shells.tsx` BleedScreen `<StatusBar style="light" />`, PaperScreen `dark ? 'light' : 'dark'`; Welcome, Pain, Vision light; PermissionShell dark |
| 9 | Cover name clipped at the top | NOT FIXED | `MagazineCover.tsx` name Text: `lineHeight: 63.6 * k * 0.86` (below the font size) + `textTransform: 'uppercase'` + `adjustsFontSizeToFit`. On iOS a line height under the font size cuts the top of capitals. This most likely IS Megan's Dec 5 words "the name is cropped on the top of it" (we read it as the pill bug) |
| i1 | "Hi megan." lowercase | FIXED | Reward `said = name[0].toUpperCase() + name.slice(1)`. Started "{name}'s first Issue" uses the raw name but sits in `Lbl` (uppercase), so it shows correctly |
| i2 | Blank cream cover on A03 | OK (matches design) | `MagazineCover blank` |

## Other onboarding corrections since Dec 3
| Item (Megan) | Status | Evidence |
|---|---|---|
| Dec 4 "lack reading visibility" / "very first screen": scrims on photo screens | FIXED | `kit.tsx` `SCRIMS` drawn with react-native-svg stops |
| Dark glass answer pills | FIXED | `kit.tsx` Glass `fill = L.black45, blur = 22` |
| "look cheap": A03/A36/A39 stage | FIXED | `kit.tsx` DarkStage = `assets/launch/stage-bg.webp` |
| Tall-iPhone dead gaps | FIXED | `lib/stageRhythm.ts` + BleedScreen spacer |
| "background images load after the text" (Dec 4) and Dec 8 "lag between text and image" | PARTLY | `kit.tsx` RevealProvider fades text + photo together, BUT: (a) Pain A13-A18 text is not inside RevealView, so it shows at once and the photo pops in later; (b) stage screens (A03, A07, A28, A36, A38, A39, B11) never register, so text shows on black before `stage-bg.webp` paints; (c) the 600 ms cap lets text show on an empty background when the photo is slow; (d) PhotoBg's own `transition={150}` adds a second, separate fade; (e) TopChrome, Welcome logo and Bar sit outside the reveal |
| Dec 8 "images are loading slowly between every slide" | PARTLY | Photos are bundled (`lib/launchAssets.ts` require map, 64 files). Preload exists but only for the next 2 screens (`LaunchOnboarding.tsx` `nextScreens`) and only via `Asset.loadAsync` (`lib/preload.ts`), which downloads the file but does not warm expo-image's own cache. In Expo Go every bundled image comes over the Replit tunnel, so each slide waits. Resize to max 1290 px was never confirmed (round 1 F1 partly, round 2 1.3 missing; file sizes not visible through the connector) |

## Fidelity rounds 1-6 still in the code? (spot-check)
Yes. `app/write.tsx` footer `paddingTop 7`, `marginTop: 31`, `Math.max(... + 46, 62)`, Pill `height: 56` (round 6 item 3); `app/closeup.tsx` `<AppTabBar active="explore" />`, `Editor ... bottom={88}`, See all → `/(tabs)/explore` with `q` (round 6 item 6); `kit.tsx` scrim/glass/stage (round 1); `lib/stageRhythm.ts` (round 2); `lib/devMemberPreview.ts` with `EXPO_OS === 'web'` guard (round 6 item 2).
Auto-print rounds (Dec 6-7) touched only print files per their checks: `api-server` print routes, `lib/printOrder.ts`, `app/print.tsx`, `app/(tabs)/issue.tsx` (order button), `app.json`, `package.json`; protected hashes PASS. No onboarding or design file was in scope, and the onboarding code read today matches the round 1-6 state.

## Cause: why Megan sees "not my design"
Evidence points to her viewing an OLD bundle or the non-member view, not to missing code:
- 8 of 9 bugs and both iPhone items have been in the code since Dec 5 ~02:50 UTC and are still there. If she still sees the pill over the logo, she is on a bundle older than that.
- Dec 5 lesson: her screenshots already showed copy that was not in the code (stale Expo Go bundle).
- The old project "ISSUE11 mobile app" was deleted Dec 4 (lessons), so that is not it, unless an old TestFlight build from it is still installed.
- In Expo Go she is always a non-member, so after onboarding she sees LimitedPreview, not the designed Home/Issue/Explore/You. The dev member preview is NOT reachable on her phone: `lib/devMemberPreview.ts` turns on only with `EXPO_PUBLIC_DEV_MEMBER_PREVIEW=1` (the `dev` script in `package.json` does not set it) or a `?memberPreview=1` web URL.
- Real, open issues she can see on any build: cover name clipping (bug 9), text/image lag and slow slides (above).

Verify with Megan (one question): where is she looking (Expo Go via the Replit QR, or TestFlight, and which build number/date)? Telltale for a current bundle: on screen 3 the black "Hi Megan." pill sits under the date row, below the ISSUE11 logo.

## Megan's screenshot, Dec 8 10:29 (A03): "Name is cropped on the top part of the font"
| What it shows | Verdict | Evidence |
|---|---|---|
| "MEGAN" capitals sliced flat at the top | Bug 9 CONFIRMED on a real phone, still in today's code | `MagazineCover.tsx` name `lineHeight: 63.6 * k * 0.86` < fontSize (her HTML uses line-height 0.82, which doesn't clip in a browser but does on iOS) |
| Pill on the ISSUE11 masthead | Her build is NOT today's code | Today the pill is absolute at `top: 150 * (w / 280)` = 150pt from the cover top (the only onboarding path: `app/_layout.tsx` Gate → `LaunchOnboarding` → `Intro.tsx` Reward; no `.ios.tsx` variants in `components/launch/`). The logo ends at 82.7pt and the date row at ~97pt, so in this code the pill cannot touch the logo. Before Dec 5 it was at `top: 34*(w/280)`, which is exactly the masthead. |
| "Hi Megan" capitalized | Not evidence either way | the name field has `autoCapitalize="words"`, so iOS capitalizes as she types |
| "MEGAN" very close to the barcode | Real in today's code too | name column ends 60k from the right; barcode is 50.6k wide + 10.2k inset = 60.8k, so the gap is under 1pt |
| Back button clear, cover starts high; label right under the cover | Can't tell builds apart from this; both are plausible in the old code on her phone size | |

**Decision:** the pill position is the hard number, and it says her phone runs a bundle from before Dec 5 ~02:50 UTC. Bug 9 (and the barcode gap) are real in every build. So: (1) she reloads to today's bundle (close Expo Go fully, re-open from the Replit QR; or install the newest TestFlight build), (2) we fix bug 9 + the barcode gap. Bug 1 needs no code change; the message asks Replit to prove it on the iOS simulator.

## Megan's A12 screenshot, Dec 8 ("Readability issue here")
Her screenshot shows clear glass pills with a thin white border on a light photo. Today's code already has dark pills: `kit.tsx` Opt unselected = `Glass` with `fill = L.black45` (rgba(0,0,0,0.45)) + `blur = 22` + 1px `L.white30` border, and A12 (`Intro.tsx` Ask → PhotoBg default fade "bottom") has the SVG scrim, 88% black at the bottom. Clear white glass (14%) was the pre-Dec 5 code. **So her phone runs a pre-Dec 5 bundle; this screenshot and the A03 pill both prove it.** Item 8 still goes in the message as a safeguard (stronger blur, a scrim on the no-scrim screens, shadow on the Ask headlines, measured contrast on iOS).

## Megan's A19 screenshot, Dec 8 ("same here")
- Readability: covered by item 8.
- **The vertical white and dark lines are in the photo itself, not a rendering seam.** `assets/launch/857c6578eaf50ef7d4c49d77e9f9b86f.jpg` (1232x928, our copy: `design/onboarding/final-2026-12-03/assets/857c6578eaf50ef7d4c49d77e9f9b86f.jpg`) is a scanned magazine double page. The lines are the center fold. At `position="40% 50%"` (`Intro.tsx` Stopping) the screen shows about 26% to 61% of the photo's width, so the fold (~50%) lands about 270pt from the left, right through the pill text.
- **The flat pink strip at the bottom is the scan's page margin**, with the page number "021", not a PhotoBg gap. `kit.tsx` PhotoBg is already `StyleSheet.absoluteFill` + `contentFit="cover"`; the strip is about 5% of the image height, about 45pt on screen. Her HTML has `transform: scale(1.12); transform-origin: 50% 100%`, which keeps the bottom edge, so the strip is in her design too.
- Options for Megan (not in the message yet). **Recommended: crop the file** (cut the bottom page margin, keep one page) and set the position to "80% 50%": the right half of the lips, nose and eye, clear of the fold and the small text top right. Alternatives: a different photo, or code only (`scale 1.12` with the origin at the top, which pushes the pink strip off screen but keeps the fold in view).
- The other onboarding photos may be scans too: worth a VISUAL-QA pass for folds, page numbers and readable text before submission.

## Web preview vs iPhone (coordinator challenge, Dec 8)
Megan's screenshots have a phone frame and a refresh icon: Replit's workspace preview, which runs the Expo web dev server (`.replit-artifact/artifact.toml` development `pnpm ... run dev`), or the published web build (production `run build` + `serve`, built at the last publish).
- **Answer pills on A12, A19, A21 are all `kit.tsx` Opt** (`Intro.tsx` Ask → `Opt`). Unselected Opt = `Glass`. On web the BlurView is skipped (`Platform.OS === 'ios'` only), but the dark fill is a plain absolute View with `backgroundColor: rgba(0,0,0,0.45)`, which react-native-web renders. So today's code gives every unselected pill the same 45% black on web and on iOS. Her A21 (top 2 dark over the black coat, bottom 3 clear over white fabric) fits clear glass everywhere, darkened only by the coat behind it: that is the pre-Dec 5 14% white glass.
- **Reward pill:** `top: 150 * (w / 280)` scales with the same w as the cover and its logo (logo 8.9k to 82.7k), so at any width, on web or iOS, the pill is under the date row. A wrong w cannot put it on the logo.
- **Verdict (definitive on the code, not on the viewer):** today's code cannot render either screenshot on any platform. The preview she is looking at serves an old bundle: a stopped or stale dev workflow, or the published web build from her last publish. I couldn't confirm which: two read-only ask_question calls (git log; publish date and workflow state) both timed out at 60 s.
- **How to confirm in 1 minute:** in Replit, restart the "expo" workflow and hard-refresh the preview (or open the dev URL in Expo Go), then reopen A03: the pill should sit under the date row. If she views a published URL, it stays old until the next publish (Megan's call; we never publish).
- A24 plum panel and the A28 glow exist in today's code too, so items 9 and 10 are real either way.

## Paywall after onboarding (Megan, Dec 8: "Then after onboarding there should be a paywall")
Read-only. Today's code has no routing bug. The paywall opens right after onboarding on web, Expo Go and iPhone:
1. A39/B16 Started "See my sneak peek" → `c.finish()` (`components/launch/Build.tsx` Started) → `lib/useLaunchController.ts` `finish`: `await store.finishLaunch(); if (!membership.member) membership.openPaywall();`.
2. `lib/store.tsx` `finishLaunch` sets `launch.completedAt` → `lib/launchFlow.ts` `launchRequired` returns false → `app/_layout.tsx` Gate stops rendering LaunchOnboarding and renders the Stack plus `<Modal visible={!membership.member && membership.paywallOpen}>` with `<Paywall>`. The Gate effect `openIfDue` (`paywallDue`, every 7 days) would also open it.
3. On web and in Expo Go RevenueCat is off (`lib/membership.tsx` `available` = iOS + not Expo Go + an `appl_` key), so `member` is false and the paywall still shows, as the designed C01 with "Plans didn't load / Check your connection and tap Retry" and a Retry button (`components/Paywall.tsx` `notReady`). It never skips to LimitedPreview. LimitedPreview shows only after she taps Close.
4. A TestFlight build with the RevenueCat key and the "default" offering shows C01 with store prices; if offerings fail, the same Retry state.
- Only way it does not show in today's code: `finishLaunch` throws ("Your issue is not ready yet. Please try again.", shown under the Started rows) when the cover, page 1 or the action was not prepared. Then she stays on Started.
- So if her preview goes from onboarding straight to Home, it again points to an old bundle (the Dec 3 paywall update was not in the build on Dec 4: lesson). No item 12 added (no routing change needed; payments area).
- Flag for Megan (Paywall.tsx is protected): the paywall cover falls back to `DEFAULT_COVER_PHOTO`, a stock model photo, when she has no cover photo. That conflicts with her Dec 8 rule "covers only ever show her own photos". Changing it needs her OK on a protected payments file.

## Why it matched "1:1" on Dec 5 and not on her phone (Megan: "why not this time???")
- **Not a regression.** Every round 1-6 telltale is in today's code (table above). Later rounds stayed out of onboarding: the maker update added `lib/layouts/`, `app/maker.tsx`, `lib/editor/`, an Issue-type row in `app/(tabs)/issue.tsx` and small Home/Issue/Journal heading tweaks (`2026-12-05-maker-check.md` item 8); the print rounds (Dec 5-7) changed print files and the Order button only, protected hashes PASS each time. Images are still bundled (`lib/launchAssets.ts` require map), fonts are still Inter Tight (`constants/colors.ts` F). One read-only ask_question for the git log timed out (60 s), so this rests on code reads + the check docs, not git.
- **"1:1" was never proven on an iPhone.** Rounds 1-6 were graded from Replit's web screenshots at 390x844 (react-native-web) plus code. On web, `MagazineCover.tsx` measures the name with a canvas and shrinks it, so the name looks right; on iOS it relies on `adjustsFontSizeToFit` with a line height below the font size, so the top of the name is cut. Same for image timing: web loads from the browser cache, her phone loads every bundled image over the Replit tunnel in Expo Go.
- **Her phone also showed an older bundle on Dec 5** (lesson, Dec 5). If she still sees the "Hi" pill over the logo, she is on a bundle from before Dec 5 ~02:50 UTC.
- Plain answer: (1) cover name = never fixed (we misread her Dec 5 words as the pill bug); (2) image/text lag = partly fixed, worst in Expo Go; (3) the other 8 bugs = fixed in code, so if she still sees them, it is an old build on her phone.

## Readability pass (Megan Dec 8: "lack of text visibility in some places", "readability")
Dec 5 findings still open vs fixed (`2026-12-05-polish-readability-check.md`):

| Dec 5 finding | Now | Evidence |
|---|---|---|
| 1-3 photo screens: no scrim, white-glass pills | FIXED | `kit.tsx` SVG `SCRIMS`; Glass black45 + blur 22 |
| 4 A39 cover lines | FIXED | `MagazineCover.tsx` `ts` text shadow on photo covers |
| 5 A36 consent line | FIXED | `Build.tsx` Editor `L.white70` on the stage PNG |
| 6 tab bar inactive grey | FIXED | `AppTabBar.tsx` `C.grey`, 11pt |
| 7 Journal header | FIXED | `journal.tsx` gradient `[shadeSoft, clear, shade, shade]` + `shadowText` |
| 8 You header | not re-read today (round 2 graded it) | |
| 9 A09 names #B0B0B0 (1.95:1) | OPEN, her design value (A09 HTML `color: #b0b0b0`) | suggestion |
| 10 A23 strike #9A9A9A (2.53:1) | OPEN, her design value (A23 HTML `#9a9a9a`) | suggestion |
| Pain "That's me" quote #9A9A9A | FIXED | `Intro.tsx` Pain `L.subtle` |
| Started page stack | FIXED | `Build.tsx` rgba layers, opacity 1, boxShadow |

New, from today's read:
- **Photo screens with no scrim by design** (fade "none": A02/B02 Name, A08 Feel, A32 Action, A37 Bridge): white text relies on `shadowText` (black 35%, radius 10) only. Her design has no scrim here, so this is a suggestion, not in the message.
- **Text under 13pt** (all match her HTML: labels 11px, A33 day names 11px, A38 cover 6.5-8.9px): `Lbl` 11pt, CoverScreen "Add up to 10" 12pt, privacy line 12pt, Day1 day names 11pt white45 (~4.3:1, under AA), Loading pending lines white45 17pt (~4.4:1). Raising them changes her design: suggestion.
- **Dynamic Type:** no `maxFontSizeMultiplier` anywhere in onboarding; at the largest text sizes the cover labels (fixed-size cover) and the masthead row can overlap and headlines get very large. Layout-only fix, in the message (item 4).
- Not audited: the floating 11 button over tab text (needs screenshots), Reader, Focus.

## Paste-ready Replit fix message (NOT sent, HOLD)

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
b. During the splash (app/_layout.tsx preloadFirstPaint, keep the 3 s cap): load the A01-A04 and B01-B04 photos, stage-bg.webp and the logos; then keep loading every other onboarding photo in flow order in the background. Use Asset.loadAsync, then expo-image Image.prefetch(localUri, 'memory-disk'), and pass expo-image the local file uri, so it never fetches the same image again from the dev server.
c. LaunchOnboarding.tsx: prefetch the next 3 screens with the same helper, including stage screens and the A26/A27 vision images.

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

Checks: typecheck, artifacts/issue11/tests, scripts/security-dependencies.test.cjs, protected SHA-256 unchanged. iOS simulator screenshots of A01, A02, A03 (names "Mia" and "Alexandria"), A07, A13, A36, A39 at 390x844, next to design/onboarding/final-2026-12-03 HTML. One line per item in EVIDENCE-NOTES.md. Save everything. Don't publish.
```

After it lands, verify: `MagazineCover.tsx` name uses `toUpperCase()`, right reserve `66 * k`, no `textTransform` on the name, lineHeight >= font size, `minimumFontScale={0.4}`; `kit.tsx` cap `300`, PhotoBg/DarkStage `transition={0}`; Pain inside RevealView; `lib/preload.ts` uses `Image.prefetch`; `maxFontSizeMultiplier` in kit.tsx; `devMemberPreview.ts` toggle inside `__DEV__`; protected hashes; no `DarkStage`/`stage-bg` left in `components/launch/` or `app/_layout.tsx`; A36 has only the 2px ring; `types.ts` coverOf sets `blank` when there is no coverPhoto.

## Suggestions
- **Readability where her own design is low contrast (Megan's OK):** A09 unselected names #B0B0B0 → #8A8A8A (3.1:1, 30pt); A23 struck lines #9A9A9A → #6B6B6B (4.8:1); A33 day names and A38 pending lines white45 → white65; on A02/A08/A32/A37 the same soft bottom scrim as A04 (or a stronger text shadow, black 55%); labels 11pt → 12pt. Small, one Replit item each once she says yes.
- **Megan tests on a TestFlight build, not Expo Go** · release builds bundle images locally and are the real App Store experience; Expo Go over the Replit tunnel exaggerates slow images and can keep stale bundles · Megan builds (no credits). **Recommended**: it is also the build Apple will review.
- Before every Megan test, tell her the telltale to look for (screen 3 pill under the date row) so a stale bundle is caught in 5 seconds · free.
