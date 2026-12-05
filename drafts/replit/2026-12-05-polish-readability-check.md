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

## Severity summary
- BLOCKER (readability): photo-screen scrim + pills (A01, A12 and the rest), stage background, Started cover lines.
- SHOULD FIX: rhythm gaps, 11 mark glow, consent line, page stack shadow, tab bar, Journal/You headers, 9-10pt labels, Issue pencil, pain quote grey.
- OK: Paywall, Home, brand tokens, safe areas (insets used on every screen read).
