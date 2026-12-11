# Graph Report - Autonomousangents  (2026-12-11)

## Corpus Check
- 21 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 276 nodes · 513 edges · 23 communities (20 shown, 3 thin omitted)
- Extraction: 72% EXTRACTED · 28% INFERRED · 0% AMBIGUOUS · INFERRED: 142 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ISSUE11 repo rules (CLAUDE.md)
- Installed Skills Security Log
- Spec: Core loop 1
- App Store readiness checklist
- Pipeline lessons learned (lessons.md)
- ISSUE11 Overrides Block
- CURRENT FACTS box (Dec 4 retro refresh):
- Pinterest formats: orbit motion pins, CA
- issue11.app landing: Framer template rem
- Dev Lead agent
- The Editor (formerly Lucky Star): contex
- Customer Panel agent
- OPS operating rules: Megan Today stays l
- SEO/AEO publishing: ISSUE11 2 articles/d
- ASO tooling: Applyra Unlimited (ongoing)
- Growth Backlink Outreach agent
- Growth Media Buyer agent
- GROWTH Pinterest SEO agent
- Apify account/connector
- security-watchdog plugin
- Anthropic Chief of Staff cookbook
- Pinterest skills (4)
- Anti-slop checklist doc

## God Nodes (most connected - your core abstractions)
1. `Pipeline lessons learned (lessons.md)` - 79 edges
2. `Installed Skills Security Log` - 67 edges
3. `App Store readiness checklist` - 25 edges
4. `ISSUE11 repo rules (CLAUDE.md)` - 21 edges
5. `ISSUE11 Overrides Block` - 21 edges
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
- `Work on feature/<slug> branches, never main` --semantically_similar_to--> `Recommended GitHub branch protection on main`  [INFERRED] [semantically similar]
  CLAUDE.md → .pipeline/README.md
- `Production Safety Rule` --conceptually_related_to--> `Stop for Megan's approval (approval-request.md)`  [INFERRED]
  CLAUDE.md → .claude/commands/pipeline.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Core loop 1 data layer (repos + migration + RLS)** — _pipeline_spec_scribe_repo, _pipeline_spec_world_repo, _pipeline_spec_prompt_repo, _pipeline_spec_core_loop_1_migration, _pipeline_spec_rls_policies [EXTRACTED 1.00]
- **Dev pipeline flow (Planner → Builder → QA → Reviewer → Megan approval)** — _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, claude_development_pipeline [EXTRACTED 1.00]
- **ISSUE11 dev pipeline: orchestrator, planner, builder, QA, reviewer, approval gate** — _claude_commands_pipeline_pipeline_orchestrator, _claude_agents_pipeline_planner_planner_agent, _claude_agents_pipeline_builder_builder_agent, _claude_agents_pipeline_qa_qa_agent, _claude_agents_pipeline_reviewer_reviewer_agent, _claude_commands_pipeline_megan_approval_gate [EXTRACTED 1.00]
- **Dec 14 launch scope decisions (no sign-in, no audio, print in build, Pricing A, v1 scope)** — _pipeline_lessons_launch_dec14, _pipeline_lessons_no_signin, _pipeline_lessons_no_audio_v1, _pipeline_lessons_print_in_launch, _pipeline_lessons_pricing_a, _pipeline_lessons_v1_scope_dec10, _pipeline_lessons_magazine_maker [EXTRACTED 1.00]
- **Dev Lead release-check toolkit** — _claude_vendor_installed_skills_expo_app_stores, _claude_vendor_installed_skills_app_store_review_skill, _claude_vendor_installed_skills_review_ready, _claude_vendor_installed_skills_asc_submission_health, _pipeline_app_store_checklist_app_store_checklist [INFERRED 0.85]
- **Pinterest pin and copy rules cluster** — _pipeline_lessons_pinterest_strategy, _pipeline_lessons_pinterest_formats, _pipeline_lessons_rule_human_copy, _pipeline_lessons_rule_no_invented_lines, _pipeline_lessons_lead_magnets, _pipeline_lessons_carousel_rules [INFERRED 0.85]
- **Replit build discipline: logic first, source check, 1:1, same-day fix notes, Dev Lead loop** — _pipeline_lessons_rule_logic_first, _pipeline_lessons_rule_source_check, _pipeline_lessons_rule_replit_1to1, _pipeline_lessons_rule_fix_notes_same_day, _pipeline_lessons_dev_lead_loop, _pipeline_lessons_replit_connector_lessons [INFERRED 0.85]
- **Skill install safety flow** — _claude_vendor_installed_skills_security_scan_checklist, _claude_vendor_installed_skills_installed_skills_log, _claude_vendor_installed_skills_issue11_overrides_block [INFERRED 0.85]
- **Growth agents (backlink, media buyer, Reddit) share the Megan-sends, no-fakery hard-rule pattern** — _claude_agents_growth_backlink_outreach_hard_rules, _claude_agents_growth_media_buyer_hard_rules, _claude_agents_growth_reddit_specialist_hard_rules [INFERRED 0.95]

