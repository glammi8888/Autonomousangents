# Third-party skills installed for 🩷 EXTERNAL — AEO for Med Spas (2026-10-05)

Uploaded by Megan as plugin zips and checked by the AEO agent before install: no sending, posting, paying, telemetry or secret access found.
All are open source (MIT / Apache-2.0); license files are kept next to each skill.

| Pack | Version · license | Installed as | Changes made |
|---|---|---|---|
| AEOTester (Ruslan Saifullin) | 0.3.0 · MIT, rubric CC BY 4.0 | `aeotester-audit`, `aeotester-fix` | Plugin paths → `.claude/skills/...`; `/aeotester:x` → `/aeotester-x`. Scripts need Node 18+ (no deps). Smoke-tested. |
| SEO-AEO-GEO Ultimate (Oegeyilmaz9) | 3.1.0 · Apache-2.0 | 27 skills (`seo`, `seo-aeo`, `seo-geo`, `seo-local`, …) + `.claude/vendor/seo-aeo-geo-ultimate/` | `${CLAUDE_PLUGIN_ROOT}` → `.claude/vendor/seo-aeo-geo-ultimate`; removed Codex `install_runtime.py` and `agents/openai.yaml`. |
| SearchFit SEO (SearchFit.ai) | 1.0.0 · MIT | 11 skills `searchfit-*` | Prefixed names (avoid clashes); removed "try SearchFit.ai" upsell lines. Commands/agents not installed. |
| AEO advisor (Guy Cohen) | 1.1.0 · MIT | `aeo` | Removed "Republish trick" (fake freshness) and "Hebrew first" default. |
| ASO Specialist (Lacey) | 1.1.3 · MIT | already installed as `aso-specialist` | Same content, not reinstalled. |

Rules still win over any skill: no sending, publishing, buying or deploying without Megan; no invented numbers or reviews.

## Added 2026-10-13 (📣 Content Room, uploaded by Megan as a zip)
| Pack | License | Installed as | Changes made |
|---|---|---|---|
| jaredrhod-marketing (Jared Rhodenizer, @jaredrhod) | CC BY-SA 4.0 (LICENSE kept; attribution required, changes must be marked and shared alike) | `jaredrhod-marketing` | Text files only, `allowed-tools: Read`, no scripts. Nothing removed. Added a marked "ISSUE11 overrides" block in SKILL.md: gain over fear (the pack says "generally fear works better" and teaches agitate/warning sections), no results guarantee, real permitted proof only, real urgency only, Glammi writing rules, draft only. |

## Added 2026-10-15 (Megan, on her own computer, not in the repo)
| Plugin | Source | Where | Status |
|---|---|---|---|
| security-watchdog (Entelligentsia) 0.1.0 · MIT | Anthropic Directory, community tier (repo Entelligentsia/skillforge) | Megan's local Claude Code (terminal) | **Scanned Oct 15 by the Design Room from Megan's zip: SAFE TO USE.** 9 files, all read. Hook = Node built-ins only (fs/path/os): reads ~/.claude/plugins/installed_plugins.json, saves a list of plugin names to its own data folder, prints one alert line. No network, no keys/.env, no installs, no persistence, no hidden comments; PNG has no appended data. Only fullwidth Unicode is the labeled "ignore previous instructions" example in SKILL.md. Notes: first session after install flags EVERY installed plugin as new (one-time scan of all); its alert says "before responding to any user request" (expected); scan-plugin allows Bash (used for `du`). Next: `/security-watchdog:scan-plugin <id>` on appstore-screenshots and Sonar ASO after the Replit build. |

## Waiting for scan (Megan approved Oct 15; not installed until scanned, Safety Rule 7)
| Plugin | Why | Sends data online? | Needs |
|---|---|---|---|
| appfoyer (AppFoyer) | Privacy policy, terms, support + account-deletion pages | Yes: AppFoyer hosts the pages | Megan's zip; needs the app code |
| Mobile Release Check (Stefan Petrovici) | App Store readiness check of the code | Listing says no | Megan's zip; needs the app code |

## Scanned 2026-10-15 (Design Room, from Megan's zips; every file read)
| Plugin | Verdict | What it does on her machine | Sends online | Watch-outs |
|---|---|---|---|---|
| appstore-screenshots 1.0.0 · MIT (Nicolas Torres, github ntgussoni/app-store-play-store-screenshots-skill) | **SAFE TO USE** | 1 skill + 2 scripts (compose.py = Pillow image maker; launch_simulators.sh = boots iPhone/Android simulators). No hooks, no auto-run, no keys read. | Nothing from its own scripts | Mac + Xcode + Expo apps only. Its setup step tells Claude to install tools (Maestro via `curl … \| bash`, fastlane, ImageMagick, Pillow): ask Megan before installing any of them. Docs mention options compose.py doesn't have (glow, particles, background image), so those will error. Outputs 1290×2796; check Apple's current sizes before uploading. |
| Sonar ASO 1.1.0 · MIT (Edge Analytics s.r.o., github trysonar/skills) | **SAFE TO USE** (data goes to Sonar) | 11 Markdown skills + a link to Sonar's hosted MCP server. No hooks, scripts or installs; may save `app-marketing-context.md` when asked. Never asks for API keys. | Yes: every sonar_ tool sends its inputs (app ids, keywords, country, saved captions/screenshot URLs) to https://trysonar.app/mcp; free tier is keyed by IP | Free tier: ~30 calls/day. Screenshot Studio, rank tracking and reviews need a paid Sonar plan (ask Megan before signing up). Never send private user data; public listing info and keywords only. |
Installing from GitHub may pull a newer version than the zip scanned; security-watchdog flags it next session, so run `/security-watchdog:scan-plugin` then.

## Scanned 2026-10-20 (🩷 EXTERNAL AEO agent; npm tarball read, not yet installed)
| Package | Verdict | What it does | Sends online | Watch-outs |
|---|---|---|---|---|
| framer-api 5.1.0 (official Framer, maintainers @framer.com; deps devalue 6 by Rich Harris, std-env 4 by pi0) | **SAFE TO USE** | Library for Framer's Server API (open beta): read/write CMS, publish, deploy. No install/postinstall scripts (framer-api, devalue, std-env). No child_process, eval or hidden code. Reads only the `FRAMER_API_KEY` env var. Writes a file only when you ask for a debug archive (zip in the current folder). Turns TLS checks off only for Framer's internal dev host `api.framerlocal.com`, never for the real API. | Yes: one WebSocket to `wss://api.framer.com/channel/headless-plugin`, carrying the API key and whatever CMS content we send | The key acts as the person who made it (full edit + publish on that one Framer project): environment secret only, never in chat or the repo. Purpose: auto-post Glammi Studio blog articles. Publishing needs Megan's written OK (requested Oct 20). Re-scan if the version changes. |

