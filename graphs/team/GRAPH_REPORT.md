# Graph Report - Autonomousangents  (2026-12-13)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 254 nodes · 450 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 60 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pipeline lessons learned (lessons.md)
- ISSUE11 repo rules (CLAUDE.md)
- App Store readiness checklist
- Pipeline Reviewer / Gatekeeper
- Third-party skills install & scan log
- Spec: Core loop 1
- ISSUE11 Overrides Block
- Never read/print/commit secrets (.env, k
- Customer Panel agent
- Growth Media Buyer agent
- asodev ASO.dev skills (scanned Dec 11, n
- Pinterest strategy (formats, 3 pins/day,
- Expo dev skills Dec 11 (expo-animation, 
- cold-email skill
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Third-party skills install & scan log` - 76 edges
2. `Pipeline lessons learned (lessons.md)` - 60 edges
3. `ISSUE11 Overrides Block` - 26 edges
4. `App Store readiness checklist` - 22 edges
5. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
6. `Pipeline Planner / Architect` - 17 edges
7. `Pipeline Reviewer / Gatekeeper` - 16 edges
8. `Production Safety Rule` - 16 edges
9. `Pipeline Builder` - 15 edges
10. `Spec: Core loop 1` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Rule: verify against the real source before raising a problem` --semantically_similar_to--> `Do smart things rules`  [INFERRED] [semantically similar]
  .pipeline/lessons.md → CLAUDE.md
- `Shared artifacts chain (request→spec→log→test-results→review→approval)` --shares_data_with--> `Pipeline orchestrator (acts for OPS Manager)`  [INFERRED]
  .pipeline/README.md → .claude/commands/pipeline.md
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
- **Dec 11 App Store build flow (bundle ID, crash, hard paywall, build skill)** — _pipeline_lessons_replit_final_app, _pipeline_lessons_bundle_id_swap, _pipeline_lessons_testflight_crash, _pipeline_lessons_replit_app_store_builds_skill, _pipeline_lessons_hard_paywall [EXTRACTED 1.00]
- **Copy voice rules for all public content** — _pipeline_lessons_rule_human_copy, _pipeline_lessons_rule_no_invented_lines, _pipeline_lessons_rule_never_name_tools, _pipeline_lessons_no_launch_dates [INFERRED 0.85]
- **Skill install security governance (scan, log, overrides)** — claude_skill_security_scan_rule, _claude_vendor_installed_skills, _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_issue11_overrides_block, _claude_vendor_installed_skills_security_watchdog [INFERRED 0.85]
- **Growth agents (backlink, media buyer, Reddit) share the Megan-sends, no-fakery hard-rule pattern** — _claude_agents_growth_backlink_outreach_hard_rules, _claude_agents_growth_media_buyer_hard_rules, _claude_agents_growth_reddit_specialist_hard_rules [INFERRED 0.95]

## Communities (15 total, 2 thin omitted)

### Community 0 - "Pipeline lessons learned (lessons.md)"
Cohesion: 0.06
Nodes (30): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories, Backlink agent owns resource pages and unlinked mentions, Backlink loop: find, qualify (max 15/wk), contact (verified email), draft (<120 words), report, Growth Reddit Specialist agent, Reddit loop: monitor, pick max 5 threads, draft disclosed replies, report, track with UTM, framer-api npm package, Paperclip agent dashboard (not installed), Replit MCP connector (+22 more)

### Community 1 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.08
Nodes (23): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111), Graphify note: load skill and read map piece first (pinned 0.9.111) (+15 more)

### Community 2 - "App Store readiness checklist"
Cohesion: 0.08
Nodes (28): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Core loop 1 acceptance criteria, 5.1.1(v) in-app account deletion (+20 more)

### Community 3 - "Pipeline Reviewer / Gatekeeper"
Cohesion: 0.12
Nodes (19): Pipeline Builder (agent file), Pipeline Builder, Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Pipeline QA / Tester (agent file), Test each AC happy path + failure cases (bad input, empty, network, unauthorized, duplicates), Pipeline QA / Tester, Writes .pipeline/test-results.md (AC table, QA-n failures, regressions, verdict) (+11 more)

### Community 4 - "Third-party skills install & scan log"
Cohesion: 0.10
Nodes (26): Third-party skills install & scan log, AEO advisor skill, AEOTester skills, Anthropic Chief of Staff cookbook, Apify Instagram/TikTok scrapers, app-growth-playbook (not installed), appstore-screenshots plugin, asc-submission-health checklist (+18 more)

### Community 5 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 6 - "ISSUE11 Overrides Block"
Cohesion: 0.12
Nodes (21): app-store-review (App Review Companion), competitor-profiling skill, content-strategist-ar skill, content-writing-thought-leadership skill, copywriting skill, emails skill, expo-app-stores skill (iOS parts), growth-apple skill (+13 more)

### Community 7 - "Never read/print/commit secrets (.env, k"
Cohesion: 0.29
Nodes (6): openclaudia email-subject-lines (FAIL: sources .env, sends via Resend), graphify skill + CLI 0.9.111, muapi-skills (not installed), Open Generative AI desktop app, UI/UX Pro Max skills (5 of 7 installed), vibe-to-pro-ui skill (Dec 10)

### Community 8 - "Customer Panel agent"
Cohesion: 0.29
Nodes (7): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill

### Community 9 - "Growth Media Buyer agent"
Cohesion: 0.29
Nodes (6): Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test, claude-ads (AgriciDaniel), Meta Ads MCP connector, Media Buyer lessons (Meta ads, break-even, no paid pins)

### Community 10 - "asodev ASO.dev skills (scanned Dec 11, n"
Cohesion: 0.33
Nodes (6): Applyra connector, asodev ASO.dev skills (scanned Dec 11, not installed), ASOMobile connector, fledly (declined by Megan, not scanned), Sentry plugin (scanned Dec 11, not installed), ASO tools: Applyra + ASOMobile

### Community 11 - "Pinterest strategy (formats, 3 pins/day,"
Cohesion: 0.40
Nodes (5): Apify pinterest-trends-scraper actor, issue11-pinterest in-house skill, Metricool connector, Lead magnets (free kits, email-gated, US Letter), Pinterest strategy (formats, 3 pins/day, kit funnel, outbound clicks)

### Community 12 - "Expo dev skills Dec 11 (expo-animation, "
Cohesion: 0.67
Nodes (3): Expo dev skills Dec 11 (expo-animation, expo-design-system, expo-module, eas-update), Official Expo skills pack (8 skills), Expo dev skills installed Dec 11 (v1.2 only)

## Knowledge Gaps
- **52 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 68 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Third-party skills install & scan log` connect `Third-party skills install & scan log` to `Pipeline lessons learned (lessons.md)`, `ISSUE11 repo rules (CLAUDE.md)`, `ISSUE11 Overrides Block`, `Never read/print/commit secrets (.env, k`, `Customer Panel agent`, `Growth Media Buyer agent`, `asodev ASO.dev skills (scanned Dec 11, n`, `Pinterest strategy (formats, 3 pins/day,`, `Expo dev skills Dec 11 (expo-animation, `, `cold-email skill`?**
  _High betweenness centrality (0.404) - this node is a cross-community bridge._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pipeline lessons learned (lessons.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.0596078431372549 - nodes in this community are weakly interconnected._
- **Why does `Pipeline lessons learned (lessons.md)` connect `Pipeline lessons learned (lessons.md)` to `ISSUE11 repo rules (CLAUDE.md)`, `Never read/print/commit secrets (.env, k`, `Growth Media Buyer agent`, `asodev ASO.dev skills (scanned Dec 11, n`, `Pinterest strategy (formats, 3 pins/day,`, `Expo dev skills Dec 11 (expo-animation, `?**
  _High betweenness centrality (0.361) - this node is a cross-community bridge._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.07765151515151515 - nodes in this community are weakly interconnected._
- **Why does `Production Safety Rule` connect `Pipeline Reviewer / Gatekeeper` to `Pipeline lessons learned (lessons.md)`, `ISSUE11 repo rules (CLAUDE.md)`, `App Store readiness checklist`, `Spec: Core loop 1`, `Never read/print/commit secrets (.env, k`, `asodev ASO.dev skills (scanned Dec 11, n`, `Expo dev skills Dec 11 (expo-animation, `?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **Should `App Store readiness checklist` be split into smaller, more focused modules?**
  _Cohesion score 0.07816091954022988 - nodes in this community are weakly interconnected._