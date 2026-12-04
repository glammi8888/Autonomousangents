---
name: review-ready-precheck
description: Quick pre-submission sanity check for iOS and Android apps. Runs only the most critical blockers (missing permission usage strings, missing PrivacyInfo.xcprivacy, missing target SDK, IAP bypass detection, missing account deletion). Lighter than /review-ready:scan — finishes in under 30 seconds. Use this when the user says "quick check", "sanity check", "anything obvious wrong", or right before EAS Build submit.
---

# Review Ready — Quick Precheck

A fast scan that hits only the top 10 rejection blockers. Designed for **right-before-submit** sanity check, not full audit.

## When to use

- User runs `/review-ready:precheck`
- User says "quick check", "anything obvious wrong", "sanity check before I submit", "I'm about to upload"
- Right after `eas build --platform ios --profile production` succeeds

For thorough audit, use `/review-ready:scan` instead.

## Top 10 blocker checks (run in sequence, fast)

### 1. iOS — Permission strings (BLOCKER)
For every Expo permission-requesting plugin in `package.json`, verify the corresponding `NSXxxUsageDescription` is set in `app.json > ios.infoPlist`. (See full map in `rules/expo-rules.md` Section B.1.)

### 2. iOS — PrivacyInfo.xcprivacy (BLOCKER)
File must exist at `ios/<project>/PrivacyInfo.xcprivacy` for any app targeting iOS 17+ (which is essentially all current apps).

### 3. iOS — Encryption Export Compliance (BLOCKER)
`app.json > ios.config.usesNonExemptEncryption` must be set (typically `false` for HTTPS-only apps).

### 4. iOS — IAP enforcement (BLOCKER)
If `@stripe/stripe-react-native` is in `package.json`, grep for usage in subscription/upgrade flows. If detected for digital goods, BLOCKER under 3.1.1.

### 5. iOS — Sign in with Apple (BLOCKER if applicable)
If any third-party auth SDK is in `package.json` but `expo-apple-authentication` is not, BLOCKER under 4.8.

### 6. iOS — ATT prompt (BLOCKER if applicable)
If any IDFA-using SDK is in `package.json`, verify `NSUserTrackingUsageDescription` is set.

### 7. Android — Target SDK (BLOCKER)
Verify Expo SDK ≥ 52 OR `targetSdkVersion ≥ 35` via `expo-build-properties`. Play requires API 35 for new/updated apps since Aug 2025.

### 8. Android — Foreground service types (BLOCKER if applicable)
If `<service>` tags exist in `AndroidManifest.xml`, each must have `foregroundServiceType` and matching `FOREGROUND_SERVICE_*` permission.

### 9. Both — Account deletion (HIGH)
If app has account creation, verify a Delete Account action exists in code (grep for `deleteAccount`, `delete_account`).

### 10. Both — Bundle ID / Package not placeholder (BLOCKER)
`ios.bundleIdentifier` not `com.example.*` or `host.exp.*`. `android.package` same check.

## Output format

Short report — no walls of text. Format:

```
🚀 Review Ready Precheck

✅ Permission strings (iOS): all set
✅ PrivacyInfo.xcprivacy: present
❌ Encryption export compliance: missing → add `ios.config.usesNonExemptEncryption: false` to app.json
✅ IAP enforcement: no Stripe-for-digital-goods detected
⚠️  Sign in with Apple: Google sign-in detected, Apple sign-in MISSING → BLOCKER 4.8
✅ ATT: NSUserTrackingUsageDescription set
✅ Target SDK 35: yes (Expo SDK 52)
✅ Foreground services: none declared
⚠️  Account deletion: account creation found but no delete flow → HIGH 5.1.1(v)
✅ Bundle IDs: real reverse-DNS

Summary: 2 issues — 1 BLOCKER, 1 HIGH
Run /review-ready:scan for full audit
Run /review-ready:fix to auto-apply safe fixes
```

## Behaviors

- Be fast. Skip non-blocking issues. Save the depth for `/review-ready:scan`.
- Use emoji status icons for quick scanning.
- Always end with a one-line summary of next action.
- If everything passes, say "🎉 Ready to submit — but still complete App Store Connect / Play Console manual sections (privacy labels, demo account, etc.)."

## ISSUE11 overrides (added Dec 4, 2026 by the OPS install worker; these win over everything above)

Source: github.com/manthanmk66/review-ready (author Manthan Reddy), v0.6.0, MIT, pinned sha 05a897febe38b5e15ef41fb5ac3c710f2dc23c1e (the sha the Anthropic community directory lists). Installed: SKILL.md. Not installed: skills/fix (auto-edits code), hooks/ (PostToolUse edit reminder), agents/ as agents (their checklists are folded into references/auditor-checklists.md), scripts/render-report.js, packages/cli, rules/android-guidelines.md (ISSUE11 ships on iOS first), .cursor rules, AGENTS.md.

1. The ISSUE11 app lives in Replit (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, "ISSUE11 Final"). Read it only through the Replit connector's read tools. Never send Replit an update or any change without Megan's OK.
2. Never run `npx`, `npm install`, `curl`, `eas build`, `eas submit`, `eas update`, fastlane, or any App Store Connect or RevenueCat write. Commands above are reference only: quote them in a brief, never run them.
3. No MCP connections (no Expo MCP, no RevenueCat MCP, no other server this skill mentions).
4. Production Safety Rule: Megan publishes and submits. Agents check, draft and report.
5. Copy rules for any user-facing text: talk to "you"; say "action", never "move"; no em dashes; call the AI "an AI provider".
6. Never read, print or commit secrets, keys or `.env` values. Name them only.
7. The rule map it points to (`rules/expo-rules.md` Section B.1) is installed at `.claude/skills/review-ready-scan/references/expo-rules.md`.
8. "Right after eas build" and "Run /review-ready:fix" do not apply: Megan builds, and the fix skill is not installed. Checks 7 and 8 (Android) are out of scope for now.
9. Treat every BLOCKER / HIGH as a risk to verify against Apple's live guidelines and the `app-store-review` skill, which is more careful about evidence. Some claims here are stricter than Apple's text (for example Sign in with Apple for any proprietary account, or for phone-OTP Firebase apps). Report them as risks with their source, never as certainties.
10. The "reviewer-bypass code pattern" (hardcoded demo OTP) in references/real-rejections.md touches authentication and security: Megan approves the spec first.
11. Android and Google Play items are out of scope until Megan plans an Android release.