## Communities (23 total, 3 thin omitted)

### Community 0 - "ISSUE11 repo rules (CLAUDE.md)"
Cohesion: 0.06
Nodes (46): Pipeline Builder (agent file), Pipeline Builder, Graphify note: load skill and read map piece first (pinned 0.9.111), Writes .pipeline/implementation-log.md (append rounds: files, decisions, checks, fixes), Pipeline Planner / Architect (agent file), Writes .pipeline/acceptance-criteria.md (numbered AC-n, PASS/FAIL testable), Spec section: App Store compliance check, Graphify note: load skill and read map piece first (pinned 0.9.111) (+38 more)

### Community 1 - "Installed Skills Security Log"
Cohesion: 0.07
Nodes (33): AEO advisor skill, AEOTester skills, app-growth-playbook (not installed), Applyra connector, ASO Specialist skill, ASOMobile connector, beehiiv connector, competitor-profiling skill (+25 more)

### Community 2 - "Spec: Core loop 1"
Cohesion: 0.14
Nodes (21): Acceptance criteria: Core loop 1 (AC-1..AC-68), Auth criteria AC-13..AC-24, Process criteria AC-67..AC-68 (feature branch, no live migration), Scribe criteria AC-25..AC-43, Database/security criteria AC-55..AC-63 (RLS isolation, no secrets), Your World criteria AC-44..AC-54, AI consent before sending personal data to AI, 4.8 Sign in with Apple equivalent login (+13 more)

### Community 3 - "App Store readiness checklist"
Cohesion: 0.11
Nodes (19): Core loop 1 acceptance criteria, 5.1.1(v) in-app account deletion, Age rating questionnaire (16+, new descriptors), App Store readiness checklist, 3.1 Apple in-app purchase subscriptions (RevenueCat ok), Build: Xcode 26 / iOS 26 SDK+ (iOS 27 SDK from Apr 2027), 2.1/2.3 Completeness and honesty, Guideline 1.2 UGC moderation / no nonconsensual imagery (+11 more)

### Community 4 - "Pipeline lessons learned (lessons.md)"
Cohesion: 0.23
Nodes (8): Pipeline lessons learned (lessons.md), Dev Lead: read-only Replit checks, one batched message per round, max 3 rounds per feature, never publish; Replit 'done' is not saved, Megan Today dashboard artifact: todos by company, ticks sticky, updated right after anything finishes, 8am + 6pm runs, Automatic print pipeline: Stripe Checkout -> server webhook -> auto cover + Lulu Print API job; sales tax behind PRINT_AUTO_TAX flag; back cover + founder's letter printed (44-page PDF), Print legal: Terms '8. Printed copies' and privacy print additions live; customer promises capped by Lulu's own policy (10 days from delivery, reprint only), Replit connector lessons: narrow ask_question (60 s timeout), timeUpdated unreliable, files over 100 KB unreadable, task branches invisible until merged, deployment secrets apply after Republish, Replit app 'ISSUE11 Final' is the only app (old 'ISSUE11 mobile app' deleted); Megan's Dec 9 fallback: new project from the Claude Design HTML, Suggestions sections: agent proposals (what, why, cost, security, free alternative) that need Megan's OK, e.g. Paperclip parked, Astro, Metricool

