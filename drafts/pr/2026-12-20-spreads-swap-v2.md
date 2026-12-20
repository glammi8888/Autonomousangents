# Magazine spreads swap v2: home page, /press and press release · Dec 20, 2026
💜 PR / site visuals. Megan, Dec 20, word for word: "yes all of them" (the 4 ISSUE11-branded spreads, incl. the "Body of Work" nose-level crop she accepted). Later the same day: "no you can leave it" (Nike logo stays), "Nooooo urgh in the personalized magazine section please" + "not as background image" (The mood goes in the magazine-maker gallery as a normal card), "I think there should be a "press" button in the hero section header, alongside blog, free kits, etc", "let's add that to the press kit and somewhere in the landing page and/or press page" (3D chrome logo, animated original), "Yes let's keep the flat logo in the menu".
Skills: graphify (map: graphs/marketing), image, public-relations. Visual rules: design/VISUAL-QA.md (rule 9 included).
Source files: `design/moodboards/2026-12-20-issue11-spreads-v2/` (the-mood, the-mood-2-lifestyle, zero-to-yes-pilates-club, body-of-work-pilates-issue, moments-we-keep) and `design/logo/3d/ISSUE11-Chrome-Hero.webp`.

## Published (Framer, issue11.app)
Each publish changed only Home and /press (plus the shared Header component for the nav link), checked in Framer's publish list first. The draft blog post "Best Self Care Apps 2027" stayed a draft.
| Version | What |
|---|---|
| `281e8dcce` | New spreads on /press (hero, closing block, press kit, link preview) and Home (print edition, gallery card). |
| `2338c921b` | The mood behind the phone in Home section 01. Undone in the next publish (Megan: "in the personalized magazine section", "not as background image"). |
| `72d6c267b` | Section 01 photo restored; The mood made gallery card 1. |
| `dbbfac7c9` | Lifestyle "The mood" (Megan's second file) on gallery card 1; "Press" link in the nav; still chrome logo (removed in the next publish). |
| `1401c90db` | Still chrome logo removed ("it's supposed to be moving"). |
| `16ca0c896` | Animated chrome logo (original file) in the press kit, on /press and on Home. |
| `0e52df770` | **Current.** Chrome logo made large (Megan: "I kind of did picture a large issue11 logo somewhere"): centered, 640 × 512 desktop, 480 × 384 tablet, 320 × 256 phone, above the founder quote (Home) and above "Set the goal…" (/press). Live: still 108 frames, animates. Previews `drafts/landing/previews/2026-12-20-chrome-logo-large-home-desktop.png` / `-home-phone.png`, `drafts/pr/previews/2026-12-20-chrome-logo-large-press-desktop.png` / `-press-phone.png`. |

## Story, top to bottom (rule 9)
Home: magazine maker (her moodboard issue first, then the friends pages, then the moments she keeps) → her issue in print, open at "Body of work · The Pilates issue".
/press: her vision board mood (hero) → app screens (unchanged) → "Set the goal, take action and get the reward": Zero to yes (action) + Moments we keep (reward) → the 3 spreads as downloads.
Press release PDF: the mood (headline) → Zero to yes (Pilates paragraph) → friends (kept) → Moments we keep (how it works / your magazine).

## Slots: page · copy beside it → spread → why
| Page · slot | Copy beside it | Spread | Why it fits |
|---|---|---|---|
| Home · 06 Magazine maker, gallery card 1 (all 3 breakpoints) | "Just here to make a personal magazine? That's fine too ♡ … send me your favorite photo of her and the story I'm allowed to print." | the-mood-2-lifestyle (iced coffee, pink heels, city breakfast, photo album with notes) | Megan's moodboard-style magazine, in the personal-magazine section she named. Shown whole as a card. Replaced card "03 fashion looks" (dropped: looks from behind, weakest fit for the friends copy). Gallery still 7 cards. |
| Home · gallery card 6 | same | moments-we-keep | Photos with handwritten captions = "your favorite photo of her and the story". Replaced 07 chrome wheel (no people, weakest fit). |
| Home · gallery cards 2 to 5, 7 | same | 02, 05, 01, 08, 06 (from the first swap) | Unchanged. |
| Home · 07 The print edition (3 breakpoints; phone crop 38%) | "The Glow Up Issue. In print … that first Pilates class" | body-of-work-pilates-issue | A printed magazine open at "The Pilates issue". Replaced 12 (workout ball, unbranded). Face crop at the nose is in the source (Megan accepted it). |
| Home · Founder statement (dark block) | "We spend so much time scrolling … flip through your own." | ISSUE11 chrome logo, animated (250 × 200, phone 200 × 160) | Brand moment above the founder quote. Not a background. |
| /press · hero | "ISSUE11 for iPhone: your vision board, with a plan and a reward." | the-mood (pink) | Her vision board mood. Replaced 05. 800 × 600 source, shown up to 1104 px wide on desktop: slightly soft, no visible artefacts. |
| /press · closing, left | "Set the goal, take action and get the reward." + founder quote | zero-to-yes-pilates-club | Take action: Pilates club. Replaced 12. |
| /press · closing, right | same | moments-we-keep | Get the reward: her magazine of moments. Replaced 08. |
| /press · closing block, above the heading | same | ISSUE11 chrome logo, animated | Brand moment. Not a background. |
| /press · press kit, Magazine pages | "Zero to yes" / "Body of work" / "Moments we keep", "WebP · 1232 × 924" | the 3 spreads | Plain titles; Download buttons link the same files on all 3 breakpoints. the-mood left out of the kit: only 800 × 600. |
| /press · press kit, Brand and documents | "Logo, 3D chrome (animated WebP)", "WebP · 750 × 600 · animated" | ISSUE11-Chrome-Hero.webp | Download = Megan's original file, byte for byte. |
| /press · link preview (og:image) | page title/description | the-mood on a blurred copy of itself, 1200 × 630 | Same as the hero. |
| Nav (Header component, every page) | How it works · Inside the app · FAQ · Blog · Free kits · **Press** · Get on the guest list | – | "Press" → /press, same link style; also in the phone ≡ menu (closes the menu on tap). Flat logo kept in the menu. |

## Logos in the spreads
Not removed. Megan, Dec 20: "no you can leave it" (and "just chill on the logos i swear"). The Nike swoosh stays on the visor and crop top in zero-to-yes, the-mood and the "pre-class" polaroid in moments-we-keep. No *-clean files were made in the repo.

## Animated chrome logo: live check
- Uploaded the exact bytes of `ISSUE11-Chrome-Hero.webp` (sha256 9433113b…, 108 frames, RGBA, loop 0). The 3 URLs the live pages serve (`…z7r8sX4iHa2NTI0pHFY9NXIY1g.webp`, `?width=750&height=600`, `?scale-down-to=512&width=750&height=600`) all download as the same bytes: 108 frames, transparent. Framer did not flatten it.
- Two live screenshots 0.7 s apart differ on Home and /press at 1440 and 390: it animates. `drafts/pr/previews/2026-12-20-chrome-logo-live.png`.
- Not used: `ISSUE11-Chrome-Header.webp` (Megan keeps the flat logo in the menu) and the old still `issue11-chrome-3d.webp`.

## Press release
Text unchanged (v4, not sent). `drafts/pr/press-kit/press-release-2026-12-20.html` uses `assets/i11-the-mood.jpg`, `i11-zero-to-yes.jpg`, `i11-moments-we-keep.jpg` (+ `y2k-spread-02.jpg` kept). PDF re-rendered with Playwright (Chromium, Letter): `drafts/pr/press-kit/ISSUE11-press-release-2026-12-20.pdf`, 4 pages, 1.2 MB; every page rasterised and looked at. "Visuals" table updated in `drafts/pr/press-release-launch.md`.

## Visual QA (live, after publishing)
- 1440 and 390, deviceScaleFactor 1: images match the copy, nothing cut by the layout, no horizontal scroll (home 390 is 390 wide now).
- Previews (2x, changed sections only, nav strip on top): `drafts/landing/previews/2026-12-20-home-spreads-v2-desktop.png`, `…-phone.png`, `drafts/pr/previews/2026-12-20-press-spreads-v2-desktop.png`, `…-phone.png`.
- curl: issue11.app 200, /press 200, new image ids present, replaced ids (05/12/08 on /press, 07/12/03 on Home) 0 times, kit downloads 200.

## Needs attention / seen, not fixed
- Nav at tablet widths 768 to about 830 px: one line, no overlap, but "How it works" sits about 4 px from the logo. Desktop 1200+ is fine. Links were not shrunk (Megan's call).
- The magazine-maker row auto-scrolls from the moment the page loads, so card 1 (The mood) starts slightly cut at the left and slides away; it comes back on the loop. Same behaviour as before today.
- /press hero uses the 800 × 600 the-mood: fine on screen, soft if a journalist crops it big. A bigger export from Megan would fix it.

## Usage
Attempts: 1 (plus 5 follow-up publishes for Megan's same-day changes). Agent runs: 1, no sub-agents.
