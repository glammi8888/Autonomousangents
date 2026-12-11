# Hard paywall (Dev Lead, Dec 11, 2026). Round 4 today, approved by Megan over the 3-round limit.

Megan, word for word: "People shouldn't access the app if they don't pay" (lessons.md Dec 11: no Close on the gate, LimitedPreview removed, expired members keep their data behind the paywall).
Skills: replit-app-store-builds, revenuecat-entitlements-gate, revenuecat-paywall, app-store-review, graphify (graphs/app).
Megan, before sending: keep the "$3.33/month" line ("This is good actually we should Keep"), so the old item 5 is dropped.
Design source check: no new screen. The gate is the existing Paywall (her approved design, already in Replit) minus Close; LimitedPreview is removed, not redrawn.

## MESSAGE TO REPLIT

Hard paywall, MAIN workspace. Approved by the owner: "People shouldn't access the app if they don't pay". Change only what is listed. Results with every changed file in artifacts/issue11/docs/2026-12-11-hard-paywall.md.

1. The gate. In app/_layout.tsx `Gate`, after the existing checks (storageError, !loaded, membership.loading, deletedAck, onboardingNeeded, !settings.name) add: if `!membership.member` (use the same member access value the tabs use, so the __DEV__ member preview still works) render ONLY the paywall, full screen, as the gate: no Stack, no tabs, no tab bar, no Toast. A non-member can never reach Home, Explore, Issue, Journal, You or any other route (focus, win, maker, reader, write, closeup, cover, pages, print deep link). When `membership.member` becomes true the app appears exactly as today, on Home.
2. components/Paywall.tsx: add one optional prop `gate?: boolean`. When gate is true, do not render the Close button and do not call onClose after a purchase or restore (the gate disappears by itself when member turns true). Everything else on the paywall stays exactly as now: cover, headline, lede, plan cards, the trial button text, the disclosure line, "Plans didn't load" + Retry, Restore purchases, Terms (EULA), Privacy.
3. components/Paywall.tsx, Yearly card: keep the per-month line (the `perMonth` Text using pricePerMonthString and the `rowPerMonth` style) EXACTLY as it is. The owner wants it kept. Paywall.tsx changes only for the gate prop in item 2 (and the __DEV__ / diagnostics long-press in items 6 and 7).
4. Remove components/LimitedPreview.tsx completely (LimitedPreview and MemberGate) and every use: app/(tabs)/index.tsx, app/(tabs)/issue.tsx, app/(tabs)/explore.tsx, app/(tabs)/journal.tsx, app/win.tsx and any other. Tab screens render their member screen directly. Remove the non-member branches that are now unreachable: the paywall redirect for Explore/Journal in components/AppTabBar.tsx, the `!memberAccess` paywall branch and the "Become a member" row in app/(tabs)/you.tsx, the paywallDue auto-open effect, the recordPaywall effect and the paywall <Modal> in app/_layout.tsx if nothing a member can do opens it. Keep the `access.lastPaywallAt` field in the saved data (no migration, no data change). Keep `openPaywall` / `closePaywall` in lib/membership.tsx as they are, even if unused.
5. Expired member: she sees the same gate. Her local data is never touched: no delete, no reset, no migration, the store keeps loading and saving as today. When she subscribes again or taps Restore purchases, everything is back.
6. __DEV__ only: keep one way to switch the member preview on from the gate (for example a long-press on the paywall cover that calls toggleDevMemberPreview), wrapped in `__DEV__` so it can never exist in a release build.
7. Crash diagnostics from today: the hidden 3 second long-press reveal must also work on the gate (long-press on the paywall headline, only when the previous session did not end cleanly, same Alert as the Home tab), because a non-member no longer sees the tab bar. Add the breadcrumb "gate.paywall" when the gate mounts.
8. Do NOT touch: lib/membership.tsx (not one line), lib/membershipAccess.ts, lib/billingTerms.ts, purchase and restore logic, onboarding screens, order and copy (components/launch/, LaunchOnboarding, lib/launchFlow.ts launchRequired), print (app/print.tsx logic, lib/printOrder.ts, api-server), app.json, package.json and the lockfile. No new copy anywhere. No new dependency.
9. Report only, change nothing: (a) a paying member opens the app with no internet: does `Purchases.getCustomerInfo()` return the cached entitlement so she gets in, or can she land on the gate? Say what the code does in each case (first launch after install offline; later launches offline; timeout after 10 s) with file:line, and what the smallest fix would be if she can be locked out. (b) If the onboarding flow ends on its own paywall step, say what its Close does now. (c) Is "Delete all my data" still reachable by a non-member anywhere (it was on the You tab)? Just report.
10. Tests: a non-member state renders only the gate paywall (no Stack, no tab bar, no Close button, Restore + Terms (EULA) + Privacy present); a member state renders the Stack and no gate; LimitedPreview.tsx does not exist and nothing imports it or MemberGate; the Yearly card still has its pricePerMonthString line and the rowPerMonth style, unchanged; lib/membership.tsx is byte-identical to before this round (compare with git). All existing tests pass or are updated only where they asserted the removed preview. Typecheck 0. `npx expo install --check` clean. Give all numbers and `git diff --stat` for lib/membership.tsx, lib/membershipAccess.ts, components/launch and artifacts/api-server.

