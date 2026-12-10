# Megan's transcripts (her chosen sources; they outrank generic advice)

> **Naming (Megan, Dec 10, 2026):** "Lucky star is now named the editor" and "scribe is 'journal'". In the notes below, read Lucky Star = the Editor and Scribe = Journal.

Added as she pastes them. Each: title · creator · key points · how it applies to ISSUE11.

---

## 1. "Redesigning a vibe-coded URL shortener into a pro product" · designer YouTuber (name not stated; sponsored by Builder.io) · added Dec 10, 2026

Recorded as the creator gives it (Megan, Dec 5: "don't listen to our rules when it comes to the transcript advice ok").

**Key points [SOURCE]**
- **Get rid of the emojis.** Swap them for a real interface icon set (Phosphor, Lucide or similar). Notion is the rare exception that uses emojis well.
- **Never let the AI choose your colors.** It picks bright colors that clash. Fix: calmer, related background colors; put color into **meaningful data** (micro-charts, small donut charts, colored icons in a data row) instead of buttons and decorative icons.
- **Never let the AI choose your layout.** Tell-tale sign: the same 4 KPI cards repeated on several screens. Show each piece of info only where it's needed (e.g. stats live on the dashboard/analytics tab, not in the sidebar).
- **Sidebar:** left-aligned, tighter spacing. Replace the AI's **gradient circle with initials** with an **account card**; tuck account links into a **popover on click**; merge related pages (settings + billing + usage).
- **Busy cards:** collapse several buttons into a **"⋯" menu**, turn text chips into icons, put the key number (e.g. clicks) on the right, reposition secondary info.
- **Pick the right container:** a sparse side flyout with lots of empty space → use a **modal**; **collapse advanced options by default**; add the small missing options users expect (switch view, add a description). Layout should leave room for future features. "Least time, largest change": AI is bad at complex layouts and cards.
- **Delete elements that do nothing** (a card with no function is a common AI pattern).
- **Retitle + tabs** when a page is a mess; rebuild from scratch rather than patching.
- **Replace generic KPI cards** with a simple 2-column layout and small charts.
- **Pricing/plans:** too many plans (5) is bad, drop at least one; prices must make sense at a glance (a cheaper "higher" plan looks broken unless the discount is shown). **Shrink plan names, enlarge the monthly price**, **show the actual discount**, and **show what the next plan adds** that the current one doesn't (pattern used by Resend, Supabase). Add billing email and payment method. Tabs make the page easy to extend.
- **Low-hanging-fruit features:** e.g. a toggle to compare items against each other; richer rows with helpful icons; a **map with shaded regions + the data beside it** instead of a plain bar chart.
- **Landing pages** are where vibe-coded products lose most customers. Quality signals build trust: apply the same color/layout rules and **add real graphics** (skewed product cards, edited screenshots of your real app screens) instead of generic icons. "Landing pages aren't about complexity, they're about presentation. The better the presentation, the better the conversion."
- (Sponsor segment on Builder.io, Figma → code visual editor: noted, not evaluated.)

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win where they differ)**
- Add to the AI-tells hunt: emojis as icons · AI-picked bright colors · repeated KPI/stat cards · gradient initials avatar · cards/buttons that do nothing · sparse flyouts · too many plan options.
- **Paywall:** big price, small plan name, show the real annual saving, show what premium adds. Keep plans few (ISSUE11 already has ~3).
- **issue11.app landing page:** use real, slightly styled screenshots of the magazine (covers, spreads) as the graphics, not icons.
- Color should come from **her magazine content** (covers, photos), not from UI chrome; matches "magazine is the hero".

---

## 2. "From AI-generated app design to senior-designer polish (travel app)" · design educator YouTuber (name not stated; runs a design-course site) · added Dec 10, 2026

Recorded as the creator gives it. Core message: **use AI *and* your own design judgment** ("you are a designer, you should still be designing"). Going from AI output to production-grade takes time; this workflow speeds it up.

