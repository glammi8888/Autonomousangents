# ONE Replit update · Fidelity round 1 (design 1:1 + readability + small server fixes)

Megan, Dec 5, word for word: "The app isn't the app I created lol" (answer "2": it doesn't match her designs), "We need to replicate my designs 1:1 HOWEVER we are removing audio sessions from home screen as well as explore screen", "So let's have dev agent work on that on loop until it's done, then we will add the magazine layout maker", plus Dec 4 "a few screens that do look 'vibe coded' and some of them lack reading visibility", "I don't like these screens much they look cheap", "there is a visibility issue on this screen and the very first screen too", "the background images load after the text has loaded which makes it look cheap too".
Audit behind it: `drafts/replit/2026-12-05-polish-readability-check.md`. Round 2 (priority 4 screens): `drafts/replit/2026-12-05-round2-fidelity.md`. Magazine maker waits: `drafts/replit/2026-12-05-magazine-maker-ONE-update.md`.
Sender: Dev Lead, round 1 of max 3. Approved scope only: her design files, her readability/1:1 decisions, the server fixes already approved in the Dec 4 magazine-maker plan. No copy, price, paywall wording, privacy wording, auth or data changes.

---

## Message sent to Replit (everything between the lines)

---

ISSUE11 fidelity update. ONE update. Megan tested on her iPhone and says the app does not look like the app she designed. Rule from Megan: replicate her designs 1:1 (layout, fonts, sizes, colours, spacing, imagery, components). ONE exception: remove the audio sessions blocks from Home and Explore (details in B). Keep all copy word for word, screen order, onboarding logic, paywall rules and prices from the store. No new features. Do not touch the magazine maker (app/maker.tsx layouts) in this update.

PATHS: the phone app is artifacts/issue11/. Design files:
- Onboarding + paywall HTML (source of truth, 390x844): generated-artifacts/issue11-launch-references/design/issue11-onboarding/screens/ (A01-A39, B01-B16, C01).
- App screens after onboarding: attached_assets/issue11-references/ (01-16.jpg, contact.jpg), attached_assets/issue11-cp1..cp5-reference.jpg, issue11-pace-reference.jpg.
If a screen below has no matching reference file, say which one in your reply. Don't guess a design.

Note: Megan's phone seems to have run a bundle older than the current code (her Meet the Editor screen lacked "It isn't used to train AI models." and her Started cover showed an "Inside" list). Make sure Expo Go serves the latest bundle after this update.

A. ONBOARDING, every screen 1:1 with its HTML (highest priority)
1. Photo screens have no visible scrim on iPhone. On A12 white text and answer pills sat straight on a light photo (1.4:1 contrast). Every PhotoBg with fade "bottom" or "soft" (components/launch/kit.tsx; A01/B01, A04/B04, A10, A11, A12, A19, A20, A21, A22, A25) must show the HTML gradient (180deg: black 45% at 0, 0 at 22%, 25% at 42%, 88% at 78% and 100%). Check it on a real iPhone. If expo-linear-gradient doesn't show, draw it with react-native-svg LinearGradient using stopOpacity. Every white text line must sit where the scrim is at least 55% black (4.5:1 minimum).
2. Unselected answer pills on photos (Opt, glass Btn, glass Chip in kit.tsx): dark glass, rgba(0,0,0,0.45) + blur 22 + 1px rgba(255,255,255,0.3) border. Selected stays white.
3. DarkStage (kit.tsx; A03/B03, A07/B07, A28, A36, A38, A39/B16, B11) renders as a hard-edged grey/mauve half circle with a flat band at the top. The HTML is a smooth glow: radial-gradient(60% 38% at 50% 30%, #4a4a4a, #1a1a1a 55%, #0b0b0b) + radial pink rgba(246,190,210,0.22) to 0 (520x640 at top -120). Replace it with a static PNG rendered from those CSS layers at 1170x2532 (assets/launch/stage-bg.png, expo-image, contentFit cover). No visible edge.
4. Vertical rhythm: on tall iPhones content is top-anchored with a dead gap above the CTA (A03 about 220pt vs 126 in the HTML, A36 320 vs 108, A39 147 vs 60). Center the content group between the back button and the CTA with equal flexible spacers; never more than the HTML gap above the CTA.
5. A36 11 mark: use the HTML glow exactly: boxShadow '0 0 0 2px rgba(246,170,198,0.6), 0 0 40px 14px rgba(246,170,198,0.85), 0 0 90px 30px rgba(246,170,198,0.45)'. Consent secondary line colour L.white70. Copy unchanged.
6. MagazineCover photo covers (components/launch/MagazineCover.tsx): cover lines, date row, story, Inside list and "The cover star" are unreadable over bright photos. Add textShadowColor rgba(0,0,0,0.45), offset 0/1, radius 6*k (the design README rule: text shadow, not black fades). Photo kind only.
7. A39/B16 page stack: the 3 layers fade their own shadow. Put the opacity into the background colour (rgba) and keep the View at opacity 1 with boxShadow '0 10px 24px rgba(0,0,0,0.4)', as in A39.
8. Screens 2-3 fix list (A02/B02, A03/B03, A07/B07; match A02_Name.html, A03_Reward.html, A07_Payoff.html):
 a. Intro.tsx Reward: the "Hi {name}" pill hides the ISSUE11 masthead. Use top 150*(w/280), maxWidth width-48, adjustsFontSizeToFit. Logo always fully visible.
 b. Capitalize the first letter of the name inside sentences (pill, "Mia's first Issue"). Typed "megan" shows "Hi Megan.". Cover stays uppercase.
 c. Keep the A03 cover blank cream paper, no photo.
 d. Reward + Payoff: the back button overlaps the cover's top-left corner. Cover starts at insets.top+66 (A03) and insets.top+50 (A07).
 e. Reward: label + headline about 34pt under the cover.
 f. NameScreen PhotoBg: "55% 40%", scale 1.23, shiftY -190 from the top, like A02.
 g. components/LaunchOnboarding.tsx: KeyboardAvoidingView wraps the photo, so A02 re-crops when the keyboard opens. Keep backgrounds full screen; lift only the content.
 h. types.ts progressFor: Part B is one step behind. Use Math.min(1, n/14).
 i. StatusBar is "dark" (app/_layout.tsx), invisible on dark screens. In components/launch/shells.tsx: light on BleedScreen and dark PaperScreen, dark on paper.
9. Then walk A01 to A39, B01 to B16 and C01 side by side with the HTML at 390x844 and fix any other drift in layout, type size, weight, tracking, colour, spacing or image crop. List what you changed per screen.

B. AUDIO SESSIONS OFF HOME AND EXPLORE (Megan's one exception)
- Home (app/(tabs)/index.tsx): no "03 / Listen" section, no session card, no mini player bar. Renumber the next section to "03 / Vision." and "p.03" so the numbering has no hole. Close the gap with the design's normal 40pt section rhythm; no empty placeholder.
- Explore (app/(tabs)/explore.tsx): only "Images." and "Saved." segments, no session tiles, no session boards. Search placeholder and filters as designed otherwise.
- Do not add an Audio tab or player. Tell me if any audio or session UI is still reachable anywhere.

C. FIRST SCREENS AFTER ONBOARDING, 1:1 with the app references
1. Non-members (Megan in Expo Go, where purchases can't complete) land on components/LimitedPreview.tsx: 39 empty boxes with lock icons on paper. No design has this. Keep its logic and gating exactly (cover + page 1 only, same buttons, same paywall triggers, MemberGate unchanged) but restyle it in the Issue reference's look: the Issue header, the full-bleed photo hero from C3, page 1 shown full width, then ONE row of locked tiles in the Issue thumbnail-strip style (same size and label "p.N", small lock, max 8 tiles), then "Become a member" and its line. No new copy.
2. Home (app/(tabs)/index.tsx) vs the Home reference: masthead, "Good morning, {name}.", cover block with its headline and "N OF 40 PAGES" footer bar, 01 / Focus with the action photo and I did it / Not yet, 02 / Write, then Vision, then "Your issue" with the big page count and "Open my issue". Match sizes, rules, spacing and imagery to the reference.
3. Issue tab (app/(tabs)/issue.tsx) vs the Issue reference: header (wordmark + "Issue 01 · Nov 2026"), full-bleed photo hero (cover photo, else first page photo) with "Your personal magazine", the issue title and the pencil in a 36pt dark glass circle (rgba(13,13,13,0.45)), "15 / 40 pages · 25 to print", Read my issue + New page, thumbnail strip with p.N labels. It now shows the onboarding MagazineCover (barcode cover) instead.
4. Reader (app/reader.tsx) vs the Reader reference: full-bleed page, Done / p.N of 40 / Edit / Share, kicker + title, quote, slider "Swipe to turn the page". Don't change page rendering logic (the maker update rebuilds it later).
5. Tab bar (components/AppTabBar.tsx): inactive icon and label C.grey #5E5E5E (now #8A8A8A, 3.1:1), label 11pt, as in the references.

D. PAYWALL, visuals only (components/Paywall.tsx vs C01_Paywall.html and issue11-cp2-reference.jpg)
- Match the pink top gradient, cover size, title type, plan row size, radius, border and selected state, CTA, fine print size and footer link layout. Do not change any price, plan, wording, fine print, Restore, Terms (EULA), Privacy or Close behaviour.

E. READABILITY IN THE TABS
- Journal and You headers (app/(tabs)/journal.tsx, you.tsx): text sits mid-gradient over bright photos (2.5:1). Gradient [C.shadeSoft, C.clear, C.shade, C.shade] at [0, 0.3, 0.55, 1] + shadowText from kit.tsx on the white text.
- Minimum label size 11pt: journal card dates and "In issue" (9), Explore "Yours" badge and board counts (9), Explore topic chips (10), Issue grid page numbers (10), My Issues status (10).
- Pain card "That's me" state (Intro.tsx Pain): quote colour L.subtle #6B6B6B (now #9A9A9A, 2.5:1).

F. IMAGES READY BEFORE TEXT
Today launch images are bundled (lib/launchAssets.ts, require) but nothing preloads them: the splash hides on fonts only (app/_layout.tsx) and PhotoBg shows text before its photo.
1. Keep every background image bundled with require() (check lib/content HERO and any tab hero; no remote URLs). Resize to max 1290px wide, JPEG quality 80 or WebP.
2. app/_layout.tsx: keep SplashScreen.preventAutoHideAsync until fonts AND Asset.loadAsync([the first onboarding screen's photo, LOGO files, stage-bg.png, the Home and Issue heroes]) finish (timeout 3 s, then continue).
3. LaunchOnboarding.tsx: while a screen is visible, Asset.loadAsync the next screen's background (and the one after).
4. PhotoBg and hero images: expo-image with cachePolicy "memory-disk", priority "high", transition 150. Hold the screen's text at opacity 0 until the image's onLoad (max 600 ms), then fade image and text in together over 180 ms. Text never shows on an empty background.

G. SMALL SERVER FIXES (approved Dec 4)
- AI brand privacy (artifacts/api-server/src/routes/editor.ts): remove provider from both replies (provider: "anthropic" and crisisResponse provider: "safety") and from EditorResponse in lib/api-spec/openapi.yaml (required list and enum), run the api-spec codegen (don't hand-edit generated files), and update scripts/security-dependencies.test.cjs so its sample has no provider field. Change the spec text "before Claude is called" to "before the AI is called". System instruction: never name the model or company behind it (say "the Editor" if asked). Add Anthropic, Claude, OpenAI, GPT, Gemini, Grok to the reply filter.
- Global AI limit: replace the hardcoded dailyCalls >= 150 with Number(process.env.AI_DAILY_GLOBAL_LIMIT) || 5000. Log counts only, never text.
- Per-install cap: max 30 AI requests per install per day, keyed by installId: a random anonymous ID the app creates once and stores in Settings (no account, no personal data; "Delete all my data" resets it). Add installId (string, max 64) to EditorRequest in openapi.yaml, regenerate. Counted on the server, reset midnight UTC. Keep 6 per minute and 3 at once. Over the limit: no AI call; the app shows "The Editor is resting until tomorrow. Your pages still work."
- EXPO_PUBLIC_DOMAIN (used by scripts/build.js and lib/editorEndpoint.ts): issue-11-final.replit.app (hostname only). Confirm the Editor calls it in a release build.

CHECKS
Run typecheck, the app tests (artifacts/issue11/tests) and scripts/security-dependencies.test.cjs. Screenshot A01, A02, A03, A12, A36, A39, C01, Home, Issue (member and non-member) at 390x844 next to their design files and save them in attached_assets/testing_screenshot/2026-12-05/. Reply with the files changed per section (A to G), any screen with no reference file, and what to test on iPhone. Save everything. Don't publish.

---

## Notes (not in the message)
- Character count of the message: see the log line in `.pipeline/lessons.md` (counted at send).
- Dropped from this round on purpose: nothing from screens. Round 2 holds You, Explore, Journal, Focus, Write, Close-up, Editor sheets, Membership/Icon/Notifications panels, plus the "Needs Megan's OK" items.
- Confirm after the build (Dev Lead check): stage-bg.png exists, PhotoBg gradient visible in a screenshot, Hi pill at 150*(w/280), `provider` gone from editor.ts and both generated files, AI_DAILY_GLOBAL_LIMIT in editor.ts, LimitedPreview no longer the non-member Home.
