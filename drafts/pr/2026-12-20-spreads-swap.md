# Magazine spreads swap: landing page, /press and press release · Dec 20, 2026
💜 PR / site visuals. Megan, Dec 20, word for word: "these should be the magazine pictures inside the landing page AND press release" + "same with the press release pls".
Skills: graphify (map: graphs/marketing), image, public-relations. Visual rules: design/VISUAL-QA.md (rule 9 included).
Source: Megan's 14 spreads, `design/moodboards/2026-12-20-chrome-pink-y2k/spread-01.webp` … `spread-14.webp` (all 14 looked at before use).

## Published
- Framer, issue11.app. Two publishes, only Home and /press changed (checked in Framer's publish list before each):
  - `69fff0a61`: new spreads on both pages, press kit titles and downloads, /press link preview.
  - `8f489deac`: fix. The Tablet and Phone breakpoints held their own copy of the old image on 5 slots (see lessons), so phones still saw the old Glow Up / birthday / vision-reality spreads. Now fixed.
- Branches `magazine-spreads-chrome-pink` and `magazine-spreads-replica-fix` merged to main. `satin-spark` (not mine) untouched.
- Pending in Framer, not mine: a blog post "Best Self Care Apps 2027" (`self-care-app`) is a draft. Drafts are not published, so it stayed off the site.
- Verified live (curl, after the 2nd publish): issue11.app 200, issue11.app/press 200. All new image IDs present; the old spread images (n0uiyE…, ejONWq…, 9EGRyk…, NuY9op…) appear 0 times on both pages. /press og:image = the new 1200 × 630 preview. The 3 kit download links return 200.
- Web files: WebP, 1232 × 928, quality 82 (99 to 182 KB each, down from 191 to 356 KB).

## Story, top to bottom (rule 9)
Home: magazine maker for your friends → the spreads you'd make (friends, looks, a treat, details, an article) → your issue in print, open on the table at the workout spread.
/press: the magazine being read (hero) → the app screens (unchanged) → "Set the goal, take action and get the reward": the workout (action) and the nails and rings (reward) → the same 3 spreads as downloads.
Press release PDF: same thread, plus friends next to the birthday and friendships paragraph.

## Slots: page · copy beside it → spread → why it fits
| # | Page · slot | Copy beside it | Spread | Why it fits |
|---|---|---|---|---|
| 1 | Home · 06 Magazine maker, gallery card 1 | "For your best friend's 30th, put her on the cover and send this to the group chat." | 02 (three friends look down into the camera) | Friends, the group chat in one picture. All faces whole. |
| 2 | Home · gallery card 2 | same | 05 (friends on the floor flipping through a magazine) | Friends reading a magazine together. |
| 3 | Home · gallery card 3 | same | 01 (four friends in pink, denim and silver, from behind) | Group editorial page. |
| 4 | Home · gallery card 4 | same | 03 (glossy pink and silver looks, from behind) | Fashion page. |
| 5 | Home · gallery card 5 | same | 08 (pink jeweled nails, rings, watch) | A treat page. |
| 6 | Home · gallery card 6 | same | 07 (chrome wheel, silver platform shoes) | Y2K detail page. |
| 7 | Home · gallery card 7 | "…the story I'm allowed to print." | 06 (long article beside a pink and blue wall) | A words page: the story. No people. |
| – | Home · gallery cards 8 to 10 | – | hidden (date night, camera roll, my vision / my reality) | No fitting spread left (see "Not used"). Kept in Framer, hidden on all 3 breakpoints; the row still scrolls. |
| 8 | Home · 07 The print edition | "Keep it on your desk or coffee table. One day you'll flip back to that first Pilates class…" | 12 (workout on a pink exercise ball) | A printed magazine open on a table at a workout page. Phone crop moved right (72%) so her face stays in. |
| 9 | /press · hero | "ISSUE11 for iPhone: your vision board, with a plan and a reward." + "…turn your progress into a magazine you can print." | 05 | A magazine in people's hands. Shown whole. |
| 10 | /press · closing, left | "Set the goal, take action and get the reward." + founder quote | 12 | Take action: the workout. |
| 11 | /press · closing, right | same | 08 | Get the reward: the treat. |
| 12 | /press · press kit, Magazine pages | "Magazine spread 1 / 2 / 3", "WebP · 1232 × 928" | 05 · 12 · 08 | Same 3 as on the page; plain titles. Download buttons point to the new files on all 3 breakpoints. |
| 13 | /press · link preview (og:image) | "…turn your progress into a magazine you can print." | 05, 1200 × 630 (whole spread centred on a blurred copy of itself, no text) | Same as the hero. |
| 14 | Press release PDF · page 1 | Headline + first News paragraph | 05 | Same as /press hero. |
| 15 | Press release PDF · page 2 | "Pilates Princess" paragraph | 12 | The weekly action. |
| 16 | Press release PDF · page 2 | Birthday, friendships, gift paragraph | 02 | Friends. |
| 17 | Press release PDF · page 3 | "Choose your reward" | 08 | The treat. |

Alt text on every changed image is now a plain description ("Magazine spread: …"). Nothing says the spreads were made in ISSUE11 or by a user.

## Captions changed (old ones no longer fit)
- /press kit tiles: "My vision, my reality" / "Pilates Princess" / "The Glow Up Issue" → "Magazine spread 1 / 2 / 3"; "WebP · 1168 × 880" → "WebP · 1232 × 928".
- Old alt texts that described ISSUE11 pages (Liv's 30th, Glow Up Issue, Pilates at 7 a.m., anniversary, four paydays, 10,000 steps, content creator) were replaced with neutral descriptions.
- No visible copy on either page was changed.

## Not used, and why
- 04 champagne: both faces cut at the forehead by the page edge, and alcohol.
- 09, 10, 11 money and dollar sign: no money copy next to any magazine slot.
- 13 gym bench: her face is cut at the eyes by the page edge (VISUAL-QA rule 2).
- 14 pink trousers: the crop tops carry lettering that reads like a fashion label (rule 3).

## Not changed on purpose
- App screenshots (vision board, action + reward, "I did it", magazine page in the app, journal) on both pages.
- Home hero (phone over a bed photo), section 03 polaroid wall with the app screen, goal cards, guest list photo: photos, not magazine spreads.
- Footer, blog posts, prices, legal pages.
- /press does not link any press release PDF (the release is not approved and the page is noindex), so no link was added.

## Press release
- Release text unchanged (v4, not sent). `drafts/pr/press-release-launch.md` has a new "Visuals" section listing the 4 spreads and their paths.
- PDF: `drafts/pr/press-kit/ISSUE11-press-release-2026-12-20.pdf` (4 pages, US Letter, 1.3 MB). Source: `drafts/pr/press-kit/press-release-2026-12-20.html` + `press.css`; images `drafts/pr/press-kit/assets/y2k-spread-02/05/08/12.jpg`. Rendered with Playwright (Chromium print to PDF), every page rasterised with pdftoppm and looked at: no cut faces, text readable, nothing past the page edge; text checked against the .md with pdftotext. The yellow boxes are the [BRACKETS] Megan still fills.

## Visual QA (looked at, live, after publishing)
- Desktop 1440 and iPhone 390, deviceScaleFactor 1 for checks: faces whole in every new slot, no readable brand logos, images match the copy beside them, phone crops fine.
- Previews for Megan (2x, sections that changed): `drafts/landing/previews/2026-12-20-home-spreads-desktop.png`, `drafts/landing/previews/2026-12-20-home-spreads-phone.png`, `drafts/pr/previews/2026-12-20-press-spreads-desktop.png`, `drafts/pr/previews/2026-12-20-press-spreads-phone.png`.

## Seen, not fixed (outside this task)
- The home page on a 390 px phone is 437 px wide (something sideways overflows). It was the same before today.
- The home magazine-maker row loads scrolled, so the first card is partly cut at the left on desktop and phone. Same before today.
- /press "Yearly" fact says "1-week free trial"; the release says "7-day free trial" (same offer). Left as on Dec 18.

## Usage
Attempts: 1 (plus 1 fix publish). Agent runs: 1, no sub-agents. Framer: 2 merges, 2 publishes.
