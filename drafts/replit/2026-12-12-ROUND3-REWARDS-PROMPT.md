# Round 3 · Rewards and ceremonies (levels, streak, rewards space, add-ons, "It happened", achievements) · ONE Replit message · DRAFT (Dev Lead, Dec 12, 2026)

> **DRAFT. NOT SENT.** Sent only when all 5 gates are clear: (1) Round 2 (`2026-12-12-ROUND2-LOOP-PROMPT.md`) passed the Dev Lead code check; (2) Megan answered the 3 questions below; (3) Megan dragged `drafts/replit/ISSUE11_round3_rewards.html` into Replit `attached_assets/` (Dec 9 source rule); (4) OPS has put the first reward PNGs + `rewards/manifest.json` into `attached_assets/rewards/` (the build works without them, see Part 4, but Megan sees empty packs until art lands); (5) no Replit task is running. Rename to `-SENT.md` only after Replit acknowledges it.

## For Megan (one screen)

**What changes**
1. **Levels, only up, in You.** Every action you do counts. Level up → 2 s build-up → the new number counts up → vibration → a **holographic level card** (a foil shimmer sweeps across it, with a little sparkle) you can share: "Level 4 · 12 actions lived".
2. **Streak that only goes up.** Every week with at least one action adds 1. A quiet week adds nothing and removes nothing. No resets, no "you lost your streak".
3. **Rewards space in You:** your level, streak, packs and treats.
4. **Reward packs unlock per action area** (cute animals, chrome objects + dollar signs, workout, balloon letters, passport stamps, glow-up level, moments, astrology, angel numbers, animal-print page backgrounds), plus a **mystery pack** every 5th action. Art comes as PNGs from a manifest file, so new art needs no code.
5. **Add-ons in Tweak:** drag, pinch, rotate; as many as you like (scrapbook is fine); never placed on a face or the headline by the app; stay in the print safe zone; print and PDF exactly as you see them. Plus emojis from **Noto Emoji** (Google, Apache 2.0, free for print).
5b. **3D cards you hold with your finger** (your pick, Dec 12: "Ok I love the 3D card #4"): your level card, your "IT HAPPENED" cover and your reward cards tilt in depth when you drag them (up to about 15°), a glare spot and a soft holographic rainbow follow your finger, and they spring back when you let go. Reduce Motion: a still card.
6. **"Mark as real ✨"** on a manifestation → 2 s build-up → a **glossy reveal** of your "IT HAPPENED: …" cover (a light sheen sweeps across it like a freshly printed glossy cover) + success vibration + your pride line → "Add to my issue" makes it a feature spread. (Your update today: no paparazzi flash, no fireworks; holographic and glossy instead.)
7. **Kept pages shine:** a quick glossy sheen sweeps across a page when you tap Keep, with the success vibration.
8. **Achievements back cover:** everything you unlocked, cumulative, never reset, printed on the back of your magazine.
9. **Print perks (built, switched OFF):** 10 actions = 20% off a print, 25 = a free print. Hidden behind a flag until OPS checks the Lulu cost and you say yes, because it touches Stripe and print (protected).

**What doesn't change:** onboarding, paywall and purchases, membership, `api-server/src/print`, Stripe, the Editor server, the privacy page. No new packages (Reanimated, expo-linear-gradient, react-native-svg, expo-haptics, react-native-view-shot are already in the app).

**First update (not this round):** the same 3D cards moving when you tilt the PHONE (not only your finger). It needs 2 new native packages (expo-sensors and @shopify/react-native-skia) and a new build test, so it waits.

**Risks:** (1) Biggest round yet: 9 numbered parts, each with tests; I check each in the code. (2) 3D cards: finger-drag only, built with tools already in the app; feel (how far it tilts, how fast it springs back) can only be judged on your TestFlight. (3) Add-ons in the PDF: the print PDF is made on the phone (`lib/issuePdf.ts`), so no server change, but a sticker drawn off by a few points would print wrong: a test compares app and PDF positions. (4) Reward art isn't ready: packs with no art stay locked and never "unlock empty", so nothing looks broken.

