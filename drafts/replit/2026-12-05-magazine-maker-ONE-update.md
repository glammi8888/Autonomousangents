# ONE Replit update · New magazine maker (launch build)

**ON HOLD (Megan, Dec 5, word for word: "So let's have dev agent work on that on loop until it's done, then we will add the magazine layout maker").** Fidelity rounds go first: `drafts/replit/2026-12-05-fidelity-round1.md` (sent Dec 5) and `2026-12-05-round2-fidelity.md`.
Before sending this later, DELETE from the message: the "ONBOARDING SCREENS 2-3 FIX" block, and in KEEP AND CHECK the "AI brand privacy", "AI cost cap", "Global AI limit" and "Release API domain" bullets plus the installId part of API CONTRACT (all moved into fidelity round 1). Re-check them in the code first.

## Polish and readability (Megan, Dec 4)
Moved into `drafts/replit/2026-12-05-fidelity-round1.md` sections A, E and F (OPS, Dec 5: fidelity update goes first as its own message). Audit: `drafts/replit/2026-12-05-polish-readability-check.md`.

Megan, Dec 4, word for word: "No I want the page maker we are doing now to be part of it" and "ok sounds good" (to the plan).
Approved logic: design/magazine/MAKER-LOGIC-2026-12-02.md §2, §3, §4, §6 "Launch", §8. Type/colour rules: design/magazine/MISE-EN-PAGE.md.
Read in Replit (Dec 4, read-only) before writing: app/maker.tsx, app/reader.tsx, app/write.tsx, app/(tabs)/issue.tsx, app/(tabs)/journal.tsx, lib/store.tsx, lib/pdfDocument.ts, components/PageView.tsx, MakerSpread.tsx, LimitedPreview.tsx, api-server/src/routes/editor.ts, package.json (Expo SDK 58, no face or colour library installed).
Dev Lead re-read Dec 5 (read-only, nothing sent): every path, component and constant checked against the live code; app paths prefixed (artifacts/issue11/), PDF 612x796 to 612x792, Page.layout vs layoutId, missing installId, screen enum + additionalProperties:false in openapi.yaml, provider test is scripts/security-dependencies.test.cjs, hardcoded global limit 150 in editor.ts, onboarding fix appended with the Replit design path (generated-artifacts/issue11-launch-references/design/issue11-onboarding/screens/).
Sender: OPS, tonight after the 8pm layout cutoff. Fill `LAYOUT_ZIP_URL` and `LAYOUT_LIST` first. Dev Lead does not send this.

---

## Message to paste in Replit (everything between the lines)

---

Please build this as ONE update to ISSUE11: the new magazine maker, plus the onboarding screens 2-3 fix at the end. Attached: LAYOUT_ZIP_URL (HTML + PNG for each layout). Layouts in this update: LAYOUT_LIST.

PATHS: the phone app is artifacts/issue11/ (its "@/" alias). So app/..., components/..., lib/... and tests/... below mean artifacts/issue11/app, artifacts/issue11/components, artifacts/issue11/lib and artifacts/issue11/tests. The server is artifacts/api-server/. The workspace lib/ (lib/api-spec, lib/api-zod, lib/api-client-react) is only for the API contract: never put app code there.

