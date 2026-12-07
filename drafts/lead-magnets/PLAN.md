# Pinterest lead magnets plan (Megan, Nov 14 2026: "I think we should build them all")

Source: Apify Pinterest search suggestions (drafts/pinterest/2026-11-13-pinterest-keywords.md). These are suggested searches, not search volumes.
Everything is designed in Claude Design. Fonts: Inter Tight only. Colours: flat Electric Soft. No ombré, no collage.

| # | Freebie | Pinterest searches it matches | Status |
|---|---|---|---|
| 1 | 2027 Manifestation Wallpaper Pack (8 phone + 2 laptop) | manifestation wallpaper, manifestation phone wallpaper, manifestation wallpaper laptop, future self wallpaper, dream life wallpaper, vision board wallpaper, 2027 vision board wallpaper | v1 in Claude Design: https://claude.ai/artifact/MZr3GzSS5YdENf5x4D3DrT |
| 2 | 2027 Vision Board Kit (printable template + picture pack) | 2027 vision board template, ideas, pictures, aesthetic | Draft v1 Nov 29 (Pinterest agent): 10 pages in Rebrand Kit v3 look, drafts/lead-magnets/vision-board-kit/ (LOGIC.md, PDF, NOTES.md); canvas Tp9NTYBDAJ2foZP3z7eCFr section 4. Needs 6 photos from Megan (page 7) + her OK. Pin from early Dec (peak Dec–Jan). |
| 3 | 2027 Personal Rebrand Kit | personal rebrand checklist, template, prompts | v3 LIVE Nov 29 (new design by Pinterest agent + The Editor, human copy, Megan's photos). Framer asset z72KGRhK0d8aTJZIT9BJI19M.pdf, publish a9f96d4d4, verified byte-identical. Source: drafts/issue11-gift/rebrand-kit/v3/full/. This is now the style template for every new lead magnet. |
| 4 | 2027 Journaling Prompts + Letter from Future You | journaling prompts, manifestation journal, future self letter, future self journal, future self questions | Review draft Nov 29 (10 pages, 30 honest prompts + guided letter): drafts/lead-magnets/journaling-prompts/ + lead magnets canvas row JP01–JP10. Waiting on Megan's OK and journaling photos. |

Delivery: same as the Rebrand Kit. Each freebie gets a Framer opt-in page (/wallpapers, /vision-board-kit, /journal-prompts) cloned from /rebrand-kit, with an email form and an optional newsletter tick box.
Wallpaper export: phone artboards are 390×844, so export at 3x to get 1170×2532. Keep the top ~300px calm for the lock-screen clock.

Format: all print pages and PDFs are US Letter (816×1056 px per page). Megan, Nov 14: "Ok so everything gotta be US letter then".

## Free wallpaper maker (Megan, Nov 14: "What if we created a manifestation wallpaper pack generator? For free? They can write their own goals and we lay it out for them instead")
Logic (OK'd by Megan): 1) write 3–7 goals in her words (example chips) → 2) pick a look (full photo, framed, scattered words, list) + an app colour → 3) upload her own photos OR pick from our library (Megan: "They can upload their own images too or pick from our library") → 4) preview phone + laptop, email (newsletter tick optional) → download → thank-you page with the waitlist CTA.
Underneath: everything runs in the browser, and her goals and photos are never uploaded. Only her email is collected (same Framer form as the Rebrand Kit). No AI, no cost. The ISSUE11 logo is on every wallpaper (Megan: "And issue11 logo appears of course on each").
Build: a Framer code component on issue11.app/wallpapers (like RebrandPrompts.tsx). The 8 static wallpapers become the examples and Pinterest pins.
Screens: lead magnets canvas, row 3 (GenWrite → GenDone).

## Nov 29: next lead magnets (Megan: "since it worked I think we are going to create a bunch more lead magnets to get more people to sign in" + her magazine keywords: "We need to rank for those search terms too")
Ranked by demand and timing (Pinterest trends Nov 29 + Mangools US):
1. 2027 Vision Board Kit (printable template + picture pack). Pinterest "2027 vision board" at its yearly peak now, gone by mid-January. Build first.
2. Free Magazine Cover Template ("make a magazine cover of yourself"). magazine cover 29,100/mo KD 28; SERP = Canva #2 and Adobe #4 templates, a how-to #7, personalized covers #8, so a free template + how-to article fits it. Also feeds magazine template 1,700 and magazine layout 3,500. The most on-brand freebie we could make.
3. Manifestation Wallpaper Pack (v1 exists). Wallpapers steady all year.
4. Morning affirmations + self care printable for the early-January peak.
Each gets: a Framer opt-in page cloned from /rebrand-kit, a matching blog article for the Google keyword, and pins from the Pinterest agent. Logic first (CLAUDE.md rule 12): Megan OKs this list before anything is designed.

## Nov 29 decisions (Megan, word for word)
1. Vision Board Kit: "yes you can start working on it with pinterest subagent". Started Nov 29 (Pinterest agent, logic + full draft in drafts/lead-magnets/vision-board-kit/).
2. Magazine Cover Template: "Pinterest is working on it" (another session owns it; don't duplicate).
3. Wallpaper Pack: Megan "Are you sure about that one?". Recommendation: drop as an email-gated freebie (people expect wallpapers free on Pinterest; 680 Google searches/mo); use wallpapers as free pins that point to the kits, or a bonus inside a kit.
4. Morning affirmations printable: Megan "are you sure about that one?". Recommendation: replace with the 2027 Journaling Prompts + Letter from Future You (journaling prompts 38,600/mo, matches ISSUE11 as a manifestation journal).

## Nov 29 · CTA + links (Megan)
- Megan, word for word: "Want to document your entire life transformation? You can create your own magazine on issue11.app". Used on the Journal Prompts back page.
- Every kit's CTA button is now a clickable link to https://issue11.app in the PDF (they weren't before, including the live Rebrand Kit). The live Rebrand Kit PDF still needs a re-upload to get the link (waiting on Megan's OK).
- TODO after the App Store listing is live (Dec 14+): Megan, word for word: "I think eventually we should add an app store button to click on whenever the app is launched". Add an official "Download on the App Store" badge linking to the real listing on every kit's back page, re-export and re-upload. Use Apple's badge as provided (marketing guidelines), only once the listing URL exists.
