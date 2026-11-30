# App Store screenshots v3 (Nov 30, 2026)

> **PLACEHOLDER APP SCREENS. Replace every file in `screens/` with real TestFlight captures before uploading to App Store Connect.** Apple requires screenshots to show the real app (Guideline 2.3). Same file names, any portrait iPhone capture, then run `python3 generate.py`.

6 screens, 1320 x 2868 PNG (6.9-inch iPhone set), next to v2 (v2 is untouched in `../screenshots-v2/`). Contact sheet: `contact-sheet.png`. Search results preview (screens 1 to 3 at ~230 px wide): `search-preview.png`. Nothing has been uploaded anywhere.

Style: same as v2, only source is https://issue11.app (Megan, Nov 30: "keep the aesthetic and colors of our landing page"). Inter Tight, off-white #F6F6F6, ink #0C0E0D, magenta #C2207E "— 01 / LABEL" marker, wavy ISSUE11 logo, phones over landing-page collage photos. No onboarding designs.

Framework (Megan, Nov 30: "Ok so we should do that"): first 3 carry the listing; screen 1 = the result (the cover), not the menu; captions 3 to 6 words, benefit first; story = hook, how it works, payoff; screens 1 to 3 share one panorama; no ratings, badges or numbers we can't back.

| # | File | Caption | App screen | Background |
|---|------|---------|-----------|-----------|
| 1 | 01.png | Your life, as your own magazine. | screens/2-issue.jpg (Issue cover, The Freedom Issue) | panorama part 1 |
| 2 | 02.png | Save what you want more of. | screens/5-explore.jpg | panorama part 2 |
| 3 | 03.png | Write it in your own words. | screens/4-journal.jpg | panorama part 3 |
| 4 | 04.png | One small action at a time. | screens/3-focus.jpg | bg-pink-torn-paper.jpg (cropped, no faces) |
| 5 | 05.png | Read it. Then listen to it. | screens/1-home.jpg (audio playing) | bg-clippings-wall.jpg (cropped, no headlines) |
| 6 | 06.png | 40 pages you can hold. + "(Printed Issue sold separately)" | screens/6-print.jpg | bg-black-pink-glow.jpg |

## Cover caption decision
Used **"Your life, as your own magazine."** with the Issue cover screen, not "You. On the cover." The current Replit build (spec in `drafts/replit/replit.md`, update `drafts/replit/2026-11-24-next-update-DRAFT.md`) lists the first-open cover reveal as out of scope (onboarding, reworked separately), and the Issue cover uses ISSUE11's image, not the person's own photo or name. Photos can be added to pages and the journal, not confirmed on the cover. Switch to "You. On the cover." only once a TestFlight build really puts the person's photo or name on the cover (and capture that screen for 01).

## Panorama (screens 1 to 3)
One strip 3960 px wide, built from landing-page photos: pink torn paper | clippings pile | paint scraps | pink torn paper. Photo seams sit at the frame centres, hidden behind the phones (torn-paper edge where they show below). Every frame edge cuts through the middle of a face-free photo, so in search results the three read as one poster. The clippings photo starts 20% down to keep a magazine face out of the band.

## Visual QA (design/VISUAL-QA.md), Nov 30
- Looked at all 6 full size, the panorama band at half size, and screens 1 to 3 at 230 px wide (`search-preview.png`): captions readable, logo fully visible, nothing cut off.
- Fixed: a magazine face was cut by the band top at the 1/2 frame edge (clippings crop moved down). Zoomed the collage photos: no nudity, no readable brand logos or signs.
- Copy: "you", "action", no "move", no em dashes in captions, no promised outcomes, print marked sold separately.
- Check before upload: Print screen shows "Order my print · $29.99" (confirm the price); re-check Apple's live screenshot sizes in App Store Connect.

Regenerate: `python3 generate.py` (needs Pillow). Assets and placeholder screens are copied from v2 so this folder stands alone.