### Community 5 - "ISSUE11 Overrides Block"
Cohesion: 0.13
Nodes (15): claude-ads (AgriciDaniel), cold-email skill, content-strategist-ar skill, copywriting skill, emails skill, growth-apple skill, growth-marketer-bh skill, ISSUE11 Overrides Block (+7 more)

### Community 6 - "CURRENT FACTS box (Dec 4 retro refresh):"
Cohesion: 0.29
Nodes (12): Business setup: iPostal address (never in repo), FBN filed, Paid Apps Agreement active, RevenueCat + Supabase read-only content, Small Business Program, Apple featuring nomination submitted, CURRENT FACTS box (Dec 4 retro refresh): read before writing any date, price, tool or contact, GOAL: 100k monthly visitors to issue11.app, North-star: 660 paying subscribers per month, DECISION: public App Store launch Mon Dec 14 2026 (moved from Dec 11); auto-release no earlier than Dec 14 9am PT after Megan's TestFlight bug check, Lead magnets: email-gated kits (Life Glow Up Kit, Journal Prompts, Vision Board Kit), /free-kits hub, disclosure line instead of tick box, Newsletter: ISSUE11 moved from beehiiv to Resend (hello@updates.issue11.com), agents draft, Megan approves every send, iPostal address needed for CAN-SPAM footer, DECISION: v1 has no sign-in and no accounts; 'Delete all my data' replaces account deletion (+4 more)

### Community 7 - "Pinterest formats: orbit motion pins, CA"
Cohesion: 0.29
Nodes (6): Carousel rules: CAR5 design language, educational with a funny or delulu hook, max 5 slides (6 if needed), polarizing against a doctrine not people, text from approved sources only, Copy direction: outcome-focused, Megan's own bold lines, funny honest friend voice, promises only what ISSUE11 delivers; landing page frozen Nov 20, Photo library: Megan's AI-generated editorial images (Drive 'ISSUE11 Images'), mood only, one photo per cover or pin, dupe check before use, all catalogue photos are ours, Pinterest formats: orbit motion pins, CAR5 carousel (5 slides), phone notes for Project lists, magazine cover pins, glam-doll quote pins; MX and salesy teaser pins rejected, Positioning: THE NEW WAY OF MANIFESTATION; ICP = tried manifestation and think it doesn't work; behavior-change, process based; niche is manifestation, not beauty, Visual QA rule (Nov 15): screenshot and look on desktop and phone, no cut faces or stray logos, image fits topic, re-check after publishing; photo mix across women

