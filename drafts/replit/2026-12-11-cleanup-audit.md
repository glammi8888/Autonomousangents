# Code cleanup audit, read-only (Dev Lead, Dec 11, 2026)

Megan: "if some parts of the code need to be cleaned up we should do it". Nothing changed, nothing sent to Replit for this. Source: my own read of the files on Dec 11 (after the key fix rounds) + Replit's read-only inventory (grep + tsc, 21:10 UTC). Paths are under artifacts/issue11 unless noted. Skills: vibe-to-pro-ui, react-native-best-practices, graphify (graphs/app).

**Verdict: nothing here can cause a crash or a rejection. Nothing to clean before submit.** Cleaning now would add risk to a build that is not yet proven on TestFlight. Recommend one cleanup message in the v1.0.1 update, after approval.

## Before submit
None. (The only release blockers are the ones already in work: paywall plans on TestFlight build 5 and the non-member tab crash.)

## v1.0.1 update (one batched Replit message)
| # | File:line | What it is | Risk | Note |
|---|---|---|---|---|
| 1 | plugins/withIssue11Widgets.js:1-704 | Widget config plugin, not in app.json since "no widget for v1" | safe | Keep if widgets return in v1.1; otherwise delete. Decide with the widget plan. |
| 2 | lib/widgets.ts:1-38, lib/widgetSnapshot.ts:1-86, lib/store.tsx:9, 240-250, 354 | Widget sync still runs on every store change but returns at once (WIDGETS_AVAILABLE = false). lib/widgets.ts:15 still names NativeModules.Issue11Widgets behind the flag | safe | Dead work per render, no native call. Remove the store effect or keep it with the plugin (same decision as 1). Tests: tests/widgets.test.cjs, pro-ui-round.test.cjs:89-99, grok-round.test.cjs:86 |
| 3 | components/KeyboardAwareScrollViewCompat.tsx | File nothing imports | safe | delete |
| 4 | lib/onboardingContent.ts | File nothing imports | touches onboarding (data only, unused) | delete after a check that no test reads it |
| 5 | app/_layout.tsx:91, 163 `FirstName` | Old first-name screen; only reachable if onboarding is done and the name is empty | touches onboarding flow | Keep as a safety net or restyle; it is not Megan's design. Ask Megan in v1.0.1 |
| 6 | components/LimitedPreview.tsx:15 (used by app/(tabs)/index.tsx:57, issue.tsx:44, win.tsx:23, MemberGate :67) | The non-member Home/Issue screen. Megan, build 4: "those are not the screens I designed" | product decision | Not dead code. Needs Megan's call (logic first): non-member sees her Home read-only behind the paywall, LimitedPreview retired |
| 7 | lib/membership.tsx:33, 46, 54, 58, 70, 85 | "Plans didn't load. Check your connection and try again." written 6 times; the no-key case and the empty-offering case show the same text | PROTECTED (membership) | One constant, only with Megan's OK. Useful extra: a TestFlight-only reason code (RC-1..4) |
| 8 | lib/safeStorage.ts:78 safeMultiSet, :136 sanitizeHeaders (exported), safeMultiGet, safeMultiRemove, clearInvalidNativeCalls | New today, exported but unused outside the file | safe | Keep until the crash is proven fixed, then trim |
| 9 | lib/breadcrumbs.ts + reveal in components/AppTabBar.tsx (Home long-press) and app/(tabs)/you.tsx footer | Crash diagnostics added today | safe | REMOVE or hide behind a build flag once the crash is solved: a hidden gesture should not ship forever |
| 10 | tests/build4-safety.test.cjs (display text test) | Whitelists whole files (components/ui.tsx, app/(tabs)/index.tsx, components/PaceSheet.tsx) and only sees fontSize + lineHeight on the same line | safe | Tighten so a new unguarded headline in those files fails |
| 11 | components/launch/kit.tsx:26 `ABS`, Editor.tsx:369-370, app/write.tsx:105-106 | Hand-written absolute-fill objects next to StyleSheet.absoluteFill | safe | Use one |
| 12 | app/cover.tsx:380, app/maker.tsx:465, app/pages.tsx:214, app/action-done.tsx:427 | Same fixed bottom bar style 4 times | safe | One shared style |
| 13 | "Issue 01" padding + toLocaleDateString('en-US') in 12+ places (lib/issuePdf.ts:149, lib/winLoop.ts:183, 242, components/LimitedPreview.tsx:23-24, StoryShareSheet.tsx:263, YouPanels.tsx:166, 203-210, 233, launch/MagazineCover.tsx:41, 117, app/cover.tsx:89-90, 184, app/weeks.tsx:44, 48, app/focus.tsx:83) | Duplicated formatting | lib/issuePdf.ts feeds print: careful | One `issueLabel()` / `issueDate()` helper; print output must stay byte-identical |
| 14 | components/launch/kit.tsx:160-161 SCRIMS.soft = SCRIMS.bottom; kit.tsx `Glass` prop `strong` unused; kit.tsx:2 useWindowDimensions unused | Leftovers | touches onboarding kit (style helpers only) | tidy, no visual change |
| 15 | Unused locals (tsc --noUnusedLocals): app/(tabs)/explore.tsx:14, :100; app/reader.tsx:6; components/LimitedPreview.tsx:21; components/launch/Build.tsx:244; lib/editor/planner.ts:32; + 26 unused default React imports | Dead locals | safe | remove |
| 16 | 96 exports never imported (largest: components/StoryShareSheet.tsx:48 StoryShareCard, lib/layouts/fontMetrics.ts tables :7-208, lib/layouts/engine.ts:128, 159, 182, 252, 840, 897, components/Editor.tsx:57 Pulse11, lib/pace.ts:108, lib/stageRhythm.ts:32) | Mostly used inside their own file or by tests; `export` is just too wide | layouts feed the print PDF: careful | Drop `export` only; delete nothing in lib/layouts without the PDF tests |
| 17 | components/AppTabBar.tsx `router.replace(...)` fallback branch | Never runs: (tabs)/_layout.tsx always passes onNavigate | safe | remove |
| 18 | components/ErrorFallback.tsx:36 console.error | The only console call in shipping code | safe | fine to keep |
| 19 | package.json devDependencies never imported: @expo-google-fonts/inter, expo-glass-effect, expo-system-ui, zod, zod-validation-error, @stardazed/streams-text-encoding, @ungap/structured-clone | Unused packages; expo-glass-effect and expo-system-ui are native and get linked into the app | safe, but changes the native build | Remove in v1.0.1 with a fresh expo-doctor run. NOT babel-plugin-react-compiler (app.json reactCompiler: true uses it) |
| 20 | package.json:13-56 | 25 native modules sit under devDependencies instead of dependencies | safe today (build 4 linked them all) | Move to dependencies in v1.0.1 so a stricter builder never drops them |
| 21 | app.json ios.bundleIdentifier com.issue11.app / android.package | Launch signs app.replit.issue11 whatever app.json says | safe, confusing | Leave for v1.0; align with a note in replit.md later |
| 22 | assets/: 30 unreferenced files, 9.05 MB of 33.16 MB | Ship inside the app only if required by code; unreferenced ones are not bundled | safe | delete after a grep per file |
| 23 | attached_assets/: 875 unreferenced files, 311 MB | Design sources and old exports in the Replit workspace, not in the app | safe | Do NOT bulk delete: Megan's design SOURCE files live here (Dec 9 rule). Archive only what she confirms |
| 24 | lib/files.ts:90 fetch(uri) | Web-only branch | safe | keep (web preview) |

## Good news
- 0 TODO / FIXME / HACK, 0 console.log, 0 debugger in shipping code.
- Every package under `dependencies` is used. Haptics live in one helper (components/ui.tsx:14-15).
- expo install --check: up to date. expo-doctor: 20/20 (Replit, Dec 11).

## Recommendation
One v1.0.1 message, in this order: 20 (dependencies), 19, 1+2 (with the widget decision), 3, 15, 17, 11, 12, then 9 once the crash is closed. Items 5, 6 and 7 wait for Megan (design and protected files).
