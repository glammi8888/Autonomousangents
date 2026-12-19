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

## B. Growth plan with treg, ranked by sign-ups per dollar

Sign-up numbers are estimates, not forecasts. Our only real data: ~80.7K Pinterest impressions/month → 40 clicks → most of our 6 sign-ups. So clicks are the lever. Nothing runs on a schedule until Megan says yes.

| # | Play | treg tools (all verified) | Cost | Who runs it | First step |
|---|---|---|---|---|---|
| 1 | **Pinterest click lift.** Each week, pull the top 25 pins for our 20 keywords. Note which titles, formats and words win saves and clicks. Feed that into the Click-first brief. Doubling click rate on 80.7K impressions = about 40 extra clicks a month. | `scrapecreators.v1-pinterest-search`, `treg.google.keywords.trends` | ~$0.04/week | 💚 Pinterest SEO | One run on our 20 keywords, then compare with our 5 best pins |
| 2 | **Competitor review mining.** Read the 1 to 2 star reviews of the top 10 vision board and manifestation apps. Their complaints become our pin titles, landing lines and listing words ("finally a vision board that...") | `litescrape.app_store.reviews` | ~$0.01 once | 💚 ASO & Opportunity Scout | List the 10 app IDs (free in Applyra), then pull 5 pages each |
| 3 | **Be the answer in AI search.** Each week, ask ChatGPT, Gemini and Perplexity 10 buyer questions ("best vision board app", "app that turns my vision board into a magazine", "goal setting app with rewards"). See who they cite. Then answer that exact question on issue11.app, and get onto the cited pages (Backlink agent drafts, Megan sends). | `treg.ai-search.chatgpt.scrape`, `treg.ai-search.gemini.scrape`, `perplexity.web.search.fast` | ~$0.06/week | 💚 SEO/AEO block + Backlink Outreach | First baseline: 10 questions x 3 engines |
| 4 | **Reddit demand mining.** Find live threads asking for vision board, manifestation or 2027 goals apps. The Reddit Specialist drafts honest replies; Megan posts them herself, disclosed. | `treg.reddit.search.posts` | ~$0.01/week | 💚 Reddit Specialist | 10 searches, list the top 15 threads |
| 5 | **New Year timing.** Trends for 5 terms show which week the peak hits, so pins, the blog and the launch push land on it. Late Dec to mid Jan is the biggest wave of the year for this niche. | `treg.google.keywords.trends` | ~$0.01 once | OPS | Run this first. It's needed now, before the peak. |
| 6 | **SEO long-tail gap.** Low-difficulty "vision board ..." pages the SEO block can write | `treg.google.keywords.ideas`, `seranking.google.keywords.volume`, `treg.google.serp.organic` | ~$0.05 per 20 words | 💚 SEO block | Once Mangools vs treg matches in the test |
| 7 | **TikTok/IG slideshow formats.** Replaces the Apify viral watch. | `treg.tiktok.search.videos`, `treg.instagram.hashtag.posts` | ~$0.02/run vs ~$1 on Apify | 💚 Pinterest/social | After the test |
| 8 | **Creator seeding (after Apple approves).** 50 micro-creators (vision board, glow up, manifestation), email verified, ISSUE100 gift codes. | `leewou.creators.search` ($0.007 per creator), `treg.people.email.verify` | ~$0.40 once | 💚 Growth, Megan sends | Needs Megan's OK first (real people's data rule) |

**Total for plays 1 to 5: under $1 a month.** The real cost is agent time (credits), so turn on only 1, 2 and 5 now. Plays 3, 4 and 6 come after the test. Play 8 waits for Apple approval.

## Recommendation
Fix the treg connector permission (2 min). Then I run the $0.10 test plus plays 5 and 2 once, in one lean run. After that, Pinterest click lift (play 1) goes weekly, if Megan says yes. Separately, pause the ASOMobile renewal on Dec 26.

## Honest limits
- No live treg data yet. Prices are catalog list prices; some providers charge even when they find nothing (capped at $1 a call).
- Sign-up estimates are rough guesses from one funnel number.
- Skills: I worked from the decision-brief format and the team maps already summarised in the handoff. I didn't load the other 5 named skills, because no live data came in for them to work on. Load them for the live run.
