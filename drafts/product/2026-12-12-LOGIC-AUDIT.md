# ISSUE11 logic audit, TestFlight build 6 (Dev Lead, Dec 12, 2026)

**Read-only.** Nothing sent to Replit, nothing changed in the app. Board: `drafts/product/2026-12-12-logic-audit.html`.

Megan, word for word, after build 6: "The layouts feel meh to be honest and lots of it not making sense", "The app looks cheap and doesn't seem elevated to me", "The app is confusing tbh and lots of repetitive buttons and functions". Rule 12: logic first, then screens, then ONE Replit update.

**Source:** Replit app `artifacts/issue11`, read with `read_app_file` on Dec 12 (tabs, focus, win, action-done, maker, write, closeup, reader, pages, weeks, IssueHero, AppTabBar, JournalPageIdeas). The connector returns no line numbers, so lines were counted by hand (`~` = within 3 lines); the testID next to each one is exact and searchable.
**Skills:** vibe-to-pro-ui (method + AI tells, wins for ISSUE11), ux-heuristics (walkthrough, trunk test, Nielsen + severity), design-critique, ux-copy, ui-ux-pro-max (nav-hierarchy, one primary per screen, back-behavior), expo-native-ui (HIG patterns), graphify (`graphs/app/GRAPH_REPORT.md` maps only the starter repo `issue11/`, so the Replit app was read live). Compared with `design/PRODUCT-ARCHITECTURE.md`, `design/magazine/MISE-EN-PAGE.md`, `design/site-screens/15-home-v2-fit.jpg`, `design/app-v1-screens/weekly-action-2026-12-10/ISSUE11_weekly_action_v2.html`, `design/brand-revamp/26-logic-per-tab.png`, `design/V1.2-MILESTONES-MONTH-LOGIC.md`, `drafts/replit/2026-12-11-uiux-pass-fixes.md` (44 approved fixes), `drafts/replit/2026-12-11-cleanup-audit.md`.

## Verdict in one line
The core magazine feature has a **severity-4 bug** (a 2-page layout can be kept with an empty right page, section 6) and the app has **one product and three of everything**: 3 ways to finish an action (win, action-done, focus), 2 action pickers, 2 readers, 3 page-edit menus, 9 ways to start a page under 5 labels, and "X of 40" shown 3 times on Home. That repetition is most of "confusing" and a big part of "cheap": every screen stacks 3 to 7 equal buttons, so nothing reads as the main thing.

---

## 1. Today, per tab

### Tab bar (components/AppTabBar.tsx)
Home · Explore · Issue · Journal · You (`TABS`, ~line 9). Home long-press 3 s opens a hidden "Diagnostics" alert (~line 32).

### Home (app/(tabs)/index.tsx)
**You see:** a 548 pt cover photo with the masthead, this period's action as the coverline, then a count row, a progress bar, the last 3 page thumbnails + a dashed "Next" slot, an action button row, then "02 / Write" (photo + today's question), "03 / Vision" (3 photos), "Your issue" (56 pt "15 of 40", a 2nd progress bar). The floating 11 on top.

| Label (exact) | File:line · testID | Goes to | Underneath |
|---|---|---|---|
| (on open, no tap) | index.tsx:~68-76 | `/focus`, full screen | Auto-opens Focus once per period when a new period starts and no action is set |
| Tap to change it | ~179 `home-change-action` | `/focus` | Focus has no "change" option when an action is open (see C2) |
| Issue 01 · N actions · N of 40 pages · N wks › | ~207 `home-rhythm-count` | `/weeks` if "Your rhythm" is on, else `/pages` | Same row, two destinations, decided by a You setting |
| p.N thumbnails (x3) | ~229 `home-thumb-N` | `/reader` at that page | |
| p.N / Next (dashed) | ~256 `home-thumb-next` | `/maker` slot N | New page |
| I did it | ~283 `home-did-it` | `/win` | `markDone()` + haptic |
| Not yet | ~285 `home-not-yet` | `/focus?notyet=1` | Opens the Not yet sheet inside Focus |
| See p.N / See my page | ~297 `home-action-page` | `/reader` at p.N, or `/action-done` (keep step) if no page yet | |
| Pick this week's action | ~310 `home-pick-action` | `/focus` | |
| Write today's page | ~328 `home-write` | `/write` with today's question | Same as Journal header button |
| (vision photo grid) | ~336 | Explore tab | |
| Explore your vision | ~345 | Explore tab | Same as the grid above it |
| Open my issue | ~361 `home-open-issue` | Issue tab | Same as the tab bar |
| 11 (floating) | ~364 `<Editor screen="home">` | Editor card | Tap = one idea, hold = ask |

**Count:** 11 tappable things, 7 of them full-width or pill buttons. 3 progress readouts.

### Issue (app/(tabs)/issue.tsx + components/IssueHero.tsx)
**You see:** a full-bleed hero (your title, pencil), a white "Cover · Front & back cover" card, "15 / 40 pages" + "See all pages", a progress bar with an unlock tick, "5 pages to p.20 · your cover story", "Contact sheet · Showing up N weeks", a 6-column page grid, then 5 more controls.