**Questions (recommended answer first)**
1. **Pride line, word for word:** "You made this real. Be so proud of yourself." (shown after Mark as real) **Yes (recommended).** It's your words from Dec 12, made into one line. Until you say yes, Replit uses no line at all (the cover reveal still plays).
2. **Approve these labels word for word:** "Rewards" · "Level" · "actions lived" · "Streak" · "weeks" · "Add-ons" · "Emojis" · "Mystery pack" · "New pack" · "Mark as real ✨" · "IT HAPPENED:" · "Your achievements" · "manifestations made real" · "Share my level" · "Emoji art: Noto Emoji, Apache License 2.0". **Yes (recommended).** "Level 4 · 12 actions lived" and "Treat yourself" are already yours.
3. **Print perks:** build them now with the flag OFF, and OPS checks the Lulu cost (one print ≈ $X at cost vs $29.99 price) before you decide? **Yes (recommended).** Turning them ON later means changing the Stripe checkout in `api-server/src/print` (protected: needs your explicit OK on the spec), so it is NOT in this message.

**Defaults I chose (reversible, tell me to change):** Level n is reached at 0 · 2 · 5 · 10 · 15 · 21 · 28 · 36 · 45 · 55 actions, then every 11 (Level 4 at 10, so "Level 4 · 12 actions lived" is true). Glow-up level: 1 · 3 · 6 · 10 · 15 beauty actions = "First glow" (1) to "Main character" (5), levels 2 to 4 show "Glow-up level N". Levels show numbers only (no new level names).

---

## Sources (Dev Lead read them Dec 12)

| Screen in scope | Design source in Replit attached_assets | Status |
|---|---|---|
| Level-up ceremony + holographic level card (You) | `ISSUE11_round3_rewards.html` screens 1, 2 | **MISSING: Megan uploads** |
| Rewards space (level, streak, packs, treats) | same file screen 3 | **MISSING** |
| Pack drop + mystery pack | same file screen 4 | **MISSING** |
| Add-ons tray in Tweak + placement | same file screen 5 (Tweak base: `ISSUE11_page_maker_v2.html`, Round 1) | **MISSING** |
| Mark as real → glossy cover reveal → IT HAPPENED spread | same file screen 6 | **MISSING** |
| Keep sheen | same file screen 7 | **MISSING** |
| Achievements back cover | same file screen 8 | **MISSING** |
| Reward art | `attached_assets/rewards/*.png` + `rewards/manifest.json` | **MISSING: OPS delivers** (placeholder art in the HTML is drawn shapes labelled "placeholder art") |

Logic: `design/MANIFEST-ACTIONS-REWARDS-LOGIC-2026-12-12.md` §4, §4b (ceremonies, streak decision), §5, §6; `design/magazine/REWARDS-ADDONS-LOGIC-2026-12-12.md` (approved, no add-on limit, glow-up counts actions never looks, open-licensed emojis); Megan Dec 12 effects update (holographic/glossy; no paparazzi flash; fireworks were "just one idea"); Megan Dec 12, word for word: "Ok I love the 3D card #4" (`attached_assets/ISSUE11_holo_gloss_demo.html` section 4). In that file use ONLY sections 1 to 4; section 5 (foil) is not approved, and sections 6 and 7 (chrome bubbles, Y2K edition) were rejected by the owner: do not build them.
Emoji license verified Dec 12 at github.com/googlefonts/noto-emoji: "Tools and most image resources are under the Apache license, version 2.0"; fonts OFL 1.1; flags in `third_party/region-flags` public domain. Recommended over Twemoji (graphics CC-BY 4.0, attribution on every use).
Code read: `lib/store.tsx` (Page, Issue back cover fields, `deleteAllData`), `lib/winLoop.ts` (`showingUpWeeks` already "never resets"), `lib/printOrder.ts` (PDF made on the phone, uploaded, Stripe checkout on the server), `api-server/src/print/` (file list only: orders, stripeClient, lulu, documents), `package.json` (reanimated 4.7.1, worklets 0.13.0, gesture-handler ~3.3.0, svg 15.16.0, linear-gradient, haptics, view-shot, media-library, sharing).

---

## THE MESSAGE (send as is, once the gates are clear)

ISSUE11 rewards and ceremonies, round 1 of max 3 for this feature (owner-approved logic, Dec 12). Build on the page maker update and the core loop you just finished; do not redo them. Do the 9 parts below (1, 1b, 2 to 8) **in order**. After each part, write one line in `artifacts/issue11/docs/2026-12-12-rewards.md` (a file): part number · done / partly / not done · changed files · test names. If you run out of room, stop at the end of a part and say which part is next.