1. LAYOUT LIBRARY AS DATA
- New folder lib/layouts/ (artifacts/issue11/lib/layouts/): one file per layout (e.g. l12.tsx) + index.ts that statically imports each and exports LAYOUTS (by id) and layoutById(id). No dynamic require, no fetch, no reading the zip at runtime. The zip HTML + PNG are references only: keep them in attached_assets/, never bundled.
- Each entry: id (e.g. L12), name, family (cover · opener · breather · photo-text · grid · big-type · quote · list · journal · gift · closing), slots, and two renderers from the same slot data: a native component and toHtml() for the PDF.
- Slots: photo (box + focal point, face-safe crop), text (role, max characters, min font size), one accent colour.
- Draw in the HTML's units (816x1056, US Letter) x k = width/816. Height = width x 1056/816 (about 1.294). Replace the old ratios: x 1.3 and x 1.44 in app/maker.tsx, 342-wide drawing in components/PageView.tsx, and width x 299/444 in components/MakerSpread.tsx.
- Match each HTML + PNG pixel for pixel, like the onboarding: positions, Inter Tight sizes, weights, tracking, colours, running head, page number, issue11.app mark, spine shadow, grain. Use the fonts already in constants/colors.ts (F) and the grain in lib/launchAssets.ts. Don't embed the HTML. Never ship the zip's sample photos or words on a page.
- Adding a layout later = one new file + one line in lib/layouts/index.ts. Nothing else.
- Keep PageView({ page, width, height, n }) in components/PageView.tsx as the one entry point (Issue tab, reader, LimitedPreview); it renders page.layoutId via the library. MakerSpread goes through it too.
- Data: Page in lib/store.tsx today has layout: Layout ('editor' | 'photo' | 'words' | 'collage' | 'quote' | 'split'). Add layoutId (and the fields in section 2) as optional fields; keep layout so old saves still load. On load, pages without layoutId map to the closest new id (photo, words, collage, quote, split each to one id; editor runs the section 2 fill). Update editorLayoutAll and resolveLayout to match. Never lose a page, photo or word.

