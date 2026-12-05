# ONE Replit update · Fidelity round 2 (READY, not sent)

Megan, Dec 5: "We need to replicate my designs 1:1 HOWEVER we are removing audio sessions from home screen as well as explore screen" and "So let's have dev agent work on that on loop until it's done, then we will add the magazine layout maker".
Send only after the Dev Lead check of round 1 (`drafts/replit/2026-12-05-fidelity-round1.md`). Add any round 1 leftovers at the top before sending. Max 3 rounds for this feature, then report to OPS/Megan.
Design files in our repo for checking: `design/app-v1-screens/` (49 JPGs: EX, JR, YO, FC, IS, ED, CP). In Replit: `attached_assets/issue11-references/` (01-16.jpg, contact.jpg). Before sending, map each screen below to its Replit file name (Dev Lead: ask_question "which attached_assets/issue11-references file shows X" or compare contact.jpg) so Replit gets an exact file per screen.

---

## Message to paste in Replit (everything between the lines)

---

ISSUE11 fidelity round 2. ONE update. Same rule as round 1: every screen 1:1 with Megan's design references (layout, fonts, sizes, colours, spacing, imagery, components). Keep copy, logic and paywall rules. No audio sessions on Home or Explore, no Audio tab or player. No new features. Don't touch app/maker.tsx layouts.

Design references: attached_assets/issue11-references/ (01-16.jpg, contact.jpg) and attached_assets/issue11-cp1..cp5-reference.jpg, issue11-pace-reference.jpg.

1. Explore (app/(tabs)/explore.tsx): Images grid, Saved boards, Close-up (app/closeup.tsx), Search and "Can't find it?" states, "What are we missing?" tile. Match grid gutters, tile radius, heart button, segment type ("Images." "Saved."), chip style and the board cards.
2. Journal (app/(tabs)/journal.tsx, app/write.tsx): header photo + Today's question, Your wall cards (quote type, date label 11pt), Write, Saved, Entry and Empty states.
3. Focus (app/focus.tsx): pick, write my own, Not yet, smaller, lands, done states.
4. You (app/(tabs)/you.tsx) and its panels: My Issues, Notifications, App icon, Membership, The Editor & AI, Help us improve, Thank you. Match row icons, row height, right-hand values, the black "Tell us what you need." card, and panel headers. Delete all my data and Membership keep their exact wording and behaviour.
5. Editor sheets (components/Editor.tsx, AIConsentSheet.tsx, PaceSheet.tsx): sheet radius, handle, card layout, the 11 mark halo (2px ring), input bar.
6. Consistency pass across every tab: one corner-radius scale, one label style (Inter Tight SemiBold 11pt, tracking 0.1em, uppercase), no text under 11pt, contrast at least 4.5:1 for text under 18pt.

Screenshot every screen above at 390x844 next to its reference and save them in attached_assets/testing_screenshot/2026-12-05-r2/. Run typecheck and the app tests. Reply with the files changed and any screen with no reference file. Save everything. Don't publish.

---
