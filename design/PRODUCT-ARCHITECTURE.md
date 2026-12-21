# ISSUE11 Product Architecture (LOCKED by Megan, Oct 3, 2026)

> **Launch note (Megan, Dec 1, 2026):** v1 launches WITHOUT Audio ("I think we need to remove audio sessions from our first launch" → "Do it"). Audio stays in the architecture and returns in v1.1. Hide it in the app, briefs, screenshots and store text until then.

> **Name restored (Dec 21, 2026, Megan, Dec 21, word for word: "Back to lucky star. No more editor"):** the AI layer is called **Lucky Star** again everywhere in the app and copy. The Oct 21 rename below is undone. (The 🎨 DESIGN "The Editor" agent is a separate art-direction agent and keeps its name.)
>
> ~~**Rename (Megan, Oct 21, 2026): "The Editor is good".** Lucky Star is now called **the Editor** everywhere in the app and copy. Older text below keeps the old name. Onboarding screen 34 ("Meet Lucky Star") still waits for Megan's OK (onboarding is locked).


> **🏷 In-app name (Megan, Oct 16, 2026): "yes let's replace My world with my saves".** The function is still "Your World" in this doc (her words below are kept as written), but in the app the chip, labels and copy say **"My saves"** (e.g. "From your saves", "Everything you save can become a page in your Issue.").
> **🗓 Scope update (Megan, Oct 3, 2026, later): "I do think we need to add LuckyStar to the MVP because it's really part of the experience and aesthetic."** Lucky Star (two modes: GUIDE on Home, ASSIST inside features; chat with text + voice input) is back in **V1**. This replaces the earlier "agentic features in V2" note.


> **🗓 Scope decision (Megan, Oct 3, 2026): "Maybe we add the agentic features in V2 then."** Lucky Star (Guide, Assist, chat, voice, aura screen) moves to **V2**. Everything designed for it stays saved for V2. V1 = Your World · Audio · Scribe · Publish.

This is a hard product rule. It overrides earlier Design Room proposals wherever they differ. Megan's text below is verbatim.

**Magazine = product. Lucky Star = intelligence. 11 sticker = access to the intelligence.**
**Lucky Star how-it-works (proposal, Oct 3):** design/LUCKY-STAR-ARCHITECTURE.md · **Voice (locked):** design/LUCKY-STAR-VOICE.md
**Keep the magazine as the hero. Keep the AI invisible until it is useful.**

---

> **ISSUE11 PRODUCT ARCHITECTURE**
>
> Do not redesign ISSUE11 around Lucky Star. Keep the original app simple.
>
> ISSUE11 has **4 core functions:**
>
> **1. YOUR WORLD** — User collects images and defines the visual world of the future they want.
>
> **2. AUDIO** — Immersive visual/audio manifestation experiences: affirmations, visualizations, etc.
>
> **3. SCRIBE** — User writes about the future they want, their desires, reflections and manifestations. This content can later feed their magazine.
>
> **4. PUBLISH** — AI turns the user's World + Scribe content into their personal magazine. The user can modify the magazine through prompting.
>
> ### LUCKY STAR
>
> Lucky Star is **not a fifth section or separate product.**
>
> Lucky Star is the AI agent layered across the entire app.
>
> The **11 sticker represents Lucky Star**. The user can tap it from anywhere for contextual help.
>
> Lucky Star knows which screen the user is on and helps accordingly:
>
> **World →** helps curate.
> **Audio →** helps personalize experiences.
> **Scribe →** helps think and write.
> **Publish →** helps create and modify the magazine.
>
> Lucky Star also remembers what the user wants and can suggest **one simple "Next Move" per week** to help them embody the person they want to become.
>
> ISSUE11 is a low-pressure habit tracker for one small action at a time, and your progress shows up as pages of your own magazine. Do NOT turn it into a productivity, task-management or chatbot app: no giant task lists. **Updated Dec 21 (Megan, Dec 21, word for word: "Let's delete those rules" + "We are making the app addictive"):** the "no counts that reset / no guilt" rule is deleted; daily streaks that reset are allowed. **Updated Dec 12 (Megan: "Yes let's remove that rule"):** manifestations → actions → rewards and levels is now the core loop (design/MANIFEST-ACTIONS-REWARDS-LOGIC-2026-12-12.md); levels and streaks only go up. (Megan, Dec 10: "Yes let's make the app addictive and irresistible")
>
> ### PRODUCT PHILOSOPHY
>
> **DESIRE → IMAGINE → EMBODY → BECOME**
>
> This is the behavioral-change framework underneath the product. It does **not** need to become the navigation.
>
> ### UX RULE
>
> The user should experience ISSUE11 simply as:
>
> **Build your world → experience it → write it → publish your Issue → become it.**
>
> Lucky Star quietly makes the entire experience more intelligent and personalized.
>
> **Keep the magazine as the hero. Keep the AI invisible until it is useful.**

---

