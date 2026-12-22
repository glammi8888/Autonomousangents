# Graph Report - Autonomousangents  (2026-12-22)

## Corpus Check
- 22 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 311 nodes · 456 edges · 26 communities (19 shown, 7 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pipeline lessons learned (lessons.md)
- Pipeline Planner / Architect
- Installed / scanned skills and connector
- Lessons archive (older ordinary lessons 
- CLAUDE.md — Rules for every Claude sessi
- Spec: Core loop 1
- App Store readiness checklist
- Growth Backlink Outreach agent
- Growth Media Buyer agent
- Lead magnets (free kits, email-gated, US
- ISSUE11/Glammi blog publishing cadence a
- Correction Dec 16: Framer forms only ema
- Decision Dec 19: keep $39.99 founding ye
- Goals: $20K MRR current; ladder 100 → 50
- New Manager room + handoff (Dec 19); Pin
- Customer Panel (synthetic customer teste
- Growth Reddit Specialist agent
- Fact Dec 17–18: Megan redesigned app + o
- Lesson Dec 20: app.json bundle ID must s
- Decision Dec 21: no-reset/no-guilt strea
- Anti-slop checklist doc
- Animated chrome ISSUE11 logo (page brand
- Carousel posting packs = title + link on
- formats3 pin batches rejected twice; ask
- Rule Dec 20: brand logos inside Megan's 
- No launch dates or "coming soon" anywher

## God Nodes (most connected - your core abstractions)
1. `Pipeline lessons learned (lessons.md)` - 131 edges
2. `Installed / scanned skills and connectors log (INSTALLED-SKILLS.md)` - 39 edges
3. `App Store readiness checklist` - 22 edges
4. `Lessons archive (older ordinary lessons moved Dec 19)` - 22 edges
5. `CLAUDE.md — Rules for every Claude session (ISSUE11)` - 18 edges
6. `Pipeline Planner / Architect` - 17 edges
7. `Pipeline Reviewer / Gatekeeper` - 16 edges
8. `Spec: Core loop 1` - 14 edges
9. `Pipeline QA / Tester` - 14 edges
10. `Pipeline Builder` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Daily streaks that reset are allowed (app meant to be addictive)` --semantically_similar_to--> `Decision Dec 21: no-reset/no-guilt streak rules deleted; daily streaks that reset allowed`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/lessons.md
- `Lucky Star: the AI layer (name restored Dec 21)` --semantically_similar_to--> `Decision Dec 21: AI layer is Lucky Star again, not "the Editor"`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/lessons.md
- `Onboarding locked (ONBOARDING-V3.md, Oct 8)` --conceptually_related_to--> `Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)`  [AMBIGUOUS]
  CLAUDE.md → .pipeline/lessons.md
- `Logic first, then screens` --semantically_similar_to--> `Rule origin: start with logic per tab, then screens`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/lessons.md
- `Shared artifacts chain (request→spec→log→test-results→review→approval)` --shares_data_with--> `Pipeline orchestrator (acts for OPS Manager)`  [INFERRED]
  .pipeline/README.md → .claude/commands/pipeline.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Growth goals and pricing (Dec 19)** — _pipeline_lessons_goal_explosive_growth, _pipeline_lessons_subscriber_ladder_mrr, _pipeline_lessons_founding_price_kept, _pipeline_lessons_tiered_pricing_proposal [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Dec 2026 product rule reversals (redesign, Lucky Star, streaks)** — _pipeline_lessons_app_redesigned_chatgpt, _pipeline_lessons_lucky_star_restored, _pipeline_lessons_streak_rules_deleted, _pipeline_lessons_onboarding_lock_lifted [INFERRED 0.85]
- **Skill scan governance (rule 7, scan log, scan lessons)** — claude_rule7_scan_skills, _claude_vendor_installed_skills, _pipeline_lessons_skill_scan_lessons [INFERRED 0.85]
- **Growth agents (backlink, media buyer, Reddit) share the Megan-sends, no-fakery hard-rule pattern** — _claude_agents_growth_backlink_outreach_hard_rules, _claude_agents_growth_media_buyer_hard_rules, _claude_agents_growth_reddit_specialist_hard_rules [INFERRED 0.95]

## Communities (26 total, 7 thin omitted)

### Community 0 - "Pipeline lessons learned (lessons.md)"
Cohesion: 0.04
Nodes (48): Pipeline lessons learned (lessons.md), Audience: Gen Z and millennial women (Pinterest 18-24 = 46%), Business setup: iPostal address, FBN, Apple account, bank, Content POV: 7 beliefs, 4 pillars, Lexicon + Brand Voice Guide, Goal: 100k website visitors/month, Hard paywall for v1 (no Close, LimitedPreview removed), Fact Dec 14: Megan hired a human dev for launch/deployment, ICP + positioning: the disillusioned manifestor, The New Way of Manifestation (+40 more)

### Community 1 - "Pipeline Planner / Architect"
Cohesion: 0.07
Nodes (36): Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Pipeline Planner / Architect (agent file), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Spec section: App Store compliance check, Graphify note: load skill and read map piece first (pinned 0.9.111) (+28 more)

### Community 2 - "Installed / scanned skills and connector"
Cohesion: 0.05
Nodes (43): Installed / scanned skills and connectors log (INSTALLED-SKILLS.md), AEO skill packs (AEOTester, SEO-AEO-GEO Ultimate, SearchFit, AEO advisor) Oct 5, Apify actor apt_marble/pinterest-trends-scraper (PASS), app-store-review, react-native-best-practices, review-ready-scan/precheck, asc-submission-health, Applyra connector (scan passed; never connect App Store Connect), appstore-screenshots + Sonar ASO scans (Oct 15), asodev + sentry plugins scanned (install with limits; Megan later declined), ASOMobile connector (pass with rules; tokens) (+35 more)

### Community 3 - "Lessons archive (older ordinary lessons "
Cohesion: 0.06
Nodes (33): App Masters 7-step ASO-first framework (Notion ASO Results Round 1), Lessons archive (older ordinary lessons moved Dec 19), AEO room lessons (17MedSpa, Glammi articles, Framer CMS), Megan photo library (editorial, chrome) and duplicate checks, ASO & Opportunity Scout owns all ASO (App Masters framework), ASO listing v15: Applyra + ASOMobile merge lessons, Brand revamp Oct 21 (calm white, Inter Tight, baby pink accents), Dec 11 beta vs launch date confusion (Nov 5–6) (+25 more)

### Community 4 - "CLAUDE.md — Rules for every Claude sessi"
Cohesion: 0.08
Nodes (24): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file), MISE-EN-PAGE.md magazine rules (US Letter, Inter Tight), The Editor (art direction + mise en page), /decision-brief command (+16 more)

### Community 5 - "Spec: Core loop 1"
Cohesion: 0.15
Nodes (21): Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI, 4.8 Sign in with Apple equivalent login (+13 more)

### Community 6 - "App Store readiness checklist"
Cohesion: 0.11
Nodes (19): Core loop 1 acceptance criteria, 5.1.1(v) in-app account deletion, Age rating questionnaire (16+, new descriptors), App Store readiness checklist, 3.1 Apple in-app purchase subscriptions (RevenueCat ok), Build: Xcode 26 / iOS 26 SDK+ (iOS 27 SDK from Apr 2027), 2.1/2.3 Completeness and honesty, Guideline 1.2 UGC moderation / no nonconsensual imagery (+11 more)

### Community 7 - "Growth Backlink Outreach agent"
Cohesion: 0.22
Nodes (8): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories, Backlink agent owns resource pages and unlinked mentions, Backlink loop: find, qualify (max 15/wk), contact (verified email), draft (<120 words), report, CURRENT FACTS box (read first, refreshed Fridays), PR angle: "gamified manifestation" (press only), issue11.app hero: "Your vision board, with a plan and a reward." + "Set the goal, take action and get the reward", Positioning Dec 18: not a habit tracker; goal setting + action + reward, PR plan (Gmail drafts, pitches only after app is live)

### Community 8 - "Growth Media Buyer agent"
Cohesion: 0.33
Nodes (5): Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test, claude-ads installed Nov 5 (12 ad platforms, read-only ad accounts), Media Buyer lessons (Meta ads, break-even, no paid pins)

### Community 9 - "Lead magnets (free kits, email-gated, US"
Cohesion: 0.40
Nodes (5): 2027 Personal Rebrand Kit / Life Glow Up Kit, Click-first pins → issue11.app/free-kits with UTM, Lead magnets (free kits, email-gated, US Letter), Magazine cover maker as lead magnet (Megan agreed Dec 21), Rule Dec 19: Pinterest focus on MOFU content + visual storytelling + viral-scrape copy process

### Community 10 - "ISSUE11/Glammi blog publishing cadence a"
Cohesion: 0.40
Nodes (5): issue11-article skill (Dec 21) for every issue11.app article, Rule Dec 16: every ISSUE11 article is MOFU/BOFU, links to issue11.app, Decision Dec 21: keep publishing ISSUE11 articles live (2/day), no drafts round, ISSUE11/Glammi blog publishing cadence and SEO rules, Lesson: treat SERPWatcher drops as sampling until GSC confirms

### Community 11 - "Correction Dec 16: Framer forms only ema"
Cohesion: 0.50
Nodes (4): Email: Resend for both brands, waitlist sequence, CAN-SPAM address, Correction Dec 16: Framer forms only emailed Megan; sign-ups moved into Resend, Friday retro Dec 18 scorecard (4 Megan corrections, usage), Sign-ups: 8 real by Dec 21 (Resend segment General)

### Community 12 - "Decision Dec 19: keep $39.99 founding ye"
Cohesion: 0.50
Nodes (4): Decision Dec 19: keep $39.99 founding yearly until Jan 11, then $69.99, ISSUE100 offer code (US + Canada, 3 months free), Pricing A: $39.99 founding yearly + 1-week trial, $9.99 monthly, Proposal (not final): first 100 free, next 100 founding, then full + affiliates

### Community 13 - "Goals: $20K MRR current; ladder 100 → 50"
Cohesion: 0.50
Nodes (4): North-star goal: 660 new paying subscribers/month, Goal Dec 19: explosive viral growth among young women (Hailey Bieber Erewhon smoothie), Apple Small Business Program: 15% commission, Goals: $20K MRR current; ladder 100 → 500 → 1,000 → 2,000 → 5,000 → 10,000 subscribers

### Community 14 - "New Manager room + handoff (Dec 19); Pin"
Cohesion: 0.50
Nodes (4): Decision Dec 19: lessons split into lessons.md + lessons-archive.md, New Manager room + handoff (Dec 19); Pinterest 4-hourly room paused, Suggestions section (proposed improvements), Usage cuts: routines paused until the app is submitted (Dec 14)

### Community 15 - "Customer Panel (synthetic customer teste"
Cohesion: 0.67
Nodes (3): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B)

### Community 17 - "Fact Dec 17–18: Megan redesigned app + o"
Cohesion: 0.67
Nodes (3): Fact Dec 17–18: Megan redesigned app + onboarding with ChatGPT; not yet submitted, Dev Lead Replit check/fix loop (max 3 rounds, read-only checks), Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)

### Community 18 - "Lesson Dec 20: app.json bundle ID must s"
Cohesion: 0.67
Nodes (3): Lesson Dec 20: app.json bundle ID must stay com.issue11.app (publish failure), Bundle ID swap: ISSUE11 record → app.replit.issue11, replit-app-store-builds skill (build rules)

### Community 19 - "Decision Dec 21: no-reset/no-guilt strea"
Cohesion: 0.67
Nodes (3): Rule change Dec 12: manifestations → actions → rewards (goal-setting in), Pending: hide "0 manifested" until first win (later, not now), Decision Dec 21: no-reset/no-guilt streak rules deleted; daily streaks that reset allowed

## Ambiguous Edges - Review These
- `Onboarding locked (ONBOARDING-V3.md, Oct 8)` → `Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **117 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)` (+112 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 131 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipeline lessons learned (lessons.md)` connect `Pipeline lessons learned (lessons.md)` to `Pipeline Planner / Architect`, `Installed / scanned skills and connector`, `Lessons archive (older ordinary lessons `, `CLAUDE.md — Rules for every Claude sessi`, `Growth Backlink Outreach agent`, `Growth Media Buyer agent`, `Lead magnets (free kits, email-gated, US`, `ISSUE11/Glammi blog publishing cadence a`, `Correction Dec 16: Framer forms only ema`, `Decision Dec 19: keep $39.99 founding ye`, `Goals: $20K MRR current; ladder 100 → 50`, `New Manager room + handoff (Dec 19); Pin`, `Growth Reddit Specialist agent`, `Fact Dec 17–18: Megan redesigned app + o`, `Lesson Dec 20: app.json bundle ID must s`, `Decision Dec 21: no-reset/no-guilt strea`, `Animated chrome ISSUE11 logo (page brand`, `Carousel posting packs = title + link on`, `formats3 pin batches rejected twice; ask`, `Rule Dec 20: brand logos inside Megan's `, `No launch dates or "coming soon" anywher`?**
  _High betweenness centrality (0.712) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Installed / scanned skills and connectors log (INSTALLED-SKILLS.md)` (e.g. with `Rule 7: scan every skill or plugin before installing` and `Skill/plugin security scan lessons`) actually correct?**
  _`Installed / scanned skills and connectors log (INSTALLED-SKILLS.md)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _117 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pipeline lessons learned (lessons.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `CLAUDE.md — Rules for every Claude session (ISSUE11)` connect `CLAUDE.md — Rules for every Claude sessi` to `Pipeline lessons learned (lessons.md)`, `Pipeline Planner / Architect`?**
  _High betweenness centrality (0.367) - this node is a cross-community bridge._
- **Should `Pipeline Planner / Architect` be split into smaller, more focused modules?**
  _Cohesion score 0.06938020351526364 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Onboarding locked (ONBOARDING-V3.md, Oct 8)` and `Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._