# Round 2 · The core loop (manifestations → actions → "This week") · ONE Replit message · DRAFT (Dev Lead, Dec 12, 2026)

> **DRAFT. NOT SENT.** Sent only when all 4 gates are clear: (1) Round 1 (`2026-12-12-PAGE-MAKER-UPDATE-PROMPT.md`) has passed the Dev Lead code check; (2) Megan has answered the 3 questions below; (3) Megan has dragged `drafts/replit/ISSUE11_round2_loop.html` into Replit `attached_assets/` (Dec 9 source rule: Replit has no design source for any Round 2 screen yet); (4) no Replit task is still running. Rename to `-SENT.md` only after Replit acknowledges it (results doc exists).

## For Megan (one screen)

**What changes**
1. **Journal → "My manifestations".** "What are you currently manifesting?" with **a glow up · making money · fix my skin** + **Something else**. Up to 3 at a time per Issue. Optional photo.
2. **The Editor asks:** "What would make this happen? What steps do you need to take?" You type, or tap the keyboard's mic and talk (no new permission). Your answer becomes your list: 3 to 5 actions. You keep, edit, delete or add. Nothing is saved until you say so.
3. **Home → "This week":** 1 to 3 actions at your pace, big magazine type, a small label above each (e.g. MAKING MONEY), your manifestation's photo full bleed behind. Tap the circle = done → "You did it!" + success vibration + Share. **No page is made automatically any more.** Unfinished actions roll to next week quietly (no red, no "overdue").
4. **Treat yourself:** "After [5] actions, I'll treat myself to [ ]". At 5, a "Treat yourself" moment with your own words.
5. **No dead end:** when a list is done, the Editor asks "What's the next step?" and a new list starts from your answer.
6. **Day 1:** your first manifestation opens on your first Home visit right after onboarding. Onboarding itself is untouched.
7. **Actions are no longer a page source** ("You did it!" no longer has "Keep it in my issue"; your existing action pages stay).

**What doesn't change:** onboarding, paywall and purchases, membership, print and Stripe, the privacy page, the Editor server (unless you say yes to Q1). No new packages.

**Privacy finding (the action list):** turning your answer into 3 to 5 actions with AI is a **new use** that the live privacy page does not list. issue11.app/privacy names each AI request one by one (the 11, page words, Focus topic, journal); "your manifestation + your answer, to suggest actions" is not there. The in-app consent sheet ("What you type to it, your action and your page words are shared") covers it in spirit, but the server also forbids it today: the Editor's rules say "Never rewrite, paraphrase, summarize... user-authored text", allow max 3 cards and "never more than one action per period". So **this round builds the no-AI path only: your own lines become your list** (every line or sentence = one action, your exact words). The AI list is Question 1 and is a separate block at the end that is sent only if you say yes.

**Risks:** (1) Big data change (new lists on the phone): every new field defaults to empty for existing users, "Delete all my data" wipes it, tested. (2) Home's single action card becomes a 1 to 3 list: the existing action from onboarding becomes row 1, so nothing is lost. (3) Replit has said "done" when it wasn't (Nov 21, Dec 3, Dec 11): 7 numbered parts, each with tests and a results line, and I read every part in the code.

**Questions (recommended answer first)**
1. ✅ **ANSWERED (Megan, Dec 12, word for word): "Actions ai suggests: workout, skincare routine, 1 hour read, 1 hour learning something new, etc".** Read as yes to the AI list; Part 8 prompt updated so the Editor may suggest everyday actions like these, not only her own lines. Privacy line still needs her OK before it goes live.
   Original question: **AI action list:** add one line to the privacy page, then let the Editor make 3 to 5 actions from your answer? **Yes (recommended).** Line (OPS puts it live on issue11.app/privacy BEFORE Replit builds it): *"When you ask the Editor to make your action list: your manifestation and your answer to "What would make this happen?" (up to 2,400 characters), to suggest 3 to 5 small actions."* Why: it is the magic moment of the loop, and the page is honest first. If no: your own lines stay the list (works offline, already in this round).
2. **"1 to 3 actions a week at your pace":** use your existing pace setting, no new screen: Weekly or Monthly = 1 on Home, Every 3 days = 2, Daily = 3; the rest wait in your list and step in when one is done? **Yes (recommended).** Why: no new setting to explain, and onboarding stays untouched.
3. **Approve these 12 small labels word for word** (everything else in this round is your copy): "Make my list" · "Keep my list" · "Add an action" · "Edit" · "Delete" · "Pause" · "Resume" · "Add a photo" · "Type or talk. There are no wrong answers." · "Up to 3 at a time. Pause one to add another." · "Your list is done." (above "What's the next step?") · "You said:" (above your treat on the Treat yourself moment). **Yes (recommended).** If no, tell me the words; nothing goes out with unapproved copy.

