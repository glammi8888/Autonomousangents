# The Editor: logic (layouts + manifestation)

Dev Lead, Dec 10, 2026. LOGIC ONLY (CLAUDE.md rule 12). No screens drawn, no Replit message sent.
Megan (Dec 10): "we need to work on the AI agent logic within the app (the editor) and see how he's going to help with layouts but also with manifestation".
Megan's rule for every choice (Dec 10): "whichever is the most intuitive to humans". Patterns: pick like a TikTok template, edit like an Instagram Story, flip like a real magazine.

Locked frame (design/PRODUCT-ARCHITECTURE.md): the Editor is the AI layer across the 4 functions, reached through the 11 mark. It is not a 5th section. "Keep the magazine as the hero. Keep the AI invisible until it is useful." Never a chatbot, productivity or goal-setting app. Megan, Oct 2: "The chat isn't the feature. The actions it can take are the feature." Spec Oct 9 (design/magazine-ai-spec.md): **the AI fills, it never designs.**

Skills used: ui-ux-pro-max, app-store-review (Mode A lens, 5.1.2(i), read-only, no scanner run), graphify (graphs/product + graphs/app). Replit app 5ab9cbce read with list_app_files / read_app_file only. Apple's guideline page re-checked live on Dec 10 for 5.1.2(i), 1.2 and 4.7.

Format for every table, same as design/brand-revamp/26-logic-per-tab.png: **what you see · what you can do · where it goes · the behavior underneath.** Copy in this doc talks to "you".

---

## A. Today: what the Editor does in code

Files (all under artifacts/ unless noted): issue11/components/Editor.tsx, issue11/components/AIConsentSheet.tsx, issue11/lib/editor/{planner,cover,pageBatch,journal,useJournalIdeas,usePageExcerpts}.ts, issue11/lib/store.tsx, issue11/app/maker.tsx, issue11/app/(tabs)/you.tsx, api-server/src/routes/editor.ts, api-server/src/lib/editorCards.ts, lib/api-spec/openapi.yaml.

Two brains, kept apart:
1. **On the phone, no AI (the layout brain).** `planPage` and `shortlistLayouts` (planner.ts) pick and rank layouts. The rules: covers are never offered as inside pages; the same layout is never used twice in a row; a breather after 3 pages without one; an opener when the topic changes; the photo count must match; your words must fit or nothing is saved ("Nothing has been cut"). Spreads may only start on even pages 2 to 38 (`canSpreadStartOnPage`, `pageBatch`), so the Dec 10 print-pairing fix has landed. The cover (cover.ts) is always L02/L01 and its cover lines are your last 3 headlines.
2. **On the server, with AI (the words brain).** One route, `POST /editor/card` (editor.ts). It calls model `claude-haiku-5-5` through Replit's built-in AI integration (env names only: `AI_INTEGRATIONS_ANTHROPIC_*`), with 600 max tokens and a 20 s timeout, and returns 1 to 3 short cards. Guards: crisis words stop the call before the AI runs, and 988 is shown on the phone and on the server; consent is checked on the server (403 without it); journal fields are refused unless `readJournal` is true; the request schema is strict; there are per-install and global daily and hourly limits; nothing is logged; the brand filter (editorCards.ts) drops any card naming a model or company, any card with "she/her", "move", an em dash or a promise; for pages and ideas, a quote must be an exact substring of your own words. The API response has no provider field (openapi.yaml `EditorResponse` = cards + crisis). Megan's "never reveal what's under the hood" rule is **met**: system instruction + reply filter + no provider field.

What you get today, by screen (Editor.tsx `rows`, `onCard`):
| Where you are | What you see when you tap the 11 | What the AI gets |
|---|---|---|
| Any screen | Full-screen ED1: "Hi [name]. What do you need?", 4 rows (Help me pick your action · Turn my journal into affirmations · Make my action smaller · Name my issue), "Ask your Editor…" field | Nothing until you send something |
| Home | 1 suggested action card, "Another idea", "Make it my action" | Your typed words, your current action text, your pace |
| Explore | 3 image subjects, tap = search | Your typed words, the board topic |
| Journal | 1 gentle question, "Write about it" | Your typed words + your latest entry **only if Read my journal is on** |
| Issue | "Let me lay this out." + "Lay out my N pages" (runs on the phone) | Nothing for the layout itself |
| Maker, on "Next" (no 11 tap) | Nothing visible: the headline and pull quote are picked from your words | **Your page words**, on every page (journal pages only if Read my journal is on). 3 s timeout, then the local pick |
| Issue tab, automatic | Up to 3 "Page idea" cards quoting your journal | Up to 3 journal entries, **only if Read my journal is on**. Once per set of entries, no retry loop |

