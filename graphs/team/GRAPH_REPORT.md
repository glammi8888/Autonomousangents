# Graph Report - Autonomousangents  (2026-12-14)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 258 nodes · 451 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 57 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pipeline lessons learned (lessons.md)
- Third-party skills install & scan log
- App Store readiness checklist
- Pipeline Reviewer / Gatekeeper
- Spec: Core loop 1
- ISSUE11 repo rules (CLAUDE.md)
- ISSUE11 Overrides Block
- Knowledge maps in graphs/ (team, product
- coreyhaines31/marketingskills library
- Customer Panel agent
- asodev ASO.dev skills (scanned Dec 11, n
- Growth Reddit Specialist agent
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Third-party skills install & scan log` - 76 edges
2. `Pipeline lessons learned (lessons.md)` - 58 edges
3. `ISSUE11 Overrides Block` - 26 edges
4. `App Store readiness checklist` - 22 edges
5. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
6. `Pipeline Planner / Architect` - 17 edges
7. `Pipeline Reviewer / Gatekeeper` - 16 edges
8. `Production Safety Rule` - 16 edges
9. `Pipeline Builder` - 15 edges
10. `Spec: Core loop 1` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Shared artifacts chain (request→spec→log→test-results→review→approval)` --shares_data_with--> `Pipeline orchestrator (acts for OPS Manager)`  [INFERRED]
  .pipeline/README.md → .claude/commands/pipeline.md
- `Pipeline QA / Tester` --references--> `Core loop 1 acceptance criteria`  [INFERRED]
  .claude/agents/pipeline-qa.md → .pipeline/acceptance-criteria.md
- `Process criteria AC-67..AC-68 (feature branch, no live migration)` --references--> `Production Safety Rule`  [EXTRACTED]
  .pipeline/acceptance-criteria.md → CLAUDE.md
- `Spec section: Sensitive areas touched` --implements--> `Sensitive areas needing Megan approval`  [INFERRED]
  .claude/agents/pipeline-planner.md → CLAUDE.md
- `Builder commits on feature branch only; no push, deploy, merge or live migrations` --implements--> `Production Safety Rule`  [INFERRED]
  .claude/agents/pipeline-builder.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Content voice rules** — _pipeline_lessons_rule_human_copy, _pipeline_lessons_rule_no_invented_lines, _pipeline_lessons_rule_never_name_tools, _pipeline_lessons_no_launch_dates [INFERRED 0.75]
- **v1 launch build constraints** — _pipeline_lessons_no_signin, _pipeline_lessons_no_audio_v1, _pipeline_lessons_hard_paywall, _pipeline_lessons_print_in_launch, _pipeline_lessons_pricing_a [INFERRED 0.85]
- **Replit build reliability rules** — _pipeline_lessons_rule_source_check, _pipeline_lessons_rule_sent_means_acknowledged, _pipeline_lessons_rule_tests_assert_usage, _pipeline_lessons_dev_lead_loop, _pipeline_lessons_replit_app_store_builds_skill [INFERRED 0.85]
- **Skill install security governance (scan, log, overrides)** — claude_skill_security_scan_rule, _claude_vendor_installed_skills, _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_issue11_overrides_block, _claude_vendor_installed_skills_security_watchdog [INFERRED 0.85]
- **Growth agents (backlink, media buyer, Reddit) share the Megan-sends, no-fakery hard-rule pattern** — _claude_agents_growth_backlink_outreach_hard_rules, _claude_agents_growth_media_buyer_hard_rules, _claude_agents_growth_reddit_specialist_hard_rules [INFERRED 0.95]

## Communities (13 total, 2 thin omitted)

### Community 0 - "Pipeline lessons learned (lessons.md)"
Cohesion: 0.06
Nodes (40): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories, Backlink agent owns resource pages and unlinked mentions, Backlink loop: find, qualify (max 15/wk), contact (verified email), draft (<120 words), report, Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test, Pipeline lessons learned (lessons.md), ISSUE11 brand/design rules (fonts, colors, no gradients) (+32 more)

### Community 1 - "Third-party skills install & scan log"
Cohesion: 0.07
Nodes (33): Third-party skills install & scan log, AEO advisor skill, AEOTester skills, Anthropic Chief of Staff cookbook, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers, app-growth-playbook (not installed), appstore-screenshots plugin (+25 more)

### Community 2 - "App Store readiness checklist"
Cohesion: 0.07
Nodes (30): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Meta Ads MCP connector, Core loop 1 acceptance criteria (+22 more)

### Community 3 - "Pipeline Reviewer / Gatekeeper"
Cohesion: 0.11
Nodes (20): Pipeline Builder (agent file), Pipeline Builder, Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Pipeline QA / Tester (agent file), Test each AC happy path + failure cases (bad input, empty, network, unauthorized, duplicates), Pipeline QA / Tester, Writes .pipeline/test-results.md (AC table, QA-n failures, regressions, verdict) (+12 more)

### Community 4 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 5 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.12
Nodes (15): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file), MISE-EN-PAGE.md magazine rules (US Letter, Inter Tight), The Editor (art direction + mise en page), /decision-brief command (+7 more)

### Community 6 - "ISSUE11 Overrides Block"
Cohesion: 0.12
Nodes (18): app-store-review (App Review Companion), claude-ads (AgriciDaniel), content-strategist-ar skill, content-writing-thought-leadership skill, expo-app-stores skill (iOS parts), Expo dev skills Dec 11 (expo-animation, expo-design-system, expo-module, eas-update), Official Expo skills pack (8 skills), growth-apple skill (+10 more)

### Community 7 - "Knowledge maps in graphs/ (team, product"
Cohesion: 0.18
Nodes (10): Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), openclaudia email-subject-lines (FAIL: sources .env, sends via Resend), graphify skill + CLI 0.9.111, muapi-skills (not installed), Open Generative AI desktop app (+2 more)

