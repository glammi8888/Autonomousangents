# treg test + growth plan (Dec 19, 2026)

By 🩶 OPS — Manager. Asked by Megan, Dec 19: "run the test" and "Be creative on how to use Treg.to and tell me how we can use it for eplosive growth of ISSUE11".

## Status in one line
treg did NOT load in this Claude Code room (it isn't in my tools), so **no paid calls ran and $0 was spent**. Everything below comes from treg's public catalog (treg.to/catalog/search, read Dec 19). Each tool ID and price was checked there. Part A (the same questions on both treg and our tools) still has to run, in a session where treg loads.

**To fix (Megan, 2 min):** claude.ai → Settings → Connectors → treg → sign in again if it asks, and set its tools to "allowed". Then start a new room, or tell me and I'll check again. If allowing isn't offered, an org setting is blocking it.

## A. treg vs our paid tools (catalog check; live test pending)

| Need | Our tool today | treg tool (verified ID) | treg price per call | What treg lacks | Verdict |
|---|---|---|---|---|---|
| Google volume + difficulty + ideas | Mangools (KWFinder) | `treg.google.keywords.volume` ($0.0018), `treg.google.keywords.ideas` ($0.001), `seranking.google.keywords.volume` (volume + difficulty + intent, $0.0018), `serpstat.google.keywords.volume` ($0.0005), `dataforseo.x.dataforseo-labs-google-bulk-keyword-difficulty-live` ($0.012 for up to 1,000 words) | about $0.002 per keyword batch | Mangools' rank tracker (SERPWatcher) and its saved lists | **Keep until** the live test shows the same volumes (±30%) for our 3 test words. If it does, cancel Mangools at its next renewal. |
| Google Trends | Mangools trends / none | `treg.google.keywords.trends` ($0.0012) | $0.0012 | nothing | treg wins (we had no clean Trends source). |
| Pinterest search (top pins per keyword) | Apify actor | `scrapecreators.v1-pinterest-search` ($0.0019) | $0.0019 | **No Pinterest Trends anywhere in treg** (searched "pinterest trends": 0 results) | **Keep Apify until** the test, then likely move Pinterest search to treg. |
| TikTok viral slideshows | Apify clockworks (~$1 per run) | `treg.tiktok.search.videos` ($0.001) | $0.001 | Apify's deeper filters | Move the viral watch to treg after the test (about 100x cheaper per search on paper). |
| Instagram hashtag posts | Apify | `treg.instagram.hashtag.posts` ($0.0019) | $0.0019 | same | Same as TikTok. |
| Apify actors through treg | Apify account (cap $30/mo) | `apify.web.scrape.job.start` (free to start; the actor bills at its own rate) | the actor's own price | Doesn't save money; it's the same Apify billing | So "running Apify through treg" doesn't remove the Apify cost. The saving comes from treg's own cheap search tools above. |
| App Store keyword popularity + difficulty | ASOMobile ($59/mo, renews Dec 26) + Applyra ($9.99/mo unlimited) | none. Closest: `dataforseo.x.dataforseo-labs-apple-keywords-for-app-live` ($0.013, words an app ranks for, no Apple popularity score) | $0.013 | Apple popularity + difficulty | **Keep Applyra.** treg can't replace ASO tools. |
| App Store reviews (competitors) | none | `litescrape.app_store.reviews` ($0.00015 a page) | $0.00015 | nothing | New and almost free. |

**ASOMobile:** the app isn't submitted, and Applyra Unlimited already covers difficulty and traffic. **Pause ASOMobile at the Dec 26 renewal ($59 saved) and take 1 month again in the week before submission.** That was already the plan in November ("1 month only timed around App Store submission").

Live test to run once treg loads (budget under $0.10, far under the $1 cap): Mangools vs treg for "goal setting", "vision board app" and "vision board 2027" (US): volume, difficulty, 10 ideas. Pinterest search and TikTok search for "vision board 2027" vs our last Apify rows. Mangools' repeat calls within 24 h are free, so run Mangools first and treg second.

## B. Growth plan with treg, ranked by virality and downloads per dollar

North star (Megan, Dec 19, word for word): "just think Explosive app growth, social media virality, tons of downloads, trendy app every youngster loves to use", "that's the goal" and "think hailey bieber erewhon smoothie for example". The mechanism: an everyday thing turns into a status symbol people post to show who they are. For us that thing is **"my 2027 Issue"**, your own magazine cover. Never imply a celebrity uses or endorses ISSUE11.

treg itself is cheap (all 8 plays together cost under $2 a month). The real costs are agent time and Megan's time, so the ranking is by reach and downloads moved per dollar and per hour. Download numbers are not forecasts. Our one real number is that Pinterest's ~80.7K views/month bring 40 clicks. Honesty rules: no fake accounts, no fake reviews, paid or gifted posts disclosed (#ad / #gifted). Nothing runs on a schedule until Megan says yes.

| # | Play | Why it can go viral | treg tools (all verified) | treg cost | Who runs it | First step |
|---|---|---|---|---|---|---|
| 1 | **"My 2027 Issue" cover trend (the Erewhon smoothie play).** Make the cover THE thing young women post on Jan 1: "I put my 2027 on a magazine cover". Use one repeatable format (before/after: vision board → cover, "Issue 01: The Year I..."), one sound and one hashtag. treg finds the format already winning so we ride it. | A status object you share to show who you are. Every post is an ad, and the cover carries our name. | `treg.tiktok.search.videos` and `treg.instagram.hashtag.posts` for #visionboard2027, #2027goals, #thatgirl, "magazine cover trend"; `treg.google.keywords.trends` to time the peak | ~$0.10 once, then ~$0.02/day during the wave | 💚 Growth Lead + 🎨 The Editor (cover templates) | One scan today: the top 20 videos per tag, the formats and sounds they use, and their view counts. Then a 1-page "cover trend kit" for Megan. If it needs a share button or a watermark in the app, that goes logic-first to Megan before any Replit work. |
| 2 | **Creator seeding** (micro creators, 5K to 50K followers, in vision board, glow up, manifestation and "that girl"). 30 creators get a free year (ISSUE100) and make their own cover, posts disclosed. | Creators are how young women find trendy apps. One hit post can beat a month of pins. | `leewou.creators.search` ($0.007 per creator), `exa.creators.search` ($0.007 a call), `treg.people.email.verify` ($0.00075) | ~$0.50 for a list of 60 | 💚 Growth Lead drafts, Megan sends | Needs Megan's OK (real people's data), and the app must be live (after Apple approves). Build the list now, send at launch. |
| 3 | **Daily trend radar.** Every morning: the 10 rising sounds and formats on TikTok and IG in our niche, plus 3 ready-to-film ideas using our cover. Speed decides who wins a trend. | Being early on a sound or format is the cheapest reach there is. | `treg.tiktok.search.videos`, `treg.instagram.hashtag.posts`, `treg.reddit.search.posts` | ~$0.02/day (~$0.60/mo), against ~$1 per Apify run today | 💚 Pinterest/social room | It replaces the Apify viral watch once the live test passes |
| 4 | **Pinterest click lift.** It's already our proven channel. Every week, pull the top 25 pins for 20 keywords and copy what wins clicks. | Pinterest is where most of our sign-ups came from. Doubling the click rate is about +40 clicks a month. | `scrapecreators.v1-pinterest-search`, `treg.google.keywords.trends` | ~$0.04/week | 💚 Pinterest SEO | One run, then compare with our 5 best pins |
| 5 | **Hooks from real pain.** The 1 to 2 star reviews of the top 10 vision board and manifestation apps, plus Reddit threads, become first lines for TikToks and pins ("my vision board app kept making me feel guilty, so...") | Hooks in the audience's own words stop the scroll | `litescrape.app_store.reviews`, `treg.reddit.search.posts` | ~$0.02 once | 💚 ASO & Opportunity Scout | List the 10 app IDs (free in Applyra), then pull 5 pages each |
| 6 | **Be the answer in AI search.** "best vision board app", "app that turns my vision board into a magazine" | Steady downloads, but not viral | `treg.ai-search.chatgpt.scrape`, `treg.ai-search.gemini.scrape`, `perplexity.web.search.fast` | ~$0.06/week | 💚 SEO/AEO block + Backlink Outreach | After launch |
| 7 | **SEO long-tail** for "vision board 2027 ..." pages | Slow and compounding, not viral | `treg.google.keywords.ideas`, `seranking.google.keywords.volume`, `treg.google.serp.organic` | ~$0.05 per 20 words | 💚 SEO block | After the Mangools vs treg test |

### What is ISSUE11's "smoothie"?
We copy the mechanism, not the person: an everyday thing that turns into an identity badge. It looks good, it's a little limited, you recognize it instantly in a feed, and it has an "if you know, you know" feel. Three candidates, best first:
1. **The cover of YOU (the badge).** One signature look that's recognizable in a feed: the ISSUE11 masthead, the issue number ("Issue 01 · 2027") and your cover line. People post it to say "this is who I'm becoming". It costs nothing new, since the app already makes covers. We need a share-ready 9:16 export (logic-first to Megan).
2. **A limited drop.** A "First Edition 2027" cover frame, only for people who start before a date (for example Jan 11, when the price goes up). The scarcity is real and it's tied to a real deadline. Nothing fake.
3. **A creator collab issue.** A micro creator makes a "guest editor" cover template that her followers can use, disclosed as a paid or gifted collab. It's creator-adjacent, with no celebrity needed.
treg's job: `treg.tiktok.search.videos` and `treg.instagram.hashtag.posts` to see which creators, formats and moments make "aesthetic object as identity" products spread (for example #thatgirl, "magazine cover" templates, "2027 era" posts), and `leewou.creators.search` for the guest editors. Never imply a celebrity uses ISSUE11, and never use a celebrity's name or face in our content without a real deal.

**Timing matters more than anything:** the vision board wave peaks around Jan 1, and the app isn't on the App Store yet. Until it is, plays 1, 3 and 4 send people to the issue11.app waitlist. Play 2 waits for launch.

## C. The score: paying subscribers (Megan, Dec 19)
Megan, word for word: "we need 100 app subscribers at launch, then goal is 500 then 1000 then 2000 then hopefully 5000", then "ok then goal is 10,000". Ladder: 100 at launch → 500 → 1,000 → 2,000 → 5,000 → **10,000**. Paying subscribers are the score. Sign-ups (6 so far) are the step before.

### Current goal: $20K MRR (10,000 paying is the bigger goal)
Megan, Dec 19, word for word: "I mean current goal is 20k MRR but 10,000 users i really like that idea". Reuse the existing Notion page "ISSUE11 Growth Plan: $20K MRR, No Ad Spend". It says **no ad spend**, so the paid-ads steps further down are a later option for Megan to decide, not part of the $20K plan.

Take-home per month after Apple's 15%: founding Yearly ~$2.83 · regular Yearly ($69.99) ~$4.96 · Monthly ~$8.49.
| Mix | Paying subscribers needed for $20K MRR |
|---|---|
| All founding Yearly | ~7,060 |
| All regular Yearly | ~4,035 |
| All Monthly | ~2,356 |
| **Realistic: first 100 founding, then 80% Yearly / 20% Monthly at regular price** | **~3,560** |
So $20K MRR sits between the 2,000 and 5,000 rungs of the ladder (~3,560 paying, roughly 36,000 downloads at ~10%). 10,000 paying clears it in any mix. The 80/20 split is a guess; real numbers come from RevenueCat after launch.

### How long will it take? (Megan, Dec 20: "how long will it take") All ESTIMATES
The clock starts on launch day (still not set). Speed depends on one number: **downloads per month**. With ~10% of downloads paying, before churn:
| Downloads per month | New paying per month | Time to ~3,560 paying ($20K MRR) |
|---|---|---|
| 1,000 | ~100 | ~3 years. Churn may stop it short |
| 3,000 | ~300 | ~12 months |
| 6,000 | ~600 | ~6 months |
| 10,000+ (a trend hits) | ~1,000+ | ~3 to 4 months |
Today's reach is ~40 Pinterest clicks a month, so the plays exist to lift that roughly 75x, to ~3,000 downloads a month.
Plan case (plays working, ~3,000/mo by month 3): 100 in launch month · 500 by month 2 to 3 · 1,000 by month 4 to 6 · 2,000 by month 6 to 9 · **$20K MRR at month 9 to 15** · 10,000 in about 2 to 3 years. Re-check after 30 days of real launch data and replace these guesses.

### Working backwards from 100 paying (all ESTIMATES)
| Step | Assumption | Source / confidence |
|---|---|---|
| Download → paying (hard paywall, 7-day free trial on Yearly) | ~10% | RevenueCat "State of Subscription Apps" reports hard-paywall apps converting several times better than freemium, with a median around 10%+ of downloads paying by about day 35. From memory: **verify the current edition before relying on it** |
| Store page visit → download | ~30% | A typical App Store product page range. Estimate. Applyra/App Store Connect will give our real number after launch |
| Waitlist sign-up → download in launch week | ~30% | Our guess for a warm list that gets a launch email. No data of our own yet |

So 100 paying ≈ **~1,000 downloads ≈ ~3,300 store page visits**. From the waitlist alone it would take **~3,300 sign-ups** (30% × 10% = 3%). We have 6. **The waitlist can't carry the launch by itself.** Launch week has to bring ~1,000 downloads from social reach (plays 1 to 3) plus the waitlist.

### Which plays get which milestone
| Milestone | Downloads needed (at ~10%) | Plays that carry it |
|---|---|---|
| 100 at launch | ~1,000 | Play 1 (cover trend timed to New Year and launch), play 2 (30 seeded creators posting in launch week), waitlist launch email, play 4 Pinterest to the waitlist until launch |
| 500 | ~5,000 | More creator rounds (paid micro creators once we know cost per download), play 3 trend radar, ASO (listing v16 + screenshots) |
| 1,000 to 2,000 | ~10,000 to 20,000 | Paid ads (Apple Search Ads, then Meta/TikTok with the creator videos that worked), only once real trial-to-paid is known. Plus referrals (gift an Issue). Plus AI search and SEO compounding (plays 6, 7) |
| 5,000 | ~50,000 | All of the above at scale, plus the limited drops and guest-editor issues repeating each season (New Year, birthday, summer "era") |
| 10,000 | ~100,000 | A real paid engine (ads profitable on real payback numbers), an always-on creator program (dozens a month), the cover as a recognized format that people post without being asked, and press when a trend hits. Needs the paid funnel to pay back within the first year, which we can only judge after launch data comes in |

### Money check (after Apple's 15%)
Prices (Megan, Dec 19, word for word: "Keep founding price"): Monthly $9.99, no trial (~$8.49/mo, ~$101.88/yr). Yearly $39.99 with a 1-week free trial for founding members who subscribe before Jan 11, 2027 (~$33.99/yr). After that, $69.99 for new members (~$59.49/yr). Nothing changes in the app, site or press page.

The table assumes the first 100 are founding members and everyone after pays the new price.
| Paying subs | All Yearly | 80% Yearly / 20% Monthly |
|---|---|---|
| 100 (founding) | ~$3.4K/yr | ~$4.8K/yr |
| 500 | ~$27.2K | ~$31.9K |
| 1,000 | ~$56.9K | ~$65.9K |
| 2,000 | ~$116.4K | ~$133.9K |
| 5,000 | ~$294.9K | ~$337.8K |
| 10,000 | ~$592.4K | ~$677.6K |
These are yearly run-rates if everyone stays. Real churn will lower them. The 80/20 split is a guess. **Flag:** if submission slips past Jan 11, no one can get the founding price at launch, and the "First Edition" deadline in the smoothie section has to move with it. That's one more reason the launch date matters.

**One date only Megan knows:** the target launch (submission) date. "100 at launch" needs the cover trend and the creators lined up for that week, so it decides when plays 1 and 2 start.

## Recommendation
Fix the treg connector permission (2 min). Then, in one lean run, I do the $0.10 test plus the play 1 scan, and bring you a "My 2027 Issue" cover trend kit before New Year's. Separately, pause the ASOMobile renewal on Dec 26.

## Honest limits
- No live treg data yet. Prices are catalog list prices; some providers charge even when they find nothing (capped at $1 a call).
- Sign-up estimates are rough guesses from one funnel number.
- Skills: I worked from the decision-brief format and the team maps already summarised in the handoff. I didn't load the other 5 named skills, because no live data came in for them to work on. Load them for the live run.
