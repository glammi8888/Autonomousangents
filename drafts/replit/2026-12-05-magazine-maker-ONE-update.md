# ONE Replit update · New magazine maker (launch build)

Megan, Dec 4, word for word: "No I want the page maker we are doing now to be part of it" and "ok sounds good" (to the plan).
Approved logic: design/magazine/MAKER-LOGIC-2026-12-02.md §2, §3, §4, §6 "Launch", §8. Type/colour rules: design/magazine/MISE-EN-PAGE.md.
Read in Replit (Dec 4, read-only) before writing: app/maker.tsx, app/reader.tsx, app/write.tsx, app/(tabs)/issue.tsx, app/(tabs)/journal.tsx, lib/store.tsx, lib/pdfDocument.ts, components/PageView.tsx, MakerSpread.tsx, LimitedPreview.tsx, api-server/src/routes/editor.ts, package.json (Expo SDK 58, no face or colour library installed).
Sender: OPS, tonight after the 8pm layout cutoff. Fill `LAYOUT_ZIP_URL` and `LAYOUT_LIST` first. Dev Lead does not send this.

---

## Message to paste in Replit (everything between the lines)

---

Please build this as ONE update to ISSUE11: the new magazine maker. Attached: LAYOUT_ZIP_URL (HTML + PNG for each layout). Layouts in this update: LAYOUT_LIST.

1. LAYOUT LIBRARY AS DATA
- lib/layouts/: one file per layout + index.ts listing them. Each entry: id (e.g. L12), name, family (cover · opener · breather · photo-text · grid · big-type · quote · list · journal · gift · closing), slots, and two renderers from the same slot data: a native component and toHtml() for the PDF.
- Slots: photo (box + focal point, face-safe crop), text (role, max characters, min font size), one accent colour.
- Draw in the HTML's units (816×1056, US Letter) × k = width/816. Height = width × 1.294 (replace the × 1.3 and × 1.44 ratios).
- Match each HTML + PNG pixel for pixel, like the onboarding: positions, Inter Tight sizes, weights, tracking, colours, running head, page number, issue11.app mark, spine shadow, grain. Don't embed the HTML. Never ship the zip's sample photos or words on a page.
- Adding a layout later = one new file + one line in index.ts. Nothing else.
- Keep PageView({ page, width, height, n }) as the one entry point (Issue tab, reader, limited preview); it renders page.layoutId via the library. MakerSpread goes through it too.
- Migrate saved pages: old layouts map to the closest new id. Never lose a page, photo or word.

