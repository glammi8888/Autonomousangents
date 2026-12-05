# Onboarding screens 2 and 3: code vs design check (Dec 5, 2026)

Dev Lead, read-only. Trigger: Megan, Dec 4, word for word: "the onboarding had a few bugs, especially the magazine on screen 2 and 3 i think".
Skills loaded: `expo-native-ui`, `react-native-best-practices`. Map: `graphs/app/GRAPH_REPORT.md`.
App: Replit "ISSUE11 Final" (5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc), folder `artifacts/issue11/`. Nothing was sent to Replit.

## Where the code lives

- Route map: `components/LaunchOnboarding.tsx` `SCREENS`: A02 and B02 → `I.NameScreen`, A03 and B03 → `I.Reward` (one component per screen for both paths).
- Screens: `components/launch/Intro.tsx` (`NameScreen` ~L58, `Reward` ~L79, `Payoff`).
- Cover: `components/launch/MagazineCover.tsx` (`CoverFace`). Shell: `components/launch/shells.tsx` `BleedScreen`. Chrome and insets: `components/launch/kit.tsx` (`useInsets`, `TopChrome`, `PhotoBg`). Progress: `components/launch/types.ts` `progressFor` ~L34. Flow: `lib/launchFlow.ts`, `lib/useLaunchController.ts`.
- Design: A02 = B02 and A03 = B03 except the progress bar (B02 14.3%, B03 21.4%) and B02's base colour (hidden under the photo). Screen 3 is the only one of the two with a magazine; the same cover code and offsets are used on screen 6 Payoff (A07/B07), so it is included.

Rendered at 390×844, deviceScaleFactor 1 (Playwright): `drafts/replit/2026-12-05-onboarding-2-3/design-A02.png`, `design-A03.png`. Simulations of the app's numbers on top of the design: `sim-app-A02-crop.png`, `sim-app-A03-layout.png` (simulations, not device screenshots).

## Bugs

| # | Screen | Where | What the code does | Design expects | |
|---|---|---|---|---|---|
| 1 | A03/B03 | `Intro.tsx` `Reward` ~L87 | "Hi Mia. Your cover's waiting." pill at `top: 34 * (w/280)`: it sits on top of the ISSUE11 masthead logo (logo spans 8.9 to 82.7 on the cover) | pill at 150 from the cover top, between the date row and "The cover star" | **CERTAIN** |
| 2 | A03/B03, A07/B07 | `shells.tsx` `BleedScreen` paddingTop `ins.top + 72` plus `Reward` marginTop -28 / `Payoff` marginTop -44; `kit.tsx` `TopChrome` | Cover top = ins.top+44 (103pt on a 59pt-inset iPhone) and ins.top+28 on Payoff. The back button circle (y 81 to 121, x 24 to 64) overlaps the cover's top-left corner (x from 55) | cover at 116 (A03) and 100 (A07), clear of the back button at 72 to 112 | **CERTAIN** |
| 3 | A03/B03 | `Reward`: `<View style={{ flex: 1, minHeight: 24 }} />` before the label | "Issue 01 · Your cover / Your cover's waiting." is pushed down to just above Next (~84pt lower), leaving a big empty gap under the cover | text at 514, ~34pt under the cover, the gap is below the text | **CERTAIN** |
| 4 | A03/B03 | `Reward` pill `numberOfLines={1}`, no maxWidth | Names up to 24 characters (`maxLength={24}`) make the pill wider than the screen, so it runs off both edges | pill fits (design only shows "Mia") | SUSPECT (long names) |
| 5 | A02/B02 | `Intro.tsx` `NameScreen` ~L61 `PhotoBg position="55% 22%"`, no scale or shift | Photo is not zoomed or lifted, so the face is ~1.23x smaller and ~85pt lower: the mouth and chin sit behind the headline | `object-position: 55% 40%; transform: translateY(-190px) scale(1.23); transform-origin: top` (eyes ~370pt). `PhotoBg` already supports `scale` and `shiftY` | **CERTAIN** |
| 6 | A02/B02 | `LaunchOnboarding.tsx` ~L30 `KeyboardAvoidingView behavior="padding"` wraps every screen, background included | When the keyboard opens for First name, the whole screen shrinks to ~508pt, so the full-bleed photo re-crops and jumps | photo stays full screen; only the text, field and Next move up | **CERTAIN** (in code); visible effect on device: SUSPECT until tested |
| 7 | B02/B03 (all of Part B) | `types.ts` `progressFor`: `Math.max(1, n - 1) / 14` | B01 and B02 both show 1/14, B03 shows 2/14: one step behind from B02 | B01 7.1%, B02 14.3%, B03 21.4% (= n/14) | **CERTAIN** |
| 8 | A02, A03 (all dark onboarding screens) | `app/_layout.tsx` `RootLayout`: `<StatusBar style="dark" />`; nothing in `LaunchOnboarding.tsx`, `Intro.tsx`, `kit.tsx` or `shells.tsx` overrides it | iPhone clock and battery are dark on a dark photo or dark stage, so they disappear | white status bar on photo and stage screens, dark on paper screens | **CERTAIN** for A02/A03 (Build.tsx not read) |
| 9 | A03/B03 cover name | `MagazineCover.tsx` name Text: `lineHeight: 63.6k*0.86` with `fontSize` up to 63.6k, `adjustsFontSizeToFit`, `textTransform: 'uppercase'` | line height smaller than the font can clip the top of the capitals, and iOS can mis-measure auto-shrink with `textTransform` on long names | full "MIA" in Inter Tight 700, no clipping | SUSPECT (test a long name like "Alexandria") |

