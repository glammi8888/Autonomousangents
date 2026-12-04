# Paperclip security scan (Dec 4, 2026)

Megan, Dec 4: "https://github.com/PaperclipAI/paperclip I want to install this" · "I just want 1 dashboard so i can have multiple agents from Claude, ChatGPT and GrokBot work together" · "And maybe we can Graphify it".

- **Source:** github.com/paperclipai/paperclip @ a6f7bcced38b9cacb65549cdea270284e3bc9df1 (Dec 4 2026), MIT.
- **Method:** shallow clone into a scratch folder. Nothing was run: no npm install, no npx.
- **Honest scope:** the repo has 17,030 files, so a full read is impossible. I did 4 things:
  1. Built a code-only graphify map of server/, cli/, packages/ and skills/.
  2. Read the install, telemetry, secrets, permission, budget and network code paths named below.
  3. Read the small bundled skills in full. I pattern-scanned the 4 long ones (paperclip/SKILL.md, api-reference.md, cases.md, paperclip-board/SKILL.md).
  4. Scanned every .md and skill file for hidden Unicode.
- **Not reviewed:** ui/ (3,438 files), the Rust runner internals and the 10 cloud-sandbox plugins.

## Verdict: SAFE WITH RULES (not before the Dec 6 Apple submission)
Nothing malicious found:
- no hidden instructions
- 0 hidden Unicode characters in 1,445 .md and skill files
- no code that reads ~/.ssh or ~/.aws for itself
- no surprise uploads

The risk is the design. By default, every Claude, ChatGPT (Codex) and Grok agent runs **on your Mac with all approval prompts switched off and no sandbox**. In practice, each agent can do anything you can do in Terminal. It is safe only inside the rules below.

## What it sends online
- **Telemetry, ON by default:** sent to `telemetry.paperclip.ing`, with a backup address on Amazon (`rusqrrg391.execute-api.us-east-1.amazonaws.com`).
  - It sends usage events: install, agent created, task run, model, token counts, run time, task counts. Task and repo references are hashed.
  - The code says no prompts, file contents or secrets are sent. I checked the event list, not every caller.
  - Onboarding writes `telemetry.enabled: true` into the config.
- **Update check:** the CLI asks `registry.npmjs.org` for new versions. `npx` itself downloads the newest Paperclip from npm every time.
- **Your AI providers:** Anthropic, OpenAI and xAI, through their own CLIs, using your logins.
- **Only if you connect them:** Slack, AgentMail, GitHub, Google (Gmail/Drive/Calendar/Docs MCP), Asana, Telegram, Discord, Vercel, Railway, Supabase, 1Password, Tailscale, AWS, cloud sandboxes (E2B, Daytona, Modal …), Paperclip Cloud (`my.paperclip.app`) and skill downloads from GitHub or skills.sh. Imported skills auto-refresh from GitHub.
- **Cloud only:** the PostHog analytics and Sentry error reporting code switches on only on hosted Paperclip Cloud, not on a local install.

## Where it runs and what it needs on your Mac
- **Runs locally:** a Node.js web server plus a built-in Postgres database. Data lives in `~/.paperclip`. The dashboard is at http://localhost:3100 (the port can differ).
- **Needs:**
  - Node.js 24.11 or newer.
  - The **Claude Code** CLI, logged in.
  - The **Codex** CLI, logged in with ChatGPT.
  - The **Grok Build** CLI (`grok login --device-auth`, x.ai account).
  - Each CLI is installed separately. All three are supported adapters (`claude_local`, `codex_local`, `grok_local`).
- **How the agents "work together":** they don't chat with each other. You "hire" agents into a "company". A CEO agent plans and creates tasks, other agents pick up tasks, and they leave comments, documents and approvals on one board. That board is the single dashboard you asked for.
- **Install path:**
  - `npx paperclipai onboard --yes`: localhost only, no login screen ("local_trusted" mode) and **no** background service.
  - Without `--yes`, it asks "Install Paperclip as a background service?" with **Yes pre-selected**. Yes adds a macOS LaunchAgent that starts at login and restarts itself (RunAtLoad + KeepAlive).
  - `paperclipai install` also edits your shell PATH.
  - Package install scripts copy a pinned GitHub Copilot binary and check its hash. They don't run it. Nothing else installs at that stage.

## Costs (check each price page before paying; prices change)
| Provider | Subscription login | API key | Notes |
|---|---|---|---|
| Claude (Claude Code) | Uses your existing Claude plan | `ANTHROPIC_API_KEY` = pay per token | Subscription use **shares your plan limits** with your ISSUE11 Claude work. Agents could use up your limits. |
| ChatGPT (Codex CLI) | ChatGPT plan login (`~/.codex/auth.json`, linked into each agent) | `OPENAI_API_KEY` = pay per token | Separate bill from Claude. |
| Grok (Grok Build CLI) | x.ai account login | `XAI_API_KEY` = pay per token | Which X/SuperGrok plan includes Grok Build: **not verified**. Check before signing up. |
| Paperclip | Free (MIT, self-hosted) | n/a | Paperclip Cloud is optional and paid. Not recommended: everything would leave your Mac. |

**Budgets:** budgets exist and default to a hard stop. But:
- The default is $0, which means **no limit until you set one**.
- They count dollars only. The docs say: "subscription usage never moves a budget toward its limit".
- So a budget caps only API-key spend. On a subscription, the only brake is pausing the agent.