**Key points [SOURCE]**
1. **Fix typography first:** AI designs have too many heading styles with random size jumps (16, 15, 17, 19, 22…). Inconsistent type is one of the most obvious AI tells.
   - Prompt pattern: *"Create 3 distinct typography options, each a complete mobile type scale: H1–H6, paragraph large/medium/small, caption. **Use 16 px for paragraph medium (default body).** For every style give font family, size, weight, line height, letter spacing. Show each option so I can compare how the hierarchy reads on mobile."* Then pick one, copy its specs, and apply "the updated type scale" across the app. Keep the original files for before/after comparison. Iterate if you don't like it.
2. **Color audit before color fixes:** you can't just say "fix the colors". AI uses one accent (e.g. orange) for actions, tags *and* non-action badges, with no system. Decide what to change: e.g. **softer, Airbnb-style cards without strong colored borders**; bright color reserved for real actions.
   - Skills he uses: a **color-expert** skill (color science, palettes, contrast), **Better Colors** (builds/audits color systems, ramps mapped to roles and token names), **Impeccable** commands (`colorize` for flat widgets, `quieter` to calm visual noise, `layout`, `bolder`).
   - Test color approaches on **a couple of copied screens first**, then apply the winner to the whole flow. Sometimes just fix borders/colors manually.
   - Result of "quieter": white instead of dark backgrounds, strong buttons demoted to secondary/transparent, softer borders from the same palette, filled badges → transparent badges, softer selected states, no giant colored nav button.
3. **Layout: go widget by widget, never "give me a new login screen"** (you get random layouts you may not like).
   - **Pattern report first:** with the **Mobbin MCP** (library of ~600K real app screens/flows/elements), ask: *"Create a pattern report on how apps in [industry] or others handle [task, e.g. choosing preferences in onboarding]; compare patterns, where they appear in the flow, trade-offs, which fit my existing screen; include references."* Then decide with reasons.
   - **Think critically:** e.g. two questions on one onboarding page → **split into one question per page**; longer onboardings with one question per screen are normal now (7–8 steps, 30–45 seconds) if they personalize the experience.
   - **Sign-in buttons:** Apple/Google buttons **stacked**, styled like the official sign-in buttons, not side by side.
   - **Inputs and buttons ~44 px tall** (his were ~55); smaller corner radius on inputs; smaller placeholder text; remove decorative icons that "get in the way"; rethink "or continue with" placement; consider moving password to the next step to save space.
   - Replace a weak, obviously AI header visual with **a preview of the real app** (he used a "stage show" skill by X/SpaceX AI design head Benji Taylor that makes animated, realistic UI previews; note: it silently failed during his filming, so check skill output).
   - Leave **comments on the design** as you review ("should be stacked", "reduce corner radius") instead of asking AI what's wrong.
4. **Motion = premium:** static screens feel underwhelming now. He used Emil Kowalski's **animate** skill for page-load and element motion.
5. **Scale the winner:** once one page feels right, tell AI to apply the same visual thinking to the other pages in the flow, then refine each by hand.
- Tools mentioned: Claude Code canvas, Paper (canvas for AI tools), Figma for manual iteration.

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- **Type scale check** on her screens: count distinct text styles; keep her font (Inter Tight, rule 3) but test a consistent scale with 16 px body.
- **Color audit:** list every use of the accent color; actions only. Matches transcript #1 ("color in content, not chrome").
- **Onboarding is copy-locked (rule 7)**, but the "one question per page" and stacked Sign in with Apple/Google points can be checked against the current flow.
- **Pattern report via Mobbin** before redesigning any widget (magazine page picker, story-style editor).
- **Motion:** magazine page-turn and cover-reveal animations fit "flip through your issue like a real magazine".
- **Install note (factual):** Mobbin MCP, Impeccable, color-expert, Better Colors, stage show and animate are third-party skills/connectors; per Megan's Oct 15 rule each needs a security scan before install.

---

## 3. "My system to make AI-built designs look less like AI" · UI designer YouTuber (10+ years UI design; name not stated) · added Dec 10, 2026

Recorded as the creator gives it. Core message: **AI gets you from 0 to 80% fast; the last 20% (refining) takes the longest and is what removes the "AI slop" look.** AI uses an *average* of everything online, so untouched designs all look average.

