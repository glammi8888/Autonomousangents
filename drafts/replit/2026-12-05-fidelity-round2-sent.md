# ONE Replit update · Fidelity round 2 (SENT)

Megan, Dec 5, word for word: "We need to replicate my designs 1:1 HOWEVER we are removing audio sessions from home screen as well as explore screen", "Keep dev agent working and looping", "Without wasting too many replit credits please", "no it can do more than 3 messages if it can bring the project forward".
Sender: Dev Lead, round 2. Why: round 1 check (`drafts/replit/2026-12-05-fidelity-round1-check.md`) = 19 done, 5 partly, 0 missing; Replit confirmed idle via ask_question before sending.
Scope: round 1 leftovers + round 2 screens from `drafts/replit/2026-12-05-round2-fidelity.md`. Approved scope only: no copy, price, paywall wording, auth, membership, data or privacy wording changes.

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 fidelity round 2. ONE update. Round 1 landed well (scrim, stage PNG, glass pills, Reward pill, preload, audio off Home and Explore, LimitedPreview, server privacy fixes all confirmed in code). Same rule as round 1: every screen 1:1 with Megan's design references (layout, fonts, sizes, colours, spacing, imagery, components). Keep all copy word for word, logic, paywall rules and prices from the store. No audio sessions on Home or Explore, no Audio tab or player. No new features. Don't touch app/maker.tsx layouts. Don't change membership, purchase or entitlement logic for any reason, including to take screenshots.

PART 1. ROUND 1 LEFTOVERS
1. Vertical rhythm on tall iPhones (components/launch/shells.tsx BleedScreen and its stage screens: Reward, Payoff, CoverScreen, Day1, Editor A36, Loading, Started, CoverLine). Today they use fixed paddingTop offsets tuned at 844pt, so on a 430x932 iPhone the dead gap above the CTA comes back. Center the content group between the back button and the CTA with equal flexible spacers, capped so the gap above the CTA is never more than the HTML gap. Keep the 390x844 result you measured (A36 heading 352, CTA 676; A39 cover 210). Screenshot A03, A36, A39 at 390x844 AND 430x932.
2. Finish the A9 walk: compare every onboarding screen you did not capture (A04 to A11, A13 to A35, A37, A38, B04 to B15) side by side with its HTML at 390x844 and fix drift in layout, type size, weight, tracking, colour, spacing and image crop. Reply with one line per screen: "matches" or what you changed. Re-capture A36 after the Not now pill fix.
3. Images: list every bundled image wider than 1290px or heavier than 400 KB (assets/launch, assets/images/reference, lib/content heroes) and resize them to max 1290px wide, JPEG quality 80 or WebP. Keep require(), no remote URLs. Reply with before/after sizes.
4. Confirm with the file path (change only if missing): "Delete all my data" also resets settings.installId, and a new random installId is created on next launch.
5. Confirm whether EXPO_PUBLIC_DOMAIN is set for release builds to the hostname issue-11-final.replit.app. Answer yes or no only. Never print any secret value.

PART 2. ROUND 2 SCREENS
Design references: attached_assets/issue11-references/ (01-16.jpg, contact.jpg) and attached_assets/issue11-cp1..cp5-reference.jpg, issue11-pace-reference.jpg. First write the mapping "screen = file" for every screen below from contact.jpg and include it in your reply. If a screen has no reference file, say so and leave it as it is. Don't guess a design.
1. Explore (app/(tabs)/explore.tsx): Images grid, Saved boards, Close-up (app/closeup.tsx), Search and "Can't find it?" states, "What are we missing?" tile. Match grid gutters, tile radius, heart button, segment type ("Images." "Saved."), chip style and the board cards. Sessions stay removed.
2. Journal (app/(tabs)/journal.tsx, app/write.tsx): header photo + Today's question, Your wall cards (quote type, date label 11pt), Write, Saved, Entry and Empty states.
3. Focus (app/focus.tsx): pick, write my own, Not yet, smaller, lands, done states.
4. You (app/(tabs)/you.tsx) and its panels: My Issues, Notifications, App icon, Membership, The Editor & AI, Help us improve, Thank you. Match row icons, row height, right-hand values, the black "Tell us what you need." card, and panel headers. Delete all my data and Membership keep their exact wording and behaviour.
5. Editor sheets (components/Editor.tsx, AIConsentSheet.tsx, PaceSheet.tsx): sheet radius, handle, card layout, the 11 mark halo (2px ring), input bar. Consent wording stays exactly as it is.
6. Consistency pass across every tab: one corner-radius scale, one label style (Inter Tight SemiBold 11pt, tracking 0.1em, uppercase), no text under 11pt, contrast at least 4.5:1 for text under 18pt.

CHECKS
Run typecheck, the app tests (artifacts/issue11/tests) and scripts/security-dependencies.test.cjs. Screenshot every Part 2 screen at 390x844 next to its reference and save them in attached_assets/testing_screenshot/2026-12-05-r2/ with an EVIDENCE-NOTES.md like round 1. Reply with the files changed per part, the screen-to-file mapping, any screen with no reference file, and what Megan should test on her iPhone. Save everything. Don't publish.

---

## Notes (not in the message)
- Skipped on purpose: any "Needs Megan's OK" item; any dev-only membership override to screenshot member Home/Issue (touches payments gating: Megan's OK first). Megan checks member screens on her iPhone.
- Next Dev Lead check: shells.tsx flexible spacers; 430x932 captures exist; per-screen A9 list in reply/EVIDENCE-NOTES; image sizes; installId reset path; `attached_assets/testing_screenshot/2026-12-05-r2/`; explore.tsx/journal.tsx/focus.tsx/you.tsx/Editor.tsx diffs vs mapped references.
