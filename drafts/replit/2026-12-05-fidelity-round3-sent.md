# ONE Replit update · Fidelity round 3 (SENT)

Megan, Dec 5, word for word: "Keep dev agent working and looping", "Without wasting too many replit credits please", "no it can do more than 3 messages if it can bring the project forward", "We need to replicate my designs 1:1 HOWEVER we are removing audio sessions from home screen as well as explore screen".
Sender: Dev Lead, round 3. Why: round 2 check (`drafts/replit/2026-12-05-fidelity-round2-check.md`) found real fidelity gaps on You, Journal and Explore, plus three unanswered items (image sizes, domain yes/no, screen-to-file mapping). Replit idle confirmed by ask_question ("No Agent work is running or queued") before sending.
Scope: fidelity and evidence only. Skipped on purpose (Needs Megan's OK): Focus header label, full-screen Editor (ED1), any dev-only member preview.
Retry note: image sizes (item 1) and domain answer (item 2) are attempt 2. If they fail again, stop resending and report.

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 fidelity round 3. ONE small update. Round 2 landed well: stageRhythm spacers, 430x932 captures, the A04-B15 walk, the installId reset in lib/store.tsx deleteAllData. Same rules: 1:1 with Megan's references, keep all copy, logic, paywall rules and prices. No audio sessions on Home or Explore. Don't touch membership, purchase or entitlement logic, app/maker.tsx, LimitedPreview or MemberGate.

PART 1. ANSWERS MISSING FROM ROUND 2 (write each one into attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md, a new section "Round 3")
1. Images: list every bundled image in artifacts/issue11/assets/launch, assets/images/reference and the lib/content heroes that is wider than 1290px or heavier than 400 KB. Resize each to max 1290px wide, JPEG quality 80 or WebP. Keep require(), no remote URLs. Write a table: file, before (px, KB), after (px, KB). If none qualify, write "none over limit" with the three largest files and their sizes.
2. EXPO_PUBLIC_DOMAIN for release builds = issue-11-final.replit.app: write "yes" or "no" only. Never print a secret value.
3. Write the mapping "screen = reference file" (01-16.jpg, cp1-cp5, pace) for Home, Issue, Reader, Explore Images, Saved, Close-up, Search, Journal, Write, Focus, You and each You panel, Editor card, AI consent, Pace sheet. Say "no reference" where none exists.

PART 2. FIDELITY FIXES (match the references)
4. Explore heart (app/(tabs)/explore.tsx Heart): saved state = a filled ink (#0D0D0D) heart on the white circle, like the Explore reference. Not a red outline. Unsaved stays the outline ink heart.
5. Journal wall cards (app/(tabs)/journal.tsx): the date at the foot of each card matches the Journal reference: sentence case, not uppercase, grey on white cards and whiteDim on ink cards, 13pt regular. Format: "Today" for today, short weekday ("Mon") within the last 6 days, otherwise "Nov 20". Keep the "In issue" label.
6. You (app/(tabs)/you.tsx), match the You reference:
   a. The Editor & AI row icon: Feather "loader" (the sparkle in the reference), not "circle".
   b. App icon row: show the current icon name as the grey right-hand value (like "Black" in the reference).
   c. My Issues row: two lines like the reference, title "My Issues" and grey subline "Reread every issue you've printed". No count on the right for this row.
   Keep the Your pace row, Become a member, and the Delete all my data row and wording exactly as they are.
7. A36: measure the HTML heading top and the app heading top on the same element at 390x844 (raster or DOM, same method for both). If they differ by more than 4pt, fix the app. Write both numbers in EVIDENCE-NOTES.
8. Member-only screens you could not screenshot (Explore, Saved, Close-up, Journal, Write, Focus states, You panels, Editor card, AI consent): do a code-vs-reference pass instead. For each screen write one line: "matches" or what you changed (sizes, radius, type, spacing, colours). Do not bypass MemberGate or change membership to capture them.

CHECKS
Run typecheck, the app tests (artifacts/issue11/tests) and scripts/security-dependencies.test.cjs, and write the results in EVIDENCE-NOTES "Round 3". Screenshot only what is reachable without membership. Reply with files changed. Save everything. Don't publish.

---
