# ISSUE11 logic audit, TestFlight build 6 (Dev Lead, Dec 12, 2026)

**Read-only.** Nothing sent to Replit, nothing changed in the app. Board: `drafts/product/2026-12-12-logic-audit.html`.

Megan, word for word, after build 6: "The layouts feel meh to be honest and lots of it not making sense", "The app looks cheap and doesn't seem elevated to me", "The app is confusing tbh and lots of repetitive buttons and functions". Rule 12: logic first, then screens, then ONE Replit update.

**Source:** Replit app `artifacts/issue11`, read with `read_app_file` on Dec 12 (tabs, focus, win, action-done, maker, write, closeup, reader, pages, weeks, IssueHero, AppTabBar, JournalPageIdeas). The connector returns no line numbers, so lines were counted by hand (`~` = within 3 lines); the testID next to each one is exact and searchable.
**Skills:** vibe-to-pro-ui (method + AI tells, wins for ISSUE11), ui-ux-pro-max (nav-hierarchy, one primary per screen, back-behavior), expo-native-ui (HIG patterns), graphify (`graphs/app/GRAPH_REPORT.md` maps only the starter repo `issue11/`, so the Replit app was read live). Compared with `design/PRODUCT-ARCHITECTURE.md`, `design/brand-revamp/26-logic-per-tab.png`, `design/V1.2-MILESTONES-MONTH-LOGIC.md`, `drafts/replit/2026-12-11-uiux-pass-fixes.md` (44 approved fixes), `drafts/replit/2026-12-11-cleanup-audit.md`.

## Verdict in one line
The app has **one product and three of everything**: 3 ways to finish an action (win, action-done, focus), 2 action pickers, 2 readers, 3 page-edit menus, 9 ways to start a page under 5 labels, and "X of 40" shown 3 times on Home. That repetition is most of "confusing" and a big part of "cheap": every screen stacks 3 to 7 equal buttons, so nothing reads as the main thing.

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

## 2. Duplicates (16)

