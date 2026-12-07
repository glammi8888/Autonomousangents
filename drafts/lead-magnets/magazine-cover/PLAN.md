# Ranking for "magazine cover": the cover maker + 3 pages (Nov 29, 2026)

Megan, Nov 29: "I wonder if we could make lead magnets for manifestation magazines or personal magazines" / "Or offer free magazine templates and then send them to issue11 app" / "Ok we need to rank for those".
Copy rules: short, human, no eyebrows, no Oxford comma, no em dashes, no AI tells (Megan, Nov 29).

## What people search
**Google US (Mangools, Nov 29):**
| Keyword | Searches a month | Difficulty |
|---|---|---|
| magazine cover | 29,200 | 27 |
| magazine layout | 3,600 | 36 |
| magazine template | 1,800 | 52 |
| magazine collage | 1,600 | 20 |
| magazine cover template | 1,500 | 53 |
| vision board magazine | 1,400 | 21 |
| magazine template free | 650 | 51 |
| make your own magazine | 490 | 59 |
| magazine cover maker | 340 | 46 |
| custom magazine cover | 310 | |
| fake magazine cover | 250 | |
| personal magazine | 220 | |

**Google's page 1 for "magazine cover":** cover galleries (coverjunkie, dossiermag), free template sites (Canva, Adobe Express), personalized cover shops (yourcover, Nations Photo Lab) and an AI overview. Several of the top 10 have very few referring domains (dossiermag has 1, yourcover 31, coverjunkie 82). So a real tool plus a gallery of our own covers can compete.

**Pinterest search bar suggests:** magazine cover ideas · aesthetic · birthday · y2k / 2000s / vintage · template editable · personal magazine cover ideas · personal magazine template · **vision board magazine cutouts printable** · vision board magazine words / letters · magazine collage ideas · magazine layout aesthetic.

## The plan: 4 pages, one funnel
| # | Page | Main keyword | What it is |
|---|---|---|---|
| 1 | issue11.app/magazine-cover-maker | magazine cover template · magazine cover maker · personal magazine cover · custom magazine cover | The free tool (logic below). Email to download. |
| 2 | issue11.app/vision-board-magazine-cutouts | vision board magazine · vision board magazine cutouts printable | A free printable PDF of magazine-style words, letters and headlines to cut out. Email-gated. Fits inside the Vision Board Kit too. |
| 3 | blog: magazine cover ideas | magazine cover ideas · y2k magazine cover · birthday magazine cover | A gallery of covers we made in the tool, by look (y2k, 2000s, minimal, birthday). Every image links to the maker. |
| 4 | blog: magazine collage ideas | magazine collage · magazine collage ideas | How to make one for your vision board. Links to the cutouts. |

