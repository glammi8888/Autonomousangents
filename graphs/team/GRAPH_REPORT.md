# Graph Report - Autonomousangents  (2026-12-06)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 301 nodes · 512 edges · 26 communities (21 shown, 5 thin omitted)
- Extraction: 86% EXTRACTED · 14% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ISSUE11 repo rules (CLAUDE.md)
- Installed Skills Security Log
- Pipeline Lessons Learned
- Spec: Core loop 1
- GROWTH Backlink Outreach agent
- App Store readiness checklist
- The Editor (art direction + mise en page
- ISSUE11 Overrides Block
- CURRENT FACTS box
- Customer Panel agent
- GROWTH Reddit Specialist
- Magazine maker: Editor fills layouts, AI
- Dev Lead agent
- Dev Lead agent (read-only Replit checks)
- Audience Lexicon (LEXICON.md)
- Dec 1 growth skills install lessons
- GROWTH ASO & Opportunity Scout owns ASO
- The New Way of Manifestation positioning
- claude-ads (AgriciDaniel)
- Scan every skill before installing
- Privacy names service categories only ('
- Framer publishing workflow lessons
- Lead magnets (kits + free-kits hub)
- Anthropic Chief of Staff cookbook
- Paperclip agent dashboard (not installed
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Pipeline Lessons Learned` - 89 edges
2. `Installed Skills Security Log` - 68 edges
3. `App Store readiness checklist` - 26 edges
4. `ISSUE11 Overrides Block` - 21 edges
5. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
6. `Pipeline Planner / Architect` - 18 edges
7. `Pipeline Reviewer / Gatekeeper` - 17 edges
8. `Pipeline Builder` - 16 edges
9. `Production Safety Rule` - 15 edges
10. `Pipeline QA / Tester` - 15 edges

## Surprising Connections (you probably didn't know these)
- `app-store-review (App Review Companion)` --semantically_similar_to--> `App Store readiness checklist`  [INFERRED] [semantically similar]
  .claude/vendor/INSTALLED-SKILLS.md → .pipeline/app-store-checklist.md
- `Review Ready skills (scan + precheck)` --semantically_similar_to--> `App Store readiness checklist`  [INFERRED] [semantically similar]
  .claude/vendor/INSTALLED-SKILLS.md → .pipeline/app-store-checklist.md
- `asc-submission-health checklist` --semantically_similar_to--> `App Store readiness checklist`  [INFERRED] [semantically similar]
  .claude/vendor/INSTALLED-SKILLS.md → .pipeline/app-store-checklist.md
- `Dev Lead agent (read-only Replit checks)` --semantically_similar_to--> `Dev Lead agent`  [INFERRED] [semantically similar]
  .pipeline/lessons.md → .claude/vendor/INSTALLED-SKILLS.md
- `Work on feature/<slug> branches, never main` --semantically_similar_to--> `Recommended GitHub branch protection on main`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **ISSUE11 v1 launch scope** — _pipeline_lessons_no_signin_v1, _pipeline_lessons_audio_removed_v1, _pipeline_lessons_magazine_maker, _pipeline_lessons_print_issue, _pipeline_lessons_issue11_pricing, _pipeline_lessons_onboarding_v3 [EXTRACTED 1.00]
- **Dev Lead release-check toolkit** — _claude_vendor_installed_skills_expo_app_stores, _claude_vendor_installed_skills_app_store_review_skill, _claude_vendor_installed_skills_review_ready, _claude_vendor_installed_skills_asc_submission_health, _pipeline_app_store_checklist_app_store_checklist [INFERRED 0.85]
- **Growth agents that draft only and leave posting/spend to Megan** — _claude_agents_growth_media_buyer_media_buyer_agent, _claude_agents_growth_pinterest_seo_pinterest_seo_agent, _claude_agents_growth_reddit_specialist_reddit_specialist_agent, _claude_agents_customer_panel_customer_panel_agent [INFERRED 0.85]
- **Skill install safety flow** — _pipeline_lessons_rule_scan_before_install, _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_installed_skills_log, _claude_vendor_installed_skills_issue11_overrides_block [INFERRED 0.85]

## Communities (26 total, 5 thin omitted)

### Community 0 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.06
Nodes (43): Graphify note: load skill and read map piece first (pinned 0.9.111), Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Pipeline Planner / Architect (agent file), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Spec section: App Store compliance check (+35 more)

### Community 1 - "Installed Skills Security Log"
Cohesion: 0.08
Nodes (29): AEO advisor skill, AEOTester skills, appstore-screenshots plugin, ASO Specialist skill, beehiiv connector, competitor-profiling skill, content-writing-thought-leadership skill, customer-psychographic-profiler skill (+21 more)

### Community 2 - "Pipeline Lessons Learned"
Cohesion: 0.10
Nodes (23): App icon: Wordmark on black + icon picker stays, Glammi audience verticals, Glammi Studio blog daily publishing, Glammi chrome cover theme, Glammi: Discoverability x Desirability, IndexNow 202 is not success; key file 404, ISSUE11 blog cadence (1/day -> 2/day Dec 1), Pipeline Lessons Learned (+15 more)

### Community 3 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 4 - "GROWTH Backlink Outreach agent"
Cohesion: 0.10
Nodes (19): GROWTH Backlink Outreach agent, drafts/growth/backlinks/<date>.md report, drafts/pr/PITCH-LOG.md, PR Lead, Warmerly verify_email, Apify account/connector, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers (+11 more)

### Community 5 - "App Store readiness checklist"
Cohesion: 0.12
Nodes (18): RevenueCat official skills (9), Age rating questionnaire (16+, new descriptors), App Store readiness checklist, 3.1 Apple in-app purchase subscriptions (RevenueCat ok), Build: Xcode 26 / iOS 26 SDK+ (iOS 27 SDK from Apr 2027), 2.1/2.3 Completeness and honesty, Guideline 1.2 UGC moderation / no nonconsensual imagery, Guideline 2.5.19: no hidden features behind remote flags (+10 more)

### Community 6 - "The Editor (art direction + mise en page"
Cohesion: 0.13
Nodes (13): GROWTH Media Buyer (agent file), Monday competitor ad watch (Meta Ad Library), GROWTH Media Buyer, GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file) (+5 more)

### Community 7 - "ISSUE11 Overrides Block"
Cohesion: 0.15
Nodes (13): content-strategist-ar skill, copywriting skill, emails skill, ISSUE11 Overrides Block, issue11-pinterest in-house skill, jaredrhod-marketing skill, marketing-psychology skill, coreyhaines31/marketingskills library (+5 more)

### Community 8 - "CURRENT FACTS box"
Cohesion: 0.17
Nodes (11): 5.1.1(v) in-app account deletion, 3.1.3(e) physical goods outside IAP (print via Stripe), Audio sessions removed from v1 (back in v1.1), CURRENT FACTS box, Dec 11 2026 public App Store launch, v1 has no sign-in or accounts, North-star: 660 paying subscribers/month, Printed Issue $29.99, free US shipping (+3 more)

### Community 9 - "Customer Panel agent"
Cohesion: 0.25
Nodes (8): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill, Customer Panel testing lessons

### Community 10 - "GROWTH Reddit Specialist"
Cohesion: 0.25
Nodes (6): GROWTH Reddit Specialist (agent file), Reddit loop: monitor → pick 5 → draft disclosed replies → report → track UTM, drafts/growth/reddit-playbook.md (keyword lists), GROWTH Reddit Specialist, Reddit UTM format (utm_source=reddit, organic, thread slug), Weekly report drafts/growth/reddit/<date>.md

### Community 11 - "Magazine maker: Editor fills layouts, AI"
Cohesion: 0.25
Nodes (7): Guideline 2.3.14: no pricing in creative assets, App Store screenshots v4, Magazine maker: Editor fills layouts, AI page ideas from journal, Magazine maker ships with 71 layouts, Full V3 onboarding for launch, Apple rating prompt after a finished Issue, The Editor agent (magazine layouts)

### Community 12 - "Dev Lead agent"
Cohesion: 0.29
Nodes (7): app-store-review (App Review Companion), asc-submission-health checklist, Dev Lead agent, expo-app-stores skill (iOS parts), Official Expo skills pack (8 skills), react-native-best-practices skill, Review Ready skills (scan + precheck)

### Community 13 - "Dev Lead agent (read-only Replit checks)"
Cohesion: 0.29
Nodes (7): Never quote build times from guesses, Dev Lead agent (read-only Replit checks), Replit fidelity rounds 1-6 (1:1 design), ISSUE11 Final Replit app, Dev-only member preview (__DEV__ guard), Replit handoff process, Replit send rules (one batched message per round, verify saved)

### Community 14 - "Audience Lexicon (LEXICON.md)"
Cohesion: 0.33
Nodes (3): Anti-slop checklist, ISSUE11 Brand Voice Guide, Audience Lexicon (LEXICON.md)

### Community 15 - "Dec 1 growth skills install lessons"
Cohesion: 0.50
Nodes (4): app-growth-playbook (not installed), growth-apple skill, growth-marketer-bh skill, Dec 1 growth skills install lessons

### Community 16 - "GROWTH ASO & Opportunity Scout owns ASO"
Cohesion: 0.67
Nodes (4): Applyra connector, ASOMobile connector, GROWTH ASO & Opportunity Scout owns ASO, Never pick a keyword one ASO tool alone loves

### Community 17 - "The New Way of Manifestation positioning"
Cohesion: 0.50
Nodes (4): Carousel rules (5-6 slides, educational, CTA), ICP: disillusioned manifestor (Gen Z + millennial women), The New Way of Manifestation positioning, Point of view: 7 beliefs / 4 content pillars

### Community 18 - "claude-ads (AgriciDaniel)"
Cohesion: 0.67
Nodes (3): claude-ads (AgriciDaniel), GROWTH Media Buyer agent, Meta $10/day waitlist ad test

### Community 21 - "Framer publishing workflow lessons"
Cohesion: 0.67
Nodes (3): framer-api addItems without draft resets item to live, Framer publishing workflow lessons, tools/framer scripts

### Community 22 - "Lead magnets (kits + free-kits hub)"
Cohesion: 0.67
Nodes (3): Lead magnets (kits + free-kits hub), Every new pin links to a free kit page, 2027 Personal Rebrand Kit / Life Glow Up Kit

## Knowledge Gaps
- **67 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)` (+62 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 84 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipeline Lessons Learned` connect `Pipeline Lessons Learned` to `GROWTH Backlink Outreach agent`, `App Store readiness checklist`, `CURRENT FACTS box`, `Customer Panel agent`, `Magazine maker: Editor fills layouts, AI`, `Dev Lead agent (read-only Replit checks)`, `Audience Lexicon (LEXICON.md)`, `Dec 1 growth skills install lessons`, `GROWTH ASO & Opportunity Scout owns ASO`, `The New Way of Manifestation positioning`, `claude-ads (AgriciDaniel)`, `Scan every skill before installing`, `Privacy names service categories only ('`, `Framer publishing workflow lessons`, `Lead magnets (kits + free-kits hub)`, `Paperclip agent dashboard (not installed`?**
  _High betweenness centrality (0.457) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `App Store readiness checklist` (e.g. with `app-store-review (App Review Companion)` and `asc-submission-health checklist`) actually correct?**
  _`App Store readiness checklist` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)` to the rest of the system?**
  _67 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.06448087431693988 - nodes in this community are weakly interconnected._
- **Why does `App Store readiness checklist` connect `App Store readiness checklist` to `ISSUE11 repo rules (CLAUDE.md)`, `Spec: Core loop 1`, `CURRENT FACTS box`, `Magazine maker: Editor fills layouts, AI`, `Dev Lead agent`?**
  _High betweenness centrality (0.397) - this node is a cross-community bridge._
- **Should `Installed Skills Security Log` be split into smaller, more focused modules?**
  _Cohesion score 0.07881773399014778 - nodes in this community are weakly interconnected._
- **Why does `Installed Skills Security Log` connect `Installed Skills Security Log` to `GROWTH Backlink Outreach agent`, `App Store readiness checklist`, `The Editor (art direction + mise en page`, `ISSUE11 Overrides Block`, `Customer Panel agent`, `Dev Lead agent`, `Dec 1 growth skills install lessons`, `GROWTH ASO & Opportunity Scout owns ASO`, `claude-ads (AgriciDaniel)`, `Scan every skill before installing`, `Anthropic Chief of Staff cookbook`, `Paperclip agent dashboard (not installed`?**
  _High betweenness centrality (0.371) - this node is a cross-community bridge._