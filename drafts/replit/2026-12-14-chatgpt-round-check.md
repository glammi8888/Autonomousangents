# ChatGPT-directed Replit round: code check (Dev Lead, Dec 14, 2026)

Scope: Replit "ISSUE11 Final", what Megan built with ChatGPT after our page maker round 1 (Replit says commit a50ab4c to checkpoint be7855c, 40 files, 274/274 tests, not published).
Method: read-only. About 45 files read with read_app_file. No message sent to Replit, nothing published. Skills: vibe-to-pro-ui, expo-animation, react-native-best-practices, app-store-review, revenuecat-entitlements-gate, revenuecat-purchase-flow, revenuecat-troubleshooting, replit-app-store-builds, graphify (graphs/app/GRAPH_REPORT.md maps this repo's Expo starter, not the Replit app, so the files themselves are the evidence).
Landed: yes. App timeUpdated 2026-12-14T06:09Z. Telltales present: `ColdLaunchReveal` in app/_layout.tsx, lib/rewards.ts `REWARD_PACKS`, lib/backup.ts, app/future-issue.tsx.
Not provable from here: the connector has no git and can't run tests. "40 files", "274/274", "protected files unchanged" and "not published" are Replit's words. What I could check by content is marked below.
Rule note: .pipeline/lessons.md (Dec 14) logs Megan: "dont worry about those rules anymore" for actions in the magazine, chrome bubbles and guilt wording. So section B reports those three as facts only. They are not counted in the verdict. Still counted: hard paywall, Production Safety Rule, privacy accuracy.

**Verdict: NOT YET. One Replit fix round first (8 items, draft at the end), then TestFlight.** The paywall gate is intact and I found nothing that should crash at launch. But this build can (1) lock you out of your own data at launch, (2) overwrite your journal and actions with one tap, (3) send reminders far more often than the switch promises, and (4) send your goal to the AI provider, which the privacy page doesn't list. All paths under artifacts/issue11/.

## Blockers (fix before any build)

| # | What | Evidence | Why it blocks |
|---|---|---|---|
| 1 | **Launch lockout.** The new "hydration hardening" refuses to open the app if ONE saved action or journal entry is malformed. | lib/store.tsx `loadStorage`: `validActions` / `validJournal` → `throw new Error('Invalid saved records')` → app/_layout.tsx shows "We couldn't open your issue." with Retry, which runs the same check again. | No way in, forever, on that phone. Data is kept, but unreachable. Older builds' records were never checked this strictly, so your own TestFlight phone is the likeliest to hit it. |
| 2 | **"Recover from JSON" replaces all actions and all journal entries, no confirmation, no undo.** | lib/store.tsx `applyEditableBackup`: `actions: env.actions`, `journal: env.journal`. app/(tabs)/you.tsx calls it straight from the button. | Pasting an old backup deletes everything newer. User data loss. It can also lower "Actions done" and break the link between an action and its page. |
| 3 | **Reminder promise is false.** Switch says "Optional · at most once every 30 days". The 30-day limit is never applied. | lib/futureIssue.ts `canScheduleFutureIssueReminder` reads `lastReminderAt`; nothing in lib/store.tsx or lib/notify.ts ever writes `lastFutureIssueReminderAt`. lib/notify.ts `applySchedule` re-schedules "tomorrow" on every launch while the return card is not dismissed. | Open the app daily without tapping the card = a notification every day. Also the text says "A new You in 12 months edition is ready to open." but no edition exists until you assemble one. Notification accuracy (Apple 4.5.4) and trust. |
| 4 | **New AI data use, not on the privacy page.** Assembling a future edition sends your chosen goal text to the Editor server, without tapping the 11. | app/future-issue.tsx `handleAssemble`: `mutateAsync({ data: { screen: 'home', consent: true, installId, prompt } })` with the goal inside the prompt (only when AI is on and consented). | issue11.app/privacy lists each AI request one by one (the 11, page text, Focus topic, journal). This one isn't there. The "existing goals" list also offers your action texts and onboarding answers as goals, so those can be sent too. |
| 5 | **Placeholder text becomes page words.** | app/(tabs)/you.tsx `onStyleWithPack`: `words: 'Sample draft — replace with your own photo and words.'` passed to /maker when you have no cover photo. | Release check: no placeholder copy. It also has an em dash. And "Style a page for me" only opens the page maker; it does nothing with the pack. |
| 6 | **New copy you haven't approved** (you said "show me"): full list in section B. 4 strings have em dashes. | see list | Copy rule. Your call. |

## A. Our round 1 check (drafts/replit/2026-12-12-page-maker-check.md)

| Round 1 problem | Now | Evidence |
|---|---|---|
| "Become a member" card on You | **fixed** | app/(tabs)/you.tsx has no card; tests/hard-paywall.test.cjs still asserts it |
| 45 of your 71 layouts hidden | **changed, still open: 41 hidden** | lib/layouts/templateHealth.ts: L05, L06, L07 and Y10 are back. Still hidden: L10, L20 and 39 Y. The spread rule is untouched (lib/editor/planner.ts `isSpreadBalanced` still needs a photo AND text on each half). `LEGACY_LAYOUTS` still points at hidden Y18-L and Y39-R. |
| PDF throws on old pages | **changed, partly** | Print: new check before checkout (lib/pdfDocument.ts `auditIssueForPrint`, app/(tabs)/issue.tsx) with Open / Refit / Cancel, one page per try. Download PDF: lib/pdfDocument.ts `issueDocument` still throws `PdfPageError` (shown as an alert). No automatic re-layout of old pages. |
| Dead end when nothing fits | **open** | app/maker.tsx `prepare()`: same system Alert "Your words need more room", back to step 1 |
| Home logo 40 pt | **open** | app/(tabs)/index.tsx `<Wordmark size={40} />`; `HOME_MASTHEAD_HEIGHT = 118` is still only a minHeight |
| Bottom padding | **open** | components/ui.tsx `TAB_SCROLL_BOTTOM_PAD = 158` (should be 92) |
| Issue grid in book order | **open, and busier** | app/(tabs)/issue.tsx still `numColumns={4}` over `buildContactSheet`. 4 new blocks now sit above the grid (Cover row, return card, "You in 12 months" card, "Mosaic & Time machine"). |
| Watch the Editor work | **open, and changed** | lib/editor/watchEditor.ts unchanged (one whole-page fade, then only the stamp). New: components/DirectorRevealOverlay.tsx plays ON TOP at the same time: a dark scrim, an 11 "cursor" and labels ("Selecting photo", "Adjusting crop"...) that match nothing happening on the page, 4.3 s the first time. Keep now works during the reveal but is invisible until 4.05 s (`chromeOpacity`). The "Laying out page…" spinner is still there. |
| Proof marks | **open** | none in app/maker.tsx |
| "Step 1 of 2" | **open** | app/maker.tsx still "New page · Step 1 of 3", 3-part bar |
| Upload tab | **open** | app/maker.tsx tabs still `['Your saves', 'Upload', 'Words']` |
| Haptics | **open** | Another look and chips still tap twice. A skip after the stamp fires the stamp again. New: tapping Keep during the reveal calls `reveal.skip()`, which adds a Medium tap before the Success. |
| Unapproved chip lines, 4 Reader subtitles, paywall footer roles | **open** | lib/editor/watchEditor.ts, app/reader.tsx, components/Paywall.tsx: unchanged |

## B. Your standing rules (flagged, not fixed)

- **Hard paywall: intact.** app/_layout.tsx still has `if (!memberAccess) return <Paywall gate />;` before the Stack. The new launch overlay is inside the member branch only. components/Paywall.tsx `buy` / `restore` lines match the test pins character for character; Restore, Terms (EULA), Privacy and "Printed copies $29.99 each, sold separately." are there. lib/devMemberPreview.ts is still `__DEV__` only. lib/membership.tsx read in full: one entitlement (`member`), offering `default`, no new calls.
- **Onboarding: not provable.** components/launch/ has the same 7 files and tests/native-launch.test.cjs still pins 37 + 16 screens, and the gate order in app/_layout.tsx is unchanged. I can't diff the content. The fix message asks for the git diff.
- **No Polaroid on "I did it": holds.** app/win.tsx photo is full bleed, no rotate. `ACTION_EXCLUDED_LAYOUT_IDS` unchanged. The new "surprise" layouts for win pages (lib/rewards.ts pool Y34, L05, L09, L14) contain no Polaroid id. Note: a surprise layout skips the text-fit check (`addPage` with a `layoutId` doesn't plan), so a long action could fail the print check later.
- **Streaks and levels only go up: mostly.** No levels were built. Weeks ("wks") never reset. Two new ways a count can go down: Undo (by design) and a backup recovery (blocker 2).
- For information only (rule dropped Dec 14):
  - Actions in the magazine: the back-cover imprint is counts only ("40 pages · 12 active weeks · 18 actions done" in the test), never action text. **It is not wired:** lib/issuePdf.ts never passes `backProgressImprint`, and I found no switch for it in cover, reader, issue or You. So it never prints. Win → "Add to my issue" still makes an action page (as before). "Time machine" and "Lived" list actions inside the app only.
  - "Liquid Chrome": a star, a heart and a bow drawn as flat silver vector gradients (components/LiquidChromeArt.tsx). Objects, not bubbles or letters. They are not 3D renders: look at them on a phone before calling it your chrome style.
  - Return card and reminder copy: no guilt or loss wording. "if you keep going" is a soft conditional; the edition carries "Imagined · Not a prediction or a guarantee, just a hypothetical story you are trying on."

### New copy you haven't seen, word for word
(▲ = copy-rule hit)

**Home** · "Your goal" · "What are you currently manifesting?" · "Type one goal in your own words" · "Save goal" · "Later" · "Undo completion". (The prompt returns every time Home reloads until you save: "Later" isn't remembered. The saved goal is not offered on the future edition screen.)
**You did it** · "Undo" · "First win." · "N wins." · "Tap anywhere to continue" · ▲ "We couldn't add this page right now. Your win is saved — tap Add to my issue to try again."
**Issue tab** · "Welcome back · Imagined" · "You in 12 months" · "if you keep going" · "Open" · "Not now" · "Imagined" · "N saved" · "Mosaic & Time machine" · "Drop"
**Print check** · "Check your cover before printing" · "Check your back cover before printing" · "Check p.N before printing" · "Check spread p.N before printing" · "Your front cover line needs a little more room. Shorten it or pick another cover layout before printing." · "Your back cover line needs a little more room. Shorten it or pick another back cover layout before printing." · "p.N is empty." · "p.N needs a layout with more room for its words or photos." · "Spread p.N–N needs a layout with more room for its words or photos." · "Your words and photos are untouched." · "Your original words and photos are untouched." · "Open cover" · "Open p.N" · "Refit p.N" · "Refit spread p.N" · ▲ "Layout updated — tap Order my print again to recheck."
**Mosaic** · "Inside your issue" · "Time machine · Real wins" · "Memory mosaic (N)" · "Time machine (N)" · "Your mosaic starts with page 1." · "Every kept page and photo gathers here so you can zoom straight into any memory." · "No completed wins yet." · "As you complete real actions, scrub through them month by month here."
**Magazine Drop** (the button can never show: it sits in the under-40-pages screen but needs 40 pages) · "Cut N of M" · "Issue NN · Complete" · "Silent editorial preview · Tap to skip" · "Replay"
**You in 12 months** · "Imagined · {Month Year}" · "You in N months" / "You in 1 month" · "if you keep going" · "Pick a desired outcome you want to explore, or write a one-line vision. Your Editor assembles a hypothetical {Month Year} edition, clearly labeled Imagined and separate from your real printed pages." · "Saved editions" · "Your existing goals" · "Add a one-line vision" / "Or add a new one-line vision" · "e.g. Run my own sunlit studio in Lisbon" · "Spread format" · "Imagined interview" · "Day in the life" · "Assemble {Month Year} edition" · "Your Editor is assembling" · "Skip" · "Tap anywhere to skip" · "Lived (N)" · "Imagined · Not a prediction or a guarantee, just a hypothetical story you are trying on." · "Optional real-world next step" · "Edit this if you like. Confirming adds it to your action flow; only completing it counts as a win." · "Confirm as my action" · "Already in your action flow" · "Already in your action flow. No duplicate added." · "Queued for your next period. Only completing it counts as a win." · "Added as your active action. Only completing it counts as a win." · toasts "Queued as your next action" / "Set as your active action" · "Lived · Real wins & memories" · "Your original imagined edition stays untouched. Only completed actions and real memories appear here." · "Nothing lived yet." · "When you complete a real action toward this vision, or add a real photo and memory to your issue, it will gather here automatically." · "Back to Imagined" · "Reality shift · Imagined vs. Lived" · "50 / 50" · "Completed wins (N)" · "Real photos" · "Saved memories"
  - Written by the app in your voice (lib/futureIssue.ts): headlines "How {name} stopped rehearsing "{goal}" and started living it" / "A Tuesday inside "{goal}""; standfirsts "An imagined {date} Q&A. Less overnight miracle, more quiet proof that small actions add up." / "An imagined {date} day-in-the-life. What an ordinary day looks like when "{goal}" is no longer a someday."; 3 interview answers ("Honestly, my calendar before my mood...", "Waiting to feel 100% ready...", "Keep the receipts of the boring middle...") and 3 day blocks ("Coffee is hot, phone is face-down...", "A small hiccup shows up...", "You close the day with zero urge to prove anything online..."); next steps "Take one 15-minute step toward "{goal}" this week." / "Block 15 minutes on your calendar for the smallest real step toward this." / "Spend 15 quiet minutes sketching one concrete first step."
**You → Rewards & Vault** · "Rewards & Vault" · ▲ "Limited Edition Vault" (nothing is limited) · "A new pack is ready to claim." · "Slide or tap to break the silver seal." · "Every 5 real completed actions earns a permanent sticker pack for your pages." · "Open silver sleeve" · "The 11s" · "Original ISSUE11 marks and wordmarks for your pages." · "Liquid Chrome" · "Dimensional reflective silver star, heart, and bow." · "Owned" · "Ready" · "N wins" · "Claim {pack}" · "Style a page for me" · "Optional personal treats (3 · 5 · 10 wins)" · "N completed actions" · "Enjoyed" · "Mark enjoyed" · "N to go" · "Write an optional treat for yourself" · "Request a sticker" · ▲ "ISSUE11 is built by a tiny indie team. Tell us what sticker you want next — your draft stays saved on this phone (nothing is sent automatically)." · "e.g. Chrome espresso cup or tiny vintage key" · "Save local draft" · "Saved locally · unsent" · "Not sent" · toast "Pack added to your pages"
**You → Backup** · "Backup & local recovery" · "Optional editable JSON backup (separate from Apple Restore)" · "Local data" · "Apple Restore purchases restores your membership only. Use this editable JSON backup to copy or recover your local actions, journal, and saved editions on this phone." · "Generate editable backup JSON" · "Backup generated below. Copy and keep it somewhere private." · "Paste an ISSUE11 JSON backup to recover local drafts" · "Recover from JSON" · "Local data recovered." · toast "Local backup recovered" · 9 error lines in lib/backup.ts (e.g. "That text is not valid JSON. Nothing on your phone was changed.")
**Notifications** · "You in 12 months" · "Optional · at most once every 30 days" · notification: "A new You in 12 months edition is ready to open."
**Page maker** · "Add stickers" · "Stickers" · "Complete 5 real actions to claim your first permanent sticker pack in You → Rewards & Vault." · "Selected sticker · Drag on page to position" · "Smaller" · "Larger" · "Rotate -15°" · "Rotate +15°" · "Bring forward" · "Remove" · reveal labels "Selecting photo" · "Adjusting crop" · "Fitting headline" · "Flowing text" · "Setting folio" · "Finishing layout" · "· Tap to skip"
**Explore** · "Immersive feed" · "Grid" · "No images match this filter yet." · "Saved gallery · Swipe to browse" · "Tap any card for a next action" · ▲ "Turn into next action →" · "Your private Saved gallery is waiting." · "Heart any image in Explore or upload your own to browse them here."

Design changes you didn't sign off (your Dec 12 rule: flag these):
- **Explore now opens as a full-screen feed, not your grid** (app/(tabs)/explore.tsx `useState('feed')`). In feed view the "Upload your own" tile and the "What are we missing?" card are gone until you tap Grid. The feed's frame is 82% of the screen but sits under the tabs, search and chips, so it can't fit; the Grid button (right 20, bottom 20) likely sits under the 11. Look at it on TestFlight.
- The launch overlay is black with a photo, the 11 and the white logo. Your Dec 12 ask was the wordmark settling with a glossy sheen, seamless from the paper splash.

## C. Safety

| Check | Result |
|---|---|
| Protected files | components/Paywall.tsx purchase logic: unchanged (pinned lines match). lib/membership.tsx: read, nothing new. app.json: identical to our Dec 12 read (same plugins, privacy manifest, 2 photo strings, no widget). package.json: `react-native-purchases` 11.1.1, **no new package** (notifications, print, sharing, media-library, view-shot were all there on Dec 11). **Not checked:** lib/membershipAccess.ts, components/launch/ content, lib/launch*, lib/onboarding*, artifacts/api-server/. |
| New permission | None. No new Info.plist string, no new plugin. |
| New permission prompt | None at launch. lib/notify.ts `applySchedule` only reads the permission. The prompt appears only when you flip a switch in You → Notifications (`ensurePermission`), as before. |
| New network call | One: the future edition's AI request (blocker 4). It uses the existing Editor endpoint with a new payload. Nothing else new: backup, rewards, stickers and reminders are all on the phone. |
| lib/backup.ts | Exports: first name, issue title, all actions, all journal entries (full text), future editions, rewards. Not pages, photos, saves or settings. It goes into a text box on screen for you to copy. No file, no upload, no share sheet. So nothing leaves the phone unless you paste it somewhere. Recovery: see blocker 2. The name "Backup" overpromises, since pages and photos aren't in it. |
| Notifications scheduled | Same 4 as before, plus one: "You in 12 months", default off, one dated notification "tomorrow at your reminder time" when a 7-day absence was detected. Limit broken: blocker 3. New and correct: reminders for a period you already finished are skipped (`planActionReminders`), and "Delete all my data" turns the new one off too. I found no code that opens /future-issue when the notification is tapped (none in app/_layout.tsx, app/(tabs)/_layout.tsx, lib/notify.ts). |
| "Sticker request drafts" | Saved on the phone only (lib/store.tsx `saveStickerRequestDraft`). Nothing is sent, ever. So "Tell us what sticker you want next" leads nowhere: a request box nobody reads. |
| "Delete all my data" | Still wipes everything, including the new future editions, rewards and goal (same storage key). |
| Privacy page | Doesn't match on 1 point: the future edition AI request (blocker 4). Reminders: the page's wording still fits once blocker 3 is fixed. Backup: nothing leaves the phone, so no false statement, but a line helps (below). |

Privacy lines for OPS (you said OK to backup + reminders; only after the fixes land):
- Backup: "In You → Backup & local recovery, the app can turn your first name, issue title, actions, journal entries, imagined editions and rewards into text you can copy. It is made on your phone and goes nowhere unless you paste or share it yourself. It doesn't include your pages or photos."
- Reminders: no new line needed. Optional: "This includes the optional You in 12 months reminder."
- Only if you keep the AI polish (Q3): "When you assemble a You in 12 months edition: the goal or one-line vision you picked, to suggest a headline and one sentence."

## D. Test integrity

I can't diff tests, so I can't name the exact 5. What the files show now:
- **tests/hard-paywall.test.cjs: nothing weakened.** All 4 tests as on Dec 11 (gate before Stack, Paywall pins, LimitedPreview gone, no "Become a member" in You). The 4th ("lib/membership.tsx is byte-identical to git HEAD") still can't fail after a commit, as we noted.
- **tests/no-polaroid-win-flow.test.cjs: guards kept.** Full-bleed win photo, no Polaroid ids in the win flow, planner exclusion list all still asserted. One aligned line: "K02 stays available for other pages" now checks K01-L instead (K02 is hidden everywhere). Fine.
- **tests/cover-margin-win-loop.test.cjs:** aligned twice, both legitimate: "Not now" now must return Home, and the `skipLift=1` check is gone (name still mentions it). The PDF fixture (L05 + "Page N of 40.") is unchanged and passes again because L05 is visible again. **Not checked:** whether `layoutTextFits` in lib/layouts/engine.ts was loosened to get there. The fix message asks for that diff.
- **tests/win-loop.test.cjs:** not updated. "I did it -> /action-done" still passes only because the "What's next?" button routes there. Stale, not weakened.
- **New tests are mostly "the word exists in the file"** (tests/visual-audit-motion-rewards.test.cjs last test). The back-cover imprint test passes on a fixture the app never produces. Same weakness as round 1.

## E. Crash and performance risk for TestFlight

- **Native splash: untouched.** `SplashScreen.preventAutoHideAsync()` and the single `hideAsync()` in `Gate` are as before.
- **components/ColdLaunchReveal.tsx: low crash risk, but it isn't what it says.** Plain `Animated`, opacity only, `pointerEvents="none"`, hard stop at 800 ms, plays once. It is mounted only after fonts, images, storage and membership are ready (`ready` is always true there), so it is a 0.8 s black cover over a Home that is already loaded, after a paper-coloured splash: paper → black → Home. It also plays right after a purchase. With Reduce Motion on it still flashes briefly, because the setting is read after the animation starts.
- **Real launch risk = blocker 1** (lockout), not the overlay.
- **Overlays elsewhere:** FallingMarksOverlay (14 marks, native driver, skippable, once per milestone), PaperGlint, DirectorRevealOverlay (5 timers + setState, cleaned up) are safe. All use core `Animated`, not Reanimated; fine for opacity/transform.
- **Gestures: no crash, but janky.** components/StickerOverlay.tsx, LimitedEditionVault.tsx and RealityShiftCompare.tsx use `PanResponder` with a `setState` on every move. Dragging a sticker re-renders the whole page maker each frame. The app is on Gesture Handler v3 + Reanimated 4, which is the right tool. The vault's slide can fire the Success haptic several times.
- **Stickers and print:** the "11" stickers are the real 11 mark in the app but the typed text "11" in the PDF (lib/pdfDocument.ts `renderStickersHtml`), so print won't match the screen. Stickers placed on a single page are hidden if you switch to a spread, but are still saved onto both halves and will print. "Scale, rotate" are buttons in a sheet (±0.15, ±15°), not pinch.
- Before any build, per the replit-app-store-builds skill: `npx expo install --check` and `npx expo-doctor` clean (round 1 was 19/20).

## F. ChatGPT's 3 paywall findings, checked in the code

Read in full: app/_layout.tsx, components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, lib/devMemberPreview.ts, lib/billingTerms.ts, lib/useLaunchController.ts, components/YouPanels.tsx, components/AppTabBar.tsx, plus the screens listed in section A to C. Not read for callers: app/(tabs)/journal.tsx, app/focus.tsx, app/write.tsx, app/closeup.tsx, app/pages.tsx, app/weeks.tsx, app/finale.tsx, app/print.tsx, components/Editor.tsx. Line numbers are counted from the file text (the connector shows none), so treat them as about right.

| Claim | Result | Evidence | Can a real buyer be blocked? |
|---|---|---|---|
| a. `openPaywall()` sets `paywallOpen`, nothing renders it | **Confirmed. Dead state, harmless.** | lib/membership.tsx l.28 to 30 define `paywallOpen`, `openPaywall`, `closePaywall`. Nobody reads `paywallOpen`: the `<Modal>` that used it was removed from app/_layout.tsx on Dec 11 (tests/hard-paywall.test.cjs asserts no `<Modal` there). Callers of `openPaywall`: (1) lib/useLaunchController.ts `finish` after onboarding, which does nothing visible because the gate (`if (!memberAccess) return <Paywall gate />`, app/_layout.tsx) shows the paywall anyway; (2) components/YouPanels.tsx "Become a member" in the Membership panel, shown only when `!membership.member`, which a real user can never reach behind the gate (only the `__DEV__` preview can, and there the button does nothing). `closePaywall` is called once in app/_layout.tsx when access turns on. | **No.** No member-side path relies on it. "Manage membership" uses `membership.manage()` (opens Apple's subscriptions page), Restore uses `membership.restore()`. A member whose plan ends while the app is open drops back to the gate through `memberAccess`, not through `paywallOpen`. |
| b. `getCustomerInfo()` can finish before `getOfferings()`, clearing loading and showing a false error | **Confirmed.** | lib/membership.tsx `refresh` (l.32 to 59): `getOfferings()` is started but not awaited (l.42, `void ...then`). The code then awaits `getCustomerInfo()` (l.55) and `finally { setLoading(false) }` (l.59). So `loading` means "customer info arrived", not "plans arrived". components/Paywall.tsx (about l.33): `notReady = !m.loading && ordered.length === 0` shows "Plans didn't load / Check your connection and tap Retry." plus the Retry button whenever loading is false and no plans are in yet. Customer info usually comes from the SDK's cache in milliseconds; offerings need the network on a fresh launch. | **Not blocked, but shown a false error.** Plans replace the message as soon as offerings arrive (`setPackages`, l.45). Who sees it: someone who opens the app straight onto the paywall (returning non-member, expired member, an App Store reviewer on a second launch), for a fraction of a second to several seconds on a slow network. After onboarding it's unlikely, since offerings started loading at app start. Two more false-error paths in the same function: if the offerings call takes longer than the 10 s timeout (l.16 to 19) its late answer is thrown away and the user must tap Retry; and if only the trial-eligibility call fails (l.47), the catch at l.54 sets "Plans didn't load" in red under plans that loaded fine. |
| c. Lookup uses `offerings.all.default`, ignoring `offerings.current` | **Confirmed.** | lib/membership.tsx l.43: `const current = offerings.all.default;`. `offerings.current` is never read. tests/native-launch.test.cjs asserts the string `offerings.all.default`. History: on Dec 4 the code read `offerings.current`; it was changed the same day to pin the offering named "default" (drafts/replit/2026-12-04-round1-check.md item 9). | **Not today** (your offering id is `default` and it is current). If you make another offering current in RevenueCat, the app ignores it and keeps selling `default`: a price test, a sale offering or a RevenueCat Experiment would silently do nothing. If `default` is ever archived or loses its products, the SDK drops it, plans come back empty, and **everyone sees "Plans didn't load" and nobody can buy**, even with a healthy current offering. |

Also checked, fine: one purchase at a time (`inFlight`, l.74), cancel shows no error (`userCancelled`, l.82), access comes only from `entitlements.active.member.isActive` (lib/membershipAccess.ts), the listener for entitlement changes is attached (l.64), Restore is on the paywall and in You. Known and unchanged (Replit's own Dec 11 note): a paying member with no cached customer info and no network on a cold launch lands on the gate.

### Spec for Megan's explicit approval (PROTECTED files; not in the fix message below; nothing sent)
Payments code changes only with your yes on this spec, and your yes on the result before any build.

- **P1 (for claim b) · Recommended. Smallest safe fix.** lib/membership.tsx: add one state, `plansLoading`, true from the start of `getOfferings()` until it settles (success, empty, error or timeout), and return it. components/Paywall.tsx: show the existing grey placeholder rows while `m.loading || m.plansLoading`, and compute `notReady` only when both are false. Keep `loading` exactly as it is, so members still get into the app the moment their membership is known. In the same change: don't set "Plans didn't load" when only the trial-eligibility call fails (unknown eligibility already falls back to the "if eligible" wording in lib/billingTerms.ts). No copy change, no new screen, no purchase logic change. Tests: offerings slower than customer info shows placeholders, never the error; offerings failing shows the error + Retry; eligibility failing shows plans with no error.
- **P2 (for claim c) · Your call.** lib/membership.tsx l.43: `const current = offerings.current ?? offerings.all.default;`. Why: it follows whatever you mark current in RevenueCat, and still falls back to `default`. The trade-off: a change in the dashboard then goes live in the app at once, with no build and no review, so a wrong click there changes what people can buy. If you'd rather the app can never change without a build, keep today's line and treat "never archive or empty the `default` offering" as a standing rule. Either way nothing breaks today. The test line that pins `offerings.all.default` still passes with the fallback.
- **P3 (for claim a) · Later, optional.** Remove `paywallOpen`, `openPaywall`, `closePaywall`, the call in lib/useLaunchController.ts and the unreachable "Become a member" button in components/YouPanels.tsx. Pure cleanup, no user effect. Not worth touching payments and onboarding files before launch.
- Test on TestFlight after P1/P2 (sandbox): cold launch on the paywall with Wi-Fi throttled shows placeholders then 2 plans; airplane mode shows "Plans didn't load" + Retry, and Retry works when back online; buy Yearly; delete and reinstall, Restore brings you in.

## What Megan must do
Nothing in Replit yet. Don't publish this checkpoint. After the fix round passes my check: Republish → Publish to App Store (Select existing → ISSUE11) → TestFlight.

## What I need from Megan (3 questions, recommended first; plus a yes or no on P1 and P2 in section F)
1. **The new copy list above: OK as is, or tell me the lines to change?** Recommended: OK the print-check and Undo lines now; hold "Limited Edition Vault", the JSON backup wording and "Request a sticker" until you see them on TestFlight.
2. **Explore: open on your grid (recommended) or on the new full-screen feed?** Grid is your approved design and keeps Upload and "What are we missing?" visible; the feed stays one tap away.
3. **The future edition's AI headline: off for this build (recommended), or add the privacy line first?** Off = the app writes the headline itself and nothing new leaves the phone. On = OPS adds the line to issue11.app/privacy before the build.

## Suggestions
- **Do our round 2 (page maker fixes) in the same build as this fix round. Recommended:** 12 of 15 round 1 problems are still open, and each build costs 45+ minutes and a review. Effort: medium, already drafted in drafts/replit/2026-12-12-page-maker-check.md.
- Cut what leads nowhere before launch: the sticker request box, the unreachable "Drop" button, the unwired back-cover imprint, "Style a page for me". Why: reviewers and testers tap everything. Effort: small.
- Move sticker drag to Gesture Handler v3 + Reanimated shared values, save on release. Why: smooth on older iPhones. Effort: small to medium.
- Ask Replit for behaviour tests, not "the word exists" tests, on the 4 blockers. Effort: small.

## Fix message (DRAFT, NOT SENT; fix round 1 of max 3 for this feature set)
Source check: every item is a bug fix, a removal or punctuation. No screen is designed or redrawn, so no new design source is needed. Before sending: check Replit is idle; fill in Megan's answers to Q2 and Q3; save as `-SENT.md` only after Replit acknowledges.

---
ISSUE11 fix round after the Dec 14 motion + rewards work. Fixes only: no new features, no new packages, no new copy, no em dashes. Do not touch: components/Paywall.tsx purchase logic, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json. Do the items in order. For each, add one line to a new file `artifacts/issue11/docs/2026-12-14-fix-round.md`: item · done / partly / not done · files · tests.

**F1 · Never lock the owner out at launch (lib/store.tsx `loadStorage`)**
One malformed action or journal record must not stop the app from opening. Load every valid record. Move each invalid record, untouched, into a separate storage key `issue11:v1:quarantine` (through `safeSetItem`). Never delete it. Keep the "We couldn't open your issue." screen only when the whole saved blob can't be parsed. Test: a store with 1 bad action and 1 bad journal entry among good ones opens with the good ones, and the bad ones are in quarantine.

**F2 · Backup recovery must not delete anything (lib/store.tsx `applyEditableBackup`)**
Merge, don't replace. Add actions, journal entries and future editions whose `id` isn't already on the phone. Never overwrite or remove an existing record. Leave the name and issue title as they are when they are already set. Rewards: union of owned packs, keep existing treats and claims. Test: recovering an older backup leaves every newer record in place and never lowers the completed action count.

**F3 · Make "at most once every 30 days" true (lib/notify.ts, lib/store.tsx)**
When the You in 12 months reminder is scheduled, save `lastFutureIssueReminderAt`. Schedule it at most once per absence and never within 30 days of the last one, however often the app is opened. Test: 10 launches on 10 days with the card not dismissed schedule exactly 1.

**F4 · Future edition: no AI request in this build (app/future-issue.tsx `handleAssemble`)** [delete this item if the owner chose to add the privacy line]
Remove the `mutateAsync` block. `buildImaginedEdition` already writes the headline and standfirst on the phone. Test: assembling an edition makes no network call.

**F5 · Remove placeholder text (app/(tabs)/you.tsx `onStyleWithPack`)**
Don't pass a `words` param. Open the page maker with the cover photo if there is one, otherwise empty.

**F6 · Take the launch overlay off the launch path (app/_layout.tsx)**
Remove `<ColdLaunchReveal />` and its import from app/_layout.tsx. Keep the component file. It comes back when the owner's splash design file is attached. Update the test that expects it.

**F7 · Punctuation only, 3 strings (no other wording change)**
- app/win.tsx: "We couldn't add this page right now. Your win is saved. Tap Add to my issue to try again."
- app/(tabs)/issue.tsx: "Layout updated. Tap Order my print again to recheck."
- lib/rewards.ts `STICKER_FOUNDER_NOTE`: "ISSUE11 is built by a tiny indie team. Tell us what sticker you want next. Your draft stays saved on this phone (nothing is sent automatically)."

**F8 · Stickers print as shown (lib/pdfDocument.ts, lib/issuePdf.ts, app/maker.tsx)**
a. In the PDF, draw the `11-mark-ink` and `11-mark-white` stickers with the same `eleven-mark.png` image the app uses (embed it like the logos), not the typed text "11".
b. When the chosen layout is a spread, save no stickers (the overlay is hidden there), so nothing invisible prints.
c. Test: for each of the 7 stickers, the PDF element uses the same artwork, centre, size ratio and rotation as `StickerOverlay`.

[If the owner chose the grid for Explore: app/(tabs)/explore.tsx `useState<'feed' | 'grid'>('grid')`.]

**Finish**
Typecheck 0. ALL app tests pass: paste the count and every failure. Paste `npx expo install --check` and `npx expo-doctor`. Paste `git diff a50ab4c..HEAD --stat` for: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts, app/onboarding*, components/launch*, lib/launch*, lib/onboarding*, artifacts/api-server/, app.json, package.json, lib/layouts/engine.ts, and `git diff a50ab4c..HEAD -- artifacts/issue11/tests` so the changed assertions are visible. Expected: no protected file in the list.

Save everything. Don't publish.
---
