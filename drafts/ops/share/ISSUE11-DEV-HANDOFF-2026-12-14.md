# ISSUE11 · developer handoff (Dec 14, 2026)

For the developer joining to make ISSUE11 launch and deployment ready. What is true today, what broke before, and what is open. No secrets are in this document; ask Megan (the owner) for access by invitation.

## 1. What the app is
- ISSUE11 is an iPhone subscription app: you make your own personal magazine from the life you want, and can order it in print.
- Stack: Expo SDK 58.1, React Native 0.88.2, expo-router, Reanimated 4.7.1, Gesture Handler, react-native-purchases 11.1.1 (RevenueCat). A small Node API server handles print (Lulu + Stripe) and the AI "Editor" endpoint.
- Built and hosted in Replit, project "ISSUE11 Final". App code: `artifacts/issue11/`. Server: `artifacts/api-server/`.
- Built for the App Store with Replit's "Publish to App Store" (Expo Launch). There is no EAS project and no expo-updates, so every fix is a new build plus App Review.
- Bundle ID: `app.replit.issue11`. Version 1.0.0. Six TestFlight builds so far. Not submitted to App Review yet.
- No user accounts. Data lives on the phone (AsyncStorage key `issue11:v1`). "Delete all my data" wipes it.

## 2. Access (ask Megan; invitation only, never shared passwords)
| System | Role to ask for |
|---|---|
| Replit, "ISSUE11 Final" | Collaborator |
| App Store Connect | Developer (not Admin) |
| RevenueCat | Your own seat |
| Stripe, Lulu | Only if print work needs it |

Never paste keys or tokens into chat, email, commits or docs. Refer to them by variable name.

## 3. Payments: under strict change control
Any change to these needs Megan's explicit yes on the spec before, and on the result before a build:
`lib/membership.tsx` · `lib/membershipAccess.ts` · `components/Paywall.tsx` (purchase logic) · onboarding (`components/launch/`, `components/LaunchOnboarding.tsx`) · `artifacts/api-server/src/print/` · `app.json`.

How it works today:
- Hard paywall. `app/_layout.tsx`: `if (!memberAccess) return <Paywall gate />`. Non-members only ever see the paywall. No free preview.
- RevenueCat entitlement id `member`, offering `default` with Yearly ($39.99) and Monthly ($9.99). `hasMembership = info?.entitlements.active.member?.isActive === true`.
- The code reads `offerings.all.default` on purpose (owner decision Dec 14: no dashboard change should go live without a build). Never archive or empty the `default` offering.
- Apple Small Business Program is active (15% commission).

Known paywall findings (two independent audits agreed, Dec 14):
1. `paywallOpen` / `openPaywall()` is dead state. Nothing renders it. Cleanup later.
2. `loading` clears when customer info returns, before offerings settle, so "Plans didn't load" can flash on a cold launch. Fix approved and sent to Replit Dec 14 (a `plansLoading` state; plans already on screen stay during a refresh). Not yet verified in code.
3. TestFlight on iOS 27.x: the first sandbox purchase can loop on the Apple ID prompt. This is an Apple sandbox bug, not ours. Workaround for testers: grant the `member` entitlement in RevenueCat; it applies after the ~5 minute CustomerInfo cache. Purchase and Restore still need proving on a device without the bug before submission.

## 4. Build rules that each cost a failed build or a crash
1. **Replit Secrets do not reach the iPhone build.** Launch does not inline `EXPO_PUBLIC_*`. Public client values live in `app.json` → `expo.extra`, read as `process.env.EXPO_PUBLIC_X || Constants.expoConfig?.extra?.x`. Public values only (RevenueCat `appl_` key, Supabase URL and publishable key, API domain). A test blocks secrets in `extra`.
2. **The paywall never works in the Replit preview** (store is off on web and Expo Go). "Plans didn't load" there is expected. Test purchases only on TestFlight.
3. **In the Launch wizard always pick "Select existing → ISSUE11 · app.replit.issue11".** "Create new" makes a duplicate App Store record. Never delete an App Store Connect record.
4. **Launch can't sign app extensions.** No widget in v1.
5. **Versions must match Expo exactly.** Build 3 crashed at launch on a react-native mismatch. Before every build: `npx expo install --check` and `npx expo-doctor` clean. react-native-purchases is pinned to 11.1.1 (12.0.0 failed pod install). `buildReactNativeFromSource: true` is set.
6. **Launch builds from the published checkpoint.** Republish first, then Publish to App Store. Builds take 45+ minutes.
7. **Native-only bugs the preview hides:** display text with lineHeight below font size gets clipped on iPhone; full-bleed photos must cover the home-indicator area; a crash inside an Objective-C module bypasses the ErrorBoundary (validate arguments to AsyncStorage in JS). A global error handler with `recordError` is in `app/_layout.tsx`.

