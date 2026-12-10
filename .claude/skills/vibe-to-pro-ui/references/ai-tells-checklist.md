# AI / vibe-coded app tells: checklist for ISSUE11

Date: Dec 10, 2026. Asked by Megan: "a web search of the 'tells of a ai vibe coded app' design-wise but also dev wise... So we can avoid all of the pitfalls and make the app as beautiful as possible", plus "even articles", "even reddit or other", "even content".

Skills used: ui-ux-pro-max, app-store-review (Mode C human-craft lens, Guideline 4.3), expo-native-ui, react-native-best-practices, graphify (graphs/app map).

How to read it:
- Items are ordered by how often the tell came up across the sources (count in brackets, e.g. [6 sources]).
- **[APP STORE]** = also raises App Store rejection or review-friction risk. Apple has not said it detects AI code. It rejects what a reviewer can see: sameness (4.3), incompleteness (2.1), misleading claims (2.3), and HIG/accessibility friction. Since June 2026, Guideline 4.3(b) opens with "Don't submit apps that are indistinguishable from what's already widely available" (MacRumors, OFFICIAL wording relayed by press; recheck Apple's live page before relying on it).
- Each item: **Tell** · why it reads as AI/cheap · **Fix** · **Check**.

---

## 1. Design tells

1. **Default font, one family, no type decision** [6 sources: 925studios, Kosta, Fountain, HN, foundra/gist, superdesign]. Inter (or Inter-like) everywhere signals "nobody chose." Fix: a typeface with a point of view, a clear display vs. body contrast, and type sizes with real hierarchy. Check: list every font family loaded; if display, body and labels are all one family at similar weights, it reads as default.
2. **Purple / indigo / aurora gradients and glows** [6 sources]. Traced to Tailwind's indigo-500 default and a training-data loop. Fix: neutrals plus one accent that has a job (primary action only). Check: search color tokens for gradients and glows; every gradient must have a reason you can say out loud.
3. **Cards on cards, identical rounded cards with soft shadows** [5 sources]. Every group gets a box, same radius and shadow everywhere, flat hierarchy. Fix: separate with spacing, rules and type size; vary scale so one thing leads. Check: screenshot each screen; count nested bordered boxes and distinct radii.
4. **Emoji as icons, or generic thin-line icons** [5 sources]. Emoji in headers and buttons, or a stock icon set that could illustrate any product. Fix: one deliberate icon set; on iPhone, SF Symbols feel native. Check: grep for emoji in UI strings and list the icon libraries in use.
5. **Centered hero + three feature cards / template layout** [4 sources]. The tutorial layout every model learned. Fix: asymmetry, a layout driven by your content (for us, the magazine page). Check: does any screen look like it could belong to another product with the logo swapped?
6. **Pulsing badges, glowing dots, fake activity** [3 sources: gist, foundra, Fountain]. Motion that signals work that isn't happening. Fix: animate only real in-flight work; respect Reduce Motion. Check: list every looping animation and ask what process it reports. **[APP STORE]** (HIG motion/accessibility friction)
7. **Missing empty, loading and error states** [4 sources: Kosta, freshvanroot/for.you, Six Colors, birep]. Demos always have data. Fix: design the unhappy path with plain words and a next step. Check: fresh install, airplane mode, deny photo permission, full issue. **[APP STORE]** (2.1 completeness; a crash or blank screen in review is a rejection)
8. **Uniform everything: same padding, radius, card height** [3 sources]. Spacing "almost right but not quite." Fix: a spacing and radius scale, applied on purpose. Check: count distinct radius and spacing values per screen; too many or exactly one are both tells.
9. **Monospace or uppercase "eyebrows" over every heading** [2 sources: gist, foundra]. Decoration without information. Fix: keep a label only where it tells the reader something (issue number, section). Check: list every uppercase tracked label and delete the decorative ones.
10. **The "tasteful AI" over-correction** [2 sources: gist, foundra]. Cream background, editorial serif, terracotta/sage accent: the new average. Fix: let the product's real content carry identity (for us: the user's photos and the printed page). Check: would the screen still feel like ISSUE11 with stock photos?
11. **Web look on iPhone** [3 sources: Expo blog, expo-native-ui skill, Loopy Pro forum]. Fading modals, web-style checkboxes, no native sheets, no swipe-back. Fix: native form sheets, native Switch, native stack transitions, SF Symbols. Check: try to swipe down every sheet and swipe back every screen. **[APP STORE]** (4.2 minimum functionality / "web wrapper" feel)
12. **Placeholder-quality icon and screenshots** [2 sources: TechRepublic, Digital Trends]. Users and reviewers judge the product page first. Fix: a real app icon and screenshots made from the real app. Check: compare product page against top 5 apps in category. **[APP STORE]** (2.3 accurate metadata, 4.3 sameness)

