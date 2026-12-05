# ONE Replit update · Fidelity round 5 (SENT)

Megan, Dec 5 (tap-to-answer, logged in `.pipeline/lessons.md`): YES to (1) Focus header label 1:1, (2) Editor = full-screen ED1 design, (3) "by your Editor" on Saved boards, (4) a member preview for testing ONLY in dev builds (`__DEV__`, stripped from release; paywall/RevenueCat logic untouched). Megan, word for word: "We need to replicate my designs 1:1", "Keep dev agent working and looping", "Without wasting too many replit credits please".
Sender: Dev Lead, round 5. Why: round 4 check (`drafts/replit/2026-12-05-fidelity-round4-check.md`) graded round 4 done, with one real gap left: the Write heading wraps "What would future you / do?" while the design (JR2Write) breaks "What would / future you do?". Plus one bug found while reading: Saved board count says "1 images" for one image.
Replit idle confirmed by ask_question before sending ("Round 4's requested changes are finished and saved ... No Agent work is running or queued.").
Measurements are mine, from `design/app-v1-screens/` (2x of 390): ED1Open, FC1Pick, EX5Saved, JR2Write. Replit has no ED1 file, so ED1 is described in numbers.

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 fidelity round 5. ONE batched update. Round 4 landed, thank you (33/31, -1.8, "future you do?" 188pt, long question 3 lines, 72pt clearance).
Megan approved items 2 to 5 today. Do them in this order, then the evidence pass (item 6). Do not change copy that is not quoted here.

1. Write heading line break (app/write.tsx, the shared hero question). Megan's design breaks "What would / future you do?" (line 1 about 163pt, line 2 about 193pt). Our automatic wrap gives "What would future you / do?". Give the question Text a maxWidth so the short question breaks like the design: start at maxWidth 236 (it must be under about 243, the width of "What would future", and over 193). No newline, no question-specific logic, no numberOfLines. Then re-measure the longest bundled question: report its line count; it may go to 4 lines, but the heading group must stay at least 24pt below the close / "Private · Saved" row. If it would collide, report it and keep 236 anyway only if clearance is still 24pt or more; otherwise revert this item and tell us.

2. Focus header label (app/focus.tsx hero, the right-hand label next to the wordmark). Design FC1 shows "WEEK 7 · MONDAY" in the same white label style, right-aligned on the 24pt margin, on the wordmark row above the rule. Replace "Actions done · {n}" there with "Week {n} · {Weekday}": n = whole weeks since issue.startDate + 1 (local calendar days, DST-safe like lib/journalDate.ts), Weekday = today's full weekday name (the label style uppercases it). Put the formatter in lib/ with unit tests (week 1 on start day, week 2 on day 7, year boundary, DST). Keep "Actions done · {n}" in the Done state body where it already is.

3. Saved boards wording (app/(tabs)/explore.tsx, Saved segment). Change the subline to exactly: "Your saves, sorted into boards by your Editor." Also fix the count to singular when there is one: "1 image", otherwise "{n} images" (design EX5: "14 IMAGES" in the grey label style). No other change to Saved.

4. Editor = full-screen ED1 design (components/Editor.tsx). Tapping the 11 now opens a full-screen page instead of the card sheet. Layout at 390 wide (design ED1Open):
- Paper background (C.paper). Top hero 400pt tall, full-bleed photo (use the existing Editor/hero editorial photo you already bundle; no new remote URLs), with a dark gradient for legibility.
- Header row on the photo: white X close at left 24 (40pt hit area, about y71 centre), "THE EDITOR" centred in the white label style.
- White 44pt circle with the 11 mark at left 24, top 214.
- Headline in white InterTight SemiBold, about 40pt type on 40pt leading, tight tracking like other display heads, two lines, top about 277, left 24: "Hi {name}." then "What do you need?". If no name is saved, show "Hi." then "What do you need?".
- Below the hero, at left 24: grey 15pt line "Your Editor knows your issue, your actions and your journal."
- Four white rows, x 24 to 366, 48pt tall, 8pt apart, first row top at 452, no radius, 17pt SemiBold ink text at left 40, arrow-right icon at right 24 inside the row:
  "Help me pick this week's action" (use the period word from PACE_COPY so daily pace says "today's action"), "Turn my journal into affirmations", "Make my action smaller", "Name my issue".