2. THE EDITOR FILLS, NEVER DESIGNS (new folder lib/editor/, on the phone, no AI)
- Read the content: photo count, word count, kind (action/journal/save/upload, Page.source), topic. Faces: on-device detection only if it already works in this build; no new native module. Fallback: focal point centre x, 35% y, and no text over any photo slot except layouts drawn with a caption box. Page colour: dominant photo colour if an Expo Go-safe way exists; else the rhythm picks. Tell me which you used.
- Shortlist layouts whose slots fit (photo count, text within max characters, no text on faces).
- Rhythm: never the same layout twice in a row; a breather every 3-4 pages; an opener when the topic changes. Covers and the back cover are never inner pages.
- Art direction: page colour mapped to the theme list only (Paper #F6F3EE, White, Lilac #D9B3FF, Ice #EAF6FF, Peach #FF9A7A, Mint #7DE3C7, Rose #E84C7A), max 1 accent per page and 2 per spread; mirror left/right; type style from the layout's allowed options. Never flat hot pink.
- Checks before showing: text fits at the slot's min size (never cut the user's words); no text on faces; every word is the user's (their words, name, Issue name) or page furniture. Fail = next layout.
- Save on the Page: layoutId, accent, mirror, focal per photo, headline and pullQuote (both exact substrings of the user's words).
- Optional AI, behind the existing consent and only if Editor AI is on (settings.aiConsent === true and settings.aiOn): reuse POST /editor/card with screen "page" to pick a headline or pull quote FROM the user's words. The server returns it only if it appears word for word in what was sent; else use the local pick (the first sentence that fits).

3. PAGE FLOW (app/maker.tsx)
- Step 1 (photos + words) as today, Next, then "Laying out page..." (real work, min 1 second), then the finished page with Keep · Try another layout · Swap photo · Edit words · Change colour. This replaces the LAYOUTS/MORE picker ("Layout." with 6 options).
- Try another layout = next in the shortlist. Edit words = only the user's typing; the app never rewrites their words.
- Every 2 pages read as a spread: the maker shows the new page next to its facing page; app/reader.tsx gets a spread view. Pages are planned in pairs.
- The cover updates as the issue grows: the chosen cover photo stays (Issue.coverPhoto); issue number; cover lines from the user's own words (latest headlines, max 3).
- PDF and print use the same layouts: lib/pdfDocument.ts issueDocument() calls each layout's toHtml() at 816x1056, and lib/issuePdf.ts passes layoutId instead of resolveLayout(). Page size becomes 612pt x 792pt (@page in pdfDocument.ts and Print.printToFileAsync width 612, height 792 in issuePdf.ts, now 796). Any Inter Tight weight a layout uses must be embedded in issuePdf.ts (today only Regular, LightItalic, Semi, Bold). Keep tests/store-build.test.cjs passing (cover first, pages in order, exact escaped words, no https://).
- Keep MAX_PAGES 40, the addPage toast with Undo, and linkActionPage/linkJournalPage (lib/store.tsx).

4. PAGE IDEAS FROM THE JOURNAL (AI, behind consent)
- Issue tab (app/(tabs)/issue.tsx), under "New page": "Page ideas from the Editor", 3 cards. Each card quotes the user's words and opens app/maker.tsx with those words in. "More ideas" and dismiss.
- "Make this a page" under each journal entry (app/write.tsx read view and the journal wall cards in app/(tabs)/journal.tsx). It opens the maker with the entry's words and photo, source journal, journalId (so linkJournalPage runs).
- AI reads only the current Issue's entries, only with consent, Editor AI on and settings.readJournal on. Reuse POST /editor/card with screen "ideas". Server: every quote must appear word for word in the entries sent, else drop the card; never invent facts, people, places, numbers or feelings; no outcome promises; ask a question when unsure. Gift Issues use the person's first name, never "she/her".
- Server filter in editor.ts: today one bad card throws away the whole reply, and the she/her/move check also hits the user's own quoted words. Run that check on the Editor's own text only (not on exact quotes), and drop only the failing card.
- Crisis words = no ideas, the existing crisis panel. New ideas only after a new entry (no timer). Anything off or failing = no ideas section, nothing breaks.

5. ISSUE TYPE IN ONE TAP
- When a new Issue starts (after archiveIssue in lib/store.tsx, and from a "Who's this Issue for?" row in the Issue tab for the current one): For me · For someone, then occasion (Birthday · Anniversary · Best friend · Trip · Other) + first name.
- Save on the Issue: kind, occasion, forName (optional fields). Prefill from onboarding answers; don't change onboarding.
- Each Issue has its own journal: add issueNumber to JournalEntry; existing entries belong to the current Issue. Journal shows the Issue name on top and only its entries; archived Issues keep theirs.
- Journal prompts and ideas fit the type, e.g. "What always makes {name} laugh?"

API CONTRACT (the "page" and "ideas" calls fail today without this)
- lib/api-spec/openapi.yaml EditorRequest has additionalProperties: false and screen enum [home, explore, issue, journal]. Add "page" and "ideas" to the enum, add installId (string, max 64) and every new field these calls send, each with a maxLength. Then run the api-spec codegen so lib/api-zod/src/generated/api.ts and lib/api-client-react/src/generated/api.schemas.ts update. Don't hand-edit generated files.

KEEP AND CHECK
- Keep everything from previous updates working: onboarding, paywall, limited preview, icons, "Delete all my data".
- Locked preview rules apply to new pages: non-members see the cover and page 1 only (LimitedPreview uses issue.pages[0]); maker, reader, write and closeup stay behind MemberGate.
- Copy: talk to "you", never "she/her"; "action", never "move"; no em dashes; no outcome promises; the AI is "an AI provider", never a brand name.
- AI brand privacy (artifacts/api-server/src/routes/editor.ts): stop sending provider to the phone. Remove provider from both replies (provider: "anthropic" and crisisResponse provider: "safety") and from EditorResponse in openapi.yaml (required list and enum), regenerate, and update scripts/security-dependencies.test.cjs (workspace root) so its response sample has no provider field. Change the spec description "before Claude is called" to "before the AI is called". In the system instruction: never name the model or company behind it (say "the Editor" if asked). Add Anthropic, Claude, OpenAI, GPT, Gemini, Grok to the reply filter so they never show on a card.
- AI cost cap in editor.ts: max 30 AI requests per install per day for all Editor AI calls (headlines, page ideas, replies), keyed by installId: a random anonymous ID the app creates once and stores in Settings (none exists today; no account, no personal data; "Delete all my data" resets it). Counted on the server, reset at midnight UTC. Keep the existing 6 per minute and 3 at once limits. Over the limit: no AI call; the app shows "The Editor is resting until tomorrow. Your pages still work." and the non-AI layout rules keep working.
- Global AI limit: editor.ts now hardcodes dailyCalls >= 150. Replace it with Number(process.env.AI_DAILY_GLOBAL_LIMIT) || 5000 (env var, not hardcoded), same pause for everyone. Log counts only, never the text.
- Release API domain: the API is published at issue-11-final.replit.app. Set the EXPO_PUBLIC_DOMAIN secret used by scripts/build.js and lib/editorEndpoint.ts to issue-11-final.replit.app (hostname only, no https://) and confirm the Editor calls it in a release build.

ONBOARDING SCREENS 2-3 FIX (A02/B02 Name, A03/B03 Reward, A07/B07 Payoff). Match generated-artifacts/issue11-launch-references/design/issue11-onboarding/screens/A02_Name.html, A03_Reward.html, A07_Payoff.html. Change nothing else in onboarding.
1. components/launch/Intro.tsx Reward: the "Hi {name}" pill (top 34*(w/280)) hides the ISSUE11 masthead. The logo must always be fully visible. Use top 150*(w/280) like A03, under the date row. Add maxWidth width-48 + adjustsFontSizeToFit.
2. Capitalize the first letter of the name wherever it sits in a sentence (pill, "Mia's first Issue"). Typed "megan" shows "Hi Megan.". Keep the cover uppercase.
3. Keep the A03 cover blank cream paper, no photo: that matches the design.
4. Reward + Payoff: the back button overlaps the cover's top-left corner. Start the cover at insets.top+66 (A03) and insets.top+50 (A07).
5. Reward: label + headline right under the cover (~34pt gap), not pinned above Next.
6. NameScreen PhotoBg: use "55% 40%", scale 1.23, shiftY -190 from the top, like A02 (now "55% 22%": face sits behind the headline).
7. components/LaunchOnboarding.tsx: KeyboardAvoidingView wraps the photo, so A02's photo re-crops when the keyboard opens. Keep backgrounds full screen; lift only the content.
8. components/launch/types.ts progressFor: Part B is one step behind. Use Math.min(1, n/14).
9. StatusBar is "dark" (app/_layout.tsx), invisible on dark screens. In components/launch/shells.tsx: light in BleedScreen and dark PaperScreen, dark on paper.
Then screenshot A02, A03, B03, A07 at 390x844 next to the HTML.

Run typecheck, the app tests (artifacts/issue11/tests) and scripts/security-dependencies.test.cjs. Save everything. Don't publish. Reply with the files changed and what to test on iPhone.

---

## Risk/size (not in the message)
- Honest estimate: 6–10 h of Replit Agent work for 20 layouts, likely 2–3 runs (first build + 1–2 fix rounds after the Dev Lead check). The layout matching is most of it (about 15–25 min per layout); the fill engine about 1–2 h; PDF toHtml about 1 h; ideas + Issue type about 1.5 h.
- Message length: 12,089 characters with the placeholders (was 5,904 before the path fixes, API contract block and onboarding fix). 20 bare ids + the zip URL add about 120. If Replit truncates, drop the hex codes in section 2 first (they are in the zip HTML).
- If it runs late, cut in this order: (1) page ideas + "Make this a page" (ship as 1.1; nothing depends on them), (2) Issue type step and per-Issue journal (kind/occasion/forName fields can still be saved), (3) the spread view in the reader (pages still planned in pairs), (4) drop to 12 layouts (one per family). Never cut: the layout library, the fill checks (fit, no text on faces, words are hers), PDF using the same layouts, and the locked-preview rules.
- Known risks: no face detection or colour library in the build (fallbacks stated; a native module would need a dev build Megan makes). The editor.ts response still returns provider "anthropic" until this update lands: re-check editor.ts, openapi.yaml and both generated files after the build (release check item). Sunday Dec 6 noon safety net still applies: not solid = submit without it, ship as 1.1.