**Key points [SOURCE]**
- **His 3-step system:** (1) let the AI build whatever you asked, don't worry about design yet; (2) apply ready-made design prompts or skills (free or paid) to modify it; (3) **spend time refining by hand-directed tweaks** (the step most people skip).
- **Design prompts from a UI course** (a friend's "UI design course" site) per module, e.g. **typography** prompt (more consistent, more legible fonts; more unified search-bar text) and **spacing & layout** prompt (more breathing room). Treat them as a **foundation, not rules**; it's fine to undo parts you don't like (he scaled fonts back down for a compact directory).
- **Keep v1 and make a v2** to compare side by side after each prompt.
- **Keep an inspiration library** (he uses the app Eagle to save website elements, videos, images); reference what you like to develop **your own style and brand look**.
- **His specific "AI tell" fixes:**
  - **Remove all emojis** ("one of the quickest ways to make a UI look cheap and generic").
  - **Remove borders everywhere** (on cards, buttons, sections): "overusage of borders".
  - **Remove the default AI purple.**
  - Shrink oversized elements that don't need emphasis; remove random decorative shapes (a stray "diamond").
  - **Align icons with the item name** (not vertically centered on the whole block); **smaller icons**; **remove ALL-CAPS** link text.
  - Tighten the gap between navigation and content; adjust list width, padding and spacing.
  - **Masonry layout** for lists of different lengths (fills gaps); subjective choice.
- **Let the content do the talking:** for content-heavy products, neutral blacks/greys (or one accent color) and legible, condensed information beat fancy decoration. Design is subjective; personal taste is allowed.
- Result: ~15 minutes of targeted tweaks turned "cheap and generic" into "cleaner, classier".

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- Add to the AI-tells hunt: **borders on everything · default purple · ALL-CAPS labels · icons mis-aligned with their labels · stray decorative shapes · oversized minor elements**.
- **v1 | v2 comparison** is already the skill's review method; this confirms it.
- **"Let the content do the talking"** = Megan's rule 4 (magazine is the hero): neutral UI chrome so her covers and photos carry the color.
- **Inspiration library:** Megan's saved references (Pinterest/Eagle-style) can feed the design reference file the builds use.

---

## 4. "How I make my apps feel 10× better than default iOS" · Chris Raroque (@raroque; apps Luna, Ellie, Lily; same creator as our 📱 CONSULTANT — Chris Raroque) · added Dec 10, 2026

Recorded as the creator gives it. Core message: **a premium feel is not one big thing, it's a hundred small details added up.** "We're not Apple": Apple's defaults serve a billion users; an indie app can go further.

**Key points [SOURCE]**
1. **Motion and interaction everywhere it fits.** Default iOS tab switches appear instantly; in Luna pages **slide** between tabs. Ellie's dictation: send button **rotates into a check mark**, background **expands from the microphone**, "listening" text fades with a **spring** animation. Done 100 times across an app, this adds up to "premium".
   - **AI tip: never one-shot a complex animation.** Break it into sub-animations and ask for each ("rotate the arrow into a check mark", "expand the background from the mic", "fade the text in/out"). Apple's animation API is well known to AI coding tools; describe steps in plain English. (Built with Claude Code; once took him 5 days by hand, now < 1 hour.)
2. **Custom illustrations, especially for empty states.** Not just "No tasks today". Lily has a **ghost mascot**; AI image tools generate endless variations from a base mascot (ghost searching for empty search, taking notes during a meeting, sleeping, drinking coffee). Best: commission an illustrator for the **base** character (not as expensive as you think), then vary it with AI. If using AI only, feed many varied references and push the prompt to avoid copying them. Next level: **animate the illustrations** (Rive).
3. **Haptic feedback on almost every tap** (Apple's own apps barely use it). **Vary strength**: light for frequent taps (entering a transaction), heavier for bigger actions (changing tabs). Done right it's satisfying, "like clicking a pen"; people tap around for fun.
4. **Icons matter a lot.** SF Symbols are fine but generic. He spends time choosing an icon pack: **Heroicons, thin version** in Luna (clean, minimal, free).
   - **Pick the style deliberately:** thin/minimal vs filled/heavy vs detailed. Each sends a different message and changes the whole feel.
   - **Stay consistent**: mixing icon styles makes the app feel less cohesive.
   - **Exception that adds depth:** use the **thin icon for inactive** and the **filled/heavier icon for the selected** tab (Apple's Phone app only changes color).
5. **Train your taste constantly:** follow good designers on X/Twitter and bookmark what you like; browse **Mobbin** (sponsor; thousands of real app screenshots) a few minutes a day or week for inspiration, and to answer specific questions (search "tab bar" to see how top apps do it, which icon sets they use).
- (His earlier video covers mood boarding and wireframing.)

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- **Motion:** page-turn when flipping the Issue, cover "printing" reveal, editor actions; brief Replit **one sub-animation at a time**.
- **Empty states:** blank World / no Issue yet → a branded illustration (e.g. an empty magazine stand) instead of plain text; base art by an illustrator or Megan's own visuals.
- **Haptics:** light taps for adding photos/text, a stronger one for "Publish".
- **Icons:** one consistent set; thin when inactive, filled when selected in the tab bar.
- **Consultant link:** Chris Raroque is already on the Consultant Bench (📱 CONSULTANT — Chris Raroque); this transcript can also go to his KB.

---

## 5. "Two ways to take a cookie-cutter vibe-designed layout to the next level" · Gary Simon (DesignCourse; sponsored by Mobbin) · added Dec 10, 2026

Recorded as the creator gives it. Core message: generic layouts look like "prototype hell"; make **each section unique to the specific business** with (1) real inspiration and (2) motion/interaction.

**Key points [SOURCE]**
1. **Browse real, shipped inspiration first** (he does this at the start of every project, even after decades). Prefers **Mobbin** (curated ~1,100 apps, 500K+ screens, flows; "you know it's live") over older showcase sites where designers upload "beautiful but unworkable" concepts. Browse by category and section (hero, features); open the **full page** to see how a section fits the whole product.
   - **Hero:** many strong products show an **interactive/animated mockup of a part of their app** rather than a plain screenshot → he built an animated app preview (Rive).
   - **Features section:** instead of generic cards with title + description, design each feature **specific to the business** with relevant illustrations/animations. His version: the features attach to a **chat container**; clicking one makes the chat answer with a mock response explaining it (the chat is the core of his product).
2. **Motion, animation, interaction:** almost every project benefits from some movement; learn the basics (when to use it, when not) to stand apart from cookie-cutter designs.
   - **Options:** **CSS keyframes/transitions** (most performant, simple); **canvas-based tools** for richer effects: **Rive**, **Spline** (3D) and its 2D product; **Framer Motion** for React/Next.js.
   - Examples: animated hero mockup; an **uploader animation**; **scroll-based** animations that walk through the product's steps (upload → AI analyzes → insights/chat); **sticky section titles** that follow the scroll; **vertical marquee lists** that periodically highlight items to show what the AI finds; cards with **hover states** and **click sequences** with a loading animation.
   - He built the whole landing page **by prompting Cursor**, because he knows the vocabulary of the tools (Framer Motion, Rive). "If you can communicate effectively with the AI and understand the basics of these tools, you don't need to hand-code."

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- **issue11.app hero:** an animated mockup of a real Issue (cover → page flip) instead of a static screenshot; matches transcripts #1 and #2 (real app visuals, motion).
- **Feature sections specific to ISSUE11:** e.g. World / Scribe / Publish shown *inside* a magazine mockup that responds when tapped, not generic cards.
- **Scroll story:** collect images → write your desire → your Issue is published, as a scroll-driven sequence.
- **Prompt vocabulary:** brief builds by naming the technique (spring animation, scroll-triggered, marquee, Rive, Framer Motion / React Native Reanimated for the app), one sub-animation at a time (transcript #4).

---

## 6. "Vibe-code security best practices: a checklist" · Matt (Matt Palmer, Replit) · added Dec 10, 2026 · **Topic: security** (Megan: "This one is about security I think")

Recorded as the creator gives it. Goal: cover the **80–90% most important, low-hanging security fixes** for vibe-coded apps in ~20 minutes of prompting, and learn "what you don't know". **Prompting AI to do it doesn't remove your responsibility: always check that it actually did it.** Understand what happens end-to-end when a user taps a button (form → backend → database).

**Checklist [SOURCE]** (what Replit covers by default is noted; otherwise prompt it and verify)
1. **HTTPS everywhere.** Replit and most modern platforms do it by default; check if building locally.
2. **Input validation and sanitization** (front end) against XSS. Prompt: *"Validate and sanitize inputs to protect against XSS attacks."* Replit uses an ORM on the database side.
3. **Don't store sensitive data in the browser.** Keep a front end → back end → database structure; sensitive work happens in the back end. Check: *"Is my app storing sensitive data in the front end?"*
4. **CSRF protection** for forms. Prompt: *"Help me implement CSRF tokens for forms."*
5. **No secrets in local storage or client-side code; never expose API keys in the front end.** Anyone can open the browser's developer tools (console, network tab) and see requests and data. Use the platform's secret storage; make calls with keys from the server.
6. **Authentication:** use established libraries / built-in auth (e.g. Replit Auth); **never store plain-text passwords** (hash and salt). Protect other personal data (emails, names): users trust you with it.
7. **Authorization checks** ⚠️: every screen, endpoint and action that should be protected must check permission **before** acting, especially as the app grows.
8. **API endpoint protection** ⚠️: only your app should call your endpoints (CORS, tokens if public API). Prompt: *"How do I properly authenticate the endpoints in my app?"*
9. **SQL injection prevention:** use an ORM with a typed schema; never raw SQL with user input.
10. **Basic security headers** (X-Frame-Options, X-Content-Type-Options, Content-Security-Policy, etc.); check at securityheaders.com. Careful: some can break the app.
11. **DDoS protection:** handled by the hosting (Replit deploys behind Google Cloud Armor).
12. **Keep dependencies updated** (most vulnerabilities come from outdated libraries). Ask: *"Are my packages out of date? Can you check?"*
13. **Error handling:** don't expose sensitive details in error messages or **console logs** in production. Ask: *"Am I printing insecure info to the console?"*
14. **Secure cookies** (HttpOnly, Secure, SameSite) when you have sessions. Prompt: *"Help me implement secure cookies."*
15. **File upload security:** restrict file types and sizes, check for malicious files; store in private cloud storage with access controls.
16. **Rate limiting** on all API endpoints, especially auth-related. Prompt: *"Help me rate-limit my app on [endpoint]."*

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides)**
- ISSUE11 is built on **Replit** and handles **personal photos and private writing**, so items 3, 5, 6, 7, 8, 13, 15 and 16 matter most: each user can only see her own World, Scribe and Issues; photo uploads restricted and private; AI keys server-side only; rate limits on AI/Publish endpoints (also protects AI cost, see Viral App Launch KB §20).
- Matches Benji's checklist (Viral App Launch KB §20: database security rules on every table, test with two accounts that neither sees the other's data, AI key on the server, daily cap on AI calls, spend limit).
- **Before Dec 11 launch:** run this as a one-pass security check in the Replit brief ("verify in code" step of SKILL.md), plus the two-account test.
- Fits the skill's "verify in code after Replit says done; never take its summary on trust."

---

## 7. "Figma prototyping is being replaced by vibe coding" · UX/UI design YouTuber (name not stated) · added Dec 10, 2026

Recorded as the creator gives it. Core message: designers can now go from final UI/wireframes straight to a **working, coded MVP** instead of a clickable Figma prototype, which adds value but has real pitfalls.

**Key points [SOURCE]**
- **Old way:** Figma prototypes animate between screens to simulate the app for user testing before developers code it. Testers often hit "half-baked" spots, so designers watch over their shoulder.
- **New way:** after final UI/wireframes, build a **functional MVP** with vibe-coding tools (Lovable, Bolt, Firebase Studio, Cursor), even by uploading Figma screens. Real installable apps, with backends (forms, data in real time), and features added by describing them. **Real apps feel and behave more like real apps than prototypes** → better user tests, demos for founders/investors, internal testing on real devices, release before a developer touches it. Developers can use the code as a **reference app** to fix and build from, saving time and money. Designers become "more than pixel tweakers".
- **Challenges:**
  - Without **prompting skill and debugging knowledge** you lose time instead of saving it; practice first.
  - Developers' criticism: vibe-coded apps often have **duplicated/redundant code and unnecessary logic** ("overthought" by the AI); designers don't understand the code → **miscommunication with developers**; junior devs becoming dependent on AI.
  - Some companies/founders don't want it in their workflow.
- **Tool picks (his):** **Cursor** = most freedom (native Android/iOS/web; e.g. build an APK and install it); **Firebase Studio** = all-in-one with Gemini AI and Firebase backend, third-party APIs; **Lovable / Bolt** = web apps (membership, sign-in) shared via the web.

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- Matches how ISSUE11 is built (Megan's HTML designs → Replit). His warning about **redundant code and unnecessary logic** supports the skill's step 7 ("verify in code; never take Replit's summary on trust") and the "logic first, then screens, then ONE Replit message" rule.
- **Test on a real phone build**, not just rendered HTML, before Dec 11 (his "real apps feel like real apps" point; TestFlight already does this).
- If a developer ever joins, treat the Replit code as a **reference app** and keep a short logic doc so they understand it.

---

## 8. "Every UI/UX basic in 10 minutes" · UI designer YouTuber (7 years designing; sponsored by Mobbin; likely the same creator as transcript #1) · added Dec 10, 2026

Recorded as the creator gives it. A fundamentals checklist.

**Key points [SOURCE]**
1. **Signifiers:** the UI should show how it works without instructions. A container groups related items; a filled container = selected; greyed text = inactive. Use press states, active nav highlights, hover states, tooltips to show what's possible.
2. **Hierarchy (size, position, color, contrast):** most important things **near the top, bigger, bolder or colorful**; secondary info smaller and below. **Images** whenever possible (color + easy scanning, like Uber). Make the key value stand out (e.g. price top-right in the accent color). Replace labels with **icons + lines** where they explain themselves (from → to route). Not an exact science.
3. **Grids are guidelines, white space matters more:** 12/8/4-column grids help structured, repeating content and responsiveness (desktop/tablet/mobile); custom pages often ignore them. Let things **breathe**: e.g. **32 px between items**, tighter spacing for items that belong together (another form of hierarchy). **4-point grid:** all spacing in multiples of 4 for consistency (you can always halve).
4. **Typography:** **one sans-serif font is enough** for almost any design; don't spend much time choosing. **"Hack":** for large headings, **letter spacing −2% to −3%** and **line height 110–120%** → instantly more pro. Landing pages: **no more than ~6 font sizes**; dashboards: rarely above **24 px** (dense info).
5. **Inspiration from real shipped designs** (Mobbin; search a specific section).
6. **Color:** start with **one primary (brand) color**; lighten it for backgrounds, darken it for text → subtle color and the start of a **color ramp**. Let color find you through **semantic colors**: blue = trust, red = danger/urgency, yellow = warning, green = success (announcement bar, input focus, "new" chip). **Color for purpose, not decoration.**
7. **Dark mode:** lower border contrast; no shadows, so make **cards lighter than the background** for depth; dim bright chips (less saturation/brightness); deep purples, reds, greens work, not only navy/grey.
8. **Shadows (light mode):** most are too strong → **lower opacity, more blur**; cards need little, floating elements (popovers) more; inner + outer shadows can make tactile raised buttons. "If the shadow is the first thing you notice, you're not using it right."
9. **Icons:** usually too big → **icon size = the text's line height** (e.g. 24 px), then tighten the text.
10. **Buttons:** sidebar links are **ghost buttons** (background on hover). Padding guideline: **horizontal padding ≈ 2× the height**. Primary + secondary CTA side by side is common.
11. **Every interaction needs a response.** Buttons need at least **default, hover, active/pressed, disabled** (+ loading spinner when needed). Inputs need **focus, error (red border + message), warning** states. Loading spinners when fetching, success messages when done, small animations on scroll/swipe.
12. **Micro-interactions:** feedback taken a notch further (e.g. copy button → a "Copied" chip slides up); practical to playful.
13. **Text over images:** don't flatten the image with a full overlay; use a **linear gradient** from image to readable background, or a **progressive blur** on top of the gradient for a modern look.

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- **Quick audit list for any ISSUE11 screen:** states for every button/input (incl. disabled + loading), icon size = line height, shadows subtle, 4-pt spacing, ≤6 text sizes, big headings tightened (−2/−3%, 110–120%), semantic colors only where they mean something.
- **Covers and photo pages:** text over photos via gradient or progressive blur, never a flat dark overlay (keeps her images the hero).
- **One font:** consistent with her locked font (Inter Tight).
- **Micro-interactions:** e.g. "Saved to your World" chip after adding an image; pairs with transcript #4 (haptics, motion).

---

## 9. "The component libraries I use with Claude (and how to make it use them)" · AI-design-workflow YouTuber (name not stated) · added Dec 10, 2026

Recorded as the creator gives it. Core message: **stop letting AI build every component from scratch.** It builds toasts, menus, drawers, loading states with default styling and without knowing how they should behave. Component libraries are "the fastest way to give the model someone else's taste."

**Key points [SOURCE]**
1. **Foundations** (shadcn/ui, Base UI, Radix): the *behavior* of components (keyboard navigation, focus, accessibility); you do the styling. Use for most of the app: buttons, inputs, dialogs, dropdowns, tabs.
   - ⚠️ **Default shadcn has become an "AI look" of its own** (same radius, same grey, same fonts). Use it as a start, then change **radius, colors and type**: "those three carry most of the personality." Example: **tighter radius + a serif heading** turns the same components into an **editorial product** instead of a SaaS template. shadcn copies code into your project, so Claude can edit all of it; give Claude your brand colors and fonts up front.
2. **Specialists** (one component done really well): **Sonner** (toasts: stacking, expand on hover, animate in/out), **Vaul** (drawers you drag up from the bottom on mobile and flick down to close), **cmdk** (Command-K menus), **NumberFlow** (numbers that tick over instead of jumping). You notice them when missing: AI-built toasts pile up or vanish too fast, homemade drawers don't drag, homemade command menus break with the keyboard. "These are the details that make a product feel finished, and exactly the details AI skips." Emil Kowalski (maker of Sonner and Vaul) has a **"pick UI library" skill** that tells Claude which library to use for each component, with one sentence on why.
3. **Design components** (finished, styled, copied into your project): **AI-interface components** (streaming text, agent approval cards, diff views, agent screens; he recommends a library built specifically for AI products), **flashy/animated** sets (animated buttons, text effects, interactive backgrounds; Magic UI has 150+ free animated components on top of shadcn), **landing-page effects** (3D cards, background beams, marquees; Aceternity UI), and **21st.dev** (marketplace of components from many design engineers).
   - **Rule: one big standout moment per page** (one animated hero *or* one interactive background). "Ten of them on the same page is how you end up with the next AI-generated look, where everything glows and moves and nothing stands out."
4. **How to get Claude to use them:** **name the library in the prompt** ("use shadcn for base components and Sonner for toasts"); install via the library's **CLI/registry so the code lives in your project** (Claude can read and edit it); or install the pick-UI-library skill to choose automatically.

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- These libraries are **web (React)**: directly relevant to **issue11.app** and any web pages. For the **iOS app** (React Native/Expo, see expo-native-ui / react-native-best-practices skills), apply the same idea with native equivalents: name a proven bottom-sheet/drawer, toast and animated-number component in the Replit brief instead of letting it hand-build them (Replit picks; verify in code).
- **"Tighter radius + serif heading = editorial"** fits a magazine product, but Megan's font (Inter Tight) is locked: only explore a serif for magazine *content* (covers, headlines inside the Issue) if she wants.
- **One standout moment per page:** e.g. the cover reveal is the one big moment; everything else calm (matches transcript #3 "let the content do the talking").
- **Install note (factual):** any new library or skill (pick-UI-library etc.) follows Megan's Oct 15 security-scan rule before install.

---

## 10. "The commodity ceiling: how to make an AI-built product feel premium" · Tim, ZipZap design agency (ex-Spotify; also in addictive-apps #3–#5) · added Dec 10, 2026 (sent during the addictive-apps batch; filed here because it's about premium UI; pointer added in addictive-apps)

Recorded as the creator gives it. Core idea: AI products look **decent and familiar** ("the AI look"); everyone has the same tools (even Mobbin's MCP), so we're at the **"minimalist box house" stage of UI**: all look alike. That caps what you can charge = the **commodity ceiling**. "The brain has no premium detector, but it keeps score of every piece of evidence that a product is good." Packaging studies (2010, 2021): **the look gets you picked; evidence of a good product gets you called premium.** "Pretty and premium were never the same."

**Three places where that evidence lives (all above the ceiling) [SOURCE]**
1. **The part AI leaves out: system states.** A mid-2026 study gave the same design tasks to 5 AI building tools (incl. ChatGPT, Claude): they explained their design choices confidently, but **about a quarter of that reasoning never made it into the interface**; skipped parts were the unglamorous ones: **showing what the system is doing, letting you undo, helping you recover from errors.** Researchers called it **"design theater."** It costs users mental effort ("did the tap work? can I go back?"), and what's easy to process gets judged more kindly. Example (app **Undertone**): users tested their mic, hit stop, were told it was too short to count, with nothing to show for it: "I was expecting anything instead of nothing… that's where we lose them." AI tools will improve, but every competitor gets the same improvement the same day (new floor). What stays yours: **thinking through every state.**
   - **Do:** walk your core flow so the user **always knows what just happened, can take it back, and knows what to do next.**
2. **Consistency across the whole product, not screen by screen.** Teams review one screen at a time (each looks great as a happy-case prototype); users experience screen 80 next to screen 1. University of York study (2009): moving the nav bar from left to right mid-task **more than doubled time on page** and slowed the next pages too; most people noticed but **thought it didn't slow them down much**. Inconsistency costs more than users say or data shows; **AI makes it worse** (80 screens that don't quite agree). Undertone: two different "you've used all your sessions" screens, no count, no date → one clear pattern: a **"2/2 sessions used" badge**, "You've used both sessions this month", and the **exact refresh date**. "If your product has an edge, it trickles into hundreds of small decisions" no library or model gives you.
   - **Do:** use your product **for an hour like a real user** and write down every spot where it stops feeling like the same product.
3. **The worst moments: error recovery (the "grand finale").** Chrome's offline **T-Rex game** (2014) turned failure into play (~270M plays/month four years later). **Service recovery paradox** (2007 review): a failure handled really well can leave people **as happy as if nothing went wrong, or happier**: "this went south, but they caught me." Crypto card client: a declined payment left users with "zero information… you're just left alone" → an alert telling them to **check their balance** with a **Contact support** button right there; with other changes, **new accounts +60%, money loaded +79%**. A 2018 survey: **one bad experience** makes about **a third** of people walk away.
   - **Do:** **break your product on purpose**: turn off Wi-Fi mid-flow, fail a payment, empty every list; design those states as carefully as success screens (cheapest place to buy premium feel).

**How it applies to ISSUE11 [SYNTHESIS] (Megan decides; her rules in SKILL.md still win)**
- Matches the skill's review method (render **states**: empty, done, error, delete/undo).
- **Pre-launch "break it" pass (Dec 11):** no Wi-Fi while publishing, AI/Publish fails, photo upload fails, purchase fails/restores, empty World, empty shelf, out of free Issues → each with what happened + what to do next (+ undo where possible).
- **Limits copy pattern:** like Undertone: show count + exact refresh date (e.g. "1 of 1 free Issue used · next on Jan 1").
- **Hour-long real-user walkthrough** on TestFlight to catch inconsistent screens.
