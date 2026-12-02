# Graph Report - Autonomousangents  (2026-12-02)

## Corpus Check
- 20 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 245 nodes · 394 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 71 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Installed Skills Security Log
- ISSUE11 repo rules (CLAUDE.md)
- ISSUE11 Final Replit app
- Spec: Core loop 1
- GROWTH Reddit Specialist
- Pipeline Planner / Architect
- Glammi Studio blog daily publishing
- Customer Panel agent
- Audience Lexicon (LEXICON.md)
- GROWTH Pinterest SEO agent
- GROWTH Media Buyer
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Installed Skills Security Log` - 57 edges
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
- `Mangools (paid Basic) + GSC` --references--> `Installed Skills Security Log`  [AMBIGUOUS]
  .pipeline/lessons.md → .claude/vendor/INSTALLED-SKILLS.md
- `Work on feature/<slug> branches, never main` --semantically_similar_to--> `Recommended GitHub branch protection on main`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/README.md
- `Scan every skill before installing` --semantically_similar_to--> `Skill Security Scan Checklist`  [INFERRED] [semantically similar]
  .pipeline/lessons.md → .claude/vendor/INSTALLED-SKILLS.md
- `Production Safety Rule` --conceptually_related_to--> `Stop for Megan's approval (approval-request.md)`  [INFERRED]
  CLAUDE.md → .claude/commands/pipeline.md
- `Pipeline QA / Tester` --references--> `Core loop 1 acceptance criteria`  [INFERRED]
  .claude/agents/pipeline-qa.md → .pipeline/acceptance-criteria.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **ISSUE11 v1 app launch stack** — _pipeline_lessons_issue11_final_app, _pipeline_lessons_no_signin_v1, _pipeline_lessons_supabase_content, _pipeline_lessons_revenuecat_setup, _pipeline_lessons_onboarding_v3, _pipeline_lessons_replit_handoff [EXTRACTED 1.00]
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Synthetic customer panel skills** — _claude_vendor_installed_skills_synthetic_crowd, _claude_vendor_installed_skills_synthetic_user_feedback, _claude_vendor_installed_skills_claude_persona, _claude_vendor_installed_skills_customer_panel_agent [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Dec 11 launch press claims** — _pipeline_lessons_press_outreach, _pipeline_lessons_press_page, _pipeline_lessons_issue100_offer, _pipeline_lessons_print_issue, _pipeline_lessons_app_icon_wordmark [EXTRACTED 1.00]
- **ISSUE11 copy voice guardrails** — _pipeline_lessons_lexicon, _pipeline_lessons_brand_voice_guide, _pipeline_lessons_anti_slop, _pipeline_lessons_rule_bank_lines, _pipeline_lessons_rule_humanize, _pipeline_lessons_rule_no_becoming_her [INFERRED 0.85]
- **Growth agents that draft only and leave posting/spend to Megan** — _claude_agents_growth_media_buyer_media_buyer_agent, _claude_agents_growth_pinterest_seo_pinterest_seo_agent, _claude_agents_growth_reddit_specialist_reddit_specialist_agent, _claude_agents_customer_panel_customer_panel_agent [INFERRED 0.85]

## Communities (14 total, 3 thin omitted)

### Community 0 - "Installed Skills Security Log"
Cohesion: 0.06
Nodes (47): AEO advisor skill, AEOTester skills, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers, app-growth-playbook (not installed), appstore-screenshots plugin, ASO Specialist skill, beehiiv connector (+39 more)

### Community 1 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.07
Nodes (36): Graphify note: load skill and read map piece first (pinned 0.9.111), Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Graphify note: load skill and read map piece first (pinned 0.9.111), Pipeline QA / Tester (agent file) (+28 more)

### Community 2 - "ISSUE11 Final Replit app"
Cohesion: 0.08
Nodes (22): Anthropic Chief of Staff cookbook, Applyra connector, ASOMobile connector, /decision-brief command, openclaudia email-subject-lines (FAIL), Replit MCP connector, Resend connector, Sonar ASO plugin (+14 more)

### Community 3 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 4 - "GROWTH Reddit Specialist"
Cohesion: 0.13
Nodes (18): GROWTH Reddit Specialist (agent file), Reddit loop: monitor → pick 5 → draft disclosed replies → report → track UTM, drafts/growth/reddit-playbook.md (keyword lists), GROWTH Reddit Specialist, Reddit UTM format (utm_source=reddit, organic, thread slug), Weekly report drafts/growth/reddit/<date>.md, ECC chief-of-staff agent (not installed), CURRENT FACTS box (+10 more)

### Community 5 - "Pipeline Planner / Architect"
Cohesion: 0.13
Nodes (17): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Core loop 1 acceptance criteria, App Store readiness checklist (+9 more)

### Community 6 - "Glammi Studio blog daily publishing"
Cohesion: 0.15
Nodes (11): framer-api npm package, Framer publishing workflow lessons, tools/framer scripts, Glammi audience verticals, Glammi Studio blog daily publishing, Glammi chrome cover theme, Glammi: Discoverability x Desirability, ISSUE11 blog cadence (1/day -> 2/day Dec 1) (+3 more)

### Community 7 - "Customer Panel agent"
Cohesion: 0.22
Nodes (9): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-consumer-research (not installed), synthetic-crowd skill, synthetic-user-feedback skill (+1 more)

### Community 8 - "Audience Lexicon (LEXICON.md)"
Cohesion: 0.25
Nodes (6): content-writing-thought-leadership skill, ISSUE11 Brand Voice Guide, ICP: disillusioned manifestor (Gen Z + millennial women), Audience Lexicon (LEXICON.md), The New Way of Manifestation positioning, Point of view: 7 beliefs / 4 content pillars

### Community 9 - "GROWTH Pinterest SEO agent"
Cohesion: 0.40
Nodes (4): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent

### Community 10 - "GROWTH Media Buyer"
Cohesion: 0.67
Nodes (3): GROWTH Media Buyer (agent file), Monday competitor ad watch (Meta Ad Library), GROWTH Media Buyer

## Ambiguous Edges - Review These
- `Installed Skills Security Log` → `Mangools (paid Basic) + GSC`  [AMBIGUOUS]
  .pipeline/lessons.md · relation: references

## Knowledge Gaps
- **48 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 73 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Installed Skills Security Log` connect `Installed Skills Security Log` to `ISSUE11 Final Replit app`, `GROWTH Reddit Specialist`, `Glammi Studio blog daily publishing`, `Customer Panel agent`, `Audience Lexicon (LEXICON.md)`?**
  _High betweenness centrality (0.586) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pipeline Planner / Architect` (e.g. with `Pipeline Builder` and `Core loop 1 spec (reference only since Oct 20; Replit wins)`) actually correct?**
  _`Pipeline Planner / Architect` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Installed Skills Security Log` be split into smaller, more focused modules?**
  _Cohesion score 0.06127946127946128 - nodes in this community are weakly interconnected._
- **Why does `GROWTH Media Buyer` connect `GROWTH Media Buyer` to `Installed Skills Security Log`, `ISSUE11 repo rules (CLAUDE.md)`?**
  _High betweenness centrality (0.362) - this node is a cross-community bridge._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.07111756168359942 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Installed Skills Security Log` and `Mangools (paid Basic) + GSC`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._