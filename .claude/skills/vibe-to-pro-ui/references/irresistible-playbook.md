# The irresistible app playbook for ISSUE11

Date: Dec 10, 2026. Research only: no screens drawn, no Replit message sent, nothing installed.
Asked by Megan (word for word): "Are there any skills or articles online or any way for us to learn about what makes an app irresistible and almost addictive? Let's research it first, kind of like what we did for the UI UX vibe code, and then from there apply what we learn to the app." Earlier: "Yes let's make the app addictive and irresistible". Then: "Could be more than 10-15 principles".

Skills used: marketing-psychology (habit loops, variable reward, endowed progress, IKEA effect, Zeigarnik, loss aversion), onboarding (activation, aha moment), churn-prevention (retention), ui-ux-pro-max (interaction, delight), graphify (graphs/product/GRAPH_REPORT.md). Read first: design/SMALL-ACTION-GAME-LOGIC.md, design/EDITOR-LOGIC.md, design/PRODUCT-ARCHITECTURE.md (line 53), .pipeline/lessons.md.

Our definition (lessons.md, Dec 10): "addictive" = the magazine reward loop in SMALL-ACTION-GAME-LOGIC.md, never guilt, shame or dark patterns. Locked frame: a low-pressure habit tracker for one small action at a time, no task lists, no scores, no counts that reset, no guilt. Keep the magazine as the hero; keep the AI invisible until it is useful.

How to read the evidence tags:
- **[A]** controlled experiment, randomized trial, large field study or meta-analysis.
- **[B]** real product data (company A/B tests, store data, observational study of one app).
- **[C]** expert framework, practitioner advice, case analysis, reviews and forum opinion.

---

## Top 7: apply to ISSUE11 (ranked by impact vs effort)