Defaults (store.tsx `initial.settings`): `aiOn: true`, `aiConsent: null` (asked the first time you send something), `readJournal: false`, `remindEditor: false`. The 11 pulses 3 times, then stops, and stays still with Reduce Motion on. It never opens by itself.

---

## B. Layout help

Rule: the Editor **suggests, you accept or ignore**. It never makes a page for you and never saves without your tap. Layout help runs on the phone (no AI, no consent needed). The AI only picks exact lines from your words.

| # | Moment | What you see | What you can do | Where it goes | Underneath | Status |
|---|---|---|---|---|---|---|
| B1 | Suggest a layout (TikTok template) | Your page already laid out, with a strip of 6 templates under it, filled with your photos and words | Tap a template, "Try another", "See all" | Same screen; Keep page → toast with Undo | `shortlistLayouts` ranking (breather, opener, photo count, journal family) | **v1, built** (maker.tsx strip) |
| B2 | Suggest a cover | Cover screen: front and back side by side, top 3 cover templates first | Tap one, or keep yours | Cover screen; print uses it | Rank the 25 front covers by photo count and cover-line length (same pattern as B1). Today the cover is fixed to L02 | **v1.1** (needs the Cover design source, see UX review) |
| B3 | "This line would make a strong cover line" | A small card after Keep page, with your exact sentence underlined on the page | Use it · Ignore | Use it → that line becomes the first cover line. Ignore → card gone | Only when the page headline is 40 characters or fewer and is not already on the cover. Exact words, never rewritten (`exactExcerpt`, editorCards.ts exact check) | **v1.1** |
| B4 | Fit your photo (portrait vs landscape) | Templates whose frames match your photo shape come first. A landscape photo is never cropped into a tall frame without a warning: "This frame crops your photo" | Pick another template, or drag/pinch to set the crop (Instagram Story pattern) | Same screen | Read photo width/height on the phone (expo-image gives the size, no AI). Score +X when the slot ratio is close to the photo's ratio. Save the drag as `focal` (already in the data model, default 0.5/0.35) | **v1.1** (score: small. Drag: needs Megan's OK, it changes her design) |
| B5 | Spreads on even pages | On p.2 to p.38 with 2+ photos, the strip shows a 2-page spread first, labelled "2-page spread · p.N–N+1". On odd pages: "2-page spreads start on p.N+1" | Pick the spread, or a single page | Keep 2-page spread → both pages added, one Undo | `canSpreadStartOnPage` (even, 2 to 38), `pageBatch` all-or-nothing | **v1, built.** Only the "spread first" ranking is v1.1 |
| B6 | Progress toward 40/40 | Issue tab: "16 / 40". At 10, 20 and 30: one quiet line on the Issue tab, "A quarter of your issue is made." At 40: the print screen | Nothing to do; it's a label | At 40 → print | No streaks, scores or guilt (system prompt + Megan's rules). The line shows once per milestone and never as a push notification | Counter **v1, built**. Milestone line **v1.1** |
| B7 | Rhythm tip | One card on Keep page, at most once per issue per tip: "A breather page would rest the eye here" | Try it (opens the strip filtered to breathers) · Ignore | Maker | The same rule `shortlistLayouts` already uses (`needsBreather`), now said out loud | **v1.1** |
| B8 | "Lay out my N pages" | Issue tab, 11 → "Let me lay this out." | One tap re-lays out every page | Toast "Laid out by your Editor" | `editorLayoutAll` (store.tsx) replaces every layout you chose, **with no Undo**. That breaks "you accept or ignore" | **v1 bug fix: add Undo to that toast** (snapshot the pages before) |

---

## C. Manifestation help (DESIRE → IMAGINE → EMBODY → BECOME)

The stage is used **inside** the logic only. It is never shown as navigation (PRODUCT-ARCHITECTURE.md, Oct 3). Everything the Editor puts on a page is **your own words**, picked exactly. Its own words stay on small cards that never print.

