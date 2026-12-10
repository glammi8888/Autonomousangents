# AI-tells checklist round (Dev Lead, Dec 10, 2026)

Approved by Megan, Dec 10 (word for word): "ok send the entire checklist to replit pls".
Source: drafts/replit/2026-12-10-ai-app-tells-checklist.md (Design 12 · Dev 14 · Content 12, plus "Our app today" top 5). Sources and the rationale are left out to keep the message short; every item and every fix is in.
Status: SENT Dec 10, after the maker-fixes round was checked (drafts/replit/2026-12-10-maker-fixes-check.md, 9 done · 2 partly) and Replit was idle. Phase "updating" after the send. Part 0 = the store-guard leftover from that check.

## Message sent

App polish round: remove the "AI-built app" tells. Keep the current look 1:1 (fonts, colours, spacing). This is a quality pass, not a redesign.

PART 0. ONE LEFTOVER FROM THE MAKER ROUND
- lib/editor/pageBatch.ts / store addSpread: refuse a 2-page spread that would start on an odd page (the rule is now even starts p.2..38 only). Today pageBatch(…, 38, …) still accepts p.39–40. Update the test "paired pages are all-or-nothing at 40…" to the new rule (a spread at 38 existing pages returns null; at 37 it is accepted as p.38–39).
- Don't migrate any saved page (the odd-start split still waits for Megan's OK).

PART A. FIX THESE FIRST (found in the code on Dec 10)
1. VoiceOver:
   - components/ui.tsx Pill: accessibilityRole="button" and accessibilityState={{ disabled }}.
   - IconBtn: make a `label` prop required and pass it as accessibilityLabel, then update every caller (e.g. the maker close "x" = "Close").
   - components/Editor.tsx Pulse11: role button, label "Open your Editor".
   - app/maker.tsx: the Your saves / Upload / Words tabs get accessibilityRole="tab" + selected state; photo tiles get role button + a label like "Photo, selected 1 of 3" / "Photo, not selected"; the action chips get roles and labels. The colour swatches already do this right: use them as the pattern.
2. Sheets: components/ui.tsx Sheet uses a fading Modal. Make it slide up from the bottom and close on swipe-down, like an iOS sheet (keep its look, grabber and content as they are). Use the native form sheet (Expo Router presentation 'formSheet' with detents, or Modal presentationStyle="pageSheet" with animationType="slide" if that is the safer change). Every sheet must still close with its Cancel button too.
3. Icons: replace Feather (@expo/vector-icons) with SF Symbols via expo-symbols (already in package.json) on iOS where an equivalent exists (x → xmark, plus, check → checkmark, arrow-right → arrow.right, upload → square.and.arrow.up, share → square.and.arrow.up, etc.). Keep the same size, weight feel and colour. Keep Feather as the Android/web fallback. Keep custom brand marks (the 11 mark) as they are.
4. No fake waits: app/maker.tsx prepare() holds "Laying out page…" for at least 1 second (setTimeout 1000 - elapsed). Remove the minimum delay; show the spinner only while layout really runs.
5. Motion: Pulse11 loops forever. Respect Reduce Motion (AccessibilityInfo.isReduceMotionEnabled + its change listener): no pulse when it is on. When it is off, pulse a few cycles (about 3) on screen entry, then rest.
6. Lists: app/maker.tsx renders every save with all.map inside a ScrollView. Use a virtualized FlatList (numColumns 3, getItemLayout, expo-image recyclingKey).
7. Copy consistency only:
   - Use "…" (one character) everywhere instead of "..." in user-facing strings (e.g. "Laying out page...", "Write what you want on this page...", "Ask your Editor...").
   - Use US spelling: "Color" / "Page color" instead of "Colour" / "Page colour". Code identifiers can stay.
   - No other copy changes. If you see copy that looks like an AI tell (list in Part B, content section), LIST it for Megan; don't rewrite it.

