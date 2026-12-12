# Launch date removal, issue11.app (Dec 12, 2026)

Megan: "so any launch dates anywhere should be removed" and "so no "coming soon" "launch dec11" "launch dec14"".
Framer project 37tiwNB9SSyPzkNCFNlD, branch muted-ridge merged to main, published as version abe7ec217.

## Live grep (83 sitemap URLs + /press, /thank-you, /rebrand-kit/download)
Pattern: Dec 14 / December 14 / Dec. 14 / 12/14 / Dec 11 / coming soon / "launch(es|ing) on ..." / embargo, HTML comments stripped, meta + JSON-LD included.
- Before: 117 (116 launch-date mentions + 1 visible "Our blog is coming soon.") on 32 URLs.
- After: 0. Left on purpose: /privacy "December 11, 2026" (legal last-updated date) and 2 Framer layer names "Coming soon" on /blog (not visible text).

## Pages
| URL | Old | New |
|---|---|---|
| / (all breakpoints) | "...founding members keep it. On the App Store Dec 14." | "...founding members keep it." |
| / (all breakpoints) | "Get on the guest list before the Dec 14 launch and lock in $39.99..." | "Get on the guest list and lock in $39.99..." |
| / FAQ JSON-LD | "ISSUE11 is on the App Store for iPhone from December 14, 2026. Founding members..." | "ISSUE11 is an iPhone app. Founding members..." |
| /press | Embargo line "Embargoed until Monday, December 14, 2026, 9:00 AM ET" + date line "Monday, December 14, 2026" | Both hidden (not deleted) |
| /press | "LOS ANGELES, December 14, 2026 - ISSUE11, ... launches today on the App Store, introducing..." | "LOS ANGELES - ISSUE11, ... introduces..." |
| /press | Fact "Launch: Monday, December 14, 2026. On the App Store for iPhone." | "Platform: iPhone" |
| /press | "From December 14, the code ISSUE100 gives 3 months free..." | "The code ISSUE100 gives 3 months free..." |
| /press | "Printed Issue: $29.99 on issue11.app, free standard shipping in the US." | "$29.99, ordered in the ISSUE11 app. Free standard shipping in the US." |
| /press meta description | "ISSUE11 launches on iPhone Dec 14: a vision board app that..." | "ISSUE11 is a vision board app for iPhone that turns your saves and your words into a personalized magazine about the life you want. Press kit." |
| /terms | "Dates on the site, like the December 14 App Store launch, are our plan and can change." | "Dates on the site are our plan and can change." |
| /thank-you | "Our emails go out in waves before the Dec 14 launch." | "Our emails go out in waves." |
| /blog | "...toward the life you want. Our blog is coming soon." | "...toward the life you want." |

## Blog CMS (52 body lines + FAQ Schema field on 10 items)
Rule applied: ", launching on the App Store on December 14, 2026." -> "." and " It launches on the App Store on December 14, 2026." -> removed. Rest of each article unchanged.
Live: manifestation-journal-prompts, how-to-manifest, pinterest-vision-board, best-manifestation-apps (7), magazines-for-vision-board, new-year-vision-board, personal-magazine (7), new-year-intentions, end-of-year-reflection, sunday-reset, how-to-make-a-magazine-cover, best-vision-board-apps (3), magazine-layout-ideas (2), pinterest-mood-board, manifestation-methods, bucket-list-ideas, new-year-planning, travel-journal-ideas, winter-bucket-list, bullet-journal-ideas, how-to-start-a-journal, christmas-magazine, how-to-make-a-magazine, new-years-eve-rituals, new-year-new-me, how-to-start-over, journal-ideas, manifestation-journal, how-to-set-intentions.
Drafts (still drafts): best-affirmation-apps, wedding-newspaper, canva-vision-board, digital-vision-board, couples-vision-board.
Special lines:
- best-vision-board-apps table "Works on": "iPhone, from December 14, 2026" -> "iPhone".
- best-affirmation-apps (draft) table "Free?": "Launching December 14, 2026" -> "See issue11.app" (same as the other comparison table).
- best-manifestation-apps Android FAQ: "ISSUE11 (ours) launches on iPhone first, on the App Store on December 14, 2026." -> "ISSUE11 (ours) is on iPhone only."
- personal-magazine print lines: "From launch on December 14, 2026, you can order it as a printed magazine on issue11.app for $29.99..." -> "You can order it as a printed magazine in the app for $29.99..."; "...ordered on issue11.app for $29.99 with free standard shipping in the US from launch on December 14, 2026." -> "...ordered in the app for $29.99 with free standard shipping in the US."

## Not changed (needs Megan)
- /support still says "Order your printed issue on issue11.app. Prints are sold on our website, not in the app." This contradicts /terms and /press ("from the ISSUE11 app"), and /order is a 404.
- /press downloads (press release PDF, fact sheet PDF) are files; they may still carry the Dec 14 date and embargo. Not editable here.
- /press headline "ISSUE11 launches on iPhone: ..." and the "App Store: Search ISSUE11 on the App Store" fact have no date but read as live.

## Follow-up (same day): /support + press PDFs
- /support (Framer version 3ba11ce12, re-curled live): "Finished all 40 pages? Order your printed issue on issue11.app. Prints are sold on our website, not in the app." -> "Finished all 40 pages? Order your printed issue ($29.99) in the ISSUE11 app."
- /press links 4 PDFs (2 press releases, 2 fact sheets; all 4 are linked live). I checked them only and did not replace any. None say "coming soon". All 4 carry an old launch date, Friday December 11, 2026:
  - Press releases (swN9p4c3zf3kGeeVbu8mM5Pm0Jg.pdf, bWXeh4NAfuXfue1A4eTS3kRFGaM.pdf): "EMBARGOED UNTIL FRIDAY, DECEMBER 11, 2026, 9:00 AM ET", "LOS ANGELES, December 11, 2026 - ... launches today on the App Store", "Launch offer: from December 11, the code ISSUE100...".
  - Fact sheets (2EOXyI2QXVtPtadqZxw8avypukg.pdf, 2tjWB9CfU1AicT0tmAhhtrgQTLw.pdf): "LAUNCH: Friday, December 11, 2026. Available on the App Store for iPhone.", "From December 11, the code ISSUE100...", "LAUNCH: Fri, Dec 11, 2026".
  - These need new PDF files (or the download cards hidden) before any press use. Megan decides.
- /press (Framer version 62df075b4, Megan: correct everything already out there): the "Press release" and "Fact sheet" download tiles are now hidden on desktop, tablet and phone. The tiles and the 4 PDF files are kept, so they can come back once dateless PDFs exist. Downloads intro changed from "App icon, logo, app screens, the full press release and the fact sheet. Free to use in coverage of the ISSUE11 launch." to "App icon, logo and app screens. Free to use in coverage of ISSUE11." Re-curl of live /press: 0 links to the 4 PDFs and 0 ".pdf" links in total.
