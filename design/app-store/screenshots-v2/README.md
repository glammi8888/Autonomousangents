# App Store screenshots v2 (Nov 30, 2026)

> **PLACEHOLDER APP SCREENS. Replace every file in `screens/` with real TestFlight captures before uploading to App Store Connect.** Apple requires screenshots to show the real app. Same file names, any portrait iPhone capture, then run `python3 generate.py`.

6 screens, 1320 x 2868 PNG (6.9-inch iPhone set). Contact sheet: `contact-sheet.png`. Nothing has been uploaded anywhere.

Brief (Megan, Nov 30): "use our website as inspo" + "keep the aesthetic and colors of our landing page". Only style source: https://issue11.app (screenshotted at 1200px and 390px). Taken from it: Inter Tight with tight tracking, off-white #F6F6F6, ink #0C0E0D, magenta #C2207E section dash ("— 01 / LABEL"), wavy ISSUE11 logo, phones over collage photos in rounded panels, one dark section style. No onboarding designs, no other fonts.

| # | File | Caption | App screen | Panel photo |
|---|------|---------|-----------|-------------|
| 1 | 01.png | Your vision board, made into your own magazine. | screens/1-home.jpg | bg-clippings.jpg |
| 2 | 02.png | Make your own personal magazine. | screens/2-issue.jpg | bg-polaroids-covered.jpg |
| 3 | 03.png | Your manifestation journal, one small action a week. | screens/3-focus.jpg | bg-pink-torn-paper.jpg (cropped, no faces) |
| 4 | 04.png | Journal prompts that turn into pages. | screens/4-journal.jpg | bg-paint-scraps.jpg |
| 5 | 05.png | Save it to your mood board. It fills your Issue. | screens/5-explore.jpg | bg-clippings-wall.jpg (cropped, no headlines) |
| 6 | 06.png | 40 pages, like a scrapbook you can hold. + "(Printed Issue sold separately)" | screens/6-print.jpg | bg-black-pink-glow.jpg |

## Sources
App screens (the images the live app replicates 1:1, from framerusercontent.com):
- 2 Issue `74OkzX3wzShtyjHByNCiMtLraQ.jpg` · 3 Focus `zdkrJy7Nn8468PsVu8be9ZAE.jpg` · 4 Journal `flvamS72M2bzUO2mbIvphD939w.jpg` · 6 Print `XTHWPa6o677R1c6tJZovFzr8MDk.jpg` (all from the Replit spec).
- 1 Home: the spec's `9sieMdhQCXA2bXugVtIORB0dJCg.jpg` says "Good morning, Megan." and has no status bar, so it was swapped for the same screen as shown on the live landing page, `79BzCWJCzAiVZFWt0yBGUlrzd0c.jpg` ("Good morning, you.", Megan's Nov 20 rule: no name on public screens).
- 5 Explore: the spec's `LS5kKvfcu4R467bWXknQZbc8.jpg` is a long scroll with no status bar; swapped for the same screen from the live landing page, `WtmIm47ugNYQjSj9D3yWmKHLk.jpg`.
- The spec originals are kept in `screens/brief-originals/`.
- All screens are 585 px wide, so they are upscaled (slightly soft). Real TestFlight captures will be sharp.

Panel photos: ISSUE11's own landing-page photos (drafts/landing/photos/, issue11.app). Polaroids use the covered version (S3e-polaroids-black-covered). Logo: issue11.app nav logo (`AgwM9LKRCm7nqYfU8QYNoEHnxUY.png`). Font: Inter Tight (assets/InterTight.ttf, variable).

## Visual QA (design/VISUAL-QA.md), Nov 30
- Looked at all 6 full size and at ~230 px wide (App Store listing on a phone): captions readable, nothing cut off, logo fully visible on every screen.
- Fixed: pink collage showed half a face at the panel edge (cropped out); clippings wall showed red magazine headlines (cropped out); polaroid wall swapped to the covered version; one-word last lines balanced.
- Copy: "you", "action", no em dashes in captions, no promised outcomes, print marked sold separately.
- Check before upload: the Print screen shows "Order my print · $29.99"; confirm that price is current. Re-check Apple's live screenshot specs in App Store Connect.

Regenerate: `python3 generate.py` (needs Pillow).
