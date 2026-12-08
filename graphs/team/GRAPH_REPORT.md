# Graph Report - Autonomousangents  (2026-12-08)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 234 nodes · 357 edges · 19 communities (13 shown, 6 thin omitted)
- Extraction: 85% EXTRACTED · 15% INFERRED · 0% AMBIGUOUS · INFERRED: 53 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pipeline Planner / Architect
- Installed Skills Security Log
- CURRENT FACTS box (Dec 4 retro refresh):
- ISSUE11 repo rules (CLAUDE.md)
- Spec: Core loop 1
- App Store readiness checklist
- ISSUE11 Overrides Block
- Dev Lead agent
- Pinterest strategy: 3 pins/day max + 4th
- Customer Panel agent
- Dev Lead: read-only Replit checks, max 3
- GROWTH Pinterest SEO agent
- Apify account/connector
- security-watchdog plugin
- Anthropic Chief of Staff cookbook
- Pinterest skills (4)
- Anti-slop checklist doc
- OPS operating rules: Megan Today stays l

## God Nodes (most connected - your core abstractions)
1. `Installed Skills Security Log` - 67 edges
2. `App Store readiness checklist` - 25 edges
3. `ISSUE11 repo rules (CLAUDE.md)` - 21 edges
4. `ISSUE11 Overrides Block` - 21 edges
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
- `Builder commits on feature branch only; no push, deploy, merge or live migrations` --implements--> `Production Safety Rule`  [INFERRED]
  .claude/agents/pipeline-builder.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Dec 14 launch scope decisions (no sign-in, no audio, print in build, Pricing A)** — _pipeline_lessons_launch_dec14, _pipeline_lessons_no_signin, _pipeline_lessons_no_audio_v1, _pipeline_lessons_print_in_launch, _pipeline_lessons_pricing_a [EXTRACTED 1.00]
- **Dev Lead release-check toolkit** — _claude_vendor_installed_skills_expo_app_stores, _claude_vendor_installed_skills_app_store_review_skill, _claude_vendor_installed_skills_review_ready, _claude_vendor_installed_skills_asc_submission_health, _pipeline_app_store_checklist_app_store_checklist [INFERRED 0.85]
- **Pinterest pin copy rules: human, lexicon-based, Megan's own lines, click-focused** — _pipeline_lessons_pinterest_strategy, _pipeline_lessons_pinterest_formats, _pipeline_lessons_rule_human_copy, _pipeline_lessons_rule_no_invented_lines, _pipeline_lessons_lead_magnets [INFERRED 0.85]
- **Skill install safety flow** — _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_installed_skills_log, _claude_vendor_installed_skills_issue11_overrides_block [INFERRED 0.85]
- **Growth agents (backlink, media buyer, Reddit) share the Megan-sends, no-fakery hard-rule pattern** — _claude_agents_growth_backlink_outreach_hard_rules, _claude_agents_growth_media_buyer_hard_rules, _claude_agents_growth_reddit_specialist_hard_rules [INFERRED 0.95]

## Communities (19 total, 6 thin omitted)

### Community 0 - "Pipeline Planner / Architect"
Cohesion: 0.10
Nodes (27): Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Pipeline Planner / Architect (agent file), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Spec section: App Store compliance check, Graphify note: load skill and read map piece first (pinned 0.9.111) (+19 more)

### Community 1 - "Installed Skills Security Log"
Cohesion: 0.07
Nodes (33): AEO advisor skill, AEOTester skills, app-growth-playbook (not installed), Applyra connector, ASO Specialist skill, ASOMobile connector, beehiiv connector, competitor-profiling skill (+25 more)

### Community 2 - "CURRENT FACTS box (Dec 4 retro refresh):"
Cohesion: 0.08
Nodes (23): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories, Backlink agent owns resource pages and unlinked mentions, Backlink loop: find, qualify (max 15/wk), contact (verified email), draft (<120 words), report, Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test, Growth Reddit Specialist agent, Reddit loop: monitor, pick max 5 threads, draft disclosed replies, report, track with UTM (+15 more)

