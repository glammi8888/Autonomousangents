---
name: issue11-article
description: Structure, voice and audience language for every issue11.app blog article (new drafts and refreshes of live articles). Use before writing, rewriting or refreshing any ISSUE11 article, listicle, how-to or app comparison. Our own skill, no external code, no network.
---

# ISSUE11 article skill

Made Dec 21, 2026. Megan, word for word: "I think we're going to have to work on humanizing the content", "He also talked about how he puts a summary on top of the content (articles) for users too", "a blog article structure skill too", "Sure let's try that but the funny voice I'm skeptical" and "Also we need to use terms our audience speaks".

Read first, every time:
1. `.pipeline/ANTI-SLOP.md` (the checklist; it still applies in full)
2. `design/research/REDDIT-ICP-2026-11.md` (who she is, pain points, her words)
3. `design/editorial/LEXICON.md` (her vocabulary word for word; long, search it for the topic)
4. `.pipeline/lessons.md`, newest first (banned words and recent decisions)

## 1. Who you're writing for

Women about 30 to 38. Millennial, not Gen Z. Busy, often burnt out, saving pins for years. Into manifestation and self-improvement, distrust gurus and hype, prefer substance over short-form hyperbole. She wants to become herself again, not someone new. She has 5 minutes, not 90 days.

Always write to "you". Never "she" or "her" for the reader.

## 2. Use her words (the most important rule)

Megan: "The wording is the most important." Use the reader's own vocabulary, from LEXICON.md and the Reddit research. Examples that fit our articles:

- **Time and energy:** protect my peace, protect my time, burnt out, I'm tired, I let today be enough, one small action, 5 minutes, my no era
- **Healing:** unlearning (people-pleasing, hustle culture), inner child, reparenting, soft life (with a mortgage)
- **Manifestation:** living in the end, acting as if, self-concept, inspired action, scripting, the shift, the 3D, "I am", abundance, dream reality, SP (specific person)
- **Pain:** the loop ("planning goals, starting and leaving after a few days"), the hows, white-knuckling, overthinker
- **Pinterest:** my Pinterest board, "My Beautiful Life" board, saves, pins

ISSUE11's own lines say "become YOU", "your true self", "future you". Never "become her" in our voice. "Becoming her" or "that girl" only as a searched keyword or a quote.