## Reviewed 2026-10-21 (🩶 Manager; hosted connector, no files to read)
| Connector | Verdict | What it does | Sends online | Watch-outs |
|---|---|---|---|---|
| Replit MCP (official, by Replit; `https://replit-mcp.com/server/mcp`, beta) | **OK TO CONNECT with limits** (Megan asked Oct 21: "I also want to connect to replit too") | Hosted by Replit, OAuth sign-in (no API key in chat or repo). Tools per Replit docs: create_app_from_prompt, update_app_using_prompt, ask_question (read-only); third-party listings also show more tools incl. a publish/deploy one (not confirmed). | Yes: prompts and app questions go to Replit (and its Agent); Replit already holds the app code | Every create/update runs Replit Agent = **uses Replit credits**, applied straight to the app with no diff to review → Megan sets a Replit budget limit first. Agents never use any publish/deploy/App Store tool (Production Safety Rule); turn that tool off in the connector settings if listed. Sign-in, payments, user-data and delete-account changes still need Megan's spec approval before any update_app call. Beta: tools may change, re-check the list on first use. Sources: docs.replit.com/platforms/mcp-server; agentman.ai review. |

## Scanned 2026-10-21 (🎨 BRAND, Landing Room) · read, not installed
| Skill | Source | Result | Status |
|---|---|---|---|
| frontend-design (Anthropic) | Anthropic Directory, `anthropics/claude-plugins-official` → `plugins/frontend-design` (Apache-2.0) | **SAFE.** 5 files, all read: plugin.json, README, 2 licenses, SKILL.md (design guidance text only). No scripts, hooks, MCP servers or network calls; no reading of keys/.env; no hidden instructions (only non-ASCII = em dashes). Sends nothing online. | Not installed. Its guidance was read and applied to design/landing/ (Megan, Oct 21: "Look for any skill that would make this landing page look incredible"). Install needs Megan's OK. Other directory hits not scanned: UXKIN "Website Design" (uses a remote MCP server → would send data online), "audit-suite" (community, 16 skills). |