Each page gets real content above the form (what's inside, examples, how-to, FAQ + FAQPage schema), same as the kit (Megan, Nov 14).
Pins: the cover maker's own covers become pins ("magazine cover template, free" · "put yourself on a magazine cover" · "2027 magazine cover ideas").

**Trust flag:** never use real magazine names or logos (Vogue, Forbes and so on) in the tool, the templates or the titles, even though people search them. Every cover says ISSUE11. That keeps us safe on trademarks.

## The cover maker: logic (for Megan's OK before any screens)
| Step | What she sees | What she can do | Where it goes |
|---|---|---|---|
| 1 · Photo | "put yourself on the cover." | upload her own photo or pick one of ours | next |
| 2 · Cover lines | 3 blank lines with example chips ("the year i saved $10k" · "soft life era" · "booked the trip") | write up to 3 cover lines in her words | next |
| 3 · Look | 4 looks: y2k · minimal · editorial · birthday issue | pick one, plus a color | live preview |
| 4 · Download | her cover with the ISSUE11 masthead | email (one field) + newsletter tick (optional) → download as phone wallpaper or print (US Letter) | thank-you |
| 5 · Thank you | "this is the cover. make the whole issue in the app." | App Store button (once live) or waitlist before launch | ISSUE11 app |

**Underneath:** it all runs in her browser. Her photo and words are never uploaded; only her email is sent (same Framer form as the kit, with a hidden "source" field). No AI and no cost. The ISSUE11 logo is on every cover (Megan, Nov 14). Built as a Framer code component, like the wallpaper maker.

## Order (easiest first)
1. Megan OKs this logic.
2. The cutouts PDF (page 2): copy and layout, the fastest to ship.
3. Cover maker screens, then the build.
4. The two blog posts, using covers made in the tool.

## ✅ Logic approved by Megan, Nov 29, 2026
Megan: "yes change it that is fine". Example chip "she booked the trip" → "booked the trip". Builder: changed same day, see below. Order: cover maker first (rank before Dec 14 launch), cutouts PDF after launch. Next: screens for Megan's look, then the Framer code component build, publish, Visual QA.

## 🔁 Builder changed (Megan, Nov 29, word for word)
"it needs to be in a separate conversation. I will have the pinterest agent do it". The Pinterest agent owns the cover maker (design + build) in its own conversation. Megan's feedback on the Manager's first draft: "what is this SLOP", "it needs to look like OUR BRAND", "the onboarding isn't designed yet" → do NOT use the onboarding V3 design or generic fonts; design from the live app screens / issue11.app / design/magazine/MISE-EN-PAGE.md, show her the cover looks before building, run design/VISUAL-QA.md. The Manager's draft (claude.ai/artifact/PYNrm3raWotzuwULNZzbSz, private) is rejected; don't reuse it.
Megan also wants many lead magnets ("i realize we got an email from a lead magnet so i want to create a bunch so we get a bunch of leads from them"); first lead came in Nov 29.

## Prototype v1 (Nov 29)
Megan: "keep it mind i want it to look like the landing page too, and the design of the app ui/ux wise. it needs to match and be coherent".
Working prototype: https://claude.ai/artifact/RLGtNXnhG9Vovd5jC3BVK1. Source (images left out): `prototype/cover-maker.template.html`. To rebuild it, the logo and sample photos e25/e37/e34 are embedded as data URIs.
Matches issue11.app: Inter Tight, near-black #0C0E0D on #F4F4F2, white header with the black "Get on the guest list" button, black footer, short sentence-case headlines ending in a period, pink #E0217F accent. Matches the app: white step cards with radius 16, thumbnails with the chosen one outlined (like the app's Layout picker), black full-width button.
The 4 looks render on canvas in the browser. The phone wallpaper keeps the top 20% calm for the clock. The logo is always at the top, never bottom-right, never over the face on the default photos. The email is not sent in the prototype; in Framer it goes through the kit's form with a hidden "source" field.

## Prototype v2 (Nov 29): indie art-book looks
Megan: "the magazine layouts need to be worked on, maybe more like an Indie magazine look" + 9 reference spreads ("this is what i'm talking about when i say indie vibes"): white space, framed photos, tiny text columns, small pink color tabs, side barcodes, one giant colored word overlapped by the photo, pink edge bands, split photos.
Also asked for: framing ("the ability to frame their picture perfectly on the cover"), a smaller logo, custom text ("the ability to write custom text too for titles and subtitles") and more stickers ("more sticker options (2027 issue)").
v2 has 5 looks: Big word · Gallery · Pink band · Split · Birthday. Drag the photo on the cover plus a zoom slider. The logo is about 30% smaller. Fields: title, 3 subtitles, issue name, big word (her word of the year). 10 stickers you can toggle (2027 issue, free, new era, limited edition, the soft life issue, main character, she did that, heart, N°01 tab, yellow barcode label); they sit at the edges, never in the center, and start off.

## Prototype v3 (Nov 29): classic magazine covers
Megan sent a board of real covers (fashion, birthday, i-D, Dazed-style) and wrote: "i guess we need to make the covers look more like this".
v3 looks: Classic (tall serif masthead, italic serif cover lines down the left) · Loud (heavy condensed masthead and title) · Bold serif (heavy serif masthead, uppercase serif title, a column of tiny text) · Side (masthead running down the left edge, script-like italic serif title bottom-right) · Birthday (red, BIRTHDAY serif masthead, script title, side list).
The masthead is her own word ("Masthead" field, her word of the year), because the wavy ISSUE11 logo is stacked and can't span a cover. The ISSUE11 logo stays small on every cover, never bottom-right. No real magazine names or logos.
Fonts: Bodoni Moda, Anton and Pinyon Script (Google Fonts, OFL) inside the covers only; the page itself stays Inter Tight. This is an exception to "Inter Tight only" and needs Megan's OK.
Upgrade for the Framer build: in-browser person cutout (a free segmentation model) so her head can sit in front of the masthead like real covers. It's not possible in the artifact preview.
v2 (indie art-book looks) is kept in prototype/cover-maker.v2-indie.template.html.
