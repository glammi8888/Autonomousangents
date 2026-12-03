# Graph Report - Autonomousangents  (2026-12-03)

## Corpus Check
- 20 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 251 nodes · 365 edges · 20 communities (12 shown, 8 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 67 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Installed Skills Security Log
- Pipeline Planner / Architect
- GROWTH Reddit Specialist
- ISSUE11 repo rules (CLAUDE.md)
- ISSUE11 Final Replit app
- Spec: Core loop 1
- App Store readiness checklist
- synthetic-crowd skill
- tools/framer scripts
- GROWTH ASO & Opportunity Scout owns ASO
- Launch press outreach plan
- Point of view: 7 beliefs / 4 content pil
- Glammi audience verticals
- Anti-slop checklist doc
- Public name: Megan Scott Manolova
- Sunday analytics review

## God Nodes (most connected - your core abstractions)
1. `Installed Skills Security Log` - 55 edges
2. `ISSUE11 repo rules (CLAUDE.md)` - 20 edges
3. `Pipeline Planner / Architect` - 18 edges
4. `Pipeline Reviewer / Gatekeeper` - 17 edges
5. `ISSUE11 Overrides Block` - 17 edges
6. `Pipeline Builder` - 16 edges
7. `Production Safety Rule` - 15 edges
8. `Pipeline QA / Tester` - 15 edges
9. `Spec: Core loop 1` - 14 edges
10. `Pipeline orchestrator (acts for OPS Manager)` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Work on feature/<slug> branches, never main` --semantically_similar_to--> `Recommended GitHub branch protection on main`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/README.md
- `Production Safety Rule` --conceptually_related_to--> `Stop for Megan's approval (approval-request.md)`  [INFERRED]
  CLAUDE.md → .claude/commands/pipeline.md
- `How OPS runs a task (plan-execute-verify loop, limits)` --conceptually_related_to--> `Loop limits: 2 re-plans, 3 build/QA rounds, 2 review fails`  [INFERRED]
  CLAUDE.md → .claude/commands/pipeline.md
- `Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security)` --references--> `Spec: Core loop 1`  [INFERRED]
  .claude/agents/pipeline-planner.md → .pipeline/spec.md
- `Core loop 1 spec (reference only since Oct 20; Replit wins)` --references--> `Pipeline Planner / Architect`  [INFERRED]
  .pipeline/spec.md → .claude/agents/pipeline-planner.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **ISSUE11 v1 app launch stack** — _pipeline_lessons_issue11_final_app, _pipeline_lessons_no_signin_v1, _pipeline_lessons_supabase_content, _pipeline_lessons_revenuecat_setup, _pipeline_lessons_onboarding_v3, _pipeline_lessons_replit_handoff [EXTRACTED 1.00]
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Synthetic customer panel skills** — _claude_vendor_installed_skills_synthetic_crowd, _claude_vendor_installed_skills_synthetic_user_feedback, _claude_vendor_installed_skills_claude_persona, _claude_vendor_installed_skills_customer_panel_agent [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Growth agents that draft only and leave posting/spend to Megan** — _claude_agents_growth_media_buyer_media_buyer_agent, _claude_agents_growth_pinterest_seo_pinterest_seo_agent, _claude_agents_growth_reddit_specialist_reddit_specialist_agent, _claude_agents_customer_panel_customer_panel_agent [INFERRED 0.85]
- **ISSUE11 copy voice rules** — _pipeline_lessons_lexicon, _pipeline_lessons_brand_voice_guide, _pipeline_lessons_rule_bank_lines, _pipeline_lessons_rule_humanize, _pipeline_lessons_anti_slop, _pipeline_lessons_rule_no_becoming_her [INFERRED 0.85]
- **Pinterest to free kit email funnel** — _pipeline_lessons_pinterest_engine, _pipeline_lessons_pins_to_free_kits, _pipeline_lessons_lead_magnets, _pipeline_lessons_resend_newsletter, _pipeline_lessons_metricool_scheduling [INFERRED 0.85]

## Communities (20 total, 8 thin omitted)

### Community 0 - "Installed Skills Security Log"
Cohesion: 0.06
Nodes (52): AEO advisor skill, AEOTester skills, Anthropic Chief of Staff cookbook, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers, app-growth-playbook (not installed), Applyra connector, appstore-screenshots plugin (+44 more)

### Community 1 - "Pipeline Planner / Architect"
Cohesion: 0.10
Nodes (27): Pipeline Builder (agent file), Pipeline Builder, Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Pipeline Planner / Architect (agent file), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched (+19 more)

### Community 2 - "GROWTH Reddit Specialist"
Cohesion: 0.07
Nodes (22): GROWTH Reddit Specialist (agent file), Graphify note: load skill and read map piece first (pinned 0.9.111), Reddit loop: monitor → pick 5 → draft disclosed replies → report → track UTM, drafts/growth/reddit-playbook.md (keyword lists), GROWTH Reddit Specialist, Reddit UTM format (utm_source=reddit, organic, thread slug), Weekly report drafts/growth/reddit/<date>.md, Graphify note: load skill and read map piece first (pinned 0.9.111) (+14 more)

### Community 3 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.10
Nodes (18): GROWTH Media Buyer (agent file), Monday competitor ad watch (Meta Ad Library), GROWTH Media Buyer, GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file) (+10 more)

### Community 4 - "ISSUE11 Final Replit app"
Cohesion: 0.09
Nodes (16): App icon: Wordmark on black + icon picker stays, Audio sessions removed from v1 (back in v1.1), ISSUE11 Brand Voice Guide, graphify knowledge maps for every agent, ISSUE11 Final Replit app, ISSUE11 pricing ($9.99/mo, $39.99 founding yr, $69.99 yr), Pipeline Lessons Learned, Audience Lexicon (LEXICON.md) (+8 more)

### Community 5 - "Spec: Core loop 1"
Cohesion: 0.15
Nodes (20): Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, 4.8 Sign in with Apple equivalent login, Spec: Core loop 1 (+12 more)

### Community 6 - "App Store readiness checklist"
Cohesion: 0.17
Nodes (12): Spec section: App Store compliance check, Core loop 1 acceptance criteria, App Store readiness checklist, 5.1.1(v) in-app account deletion, AI consent before sending personal data to AI, 3.1 Apple in-app purchase subscriptions (RevenueCat ok), Guideline 2.5.19: no hidden features behind remote flags, iPhone Duo foldable layouts (+4 more)

### Community 7 - "synthetic-crowd skill"
Cohesion: 0.25
Nodes (8): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-consumer-research (not installed), synthetic-crowd skill, synthetic-user-feedback skill

### Community 8 - "tools/framer scripts"
Cohesion: 0.29
Nodes (3): tools/framer scripts, ISSUE11 blog cadence (1/day -> 2/day Dec 1), Mangools (paid Basic) + GSC

### Community 10 - "Launch press outreach plan"
Cohesion: 0.40
Nodes (5): ISSUE100 launch offer code (3 months free), PR Lead pitching playbook, Launch press outreach plan, issue11.app /press page + press kit, Printed Issue $29.99, free US shipping

### Community 11 - "Point of view: 7 beliefs / 4 content pil"
Cohesion: 0.50
Nodes (3): ICP: disillusioned manifestor (Gen Z + millennial women), The New Way of Manifestation positioning, Point of view: 7 beliefs / 4 content pillars

### Community 12 - "Glammi audience verticals"
Cohesion: 0.50
Nodes (4): Glammi audience verticals, Glammi Studio blog daily publishing, Glammi chrome cover theme, Glammi: Discoverability x Desirability

## Knowledge Gaps
- **65 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)` (+60 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 91 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Installed Skills Security Log` connect `Installed Skills Security Log` to `ISSUE11 repo rules (CLAUDE.md)`, `synthetic-crowd skill`?**
  _High betweenness centrality (0.359) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pipeline Planner / Architect` (e.g. with `Pipeline Builder` and `Core loop 1 spec (reference only since Oct 20; Replit wins)`) actually correct?**
  _`Pipeline Planner / Architect` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)` to the rest of the system?**
  _65 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Installed Skills Security Log` be split into smaller, more focused modules?**
  _Cohesion score 0.06095791001451379 - nodes in this community are weakly interconnected._
- **Should `Pipeline Planner / Architect` be split into smaller, more focused modules?**
  _Cohesion score 0.09851551956815115 - nodes in this community are weakly interconnected._
- **Should `GROWTH Reddit Specialist` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.10153846153846154 - nodes in this community are weakly interconnected._