Design source in attached_assets (match it 1:1): **`ISSUE11_round3_rewards.html`** (8 screens with the ceremonies playing; red numbers and "· vibration ·" markers are notes, never app UI; shapes labelled "placeholder art" are NOT to be shipped, real art comes from the manifest).

Hard rules for every part:
- Do NOT touch: Paywall purchase logic, `lib/membership.tsx`, `lib/membershipAccess.ts`, onboarding (`app/onboarding*`, `components/launch*`, `lib/launch*`, `lib/onboarding*`), `artifacts/api-server/` (all of it, including `src/print/` and Stripe), the print order flow (`app/print.tsx` checkout, `lib/printOrder.ts`), `app.json`, `components/AIConsentSheet.tsx`, `lib/editor/usePageExcerpts.ts`. Keep `react-native-purchases` 11.1.1.
- **No new packages.** Motion = `react-native-reanimated` 4 (shared values, `withTiming` / `withDelay` / `withSequence`, transform + opacity only, nothing per frame on the JS thread, `scheduleOnRN` for haptics from worklets), gradients = `expo-linear-gradient`, sparkles/shapes = `react-native-svg`, haptics = `expo-haptics`, card image = `react-native-view-shot`. Easing `Easing.bezier(0.23, 1, 0.32, 1)` for entrances, `Easing.bezier(0.77, 0, 0.175, 1)` for sweeps; no ease-in, no bounce. Every ceremony: tap to skip to the end state; **Reduce Motion** = no movement or sweep, a 0.5 s fade, haptic kept.
- Haptics: one per moment, the same frame as the visual, never on scroll or per frame.
- Copy: only lines quoted here or in the design file. No em dashes. "you", never "she/her". "action", never "move". No outcome promises (celebrate what she DID).
- **Levels and streak only ever go up.** No code path may lower them, reset them, or show a loss.
- All new data on the phone in `issue11:v1`; `deleteAllData` wipes it (test).

### Part 1 · Progress model (pure, `lib/rewards/progress.ts`)
a. `actionsLived(data)` = count of done actions ever (done `ManifestAction`s + done `WeeklyAction`s, de-duplicated by id), across all Issues (archive included).
b. `LEVEL_THRESHOLDS = [0, 2, 5, 10, 15, 21, 28, 36, 45, 55] as const`, then +11 per level; `levelFor(n)`; `nextLevelAt(n)`. Level 1 at 0 actions (progress never starts at zero).
c. `streakWeeks(data)` = number of distinct Monday weeks (`periodStart('weekly')`, local time) with ≥ 1 done action. It only counts up: a gap adds nothing and subtracts nothing. Store the highest value ever seen in `settings.streakBest` and display `max(streakWeeks, streakBest)` so a deleted action can never lower it (only "Delete all my data" resets).
d. `levelSeen` in settings: the level the user last saw celebrated. `pendingLevelUp(data)` = `levelFor(actionsLived) > levelSeen`.
e. `glowUpLevel(beautyActionsDone)` with thresholds 1 · 3 · 6 · 10 · 15 → 1..5; names: 1 "First glow", 5 "Main character", 2 to 4 "Glow-up level N". It counts beauty-area actions she did, never anything about how she looks.
f. Tests `tests/rewards-progress.test.cjs`: thresholds (0 → 1, 2 → 2, 10 → 4, 12 → 4, 55 → 10, 66 → 11); streak with gaps never decreases; deleting a done action never lowers the displayed level or streak; `pendingLevelUp` true once per new level; glow-up names.

