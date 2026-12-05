# Dev Lead check · Fidelity round 1 (Dec 5, ~02:50 UTC)

Brief checked: `drafts/replit/2026-12-05-fidelity-round1.md` (sent ~02:00 UTC).
Method: read-only (list_app_files, read_app_file) + ONE ask_question (status only, because timeUpdated did not move).

## Did it save?
- App timeUpdated still reads 2026-12-05T02:00:57Z (the send time). It never moved, so it is not a usable signal for this app.
- The files prove the work landed: `artifacts/issue11/assets/launch/stage-bg.png` exists, SVG scrim + RevealProvider in kit.tsx, `provider` gone from editor.ts, `AI_DAILY_GLOBAL_LIMIT` in editor.ts, new `artifacts/api-server/src/lib/editorLimits.ts`, evidence folder `attached_assets/testing_screenshot/2026-12-05/` (EVIDENCE-NOTES.md + comparisons).
- ask_question (02:5x UTC): "The update is saved and no work is still running, but it is not fully verified as 1:1; the documented visual differences and iPhone/member checks remain."

## Grades (19 done · 5 partly · 0 missing)

| # | Item | Grade | Evidence (Replit path) |
|---|---|---|---|
| A1 | Photo scrim visible on iPhone | done (code) | `components/launch/kit.tsx` Scrim: react-native-svg LinearGradient with the exact stops 0/.45, .22/0, .42/.25, .78/.88, 1/.88. iPhone not checked yet (web renders only). |
| A2 | Dark glass unselected pills | done | kit.tsx Glass default fill L.black45, blur 22; Opt/Chip border L.white30 |
| A3 | DarkStage as static PNG | done | kit.tsx `STAGE_BG = require('@/assets/launch/stage-bg.png')`, expo-image cover |
| A4 | Vertical rhythm, centered group, no dead gap on tall iPhones | partly | `components/launch/shells.tsx` BleedScreen still top-anchors (`justifyContent: top ? 'flex-start'`); screens use fixed offsets tuned at 844pt (Build.tsx Editor `paddingTop top+100`, `ctaLift 60`; Started `top+46`; Loading `top+54`). Matches 390x844, the gap returns on 430x932. |
| A5 | A36 11 mark glow + white70 line | done | `components/launch/Build.tsx` Editor: exact boxShadow string; second Sub color L.white70 |
| A6 | Cover text shadow on photo covers | done | `components/launch/MagazineCover.tsx` `ts` = black45, 0/1, radius 6k, photo only |
| A7 | A39 page stack shadows | done | Build.tsx Started: rgba backgrounds, opacity 1, boxShadow '0 10px 24px rgba(0,0,0,0.4)' |
| A8 | Screens 2-3 fix list a-i | done | Intro.tsx Reward: pill `top: 150 * (w / 280)`, `maxWidth: width - 48`, adjustsFontSizeToFit; name capitalized (`said`); blank cover; 34pt gap; NameScreen PhotoBg "55% 40%" 1.23 / -190; LaunchOnboarding.tsx no KeyboardAvoidingView; types.ts `Math.min(1, n/14)`; shells.tsx StatusBar light/dark |
| A9 | Walk A01-B16 + C01 vs HTML, list per screen | partly | EVIDENCE-NOTES.md: "No A01-A39 walk-through beyond the listed screens (single pass)". Only A01, A02, A03, A12, A36, A39, C01 compared. A36 "Not now" fix was not re-screenshotted. |
| B | Audio sessions off Home and Explore | done | `app/(tabs)/index.tsx` sections 01 Focus, 02 Write, 03 Vision, Your issue; no player. `app/(tabs)/explore.tsx` `type Seg = 'Images' \| 'Saved'`, no session tiles. editor.ts system line blocks audio offers. |
| C1 | LimitedPreview restyle | done | `components/LimitedPreview.tsx`: IssueHero, page 1 full width, 8 locked tiles "p.N", Become a member; MemberGate unchanged. Note: "Your first page is waiting." fallback line may be new copy (only shows with no page 1). |
| C2 | Home vs 01.jpg | done (code) | index.tsx structure matches; member state not screenshotted (no safe way without touching membership) |
| C3 | Issue tab vs 09.jpg | done (code) | `app/(tabs)/issue.tsx` IssueHero, "N / 40 pages · N to print", Read my issue + New page, strip p.N |
| C4 | Reader vs 10.jpg | done | `app/reader.tsx` Done / p.N of 40 / Edit / Share, kicker, quote, slider, "Swipe to turn the page" |
| C5 | Tab bar contrast | done | `components/AppTabBar.tsx` inactive C.grey (#5E5E5E), 11pt |
| D | Paywall visuals | done (code) | `components/Paywall.tsx` radial pink SVG, cover 128x170, rows radius 14, links row; prices/terms untouched. Only the no-plans state was captured (Browser Mode). |
| E | Readability in tabs | done | journal.tsx / you.tsx gradient [shadeSoft, clear, shade, shade] @ [0, .3, .55, 1] + shadowText; labels 11pt; Intro.tsx Pain quote L.subtle #6B6B6B |
| F1 | Images bundled, max 1290px, q80/WebP | partly | Still bundled via require/img(); resize not verifiable from the file list (no sizes). Needs Replit to confirm. |
| F2 | Splash waits for fonts + first-paint images (3 s cap) | done | `app/_layout.tsx` FIRST_PAINT + preloadFirstPaint race 3000 ms |
| F3-4 | Preload next screens; text waits for photo | done | LaunchOnboarding.tsx nextScreens preload; kit.tsx RevealProvider 180 ms fade, 600 ms cap; PhotoBg memory-disk / high / 150 |
| G1 | Provider removed + brand filter + system line | done | editor.ts no `provider`; filter adds anthropic/claude/openai/gpt/gemini/grok/replit; `lib/api-spec/openapi.yaml` EditorResponse = cards, crisis; "before the AI is called"; generated `lib/api-client-react/src/generated/api.schemas.ts` and `lib/api-zod/src/generated/types/editorResponse.ts` have no provider; `scripts/security-dependencies.test.cjs` sample has no provider |
| G2 | Global limit env | done | editor.ts `Number(process.env.AI_DAILY_GLOBAL_LIMIT) \|\| 5000`; logs counts only |
| G3 | 30 per install per day | done (server) | `artifacts/api-server/src/lib/editorLimits.ts` INSTALL_DAILY_LIMIT 30, UTC reset, exact resting message; openapi installId 1-64. Reset on "Delete all my data" not verified yet. Process-local counters (comment says so): fine for v1. |
| G4 | EXPO_PUBLIC_DOMAIN = issue-11-final.replit.app | partly | `lib/editorEndpoint.ts` + `scripts/build.js` guard dev hosts. The value itself lives in env, not code: unverified. |
| Checks | Screenshots at 390x844 | partly | 7 onboarding/paywall comparisons + non-member Home/Issue. No member Home/Issue, no iPhone. |

## Release-relevant notes
- AI brand privacy: now meets Megan's rule in code (system instruction + reply filter + no provider field).
- Server model id `claude-haiku-5-5` stays server-side only; never in a response. OK.
- Nothing in this round touched prices, paywall wording, auth or data deletion.

## Decision
Replit idle, real gaps left (A4, A9, F1, G3 reset check, G4) → ONE batched round 2 message with the gaps + round 2 screens. Sent: `drafts/replit/2026-12-05-fidelity-round2-sent.md`.
