# How to stop AI-built apps looking vibe coded: general web research

Date: Dec 10, 2026. Asked by Megan, word for word: "I want generalized data from the web about how to not make apps looking vibe coded".

Scope: general and app-agnostic (web and mobile, Replit, Lovable, Bolt, v0, Cursor, Claude). The ISSUE11-specific tells and our own spot check stay in `ai-tells-checklist.md`; this file does not repeat them. Read that file for the tell list, and this one for the fixes, the prompts and the audit.

Skills used: ui-ux-pro-max (priority table, pro-rules), expo-native-ui (native feel, four data states), copywriting (AI-tell rules), app-store-review (Mode C human-craft lens, 4.2 / 4.3).

How to read the tags:
- `[n sources: S1, S4 ...]` = how many of the 23 sources read in full say it. Source IDs are listed in section 5.
- `+ snippets` = also seen in search summaries we did not open in full (not counted).
- Most sources are practitioner blogs, not studies. The only measured data: Adrian Krebs' scan of 1,590 Show HN sites (S11) and Apple's own guidelines (S12, S22).

---

## 1. The principles (40)

Each: **Rule** · why AI builds miss it · fix · check.

### Visual system

1. **One choice per axis, written as tokens.** [8 sources: S1, S3, S4, S6, S7, S8, S14, S18]
   - Why missed: the model picks a fresh value each screen, so radius, spacing and color drift. "Treat a mixed axis as a lint error, not a style choice" (S3).
   - Fix: pick exactly one value or family per axis (type, color, spacing, radius, shadow, motion, icon set) and name them as tokens (`surface-danger`, `text-muted`), never raw hex (S7).
   - Check: grep for raw hex, px and one-off values outside the token file; count distinct radii and spacings per screen.
2. **Replace the three defaults first: primary color, radius, font.** [6 sources: S2, S6, S10, S11, S16, S17]
   - Why missed: Tailwind's indigo, `rounded-2xl` and Inter are what the model saw most. "A tell is just a default that nobody overrode" (unslop-ui, snippet).
   - Fix: change these three before anything else; they carry most of the "default" impression.
   - Check: is the primary any indigo/violet/purple? Is the font Inter, Roboto, Geist or a system default? Is every corner the same big radius?
3. **One icon set, one style, one stroke weight. No emoji as icons.** [5 sources: S5, S13, S16, S17, S20]
   - Why missed: lucide plus emoji is the builders' default kit. "Lucide is fine for prototyping but too light to carry a polished product" (S5).
   - Fix: one library chosen on purpose (on iPhone, SF Symbols); or remove icons that only decorate (S13).
   - Check: list every icon import; grep UI strings for emoji.
4. **A radius scale with a rule, not one radius everywhere.** [3 sources: S3, S16, S17]
   - Why missed: `rounded-2xl` lands on every element.
   - Fix: one corner personality (sharp, soft or pill), radius varied by element type, and nested corners follow "inner radius = outer radius − padding" (S3).
   - Check: look at a card inside a card: do the corners look parallel?
5. **Quiet elevation from one light source; no glow, little glass.** [4 sources: S3, S11, S16, S17]
   - Why missed: soft shadows and glows read as "premium" to a model. Glass panels showed up on 17.1% of 1,590 Show HN sites (S11, via snippet summary of the post).
   - Fix: light layered shadows tinted to the surface, or none; glow on one accent element at most; in dark mode use lighter surfaces, not shadows (S3).
   - Check: count glows, blurs and `shadow-lg` per screen.

### Layout

6. **Strip first, then add back only what earns its place.** [5 sources: S1, S5, S10, S13, S16]
   - Why missed: models add sections, badges and icons by default. "If a label can be removed, I remove it" (S5).
   - Fix: drop to monochrome, no icons, no decoration; add back only what serves the screen's purpose (S13).
   - Check: for every element ask "what does the user lose if this goes?"
