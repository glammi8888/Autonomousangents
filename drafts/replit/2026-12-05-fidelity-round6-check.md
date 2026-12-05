# Fidelity round 6 · Dev Lead check (Dec 5, ~18:20 UTC)

Read-only. Landing first (Nov 21 / Dec 3 lesson): app timeUpdated 2026-12-05T08:50:47Z (after the round 6 send), EVIDENCE-NOTES has "## Round 6" (items 1-9 + checks), and every telltale is in the code. Replit idle confirmed by ask_question: "Round 6 is finished and saved, with remaining visual differences documented in the evidence notes. No Agent work is running or queued."

**Verdict: LANDED (9 done, small type drift left on Home, Issue, Journal).**

| # | Item | Status | Evidence |
|---|---|---|---|
| 1a | ED1 photo = HERO.issue | done | `artifacts/issue11/components/Editor.tsx` `source={HERO.issue}`. Note: bundled asset is a 585x300 shallow crop, so the portrait framing of 09.jpg can't be matched without a taller asset. |
| 1b | Grey line marginTop 22 | done | `Editor.tsx` `marginTop: 22`; notes: glyph row 426 (target 427) |
| 1c | ED2 divider + square bubble, maxWidth 288 | done | `Editor.tsx` header `borderBottomWidth: 1`, bubble `borderRadius: 0, maxWidth: 288, alignSelf: 'flex-end'` |
| 2 | devMemberPreview native-safe | done | `artifacts/issue11/lib/devMemberPreview.ts` `EXPO_OS === 'web' && typeof window !== 'undefined' && !!window.location` inside `__DEV__`; strip check PASS (round6/production-strip.json), 6 preview tests |
| 3 | Write footer | done | `artifacts/issue11/app/write.tsx` paddingTop 7, gap 10, marginTop 31, `Math.max(inset + 46, 62)`, Pill height 56; divider 629 vs 630 |
| 4 | Focus pick CTA x24-298 | done | notes item 4 (marginRight 68, width 274) |
| 5 | Not yet sheet | done | notes item 5: two-line title, top 260, buttons 650-704 / 714-770 |
| 6 | Close-up See all, Saved + filled heart, tab bar, 11 at 88 | done | `artifacts/issue11/app/closeup.tsx` `router.push({ pathname: '/(tabs)/explore', params: { q: t } })`, `<AppTabBar active="explore" />`, `<Editor ... bottom={88} />`. Grey hero heart is baked into `explore-08.jpg`. |
| 7 | Saved boards 1/2/3+ | done | notes item 7 |
| 8 | You "15 OF 40" | done | notes item 8 |
| 9 | Home + Issue y table | done | all 14 elements within 5pt. DRIFT left: Home greeting type wider, Issue title smaller, Journal heading ~9% wider (2 lines 241/285 vs 219/262, pitch 47 vs 43) |
| 10 | Checks | done | typecheck PASS, 87 tests 0 failures, strip PASS, 6 protected SHA-256 PASS |

Leftover drift (Home greeting, Issue title, Journal heading) went out as item 8 of the magazine maker message (`drafts/replit/2026-12-05-magazine-maker-SENT.md`), per the brief.

## Print PDF gap (read-only, Dec 5)
- `app/(tabs)/issue.tsx` `orderPrint` opens `https://issue11.app` (homepage, not /order) and does nothing else. No file upload, no order reference.
- `lib/issuePdf.ts` only builds a screen PDF (612x796, no bleed) for the Share sheet. The maker message moves it to 612x792, but nothing sends a print file to Megan or links it to the Stripe payment.
- The approved privacy line ("your Issue file ... go to ... our print partner") is not true yet.
- **Simplest fix (needs Megan's OK, payments + user data):** on "Order my print", build the PDF, then open the Mail composer (expo-mail-composer) to support@issue11.app with the PDF attached and a short order code. Then open the Stripe Payment Link with `client_reference_id` = that code. Megan matches code to payment in Stripe and forwards the PDF to the printer. No server, no storage. Also fix the URL to issue11.app/order.

## Suggestions
- **Order flow file hand-off** (above) · makes print orders actually fulfillable on Dec 11 · ~1 Replit round. **Recommended:** without it, a paid order has no file.
- Write footer keyboard space: with the keyboard open the 80pt bottom padding stays, so the buttons float high. Drop it to 12 while the keyboard shows · small · bug-ish, next fix round.
- Taller ED1/Issue hero asset (portrait crop of the same photo) · closes the last ED1/Issue photo drift · Megan supplies the file · tiny.
