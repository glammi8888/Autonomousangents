# App screens HTML port: SENT (Dev Lead, Dec 9, 2026)

Status: **SENT** once with update_app_using_prompt, Dec 9. Replit idle before send (ask_question: "No."). Reply phase "updating"; app timeUpdated 2026-12-09T00:46:09Z. Approval: Megan, Dec 9, "Yes that is Claude design export" (relayed by the coordinator, who told her yes = send now); within Dev Lead standing permission (fidelity to her approved designs). Step 0 now names the zip attached_assets/ISSUE11_app_screens_final_1796777951972.zip. This is app screens fix **round 2 of 3** (round 1 = `2026-12-09-app-screens-r1-SENT.md`, graded in `2026-12-09-app-screens-r1-check.md`).
Why: Megan, Dec 9: "it's like a stranger's app". Replit only had JPGs of the app screens, so it guessed sizes. The onboarding went over as HTML and came out right (`2026-12-09-planB-claude-design-import.md`).
Approved scope: Megan's 49 designs (`design/app-v1-screens/`), her Dec 9 tap answers (YO6 live price, CP4 copy) and her Dec 4/Dec 8 rules in `.pipeline/lessons.md`. Nothing new is added.
Skills used: expo-overview, expo-native-ui (native ports, no WebView), app-store-review. Map: `graphs/app/GRAPH_REPORT.md` still maps the old starter, so the Replit files were read directly.

## Before sending (Dev Lead or OPS, 5 minutes, free)
1. Megan exports the app screens from Claude Design as HTML and drags the files (or the zip) into the Replit chat or the file tree, into `attached_assets/app-screens-html/`.
2. **SOURCE CHECK** (`list_app_files attached_assets/app-screens-html`). Every in-scope code below needs its own HTML file, or one HTML file where each screen is labelled with its code. Missing any → stop and tell Megan the same day which codes are missing. Don't send and don't describe the missing screens in words.
3. Replit is idle (`ask_question`: "is any task running?"). On Dec 9 it said none running (6, 15, 21, 23 paused).
4. Then paste the message below as ONE message. Save it as `2026-12-09-html-port-SENT.md` with the send time and log one line in `.pipeline/lessons.md`.

Note: `attached_assets/` already has `ISSUE11_app_screens_final_1796777951972.zip` (uploaded after Dec 8, contents unknown from here). If that zip IS the HTML export, ask Replit in step 0 to unzip it into `app-screens-html/`, then run the source check.

---

## Message to paste (one message)

App screens round 2: port my app screens 1:1 from their HTML source. My HTML export goes in attached_assets/app-screens-html/ (step 0). It replaces the JPGs as the source of truth for every screen below. The JPGs in attached_assets/app-screens/ are only for comparison.