7. **Group with space, not boxes.** [4 sources: S1, S3, S16, S17]
   - Why missed: every group gets a card. "White space between groups tells the eye what belongs together without needing borders or boxes" (S1).
   - Fix: space around a group bigger than space inside it (S3); cards only for real objects (S16).
   - Check: count nested bordered boxes; any card inside a card is suspect.
8. **Break the template grammar: no centered hero plus three cards.** [7 sources: S2, S6, S8, S10, S11, S16, S17]
   - Why missed: "Hero → features grid → social proof → pricing → FAQ → footer" (S17) is in every example the model read. Identical icon cards appeared on 20.1% of Show HN sites (S11).
   - Fix: let the content drive the layout: left-aligned editorial hero, 60/40 splits, one big item plus smaller ones, varied column spans and section padding (S16, S17).
   - Check: swap test: put a competitor's logo on the screen. Does it still work? Then it has no author.
9. **One primary action per screen, three tiers of hierarchy.** [5 sources: S1, S12, S13, S16, S18]
   - Why missed: models give equal weight to everything, often two equal hero buttons.
   - Fix: one high-contrast primary (S1), secondary as text or outline (S16), "limit the number of onscreen controls" (S12). Tell the model the screen's purpose; that is "the single biggest prompt upgrade" (S13).
   - Check: blur the screenshot: does one thing still lead?
10. **Design with real content and edge cases.** [5 sources: S2, S9, S10, S14, S21]
    - Why missed: demo data is short and perfect. "The moment you put real data in... the seams show" (S10).
    - Fix: load real words, long names, missing images, zero items and huge numbers into the first prompt (S9: "use real words").
    - Check: run the screen with the longest real title and an empty account.
11. **Add one human-made signature detail.** [4 sources: S1, S5, S10, S23]
    - Why missed: models optimize "for competence, not craft" (S10); flows come out "sterile" (S1).
    - Fix: one unusual interaction, a motion with personality, or one layout that breaks convention on purpose (S10); enrich bare flows (S1: show a booking recap through checkout).
    - Check: can you name the one thing on this screen nobody else has?

### Typography

12. **A typeface with a point of view, used decisively.** [7 sources: S2, S5, S6, S11, S16, S17, S20]
    - Why missed: "Default Google Fonts are typographic stock photography, and Inter on everything is the same tell" (S5).
    - Fix: one distinctive family, or a clear display + body pair (serif + sans, display + mono) (S6, S17); find it on Typewolf (S5).
    - Check: list loaded font families and weights. If display, body and labels are one family at 400/500, it reads as default.
13. **Big jumps in size and weight.** [3 sources: S1, S6, S16]
    - Why missed: models step type in timid 1.2x increments at 400 vs 600.
    - Fix: "Size jumps of 3x+, not 1.5x" and "100/200 weight vs 800/900, not 400 vs 600" (S6) for display moments; display at 32 px and up (S16).
    - Check: compare the largest and body sizes: is the ratio obvious at a glance?
14. **Typesetting details: sentence case, tight display tracking, short headlines.** [1 source: S16 + snippets]
    - Why missed: Title Case and loose letter-spacing are template habits.
    - Fix: sentence case; default tracking on body, slightly tighter on display; display copy under four lines; all caps only for short labels (S16).
    - Check: read every heading; any wrap past three lines on a phone?

### Color

15. **Neutrals plus one accent with a job.** [6 sources: S1, S3, S6, S14, S16, S18]
    - Why missed: models spread many colors evenly. "Dominant colors with sharp accents outperform timid, evenly-distributed palettes" (S6).
    - Fix: a tinted grey ramp, one accent for interactive emphasis only, semantic colors for meaning only (S3); 4 to 6 colors mapped to roles (S18).
    - Check: every non-neutral color on screen: can you say its job?