| Stage | Moment | What you see | What you can do | Where it goes | Underneath | Status |
|---|---|---|---|---|---|---|
| DESIRE | Journal, tap the 11 | 1 gentle question | Write about it · Not now | Write screen with the question | AI only gets your latest entry if Read my journal is on; otherwise a fixed question | **v1, built** |
| DESIRE → page | Issue tab, "Page ideas" | Up to 3 cards, each quoting one exact sentence from your journal: "Would you like to keep this in your Issue?" | Add to my issue · dismiss | Maker with that quote | Exact-substring check on server and phone (useJournalIdeas.ts). Runs only with Read my journal on | **v1, built** |
| IMAGINE | Explore, tap the 11 | 3 image subjects for your board | Tap one → search | Explore results | Topic only, no personal text | **v1, built** |
| IMAGINE → page | After you heart 3+ images on one board | One card on the Issue tab: "Your [board] board could be a page." | Make the page · Ignore | Maker with those photos picked | On the phone, no AI. Max once per board | **v1.1** |
| EMBODY | Your weekly focus (your pace) | One action per period. 11 on Home → 1 suggested action, "Another idea" | Make it my action · Make it smaller · Not yet | Focus | "Never more than one action per period"; suggestions are alternatives, never extra commitments (system prompt) | **v1, built** |
| BECOME | "I did it" | Right after you mark it done: "Make it a page?" with your action text, exactly as written | Add a photo + Keep · Not now | Maker, `source: 'action'`, linked to the action (`linkActionPage`) | The maker path already exists; this is only the prompt at the right moment. No AI needed | **v1.1** (check whether Focus already offers it before briefing) |
| BECOME | Proof, later | When a past journal line and a newer "I did it" share words: "You wrote this in March." with both quotes | Add both to a page · Ignore | Maker | Quotes only, no claim that one caused the other. Max 1 a month | **v1.1 or later** |
| ALL | Name my issue | 1 title picked from Megan's 9 titles | Use it · Ignore | Title sheet | Fixed list in the system prompt; no invented titles | **v1, built** |

**The Editor must NEVER:**
- write your story for you: no rewriting, summarising or "improving" your words. It only picks exact lines (already enforced on the server, editorCards.ts);
- promise outcomes ("you will manifest / earn / become"): filtered today (`promises` regex) and forbidden by the system prompt;
- give therapy, diagnosis, medical, money or body advice. Crisis language stops it and shows 988;
- act chatty: no small talk, no "How are you feeling today?", no streaks, no guilt, no urgency, max 3 cards, under 170 words;
- name the model, the provider or the company;
- call you "she/her", or say "move" for "action".

**Fix for v1:** the row "Turn my journal into affirmations" asks for something the system prompt forbids (rewriting your words), and off the Journal tab no journal is sent at all. It is a button that cannot do what it says (an AI-app tell and a 2.1 completeness risk). Recommended: replace it with "Find a cover line in my journal" (exact quote, same `ideas` path). Copy change → Q2.

---

## D. Triggers and frequency (quiet by default)

| Trigger | What you see | Frequency cap | Status |
|---|---|---|---|
| The 11 mark | Floats on every screen; pulses 3 times on each mount, then still; still with Reduce Motion | Never opens by itself | **v1, built** |
| Tap 11 | ED1 landing, no AI call | When you ask | **v1, built** |
| Hold 11 | ED1 with the keyboard open | When you ask | **v1, built** |
| Maker "Next" | Nothing extra; headline picked | Every page, silent, 3 s cap | **v1, built** |
| Page ideas from your journal | Cards on the Issue tab | Once per new set of entries; dismiss hides them | **v1, built** |
| Editor reminder (notification) | 1 push | Off by default; max 1 a day; quiet 22:00 to 7:00 (V1-LOGIC-SPEC) | **v1, built** (verify the copy before submit) |
| Inline cards (B3, B6, B7, C IMAGINE/BECOME) | 1 small card at a natural pause: after Keep page, after "I did it", at 10/20/30 pages | **Max 1 inline card a day across the app.** Never on first open, never mid-edit, never on the paywall or onboarding. Ignore = that card type sleeps 7 days; 2 ignores in a row = sleeps until you tap the 11 | **v1.1** |

---

## E. Privacy and App Store

**Apple 5.1.2(i)** (live text, Dec 10, OFFICIAL): "You must clearly disclose where personal data will be shared with third parties, including with third-party AI, and obtain explicit permission before doing so."

What goes to the AI provider today:
| Data | When | Gate |
|---|---|---|
| What you type to the Editor | When you send | Consent |
| Your current action text + pace | Home, when you send | Consent |
| Board topic | Explore, when you send | Consent |
| **Your page words** | **Every "Next" in the maker** | Consent (journal pages also need Read my journal) |
| Latest journal entry (2,400 characters max) | Journal tab, when you send | Consent + Read my journal |
| Up to 3 journal entries, gift first name, occasion, issue title | Issue tab, automatic | Consent + Read my journal |
| Photos, your name, saves | **Never sent** | n/a |
| Anonymous install id | Every call (rate limits only) | n/a |