- Bottom: white pill input, x 17 to 373, about 51pt tall, 1pt divider border, placeholder "Ask your Editor...", ink 40pt circle send button with arrow-up. Keep it above the keyboard and the home indicator.
Row behaviour, reuse what exists, no new endpoint, no API/spec change:
- "Help me pick..." → router.push('/focus').
- "Make my action smaller" → if there is an open current action, router.push('/focus', notyet=1, actionId=current.id) (the existing Not yet sheet); else router.push('/focus').
- "Turn my journal into affirmations" and "Name my issue" → send that sentence through the existing ask(prompt) path, exactly like typing it.
- Typed input → the existing sendChat path.
After a send, show the result on the same full-screen page in the ED2 style: header bar with X and "THE EDITOR" on paper, the user's words in an ink box aligned right (white text), the Editor reply on the left beside the small 11 badge, existing cards rendered below it with their existing tap behaviour, input pill placeholder "Reply...".
Keep exactly as now: the AIConsentSheet flow and wording, crisis detection and CrisisPanel, the fixed/offline fallback and "Fixed suggestions · available offline", the rest-limit message, the issue-screen "Let me lay this out" behaviour, settings.aiOn / aiConsent checks, and the floating Pulse11 button. Hold on the 11 opens the same page with the input focused. Remove the "Hold the 11 to talk" mic line (no voice in v1).

5. Member preview for testing, dev builds ONLY. Megan approved this with these limits: behind __DEV__ so it is stripped from release builds; NO change to Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts (hasMembership), RevenueCat, entitlements, purchase/Restore, auth or user data.
- New file lib/devMemberPreview.ts: export const DEV_MEMBER_PREVIEW = __DEV__ && process.env.EXPO_PUBLIC_DEV_MEMBER_PREVIEW === '1'; (or the web query ?memberPreview=1, also only inside __DEV__). Export a hook useMemberAccess() that returns membership.member || DEV_MEMBER_PREVIEW.
- Use useMemberAccess() only at the view gates: MemberGate in components/LimitedPreview.tsx, the gated You rows, and the Home/Issue member-vs-LimitedPreview switch. The Membership panel must still show the real status ("Not active"). Nothing is written to the store or to RevenueCat.
- Add tests/dev-member-preview.test.cjs that proves it is absent in production: (a) the flag is false whenever __DEV__ is false, even with the env/query set; (b) build a production JS bundle (expo export, dev false, minified, ios) and assert the bundle does not contain the sentinel string "dev-member-preview-on" (put that string only inside the __DEV__ branch). If the export is too slow for the normal test run, keep (a) in the test file and run (b) once as scripts/check-dev-preview-stripped, recording the result.

6. Evidence pass with the preview ON (dev only), 390x844. Screenshot these 12 member screens and compare each to its design: Home member = 01.jpg, Issue = 09.jpg, Reader = 10.jpg, Explore Images = 02.jpg, Saved = 06.jpg, Close-up = 03.jpg, Journal wall = 13.jpg, Write = 14.jpg, Focus pick = 07.jpg, Focus Not yet = 08.jpg, You = 16.jpg, Editor = ED1 (the numbers above). One line per screen: MATCH or DRIFT, and what differs (layout, type, copy, icon), with app LEFT / design RIGHT comparison images. Use a disposable fixture; no purchase, Restore, AI consent, notification grant or AI call. Turn the preview OFF afterwards.

Write everything in attached_assets/testing_screenshot/2026-12-05-r2/EVIDENCE-NOTES.md, new section "Round 5", numbered 1 to 6, plus typecheck and tests (artifacts/issue11/tests and scripts/security-dependencies.test.cjs) and a protected-file diff note (Paywall, membership, membershipAccess, store, maker, AIConsentSheet unchanged). Save screenshots under attached_assets/testing_screenshot/2026-12-05-r2/round5/. Reply with files changed. Save everything. Don't publish.

---

## Log
- Round #5 of the fidelity loop. Items 2 to 5 are first sends (Megan OK Dec 5). Item 1 is a fidelity follow-up from round 4 (first send of the line-break fix). Item 3 plural fix is a bug fix.
- Next check must confirm landing first: EVIDENCE-NOTES "Round 5", `lib/devMemberPreview.ts`, the sentinel test, `components/Editor.tsx` "Hi" headline, `app/focus.tsx` "Week".