### Community 8 - "coreyhaines31/marketingskills library"
Cohesion: 0.20
Nodes (10): backlink-outreach-js Apify actor (not recommended), cold-email skill, competitor-profiling skill, copywriting skill, emails skill, marketing-psychology skill, coreyhaines31/marketingskills library, offers skill (+2 more)

### Community 9 - "Customer Panel agent"
Cohesion: 0.29
Nodes (7): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill

### Community 10 - "asodev ASO.dev skills (scanned Dec 11, n"
Cohesion: 0.40
Nodes (5): Applyra connector, asodev ASO.dev skills (scanned Dec 11, not installed), ASOMobile connector, Sentry plugin (scanned Dec 11, not installed), ASO tools: Applyra + ASOMobile

## Knowledge Gaps
- **57 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)` (+52 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 71 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Third-party skills install & scan log` connect `Third-party skills install & scan log` to `App Store readiness checklist`, `Pipeline Reviewer / Gatekeeper`, `ISSUE11 repo rules (CLAUDE.md)`, `ISSUE11 Overrides Block`, `Knowledge maps in graphs/ (team, product`, `coreyhaines31/marketingskills library`, `Customer Panel agent`, `asodev ASO.dev skills (scanned Dec 11, n`?**
  _High betweenness centrality (0.418) - this node is a cross-community bridge._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _57 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pipeline lessons learned (lessons.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.06412583182093164 - nodes in this community are weakly interconnected._
- **Why does `Pipeline lessons learned (lessons.md)` connect `Pipeline lessons learned (lessons.md)` to `ISSUE11 repo rules (CLAUDE.md)`, `ISSUE11 Overrides Block`, `Knowledge maps in graphs/ (team, product`, `asodev ASO.dev skills (scanned Dec 11, n`, `Growth Reddit Specialist agent`?**
  _High betweenness centrality (0.392) - this node is a cross-community bridge._
- **Should `Third-party skills install & scan log` be split into smaller, more focused modules?**
  _Cohesion score 0.07196969696969698 - nodes in this community are weakly interconnected._
- **Why does `Production Safety Rule` connect `Pipeline Reviewer / Gatekeeper` to `App Store readiness checklist`, `Spec: Core loop 1`, `ISSUE11 repo rules (CLAUDE.md)`, `ISSUE11 Overrides Block`, `Knowledge maps in graphs/ (team, product`, `asodev ASO.dev skills (scanned Dec 11, n`?**
  _High betweenness centrality (0.245) - this node is a cross-community bridge._
- **Should `App Store readiness checklist` be split into smaller, more focused modules?**
  _Cohesion score 0.07258064516129033 - nodes in this community are weakly interconnected._