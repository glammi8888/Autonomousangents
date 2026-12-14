# Pinterest performance feedback loop · audit + proposal (Dec 14, 2026) · waiting for Megan's OK
Ask (Megan, Dec 14): upgrade the Pinterest agent with an autonomous performance feedback loop: per-pin analytics daily, creative attributes, weekly same-age comparison, Notion Creative Intelligence Playbook, apply learnings while still testing, independent evaluation. Objective: qualified outbound traffic → paying subscribers. Zero added recurring cost.
Baseline (Pinterest app, 11/14–12/14): 80.7K impressions · 1.2K saves · 28 outbound · 0.035% outbound CTR.

## Goal + acceptance criteria
1. Daily per-pin snapshot saved for every pin <= 30 days old (one Metricool call, no manual step).
2. Every new pin has a registry row: pin id, date, format, hook, topic, CTA, link/kit, hypothesis, source.
3. Weekly report compares pins at the same age (day 7 / 14 / 30), checked by an independent QA agent before anything reaches the Playbook.
4. One concise Notion Playbook page (winning patterns · failed tests · recommendations with evidence), updated weekly.
5. New pin batches follow a 70/30 rule: 70% proven patterns, 30% labelled tests with a hypothesis.
6. $0 added cost; scheduling still only after Megan's go.

## Audit
### 1. Metricool per-pin data: works, with one big caveat
- Connector `posts` gives per pin: date+time (PIPO02), title (PIPO03), pin id (PIPO05), impressions (PIPO08), saves (PIPO09), pin clicks (PIPO10), outbound clicks (PIPO11). Tested Dec 14: rows returned for every pin Nov 15–Dec 14.
- Caveat: Metricool numbers are far lower than the Pinterest app for older pins.

  | Pin | Metricool | Pinterest app (30 days) |
  |---|---|---|
  | Project: Personal Rebrand | 12,317 | 33,936 |
  | Lucky girl syndrome | 3,928 | 10,211 |
  | Spoiled by the Universe | 393 | 10,246 |

  Likely cause (unverified): Metricool stops refreshing a pin's numbers some days after publishing, or counts only the original pin and not saves of it. Test: re-pull the same pins on Dec 15 and Dec 17. If the numbers don't move, Metricool is stale.
- Pins published in the last 7 days show 0–16 impressions in Metricool, so data for new pins arrives with a delay.
- Conversions: not in Metricool. CTR = outbound clicks / impressions (computed).
### 2. Alternatives if Metricool is stale (cheapest first)
1. Pinterest API v5 pin analytics: free, accurate, daily per pin. Needs Megan to create a Pinterest developer app once (~10 min) and store the token as an environment secret (Production Safety: API keys need Megan's approval).
2. Megan's weekly screenshot of Pinterest top pins: free, no setup, but costs her time each week and only covers the top pins.
### 3. Conversions
- Clicks → kit signups: the kit pages already carry UTM tags. Signup counts per day could come from Resend contact counts (counts only, no personal data). Needs Megan's OK (user data).
- Paying subscribers: RevenueCat attribution touches payments and subscriptions (approval needed). Proposed for later, not now.

## Proposal: simplest version, built on what exists
- No new agent and no new schedule. The existing 4-hourly Pinterest routine gets one daily step (first run after 6am PT):
  `python3 tools/pinterest/perf.py pull`: one Metricool call (pins <= 30 days) appended to `snapshots.csv`. The math runs in the script, not the model, which keeps tokens low.
- `pins.csv` registry: the agent adds a row when it builds a pin (format, hook, topic, CTA, kit, hypothesis, source). Back-filled for the last 30 days from the existing PINS.md files.
- Weekly (Monday run): `perf.py weekly` builds a same-age cohort table (day-7/14/30 impressions, save rate, outbound CTR by format/topic/CTA).
  - The worker drafts at most 3 claims.
  - A separate QA agent, given only the table and the claims, approves or rejects each one.
  - Rules: >= 5 pins per group, pins >= 7 days old, no claim from a single viral pin, call it a "signal" until it repeats 2 weeks in a row.
  - Approved claims go to the Notion Playbook (max ~1 page) and a one-line summary to Megan.
- Applying learnings: every new batch brief reads the Playbook first and follows 70/30 proven/test. Drafts only; scheduling stays with Megan.
- Cost: $0. Tokens: 1 small call a day, 1 script run and 1 QA agent a week.
- Privacy: the repo is public, so pin performance numbers would be public (ANALYTICS.md already is). Option: keep the CSVs out of git and store the weekly table in Notion only.

## Needs Megan
1. OK this plan (it changes the routine's prompt = the agent's role).
2. OK to read daily kit signup counts from Resend (counts only)?
3. If Metricool turns out stale on Dec 17: Pinterest API (one-time setup) or a weekly screenshot?