### Part 1b · `HoloCard3D`: the 3D card you hold (one shared component, `components/HoloCard3D.tsx`)
Used by the level card (Part 2), the reward cards in the Rewards space and the pack drop (Parts 3, 4), and the IT HAPPENED cover (Part 6). Match screen "3D card" in the design file.
a. **Gesture:** Gesture Handler v3 hook `usePanGesture` (already installed; v3 hook form, not the v2 builder) on the card. On the UI thread, from the finger's position over the card (px, py in 0..1): `rotateY = (px - 0.5) * 30°`, `rotateX = (0.5 - py) * 30°`, both clamped to ±15°, applied as `[{ perspective: 900 }, { rotateX }, { rotateY }]` with a 120 ms `withTiming` follow (no setState, shared values only).
b. **Glare:** a radial-looking highlight (an `expo-linear-gradient` circle mask or a white ellipse at 45% opacity, blurred look via 3 stacked ellipses) whose centre follows (px, py). **Holographic rainbow:** an `expo-linear-gradient` layer at 115° (`transparent, rgba(255,0,150,.45), rgba(255,230,0,.4), rgba(0,255,200,.4), rgba(0,140,255,.45), transparent`), 250% size, translated with (px, py), opacity 0.35. Card text sits on a raised layer (translateZ look via a 1.04 scale + slight counter-translate) so it reads as depth.
c. **Release:** spring back to flat with `{ duration: 400, dampingRatio: 0.8, velocity }` (the finger's velocity carries into it); glare and rainbow ease back to the rest position. One `selectionAsync()` haptic when the finger first touches, none while dragging.
d. Keeps the auto **foil shimmer** (Part 2c) and the **glossy sheen** (Part 6b) on top: they run whether or not the card is held.
e. **Reduce Motion:** no tilt, no glare follow, no shimmer; a still card. The card still opens, shares and saves.
f. Share/Save image always uses the flat rest frame (no tilt, no glare, no moving band).
g. Tests `tests/holo-card.test.cjs`: tilt clamps at ±15°; centre touch = 0°; release returns to 0° (spring config as above); Reduce Motion renders no gesture handler and no animated layers; the shared image is the rest frame; only 1 haptic per touch.
Phone-tilt (sensors) is NOT in this round.

### Part 2 · Level-up ceremony + holographic level card (You tab; screens 1, 2)
a. Her level lives in **You** (top of the tab, under the header): "Level 4" big, "12 actions lived" small, a thin progress line to the next level, "Streak · 6 weeks". Tap → Rewards space (Part 3).
b. **Trigger:** after "You did it!" → Next, when `pendingLevelUp`, route to You with `levelUp=1` (after the Round 2 treat / next-step screens) and play the ceremony there, once per level.
c. **Ceremony (3.2 s, tap to skip):** (1) lean-in 2 s: the You screen dims to the dark stage, the old level number sits centre, a thin ring draws around it (stroke-dashoffset via SVG + Reanimated) and the number scales 1 → 1.04; (2) landing: the number counts up to the new level (each step a quick roll, transform + opacity), **`notificationAsync(Success)` the frame the final number lands**; (3) echo: the **holographic level card** (a `HoloCard3D`, Part 1b, so she can hold and tilt it) rises in (translateY 24 → 0 + opacity): a 9:16 card, ink, "Level 4" huge, "12 actions lived", "ISSUE11" small; a **foil shimmer**: an `expo-linear-gradient` band of iridescent colours (`#FFB3D9 → #B3E5FF → #D9B3FF → #FFF3B0 → #B3FFD9`, 35% opacity, `mixBlendMode` not required) sweeping diagonally across the card every 2.4 s (translateX on a rotated band, auto, NOT tilt), plus 4 to 6 small SVG sparkles that twinkle (scale 0.6 → 1 + opacity, staggered). Buttons: **Share my level** (view-shot of the card WITHOUT the moving band, at its rest frame; share sheet / Save image via the existing Story share helpers) and **Next**.
d. Reduce Motion: no ring draw, no count roll, no sweep, no twinkle; the new number and the card fade in (0.5 s), success haptic once. `levelSeen` updates when the ceremony shows.
e. Put steps and timings in `lib/rewards/ceremonies.ts` (`LEVEL_UP_STEPS`, total, reduced variant) so Node tests can read them.
f. Tests `tests/level-up.test.cjs`: plays once per new level; total 2,800 to 3,600 ms with lean-in ≥ 2,000 ms; exactly 1 success haptic; skip jumps to the card; Reduce Motion path has no translate/scale/sweep; the shared image is the rest frame (no band); card text "Level N · X actions lived".

### Part 3 · Rewards space (You → Rewards; screen 3)
a. One screen reached from the You level block: level + streak block at the top, then **Packs** (a grid: unlocked packs in colour with item count, locked ones as quiet outlines with no "locked" shame text, just the pack name), **Treats** (her treats from Round 2 with dates), **Glow-up level** badge, and **Your achievements** (the same numbers as the back cover, Part 7). Not on Home.
b. Tap an unlocked pack → its items full size (from the manifest), each as a `HoloCard3D` she can tilt. Tap "Add-ons" hint → explains they are in Tweak (no new copy: reuse "Add-ons").
c. Tests `tests/rewards-space.test.cjs`: reached from You only (no link from Home); locked packs show no "locked"/"lost"/"missed" text; numbers match `progress.ts`.

### Part 4 · Packs and unlocks from a manifest (art without code)
a. Read packs from **`assets/rewards/manifest.json`** (copy from `attached_assets/rewards/` with the PNGs; validate with zod on load; bad entries skipped, never crash):
```json
{ "version": 1, "packs": [ { "id": "chrome", "name": "Chrome objects", "area": "money", "items": [ { "id": "chrome-star", "file": "chrome-star.png", "w": 1200, "h": 1200, "label": "Chrome star" } ] } ] }
```
**Never** chrome bubble letters and no "Chrome" or Y2K edition (owner, Dec 12: "Oh no no chrome bubbles"): Balloon letters are puffy pastel letters as approved, not chrome; chrome is only the Chrome objects pack (stars, heart, key, champagne glass, dollar signs). Areas: `selflove` (Cute animals) · `money` (3D chrome objects + dollar signs) · `fitness` (Workout) · `any` (Balloon letters) · `travel` (Passport stamps) · `beauty` (Glow-up level badge) · `friends` (Moments) · `identity` (Astrology) · `real` (Angel numbers) · `background` (Animal-print page backgrounds). Art is transparent PNG at print resolution (≥ 1200 px on the long side; backgrounds 2550 × 3300).
b. `actionArea(manifestation)` (pure, `lib/rewards/areas.ts`): chips map directly (a glow up → beauty, making money → money, fix my skin → beauty); "Something else" by a small on-phone keyword table (trip/travel/city names list → travel; gym/workout/pilates/run → fitness; friend/bestie/party/date night → friends; love/self/soft/rest → selflove; else any). No AI.
c. **Unlock rule (each done action = one drop):** first done action in an area unlocks that area's pack; otherwise the next locked item of that pack; every 5th action overall drops a **Mystery pack** (a random locked pack that has art, revealed with the pack-drop moment); Balloon letters on the first action ever; Astrology at Level 2; Angel numbers on the first "Mark as real". **A pack with no art in the manifest is never unlocked or shown** (it waits; when art lands it becomes unlockable, earned history kept by counting). Earned packs are hers forever.
d. **Pack drop moment** (screen 4): after "You did it!" (before the level-up if both), the new pack's cover item drops in (translateY −40 → 0 + scale 0.95 → 1 + opacity, 400 ms), the glossy sheen (Part 6c) sweeps it once, light impact haptic at landing, label **"New pack"** or **"Mystery pack"** (mystery: a 1.2 s lean-in with the pack face-down, then it flips (rotateY via transform) to reveal). Tap to skip. Reduce Motion: fade.
e. Emojis (always available, not earned): bundle a curated set of ~150 **Noto Emoji** SVGs from github.com/googlefonts/noto-emoji `svg/` (Apache 2.0), list them in `assets/emoji/emoji.json`, add the Apache LICENSE file to `assets/emoji/LICENSE`, and the line **"Emoji art: Noto Emoji, Apache License 2.0"** in You → Help and privacy (existing licenses/about area, or one row there). Never use Apple's emoji images for stickers, the PDF or print.
f. Tests `tests/packs-unlock.test.cjs`: manifest validation (bad file → no crash, 0 packs); areas for the 3 chips + 6 keyword cases; unlock sequence for 1..12 actions in mixed areas (deterministic seed for mystery); empty-art packs never unlock; emoji set files exist with LICENSE; no Apple emoji image used in PDF.

### Part 5 · Add-ons tray in Tweak (screen 5)
a. Tweak sheet (Round 1) gets a 4th row **Add-ons** → a tray: tabs per unlocked pack + **Emojis** (+ **Backgrounds** if unlocked). Tap an item = placed at the Editor's suggested spot: inside the print safe zone (0.5 in inside trim = 48 px of 816 on the page grid), not overlapping the headline node's rect and not over any photo focal point (face proxy) ± 12% of the page; if no spot qualifies, the clearest corner of the safe zone.
b. Gestures on the page (Gesture Handler v3 hooks: pan + pinch + rotation, simultaneous, on the UI thread; spring `{ duration: 400, dampingRatio: 0.8, velocity }` on release): drag anywhere, pinch 0.4× to 3×, rotate freely (she may drag one onto a face or the headline on purpose; the app never does). Release outside the safe zone → springs back inside it (light impact haptic). Long-press → **Delete**. Commit position to the store on gesture end only (no setState per frame).
c. **No limit** on add-ons per page (owner: "scrapbook is fine"). The Editor's own composed pages never add any (Round 1 indie check applies to the Editor's pages only).
d. **Backgrounds** (animal print): full page or a band behind the headline; max 1 per spread; if the headline contrast vs the print is < 4.5:1, a flat paper band is placed under the text (no gradient).
e. Model: `Page.addons?: { id: string; kind: 'sticker' | 'emoji' | 'background'; packId?: string; ref: string; x: number; y: number; scale: number; rotation: number; z: number }[]` (x, y = centre in page units 0..1). Old pages load with none.
f. **Print and PDF exactly as seen:** `PageView` and `specToHtml` / `lib/issuePdf.ts` draw add-ons from the same numbers (same centre, size, rotation, z-order), art at full resolution (PNG ≥ 300 dpi at printed size; emoji SVG inline). Spreads: an add-on crossing the fold is drawn on both halves, clipped at the fold, so the print matches.
g. Tests `tests/addons.test.cjs`: placement avoids headline rect and focal points and stays in safe zone; spring-back keeps it inside; 0, 1, 25 add-ons on a page all render; z-order kept; the PDF HTML for a page with 3 add-ons has the same x/y/scale/rotation as the app spec (± 0.5 pt); a spread-crossing add-on appears on both halves; Editor-composed pages have 0 add-ons; 1 background per spread max.