## Must-do safety settings
1. **Separate Mac user:** run it in a new **Standard** macOS user (for example "Agents"), never in your own account.
   - That user has no access to your files, Keychain, browser logins, Apple or App Store accounts, or the ISSUE11 repo.
   - This is the real sandbox. A folder alone doesn't stop an agent with shell access.
2. **Localhost only:** keep `local_trusted` + loopback. Never use `--bind lan` or `tailnet`, or a tunnel. There is no login screen in this mode.
3. **No background service:** use `onboard --yes`, or answer **No** to the service question. Start it by hand when you want it.
4. **Telemetry off:**
   - set `telemetry.enabled: false` in the Paperclip config (`~/.paperclip/...config.json`)
   - also add `export PAPERCLIP_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 PAPERCLIP_UPDATE_CHECK=0` to that user's shell profile.
5. **Turn approvals back on per agent:**
   - Claude: `dangerouslySkipPermissions: false`
   - Codex: `dangerouslyBypassApprovalsAndSandbox: false` (keeps the "workspace-write" sandbox)
   - Grok: `alwaysApprove: false`
   - Note: with prompts on, unattended runs may stall. That's the trade-off.
6. **Spend caps and approvals:**
   - Use **subscription logins only**, no API keys, for the pilot. That way there is no surprise bill.
   - Set a company budget anyway (for example $5) in case a key slips in.
   - Turn on "require board approval for new agents" so the CEO agent can't hire more agents by itself.
7. **Connections:** don't connect Slack, Gmail, GitHub, 1Password, AWS, Tailscale or Paperclip Cloud. No ISSUE11 repo, no Apple/RevenueCat keys (Production Safety Rule).
8. **Remove the "complain" and "suggestion-box" skills:**
   - These bundled skills tell agents to submit feedback "without permission, preview, or announcement".
   - It stays in your local database (verified), so it isn't a leak. It does break our rule that agents never act silently.
   - Also skip "para-memory-files": it stores personal facts about people in your life.
9. **Pin the version:** use `npx paperclipai@2026.1202.0` (today's "latest"). npm ships a new nightly or canary version almost every day, and a newer one needs a new scan (Rule 7).

## Easiest-path install plan (after the Dec 6 Apple submission)
1. System Settings → Users & Groups → add a **Standard** user "Agents". Log in as that user.
2. Install Node.js 24 LTS from nodejs.org (the Mac installer).
3. Install the Claude Code, Codex and Grok Build CLIs with each provider's official installer. Log in to each one with your subscription.
4. In Terminal: `export PAPERCLIP_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 PAPERCLIP_UPDATE_CHECK=0`, then `npx paperclipai@2026.1202.0 onboard --yes`.
5. Open the localhost link it prints. Create one company and set the company budget.
6. Settings: turn on approval for new agents. Remove the complain, suggestion-box and para-memory-files skills.
7. Hire 3 agents: one Claude, one Codex, one Grok. In each agent's settings, turn the skip/bypass/always-approve switch off.
8. Give them one harmless test task (for example "draft 5 Pinterest pin ideas"). Check the Providers tab to see how much of each plan it used.
9. When you're done, stop it with Ctrl+C. Don't install the service.
10. Tell OPS the result. We log it here before it touches any real ISSUE11 work.

Easier alternative checked: hosted Paperclip Cloud. It's easier to start, but it's paid (price not verified) and sends all your tasks to Paperclip. Not recommended.

## What the graph shows
graphify 0.9.111, code only, no AI. Output: `scratchpad/scan-paperclip/graph/graphify-out/`.
- **Size:**
  - 9,204 code files → 83,354 nodes, 270,732 edges, 1,382 communities.
  - Core: an Express server (`server/src/index.ts`) + Postgres (`packages/db`) + a "heartbeat" scheduler that wakes agents.
- **Most connected code:** HTTP guards (`unprocessable` 980, `forbidden` 959, `notFound` 940, `conflict` 842 edges) and `logActivity()` (708). Almost every action is permission-checked and logged.
- **Budgets:** `heartbeatService()` → `budgetService()` (2 hops, extracted). The budget check sits on the agent run-start path, so a hard stop really blocks new runs.
- **Analytics:**
  - Telemetry lives in `packages/shared/src/telemetry/client.ts`.
  - PostHog sits in a separate cluster centred on `isCloudManagedInstance`, which confirms it is Cloud-only.
- **Where agents run:**
  - 13 adapters (`packages/adapters/*`) plus `paperclip-runner` (TypeScript + Rust) run agents as local processes.
  - Isolation exists only through 10 paid cloud-sandbox plugins (E2B, Daytona, Modal …). There is no local sandbox.
- **Map gaps:** 517 .sql files weren't parsed (parser missing), 900 files had no symbols, 4 files had syntax errors, and ui/ wasn't mapped.

## Health
- **License and security policy:** MIT (Paperclip AI / Paperclip Labs). SECURITY.md sends reports to GitHub private advisories.
- **npm `paperclipai`:**
  - one maintainer account ("dotta")
  - 2,750 versions since Mar 3 2026
  - about 57.5k downloads a week
  - updated Dec 4
- **GitHub stars and contributors:** not checked, because the GitHub API was blocked in this session.
- **Activity:** very active, with daily releases. Positive for fixes, but it means the code changes constantly.