## 5. State of the code today
Three waves of change since TestFlight build 6, none in a build yet:
1. **Round 1, page maker (Dec 13).** The Editor lays out pages from templates; text fit; a template health filter. Code check found it partly done. Report: `drafts/replit/2026-12-12-page-maker-check.md` in the ops repo.
2. **Owner + ChatGPT round (Dec 14, ~40 files).** "You in N months" editions, motion components, sticker rewards and a vault, Undo on wins, print preflight, a JSON backup. Code check: `drafts/replit/2026-12-14-chatgpt-round-check.md`.
3. **Fix round (sent Dec 14, Replit working on it).** Results doc in the app: `artifacts/issue11/docs/2026-12-14-fix-round.md`. Items: no launch lockout on one malformed saved record (quarantine instead); backup recovery merges and never deletes; the 30-day reminder limit is real; launch reveal made seamless; stickers print as shown; the approved paywall loading fix.

Open after that (owner decisions already made):
- Page maker: when content doesn't fit, continue on a second page automatically. Old pages are re-laid out with all content preserved and the original record kept as a recoverable backup.
- 41 of the owner's 71 launch layouts are hidden by the health filter (a spread rule is too strict). Home logo should be ~118 pt (it is 40). Home bottom padding too large. Issue grid should be in book order so spreads never split. "Watch the Editor work" should build the page step by step. Download PDF still throws on pages saved before Round 1.
- Sticker drag uses `PanResponder` with a state update per move (janky). Should move to Gesture Handler + Reanimated shared values.
- The "You in 12 months" AI headline uses the server's `home` screen rules, which ask for action suggestions, so headlines may read like to-dos.

Not verified by us: Replit reports "274 of 274 tests pass" and "protected files unchanged". Our reviewer could read files but not run tests or `git diff`. Please run both yourself first.

## 6. Privacy and review
- Privacy page: issue11.app/privacy (updated Dec 14). It lists each AI request one by one. Any new data leaving the phone needs a line there before the build.
- AI: requests go through our server to the model, only with AI on and consent given; nothing is logged or stored. The app never names the AI provider.
- App Privacy labels are published. The App Review note is drafted (hard paywall; print is live and reviewers may order).

## 7. The ship bar (owner's rule: submit only when all 8 pass)
1. First 5 minutes feel premium: onboarding → paywall → first page → Keep.
2. Zero crashes on all 5 tabs (TestFlight).
3. Every page reads as an indie magazine: no cut text, no empty frames, faces never cropped.
4. One clear action per screen; no repeated buttons.
5. Purchase + Restore proven on an iPhone without the iOS 27 TestFlight bug.
6. 3 to 5 real testers use TestFlight with no help; top hesitations fixed.
7. Marketing promises only what the app does today.
8. The owner says "I'm proud of this."

Target: submit around Dec 19 to 20. Apple reviews are slower Dec 20 to 26.

## 8. Working agreements
- **One party changes code at a time.** Today three can: the Replit Agent, ChatGPT (directed by the owner) and you. Say when you start and stop, so work isn't overwritten.
- The owner publishes, builds and submits. Nobody else does.
- The owner is a non-developer founder. Explain in plain words, recommend one option with the reason.
- Onboarding is locked: no screen, order or copy changes without her OK.
- New user-facing copy needs her OK, word for word. No em dashes in copy.

## 9. First things worth doing
1. Run the test suite and `git diff` on the protected files against the last TestFlight build. Tell the owner what Replit's claims look like in reality.
2. Verify the approved paywall loading fix and prove purchase + Restore on a clean device.
3. Run `npx expo install --check` and `npx expo-doctor`.
4. Decide with the owner whether to stay on Replit's Launch or move to EAS for builds and over-the-air updates (after v1.0, unless Launch blocks you).
