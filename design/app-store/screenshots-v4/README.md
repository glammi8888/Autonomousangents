# App Store screenshots v4: conversion (Dec 1, 2026)

> **PLACEHOLDER APP SCREENS. Replace every file in `screens/` with real TestFlight captures before uploading to App Store Connect** (Guideline 2.3). Same file names, then `python3 generate.py`.

Megan, Dec 1: "I asked to optimize them for conversions". 6 screens, 1320 x 2868 PNG (6.9-inch set). v3 is untouched in `../screenshots-v3/`. Contact sheet: `contact-sheet.png`. Search results preview (1 to 3 at ~230 px): `search-preview.png`. Nothing uploaded anywhere.

Style: exactly v3 / the landing page (Megan: "keep the aesthetic and colors of our landing page"). Inter Tight, #F6F6F6 / #0C0E0D / magenta #C2207E, "— 01 / LABEL" markers, wavy logo, phones over collage photos, screens 1 to 3 share one panorama.

| # | Caption | Screen | Change vs v3 |
|---|---------|--------|--------------|
| 1 | You. On the cover. + pill "1 week free" | screens/2-issue.jpg | New hook (was "Your life, as your own magazine."). "You." at 340 px, "On the cover." fitted to full width (202 px); other captions 150 px, so screen 1 is clearly the largest. |
| 2 | Your vision board, as a magazine. | screens/5-explore.jpg | Was "Save what you want more of." |
| 3 | Journal prompts that become pages. | screens/4-journal.jpg | Was "Write it in your own words." |
| 4 | One small action. Your pace. | screens/3-focus.jpg | Was "One small action at a time." |
| 5 | Rehearse your next step. (label 05 / AUDIO) | screens/1-home.jpg (audio playing) | Was "Read it. Then listen to it." |
| 6 | 40 pages. Print it. Hold it. + "(Printed Issue sold separately)" | screens/6-print.jpg | Was "40 pages you can hold." |

## Facts behind the claims
- "You. On the cover.": the app's Issue cover is the person's own photo (first photo of her first page; title editable). Capture the TestFlight Issue screen with a real user photo on the cover for 01 before upload.
- "1 week free": the yearly plan has a real 1-week free trial. Screen 1 only. If the trial changes or is yearly-only on the paywall in a way Apple flags, change the pill text in `SCREENS[0]["pill"]`.
- No ratings, badges, numbers or proof claims (40 pages is the product spec). Copy: "you", "action", no "move", no em dashes, no promised results.

## Visual QA (design/VISUAL-QA.md), Dec 1
- Looked at all 6 full size, the contact sheet, and screens 1 to 3 at 230 px (`search-preview.png`): all captions readable, "You." reads first, pill readable, logo fully visible, nothing cut off.
- Fixed in this run: first hero setting was barely larger than screens 2 and 3, so "You." was set on its own line at 340 px and other captions dropped to 150 px; pill spacing increased.
- Backgrounds and face checks are unchanged from v3 (no cut faces in bands, no readable brand logos).
- Before upload: confirm "Order my print · $29.99" on the Print screen; re-check Apple's live screenshot sizes.