| # | Same thing, many doors | Where | Keep ONE (recommended) · why |
|---|---|---|---|
| D1 | **Start a page: 9 doors, 5 labels** ("Next", "+", "Make p.N", "Make a page", "Add to my issue", "Make this a page", idea cards, "See my page") | index ~256 · issue ~362 · pages ~205 + empty cells · reader ~44 · closeup ~50 · write ~154/191/200 · journal ~103 · JournalPageIdeas · focus ~73 | **"New page" lives only on the Issue tab** (the dashed next slot, as the tab's one primary). Everywhere you start from content (image, journal entry) it is **"Add to my issue"**. Two labels instead of five; you always know which one you are on. |
| D2 | **Finish an action: 3 flows** | win.tsx · action-done.tsx (lift + keep) · focus.tsx FC5Lands "You did the thing." → maker | **Keep Win ("You did it!")**: it is the Dec 11 reconnected loop, the only one with Share, and Megan tested it. Retire action-done lift/keep and the Focus done screen. |
| D3 | **Pick the next action: 2 pickers** | focus.tsx ~185-197 (3 ideas + "Write my own action" + "This is my action") · action-done.tsx "next" (Same again + 3 + "Or write my own" + "Set it") | **Keep the Focus picker** as the one component, opened after Win's "Next". Same ideas, same words, one look. |
| D4 | **I did it / Not yet: 2 places** | index ~283/285 · focus ~156/157 | **Keep Home** (on the cover, where the action is). Focus becomes the picker only. |
| D5 | **Readers: 2 (3 with Finale)** | reader.tsx (horizontal) · pages.tsx "Read" modal (vertical, "Swipe up to flip") · finale flip-through | **Keep reader.tsx** (with the approved tap zones R3). Remove "Read" from All pages; Finale may keep its one-time flip. |
| D6 | **Edit a page: 3 menus + 1 bug** | issue ~315 long-press Alert (Edit · Share) · reader ~115 sheet (3 rows) · pages ~232 sheet (3 rows + Delete) · pages flip "Edit" | **Keep the All pages sheet** (it has Delete) and open it from Reader "Edit" too. Drop the long-press Alert. Bug: in pages.tsx "Swap a photo" opens the same thing as "Pick a layout" (no `mode`), while Reader passes `mode: 'photo'`. Fidelity fix. |
| D7 | **"X of 40" on Home 3 times** | count row ~214 · Progress ~222 · "Your issue" 56 pt count + 2nd Progress ~357-360 | **Keep the count row** under the cover; drop the "Your issue" block. Issue tab owns the big count. |
| D8 | **Open the Issue from Home: 3 doors** | "Open my issue" ~361 · thumbnails ~229 · count row ~207 | **Keep the thumbnails** (they open real pages). "Open my issue" repeats the tab bar. |
| D9 | **Explore from Home: 2 doors side by side** | vision grid ~336 · "Explore your vision" ~345 | **Keep the grid tap**, drop the pill. |
| D10 | **Write today's page: Home + Journal** | index ~328 · journal ~63 | **Keep Journal's** as the primary. Home's 02 / Write becomes a quiet editorial card (tap → Write), no pill. |
| D11 | **Your weeks: 2 doors, 2 "contact sheets", 2 settings** | Home count row → /weeks · Issue "Your weeks" ~389 · Issue grid labelled "Contact sheet" ~308 · You "Your pace" + "Your rhythm" | **One door: Issue → "Your weeks"**. Call the Issue grid "Your pages". Merge "Your rhythm" into the "Your pace" panel as one switch. |
| D12 | **Feedback: 4 places, the loudest on You** | explore ~84 + ~62 · you ~117 · Help "Email support" | Already solved by approved **Y2** (membership becomes You's one black card, feedback a row). Keep Explore's end card (approved logic). |
| D13 | **Download PDF: 4 places** | issue ~394 · issue 40/40 ~227 · reader share sheet · finale | **Keep it in Reader → Share** and on the 40/40 screen. Drop the Issue tab pill (a print file before 40 pages adds a choice nobody needs daily). |
| D14 | **Save an image twice on one screen** | closeup heart ~41 + "Save" pill ~51 | **Keep the pill** next to "Add to my issue"; drop the top-right heart. |
| D15 | **Camera roll: twice on maker step 1** | maker ~306 (inside Your saves) + Upload tab ~385 | Already solved by approved **M3** (Camera roll = first grid tile). Then remove the "Upload" tab: 2 tabs, "Photos" and "Words". |
| D16 | **Two "Not now" in a row** | win ~205 → action-done next ~365 | Solved by D2 + D3: Win "Not now" goes Home. |

Also repeated on every tab: the wordmark masthead + a label that repeats the tab name ("YOU", "JOURNAL"). Approved **Y1** removes it on You; do the same on Journal (same fix, no new copy).

---

## 3. Confusing (18)

| # | What | Where | Why it confuses |
|---|---|---|---|
| C1 | "See my page" opens the **page maker** | focus.tsx ~73 | The label promises your page; you land on "What goes on this page?". |
| C2 | "Tap to change it" can't change it | index ~179 → focus.tsx | With an open action, Focus only shows I did it / Not yet. No way to change the action. Dead end. |
| C3 | Focus opens by itself | index ~68-76 | On the first open of a new period, a full-screen Focus slides over Home with no tap. Feels like a pop-up ad. |
| C4 | Same row, two destinations | index ~211 | The count row opens Your weeks or All pages depending on a setting in You. |
| C5 | Two things called "contact sheet" | issue ~308 vs weeks.tsx | The page grid and the film strip share a name. |
| C6 | "Your pace" vs "Your rhythm" | you ROWS ~38 | Rhythm only shows or hides the counter. Two near-synonyms, one is a display toggle. |
| C7 | "Step 1 of 3" where step 2 is a spinner | maker ~276, ~423 | Three steps promised, two real. Approved M6 (3-part bar) would make this louder: change it to 2 steps. |
| C8 | Maker ends with no landing | maker `keep()` → `router.back()` | After "Keep page" the screen just closes. The action flow gets "You did it!", the maker gets nothing. You don't see where the page went. |
| C9 | Hidden gestures | issue long-press ~346 · You name tap ~110 · Home tab 3 s · You footer 3 s | Edit/Share from the grid and renaming are invisible. Diagnostics must leave the App Store build (cleanup #9). |
| C10 | Reader: swipe only, "p.1" on the cover | reader ~93-150 | Solved by approved **R3 + R4**. |
| C11 | Focus has no visible back | focus ~88 | The wordmark is the back button. Solved by approved **F1**. |
| C12 | A tab bar on full-screen moments | focus ~238 · closeup ~69 | Partly solved by **F5** (Focus). Close-up not covered. Note: these two use the `router.replace` fallback in AppTabBar, so **cleanup #17 is wrong**: do not delete that branch until both are gone. |
| C13 | Done → another "Add to my issue" question | write ~190 → ~200 | "Done" opens a sheet that asks the same question as the button next to it. |
| C14 | "Not now" leads to another task | win ~205 → action-done "next" | Saying not now gives you "Your next action" to fill in. |
| C15 | AI cards shown unasked on Issue | issue ~393 JournalPageIdeas | "Page ideas from the Editor" sits between settings rows with "More ideas" + "Dismiss". Breaks "AI invisible until useful", and repeats Journal's "Make this a page". |
| C16 | 4 names for one thing | Explore tab · "Saved." · Home "03 / Vision" + "Explore your vision" · close-up "Your vision" · maker "Your saves" | Megan named it **My saves** (Oct 16). |
| C17 | "Who's this Issue for?" in the middle of Issue | issue ~385 | A once-per-issue setting sits between "Read my issue" and "Your weeks", and also auto-opens on a new issue (~72). |
| C18 | 40/40 screen: 5 stacked buttons, one is "I've ordered it" | issue ~223-230 | Order, Download, Read, Play finale, I've ordered it. Print flow: noted only, not changed. |

**Top 5 (most felt):** C2 "Tap to change it" dead end · D2/C1 three different "you did it" screens and "See my page" opening the maker · C3 Focus opening by itself · D1 nine ways and five labels to start a page · D6/C9 three edit menus, one only by long-press.

---

## 4. Proposed SIMPLE logic (max 1 primary per screen, magazine first)

| Screen | Today | Proposed | Primary |
|---|---|---|---|
| **Home** = this week | Cover + 7 buttons + 3 progress readouts + 3 sections with pills; Focus can open by itself | Cover with your action stays the hero. Under it: one count line + last 3 pages (tap = read). 02 Write and 03 Vision stay as **quiet editorial cards** (tap the card), no pills. "Your issue" block removed. Focus opens only on tap. | **I did it** (open) · **Pick this week's action** (none) · **See p.N** (done) |
| **Issue** = the magazine | Hero + cover card + count + See all + bar + unlock + grid + Read + Who's it for + Your weeks + AI ideas + PDF | Hero (tap = read) · "Your pages" grid (tap = read, Edit inside the Reader) · next slot pinned as the one button · 3 quiet rows: Cover · Your weeks · All pages. "Who's this Issue for?" moves into the title sheet. AI ideas move behind the 11. PDF moves to Reader → Share. | **New page (p.N)** |
| **Explore** (My saves) | Images / Saved, upload tile, hearts, feedback card | Same, plus: one name (My saves) everywhere, chips in sentence case (E1), Camera roll tile (E3). | none (browsing); tile tap = close-up |
| **Close-up** | Heart twice, Add, See all, tab bar | Back · image · **Add to my issue** + Save · More like this. No tab bar. | **Add to my issue** |
| **Journal** | Header button + wall + card button | Same, cards use one label, card and its button are two targets (J6). | **Write today's page** |
| **Write** | Done + Add to my issue + sheet asking again | Autosaves. Bottom: Add a photo · **Add to my issue**. "Done" just closes (Saved shown in the header, already there). | **Add to my issue** |
| **You** | 11 rows + black feedback card + hidden name edit | Approved Y1 to Y5: grouped rows, membership as the one card; Pace + Rhythm merged; name row "Your name" visible. | **Become a member** (non-members only) |
| **Action done** | Win, or action-done (4 steps), or Focus "You did the thing" | ONE: **Win** → Keep → (milestone moment if any) → Focus picker for next → Home. "Not now" → Home. | **Keep it in my issue** |
| **Focus** | Picker + did-it screen + 2 done screens + pace sheet + tab bar | **Picker only**: 3 ideas + Write my own. ‹ back (F1), no tab bar (F5). Opened by tap. "Tap to change it" opens it with the current action pre-picked. | **This is my action** |
| **Page maker** | 3 tabs, upload twice, fake step 2, strip + Try another, closes silently | 2 steps: **Pick** (Photos with Camera roll tile, Words) → **Preview** (strip + See all, Color, Flip; "Try another" removed). After Keep: open the Reader on the new page with "Added to your Issue · Undo" (approved Nov 20 logic board, step 3). | Next · then **Keep page** |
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

**Count:** of 34 issues (16 duplicates + 18 confusing), **4 are fully solved and 5 partly solved** by the 44 approved fixes; 25 need the new logic above. The approved fixes are mostly look (35 of 44 are visual), which is why build 6 still feels repetitive: they polish each screen but don't remove any.

### Straight into the next batched Replit message (bug / fidelity, no OK needed)
1. pages.tsx "Swap a photo" passes no `mode`, so it equals "Pick a layout": pass `mode: 'photo'` like reader.tsx.
2. "Tap to change it" must open Focus able to change the action (or the label is wrong).
3. Focus "See my page" (FC5Lands) opens the maker: point it at the Reader, or retire the screen with D2.
4. Correct cleanup #17: the AppTabBar `router.replace` branch is live (focus.tsx, closeup.tsx).

### Protected areas (noted only, not proposed for change)
- Paywall / lib/membership.tsx / lib/membershipAccess.ts: not reviewed here. Open from Dec 11: "Delete all my data" is not reachable by non-members behind the hard paywall.
- Onboarding: Home's auto-Focus skips Path B until a pace is chosen (index ~71); the first-time PaceSheet inside Focus is part of that flow. No change proposed without Megan.
- Print (issue.tsx 40/40, not api-server): "I've ordered it" self-report + the archive Alert stay as they are; only the button stack is flagged.

---

## 5. Questions only Megan can answer (3)

1. **Home: keep 02 Write and 03 Vision as quiet tappable cards (no pills), and remove the "Your issue" block + "Open my issue"?** Recommend **yes**: it keeps your Home v2 magazine look and cuts Home from 7 buttons to 1 main one plus the cards.
2. **One "you did it" flow: keep "You did it!" (Win) and retire the older dark "Your page is coming in / Keep this page" steps and the Focus "You did the thing." screen?** Recommend **yes**: Win is the one you tested on Dec 11 and the only one with Share; 3 screens become 1, and the next action is always picked in the same place.
3. **One label for turning anything into a page: "Add to my issue" (close-up, Write, Journal cards), and "New page" only on the Issue tab?** Recommend **yes**: today there are 5 labels for one action; two labels tell you where you are (from something vs from scratch). This is a copy change, so it needs your word.

## Next step (after Megan's answers)
Draw the proposed screens as one HTML board (v1 | v2 per tab, from the real renders), Megan approves, upload to attached_assets/, then ONE Replit message together with the 44 approved fixes and the 4 bug fixes above. "Save everything. Don't publish."