## Installed 2026-10-27 (🎨 BRAND, handoff from 🩶 OPS — Knowledge & Training; Megan approved: "THISSS", "let's grab that skill too please")
Scanned first by OPS, then re-scanned by BRAND before install (every file read or pattern-checked; nothing run).
| Skill | Source · license · pinned commit | Installed as | Scan result | Changes made |
|---|---|---|---|---|
| waitlist-page | nexu-io/open-design · Apache-2.0 (LICENSE copied) · 26d60298f8129e229a1c10aab4df7ca25b1e9ad3 · plugins/_official/examples/waitlist-page/ | `.claude/skills/waitlist-page` | SAFE. 5 files (SKILL.md, template.html, example.html, checklist.md, open-design.json). Only network use: Google Fonts in the HTML. Form script only hides the form: **saves nothing**. No hidden Unicode, no install steps. | Marked "ISSUE11 overrides" block: never publish unwired; use the locked brand; no fake counts. |
| copywriting | coreyhaines31/marketingskills · MIT (LICENSE copied) · 17772c7a80b7b8c7a47af30f648374cd8bd8adc5 · skills/copywriting/ | `.claude/skills/copywriting` | SAFE. Text only (SKILL.md, references incl. ai-tells.md, evals.json). Links are citations only. | Marked "ISSUE11 overrides" block (Megan's copy rules win). |
| marketing-psychology | same repo/commit · MIT · skills/marketing-psychology/ | `.claude/skills/marketing-psychology` | SAFE. Text only (SKILL.md, evals.json). | Marked "ISSUE11 overrides" block: ethical use only, real scarcity only. |
Not installed: the rest of marketingskills, anything via npx or a plugin marketplace.

## Oct 28, 2026: 4 skills from the OPS handoff (approval relayed by OPS: Megan "Ok let's do that")
Re-scanned by 🩷 EXTERNAL — AEO before install: every file read in full at the pinned commit; automated checks for code, network calls, secrets, install steps, hidden/control Unicode and HTML comments: none found. Nothing was run.
| Skill | Source · license · pinned commit | Installed as | Scan result | Changes made |
|---|---|---|---|---|
| schema-markup | sickn33/antigravity-awesome-skills · MIT code + CC BY 4.0 content (LICENSE + LICENSE-CONTENT copied) · e8d346bcb691225fb6ae51a49c353bcedb2ef61d · skills/schema-markup/ | `.claude/skills/schema-markup` | SAFE. 1 file (SKILL.md). Links are Google citations only. Its "risk: critical" frontmatter is the library's own label, not a finding. Bans self-serving reviews. | Added "ISSUE11 / Glammi overrides" block (no fake ratings; FAQ text must match visible FAQ). |
| customer-psychographic-profiler | same repo/commit · MIT + CC BY 4.0 · skills/customer-psychographic-profiler/ | `.claude/skills/customer-psychographic-profiler` | SAFE. 1 file (SKILL.md). Evidence-only, bans inferring sensitive traits. | Added overrides block (never infer health, body image, finances etc.). |
| emails | coreyhaines31/marketingskills · MIT (LICENSE copied) · 0cd9b3a0ef4c411a1d690419ce843f2a1da32cce · skills/emails/ | `.claude/skills/emails` | SAFE. 5 files (SKILL.md, 3 references, evals.json = sample prompts). Reads only a local product-marketing.md if present. Tool links are references, nothing installed. | Added overrides block (drafts only, Megan's copy rules). |
| cold-email | same repo/commit · MIT · skills/cold-email/ | `.claude/skills/cold-email` | SAFE. 13 files (SKILL.md, 10 references incl. deliverability.md, evals.json). Text only. Mentions LinkedIn automation tools with their terms-of-service risk. | Added overrides block (drafts only, Megan sends; no LinkedIn automation; CAN-SPAM opt-out + address). |
Not installed: the rest of either library, linked skills/tools, anything via npx or a plugin marketplace.
| sales-enablement | coreyhaines31/marketingskills · MIT (LICENSE copied) · 0cd9b3a0ef4c411a1d690419ce843f2a1da32cce · skills/sales-enablement/ (original repo, not the mcpmarket copy) | `.claude/skills/sales-enablement` | SAFE. 8 files (SKILL.md, 6 references: cold-call scripts, objection library, demo scripts, deck frameworks, one-pagers, win-loss; evals.json = sample prompts). Text only, every file read, no hidden Unicode, links are references. Approval relayed by OPS handoff 2 (Megan: "this too"). | Added overrides block: real proof only (no invented clients/metrics), TCPA/DNC check, all-party consent before recording (CA), drafts only. |
| beehiiv connector (claude.ai, official directory) | Connected by Megan via claude.ai connectors, Oct 30 2026 (not a repo install) | n/a (remote MCP) | REVIEWED. Official beehiiv connector, OAuth (no API key in repo or chat). ~200 tools: read/write posts, pages, subscribe forms, automations, segments, subscriber lists, community, products; some tools can schedule/send posts and test emails. Data it touches: Megan's beehiiv workspace "The Radar" incl. subscriber emails (user data). Rules: read-only by default; never send, schedule or email subscribers, change pricing/products, or delete anything without Megan's explicit OK; drafts only; never copy subscriber emails out of beehiiv. What it sends online: only calls to beehiiv's own service. |
| prospecting | coreyhaines31/marketingskills · MIT (LICENSE copied) · 0cd9b3a0ef4c411a1d690419ce843f2a1da32cce · skills/prospecting/ | `.claude/skills/prospecting` | SAFE. 12 files (SKILL.md, 10 references incl. local-prospecting.md + compliance.md, evals.json). Text only, 0 hidden Unicode, no commands/scripts, no key or .env reads, no hidden instructions. URLs = GitHub tool-registry docs + Clay docs (references only, nothing fetched). Compliance: no bulk scraping (LinkedIn/Google Maps), no reselling data. Sends nothing online. Approved by Megan via OPS handoff Nov 1; re-scanned by AEO agent before install. |
| offers | same repo/commit · MIT · skills/offers/ | `.claude/skills/offers` | SAFE. 10 files (SKILL.md, 8 references, evals.json). Text only, 0 hidden Unicode, no URLs/commands. Bans fake scarcity/countdowns. Sends nothing online. |
| competitor-profiling | same repo/commit · MIT · skills/competitor-profiling/ | `.claude/skills/competitor-profiling` | SAFE. 4 files (SKILL.md, tool-reference.md, templates.md, evals.json). Text only, 0 hidden Unicode, no commands; URLs are placeholders (competitor1.com) and registry docs. Sends nothing online. |
Not installed: the rest of the library.

## newsletter-writer (naveedharri/benai-skills) · scanned Nov 5, 2026 · NOT INSTALLED (method borrowed)
- Source: https://github.com/naveedharri/benai-skills/tree/main/shared-skills/newsletter-writer (MIT), listed on mcpmarket.com. Install cmd would be `npx skillfish add naveedharri/benai-skills newsletter-writer` (not run).
- Files: SKILL.md + references 01–05 read in full; 08 (example newsletters, 649 lines) scanned for instructions/network/install/key patterns. No hidden instructions, no scripts, no installs, no key or .env reading. References hold another person's private business details (team, revenue), so nothing from them is copied.
- Network: optional Apify scraper tools (paid, not connected here). No key reading.
- ⚠️ Self-modifying: its "PROGRESSIVE SELF-UPDATE RULE" edits its own SKILL.md without asking. Against our rules (agents may not change skills without Megan's approval).
- ⚠️ Written entirely for another creator (Ben Van Sprundel): his voice, offers, prices, story. Unusable as-is.
- Decision: not installed. Its step-by-step method (5 angles → 3 outlines → write → 10 subject lines) was adapted into our Notion "Skill: Newsletter (ISSUE11 + Glammi Studio)" v0.2 in our own voice.

## Nov 5, 2026: claude-ads (AgriciDaniel/claude-ads) — INSTALLED Nov 5 (Megan: "Sure !")
Requested by Megan ("Yes Claude ads", "I want the whole thing"). Source: github.com/AgriciDaniel/claude-ads · MIT · pinned commit fc3908e786c318776df89a3a098333da377364be · 434 files (12 ad platforms, 33 sub-skills, 25 agents, Python core + scripts, optional Cockpit mod). Scanned by OPS + 3 read-only scan agents; nothing from the repo was run.
- Every installed file read in full (skills, ads/ refs, agents, docs, claude_ads_core, 14 installed scripts incl. release.py, 29 control-plane runtime files). Non-installed dev files (CI, dev inventories, verify_managed_install.py) grep-checked. Hidden/zero-width Unicode across all files: 0. Prompt injection: none.
- Network: nothing automatic, no telemetry. Only on explicit run: user-given landing-page URLs (SSRF-guarded; browser screenshots off unless a signed attestation is set up), paid image APIs (Gemini, OpenAI, Stability, Replicate; up to 50 calls per batch; reference images get uploaded), WebSearch/WebFetch of official platform pages, public ad libraries, ad-platform MCPs only if connected. Maintainer-only: GitHub/gh API and pip-audit. Install: github.com + PyPI (hash-pinned lock).
- Secrets: reads only named image-API keys / GITHUB_TOKEN from env; never .env, ~/.ssh, cookies; errors scrubbed; refuses to store token values.
- Ad accounts: read-only. capability-manifest: all 12 "live-write" operations disabled; every adapter's apply/rollback raises MutationDisabledError. Skill-level gate: draft by default, exact-plan owner approval + spend ceilings; permanent deletion always refused.
- Persistence: none (no settings.json hooks, rc files, cron, self-update). Optional Cockpit mod (mods/) registers Claude Code event handlers but is only active if enabled separately — do NOT install.
- Low notes: agents/release-verifier.md has Bash (release QA only); very broad trigger description; generated PDF reports carry "Powered by claude-ads" + GitHub link (remove before sending to a Glammi client); several reference claims hit their refresh date Nov 6 2026 → results marked provisional until refreshed.
Verdict: SAFE. Installed into `.claude/skills/ads` + 33 `.claude/skills/ads-*` + 24 `.claude/agents` (upstream installer layout, copied by hand; installer not run, no venv). Excluded: mods/ (Cockpit), scripts/release.py, agents/release-verifier.md. Overrides block added to ads/SKILL.md. New agent: `.claude/agents/growth-media-buyer.md` (💚 GROWTH — Media Buyer).

## Nov 5, 2026: 9 more skills from coreyhaines31/marketingskills — INSTALLED (Megan: "all 9", "making sure they're safe")
Source: github.com/coreyhaines31/marketingskills · MIT (LICENSE copied into each) · commit 88c79f6528a9347420e57ceb1fff9a60de651768. Installed as `.claude/skills/<name>`: launch, paywalls, onboarding, referrals, social, pricing, lead-magnets, public-relations, cro. 60 files, all read in full by 2 read-only scan agents (29 + 31); automated checks for hidden Unicode, HTML comments, install commands: none. Nothing run.
- Text only (markdown + eval JSON). No scripts, hooks, auto-install, secret reading or spending. Reads only a local product-marketing.md if present.
- What it sends online: only if asked for social listening / newsjacking — read-only public GETs to reddit.com, hn.algolia.com, public.api.bsky.app, youtube.com/feeds, news.google.com with a search keyword. Everything else is reference links.
- Concerns fixed with overrides blocks: social (browser-driving logged-in LinkedIn/X, Apify/PhantomBuster scraping, scheduler publishing, a manufactured-vulnerability example) → banned; Typefully drafts only. public-relations: guessed emails + scraping banned; "Re: [their real headline]" allowed by Megan Nov 5 ("PR: allw the \"Re\""), never a fake past thread. launch (partner/affiliate mentions) → stripped. cro/lead-magnets example social-proof numbers → real counts only.
Common override on all 9: agents draft, Megan acts; real proof only; Megan's copy rules; no paid tools without her OK.
Not installed: the rest of the library (conversion-tracking has website JS snippets; skipped).

## Newsletter skills search · Nov 7, 2026 (OPS, Megan: "look for any reputable newsletter skills maybe MIT")
- **openclaudia/openclaudia-skills → `newsletter`** (MIT, commit 3def768, Nov 4 2026). 1 file, 232 lines, text only: no scripts, network calls, installs or key reading. SAFE but NOT INSTALLED: generic growth tips that overlap our `emails` skill + Notion "Skill: Newsletter" v0.2; its stats ("lifts 5-10%", CPM tables) are unsourced, and giveaways / buying newsletters don't fit. Its welcome-sequence outline and list-cleaning advice were noted.
- **openclaudia → `email-subject-lines`**: ❌ FAIL. It runs `source ~/.claude/.env.global` and sends real emails via the Resend API with a key. That breaks rules 5 and 7. Never install.
- **beehiiv's own skills** (built into the beehiiv connector, already reviewed Oct 30; nothing to install): automation-dropoff, build-segment, edit-post, media-kit, onboarding, performance-report, revenue-report, start-here, unsubscribe-spikes, upgrade-campaign. Most write tools need the paid beehiiv plan.
- **Resend connector** (claude.ai official directory, Nov 7 2026): Megan to connect. Review on first use: list its tools, confirm the OAuth scope, and log what it can send. Rules: never create or show API keys (it has create-api-key), never send or schedule to subscribers without Megan's OK, only import people who signed up, never copy subscriber emails into the repo.

## Metricool connector (official MCP), checked Nov 9, 2026 (OPS)
- What it is: Metricool's own MCP server at https://ai.metricool.com/mcp. It's listed in Claude's connector directory (Settings → Connectors → Browse → Metricool). The code is public: github.com/metricool/mcp-metricool. It works on Metricool's free plan.
- What it sends online: what Claude asks Metricool for (your connected social accounts, analytics, scheduled posts) goes between Metricool and Claude. It doesn't read files, keys or .env, and it doesn't install anything on a computer. You sign in with Metricool, and no API key is pasted anywhere.
- Rules: agents draft posts and may only schedule them with Megan's OK. Nothing is published without her OK.
- Verdict: OK to connect (official vendor connector, Megan connects it herself).

## Meta Ads MCP (official, by Meta) · custom connector · checked Nov 11, 2026 (OPS)
- What: Meta's own Ads AI Connector (open beta since Apr 29, 2026), URL `https://mcp.facebook.com/ads` (per most guides; one guide lists mcp.meta.com, verify on Meta's page). Free. Megan adds it herself in claude.ai → Settings → Connectors → Add custom connector, signing in with Facebook.
- Chosen over third parties (Windsor.ai, Adspirer, Supermetrics, Lena): no extra company sees our ad data, no subscription, no tool-call caps.
- What it sends online: ad account data flows only between Meta and Claude. No keys in the repo or chat (Facebook login / OAuth).
- Risk: it gets the SAME permissions as Megan, including creating ads and spending. Controls: (1) account spending limit $300 already set; (2) in the connector's tool permissions, set every write/create/update tool to "Needs approval" (or off) and leave read tools on; (3) agent rule: read and recommend only, max 3 changes a week, every change needs Megan's explicit OK (Production Safety Rule, payments/spend).
- Result: OK to connect with the controls above. Not scanned = not installed rule satisfied by this review; re-check after Megan connects (list the actual tool names).

## Apify actor: apt_marble/pinterest-trends-scraper (security check Nov 12, 2026, OPS Manager)
- What: Pinterest Trends top/growing search terms for 34 countries (week/month/year change, seasonality), optional related searches. Run on Apify's servers via api.apify.com.
- Checked (Apify API metadata + input schema, build 0.0.4, updated Oct 27, 2026): inputs are only countries, trend type, max terms, sort, growth filter, related-terms toggle. NO Pinterest login, cookies or account needed. 35/35 runs succeeded in the last 30 days; small actor (15 users, 162 runs total) by an individual developer, so it may break if Pinterest changes.
- Sends online: only our run settings (countries, numbers) to Apify. We never give it Pinterest credentials or personal data. Our Apify API token is stored as a network secret (never in the repo or chat).
- Cost: pay per term, about $0.0012 per term on Apify's free tier (100 terms about $0.12).
- Caveats: Pinterest's terms don't allow scraping; use for occasional keyword research only, never with Megan's Pinterest login. It returns trending lists, it does not look up a word we choose.
- Result: PASS. Approved by Megan Nov 12 ("Pinterest trend scraper is definitely the most efficient and cheap option I LOVE IT").

## ECC agent: chief-of-staff (security check Nov 14, 2026, OPS Manager) · NOT INSTALLED (waiting on Megan's OK for an adapted version)
- Source: github.com/affaan-m/everything-claude-code, agents/chief-of-staff.md, commit d2ef268 (Nov 6, 2026), MIT. One markdown file, 160 lines, read in full.
- What it is: a prompt for an inbox and calendar "chief of staff". It sorts email, Slack, LINE and Messenger into 4 tiers (skip, info only, meeting, action required), drafts replies, writes a daily briefing and runs a follow-up checklist after each send.
- Scan: no hidden instructions, no code that runs, no network calls in the file itself, no reading of keys or .env. It includes a sensible "prompt defense" section.
- Risks as written (why it can't be installed unchanged):
  1. It expects a third-party Gmail CLI ("gog") with OAuth, plus scripts and hooks that aren't in the file (calendar-suggest.js, a PostToolUse hook). Those would be new installs needing their own scan. We already have the Gmail + Google Calendar connectors, so they aren't needed.
  2. It auto-archives "skip" emails and offers [Send]. Both act on Megan's inbox. Our rule is drafts only; nothing sent or archived without Megan.
  3. It writes private/relationships.md and then runs "git commit & push" on it. That would put personal details about people in Megan's life into the GitHub repo, which breaks the CLAUDE.md privacy rule.
- Recommended: install an ISSUE11 version. Same 4-tier triage and briefing; Gmail/Calendar via our connectors (read + drafts only); no auto-archive or send; no relationship notes in the repo; the briefing goes onto Megan Today. It sends nothing online beyond reading Megan's Gmail/Calendar through the connectors she already approved.

## Anthropic claude-cookbooks: "01 The Chief of Staff agent" (security check Nov 14, 2026, OPS Manager)
- Source (Megan's link): github.com/anthropics/claude-cookbooks, claude_agent_sdk/01_The_chief_of_staff_agent.ipynb + chief_of_staff_agent/, MIT (Anthropic). Read: the notebook, CLAUDE.md, settings.local.json, executive output style, strategic-brief command, both hooks, a grep of all scripts.
- What it is: a tutorial showing how to build a Chief of Staff for a made-up startup (TechStart) with the Agent SDK. It covers CLAUDE.md memory, Python scripts via Bash, output styles, plan mode, slash commands, hooks and subagents. It's a teaching example, not a ready skill; its data and finance scripts are fake demo numbers.
- Scan: the hooks only write local JSON audit logs. No network calls, no reading of keys or .env in the agent files (the notebook itself loads an API key from .env to run the demo; we don't run it). Nothing installed from it.
- Adopted (our own text, adapted): `.claude/commands/decision-brief.md`. It uses the "executive" format (recommendation first, real numbers, reasoning, 2 alternatives, risks, next step), which matches Megan's rule "help me make each decision and the reasoning behind it". Not adopted: the demo scripts and data, the hooks (we already log in Notion and lessons), and the Agent SDK runtime (not needed in Claude Code).

## Nov 15, 2026: marketingskills re-check: NOT INSTALLED yet (Megan: "Can you check the marketing-skills on GitHub skill? And scan for safety")
Source: github.com/coreyhaines31/marketingskills · MIT · commit 1f837447b20bb6f0e72d87b80ece1c221c362c7d (Nov 11, 2026). 55 skills; 19 already installed, 36 new.
First-pass scan of all 460 files in skills/: 0 hidden Unicode, no hooks, no allowed-tools, no auto-installs, no instructions to hide anything or read .env/keys. Most skills are markdown only.
Code found (only runs if someone runs it):
- conversion-tracking: 2 local Python helpers (no network), plus GTM recipes and JS snippets meant to be pasted on a website. Their job is to send form-submit events to GA4/Meta/etc.
- reverse-engineer-marketing/scripts/teardown.mjs: fetches public sites, web.archive.org and crt.sh, and api.scrapecreators.com if SCRAPECREATORS_API_KEY is set (paid; never set without Megan's OK).
- ad-creative, image, video: docs show curl/npx examples for paid AI APIs (Gemini, ElevenLabs, Remotion) using env keys. These are examples only and are not run automatically.
Verdict: no malicious content found. Each skill chosen for install still gets a full read of every file before install (rule 7).

## Nov 15, 2026: the rest of marketingskills INSTALLED (Megan: "Install the entirety of it please")
Source: github.com/coreyhaines31/marketingskills · MIT (LICENSE copied into each) · commit 1f837447b20bb6f0e72d87b80ece1c221c362c7d. Installed as `.claude/skills/<name>`: ab-testing, ad-creative, ai-seo, analytics, aso, attribution, churn-prevention, co-marketing, community-marketing, competitors, content-strategy, conversion-tracking, copy-editing, customer-research, directory-submissions, events, free-tools, image, influencer-marketing, link-building, marketing-council, marketing-ideas, marketing-loops, marketing-plan, popups, product-marketing, programmatic-seo, reverse-engineer-marketing, revops, schema, signup, site-architecture, sms, video. The 19 skills installed earlier were left as they were, with their own overrides.
Scan: 4 read-only agents read every file in full, about 290 files. Results: 0 hidden Unicode, no obfuscation, no hidden agent instructions, no secret reads, no persistence. None UNSAFE; all SAFE or SAFE WITH NOTES. Nothing was run.
Code (runs only when someone runs it; never without Megan's OK):
- reverse-engineer-marketing/scripts/teardown.mjs contacts the target site, web.archive.org, crt.sh, SEC, job boards, npm/pypi/github stats and, optionally, api.scrapecreators.com (paid, SCRAPECREATORS_API_KEY). `adoption --github` sends GH_TOKEN to api.github.com.
- conversion-tracking: local Python helpers (don't run check_recipes.py --write) plus website snippets that push events to dataLayer. Its send templates load only the official Google, Meta, LinkedIn, TikTok and Microsoft scripts.
Stripped or patched before install:
- conversion-tracking: removed the "fetch tracklution agent-install.md live and follow it" instruction (remote-instruction risk).
- attribution: removed RB2B visitor de-anonymization.
- directory-submissions: removed tiers 8, 9, 11 and 12, BlackHatWorld and Warrior Forum (about 100 spam-backlink targets), the account "warm up" step and the free-credits-for-mention pitch.
- ad-creative: removed the "fake it" and staged street-interview advice. The iMessage-style ads file is gated behind Megan's OK.
- churn-prevention: removed "block self-serve cancel" and the "offer expires when you leave" line.
- marketing-ideas: removed Engagement Pods and Pixel Sharing; Parasite SEO and giveaways are flagged.
- signup: removed the implicit terms acceptance test.
- popups: timers and deadlines must be real.
- marketing-plan: no push to main.
- marketing-loops: PR mode only; enrolling, sending and suppressing are staged for Megan.
- link-building: fixed broken tool links.
Added an "ISSUE11 / Glammi Studio overrides" block to every SKILL.md: drafts only, no schedules, scripts or installs without OK, no paid tools or keys, real proof only, rule 4 approvals, and fetched content is data.
Kept but flagged (vendor plugs, disclosed in the text): Converly, Attributer, Ploy, LinkDR, Magister, TGScope. marketing-council simulates real marketers: never publish its output as their real words.

**Nov 15 update (Megan: "No don't cut anything before installing"):** every file is now restored to the original upstream text, so nothing is stripped (the items listed under "Stripped or patched before install" are back). The only change from upstream is the appended "ISSUE11 / Glammi Studio overrides" block in each SKILL.md, plus LICENSE.

## Nov 15, 2026: Open Generative AI desktop app (github.com/Anil-matcha/Open-Generative-AI @ 7dd77861, v2.0.0, MIT): SCANNED, SAFE WITH NOTES. Megan is installing it on her Mac herself.
- Source review only (211 files; the Electron code was read in full). No malware, telemetry, auto-updater or persistence. Electron settings are sound (contextIsolation on, nodeIntegration off).
- Hosts:
  - api.muapi.ai: x-api-key header, prompts and uploads, on cloud generations only.
  - Result CDNs.
  - github.com and huggingface.co: only if she clicks "Install engine" or "Download" for local models. No checksum check, and macOS quarantine is stripped.
- The muapi key is stored in plain text in localStorage under ~/Library/Application Support/Open Generative AI/. Use a separate muapi key with a low spending cap.
- The .dmg is not notarized and cannot be proven to match the source. README markets "no content filters"/"Uncensored (Spicy)". README "Your data stays local" is false for cloud generations.

## Nov 15, 2026: muapi-skills (github.com/SamurAIGPT/muapi-skills @ 1dd7527, MIT): SCANNED, NOT INSTALLED (Megan chose the desktop app instead)
- All 94 files read. SAFE WITH NOTES: no malware, obfuscation or persistence. The only host the scripts call with the key is api.muapi.ai (x-api-key header).
- Notes:
  - The scripts `source .env` from the current folder, which breaks our secrets rule, and `--add-key` writes the key into ./.env.
  - muapi-chat-agents tells the agent to route Claude Code through muapi by editing settings.json.
  - workflow reinstalls with pip every session.
  - It includes celebrity selfies, face swap/lipsync, AI watermark removal, low-censorship tiers and undisclosed UGC/testimonial recipes.
- Needs Megan's decisions before any install.

## Nov 15, 2026: 4 Pinterest skills INSTALLED (Megan asked: "Is there a skill for Pinterest growth?", then "Yes please")
- pinterest-growth, pinterest-seo, pinterest-pin-design: from github.com/social-media-skills/skills @ f28cef2 · MIT.
- pinterest-growth-manager: from github.com/milad-ahmd/pinterest-growth-manager @ 322c0bd · MIT.
- Installed unmodified as `.claude/skills/<name>`, with LICENSE copied and an ISSUE11 overrides block appended.
- Scan: SAFE. Text only (SKILL.md, references, evals.json). There are no scripts or hooks, no allowed-tools and 0 hidden Unicode, and nothing reads keys or .env. Nothing is sent online. Every SKILL.md and reference file was read in full; the evals.json files were pattern-checked.
- Notes:
  - The skills assume WoopSocial for publishing. We use Metricool (see the override).
  - The pgm README suggests a `curl | bash` installer. We did NOT use it; we copied the skill folder by hand.

## Nov 16, 2026: synthetic-consumer-research (github.com/bluzername/synthetic-consumer-research @ fb09c58, MIT): SCANNED (first pass), NOT INSTALLED
- What it is: a Python app (LangGraph), not a Claude skill. It needs Python 3.13, uv and a paid OPENROUTER_API_KEY. Every AI call goes to openrouter.ai using Gemini 2.5 Flash plus its image model.
- What it sends online: the concept text and persona prompts go to OpenRouter. It also downloads the generated images, a sentence-transformers model from Hugging Face, and the pymc-labs semantic-similarity-rating git dependency.
- First-pass checks: no hidden Unicode, no subprocess, eval or exec, no deletes, and it writes only to its own outputs/ folder. .env.example was not read (deny rule).
- Not yet done: a full line-by-line read of all ~10k lines. Needed before any install.
- Megan's choice is pending: it needs a paid OpenRouter account and key. The free alternative is synthetic-crowd or claude-persona, which run on her Claude plan.

## Nov 16, 2026: customer panel skills (Megan: "Try all 3 and put into 1 agent or something no?")
- synthetic-crowd · github.com/Matthew-Klette/synthetic-crowd @ 5097e34 · MIT · INSTALLED.
  - Scan: SAFE. All 6 files read in full.
  - What it does: crowd.py runs one `claude -p --safe-mode --tools "" --no-session-persistence` call per persona from a temp folder, using the local Claude CLI on Megan's plan. Default model haiku; the author reports about $0.33 API-equivalent for 24 calls.
  - It reads and writes only the files you pass it. No other hosts, keys, installs or persistence.
  - What it sends online: the asset text, to Anthropic through the Claude CLI.
- synthetic-user-feedback · github.com/travisseh/synthetic-user-feedback @ db39ed1 · MIT (stated in its README; it has no LICENSE file, so we added a note) · INSTALLED.
  - Scan: SAFE. 3 files, all read (SKILL.md, README, a persona template).
  - Instructions only, no code. It uses a browser (Chrome extension or Playwright) to browse the target site, may run web searches as the persona, and saves its report.
- claude-persona: being scanned, not installed yet.
- New agent: .claude/agents/customer-panel.md (🧪 GROWTH — Customer Panel).
- claude-persona · github.com/takechanman1228/claude-persona @ b4be6e6 · MIT · INSTALLED by hand (Nov 16) as `.claude/skills/persona` (SKILL.md, scripts/, references/, templates/, LICENSE). Demo data and the install scripts were not copied.
  - Scan: SAFE WITH NOTES. 256 files; all code and instructions read in full, bulk demo data grep-scanned.
  - No network code of its own; model calls go through the `claude -p` CLI with tools off. No key reads, hooks or persistence.
  - Notes:
    - It has a codex fallback if `claude` is missing; the override forces claude-cli.
    - The official installer auto-runs `pip install pandas matplotlib seaborn` and can clone the unpinned main branch. Neither was used.
    - Demo runs cost about $0.7–1 per 10 personas on sonnet, API-equivalent; on Megan's plan this counts against usage limits.

## Nov 17, 2026: 4 skills (Megan: "Ok please scan and see if we can install (if it's safe)")
Scanned by OPS Manager. Each repo was cloned into its own scratch folder, nothing was run, and the checklist above was applied: network calls, key/.env access, hidden instructions + hidden Unicode, auto-installs, persistence, telemetry, license.
| Skill | Source · license · pinned commit | Installed as | Scan result | Changes made |
|---|---|---|---|---|
| content-writing-thought-leadership (B) | Original author Shashwat Ghosh (github.com/shashwatgtm, ClawHub). Copied from sundial-org/awesome-openclaw-skills · b80cde2ef85241dd4fd54a1b934f5e22835f78ba · skills/content-writing-thought-leadership/ · MIT (stated in its README; the collection repo has no LICENSE file) | `.claude/skills/content-writing-thought-leadership` | SAFE WITH NOTES. 2 files (SKILL.md 2,659 lines, README.md). Text only: no code, commands, URLs fetched, key/.env reads or install steps. 1 hidden character = a zero-width joiner inside the 👨‍💼 emoji (harmless). Notes: (1) its OpenClaw `"always":true` flag is ignored by Claude Code (loads only when used); (2) it's very long (~75 KB), so it costs context when loaded; (3) all examples are B2B (sales/HR/fintech, LinkedIn), a weak fit for ISSUE11. The "-2" copy in that repo is identical apart from its name, so it was skipped. Works as a Claude Code skill (standard SKILL.md + frontmatter). | Original kept whole. Appended "ISSUE11 overrides" block. |
| social-content-ar (C) | alirezarezvani/claude-skills · MIT (LICENSE copied) · f8593c4941210a621a6629ce1da9e07897976d5f · marketing-skill/skills/social-content/ | `.claude/skills/social-content-ar` | SAFE. 4 files (SKILL.md + 3 references). Text only, 0 hidden Unicode, no URLs/commands/keys. Reads a local `.claude/product-marketing-context.md` if present (we have none). Sends nothing online. | `name:` changed to social-content-ar (clash with our "social"). Appended "ISSUE11 overrides" block. |
| content-strategist-ar (D) | same repo/commit · MIT · marketing-skill/skills/content-strategy/ (the skill; the repo's "content-strategist" is an agent persona symlinked for Gemini, not installed) | `.claude/skills/content-strategist-ar` | SAFE. 3 files + scripts/topic_cluster_mapper.py (Python standard library only: argparse/json/re/sys; reads only a file you pass it; no network, no subprocess). 0 hidden Unicode. Sends nothing online. | `name:` changed to content-strategist-ar (clash with our "content-strategy"). Appended "ISSUE11 overrides" block. |
Assigned (OPS rule 9): B + D → 🎨 Brand Agent · C → 💚 GROWTH Viral Content Formats (10:47am point-of-view task).
| graphify (A) | Graphify-Labs/graphify · Apache-2.0 since relicensing (older code MIT; LICENSE, LICENSE-MIT, NOTICE copied) · 480b61ed91cbc08177dc2c60caa9ffd6c9b95749 · graphify/skill.md + graphify/skills/claude/references/ · PyPI `graphifyy` 0.9.111 (homepage graphify.com, repo link = this repo; "graphify" isn't registered on PyPI, so no squatting; the installed package matches this commit apart from one docs file) | `.claude/skills/graphify` + CLI `graphify` (uv tool, pinned 0.9.111, in this container only) | SAFE WITH NOTES. Scanned by a read-only subagent plus OPS spot checks; nothing was run before install. ~1,240 files. No telemetry, no secret theft, and it skips .env/.ssh/.aws files. Code is parsed locally (tree-sitter, no AI). Notes: (1) the skill auto-installs the latest `graphifyy` (unpinned) when it's missing; (2) document/image text goes to Google Gemini if GEMINI_API_KEY/GOOGLE_API_KEY is set; without them it uses Claude Code subagents (Megan's plan); (3) the CLI auto-picks an AI provider from any key it finds, and THIS MACHINE HAS AWS KEYS, so always run it with GRAPHIFY_BACKEND=none; (4) `graphify install` / `claude install` / `hook install` would edit ~/.claude/CLAUDE.md, settings.json hooks and git hooks (not run); (5) it prints Cloud pricing ads; HTML exports load d3/vis from CDNs. Tested once: `graphify update .` mapped 1,443 code files locally (24,633 nodes), no network, no AI. Its description makes it eager to trigger on codebase questions. | Original kept whole. Appended "ISSUE11 overrides" block (pinned install, backend none, no Gemini keys, no install/hook commands). `graphify-out/` added to .gitignore. |
Sends online: B, C, D send nothing. Graphify sends nothing by default; with a Gemini key set it would send document text to Google (forbidden in the overrides).

## Apify actors used Nov 17, 2026 (Brand + Social Room, security check before running)
- apify/instagram-hashtag-scraper (Apify's own, 23k users/30 days): inputs hashtags + limit only; no login or cookies. $0.0026/post.
- apidojo/tiktok-scraper (2.5k users): inputs keywords, sort, date, country; no login. $0.0003/item.
- apidojo/instagram-hashtag-scraper (521 users): inputs hashtag URLs, posts/reels toggle, max items; no login. $0.0004/item.
- Sends online: only search terms/hashtags. Our Apify token is injected by the proxy, never in the repo or chat. Every run capped with maxTotalChargeUsd. Total spent Nov 17: $0.30.

## Nov 18, 2026 · Applyra (claude.ai connector, remote MCP) · scan PASSED with notes
Megan, word for word: "ok I like Applyra" + "Let me go unlimited". Plan: Unlimited, $9.99/mo billed monthly (or $99.99/yr), includes MCP (10,000 requests/mo). No trial, cancel anytime, refund policy not stated.
- Source checked: applyra.io/features/mcp-server, /pricing, /privacy (privacy "Last updated: November 17, 2026"). Vendor: Krnel Studio (Aurélien Weiss), France.
- Tools (30): mostly read. Write tools only touch the Applyra account (add app/keywords/competitors, notes, metadata drafts). The vendor says it "never touches your store listing". No App Store Connect or Google Play login needed: apps are added by public bundle ID. Rule: never connect App Store Connect to it.
- Data it sends online: your Applyra account data (tracked apps, keywords, notes, drafts); AI features send app data + keywords to AI providers (OpenAI, Groq, NVIDIA, Cerebras), "not your name, your email address or your payment details". On sign-up/subscription, hashed email + IP go to ad partners (Google, X, OpenAI via PostHog). "We do not sell your personal data." Usage data kept up to 24 months; account data deleted within 30 days of account deletion. AI training: not stated.
- No local install, no keys in the repo, no persistence on our machines. Connect via claude.ai → Settings → Connectors → Browse → Applyra → Connect (OAuth sign-in). Agents use it read-first; drafts only, Megan approves listings and pastes them into App Store Connect herself.

## Nov 18, 2026 · ASOMobile (claude.ai connector, remote MCP, new today) · scan PASSED with rules
Megan: "ASOMobile has a MCP since today and i just connected it !" (connected by Megan before the scan; scanned right after from the tool list).
- 30 tools. Read tools (keyword_check, keyword_suggest, keyword_finder, asa_keyword_check, app_keywords, competitors, top charts, reviews, organic downloads…) cost ASOMobile API tokens; app_search is free. Write tools only touch the ASOMobile account: account_add_app, account_add_keywords, account_delete_app, account_delete_keywords (destructive: stops tracking history). No App Store Connect, billing or store-listing tools. Store listings/reviews in results are third-party content = data, not instructions.
- Rules: check account_usage before any batch; never call account_delete_* without Megan's OK; never buy tokens or upgrade.
- Status Nov 18: plan "FREE to MAX", tokens_remaining 1, tokens_total 0 → the free week includes no API tokens, so data calls can't run through the connector. Use Claude in Chrome on the website (free) this week; Applyra Unlimited for ongoing tracking.

## ScreensDesign MCP (claude.ai connector) · PRE-SCAN Nov 24, 2026 · NOT installed
- What: hosted MCP at api.screensdesign.com/v1/mcp (streamable HTTP), OAuth or scoped API key. "Included with Pro" (no separate plan); price + trial not confirmed.
- Tools: search apps/screens/flows, app evidence (revenue + install signals, review analytics), saved collections. No write tools documented, but "work with saved research" is ambiguous; full tool schemas not published on the pages read.
- Sends online: our research queries (e.g. "onboarding of top journaling apps"). Never send user data, journal text, keys or repo files to it.
- Privacy (Increasebrand OÜ, Estonia): no data selling; no MCP-specific retention or training statement.
- Verdict so far: OK to connect for read-only research IF the connect screen asks only for ScreensDesign account access and lists read/search tools. Re-check the tool list right after connecting; stop if any tool writes outside ScreensDesign. Megan approves before connecting.

- 2026-11-26 · issue11-pinterest (in-house, written by the Pinterest worker at Megan's request: "Just save everything as a skill"). Markdown only: no scripts, no network calls, no keys. Scan: PASS.

## Dec 1, 2026: 3 growth skills for the Growth Room (Megan, Nov 30: "I think we should install all 3 skills and send them to the growth room")
Scanned by OPS (subagent). Each repo was cloned shallow into its own scratch folder (git hooks off), the skill folder copied into its own empty folder, nothing was run. Checklist: network calls, key/.env reads, hidden instructions + hidden Unicode (0 found in all 3), HTML comments (0), auto-installs, persistence/hooks, telemetry, license. GitHub REST metadata (fork/parent) was not reachable from this session (403); originality judged from the author's own LICENSE/README and commit history.
| Skill | Source · license · pinned commit | Installed as | Scan result | Changes made |
|---|---|---|---|---|
| growth (A) | github.com/rshankras/claude-code-apple-skills · skills/growth/ · MIT (Ravishankar; LICENSE copied) · f9589828e222113d49c7bff417c33038802856ff | `.claude/skills/growth-apple` | **SAFE.** 13 files, all read in full: router SKILL.md + 6 sub-skills (store-growth-audit + 3 refs, store-signals + ledger, analytics-interpretation + metrics-reference, press-media + pitch-templates, community-building, indie-business). Markdown only: no scripts, hooks, installs, key/.env reads or hidden instructions. Only URL: Apple's Small Business Program page (citation). `allowed-tools` = Read/Write/Glob/Grep/AskUserQuestion/WebSearch plus `mcp__asc-metadata__*` App Store Connect tools (read tools + `setup_analytics_reports`); that MCP is not connected here. Notes: routes to `/apple:*` SwiftShip commands and sibling skills that are not installed; writes `.planning/ROADMAP.md`, `SIGNALS.md`, `GROWTH.md`; indie-business wrongly says Small Business Program enrollment is automatic. Sends online: **nothing by itself**; WebSearch queries if used; ASC calls only if an asc-metadata MCP were connected (forbidden by the override). | `name:` growth → growth-apple (generic name). Appended "ISSUE11 overrides" block (no ASC writes or connection, drafts/growth/ for files, our skills instead of missing siblings, Megan's launch/price/copy rules). |
| app-growth-playbook (B) | github.com/robertguss/claude-code-toolkit · MIT (Robert Guss) · **removed by the author on Sep 16, 2026** (commit 8e1a2b37 "Remove … mobile-app-dev skills"); last version at 33f45979cdc73615abc485374d9d38dd3c6a7442 · skills/mobile-app-dev/app-growth-playbook/ | **NOT INSTALLED** | SKILL.md is missing at HEAD (b50ba3ce), confirming the listing. The last version (5 files: SKILL.md + 4 references) was read in full: SAFE (markdown only, no URLs fetched, no scripts/keys/installs/hidden text). Not installed because the author withdrew it (no upstream fixes) and it fits ISSUE11 poorly: Google/Play ads, competitor-name bidding, "[Number] Users Love" headlines, referral credits, login-based lifecycle emails, 50% Product Hunt discount. Sends online: nothing. | None. Can be installed pinned at 33f45979 only if Megan asks; most of it is already covered by launch, ads-apple, social, emails, referrals. |
| growth-marketer (C) | github.com/borghei/claude-skills (same repo as borghei/Claude-Skills; GitHub names are case-insensitive) · marketing/growth-marketer/ · MIT + Commons Clause (Amin Borghei; LICENSE copied) · 0337fda04757d4454db974e3d8f81d0fae31664e | `.claude/skills/growth-marketer-bh` | **SAFE.** 4 files, all read in full: SKILL.md + scripts experiment_prioritizer.py, growth_loop_modeler.py, viral_coefficient_calculator.py (Python standard library only: argparse/json/sys/math; read only a JSON file you pass; print to stdout; no network, subprocess, eval or file writes). No hooks, installs or key reads. The SKILL.md sample-size snippet imports scipy (not installed; not needed). Sends online: **nothing**. Commons Clause = free to use internally, may not be sold. | `name:` growth-marketer → growth-marketer-bh. Appended "ISSUE11 overrides" block. |
Assigned to: 💚 GROWTH room (Megan's ask). Briefs name `growth-apple` (App Store growth audit, press, community, analytics) and `growth-marketer-bh` (experiments, ICE/RICE, funnel math).
| viral-app-launch | **internal, no external source** · written by 🩶 OPS Knowledge & Training from Megan's Viral App Launch transcripts · copied from branch claude/nifty-ptolemy-m7ayyd @ 9d0075f (Dec 1, 2026) | `.claude/skills/viral-app-launch` | **SAFE.** 1 file (SKILL.md, 79 lines), read in full by the Content Room: markdown only, no scripts, hooks, URLs, network calls, key/.env reads, install steps or hidden characters. Sends online: **nothing**. Advice only; drafts only. | None needed (already carries ISSUE11 rules: no promised results, no shaming hooks, no fake proof, Megan approves). Megan approved Dec 1: "The skill should be added to the growth and marketing rooms". Assigned to: 💚 GROWTH + 📣 Content rooms. |

## Dec 4, 2026: expo-app-stores (official Expo, iOS parts only) · INSTALLED (Megan, Dec 4: "ok ok yes")
Scanned by 🛠 Dev Lead (subagent of OPS). Repo cloned read-only by OPS into scratch; nothing was run. Checklist: network calls, key/.env reads, hidden instructions + hidden Unicode (Python scan of every non-ASCII char: 0 format/control/tag chars; only arrows, bullets, ×, ≤, 2 em dashes, 1 emoji and the Japanese locale example), HTML comments (0), auto-installs, persistence/hooks.
| Skill | Source · license · pinned commit | Installed as | Scan result | Changes made |
|---|---|---|---|---|
| eas-app-stores (iOS parts) | github.com/expo/skills · plugins/expo v1.13.9 · skills/eas-app-stores/ · MIT (650 Industries/Expo; LICENSE copied) · d4f484024fec15196bfd3c272e953e3f983972cf | `.claude/skills/expo-app-stores` | **SAFE.** 5 files, all read in full: SKILL.md, references/ios-app-store.md, testflight.md, app-store-metadata.md, native-ios.md. Markdown only: no scripts, hooks or auto-run. Commands shown are visible user-run examples (`npm install -g eas-cli`, `npx eas-cli@latest`, `eas submit`, `--auto-submit`, `npx testflight`, `eas metadata:push`) and one opt-in feedback command `npx --yes submit-expo-feedback@latest` (would send text to Expo). Mentions App Store Connect API keys / Apple app-specific password only as config names; tells you to keep key material out of git; reads no keys or .env. URLs = Expo/Apple docs, example.com placeholders, one example `fetch` in a sample config. OPS checked separately (not installed): hooks/hooks.json telemetry to PostHog (opt-in, off by default) and .mcp.json → mcp.expo.dev. Sends online: **nothing by itself**. | `name:` eas-app-stores → expo-app-stores. Appended "ISSUE11 overrides": reference checklist only (app built in Replit); never run eas submit / --auto-submit / testflight / fastlane / metadata:push or any App Store Connect write; no `npm -g` or `npx` (incl. the feedback command) without Megan's OK; no credentials; metadata examples carry unsourced stats + fake proof (real proof only; no competitor names in keywords). |
Not installed: play-store.md, workflows.md, agents/, the other Expo skills, hooks, MCP, scripts. Assigned to: 🛠 Dev Lead (release checks).