**OWNER CORRECTION (Dec 12, word for word: "I did mention that goals/actions aren't part of the magazine"), overrides Part 6 below:** "Mark as real ✨" is a ceremony + reward only. NO "IT HAPPENED" spread, NO "Add to my issue" button, nothing added to the magazine. The IT HAPPENED card lives in You → Rewards (as a 3D card she can hold). NO level card design is approved (Megan, Dec 12: "No i never said I loved the LEVEL4 card"; her "I love the 3D card #4" was about the 3D tilt effect, not a level card). Do not build a level card until she approves one; placeholder pack icons are not final art. Dev Lead revises this part and the screens before sending.

### Part 6 · "Mark as real ✨" → glossy IT HAPPENED cover → feature spread; Keep sheen (screens 6, 7)
a. On a manifestation (Journal → My manifestations card "…" menu and its list screen): **"Mark as real ✨"** → confirm sheet (existing pattern) → ceremony.
b. **Ceremony (about 4 s, tap to skip):** (1) lean-in 2 s: dark stage, her manifestation photo enters as a magazine cover (a `HoloCard3D`: once the ceremony ends she can hold and tilt it) (cover template: her photo full bleed, masthead ISSUE11, cover line **"IT HAPPENED:"** + her manifestation in big type), held slightly small (scale 0.92) and dim (opacity 0.6) while a thin print-proof frame draws around it; (2) landing: the cover settles to full size and full brightness and a **glossy sheen** sweeps across it once, top-left to bottom-right (a white→transparent `expo-linear-gradient` band, 30% peak opacity, rotated 20°, translateX across the cover in 700 ms, `Easing.bezier(0.77, 0, 0.175, 1)`), **`notificationAsync(Success)` the frame the sheen starts**; (3) echo: the pride line fades in below (**only if the owner approved Q1**, word for word "You made this real. Be so proud of yourself."; otherwise no line), then **Add to my issue** (opens the page maker with the IT HAPPENED cover-style template as a spread: her photo + "IT HAPPENED: [her words]" + the date) and **Next**. No fireworks, no camera-flash effect.
c. **Keep sheen** (Round 1 page screen): when Keep saves the page, the same glossy sheen sweeps across the kept page once (500 ms), in the same frame as the existing success haptic (do not add a second haptic). Reduce Motion: no sheen.
d. Reward: `status: 'real'`, `realAt`; unlocks Angel numbers (Part 4c) with the pack-drop moment after Next; counts in achievements; the manifestation leaves "This week" and stays in My manifestations with a small "✨".
e. Reduce Motion: the cover fades in, no sweep, haptic once, then the line and buttons.
f. Steps in `lib/rewards/ceremonies.ts` (`IT_HAPPENED_STEPS`, `SHEEN_MS`).
g. Tests `tests/it-happened.test.cjs`: lean-in ≥ 2,000 ms; one success haptic; pride line absent unless the approved constant is set; Add to my issue opens the maker with the cover-style spread and her exact words; Keep sheen fires with the existing haptic (still 1 haptic); no "fireworks"/"flash" code paths; Reduce Motion paths.

