# The magazine maker · how the Editor makes pages · LOGIC DRAFT for Megan (Dec 2, 2026)
Megan, Dec 2, word for word: "I also want to work on the AI/editor (not the design but functionality) on how it makes magazines" · "and train it to do beautiful and unique layouts" · "the editor isn't doing much right now" · "I think we need to really focus on the main feature which is the magazine making process".
Status: LOGIC ONLY (CLAUDE.md rule 12). Megan OKs this → layouts get designed → ONE Replit update. Nothing sent to Replit.
Builds on (reuse, don't rewrite): design/magazine-ai-spec.md (APPROVED Oct 9: "AI fills, it never designs"), design/magazine/TEMPLATE-LOGIC.md (Nov 22 draft), design/magazine/EDITOR-TRAINING-KIT.md, design/magazine/MISE-EN-PAGE.md, design/V1-LOGIC-SPEC.md (page maker, "Editor decides").
Not checked yet: what the current build's Editor does exactly (Replit read-only check timed out Dec 2). Megan: "the editor isn't doing much right now".

## 1. The problem in one line
Today you add content and get a plain page. The magazine is the hero, so the page you get back has to look art directed, and different every time.

## 2. The answer: approved layouts × "art direction choices" = unique pages that are always on brand
The Editor still never invents a layout (that's what keeps it beautiful). Uniqueness comes from choices inside each layout:
| Choice | Options (examples) |
|---|---|
| Layout | 12 at launch, from your spreads (opener, full-bleed photo, photo + column, 2-4 photo grid, giant word, pull quote, contents, proof, breather, journal page, cover ×2) |
| Photo treatment | full bleed · framed with white border · cut-out size (S/M/L) · focal point (never crop a face) |
| Mirror | layout flipped left/right |
| Colour | page colour picked from your photo, matched to the theme list (pink, red, yellow, black, paper...) |
| Type | giant word · normal headline · small caps · italic pull quote |
| Extras | page number, issue line, sticker, pattern (only from approved sets) |
12 layouts × these choices = hundreds of combinations, so no two Issues look the same.

## 3. What she sees and does (per step)
1. **Adds something** (action done, journal entry, save, upload) → "Add to my issue".
2. **The Editor lays it out** (1–2 seconds, a "Laying out page…" moment) → she sees the finished page, like turning to a new page in a magazine.
3. **She can:** Keep · "Try another layout" (next best, different look) · swap a photo · edit her words · change colour. Her words are never rewritten.
4. **Every 2 pages become a spread** (left + right page designed to work together), the way a real magazine reads.
5. **The cover** updates as the issue grows: her chosen or uploaded photo, issue number, cover lines taken from her own words.
6. **At 40 pages:** the full issue, Download PDF, Order print. PDF and print use the exact same layouts.

## 4. How the Editor decides (underneath)
1. **Reads the content:** how many photos, where the face is (iPhone face detection, on the phone), main colours of the photo, how many words, the topic, what kind of content (action / journal / save).
2. **Shortlists layouts that fit:** photo count and text length fit the slots, no text over a face, topic matches the photo.
3. **Keeps the rhythm of the issue:** never the same layout twice in a row, a breather (big photo, few words) every 3–4 pages, an opener when a new topic starts, a pull quote when she writes something strong.
4. **Picks the art direction:** colour from the photo, mirror for variety, type style for the mood.
5. **AI (optional, with consent):** picks a headline/pull quote from her own words and the best layout among the shortlist. Without AI, the rules above still make a good page (AI off = still beautiful).
6. **Checks before showing:** approved layout, text fits, words are hers, colours from theme, no text on faces. Fail → next layout.
Most of this runs on the phone with no AI, so it's fast, free and private. AI only writes or picks, never draws.

## 5. Training it to be beautiful (your part, small)
1. **Your spreads become the layouts.** The 7 spreads you sent Dec 2 + the 48 boards in design/magazine/inspo/ → The Editor agent remakes 12 in ISSUE11 style (inspiration, not copying: our type, colours, sample photos).
2. **You grade 3 sample issues** (money/career, glow up, love/self, 10 pages each): ✅ keep · ✏️ fix (one line) · ❌ never. Every ✏️/❌ becomes a rule. Done at 8/10 ✅.
3. Later: you can send any spread you love, it becomes a new layout in the next app update.

## 6. Launch vs later (OPS recommendation)
- **Launch (in the ONE Replit update):** 12 layouts + the art direction choices + the rules in section 4 + "Try another layout" + spreads + cover. AI only for headline from her words (already behind consent).
- **v1.1 (January):** more layouts, AI picking among the shortlist, stickers/patterns, "Remake my whole issue".
- Time: adds about 5–8 hours (your grading ~1–2 h, the rest agents + Replit). Submit by Sun Dec 6 at the latest still makes Dec 11.

## 7. Answers (Megan, Dec 2): 1 = yes, in the launch build · 2 = she has more layout options, send all, pick 12 · 3 = "fills for sure" (AI fills her layouts, never designs)

## Original questions
1. Put the new magazine maker in the launch build (recommended, it's the main feature) or keep it for v1.1?
2. Use your Dec 2 spreads + the inspo boards as the first 12 layouts? (recommended yes)
3. OK with "AI fills, never designs" + art direction choices as how we get "beautiful and unique"? (recommended yes: it's what keeps every page on brand)

## 8. ✅ APPROVED Dec 2 ("ok sounds good") · Page ideas from her journal (Megan, Dec 2, word for word: "I want to add content ideas too somwhere, or generate content ideas based off the content that is already written in the journal" + "and i want AI to do that")
LOGIC DRAFT. AI writes the ideas (behind the existing AI consent; AI off = no ideas, nothing breaks).
- **What she sees:** "Page ideas from the Editor": 3 cards. Each card = a page idea taken from what she already wrote, with the words it comes from. Examples: "You've written about Paris 3 times: make a Paris opener with your saves" · "Your line 'I'm not waiting anymore' could be this issue's pull quote" · "You wrote about your new routine last week: show it as a before/after page".
- **Where:** (1) Issue tab, under "New page" · (2) in Journal, under an entry: "Make this a page" · (3) tapping the 11 when the issue is short of pages.
- **What she can do:** tap an idea → the page maker opens with her words and a fitting photo already in → keep, try another layout, or edit. "More ideas" (3 new ones) · dismiss an idea.
- **Underneath:** the AI only reads entries she allowed ("Read my journal" switch, already in the app). It returns ideas that quote HER words (never invents facts, people, numbers or feelings), no outcome promises, no "becoming her", no health claims, a question instead of a guess when unsure ("Which photo goes with the trip?"). New ideas when she has written something new (not on a timer, so it stays cheap). Crisis words → no ideas, the existing safety panel.
- **Launch scope (OPS recommendation):** ideas in the Issue tab + "Make this a page" in Journal. The 11-tap trigger can wait for v1.1.
- **Ideas match the kind of Issue** (Megan, Dec 2, word for word: "Or if it's a birthday gift it could be "funny texts exchanges" or "her best outfits" or "Fun night in Bangkok" or whatever lol"): for a gift Issue (birthday, friend, anniversary), the ideas come from what she wrote about that person and the trip/moment, e.g. "Funny text exchanges", "Her best outfits", "Fun night in Bangkok". For her own Issue, ideas come from her journal and actions as above.
- **The journal is where she writes the Issue's content, for every kind of Issue** (Megan, Dec 2, word for word: "well I think the journal is for writing the content of the issue"). For a gift Issue she writes about the person and their moments in the journal (the prompts fit the Issue: "What always makes her laugh?", "Your best trip together?"), and the Editor's ideas come from those entries + photo captions she adds. No separate questions.
- **Privacy:** at launch the AI reads her words only, not her photos (screenshots of texts can contain other people's messages and stay on the phone). She drops the screenshots into the page the idea opens. Reading photos with AI = later, with its own consent.
- **How the app knows which Issue she's making** (Megan, Dec 2: "we need to find a way for the app to understand which issue we are doing, AI i guess ?"). OPS recommendation: she tells it with one tap, and the AI uses that answer. AI guessing from her writing is a fallback only.
  - **Starting an Issue** (onboarding branch screen M5 already asks "What's your magazine about?" incl. "A gift for someone"; the same question on "New Issue" later): For me · For someone → occasion (Birthday · Anniversary · Best friend · Trip · Other) + their first name.
  - Saved on the Issue: type, occasion, name. Each Issue has its own journal entries (the journal shows the Issue you're in), so ideas never mix two Issues.
  - The AI reads that label + the entries: tone, prompts and ideas fit it ("Her best outfits" for a birthday Issue, "Your Paris opener" for her own).
  - If she skipped the question, the AI suggests one from her first entries ("Looks like a birthday Issue for Sara, right?") and she confirms with one tap. It never decides on its own.
  - To design: the "Who's this Issue for?" step on New Issue + the Issue name at the top of the journal.
