# Grok app review: triage against today's code (Dev Lead, Dec 10, 2026)

Input: `drafts/replit/grok-review/2026-12-09-grok-app-review-fixes.pdf` (44 items, written Dec 9 about 6pm PT, before the HTML rebuild, maker fixes, AI-tells round, round 3 and today's copy round).
Method: read-only. Replit files read with `read_app_file` (replId 5ab9cbce…cafc) on Dec 10. No Replit message, no `ask_question`, nothing published. Two read-only GETs to the published API (`/api/healthz`, `/api/print/config`). Skills: app-store-review, react-native-best-practices, ui-ux-pro-max, graphify (graphs/app/GRAPH_REPORT.md covers the repo's starter only, not the Replit app), claude-api (model id check).
Paths are relative to `artifacts/issue11/` unless they start with `artifacts/api-server/`, `docs/` or `.replit`.

**Counts: 5 fixed already · 19 valid (next Replit round) · 17 need Megan · 3 wrong or not applicable.**

## 1. All 44 items

| # | Grok's point | Status | Evidence | Our action |
|---|---|---|---|---|
| 1 | Dec 9 editor, engagement and templates weren't in the repo | FIXED ALREADY | `app/maker.tsx` `TemplateStripTile` + `maker-template-strip` + `LayoutGallerySheet` (SectionList); checked in `2026-12-10-maker-fixes-check.md`, `ai-tells-check.md`, `round3-check.md` | None. This triage is the second review Grok asked for |
| 2 | No iPhone/TestFlight testing yet | NEEDS MEGAN | Device-only: StoreKit sandbox, Restore, PDF share, icons, widgets, notifications, Delete all my data | Megan's TestFlight pass (`2026-12-09-testflight-submit-STEPS.md`) |
| 3 | Print promised but off | NEEDS MEGAN (her setup, option A) | `.replit`: `PRINT_ENABLED = "true"` only under `[userenv.development]`. Published API: `GET /api/print/config` returns **404** (healthz 200), so the deployment predates the print routes | Megan: live Stripe, live Lulu, production Secrets, then republish (`2026-12-09-print-live-READY.md`). No code change |
| 4 | Privacy labels need updating | NEEDS MEGAN (enters in ASC) | `app.json` privacy manifest present; print + AI + RevenueCat data flows (section 4) | Paste section 4 answers in App Store Connect |
| 5 | Privacy policy says rate limits are "in memory" | NEEDS MEGAN (privacy wording) | `docs/app-privacy-policy-draft.md`: "short-lived rate limits in memory". Code: `artifacts/api-server/src/lib/editorLimits.ts` `SharedEditorLimits` stores sha256-hashed install and IP keys in Postgres table `editor_rate_limits`, expiring after about a day | Megan's call 3 |
| 6 | AI server may not be deployed; model id unverified | NEEDS MEGAN (publish) | `routes/editor.ts`: `model: "claude-haiku-5-5"` is a valid current id (claude-api skill model table) and `thinking: {type:"disabled"}` is accepted on Haiku 5.5 at its default `medium` effort. `.replit` `deploymentTarget = "vm"`. Published API lacks `/api/print/config` (404), so it also predates the new Editor schema (`screen: "ideas"/"page"`). MANUAL CHECK: Replit's AI proxy (`AI_INTEGRATIONS_ANTHROPIC_BASE_URL`) serves that model | Megan republishes after her print Secrets (one publish covers both) |
| 7 | "Founding member price" hardcoded | NEEDS MEGAN | `lib/billingTerms.ts` `termsFor`, free-trial branch: `` `${perMonth}/month after the free trial · Founding member price` `` (annual plan only) | Megan's call 1 |
| 8 | "Thank you" shows even if no email opened | VALID | `app/(tabs)/explore.tsx` `sendFeedback` swallows `openURL` errors (`.catch(() => {})`); `app/(tabs)/you.tsx` sets `setSent(true)` right after calling it | Next round, item 1 (fallback line = call 2) |
| 9 | "sorted into boards by your Editor" (no AI involved) | NEEDS MEGAN (copy) | `explore.tsx`: "Your saves, sorted into boards by your Editor." Boards group by `s.topic` on the phone | Megan's call 2 |
| 10 | Journal squeezed with keyboard open | VALID | `app/write.tsx` hero `height: 320` fixed, RN `KeyboardAvoidingView` + a tall bottom bar | Next round, item 2 |
| 11 | Journal saves on every keystroke | VALID | `write.tsx` `onChangeText` calls `persist(value, photo)` directly, so the 600 ms debounce never helps; `lib/store.tsx` writes the whole `JSON.stringify(data)` on every change. No flush on background | Next round, item 3 |
| 12 | Heart fills only after download | VALID | `lib/store.tsx` `toggleSave` awaits `persistPhoto(remote)` before `setData` | Next round, item 4 |
| 13 | Explore scroll loops the same images | VALID | `explore.tsx` `pool[i % pool.length]`, `count` grows by 40 forever, plain `ScrollView` | Next round, item 5 |
| 14 | Swipe-down discards the page silently | VALID | `app/_layout.tsx` maker is `presentation: 'modal'`; `app/maker.tsx` has no `beforeRemove` / dismiss guard; Close calls `router.back()` | Next round, item 6 (dialog words = call 2) |
| 15 | Photos saved at full size | VALID | `lib/files.ts` copies the original file (`quality: 1` / `0.9`, no resize) | Next round, item 7 (keep print resolution) |
| 16 | Launch spins up to 10 s if RevenueCat is slow | NEEDS MEGAN (rule 4, payments) | `lib/membership.tsx` `timeout(…, 10000)`; `_layout.tsx` Gate shows a spinner while `membership.loading` | v1.1. RevenueCat returns cached CustomerInfo fast, so the 10 s case is mainly a cold first launch offline. Not worth touching a payments file before submit |
| 17 | AI per-install limit bypassable | FIXED ALREADY (mitigated) | `editorLimits.ts`: IP 6/min, global 500/hour and 5,000/day caps, concurrency 3, fails closed | Document the limitation in `threat_model.md` (next round, item 14) |
| 18 | 40 fonts + 60 photos load at launch | FIXED ALREADY | `_layout.tsx`: `FIRST_PAINT` only (3 s cap), `ONBOARDING_REST` in background, `MAGAZINE_FONTS` loaded without blocking | None |
| 19 | Full-size catalogue images in small tiles, no blurhash | VALID (small part) | `explore.tsx` tile `Image` has `transition` only; no placeholder, `recyclingKey` or `cachePolicy` | Next round, item 8. Thumbnails/blurhash need a Supabase column: v1.1 |
| 20 | Grey paywall rows, maker spinner | WRONG / NOT APPLICABLE | `components/Paywall.tsx` loading state already draws two row-shaped placeholders; the maker spinner shows only while real layout runs (fake 1 s wait removed, AI-tells A4) | None |
| 21 | Tabs use `router.replace` | VALID | `components/AppTabBar.tsx` `router.replace(...)`; `(tabs)/_layout.tsx` passes `navigation` but `void`s it | Next round, item 9 |
| 22 | Heart waits for network | VALID | Same as 12 | Next round, item 4 |
| 23 | Saving a catalogue image needs the network | FIXED ALREADY (mostly) | `lib/catalogue.ts` `cacheMedia()`/`localMedia()` copy catalogue images to the phone; `toggleSave` then copies the local file | Item 4 adds the no-network fallback for images not cached yet |
| 24 | Two keyboard-avoiding approaches | VALID | `write.tsx` and `ui.tsx` Sheet use RN `KeyboardAvoidingView`; `maker.tsx`/`Editor.tsx` use `react-native-keyboard-controller` | Next round, item 2 |
| 25 | ~70 photos, ~40 fonts, bundle size unknown | VALID (measure only) | `_layout.tsx` `MAGAZINE_FONTS` (40 files) | Next round, item 13: report only, delete nothing |
| 26 | Tap targets under 44 pt | VALID | Still small: `issue.tsx` title sheet "Cancel" (hitSlop 8) and "Let the Editor name it" (paddingVertical 6); `reader.tsx` Edit sheet "Cancel"; `explore.tsx` clear-search X (16 pt + 10); `write.tsx` read-mode Edit/Share text; `you.tsx` "Manage subscription" (no hitSlop); `Editor.tsx` 988lifeline.org link. Fixed already: Pill small, chips, swatches, IconBtn (AI-tells V6) | Next round, item 10 |
| 27 | Low contrast (#8A8A8A, onboarding #B0B0B0) | NEEDS MEGAN | `constants/colors.ts` `C.inactive #8A8A8A` (placeholders, about 3.2:1 on paper). Tabs now use `C.grey #5E5E5E` (fine). `L.mutedName #B0B0B0` is in locked onboarding (`launch/Intro.tsx` Inspiration), already paired with a check mark | Calls 4 and 5 |
| 28 | VoiceOver gaps | VALID | `AppTabBar.tsx`: no role/selected state; `Paywall.tsx` plan rows: no role/selected; `explore.tsx` image tiles no label, Heart has no label, Images/Saved segments no role; `ui.tsx` Toast not announced | Next round, item 11 |
| 29 | Large text could clip | VALID | `AppTabBar.tsx` `height: 50 + bottom`; `ui.tsx` Pill `height: small ? 38 : 54`; `explore.tsx` chips `height: 32`; `maker.tsx` chips `height: 36` | Next round, item 12 |
| 30 | Home always says "Good morning" | NEEDS MEGAN (copy) | `app/(tabs)/index.tsx`: `Good morning, {settings.name}.` | Megan's call 2 |
| 31 | Double haptics | VALID | `ui.tsx` Pill always calls `tap()`; `index.tsx` "I did it" adds `success()`; `maker.tsx` "Keep page" and `issue.tsx` "Save title" add `success()` | Next round, item 15 |
| 32 | Close buttons hard to reach | WRONG (mostly) | Top-left X/Done is the iOS modal pattern; maker is a native modal so swipe-down already works (which is why 14 matters); Write is a stack screen with edge swipe-back | Check the floating 11 against content on her iPhone (part of item 2) |
| 33 | Long-press menu undiscoverable | FIXED ALREADY | `issue.tsx` `openPageMenu` (Edit, Share, Cancel) on every thumbnail; tap still opens the reader | A visible hint is new copy: v1.1 |
| 34 | Extra UserDefaults reason 1C8F.1 | WRONG | `app.json`: 1C8F.1 is Apple's reason for App Group shared UserDefaults, which the widgets use (`group.com.issue11.app`, `plugins/withIssue11Widgets`). Keep it | Next round, item 14: update `docs/app-store-review.md` |
| 35 | Progress bar jumps | VALID | `ui.tsx` `Progress` sets width directly | Next round, item 16 |
| 36 | Display tracking -0.055em, line height 0.94 | NEEDS MEGAN (her 1:1) | `ui.tsx` `display: fontSize 50, letterSpacing -2.75, lineHeight 47` | Call 4 |
| 37 | Cut page colors and greys | NEEDS MEGAN (her 1:1) | `colors.ts` `PAGE_COLORS` (16 incl. mint, peach, lilac, butter) | Call 4 |
| 38 | Off-scale corners | NEEDS MEGAN (her 1:1) | `colors.ts` `R` scale exists, but 8/10/12 still used (`index.tsx` vision 8, `explore.tsx` boards 8, `maker.tsx` strip 10, `issue.tsx` title input 12) | Call 4 |
| 39 | Too many full-width pills; red delete button | NEEDS MEGAN (her 1:1) | `issue.tsx` 40-of-40 block (print code, frozen) shows up to 4 pills; `write.tsx` Saved sheet (JR3) 2 pills; `you.tsx` delete uses a red filled Pill (standard iOS for a destructive confirm) | Call 4 |
| 40 | Motion: spring sheets, page turn, cover loop | VALID (part) + call 6 | Sheets now slide and swipe from the grabber (`ui.tsx` Sheet). `index.tsx` Cover: on iPhone the cover is a still photo with an Animated loop from opacity 1 to 0.98 (invisible, wastes battery); `home-cover.mp4` plays **only on web** (`Platform.OS === 'web'`) | Next round, item 17 (remove the invisible loop). Video on iPhone = call 6. Page turn: v1.1 |
| 41 | Stock SF Symbols, sparkles icon, 💗 emoji | NEEDS MEGAN (her 1:1) | `you.tsx` ROWS `ai` icon `'loader'` maps to SF `'sparkles'` (`ui.tsx` SF_MAP). 💗 is on the Welcome button, `components/launch/Intro.tsx` ("I just want to make my magazine 💗"), locked onboarding | Calls 4 and 5 |
| 42 | Alert pop-ups, blank launch flash, plain empty state | VALID (launch flash only) | `_layout.tsx` Gate returns a blank paper `View` while `!loaded`, after the splash is already hidden. System alerts for errors are the iOS norm; "Nothing saved yet." is her copy | Next round, item 18 |
| 43 | Onboarding Part A is long | NEEDS MEGAN (locked Oct 8) | `components/launch/` | Call 5 |
| 44 | Novelty template fonts | NEEDS MEGAN (her templates) | `_layout.tsx` `MAGAZINE_FONTS`: RubikGlitch, Silkscreen, Shrikhand, BagelFatOne, PermanentMarker still loaded | Call 4 |

## 2. Next Replit round (ready to send)

Send only when the other Dev Lead round is checked and Replit is idle (check `timeUpdated` first). Items 1 and 6 use the words from Megan's call 2: send only after she answers it, or drop those two lines. Round 1 of 3 for "Grok fixes".
Source check (Megan, Dec 9 rule): no screen layout changes in this round, so no new design source is needed. The screens are already ported from `attached_assets/ISSUE11_app_screens_final_*.zip`.

---

Bug and accessibility round from a second review. Keep the look 1:1 (fonts, colors, spacing, copy). Fix only what is listed. Write the results table to `artifacts/issue11/docs/2026-12-10-grok-round.md`.

DON'T TOUCH: anything in `api-server/src/print/` or `routes/print.ts`; the 40-of-40 print block in `app/(tabs)/issue.tsx`; `components/Paywall.tsx` except the accessibility props in item 11; `lib/membership.tsx`, `lib/membershipAccess.ts`, `lib/billingTerms.ts`; onboarding (`components/launch/`, `components/LaunchOnboarding.tsx`); any privacy, price or AI wording.

1. Feedback mail (`app/(tabs)/explore.tsx` `sendFeedback`, `app/(tabs)/you.tsx`): make `sendFeedback` return true or false. Check `Linking.canOpenURL('mailto:')` and catch `openURL` errors. Show the sent state only when the mail composer opened. Otherwise keep the typed message and show: "[call 2 fallback line]", with the address selectable.
2. Keyboard (`app/write.tsx`, `components/ui.tsx` Sheet): use `react-native-keyboard-controller`'s KeyboardAvoidingView everywhere (it is already used in `maker.tsx` and `Editor.tsx`). In write mode, shrink the 320 pt photo header to a compact bar while the keyboard is open, and restore it when the keyboard closes. Test on a 375 pt wide screen.
3. Journal saving (`app/write.tsx`): remove the direct `persist(value, photo)` from `onChangeText`. Keep the 600 ms debounce. Flush on Done, Close, Add to my issue, and when the app goes to the background (`AppState` change to background or inactive).
4. Heart and saves (`lib/store.tsx` `toggleSave`): add the save to state immediately (heart fills on tap), then copy the photo in the background and set `localUri` when done. If the copy fails and the image has no cached local file, keep the save with its remote URL; only remove it if the image can't be shown at all, with the existing "Image not saved…" toast and Undo-safe behavior.
5. Explore grid (`explore.tsx`): stop repeating images (no `pool[i % pool.length]`). Show each catalogue image once; at the end, show the existing "What are we missing?" card once. Keep the two-column layout.
6. Maker discard (`app/maker.tsx`): when there are unsaved photos or words (new page, or changes on an edited page), ask before closing, for both the Close X and the swipe-down (`navigation.addListener('beforeRemove', …)` or `gestureEnabled` while dirty). Use Megan's words from call 2. No prompt when nothing changed or right after Keep page.
7. Photo size (`lib/files.ts`): when copying a picked photo, resize so the long edge is at most 3600 px and save as JPEG quality 0.9 (`expo-image-manipulator`). Smaller photos stay as they are. Never change the original in the photo library; don't re-process photos already saved. This must keep print quality (300 dpi on the printed page).
8. Explore tiles (`explore.tsx`): add `placeholder` (paper tone `C.track`), `cachePolicy="memory-disk"` and `recyclingKey` to tile images, like the maker grid.
9. Tabs (`components/AppTabBar.tsx`, `app/(tabs)/_layout.tsx`): pass `navigation` from the tab bar props and use `navigation.navigate(route)` instead of `router.replace`, so each tab keeps its scroll and search. Keep the paywall check for Explore and Journal.
10. Tap targets at least 44×44 pt (with `hitSlop` or `minHeight`, look unchanged): `issue.tsx` title sheet "Cancel" and "Let the Editor name it"; `reader.tsx` Edit sheet "Cancel"; `explore.tsx` clear-search X; `write.tsx` read-mode Edit and Share; `you.tsx` "Manage subscription"; `components/Editor.tsx` 988lifeline.org link (also `accessibilityRole="link"`).
11. VoiceOver: `AppTabBar.tsx` each tab `accessibilityRole="tab"`, `accessibilityState={{ selected }}`, label = tab name. `Paywall.tsx` plan rows only: `accessibilityRole="radio"`, `accessibilityState={{ selected: on }}`, label = title + price (no logic change). `explore.tsx`: image tiles get a label ("Image, {topic}"), the Heart gets "Save image" / "Saved", the Images/Saved segments get `accessibilityRole="tab"` + selected state. `ui.tsx` Toast: call `AccessibilityInfo.announceForAccessibility(toast.text)` when it appears.
12. Dynamic Type: use `minHeight` instead of fixed `height` where text sits inside (Pill 54/38, tab bar 50, Explore chips 32, maker chips 36). Check at the largest accessibility text size; no clipped labels.
13. Bundle report only: list the size of every font and image in the app bundle, sorted largest first, and the total, in the results file. Delete nothing.
14. Docs only: in `threat_model.md`, say the Editor rate limits are Postgres counters keyed by sha256 hashes of the install ID and IP, expiring after about a day, and that a client can rotate its install ID, so the IP and global caps are the real cost limit. In `docs/app-store-review.md`, note that UserDefaults reason 1C8F.1 is for the widgets' App Group. Don't edit `docs/app-privacy-policy-draft.md`.
15. One haptic per tap: give `Pill` a `haptic` option; turn its light tap off where the handler already calls `success()` ("I did it" in `index.tsx`, "Keep page" in `maker.tsx`, "Save title" in `issue.tsx`).
16. `ui.tsx` `Progress`: animate width changes (about 250 ms); jump straight to the value when Reduce Motion is on.
17. `app/(tabs)/index.tsx` `Cover`: remove the opacity loop (1 → 0.98, invisible on screen). Leave the web video and the photo as they are.
18. Launch flash (`app/_layout.tsx`): keep the splash screen up until the store has loaded (call `SplashScreen.hideAsync()` once fonts, first-paint assets and `loaded` are all ready), so there's no blank paper screen. Don't change the membership logic.

PROVE IT: run typecheck and all tests and give the counts. Screenshots (web is fine, `?memberPreview=1`) to `testing_screenshot/2026-12-10-grok/`: Explore end of list, the maker discard prompt, the journal with the keyboard open. Fill the results table (item → file → done / not done, why) in the results file.

Save everything. Don't publish.

---

## 3. Megan's calls (6, recommendation first)

1. **"Founding member price" (#7).** Recommend: **remove it** unless the yearly price really goes up later for new members. Why: `lib/billingTerms.ts` shows it under the yearly plan, and pricing claims in the purchase flow must be literally true. If it's true, keep it. Reply "keep" or "remove".
2. **Four small copy lines (#8, #9, #14, #30).** Recommend: **yes to all as written.** Why: they fix a false claim and silent failures, and they reuse your tone.
   - Explore Saved: "Your saves, sorted into boards." (drops "by your Editor": boards group by topic on the phone, no AI)
   - Mail fallback: "No mail app here. Email us at support@issue11.app."
   - Maker discard: "Discard this page?" / "Your photos and words on this page won't be saved." / "Keep editing" · "Discard"
   - Home greeting by local time: "Good morning," (before 12) · "Good afternoon," (12 to 5pm) · "Good evening," (after 5pm)
3. **Privacy policy rate-limit line (#5).** Recommend: **approve and publish** this sentence in place of "including short-lived rate limits in memory": "including rate-limit counters kept on our server for about a day, stored as one-way hashes of your anonymous installation identifier and IP address." Why: the policy should match the code before Apple reviews it.
4. **Keep your 1:1 visuals for v1 (#36 type tracking, #37 page colors, #38 corners, #39 pills and red delete, #41 sparkles icon, #44 template fonts); revisit in v1.1.** Recommend: **keep**, with one exception: darken placeholder grey `#8A8A8A` to `#6E6E6E` (#27) so hint text reaches 4.5:1. Why: none of these is an App Store risk, and redesigning 4 days before submit risks breaking approved screens.
5. **Onboarding stays as locked for v1 (#43 length, the 💗 on Welcome, #B0B0B0 names).** Recommend: **keep**. Why: it's your locked Oct 8 flow; test a shorter Part A after launch with real drop-off data.
6. **Home cover video on iPhone (#40).** Today `home-cover.mp4` plays only on web; iPhone shows the still photo. Recommend: **keep the still for v1**, add the video in v1.1. Why: it needs a new native video module (`expo-video`) and a fresh build, and adds bundle size and battery use 4 days before submit. Reply "video now" if you want it in this round.

What Megan must do (not questions): live Stripe + live Lulu + production Secrets, then one republish, which also ships the new Editor API (#3, #6); the TestFlight device pass (#2); enter section 4 in App Store Connect (#4).

## 4. App Store Connect privacy answers (#4, paste-ready)

Based on `drafts/legal/2026-12-07-print-legal-DRAFT.md` section 3, rechecked today against Apple's "App privacy details" page (OFFICIAL, read Dec 10, 2026) and RevenueCat's Apple privacy guide (OFFICIAL, RevenueCat docs, read Dec 10). Applying them to ISSUE11 is INFERENCE.
Rule used: Apple counts data as "collected" when it leaves the phone and you or a partner can access it "for a period longer than what is necessary to service the transmitted request in real time". Print data is kept (PDF up to 30 days after shipping; Lulu and Stripe keep records), and the AI provider's retention isn't guaranteed, so both are disclosed.

Tracking: **No** for every type.

| Category → type | Collected | Linked to you | Purposes | Why |
|---|---|---|---|---|
| Contact Info → Name | Yes | Linked | App Functionality | Print shipping (Stripe checkout → Lulu) |
| Contact Info → Email Address | Yes | Linked | App Functionality | Print receipt and order updates |
| Contact Info → Phone Number | Yes | Linked | App Functionality | Lulu needs it for delivery |
| Contact Info → Physical Address | Yes | Linked | App Functionality | Print shipping |
| User Content → Photos or Videos | Yes | Linked | App Functionality | Photos inside the Issue PDF for print |
| User Content → Other User Content | Yes | Linked | App Functionality | Words in the print PDF; Editor AI text (typed requests, action, page words, journal only with Read my journal) sent to an AI provider |
| Purchases → Purchase History | Yes | Linked | App Functionality, Analytics | RevenueCat requires both purposes; the print order ties a purchase to a name and address |
| Identifiers → User ID | Yes | Linked | App Functionality | RevenueCat anonymous app user ID; the hashed install ID is stored with each print order |
| Financial Info → Payment Info | Not collected | | | Apple: payment entered outside the app via a payment service you never see is not collected (Stripe Checkout, Apple IAP) |
| Everything else (Location, Health, Browsing, Search, Diagnostics, Usage Data, Contacts, Sensitive Info) | Not collected | | | No analytics or crash SDK; name, journal, pages and saves stay on the phone |

Before publishing: confirm the build still collects a phone number at Stripe checkout (drop that row if not). Also check that the privacy policy (Megan's call 3) and these answers go live together.

## Suggestions

- **Recommended: send items 3, 4 and 6 first if the round must be cut.** Losing a half-written journal entry or a page on swipe-down is the failure a first-time reviewer is most likely to hit and remember. Effort S each.
- Add a Maestro flow for "type in the journal, background the app, reopen" so the save fix stays fixed. Effort S, free, runs on Megan's machine.
- v1.1: a `thumb_url` column in the Supabase `explore_images` table (Megan uploads small copies) gives Explore fast tiles without paid image transforms.
