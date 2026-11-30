# Graph Report - Autonomousangents  (2026-11-30)

## Corpus Check
- 20 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 196 nodes · 291 edges · 12 communities (11 shown, 1 thin omitted)
- Extraction: 81% EXTRACTED · 19% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ISSUE11 repo rules (CLAUDE.md)
- Email-gated lead magnets
- Pipeline Planner / Architect
- Spec: Core loop 1
- ISSUE11 ASO program and listing v15
- The Editor (art direction + mise en page
- GROWTH Reddit Specialist
- Pinterest pin program
- Installed Skills and Connectors Registry
- ISSUE11 Final Replit mobile app
- Customer Panel (synthetic customer teste
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
2. `Pipeline Planner / Architect` - 18 edges
3. `Pipeline Reviewer / Gatekeeper` - 17 edges
4. `Pipeline Builder` - 16 edges
5. `Production Safety Rule` - 15 edges
6. `Pipeline QA / Tester` - 15 edges
7. `Spec: Core loop 1` - 14 edges
8. `Installed Skills and Connectors Registry` - 12 edges
9. `Pipeline orchestrator (acts for OPS Manager)` - 11 edges
10. `Development pipeline (Planner→Builder→QA→Reviewer→Approval)` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Work on feature/<slug> branches, never main` --semantically_similar_to--> `Recommended GitHub branch protection on main`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/README.md
- `Production Safety Rule` --conceptually_related_to--> `Stop for Megan's approval (approval-request.md)`  [INFERRED]
  CLAUDE.md → .claude/commands/pipeline.md
- `Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security)` --references--> `Spec: Core loop 1`  [INFERRED]
  .claude/agents/pipeline-planner.md → .pipeline/spec.md
- `Pipeline QA / Tester` --references--> `Core loop 1 acceptance criteria`  [INFERRED]
  .claude/agents/pipeline-qa.md → .pipeline/acceptance-criteria.md
- `Process criteria AC-67..AC-68 (feature branch, no live migration)` --references--> `Production Safety Rule`  [EXTRACTED]
  .pipeline/acceptance-criteria.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Glammi AEO content engine** — _pipeline_lessons_glammi_blog, _pipeline_lessons_glammi_industry_pages, _pipeline_lessons_mangools_tracker, _pipeline_lessons_aeo_keyword_rules, _pipeline_lessons_no_tool_names [INFERRED 0.75]
- **ISSUE11 v1 app build stack** — _pipeline_lessons_replit_final, _pipeline_lessons_supabase_content, _pipeline_lessons_revenuecat, _pipeline_lessons_no_signin, _pipeline_lessons_apple_checklist [INFERRED 0.85]
- **Growth agents that draft only and leave posting/spend to Megan** — _claude_agents_growth_media_buyer_media_buyer_agent, _claude_agents_growth_pinterest_seo_pinterest_seo_agent, _claude_agents_growth_reddit_specialist_reddit_specialist_agent, _claude_agents_customer_panel_customer_panel_agent [INFERRED 0.85]
- **Skill scan-before-install flow** — claude_vendor_installed_skills_safety_rule_7_scan, claude_vendor_installed_skills_registry, claude_vendor_installed_skills_issue11_overrides_block, claude_vendor_installed_skills_not_installed [INFERRED 0.85]
- **Rules every pin and carousel must pass** — _pipeline_lessons_lexicon_voice, _pipeline_lessons_anti_slop, _pipeline_lessons_banned_words, _pipeline_lessons_pin_hooks, _pipeline_lessons_visual_qa [INFERRED 0.85]

## Communities (12 total, 1 thin omitted)

### Community 0 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.10
Nodes (25): Pipeline Builder (agent file), Pipeline Builder, Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Pipeline QA / Tester (agent file), Test each AC happy path + failure cases (bad input, empty, network, unauthorized, duplicates), Pipeline QA / Tester, Writes .pipeline/test-results.md (AC table, QA-n failures, regressions, verdict) (+17 more)

### Community 1 - "Email-gated lead magnets"
Cohesion: 0.09
Nodes (16): beehiiv (unused, plan blocks agent writes), Brand direction: calm, black and white, baby pink, Inter Tight, Glammi chrome cover theme, Glammi cold outreach (paused), issue11.app/free-kits hub page, Glammi blog daily publishing, Glammi Studio AEO business, ISSUE11 blog, 1 article per day (+8 more)

### Community 2 - "Pipeline Planner / Architect"
Cohesion: 0.11
Nodes (19): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Core loop 1 acceptance criteria (+11 more)

### Community 3 - "Spec: Core loop 1"
Cohesion: 0.15
Nodes (20): Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI, Spec: Core loop 1 (+12 more)

### Community 4 - "ISSUE11 ASO program and listing v15"
Cohesion: 0.11
Nodes (17): Apple submission prerequisites, Add free to hidden keyword field on Dec 1, ISSUE11 ASO program and listing v15, Applyra and ASOMobile tools, Dec 11 2026 public App Store launch, Pipeline lessons file, graphify knowledge maps in four pieces, Marketing Room and 100K plan (+9 more)

### Community 5 - "The Editor (art direction + mise en page"
Cohesion: 0.13
Nodes (12): GROWTH Media Buyer (agent file), Monday competitor ad watch (Meta Ad Library), GROWTH Media Buyer, GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file) (+4 more)

### Community 6 - "GROWTH Reddit Specialist"
Cohesion: 0.14
Nodes (12): GROWTH Reddit Specialist (agent file), Graphify note: load skill and read map piece first (pinned 0.9.111), Reddit loop: monitor → pick 5 → draft disclosed replies → report → track UTM, drafts/growth/reddit-playbook.md (keyword lists), GROWTH Reddit Specialist, Reddit UTM format (utm_source=reddit, organic, thread slug), Weekly report drafts/growth/reddit/<date>.md, Graphify note: load skill and read map piece first (pinned 0.9.111) (+4 more)

### Community 7 - "Pinterest pin program"
Cohesion: 0.17
Nodes (7): Apify actors for research, Audience: disillusioned manifestors, Gen Z and millennial women, Carousel rules (5 to 6 slides, CAR5 language, CTA last), Metricool pin scheduling (paid plan), Approved pin formats and viral replication, Pinterest pin program, The Editor agent and MISE-EN-PAGE

### Community 8 - "Installed Skills and Connectors Registry"
Cohesion: 0.17
Nodes (12): AEO/SEO packs (AEOTester, SEO-AEO-GEO Ultimate, SearchFit, aeo advisor), Apify actors security-checked (Pinterest trends, Instagram/TikTok hashtag scrapers), claude-ads (12 ad platforms, 33 sub-skills, 24 agents), Customer panel skills (synthetic-crowd, synthetic-user-feedback, persona), decision-brief command adopted from Anthropic Chief of Staff cookbook, graphify skill (pinned 0.9.111, GRAPHIFY_BACKEND=none), Hosted connectors reviewed (Replit, beehiiv, Resend, Metricool, Meta Ads, ScreensDesign), ISSUE11 overrides block (drafts only, real proof, Megan's copy rules) (+4 more)

### Community 9 - "ISSUE11 Final Replit mobile app"
Cohesion: 0.29
Nodes (5): v1 has no sign-in and no accounts, Onboarding V3 locked plus magazine branch, App privacy policy decisions, ISSUE11 Final Replit mobile app, Supabase read-only content backend

### Community 10 - "Customer Panel (synthetic customer teste"
Cohesion: 0.67
Nodes (3): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B)

## Knowledge Gaps
- **49 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)` (+44 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 71 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ISSUE11 repo rules (CLAUDE.md)` connect `ISSUE11 repo rules (CLAUDE.md)` to `Pipeline Planner / Architect`, `Spec: Core loop 1`, `The Editor (art direction + mise en page`, `GROWTH Reddit Specialist`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pipeline Planner / Architect` (e.g. with `Pipeline Builder` and `Core loop 1 spec (reference only since Oct 20; Replit wins)`) actually correct?**
  _`Pipeline Planner / Architect` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)` to the rest of the system?**
  _49 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.09871794871794871 - nodes in this community are weakly interconnected._
- **Why does `Pipeline Planner / Architect` connect `Pipeline Planner / Architect` to `ISSUE11 repo rules (CLAUDE.md)`, `GROWTH Reddit Specialist`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Pipeline Builder` (e.g. with `Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security)` and `Pipeline QA / Tester`) actually correct?**
  _`Pipeline Builder` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `Email-gated lead magnets` be split into smaller, more focused modules?**
  _Cohesion score 0.09057971014492754 - nodes in this community are weakly interconnected._