SOURCE CHECK. These HTML files are expected (one file per screen, named by its code, or one file with every screen labelled by its code):
MH2Home · IS1Issue · IS2Reader · IS3Pick · IS4Layout · IS5Added · IS6Edit · IS7Print · IS8Name · EX1Images · EX2CloseUp · EX5Saved · EX6Search · EX7Missing · JR1Wall · JR2Write · JR3Done · JR4Entry · JR5Empty · JR6Editor · FC1Pick · FC2Own · FC3NotYet · FC4Smaller · FC5Lands · FC6Done · YO1You · YO2Improve · YO3Thanks · YO4Notifications · YO5Issues · YO6Membership · YO7Icon · ED0Home · ED0Explore · ED0Issue · ED1Open · ED2Chat · ED4Suggest · ED5Settings · CP3Delete · CP4Deleted · CP5Consent (43 screens).
Step 0, before any porting: my Claude Design HTML export is attached_assets/ISSUE11_app_screens_final_1796777951972.zip. Unzip it into attached_assets/app-screens-html/ (not /tmp) and keep it there. Then run the SOURCE CHECK: list every file found, match each to the 43 codes above, and write in attached_assets/testing_screenshot/2026-12-09-html/NOTES.md which of the 43 are present and which are missing (plus any extra screens in the export, which you don't build). If a code has no HTML, do not build that screen from the JPG or from a description. Leave it as it is today and list it as "no source".

How to port:
- Port each screen from its HTML and CSS into the existing Expo screen that shows it today, with native components (View, Text, Image, Pressable, ScrollView, expo-image). Do NOT embed the HTML, no WebView.
- Take the numbers from the CSS: font family, size, weight, line height, letter spacing, colours, margins, paddings, radii, image sizes and crops. 1 CSS px = 1 pt at 390 wide.
- Copy every string exactly as in the HTML. Don't add, remove or reword text, except the two approved screens below.
- Keep all existing behaviour, data and navigation. This round changes how screens look, not what they do.

Do NOT build or change:
- EX3 Sessions and EX4 Player (no audio in v1), CP1 Sign in (no accounts in v1), CP2 Paywall (keep the current paywall), WG1 and any widget.
- Files: components/Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts.
- Print logic: lib/printOrder.ts, lib/issuePdf.ts, app/print.tsx, everything in artifacts/api-server, and the print order code in app/(tabs)/issue.tsx (getPrintConfig, orderPrint, verifyPaidPrint, the consent checkbox state). IS7 is visual only: keep its consent sentence, privacy sentence, "Order my print · $29.99" and the rule that the print block hides when print is off.
- Onboarding: components/launch/*, components/LaunchOnboarding.tsx, lib/launch*.ts, lib/onboarding*.ts. It is done.
- If any screen would need an edit in one of these files, skip that part and list it in NOTES.md instead.

Keep my approved copy:
- YO4 Notifications: keep the copy from round 1 as it is now ("Notifications.", "Each one opens the exact screen. Nothing more.", the 5 rows, the live pace and reminder time). Port only its sizes and spacing.
- CP4 Deleted: keep "Your data is deleted." and "Your issues, photos and journal are gone from this phone. Thank you for being here." The HTML says "account" and "our servers", which is wrong for this app. Port only its layout.
- YO6 Membership: keep the live price and renewal date from useMembership() exactly as round 1 built them. Never hard-code a price.

Rules:
- Black stage: dark screens are solid #0B0B0B. No gradient glow behind them.
- No stock photo on covers: where the HTML shows a stock photo on a cover, use the person's own photo, or the blank cream cover when there is none.
- Text must stay readable: at least 4.5:1 contrast. If the HTML has text below 4.5:1, list it in NOTES.md with the screen code and keep the HTML colour.
- Fix ONLY what is listed here. No other refactors, renames, new packages or test removals.

When done:
1. Screenshots at 390x844: attached_assets/testing_screenshot/2026-12-09-html/<CODE>-app.png next to <CODE>-design.png (a render of the HTML). For member screens, use the existing dev member preview (lib/devMemberPreview.ts: ?memberPreview=1 on the web preview, or the wordmark long-press in a dev build). Development only: never set it in a production or build environment. If your capture tool still cannot get past onboarding to the member screens, say so plainly in NOTES.md and do not fake or mock the screenshots.
2. In NOTES.md: every screen as done · partly · no source, with the reason for anything not matched.
3. sha256 of components/Paywall.tsx, lib/membership.tsx and lib/membershipAccess.ts before and after. They must not change.
4. Run typecheck and tests and paste the counts. Say which tests, if any, were removed or skipped, and why.
5. Restart the expo workflow so the Expo Go QR serves the new code.

Save everything. Don't publish.

---

## Check after it lands (Dev Lead, `2026-12-09-html-port-check.md`)
Telltales: `attached_assets/testing_screenshot/2026-12-09-html/NOTES.md` exists · protected sha256 = `1998f21a…` / `42c1722b…` / `e9c35cfa…` (Dec 7 record) · a CSS number from one HTML file (pick one font size) appears in its .tsx · no `WebView` import added · `issue.tsx` print functions unchanged.
If round 2 leaves gaps, round 3 is the last one; after that, report to OPS/Megan.