| Label | File:line · testID | Goes to | Underneath |
|---|---|---|---|
| (on new issue, no tap) | issue.tsx:~72 | IssueTypeSheet | Auto-opens "Who's this Issue for?" when `typeChosen === false` |
| (hero tap) | ~242 `issue-hero` | `/reader` | Only when pages > 0 |
| (pencil) | IssueHero.tsx:~52 `edit-title` | Title sheet | "Name your issue." 8 ideas + "Save title" + "Let the Editor name it" (AI, consent first) |
| Cover · Front & back cover › | ~246 `issue-cover-section` | `/cover` | |
| See all pages | ~285 `see-all-pages` | `/pages` | |
| (page cell tap) | ~342 | `/reader` at page | |
| (page cell long-press) | ~346, Alert at ~315 | Alert "Page N": Edit · Share · Cancel | Only way to edit from the grid; hidden gesture |
| + (dashed cell) | ~362 `strip-new-page` | `/maker` slot N | |
| Read my issue | ~384 `read-issue` | `/reader` | Same as hero tap |
| Who's this Issue for? | ~385 | IssueTypeSheet | |
| Your weeks › | ~389 `issue-your-weeks` | `/weeks` | Same as Home count row |
| Page ideas from the Editor (cards) · More ideas · Dismiss | ~393 `JournalPageIdeas` | `/maker` with a journal quote | AI cards from your journal, shown unasked |
| Download my issue (PDF) | ~394 | PDF share | Also in Reader share sheet, 40/40 screen, Finale |
| 11 | ~399 | Editor card | |
| **At 40/40** (~203-234): Order my print · $29.99 (+ consent box), Download my issue (PDF), Read my issue, Play 40 / 40 finale, I've ordered it | | Stripe checkout / PDF / reader / finale / payment check | 5 stacked buttons. Print logic noted only |

**Count:** 14 tappable things below the hero, 3 auto/hidden behaviors.

### Explore (app/(tabs)/explore.tsx), the "My saves" function
**You see:** wordmark header, "Images." / "Saved." segments, search, topic chips (ALL CAPS), a 2-column grid with an "Upload your own" tile first, hearts on tiles, a black "What are we missing?" card at the end.

| Label | File:line | Goes to | Underneath |
|---|---|---|---|
| Images. / Saved. | ~158 | segment | |
| Search images · Clear | ~166 `explore-search` | filters | |
| All · 01 LOVE … chips | ~172 | filters | |
| Upload your own | ~190 `upload-tile` | camera roll | Saved as "upload" under the chip topic |
| (image tap) | ~199 | `/closeup` | |
| (heart, 30 pt) | ~146 | save / unsave | Under 44 pt (already in Grok triage) |
| What are we missing? · Send | ~84 `explore-missing-card` | Mail app | |
| No results: Can't find it? · Send | ~62 | Mail app | |
| Saved: board tile | ~245 | board view | "Your saves, sorted into boards." |
| Saved: Back to boards ‹ | ~222 | boards | |
| Saved empty: Browse images | ~258 | Images segment | |

### Journal (app/(tabs)/journal.tsx)
**You see:** empty: full-bleed photo, "The page is blank. The possibilities are not." + "Write my first page". With entries: hero with today's question + "Write today's page", "Your wall.", a 2-column wall of cards, each with "Make this a page".

| Label | File:line | Goes to | Underneath |
|---|---|---|---|
| Write my first page | ~48 `write-today` | `/write` | |
| Write today's page | ~63 `write-today` | `/write` | Same as Home "Write today's page" |
| (card tap) | ~88 | `/write?id=` read view | |
| Make this a page | ~103 | `/maker` with the entry words + photo | Nested inside the card button (J6) |

### You (app/(tabs)/you.tsx)
**You see:** a photo hero with "YOU" label, your name (64 pt), "Actions done · N", 7 rows, a black "Tell us what you need." card, 4 more rows, a footer line.