PART B. AUDIT THE WHOLE APP AGAINST EVERY ITEM BELOW, FIX WHAT APPLIES
Design
D1 One default font, no type hierarchy → FLAG ONLY (Inter Tight is Megan's locked choice; don't change fonts).
D2 Purple/indigo gradients and glows → every gradient needs a reason; remove decorative glows.
D3 Cards on cards, identical radius and soft shadow everywhere → separate with spacing, rules and type size.
D4 Emoji as icons or generic icons → no emoji in controls or headings; SF Symbols (Part A3).
D5 Template layout (centered hero + 3 feature cards) → flag any screen that looks like it could be another product.
D6 Pulsing badges, fake activity → animate only real work; respect Reduce Motion everywhere (not only Pulse11).
D7 Missing empty, loading and error states → test a fresh install, airplane mode, denied photo permission, a full issue; plain words + a next step.
D8 Uniform/almost-right spacing → list the distinct radius and spacing values; align them to a small scale.
D9 Uppercase "eyebrow" labels everywhere → keep only labels that carry information (issue number, section); list the decorative ones for Megan.
D10 "Tasteful AI" cream/serif look → flag only.
D11 Web look on iPhone → native sheets, native Switch, swipe-back on every stack screen, SF Symbols.
D12 Placeholder icon or screenshots → flag only (Megan owns the store page).
Dev
V1 Secrets in the client → confirm no keys in the app bundle (report by variable name only, never print values); sensitive values in SecureStore; HTTPS only.
V2 Privacy manifest and policy → confirm present; report only, don't change privacy wording.
V3 Buttons that do nothing → tap every control on a fresh install; wire it or remove it (list removals).
V4 Unvirtualized lists → every list that can grow uses FlatList/FlashList.
V5 Accessibility labels/roles → every control (Part A1 for the whole app).
V6 Tap targets under 44×44 pt → fix chips (36 pt), small Pill (38 pt), swatches and close buttons, using hitSlop if the look must stay.
V7 Dynamic Type → check the largest accessibility text size; no clipped text; maxFontSizeMultiplier only on display type.
V8 Haptics → only on meaningful outcomes (save, delete, purchase); none or light on plain navigation.
V9 Taps only → add a long-press context menu on Issue page thumbnails (Edit, Share) if simple; list other gesture ideas for Megan.
V10 Fake loading → grep setTimeout near loading states; remove artificial delays.
V11 Offline/error handling → airplane mode on every network action: plain message, the user's work kept, retry.
V12 Console noise → no console.log in release builds; ErrorBoundary covers every screen.
V13 Behaviour changing after review → list any OTA update or remote config that can change features.
V14 Same as other apps → flag only.
Content
C1 Em dashes (U+2014) in user-facing strings → replace with a period, comma or colon.
C2 Hype words (elevate, unlock, seamless, journey, empower, supercharge, unleash, delve) → LIST for Megan.
C3 "It's not X, it's Y" / "not just X but Y" → LIST for Megan.
C4 Triplets → LIST for Megan.
C5 Weightless headlines → LIST for Megan.
C6 Emoji in copy → remove from controls and headings.
C7 Generic empty-state copy ("Get started", "Nothing here yet") → LIST for Megan.
C8 Context leakage (model, provider, framework names, "AI-powered", "built with") in UI strings, logs a user can see, or API responses → remove; the AI is "your Editor" or "an AI provider" only.
C9 Markdown or odd Unicode in plain text (**, ##, →) → strip markdown from Editor replies before display.
C10 Mixed punctuation and spelling → Part A7 everywhere.
C11 Stock-looking photos → flag only.
C12 Claims that aren't literally true in the code → LIST any privacy or AI claim that doesn't match the code path; don't reword.

DON'T TOUCH (list instead of changing):
- the font (Inter Tight is locked);
- onboarding screens and copy (components/launch/, LaunchOnboarding.tsx);
- components/Paywall.tsx purchase logic, lib/membership.tsx, lib/membershipAccess.ts;
- anything in api-server/src/print/;
- the Editor privacy line "Your Editor knows your issue, your actions and your journal" (its rewording is pending Megan);
- any other privacy or pricing wording;
- Megan's approved copy beyond the specific fixes in Part A7 and C1 (flag the rest in a list).

PROVE IT:
- Run typecheck and all tests, and give the counts.
- Screenshots to testing_screenshot/2026-12-10-polish/ (web is fine, ?memberPreview=1 for member screens): a sheet open, the maker step 1 and step 3, the Issue tab.
- Reply with a table: item (0, A1…A7, D1…D12, V1…V14, C1…C12) → found where (file) → fixed / not applicable / needs Megan. Then the "for Megan" copy list.

Save everything. Don't publish.
