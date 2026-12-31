# Graph Report - Autonomousangents  (2026-12-31)

## Corpus Check
- 123 files · ~0 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 252 nodes · 421 edges · 31 communities (8 shown, 23 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- explore.tsx
- ref_fs
- animated-icon.tsx
- graphs.py
- glammi-add-post.mjs
- ref_framer_api
- glammi-add-faq.mjs
- reset-project.js
- ISSUE11 Expo app AGENTS.md
- i11-faqadd.mjs
- i11-inshort.mjs
- Framer scripts (tools/framer)
- ISSUE11 Expo starter README
- glammi-cover.sh
- i11-addapp2.mjs
- i11-addkit3.mjs
- i11-blfaq.mjs
- i11-head.mjs
- i11-inexact.mjs
- i11-keeplist.mjs
- i11-link-publish.mjs
- i11-mpfaq.mjs
- i11-ovfaq.mjs
- i11-pmfaq.mjs
- i11-rawfield.mjs
- i11-replace.mjs
- i11-seotitle.mjs
- i11-setdates.mjs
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
- `ISSUE11 app CLAUDE.md` --references--> `ISSUE11 Expo app AGENTS.md`  [EXTRACTED]
  issue11/CLAUDE.md → issue11/AGENTS.md
- `TabLayout()` --calls--> `AnimatedSplashOverlay()`  [EXTRACTED]
  issue11/src/app/_layout.tsx → issue11/src/components/animated-icon.tsx
- `TabLayout()` --calls--> `AppTabs()`  [EXTRACTED]
  issue11/src/app/_layout.tsx → issue11/src/components/app-tabs.tsx
- `TabTwoScreen()` --calls--> `ExternalLink()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/external-link.tsx
- `TabTwoScreen()` --calls--> `ThemedText()`  [EXTRACTED]
  issue11/src/app/explore.tsx → issue11/src/components/themed-text.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Guarded publish-one scripts (one item live, abort on unsafe state)** — tools_framer_glammi_publish_one, tools_framer_i11_publish_one, tools_framer_readme_draft_first_publishing [EXTRACTED 1.00]
- **Glammi article draft pipeline (add post, cover, FAQ, link, publish)** — tools_framer_glammi_add_post, tools_framer_glammi_set_cover, tools_framer_glammi_add_faq, tools_framer_glammi_link_before_faq, tools_framer_glammi_publish_one [INFERRED 0.85]

## Communities (31 total, 23 thin omitted)

### Community 0 - "explore.tsx"
Cohesion: 0.13
Nodes (30): styles, TabTwoScreen(), getDevMenuHint(), HomeScreen(), styles, AnimatedIcon(), AppTabs(), CustomTabList() (+22 more)

### Community 1 - "ref_fs"
Cohesion: 0.06
Nodes (20): S, [slug,before,file], M, code, C, [file, mark], L, P (+12 more)

### Community 2 - "animated-icon.tsx"
Cohesion: 0.09
Nodes (12): TabLayout(), AnimatedSplashOverlay(), glowKeyframe, keyframe, logoKeyframe, styles, glowKeyframe, keyframe (+4 more)

### Community 3 - "graphs.py"
Cohesion: 0.13
Nodes (10): fp(), ap(), build(), diff(), files(), manifest(), rel(), sha() (+2 more)

### Community 4 - "glammi-add-post.mjs"
Cohesion: 0.10
Nodes (15): body, faq, [html, slug, date], seoTitle, src, title, map, [slug, file, alt] (+7 more)

### Community 6 - "glammi-add-faq.mjs"
Cohesion: 0.18
Nodes (6): qa, [slug, qaFile], [slug, para], FAQ Schema field on blog posts, Glammi Framer site, ISSUE11 Framer site (issue11.app)

### Community 7 - "reset-project.js"
Cohesion: 0.18
Nodes (7): exampleDirPath, fs, oldDirs, path, readline, rl, root

### Community 8 - "ISSUE11 Expo app AGENTS.md"
Cohesion: 0.29
Nodes (6): ISSUE11 Expo app AGENTS.md, Continuous Native Generation (never edit ios/ android/), EAS build/submit/update, expo install / lint / tsc --noEmit before done, Expo Router file-based routes in src/app/, ISSUE11 app CLAUDE.md

## Knowledge Gaps
- **8 isolated node(s):** `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done`, `Continuous Native Generation (never edit ios/ android/)`, `ISSUE11 app CLAUDE.md` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 127 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Glammi Framer site` connect `glammi-add-faq.mjs` to `glammi-publish-one.mjs`, `glammi-add-post.mjs`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._
- **What connects `Expo Router file-based routes in src/app/`, `EAS build/submit/update`, `expo install / lint / tsc --noEmit before done` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `explore.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12854609929078015 - nodes in this community are weakly interconnected._
- **Should `ref_fs` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Should `animated-icon.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08866995073891626 - nodes in this community are weakly interconnected._
- **Should `graphs.py` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._
- **Should `glammi-add-post.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._