| Label | File:line | Goes to | Underneath |
|---|---|---|---|
| (your name) | ~110 | name sheet | No visual hint that it is tappable |
| My Issues · Your pace · Your rhythm · Notifications · App icon · Membership · The Editor & AI | ROWS ~38, row() ~73 | panels / PaceSheet / rhythm sheet | "Your pace" = how often; "Your rhythm" = show or hide the counter + contact sheet |
| Help us improve ISSUE11 / Tell us what you need. | ~117 `you-feedback` | feedback panel | The one black standout of the tab (Y2) |
| Help · Privacy · Terms · Delete all my data | ~124-127 | sheets / web | Delete flow: protected, not reviewed |
| (footer, long-press 3 s) | ~145 | crash breadcrumbs | Hidden diagnostics (cleanup #9) |

### Main modals

**Focus (app/focus.tsx).** Three different screens under one route:
| State | You see | Buttons (exact) · line | Goes to |
|---|---|---|---|
| No action | "Be your own dream girl.", 3 ideas with radios | idea rows ~185 `idea-N` · Write my own action ~194 `write-own-action` · This is my action ~197 `this-is-my-action` | sets the action, stays on Focus (now in "open" state) |
| First time | PaceSheet over it (~199) | choose a pace | forced before anything else |
| Open action | "Imagine it. Act on it. Evolve into it." + your action | I did it ~156 `focus-did-it` · Not yet ~157 `focus-not-yet` | `/win` · Not yet sheet: Make it smaller / Keep it for next week |
| Done, no page | "You did the thing." full bleed | See my page ~73 `see-my-page` | **`/maker`**, not a page |
| Done with page | "I am my own dream girl.", page card | Now p.N of your issue → ~137 · (page card) ~140 · Back home ~150 | `/reader` · `/reader` · back |
| everywhere | wordmark = back (~88), a full tab bar (~238, `AppTabBar active="index"` with no `onNavigate`) and the 11 | | |

**Win (app/win.tsx).** "You did it!", 40 story bars, your photo full bleed.
| Button | Line · testID | Goes to |
|---|---|---|
| Keep it in my issue | ~171 `win-keep-in-issue` | adds the page; button turns into "Next" |
| Change photo | ~195 `win-change-photo` | camera roll |
| Not now | ~205 `win-not-now` | `/action-done` step "next" (pick next action) |
| Share (after keep) | ~150 `win-share-btn` | StoryShareSheet |
| Next (after keep) | same button | `/action-done` step "next" (+ milestone) |

**Action done (app/action-done.tsx).** An older, parallel version of Win with 4 steps:
| Step | You see | Buttons · line | Goes to |
|---|---|---|---|
| lift | your cover rising, "Week 7. Done. Your page is coming in." | tap anywhere ~245 | keep |
| keep | your page on black | Not now ~271 · Keep this page ~291 · Change photo ~301 · Change layout ~310 | next |
| next | "Your next action" + Same again + 3 ideas + "Or write my own" | Not now ~365 `action-done-next-skip` · Set it ~420 `action-done-set-next` | back, or surprise |
| surprise | milestone spread, 4 circles 5 to 20 | See it ~470 | `/pages` |
Reached from: Win "Not now" / "Next", and Home "See my page" when the action has no page (index.tsx ~303, `skipLift=1`).

**Page maker (app/maker.tsx).** "New page · Step 1 of 3".
| Step | Buttons · line | Underneath |
|---|---|---|
| 1 Pick | Close ~276 · tabs Your saves / Upload / Words ~290 · Upload from your camera roll ~306 (inside Your saves) · Upload from your camera roll ~385 (Upload tab) · photo tiles · Words box ~405 · Next ~412 `maker-next` | Upload appears twice on the same screen |
| 2 "Laying out page…" | none | a spinner, not a step |
| 3 Preview | 6 layout tiles ~445 · See all / Gallery ~460 · Photos · Words · Color · Flip · Try another ~485 · Keep page ~545 `keep-page` | "Try another" = next tile in the strip right above it |
| after Keep | `router.back()` | no landing moment, no toast; you are dropped where you came from |

**Write (app/write.tsx).**
| Mode | Buttons · line | Goes to |
|---|---|---|
| write | Close ~100 · Add a photo ~186 · Done ~190 `journal-done` · Add to my issue ~191 | Done opens the "Saved. Just for you." sheet |
| saved sheet | Add to my issue ~200 · Keep it in my journal ~201 | `/maker` · back |
| read (old entry) | ‹ Back ~131 · Edit ~134 · Share ~137 · Add to my issue ~154 | write mode · share text · `/maker` |
"Add to my issue" appears 3 times in this one flow.

**Close-up (app/closeup.tsx).**
| Button | Line | Goes to |
|---|---|---|
| ‹ Back | ~38 | back |
| (heart, top right) | ~41 | save toggle |
| Add to my issue | ~50 `closeup-add` | `/maker` with the image |
| Save / Saved ♥ | ~51 | the same save toggle as the heart |
| More like this · See all → | ~58 | Explore with the topic as search |
| thumbnails | ~63 | another close-up (stacks screens) |
| tab bar | ~69 `AppTabBar active="explore"` (no `onNavigate`) | `router.replace` |

**Reader (app/reader.tsx).** Done ~93 `reader-done` · Edit ~96 `reader-edit` (sheet: Pick a layout · Swap a photo · Edit my words, ~115-136) · Share ~97 (StoryShareSheet or "Share your issue." PDF sheet). Swipe only. Empty issue: "No pages yet." + Make a page + Done (~44).

**All pages (app/pages.tsx).** ‹ Back ~170 · **Read** ~175 (opens a 2nd, vertical reader, "Swipe up to flip", ~285) · front/back cover "Edit" · page tap → sheet: Pick a layout · Swap a photo · Edit my words · Delete page (~232-240) · dashed empty cells · pinned **Make p.N** ~205 `pages-make-next`.

**Your weeks (app/weeks.tsx).** Film-strip "contact sheet" of periods; tap a frame → `/reader`, tap the current frame → `/focus`.

---

## 2. Cognitive walkthrough + trunk test (ux-heuristics)

Method: ux-heuristics (Krug, Nielsen 1-10, severity 0 to 4), design-critique, ux-copy. Codes used below: **H1** visibility of status · **H2** match the real world · **H3** user control · **H4** consistency · **H5** error prevention · **H6** recognition over recall · **H7** flexibility · **H8** minimalist design · **H10** help · **K1** Krug "don't make me think" · **K3** "get rid of half the words" · **Trunk** Krug trunk test. Severity: 0 none · 1 cosmetic · 2 minor · 3 major · 4 blocks the task.

### Walkthrough of Megan's 4 key tasks (iPhone, member, read from code)
| Step | What you must do | Does the screen tell you? | Breaks |
|---|---|---|---|
| **A. Open the app** | land on Home | Monday or a new period: Focus slides in by itself (index ~68-76) before Home is seen | H3, K1 · sev 3 |
| | understand "what now" | 7 buttons + 3 progress readouts on one scroll; "I did it" is the right one but competes with "Write today's page", "Explore your vision", "Open my issue" | H8, K1 · sev 3 |
| **B. Make a page** | find where | 9 doors, 5 labels (D1). From Issue: the "+" cell is a 1/6-width dashed tile among 40 tiles | H4, H6 · sev 3 |
| | pick content | "Your saves / Upload / Words" + an Upload button inside Your saves | H4, H8 · sev 2 |
| | choose a layout | spreads are offered even when your content fills only the left half; the right half shows **empty** (L1) | H5, H1 · **sev 4** |
| | keep it | "Keep page" closes the maker with no landing; you don't see where the page went (C8) | H1 · sev 3 |
| **C. Finish an issue (40 pages)** | see progress | count shown, but "5 pages to p.20 · your cover story" (issue ~303) promises a reward that does not exist yet (v1.2 gap 1) | H2 · sev 2 |
| | find a page to fix | long-press (hidden) or All pages → tap → sheet; 3 different menus (D6) | H6, H4 · sev 3 |
| | know where a spread starts/ends | no spine, label "p.2 of 40" on a 2-3 spread, Issue grid splits spreads across rows (L2-L5) | H2, H4 · sev 3 |
| **D. Print** | reach print | only at 40/40 (Issue tab turns into the print screen); no preview of this earlier except "N to print" in All pages | H1 · sev 2 |
| | order | consent box + "Order my print · $29.99" is clear; but 4 more buttons under it (C18) | H8 · sev 2 |
| | after paying | "I've ordered it" is a self-report button (print, noted only) | H1 · sev 2 |

### Trunk test (drop in cold: brand? which screen? sections? my options? where am I? search?)
| Screen | Brand | Screen name | Sections | Options clear | You are here | Result |
|---|---|---|---|---|---|---|
| Home | yes, but the masthead shrank to 40 pt (H-1) | none on screen ("Issue 01 · Week 14" label) | tab bar | no: 7 equal buttons | tab bar | **partial** |
| Explore | yes | "Images." / "Saved." · tab says Explore · Megan named it My saves | tab bar | yes | tab bar | **partial** (3 names) |
| Issue | yes | "Your personal magazine" + title | tab bar | no: 14 controls | tab bar | **partial** |
| Journal | yes | header shows the date, not "Journal" (empty state shows "Journal") | tab bar | yes | tab bar | **partial** |
| You | yes | "You" | tab bar | mostly | tab bar | pass |
| Focus | yes (wordmark = back) | "01 / Focus" + "p.01": reads like page 1 of your magazine | a tab bar shows "Home" active on a full-screen moment | yes | wrong (says Home) | **fail** |
| Maker | no | "New page · Step 1 of 3" | none (modal, fine) | yes | step label | pass |
| Reader | no | "p.N of 40" / "Cover" | none | Done / Edit / Share | slider | pass, spread label weak (L3) |

**Heuristic score (ux-heuristics scoring): 5 / 10.** One severity-4 issue (empty spreads), eight severity-3 issues; navigation, consistency and minimalism rows of the Quick Diagnostic fail. To reach 9-10: fix L1, merge the duplicate flows (D1-D6), one primary per screen.

---

## 3. Duplicates (16)

| # | Same thing, many doors | Where | Principle broken · sev | Keep ONE (recommended) · why |
|---|---|---|---|---|
| D1 | **Start a page: 9 doors, 5 labels** ("Next", "+", "Make p.N", "Make a page", "Add to my issue", "Make this a page", idea cards, "See my page") | index ~256 · issue ~362 · pages ~205 + empty cells · reader ~44 · closeup ~50 · write ~154/191/200 · journal ~103 · JournalPageIdeas · focus ~73 | H4 consistency, H6 · **3** | **"New page" lives only on the Issue tab** (the next slot, the tab's one primary). From content (image, journal entry) it is always **"Add to my issue"**. Two labels instead of five. |
| D2 | **Finish an action: 3 flows** | win.tsx · action-done.tsx (lift + keep) · focus.tsx "You did the thing." → maker | H4, H8 · **3** | **Keep Win ("You did it!")**: the Dec 11 reconnected loop, the only one with Share, the one Megan tested. Retire action-done lift/keep and the Focus done screen. |
| D3 | **Pick the next action: 2 pickers** | focus ~185-197 · action-done "next" | H4 · **2** | **Keep the Focus picker**, opened after Win's "Next". |
| D4 | **I did it / Not yet: 2 places** | index ~283/285 · focus ~156/157 | H4, H8 · **2** | **Keep Home** (on the cover). Focus becomes the picker only. |
| D5 | **Readers: 2 (3 with Finale)** | reader.tsx (horizontal) · pages.tsx "Read" modal (vertical) · finale | H4 · **2** | **Keep reader.tsx** (+ approved R3 tap zones). Remove "Read" from All pages. |
| D6 | **Edit a page: 3 menus + 1 bug** | issue ~315 long-press Alert · reader ~115 sheet · pages ~232 sheet (+ Delete) · pages flip "Edit" | H4, H6 · **3** | **Keep the All pages sheet** (it has Delete), open it from Reader "Edit" too; drop the long-press Alert. Bug: pages.tsx "Swap a photo" passes no `mode`, so it equals "Pick a layout" (reader.tsx passes `mode: 'photo'`). |
| D7 | **"X of 40" on Home 3 times** | count row ~214 · Progress ~222 · "Your issue" 56 pt count + 2nd bar ~357-360 | H8, K3 · **2** | **Keep the count row**; drop the "Your issue" block. |
| D8 | **Open the Issue from Home: 3 doors** | "Open my issue" ~361 · thumbnails ~229 · count row ~207 | H8 · **1** | **Keep the thumbnails**; "Open my issue" repeats the tab bar. |
| D9 | **Explore from Home: 2 doors side by side** | vision grid ~336 · "Explore your vision" ~345 | H8 · **1** | **Keep the grid tap**, drop the pill. |
| D10 | **Write today's page: Home + Journal** | index ~328 · journal ~63 | H8 · **1** | **Keep Journal's** as the primary; Home's Write becomes a quiet tappable card. |
| D11 | **Your weeks: 2 doors, 2 "contact sheets", 2 settings** | Home count row · Issue "Your weeks" ~389 · Issue grid "Contact sheet" ~308 · You "Your pace" + "Your rhythm" | H4, H2 · **2** | **One door: Issue → "Your weeks"**. Call the Issue grid "Your pages". Merge Rhythm into the Pace panel. |
| D12 | **Feedback: 4 places, loudest on You** | explore ~84 + ~62 · you ~117 · Help | H8 · **1** | Already solved by approved **Y2**. |
| D13 | **Download PDF: 4 places** | issue ~394 · 40/40 ~227 · reader share · finale | H8 · **1** | **Keep Reader → Share** and the 40/40 screen. |
| D14 | **Save an image twice on one screen** | closeup heart ~41 + "Save" pill ~51 | H8, H4 · **1** | **Keep the pill**, drop the top heart. |
| D15 | **Camera roll twice on maker step 1** | maker ~306 + Upload tab ~385 | H8 · **2** | Solved by approved **M3**; then remove the "Upload" tab (Photos · Words). |
| D16 | **Two "Not now" in a row** | win ~205 → action-done ~365 | H3 · **2** | Solved by D2 + D3: Win "Not now" goes Home. |

Also on every tab: the wordmark masthead + a label repeating the tab name ("YOU", "JOURNAL"). Approved **Y1** removes it on You; do the same on Journal.

---

## 4. Confusing (18)

| # | What | Where | Principle broken · sev | Why it confuses |
|---|---|---|---|---|
| C1 | "See my page" opens the **page maker** | focus ~73 | H2, H4 · **3** | Promises your page; lands on "What goes on this page?". |
| C2 | "Tap to change it" can't change it | index ~179 → focus | H2, H3 · **3** | Focus only offers I did it / Not yet when an action is open. Dead end. |
| C3 | Focus opens by itself | index ~68-76 | H3, K1 · **3** | A full-screen modal slides over Home with no tap. |
| C4 | Same row, two destinations | index ~211 | H4 · **2** | Count row opens Your weeks or All pages depending on a You setting. |
| C5 | Two things called "contact sheet" | issue ~308 vs weeks.tsx | H4, H2 · **2** | Page grid and film strip share a name. |
| C6 | "Your pace" vs "Your rhythm" | you ROWS ~38 | H2, K3 · **2** | Near-synonyms; one is only a show/hide toggle. |
| C7 | "Step 1 of 3", step 2 is a spinner | maker ~276, ~423 | H1, H2 · **1** | Approved M6 would make it louder: use 2 steps. |
| C8 | Maker ends with no landing | maker `keep()` → `router.back()` | H1 · **3** | You don't see where the page went; the action flow gets a celebration, the maker nothing. |
| C9 | Hidden gestures | issue long-press ~346 · You name ~110 · Home tab 3 s · You footer 3 s | H6, H7 · **2** | Edit/Share and rename are invisible; diagnostics must leave the store build. |
| C10 | Reader swipe only, "p.1" on the cover | reader ~93-150 | H6 · **2** | Solved by approved **R3 + R4**. |
| C11 | Focus has no visible back | focus ~88 | H3 · **2** | Solved by approved **F1**. |
| C12 | Tab bar on full-screen moments | focus ~238 · closeup ~69 | H4, Trunk · **2** | Partly solved by **F5**. These use AppTabBar's `router.replace` fallback, so **cleanup #17 is wrong**: keep that branch until both are gone. |
| C13 | Done → asked again | write ~190 → ~200 | H8 · **2** | "Done" opens a sheet asking the button-next-to-it's question. |
| C14 | "Not now" leads to another task | win ~205 → action-done "next" | H3 · **2** | Saying not now hands you "Your next action". |
| C15 | AI cards shown unasked on Issue | issue ~393 | H8 + "AI invisible until useful" · **2** | Repeats Journal's "Make this a page". |
| C16 | 4 names for one thing | Explore · "Saved." · "03 / Vision" · "Your vision" · "Your saves" | H4, H2 · **2** | Megan named it **My saves** (Oct 16). |
| C17 | "Who's this Issue for?" mid-screen | issue ~385, auto-opens ~72 | H8 · **1** | A once-per-issue setting between daily rows. |
| C18 | 40/40: 5 stacked buttons | issue ~223-230 | H8 · **2** | Print: noted only. |

**Top 5 (most felt):** L1 empty spreads (sev 4) · C2 "Tap to change it" dead end · D2/C1 three "you did it" flows, "See my page" opens the maker · C3 Focus opening by itself · D1 nine doors and five labels to start a page.

### UX copy for the confusing labels (ux-copy: verb first, outcome matches label, same term everywhere). Copy changes: need Megan's OK.
| Today | Problem | Proposed |
|---|---|---|
| See my page (Focus, opens the maker) | outcome doesn't match | gone with D2, or "Make my page" |
| Tap to change it | can't change | "Change this week's action" (and make it work) |
| Make this a page / Add to my issue / Make p.N / Make a page / Next | 5 labels, 1 action | "Add to my issue" (from content) · "New page" (Issue tab) |
| Contact sheet · Showing up N weeks (Issue grid) | same name as the film strip | "Your pages" |
| Your rhythm | jargon | merged into "Your pace" as "Show my weeks" |
| New page · Step 1 of 3 | step 2 is not a step | "New page · 1 of 2" |
| Keep page (closes silently) | no outcome | keep the label; add the toast "Added to your Issue · Undo" (approved Nov 20 board) |
| Saved. / Explore your vision / Your vision | 3 names | "My saves" |

---

## 5. Home: the logo and the empty bottom (Megan, Dec 12)

Megan, word for word: "The logo in the homepage is too small which I hadn't agreed to." and "there is a lot of white space in the bottom of the homepage too".

| | Today (code) | Approved | When it changed |
|---|---|---|---|
| **Logo** | `<Wordmark light size={40} />` on the photo, index.tsx ~170 = **40 pt tall** | Home v2, Megan Nov 20 (`design/site-screens/15-home-v2-fit.jpg`, logic board 26 "Home v2 (Megan, Nov 20)"): ink masthead on paper above the cover, about **118 pt tall x 156 pt wide** at 390 pt (measured: 164 px of 543 px wide image) | Dec 10: the Dev Lead weekly-action design `design/app-v1-screens/weekly-action-2026-12-10/ISSUE11_weekly_action_v2.html` (`hHome`, `.mhead` logo `height:40px`) put a 40 px white logo on the photo hero. Megan built it herself as **Replit task #40** from that file (`drafts/replit/2026-12-10-weekly-action-check.md`). The brief `2026-12-10-weekly-action-PROMPT.md` § 1 and the 23 numbered review fixes she approved ("yes to all") never mention the logo size. **Change made without Megan's approval.** |
| **Bottom space** | ScrollView `paddingBottom: 96` (index.tsx ~146) under the last button "Open my issue"; the tab bar is a normal bar, not floating ((tabs)/_layout.tsx `tabBar` → AppTabBar in the layout flow), so the 96 pt is empty paper on top of the tab bar. Same pattern: Issue 110, Explore 110, Journal 110 | The approved Home file ends the scroll about 50 px after "Open my issue" (`hHome`: 2010 px scroll, tab bar 84 px outside it). Nothing else is designed below it | Same Dec 10 round (#40) or earlier; the 96 was sized for a floating tab bar |

**Fix (fidelity, goes straight into the next batch):** masthead back to the approved Home v2 size (about 156 pt wide, full logo visible, never cropped). Bottom: padding = the 11 mark's height + 16 pt (same rule as approved J5 / E5), on all 4 tabs. If Megan says yes to Q1 the "Your issue" block goes too, and Home ends on the 03 Vision card.

---

## 6. Magazine layouts: spreads, and the empty 2-page layout (Megan, Dec 12)

Megan, word for word: "there are bugs in the layouts and it's not clear whether the 2 page templates where they start vs where they finish" and "The 2 page section layout was present but it's empty". Rules: `design/magazine/MISE-EN-PAGE.md`.

### 6a. Why a 2-page layout shows up empty (L1, **severity 4**, blocks the core magazine feature)
1. A spread is two layout files, e.g. `lib/layouts/defs/Y01-L.ts` + `Y01-R.ts`. When a page has `spreadGroup`, `resolveNodes()` uses `pairFor()` (lib/layouts/engine.ts, "registry + spread pairing" near the end) to merge both halves into one 1200 x 776 spec with **global** slots: left photos first, then right photos; left text slots first, then right.
2. Photos fill global slots in order (`P(i) = photoMap[side][i]`), words fill text slots in document order (`allocateText()`, engine.ts top). So the **left page eats everything first**.
3. Example Y01: left = 1 photo + 2 body columns of 1,352 characters each; right = 4 photo cards + 4 standfirsts. With the usual 1 photo and a 1-line action, the right page gets **0 photos and 0 words**: it renders as 4 empty lilac cards on lilac. Empty text nodes are dropped (`if (!text || !text.trim()) return null`) and an image slot with no photo prints as an empty box (`if (n.photo === undefined) return '<div …></div>'` in the PDF renderer; the app renderer `lib/layouts/native.tsx` was not read, so check it on device).
4. The maker offers it anyway: the template strip shows spreads whenever the slot allows (`asSpread = canSpreadAtN && spreadPartner(l.id) && l.side === 'left'`, maker.tsx ~440), the preview only *says* "This layout holds 5 photos (1 of 5 added). Add 4 more to fill every frame." (maker.tsx ~430), and **Keep is not blocked** (`keep-page` ~545). `addSpread()` then stores both halves with the same photos/words (maker.tsx `keep()`), and the empty half goes into the Reader and the print PDF.
5. Breaks MISE-EN-PAGE § 5 "Every spread has photos: at least 1, and 2–6 is the norm" in spirit (one half has none) and MakerSpread's own rule "no invented content" keeps the empty half empty.

**Fix (recommended, in order):**
- (a) **Never offer a spread the content can't fill.** In `shortlistLayouts()` (lib/editor/planner.ts, not read in full: verify what it checks today) only include a spread when `photos.length >= getLayoutPlanningSlots(layout, true).photos.length` and the words reach at least one text slot on the right half; otherwise offer single pages only.
- (b) If she picks one anyway from "See all": every empty frame shows **"+ Add photo"** inside the maker (tap = her saves / camera roll, Camera roll first), and **Keep is disabled** with "Add 4 photos, or pick a single page". Never fill from stock and never auto-pick her photos (her magazine, her choice).
- (c) Guard in the store and the PDF: refuse to save or print a spread half with 0 filled photo slots and 0 words (test: every Y-spread with 1 photo + 10 words must be rejected by the shortlist).

### 6b. Where a spread starts and ends: today
| Where | What you see | File | Why it's unclear |
|---|---|---|---|
| Maker preview | two halves, a **1 px grey line** as the fold; a 10 pt chip "2-page spread" / "Single page" + grey text "Left & right together · p.6–7" | components/MakerSpread.tsx (divider `left: half - 0.5, width: 1`) · maker.tsx ~418-428 | No spine; the chip is tiny; on a single page the other half is a flat beige block (`C.paperWarm`), so a single page also looks like half a spread. |
| Maker template strip | spread tiles 116 pt with both halves at 98 pt total; name has "(left)" stripped | maker.tsx `TemplateStripTile` ~40-80 | At 49 pt per half you can't tell one page from two. |
| Reader | spreads side by side, but the label says **"p.2 of 40"** on the 2-3 spread; a missing facing page is a beige half with "p.N" | reader.tsx ~95 (`setIdx(slide.left ?? slide.right)`), blank half ~80 | Never says "p.2–3"; a single page reads as a broken spread. |
| Issue tab grid | **6 columns, p.1 first**: pairs 2-3, 4-5 sit in a row, then **6 \| 7 splits across the row break** (also 18-19, 30-31) | issue.tsx ~331 `numColumns={6}` | The grid ignores spreads entirely. (Assumes `buildContactSheet()` starts at p.1; verify on device.) |
| All pages | spread rows `[2,3] … [38,39]`, but the halves are separate tiles with a **4 pt gap** and separate shadows | pages.tsx `BOOK_ROWS`, `gap: 4` | Approved **S1** fixes this one (one shared shadow + centre fold). |
| Home thumbs / Win | single pages only; the right half of a spread can show alone as "p.7" | index.tsx ~229 · win.tsx | A half page shown alone. |

### 6c. Other layout bugs found
| # | Bug | File | Sev |
|---|---|---|---|
| L2 | Issue grid splits every 3rd spread across rows (above) | issue.tsx ~331 | 3 |
| L3 | Reader label "p.2 of 40" on a 2-page spread; blank beige half | reader.tsx ~95, ~80 | 2 |
| L4 | No spine shadow anywhere in the app (MISE-EN-PAGE § 2: "a 100 px soft gradient centred on the fold") | MakerSpread.tsx divider · pages.tsx gap 4 | 2 |
| L5 | Spread tiles too small to read in the strip | maker.tsx TemplateStripTile | 2 |
| L6 | Layout data breaks the rules: Y01-R uses font **"Unbounded" 900** (§ 3: Inter Tight only) and **rotated sticker cards** (`tf: matrix(...)` rotations; § 5: never rotated collage). Likely in other generated defs too: add a test that fails on any `family` other than Inter Tight and any rotation | lib/layouts/defs/Y01-R.ts | 2 |
| L7 | Y43-R has no Y43-L: a "right half" design used as a single page (the engine comment admits it) | lib/layouts/index.ts · engine.ts `spreadPartner` | 1 |
| L8 | The default fallback layout is a right-half spread design: `resolveLayout()` falls back to `'Y39-R'` | components/PageView.tsx `resolveLayout` | 2 (verify which pages hit it) |

### 6d. Proposed clear rule for spreads (needs Megan's OK for the look; the logic is a fix)
1. **A spread is one object everywhere**: two halves side by side, one shared shadow, a soft spine in the middle (MISE-EN-PAGE § 2), in the maker, Reader, All pages, Issue grid and Home thumbs.
2. **Always labelled as a pair**: "p.6–7 · 2-page spread" in the Reader and maker; folios bottom-outer on each half (left page number bottom-left, right page bottom-right).
3. **Issue grid in book order**: row 1 = cover | p.1, then 2-3, 4-5 … (2 pairs per row = 4 columns), so a spread never breaks across a row. Same order as All pages and the print PDF.
4. **Spreads start on even pages only** (already true: `canSpreadStartOnPage`), and the maker always shows the real facing page next to a single page, never a beige block.
5. **Never an empty half** (6a): offered only when the content fills both halves; otherwise "+ Add photo" frames in the maker and Keep disabled.
6. **Turning**: the Reader turns one spread per swipe or tap (already), and Home shows a spread as one double thumbnail.

---

## 7. Proposed SIMPLE logic (max 1 primary per screen, magazine first)

| Screen | Today | Proposed | Primary |
|---|---|---|---|
| **Home** = this week | Cover + 7 buttons + 3 progress readouts + 3 sections with pills; Focus can open by itself | Cover with your action stays the hero. Under it: one count line + last 3 pages (tap = read). 02 Write and 03 Vision stay as **quiet editorial cards** (tap the card), no pills. "Your issue" block removed. Focus opens only on tap. Masthead back to the approved size; bottom padding = 11 mark + 16 pt. | **I did it** (open) · **Pick this week's action** (none) · **See p.N** (done) |
| **Issue** = the magazine | Hero + cover card + count + See all + bar + unlock + grid + Read + Who's it for + Your weeks + AI ideas + PDF | Hero (tap = read) · "Your pages" grid in book order, 2 pairs per row so spreads never split (tap = read, Edit inside the Reader) · next slot pinned as the one button · 3 quiet rows: Cover · Your weeks · All pages. "Who's this Issue for?" moves into the title sheet. AI ideas move behind the 11. PDF moves to Reader → Share. | **New page (p.N)** |
| **Explore** (My saves) | Images / Saved, upload tile, hearts, feedback card | Same, plus: one name (My saves) everywhere, chips in sentence case (E1), Camera roll tile (E3). | none (browsing); tile tap = close-up |
| **Close-up** | Heart twice, Add, See all, tab bar | Back · image · **Add to my issue** + Save · More like this. No tab bar. | **Add to my issue** |
| **Journal** | Header button + wall + card button | Same, cards use one label, card and its button are two targets (J6). | **Write today's page** |
| **Write** | Done + Add to my issue + sheet asking again | Autosaves. Bottom: Add a photo · **Add to my issue**. "Done" just closes (Saved shown in the header, already there). | **Add to my issue** |
| **You** | 11 rows + black feedback card + hidden name edit | Approved Y1 to Y5: grouped rows, membership as the one card; Pace + Rhythm merged; name row "Your name" visible. | **Become a member** (non-members only) |
| **Action done** | Win, or action-done (4 steps), or Focus "You did the thing" | ONE: **Win** → Keep → (milestone moment if any) → Focus picker for next → Home. "Not now" → Home. | **Keep it in my issue** |
| **Focus** | Picker + did-it screen + 2 done screens + pace sheet + tab bar | **Picker only**: 3 ideas + Write my own. ‹ back (F1), no tab bar (F5). Opened by tap. "Tap to change it" opens it with the current action pre-picked. | **This is my action** |
| **Page maker** | 3 tabs, upload twice, fake step 2, strip + Try another, closes silently | 2 steps: **Pick** (Photos with Camera roll tile, Words) → **Preview** (strip + See all, Color, Flip; "Try another" removed). Spreads offered only when your content fills both halves; empty frames show "+ Add photo" and block Keep. After Keep: open the Reader on the new page with "Added to your Issue · Undo" (approved Nov 20 logic board, step 3). | Next · then **Keep page** |
| **Reader** | Swipe only, 2nd reader in All pages, 3 edit menus | The only reader. Tap zones (R3), Cover/Back cover labels (R4), 11 hidden (R5). Edit = the one page sheet (with Delete). | none (reading) |

### Which approved v1.2 fixes (the 44) already solve these
| Approved fix | Solves |
|---|---|
| Y2 membership card, feedback a row | D12 (fully) |
| M3 Camera roll as first tile (+ E3 upload tile) | D15 (fully) |
| F1 ‹ chevron on Focus | C11 (fully) |
| R3 tap zones + R4 Cover / Back cover | C10 (fully) |
| F4 one full-width "I did it" | D4 (partly: Focus keeps the button) |
| F5 hide tab bar on Focus | C12 (partly: close-up still has one) |
| Y1 remove "YOU" label | repeated tab labels (partly: Journal not covered) |
| Y4 three groups in You | C6 (partly: Pace/Rhythm still 2 rows) |
| J6 card and button as two targets | D1 (partly: the label stays different) |
| M6 3-part progress bar | **conflicts** with C7: make it 2 parts |
| S1 one shared shadow + centre fold (All pages) | L4 (partly: maker, Reader, Issue grid not covered) |

**Count:** of 44 issues (16 duplicates + 18 confusing + 8 layout bugs + 2 Home fidelity), **4 are fully solved** (D12, D15, C10, C11) **and 5 partly** (D1, D4, C6, C12, L4 via S1) by the 44 approved fixes; 35 need the new logic, the layout fixes or a fidelity fix. The approved fixes are mostly look (35 of 44 are visual), which is why build 6 still feels repetitive: they polish each screen but don't remove any.

### Straight into the next batched Replit message (bug / fidelity, no OK needed)
0. L1 empty spreads (6a a-c), L2 Issue grid in book order, L3 Reader "p.6–7" label, L6 font/rotation test, Home logo back to the approved size + bottom padding (section 5).
1. pages.tsx "Swap a photo" passes no `mode`, so it equals "Pick a layout": pass `mode: 'photo'` like reader.tsx.
2. "Tap to change it" must open Focus able to change the action (or the label is wrong).
3. Focus "See my page" (FC5Lands) opens the maker: point it at the Reader, or retire the screen with D2.
4. Correct cleanup #17: the AppTabBar `router.replace` branch is live (focus.tsx, closeup.tsx).

### Protected areas (noted only, not proposed for change)
- Paywall / lib/membership.tsx / lib/membershipAccess.ts: not reviewed here. Open from Dec 11: "Delete all my data" is not reachable by non-members behind the hard paywall.
- Onboarding: Home's auto-Focus skips Path B until a pace is chosen (index ~71); the first-time PaceSheet inside Focus is part of that flow. No change proposed without Megan.
- Print (issue.tsx 40/40, not api-server): "I've ordered it" self-report + the archive Alert stay as they are; only the button stack is flagged.

---

## 8. Questions only Megan can answer (3)

1. **Home: keep 02 Write and 03 Vision as quiet tappable cards (no pills), and remove the "Your issue" block + "Open my issue"?** Recommend **yes**: it keeps your Home v2 magazine look and cuts Home from 7 buttons to 1 main one plus the cards.
2. **One "you did it" flow: keep "You did it!" (Win) and retire the older dark "Your page is coming in / Keep this page" steps and the Focus "You did the thing." screen?** Recommend **yes**: Win is the one you tested on Dec 11 and the only one with Share; 3 screens become 1, and the next action is always picked in the same place.
3. **One label for turning anything into a page: "Add to my issue" (close-up, Write, Journal cards), and "New page" only on the Issue tab?** Recommend **yes**: today there are 5 labels for one action; two labels tell you where you are (from something vs from scratch). This is a copy change, so it needs your word.

## Next step (after Megan's answers)
Draw the proposed screens as one HTML board (v1 | v2 per tab, from the real renders), Megan approves, upload to attached_assets/, then ONE Replit message together with the 44 approved fixes and the 4 bug fixes above. "Save everything. Don't publish."

## Addendum (Megan, Dec 12, build 6, screenshot drafts/replit/testflight-build6/edit-p3-text-fit.png)
Megan, word for word: "the problem is thst the text size on the layouts is fixed and doesn't make sense with what we're trying to make".
Seen on Edit p.3 (Cool Girl layout + left page "Book"):
- Her one sentence is split: headline shows "I am in the" only; the rest is chopped into tiny captions under each photo. Same on the left page ("Book yourself a" / "facial.").
- Text sizes are fixed per layout slot, whatever the text length.
- 3rd photo frame empty, its caption floats alone.
- Label "SINGLE PAGE · P.3 BESIDE P.2 · 2-PAGE SPREADS START ON P.4" is confusing.
Proposed fix (smart text fit), severity 4:
1. Never split one sentence across headline and captions.
2. Headline auto-sizes to fit (min/max per layout), never truncated.
3. Long text flows into body text at a print-readable size (min ~9 pt at print scale).
4. Photo captions render only when she wrote a caption for that photo; empty slot = no caption.
5. Words panel: she can mark which part is the headline; default = first short phrase.
6. Replace the label with "Pages 2–3" (and "Page 3" for a single page).