16. **No purple-to-blue gradient by default; ban it in code.** [7 sources: S2, S6, S10, S11, S16, S17, S20]
    - Why missed: Tailwind's indigo placeholder plus a training loop (Lemmy commenter, snippet). Purple CTAs on 10.7% of Show HN sites (S11).
    - Fix: solid colors or a gradient tied to the brand; a lint rule that fails `bg-(indigo|violet|purple)-600` and the stock gradient (S17).
    - Check: search styles for `gradient` and indigo/violet/purple; each survivor needs a reason you can say out loud.
17. **Contrast written into the brief, then measured.** [4 sources: S3, S14, S16, S18]
    - Why missed: pastel accents on white and grey-on-grey look "soft" but fail.
    - Fix: put "WCAG 2.2 AA for body text, 3:1 for large icons" in the prompt (S18); never color alone for meaning (S3).
    - Check: run a contrast checker on body text, secondary text and the accent on its background.
18. **Dark mode designed, not inverted.** [2 sources: S3, S12 + snippets: Material, Toptal, Zeplin]
    - Why missed: builders flip colors and keep shadows and saturated accents.
    - Fix: lighter surfaces for elevation instead of shadows (S3); desaturated accents that still meet 4.5:1; off-white text for long reading (snippets). Apple apps "adapt seamlessly to appearance changes" (S12), so test both modes; there is no single right dark palette (Zeplin, snippet).
    - Check: screenshot every screen in dark mode; look for vibrating accents, invisible shadows, pure-white walls of text.

### Motion and feedback

19. **Motion only for state changes, short and eased.** [4 sources: S5, S6, S16, S20]
    - Why missed: fade-up on every element, parallax, endless loops. "They should feel responsive, not try to impress" (S5).
    - Fix: 100 to 150 ms routine, 200 to 300 ms significant (S16; S5 keeps most at 0.2 to 0.3 s); ease-out; animate transform and opacity only; one orchestrated moment beats scattered effects (S6).
    - Check: list every animation and the state change it reports; delete the rest.
20. **Respect Reduce Motion.** [3 sources: S5, S14, S16]
    - Why missed: never in the default code.
    - Fix: every non-essential animation has a reduced-motion path (crossfade or none).
    - Check: turn on Reduce Motion and walk the main path.
21. **Every control has pressed, focus and disabled states.** [3 sources: S5, S14, S16]
    - Why missed: builders style the rest state only.
    - Fix: rest, pressed (or hover), focus-visible, disabled for every interactive element (S16).
    - Check: tab or tap through every control and watch each state.
22. **Haptics with meaning, sparingly.** [2 sources: S19, S22]
    - Why missed: silent taps on web builds, or a buzz on every tap.
    - Fix: Apple's system patterns by their documented meaning (success, warning, error; selection while a value changes); "Avoid overusing haptics"; match haptic strength to the animation; "Make haptics optional" (S22).
    - Check: list each haptic and the outcome it confirms.

### States

23. **Design the unhappy path: loading, empty, error, offline, permission denied, success.** [6 sources: S7, S10, S14, S15, S21, S16]
    - Why missed: demos always have data and a good network. "Users forgive a slow operation more often than an unclear operation" (S15).
    - Fix: each state says what happened and offers a next step; "Don't show fabricated data" (S21). Never show the empty state while the first load is still running (expo-native-ui).
    - Check: fresh install, airplane mode, deny a permission, zero items, 500 items.
24. **Skeletons for predictable layouts, staged progress for long work.** [2 sources: S15, S16 + snippets: LogRocket, Ramotion]
    - Why missed: one spinner for everything.
    - Fix: skeleton shaped like the incoming content when data usually arrives in "under a few seconds"; staged copy for uploads ("Preparing", "Uploading 42%", "Posted") (S15).
    - Check: throttle the network; does the screen keep its shape while loading?

### Copy

25. **Real words in the build, and fewer of them.** [6 sources: S2, S5, S9, S10, S16, S17]
    - Why missed: placeholder value props ("Empower your team to unlock productivity", S17).
    - Fix: write the copy before or with the screen; "If a paragraph can be a sentence, I make it a sentence" (S5); no line starting with Empower, Unlock or Transform; at least one specific claim (S17). Apply the copywriting skill's AI-tell list.
    - Check: swap test on every headline; grep for the hype-verb list.