## 2. Dev tells

1. **Secrets and keys in the client, weak storage** [5 sources: NowSecure, SecurityWeek, Evil Martians, Kaspersky, Appknox]. A Replit-built React Native app scored 25/100 in NowSecure's test: cleartext traffic, unencrypted PII and API keys. Fix: keys stay server-side; sensitive values in SecureStore; HTTPS only. Check: search the client bundle for key-shaped strings (by name, never print values). **[APP STORE]** (5.1 privacy)
2. **Missing privacy manifest, privacy policy, data disclosures** [2 sources: NowSecure, app-store-review skill]. Fix: PrivacyInfo.xcprivacy, accurate privacy labels, a privacy policy link in app and listing. Check: run review-ready-precheck before submission. **[APP STORE]** (5.1.1, upload gate)
3. **Buttons that do nothing / code that "pretends"** [3 sources: Six Colors, hustletoai, gist]. "Write code that pretends to do things rather than actually do them." Fix: every control is wired or removed. Check: tap every control on a fresh install. **[APP STORE]** (2.1)
4. **Unvirtualized lists (`array.map` in a ScrollView)** [2 sources: Expo blog, react-native-best-practices]. Smooth with 10 items, janky with 300. Fix: FlatList / FlashList, fixed item sizes, image recycling. Check: load 300 saves on an older iPhone and scroll.
5. **No accessibility labels or roles** [3 sources: Primer checklist, accessibilitychecker, expo-ios-hig]. Icon-only buttons read as "button" or nothing in VoiceOver. Fix: `accessibilityRole`, `accessibilityLabel`, `accessibilityState` on every control. Check: VoiceOver pass through the main path. **[APP STORE]** (review friction; Accessibility Nutrition Labels on the product page)
6. **Tiny tap targets** [2 sources: Primer, expo-ios-hig]. Fix: 44x44 pt minimum (HIG). Check: measure chips, close buttons, swatches.
7. **No Dynamic Type / clipped text at larger sizes** [2 sources]. Fixed line heights tighter than font size clip when text grows. Fix: test at the largest accessibility sizes; cap with `maxFontSizeMultiplier` only on display type. Check: Settings > Accessibility > Larger Text, max, then walk the app.
8. **Missing or random haptics** [2 sources: Expo blog, expo-ios-hig]. Silent taps feel web; haptics on every tap feel cheap. Fix: haptics on meaningful outcomes (save, delete, purchase), light or none on plain navigation. Check: list every haptic call and its moment.
9. **Taps only, no native gestures** [2 sources]. No long-press menus, swipe actions, pinch. Fix: Gesture Handler for real gestures; context menus on pages. Check: long-press and swipe every list item.
10. **Fake loading / artificial delays** [1 source plus our own finding: gist "animate only real work"]. Spinners held open to look busy. Fix: show progress only while work runs. Check: grep for `setTimeout` near loading states.
11. **No offline / error handling** [3 sources: dev.to production articles, softr, Kosta]. White screens, raw error codes. Fix: plain errors that keep the user's work; retry. Check: airplane mode on every network action. **[APP STORE]** (2.1)
12. **Unhandled errors and console noise** [2 sources: dev.to, thisisglance]. Fix: error boundary, no `console.log` in release, crash reporting. Check: grep `console.` in app code.
13. **Functionality that changes after review (dynamic code)** [2 sources: TechRepublic quoting Apple, app-store-review skill]. Apple's stated focus with vibe-coding apps is apps that change behavior after review. Fix: no remote code that changes features. Check: list OTA update and remote-config use. **[APP STORE]** (2.5.2)
14. **Same binary/concept as many other apps** [4 sources: Apple forums 4.3 threads, MacRumors, Digital Trends, Applemagazine]. Fix: real product depth and a reason to exist that a reviewer sees in 30 seconds. Check: App Review Notes explain what is unique (print, the 40-page issue). **[APP STORE]** (4.3)

