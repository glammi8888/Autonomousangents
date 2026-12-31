# Graph Report - Autonomousangents  (2026-12-31)

## Corpus Check
- 22 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 374 nodes · 672 edges · 25 communities (9 shown, 16 thin omitted)
- Extraction: 75% EXTRACTED · 25% INFERRED · 0% AMBIGUOUS · INFERRED: 168 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pipeline Planner / Architect
- App Store readiness checklist
- Installed / scanned skills and connector
- Pipeline lessons learned (lessons.md)
- Lessons archive (older ordinary lessons 
- CLAUDE.md — Rules for every Claude sessi
- Lead magnets (free kits, email-gated, US
- Growth Backlink Outreach agent
- ISSUE11/Glammi blog publishing cadence a
- Rule: humanized, short copy with no AI t
- Finding Dec 29: ChatGPT sends kit sign-u
- Dev Lead Replit check/fix loop (max 3 ro
- PR plan (Gmail drafts, pitches only afte
- Growth Media Buyer agent
- Customer Panel (synthetic customer teste
- Growth Reddit Specialist agent
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Pipeline lessons learned (lessons.md)` - 192 edges
2. `Installed / scanned skills and connectors log (INSTALLED-SKILLS.md)` - 38 edges
3. `App Store readiness checklist` - 22 edges
4. `Lessons archive (older ordinary lessons moved Dec 19)` - 22 edges
5. `CLAUDE.md — Rules for every Claude session (ISSUE11)` - 18 edges
6. `Pipeline Planner / Architect` - 17 edges
7. `Pipeline Reviewer / Gatekeeper` - 16 edges
8. `ISSUE11/Glammi blog publishing cadence and SEO rules` - 15 edges
9. `Spec: Core loop 1` - 14 edges
10. `Pipeline QA / Tester` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Lucky Star: the AI layer (name restored Dec 21)` --semantically_similar_to--> `Decision Dec 21: AI layer is Lucky Star again, not "the Editor"`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/lessons.md
- `Locked name, one-liner and link for every profile, directory and backlink (Dec 28)` --semantically_similar_to--> `Rule Dec 28 (kept Dec 31): one locked name, one-liner and link on every profile and backlink`  [INFERRED] [semantically similar]
  .claude/agents/growth-backlink-outreach.md → .pipeline/lessons.md
- `Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...)` --conceptually_related_to--> `Media Buyer lessons (Meta ads, break-even, no paid pins)`  [INFERRED]
  .claude/agents/growth-media-buyer.md → .pipeline/lessons.md
- `Onboarding locked (ONBOARDING-V3.md, Oct 8)` --conceptually_related_to--> `Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)`  [AMBIGUOUS]
  CLAUDE.md → .pipeline/lessons.md
- `Logic first, then screens` --semantically_similar_to--> `Rule origin: start with logic per tab, then screens`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/lessons.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **December Pinterest content rules** — _pipeline_lessons_pinterest_6_per_day, _pipeline_lessons_glow_up_kit_only, _pipeline_lessons_notes_pins_viral_format, _pipeline_lessons_photo_pin_story_captions, _pipeline_lessons_no_one_small_action_phrase, _pipeline_lessons_outcome_focused_pin_copy [EXTRACTED 1.00]
- **Dec 31 visual direction for lead magnets** — _pipeline_lessons_brand_guide_vol1, _pipeline_lessons_visual_storytelling_sequence, _pipeline_lessons_no_brand_guide_photos_in_kits, _pipeline_lessons_wow_cover_studio_chrome [INFERRED 0.85]
- **December 2026 positioning (vision board to life, outcome copy, not a habit tracker)** — _pipeline_lessons_positioning_vision_board_to_life, _pipeline_lessons_outcome_not_feature_copy, _pipeline_lessons_not_habit_tracker, _pipeline_lessons_hero_plan_reward, _pipeline_lessons_saved_enough_line_retired [INFERRED 0.85]
- **Skill scan governance (rule 7, scan log, scan lessons)** — claude_rule7_scan_skills, _claude_vendor_installed_skills, _pipeline_lessons_skill_scan_lessons [INFERRED 0.85]

## Communities (25 total, 16 thin omitted)

### Community 0 - "Pipeline Planner / Architect"
Cohesion: 0.07
Nodes (35): Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Pipeline Planner / Architect (agent file), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Spec section: App Store compliance check, Graphify note: load skill and read map piece first (pinned 0.9.111) (+27 more)

### Community 1 - "App Store readiness checklist"
Cohesion: 0.07
Nodes (40): Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Core loop 1 acceptance criteria, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, 5.1.1(v) in-app account deletion (+32 more)

### Community 2 - "Installed / scanned skills and connector"
Cohesion: 0.06
Nodes (35): Installed / scanned skills and connectors log (INSTALLED-SKILLS.md), AEO skill packs (AEOTester, SEO-AEO-GEO Ultimate, SearchFit, AEO advisor) Oct 5, Apify actor apt_marble/pinterest-trends-scraper (PASS), app-store-review, react-native-best-practices, review-ready-scan/precheck, asc-submission-health, Applyra connector (scan passed; never connect App Store Connect), appstore-screenshots + Sonar ASO scans (Oct 15), asodev + sentry plugins scanned (install with limits; Megan later declined), ASOMobile connector (pass with rules; tokens) (+27 more)

### Community 4 - "Lessons archive (older ordinary lessons "
Cohesion: 0.08
Nodes (15): Lessons archive (older ordinary lessons moved Dec 19), AEO room lessons (17MedSpa, Glammi articles, Framer CMS), Megan photo library (editorial, chrome) and duplicate checks, ASO & Opportunity Scout owns all ASO (App Masters framework), ASO listing v15: Applyra + ASOMobile merge lessons, Design Room lessons Oct–Nov (onboarding, Lucky Star, Home, journal, widgets), Framer gotchas (branches, publish stale, CMS draft flag, replicas), Glammi daily article publishing and chrome covers (+7 more)

### Community 5 - "CLAUDE.md — Rules for every Claude sessi"
Cohesion: 0.09
Nodes (19): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent, The Editor (art direction + mise en page) (agent file), MISE-EN-PAGE.md magazine rules (US Letter, Inter Tight), The Editor (art direction + mise en page), /decision-brief command (+11 more)

### Community 6 - "Lead magnets (free kits, email-gated, US"
Cohesion: 0.13
Nodes (5): 2027 Personal Rebrand Kit / Life Glow Up Kit, Agents never design marketing visuals from scratch in Canva, Fact Dec 23: issue11.app/cover-studio live (Megan built it); owns magazine cover maker SEO, Lead magnets (free kits, email-gated, US Letter), The Editor agent + MISE-EN-PAGE magazine layout rules

### Community 7 - "Growth Backlink Outreach agent"
Cohesion: 0.14
Nodes (4): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories/listicles, Backlink agent owns resource pages, broken links and unlinked mentions, Skills loaded first: link-building, prospecting, cold-email, seo-authority, graphify, Backlink loop: find, qualify (max 15/week), contact (verified email), draft (under 120 words), report

### Community 19 - "Growth Media Buyer agent"
Cohesion: 0.50
Nodes (3): Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test

### Community 20 - "Customer Panel (synthetic customer teste"
Cohesion: 0.67
Nodes (3): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B)

## Ambiguous Edges - Review These
- `Onboarding locked (ONBOARDING-V3.md, Oct 8)` → `Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to
- `Rule change Dec 14: stop blocking actions-in-magazine, chrome bubbles, guilt wording` → `Rule: goals and actions never enter the magazine; actions earn rewards for it`  [AMBIGUOUS]
  .pipeline/lessons.md · relation: conceptually_related_to
- `Rule: no salesy teaser lines or CTA bars on pins` → `Click-first pins → issue11.app/free-kits with UTM`  [AMBIGUOUS]
  .pipeline/lessons.md · relation: conceptually_related_to

## Knowledge Gaps
- **78 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)` (+73 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 94 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipeline lessons learned (lessons.md)` connect `Pipeline lessons learned (lessons.md)` to `Pipeline Planner / Architect`, `Lessons archive (older ordinary lessons `, `CLAUDE.md — Rules for every Claude sessi`, `Lead magnets (free kits, email-gated, US`, `Growth Backlink Outreach agent`, `ISSUE11/Glammi blog publishing cadence a`, `Rule: humanized, short copy with no AI t`, `Sign-ups: 24 on the Resend list by Dec 3`, `Fact Dec 17–18: Megan redesigned app + o`, `Finding Dec 29: ChatGPT sends kit sign-u`, `Printed Issue $29.99 via Stripe Checkout`, `Positioning correction Dec 24: vision bo`, `Dev Lead Replit check/fix loop (max 3 ro`, `PR plan (Gmail drafts, pitches only afte`, `Rule Dec 22: promote the free glow up ki`, `Media Buyer lessons (Meta ads, break-eve`, `Growth Media Buyer agent`, `Growth Reddit Specialist agent`, `Skill/plugin security scan lessons`, `Irresistible weekly-action loop in v1`?**
  _High betweenness centrality (0.788) - this node is a cross-community bridge._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _78 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pipeline Planner / Architect` be split into smaller, more focused modules?**
  _Cohesion score 0.06845513413506013 - nodes in this community are weakly interconnected._
- **Why does `CLAUDE.md — Rules for every Claude session (ISSUE11)` connect `CLAUDE.md — Rules for every Claude sessi` to `Pipeline Planner / Architect`, `Pipeline lessons learned (lessons.md)`?**
  _High betweenness centrality (0.382) - this node is a cross-community bridge._
- **Should `App Store readiness checklist` be split into smaller, more focused modules?**
  _Cohesion score 0.07073170731707316 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Onboarding locked (ONBOARDING-V3.md, Oct 8)` and `Onboarding lock lifted by Megan's redesign (live app + issue11.app are source of truth)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Rule change Dec 14: stop blocking actions-in-magazine, chrome bubbles, guilt wording` and `Rule: goals and actions never enter the magazine; actions earn rewards for it`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._