# Graph Report - Autonomousangents  (2026-12-22)

## Corpus Check
- 62 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 202 nodes · 355 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- reset-project.js
- ref_framer_api
- graphs.py
- animated-icon.tsx
- theme.ts
- explore.tsx
- index.tsx
- collapsible.tsx
- animated-icon.web.tsx
- ISSUE11 Expo app AGENTS.md
- app-tabs.web.tsx
- Framer scripts (tools/framer)
- ISSUE11 Expo starter README
- glammi-cover.sh

## God Nodes (most connected - your core abstractions)
1. `ThemedText()` - 16 edges
2. `ThemedView()` - 15 edges
3. `useTheme()` - 9 edges
4. `TabTwoScreen()` - 7 edges
5. `HomeScreen()` - 7 edges
6. `WebBadge()` - 7 edges
7. `Spacing` - 7 edges
8. `diff()` - 7 edges
9. `Collapsible()` - 6 edges
10. `ISSUE11 Expo app AGENTS.md` - 6 edges

## Surprising Connections (you probably didn't know these)
- `TabTwoScreen()` --calls--> `ExternalLink()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/external-link.tsx
- `TabTwoScreen()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/themed-text.tsx
- `HomeScreen()` --calls--> `ThemedView()`  [EXTRACTED]
  issue11/src/app/index.tsx → issue11/src/components/themed-view.tsx
- `HomeScreen()` --calls--> `WebBadge()`  [EXTRACTED]
  issue11/src/app/index.tsx → issue11/src/components/web-badge.tsx
- `TabButton()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/components/app-tabs.web.tsx → issue11/src/components/themed-text.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Guarded publish-one scripts (one item live, abort on unsafe state)** — tools_framer_glammi_publish_one, tools_framer_i11_publish_one, tools_framer_readme_draft_first_publishing [EXTRACTED 1.00]
- **Glammi article draft pipeline (add post, cover, FAQ, link, publish)** — tools_framer_glammi_add_post, tools_framer_glammi_set_cover, tools_framer_glammi_add_faq, tools_framer_glammi_link_before_faq, tools_framer_glammi_publish_one [INFERRED 0.85]

## Communities (14 total, 3 thin omitted)

### Community 0 - "reset-project.js"
Cohesion: 0.05
Nodes (30): exampleDirPath, fs, oldDirs, path, readline, rl, root, qa (+22 more)

### Community 1 - "ref_framer_api"
Cohesion: 0.05
Nodes (16): map, map, QA, QA, [SLUG,J], [cmd,line], T, B (+8 more)

### Community 2 - "graphs.py"
Cohesion: 0.15
Nodes (9): fp(), build(), diff(), files(), manifest(), rel(), sha(), status() (+1 more)

### Community 3 - "animated-icon.tsx"
Cohesion: 0.17
Nodes (8): TabLayout(), AnimatedSplashOverlay(), glowKeyframe, keyframe, logoKeyframe, styles, AppTabs(), Props

### Community 4 - "theme.ts"
Cohesion: 0.24
Nodes (6): styles, ThemedTextProps, ThemedViewProps, Colors, Fonts, ThemeColor

### Community 5 - "explore.tsx"
Cohesion: 0.38
Nodes (7): styles, TabTwoScreen(), ThemedView(), Collapsible(), styles, WebBadge(), useTheme()

### Community 6 - "index.tsx"
Cohesion: 0.29
Nodes (8): getDevMenuHint(), HomeScreen(), styles, AnimatedIcon(), HintRow(), ThemedText(), BottomTabInset, MaxContentWidth

### Community 7 - "collapsible.tsx"
Cohesion: 0.22
Nodes (4): HintRowProps, styles, styles, Spacing

### Community 8 - "animated-icon.web.tsx"
Cohesion: 0.22
Nodes (4): glowKeyframe, keyframe, logoKeyframe, styles

### Community 9 - "ISSUE11 Expo app AGENTS.md"
Cohesion: 0.29
Nodes (6): ISSUE11 Expo app AGENTS.md, Continuous Native Generation (never edit ios/ android/), EAS build/submit/update, expo install / lint / tsc --noEmit before done, Expo Router file-based routes in src/app/, ISSUE11 app CLAUDE.md

### Community 10 - "app-tabs.web.tsx"
Cohesion: 0.53
Nodes (5): AppTabs(), CustomTabList(), styles, TabButton(), ExternalLink()

## Knowledge Gaps
- **8 isolated node(s):** `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done`, `Continuous Native Generation (never edit ios/ android/)`, `ISSUE11 app CLAUDE.md` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 101 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ThemedText()` connect `index.tsx` to `app-tabs.web.tsx`, `theme.ts`, `explore.tsx`, `collapsible.tsx`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `reset-project.js` be split into smaller, more focused modules?**
  _Cohesion score 0.04931972789115646 - nodes in this community are weakly interconnected._
- **Why does `ThemedView()` connect `explore.tsx` to `app-tabs.web.tsx`, `theme.ts`, `index.tsx`, `collapsible.tsx`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Should `ref_framer_api` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Why does `Glammi Framer site` connect `reset-project.js` to `ref_framer_api`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._