## 3. Content tells (copy that reads as AI)

1. **Em dashes everywhere** [5 sources: HN, Pangram (10x more in AI text), Rolling Stone, VentureBeat, Inc]. Fix: periods, commas, colons. Check: search user-facing strings for U+2014.
2. **Hype verbs: elevate, unlock, seamless, journey, empower, supercharge, unleash, delve** [4 sources: Pangram ("delve" 45x), gist, foundra, Kosta]. Fix: say what it does: "Order your print." Check: grep strings for the word list.
3. **"It's not X, it's Y" / "not just X but Y"** [3 sources: Pangram 3x, Feddit/Lemmy, copywriting skill]. A Lemmy commenter: the repeated "it's not X, its Y" is what makes them think text is AI-written. Fix: state Y directly. Check: grep "not just", "isn't just", "it's not".
4. **Triplets ("past, present and future")** [2 sources: Pangram 4x, copywriting skill]. Fix: keep the one item that matters, or use two. Check: read every list of three aloud.
5. **Weightless headlines** ("Build faster. Ship smarter.") [3 sources: 925studios, Kosta, foundra]. Kosta's test: would the founder say it out loud? Fix: specific, audience-true lines. Check: could this line sit in a competitor's app?
6. **Emoji bullets and emoji in headers** [3 sources: Pangram ("✅" 167x), Fountain, gist]. Fix: no emoji in controls or headings. Check: grep for emoji ranges in strings.
7. **Generic onboarding and empty-state copy** ("Get started", "Nothing here yet") [2 sources: Kosta, foundra]. Fix: empty states that prompt the next action in your voice. Check: read every empty state.
8. **Context leakage** (copy that mentions the stack, the model, "AI-powered", "built with") [2 sources: gist, foundra]. Fix: delete anything the user does not need. Check: grep for model, provider and framework names in UI strings. **[APP STORE]** (5.1.2(i) third-party AI must be disclosed where data goes, but not as marketing filler)
9. **Unusual Unicode and markdown in plain text** (→, ≈, **bold**, "##") [1 source: Pangram 12x for markdown]. Fix: plain text in UI; check AI responses are stripped of markdown. Check: render a live Editor reply.
10. **Same tone everywhere, mixed punctuation** ("..." and "…" side by side, US and UK spelling mixed) [2 sources: dev.to "almost right", Kosta "no author"]. Fix: one style sheet for copy. Check: grep "..." vs "…", "colour" vs "color".
11. **Placeholder or stock-looking photos** [3 sources: Digital Trends, TechRepublic, VISUAL-QA rules]. Fix: own photography or curated images that fit the topic. Check: design/VISUAL-QA.md.
12. **Vague or unprovable benefit claims** [2 sources: NowSecure ("UI suggested privacy protections... not verified"), copywriting skill]. Fix: every claim is literally true in the code. Check: match each privacy or AI claim to the code path. **[APP STORE]** (2.3, 5.1)

---

## 4. Our app today (read-only spot check, Dec 10)

Scope read: `artifacts/issue11/constants/colors.ts`, `components/ui.tsx`, `components/Editor.tsx`, `components/IssueHero.tsx`, `app/(tabs)/issue.tsx`, `app/maker.tsx`, `package.json`. Replit app 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, read through list_app_files / read_app_file only. No update sent to Replit.

**Not checked:** Home, Explore, Journal and You tabs; onboarding (locked); Paywall; LimitedPreview; server code; secrets and env (not read, by rule); bundle size; release `console.log`; privacy manifest; device behavior (Dynamic Type, VoiceOver, scrolling speed were judged from code, not run).

**What already avoids the tells:** no purple; ink/paper palette with one pink accent; no emoji icons; plain-language errors that say the user's work is safe ("Your words are still here. Please try again."); a real Issue empty state ("Page one is waiting."); haptics wired; expo-image caching; an ErrorBoundary exists; no em dashes in the user-facing strings read.

### Top 5 tells we actually have

