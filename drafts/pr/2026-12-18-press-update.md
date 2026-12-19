# Press page + press release update · Dec 18, 2026 (image story pass Dec 19)
💜 PR Lead. Megan, Dec 18, word for word: "Ok let's change press release and press page, including visuals etc". Dec 19: "let's make the images match storytelling" · "I mean her visionboard but also her manifestations and rewards" · "Also magazine pics" · "Images should match the copy and should tell a story and from now on it should always be the case".
Skills: public-relations, copywriting, copy-editing, graphify (map: graphs/marketing). Visual rules: design/VISUAL-QA.md, rule 9 included.

## For Megan
1. issue11.app/press is updated and live: new headline, new app screens, and the images now tell one story (the Pilates Princess: her vision board, her manifestation, her action and reward, her magazine).
2. "Pinterest meets a habit tracker" is gone from the page body and from the press release. It is still in the site footer, which I did not touch.
3. The press release is rewritten (v4) and waits for your OK. It leads with "ISSUE11 gamifies manifestation". Nothing was sent.
4. I need 3 things from you: a real photo of your original printed magazine, a yes or no on the founding price and ISSUE100 lines, and your pick of quote.
5. One thing to fix soon, outside this task: the link preview image for the whole site still says "ON THE APP STORE DEC 11".

## Before and after (key lines)
| Where | Before | After |
|---|---|---|
| /press headline | ISSUE11 launches on iPhone: the vision board app that turns your vision board into a personal magazine | ISSUE11 for iPhone: your vision board, with a plan and a reward. |
| /press subhead | ISSUE11 turns your saves and your own words into a personalized magazine about the life you want, with one small action at your own pace. | ISSUE11 is a visual journal that helps you set goals, build habits, and turn your progress into a magazine you can print. |
| /press dark block, big line | "Long story short: it's like Pinterest meets a habit tracker, except your progress becomes a personalized magazine." (as a quote) | Set the goal, take action and get the reward. (no quote marks; your landing line) |
| /press founder quote | "We built ISSUE11 to give people a place to focus on the life they want…" | unchanged |
| /press News | your 6 paragraphs | your 6 paragraphs, word for word, plus 1 added after the second: "In the app, users create a vision board, break their manifestations down into daily or weekly actions and choose their own reward. The photos and words they save along the way become a magazine they can download or get printed." |
| /press How it works | My saves · Your Issue · Journal (old screens) | Create your vision board · Your manifestations · Actions & rewards · "I did it" · Your magazine (new screens, your landing sentences) |
| /press Printed Issue fact | $29.99, ordered in the ISSUE11 app. Free standard shipping in the US. | $29.99 per copy, sold separately, including standard U.S. shipping. At 40 pages, you can preview your magazine and order it in print. |
| /press FAQ answer 2 | "…It launches on the App Store on December 14, 2026." (visible when opened) | date sentence removed |
| /press link preview text | …turns your saves and your words into a personalized magazine about the life you want. Press kit. | ISSUE11 is a vision board app for iPhone. Set the goal, take action, get the reward, and turn your progress into a magazine you can print. Press kit. |
| Release headline | ISSUE11 for iPhone: the vision board app that turns your vision board into a personal magazine | ISSUE11 gamifies manifestation: a vision board app for iPhone with a plan and a reward |
| Release first line | …is now on the App Store, introducing a new approach to manifestation, personal reinvention and personalized magazine creation. | …is now on the App Store. It gamifies manifestation: you set a goal, break it into small actions, choose your own reward, and your progress becomes a personal magazine you can print. |
| Release trial | 1-week free trial | 7-day free trial (same offer; the paywall says "7 days free") |

Not changed on the live page, on purpose: yearly price and trial line, founding price, ISSUE100, monthly price, "App Store" fact, the 3 FAQ questions, media contact (megan@issue11.app stays, it is the public press contact), the footer.

