# Graph Report - Autonomousangents  (2026-12-19)

## Corpus Check
- 58 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 195 nodes · 347 edges · 24 communities (15 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ref_framer_api
- graphs.py
- animated-icon.tsx
- theme.ts
- glammi-add-faq.mjs
- reset-project.js
- explore.tsx
- index.tsx
- animated-icon.web.tsx
- glammi-set-cover.mjs
- ref_react_native
- ISSUE11 Expo app AGENTS.md
- glammi-add-post.mjs
- i11-add-post.mjs
- app-tabs.web.tsx
- web-badge.tsx
- i11-faqadd.mjs
- Framer scripts (tools/framer)
- ISSUE11 Expo starter README
- glammi-cover.sh
- i11-addkit3.mjs
- i11-head.mjs
- related.mjs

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
- `TabTwoScreen()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/themed-text.tsx
- `TabTwoScreen()` --calls--> `WebBadge()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/web-badge.tsx
- `HomeScreen()` --calls--> `AnimatedIcon()`  [EXTRACTED]
  issue11/src/app/index.tsx → issue11/src/components/animated-icon.tsx
- `HomeScreen()` --calls--> `ThemedView()`  [EXTRACTED]
  issue11/src/app/index.tsx → issue11/src/components/themed-view.tsx
- `TabButton()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/components/app-tabs.web.tsx → issue11/src/components/themed-text.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Guarded publish-one scripts (one item live, abort on unsafe state)** — tools_framer_glammi_publish_one, tools_framer_i11_publish_one, tools_framer_readme_draft_first_publishing [EXTRACTED 1.00]
- **Glammi article draft pipeline (add post, cover, FAQ, link, publish)** — tools_framer_glammi_add_post, tools_framer_glammi_set_cover, tools_framer_glammi_add_faq, tools_framer_glammi_link_before_faq, tools_framer_glammi_publish_one [INFERRED 0.85]

## Communities (24 total, 9 thin omitted)

### Community 0 - "ref_framer_api"
Cohesion: 0.08
Nodes (9): map, QA, T, QA, QA, QA, [slug,name], [slug,from,to] (+1 more)

### Community 1 - "graphs.py"
Cohesion: 0.15
Nodes (9): fp(), build(), diff(), files(), manifest(), rel(), sha(), status() (+1 more)

### Community 2 - "animated-icon.tsx"
Cohesion: 0.16
Nodes (9): TabLayout(), AnimatedIcon(), AnimatedSplashOverlay(), glowKeyframe, keyframe, logoKeyframe, styles, AppTabs() (+1 more)

### Community 3 - "theme.ts"
Cohesion: 0.21
Nodes (7): styles, ThemedTextProps, ThemedViewProps, BottomTabInset, Colors, Fonts, ThemeColor

### Community 4 - "glammi-add-faq.mjs"
Cohesion: 0.18
Nodes (6): qa, [slug, qaFile], [slug, para], FAQ Schema field on blog posts, Glammi Framer site, ISSUE11 Framer site (issue11.app)

### Community 5 - "reset-project.js"
Cohesion: 0.18
Nodes (7): exampleDirPath, fs, oldDirs, path, readline, rl, root

### Community 6 - "explore.tsx"
Cohesion: 0.40
Nodes (8): styles, TabTwoScreen(), CustomTabList(), ExternalLink(), ThemedView(), Collapsible(), styles, useTheme()

### Community 7 - "index.tsx"
Cohesion: 0.42
Nodes (6): getDevMenuHint(), HomeScreen(), styles, HintRow(), ThemedText(), WebBadge()

### Community 8 - "animated-icon.web.tsx"
Cohesion: 0.22
Nodes (4): glowKeyframe, keyframe, logoKeyframe, styles

### Community 9 - "glammi-set-cover.mjs"
Cohesion: 0.25
Nodes (4): map, [slug, file, alt], webp, [slug,file,alt]

### Community 10 - "ref_react_native"
Cohesion: 0.29
Nodes (3): HintRowProps, styles, Spacing

### Community 11 - "ISSUE11 Expo app AGENTS.md"
Cohesion: 0.29
Nodes (6): ISSUE11 Expo app AGENTS.md, Continuous Native Generation (never edit ios/ android/), EAS build/submit/update, expo install / lint / tsc --noEmit before done, Expo Router file-based routes in src/app/, ISSUE11 app CLAUDE.md

### Community 12 - "glammi-add-post.mjs"
Cohesion: 0.29
Nodes (6): body, faq, [html, slug, date], seoTitle, src, title

### Community 13 - "i11-add-post.mjs"
Cohesion: 0.29
Nodes (6): body, faq, [html,slug,date,img,alt], seoTitle, src, title

### Community 14 - "app-tabs.web.tsx"
Cohesion: 0.50
Nodes (4): AppTabs(), styles, TabButton(), MaxContentWidth

## Knowledge Gaps
- **8 isolated node(s):** `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done`, `Continuous Native Generation (never edit ios/ android/)`, `ISSUE11 app CLAUDE.md` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 96 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ThemedText()` connect `index.tsx` to `theme.ts`, `explore.tsx`, `ref_react_native`, `app-tabs.web.tsx`, `web-badge.tsx`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ref_framer_api` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `ThemedView()` connect `explore.tsx` to `theme.ts`, `index.tsx`, `ref_react_native`, `app-tabs.web.tsx`, `web-badge.tsx`?**
  _High betweenness centrality (0.005) - this node is a cross-community bridge._
- **Why does `Glammi Framer site` connect `glammi-add-faq.mjs` to `glammi-publish-one.mjs`, `glammi-set-cover.mjs`, `glammi-add-post.mjs`?**
  _High betweenness centrality (0.003) - this node is a cross-community bridge._