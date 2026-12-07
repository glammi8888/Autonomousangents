# Removing "becoming her" (Nov 18)
Megan, Nov 18: "Also I did mention "becoming her" should not be a thing". Her rule since Oct 7, word for word: "I don't like "becoming her" .. it's been overused." The lexicon says: "Don't say "Becoming Her", say "Becoming Me Again"". The rule was already in `.claude/agents/growth-pinterest-seo.md` ("Never say: "become her"") and the Pinterest worker broke it. Sorry.

The Pinterest worker can't edit Metricool or Framer. The **Manager** applies the fixes below after Megan's go.

## 1. Scheduled favourites pins (Metricool): new copy, same image, same time
| When (PT) | Pin | Metricool ID | New title | New description |
|---|---|---|---|---|
| Fri Nov 27 · 14:43 | CT104 | 431817045 | Muse: a woman who is the source of inspiration (unchanged) | Muse n. a woman, or a force personified as a woman, who is the source of inspiration for a creative artist. See also: you. |
| Tue Dec 01 · 08:19 | CT90 | 431818964 | Dream girl: become your own dream girl in 2027 (unchanged, brand line) | Dream girl energy for 2027 starts with how you see yourself. A magazine style pin for your future you board. |
| Mon Dec 14 · 14:43 | CT138 | 431824608 | I am my own dream girl: dream girl affirmation | Dream girl affirmation: I am my own dream girl. A page for future you on your 2027 board. |
| Fri Dec 18 · 08:19 | CT204 | 431826384 | I am my own dream girl: a page for future you | I am my own dream girl. A future you page for your 2027 board. |
| Wed Dec 23 · 14:43 | CT186 | 431828535 | I can give myself the soft life: soft life affirmation | I can give myself the soft life. A soft life affirmation for your 2027 board. |

These 5 pins, plus CT179 (Dec 21), link to `/blog/becoming-her`. See point 2.

## 2. The live article `/blog/becoming-her` (Framer): needs Megan's call
The title, H1 and URL all say "Becoming Her". Options:
- **A (recommended):** retitle it in her lexicon, for example "Becoming Me Again: How to Feel Like Yourself Again (6 Small Moves)". Keep the URL for now so links and scheduled pins don't break, then move it to `/blog/becoming-me-again` with a 301 redirect when the Manager next edits Framer.
- **B:** unpublish it and point its 6 scheduled pins to `/blog/personal-rebrand`.

## 3. Pins already rejected
ArticlePinBH (becoming-her) was never sent to Framer or Metricool. It's marked rejected in `article-pins/INDEX.md`.

## Dec 7 check (Pinterest worker)
- **Blocked on Metricool:** this worker session has no Metricool connector tools (no getScheduledPosts / updateScheduledPost), so the live queue was NOT re-read or edited today. Nothing was changed in Metricool and nothing was set to draft.
- **Repo records (KIT-REPOINT-2026-12-01.md) say the phrase is already gone** from every scheduled pin: 448874673 (Dec 1 08:19, description), 448876737 (Dec 14 14:43, title + description), 448877343 (Dec 18 08:19, title + description), 448912687 (Dec 23 14:43, "soft life affirmation"). All former /blog/becoming-her pins (incl. CT179 Dec 21 20:07, 448878034) now link to /rebrand-kit. Not verified live today.
- **Rejected:** only ArticlePinBH (Megan Nov 18, "the pins are so bad"), never sent to Metricool, so nothing to draft.
- **Repo grep:** the phrase now appears only in this fix log, the Dec 1 old-text column, FAVOURITES-SCHEDULE.md (pre-fix plan), the rejected ArticlePinBH row and scraped keyword/viral research JSON. None of it is scheduled copy.
- **Next:** the OPS room (has the Metricool connector) runs getScheduledPosts (blogId 7995906, America/Los_Angeles, now to Dec 31) and greps title, text and alt text for "becom(e|ing) her"; expected 0.

## Still open for Megan: /blog/becoming-her
Recommend option A: retitle the article "Becoming Me Again" (her lexicon) and 301 it to /blog/becoming-me-again, because no scheduled pin links there anymore so nothing breaks. Option B: unpublish it and redirect to /blog/personal-rebrand.

## Live check, Dec 7 (OPS Manager, Metricool getScheduledPosts Dec 7–31)
- All scheduled and draft pins checked: "becoming her" / "become her" appears 0 times in any title, description or alt text. The Dec 1 fixes held.
- It appears only inside utm_content tracking tags (e.g. becoming-her-1214), which people never see. No action needed.
- Still open for Megan: the /blog/becoming-her article URL and title. Recommendation: retitle it "Becoming Me Again" and 301 redirect to /blog/becoming-me-again (no pins link there now).