2. THE EDITOR FILLS, NEVER DESIGNS (lib/editor/, on the phone, no AI)
- Read the content: photo count, word count, kind (action/journal/save/upload), topic. Faces: on-device detection only if it already works in this build; no new native module. Fallback: focal point centre x, 35% y, and no text over any photo slot except layouts drawn with a caption box. Page colour: dominant photo colour if an Expo Go-safe way exists; else the rhythm picks. Tell me which you used.
- Shortlist layouts whose slots fit (photo count, text within max characters, no text on faces).
- Rhythm: never the same layout twice in a row; a breather every 3–4 pages; an opener when the topic changes. Covers and the back cover are never inner pages.
- Art direction: page colour mapped to the theme list only (Paper #F6F3EE, White, Lilac #D9B3FF, Ice #EAF6FF, Peach #FF9A7A, Mint #7DE3C7, Rose #E84C7A), max 1 accent per page and 2 per spread; mirror left/right; type style from the layout's allowed options. Never flat hot pink.
- Checks before showing: text fits at the slot's min size (never cut her words); no text on faces; every word is hers (her words, name, Issue name) or page furniture. Fail → next layout.
- Save on the Page: layoutId, accent, mirror, focal per photo, headline and pullQuote (both exact substrings of her words).
- Optional AI, behind the existing consent and only if Editor AI is on: reuse /editor/card with screen "page" to pick a headline or pull quote FROM her words. The server returns it only if it appears word for word in what was sent; else use the local pick (her first sentence that fits).

3. PAGE FLOW (app/maker.tsx)
- "Add to my issue" → step 1 as today → "Laying out page…" (real work, min 1 second) → the finished page with Keep · Try another layout · Swap photo · Edit words · Change colour. Replaces the old 6-layout picker.
- Try another layout = next in the shortlist. Edit words = only her typing; the app never rewrites her words.
- Every 2 pages read as a spread: the maker shows the new page next to its facing page; the reader gets a spread view. Pages are planned in pairs.
- The cover updates as the issue grows: her chosen cover photo stays; issue number; cover lines from her own words (latest headlines, max 3).
- PDF and print use the same layouts: pdfDocument.ts calls each toHtml() at 816×1056.
- Keep MAX_PAGES 40, the page toast with Undo, and linkActionPage/linkJournalPage.

4. PAGE IDEAS FROM THE JOURNAL (AI, behind consent)
- Issue tab, under "New page": "Page ideas from the Editor", 3 cards. Each card quotes her words and opens the maker with those words in. "More ideas" and dismiss.
- "Make this a page" under each journal entry (write.tsx read view and the journal wall cards). It opens the maker with the entry's words and photo, source journal.
- AI reads only the current Issue's entries, only with consent, Editor AI on and "Read my journal" on. Reuse /editor/card with screen "ideas". Server: every quote must appear word for word in the entries sent, else drop the card; never invent facts, people, places, numbers or feelings; no outcome promises; ask a question when unsure. Gift Issues use the person's first name, never "she/her" (the server filter already blocks them).
- Crisis words → no ideas, the existing crisis panel. New ideas only after a new entry (no timer). Anything off or failing = no ideas section, nothing breaks.

5. ISSUE TYPE IN ONE TAP
- When a new Issue starts (after archiveIssue, and from a "Who's this Issue for?" row in the Issue tab for the current one): For me · For someone → occasion (Birthday · Anniversary · Best friend · Trip · Other) + first name.
- Save on the Issue: kind, occasion, forName. Prefill from onboarding; don't change onboarding.
- Each Issue has its own journal: add issueNumber to JournalEntry; existing entries belong to the current Issue. Journal shows the Issue name on top and only its entries; archived Issues keep theirs.
- Journal prompts and ideas fit the type, e.g. "What always makes {name} laugh?"

KEEP AND CHECK
- Keep everything from previous updates working: onboarding, paywall, limited preview, icons, delete account.
- Locked preview rules apply to new pages: non-members see the cover and page 1 only; maker, reader, journal stay behind MemberGate.
- Copy: talk to "you", never "she/her"; "action", never "move"; no em dashes; no outcome promises; the AI is "an AI provider", never a brand name.
- AI brand privacy: in artifacts/api-server/src/routes/editor.ts stop returning provider: "anthropic" to the phone (remove the field, or use "ai"), and update lib/api-spec/openapi.yaml + the generated client, plus any test that expects provider "anthropic" (update it to expect no provider field). Tell the AI in its instructions never to name the model or company behind it (say "the Editor" if asked), and add brand names (Anthropic, Claude, OpenAI, GPT, Gemini, Grok) to the reply filter so they never show on a card.
- AI cost cap: in artifacts/api-server, add a daily limit per install for all Editor AI calls (headlines, page ideas, replies): max 30 AI requests per install per day, keyed by an anonymous install ID the app already has or creates (no account, no personal data), counted on the server, reset at midnight UTC. Over the limit: no AI call; the app shows "The Editor is resting until tomorrow. Your pages still work." and the non-AI layout rules keep working. Also add a global safety switch: if a server env var AI_DAILY_GLOBAL_LIMIT is reached, pause AI for everyone the same way. Log counts only, never the text.
- Release API domain: the API server is now published at issue-11-final.replit.app. Set EXPO_PUBLIC_DOMAIN for the App Store/TestFlight build to issue-11-final.replit.app (hostname only, no https://, the app adds it) and confirm the Editor calls it in a release build.
- Global AI limit: the current code pauses the Editor for everyone after 150 AI calls a day. Set AI_DAILY_GLOBAL_LIMIT=5000 for production (env var, not hardcoded) and make sure the per-install cap (30/day) still applies.
- Save everything. Don't publish. Reply with the files changed and what to test on iPhone.

---

## Risk/size (not in the message)
- Honest estimate: 6–10 h of Replit Agent work for 20 layouts, likely 2–3 runs (first build + 1–2 fix rounds after the Dev Lead check). The layout matching is most of it (about 15–25 min per layout); the fill engine about 1–2 h; PDF toHtml about 1 h; ideas + Issue type about 1.5 h.
- Message length: 5,904 characters with the placeholders. 20 bare ids + the zip URL add about 120, so it lands near 6,000. If over, drop the hex codes in section 2 (Replit has them in MISE-EN-PAGE colours already in the zip HTML).
- If it runs late, cut in this order: (1) page ideas + "Make this a page" (ship as 1.1; nothing depends on them), (2) Issue type step and per-Issue journal (kind/occasion/forName fields can still be saved), (3) the spread view in the reader (pages still planned in pairs), (4) drop to 12 layouts (one per family). Never cut: the layout library, the fill checks (fit, no text on faces, words are hers), PDF using the same layouts, and the locked-preview rules.
- Known risks: no face detection or colour library in the build (fallbacks stated; a native module would need a dev build Megan makes). The editor.ts response still returns provider "anthropic": make sure no screen shows it (release check item). Sunday Dec 6 noon safety net still applies: not solid = submit without it, ship as 1.1.