**Consent screen (CP5, AIConsentSheet.tsx):** explicit Allow / Not now, a privacy link, a switch in You › The Editor & AI, and a server-side 403 without consent. Structure: OK. Wording: it says "Only what a reply or action idea needs is shared", which does not cover page words sent on "Next".

**Three lines say less (or the opposite) of what the code does:**
1. **BLOCKER (privacy wording)**: Editor.tsx `issueLocal`: "Your page words are not sent anywhere." With AI on, `usePageExcerpts` sends them on every "Next". It is false in the app, at the exact spot a reviewer reads (direct conflict with 5.1.2(i) "clearly disclose"; INFERENCE on how a reviewer would weigh it).
2. **SHOULD FIX**: Editor.tsx landing: "Your Editor knows your issue, your actions and your journal." It over-claims (the journal only goes with the switch on; the issue is never sent as a whole), and it is a triplet (AI tell).
3. **SHOULD FIX**: you.tsx Help: "Your journal is private unless you add a page to your issue." With Read my journal on, entries go to the AI provider.

**Honest versions (for Megan's OK, Q1):**
- Editor line: "Your Editor helps with your issue and your action. It reads your journal only if you turn on Read my journal."
- Issue card: "Layouts are chosen on your phone. With AI on, your page words are shared with an AI provider to pick a headline."
- Help line: "Your journal stays on your phone. It is shared with an AI provider only if you turn on Read my journal."
- Consent body: "Your Editor uses an AI provider. What you type to it, your action and your page words are shared to make a suggestion. Journal words are shared only if you turn on Read my journal. Your photos are never shared."

**Other submission checks:**
- "An AI provider" without the brand name: Apple asks to disclose *that* data goes to third-party AI; the live text does not ask for a company name (INFERENCE). The privacy policy lists it as a service category (Megan, Nov 20). OK, MANUAL CHECK that the privacy label in App Store Connect declares "User Content" sent for app functionality.
- 1.2 "AI content creation apps" need filtering + reporting: Editor cards are private, never shown to other people, filtered on the server, and Help has a support email. Low risk (INFERENCE). Suggestion for v1.1: a "Report this" link on Editor cards that opens the existing support email.
- B8 "Lay out my N pages" without Undo: not a review risk, but a trust bug. v1 fix.
- System prompt still says "offer a print layout ('Photo', 'Words', 'Collage' or 'Editor decides')" (old v0 wording). Harmless for review; tidy in v1.1.

---

## F. v1 (submit now) vs v1.1

**Recommendation: add no new Editor behavior before submit.** Only fixes:
| v1 (fixes only, one batched Replit round after Megan's OK) | v1.1 (after launch, logic → screens → one round) |
|---|---|
| 1. The 3 honest lines + consent body (E). Copy = Megan's OK | B2 cover picker, B3 cover-line card, B4 photo-shape scoring + drag to crop, B6 milestone line, B7 rhythm tip |
| 2. Undo on "Laid out by your Editor" (B8). Bug fix | C: board → page card, "I did it → make it a page", proof pairing |
| 3. Replace "Turn my journal into affirmations" (C). Copy = Megan's OK | D: the 1-card-a-day inline system with its sleep rules |
| | "Report this" on cards; tidy the old system prompt line |

---

## G. Questions for Megan (max 3)

1. **Approve the 4 honest privacy lines in E** (Editor line, Issue card, Help line, consent body)? **Recommended: yes.** Line 1 is false today, and Apple asks for clear disclosure of what goes to third-party AI.
2. **Replace the row "Turn my journal into affirmations" with "Find a cover line in my journal"?** **Recommended: yes.** The current row asks the Editor to rewrite your words, which your own rules forbid, so it can't do what it says.
3. **First v1.1 Editor feature: "I did it → Make it a page?" (BECOME) or the cover-line card (B3)?** **Recommended: "I did it → Make it a page?"** It turns real actions into pages (the proof loop that sets ISSUE11 apart from vision-board apps), needs no AI and no new consent, and reuses the maker path that already exists.

## Suggestions
- What: one on-phone `editorNudges` rule table (trigger · cap · sleep) that all v1.1 cards read from. Why: anti-nag lives in one place and is testable. Effort: small. **Recommended**, because every v1.1 card in B and C depends on it.
