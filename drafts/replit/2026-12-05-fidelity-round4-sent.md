# ONE Replit update · Fidelity round 4 (SENT)

Megan, Dec 5, word for word: "Keep dev agent working and looping", "Without wasting too many replit credits please", "no it can do more than 3 messages if it can bring the project forward", "We need to replicate my designs 1:1".
Sender: Dev Lead, round 4. Why: round 3 check (`drafts/replit/2026-12-05-fidelity-round3-check.md`) graded every round 3 item done. The only real fidelity gap left in code is the Write question heading, which Replit itself flagged in its round 3 code pass ("possible pre-existing line-pitch/type drift"). I measured our copy of the design (`design/app-v1-screens/JR2Write.jpg`, 780x1688 = 2x of 390): ascender height 24.5pt, line pitch 31pt, line 1 "What would" 163pt wide, line 2 "future you do?" 193pt wide → about 33pt type on 31pt leading. App: `app/write.tsx` hero question 40pt / 38pt leading, about 22% larger.
Replit idle confirmed by ask_question ("Fidelity round 3 is finished and saved; no Agent work is running or queued.") before sending.
Scope: one style fix + evidence. Skipped on purpose (wait for Megan's OK): Focus header label, ED1 full-screen Editor, "by your Editor" wording, dev-only member preview. Skipped as nits: Focus numerals 26pt vs ~24pt measured, unused `baked` prop on the Explore Heart.

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 fidelity round 4. ONE tiny update. Round 3 landed fully, thank you: filled ink heart, journal foot dates, You rows, image audit, domain answer, mapping, A36 same-element measure (0pt).

The one fix (app/write.tsx, the question heading in the hero, used by both write and saved modes):
Your round 3 code pass flagged possible type drift on Write vs 14.jpg. We measured the reference at 390 wide: "What would / future you do?" has a 24.5pt ascender height, 31pt line pitch, line 1 about 163pt wide and line 2 about 193pt wide. That is about 33pt type on 31pt leading. The app uses 40pt on 38pt leading, so the heading is about 22% too big.
- Set the question heading to fontSize 33, lineHeight 31, letterSpacing -1.8 (keep InterTight SemiBold, white, the text shadow, left 24 / right 24 / bottom 24).
- Then measure "future you do?" line width at 390x844 with the same method as round 3. Target 193pt, within 6pt. If it is off, adjust letterSpacing only.
- Check a long question from lib/content questions: it must stay clear of the close button and the "Private · Saved" row (max 3 lines at 390 wide).
Do not change the label above it, the hero height, the body text (20/30 is right), the buttons, copy, MemberGate, membership, purchase or entitlement logic, or app/maker.tsx.

Write the result in attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md, new section "Round 4": before and after (size, leading, line widths), the long-question line count, and typecheck + tests (artifacts/issue11/tests and scripts/security-dependencies.test.cjs). Write is member-only: measure it the way you did the code pass (no MemberGate bypass, no membership change); a rendered measurement of the heading component alone is fine if it uses the same styles. Reply with files changed. Save everything. Don't publish.

---
