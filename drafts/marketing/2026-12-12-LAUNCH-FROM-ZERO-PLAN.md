# ISSUE11 launch from zero (DRAFT for Megan)
Dec 12, 2026 · 💚 GROWTH · skills: launch, viral-app-launch, directory-submissions, influencer-marketing, referrals, social, ads-apple, revenuecat, copywriting, graphify.
Drafts only. Nothing posted, sent, scheduled, created or bought. **R = release day**, the day the App Store link works (no earlier than Mon Dec 14). Builds on, does not redo: `drafts/launch-prep/2026-11-26-launch-spike/` (Product Hunt, Search Ads, creators, launch order) and the Notion [Growth Plan: $20K MRR, No Ad Spend](https://app.notion.com/p/42c997ea4810813fa102e1aa48b16511).

## The one bet ($0 to $300, Megan's ~1 hour a day)
**Megan's own face, every day, Dec 26 to Jan 11: one "make my 2027 Issue with me" video + 15 honest founder comments on that day's vision-board videos.** Everything else on this page supports it.
Why this bet:
- **Timing.** New Year is this category's best window: apps with New Year promotions got 14% more new paying customers a day, and Health & Fitness stayed 11% above baseline through January ([RevenueCat holiday data](https://www.revenuecat.com/blog/growth/holiday-offers-subscription-apps)). Our founding price ($39.99 until Jan 11) is a real deadline, so no fake promo is needed.
- **Format.** Videos that show the app in use converted 0.5% to 1% of views to installs, memes 0.05% to 0.2% (Flame founder, Superwall podcast, via the Growth Plan). A magazine cover reveal is made to be shown.
- **Founder-led works with no audience.** Stella's founder reused one viral affirmation format and put the app in as the answer (Growth Plan, Engine 1). Benji: founder-led content first, about 3 posts a day, keep what gets traction, paid only later ([Viral App Launch KB §19](https://app.notion.com/p/429997ea48108162b701f6d35bacad8d)). Hunter Isaacson: test content early, then keep seeding with small creators ([Growth KB](https://app.notion.com/p/40b997ea481081b3b3eadfa6efc0dc5a)).
- **Founders who did it with their own face (deep search, Dec 12):** Candle's 3 cofounders filmed themselves daily on 3 TikTok accounts: 5M, 7.1M and 1.8M views, about 60K downloads and $30K in 4 months (Sensor Tower, via [Social Growth Engineers](https://www.socialgrowthengineers.com/candle-30k-3-3-founders-going-viral)). BePresent's founders Jack and Charles Winston: founder videos + selfie-then-app-screenshot slideshows, about 1 hour a week to make, best slideshow 8.9M views, about 40K downloads a month and $20K MRR (Jan 2025, [case study](https://reelsfarm.com/blog/bepresent-tiktok-marketing-case-study)). Alberto Pérez (Flowfy): slideshows only, 2M to 5M views a month, 100K downloads, warns against automated posting ([Tap & Swipe](https://tap-and-swipe.com/episodes/alberto-tiktok-slideshows)). Coconote: about 25 part-time creators with 5K to 10K followers and a personal email in bio, no agency creators, $1M ARR in 4 months with no paid ads ([RevenueCat Sub Club](https://www.revenuecat.com/blog/growth/brett-zack-coconote-sub-club-podcast-2026)). All self-reported or tool estimates, not audited.
- **What not to lean on.** Product Hunt with no audience: 5 upvotes, 0 sales (Textfold, Oct 2026, via the Growth Plan); another launch got 1 upvote ([Indie Hackers postmortem](https://www.indiehackers.com/post/postmortem-our-product-hunt-launch-got-1-upvote-heres-everything-that-went-wrong-56ee98d76d)). We still do it once, as a cheap spike. No source found with real numbers for comment marketing or a New Year vision-board launch, so §7 is a test we measure, not a proven engine.
Megan's hour: 20 min film + post · 25 min comments from the agent's list (§7) · 15 min replies and creator DMs.

## 1. Launch-day link switch (waits on the live App Store URL)
**Recommend: one App Store campaign link per source, switched by agents the hour the link works.** Link: `apps.apple.com/app/apple-store/id<APP ID>?pt=<provider token>&ct=<source>&mt=8`, made in App Store Connect → App Analytics → Campaigns (Megan copies the provider token once; App Analytics shows downloads per `ct`).

| What changes | To | Who |
|---|---|---|
| Homepage: 11 "guest list" lines + header button ("Get on the guest list before the Dec 14 launch") | "Get the app, 7 days free" → App Store (`ct=home`) | OPS (Framer, standing OK to publish issue11.app) |
| 74 blog posts: the CTA button (sample post: 6 links to `/free-kits`) | Same button, `ct=blog`. In-text kit links stay (they grow the email list) | OPS, one CMS component change, then spot-check 5 posts on phone |
| 3 kit pages (`/free-kits`, `/vision-board-kit`, `/rebrand-kit`) | App Store button at the top, kit download below (`ct=kit`) | OPS |
| Pinterest: every Metricool pin scheduled for R or later | App Store link (`ct=pinterest`) | Pinterest agent via Metricool update; pins already live keep their kit link, which now shows the App Store button |
| /press, /thank-you, /terms | Already in LAUNCH-DAY-ORDER.md | OPS |

⚠️ This replaces the rule "every pin links to a free kit page" (CURRENT FACTS) for new pins only. Approving this page = that OK.

## 2. Deal and launch sites (free memberships via Apple offer codes)
**Recommend: reuse the ISSUE100 offer** (already created Dec 2: free 3 months, new subscribers, US + Canada) and add one custom code per site under it, so Apple counts redemptions per site without using more of the 10 active offers Apple allows per subscription ([Apple](https://developer.apple.com/help/app-store-connect/manage-subscriptions/set-up-offer-codes)). Codes are letters and numbers only (no hyphens), redemption limit 100 each, expiry Mar 31, 2027. Total: 5 codes, max 500 free memberships.
**Rule on every post:** the code is free, full stop. Never ask for a rating, review or upvote in exchange (Apple guideline 5.6; Product Hunt bans upvote asks).

| Order | Where | When | Code | Status |
|---|---|---|---|---|
| 1 | Product Hunt (kit ready in PRODUCT-HUNT.md) | First Tue to Thu after R, 12:01 AM PT | PHUNT11 | Free, verified Nov 26 |
| 2 | Indie Hackers product page + founder post | R+1 | INDIE11 | Free, kit §3 of backlink kit |
| 3 | AlternativeTo + SaaSHub (alternative to the vision board apps) | R+1 | none needed | Free, kit §2, §4 |
| 4 | iOS sites: AppAdvice, App Saga, AppPicker (submit forms) | R+2 | APPS11 | Listed free in a Dec 2, 2026 roundup ([SaaSCity](https://saascity.io/blog/best-directories-ios-apps-2026)); not checked on each site |
| 5 | Uneed (free waiting line) | R+2 | UNEED11 | Free line exists, mobile apps not stated |
| 6 | r/AppHookup | Only after 10+ ratings, if mods pre-approve | HOOKUP11 | ⚠️ Mods pre-approve every post since Nov 2025; App Store-based offers allowed, RevenueCat-only unlocks not ([mirror of their rules post](https://reddit.birdcat.cafe/r/AppHookup)). Reddit itself unreachable from here |

Skip: BetaList (all submissions paid, BetaList's own help page, Nov 24).

## 3. Creator revenue share
**Recommend: one Apple offer per creator, named after the creator** (reference name `CREATOR SIENNA`), with one custom code (`SIENNA11`): **1 month free on the yearly plan**, new subscribers. Start with 6 creators.
- **What RevenueCat can and can't show (checked today):** RevenueCat Charts can filter and segment revenue by **Offer** ([Charts docs](https://www.revenuecat.com/docs/dashboard-and-metrics/charts)), and webhooks carry an `offer_code` field that "can be null" ([event fields](https://www.revenuecat.com/docs/integrations/webhooks/event-types-and-fields)). RevenueCat staff say that field holds the offer's **reference name, not the code** ([community](https://community.revenuecat.com/dashboard-tools-52/can-we-track-redemptions-for-specific-custom-codes-in-reports-or-the-revenuecat-dashboard-7427)). So **per-code revenue is NOT available in RevenueCat**; per-offer revenue is. That is why each creator gets her own offer.
- **Limit:** 10 active offers per subscription. ISSUE100 + the creator free-year offer use 2, so max 8 creator offers; keep 2 spare. Creator 9+: one shared "Creators" offer, split by Apple's per-code redemption counts.
- **Must be true first:** the in-app purchase key is uploaded in RevenueCat (needed for offer-code revenue, [RevenueCat iOS offers](https://www.revenuecat.com/docs/subscription-guidance/subscription-offers/ios-subscription-offers)), and one real redemption test shows the offer name in RevenueCat.
- **Share:** 30% of first-year net revenue (after Apple's cut and refunds) from her offer, paid monthly once it reaches $25. In range of indie programs (25% to 50%, Growth Plan Engine 2). No upfront pay until revenue per 1,000 views is known (Cal AI rule, Growth Plan).
- **Disclosure:** #ad in the caption + TikTok content disclosure toggle / Instagram "Paid partnership" + said out loud. A negative honest video is allowed.
- **Shortlist of 10 (method):** start with the 6 handles in CREATORS.md + the Notion [Creator Pipeline](https://app.notion.com/p/42e997ea4810811297d7e623e5c27793). Agent adds 4+ from the same Apify TikTok run as §7 (terms: personal magazine, vision board 2027, journal with me, that girl journal). Keep only: 1K to 50K followers · posted in the last 30 days · real comments from women · no agency email (Coconote's small creators beat agency ones, Growth Plan) · nothing off-brand in 3 months.
- **DM (Megan sends herself):**
> Hi {name}! Your {video} stuck with me, especially {detail}. I'm Megan and I made ISSUE11, it turns your vision board into a personal magazine. Want a free year? And if you'd like, your own code that gives your followers a month free, with 30% of the first-year revenue it brings in going to you. Any video would need #ad. No script, and totally fine if it's not for you. Megan

## 4. "Your 2027 Issue" cover challenge
**Recommend: #My2027Issue, 3 weekly rounds (Dec 28 to Jan 17), winner picked by Megan, prize = a printed copy of her Issue.**
- How to enter: post your 2027 cover on TikTok, Instagram or Pinterest with #My2027Issue and tag @issue11. Made in ISSUE11 **or by hand** (collage, Canva, paper). Both count the same, so no purchase is needed.
- Judged on creativity (skill, not a draw). Winner each Monday; she gets a free-year code to make her Issue, then the printed copy ships free (US).
- Legal line: *No purchase necessary. Open to legal US residents 18+. Void where prohibited. Ends Jan 17, 2027, 11:59 PM PT. Not sponsored or endorsed by TikTok, Instagram, Pinterest or Apple. Full rules: issue11.app/challenge-rules.* OPS drafts the rules page; Megan OKs it.
- Winner address: Megan collects by email, uses it only to ship, deletes it after.
- Check the hashtag on TikTok before day 1 (not checked here).

## 5. Calendar
**Launch days, lighter (R to Dec 25):** R: switch links (§1), Product Hunt saved, Search Ads on (§6) · R+1 to R+2: sites §2 · daily: 1 video + comments if Megan has time · Dec 21 to 23: film 4 videos ahead for Christmas week · Dec 24 to 25: off.
**New Year window** (Pinterest max 3 pins a day; each video = Megan, phone, real app screens; on busy days post it as a slideshow: selfie on slide 1, app screens after, the BePresent format):

| Day | Pinterest focus | Megan's video | Blog/SEO push |
|---|---|---|---|
| Sat Dec 26 | 2027 vision board | Make my 2027 Issue with me, cover first | new-year-vision-board |
| Sun Dec 27 | end of year reflection | My 2026 in 5 photos, then the 2027 cover | end-of-year-reflection |
| Mon Dec 28 | word of the year | Picking my word for 2027, it goes on page 1 | word-of-the-year-ideas · challenge starts |
| Tue Dec 29 | Pinterest saves to magazine | My Pinterest saves became pages | pinterest-vision-board |
| Wed Dec 30 | new year journal prompts | 3 prompts I answered in my Issue | new-year-journal-prompts |
| Thu Dec 31 | new years eve rituals | NYE: reading my 2027 Issue out loud | new-years-eve-rituals |
| Fri Jan 1 | new year intentions | Flip through my finished 2027 Issue | new-year-intentions |
| Sat Jan 2 | vision board party | Vision board night, but make it a magazine | vision-board-party |
| Sun Jan 3 | sunday reset | Sunday reset: one small action from my Issue | sunday-reset |
| Mon Jan 4 | career vision board | My career page for 2027 | career-vision-board · challenge winner 1 |
| Tue Jan 5 | personal magazine | Duet/stitch the best #My2027Issue cover | personal-magazine |

Then to Jan 11: "founding price ends Jan 11" in captions, true and dated. Blog push = OPS adds the App Store CTA + one 2027 line to that post.
**7 hooks** (first line on screen):
1. i turned my 2027 vision board into an actual magazine
2. pov: your pinterest saves finally became something
3. make my 2027 issue with me
4. the cover of my 2027 is ready
5. i made an app because my vision boards kept dying in my camera roll
6. flip through the year i'm planning
7. this is the page i'm reading every morning in 2027

## 6. Apple Search Ads
**Recommend: keep the existing plan, $10/day, hard cap $150, R to R+14** (APPLE-SEARCH-ADS.md: 7 exact keywords, stop rules, setup steps). Add one ad group:
- `Competitors exact`, start bid $0.75, Search Match off: `vizzy` · `perfectly happy` · `vision board ++` · `myla` · `success era` (app names checked in the US App Store today). Third-party guides say bidding on a competitor's name is allowed ([RocketShip HQ](https://www.rocketshiphq.com/bid-competitor-keywords-apple-search-ads/)); Apple's policy page doesn't address it. Never in our App Store keyword field or screenshots.
- Stop rule for this group: $20 spent with 0 installs → pause it.
- Setup (Megan, ~25 min): ads.apple.com → Advanced → campaign US, Search results, $10/day, end date → ad group "Core" (7 keywords) + ad group "Competitors" (5) → negatives `magazine cover`, `fake magazine cover`, `canva` → default ad → Start → screenshot to Growth.

## 7. Daily TikTok comment-target list
**Recommend: the agent reuses the approved Apify TikTok scraper from the viral watch, once a day at 8 AM PT, about $0.10 a run.**
1. Search (last 48 hours, US): `personal magazine tutorial` · `vision board 2027` · `how to make a vision board` · `2027 goals` · `journal with me` · `pinterest magazine`.
2. Keep 15: 2K to 300K views (big enough to be seen, small enough that a comment isn't buried) · comments open · a person, not a brand · no kids · topic fits (no money pics for beauty prompts).
3. Write one comment per video in **Megan's founder voice, helpful first, then honest that she made ISSUE11**. Never pretend to be a customer, never a link, never the same text twice.
4. Output: `drafts/tiktok-comments/YYYY-MM-DD.md`, table: link · creator · views · suggested comment.
Examples:
- "the step where you cut it down to 9 images is so good. I made an app that turns a board like this into a little magazine, and that step is my favorite part too"
- "saving this for the 1st. I made an app for this exact thing (ISSUE11) because my boards kept getting lost in my camera roll"
- "your word of the year on the cover is genius. I made ISSUE11 so I could do this as a magazine, stealing the idea for my own"
Megan posts from her own account. Agents never post, never automate an account, never create one.

## 8. Needs Megan (yes/no)
1. **Money:** up to $250 total through Jan 17: Apple Search Ads $150 cap (incl. 5 competitor names) on the business card + 3 printed-copy prizes + ~$5 Apify? *(Recommend yes: the ads tell us which words bring paying users.)*
2. **Codes:** after approval, create 5 site codes under ISSUE100 (100 each) + 6 creator offers (1 month free on yearly, one code each)? *(Recommend yes: it is the only way RevenueCat shows revenue per creator.)*
3. **Creator share:** 30% of first-year net revenue from each creator's code, paid monthly from $25? *(Recommend yes: pays only from real revenue.)*

**Not verified here:** BetaList price (own page said paid Nov 24; a roundup says free basic) · r/AppHookup rules today (Reddit blocked) · Apple's own word on competitor bidding · that RevenueCat shows the reference name for each creator offer (needs one live test) · Uneed and the iOS review sites' current forms · #My2027Issue use on TikTok.
**Skills/plugins found (listed only, nothing installed; rule 7 scan + Megan's OK first):** Manifold (find-tiktok-creators, vet-creator; sends search terms and a sign-in to Manifold's servers) · asodev (featuring-nomination, in-app-events; can call the ASO.dev API with app ids) · Hyper Marketing (TikTok, Pinterest, ads skills; remote server, sends account data to Hyper). Recommend none now: Apify + our installed skills cover this page.
