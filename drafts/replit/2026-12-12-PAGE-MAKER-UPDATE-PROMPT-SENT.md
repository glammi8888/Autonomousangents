# Page maker update · ONE Replit message · DRAFT for Megan (Dev Lead, Dec 12, 2026)

> **SENT Dec 14, 2026 (round 1 of 3)** via update_app_using_prompt, after Megan: "wait i want to apply the changes". Acknowledged: Replit created `artifacts/issue11/docs/2026-12-12-page-maker.md` and logged "Part 1 · done". Sent text = THE MESSAGE below with an opening line ("Use the design files only as the references named below. Build exactly the parts in this message, nothing from round2_loop or round3_rewards."), file names `ISSUE11_page_maker_v2_1797208805872.html` and `uiux-pass_1797208803091.html`, and "she/her" in instructions changed to "the user".

## For Megan (one screen)

**What changes**
1. **The Editor makes the page, and you watch it work.** You pick photos and/or words. The Editor composes the page, then plays it for you on the real page in 3 to 5 seconds (tap to skip): your photos drop in and settle into their frames, the headline types in, the words flow in, the page color washes in, the page number appears, and the 11 stamps the corner. The screen stays clean while it plays, so you can screen-record it for TikTok or Reels. Then three choices: **Keep · Another look · Tweak** (Swap a photo · Edit words · Browse templates). The 48-layout row, Color, Flip, Try another, photo counters and the "SINGLE PAGE · P.3 BESIDE P.2…" label go.
2. **No more broken pages.** Every template is tested with short, medium and long text and with 1 to 6 photos. A template that cuts text, splits a sentence or leaves an empty frame is hidden. Spreads only when your content fills both pages. Keep is blocked on an empty frame.
3. **Text fits.** Sizes adjust per role (headline, intro, body) inside print-safe limits. A sentence is never chopped into captions again (the bug in your p.3 screenshot: captions were eating your words, `lib/layouts/engine.ts` `allocateText`).
4. **Your 6 decisions:** one "You did it!" flow · Home with quiet Write and Vision cards, no "Your issue" block or "Open my issue" · "Add to my issue" from content, "New page" only on the Issue tab.
5. **"Watch the Editor work"** (your Dec 12 addition) replaces the "Making your page…" wait. It adds no AI calls and no waiting beyond the time the page takes to compose. With iOS Reduce Motion it becomes a simple 0.5 s fade.
6. **Fixes:** Home logo back to your Home v2 size (~118 pt tall; it's 40 now) · Home bottom gap · Issue grid in book order (spreads never split) · Reader shows "p.6–7" · All pages "Swap a photo" opens the right screen · the 40 approved UI/UX fixes that need no new copy.

**What doesn't change:** onboarding, paywall and purchases, membership, print and Stripe, the Editor's AI handling and privacy, app.json. No new packages.

**The AI part:** same request as today (your page's words, with your consent, nothing stored, same model, no provider named). The Editor *picks* your headline and intro from your exact words. That matches the live privacy page. Rewriting your words would need a new rule and new privacy wording, so it's Question 3 and is not in this build.

**Before this can be sent (Dec 9 source rule):** Replit has no design file yet for the new page screen, the Tweak sheet, the "Watch the Editor work" storyboard (one frame per step), the book-order Issue grid or the quiet Home cards. `uiux-pass.html` isn't uploaded yet either. **Easiest fix:** I draw one HTML file, `ISSUE11_page_maker_v2.html`, from the real app screens (1 run). You say yes. Then you drag it and `drafts/replit/skills-preview/uiux-pass.html` into Replit's attached_assets. Until then this stays a draft.

**Replit rounds:** 2 expected (round 1 = this message, round 2 = fixes from my code check), 1 in reserve (3 max). To submit around Dec 17 to 19, round 1 should go out by Dec 14.

**Risks:** (1) It's a big message, and Replit has said "done" when it wasn't (Nov 21, Dec 3). So the work is split into 8 numbered parts (1, 2, 3, 3b, 4 to 7), each with its own tests and a results line, and I check every part in the code. (2) Hiding the failing templates may leave few choices for 5 or 6 photos. The test reports these gaps instead of inventing templates; more come in the first update. (3) Face detection and photo colors need a new native package. That's too risky 5 days before a build (rule 5 of the Replit skill), so for now the Editor uses the photo's shape and the current crop (top third) and moves this to the first update. (4) Some of your reference templates use a second font or rotated stickers. The test only *lists* them and hides nothing for that reason. (5) The animation's feel can only be judged on TestFlight on your iPhone (and an older one if you have it): try it, tap to skip, try Another look twice, and turn on Reduce Motion once.

**Questions (recommended answer first)**
1. **Page maker steps: a 2-part bar and "Step 1 of 2"** instead of approved fix M6's 3-part bar? **Yes (recommended).** With "Watch the Editor work" there are only 2 steps (Pick → Your page), so "of 3" would be false.
2. **Approve, word for word, the 4 copy lines + 1 behavior from the UI/UX pass:** "Cover" / "Back cover" in the Reader slider · You tab headers "Your issue", "Membership and the Editor", "Help and privacy" · "Edit cover" · cover names "Classic", "Paper masthead", "Minimal" · hide the tab bar on Focus (F5)? **Yes (recommended).** They remove internal codes and confusing labels. If yes, I add them to the message as Part 7e. If no, they stay out.
3. **AI: the Editor picks your headline and intro from your exact words, and never rewrites them (today's rule, matches the privacy page)?** **Yes (recommended).** It needs no privacy change, and your words stay yours. Light rewriting can come later, after a privacy page update.

**Not in this message (not approved):** the 31 v1.2 copy lines (`2026-12-11-v1.2-PROMPT.md`), milestones / Month in review, the Vision Board feature, the paywall offline fix. Also left out, because they need your OK: audit renames (Contact sheet → Your pages, Your rhythm merge, My saves everywhere), Focus opening by itself (touches onboarding Path B), moving "Who's this Issue for?" and the AI idea cards, and any data migration of old test pages (fix those with Another look).

---

## Sources this message relies on (Dev Lead read them Dec 12; the gate is listed above)

| Screen in scope | Design source in Replit attached_assets | Status |
|---|---|---|
| Page result (Keep / Another look / Tweak), Tweak sheet, "Watch the Editor work" storyboard | `ISSUE11_page_maker_v2.html` | **MISSING: to draw, Megan approves, Megan uploads** |
| Issue grid in book order, Home quiet Write + Vision cards | same file | **MISSING** |
| Home masthead size and bottom | `app-screens-html/ISSUE11_app_screens_final_html/01_Home/Home_v2_full_scroll.html` | present |
| All pages, Cover | `ISSUE11_cover_and_pages_v2_1796872648583.html` | present |
| Win ("You did it!") | `ISSUE11_v1.1_win_loop_1796924237536.html` | present |
| 44 UI/UX fixes (Journal, Explore, Reader, Maker step 1, Focus, You, Paywall look, All pages, Cover) | `uiux-pass.html` | **MISSING: Megan uploads `drafts/replit/skills-preview/uiux-pass.html`** |

AI check (read-only, Dec 12): `lib/editor/usePageExcerpts.ts` sends `{screen:'page', consent, installId, pageWords (≤12,000), source}` only with AI on + consent (+ Read my journal for journal pages), 3 s timeout. `api-server/src/routes/editor.ts` checks crisis words first, enforces consent and rate limits, sends only the chosen fields, uses model `claude-haiku-5-5` through the existing AI integration, and never logs or stores request text or answers. The system prompt says: headline/pullQuote must be "exact case-sensitive contiguous substrings", "Never… rewrite… user-authored text". `lib/editorCards.ts` drops anything that isn't an exact substring, and responses carry cards only (no provider field). Live privacy page (issue11.app/privacy, updated Dec 11): "the page's text (up to 12,000 characters), to suggest a headline or pull quote", "doesn't save your request text, pages…", provider unnamed. **This message reuses that request unchanged → no new data, storage or provider.**

---

## THE MESSAGE (send as is, once the gate is cleared and Megan has answered)

ISSUE11 page maker update, round 1 of max 3. Owner-approved logic: the Editor makes each page from our templates; the user only chooses Keep, Another look or Tweak. Do the 8 parts below **in order**. After each part, write one line in `artifacts/issue11/docs/2026-12-12-page-maker.md` (a file): part number · done / partly / not done · changed files · test names. If you run out of room, stop at the end of a part and say which part is next. Do not start a part you can't finish.

Design sources in attached_assets (match them 1:1; change only what a numbered item says):
- `ISSUE11_page_maker_v2.html`: page result screen, Tweak sheet, the "Watch the Editor work" storyboard, Issue grid in book order, Home Write + Vision cards
- `uiux-pass.html`: the approved UI/UX fixes (Part 7, ids J1…C3 match the "after" mockups)
- `app-screens-html/ISSUE11_app_screens_final_html/01_Home/Home_v2_full_scroll.html`: Home masthead
- `ISSUE11_cover_and_pages_v2_1796872648583.html`: All pages and Cover (approved v2 stays)

Hard rules for every part:
- Do NOT touch: Paywall purchase logic, `lib/membership.tsx`, `lib/membershipAccess.ts`, onboarding (`app/onboarding*`, `components/launch*`, `lib/launch*`, `lib/onboarding*`: screens, order and copy unchanged), `artifacts/api-server/src/print/`, Stripe and the print order flow, `app.json`, `artifacts/api-server/src/routes/editor.ts`, `artifacts/api-server/src/lib/editorCards.ts`, `lib/editor/usePageExcerpts.ts` (call it, don't change it), `components/StoryShareSheet.tsx`, `lib/winLoop.ts`. Keep `react-native-purchases` 11.1.1.
- No new packages. No new copy: use only the labels quoted in this message or present in the design files. No em dashes. Say "you", never "she/her". Say "action", never "move".
- Reuse existing components (`Pill`, `AppIcon`, `Sheet`, `PageView`, `MakerSpread`) and the existing planner and engine. Don't hand-build new sheets or toasts.
- Every tap target ≥ 44 pt, VoiceOver label + role + selected/disabled state on every new control, Reduce Motion respected.

### Part 1 · Text fit (fixes the split sentence)
In `lib/layouts/engine.ts` `allocateText()` and `lib/editor/planner.ts`:
a. **Captions never take the user's words.** Remove `caption` from the slots that consume `words`. A caption shows only if the page has a caption the user wrote for that photo; otherwise the caption node renders nothing (no floating caption).
b. **Never split a sentence across roles.** Headline, intro (`pullQuote`/`standfirst`) and body each get whole sentences. `exactExcerpt()` must never return a sentence cut at a word: if the first sentence is longer than the slot, return `undefined`. A layout whose headline slot can't hold a whole sentence (or the user's chosen headline) at or above its `minFontSize` is **not a fit**.
c. **Headline source, in this order:** the user's chosen headline (Part 3, Edit words) → the Editor's headline from `usePageExcerpts` (accept it only if it starts and ends on a sentence or clause boundary of the words) → the first sentence if it fits → no headline slot (pick a layout that leads with the photo or body).
d. **Body:** the remaining words flow through the body slots in reading order (one sentence may continue across columns of the same body text, as in print). Each role sizes inside its own `fontSize`…`minFontSize`; nothing below `minFontSize`, nothing cut, nothing truncated with "…".
e. Tests `tests/text-fit-no-split.test.cjs`: for every visible template, with short (1 sentence, ≤60 chars), medium (~300 chars, 3 to 4 sentences) and long (~1,200 chars) text: (1) the joined slot texts === the original words exactly; (2) no sentence starts in one role and ends in another; (3) every text node's size is ≥ its `minFontSize`; (4) no caption shows when no caption was written; (5) the p.3 case from the owner's screenshot ("I am in the…" over 3 photos) puts the whole sentence in one slot.

### Part 2 · Templates that fit (shortlist, spreads, template test)
a. `contentFits()` in `lib/editor/planner.ts`: **exact photo count** (`content.photos.length === slots.photos.length`). Never a template with an empty frame.
b. **Spreads only when the content fills both pages:** offer a spread only if, after allocation on the merged spread (`pairFor`), each half has ≥1 filled photo frame and ≥1 non-empty text slot. Otherwise single pages only.
c. **Template test matrix** `tests/template-matrix.test.cjs`: run every non-cover template (singles, and spreads as pairs) with short / medium / long text × its own photo count (1, 2, 3+ up to 6; 0 for words-only templates). Fail cases: cut text, split sentence (Part 1 rules), empty photo frame, empty half-spread. Write the result to `lib/layouts/templateHealth.ts` as `export const HIDDEN_TEMPLATE_IDS: readonly string[]` (generated by `scripts/template-health.cjs`, committed). `shortlistLayouts()` and Browse templates never offer a hidden id. The test fails if a hidden id is offered, or if `HIDDEN_TEMPLATE_IDS` is stale.
d. **Coverage report** (in the results file, not a failure): for photo counts 0 to 6 × short / medium / long, how many visible single-page templates fit. Write any cell with 0. Do not invent or edit templates to fill gaps.
e. Layout bugs from the audit: **L8** `resolveLayout()` in `components/PageView.tsx` falls back to a single-page template, never a spread half (today `'Y39-R'`). **L7** report Y43-R's status only. **L6 report only:** list in the results file every template whose font family isn't Inter Tight or that uses a rotation (`tf`). Do not hide or change them.
f. Variety (existing rules stay): not the same template as either of the last 2 pages; existing breather, opener and Polaroid exclusions (`ACTION_EXCLUDED_LAYOUT_IDS`) unchanged.

### Part 3 · The page screen: Keep · Another look · Tweak (`app/maker.tsx`, match `ISSUE11_page_maker_v2.html`)
a. Step 1 Pick stays (Part 7 maker fixes apply). Next → the page is composed (planner + `usePageExcerpts`, AI only with consent, its existing 3 s timeout) while the blank page shows, then it plays with "Watch the Editor work" (Part 3b). Remove the "Laying out page…" spinner step. No artificial delay anywhere.
b. Then the finished page (or spread) full size, labelled **"Page 7"** or **"Pages 6–7"** (en dash), clear centre fold on spreads (one shared shadow, soft spine), three buttons only: **Keep** (primary) · **Another look** · **Tweak**.
c. **Keep** → saves to the Issue, back to where the user started (existing `keep()` path). **Keep is disabled** while any photo frame or any spread half is empty (`accessibilityState.disabled`). The store's add-page function refuses such a page too (guard, not just UI).
d. **Another look** → the next template + arrangement (mirror, page color from the existing palette) from the shortlist, on the phone. If AI consent is on, it may ask `usePageExcerpts` again for a different headline/intro, within the existing per-install daily limit (`editorRestMessage` handles the limit, no new copy).
e. **Tweak** → one `Sheet` with: **Swap a photo** · **Edit words** (the user's text; the user can mark which part is the headline, as drawn in the design file) · **Browse templates** (every visible template, the ones that fit the content first). If a template with more frames is picked there, the empty frame shows the existing "Add a photo" control and Keep stays disabled until it's filled.
f. **Remove** from this screen: the 6-tile layout strip and See all / Gallery, Color, Flip, Try another, the photo counter line ("This layout holds… Add 4 more…"), the chip "2-page spread / Single page", and the label "SINGLE PAGE · P.3 BESIDE P.2 · 2-PAGE SPREADS START ON P.4".
g. **No AI available** (offline, consent off, error, limit): the page is still made (planner's first fit, the user's words as written). Test it.
h. Every existing page can get the same treatment later: the Reader "Edit" sheet and the All pages page sheet become **Another look** · **Tweak** (+ "Delete page" stays in All pages). Fix: All pages "Swap a photo" passes `mode: 'photo'` (today it opens the layout picker; `reader.tsx` already passes it).
i. Export `export const PAGE_CHOICES = ['Keep', 'Another look', 'Tweak'] as const;` from the maker, and use it for the three buttons.
j. Tests `tests/page-screen.test.cjs`: only the 3 choices render; Keep disabled with an empty frame / empty half; store rejects an empty-half spread; no-AI path makes a page; the retired controls and the long label are gone; All pages "Swap a photo" passes `mode: 'photo'`; the PDF page HTML for a kept page uses the same layout id, headline, intro and text allocation as the app (`specToHtml` on the stored page).

### Part 3b · "Watch the Editor work" (owner approved Dec 12: "Just make it work and make it visible")
Replaces the wait screen. Storyboard frames are in `ISSUE11_page_maker_v2.html`. Use `react-native-reanimated` 4 (already installed; `withTiming`/`withDelay`/`withSequence`, shared values, transform + opacity only, nothing on the JS thread per frame, no `setState` per frame). No new packages, no extra AI calls.
a. **Order:** compose the page first (Part 3a). Start playing the moment composition ends, on the REAL composed page (same `PageView` nodes as the kept page, not a mock). Steps, in order, 3 to 5 s in total:
   1. photos drop onto the blank page and settle into their frames (translateY + scale 0.95 → 1 + opacity), the crop easing to the page's focal point;
   2. the headline types in (characters revealed left to right; the final text is already laid out, so nothing reflows);
   3. the intro and body flow in (opacity + short translateY, line by line or block by block);
   4. the page color washes in (opacity of the page color layer over paper);
   5. the page number and furniture appear;
   6. the 11 mark stamps the corner (scale 1.1 → 1 + opacity; finish haptic in the same frame, see f).
   Easing: `Easing.bezier(0.23, 1, 0.32, 1)` for entrances; no `ease-in`, no bounce. Spreads play both halves as one.
b. **Skip:** tap anywhere on the page → jump straight to the final frame (all values set to their end state).
c. **Reduce Motion** (`useReducedMotion()`): no movement, the composed page fades in over 0.5 s.
d. **Screen-recordable:** while it plays, only the page is on screen (Keep / Another look / Tweak and the header fade in at the end). No debug overlays, no toasts during play.
f. **Haptics** (owner, Dec 12: "we can make it start like a vibration or finish it with a vibration on the phone"): `expo-haptics` (already installed, no new package). Start: one `impactAsync(ImpactFeedbackStyle.Light)` the frame the first photo drops. Finish: one `impactAsync(ImpactFeedbackStyle.Medium)` the frame the 11 stamps. **Keep: one `notificationAsync(NotificationFeedbackType.Success)` when she taps Keep and the page is saved** (owner, Dec 12: "Maybe a \"success\" when the user approves of the page"). Skip: only the stamp haptic. Reduce Motion: stamp haptic only at the end of the fade. Wrapped in try/catch, never awaited on the UI path; the phone's own system haptics setting is respected automatically. Test: exactly 1 start + 1 stamp call per play, 1 call on skip, 1 success call per Keep (none on Another look or Tweak).
g. **Print-proof marks** (owner, Dec 12: "Ok" to the proposal): during the play, thin print-shop marks appear around the page: corner crop marks, a slim color bar (the page's Electric Soft colors) and a margin slug "PROOF · ISSUE11 · NO. 01". They draw in with step 1 and fade out the moment the 11 stamps. Ink at 60% opacity, never over the page content, never in the kept page, PDF or print. Reduce Motion: not shown.
h. **Full-bleed pages** (owner, Dec 12: "I definitely want some full bleed images for the magazine"): the template set must include full-bleed photo templates (single page and spread, photo edge to edge, text kept in the print safe zone on a calm area or a flat band). The planner prefers them for a strong single photo. Template test reports how many full-bleed templates pass; if fewer than 3 single + 2 spread pass, list it in the results so we add more.
e. **Never blocks:** when play ends (or is skipped), Keep / Another look / Tweak are enabled the same frame (Keep still follows the empty-frame rule in 3c). **Another look** composes the next option and plays it again (tap to skip). Leaving the screen mid-play cancels the animation cleanly.
f. Put the step order and timings in one pure module `lib/editor/watchEditor.ts` (`export const WATCH_EDITOR_STEPS`, total duration helper, `reducedMotion` variant) so it can be tested in Node; the component only reads it.
g. Tests `tests/watch-editor.test.cjs`: step order exactly as listed; total 3,000 to 5,000 ms; Reduce Motion path = one 500 ms fade, no translate or scale; skip sets the final state and enables the buttons; after the end the buttons are enabled (Keep enabled when frames are full); no Editor request is made by the animation; the played page uses the same layout id and text as the kept page.

### Part 3c-bis · Direct the Editor: quick chips (owner approved Dec 12: "It can also prompt it feedback by explaining what they want" → "Sounds good" to chips now, free text later)
Under **Another look**, one row of chips: **Bigger photo · Less text · Calmer · Bolder · Another color · More magazine**. One tap = the planner re-picks from the SAME shortlist with that preference (Bigger photo → templates with the largest hero frame; Less text → body moves to fewer slots/shorter excerpt from her exact words, nothing cut mid-sentence; Calmer → more white space, quieter type style; Bolder → larger headline, stronger color; Another color → next Electric Soft color from the page palette; More magazine → cover-like/opener templates), then replays "Watch the Editor work" (tap to skip). On the phone only: no AI call, no network, no new data. Same guarantees as Part 2/3 (no empty frame, no split sentence, design rules). If no template fits a chip, the chip shows a short note "That's the boldest version for these photos" and nothing breaks. Tests: each chip changes the result or shows the note; guarantees hold for every chip.
NOT in this build: free-text "Tell the Editor" (first update; needs a privacy page line + Megan's OK).

### Part 3d · Indie magazine feel (owner, Dec 12: "Let's make sure the layouts look like a indie magazine")
Applied by the planner and checked by the template test, inside the existing templates (Inter Tight only, flat Electric Soft, MISE-EN-PAGE): keep generous margins; one confident off-center move per page; strong scale contrast (hero word/photo vs small quiet text); running head + folio on every page (section · No. · page); full-bleed photos allowed with text kept in the print safe zone; small precise captions; no rounded card boxes, shadows, gradients, stickers or clip-art on pages; never two competing display sizes. Template test adds an "indie check" listing any template that breaks these (report only, nothing hidden for this reason).

### Part 4 · One way into a page (labels, owner decision)
a. From content, the label is always **"Add to my issue"**: close-up (already), Write (already), Journal cards (today "Make this a page"; with approved J4 it becomes a 44 pt outline pill).
b. **"New page"** only on the Issue tab: the pinned next-slot button and the "+" cell (and All pages "Make p.N" and the Reader's empty-state "Make a page", both reached from the Issue tab).
c. Remove the Home dashed "Next" thumbnail (`home-thumb-next`).
d. Test `tests/page-doors.test.cjs`: none of "Make this a page", "Make p.", "Make a page" remain in `app/` or `components/`; `/maker` is opened only by "Add to my issue", "New page" or the Issue "+" cell.

### Part 5 · One "You did it!" (owner decision)
a. Keep `app/win.tsx` ("You did it!") as the only celebration. Retire the "lift" and "keep" steps of `app/action-done.tsx` ("Week N. Done. Your page is coming in.", "Keep this page", "Change layout") and the Focus done screen "You did the thing." (`see-my-page`).
b. Every route that opened them goes to `/win` instead: Home "See my page" when the action has no page yet (`skipLift=1` path); Focus when the action is done and has no page. After Win "Next", the next action is picked where it is today (action-done "next" step, then the milestone "surprise" if any); those 2 steps stay.
c. Win **"Not now"** goes back Home (today it opens the next-action picker, a second "Not now").
d. **"Tap to change it"** on Home opens Focus with the action picker, current action pre-selected (today it lands on I did it / Not yet: a dead end).
e. Do not remove the `router.replace` fallback in `components/AppTabBar.tsx` (still used by `focus.tsx` and `closeup.tsx`).
f. Test `tests/one-win-flow.test.cjs`: no route reaches action-done `lift`/`keep` or the Focus "You did the thing." screen; Win "Not now" → Home; "Tap to change it" → picker.

### Part 6 · Home, Issue grid, Reader (fidelity + owner decision)
a. **Home masthead** back to the approved Home v2 (`Home_v2_full_scroll.html`): ink logo on paper above the cover, about 156 pt wide × 118 pt tall at 390 pt width, the whole logo visible, never cropped. `export const HOME_MASTHEAD_HEIGHT = 118;` in `app/(tabs)/index.tsx`, used by the Wordmark there (today `<Wordmark light size={40} />`).
b. **Home sections:** 02 Write and 03 Vision become quiet cards: tap the card (Write → `/write` with today's question; Vision → Explore). Remove the pills "Write today's page" and "Explore your vision", the whole "Your issue" block (56 pt count + second progress bar) and "Open my issue". Home ends on the 03 Vision card. Keep the count row and the last-3 thumbnails.
c. **Bottom space:** the tab bar is not floating, so the scroll's bottom padding = the 11 mark's height + 16 pt (not 96 / 110) on Home, Issue, Explore and Journal. One shared constant.
d. **Issue grid in book order** (`app/(tabs)/issue.tsx`, today `numColumns={6}`): same order as All pages and the print PDF, 2 pairs per row (4 columns): row 1 = cover | p.1, p.2 | p.3; then 4–5 | 6–7… A spread is never split across rows; its two cells share one shadow and a centre fold. Remove "Download my issue (PDF)" below the grid (it stays in Reader → Share and on the 40/40 screen).
e. **Reader** (`app/reader.tsx`): on a spread the slider says **"p.6–7"** (today "p.2 of 40" on the 2–3 spread). A single page sits alone, centred (approved R2), never next to a blank beige half. Remove the second, vertical reader ("Read" in `app/pages.tsx`); "Read" there opens `reader.tsx`.
f. Close-up: remove the top heart; the "Save" pill stays (same action).
g. Tests `tests/home-and-grid.test.cjs`: `HOME_MASTHEAD_HEIGHT === 118` and used by the Home Wordmark; no "Your issue" block, "Open my issue", "Explore your vision" or Home "Write today's page" pill; bottom padding uses the shared constant on all 4 tabs; for every spread (2k, 2k+1) both cells sit in the same grid row; the Reader label for slide [6,7] is "p.6–7"; pages.tsx has no vertical reader.

### Part 7 · Approved UI/UX fixes (`uiux-pass.html`, ids as in the file)
a. **Journal:** J1 own still-life hero (`assets/launch/ccbac76…jpg`) · J2 paper `#F3F3F1` · J3 newest entry full width, then 2 even columns · J4 44 pt outline pill "+ Add to my issue" (label from Part 4) · J5 bottom inset (Part 6c) · J6 card and its button are two sibling targets (no nested buttons).
b. **Explore:** E1 chips in sentence case, number in grey ("01 Love") · E2 chip row fades at the right edge · E3 "Upload your own" as a solid paper tile with a photo icon, first tile · E5 bottom inset. (E4 is closed: the owner confirmed the catalogue photos are hers.)
c. **Reader:** R1 paper `#F3F3F1`, hairline, ink type · R2 single pages centred at full size, spreads fill the width · R3 left/right-third tap zones + ‹ › buttons by the slider, swipe stays · R5 hide the 11 mark while reading · R6 soft page shadow, thin centre fold.
d. **Page maker step 1:** M1 header 204 pt · M2 crop the header photo to the face · M3 Camera roll as the first grid tile, and remove the separate "Upload" tab (same action twice) · M4 ring with a soft shadow, picked = ink frame + order number · M5 disabled Next = the standard disabled `Pill` · **M6 = a 2-part progress bar and "Step 1 of 2"** (only if the owner answered yes to Q1; otherwise leave the step label as it is and skip M6).
e. **Focus:** F1 ‹ chevron before the wordmark, 44 pt · F2 photo runs down, action at the bottom on ink · F3 stronger top gradient (same words) · F4 full-width "I did it", "Not yet" as a 44 pt text button below.
f. **You:** Y1 remove the "YOU" label · Y2 for non-members "Become a member" is the one black card (same words), feedback becomes a normal row; members see no card · Y3 light grey › chevrons · Y5 "Delete all my data" in red, last in its group (look only; the delete flow is untouched) · Y6 verify "Clear sample" can never show in a store build (say how in the results file).
g. **Paywall, look only:** P1 cover ~170 × 226 pt, straight, soft shadow · P2 "Close" ink semibold, 44 pt · P3 "Plans didn't load" as a calm centred message above Retry (same words) · P4 Restore purchases / Terms (EULA) / Privacy with 44 pt tap areas. No change to plans, prices, purchase or restore logic, or legal text.
h. **All pages:** S1 spread halves as one object (shared shadow, centre fold) · S3 sample pages get a sample photo and vertical words shrink to fit (no "Slo…").
i. **Cover:** C2 the cover in use gets an ink ring + tick and goes first if it isn't in the first 6 · C3 tiles 146 pt.
j. Owner-approved copy (Dec 12, "Let's do all that"), word for word: R4 Reader slider "Cover" / "Back cover" · Y4 You tab headers "Your issue", "Membership and the Editor", "Help and privacy" · S2 outline pill "Edit cover" · C1 cover tile names "Classic", "Paper masthead", "Minimal" · F5 no tab bar on Focus. M6: 2-part progress bar, "Step 1 of 2" (Pick → Your page). The Editor only arranges her exact words (headline, intro, body, captions picked from what she wrote); it never rewrites them in this build.
k. Test `tests/uiux-pass.test.cjs`: one assertion per id above that can be read in code (colors, sizes ≥ 44 pt, labels, no nested button in Journal cards, R5 hidden mark, Y6 guard).

### Finish
1. `npx expo install --check` and `npx expo-doctor`: clean (paste both outputs into the results file).
2. Typecheck 0 for both packages, all app tests pass. Put the exact test count and typecheck error count in the results file.
3. `git diff --stat` of the do-not-touch files above: must be empty. Paste it.
4. List every changed file per part in `artifacts/issue11/docs/2026-12-12-page-maker.md`.

Save everything. Don't publish.

---

## Dev Lead check plan (after Replit replies)
Confirm it landed: app timeUpdated after the send, `artifacts/issue11/docs/2026-12-12-page-maker.md` exists, telltales `HIDDEN_TEMPLATE_IDS`, `PAGE_CHOICES`, `WATCH_EDITOR_STEPS`, `HOME_MASTHEAD_HEIGHT = 118` in code. Then read every part's files and tests line by line. Report done · partly · missing per part in `drafts/replit/2026-12-12-page-maker-check.md`, with fixes batched into round 2.

## Suggestions
- **Let the Editor learn from Keep (first update):** log on the phone only which template was kept vs skipped with Another look, and rank the shortlist with it. Why: "Another look" gets smarter with no extra AI cost or data leaving the phone. Effort: small. **Recommended**, because it makes the AI feel like an Editor without any privacy change.
- Face-aware crops with Apple's on-device Vision framework, in the first update, as its own small brief with a dev build test (needs a native module).