> ## PRODUCT PHILOSOPHY
>
> ISSUE11 is built around a simple transformation:
>
> **DESIRE → IMAGINE → EMBODY → BECOME**
>
> This framework describes how ISSUE11 helps a user move from wanting a different future to beginning to live differently.
>
> It should **not** become additional navigation, a goal-tracking system, or four separate product modules. It is the philosophy underneath **Your World, Audio, Scribe, Publish, and Lucky Star.**
>
> ### 1. DESIRE — Define what you actually want
>
> Manifestation begins with desire. The user needs to understand what she wants her future life to look and feel like.
>
> ISSUE11 helps her articulate this through:
>
> **Scribe** — writing desires, manifestations, reflections, future stories and thoughts.
>
> **Your World** — selecting imagery that represents the life, identity, aesthetic and experiences she is drawn toward.
>
> **Lucky Star** — helping her explore or clarify a desire when she doesn't know exactly what she wants.
>
> The goal is not to create traditional SMART goals or productivity plans. It is to create a clear picture of the future she wants to move toward.
>
> ### 2. IMAGINE — Make that future vivid
>
> Once ISSUE11 understands what the user wants, it helps her repeatedly experience that future mentally and emotionally.
>
> **Your World** makes the future visual.
>
> **Audio** makes it immersive through affirmations, manifestations, visualization, audio and video experiences.
>
> **Scribe** lets her describe and narrate the future in her own words.
>
> **Publish** transforms all of this material into a beautiful personal magazine about the future she is creating.
>
> The magazine is especially important here. It turns an abstract desire into something the user can **see, read, revisit and eventually hold.**
>
> ### 3. EMBODY — Start practicing being that person
>
> ISSUE11 should not stop at visualization.
>
> The user begins asking:
>
> **"How would the version of me who lives this life think, feel, choose and behave?"**
>
> Audio and rituals reinforce the identity she is building.
>
> Scribe gives her space to reflect from that identity.
>
> Lucky Star connects the imagined future to real life.
>
> Lucky Star may suggest **one simple Next Move per week** based on the person the user says she wants to become.
>
> Example: If the user wants to become a confident creative director, Lucky Star might suggest:
>
> **YOUR NEXT MOVE**
> Share one piece of work you've been afraid to show.
>
> This should remain intentionally lightweight.
>
> ISSUE11 is **not** a task manager or productivity system. There are no giant task lists or project plans. (Dec 12: goal-setting is in, as manifestations → small actions → rewards, see design/MANIFEST-ACTIONS-REWARDS-LOGIC-2026-12-12.md.)
>
> The purpose of the action is to **practice the desired identity in real life.**
>
> ### 4. BECOME — Notice the future becoming real
>
> Over time, the user begins collecting evidence that she is behaving differently or that pieces of the future she imagined are appearing in her life.
>
> ISSUE11 calls this **Proof**.
>
> Proof might be: "I finally shared my work." · "I spoke confidently in the meeting." · "I got the interview." · "I saved my first $1,000." · "I went on the kind of date I used to imagine." · "I moved into the apartment I had in my Issue."
>
> Lucky Star can occasionally prompt the user to recognize these moments and **Add Proof**.
>
> Proof can then become part of her Issue and future reflection.
>
> The magazine therefore evolves from being purely about an imagined future into a record of the person the user is actually becoming.
>
> ## THE BEHAVIORAL LOOP
>
> **I decide what I want → I repeatedly experience it → I practice behaving like that person → I notice evidence of change → that evidence reinforces the identity I'm building.**
>
> Then the loop continues.
>
> This is what **"manifestation rooted in behavioral change"** means inside ISSUE11.
>
> Behavioral change should be woven naturally into the manifestation experience rather than presented as homework.
>
> ## HOW THE EXISTING FEATURES FIT
>
> **YOUR WORLD** — Desire + Imagine — *What does my future look and feel like?*
>
> **AUDIO** — Imagine + Embody — *Let me experience and rehearse that future.*
>
> **SCRIBE** — Desire + Imagine + Embody — *Let me put what I want and who I'm becoming into words.*
>
> **PUBLISH** — Imagine + Become — *Turn my inner world into my personal Issue and eventually capture what became real.*
>
> **LUCKY STAR** — Connects everything. — *Understand what I want, help me create around it, help me embody it, and occasionally help me take one meaningful real-world step.*
>
> Lucky Star should use information already created throughout ISSUE11 rather than forcing the user to explain herself repeatedly.
>
> ## CORE PRODUCT PRINCIPLE
>
> ISSUE11 should never feel like:
>
> **"Set a goal → make a plan → complete tasks."**
>
> It should feel like:
>
> **"Imagine the woman who lives this life → immerse yourself in her world → practice becoming her → notice when she starts showing up."**
>
> The magazine remains the emotional and creative centerpiece.
>
> **The magazine makes the future visible.
> The rituals make it familiar.
> Behavior begins to make it real.
> Lucky Star connects the three.**

---

