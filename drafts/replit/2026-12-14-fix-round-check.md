# Dec 14 fix round: code check (Dev Lead, Dec 14, 2026)

Sent text: drafts/replit/2026-12-14-fix-round-SENT.md (fix round 1 of 3). Replit results: artifacts/issue11/docs/2026-12-14-fix-round.md (says all 8 items done).
Method: read-only, 13 files read with read_app_file, only the files each item names. Skills: vibe-to-pro-ui, revenuecat-purchase-flow, revenuecat-entitlements-gate, expo-animation, react-native-best-practices, replit-app-store-builds, graphify (graphs/app maps this repo's starter, so the Replit files are the evidence).
Landed: yes. App timeUpdated 2026-12-14T08:18Z (after the send). Telltales: `plansLoading` (lib/membership.tsx), `QUARANTINE_KEY` (lib/backup.ts), `shouldRenderColdLaunchReveal` (components/ColdLaunchReveal.tsx).
Line numbers are counted from the file text (the connector shows none): treat them as about right. All paths under artifacts/issue11/.
Not provable from here: I can't run tests or git. Counts and diffs below are what Replit pasted.

**Verdict: 6 done, 2 partly (F1, F3). P1 is exactly the approved change and waits for Megan's OK. Don't build yet:** the two partly items, 3 Expo version mismatches and the page maker round 2 go into one build.

## Results

| Item | Status | Evidence |
|---|---|---|
| F1 launch lockout | **partly** | Done: lib/store.tsx l.126 to 135 loads valid records and sends bad ones to `issue11:v1:quarantine` (lib/backup.ts `partitionSavedRecords`, `appendQuarantinedRecords`). Still open: (1) l.136 to 138 still throws `Invalid saved pace`, so one bad pace value still locks the app. (2) l.128 to 133 the quarantine write is not awaited (`void ... .catch(() => {})`); if it fails, the next save drops the bad records for good. (3) l.349 "Delete all my data" removes only `issue11:v1`, so quarantined journal and action records survive a delete. |
| F2 backup merge | **done** | lib/backup.ts `mergeEditableBackup` adds only unknown ids, keeps name and title when set, unions packs, keeps treats and claims. lib/store.tsx l.986 to 1007 uses it. The test imports the real function. |
| F3 30-day reminder | **partly** | The limit is now true: lib/notify.ts `shouldScheduleFutureIssueReminder` + the callback in lib/store.tsx l.215 to 220 write `lastFutureIssueReminderAt`. But that write re-runs the effect (l.223 lists it as a dependency), `applySchedule` starts with `cancelAllScheduledNotificationsAsync()`, and the reminder is no longer due. **So it is cancelled about a second after it is set, and never arrives.** The test re-implements the rule inside the test, so it couldn't see this. |
| F5 placeholder text | **done** | app/(tabs)/you.tsx `onStyleWithPack` (about l.118): no `words` param, cover photo if there is one, else empty. |
| F6 launch reveal | **done** | components/ColdLaunchReveal.tsx: shell `backgroundColor: C.paper`, 11 mark tinted `C.ink`, ink wordmark, photo layer at 16% over paper (no dark frame). `useReducedMotion()` read before the first frame, returns null unless it is exactly `false`. app/_layout.tsx `Gate` calls `suppressColdLaunchReveal()` on the storage error, deleted, onboarding, first name and paywall branches, so it can't play after a purchase or a restore. One `preventAutoHideAsync`, one `hideAsync`, unchanged. Opacity only, native driver, `pointerEvents="none"`, 800 ms hard stop. Not verified: whether app.json sets a splash image (protected file, not re-read). Test is weak: it copies the helper into the test and checks strings. Megan judges the feel on TestFlight. |
| F7 punctuation | **done** | app/win.tsx `handleKeep` error line, app/(tabs)/issue.tsx `showToast('Layout updated. Tap Order my print again to recheck.')`, lib/rewards.ts `STICKER_FOUNDER_NOTE`. No em dash left in the 3 strings. |
| F8 stickers print as shown | **done** | lib/pdfDocument.ts `renderStickersHtml` draws both 11 stickers from the `mark` image, lib/issuePdf.ts embeds `eleven-mark.png` and passes it, `issueDocument` skips stickers on spread pages, app/maker.tsx `keep` saves no stickers on a spread. The test runs the real PDF functions. Not re-read: components/StickerOverlay.tsx base size (the test assumes 18% of page width). |
| P1 paywall loading | **done, exactly the approved change** | See below. |

## P1, line by line (lib/membership.tsx, components/Paywall.tsx)

| Approved point | Result | Where |
|---|---|---|
| `plansLoading` state, returned next to `loading` | yes | membership.tsx l.25, l.96 |
| true from the start of `getOfferings()`, false as soon as the result is in, before the eligibility call | yes | l.43, l.48 |
| false when the store isn't available | yes | l.34 |
| `loading` unchanged | yes | l.24, l.64 |
| no error when only trial eligibility fails | yes | l.50 to 58 (own try/catch, no `setError`) |
| error still set when offerings fail or come back empty | yes | l.49, l.59 |
| placeholders while `loading || plansLoading` | yes | Paywall.tsx l.79 |
| "Plans didn't load" only when both are false and no plans | yes | Paywall.tsx l.33 |
| loaded plans stay during a refresh (our addition) | yes | Paywall.tsx l.79: placeholders only when `ordered.length === 0` |
| `offerings.all.default` unchanged | yes | membership.tsx l.45 |
| purchase, restore, gate, entitlement logic unchanged | yes | `transact` l.74 to 91, `buy` / `restore` Paywall.tsx l.35 to 36, lib/membershipAccess.ts not in the diff |
| no copy change | yes | every string in both files matches the Dec 14 morning read |

One note, no change asked: the outer catch (membership.tsx l.63) also sets `plansLoading` false. It is needed if the SDK setup itself throws. Side effect: if the customer info call fails while plans are still loading, "Plans didn't load" can show until the plans arrive. That needs customer info to fail and plans to succeed on the same launch, which is rare, and the plans still replace the message. Not worth another change to payment code before launch.

### For Megan: the P1 change in plain words
1. The app now knows the difference between "your membership is known" and "the plans have arrived".
2. While the plans are still on their way, the paywall shows the two grey placeholder rows, not "Plans didn't load".
3. "Plans didn't load" + Retry shows only when the plans really failed or came back empty.
4. If only the free-trial check fails, the plans stay on screen with no red error.
5. Nothing else changed: same prices from Apple, same buy and Restore, same words, same links. 2 lines in the paywall screen, about 14 in the membership file.

The exact changed lines:

```diff
components/Paywall.tsx
-  const notReady = !m.loading && ordered.length === 0;
+  const notReady = !m.loading && !m.plansLoading && ordered.length === 0;
-        {m.loading ? (
+        {(m.loading || m.plansLoading) && ordered.length === 0 ? (

lib/membership.tsx
+  const [plansLoading, setPlansLoading] = useState(available);
-    if (!available) { setLoading(false); setError("Plans didn't load. Check your connection and try again."); return; }
+    if (!available) { setLoading(false); setPlansLoading(false); setError("Plans didn't load. Check your connection and try again."); return; }
+      setPlansLoading(true);
         setPackages(plans);
+        setPlansLoading(false);
         if (!plans.length) setError("Plans didn't load. Check your connection and try again.");
-        const results = await timeout(Purchases.checkTrialOrIntroductoryPriceEligibility(plans.map(p => p.product.identifier)));
-        ... (same 6 lines that read the result) ...
-      }).catch(() => { setError("Plans didn't load. Check your connection and try again."); });
+        try {
+          const results = await timeout(Purchases.checkTrialOrIntroductoryPriceEligibility(plans.map(p => p.product.identifier)));
+          ... (same 6 lines, indented) ...
+        } catch { /* Unknown eligibility is handled by billingTerms; keep loaded plans without error. */ }
+      }).catch(() => { setPlansLoading(false); setError("Plans didn't load. Check your connection and try again."); });
-    } catch { setError("Plans didn't load. Check your connection and try again."); }
+    } catch { setPlansLoading(false); setError("Plans didn't load. Check your connection and try again."); }
-  return { member: hasMembership(info), info, plan, packages, eligible, loading, ready, busy, error, refresh, ...
+  return { member: hasMembership(info), info, plan, packages, eligible, loading, plansLoading, ready, busy, error, refresh, ...
```

Test on TestFlight (sandbox) after the build: open straight onto the paywall on slow Wi-Fi (grey rows, then 2 plans, never the error); airplane mode ("Plans didn't load" + Retry, Retry works back online); buy Yearly; delete, reinstall, Restore.

## What Replit pasted

- **Tests:** typecheck 0. 282 tests, 281 passed, 1 failed: `lib/membership.tsx is byte-identical to git HEAD` (tests/hard-paywall.test.cjs). Replit says it fails only because the P1 change wasn't committed yet and passes after the checkpoint. Plausible, not proven. Round 2 asks for a full green run.
- **The 3 P1 tests** run a copy of `refresh()` written inside the test against a mocked `Purchases`, not the real file. Replit said so in the doc (node:test can't import React Native modules). So they prove the design, not the file. My line-by-line read above covers the file.
- **`npx expo install --check`: 3 mismatches.** expo 58.1.2 (expected ~58.1.3), expo-router 58.0.35 (expected ~58.1.0), expo-file-system 58.0.17 (expected ~58.0.18).
- **`npx expo-doctor`: 19/20**, same 3 packages. Build 3 crashed at launch on a version mismatch, so this is fixed before any build (replit-app-store-builds rule 5). In round 2 as item C4.
- **Protected-files diff since a50ab4c:** components/Paywall.tsx 4 lines, lib/membership.tsx 27 lines, lib/layouts/engine.ts 50 lines. Zero in lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json, package.json. The Paywall and membership counts match the P1 diff exactly. engine.ts: only the count was pasted, not the diff (round 2 item C3 asks for it).
- **Changed assertions:** 5 existing tests aligned to the new flows (win loop, Polaroid, page screen, UI pass). Same list as my Dec 14 morning check. Nothing weakened on the paywall.

## Blockers before a build
1. F1: bad pace value still locks the app; quarantine can be lost; "Delete all my data" leaves quarantined records.
2. F3: the You in 12 months reminder never arrives.
3. Expo versions: 3 mismatches.
4. Megan's OK on the P1 diff above.

## What Megan must do
Read the P1 summary above and say yes or no. Nothing in Replit. Don't publish this checkpoint.

## Suggestions
- **Paywall footer links for VoiceOver (recommended):** Restore purchases, Terms (EULA) and Privacy have no `accessibilityRole`. What: add role "link". Why: screen readers announce them as plain text, and reviewers check the paywall. Effort: 3 lines, but the file is protected, so it needs Megan's yes. I left it out of round 2.
- A way to bring a page backup back from inside the app (round 2 adds the backup and a restore function, no button). Needs a line of copy and a place in You. Effort: small.
- The "Drop" button on the Issue tab still can't show (it sits in the under-40 screen but needs 40 pages). Moving it to the 40 of 40 screen is a design call. Effort: small.

## Round 2 message
Sent text: drafts/replit/2026-12-14-page-maker-round2-SENT.md (page maker round 2 of 3 + fix round corrections C1 to C4). See .pipeline/lessons.md for the send and acknowledgement line.
