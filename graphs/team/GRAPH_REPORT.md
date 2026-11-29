# Graph Report - Autonomousangents  (2026-11-29)

## Corpus Check
- 20 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 231 nodes · 310 edges · 21 communities (13 shown, 8 thin omitted)
- Extraction: 77% EXTRACTED · 23% INFERRED · 0% AMBIGUOUS · INFERRED: 70 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ISSUE11 repo rules (CLAUDE.md)
- Pinterest SEO agent
- Spec: Core loop 1
- Pipeline Planner / Architect
- The Editor (art direction + mise en page
- Replit app 'ISSUE11 Final'
- Carousel rules: educational, up to 5-6 s
- App Store listing v15
- Installed Skills and Connectors Registry
- GROWTH Reddit Specialist
- The Editor agent (magazine layouts)
- Glammi audience: med spas, derm, cosmeti
- design/editorial/LEXICON.md
- Customer Panel (synthetic customer teste
- Framer workflow: branch, merge, publish,
- Anti-slop checklist doc
- Rule: do anything you can yourself, only
- graphify knowledge maps split into 4 pie
- .claude/vendor/INSTALLED-SKILLS.md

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
- `Graphify note: load skill and read map piece first (pinned 0.9.111)` --references--> `Knowledge maps in graphs/ (team, product, marketing, app)`  [INFERRED]
  .claude/agents/growth-reddit-specialist.md → CLAUDE.md
- `Production Safety Rule` --conceptually_related_to--> `Stop for Megan's approval (approval-request.md)`  [INFERRED]
  CLAUDE.md → .claude/commands/pipeline.md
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
- **v1 app build stack without accounts** — _pipeline_lessons_no_signin_decision, _pipeline_lessons_supabase_content_backend, _pipeline_lessons_revenuecat_setup, _pipeline_lessons_replit_final_app [EXTRACTED 1.00]
- **Copy guardrails for all ISSUE11 content** — _pipeline_lessons_lexicon_voice_rule, _pipeline_lessons_agents_never_invent_lines, _pipeline_lessons_humanize_rule, _pipeline_lessons_becoming_her_ban, _pipeline_lessons_no_move_word [INFERRED 0.85]
- **Growth agents that draft only and leave posting/spend to Megan** — _claude_agents_growth_media_buyer_media_buyer_agent, _claude_agents_growth_pinterest_seo_pinterest_seo_agent, _claude_agents_growth_reddit_specialist_reddit_specialist_agent, _claude_agents_customer_panel_customer_panel_agent [INFERRED 0.85]
- **Skill scan-before-install flow** — claude_vendor_installed_skills_safety_rule_7_scan, claude_vendor_installed_skills_registry, claude_vendor_installed_skills_issue11_overrides_block, claude_vendor_installed_skills_not_installed [INFERRED 0.85]
- **Pinterest traffic engine** — _pipeline_lessons_pinterest_agent, _pipeline_lessons_pinterest_posting_ramp, _pipeline_lessons_pinterest_viral_watch, _pipeline_lessons_metricool_tool, _pipeline_lessons_pin_templates_rule [INFERRED 0.85]

## Communities (21 total, 8 thin omitted)

### Community 0 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.09
Nodes (29): Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Graphify note: load skill and read map piece first (pinned 0.9.111), Pipeline QA / Tester (agent file), Test each AC happy path + failure cases (bad input, empty, network, unauthorized, duplicates) (+21 more)

### Community 1 - "Pinterest SEO agent"
Cohesion: 0.08
Nodes (21): Apify account (Megan has it), Glammi blog: up to 2 articles per day, ISSUE11 blog: 1 new article per day, 2027 Life Glow Up Kit lead magnet, Mangools paid Basic plan, Shared Marketing Room with hourly/daily team cycle, Meta waitlist ad test at ~$10/day, Metricool (paid plan) pin scheduler (+13 more)

### Community 2 - "Spec: Core loop 1"
Cohesion: 0.13
Nodes (22): Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security), Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI (+14 more)

### Community 3 - "Pipeline Planner / Architect"
Cohesion: 0.13
Nodes (17): Pipeline Planner / Architect (agent file), Spec section: App Store compliance check, Spec section: Loop stage (DESIRE→IMAGINE→EMBODY→BECOME test), Pipeline Planner / Architect, Spec section: Sensitive areas touched, Review checks: missing reqs, bugs, security, unintended changes, complexity, test honesty, Core loop 1 acceptance criteria, App Store readiness checklist (+9 more)

### Community 4 - "The Editor (art direction + mise en page"
Cohesion: 0.12
Nodes (13): GROWTH Media Buyer (agent file), Monday competitor ad watch (Meta Ad Library), GROWTH Media Buyer, GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file) (+5 more)