## What was published
- Framer, issue11.app, two publishes, each with /press as the only changed page (checked in Framer's publish list before each one):
  - `9205fcfa8` (Dec 18 evening PT): copy, new app screens, press kit screens, FAQ date, link preview text and image, tablet layout fix.
  - `3c96b1eba` (Dec 19): the image story (below).
- Branches `press-page-redesign-update` and `press-image-story` were merged to main. The older branch `satin-spark` was not touched.
- Verified live after each publish: curl (new lines present; "habit tracker" appears 3 times, all three in the footer, 0 in the page body; no "December", "Dec 1x" or "coming soon"), the 3 FAQ answers opened in a browser, download links are plain https links that return 200, and screenshots looked at on desktop 1440 and iPhone 14.
- Screenshots: `drafts/pr/previews/2026-12-18-press-desktop.png` + `-phone.png` (first publish) · `drafts/pr/previews/2026-12-19-press-story-desktop.png` + `-phone.png` (story version, current).
- The press release was NOT published or sent anywhere. /press stays noindex.

## The image story on /press (rule 9: copy beside it → image → why it fits)
One woman, one goal, top to bottom: the Pilates Princess from The Glow Up Issue.
| # | Slot | Copy beside it | Image used | Why it fits |
|---|---|---|---|---|
| 1 | Hero | "ISSUE11 for iPhone: your vision board, with a plan and a reward." | Magazine spread "My vision (January) / My reality (December)", landing gallery | It is her vision board, laid out in her own issue, next to where the story ends. Shown whole, nothing cropped. Replaces the pink torn-paper collage, which showed no vision board and cut a face at the mouth. |
| 2 | News, origin paragraph | "Megan designed and printed a magazine… keeping it on her coffee table" | none | No real photo of your original printed magazine exists in Framer or the repo. Left empty, not faked. |
| 3 | How it works 1 | "Create your vision board. Add photos from Explore or your camera roll…" | App screen: Vision board, "Pilates Princess", 9 photos | Her saves, in the app, as the copy says. |
| 4 | How it works 2 (new) | "Your manifestations. …Pick one and set a daily or weekly action in ISSUE11. You'll see it on Home every time you open the app." | App screen: Home, top. "MY VISION · Pilates Princess", today's action "Tuesday Pilates at 7 a.m." | What she is manifesting, on Home, exactly where the copy says she sees it. |
| 5 | How it works 3 | "Actions & rewards. Break your manifestations down into daily or weekly actions and choose your reward." | App screen: Action + reward. "Go to Pilates every Tuesday at 7 a.m.", target 8, treat "That matching set I've been eyeing from Alo" | The action and the reward she chose, on one screen. |
| 6 | How it works 4 (new) | "“I did it”. That matching Alo set after eight Pilates classes? Tap “I did it” after each class." | App screen: Home, scrolled. The "I did it" button, "My reward · After 8 classes · Alo in butter yellow", check-ins 7 of 8 | The "I did it" moment and the reward getting close. |
| 7 | How it works 5 | "Your magazine. Save the photos and the little things you wrote along the way…" | App screen: magazine page 6, "Pilates Princess", "8 classes already 🥹… Also ordered the set in butter yellow." | Her words and photo became a page, and the reward from step 6 arrives. |
| 8 | Closing, dark block | "Set the goal, take action and get the reward." + your founder quote ("…start creating their own reality") | Two spreads from The Glow Up Issue: "7 AM / I have a usual spot." (Pilates Princess, Tuesday morning) and "Wait. I'm the girl on my vision board." | The finished magazine: the action became a page, and the last line of the story answers the hero image. |
| 9 | Press kit, App screens | Tile names: Vision board · Action and reward · Magazine page · Journal | The 4 matching screens, in story order | Each tile shows what its name says. |
| 10 | Press kit, Magazine pages (new) | Tile names: My vision, my reality · Pilates Princess · The Glow Up Issue | The 3 spreads | Magazine pictures a journalist can download. |
| 11 | Link preview | "…turn your progress into a magazine you can print." | "My vision / My reality" spread | Same image as the hero. |

All images were already in the Framer project and on the live landing page. Nothing was generated or uploaded.

### Need from Megan (shots I did not fake)
1. A real photo of your original coffee-table magazine, for the origin paragraph in the News.
2. A real photo of a printed issue (cover, in hand or on a table). The landing page has a "reading ISSUE11 in a car" image in the print section; I did not put it on the press page because I can't confirm it is a real printed copy. Say the word and it goes in.
3. A cover of The Glow Up Issue as its own image. The spreads show inside pages only.
4. A link preview image, 1200 × 630, with the logo and no date, for /press and for the whole site.
5. PNG exports of the app screens and spreads for the press kit. The downloads are the landing page's WebP files today.

## Waits for your approval
- **Press release v4** (`drafts/pr/press-release-launch.md`): the whole text, and the press angle "ISSUE11 gamifies manifestation". The angle is in the release only. I kept it off the live page because the page is reachable from the site footer and your Dec 18 note keeps that phrase out of user-facing copy.
- **Quote**: the release uses your approved quote (source: drafts/pr/press-kit/PRESS-PAGE.md, "Dec 1 update (Megan's answers)"). Option A: the quote on your new landing page ("We spend so much time scrolling through other people's lives. We built ISSUE11 so you'd be just as excited to flip through your own."). Option B: a quote in your words about gamifying manifestation. No quote was invented.
- **Megan to confirm** (not in the app code, left as is on the live page, in brackets in the release):
  1. Founding price: $39.99 kept before January 11, 2027, then $69.99 for new members.
  2. ISSUE100: 3 months free, first 100 people, US and Canada.
  3. Print at launch: the code ships with print ordering off by default.
  4. "Including standard U.S. shipping" (from the landing page; the server price was not read).
  5. The "App Store" fact on /press says "Search ISSUE11 on the App Store". The app is not there yet. I had no approved line to replace it with.
  6. The landing page promises "a new magazine layout" at milestones; the reward code I read grants stickers. Not used in press copy. The app screens themselves show "ISSUE11 reward · Gallery layout".
  7. FAQ answer 3 on /press says prints are ordered "on issue11.app"; the code starts the order in the app.
  8. The AI helper's name: new screens say "Lucky Star", older files say "The Editor". Press copy says "the AI features".
- **Confirmed in the code** (read-only, Dec 18): no account and data on the phone · 40-page issue · printed copy $29.99, sold separately · yearly $39.99 with 7 days free · monthly $9.99, no trial · vision boards, actions (daily, weekly, days a week, total), your own reward, stickers at milestones, a streak that one rest day does not break, journal private unless shared to the issue. File list in the release notes.
- **Outdated PDFs, do not send**: `drafts/pr/press-kit/OUTDATED-do-not-send-press-release-designed.pdf`, `OUTDATED-do-not-send-press-kit-sheet.pdf`, `OUTDATED-do-not-send-press-page.pdf`. They show the old app and the old quote. Not re-rendered: the layouts are built around the old text and old screens, and the new text is not approved yet. They were already hidden on the live page and stay hidden.
- **Pitches** (`drafts/pr/2026-12-12-launch-pitches.md`): still written for the old app. Refresh after you approve v4.

## Visuals swapped on /press
| Slot | Old | New |
|---|---|---|
| Hero | pink torn-paper collage (issue11-phone-bg-B4.jpg) | "My vision / My reality" spread |
| How it works | My saves, Your Issue, Journal (old app) | Vision board, Home (manifestation), Action + reward, Home ("I did it"), Magazine page (new app) |
| Closing block | no image | 2 spreads from The Glow Up Issue |
| Press kit app screens (thumbnails + download links) | Home, Your Issue, My saves, Journal (old app) | Vision board, Action and reward, Magazine page, Journal (new app) |
| Press kit magazine pages | did not exist | 3 spreads with download links |
| Link preview image | pink card "ISSUE11 LAUNCHES ON IPHONE · DEC 11." | "My vision / My reality" spread |
Kept: app icon (wordmark on black, still the default icon in the code), logo black, logo white. Old screen files are no longer linked anywhere on the page.

## Also fixed while there
- Tablet widths (768 to 1199 px): the phones overlapped each other and the facts were squeezed into narrow columns. This was already broken before today. Now the phones scroll sideways, the facts sit under their heading, and the Downloads heading no longer breaks mid-word.
- The hidden embargo line and date on /press are still hidden (not deleted).

## Left alone (you did not ask)
- The site footer on all pages still says "Long story short: It's like Pinterest meets a habit tracker, except your progress becomes a personalized magazine."
- The 3 blog posts that use the old line.
- The site-wide link preview image (home, blog, privacy, terms, kits) still says "ISSUE11.APP · ON THE APP STORE DEC 11". That breaks your no-dates rule. It needs a new image, which I may not generate.

## Usage
Attempts: 1. Agent runs: 1 (this one), no sub-agents. Framer: 2 merges, 2 publishes.