26. **Specific proof, never stand-ins.** [2 sources: S16, S17]
    - Why missed: "Jane Doe", "Acme Inc.", "10,000+ users".
    - Fix: real names and exact figures, or nothing (S16).
    - Check: grep for Lorem, Doe, Acme and round "+" numbers.

### Imagery

27. **Real product, real photos; no abstract blobs or stock mockups.** [4 sources: S1, S2, S14, S16]
    - Why missed: models fill heroes with gradients, 3D blobs and stock people.
    - Fix: "real screenshots instead of stock mockups" (S2); images that show the product or carry meaning (S16); imagery that serves one concept (S1).
    - Check: does every image fit the topic it sits next to?
28. **One illustration system, or none.** [1 source: S16]
    - Why missed: mixed generated illustration styles from different prompts.
    - Fix: one style for all illustrations, chosen once.
    - Check: put all illustrations side by side.

### Native feel (mobile)

29. **Use the platform's own patterns.** [3 sources: S12, S19, S22]
    - Why missed: web builders (Lovable is "focused on web applications") produce web patterns in a phone frame (S19 context).
    - Fix: swipe back, native sheets, bottom-reach controls, context menus, system controls (switches, pickers play haptics by default, S22). "Let people swipe to navigate back or initiate actions in a list row" (S12).
    - Check: try to swipe back every screen and swipe down every sheet.
30. **It must feel native, not only look it.** [2 sources: S19, S12]
    - Why missed: "The scrolling catches a bit", "The keyboard takes a beat too long to come up", a transition that "smells like the web" (S19).
    - Fix: native navigation stacks and transitions, virtualized lists, keyboard-aware forms. Apple Guideline 4.2 asks for more than "a repackaged website" (snippet).
    - Check: scroll a long list on an older phone; open the keyboard on every form.

### Performance

31. **Never lose the user's work.** [1 source: S15 + snippets]
    - Why missed: drafts live only in memory until the request succeeds.
    - Fix: cache drafts before the network call; queue actions offline with a pending state. "A slow app is annoying; an app that loses work feels broken" (S15).
    - Check: type, go offline, kill the app, reopen.
32. **Optimistic UI for low-stakes actions only.** [1 source: S15 + snippets]
    - Why missed: either everything waits on the server or everything pretends.
    - Fix: optimistic for likes, saves, follows; never for payments, destructive or security actions; on failure revert and explain the next step (S15).
    - Check: make the request fail on purpose; does the UI revert with a message?
33. **First screen loads only what it needs; launch screen matches it.** [1 source: S15]
    - Why missed: everything fetched up front.
    - Fix: minimum data for a useful first frame, hydrate the rest; launch screen resembles the first screen (S15, quoting Apple).
    - Check: cold start timing and a visual jump between launch screen and first screen.

### Accessibility

34. **44 pt targets, labels and contrast are part of "pro".** [4 sources: S12, S14, S18, S21]
    - Why missed: icon-only buttons with no name, small chips.
    - Fix: "44px touch targets, AA contrast, prefers-reduced-motion" in every prompt (S14); screen reader and keyboard pass on key flows (S21).
    - Check: VoiceOver walk of the main path; measure the smallest tap target.
35. **Dynamic Type and appearance changes.** [1 source: S12 + snippets]
    - Why missed: fixed font sizes and tight line heights.
    - Fix: semantic text styles that scale; layouts reflow instead of truncating essential text (snippets); "Adapt seamlessly to appearance changes like device orientation, Dark Mode, and Dynamic Type" (S12).
    - Check: largest accessibility text size, every screen.

### Process and prompting

