# Graph Report - Autonomousangents  (2026-12-16)

## Corpus Check
- 51 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 183 nodes · 335 edges · 11 communities (8 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ref_framer_api
- explore.tsx
- reset-project.js
- graphs.py
- ref_react_native
- animated-icon.web.tsx
- app-tabs.web.tsx
- ISSUE11 Expo app AGENTS.md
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
- `TabButton()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/components/app-tabs.web.tsx → issue11/src/components/themed-text.tsx
- `TabButton()` --calls--> `ThemedView()`  [EXTRACTED]
  issue11/src/components/app-tabs.web.tsx → issue11/src/components/themed-view.tsx
- `CustomTabList()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/components/app-tabs.web.tsx → issue11/src/components/themed-text.tsx
- `CustomTabList()` --calls--> `ThemedView()`  [EXTRACTED]
  issue11/src/components/app-tabs.web.tsx → issue11/src/components/themed-view.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Guarded publish-one scripts (one item live, abort on unsafe state)** — tools_framer_glammi_publish_one, tools_framer_i11_publish_one, tools_framer_readme_draft_first_publishing [EXTRACTED 1.00]
- **Glammi article draft pipeline (add post, cover, FAQ, link, publish)** — tools_framer_glammi_add_post, tools_framer_glammi_set_cover, tools_framer_glammi_add_faq, tools_framer_glammi_link_before_faq, tools_framer_glammi_publish_one [INFERRED 0.85]

## Communities (11 total, 3 thin omitted)

### Community 0 - "ref_framer_api"
Cohesion: 0.06
Nodes (21): qa, [slug, qaFile], [slug, para], body, faq, [html,slug,date,img,alt], seoTitle, src (+13 more)

### Community 1 - "explore.tsx"
Cohesion: 0.13
Nodes (25): styles, TabTwoScreen(), getDevMenuHint(), HomeScreen(), styles, AnimatedIcon(), HintRow(), HintRowProps (+17 more)

### Community 2 - "reset-project.js"
Cohesion: 0.08
Nodes (17): exampleDirPath, fs, oldDirs, path, readline, rl, root, body (+9 more)

### Community 3 - "graphs.py"
Cohesion: 0.15
Nodes (9): fp(), build(), diff(), files(), manifest(), rel(), sha(), status() (+1 more)

### Community 4 - "ref_react_native"
Cohesion: 0.18
Nodes (7): TabLayout(), AnimatedSplashOverlay(), glowKeyframe, keyframe, logoKeyframe, styles, AppTabs()

### Community 5 - "animated-icon.web.tsx"
Cohesion: 0.22
Nodes (4): glowKeyframe, keyframe, logoKeyframe, styles

### Community 6 - "app-tabs.web.tsx"
Cohesion: 0.33
Nodes (6): AppTabs(), CustomTabList(), styles, TabButton(), ExternalLink(), Props

### Community 7 - "ISSUE11 Expo app AGENTS.md"
Cohesion: 0.29
Nodes (6): ISSUE11 Expo app AGENTS.md, Continuous Native Generation (never edit ios/ android/), EAS build/submit/update, expo install / lint / tsc --noEmit before done, Expo Router file-based routes in src/app/, ISSUE11 app CLAUDE.md

## Knowledge Gaps
- **8 isolated node(s):** `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done`, `Continuous Native Generation (never edit ios/ android/)`, `ISSUE11 app CLAUDE.md` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 88 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ThemedText()` connect `explore.tsx` to `app-tabs.web.tsx`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_framer_api` be split into smaller, more focused modules?**
  _Cohesion score 0.058693244739756366 - nodes in this community are weakly interconnected._
- **Why does `ThemedView()` connect `explore.tsx` to `app-tabs.web.tsx`?**
  _High betweenness centrality (0.006) - this node is a cross-community bridge._
- **Should `explore.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13240418118466898 - nodes in this community are weakly interconnected._
- **Why does `Glammi Framer site` connect `ref_framer_api` to `reset-project.js`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **Should `reset-project.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07977207977207977 - nodes in this community are weakly interconnected._