1. **Missing accessibility roles and labels on core controls** **[APP STORE]**
   - `components/ui.tsx`: `Pill` and `IconBtn` have no `accessibilityRole` or `accessibilityLabel`; `IconBtn` is icon-only, so VoiceOver gets no name (the maker's preview "x" close uses it).
   - `components/Editor.tsx`: `Pulse11` (the 11 mark, the Editor's only entry point) has no role or label.
   - `app/maker.tsx`: photo tiles, the "Your saves / Upload / Words" tabs and the action chips have no role or selected state (the colour swatches do it right and can be the pattern).
   - Fix: give `Pill` `accessibilityRole="button"` plus `accessibilityState={{ disabled }}`; make `IconBtn` require a `label` prop; label `Pulse11` "Open your Editor"; tabs `accessibilityRole="tab"` with `selected`; photo tiles "Photo, selected 1 of 3".
2. **Web-style sheets and icons instead of native iPhone ones**
   - `components/ui.tsx` `Sheet`: React Native `Modal` with `animationType="fade"`; the grabber is drawn but there is no swipe-down to dismiss.
   - Feather icons (`@expo/vector-icons`) are used in every file read, while `expo-symbols` is installed in `package.json` and unused in those files.
   - Fix: move sheets to Expo Router form sheets (`presentation: 'formSheet'` with detents) so swipe-down works; swap Feather for SF Symbols via `expo-symbols` on iOS (x, plus, check, arrow-right, square.and.arrow.up).
3. **Fake wait and a never-ending pulse**
   - `app/maker.tsx` `prepare()`: holds the "Laying out page..." spinner for at least 1 second (`setTimeout(... 1000 - elapsed)`) even when layout is instant.
   - `components/Editor.tsx` `Pulse11`: loops forever (1.4 s in, 1.4 s out) with no Reduce Motion check.
   - Fix: drop the minimum delay or replace it with a real transition into the preview; check `AccessibilityInfo.isReduceMotionEnabled()` and stop the loop (or pulse only once on screen entry).
4. **Unvirtualized photo grid in the maker**
   - `app/maker.tsx`: `all.map(...)` renders every save as a tile inside a `ScrollView` with `flexWrap`. Fine at 20 saves, laggy at a few hundred.
   - Fix: `FlatList` with `numColumns={3}`, `getItemLayout`, and the existing `recyclingKey` on `expo-image`.
5. **Copy tells: triplets, a privacy line that over-claims, mixed punctuation**
   - `components/Editor.tsx`: "Your Editor knows your issue, your actions and your journal." This is a triplet and also a trust risk: the same file says "Your page words are not sent anywhere", and journal text is only sent when `settings.readJournal` is on. Suggested: "Your Editor can help with your issue, your action and, if you allow it, your journal." (Megan to approve.)
   - `app/(tabs)/issue.tsx` empty state: "Finish an action, write a journal page, or start with a single image you love." (triplet). Title sheet: "Every issue gets a title. Make it yours." ("Make it yours" is a stock line.)
   - Mixed ellipses: "Ask your Editor..." and "Reply…" in `Editor.tsx`; "Laying out page..." and "Write what you want on this page..." vs "Saving on your phone…" in `maker.tsx`. Pick "…".
   - UK "Colour" / "Page colour" chips in `maker.tsx` while the rest of the app is US English.
   - Fix: one copy pass on these strings in a single Replit update (no onboarding strings).

### Also seen, lower priority
- **One type family everywhere** (`constants/colors.ts`: Inter Tight only, plus uppercase tracked labels). This is the most cited tell online, but Inter Tight is Megan's locked brand choice (Nov 7 / Nov 14, `design/APP-STATUS-2026-11-19.md`). Recommendation: keep it; our identity lives in the photos and the printed pages. Flag only.
- **Small tap targets:** maker chips are 36 pt tall, small `Pill` 38 pt (HIG minimum 44).
- **Dynamic Type not verified:** `T` styles use line heights at or below font size (display 50/47, h1 34/34). Text scaling is on by default, so test at the largest size for clipping.
- **Replit template fingerprints:** hard-coded web offsets (`useTopInset` returns 67 on web; 54 and 34 elsewhere). Harmless on iPhone, but a sign of the template.
- **Onboarding:** not read; locked (`design/ONBOARDING-V3.md`). No copy changes proposed.

---

## Sources (articles read in full, plus community)

Design
- [925 Studios: AI slop fonts and gradients](https://www.925studios.co/blog/ai-slop-design-tells): Inter, indigo gradient, three rounded cards, "weightless headline copy."
- [Fountain Institute: 7 tells that a UI is AI-generated](https://pages.thefountaininstitute.com/posts/7-tells-that-a-ui-is-ai-generated): neon, glows, emoji icons, "cards on cards on cards," status dots.
- [Kosta Canatselis: Spot the slop](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c): "Slop is design with no author"; missing states, uniform everything.
- [birep: LLM UI Smells gist (875 points on HN)](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb): eyebrows, fake telemetry, context leakage, "tasteful AI" over-correction.
- [Foundra: Does your app look AI-built? 8 UI smells](https://www.foundra.ai/key-reads/llm-ui-smells-does-your-app-look-ai-built-eight-fixes-first-time-founders-december-2026): the gist, explained for founders.
- [Expo: From web to native with React](https://expo.dev/blog/from-web-to-native-with-react): array.map lists, silent taps, tap-only gestures, web-style controls.

Dev and security
- [NowSecure: AI vibe coding for mobile apps](https://www.nowsecure.com/blog/2026/04/07/ai-vibe-coding-for-mobile-apps-easy-or-secure/): a Replit-built React Native app scored 25/100; cleartext, unencrypted keys, no privacy manifest.
- [SecurityWeek: vibe-coded apps riddled with flaws](https://www.securityweek.com/vibe-coded-apps-riddled-with-exploitable-security-flaws/): authorization and secrets exposure among the most common flaws.
- [Six Colors: Sorry, new developers, it's Vibecodetown](https://sixcolors.com/post/2026/10/sorry-new-developers-its-vibecodetown/): "the sheer volume of mediocre, unsafe, or buggy ones is the issue."

App Store
- [MacRumors: stricter rules for low-quality apps (Jun 2026)](https://macrumors.com/2026/06/09/app-store-guidelines-low-quality-apps/): new 4.3(b) line "Don't submit apps that are indistinguishable from what's already widely available."
- [Apple Developer Forums: 4.3(a) after removing AI](https://developer.apple.com/forums/thread/780460): removing AI did not lift the spam rejection; sameness is the trigger, not AI.
- [TechRepublic: the hidden problem with vibe coding apps](https://www.techrepublic.com/article/news-apple-vibe-coding-app-store-rules/): copycat apps with "placeholder-quality icons"; Apple's concern is apps that change after review.

Content
- [Pangram: 9 signs of AI writing, backed by data](https://www.pangram.com/signs-of-ai-writing): em dashes 10x, "delve" 45x, triads 4x, "not just X but Y" 3x; no single sign is proof.
- [Optimizely: In defense of the em dash](https://www.optimizely.com/field-notes/articles/in-defense-of-the-em-dash-and-everything-else-on-this-ai-tell-trial): counterpoint; readers still read these as tells, so we avoid them anyway.

Community (Reddit, HN, forums)
- [Ask HN: how to tell a site was vibe coded](https://news.ycombinator.com/item?id=49290499): "Often there is the Inter font. Corners are usually quite rounded, there are lots of gradients." / "every llm 'reasons' themselves into using the same choices" / "Biggest one for me is em dashes all throughout the content."
- [Digital Trends: vibecoded apps are flooding the App Store](https://www.digitaltrends.com/phones/vibecoded-apps-are-flooding-apples-app-store-and-users-are-getting-sick-of-them/): Reddit commenters reply to new apps with "Is this vibecoded?"; "A few that do work just feel like they didn't need to exist." r/iosapps now requires a "Vibe Coded" flair (per TechRepublic).
- [Feddit/Lemmy thread](https://feddit.it/post/31776716/21222354): the repeated "it's not X, its Y" is what makes them think it's AI.
- [Loopy Pro forum](https://forum.loopypro.com/discussion/comment/1472372/): "many of these new apps have bad UI/UX"; others: "it totally depends on the person making them."
- [Fresh van Root: Was the app vibecoded?](https://freshvanroot.com/blog/was-the-app-vibecoded/): counterpoint: "What counts is the result and users seeing value in it."

Limits: Reddit itself did not return threads through search, and fetching Reddit directly was not tried; Reddit opinions here come through Digital Trends and TechRepublic. Most design sources are blogs, not studies. Apple guideline wording is relayed by MacRumors; recheck https://developer.apple.com/app-store/review/guidelines/ before quoting it in a review note.
