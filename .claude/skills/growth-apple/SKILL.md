---
name: growth-apple
description: Growth skills for indie Apple developers — user acquisition, analytics interpretation, press/media outreach, community building, and indie business operations. Also covers the stage-by-stage store-growth audit and the post-launch store-signals loop. Use when user asks about growing their app, auditing growth levers, understanding metrics, getting press coverage, or running an indie dev business.
allowed-tools: [Read, Glob, Grep, AskUserQuestion, WebSearch]
last_verified: 2026-07-16
review_by: 2027-06-22
---

# Growth Skills

Growth skills for indie Apple developers — from analytics interpretation to press outreach to community building. Covers the non-code aspects of building a sustainable app business.

## When This Skill Activates

Use this skill when the user:
- Asks about growing their app or user acquisition
- Wants to understand app metrics or analytics
- Asks about press/media outreach or getting reviews
- Wants to build a community around their app
- Asks about indie business operations (LLC, taxes, hiring)
- Mentions growth strategy, marketing, or user engagement
- Wants data-driven guidance on what to improve next

## Available Skills

### store-growth-audit/
Stage-by-stage audit of an app's App Store growth machinery against a 54-item P0–P9 playbook — every item scored from an ASC read, a codebase check, or an explicit question, then routed to the skill that fixes it. Read-only; works for live apps (audit) and pre-launch apps (growth plan).

### store-signals/
Close the post-launch loop — turn a live app's App Store signals (reviews, analytics, sales, crashes, listing conversion) into a metric-tagged backlog, and verify whether last cycle's changes moved the metric they promised to move.

### analytics-interpretation/
Interpret app metrics and make data-driven decisions. Covers DAU/MAU, retention curves, LTV/ARPU, App Store Connect analytics, funnel analysis (AARRR), cohort analysis, and decision trees for what to fix based on which metric is underperforming.

### press-media/
Get press coverage and media attention for your app. Covers press kit preparation, finding relevant journalists/bloggers/YouTubers, pitch timing and embargo strategy, indie developer story angles, and email templates for outreach.

### community-building/
Build and engage a user community around your app. Covers platform selection (Twitter/X, Mastodon, Reddit, Discord), building in public strategy, content calendars for solo developers, and converting community members into advocates.

### indie-business/
Business fundamentals for indie app developers. Covers business entity setup (LLC, S-Corp), Apple Small Business Program, tax basics for app revenue, revenue tracking, when to hire, and financial planning for indie sustainability.

## How to Use

1. Identify what growth stage the user is at:
   - **Pre-launch**: store-growth-audit (seed the growth plan), press-media (prepare press kit), community-building (build anticipation)
   - **Just launched**: analytics-interpretation (baseline metrics), press-media (launch outreach)
   - **Growing**: store-signals (monthly loop), analytics-interpretation (optimize funnel), community-building (scale engagement)
   - **Established**: store-growth-audit (quarterly re-audit), indie-business (formalize operations), analytics-interpretation (advanced cohorts)
2. Read the relevant sub-skill's SKILL.md for detailed workflow
3. Ask clarifying questions about the user's app, audience, and current metrics
4. Provide actionable guidance tailored to their specific situation

---

## ISSUE11 overrides (added by OPS, Dec 1 2026; everything above is the original, only `name:` changed from `growth` to `growth-apple`). These win.
- **iPhone only.** Public App Store launch: **Mon Dec 14, 2026** (moved from Dec 11 by Megan, Dec 7).
- **Prices:** Yearly **$39.99** founding price with a **1-week free trial** (rises to **$69.99** for new subscribers on **Jan 11, 2027**); Monthly **$9.99**. Never invent other prices, discounts or promo codes.
- **No accounts or sign-in.** Skip any advice that assumes sign-up, login, email capture inside the app, account deletion flows or per-user referral links.
- **Magazine-first.** ISSUE11 is never a productivity, task-management, goal-setting, habit-tracker or chatbot app. Ignore examples about streaks, checklists, tasks or "time saved"; keep the magazine as the hero (see design/PRODUCT-ARCHITECTURE.md, design/POSITIONING.md).
- **Honest claims only.** No fake reviews, testimonials, download counts, ratings, press logos, traction numbers or "as featured in" unless real and verified. No outcome promises. Benchmarks in this skill are generic examples, not our numbers.
- **Copy rules:** say "action", never "move"; speak to "you".
- **Agents draft, Megan acts.** Agents never publish to the App Store or TestFlight, never submit to App Store Connect, never send pitches/emails/posts, and never spend money (ads, tools, services). Megan does, or explicitly approves.
- CLAUDE.md rules (Production Safety Rule, rule 7 scan-before-install) always win over this skill.
- **App Store Connect:** we have no `asc-metadata` MCP connected. Never connect App Store Connect to any tool without Megan's OK. Never call `setup_analytics_reports` or any other ASC write. Megan reads App Store Connect herself; ask her for numbers.
- **Missing siblings:** the `/apple:*` commands, SwiftShip and the sibling skills it routes to (`app-store/*`, `generators/*`, `monetization/*`, `legal/*`) are NOT installed. Route instead to our installed skills: aso, aso-specialist, paywalls, pricing, launch, public-relations, onboarding, analytics, ads-apple, social, emails.
- **Files:** don't create `.planning/`, `ROADMAP.md`, `SIGNALS.md` or `GROWTH.md` at the repo root. Save scorecards and ledgers under `drafts/growth/`.
- **Facts that change:** re-verify Apple rules before relying on them (e.g. indie-business says Small Business Program enrollment is automatic; Apple requires you to apply). indie-business is not tax or legal advice.
- **Press / community:** pitches are drafts Megan sends; follow-ups only as a real reply to a real thread. No revenue or subscriber numbers shared publicly without Megan's OK. Scheduling = Typefully/Metricool drafts only.
