# Graph Report - Autonomousangents  (2026-12-28)

## Corpus Check
- 100 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 244 nodes · 410 edges · 32 communities (8 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- explore.tsx
- glammi-add-post.mjs
- animated-icon.tsx
- graphs.py
- ref_fs
- ref_framer_api
- reset-project.js
- ISSUE11 Expo app AGENTS.md
- i11-story.mjs
- i11-addsec.mjs
- i11-cover-text.mjs
- i11-faqadd.mjs
- i11-inshort.mjs
- i11-refresh.mjs
- Framer scripts (tools/framer)
- ISSUE11 Expo starter README
- glammi-cover.sh
- i11-addapp2.mjs
- i11-addkit3.mjs
- i11-beforefaq.mjs
- i11-blfaq.mjs
- i11-head.mjs
- i11-inexact.mjs
- i11-keeplist.mjs
- i11-mpfaq.mjs
- i11-ovfaq.mjs
- i11-pmfaq.mjs
- i11-rawfield.mjs
- i11-replace.mjs
- i11-seotitle.mjs
- i11-vbfaq.mjs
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
- `HomeScreen()` --calls--> `AnimatedIcon()`  [EXTRACTED]
  issue11/src/app/index.tsx → issue11/src/components/animated-icon.tsx
- `ISSUE11 app CLAUDE.md` --references--> `ISSUE11 Expo app AGENTS.md`  [EXTRACTED]
  issue11/CLAUDE.md → issue11/AGENTS.md
- `TabLayout()` --calls--> `AnimatedSplashOverlay()`  [EXTRACTED]
  issue11/src/app/_layout.tsx → issue11/src/components/animated-icon.tsx
- `TabLayout()` --calls--> `AppTabs()`  [EXTRACTED]
  issue11/src/app/_layout.tsx → issue11/src/components/app-tabs.tsx
- `TabTwoScreen()` --calls--> `ExternalLink()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/external-link.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Guarded publish-one scripts (one item live, abort on unsafe state)** — tools_framer_glammi_publish_one, tools_framer_i11_publish_one, tools_framer_readme_draft_first_publishing [EXTRACTED 1.00]
- **Glammi article draft pipeline (add post, cover, FAQ, link, publish)** — tools_framer_glammi_add_post, tools_framer_glammi_set_cover, tools_framer_glammi_add_faq, tools_framer_glammi_link_before_faq, tools_framer_glammi_publish_one [INFERRED 0.85]

## Communities (32 total, 24 thin omitted)

### Community 0 - "explore.tsx"
Cohesion: 0.13
Nodes (29): styles, TabTwoScreen(), getDevMenuHint(), HomeScreen(), styles, AppTabs(), CustomTabList(), styles (+21 more)

### Community 1 - "glammi-add-post.mjs"
Cohesion: 0.07
Nodes (21): qa, [slug, qaFile], body, faq, [html, slug, date], seoTitle, src, title (+13 more)

### Community 2 - "animated-icon.tsx"
Cohesion: 0.09
Nodes (13): TabLayout(), AnimatedIcon(), AnimatedSplashOverlay(), glowKeyframe, keyframe, logoKeyframe, styles, glowKeyframe (+5 more)

### Community 3 - "graphs.py"
Cohesion: 0.13
Nodes (10): fp(), ap(), build(), diff(), files(), manifest(), rel(), sha() (+2 more)

### Community 4 - "ref_fs"
Cohesion: 0.11
Nodes (9): C, [file, mark], L, P, [slug,file,alt], [j,dir,hd,s], L, [file,name,alt] (+1 more)

### Community 6 - "reset-project.js"
Cohesion: 0.18
Nodes (7): exampleDirPath, fs, oldDirs, path, readline, rl, root

### Community 7 - "ISSUE11 Expo app AGENTS.md"
Cohesion: 0.29
Nodes (6): ISSUE11 Expo app AGENTS.md, Continuous Native Generation (never edit ios/ android/), EAS build/submit/update, expo install / lint / tsc --noEmit before done, Expo Router file-based routes in src/app/, ISSUE11 app CLAUDE.md

### Community 8 - "i11-story.mjs"
Cohesion: 0.50
Nodes (4): [j,dir,hd], L, norm(), put()

## Knowledge Gaps
- **8 isolated node(s):** `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done`, `Continuous Native Generation (never edit ios/ android/)`, `ISSUE11 app CLAUDE.md` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 124 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Glammi Framer site` connect `glammi-add-post.mjs` to `ref_framer_api`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._
- **What connects `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `explore.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1322849213691027 - nodes in this community are weakly interconnected._
- **Should `glammi-add-post.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07196969696969698 - nodes in this community are weakly interconnected._
- **Should `animated-icon.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08505747126436781 - nodes in this community are weakly interconnected._
- **Should `graphs.py` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Should `ref_fs` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._