| # | Recommendation | Principles behind it | Impact | Effort | Ship |
|---|---|---|---|---|---|
| 1 | **Show the progress line on Home from day one**: "Issue 01 · N actions · N of 40 pages", counting the cover and any onboarding pages so she never starts at zero. Megan already said yes to the line on Dec 10. | Endowed progress [A], goal gradient [A], one visible bar (Finch) [B] | High | Copy + count only | **v1** (if the page count already includes the cover; check `issue.pages.length` in code, else v1.1) |
| 2 | **Reminder copy that names the reward, not the task**: "Your page for this week is waiting." Still opt-in, one per period, quiet hours, never loss-framed. | Prompt (Fogg) [C], open loop / resumption [A], 4.5.4 | Medium-high | Copy only (`lib/notify.ts`) | **v1** (Megan approves the exact line) |
| 3 | **Make "I did it" an event, not a bank statement**: lean in (about 1.5 s page-turn or press animation), landing (your page drops in with your words as the headline, one success haptic), echo (one tap "Keep it in my issue", then "p.15" appears on the cover). Reduce Motion = crossfade. | Megan's source #12 (lean in, landing, echo), Fogg celebration "Shine" [C], anticipation (Berridge) [A], peak-end [A] | Very high | Medium (maker + `source: 'action'` exist) | v1.1 |
| 4 | **The action is the cover line, with one big "I did it" in the thumb zone** on the first screen. One action, one button, nothing else asking for attention. | Megan's source #15 (Hick, Fitts, one way to do a thing), tiny action (Duolingo +3.3% D14) [B] | High | Small | v1.1 (first in the queue) |
| 5 | **Right after the page lands, ask for the next small action** ("Next week's action?" with the Editor's 1 suggestion + "Write my own"). This loads the next trigger while she feels good. | Hooked investment [C], commitment and consistency [C], Megan's source #13 (ask at moments of elation) | High | Small (Home already has the Monday pick logic) | v1.1 |
| 6 | **Milestones every 5 pages with a surprise inside, and a real finale at 40**: which layout or cover style opens is the surprise; at 40 the issue is revealed page by page, ends on the Editor's letter, then "Download my issue". A fresh-start line opens every period ("Week 07. A new page."). | Variable reward kept honest [A/C], peak-end [A], fresh start effect [A], Wrapped "ceremony, not a report" [B] | High | Medium | v1.1 |
| 7 | **Home Screen widget: your cover and this week's action**, updated when you tap "I did it". A trigger that lives on her phone without a single push. | Finch widget (D1/D7 est. 54%/37%) [B], external trigger [C], notification restraint [B] | High | Medium-high (native widget in Expo) | v1.1 (last; needs a build check) |

Why this order: 1 and 2 are copy and visibility only, so they fit Thursday. 3 to 5 are the core loop (see it, do it, get the page, pick the next one) and should ship together as one Replit update, logic first. 6 and 7 deepen it.

---

## From Megan's sources

Where I looked: the 📥 Knowledge & Training Inbox (last entry Dec 7), the Knowledge & Training Hub, the 📥 Source Log and the 🚀 CONSULTANT, Viral App Launch, Knowledge Base, plus Notion searches for "addictive", "addicting", "irresistible", "retention", "habit", "hooked", "transcript" and "transcription". **No page created on Dec 10 came back from Notion search**, so if Megan added new transcripts today they are not indexed yet (or sit somewhere search can't see). Please send the link and this section gets an update. What I found and used are the transcripts Megan sent on Dec 1, all by **Jonathan Maxim (Viral App Launch, viralapplaunch.com)**, processed into the Viral App Launch knowledge base. Quoted as given, with his numbers marked as his.

**#12 "Payoff moments: lean in → landing → echo"** (Jonathan Maxim)
- How she receives a result matters as much as the result: "the cheapest retention lever".
- He cites Kent Berridge's work: dopamine tracks anticipation, not pleasure. A moment of buildup before a reward makes a stronger habit than a flat delivery. Even about 2 seconds of buildup changes the response.
- Lean in: uncertainty before the result; if there are several results, reveal them one at a time. Landing: visual flair, haptics, sound, numbers that animate up. Echo: something to keep or share.
- Test: does your app deliver payoffs "like an event or like a bank statement"? Wrapped is "a ceremony, not a report".
- Examples: Apple's slow box lid, Spotify Wrapped, Tinder match, Duolingo chests, Robinhood confetti (regulators objected; he says a fine followed). Use only for the user's own good progress.
- Agrees with the research: anticipation (Berridge) and peak-end (Kahneman) both support it. Extends it: our plan's "Proof page reveal" has the landing and echo but no deliberate lean in. **Weighted into recommendations 3 and 6.**

**#15 "How the top 1% of apps keep you hooked (ethically)"** (Jonathan Maxim)
- Perplexity: every action gets a visible reaction that closes the loop; waits become reassurance.
- Apple Fitness: Hick's Law, one clear first action, "one way to do any given thing".
- Waze: Fitts's Law, big buttons in the thumb zone, about 3 elements per screen plus one button.
- Headspace: emotional anchoring through color, sound, motion and type. Decide how she should feel when she opens the app.
- Discord: show social energy instead of describing it.
- Duolingo: Zeigarnik effect and open loops; keep the next step obvious; "don't stack too many progress loops at once".
- "All of these guide behavior rather than force it."
- Agrees with: Hick and Fitts (well-established HCI laws), Fogg (ability). Partly disagrees with the newest research: a 2025 meta-analysis finds the Zeigarnik memory boost is not universal, while the urge to resume an interrupted task (Ovsiankina effect) holds. Same design advice, sturdier reason. **Weighted into recommendations 2 and 4.**

**#16 "5 onboarding strategies so users don't leave in 3 days"** (Jonathan Maxim)
- His stat: "87% of apps lose 77% of users within 3 days", mostly from bad onboarding (not verified).
- Sample first: core value in about 60 seconds, before sign-up and permissions. Small steps. Learn by doing. Personalize early for ownership. Show progress, but hide long step lists.
- Agrees with: the onboarding skill (time-to-value, endowed progress), the IKEA effect. Our onboarding is locked (design/ONBOARDING-V3.md), so this informs the first week after onboarding, not the onboarding screens. **Weighted into recommendation 1** (she starts with pages already counted).

**#13 "Monetization timing: 7 rules"** (Jonathan Maxim, used for timing only)
- Highest-converting moments are right after onboarding and on a return session, at moments of elation, right after a win. Map every screen and mark the excited moments; "completed a task → offer the upgrade".
- A 2 to 3 second pause before a high-value result raises perceived value (same idea as #12).
- Agrees with: peak-end and Hooked (investment right after reward). Where we draw the line: we use the elation moment to ask for her **next action** (recommendation 5), not to show a paywall over her own page. Paywall timing is a Revenue Lead question for Megan.

**#9 "5 founder beliefs behind 100 failed apps"** and **#14 "Play the house"** (Jonathan Maxim, process)
- Freeze the roadmap, call 10 users, keep a weekly funnel scorecard, fix only the biggest bottleneck.
- Applies here as: measure the loop before adding more mechanics (see "Measure it" below).

---

## (a) The principles, grouped by theme

Every principle here has at least one real source; ranked by evidence strength inside each group. Each line: principle · real example · why it works · how it maps to ISSUE11.

### 1. Triggers (what brings her back)

1. **Fresh start effect** [A]. Example: gym visits, "diet" searches and goal commitments rise after Mondays, month starts, birthdays and holidays (Dai, Milkman and Riis 2014, 3 field studies; causal test in 2015). Why: a time landmark separates her from past slips, so starting again feels clean. ISSUE11: each period opens with a new-page line ("Week 07. A new page."), the 1st of the month and January are natural moments for the month spread and Issue 02. Caveat from the research: the boost is short, so pair it with an easy first step.
2. **Prompts tied to an anchor moment** [C, with A support]. Example: BJ Fogg's Tiny Habits recipe "After I [anchor], I will [tiny behavior]"; Apple Journal sends a notification when new journaling suggestions are ready. Why: behavior happens when motivation, ability and a prompt meet (Fogg). Habits form through repetition in a stable context (Lally 2009, UCL). ISSUE11: the reminder carries content ("your page is waiting"), not a nag. Optional later: let her pick her anchor ("Sunday coffee").
3. **Ambient triggers without pushes** [B]. Example: Finch's Home Screen widget shows the pet living its life; estimated D1/D7 retention 54%/37% (Sensor Tower estimate cited by Deconstructor of Fun, unofficial). Why: "Widgets are persistent real estate on a user's home screen" and create "organic return windows without constant nagging". ISSUE11: a cover widget (recommendation 7).
4. **Internal triggers** [C]. Example: Nir Eyal's Hook Model: the strongest trigger is a feeling (bored, unsure, wanting to feel like yourself) that the app reliably answers. ISSUE11: the feeling is "I want to see proof I'm becoming who I want to be". The answer is opening her own magazine. Copy keeps "Become YOU", never "become her".
5. **Notification restraint** [B/C]. Examples: researchers on Calm note that notifications "may unintentionally create a technological dependency that counters habit formation"; BeReal's single fixed daily push felt like a chore and drove drop-off in commentary; Duolingo's "streak saver" push lifted retention but is the most criticized part of the app. ISSUE11: keep one opt-in reminder per period, content-led, never loss-framed.

### 2. Action (make it easy)

6. **Make the action tiny** [B]. Example: Duolingo let one lesson extend the streak instead of the full daily goal: +3.3% Day 14 retention, +19% new learners on a streak, 7+ day streaks up over 40% a year later (Duolingo blog). Fogg: shrink the behavior until it's easy. ISSUE11: one small action per period already; "Make it smaller" already exists. Offer it first when she taps "Not yet".
7. **One clear action per screen, big and in the thumb zone** [A for the laws, C for the app examples]. Hick's Law and Fitts's Law; Megan's source #15 (Apple Fitness, Waze). ISSUE11: "I did it" on the cover, bottom half, nothing competing (recommendation 4).
8. **Value before commitment** [C]. Megan's source #16: core value in about 60 seconds. The onboarding skill: time-to-value is everything. ISSUE11: onboarding is locked; apply it to week 1: the first "I did it" should end in a kept page within one tap.

### 3. Reward (what she gets)

9. **Anticipation makes the reward** [A in neuroscience, C as applied]. Berridge's "wanting vs liking" research (cited by Megan's source #12). Example: Spotify Wrapped reveals slide by slide; Apple's slow box lid. ISSUE11: a short lean in before the page lands (recommendation 3).
10. **Celebrate right away ("Shine")** [C]. Fogg: celebration right after the behavior creates "Shine", "authentic pride", and that feeling wires in the habit. Example: Duolingo's lesson-complete screen, Finch's adventure. ISSUE11: the done screen "You did the thing." plus one success haptic is a good start; the page landing is the bigger Shine.
11. **Variable reward, kept honest** [A in the lab, C as applied]. Example: Pinterest's feed is "a variable reward mechanism designed to keep you hunting for your next discovery" (TechCrunch); Eyal sorts rewards into tribe, hunt and self. Why: an unpredictable good outcome holds attention more than a fixed one. ISSUE11: vary what is delightful and free (which layout the Editor picks, which line of her own words becomes the pull quote, what a milestone unlocks). Never vary anything she pays for.
12. **Rewards that inform, not control** [A]. Hanus and Fox 2015: a class with badges and leaderboards ended with lower intrinsic motivation and lower exam scores than the plain class. Mekler 2017: game elements help when they read as feedback on competence. A 2023 meta-analysis: gamification fails when people lack perceived competence or autonomy. ISSUE11: no points or badges. The page is the reward, and it reports her own action back to her.

### 4. Investment (what she builds)

13. **IKEA effect, only when finished** [A]. Norton, Mochon and Ariely 2012: people value what they built (furniture, origami, Lego) almost like expert work, but the effect disappears when the build fails or is left unfinished. ISSUE11: every action ends in a finished page with one tap. A half-made draft in the maker is a weaker reward than a complete page she can tweak later.
14. **Endowment and stored value** [A for endowment, C for Eyal's "stored value"]. Example: Finch users keep the outfits and room they built; Strava keeps years of activities. Why: what she owns she values more, and leaving means leaving it behind. ISSUE11: the issue, the contact sheet, the printed copy. Ethical line: her pages always stay hers (export PDF, delete all my data).
15. **Load the next trigger** [C]. Eyal: investment "loads the next trigger"; he calls investment "the most overlooked part". Example: Duolingo sets tomorrow's goal at the end of a lesson. ISSUE11: pick next period's action right after the page lands (recommendation 5).
16. **Personalize early for ownership** [C]. Megan's source #16 (Speechify voice settings, "adjusting a new car's seat"). ISSUE11: naming the issue and choosing the cover style (the Editor already offers "Name my issue").

### 5. Identity (who she becomes)

17. **Self-expression you'd want to show** [A for the theory, B for the scale]. Spotify Wrapped balances belonging and standing out (Brewer's optimal distinctiveness theory, 1991); 2023's Wrapped drew over 2 billion social impressions. Why: people like understanding themselves, and a list that says "this is me" is a mirror. ISSUE11: the magazine is that mirror: the byline "Words and actions by [name]", the cover story at 20 pages, the Editor's letter at 40.
18. **Attachment to something you care for** [B/C]. Finch: reviewers name their birds ("my birb Dwight", "I had a two year streak with my birb jelly") and return because "their bird is waiting" (Appbot review analysis). ISSUE11: the object she tends is her issue. No mascot: the Editor stays invisible until useful.
19. **Emotional anchoring** [C]. Megan's source #15 (Headspace): color, sound, motion and type decide how opening the app feels. ISSUE11: opening the app should feel like opening a luxury magazine: calm, editorial, unhurried.

### 6. Social (others, gently)

20. **Recognition from people you know** [A-, one observational study]. Radboud University on Strava clubs: runners who got more kudos ran more, but in 4 of 5 clubs peer behavior mattered more than kudos. ISSUE11: later, "Share as a Story" only on her tap; no feed, no public profile.
21. **Comparison has a cost** [B/C]. Strava users prone to comparison report pressure and anxiety; BeReal's push for "authenticity" "sometimes led to toxic competition and judgment" among teens (University of Washington study). ISSUE11: no leaderboards, no counts of other people unless real and non-competitive.
22. **The share echo** [B]. Wrapped ends with a share call to action; Megan's source #12. ISSUE11: the month spread and the finished issue offer a 9:16 share, on tap only.

### 7. Progress (seeing it grow)

23. **Endowed progress** [A]. Nunes and Drèze 2006: car-wash cards with 10 slots and 2 pre-stamped were completed 34% of the time vs 19% for 8 empty slots, same 8 washes, and faster. ISSUE11: count the cover and onboarding pages in "N of 40" (recommendation 1).
24. **Goal gradient** [A]. Effort speeds up as the goal gets close (Kivetz, Urminsky and Zheng 2006, coffee cards; recalled, verify before quoting numbers). ISSUE11: "14 of 40 pages", with the milestones as nearer goals.
25. **Streaks work, punishing streaks backfire** [B for the lift, A for missed days, C for the harm]. Duolingo: learners at a 7-day streak are 2.4 times more likely to come back the next day. Lally 2009: "missing one opportunity did not significantly impact the habit formation process" (but many misses add up). Critics: the streak becomes "a distinct anxiety"; one Hacker News commenter: "she'd at some point begun maintaining a streak just for the sake of maintaining a streak". Smashing Magazine (2026): decay instead of reset, grace windows, "Imperfection is allowed without fear of losing a long effort", and "Not all products need a streak system". ISSUE11: Megan's Oct 23 "Yes streaks", never resetting: "Showing up · 12 weeks" counts up only; blank frames are neutral.
26. **Open loops pull her back to finish** [A for resumption, mixed for memory]. The 2025 meta-analysis (Ghibellini and Meier): people tend to resume interrupted tasks (Ovsiankina effect), but the Zeigarnik memory boost "lacks universal validity". ISSUE11: the next blank page and the next milestone are open loops. Keep one loop at a time (Megan's source #15).
27. **Milestones** [C]. Smashing: celebrate days 7, 30, 50, 100, 365 and build anticipation for the next. ISSUE11: every 5 pages (Oct 23 approval), 20 = cover story, 40 = finale.

### 8. Delight (how it feels in the hand)

28. **Every action gets a reaction** [C]. Megan's source #15 (Perplexity's thinking dots, Telegram's delete animation); ui-ux-pro-max: never an instant 0 ms state change, motion that conveys meaning, haptics on meaningful outcomes only. ISSUE11: haptic on "I did it" and on keep; a soft page-turn; Reduce Motion respected.
29. **Waiting as part of the experience** [C]. Megan's sources #12, #13, #15. ISSUE11: if the Editor takes a second to pick the pull quote, show the page being laid out instead of a spinner. Never fake a wait longer than the real work, except the short, deliberate lean in on the reveal.

### 9. Ending (how she leaves)

30. **Peak-end rule** [A]. Kahneman et al. 1993: peak and end discomfort explained 94% of the variance in how an experience was judged; a randomized colonoscopy trial (n=682) with a gentler ending raised return rates (odds ratio 1.41). ISSUE11: every session should end on the page landing or the cover with "p.N", never on a settings screen or an error. The finale at 40 is the biggest peak.
31. **Natural stopping points** [C, now regulatory]. Infinite scroll removes stopping points: "continuing requires no decision. Stopping requires an active choice". The EU's proposed Digital Fairness Act would make services let people switch off features built for compulsive use. ISSUE11: Home ends. Explore can be endless (Megan, Oct 23) because it is search, not the reward.
32. **Year or month in review** [B]. Spotify Wrapped. ISSUE11: the month spread (planned v1.2) and, later, "Your year in issues" each December.

---

## (b) White-hat only: what we'll never do

Octalysis (Yu-kai Chou) names the line: white-hat drives (meaning, accomplishment, creativity) leave people "powerful, fulfilled, and satisfied"; black-hat drives (scarcity, unpredictability, loss and avoidance) work fast but leave people "anxious and out of control". We build on the white-hat side only.

**Never (black-hat list):**
1. A count that resets, "You lost your streak", red Xs, "Don't break the chain".
2. Loss-framed or guilt pushes ("We miss you", "Don't lose your progress", a sad mascot). More than one reminder per period.
3. Paying to protect progress (Duolingo-style paid streak freezes; reviewers say it "soured my impression").
4. Fake urgency: countdowns, "only today", fake scarcity. (Real "first 1,000" founding offer only while true.)
5. Fake social proof: invented counters, "women publishing today" without real numbers.
6. Random rewards tied to money (loot boxes, paid surprises).
7. Leaderboards, public scores, comparisons with other women.
8. An endless feed on Home or anything autoplaying.
9. Confirmshaming on "Not yet", on cancel or on turning off reminders.
10. A paywall over pages she already made, or a reward that disappears unless she pays.
11. Celebrations tied to spending (the Robinhood confetti case, from Megan's source #12).
12. Hard-to-find cancel, hidden prices, unclear renewal.

**The App Store lines** (checked live on Dec 10; page says last updated Oct 16, 2026):
- **4.5.4:** "Push Notifications must not be required for the app to function... should not be used for promotions or direct marketing purposes unless customers have explicitly opted in... and you provide a method in your app for a user to opt out". Our reminders: opt-in, functional, not promotional.
- **3.1.2(a):** apps that "trick users into purchasing a subscription under false pretenses or engage in bait-and-switch" are removed. **3.1.2(c):** "clearly describe what the user will get for the price" before asking.
- **5.6:** "Repeated manipulative or misleading behavior or other fraudulent conduct will lead to your removal from the Apple Developer Program." Apps must never "trick them into making unwanted purchases... raise prices in a tricky manner... or engage in any other manipulative practices within or outside of the app."
- **5.6.1:** ask for ratings only through Apple's review prompt API (custom prompts are disallowed); ask at a happy moment, never with a reward. **5.6.3:** manipulating reviews, charts or referrals is not permitted.

**FTC and EU lines:**
- The FTC's click-to-cancel rule was vacated by the Eighth Circuit in July 2025 on procedure, but the FTC restarted rulemaking and keeps enforcing the same practices under ROSCA and Section 5 (clear terms, express consent, easy cancel). Treat easy cancel as required.
- The FTC's 2022 staff report "Bringing Dark Patterns to Light" catalogs the patterns above (not re-read today; cited from memory, check before quoting).
- EU Digital Fairness Act (Commission proposal, Nov 2026, not law yet): would blacklist 10 dark patterns and, in draft Article 17, require an off switch for features designed for compulsive use. Our only candidate is the "Showing up" count: a "Hide my rhythm" switch in You would future-proof it (v1.1+, low effort).

---

## (c) Apply to ISSUE11: gap analysis against SMALL-ACTION-GAME-LOGIC.md

**What our plan already has (keep):** one small action per period · "I did it" with a success haptic · "Not yet" that never punishes, with "Make it smaller" · counts that only go up · the reward is her own page, not points · milestones every 5 pages, cover story at 20, finale at 40 with the Editor's letter and PDF · Wrapped-style month spread (v1.2) · opt-in calm reminders with quiet hours · no flames, XP, badges, leaderboards, guilt or loot boxes · Reduce Motion, VoiceOver counts, crisis panel · printing never required to "finish". This is already white-hat by design and lines up with principles 6, 10, 12, 13, 17, 25 and 27.

**What's missing:**
1. **The lean in.** The proof page reveal has a landing and an echo, but no deliberate moment of anticipation (principles 9, 30; Megan's #12).
2. **Endowed start.** "N of 40" may start at 0 or 1 after onboarding (principle 23).
3. **Investment that loads the next trigger.** After the page lands she goes back Home; nothing asks for the next action at the high point (principle 15; Megan's #13).
4. **A trigger outside notifications.** No widget (principle 3).
5. **Fresh-start framing.** Periods roll over silently (principle 1).
6. **What exactly varies.** The plan says "the variable part is which layout the Editor picks"; milestone unlocks should also hold a small surprise (principle 11).
7. **An off switch for the rhythm count** (EU DFA direction, principle 31).
8. **Measurement.** No defined activation event or loop metric (Megan's #9, #14).

**What to change:**
- In the Focus reveal, add a short lean in (about 1.5 s) before the page lands, skippable by tap, crossfade with Reduce Motion.
- After "Keep it in my issue", show "Next week's action?" before returning Home (skip allowed, nothing breaks).
- Count the cover in "N of 40" from day one.
- Reminder copy names the page, not the task.
- Add "Hide my rhythm" to You when the contact sheet ships.

The top 7 at the top of this file are the ranked version of these changes.

**Measure it (before adding anything else):**
- Activation: a kept action page within 24 hours of finishing onboarding.
- Loop health: share of done actions that become a kept page (from the existing plan's suggestion).
- Return: D7 and week-4 return by signup week (onboarding skill method), and periods with a done action per active user.
- Guardrail: reminder opt-out rate and "Not yet" rate; a rise means pressure, not delight.

---

## Public skills and plugins on this topic (listed only, NOT installed, NOT scanned)

Megan's rule 7: scan before installing. None of these were opened or installed.
| Skill | Where | What it claims |
|---|---|---|
| hooked-ux (wondelai/skills) | https://claudeskills.info/skills/wondelai/skills/hooked-ux/ | Designs loops around trigger, action, variable reward, investment. Closest match to this research. |
| habit-design (sunnypatneedi/claude-starter-kit) | https://skills.sh/sunnypatneedi/claude-starter-kit/habit-design | Walks through a habit and its purpose. |
| gamification-loops (omer-metin/skills-for-antigravity) | https://skills.sh/omer-metin/skills-for-antigravity/gamification-loops | Separates ethical gamification from dark patterns. |
| gamification (firzus/agent-skills) | https://www.skills.sh/firzus/agent-skills/gamification | Game elements in non-game contexts tied to a behavior goal. |
| gamification-triad (coowoolf/insighthunt-skills) | https://skills.sh/coowoolf/insighthunt-skills/gamification-triad | Gamification framework. |
| gamified-app (nexu-io/open-design) | https://tessl.io/registry/skills/github/nexu-io/open-design/gamified-app/review | Gamified app design review. |
| behavioral-nudge-architect | https://mcpmarket.com/tools/skills/behavioral-nudge-architect | Nudge design. |
| reward-system-optimizer | https://findskill.ai/skills/productivity/reward-system-optimizer/ | Small wins, variable reinforcement (personal productivity, not product design). |
| habit-tracker skills (eddiebe147, jmsktm) | https://skills.sh/eddiebe147/claude-settings/habit-tracker | Track your own habits; not relevant to product design. |

**Already installed and covering this:** marketing-psychology, onboarding, churn-prevention, ui-ux-pro-max, viral-app-launch (Megan's Jonathan Maxim transcripts), marketing-loops, paywalls, growth-apple, ab-testing, analytics, synthetic-user-feedback. Recommendation: no new skill needed. If one is wanted later, hooked-ux is the only close fit, and it needs the security scan first.

---

## (d) Sources

**Megan's sources (Notion, Knowledge & Training)**
- Viral App Launch #12, payoff moments, Jonathan Maxim: https://app.notion.com/p/429997ea481081639407eb3e4dbeb1d5 · deliver results as events: lean in, landing, echo.
- Viral App Launch #15, how top apps keep users hooked, Jonathan Maxim: https://app.notion.com/p/429997ea481081acbfb1ea8ef0be05a1 · Hick, Fitts, emotional anchoring, open loops; "guide, don't force".
- Viral App Launch #16, stop day-3 drop-off, Jonathan Maxim: https://app.notion.com/p/429997ea481081e8a58be19d0e5b554a · value in 60 seconds, small steps, personalize early.
- Viral App Launch Knowledge Base §9, §12 to §16: https://app.notion.com/p/429997ea48108162b701f6d35bacad8d · full notes, including #13 monetization timing.

**Frameworks and books**
- Nir Eyal, Hooked (Farnam Street summary): https://fs.blog/hooked/ · trigger, action, variable reward, investment; investment loads the next trigger.
- Mind Tools, The Hook Model: https://www.mindtools.com/aapqtdb/the-hook-model-of-behavioral-design/ · plain summary of the 4 steps.
- TED Ideas, BJ Fogg on celebration: https://www.ted.com/ideas/how-you-can-use-the-power-of-celebration-to-make-new-habits-stick/ · celebration creates "Shine", which wires in the habit.
- Tiny Habits guide (Xavier University PDF): https://www.xavier.edu/wellbeing/documents/tinyhabitsguide.pdf · anchor, tiny behavior, celebration recipe.
- Yu-kai Chou, white hat vs black hat: https://yukaichou.com/gamification-examples/white-hat-black-hat-gamification/ · black hat "anxious and out of control"; use white hat to retain.
- Smashing Magazine, designing a streak system (2026): https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/ · grace and decay over reset; "Not all products need a streak system."

**Research**
- Dai, Milkman, Riis 2014, The Fresh Start Effect: https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Dai_Fresh_Start_2014_Mgmt_Sci.pdf · temporal landmarks raise goal pursuit.
- Dai, Milkman, Riis 2015 (PMC): https://pmc.ncbi.nlm.nih.gov/articles/PMC4839284 · causal test: landmarks spur goal starts.
- Nunes and Drèze 2006, endowed progress (PDF): https://msbfile03.usc.edu/digitalmeasures/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf · 34% vs 19% card completion.
- Norton, Mochon, Ariely 2012, IKEA effect: https://dash.harvard.edu/handle/1/12136084 · labor raises value only when the build is completed.
- Ghibellini and Meier 2025, Zeigarnik and Ovsiankina meta-analysis: https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html · resumption holds; the memory effect is not universal.
- Kahneman et al. 1993, When more pain is preferred to less: https://ius.uzh.ch/dam/jcr:5ae9adc9-61ec-4174-b37c-4b752f36c23b/Kahnemann%20et%20al.%20-%20When%20More%20Pain%20is%20Preferred%20to%20Less%20(1993).pdf · peak and end explain 94% of judgments.
- Redelmeier, Katz, Kahneman 2003, colonoscopy RCT: https://sparq.stanford.edu/sites/g/files/sbiybj19021/files/media/file/redelmeier_et_al._2003_-_memories_of_colonoscopy.pdf · a gentler end raised return rates.
- Lally 2009 via UCL: https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit · 66 days on average; one missed day doesn't matter.
- Hanus and Fox 2015 (dblp): https://dblp.org/rec/journals/ce/HanusF15 · badges and leaderboards lowered intrinsic motivation.
- Gamification and intrinsic motivation meta-analysis 2023: https://link.springer.com/article/10.1007/s11423-023-10337-7 · fails without perceived competence and autonomy.
- Radboud Strava kudos study (Running Magazine): https://runningmagazine.ca/?p=91520 · more kudos, more running; peers matter more.
- University of Washington BeReal study: https://faculty.washington.edu/alexisr/BeReal.pdf · casual sharing liked; "authenticity" pressure led to judgment.

**Products**
- Lenny's Newsletter, How Duolingo reignited user growth (Jorge Mazal): https://lennysnewsletter.com/p/how-duolingo-reignited-user-growth · retention team, CURR, streaks; DAU 4.5x in 4 years.
- Duolingo blog, Improving the streak: https://blog.duolingo.com/improving-the-streak · one lesson counts: +3.3% D14, +19% new learners on streak.
- Duolingo blog, How the streak builds habit: https://blog.duolingo.com/how-duolingo-streak-builds-habit · 7-day streak = 2.4x more likely to return.
- Android Authority, reasons to give up a Duolingo streak: https://www.androidauthority.com/reasons-give-up-duolingo-streak-3543009 · streak freeze upsells sour the mechanic.
- The Decision Lab, Streak creep: https://thedecisionlab.com/fr-CA/insights/consumer-insights/streak-creep-the-perils-of-too-much-gamification · risks of too much gamification.
- Deconstructor of Fun, Finch widgets: https://www.deconstructoroffun.com/blog/x0hd2ssr80y5n7gv0w967pg7hwd7tl · widget presence, one progress bar, adventure return windows.
- Appbot, Finch reviews and attachment: https://appbot.co/blog/finch-app-reviews-emotional-attachment-user-retention-product-loyalty/ · reciprocity with the bird drives returns.
- Slate, Finch review (Sep 2026): https://slate.com/technology/2026/09/finch-app-self-care-wellness-review.html · critic: "feeding the app" more than self-care.
- Fortune / The Conversation, why Spotify Wrapped works: https://fortune.com/2025/12/03/why-spotify-wrapped-marketing-genius-individuality-uniqueness-belonging-psychology/ · belonging vs standing out.
- Binghamton, why Wrapped goes viral: https://www.binghamton.edu/news/story/5948/why-spotify-wrapped-goes-viral-every-year · no pre-promotion; 2B+ impressions in 2023.
- Dazed, why did BeReal fail: https://www.dazeddigital.com/life-culture/article/61166/1/why-did-bereal-fail-social-media-instagram-authenticity · the 2-minute rule felt punitive.
- TechCrunch, BeReal disputes decline: https://techcrunch.com/2023/09/29/bereal-pushes-back-at-report-that-its-losing-steam-says-it-now-has-25m-daily-users/ · company counterpoint.
- Apple Newsroom, Journal app: https://www.apple.com/newsroom/2023/12/apple-launches-journal-app-a-new-app-for-reflecting-on-everyday-moments/ · private suggestions and moments as prompts.
- uxdesign.cc, why athletes are hooked on Strava: https://uxdesign.cc/why-over-100-million-athletes-are-hooked-on-strava-545708e17552 · kudos as social reward (commentary).
- Nir Eyal, Infinite scroll, the web's slot machine: https://www.nirandfar.com/the-webs-slot-machine · variable reward in feeds (Pinterest pattern).
- uxdesign.cc, Headspace and designing for mindfulness: https://uxdesign.cc/headspace-how-to-design-a-mindfulness-product-2bfb38885e9b · calm emotional design. Note: no study of Headspace or Calm streak design was found; evidence there is thin.
- Calm habit formation analysis (PMC): https://pmc.ncbi.nlm.nih.gov/articles/PMC10131734/ · notifications may create dependency rather than habit.

**Rules and regulators**
- Apple App Review Guidelines (checked Dec 10; updated Oct 16, 2026): https://developer.apple.com/app-store/review/guidelines/ · 4.5.4, 3.1.2(a)(c), 5.6, 5.6.1, 5.6.3 quoted above.
- Holland & Knight, FTC subscription enforcement after click-to-cancel was struck down: https://www.hklaw.com/en/insights/publications/2025/09/ftc-steps-up-subscription-enforcement-after-click-to-cancel-rule-struck-down · ROSCA enforcement continues.
- Gibson Dunn, FTC restarts negative option rulemaking: https://gibsondunn.com/ftc-restarts-negative-option-rulemaking-after-eighth-circuit-vacatur-enforcement-under-rosca-continues/ · rule may return.
- Osborne Clarke, proposed EU Digital Fairness Act: https://www.osborneclarke.com/insights/proposed-eu-digital-fairness-act-targets-addictive-design-dark-patterns-and-unfair · dark pattern blacklist; opt-out for compulsive-use features.
- Pinsent Masons, DFA and addictive design: https://www.pinsentmasons.com/out-law/analysis/digital-fairness-act-addictive-design-dark-patterns-crosshairs · Article 17 analysis.

**Community quotes (forums and reviews)**
- Hacker News (thread on Duolingo, May 2025), https://news.ycombinator.com/item?id=44100035:
  - lolinder: "she'd at some point begun maintaining a streak just for the sake of maintaining a streak."
  - gre: "Missing a day and then paying money to maintain your streak doesn't."
  - latentsea: "the learning itself provides the dopamine hits."
  - kemiller (the other side): "the gamification has meant I've stuck with it for a while."
- Finch App Store reviews (via Appbot): "I love my lil bird"; "I had a two year streak with my birb jelly"; a reviewer said Finch does not make them feel "'punished' or 'forced' to do it".
- Reddit user quoted by habi.app on Finch: "I loved it at first but then felt silly opening it every day."
- Android Authority writer on Duolingo: the streak "has evolved into a distinct anxiety".
- PCWorld writer after cancelling Super Duolingo: losing the streak was "the best thing that could've happened. It was freeing."

Limits: Reddit blocks our search and fetch tools, so Reddit voices come through press and review sites. Many product claims are company-reported or third-party estimates (Finch retention, Wrapped reach). The Kivetz goal-gradient numbers and the FTC 2022 report are from memory and marked so. No new Dec 10 Notion transcripts were found; see "From Megan's sources".