### Community 5 - "Replit app 'ISSUE11 Final'"
Cohesion: 0.15
Nodes (9): Decision: streaks (never reset), unlocks every 5 pages, endless Explore, Boards 26-28 (logic and screens) approved as Dec 11 design, Decision: v1 has no sign-in and no accounts, V3 onboarding plus magazine-maker branch, 40-page printed Issue ($29.99) and Download my issue PDF at 40, Replit app 'ISSUE11 Final', RevenueCat setup: products issue11_yearly/issue11_monthly, entitlement member, App Store Small Business Program enrollment (submitted Nov 28) (+1 more)

### Community 6 - "Carousel rules: educational, up to 5-6 s"
Cohesion: 0.14
Nodes (10): .pipeline/ANTI-SLOP.md checklist, CAR5 carousel design language, Hook pattern: call out the skeptic, 'this is for you', Decision: remove gradients as off brand, Hero video full bleed, ICP: experienced but disillusioned manifestor, Landing copy direction of Nov 20, Landing page frozen (Nov 20) (+2 more)

### Community 7 - "App Store listing v15"
Cohesion: 0.14
Nodes (12): Apple featuring nomination (submitted by Megan), Applyra Unlimited ASO tool, Add 'free' to hidden keyword field at Dec 1 recheck, App Store listing v15, ASO and Opportunity Scout agent, ASOMobile tool, Back-plan: submit to App Review by Dec 4, Dec 11, 2026 public App Store launch (+4 more)

### Community 8 - "Installed Skills and Connectors Registry"
Cohesion: 0.15
Nodes (13): AEO/SEO packs (AEOTester, SEO-AEO-GEO Ultimate, SearchFit, aeo advisor), Apify actors security-checked (Pinterest trends, Instagram/TikTok hashtag scrapers), ASO connectors (Applyra, ASOMobile, Astro, Sonar ASO), claude-ads (12 ad platforms, 33 sub-skills, 24 agents), Customer panel skills (synthetic-crowd, synthetic-user-feedback, persona), decision-brief command adopted from Anthropic Chief of Staff cookbook, graphify skill (pinned 0.9.111, GRAPHIFY_BACKEND=none), Hosted connectors reviewed (Replit, beehiiv, Resend, Metricool, Meta Ads, ScreensDesign) (+5 more)

### Community 9 - "GROWTH Reddit Specialist"
Cohesion: 0.22
Nodes (7): GROWTH Reddit Specialist (agent file), Graphify note: load skill and read map piece first (pinned 0.9.111), Reddit loop: monitor → pick 5 → draft disclosed replies → report → track UTM, drafts/growth/reddit-playbook.md (keyword lists), GROWTH Reddit Specialist, Reddit UTM format (utm_source=reddit, organic, thread slug), Weekly report drafts/growth/reddit/<date>.md

### Community 10 - "The Editor agent (magazine layouts)"
Cohesion: 0.25
Nodes (6): Lucky Star renamed 'The Editor' (in-app AI layer), Glammi chrome cover theme, Magazine layout rules (US Letter, one photo per page, Inter Tight), design/magazine/MISE-EN-PAGE.md, The Editor agent (magazine layouts), design/VISUAL-QA.md

### Community 11 - "Glammi audience: med spas, derm, cosmeti"
Cohesion: 0.40
Nodes (4): Glammi services: AEO and websites only, Glammi audience: med spas, derm, cosmetic dentists, jewelers, creative and beauty brands, Glammi cold outreach (paused, owned by another agent), ISSUE11 niche is manifestation, not beauty

### Community 13 - "Customer Panel (synthetic customer teste"
Cohesion: 0.67
Nodes (3): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B)

## Ambiguous Edges - Review These
- `Lucky Star renamed 'The Editor' (in-app AI layer)` → `The Editor agent (magazine layouts)`  [AMBIGUOUS]
  .pipeline/lessons.md · relation: conceptually_related_to

## Knowledge Gaps
- **73 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)` (+68 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 104 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ISSUE11 repo rules (CLAUDE.md)` connect `ISSUE11 repo rules (CLAUDE.md)` to `Spec: Core loop 1`, `Pipeline Planner / Architect`, `The Editor (art direction + mise en page`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Pipeline Planner / Architect` (e.g. with `Pipeline Builder` and `Core loop 1 spec (reference only since Oct 20; Replit wins)`) actually correct?**
  _`Pipeline Planner / Architect` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Media Buyer (agent file)` to the rest of the system?**
  _73 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.09080841638981174 - nodes in this community are weakly interconnected._
- **Why does `Pipeline Planner / Architect` connect `Pipeline Planner / Architect` to `ISSUE11 repo rules (CLAUDE.md)`, `Spec: Core loop 1`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Pipeline Builder` (e.g. with `Writes .pipeline/spec.md (summary, files, architecture, DB, deps, edge cases, security)` and `Pipeline QA / Tester`) actually correct?**
  _`Pipeline Builder` has 4 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Lucky Star renamed 'The Editor' (in-app AI layer)` and `The Editor agent (magazine layouts)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._