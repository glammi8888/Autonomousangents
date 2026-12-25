# SEO push, Dec 23-25 2026 (GROWTH, SEO Specialist)

Approved by Megan Dec 23 ("1. Let's do that / 2. Ok let's do that too / Yes").

## Job 1: /blog/magazines-for-vision-board toward the top 3: DONE, LIVE
Data (Search Console via Mangools, Nov 25-Dec 22, page filter): main query "vision board magazines" (US vol 3,700, pos 11.5); strongest positions are the "free / where to get" queries (pos 5-7: "where can i get free magazines for vision board" 23 impr, pos 7.2; "vision board magazines free" pos 6.9). Top 10 (KWFinder, 1 call) is commercial: Amazon + Target + Etsy cut-out books and bulk magazine lots, Pinterest "8 ways to find magazines", 2 Reddit threads, 1 small blog.

Changes (before -> after):
- SEO title: "Free Vision Board Magazines: Where to Get Them in 2027" -> "Vision Board Magazines: Best, Free + Where to Buy (2027)". New SEO description (158 chars) naming best by goal, free sources, cut-out books, free kit.
- H1/Title: "...Cut-Out Books" -> "...Cut-Out Books (2027)".
- First 2 sentences now open with "The best vision board magazines are..." and name free sources + cut-out books + free kit.
- Free kit CTA moved to the first screen (right after the "In short" box): free 2027 Vision Board Kit + 2027 Life Glow Up Kit, UTM utm_source=blog&utm_campaign=magazines_vb_top.
- New section "Where to Buy Vision Board Magazines" (in store, online incl. Etsy bulk lots, the one-new-issue tip) = the commercial gap vs the top results. Added thrift stores / used bookstores to the free list. TOC updated.
- Removed the mid-article repeated tagline blockquote (skill rule: tagline once).
- FAQ: new "Where can I find vision board magazines in store?"; fixed a stray "ISSUE11." at the end of one answer; kit-alternative answer now names the free Vision Board Kit. FAQ schema updated to match.
- Internal links TO the page (5, before the FAQ): canva-vision-board, digital-vision-board, best-vision-board-apps, magazine-maker, couples-vision-board. Plus a Cover Studio line on this page (see Job 2).
Live checks (curl, Dec 25): all new strings present; FAQPage JSON-LD parses, 11 questions; every linking post shows the magazines-for-vision-board link. Visual QA: Framer screenshots at 390px and 1280px, CTA sits under the In short box, nothing cut off, no layout breaks. Note: another session also edited this post in parallel (new "How to Get Free Magazines This Week" + "Ask your neighbors first" image); both edits coexist.

## Job 2: own "vision board magazine", "magazine cover of yourself", "personal magazine": DONE, LIVE (no new drafts needed)
KWFinder related (US): "vision board magazine" 1,400/mo KD 21 (all variants are the same intent as Job 1's page); "magazine cover of yourself" no measured volume (closest "magazine cover editor" 60); "personal magazine" 240/mo KD 56 (rest is Kiplinger noise). Every seed already has a live page, so I tuned instead of drafting:
- "vision board magazine": covered by the Job 1 page (H1 "Vision Board Magazines", FAQ "What is a vision board magazine?").
- "magazine cover of yourself": /cover-studio (Megan's live Free Magazine Cover Maker) owns it, per the Manager. how-to-make-a-magazine-cover: SEO title "How to Make Your Own Magazine Cover in 6 Steps (Free Tools) | ISSUE11" -> "How to Make a Magazine Cover of Yourself (6 Steps, Free Tools)"; first sentence now "To make a magazine cover of yourself (or anyone you love)..."; new top CTA: Cover Studio link + app waitlist + free Vision Board Kit. H1 unchanged (already "(of Yourself)").
- "personal magazine": SEO title -> "Personal Magazine: How to Make + Print Your Own in 2027"; new CTA after the intro: free Vision Board Kit + ISSUE11 waitlist.
- Links TO /cover-studio (4): how-to-make-a-magazine-cover, magazine-maker, magazines-for-vision-board, magazine-collage. /cover-studio itself not touched.

## Job 3: sign-up source tracking: BUILT + previewed, NOT LIVE (blocked at merge)
Framer has a native setting (Site Settings > Forms: "UTM tracking", enableFormsUTMTracking): it saves utm_source/medium/campaign/term/content + gclid from the landing URL in a first-party cookie (framerFormsUTMTags, session) and adds them to every form submission and notification email. No new third-party script; consent checkbox and privacy wording untouched.
Done on Framer branch "form-source-tracking" (https://framer.com/projects/ISSUE11--37tiwNB9SSyPzkNCFNlD-4qX6B?branch=dzgcopnnq):
- UTM tracking ON for all 5 forms (home waitlist, blog article form, /rebrand-kit, /journal-prompts, /vision-board-kit).
- /rebrand-kit notification renamed: "ISSUE11 Rebrand Kit" / "New ISSUE11 Rebrand Kit download" / "2027 Personal Rebrand Kit" -> "ISSUE11 Glow Up Kit" / "New ISSUE11 Glow Up Kit download" / "2027 Life Glow Up Kit".
- Branch preview published: https://flowing-melon-563707--form-source-tracking-dzgcopnnq.framer.app; its HTML contains Framer's UTM capture script, the live site does not (checked). No test sign-up sent.
Blocker: merging the branch into main was interrupted twice (outcome not recorded; main still shows UTM off), so I stopped (max 2 attempts). To finish: open the branch link above, Merge, then Publish (2 clicks), or tell the Manager to retry the merge.
Limits to know: it records UTM tags, not the referrer. Google organic, Instagram bio and direct visits with no UTM arrive with no source. Blog links to kits now carry utm_source=blog, Pinterest pins are already tagged (UTM-MAP.md). Easy fix for Instagram/TikTok: add ?utm_source=instagram (or tiktok) to the bio links. Privacy note for Megan: this adds one first-party session cookie; worth a line on the Privacy page next time it is edited (I did not change it).

## Not done and why
- No new draft pages: every Job 2 seed already had a live page (cannibalization risk).
- Job 3 not live: merge blocked (above).
- Referrer capture (no-UTM traffic) needs custom code; out of scope ("Framer's own features only").