### Community 3 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.13
Nodes (14): Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, The Editor (art direction + mise en page) (agent file), MISE-EN-PAGE.md magazine rules (US Letter, Inter Tight), The Editor (art direction + mise en page), /decision-brief command, Decision brief format (recommendation, numbers, reasoning, 2 options, risks), Recommended GitHub branch protection on main (+6 more)

### Community 4 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 5 - "App Store readiness checklist"
Cohesion: 0.10
Nodes (22): Core loop 1 acceptance criteria, 5.1.1(v) in-app account deletion, Age rating questionnaire (16+, new descriptors), App Store readiness checklist, 3.1 Apple in-app purchase subscriptions (RevenueCat ok), Build: Xcode 26 / iOS 26 SDK+ (iOS 27 SDK from Apr 2027), 2.1/2.3 Completeness and honesty, Guideline 1.2 UGC moderation / no nonconsensual imagery (+14 more)

### Community 6 - "ISSUE11 Overrides Block"
Cohesion: 0.12
Nodes (16): claude-ads (AgriciDaniel), cold-email skill, content-strategist-ar skill, copywriting skill, emails skill, graphify skill + CLI 0.9.111, growth-apple skill, growth-marketer-bh skill (+8 more)

### Community 7 - "Dev Lead agent"
Cohesion: 0.25
Nodes (8): app-store-review (App Review Companion), asc-submission-health checklist, Dev Lead agent, expo-app-stores skill (iOS parts), Official Expo skills pack (8 skills), react-native-best-practices skill, RevenueCat official skills (9), Review Ready skills (scan + precheck)

### Community 8 - "Pinterest strategy: 3 pins/day max + 4th"
Cohesion: 0.25
Nodes (6): Framer gotchas: relative CMS hrefs, addItems must pass draft, stale publish needs real edit, button links use plain URL, GOAL: 100k monthly visitors to issue11.app, Lead magnets: email-gated kits (Life Glow Up Kit, Journal Prompts, Vision Board Kit), /free-kits hub, disclosure line instead of tick box, Pinterest formats: orbit motion pins, CAR5 carousel (5 slides), phone notes for Project lists, magazine cover pins, Pinterest strategy: 3 pins/day max + 4th click-test pin, every pin links a free kit page with UTM, judge by outbound clicks, SEO/AEO publishing: ISSUE11 2 articles/day from Dec 1, Glammi 2/day, unique covers, max 1 Glammi industry page per week

### Community 9 - "Customer Panel agent"
Cohesion: 0.29
Nodes (7): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill

### Community 11 - "GROWTH Pinterest SEO agent"
Cohesion: 0.40
Nodes (4): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent

### Community 12 - "Apify account/connector"
Cohesion: 0.40
Nodes (5): Apify account/connector, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers, backlink-outreach-js Apify actor (not recommended), link-building skill

### Community 13 - "security-watchdog plugin"
Cohesion: 0.67
Nodes (3): appstore-screenshots plugin, security-watchdog plugin, Sonar ASO plugin

## Knowledge Gaps
- **71 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)` (+66 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 89 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `App Store readiness checklist` connect `App Store readiness checklist` to `Pipeline Planner / Architect`, `Spec: Core loop 1`, `Dev Lead agent`?**
  _High betweenness centrality (0.471) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `App Store readiness checklist` (e.g. with `app-store-review (App Review Companion)` and `asc-submission-health checklist`) actually correct?**
  _`App Store readiness checklist` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _71 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pipeline Planner / Architect` be split into smaller, more focused modules?**
  _Cohesion score 0.09915966386554621 - nodes in this community are weakly interconnected._
- **Why does `Installed Skills Security Log` connect `Installed Skills Security Log` to `ISSUE11 Overrides Block`, `Dev Lead agent`, `Customer Panel agent`, `Apify account/connector`, `security-watchdog plugin`, `Anthropic Chief of Staff cookbook`, `Pinterest skills (4)`?**
  _High betweenness centrality (0.411) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pipeline Planner / Architect` (e.g. with `Pipeline Builder` and `Core loop 1 spec (reference only since Oct 20; Replit wins)`) actually correct?**
  _`Pipeline Planner / Architect` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Installed Skills Security Log` be split into smaller, more focused modules?**
  _Cohesion score 0.06628787878787878 - nodes in this community are weakly interconnected._