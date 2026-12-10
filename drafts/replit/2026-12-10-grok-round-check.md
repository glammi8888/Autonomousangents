# Grok fix round 1 + dev-only sample issue: build check (Dev Lead, Dec 10, 2026)

Sent: drafts/replit/2026-12-10-grok-round-SENT.md (CURRENT build, main workspace). Replit results: artifacts/issue11/docs/2026-12-10-grok-round.md (21/21 "done", typecheck 0, tests 174/174, 6 new in tests/grok-round.test.cjs).
Method: code read with read_app_file (read-only). Replit's table was not taken on trust for the risky items.

## Verified in code
| # | Item | Status | Evidence |
|---|---|---|---|
| 11 | Paywall a11y only, purchase logic untouched | done | components/Paywall.tsx plan rows: accessibilityRole="radio", accessibilityState selected, label title + price; buy/restore/EULA/Privacy unchanged. s.row height became minHeight 70 (item 12, layout only) |
| 4 | Heart fills on tap | done | lib/store.tsx toggleSave: optimistic add, persistPhoto in background, rollback only when not displayable |
| 7 | Founding member price kept | done | lib/billingTerms.ts free-trial sub line unchanged |
| 20 | Splash held until the store has loaded | done after round 2 (was a BUG) | app/_layout.tsx Gate hides the splash only when `assetsReady && loaded`. On a storage read error `loaded` stays false, so the "We couldn't open your issue" Retry screen sits behind the splash forever (looks frozen). A render error caught by ErrorBoundary before Gate mounts also never hides the splash. Fix sent in round 2 |
| 21 | Dev-only "Fill sample issue" | done | lib/devMemberPreview.ts: every path behind `__DEV__`; store.tsx exposes fill/clear only when `__DEV__`; `devSampleActive` (skips AsyncStorage writes) is false in production. Sample data uses the name "Megan" (dev only, never shipped) |
| 17 | #8A8A8A to #6E6E6E | per Replit table | constants/colors.ts (C.inactive) |
| others | 1, 2, 3, 5, 6, 8 to 10, 12 to 16, 18, 19 | per Replit table, not re-read line by line | keyboard, discard Alert, mail fallback, VoiceOver and Dynamic Type need the iPhone pass |

## Things Megan should know
- **New native package:** item 7 installed `expo-image-manipulator`. It is an Expo SDK module, so the next EAS build includes it; an OTA update alone would not.
- **Privacy policy:** item 15 changed docs/app-privacy-policy-draft.md only (the only file with that phrase). If the live policy is hosted elsewhere (website / Notion), Megan must paste the same sentence there before submitting.
- **Bundle report (item 13):** 33.16 MB of assets. Two "originals" PNGs (3.5 MB) may be unused; BagelFatOne could be subset (1.4 MB). Report only, nothing deleted; decide after submission.
- Protected paths: Paywall checked by reading (a11y only). For membership.tsx, membershipAccess.ts, onboarding, api-server/src/print, app/win.tsx and lib/winLoop.ts, the git log check is pending (Replit busy); Replit's results table says they were left untouched.

## Suggestions
- **Splash safety net** (what: hide the splash when `loaded || storageError`, and from ErrorBoundary's fallback · why: a frozen launch is an instant 2.1 rejection and a lost user · effort: 3 lines). Recommended, sent as round 2.
- After submission: drop the two unused originals and subset BagelFatOne (about 5 MB smaller download, effort S).
