---
name: revenuecat
description: Used for all interaction with RevenueCat not covered by a different skill
---

Use the RevenueCat MCP server or the `rc` CLI for all interaction with RevenueCat. See the `cli` skill for the CLI's commands and conventions.
Refer to the RevenueCat docs under https://www.revenuecat.com/docs. You can find markdown versions of individual pages by appending a `.md` to the URL of a docs page.

## ISSUE11 overrides (added Dec 4, 2026 by the OPS install worker; these win over everything above)

Source: github.com/RevenueCat/ai-toolkit, plugin revenuecat 2.6.1, MIT (RevenueCat), pinned sha cf3d9b4fc973a2541611e15e5ea6ccee109192c1. Installed: SKILL.md. Not installed: android/flutter/kmp platform files, the MCP server (.mcp.json, mcp.json), plugin manifests, other toolkit skills.

1. The ISSUE11 app lives in Replit (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, "ISSUE11 Final"). Read it only through the Replit connector's read tools. Never send Replit an update or any change without Megan's OK.
2. Never run `npx`, `npm install`, `curl`, `eas build`, `eas submit`, `eas update`, fastlane, or any App Store Connect or RevenueCat write. Commands above are reference only: quote them in a brief, never run them.
3. No MCP connections (no Expo MCP, no RevenueCat MCP, no other server this skill mentions).
4. Production Safety Rule: Megan publishes and submits. Agents check, draft and report.
5. Copy rules for any user-facing text: talk to "you"; say "action", never "move"; no em dashes; call the AI "an AI provider".
6. Never read, print or commit secrets, keys or `.env` values. Name them only.
7. Sibling skills are installed under ISSUE11 names: `entitlements-gate` = `revenuecat-entitlements-gate`; `paywall` = `revenuecat-paywall`; `purchase-flow` = `revenuecat-purchase-flow`; `testing-purchases` = `revenuecat-testing-purchases`; `troubleshooting` = `revenuecat-troubleshooting`; `identify-user` = `revenuecat-identify-user`; `integrate-revenuecat` = `revenuecat-integrate`; `customer-center` = `revenuecat-customer-center`. `cli`, `paywall-design`, `project-setup`, `product-store-state`, `sdk-compatibility` and the rest of the toolkit are not installed.
8. No RevenueCat MCP and no `rc` CLI here: every MCP tool or `rc` command above is unavailable. For dashboard facts, ask Megan for a screenshot or read the docs at revenuecat.com/docs (read only).
9. Only the iOS and React Native platform files are installed (`platforms/ios.md`, `platforms/react-native.md`). Links to android, flutter and kmp files are dead on purpose.
10. RevenueCat, subscriptions and payments always need Megan's approval of the spec before building and of the result before merging (CLAUDE.md rule 4). Never create, edit or delete products, entitlements, offerings or paywalls.
11. Public SDK keys (`appl_`, `test_`) are named, never pasted. The secret key (`sk_`) never goes near the app, the repo or a chat.
12. Fetching a docs page (append `.md` to its URL) is the one network call this skill makes. It sends only the page URL to revenuecat.com.