### Part 7 · Achievements back cover (screen 8)
a. A new back cover option **"Your achievements"** (in the back cover picker next to the existing ones): ink or paper, ISSUE11 small, then her cumulative numbers in big type, one per line: "12 actions lived" · "Level 4" · "6 weeks" streak · "2 manifestations made real" · "5 packs", plus the names of manifestations made real (her words). Cumulative across Issues, never reset.
b. It is the default back cover for a new Issue once she has ≥ 1 action lived (she can switch back).
c. Prints: `lib/issuePdf.ts` back cover renders the same text from the same function (`achievementLines(data)`), inside the 0.5 in safe zone.
d. Tests `tests/back-cover.test.cjs`: lines from `achievementLines`; numbers never go down after deleting an action; PDF back cover contains the same lines; safe-zone check.

### Part 8 · Print perks: logic only, flag OFF
a. `lib/rewards/printPerks.ts`: `export const PRINT_PERKS_ENABLED = false;` `printPerk(actionsLived)` → `none` (< 10) · `20off` (10 to 24) · `free` (≥ 25), once per milestone, stored as `settings.printPerksEarned`.
b. With the flag false: nothing is shown anywhere (no Rewards row, no print screen line), nothing is sent to the server, and `app/print.tsx` / the checkout are untouched. Do NOT change `artifacts/api-server/src/print/`, Stripe, prices or coupons.
c. Tests `tests/print-perks.test.cjs`: thresholds; flag false → no UI text "% off" or "free print" anywhere in `app/` or `components/`; no change in the print order request body.

