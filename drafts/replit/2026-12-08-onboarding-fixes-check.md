# Onboarding fixes check (Dec 8, 2026)

Dev Lead, read-only. Brief: `drafts/replit/2026-12-08-onboarding-fixes-SENT.md`. Replit's notes: `attached_assets/testing_screenshot/2026-12-08/EVIDENCE-NOTES.md` (phase paused). Code read file by file through the Replit connector. No message sent to Replit.

Landed: yes. Telltales present: `upperName = (name || ' ').toUpperCase()` and `right: 70 * k` in `MagazineCover.tsx`; cap `300` in `kit.tsx`; `stage-bg.webp` gone from `lib/launchAssets.ts` and `app/_layout.tsx`.

## Item by item

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Cover name not cropped | done (code) | `components/launch/MagazineCover.tsx`: name is `toUpperCase()` in JS, no `textTransform` on the name; `lineHeight = ceil(fontSize*1.05)` plus `paddingTop 2k`; `numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.4}`; name box `right: 70*k` (brief asked 66k minimum); outer frame no longer `overflow:hidden` (only photo and grain layers clip). Long names over 12 chars start smaller on native. Proven on web only (Alexandria 9.2px gap to barcode); not run on an iPhone. |
| 1b | A03 pill under the date row | partly | `Intro.tsx` Reward: pill still at `top: 150*(w/280)`, below the date row (86.5k). Replit measured 54.5px below on web only; no iOS proof. |
| 2 | Text and image together | done | `kit.tsx`: RevealProvider cap `300`, one 180ms fade; PhotoBg `transition={0}` inside RevealView (no second fade); `shells.tsx` TopChrome inside RevealView; A01 logo and bar in RevealView; Pain A13-A18 text, buttons and chrome in RevealView. `LaunchOnboarding.tsx` keys the provider per screen. |
| 3 | Images instant | done (code) | `lib/preload.ts`: `Asset.loadAsync` then `Image.prefetch(uri,'memory-disk')`, caches localUri; `lib/content.ts` editorialSource returns the cached local uri; `_layout.tsx` FIRST_PAINT (A01/A02/A04 + logos, 3s cap) then ONBOARDING_REST in flow order; `LaunchOnboarding.tsx` prefetches next 3 screens incl. VISION_IMAGES. Resize had little effect: every photo was already 1232px or smaller (10.1 MB to 9.0 MB, `image-sizes.json`). |
| 4 | Dynamic Type | done (code) | `allowFontScaling={false}` on all cover text; `maxFontSizeMultiplier` 1.2 on Hd, 1.4 on Lbl/Sub/Opt/Chip/Btn in `kit.tsx`. Largest-text check on iOS not run. |
| 5 | Dev member preview | done | `lib/devMemberPreview.ts`: in-memory toggle, `useSyncExternalStore`, `getSnapshot` returns false outside `__DEV__`, no storage writes. `components/LimitedPreview.tsx`: button only inside `{__DEV__ ? ... : null}`. Replit reports `production-strip.json` sentinelAbsent true. |
| 6 | Payoff + Reward solid black | done | Both are BleedScreen with default `base = L.stage` (#0B0B0B), no `stage` prop, no DarkStage. |
| 7 | Blank covers until her photo | done | `components/launch/types.ts` coverOf: `blank: !c.state.coverPhoto && c.state.coverStyle === 'photo'`; `PaperTop` passes `blank`. Red and Noir unchanged. Home/Issue covers still fall back to DEFAULT_COVER_PHOTO (out of scope, as briefed). |
| 8 | Readability on photo screens | partly | `kit.tsx` Glass fill `rgba(0,0,0,0.45)` (plain View, works on web) + BlurView 30 on iOS; Opt/glass Btn/glass+dark Chip borders `white25`; `none` scrim 0 at 35% to 0.70 at bottom; shadowText on Ask (A12/A19/A21/A22). Missing: the per-screen 4.5:1 numbers on the lightest part of each photo. Replit gives a theoretical worst case and admits the pill alone over pure white is 2.84:1. |
| 9 | A24 all black | done | `Intro.tsx` HowItWorks is `PaperScreen dark` (L.stage), PinkBloom removed from the screen and from `kit.tsx`. |
| 10 | A28 cover + spacing | done | `Build.tsx` CoverScreen: BleedScreen on L.stage, cover via coverOf (blank until a photo is tapped), photo row `flexGrow: 0`. |
| 11 | Black stage, A36 ring | done | No DarkStage or `stage` prop in `components/launch/*` or `app/_layout.tsx`; `stage-bg.webp` not in `launchAssets.ts` FILES. A36 circle: `borderWidth: 2, borderColor: L.halo` (`rgba(246,170,198,0.6)`), glow layers gone. A33 untouched. |
| P | Protected files | done | Replit's before/after SHA-256 match the Dec 7 record (Paywall.tsx 1998f21a, membership.tsx 42c1722b, membershipAccess.ts e9c35cfa); I re-hashed membershipAccess.ts from its content: e9c35cfad3ac2b32... match. |
| T | Typecheck + tests | reported | Replit: typecheck exit 0, 139/139 tests. Not re-run by me. |

Screenshots (13 JPGs, web preview 390x844) are binary; the connector cannot open them. Replit had no iOS simulator.

## Regressions found by reading the code
- None blocking.
- Small: the cover name block is about 14k taller (line height 1.05 vs 0.86, plus padding), so "THE COVER STAR" and the name sit slightly higher than the HTML. Expected trade for no clipping; check by eye on A03.
- Small: `editorialSource` returns the bundled image until preload finishes, then a `{uri}`. If a screen renders before its preload completes, expo-image can reload the same photo once (a brief flash). Only likely on the very first screens with a slow connection.

## Megan's "bunch of bugs"
Most likely the old published copy or a stale Expo Go bundle (the Dec 8 work is not published). The telltales of the new bundle: solid black behind the A03 cover, a blank cream cover on A07, no pink glow on A36.

## Suggestions
- **Test on a TestFlight build, not the published copy or Expo Go** · bundled images, real iOS text rendering and BlurView are what Apple reviews · Megan builds, no credits. **Recommended**: it is the only way to close the iOS-only items (1, 1b, 4, 8).
- Ask Megan to list her onboarding bugs by screen code (A03, A12...) with a screenshot so the next Replit round is one message · free.

Note: on Dec 8 Replit reported Task 6 (Apple purchases on iPhone) actively running. Do not send another onboarding message until it is idle.
