# Polish and readability check · ISSUE11 Final (Dec 5, 2026)

Megan, Dec 4, word for word: "Ok the onboarding is kind of cool 😃" and "I will say though that are a few screens that do look 'vibe coded' and some of them lack reading visibility". Later: "I don't like these screens much they look cheap" (3 screenshots: A03 Reward, A36 Meet the Editor, A39 Started) and "And there is a visibility issue on this screen and the very first screen too" (A12 Your vision; A01 Welcome).

Dev Lead, read-only. Nothing sent to Replit. The fixes ride in tonight's ONE message: `drafts/replit/2026-12-05-magazine-maker-ONE-update.md`, section "Polish and readability (Megan, Dec 4)".
Skills used: expo-native-ui, app-store-review (human-craft audit), react-native-best-practices, graphify (graphs/app/GRAPH_REPORT.md). Followed design/VISUAL-QA.md (phone readability, brand, compare to reference).

## What I read
- Replit (app timeUpdated 2026-12-05T01:38Z): `artifacts/issue11/constants/colors.ts`, `components/ui.tsx`, `components/launch/kit.tsx`, `shells.tsx`, `Intro.tsx`, `Build.tsx`, `MagazineCover.tsx`, `types.ts`, `components/LaunchOnboarding.tsx`, `components/Paywall.tsx`, `components/AppTabBar.tsx`, `components/LimitedPreview.tsx`, `app/(tabs)/index.tsx`, `issue.tsx`, `journal.tsx`, `explore.tsx`, `you.tsx`, `package.json`.
- Designs: `design/onboarding/final-2026-12-03/` (README + A01, A03, A09, A12, A13, A23, A36, A39, C01 HTML).
- Not read this pass: `app/maker.tsx`, `reader.tsx`, `write.tsx`, `focus.tsx`, `closeup.tsx`, `components/Editor.tsx`, `PaceSheet.tsx`, `AIConsentSheet.tsx`, `PageView.tsx`, `MakerSpread.tsx` (maker and reader are rebuilt by tonight's update anyway).
- Contrast: WCAG 2.x relative luminance, computed from the hex/rgba values in `constants/colors.ts`, alpha composited over the real background. Photo backgrounds use the lightest area seen on Megan's screenshots (#DCDCD4 wall, #F0F0F0 window).

## Important: Megan's phone ran an older bundle
Her screenshots show things the current code does not render: A36 is missing "It isn't used to train AI models." (it is in `Build.tsx` Editor), and A39 shows an "Inside" list and the story line on a Part A cover (`Build.tsx` Started passes neither; `storyOf()` is Part B only). She likely tested just before the 01:38 UTC save. So some issues may already be fixed in code. The brief asks Replit to make sure Expo Go serves the latest bundle. Megan re-tests after tonight's update.
The blue gear at top right is Expo Go's own dev menu button: nothing in the code renders it (checked ui.tsx, kit.tsx, shells.tsx, LaunchOnboarding.tsx, all tabs).

## Contrast failures (10, computed)

| # | Screen · file | Text · background | Ratio | Needs |
|---|---|---|---|---|
| 1 | A12 Your vision (and every photo question) · `kit.tsx` PhotoBg + `Intro.tsx` Ask | white headline/eyebrow on light wall, no scrim visible on phone | 1.38:1 | 4.5 / 3 |
| 2 | Same, unselected answer pills · `kit.tsx` Opt/Glass | white on wall + 14% white glass | 1.31:1 | 4.5 |
| 3 | A01/B01 Welcome · `Intro.tsx` Welcome (same PhotoBg path, Megan reports it) | white on photo, same cause | about 1.4:1 | 4.5 |
| 4 | A39/B16 Started cover lines · `MagazineCover.tsx` | white cover lines at 26-62% height, where the scrim is 0 | 1.14:1 | 4.5 |
| 5 | A36 consent line · `Build.tsx` Editor | white 60% over the mauve blob (#5F5A5C) | 3.62:1 | 4.5 (14pt) |
| 6 | Tab bar, inactive labels · `AppTabBar.tsx` | #8A8A8A on #F3F3F1, 10.5pt | 3.11:1 | 4.5 |
| 7 | Journal header · `app/(tabs)/journal.tsx` | white question/why text mid-gradient (about 27% black) on bright photo | 2.49:1 | 4.5 |
| 8 | You header · `app/(tabs)/you.tsx` | same gradient, label + "Actions done" | about 2.5:1 | 4.5 |
| 9 | A09 Inspiration, unselected names · `Intro.tsx` | #B0B0B0 on #F3F3F1 (her design value) | 1.95:1 | 3 (30pt) |
| 10 | A23 Before/after strike, pain "That's me" quote · `Intro.tsx` | #9A9A9A on #F3F3F1 | 2.53:1 | 4.5 / 3 |

Passing for reference: grey #5E5E5E on paper 5.84, on white 6.48; white 60% on #0B0B0B 7.26 (the HTML stage); white 65% on #1A1A1A 7.93; L.subtle #6B6B6B on paper 4.80; destructive on paper 5.92. With the design scrim working, white on the wall at 56% black = 6.22, and white on dark glass over that = 11.06.

## Per screen

### TOP PRIORITY (Megan's screenshots)

**A12 Your vision + all photo question screens** · `components/launch/kit.tsx` PhotoBg, Opt, Glass; `Intro.tsx` Ask, Welcome, Age, Dreamer, Reply, Statement · BLOCKER (readability)
- Issue: the code asks for the HTML scrim (fade "bottom": black 45% at 0, 0 at 22%, 25% at 42%, 88% at 78-100%), but the phone shows none. White text and unselected pills sit straight on a light, busy photo (1.3-1.4:1).
- Fix: make the scrim render on device (check it on a real iPhone; if expo-linear-gradient does not show, draw it with react-native-svg LinearGradient using stopOpacity). Every white text line must sit where the scrim is at least 55% black. Unselected pills on photos: dark glass rgba(0,0,0,0.45) + blur 22 + 1px rgba(255,255,255,0.3) border (OPS direction for Megan's report; the HTML uses 14% white glass, which only works over the dark scrim).
- Same treatment: A01/B01, A04/B04, A10, A11, A12, A19, A20, A21, A22, A25. Screens with fade "none" (A02, A08, A32, A37) keep the text shadow per the README; check them on the phone too.

**A03/B03 Reward, A36 Meet the Editor, A39/B16 Started (and A07, A28, A38, B11)** · `kit.tsx` DarkStage · BLOCKER (looks cheap)
- Issue: the HTML is a smooth radial glow (radial-gradient 60% 38% at 50% 30%, #4a4a4a, #1a1a1a 55%, #0b0b0b; plus pink rgba(246,190,210,0.22) bloom). On the phone the SVG renders as a hard-edged grey/mauve half circle with a flat band at the top.
- Fix: replace with a static PNG rendered from those two CSS layers at 1170x2532 (`assets/launch/stage-bg.png`, expo-image, contentFit cover), or put stopOpacity on every SVG Stop. No visible edge.

**Vertical rhythm on the same screens** · `Intro.tsx` Reward, `Build.tsx` Editor, Started, `shells.tsx` BleedScreen · SHOULD FIX
- Issue: content is top-anchored, so tall iPhones get a dead gap above the CTA: about 220pt (A03, HTML 126), 320pt (A36, HTML 108), 147pt (A39, HTML 60).
- Fix: center the content group between the back button and the CTA with equal flexible spacers; cap the gap above the CTA at the HTML value.

**A36 11 mark** · `Build.tsx` Editor · SHOULD FIX
- Issue: plain white circle; the glow is a single shadowRadius 40 with no spread.
- Fix: the HTML shadow: `boxShadow: '0 0 0 2px rgba(246,170,198,0.6), 0 0 40px 14px rgba(246,170,198,0.85), 0 0 90px 30px rgba(246,170,198,0.45)'`.

**A36 consent secondary line** · `Build.tsx` Editor · SHOULD FIX
- Fix: the stage fix brings it back to 7.3:1; also use L.white70 (5.35:1 even on #4A4A4A). Copy unchanged.

**A39/B16 cover lines** · `components/launch/MagazineCover.tsx` · BLOCKER (readability)
- Fix: text shadow (the README's rule: "Full-bleed photos use a text shadow for readability, not black fades") on the date row, lead line, topic lines, story, Inside list and "The cover star": `textShadowColor: 'rgba(0,0,0,0.45)', textShadowOffset: {width: 0, height: 1}, textShadowRadius: 6*k`. Photo kind only.

**A39/B16 page stack** · `Build.tsx` Started · SHOULD FIX
- Issue: the 3 grey layers match the HTML, but the View opacity fades their shadow, so they read as flat placeholders.
- Fix: put the opacity into the background colour (rgba) and keep the View at opacity 1 with `boxShadow: '0 10px 24px rgba(0,0,0,0.4)'`. Changing the layers' look is under "Needs Megan's OK".

**A03/B03 "Hi {name}" pill** covers the ISSUE11 logo · already item 1 of the onboarding fix list (top 150*(w/280)).

### Tabs and shared components

| Screen · file | Issue | Fix | Severity |
|---|---|---|---|
| Tab bar · `components/AppTabBar.tsx` | inactive label/icon #8A8A8A, 3.11:1 at 10.5pt | inactive colour C.grey #5E5E5E (5.84:1), label 11pt | SHOULD FIX |
| Journal · `app/(tabs)/journal.tsx` | text sits mid-gradient on bright photo, 2.49:1 | gradient [C.shadeSoft, C.clear, C.shade, C.shade] at [0, 0.3, 0.55, 1] + kit `shadowText` on the white text | SHOULD FIX |
| You · `app/(tabs)/you.tsx` | same | same gradient + `shadowText` | SHOULD FIX |
| Journal cards, Explore "Yours" badge and board counts | 9pt labels | 11pt (the `label` style size) | SHOULD FIX |
| Explore topic chips, Issue grid page numbers, My Issues status | 10pt | 11pt | SHOULD FIX |
| Issue tab · `app/(tabs)/issue.tsx` | white pencil icon straight on the cover photo, no backing | 36pt circle rgba(13,13,13,0.45) behind it, keep the 44pt hit area | SHOULD FIX |
| Pain card "That's me" state · `Intro.tsx` Pain | quote #9A9A9A, 2.53:1 (not in the A13 HTML; a Replit choice) | L.subtle #6B6B6B (4.80:1) | SHOULD FIX |
| Paywall · `components/Paywall.tsx` | grey on pink/paper 4.54-5.84:1, Close, Restore, Terms, Privacy all readable | none (no paywall changes) | OK |
| Home · `app/(tabs)/index.tsx` | Focus block text over a C.ink gradient, ink on paper | none | OK |

### "Vibe coded" signs (app-store-review human-craft lens)
- Hard-edged stage blob, flat placeholder-looking page stack, dead gaps: covered above (the most visible).
- `components/LimitedPreview.tsx`: 39 identical empty boxes with a lock icon. This is what a non-member sees on Home and Issue. It is the most "template" surface in the app. Needs Megan's OK (below).
- Icons: Feather (@expo/vector-icons) everywhere, not SF Symbols. Consistent, so not urgent; fine for v1.
- Corner radius mix: Paywall plan rows radius 14 in a square/pill system. Check against C01 at the next paywall pass (no paywall change tonight).
- Brand tokens are centralised (`constants/colors.ts` C/L/F, Inter Tight only): good.

## Needs Megan's OK (her design itself; not in tonight's message)
1. **Headline tracking.** Her HTML uses -0.055em (`Hd` in kit.tsx copies it). On iPhone words touch ("Meetthe Editor", "We've started your"). Recommended: -0.035em and line height 0.98 for `Hd`. One line for OPS to add if she says yes: "kit.tsx Hd: letterSpacing -0.035 * size, lineHeight size * 0.98."
2. **Started page stack.** Grey layers are her design. Recommended: cream paper layers (#F3EDE8) at 14%, 22%, 32% with the same shadow, so they read as stacked issues.
3. **A09 unselected names** #B0B0B0 (1.95:1). Recommended: #8A8A8A (3.11:1, passes for 30pt).
4. **A23 struck-through "before" lines** #9A9A9A (2.53:1). Recommended: #6B6B6B (4.80:1).
5. **LimitedPreview grid.** Recommended: show 8 locked tiles (2 rows), then the existing "Become a member" button; no copy change.

## Design fidelity audit (OPS, Dec 5: "The app isn't the app I created lol", answer "2": it doesn't match her designs)
Megan's decision, word for word: "We need to replicate my designs 1:1 HOWEVER we are removing audio sessions from home screen as well as explore screen". Logged here; it is the first rule of round 1.
Sources: onboarding HTML (`design/onboarding/final-2026-12-03/screens/`, Replit copy at `generated-artifacts/issue11-launch-references/design/issue11-onboarding/screens/`); app screens `design/app-v1-screens/` (49 JPGs; Replit has `attached_assets/issue11-references/01-16.jpg` + cp1-cp5). Grades from code read against those files; no running screenshots of the tabs.

| Screen | Code | Design | Grade | What differs |
|---|---|---|---|---|
| A01/B01 Welcome | Intro.tsx Welcome | A01, B01 | drifted | scrim not visible on phone; white text on photo |
| A02/B02 Name | Intro.tsx NameScreen | A02 | drifted | photo crop 55% 22% vs 55% 40% + scale/shift; keyboard re-crop |
| A03/B03 Reward | Intro.tsx Reward | A03 | drifted | hard-edged stage; Hi pill over logo; back button over cover; dead gap |
| A04/B04, A10, A11, A12, A19-A22, A25 | Intro.tsx Ask/Age/Dreamer/Reply/Statement | same ids | drifted | scrim not visible; white-glass pills unreadable on light photos |
| A05, A06, A09, A23, A30, A31, A34, A35, B12-B14 (paper) | Intro/Build PaperScreen | same ids | match | tokens and type follow the HTML (A09/A23 greys are her values: see Needs OK) |
| A07/B07 Payoff | Intro.tsx Payoff | A07 | drifted | stage blob; cover top under back button |
| A13-A18 Pain | Intro.tsx Pain | A13-A18 | match (1 fix) | "That's me" quote #9A9A9A is Replit's, not in the HTML |
| A24 How it works | Intro.tsx HowItWorks | A24 | match | |
| A26/A27/B09 Vision | Build.tsx Vision | A26/A27 | match | |
| A28/B10 Cover | Build.tsx CoverScreen | A28 | drifted | stage blob |
| A32, A33, A37 | Build.tsx | same ids | match (check on phone) | text shadow only, per README |
| A36 Meet the Editor | Build.tsx Editor | A36 | drifted | stage blob; flat 11 glow; dead gap; consent line 3.6:1 |
| A38/B15 Loading | Build.tsx Loading | A38 | drifted | stage blob |
| A39/B16 Started | Build.tsx Started | A39 | drifted | stage blob; flat stack; unreadable cover lines; dead gap |
| B11 Cover line | Build.tsx CoverLine | B11 | drifted | stage blob |
| C01 Paywall | Paywall.tsx | C01, CP2 | match (minor) | visual check only; no wording or price change |
| Non-member Home/Issue | LimitedPreview.tsx | none | missing | 39 empty lock boxes; no design exists; most "not my app" surface (Megan in Expo Go is always a non-member) |
| Home | (tabs)/index.tsx | MH2Home | drifted | hero shows the onboarding barcode cover; "04 / Vision" after audio removal; 03 Listen + mini player already absent (matches the decision) |
| Issue | (tabs)/issue.tsx | IS1Issue | drifted | hero shows the barcode MagazineCover instead of the photo hero; bare pencil icon |
| Reader | app/reader.tsx | IS2Reader | unverified | not read this pass |
| Explore | (tabs)/explore.tsx | EX1, EX5, EX6, EX7 | match (structure) | Sessions segment already removed; tiny labels |
| Journal | (tabs)/journal.tsx | JR1Wall | drifted (readability) | header text 2.5:1; 9pt labels |
| You | (tabs)/you.tsx | YO1You | drifted (readability) | header text 2.5:1 |
| Tab bar | AppTabBar.tsx | all | drifted | inactive grey 3.1:1 |
| Focus, Write, Close-up, Editor sheets | app/focus.tsx, write.tsx, closeup.tsx, components/Editor.tsx | FC, JR2-6, EX2, ED | unverified | round 2 |

Count: 24 onboarding screen instances drifted (A01, A02, A03, A04, A07, A10, A11, A12, A19, A20, A21, A22, A25, A28, A36, A38, A39, B01, B02, B03, B04, B07, B11, B16; B10/B15 share the fixed components), plus 6 app surfaces (non-member preview, Home, Issue, Journal, You, tab bar). 7 unverified (Reader, Focus, Write, Close-up, Editor sheets, AIConsentSheet, PaceSheet).
Top 5 worst: (1) non-member LimitedPreview grid, (2) photo question screens with no scrim (A12, A01), (3) dark stage blob on 8 screens (A03, A36, A39 most seen), (4) Started cover lines and flat stack, (5) Issue/Home hero showing the barcode cover instead of the designed photo hero.
Round 1 (sent tonight): `drafts/replit/2026-12-05-fidelity-round1.md` = onboarding, audio removal, first screens after onboarding, paywall visuals, readability, image preload, server fixes. Round 2 (ready): `drafts/replit/2026-12-05-round2-fidelity.md` = Explore, Journal, Focus, You panels, Editor sheets, consistency pass.

## Needs Megan's OK (added Dec 5)
6. **Audio tab.** OPS relayed "keep the Audio tab/function reachable from navigation as designed". The app has no Audio tab, and the locked onboarding README says "Never add audio, sessions, a player or a Sessions tab in v1." Rule wins: not added. Recommended: keep v1 audio-free; revisit in 1.1.
7. **Home/Issue hero.** Her designs show an editorial photo hero; the code shows her onboarding barcode cover. Round 1 follows the design (photo hero with her cover photo). If she prefers her barcode cover on Home, say so.

## Severity summary
- BLOCKER (readability): photo-screen scrim + pills (A01, A12 and the rest), stage background, Started cover lines.
- SHOULD FIX: rhythm gaps, 11 mark glow, consent line, page stack shadow, tab bar, Journal/You headers, 9-10pt labels, Issue pencil, pain quote grey.
- OK: Paywall, Home, brand tokens, safe areas (insets used on every screen read).