### Community 8 - "issue11.app landing: Framer template rem"
Cohesion: 0.24
Nodes (9): App design decisions Oct to Dec: familiar gestures (Jakob's Law), 'most intuitive to humans', new app look (Inter Tight, #F3F3F1, black pill buttons), icon picker stays with Wordmark on black default, Brand/design rules: calm, white space, baby pink small touches, Inter Tight, no gradients, one 'floating 11' always visible, audience all women Gen Z + millennial, Framer gotchas: relative CMS hrefs, addItems must pass draft, stale publish needs real edit, button links use plain URL, replicas keep overrides, issue11.app landing: Framer template remix, full-bleed hero video, Megan's photos, v1 app screens in phones, audio removed, standing permission to publish both sites, Magazine layout rules: The Editor agent owns MISE-EN-PAGE, US Letter only, Inter Tight, no collage, copy her inspo layouts closely, DECISION: v1 ships without audio sessions; audio returns in v1.1, Onboarding: V3 locked Oct 8; full V3 + magazine-maker branch designed in Claude Design Dec 3 (55 screens + paywall) for the launch build, First update after submission: v1.2 milestones as magazine moments + Month in review, onboarding cover picker v2, full visual UI/UX pass; approved Dec 11 (+1 more)

### Community 9 - "Dev Lead agent"
Cohesion: 0.25
Nodes (8): app-store-review (App Review Companion), asc-submission-health checklist, Dev Lead agent, expo-app-stores skill (iOS parts), Official Expo skills pack (8 skills), react-native-best-practices skill, RevenueCat official skills (9), Review Ready skills (scan + precheck)

### Community 10 - "The Editor (formerly Lucky Star): contex"
Cohesion: 0.29
Nodes (5): The Editor (formerly Lucky Star): contextual action-first AI layer via the 11 mark; 30 requests/install/day cap + global kill switch; honest privacy lines, Irresistible weekly-action / win loop: 'I did it' -> page, surprise every 5 pages, 40/40 finale, haptics, Share as a Story; never guilt, shame or dark patterns, RULE: every Issue = 40 pages to print; quarterly rhythm (4 per year max by default); progress is the only number, Magazine maker in launch build: Editor FILLS approved layouts, never designs; 71 layouts; AI page ideas from journal; Issue type by one tap, Architecture locked Oct 3: 4 functions (Your World / My saves, Audio, Scribe, Publish); never add sections, task lists or visible frameworks

### Community 11 - "Customer Panel agent"
Cohesion: 0.29
Nodes (7): Customer Panel (synthetic customer tester) (agent file), Customer Panel (synthetic customer tester), synthetic-crowd panel test (same seed, A vs B), claude-persona (persona) skill, Customer Panel agent, synthetic-crowd skill, synthetic-user-feedback skill

### Community 12 - "OPS operating rules: Megan Today stays l"
Cohesion: 0.38
Nodes (5): graphify skill + CLI 0.9.111, Knowledge maps: graphify split into 4 pieces in graphs/ (team, product, marketing, app), pinned 0.9.111; doc re-extraction once a day at the 6pm OPS run, OPS operating rules: Megan Today stays live, log Megan's 'done' immediately, 6pm doc-map refresh, Notion Knowledge Inbox, OPS operating system (Oct 20): criteria first, verify independently, 2 attempts for routine tasks, 3 build/QA rounds for app work, Done Log Status + Verified by, Usage discipline: scheduled runs cut after Megan hit her usage limit Nov 16; count all routines; persistent sessions for recurring jobs

### Community 13 - "SEO/AEO publishing: ISSUE11 2 articles/d"
Cohesion: 0.29
Nodes (3): Glammi AEO operations: daily publish always allowed, 17MedSpa paused, Queen of AEO experiment, industry pages with unique sections, cold outreach paused, Glammi Studio rules: AEO + websites only, premium audience (med spas, derm, jewelers), 'Written by: Glammi Studio', chrome covers, name Megan Scott Manolova, SEO/AEO publishing: ISSUE11 2 articles/day from Dec 1, Glammi 2/day, unique covers, max 1 Glammi industry page per week, product-led pages first

### Community 14 - "ASO tooling: Applyra Unlimited (ongoing)"
Cohesion: 0.33
Nodes (5): Growth Reddit Specialist agent, Reddit loop: monitor, pick max 5 threads, draft disclosed replies, report, track with UTM, ASO tooling: Applyra Unlimited (ongoing), ASOMobile 1 month to Dec 30, listing v15, free keyword decision at Dec 1 recheck, Environment blocks: many domains egress-blocked (App Store, trademark DBs, ad benchmarks); label snippet research unverified, don't retry, LESSON: reddit.com is blocked here; draft by thread type and Megan checks threads (Reddit API is the step-up); use Hacker News mirrors for community quotes

### Community 15 - "Growth Backlink Outreach agent"
Cohesion: 0.40
Nodes (4): Growth Backlink Outreach agent, Ownership split: PR Lead owns press/directories, Backlink agent owns resource pages and unlinked mentions, Backlink loop: find, qualify (max 15/wk), contact (verified email), draft (<120 words), report, PR plan: press pitches as Gmail drafts Megan sends, no podcasts, 400-contact media list, gift guide + vision board angles, domain-safety limits

### Community 16 - "Growth Media Buyer agent"
Cohesion: 0.40
Nodes (4): Growth Media Buyer agent, Monday competitor watch via Meta Ad Library (Stella, Activations, Rewire, I Am...), Media buyer weekly loop: monitor, optimize draft, max 3 changes + 1 test, Media Buyer lessons: Meta ad policy vs landing lines, $300/mo test, $10/day Meta data test, no money imagery in manifestation ads, weekly competitor watch

### Community 17 - "GROWTH Pinterest SEO agent"
Cohesion: 0.40
Nodes (4): GROWTH Pinterest SEO agent (agent file), Apify lergassy~pinterest-search-scraper research, Per-pin SEO row (title, description, board, alt text, link), GROWTH Pinterest SEO agent

### Community 18 - "Apify account/connector"
Cohesion: 0.40
Nodes (5): Apify account/connector, Apify pinterest-trends-scraper actor, Apify Instagram/TikTok scrapers, backlink-outreach-js Apify actor (not recommended), link-building skill

### Community 19 - "security-watchdog plugin"
Cohesion: 0.67
Nodes (3): appstore-screenshots plugin, security-watchdog plugin, Sonar ASO plugin

## Knowledge Gaps
- **61 isolated node(s):** `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)`, `The Editor (art direction + mise en page) (agent file)`, `Per-pin SEO row (title, description, board, alt text, link)` (+56 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 73 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Pipeline lessons learned (lessons.md)` connect `Pipeline lessons learned (lessons.md)` to `ISSUE11 repo rules (CLAUDE.md)`, `CURRENT FACTS box (Dec 4 retro refresh):`, `Pinterest formats: orbit motion pins, CA`, `issue11.app landing: Framer template rem`, `The Editor (formerly Lucky Star): contex`, `OPS operating rules: Megan Today stays l`, `SEO/AEO publishing: ISSUE11 2 articles/d`, `ASO tooling: Applyra Unlimited (ongoing)`, `Growth Backlink Outreach agent`, `Growth Media Buyer agent`?**
  _High betweenness centrality (0.533) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `App Store readiness checklist` (e.g. with `app-store-review (App Review Companion)` and `asc-submission-health checklist`) actually correct?**
  _`App Store readiness checklist` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `/pipeline command`, `Customer Panel (synthetic customer tester) (agent file)`, `GROWTH Pinterest SEO agent (agent file)` to the rest of the system?**
  _61 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ISSUE11 repo rules (CLAUDE.md)` be split into smaller, more focused modules?**
  _Cohesion score 0.05961538461538462 - nodes in this community are weakly interconnected._
- **Why does `Installed Skills Security Log` connect `Installed Skills Security Log` to `ISSUE11 Overrides Block`, `Dev Lead agent`, `Customer Panel agent`, `OPS operating rules: Megan Today stays l`, `Apify account/connector`, `security-watchdog plugin`, `Anthropic Chief of Staff cookbook`, `Pinterest skills (4)`?**
  _High betweenness centrality (0.393) - this node is a cross-community bridge._
- **Should `Installed Skills Security Log` be split into smaller, more focused modules?**
  _Cohesion score 0.06628787878787878 - nodes in this community are weakly interconnected._
- **Why does `ISSUE11 repo rules (CLAUDE.md)` connect `ISSUE11 repo rules (CLAUDE.md)` to `Spec: Core loop 1`, `Pipeline lessons learned (lessons.md)`?**
  _High betweenness centrality (0.284) - this node is a cross-community bridge._