## What this changes (Design Room, Oct 3, 2026)
- **Loop:** DESIRE → IMAGINE → EMBODY → BECOME replaces DESIRE → IMAGINE → BECOME → PROVE. Proof now lives inside BECOME.
- **The loop is philosophy, not navigation:** no stage labels in the UI ("YOU'RE AT: …" removed). Lucky Star may use the stage internally to decide what to suggest.
- **The 4 functions keep their names:** Your World · Audio · Scribe · Publish. (Home's V4 Create tiles "Listen · Script · Curate · Publish" should become "Audio · Scribe · Your World · Publish"; Megan to confirm in Claude Design.)
- **Next Move = one per week, lightweight.** The earlier proposal for an actions/to-do area is cancelled.
- **Lucky Star contexts:** World (curate) · Audio (personalize) · Scribe (think and write) · Publish (create and modify the magazine by prompting).

---

## LUCKY STAR: TWO MODES (LOCKED by Megan, Oct 3, 2026, verbatim)

> **Lucky Star is ISSUE11's AI guide. It understands where you are between DESIRE and BECOME and guides you toward what you need next.**
>
> **When you're inside a feature, Lucky Star helps you use that feature.**
>
> That's it. I wouldn't add any more responsibilities for V1.

> ### Inside a feature = ASSIST
>
> Lucky Star understands where you are and helps with that specific thing.
>
> **Your World** → helps curate your visual world
> **Audio** → helps personalize the experience
> **Scribe** → helps you explore/write your desires
> **Publish** → helps generate and edit the magazine
>
> No generic menu. No "Create for me." The context determines what Lucky Star can do.

> ### On Home = GUIDE
>
> Home is different.
>
> Lucky Star looks at everything it knows about you—your onboarding answers, World, Scribe, sessions, previous actions/proof—and assesses where you currently are in:
>
> **DESIRE → IMAGINE → EMBODY → BECOME**
>
> Then it guides you toward **one next thing**.
>
> Examples:
>
> "You've gotten really clear about the career you want. You've built the world around it, too. **You're ready to EMBODY it.** Let's create tonight's 5-minute visualization. **START →**"
>
> "You've been imagining this version of yourself for a while. **This week, let's practice being her.** Your move: Share one piece of work before you feel completely ready. **KEEP MY MOVE →**"
>
> "Something you wrote three months ago sounds a lot like what's happening now. **That's proof.** Want to capture it? **ADD PROOF →**"
>
> That is legitimately agentic because Lucky Star isn't waiting for the user to figure out which feature she needs. **It understands her state and routes her to the appropriate experience.**

> ### Chat vs audio
>
> **Both—but don't make the user choose upfront.**
>
> Lucky Star's Home interface is primarily **conversational**, with text + voice input. Then Lucky Star can launch Audio when **Audio is the appropriate intervention**.
>
> "I know what I want but I can't picture myself actually having it." → IMAGINE/EMBODY problem → "Let's work on that. **5 MIN · FUTURE SELF VISUALIZATION** [ START SESSION ]"
>
> "I genuinely don't know what I want anymore." → DESIRE → Lucky Star stays conversational and asks a few thoughtful questions—then potentially saves what emerges to Scribe **with permission**.
>
> So **chat is the interface; Audio is one of the tools Lucky Star can prescribe/use.**

### Design Room notes on the two modes
- Replaces the Home command menu (Create for me · Help me figure this out · Give me my next move · Surprise me). Home now shows **one Guide card** from Lucky Star + the conversational input.
- Inside features, the 11 opens **context-only** help (no generic menu).
- Guide copy may name the stage ("You're ready to EMBODY it"); the stage is still not app navigation.
- Rules that still apply: one Next Move per week, preview before anything is saved, save to Scribe only with permission, crisis-word stop, no health/money advice, AI consent screen.

## YOUR WORLD: IMAGES (decided by Megan, Oct 9, 2026)
Megan: "they should have the option between presets and their own images" · "and yes AI later".
- **V1:** two sources in Your World. (1) **Presets:** Megan's editorial worlds made with her Midjourney presets (see design/AESTHETICS.md). (2) **Her own images:** chosen with the iPhone system photo picker (no full-library access). The magazine layout gives any photo the ISSUE11 editorial look (crop, type, grain, cover lines), no AI needed.
- **Later (premium):** AI generation in Megan's look. Midjourney has no official API, so this needs a model with an official API, styled from her presets. Validate demand first with a manual beta test.
- **Needs Megan's approval of the spec before building:** storing her photos is user data (where they're kept, who sees them, how she deletes them).
- **Trust:** her own saved images are fine in her private Issue. Sharing/publishing pages with images she doesn't own is a copyright risk; decide before Publish ships.
- **Idea (Megan):** cross-sell a photo editing app for people who want to change their images. Not decided.

## APP NAVIGATION (decided by Megan, Oct 9, 2026)
Megan: "Let's keep our aesthetic but keeping replit's split because it's much clearer in my opinion".
Bottom bar: **Home · Explore · Issue · Journal · You** + the **11 sticker floating on every screen** (Lucky Star). The 4 functions keep their meaning: Audio + Your World inside Explore, Scribe = Journal (tab name), Publish = Issue. Look = ISSUE11's own design; only the split comes from Megan's Replit build. Details: design/APP-AFTER-PAYWALL.md.