**Replit rounds:** this is round 1 of 3 for the core loop. Credits: one message.

---

## Sources (Dev Lead read them Dec 12)

| Screen in scope | Design source in Replit attached_assets | Status |
|---|---|---|
| Journal "My manifestations" + chips + Something else | `ISSUE11_round2_loop.html` (screen 1) | **MISSING: Megan uploads** |
| The Editor asks + her answer + her list (review) | same file (screens 2, 3) | **MISSING** |
| Home "This week" (full bleed, 1 to 3 rows, label, circle) | same file (screen 4) | **MISSING** |
| "You did it!" without auto page | same file (screen 5); base `ISSUE11_v1.1_win_loop_1796924237536.html` | base present, change MISSING |
| Treat yourself + "What's the next step?" + Day 1 | same file (screens 6, 7, 8) | **MISSING** |

Logic: `design/MANIFEST-ACTIONS-REWARDS-LOGIC-2026-12-12.md` §1 to §3, §4 "Her own treat", §4b items 3 and 4 (approved Dec 12). Rule change: goal-setting is in (CLAUDE.md, Dec 12).

Code read (Dec 12, read-only): `lib/store.tsx` (one `WeeklyAction` per pace period; `deleteAllData` resets the whole `issue11:v1` key), `lib/pace.ts` (`periodInfo`, `PACE_COPY`), `app/win.tsx` (`handleKeep` calls `addPage({ source: 'action' })`), `lib/winLoop.ts`, `lib/safety.ts` (`hasCrisis`), `components/Editor.tsx` (`CrisisPanel` exported), `components/AIConsentSheet.tsx`, `artifacts/api-server/src/routes/editor.ts` + `src/lib/editorCards.ts` (rules quoted above), live privacy page.

---

## THE MESSAGE (send as is, once the gates are clear)

ISSUE11 core loop, round 1 of max 3 for this feature (owner-approved logic, Dec 12). Build on the page maker update you just finished; do not redo it. Do the 7 parts below **in order**. After each part, write one line in `artifacts/issue11/docs/2026-12-12-core-loop.md` (a file): part number · done / partly / not done · changed files · test names. If you run out of room, stop at the end of a part and say which part is next. Never start a part you can't finish.

Design source in attached_assets (match it 1:1; change only what a numbered item says): **`ISSUE11_round2_loop.html`** (8 screens, numbered to the parts below; red numbers and "· vibration ·" markers are notes, never app UI). Visual bar: the onboarding (`components/launch/kit.tsx`): full-bleed photos, big confident type, few elements, the same 54 pt pills and chips.

Hard rules for every part:
- Do NOT touch: Paywall purchase logic, `lib/membership.tsx`, `lib/membershipAccess.ts`, onboarding (`app/onboarding*`, `components/launch*`, `lib/launch*`, `lib/onboarding*`: screens, order and copy unchanged), `artifacts/api-server/` (all of it, including `src/print/`, `src/routes/editor.ts`, `src/lib/editorCards.ts`), Stripe and the print order flow, `app.json`, `lib/editor/usePageExcerpts.ts`, `components/AIConsentSheet.tsx`. Keep `react-native-purchases` 11.1.1.
- No new packages. No AI calls in this round (no new Editor request of any kind).
- Copy: only the lines quoted in this message or present in the design file. No em dashes. Say "you", never "she/her". Say "action", never "move". No outcome promises.
- Reuse `Pill`, `Sheet`, `T`, `AppIcon`, `tap`, `success`, `CrisisPanel`, `hasCrisis`, `pickDurablePhoto`, `safeDisplayTextStyle`. Every tap target ≥ 44 pt; VoiceOver label + role + state on every new control; Reduce Motion respected.
- All new data lives on the phone inside the existing `issue11:v1` store. Nothing is sent anywhere.

