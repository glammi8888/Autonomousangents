# Graph Report - Autonomousangents  (2026-12-07)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 238 nodes · 367 edges · 17 communities (12 shown, 5 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pipeline Reviewer / Gatekeeper
- App Store readiness checklist
- Installed Skills Security Log
- ISSUE11 repo rules (CLAUDE.md)
- Spec: Core loop 1
- CURRENT FACTS box (OPS refreshes every F
- GROWTH Backlink Outreach agent
- ISSUE11 Overrides Block
- GROWTH Reddit Specialist
- Dev Lead agent
- Customer Panel agent
- issue11.app landing frozen (Nov 20)
- security-watchdog plugin
- GROWTH ASO and Opportunity Scout (App Ma
- Anthropic Chief of Staff cookbook
- Pinterest skills (4)
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Installed Skills Security Log` - 67 edges
2. `App Store readiness checklist` - 25 edges
3. `ISSUE11 Overrides Block` - 21 edges
4. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
5. `Pipeline Planner / Architect` - 18 edges
6. `Pipeline Reviewer / Gatekeeper` - 17 edges
7. `Pipeline Builder` - 16 edges
8. `Production Safety Rule` - 15 edges
9. `Pipeline QA / Tester` - 15 edges
10. `Spec: Core loop 1` - 14 edges

## Surprising Connections (you probably didn't know these)
- `app-store-review (App Review Companion)` --semantically_similar_to--> `App Store readiness checklist`  [INFERRED] [semantically similar]
  .claude/vendor/INSTALLED-SKILLS.md → .pipeline/app-store-checklist.md
- `Review Ready skills (scan + precheck)` --semantically_similar_to--> `App Store readiness checklist`  [INFERRED] [semantically similar]
  .claude/vendor/INSTALLED-SKILLS.md → .pipeline/app-store-checklist.md
- `asc-submission-health checklist` --semantically_similar_to--> `App Store readiness checklist`  [INFERRED] [semantically similar]
  .claude/vendor/INSTALLED-SKILLS.md → .pipeline/app-store-checklist.md
- `Work on feature/<slug> branches, never main` --semantically_similar_to--> `Recommended GitHub branch protection on main`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/README.md
- `Graphify note: load skill and read map piece first (pinned 0.9.111)` --references--> `Knowledge maps in graphs/ (team, product, marketing, app)`  [INFERRED]
  .claude/agents/growth-reddit-specialist.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Dec 11 launch scope (no accounts, no audio, Pricing A, print, maker)** — _pipeline_lessons_launch_dec11, _pipeline_lessons_no_signin_no_accounts, _pipeline_lessons_v1_no_audio, _pipeline_lessons_pricing_a, _pipeline_lessons_print_edition, _pipeline_lessons_magazine_maker [EXTRACTED 0.95]
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Dev Lead release-check toolkit** — _claude_vendor_installed_skills_expo_app_stores, _claude_vendor_installed_skills_app_store_review_skill, _claude_vendor_installed_skills_review_ready, _claude_vendor_installed_skills_asc_submission_health, _pipeline_app_store_checklist_app_store_checklist [INFERRED 0.85]
- **Growth agents that draft only and leave posting/spend to Megan** — _claude_agents_growth_media_buyer_media_buyer_agent, _claude_agents_growth_pinterest_seo_pinterest_seo_agent, _claude_agents_growth_reddit_specialist_reddit_specialist_agent, _claude_agents_customer_panel_customer_panel_agent [INFERRED 0.85]
- **Skill install safety flow** — _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_installed_skills_log, _claude_vendor_installed_skills_issue11_overrides_block [INFERRED 0.85]

## Communities (17 total, 5 thin omitted)

### Community 0 - "Pipeline Reviewer / Gatekeeper"
Cohesion: 0.10
Nodes (25): Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Graphify note: load skill and read map piece first (pinned 0.9.111), Pipeline QA / Tester (agent file), Test each AC happy path + failure cases (bad input, empty, network, unauthorized, duplicates) (+17 more)

### Community 1 - "App Store readiness checklist"
Cohesion: 0.08
Nodes (29): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Core loop 1 acceptance criteria, 5.1.1(v) in-app account deletion (+21 more)

### Community 2 - "Installed Skills Security Log"
Cohesion: 0.07
Nodes (31): AEO advisor skill, AEOTester skills, app-growth-playbook (not installed), Applyra connector, ASO Specialist skill, ASOMobile connector, beehiiv connector, competitor-profiling skill (+23 more)

### Community 3 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.10
Nodes (18): GROWTH Media Buyer (agent file), Monday competitor ad watch (Meta Ad Library), GROWTH Media Buyer, GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file) (+10 more)

### Community 4 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 5 - "CURRENT FACTS box (OPS refreshes every F"
Cohesion: 0.11
Nodes (13): Automatic print flow: Stripe Checkout -> webhook -> Lulu Print API, CURRENT FACTS box (OPS refreshes every Friday), Dev Lead agent (read-only Replit checks), Replit app ISSUE11 Final, Dec 11 2026 public App Store launch (submit Dec 6), Pipeline lessons learned (lessons.md), Lucky Star (now the Editor): contextual, action-first AI, moved to V2, Magazine maker (71 layouts, Editor fills layouts) (+5 more)

### Community 6 - "GROWTH Backlink Outreach agent"
Cohesion: 0.13
Nodes (13): GROWTH Backlink Outreach agent, drafts/growth/backlinks/<date>.md report, drafts/pr/PITCH-LOG.md, PR Lead, Warmerly verify_email, Apify account/connector, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers (+5 more)

### Community 7 - "ISSUE11 Overrides Block"
Cohesion: 0.14
Nodes (14): claude-ads (AgriciDaniel), content-strategist-ar skill, copywriting skill, emails skill, growth-apple skill, growth-marketer-bh skill, ISSUE11 Overrides Block, jaredrhod-marketing skill (+6 more)

### Community 8 - "GROWTH Reddit Specialist"
Cohesion: 0.22
Nodes (7): GROWTH Reddit Specialist (agent file), Graphify note: load skill and read map piece first (pinned 0.9.111), Reddit loop: monitor → pick 5 → draft disclosed replies → report → track UTM, drafts/growth/reddit-playbook.md (keyword lists), GROWTH Reddit Specialist, Reddit UTM format (utm_source=reddit, organic, thread slug), Weekly report drafts/growth/reddit/<date>.md

### Community 9 - "Dev Lead agent"
Cohesion: 0.25
Nodes (8): app-store-review (App Review Companion), asc-submission-health checklist, Dev Lead agent, expo-app-stores skill (iOS parts), Official Expo skills pack (8 skills), react-native-best-practices skill, RevenueCat official skills (9), Review Ready skills (scan + precheck)

### Community 10 - "Customer Panel agent"
Cohesion: 0.29
Nodes (7): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill

### Community 12 - "security-watchdog plugin"
Cohesion: 0.67
Nodes (3): appstore-screenshots plugin, security-watchdog plugin, Sonar ASO plugin

## Knowledge Gaps
- **74 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)` (+69 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 98 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Installed Skills Security Log` connect `Installed Skills Security Log` to `ISSUE11 repo rules (CLAUDE.md)`, `GROWTH Backlink Outreach agent`, `ISSUE11 Overrides Block`, `Dev Lead agent`, `Customer Panel agent`, `security-watchdog plugin`, `Anthropic Chief of Staff cookbook`, `Pinterest skills (4)`?**
  _High betweenness centrality (0.424) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `App Store readiness checklist` (e.g. with `app-store-review (App Review Companion)` and `asc-submission-health checklist`) actually correct?**
  _`App Store readiness checklist` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)` to the rest of the system?**
  _74 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pipeline Reviewer / Gatekeeper` be split into smaller, more focused modules?**
  _Cohesion score 0.10252100840336134 - nodes in this community are weakly interconnected._
- **Why does `App Store readiness checklist` connect `App Store readiness checklist` to `Pipeline Reviewer / Gatekeeper`, `Dev Lead agent`, `Spec: Core loop 1`?**
  _High betweenness centrality (0.397) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pipeline Planner / Architect` (e.g. with `Pipeline Builder` and `Core loop 1 spec (reference only since Oct 20; Replit wins)`) actually correct?**
  _`Pipeline Planner / Architect` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `App Store readiness checklist` be split into smaller, more focused modules?**
  _Cohesion score 0.07526881720430108 - nodes in this community are weakly interconnected._