---
name: react-native-best-practices
description: >
  Use this skill for ANY React Native task involving performance, architecture, or platform-specific concerns.
  Triggers on: Metro bundler config/optimization, FlatList vs ScrollView choice, platform-specific code audit
  (Platform.OS, .ios.js/.android.js splits), Expo vs bare workflow guidance, React Navigation setup/patterns,
  bundle size analysis, slow list rendering, navigation performance, or any RN project audit. Always use
  this skill when the user mentions React Native, Expo, Metro, React Navigation, or mobile app performance.
---

# React Native Best Practices Skill

## Quick Decision Tree

1. **Performance problem?** → Check FlatList/ScrollView first → then Metro config
2. **Platform differences?** → Audit Platform.OS usage → check split files
3. **Workflow question?** → Expo vs bare decision matrix
4. **Navigation issue?** → Stack vs Tab vs Drawer patterns

## Reference Files
Read the relevant file from the plugin's `references/` directory based on the task:
- Metro bundler config → references/metro-bundler.md
- List performance → references/flatlist-vs-scrollview.md
- Platform code → references/platform-specific-code.md
- Expo/bare choice → references/expo-vs-bare.md
- Navigation → references/navigation-patterns.md

## Workflow

### Step 1 — Identify problem area
Parse user request → map to one or more reference files → read them.

### Step 2 — Audit (if existing codebase)
```bash
# Check for common issues
grep -r 'ScrollView' src/ --include='*.tsx' --include='*.ts' -l
grep -r 'Platform.OS' src/ --include='*.tsx' -n
find . -name '*.ios.js' -o -name '*.android.js' | head -20
cat metro.config.js 2>/dev/null || cat metro.config.ts 2>/dev/null
```

### Step 3 — Deliver fixes
Provide: diagnosis → concrete code fixes → before/after → why it matters.

### Step 4 — E2E validation hints
List Detox or Maestro test commands relevant to the fix.

## ISSUE11 overrides (added Dec 4, 2026 by the OPS install worker; these win over everything above)

Source: github.com/petro-nazarenko/mobile-skills (author Petro Nazarenko), v1.0.0, MIT per its plugin.json (the repo has no LICENSE file), pinned sha 677dbfbace55d613dad87fadbd8dd9774a2341ce (the sha the Anthropic community directory lists; the repo is deprecated in favour of petro-nazarenko/claude-skills, not installed). Installed: SKILL.md, references/expo-vs-bare.md, references/flatlist-vs-scrollview.md, references/metro-bundler.md, references/navigation-patterns.md, references/platform-specific-code.md. Not installed: README.md, docs/ (GitHub Pages site), tests/run_tests.sh, .skill zip, root duplicates of the same files.

1. The ISSUE11 app lives in Replit (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, "ISSUE11 Final"). Read it only through the Replit connector's read tools. Never send Replit an update or any change without Megan's OK.
2. Never run `npx`, `npm install`, `curl`, `eas build`, `eas submit`, `eas update`, fastlane, or any App Store Connect or RevenueCat write. Commands above are reference only: quote them in a brief, never run them.
3. No MCP connections (no Expo MCP, no RevenueCat MCP, no other server this skill mentions).
4. Production Safety Rule: Megan publishes and submits. Agents check, draft and report.
5. Copy rules for any user-facing text: talk to "you"; say "action", never "move"; no em dashes; call the AI "an AI provider".
6. Never read, print or commit secrets, keys or `.env` values. Name them only.
7. For this Expo app, the official Expo skills (`expo-overview`, `expo-router`, `expo-native-ui`, `expo-ui`, `expo-upgrade`) win where they differ. This pack is older: it uses React Navigation directly, AsyncStorage, Flipper and `expo prebuild`/"eject" advice that the Expo skills replace.
8. Never divide font sizes by `PixelRatio.getFontScale()` (references/platform-specific-code.md): it cancels the user's Dynamic Type setting and fails accessibility review.
9. Never eject, prebuild, add native folders or change the workflow: that is an app change for Megan to approve.
10. The audit greps in Step 2 are for reading code you already have in Replit (read only). The Detox or Maestro hints in Step 4 are suggestions for Megan, not commands to run.