### Part 1 · The data (pure module + store)
a. New pure module `lib/manifest.ts` (no React, testable in Node):
```ts
export const MANIFEST_QUESTION = 'What are you currently manifesting?';
export const MANIFEST_CHIPS = ['a glow up', 'making money', 'fix my skin'] as const;
export const SOMETHING_ELSE = 'Something else';
export const EDITOR_ASK = 'What would make this happen? What steps do you need to take?';
export const NEXT_STEP_ASK = "What's the next step?";
export const MAX_ACTIVE_MANIFESTATIONS = 3;
export const TREAT_DEFAULT_AFTER = 5;
export interface Manifestation { id: string; text: string; chip?: typeof MANIFEST_CHIPS[number]; photo?: string; issueNumber: number; createdAt: string; status: 'active' | 'paused' | 'real'; realAt?: string; treat?: { after: number; what: string; celebratedAt?: string } }
export interface ManifestAction { id: string; manifestationId: string; text: string; order: number; createdAt: string; status: 'waiting' | 'week' | 'done'; weekStart?: string; doneAt?: string; source: 'own' | 'editor'; proofSaveId?: string }
```
b. Pure helpers, all exported: `linesToActions(answer)` (her own words → list: split on line breaks; if there is only one line, split on sentence ends `. ! ?`; trim whitespace only, never change a word; drop empty items; no cap, she can delete) · `weekCount(pace)` (Weekly/Monthly → 1, Every 3 days → 2, Daily → 3; **only if the owner answered yes to Q2**, otherwise always 1 and the results file says so) · `weekList(actions, manifestations, pace, now)` (this week's rows: first the unfinished `week` rows from earlier weeks (rolled over, same order, no flag), then `waiting` rows taken round-robin across active manifestations, up to `weekCount`; paused and real manifestations give no rows) · `rollOver(actions, now)` (moves unfinished `week` rows to the current Monday via `periodStart('weekly')` from `lib/pace.ts`; never deletes, never marks anything late) · `treatDue(m, actions)` (true once, when done actions for `m` reach `m.treat.after` and `celebratedAt` is empty) · `listDone(m, actions)` (every action of `m` is done) · `canAddManifestation(ms, issueNumber)` (fewer than 3 `active` in this Issue).
c. Store (`lib/store.tsx`): add `manifestations: Manifestation[]` and `manifestActions: ManifestAction[]` to `Data`, default `[]` on load for existing users (migration test). Actions: `addManifestation`, `updateManifestation`, `pauseManifestation`, `resumeManifestation`, `saveActionList(manifestationId, texts, source)`, `editManifestAction`, `deleteManifestAction`, `addManifestAction`, `markManifestActionDone(id)` (sets `done` + `doneAt`, returns the action), `setTreat`, `markTreatCelebrated`. `rollOver` runs on load and on app foreground. `deleteAllData` already resets the key: add a test that both arrays are empty after it.
d. **Existing action stays:** the current `WeeklyAction` (e.g. the one from onboarding) is shown as row 1 of "This week" with no label until it is done or moved, using the existing `markDone`. Its history keeps counting everywhere it counts today. No migration of old actions.
e. Tests `tests/manifest-model.test.cjs`: `linesToActions` keeps her exact words (multi-line, one paragraph with 3 sentences, emoji, trailing spaces); `weekList` with 0 / 1 / 3 manifestations × pace; paused gives no rows; roll over keeps order and never deletes; `treatDue` fires once; `canAddManifestation` stops at 3 active; load of an old store without the new keys works; `deleteAllData` empties both.

### Part 2 · Journal → My manifestations (screen 1 of the design file)
a. At the top of the Journal tab, a section **"My manifestations"**: each active manifestation as a full-bleed photo card (her photo, or no photo = ink card with white type), her words big, a small line with done / total actions. Tap → the manifestation's list (Part 3 review screen in view mode). Long-press or "…" → **Edit** · **Pause** / **Resume** · **Delete** (Delete asks with the existing confirm pattern).
b. "+" card (or the empty state) opens the composer: **"What are you currently manifesting?"** with chips **a glow up · making money · fix my skin** · **Something else** (opens a text field). One tap on a chip = that is her manifestation (stored as typed, lower case as shown). **Add a photo** (optional, `pickDurablePhoto`, also offered from My saves). With 3 active in this Issue, the "+" shows **"Up to 3 at a time. Pause one to add another."** and does nothing else.
c. Optional, same screen, under the chips: the treat line **"After [5] actions, I'll treat myself to [ ]"**: the number is a stepper 3 · 5 · 10 (default 5), the blank is a text field (her words). Empty = no treat.
d. **Crisis:** `hasCrisis` on her manifestation, treat and every answer before saving; if true, show `CrisisPanel` (the existing one) instead of saving. Test it.
e. Next → Part 3 (the Editor asks).
f. Tests `tests/manifest-journal.test.cjs`: the question and chips render word for word; Something else opens the field; 4th manifestation blocked with the line; crisis text shows `CrisisPanel` and saves nothing; treat stepper values 3/5/10.

### Part 3 · The Editor asks, you answer, your list (screens 2 and 3)
a. Full screen on the dark stage (`#0B0B0B`), her photo full bleed behind at low opacity if she added one, the 11 mark small at the top, the question in big type: **"What would make this happen? What steps do you need to take?"**. A large multi-line field, placeholder **"Type or talk. There are no wrong answers."** Standard iOS keyboard (its mic does the dictation; do not add a microphone permission or any speech package). No word limit beyond a 2,400 character field cap.
b. **Make my list** → `linesToActions(answer)` → the review screen: her list as editorial rows (number 01, 02…, her words), each row editable inline (**Edit**), deletable (**Delete**), **Add an action** at the end, drag handle to reorder. **Keep my list** saves (`saveActionList(..., 'own')`), sets all rows to `waiting`, then `weekList` fills "This week" and goes Home. Nothing is saved before Keep my list.
c. The answer itself is not stored after the list is kept (only the actions). Say so in the results file.
d. **No AI in this round.** Leave a single seam: `lib/manifest.ts` exports `makeActionList(answer, opts)` that today returns `{ source: 'own', items: linesToActions(answer) }`. The AI block at the end of this message (if sent) plugs in there.
e. Tests `tests/editor-ask.test.cjs`: the question renders word for word; Make my list with a 3-line answer gives 3 rows with her exact words; Keep my list is the only save; reorder, edit, delete, add; no network call is made on this screen (mock fetch, assert 0 calls); no microphone permission string added to app.json (app.json untouched).

### Part 4 · Home "This week" (screen 4)
a. Replaces the single action card on Home (section 01). Title **"This week"**. Rows from `weekList` (1 to 3): each row = a 44 pt circle on the left, a small uppercase manifestation label above (e.g. MAKING MONEY, from her manifestation text, max 22 characters, cut at a word), the action in big type (Inter Tight semibold, 26 to 30 pt, `safeDisplayTextStyle` so letter tops never clip on iPhone). Behind the list: the photo of the first row's manifestation **full bleed** across the whole section (cover, no gradient band: a flat 35% ink scrim so white type is readable; no photo = the existing paper look with ink type). One list, quiet, no checkboxes look, no progress bars, no counts in red.
b. Tap the circle → `markManifestActionDone` → `success()` haptic **the same frame** the circle fills (fill animation 200 ms, transform + opacity only, Reduce Motion = instant) → `/win` with `manifestActionId`. Tap the words → the manifestation's list.
c. Empty states: no manifestation and no current action → one quiet card "What are you currently manifesting?" → Part 2 composer. All rows done → the Part 6 next-step card.
d. Unfinished rows roll over (Part 1 `rollOver`): no "overdue", no red, no count of missed weeks anywhere.
e. Keep Round 1's Home layout around it (masthead 118 pt, 02 Write, 03 Vision quiet cards, bottom inset constant).
f. Tests `tests/home-this-week.test.cjs`: 1 / 2 / 3 rows by pace (per Q2); label from the manifestation; full-bleed photo source = first row's manifestation photo; tap circle calls `success` once and routes to `/win` with the id; empty state opens the composer; rolled-over rows show no extra text; no "overdue", "missed" or "late" string in `app/` or `components/`.

### Part 5 · "You did it!" with no auto page, and actions stop being a page source (screen 5)
a. `app/win.tsx`: remove **"Keep it in my issue"** and the `addPage({ source: 'action' })` call, the 40 story bars and the "p.N of 40" label (they described a page that no longer gets made). Keep: the full-bleed photo (her manifestation photo first, then her existing default chain), **"You did it!"**, the meta line (manifestation label · date, via `winMetaLine`), the action headline, the Share button, **Next** (primary) and **Add a photo** (secondary; her proof photo, saved to My saves as her own upload via the existing save path; she can later "Add to my issue" from My saves like any photo).
b. Share works without a page: in `lib/winLoop.ts` make `pageNumber` optional in `formatShareCardCopy` (no page → the issue line shows only "Issue 01"); pass no page number from Win. `components/StoryShareSheet.tsx`: only the prop type becomes optional; no other change (the Photos permission and footer from task #46 stay exactly as they are; show the diff).
c. **Next** goes, in this order: Treat yourself moment if `treatDue` (Part 6) → next-step card if `listDone` (Part 6) → Home. The existing milestone "surprise" step stays where Round 1 left it.
d. **Not a page source any more:** no code path creates a page with `source: 'action'` (Win, `action-done`, Focus). Keep the `'action'` value in the `PageSource` type so existing pages load, print and show unchanged. Existing linked pages stay linked.
e. Tests `tests/win-no-page.test.cjs`: Win renders no "Keep it in my issue", no story bars, no "p." label; Next order (treat → next step → Home); Add a photo creates a save, not a page; `rg "source: 'action'"` finds no creation in `app/` or `components/` (type and migration only); old pages with `source: 'action'` still render and are in the PDF; share card copy with no page number.

**Part 5b · "11" confetti on "You did it!"** (owner, Dec 12, word for word: "Omg this could be the wins confetti!! And instead of random cubes it would be black background issue11 icons taking over the screen lol"). Motion reference: `attached_assets/ISSUE11_confetti_demo.html` (match its fall speed, spin and drift).
When "You did it!" opens: 24–40 small ISSUE11 app icons (the black-background 11 icon, use the existing app icon asset already in the app, scaled to 28–44 pt with rounded corners like the home-screen icon) burst from the top center and fall across the whole screen with gravity, random spin, slight sideways drift and different sizes, then fade out by ~2.5 s. Built with react-native-reanimated only (shared values per piece on the UI thread, transforms + opacity; no new packages, no Skia). Fires once with the success haptic; never blocks the buttons (pointerEvents none); skip on tap. Reduce Motion: no confetti, a single soft fade of one icon. Tests: piece count within range, cleaned up after the animation, no confetti when Reduce Motion is on.

**Part 5c · Animated splash** (owner, Dec 12: "custom animated splash screen when the app is loading")
Seamless from the native splash (expo-splash-screen, already installed; keep `preventAutoHideAsync` until assets are ready, then hide it the same frame the animated splash's first frame is on screen, so there is no flash). The first frame must match the native splash image exactly (same background, same wordmark position). Then, on the black background: the ISSUE11 wordmark (existing LOGO asset) settles in with a soft scale 1.04 → 1 and a quick glossy sheen sweeps across it, the 11 mark pulses once, and the screen opens into the app (fade + slight scale of the first screen). Total ≤ 1.2 s and it never waits longer than the app's real loading (no artificial delay; if assets are ready sooner, it still plays the full 1.2 s only on cold start, never on returning from background). Reanimated only, no new packages. Reduce Motion: a simple 0.3 s fade. Must not touch onboarding files; lives in app/_layout.tsx (Gate) as a small component. Tests: plays once per cold start, never on resume, no blank frame between native and animated splash (snapshot of the first frame vs the splash image config).

### Part 6 · Treat yourself, and "What's the next step?" (screens 6 and 7)
a. **Treat yourself:** when `treatDue`, after Win → a full-screen moment on the dark stage: **"Treat yourself"** big, then **"You said:"** and her own treat words in big type, her photo full bleed behind with the flat scrim, one success haptic when it appears (Reduce Motion: no movement, still the haptic), one button **Next**. `markTreatCelebrated` on show. It is noted in her Issue as a fact she can see in the manifestation's list ("Treat yourself" + date). Shown once per treat.
b. **What's the next step?:** when every action of a manifestation is done, after Win (or on Home where the list was) → the dark stage with **"Your list is done."** small, **"What's the next step?"** big, the same answer field as Part 3, **Make my list** → review → **Keep my list** → new rows. "Not now" (existing label) goes Home; Home then shows the same next-step card in the manifestation's place, so there is always a next action.
c. Tests `tests/treat-next-step.test.cjs`: treat shows once with her exact words, haptic once; next-step appears only when every action is done; a new list replaces the done card; Not now → Home and the card stays.

### Part 7 · Day 1: first manifestation on the first Home visit after onboarding (screen 8)
a. On the first Home render after onboarding completes (`launch.completedAt` set) with zero manifestations and `settings.firstManifestShown` not set, open the Part 2 composer as a full-screen sheet over Home (her onboarding cover photo full bleed behind). Set `firstManifestShown` when it opens (it opens once, ever). "Not now" closes it; Home then shows the empty-state card from Part 4c.
b. Nothing in onboarding files changes: the trigger lives in `app/(tabs)/index.tsx` and reads the store only.
c. Tests `tests/day-one.test.cjs`: opens once after onboarding, never before `completedAt`, never twice, never when a manifestation exists; no file under the onboarding paths changed (`git diff --stat` empty).

### Finish
1. `npx expo install --check` and `npx expo-doctor`: clean (paste both outputs into the results file).
2. Typecheck 0 for both packages, all app tests pass. Put the exact test count and typecheck error count in the results file.
3. `git diff --stat` of every do-not-touch path above: must be empty. Paste it.
4. In `artifacts/issue11/docs/2026-12-12-core-loop.md`: every changed file per part, plus 4 screenshots from the web preview with `?memberPreview=1&sampleIssue=1`: Journal with 2 manifestations, the Editor ask screen, Home "This week" with 2 rows, Win without the page button.

Save everything. Don't publish.

---

## Block 2-AI (send ONLY if Megan answers yes to Q1, AND OPS has put the privacy line live first; otherwise delete this block)

Add as **Part 8** to the message above, before "Finish". It touches the Editor server; the owner approved this exact spec on <date>.

### Part 8 · The Editor makes the list from her answer
a. **Server** (`artifacts/api-server/src/routes/editor.ts`, `src/lib/editorCards.ts`, `lib/api-spec` + regenerated `lib/api-zod` / `api-client-react`): add `screen: 'plan'` with fields `manifestation` (≤ 200 chars) and `answer` (≤ 2,400 chars). Requires `consent === true` only (not Read my journal: she typed this answer for this purpose). Crisis scan first (existing `containsCrisis` on the whole body) → existing crisis response. Same limits (`limits.claim`), same model, same "never log prompts or answers", same `Cache-Control: no-store`, explicit field selection (`{ screen, manifestation, answer }` only).
b. **Prompt addition for plan only** (the general rule "Never rewrite... user-authored text" stays for every other screen): "For plan, return 3 to 5 cards. Each title is one small, concrete action the person can do this week (under 80 characters). Start from the steps and ideas in their answer, in their words where possible, and you may also suggest simple everyday actions that fit their manifestation, like: a workout, your skincare routine, read for 1 hour, learn something new for 1 hour. body = one short sentence or empty. Body, skin, weight, food or health topics: everyday actions only (for example booking an appointment, drinking water, a walk); never medical, diet, calorie, supplement, medication or treatment advice. No outcome promises."
c. **Filter** (`filterEditorCards`, plan only): keep up to 5 (other screens stay at 3); drop any card matching the existing `banned` / `promises` rules or a new `medicalOrDiet` rule (`diet|calorie|fasting|detox|supplement|medication|dose|prescri|cure|treat (acne|eczema)|weight loss pill|laxative`); title ≤ 80 chars. Fewer than 3 safe cards → return `[]` so the app uses her own lines.
d. **App:** `makeActionList(answer, { manifestation, consent })` calls the Editor only when AI is on, consent is true and `EDITOR_AVAILABLE`; 3 s timeout; any failure, rest message, `[]` or offline → `linesToActions(answer)` (her lines). Crisis response → `CrisisPanel`. The review screen is the same: she keeps, edits, deletes or adds; nothing is saved without **Keep my list**. Saved with `source: 'editor'`.
e. Tests (api-server `tests/editor-plan.test.ts` + app `tests/editor-plan-app.test.cjs`): consent false → 403; crisis words → crisis response and no model call; only the 3 fields reach the model (spy); 6 cards → 5; a diet / medication card is dropped; < 3 safe cards → `[]`; no request text or answer in logs; app falls back to her lines on 503 / 429 / timeout / offline; "a glow up" / "fix my skin" fixtures return everyday actions only (mock model).

---

## Dev Lead check plan (after Replit replies)
Confirm it landed: results doc `artifacts/issue11/docs/2026-12-12-core-loop.md` exists, telltales `MANIFEST_QUESTION`, `EDITOR_ASK`, `MAX_ACTIVE_MANIFESTATIONS = 3`, `linesToActions`, `firstManifestShown` in code, `app/win.tsx` has no `source: 'action'`. Then read every part's files and tests line by line; diff the do-not-touch paths myself. Report done · partly · missing per part in `drafts/replit/2026-12-12-core-loop-check.md`, fixes batched into the next round. Round 3 (rewards) goes only after this passes.

## Suggestions
- **Suggest the photo from her saves (recommended, small):** when she picks "making money", offer her 3 most recent My saves with that topic as the manifestation photo, one tap. Why: Home's full-bleed "This week" looks premium from day 1 instead of falling back to paper. Effort: small, on the phone, no AI. Needs her OK (it changes the composer screen).
- A home-screen widget with "This week" comes back with the widget extension work (Launch can't sign extensions today).
