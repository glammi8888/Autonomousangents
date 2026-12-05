# ONE Replit update · Fidelity round 6 (SENT)

Megan, before sleeping, word for word: "dev agent should keep looping and match design 1 to 1".
Sender: Dev Lead, round 6. Why: round 5 check (`drafts/replit/2026-12-05-fidelity-round5-check.md`) found round 5 landed in full, but the 12-screen pass shows real layout DRIFT on Editor (photo, line, ED2 box), Write footer, Focus pick CTA, Focus Not yet, Close-up, Saved partial boards and the You header, plus one dev-only crash risk in `lib/devMemberPreview.ts`.
Replit idle confirmed by ask_question before sending ("Round 5's requested changes and evidence are finished and saved; no Agent work is running or queued.").
Numbers are mine, measured with PIL on `design/app-v1-screens/` (2x of 390): ED1Open, ED2Chat, JR2Write, FC1Pick, FC3NotYet, EX2CloseUp, EX5Saved.
Not sent (held): Reader title/kicker (magazine maker page rendering is on hold), Explore default chip and Focus eyebrow wording (approved data/copy), floating 11 on Write/Close-up (Megan's call, see check Suggestions).

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 fidelity round 6. ONE batched update. Round 5 landed, thank you (maxWidth 236, Week label, 1 image, full-screen Editor, dev preview with the production strip check PASS).
These are fidelity and bug fixes against Megan's designs. Do not change copy that is not quoted here. Do NOT touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, lib/store.tsx, app/maker.tsx, AIConsentSheet.tsx, RevenueCat, entitlements, purchase/Restore, auth or user data. All measurements are at 390x844.

1. Editor (components/Editor.tsx).
a) ED1 hero photo: Megan's ED1 uses the same photo as the Issue hero in 09.jpg (the figure in the silver crystal top). Use HERO.issue if assets/images/reference/issue-cover.jpg is that photo (check against 09.jpg); otherwise the bundled asset that is. No new remote URL.
b) The grey line "Your Editor knows your issue, your actions and your journal." sits lower in ED1: glyphs at y427 to y440. Change its marginTop from 12 to 22.
c) ED2 (after a send): add a 1pt C.divider line across the full width at the bottom of the header bar (y96 in the design). The user's words box has square corners (borderRadius 0), right-aligned, max width 288 (x78 to x366).

2. Bug, dev builds only (lib/devMemberPreview.ts): on iOS/Android window exists but window.location may not, so `new URLSearchParams(window.location.search)` can throw at import in a dev build. Read the query only when process.env.EXPO_OS === 'web' and window.location exists (use window.location?.search). Keep the __DEV__ gate, the sentinel and the tests; re-run scripts/check-dev-preview-stripped and record the result.

3. Write footer (app/write.tsx, write mode), design 14.jpg / JR2: top divider at y630, "Add a photo" row centred at y657, buttons y708 to y764 (56pt tall), Done 144 wide + "Add to my issue" 188 wide, 10pt gap, button bottom 80pt above the screen bottom on a phone with a 34pt home indicator. So: footer paddingTop 7, gap 10, 31pt between the photo row and the buttons, paddingBottom = insets.bottom + 46 (min 62). Buttons 56 tall here if Pill accepts a height style; if not, keep 54 and say so. Read mode unchanged.

4. Focus pick (app/focus.tsx): in 07.jpg / FC1 "This is my action" is x24 to x298 (274 wide) so the floating 11 sits beside it on the same row. Give that pill marginRight 68. Nothing else in the list changes.

5. Focus Not yet sheet (app/focus.tsx + PaceSheet constants), 08.jpg / FC3:
- Title breaks after "Not yet?": render it as two lines "Not yet?" / "That's all right." (same words; a newline is fine here, it is fixed copy).
- "Make it smaller" y650 to y704, "Keep it for next week" y714 to y770: the second button's bottom is 74pt above the screen bottom (40 above a 34pt home indicator). Title glyph top about y300 with the sheet top at y260.

6. Close-up (app/closeup.tsx), 03.jpg / EX2:
- Add "See all" with a right arrow, right-aligned on the "More like this" row, grey label style like the left label. Tap: router.push to Explore Images with params { q: <topic> } (the existing q search param).
- Saved button: text then a filled heart after it ("Saved" + filled heart) like the design; unsaved stays "Save" + outline heart.
- 03.jpg shows the tab bar with Explore active: add <AppTabBar active="explore" /> as focus.tsx does, and lift the floating 11 above it (bottom 88, like focus.tsx).
- Tell us what the grey circular heart over the hero bottom-right is (a heart baked into the bundled photo, or a rendered element). Report only; do not crop.

7. Saved boards (app/(tabs)/explore.tsx): no empty grey cells (the design never shows them). 1 save: that image fills the whole board tile. 2 saves: big left image + one full-height right image. 3 or more: current triptych.

8. You header (app/(tabs)/you.tsx): 16.jpg reads "15 OF 40", the app reads "15 OF 40 PAGES". Drop the word "pages" in that header label only.

9. Home (01.jpg) and Issue (09.jpg): measure the app vs the design at 390x844 for the wordmark top, rule, greeting or "Your personal magazine" label, title top, count row, buttons and thumb strip. Fix any element more than 6pt off to the design number; list each element with app y, design y and fixed yes/no.

10. Evidence. In attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md add a section "Round 6", numbered 1 to 9, each with the numbers after the change. Dev preview ON (dev only), same disposable fixture rules as round 5 (no purchase, Restore, AI consent, notification grant or AI call), preview OFF afterwards. Re-capture only the changed screens as APP LEFT / DESIGN RIGHT under round6/ with one MATCH/DRIFT line each: Editor ED1 + ED2, Write, Focus pick, Focus Not yet, Close-up, Saved, You, Home, Issue. Also re-measure the Journal wall heading with the question "What would future you do?" against 13.jpg (same text, so type can be compared) and report the line count and size. Then typecheck, tests (artifacts/issue11/tests and scripts/security-dependencies.test.cjs), the strip check, and the protected-file SHA-256 check against round5/protected-before.sha256. Reply with files changed. Save everything. Don't publish.

---

## Log
- Round #6 of the fidelity loop. Items 1 to 9 are all first sends; none repeats a failed item (every round 5 item landed). Item 2 is a bug fix (dev-only). Item 8 is a copy fidelity fix to Megan's own design text.
- Next check must confirm landing first: EVIDENCE-NOTES "Round 6", `Editor.tsx` marginTop 22 + `HERO.issue`, `devMemberPreview.ts` EXPO_OS guard, `write.tsx` insets.bottom + 46, `closeup.tsx` AppTabBar.
