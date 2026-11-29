# Lead magnet demand check #2 (Nov 29, 2026)

Megan, Nov 29: "I think we should work on more lead magnets based off the demand and the pinterest trends". This uses the same method as the Nov 14 check (DEMAND-CHECK-2026-11-14.md): Google US volumes from Mangools KWFinder, Pinterest search-bar suggestions from Apify (`lergassy~pinterest-search-scraper`, keywords mode), and the US growing and seasonal trend lists from Apify (`apt_marble~pinterest-trends-scraper`). It also adds the 4 days of carousel data in drafts/pinterest/viral/VIRAL-WATCH.md.
Raw data: `2026-11-29-pinterest-suggestions.json` (in this folder) and `drafts/pinterest/2026-11-29-us-{growing,seasonal}.json`.

## Google US monthly searches (Mangools, Nov 29)
| Keyword | Searches/mo | Difficulty |
|---|---|---|
| christmas wallpaper | 220,000 (seasonal) | 40 |
| 2027 calendar | 144,000 | 33 |
| journal prompts | 38,200 | 38 |
| bucket list ideas | 22,300 | 25 |
| new years resolutions | 19,000 | 45 |
| 2027 calendar printable | 16,800 | 50 |
| habit tracker | 16,200 | 37 |
| word of the year | 10,500 | 53 |
| vision board template | 8,800 | 41 |
| affirmation cards | 8,200 | 35 |
| savings challenge | 5,100 | 28 |
| 2027 planner | 3,600 | 26 |
| habit tracker printable | 2,900 | 31 |
| goal setting worksheet | 2,300 | 31 |
| shadow work journal prompts | 1,800 | 16 (easy) |
| journal prompts for self discovery | 1,300 | 12 (easy) |
| savings challenge printable | 670 | 21 |
| glow up checklist / new year reset | 190 / 150 | low |

## Pinterest
- **Trend lists (US, data Nov 25):** holiday nails and Christmas wallpapers top the lists again. "pinkmas wallpaper" is up 6,500% this month, and "vintage christmas phone wallpaper" is up 5,500%. None of our niche words are in the top 100, same as Nov 13.
- **Search bar suggests:** "2027 calendar printable free", "2027 goals list / template / bingo / journal page", "2027 bucket list template", "vision board template free printable", "savings challenge printable free", "journal prompts for self discovery / healing / shadow work", and "manifestation wallpaper iphone / pink / money".
- **Viral watch (Nov 26–29):** honest journal prompts saved best for 4 days running (up to 10.3%). Other strong saves: "plan 2027 the honest way" (fear-setting, 12.9%), "12 months, 12 fresh starts" checklists and a 2027 to-do list (281 comments), and a weekly "best self by 2027" series (8.0%).

## Recommendation (ranked)
1. **The 2027 Calendar, ISSUE11 edition.** A printable 12-month magazine calendar with one prompt and one small action per month ("12 fresh starts"). It has the biggest demand by far (144k a month, plus 16.8k for "printable"), it peaks right now, Pinterest suggests "2027 calendar printable free", and it's a fit for our magazine look. US Letter, email-gated, ISSUE11 logo on every page.
2. **Finish the Vision Board Kit** that's already planned (PLAN.md #2). 8.8k a month, and the season peaks in December and January, so it's late if it waits. It's blocked on Megan's layout pick.
3. **The Journal Prompts pack** that's already planned (PLAN.md #4), retitled with the easy keywords: "honest journal prompts for 2027", with self-discovery (1.3k, easy) and shadow work (1.8k, easy) sections. The viral data backs this one the most.
4. Later: a 2027 bucket list template (22k "bucket list ideas"), a pink money savings challenge (pillar 4, 5.1k), and a Pinkmas manifestation wallpaper set as a seasonal add-on to the wallpaper maker.

Skip: a habit tracker. The demand is there (16k), but it pulls ISSUE11 toward a productivity tool, which the product architecture rules out.

Delivery, as before: a Framer opt-in page cloned from /rebrand-kit, email-gated (Megan, Nov 14), PDF download on the success screen. Megan designs the PDFs herself (Nov 14: "Ok no I will do the PDF lol"); the agents write the copy, pick the keywords and build the landing page. **New:** add a hidden "source" field to each form, and tag the pin links to it, so we know which pin brings each signup. The first signup on Nov 29 couldn't be traced.
