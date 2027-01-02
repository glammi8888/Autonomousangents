# 100 Things to Manifest in 2027: logic (SAMPLE stage, Jan 2, 2027)

Status: all 11 pages built Jan 2 (Megan: "Ok build the rest but please use data"). PDF: 100-Things-to-Manifest-2027.pdf. Not live; waiting on Megan's OK.

## Why this one
- Megan, Jan 2: "We need to find out what else people are searching for and what we can give them for free."
- /blog/things-to-manifest is the top Google entry page (64 clicks, 1,104 impressions, Dec 3–31) and has no matching freebie. Pinterest pin "lucky girl 2027" brought 3 sign-ups on Jan 2. Megan: "Google traffic doesn't work for some reason", so Pinterest is the main channel and Google is the bonus.
- The 100 items already exist in the live article, in approved voice (items.json is copied from it, word for word).

## What she gets (11 pages, US Letter)
1. Cover
2. How to use it: tick what you want, circle one per page, pick three in total, give each one small thing to do this week
3. Small things first (12)
4. Money (14)
5. Career and creativity (14)
6. Love and friendship (12)
7. Home (13)
8. Body and mind (17)
9. Travel and adventure (18)
10. My three: this month · this year · the big one, each with "I start with ____"
11. Last page: turn the list into your own magazine, Save my spot at issue11.app

## Where it goes
- Page issue11.app/manifestation-list (cloned from the Glow Up Kit page, same email form, source tags already on).
- Link it from the Things to Manifest article (top and inside "Your 2027 Manifestation List (Print It or Copy It)").
- Pins from the Pinterest agent: "lucky girl" angle + "2027 manifestation list".

## Rules followed
Same look as Vision Board Kit v5: plain paper, serif titles, one chrome piece per page, only Megan's photos and her ChatGPT chrome. Cover photo "write" is also on page 11 of the Vision Board Kit; swap if Megan wants a different one.

Rebuild: python3 build.py && node render.js && node pdf.js

## Data used (Megan, Jan 2: "please use data")
- Section order follows US monthly Google searches (Mangools, Jan 2): "how to manifest someone / love / a text / a specific person" about 4,000 together · "how to manifest money" about 1,700 with its variants · "how to manifest a job" 420 · the rest under 200 each. So: Small things (matches "what should i manifest today") → Love → Money → Work → Body and mind → Home → Travel. The article's own items are kept as they are; no "get your ex back" items were added.
- Page 2 is titled "Write it down": "how to manifest something by writing it down" 100/mo at difficulty 15 and "how to manifest on paper" 170/mo are the easiest terms in the set.
- Cover line uses the words people typed to find the article (Search Console, Nov 1 to Dec 31): "things to manifest for 2027" 142 impressions, "manifestation ideas for 2027" 63, "2027 manifestation list" 31.
- Channel facts: Glow Up Kit page about 131 US visitors → 5 sign-ups; Google sent about 170 clicks in December with no tagged sign-up; ChatGPT sent at least 4 tagged sign-ups. So the landing page must be written for AI answers too (plain title, "free", what is inside).
- Not measured: ChatGPT visitor count and Pinterest demand for this exact list (Apify tools were unavailable in this session).
- App call-to-action (Megan, Jan 2: "The kit should include a cta for the app"): last page + a pink strip on page 10 (My three) + "Make it your magazine at issue11.app" in every footer; all are links tagged utm_source=manifest-list. The app is not in the store yet, so the button says "Save my spot"; swap to the App Store badge after launch.
- Branding (Megan, Jan 2: "And our branding"): the ink wavy logo (brand/logo/issue11-wordmark-black.webp, brand guide p5 "ink on light paper, kit covers and documents") now sits in the footer of every inside page; chrome logo on the cover, light logo on the last page.
- Fonts and style (Megan, Jan 2: "Yes but fonts are not" [our branding] + "Take inspo from cover studio"): titles are now Inter Tight bold, close-set, ending in a period; small tracked caps labels split by " / "; the front and back are built like Cover Studio covers (big condensed caps, cover lines, barcode). The serif is gone.
- Call-to-action (Megan, Jan 2: "The cta is not compelling at all btw"): page 10 now has a dark block "Don't let this list end up in a drawer." with what the app does and "Get early access at issue11.app"; the back cover says "The next issue is about you" with her own three steps (Megan, Dec 18: "Set the goal, take action and get the reward"). No guarantees, no fake urgency.
- Last page (Megan, Jan 2, word for word: "No last page cta isnt compelling enough" + "We need to give them dream outcome and cta to get it"): now "Picture next December / You’re reading your own year" + the outcome in pictures (the trip, the keys, the savings, in a magazine with her on the cover) + one line on how ISSUE11 gets her there + "Get early access at issue11.app". RULE for every kit: last page = dream outcome first, then the one call-to-action to get it. Written as a picture, not a promise (brand voice: no guarantees).
- Last page, final (Megan, Jan 2: "Nooooooo what is issue11 USP ???" then her line, word for word: "Make your dreams a reality"): headline is her line; under it the USP in her Nov 21 words ("the vision board that makes you actually do things", magazine as the reward), the three steps, one button.

## LIVE Jan 2, 2027 (Megan: "Yes", then "Yessss much better" on the last page; "Keep it the same system as our current system with our other kits")
- Page: https://issue11.app/manifestation-list (Framer page vSMaCMCRJ, copied from /vision-board-kit: same form, same "ready" overlay with the PDF button, same FAQ block). Framer publish cda66195c.
- PDF asset: https://framerusercontent.com/assets/vMRBafeE4ttE2mhGSngHQymgIcI.pdf (11 pages, links tagged utm_source=manifest-list).
- Form "Manifestation List form" (xatYxDJWj): notifications to both addresses, subject "New ISSUE11 Manifestation List download". Site-wide source tags apply.
- Free Kits page: 4th card added (kit-card.jpg, built from card.html in the same style as the other three cards).
- Not done yet: link from /blog/things-to-manifest, pins, a real test submission of the form.