Checked and OK: cover size 280×364 (`Math.min(280, width - 110)`, ratio 1.3 = 364/280); blank cream cover `#F3EDE8` with the ink logo and no photo (the design's photo is `data-unused`); no topics on the screen 3 cover (none picked yet), as in the design; the name comes from screen 2 (`c.name.trim()`); masthead row, barcode, grain and gloss match; fonts are gated in `_layout.tsx` (`useFonts` returns null until loaded; on a font error it falls back to the system font, not a crash); the A02 copy, field (40pt, -2 tracking), glass and Next match; Next is disabled on an empty name. Copy rules: no issues on these screens.

Not checked: a real device or simulator (no build here). Bugs 6, 8 and 9 need Megan's phone to confirm.

## Megan's iPhone screenshot (Dec 5, via the coordinator)

Megan: "the name is cropped on the top of it if that makes sense". Her "screen 2" is our A03/B03 Reward (she counts from the Name screen); it confirms bug 1 on a real phone.
- The pill hides most of the masthead logo: **CERTAIN**, bug 1. Rule: our logo is always fully visible. In the design the pill DOES exist on this screen and sits on the cover, but at 150pt, between the date row and "The cover star", clear of the logo (`design-A03.png`). Keep it, move it.
- "Hi megan." lowercase while the cover shows "MEGAN": **CERTAIN**. `useLaunchController.setName` stores what she typed and `Reward` prints `c.name.trim()` as is; the cover only looks right because of `textTransform: 'uppercase'`. Design copy is "Hi Mia." Fix: capitalize the first letter in sentences (likely also "Mia's first Issue" on Started; Build.tsx not read).
- Blank paper cover with no photo: **matches the design**. A03 has a cream `#F3EDE8` cover; its photo tag is `data-unused`. Her photo only arrives on screen 26 / M9. No change.
- Pill repeats the headline: the design has both ("Hi Mia. Your cover's waiting." + "Your cover's waiting."). Changing that is a copy change to locked onboarding (Megan's call), so the fix message keeps it.
- Her "screen 3" (Age, A04) has no cover. The next cover screen, Payoff (A07/B07), has no pill, so no masthead overlap there; its only cover bug is the back button overlap (bug 2).

## Paste-ready Replit fix message (1,461 characters, NOT sent)

```
Fix onboarding A03/B03 Reward (and A07/B07 Payoff), A02/B02 Name. Match design/onboarding/final-2026-12-03 HTML. Change nothing else.
1. components/launch/Intro.tsx Reward: the "Hi {name}" pill (top 34*(w/280)) hides the ISSUE11 masthead. The logo must always be fully visible. Use top 150*(w/280) like A03, under the date row. Add maxWidth width-48 + adjustsFontSizeToFit.
2. Capitalize the first letter of the name wherever it sits in a sentence (pill, "Mia's first Issue"). Typed "megan" shows "Hi Megan.". Keep the cover uppercase.
3. Keep the A03 cover blank cream paper, no photo: that matches the design.
4. Reward + Payoff: the back button overlaps the cover's top-left corner. Start the cover at insets.top+66 (A03) and insets.top+50 (A07).
5. Reward: label + headline right under the cover (~34pt gap), not pinned above Next.
6. NameScreen PhotoBg: use "55% 40%", scale 1.23, shiftY -190 from the top, like A02 (now "55% 22%": face sits behind the headline).
7. components/LaunchOnboarding.tsx: KeyboardAvoidingView wraps the photo, so A02's photo re-crops when the keyboard opens. Keep backgrounds full screen; lift only the content.
8. components/launch/types.ts progressFor: Part B is one step behind. Use Math.min(1, n/14).
9. StatusBar is "dark" (app/_layout.tsx), invisible on dark screens. In components/launch/shells.tsx: light in BleedScreen and dark PaperScreen, dark on paper.
Then screenshot A02, A03, B03, A07 at 390x844 next to the HTML.
```

Send only with Megan's OK (it spends Replit credits). After it lands: check the app's timeUpdated and re-read `Intro.tsx` `Reward` for `150 *` before trusting Replit's summary.
