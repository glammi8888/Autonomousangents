# 2027 Savings Challenge: logic (Nov 29, 2026)

Megan, Nov 29: "And Savings challenge". ISSUE11's money pillar (pillar 4: money + soft life; beliefs 2 "you control the process, not the outcome" and 6 "progress counts before it arrives").

## Who it's for
Women 20s to 30s on Pinterest who search "savings challenge" and want a cute, printable way to save for one real thing in 2027 (rent deposit, a trip, debt free, a car, a business). Some are on a tight budget ("low income savings challenge" is a top suggestion), so every page works at $5 a week too. Lexicon: "money + life, real, not aesthetic": rent, bills, debt free, my own business.

## The searches it targets (real data, Nov 29)
Google US (Mangools, DEMAND-CHECK-2026-11-29.md): savings challenge 5,100/mo (KD 28) · savings challenge printable 670/mo (KD 21).
Pinterest autocomplete (Apify `lergassy~pinterest-search-scraper`, keywords mode, raw: `raw-kw.json`):
- "savings challenge" → printable, printable free, biweekly, weekly pay, monthly, tracker, aesthetic, template, low income, mini, 10k, 52 week
- "money saving challenge" → low income, printable, biweekly, 30 day, envelope, free printable
- "2027 savings challenge" → 2027 savings challenge printable, every friday savings challenge 2027, fun friday savings challenge 2027, 2027 biweekly savings challenge, monthly savings challenge 2027
Top pins (pins mode, raw: `raw-pins.json`, reactions = Pinterest's count): biweekly paycheck 26-box tracker 910 · "save $10,000 in one year" 841 · weekday amounts list 274 · 30 days $1,000 hearts 112 · $500 in 30 days 116 · "2027 savings overview" pink flowers 81 · "save exactly $2,027" 22 · "2027 friday savings challenge" 9. Saves and comments per pin: missing (the actor can't read them for search results since Nov 3).
Takeaway: colour-in box trackers, pink, a clear dollar total, a biweekly and a Friday version, small budgets included.

## What's inside (8 pages, US Letter)
1. **Cover.** "the 2027 savings challenge", "free", one colour photo (d39, flying bills, blue sky). Cover lines: 3 trackers, every friday in 2027, what i'm saving for.
2. **Pick your challenge.** Three options side by side with their totals, how to use it in 4 short lines, "skip a week? fine." No streaks, no guilt. Line: "not financial advice".
3. **Tracker 1: the $500 one.** 50 boxes: 20 × $5, 15 × $10, 10 × $15, 5 × $20 = **$500**. Colour any box, any order, whenever you put that amount away.
4. **Tracker 2: every friday in 2027.** 2027 starts and ends on a Friday, so it has **53 Fridays** (checked: 5 in Jan, Apr, Jul, Oct, Dec; 4 in the other months). 53 dated circles by month. You pick the Friday amount: $5 = **$265**, $10 = **$530**, $20 = **$1,060**.
5. **Tracker 3: $2,027 on payday.** For a biweekly paycheck (about 26 a year). 25 boxes × $78 + 1 box × $77 = **$2,027**.
6. **What I'm saving for.** An empty frame to stick or draw a picture of your goal, fill-in lines (saving for / it costs / by when, if you want a date / why), and a 20-step bar to colour (each step = 5% of your number).
7. **Small money tips.** 6 short, plain tips (own account named after the goal, transfer on payday, found money, round up, missed weeks are fine, 24-hour wait on unplanned big buys). No shame about spending. "not financial advice". Photo d37.
8. **Back page.** ISSUE11: your goal as a magazine issue. "It launches on the App Store on December 14, 2026." Photo d36.

Every number is checked in Python by the generator at build time (it stops if a total is off).

## Rules it follows
No promised results, no "you'll save $X by", no financial advice, no shame about spending, no "$20,000" dream line here. Not a budgeting app: just colour-in trackers ("Pinterest meets a habit tracker"). Printables: white, black hairlines, light ink, no photos. Wavy logo on every page, no eyebrows, Inter Tight only.

## After download
1. Opt-in page (later, cloned from /rebrand-kit; not built here): email → PDF on the success screen. Hidden "source" field tagged per pin (DEMAND-CHECK #2).
2. Email 1 (same day): the PDF link + "print page 3, 4 or 5, pick one".
3. Email 2 (a week later): "what are you saving for?" with page 6, and how ISSUE11 turns the goal into a magazine issue.
4. Email 3 (near Dec 14): the App Store launch.
Pins point to the opt-in page; first pin ideas: the Friday fact ("2027 has 53 fridays"), the biweekly 26-box, the $500 mini.
