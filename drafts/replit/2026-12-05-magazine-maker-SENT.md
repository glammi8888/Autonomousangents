# ONE Replit update · Magazine maker (SENT)

Sent by Dev Lead, Dec 5 2026 ~18:21 UTC (10:21 PT), round #1 of the maker. Replit reply: phase "updating", turnId 5ab9cbce-.../01a2476f-7efb-73b1-8709-d0ac0c254a4b. No time estimate given. Repo estimate (not Replit's): 6-10 h of agent work.
Why: round 6 landed (`drafts/replit/2026-12-05-fidelity-round6-check.md`), Replit idle (ask_question 18:20 UTC: "No Agent work is running or queued."). Megan approvals: "71 at launch", "Yes print wording is fine" (.pipeline/lessons.md, Dec 5).
Source: the message between the lines in `drafts/replit/2026-12-05-magazine-maker-ONE-update.md`, unchanged, plus a new item 8 (round 6 leftover drift + do-not-touch list for Paywall/membership/RevenueCat/auth).
Next check must confirm landing: timeUpdated after 18:21Z, `artifacts/issue11/lib/layouts/index.ts` with `layoutById`, `lib/editor/`, `issuePdf.ts` height 792 + layoutId, openapi.yaml screen enum with "page" and "ideas", expo-store-review in package.json, EVIDENCE-NOTES "Maker" section with SHA-256 PASS.

---

## Message sent to Replit (everything between the lines)

---

Please build this as ONE update to ISSUE11: the new magazine maker, plus 2 small additions at the end (Order screen lines, rating prompt). Layout files: two zips, ours https://framerusercontent.com/assets/5aDNA7mf48AMSr93uj5JedzzIc.zip and Megan's https://framerusercontent.com/assets/bLB31CjTvMIk9rW1PkpijrB4NKo.zip (PNG + source HTML for each layout, plus MANIFEST.md). Layouts in this update: ours L01 L02 L05 L07 L09 L12 L14 L16 L18 L19 L21 L24 L25 L28 L30 L33 L34 L37 L38 L40 (single pages, 816x1056); Megan's Y01 to Y51 (two-page spreads at 1200x776, each split into -L and -R app pages; Y06 Y11 Y30 Y34 Y40 are single pages; Y43 has only its right page). Build the 20 L layouts first, then the Y layouts in order.

NOT in this update (v1.1, don't build): stickers, patterns, font choice, free move or resize of anything on a page.

PATHS: the phone app is artifacts/issue11/ (its "@/" alias). So app/..., components/..., lib/... and tests/... below mean artifacts/issue11/app, artifacts/issue11/components, artifacts/issue11/lib and artifacts/issue11/tests. The server is artifacts/api-server/. The workspace lib/ (lib/api-spec, lib/api-zod, lib/api-client-react) is only for the API contract: never put app code there.

1. LAYOUT LIBRARY AS DATA
- New folder lib/layouts/ (artifacts/issue11/lib/layouts/): one file per layout (e.g. l12.tsx) + index.ts that statically imports each and exports LAYOUTS (by id) and layoutById(id). No dynamic require, no fetch, no reading the zip at runtime. The zip HTML + PNG are references only: keep them in attached_assets/, never bundled.
- Each entry: id (e.g. L12), name, family (cover · opener · breather · photo-text · grid · big-type · quote · list · journal · gift · closing), slots, and two renderers from the same slot data: a native component and toHtml() for the PDF.
- Slots: photo (box + focal point, face-safe crop), text (role, max characters, min font size), one accent colour.
- Draw in the HTML's units (816x1056, US Letter) x k = width/816. Y spreads are 1200x776: each half (600x776, same page shape) is one app page, k = width/600. The HTML's /_blob/ images are sample photos and are not in the zip; the PNGs show them. Height = width x 1056/816 (about 1.294). Replace the old ratios: x 1.3 and x 1.44 in app/maker.tsx, 342-wide drawing in components/PageView.tsx, and width x 299/444 in components/MakerSpread.tsx.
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
- Step 1 (photos + words) as today, Next, then "Laying out page..." (real work, min 1 second), then the finished page with Keep · Try another layout · Swap photo · Edit words · Change colour · Flip (mirror left/right, saved as mirror). Nothing else: no stickers, fonts or dragging. This replaces the LAYOUTS/MORE picker ("Layout." with 6 options).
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

6. ORDER SCREEN LINES (print, copy only: don't change the price, the Stripe Payment Link or the order flow)
- On the screen with "Order my print", above the button, add 2 lines in the screen's existing small body style:
  Consent (an unticked checkbox; the Order button stays disabled until it is ticked): "I'm ready to print this Issue. I agree to send my Issue file and shipping details for this order."
  Privacy: "To print and mail your copy, your Issue file (your photos and words) and your shipping details go to our payment provider and our print partner. They're used only for this order."
- Keep the text readable on a phone (at least 13pt, 4.5:1 contrast). No outcome promises, no em dashes.

7. APPLE RATING PROMPT (expo-store-review)
- Install with npx expo install expo-store-review (the SDK 58 version).
- Ask once, after the first finished Issue: when the user returns to the Issue tab after their Issue reaches 40 of 40 pages (or after archiveIssue for the first time), wait about 2 seconds, then if StoreReview.isAvailableAsync() is true call StoreReview.requestReview().
- Never on launch, onboarding, the paywall, inside the maker or right after an error. Save reviewAsked: true in Settings after the call and never ask again in this version. No custom "Rate us" screen before it; Apple decides whether it shows and limits it per year. "Delete all my data" may reset the flag.

8. ROUND 6 LEFTOVER DRIFT (small, do it last, after the maker; numbers from your EVIDENCE-NOTES "Round 6")
- Journal wall heading vs 13.jpg: the app is 2 lines at about 241/285pt wide with a 47pt line pitch; the design is about 219/262pt with a 43pt pitch. Set it to about 46pt, lineHeight 43, same tracking and copy, and confirm both lines land within 6pt of 219/262.
- Home greeting (01.jpg) is still wider and the Issue title (09.jpg) still smaller than the design: match each to the design's glyph width within 6pt, same raster method as Round 6. Copy unchanged.
- Do not touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, RevenueCat, entitlements, purchase/Restore or auth in this update. Add a short "Maker" section to EVIDENCE-NOTES with the item 8 numbers and the protected-file SHA-256 check.

API CONTRACT (the "page" and "ideas" calls fail today without this)
- lib/api-spec/openapi.yaml EditorRequest has additionalProperties: false and screen enum [home, explore, issue, journal]. Add "page" and "ideas" to the enum, and every new field these calls send, each with a maxLength. Then run the api-spec codegen so lib/api-zod/src/generated/api.ts and lib/api-client-react/src/generated/api.schemas.ts update. Don't hand-edit generated files.

KEEP AND CHECK
- Keep everything from previous updates working: onboarding, paywall, limited preview, icons, "Delete all my data".
- Locked preview rules apply to new pages: non-members see the cover and page 1 only (LimitedPreview uses issue.pages[0]); maker, reader, write and closeup stay behind MemberGate.
- Copy: talk to "you", never "she/her"; "action", never "move"; no em dashes; no outcome promises; the AI is "an AI provider", never a brand name.

Run typecheck, the app tests (artifacts/issue11/tests) and scripts/security-dependencies.test.cjs. Reply with the files changed and what to test on iPhone. Save everything. Don't publish.

---