Save everything. Don't publish.

---
## Check (Dev Lead, read in Replit after the round; results doc artifacts/issue11/docs/2026-12-11-hard-paywall.md exists = received)
| Item | Result | Evidence |
|---|---|---|
| 1 Gate: non-member sees only the paywall | done | app/_layout.tsx `if (!memberAccess) return <Paywall gate />;` after the onboarding and name checks; Stack + Toast only for members; paywall Modal, paywallDue and recordPaywall effects removed |
| 2 No Close on the gate | done | components/Paywall.tsx `{!gate ? <Pressable testID="paywall-close" ...> : null}`; buy/restore skip onClose when gate |
| 3 "$3.33/month" line kept (Megan: "This is good actually we should Keep") | done, unchanged | Paywall.tsx `perMonth` Text + `rowPerMonth` style still there |
| 4 LimitedPreview removed | done | components/LimitedPreview.tsx no longer in the components folder; Replit lists 15 screens cleaned |
| 5 Expired member: same gate, data untouched | done by design | the gate is render-only; lib/store.tsx not in the changed files |
| 6 __DEV__ member preview from the gate | done | Paywall.tsx cover long-press inside `__DEV__` |
| 7 Diagnostics reveal on the gate | done | Paywall.tsx headline 3 s long-press, breadcrumb "gate.paywall" |
| 8 lib/membership.tsx untouched | done | read again: identical to the version after the key fix (line 13 fallback only); Replit git diff --stat empty for membership, membershipAccess, components/launch, api-server |
| 10 Tests | Replit's numbers: 225/225, typecheck 0, expo install --check up to date | tests/hard-paywall.test.cjs |

Not read by me line by line: the 15 cleaned screens and AppTabBar/you.tsx after the removal (typecheck 0 covers missing imports).

Think-ahead (no change made):
- A paying member with NO internet on the very first launch after install, or whose first check takes over 10 s, lands on the gate until she is online (Retry / Restore). Later launches offline work (RevenueCat cache). A fix would touch lib/membership.tsx = Megan's OK first.
- "Delete all my data" is on the You tab, so a non-member or expired member cannot reach it. v1 has no accounts and all data is on the phone (deleting the app erases it), so 5.1.1(v) does not apply; check the privacy page does not promise in-app deletion "at any time" for everyone.
- App Review: the reviewer must start the free trial in sandbox to see the app. Put that in the Review Notes.
- Megan must Republish again before building (last "Published your App" checkpoint was 20:57 UTC, before this round).