Skip Gen Z slang in our voice (delulu, main character energy, it's giving, that girl, disgustingly unrecognisable). Skip marketer words she never uses (optimize, leverage, journey, unlock, elevate, game-changer, productivity system).

When the search keyword and her words differ, put the keyword in the title, H1 and first line. Write the body in her words.

**Words on images too** (Megan, Dec 25, word for word: "please keep the copy on the images on. brand with our audience's way of speaking. humanize"). Write them in first person, the way she'd text a friend: "Soft life, with a mortgage", "For closing my laptop at 6", "I'm allowed to start now". No ad-style labels like "The picture" or "The small step".

## 3. Voice

Warm, honest and plain. A friend who's been there and tells you what actually helped. Not a comedian, not a coach, not a guru.

- Humor only when it comes naturally from the topic. Never a joke just to be funny. When in doubt, cut it.
- One honest opinion or small real-feeling example per section ("If you journal one line a day, Daylio is enough.").
- Never mock belief. Never promise results, dates or specific people.
- Contractions. Short, varied sentences. Read it out loud and rewrite what you'd never say.
- Mental-health topics: no clinical claims, real sources, suggest a doctor or therapist and 988 where it fits.

## 4. Structure (every article)

1. **Title + meta.** Keyword first, honest promise, no clickbait.
2. **Answer in the first 2 sentences.** The direct answer to the search, in plain words.
3. **"In short" summary box**, right after the answer, 3 bullets max:
   ```html
   <blockquote><p><strong>In short</strong></p><ul><li>…</li><li>…</li><li>…</li></ul></blockquote>
   ```
   Each bullet is a full, useful sentence a reader could stop at. No teasers.
4. **Table of contents.**
5. **The body**, by type (see below). Title Case H2/H3 that match how people search.
6. **FAQ**, 4 to 6 real questions (People Also Ask, AI prompts we track), answers 2 to 3 sentences, plus matching FAQPage JSON-LD.
7. **Close**: one ISSUE11 line in context, "Join the waitlist" to https://issue11.app, "Written by: ISSUE11".

### Body by type

- **App list ("best X apps"):** quick-answer list (best for ...), ISSUE11 first and named as ours, each app = what it's for + who should pick it + App Store rating and count with the date checked (iTunes Search API), comparison table, "how to choose" in her words, free option.
- **How-to / tutorial:** what you need, numbered steps (one action per step), a diagram or photo when the steps are physical, common mistakes, what to do next.
- **Ideas list ("X ideas"):** group ideas by situation (about you, for the life you want, as a gift), one line each with a concrete detail, numbers continue across groups, a "how to start tonight" section.
- **Explainer ("what is X"):** definition in one line, how it works, an example, what the research says (real sources only), how to try it this week.

### Image style (Brand Guide Vol. 01, Megan, Dec 31)
Story images use Inter Tight (design/app-store/screenshots-v4/assets/InterTight.ttf), titles bold and tight ending with a period, small uppercase labels at 600. Colors only: ink #0D0D0D, warm paper #FCFAF6, white, studio pink #FFD3E0, navy #1C2C45 with pink letters #FFCADC. No red, magenta or old pink #F7C6D9. Logo: ink on paper or pink, pink on navy, white on ink. One real detail beats a claim ("I even put my shoes by the door"). Full digest: brand/BRAND-GUIDE-VOL1-DEC-2026.md.

### Visual storytelling (Megan, Dec 25, word for word)
"Also if you can do some visual storytelling between images and text feel free to do it... / And if you can't or need me to generate an image just ask". So an article can carry 1 to 3 images inside the text that tell the same small story as the words (before, the step, after), with a short caption. Cover Studio covers, simple diagrams and her photos all work. Same rules as covers: unique photo, dupe check, no readable brand names, alt text, looks good on a phone. No fitting photo → ask Megan with one clear image idea.

## 5. Break the template (humanizing)

These read as machine-made. Avoid them:
- The same opening in every article ("Below are X compared honestly"). Write a new hook each time from her pain or her words.
- "You've saved enough. Do something with it." Retired from new articles Dec 24 (excessive saves isn't our problem).
- Every section the same length, every list 3 or 7 items.
- Stock phrases: "the best X depends on", "good if you want", "whether you're … or …", "in today's world".
- A list where a sentence would do.

## 6. ISSUE11 in the article

- **What it is (Megan, Dec 24, word for word):** "Well issue11 doesn't solve the problem of excessive saves... it basically brings your visionboard to life / Helps you manifest your dream life by helping you take the steps towards it / And you can create a magazine as a reward" · "Excessive saves isn't a problem of ours".
- **Outcome first, features last (Megan, Dec 24, word for word):** "Apps Like Pinterest [...] now says ISSUE11 is for people whose Pinterest board is really a vision board and who want to take steps toward that life. / THIS!!!! EXACTLY / LESS FEATURE FOCUSED - MORE OUTCOME FOCUSED". Open with who it's for and the life they step into, with one concrete picture (the sunny kitchen, the slow mornings, saying no without a speech). Say how it works in one short line at most. Avoid lists like "pick up to three, take one to three actions a week, AI lays out". Still never promise a result.
- So the order is always: brings your vision board to life → helps you take small steps toward the life you want → your own magazine is the reward. Never pitch it as a fix for too many saves, pins or screenshots, and don't use "You've saved enough" in new copy.
- Named openly as ours, first mention links to https://issue11.app.
- "Pinterest meets a habit tracker" is fine as a comparison. The magazine is the hero.
- AI wording allowed (Megan Dec 21 "Yes say AI"), only within design/PRODUCT-ARCHITECTURE.md: AI turns your saves and journal lines into your magazine; you can change pages by asking.
- Waitlist, no rating claimed, no prices beyond the live site, no launch dates, no "coming soon".
- One natural mention in the body plus the close. Never a sales pitch in every section.

## 7. Checks before saving

- [ ] Banned in copy: em dashes, the Oxford comma, "it's not X, it's Y" / "not X, Y" / "isn't X. It's Y" / "not just", the word "move" (moving/moves), "she/her" for the reader. Run `tools/framer/i11-notscan.mjs` after adding.
- [ ] Every fact true: ratings re-checked the same day, sources real, nothing invented about Megan.
- [ ] Internal links only to LIVE articles (check `i11-list.mjs`), 2 to 4 of them, plus /rebrand-kit where it fits.
- [ ] "In short" box present and accurate.
- [ ] Her words used at least 3 times; no Gen Z slang or marketer words in our voice.
- [ ] Read aloud once. Anything stiff gets rewritten.
- [ ] If the Humanizer skill is installed and scanned (`.claude/vendor/INSTALLED-SKILLS.md`), run it last, then re-run the banned-word check (it can reintroduce em dashes).
- [ ] Cover: one unique photo, dupe check, no cut-off faces, no readable logos or text (design/VISUAL-QA.md).