### Finish
1. `npx expo install --check` and `npx expo-doctor`: clean (paste both outputs).
2. Typecheck 0 for both packages, all app tests pass (exact counts in the results file).
3. `git diff --stat` of every do-not-touch path: empty. Paste it.
4. Results file `artifacts/issue11/docs/2026-12-12-rewards.md`: changed files per part, which packs had art at build time, and screenshots from the web preview (`?memberPreview=1&sampleIssue=1`): You with level, Rewards space, Tweak tray with 3 add-ons placed, the achievements back cover, plus the PDF page with the same 3 add-ons.

Save everything. Don't publish.

---

## Dev Lead check plan (after Replit replies)
Confirm it landed: results doc `artifacts/issue11/docs/2026-12-12-rewards.md`, telltales `HoloCard3D`, `LEVEL_THRESHOLDS`, `LEVEL_UP_STEPS`, `IT_HAPPENED_STEPS`, `SHEEN_MS`, `PRINT_PERKS_ENABLED = false`, `assets/emoji/LICENSE`, `assets/rewards/manifest.json`. Read every part's files and tests; diff the protected paths myself; render the PDF of a page with add-ons and compare. Report done · partly · missing in `drafts/replit/2026-12-12-rewards-check.md`. Feel (haptic timing, sheen smoothness) can only be judged by Megan on TestFlight: list what to try.

## First update (not this round)
- **Phone-tilt holographic** for the 3D cards and chrome stickers (foil follows the phone's tilt, not only the finger): needs `expo-sensors` + `@shopify/react-native-skia` (2 new native packages, version check vs Expo SDK 58 + a build test, replit-app-store-builds rule 5).
- Print perks ON: Stripe coupon / free-print path in `api-server/src/print` after the Lulu cost check and Megan's OK on that spec.
- Video export of "Watch the Editor work" and the "Goes to print" ceremony (already planned).

## Suggestions
- **Weekly "pack drop" on Monday instead of only per action (recommended for the first update, small):** if she did ≥ 1 action last week, Monday opens with the next item of her favourite pack. Why: a predictable return moment with a small surprise (slot machine, Tim/ZipZap "mostly predictable + controlled surprise"), with no guilt when she didn't. Needs her OK (new behaviour).
- Chrome / holo looks for stickers come from the art (Midjourney presets), not code: brief the art with a consistent light direction so stickers look printed, not pasted.