36. **The fix is a file, not a prompt.** [7 sources: S4, S7, S8, S9, S14, S18, S1]
    - Why missed: chat instructions fade in long sessions. "The fix for AI design is not a better prompt. It's a file" (S4).
    - Fix: a design.md (tokens, type scale, spacing, radius, components, do/don't rules) in the builder's standing slot: Lovable Project Knowledge, Bolt Knowledge, Replit `replit.md` at the root, Cursor rule file, CLAUDE.md pointer (S4). S1's counterpoint: a file alone "won't cut it" without critique rounds.
    - Check: after a long session, ask the builder to audit its last screen against the file.
37. **Concrete references and anti-examples beat adjectives.** [7 sources: S2, S4, S7, S13, S14, S18, S9]
    - Why missed: "premium", "clean and modern" give the model nothing. "Concrete references outperform a page of aesthetic adjectives" (S7).
    - Fix: one reference that matches the feeling (S4), competitors in your category (S13, S18), approved screens plus failures (S7). Borrow structure, not branding: "Steal the ratios, not the wardrobe" (S4). S1 warns that copying admired apps alone does not make you unique.
    - Check: the squint test: can someone name the reference? Then you copied too closely.
38. **First output is a draft; iterate in named passes.** [7 sources: S1, S2, S8, S10, S14, S18, S5]
    - Why missed: people ship generation one.
    - Fix: "treat the first generation as a draft, not a deliverable" (S2); give feedback in design vocabulary (contrast, hierarchy, alignment, proximity, repetition, balance, white space) (S1, S18); "Iterate in passes instead of re-rolling" (S14).
    - Check: is there a v1 vs v2 comparison for every key screen?
39. **Render it and look before calling it done.** [5 sources: S1, S4, S7, S8, S11]
    - Why missed: the model "has no eyes (yet)" (S1). "A UI change is not done until you have seen it rendered" (S8).
    - Fix: screenshot every screen and paste it back for critique; reverse squint test: ask a fresh chat "Which AI app builder made this?" (S4).
    - Check: a screenshot exists for every screen and state, phone and desktop.
40. **Enforce with automated checks, and don't swap one default for another.** [4 sources: S7, S11, S17, S6]
    - Why missed: rules drift; and "anti-slop" prompts land on the next cliché (Anthropic saw models fall back to Space Grotesk, S6; "replacing one default look with another", unslop snippet).
    - Fix: lint banned classes and raw values (S17), accessibility checks and visual regression tests (S7); deterministic DOM checks like S11's.
    - Check: CI or a pre-ship script fails on a banned value.

---

## 2. Prompting AI builders for pro UI (14 patterns)

Use with any builder. Keep the standing rules in the design file (pattern 1) and the request short.

1. **Standing design file.** [S4, S7, S14]
   "Read design.md before any UI work and follow it for every screen. If something you need is missing from it, ask me before inventing it."
2. **Purpose first.** [S13, S18, S21]
   "This screen's job: a returning user saves one item in under 10 seconds. The primary action is Save. Everything else is secondary."
3. **Context block before the request.** [S14, S21]
   "Target: [real reference app or URL]. Conventions: use our tokens and components in [files], never hard-code hex or px. Density: low. Scope: this one screen only."
4. **Design first, then code.** [S18, S21, S2]
   "Before writing code, describe three layout directions for this screen in plain words. Wait for my pick." (Lovable's own version: "Describe three directions for the hero section before you build anything", S9.)
5. **Screenshot to design system.** [S4, S14]
   "Turn this screenshot into a design.md: every color with a name and hex, fonts and sizes, spacing scale, radius, shadows, and do/don't rules I can check by looking. Do not copy their logo or brand, only structure and rhythm."
6. **Forbid the defaults by name.** [S6, S14, S16, S17]
   "Avoid: Inter, Roboto, system fonts; indigo or purple; gradients; glassmorphism; glows; emoji icons; three equal feature cards; centered stacked hero; rounded-2xl with shadow-lg on every card."
7. **Exact scales, not adjectives.** [S6, S14, S18]
   "Type scale 13/16/20/28/44 with display at weight 800 and body at 400. Spacing on a 4 pt grid: 4, 8, 12, 16, 24, 32, 48. Radius: 6 for inputs, 12 for cards, full for chips. One accent: [hex], only for the primary action."
8. **Lock the palette.** [S18]
   "Never invent new hues outside the supplied palette unless asked. Map each color to a role: background, surface, text, muted text, accent, error."
9. **Ask for every state.** [S14, S21, S15]
   "Implement loading, empty, error, offline, permission-denied and success states. Each says what happened and offers a next step. Don't show fabricated data."
10. **Gap report.** [S21]
    "List every state, interaction and component you built. Then list the states, validations and accessibility behaviors you did not build, and why."
11. **Accessibility in the same line.** [S14, S18]
    "44 pt touch targets, WCAG AA contrast, labels on icon-only buttons, Reduce Motion respected, text scales with system size."
12. **Reuse, don't reinvent.** [S18, S8]
    "Reuse existing components where possible. No inline styles. No new colors, fonts or spacing values. Use these component docs; do not make up props or variants."
13. **Critique with a screenshot.** [S1, S18, S4]
    "Here is a screenshot of what you built. Check it against hierarchy, contrast, alignment, proximity, repetition and white space. List every failure, then fix them one at a time."
14. **Deltas, not re-rolls.** [S14, S4]
    "Same screen, but denser rows and a sticky filter bar." And when it drifts: "Stop. Re-read design.md. Audit the last screen against its color list and fix what doesn't match."

Tool dialects (S14, S4): v0 works best one component at a time (name the shadcn primitives); Lovable wants a full product brief and keeps rules in Project Knowledge; Replit reads `replit.md` at the project root; Cursor and Claude Code want @-mentions of real files and tokens.

---

## 3. Pre-ship audit (20 items)

Tick each on a phone-width render and a real device. Any "no" goes on the fix list.

1. Swap test: with a competitor's logo, would this screen still make sense? (should be no)
2. Reverse squint: a fresh AI chat cannot name the builder from a screenshot.
3. Font is a deliberate choice, not Inter/Roboto/system by default; display vs body contrast is obvious.
4. One accent color, used only for the primary action; no stock purple/indigo gradient.
5. Distinct radius and spacing values per screen fit on one hand; every value comes from the tokens.
6. One icon set, one stroke weight, zero emoji in controls or headings.
7. No card inside a card; groups separated by space.
8. One primary action per screen; it wins the blur test.
9. Layout is driven by the content, not hero plus three equal cards.
10. Loading, empty, error, offline and permission-denied states exist and say what to do next.
11. Skeletons keep the screen's shape while loading; no spinner held open for show.
12. Every control has pressed, focus and disabled states; nothing does nothing.
13. Motion only on state changes, under 300 ms; Reduce Motion path works.
14. Haptics only on meaningful outcomes, using system patterns.
15. Copy: no hype verbs, no "it's not X, it's Y", no lorem, no Jane Doe, no round "+" stats, no em dashes.
16. Images are real (product, user or on-topic photos); no blobs, no stock mockups.
17. Dark mode checked screen by screen: elevated surfaces, readable accents, no harsh pure white text walls.
18. VoiceOver names every control; smallest tap target is at least 44 pt; body text passes AA contrast.
19. Largest Dynamic Type size: nothing essential clipped or overlapping.
20. Native feel on a real phone: swipe back, sheets swipe down, long lists scroll smoothly, keyboard is fast, work survives going offline.

---

## 4. What the community says

Most-cited tells across all sources and community threads (count of the 23 full sources):
1. Purple/indigo gradients and default Tailwind colors [7]
2. Centered hero plus three equal icon cards [7]
3. Inter (or Roboto, Geist) everywhere [7]
4. Generic hype copy and placeholder content [6]
5. Missing empty, loading and error states [6]
6. Same rounded card with soft shadow everywhere [5]
7. Emoji or lucide icons [5]
8. Glow and glassmorphism [4]
9. Stock or abstract imagery [4]
10. Web feel on a phone (scroll, keyboard, transitions) [2, plus App Store 4.2 context]

Quotes:
- "These alleged vibe coded websites look identical to all the tech startup websites of the 2010s." (lispisok, [Hacker News](https://hn.svelte.dev/item/45622944))
- "These are the style of sites LLMs create when you ask not to use any component libraries." (cube00, [Hacker News](https://hn.svelte.dev/item/45622944))
- Two friends' launches had "the same identical and unmistakable AI design with pills and tags and highlights." (nlh, [Hacker News](https://hn.svelte.dev/item/45622944))
- Bootstrap also made sites look alike at first, until developers learned to make it their own. (madrox, paraphrased, [Hacker News](https://hn.svelte.dev/item/45622944))
- 22% of 1,590 Show HN sites showed 4+ AI design patterns; "A single pattern doesn't necessarily make a site AI-generated." ([Adrian Krebs](https://adriankrebs.ch/blog/design-slop/))
- The model "regresses hard to the mean of its training data. The mean of all web UI is Tailwind defaults and a violet gradient." (Product Hunt commenter, via search summary, not opened)
- "The shared library is not the problem. Starting from a blank page is." ([GeekyAnts](https://geekyants.com/blog/why-everything-your-ai-builds-looks-the-same))
- "Ask what context the model is missing, and go supply it." ([Jean Galea](https://jeangalea.com/ai-ui-looks-generic/))
- "AI tools optimize for competence, not craft." ([Oleh Volostnykh](https://dev.to/olehvolos/users-can-tell-when-your-ui-was-ai-generated-and-they-dont-like-it-33kn))
- "Trust erodes without anyone raising a complaint." ([Built In](https://builtin.com/articles/ai-design-slop-era))
- "Sand it, feel the grain, get a splinter, sand again." ([blode.co](https://blode.co/writing/you-dont-have-to-make-ai-slop))
- Counterpoint: "Generic is actually appropriate" for internal tools and prototypes. ([Oleh Volostnykh](https://dev.to/olehvolos/users-can-tell-when-your-ui-was-ai-generated-and-they-dont-like-it-33kn))

Limits: Reddit could not be fetched (the fetch tool is blocked from reddit.com) and search returned no r/vibecoding, r/lovable, r/replit, r/SaaS or r/iOSProgramming threads; no X/Threads post came back either. Community voice here comes from Hacker News, Product Hunt, Lemmy and Indie Hackers (the last three via search summaries). Apple's Guideline 4.2 wording came via a search summary; recheck Apple's live page before quoting it.

---

## 5. Sources (read in full)

- S1 [Expo: How to apply professional design principles in AI app development (Nicolas Solerieu, Jun 23, 2026)](https://expo.dev/blog/how-to-apply-professional-design-principles-in-ai-app-development): eight design principles as the vocabulary for screenshot critique rounds; white space "is the brand promise."
- S2 [MindStudio: How to make your AI-generated website not look vibecoded (Oct 23, 2026)](https://www.mindstudio.ai/blog/avoid-vibecoded-landing-pages): first generation is a draft; feed real brand materials and screenshots.
- S3 [DEV, kiwibreaksme: Why AI-generated UIs look off](https://dev.to/kiwibreaksme/why-ai-generated-uis-look-off-and-the-one-principle-that-fixes-it-4j20): one value per design axis, as tokens; nested radius formula.
- S4 [Robots on Payroll: How to avoid that vibe coded look (Jul 21, 2026)](https://robotsonpayroll.substack.com/p/how-to-avoid-that-vibe-coded-look): screenshot to design.md; where each builder stores standing rules; reverse squint test.
- S5 [blode.co: You don't have to make AI slop (Apr 30, 2026)](https://blode.co/writing/you-dont-have-to-make-ai-slop): cut copy, distinctive type, 0.2 to 0.3 s motion, finishing details.
- S6 [Anthropic: Improving frontend design through Skills (Nov 12, 2025)](https://claude.com/blog/improving-frontend-design-through-skills): fonts and palettes to avoid, 3x size jumps, models drift to the next cliché.
- S7 [GeekyAnts: Why everything your AI builds looks the same (Aug 19, 2026)](https://geekyants.com/blog/why-everything-your-ai-builds-looks-the-same): semantic tokens, standard components, examples and anti-examples, automated checks.
- S8 [Jean Galea: Why AI-generated UI looks generic (Jun 13, 2026)](https://jeangalea.com/ai-ui-looks-generic/): supply missing context; real component registry; see it rendered.
- S9 [Lovable docs: Design guidance](https://docs.lovable.dev/features/design-guidance): name a style direction; real words; ask for three directions first.
- S10 [DEV, Oleh Volostnykh: Users can tell when your UI was AI generated](https://dev.to/olehvolos/users-can-tell-when-your-ui-was-ai-generated-and-they-dont-like-it-33kn): replace color, radius, font first; design trust moments by hand.
- S11 [Adrian Krebs: Scoring Show HN submissions for AI design patterns (Apr 20, 2026)](https://adriankrebs.ch/blog/design-slop/): 1,590 sites, deterministic DOM checks, 22% high-pattern.
- S12 [Apple HIG: Designing for iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios): limit controls, adapt to Dark Mode and Dynamic Type, swipe back and list-row actions.
- S13 [ice-ice-bear: Three design principles that strip the AI smell (Apr 15, 2026)](https://ice-ice-bear.github.io/posts/2026-04-15-vibe-coding-design/): strip everything, start from competitor references, state the purpose.
- S14 [Superdesign: UI design prompts library (2026)](https://superdesign.dev/blog/ui-design-prompts): context block, "Avoid" lines, states add-on, tool dialects.
- S15 [Dopebase: How to improve perceived performance in mobile apps (Beniamin Marcu)](https://dopebase.com/blog/perceived-performance-mobile-apps): every async state designed, skeletons, staged progress, selective optimistic UI, never lose work.
- S16 [Laith0003 ux-skill: Anti AI slop ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list): about 70 banned patterns, each with a replacement; timing ranges.
- S17 [DEV, Alan West: How to fix the AI-generated look in your frontend](https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh): replace (not extend) Tailwind colors; ESLint rule banning default classes.
- S18 [PostHog: An engineer's guide to vibe design (Lior Neu-ner, Jun 16, 2025)](https://newsletter.posthog.com/p/an-engineers-guide-to-vibe-design): structured brief, locked palette, WCAG in the prompt, six-principle critique.
- S19 [GoodBarber: What vibe coding tools forget to tell you about mobile apps (Jun 16, 2026)](https://www.goodbarber.com/blog/what-vibe-coding-tools-forget-to-tell-you-about-mobile-apps-a1530/): web feel on phones: scroll, keyboard, transitions. (Vendor post.)
- S20 [Hacker News thread on vibe-coded.lol](https://hn.svelte.dev/item/45622944): community recognizes the look; Bootstrap-era parallel.
- S21 [925 Studios: Vibe coding workflow for designers (2026)](https://www.925studios.co/blog/vibe-coding-for-designers-1): intent first, states prompt, gap report prompt, ownership boundary.
- S22 [Apple HIG: Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics): system patterns by meaning, avoid overuse, make haptics optional.
- S23 [Built In: AI makes bad design look good enough (Tanya Donska, Nov 25, 2026)](https://builtin.com/articles/ai-design-slop-era): slop is "technically correct but devoid of specific identity"; costs show in churn, not reviews.

Seen in search summaries only (not counted): Material Design dark theme (#121212, lighter surfaces for elevation), LogRocket and Ramotion on skeletons, Impeccable skill (audit/polish commands, deterministic detector), unslop-ui skill, AI Engineer World's Fair talk on design taste, Lemmy and Product Hunt comments, Toptal and Zeplin on dark mode.
