# Graph Report - Autonomousangents  (2026-12-16)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 306 nodes · 593 edges · 24 communities (22 shown, 2 thin omitted)
- Extraction: 89% EXTRACTED · 11% INFERRED · 0% AMBIGUOUS · INFERRED: 66 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Third-party skills install & scan log
- ISSUE11 repo rules (CLAUDE.md)
- Spec: Core loop 1
- Pipeline lessons learned (lessons.md)
- ISSUE11 Overrides Block
- Pipeline Planner / Architect
- App Store readiness checklist
- Production Safety Rule
- Pipeline Reviewer / Gatekeeper
- Pinterest strategy (formats, 3 pins/day,
- CURRENT FACTS box (read first, refreshed
- Lead magnets (free kits, email-gated, US
- Knowledge maps in graphs/ (team, product
- asodev ASO.dev skills (scanned Dec 11, n
- coreyhaines31/marketingskills library
- ChatGPT-directed Replit round check + fi
- Dev Lead Replit check/fix loop (max 3 ro
- Pipeline orchestrator (acts for OPS Mana
- ISSUE11/Glammi blog publishing cadence a
- Magazine maker: Editor fills approved la
- Customer Panel agent
- Rule change Dec 12: manifestations → act
- Growth Reddit Specialist agent
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Pipeline lessons learned (lessons.md)` - 106 edges
2. `Third-party skills install & scan log` - 76 edges
3. `ISSUE11 Overrides Block` - 26 edges
4. `App Store readiness checklist` - 22 edges
5. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
6. `CURRENT FACTS box (read first, refreshed Fridays)` - 18 edges
7. `Pipeline Planner / Architect` - 17 edges
8. `Production Safety Rule` - 17 edges
9. `Pipeline Reviewer / Gatekeeper` - 16 edges
10. `Pipeline Builder` - 15 edges

## Surprising Connections (you probably didn't know these)
- `Shared artifacts chain (request→spec→log→test-results→review→approval)` --shares_data_with--> `Pipeline orchestrator (acts for OPS Manager)`  [INFERRED]
  .pipeline/README.md → .claude/commands/pipeline.md
- `The Editor agent + MISE-EN-PAGE magazine layout rules` --references--> `The Editor (art direction + mise en page) (agent file)`  [EXTRACTED]
  .pipeline/lessons.md → .claude/agents/the-editor.md
- `Pipeline QA / Tester` --references--> `Core loop 1 acceptance criteria`  [INFERRED]
  .claude/agents/pipeline-qa.md → .pipeline/acceptance-criteria.md
- `Process criteria AC-67..AC-68 (feature branch, no live migration)` --references--> `Production Safety Rule`  [EXTRACTED]
  .pipeline/acceptance-criteria.md → CLAUDE.md
- `Spec section: Sensitive areas touched` --implements--> `Sensitive areas needing Megan approval`  [INFERRED]
  .claude/agents/pipeline-planner.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Content voice rules** — _pipeline_lessons_rule_human_copy, _pipeline_lessons_rule_no_invented_lines, _pipeline_lessons_rule_never_name_tools, _pipeline_lessons_no_launch_dates, _pipeline_lessons_rule_anti_slop, _pipeline_lessons_rule_no_becoming_her, _pipeline_lessons_rule_move_to_action [INFERRED 0.75]
- **v1 launch build constraints** — _pipeline_lessons_no_signin, _pipeline_lessons_no_audio_v1, _pipeline_lessons_hard_paywall, _pipeline_lessons_print_in_launch, _pipeline_lessons_pricing_a, _pipeline_lessons_no_widget_v1 [INFERRED 0.85]
- **Replit build reliability rules** — _pipeline_lessons_rule_source_check, _pipeline_lessons_rule_sent_means_acknowledged, _pipeline_lessons_rule_tests_assert_usage, _pipeline_lessons_dev_lead_loop, _pipeline_lessons_replit_app_store_builds_skill, _pipeline_lessons_replit_gotchas [INFERRED 0.85]
- **Skill install security governance (scan, log, overrides)** — claude_skill_security_scan_rule, _claude_vendor_installed_skills, _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_issue11_overrides_block, _claude_vendor_installed_skills_security_watchdog [INFERRED 0.85]
- **Growth agents (backlink, media buyer, Reddit) share the Megan-sends, no-fakery hard-rule pattern** — _claude_agents_growth_backlink_outreach_hard_rules, _claude_agents_growth_media_buyer_hard_rules, _claude_agents_growth_reddit_specialist_hard_rules [INFERRED 0.95]

## Communities (24 total, 2 thin omitted)

### Community 0 - "Third-party skills install & scan log"
Cohesion: 0.07
Nodes (35): Third-party skills install & scan log, AEO advisor skill, AEOTester skills, Anthropic Chief of Staff cookbook, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers, app-growth-playbook (not installed), appstore-screenshots plugin (+27 more)

### Community 1 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.09
Nodes (20): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file), MISE-EN-PAGE.md magazine rules (US Letter, Inter Tight), The Editor (art direction + mise en page), /decision-brief command (+12 more)

### Community 2 - "Spec: Core loop 1"
Cohesion: 0.15
Nodes (21): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+13 more)

### Community 3 - "Pipeline lessons learned (lessons.md)"
Cohesion: 0.18
Nodes (9): Pipeline lessons learned (lessons.md), Bundle ID swap: ISSUE11 record → app.replit.issue11, Fact Dec 14: Megan hired a human dev for launch/deployment, Decision: no home-screen widget in v1.0, Printed Issue $29.99 via Stripe Checkout + Lulu auto-print in launch build, Print rules: 40 pages, p.1 on the right, Lulu safe zones, back cover + founder's letter, replit-app-store-builds skill (build rules), Replit app ISSUE11 Final (only app) (+1 more)

### Community 4 - "ISSUE11 Overrides Block"
Cohesion: 0.12
Nodes (18): app-store-review (App Review Companion), claude-ads (AgriciDaniel), content-strategist-ar skill, content-writing-thought-leadership skill, expo-app-stores skill (iOS parts), Expo dev skills Dec 11 (expo-animation, expo-design-system, expo-module, eas-update), Official Expo skills pack (8 skills), growth-apple skill (+10 more)

### Community 5 - "Pipeline Planner / Architect"
Cohesion: 0.14
Nodes (14): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Meta Ads MCP connector, Core loop 1 acceptance criteria (+6 more)

### Community 6 - "App Store readiness checklist"
Cohesion: 0.12
Nodes (16): Age rating questionnaire (16+, new descriptors), App Store readiness checklist, 3.1 Apple in-app purchase subscriptions (RevenueCat ok), Build: Xcode 26 / iOS 26 SDK+ (iOS 27 SDK from Apr 2027), 2.1/2.3 Completeness and honesty, Guideline 1.2 UGC moderation / no nonconsensual imagery, Guideline 2.3.14: no pricing in creative assets, Guideline 2.5.19: no hidden features behind remote flags (+8 more)

### Community 7 - "Production Safety Rule"
Cohesion: 0.19
Nodes (6): Pipeline Builder (agent file), Pipeline Builder, Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), openclaudia email-subject-lines (FAIL: sources .env, sends via Resend), Replit MCP connector, UI/UX Pro Max skills (5 of 7 installed)

### Community 8 - "Pipeline Reviewer / Gatekeeper"
Cohesion: 0.21
Nodes (10): Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Pipeline QA / Tester (agent file), Test each AC happy path + failure cases (bad input, empty, network, unauthorized, duplicates), Pipeline QA / Tester, Writes .pipeline/test-results.md (AC table, QA-n failures, regressions, verdict), Pipeline Reviewer / Gatekeeper (agent file), FAIL routing: Planner (spec), Builder (implementation), QA (evidence), Review output saved as .pipeline/review.md (verdict, R-n findings, routing) (+2 more)

### Community 9 - "Pinterest strategy (formats, 3 pins/day,"
Cohesion: 0.21
Nodes (9): Apify: Megan's account, Pinterest scrapers, check before manual research, Audience: Gen Z and millennial women (Pinterest 18-24 = 46%), Carousel rules (teach first, 5 slides, one format, kit slide last), Content POV: 7 beliefs, 4 pillars, Lexicon + Brand Voice Guide, ICP + positioning: the disillusioned manifestor, The New Way of Manifestation, Decision Dec 15: journal-prompt pin series ended; slot goes to carousels, Approved pin templates locked (favourites, magazine cover, phone notes, orbit), Pinterest strategy (formats, 3 pins/day, kit funnel, outbound clicks) (+1 more)

### Community 10 - "CURRENT FACTS box (read first, refreshed"
Cohesion: 0.24
Nodes (9): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories, Backlink agent owns resource pages and unlinked mentions, Backlink loop: find, qualify (max 15/wk), contact (verified email), draft (<120 words), report, CURRENT FACTS box (read first, refreshed Fridays), ISSUE100 offer code (US + Canada, 3 months free), Public App Store launch moved to Dec 14, 2026, v1 ships without audio, PR plan (Gmail drafts, pitches only after app is live) (+1 more)

### Community 11 - "Lead magnets (free kits, email-gated, US"
Cohesion: 0.20
Nodes (10): Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test, Business setup: iPostal address, FBN, Apple account, bank, Email: Resend for both brands, waitlist sequence, CAN-SPAM address, Goal: 100k website visitors/month, North-star goal: 660 new paying subscribers/month, Lead magnets (free kits, email-gated, US Letter) (+2 more)

### Community 12 - "Knowledge maps in graphs/ (team, product"
Cohesion: 0.24
Nodes (8): Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), graphify skill + CLI 0.9.111, Decision: Slack for agents only after the app is submitted, Usage cuts: routines paused until the app is submitted (Dec 14), Knowledge maps in graphs/ (team, product, marketing, app)

### Community 13 - "asodev ASO.dev skills (scanned Dec 11, n"
Cohesion: 0.22
Nodes (8): Applyra connector, asodev ASO.dev skills (scanned Dec 11, not installed), ASOMobile connector, Skill Security Scan Checklist, Sentry plugin (scanned Dec 11, not installed), ASO listing v15 + App Store screenshots v4 (App Masters framework), ASO tools: Applyra + ASOMobile, Skill/plugin security scan lessons

### Community 14 - "coreyhaines31/marketingskills library"
Cohesion: 0.20
Nodes (10): backlink-outreach-js Apify actor (not recommended), cold-email skill, competitor-profiling skill, copywriting skill, emails skill, marketing-psychology skill, coreyhaines31/marketingskills library, offers skill (+2 more)

### Community 15 - "ChatGPT-directed Replit round check + fi"
Cohesion: 0.28
Nodes (5): ChatGPT-directed Replit round check + fix round 1 (Dec 14), Hard paywall for v1 (no Close, LimitedPreview removed), v1 has no sign-in and no accounts, Paywall fix P1 approved (plansLoading state); P2 declined, Rule change Dec 14: stop blocking actions-in-magazine, chrome bubbles, guilt wording

### Community 16 - "Dev Lead Replit check/fix loop (max 3 ro"
Cohesion: 0.28
Nodes (5): Dev Lead Replit check/fix loop (max 3 rounds, read-only checks), Page maker logic Dec 12 (Keep / Another look / Tweak), Page maker round 1 sent + checked PARTLY (Dec 14), Page maker round 2 + fix round corrections; OK to build for TestFlight (Dec 14), Replit connector gotchas (ask_question timeouts, timeUpdated, task branches, secrets)

### Community 17 - "Pipeline orchestrator (acts for OPS Mana"
Cohesion: 0.29
Nodes (6): /pipeline command, Pipeline orchestrator (acts for OPS Manager), ISSUE11 Autonomous Development Pipeline README, Recommended GitHub branch protection on main, Shared artifacts chain (request→spec→log→test-results→review→approval), Development pipeline (Planner→Builder→QA→Reviewer→Approval)

### Community 18 - "ISSUE11/Glammi blog publishing cadence a"
Cohesion: 0.25
Nodes (6): ISSUE11 brand/design rules (fonts, colors, no gradients), Framer API/MCP gotchas, issue11.app landing page (copy direction, frozen Nov 20), ISSUE11/Glammi blog publishing cadence and SEO rules, The Editor agent + MISE-EN-PAGE magazine layout rules, vibe-to-pro-ui skill (Dec 10)

### Community 19 - "Magazine maker: Editor fills approved la"
Cohesion: 0.29
Nodes (6): The Editor (formerly Lucky Star): contextual AI, privacy lines, daily cap, Glammi Studio rules (audience, covers, articles), Magazine maker: Editor fills approved layouts, issue11.app/privacy app section + Dec 14 updates (AI headline, backup), Queen of AEO experiment (thequeenofaeo.com, TEO), Decision: privacy policy names service categories; age 16+

### Community 20 - "Customer Panel agent"
Cohesion: 0.29
Nodes (7): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill

### Community 21 - "Rule change Dec 12: manifestations → act"
Cohesion: 0.40
Nodes (4): Rule change Dec 12: manifestations → actions → rewards (goal-setting in), Irresistible weekly-action loop in v1, Rewards: add-on packs, holographic 3D tilt cards, icon confetti, v1.2 plans: milestones, month in review, vision board, foldable check

## Knowledge Gaps
- **56 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)`, `Apify lergassy~pinterest-search-scraper research` (+51 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 69 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipeline lessons learned (lessons.md)` connect `Pipeline lessons learned (lessons.md)` to `ISSUE11 repo rules (CLAUDE.md)`, `ISSUE11 Overrides Block`, `Pinterest strategy (formats, 3 pins/day,`, `CURRENT FACTS box (read first, refreshed`, `Lead magnets (free kits, email-gated, US`, `Knowledge maps in graphs/ (team, product`, `asodev ASO.dev skills (scanned Dec 11, n`, `ChatGPT-directed Replit round check + fi`, `Dev Lead Replit check/fix loop (max 3 ro`, `ISSUE11/Glammi blog publishing cadence a`, `Magazine maker: Editor fills approved la`, `Rule change Dec 12: manifestations → act`, `Growth Reddit Specialist agent`?**
  _High betweenness centrality (0.536) - this node is a cross-community bridge._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _56 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Third-party skills install & scan log` be split into smaller, more focused modules?**
  _Cohesion score 0.06890756302521009 - nodes in this community are weakly interconnected._
- **Why does `Third-party skills install & scan log` connect `Third-party skills install & scan log` to `ISSUE11 Overrides Block`, `Pipeline Planner / Architect`, `Production Safety Rule`, `Knowledge maps in graphs/ (team, product`, `asodev ASO.dev skills (scanned Dec 11, n`, `coreyhaines31/marketingskills library`, `Customer Panel agent`?**
  _High betweenness centrality (0.359) - this node is a cross-community bridge._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.08817204301075268 - nodes in this community are weakly interconnected._
- **Why does `Production Safety Rule` connect `Production Safety Rule` to `ISSUE11 repo rules (CLAUDE.md)`, `Spec: Core loop 1`, `Pipeline lessons learned (lessons.md)`, `ISSUE11 Overrides Block`, `Pipeline Planner / Architect`, `Pipeline Reviewer / Gatekeeper`, `asodev ASO.dev skills (scanned Dec 11, n`, `Pipeline orchestrator (acts for OPS Mana`?**
  _High betweenness centrality (0.265) - this node is a cross-community bridge._
- **Should `Spec: Core loop 1` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._