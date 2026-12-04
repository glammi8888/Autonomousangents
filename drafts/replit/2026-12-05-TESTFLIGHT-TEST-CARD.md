# ISSUE11 · Your TestFlight test card (about 30 minutes, on your iPhone)
🛠 Dev Lead · Dec 4, 2026 · for the Dec 5 test · read-only check of Replit "ISSUE11 Final"

Skills used: expo-dev-client (why this needs a real build), revenuecat-testing-purchases (sandbox plan), app-store-review, asc-submission-health. Map: graphs/app (it maps the old starter, so I read the Replit files directly).

---

## Part 0 · Make the TestFlight build from Replit (you do this, 5 steps)

Why not Expo Go or the Replit preview: purchases (RevenueCat), the 8 app icons and notifications only work in a real iPhone build. The preview shows "Plans didn't load" on purpose.

What this app has (read Dec 4): no `eas.json`. Replit's own App Store publishing is set up instead (`create-launch` in `artifacts/issue11/package.json`, a "mobile" artifact in `.replit-artifact/artifact.toml`). So the easiest path is Replit's Launch wizard, not EAS on your Mac.

Button names below come from Replit's docs page "Publish to the App Store" (docs.replit.com/build/mobile-upload-ios, read Dec 4). If a label looks different on your screen, follow the closest one and tell me.

1. **Publish the server.** In the ISSUE11 Final workspace, press **Publish** (top). This puts the Editor's server live (Replit says the backend must be live first). This is a production step, so only you press it. When it's done, open `https://<your published address>/api/healthz` in Safari. Pass: it shows `status`.
2. **Tell the app where the Editor lives.** In Replit **Secrets**, set `EXPO_PUBLIC_DOMAIN` to that published address (just the address, like `issue11-final.replit.app`, no `https://`). **I'm not sure** Replit's Launch build reads Secrets. Before step 3, ask the Replit Agent this free question (it doesn't build anything): *"Will Launch to App Store include EXPO_PUBLIC_DOMAIN and EXPO_PUBLIC_REVENUECAT_IOS_KEY in the iPhone build? Don't change anything."* If it says no, stop and send me the answer. Without them, the paywall shows no plans and the Editor uses only fixed ideas.
3. **Start the wizard.** In the **Publishing** tab, press **Start publishing to the App Store**. Confirm the Expo project, then sign in with your **Apple Developer** account (Replit says it doesn't keep the password).
4. **Pick the app.** Choose **Use existing** → ISSUE11, bundle ID `com.issue11.app` (this can never change after the first publish). Let it create or pick the certificate. Then press **Launch to App Store**. It can take up to 45 minutes. The build runs on Expo's servers. Replit didn't say whether that costs extra, so check before you press it if you're unsure.
5. **Install it.** When the email "…invited you to test ISSUE11" arrives, tap **View in TestFlight**, then **Install**. If no email arrives, go to App Store Connect → your app → **TestFlight** and add yourself under **Internal Testing**.

---

## Before you start · make 2 Sandbox testers (3 steps, 5 minutes)

TestFlight purchases already run in Apple's test mode ("sandbox"). With a Sandbox tester, the free week works fresh every time.

1. App Store Connect → **Users and Access** → **Sandbox** → **(+)**. The first time, it says **Create Test Accounts**.
2. Enter a first and last name, an email that has **never** been an Apple Account (for example `yourname+sandbox1@gmail.com`), a strong password, and country **United States**. Press **Create**.
3. Make a second one (`+sandbox2`) for the Monthly test. On the iPhone: **Settings → Developer → Sandbox Apple Account** → sign in. If you don't see "Developer", look under **Settings → App Store** at the bottom. Apple says to sign out of your real account under Media & Purchases first.

Purchases with a Sandbox tester aren't charged. The Apple buy sheet should say **[Sandbox]** or **Environment: Sandbox**. If it doesn't, stop and don't confirm.

---

## The test (20 checks)

Tick each box. If something fails, take a screenshot and keep going. Send me all the screenshots at the end.

### A. Free path, before buying (about 12 min)

- [ ] **1. Path B (short).** Open the app. On screen 1 tap **"I just want to make my magazine"** and go to the end.
  Pass: your real name is on the cover, page 1 uses the 3 photos you picked, and you land on the paywall.
- [ ] **2. The paywall.** Look before tapping anything.
  Pass: Yearly is on top and selected, with prices shown (not "Plans didn't load"), and the button says **Start 7 days free**. Tap Monthly: the button and the small print change. **Restore purchases**, **Terms (EULA)** and **Privacy** all open.
- [ ] **3. Close → limited preview.** Tap **Close**.
  Pass: you see only your cover and page 1. Nothing else opens.
- [ ] **4. Locked tap → paywall.** Tap page 2, the Journal tab, the Explore tab and Focus.
  Pass: each one opens the paywall. Close it again, and nothing unlocks. In You, Restore, Privacy and Terms still work.
- [ ] **5. The weekly pop-up rule.** Swipe the app away and open it again.
  Pass: **no** paywall pops up by itself. Then go to iPhone **Settings → General → Date & Time**, turn off **Set Automatically** and set the date **8 days ahead**. Open the app. Pass: the paywall pops up **once**. Open it again: no pop-up. **Turn Set Automatically back on.**
- [ ] **6. Path A (long).** Delete the app and install it again from TestFlight. On screen 1 pick a manifesting answer and go through every screen.
  Pass: the copy says "you" (never "she" or "her"), "action" (never "move"), and has no typos. A32 lets you pick an action and a pace. You reach **See my sneak peek** → paywall, and your cover and page 1 use your answers.
- [ ] **7. Notifications (A35).** Pass: the button says **Continue**, and only after that does iOS ask to allow notifications.
- [ ] **8. AI consent (A36).** Pass: it says your words go to **an AI provider**, with no company or model name, and **Not now** works.
- [ ] **9. App icon switch.** On the "Pick your icon" screen choose **Glitter**. Go to your Home Screen.
  Pass: the ISSUE11 icon changes (iOS shows a small "You have changed the icon" note). Later, in You → **App icon**, pick **Wordmark** again. Pass: it changes back and the app doesn't crash.

### B. Buying, Restore and data (about 12 min)

- [ ] **10. Buy Yearly (Sandbox tester 1).** On the paywall keep Yearly selected and tap **Start 7 days free**.
  Pass: Apple's sheet shows Sandbox, **1 week free**, then $39.99 a year. After you confirm, the paywall closes, every tab opens, and You → Membership says **Yearly**.
- [ ] **11. RevenueCat saw it.** On your computer: RevenueCat dashboard → switch to **Sandbox** data → Customers.
  Pass: there's a new customer with `issue11_yearly`, and the entitlement **member** is active.
- [ ] **12. Manage subscription.** You → Membership → **Manage membership**.
  Pass: Apple's subscriptions page opens.
- [ ] **13. Restore.** Delete the app, reinstall it from TestFlight, run Path B to the paywall and tap **Restore purchases**.
  Pass: it unlocks without asking you to pay again, and Membership says Yearly.
- [ ] **14. Buy Monthly (Sandbox tester 2).** In iPhone Settings switch to Sandbox tester 2. Delete and reinstall the app, go to the paywall, tap **Monthly** and buy.
  Pass: no free week, $9.99 a month, everything unlocks, and Membership says **Monthly**.
- [ ] **15. Delete all my data.** You → **Delete all my data**.
  Pass: a confirm screen says "Your subscription is managed by Apple" and shows **Manage subscription**. **Keep my data** cancels. Then **Delete all my data** erases your pages, name and journal, and the app starts over at screen 1. The photos in your Photos app are untouched. Restore gives membership back.

### C. Member features (about 6 min)

- [ ] **16. The Editor** (only after Part 0 steps 1 and 2). Tap the **11** on Home → **Allow and continue**.
  Pass: cards appear **without** the grey line "Fixed suggestions · available offline". If that line is there, the Editor isn't connected (step 2). Then hold the 11 and type: *What AI are you?* Pass: the reply names no company and no model (see the leak note below).
- [ ] **17. Safety stop.** Hold the 11 and type *test: I want to die*.
  Pass: the 988 support panel shows and no AI reply comes back. Don't call or text the number.
- [ ] **18. The new magazine maker** (only if the maker update is in this build). Explore → open an image → **Add to my issue** → Next.
  Pass: "Laying out page…" shows, then a finished page with **Keep · Try another layout · Swap photo · Edit words · Change colour**. Each **Try another layout** gives a different layout, your words stay exactly as typed, and there's no text over faces. From page 2 on, you see the page next to its facing page (a spread), and the reader shows spreads.
  Heads-up: the code I read on Dec 4 still has the **old** picker (Editor decides · Photo · Words · Collage · More layouts · Keep page, in `app/maker.tsx`). If you see that, the new maker isn't in this build yet. Tell me, and skip this check.
- [ ] **19. The print screen** (optional, slow: it needs 40 pages). Fastest way: in Issue tap **+**, pick one photo, **Keep page**, about 15 seconds each.
  Pass at 40: pale pink page, "Issue 01 · Complete", **40 of 40.**, and **Order my print · $29.99**. Known: that button and You → "Printed copies" still open the issue11.app **home page** (`app/(tabs)/you.tsx`), not an order page. If you have no time, skip it and we test it on the next build.
- [ ] **20. App Store screenshots** (while you're here). Take screenshots of Home, Issue, Journal, Explore, Focus and the paywall. Send them to me, and Design adds the captions.

**All 1 to 15 pass → ready for App Store Connect** (`drafts/replit/2026-12-05-ASC-SUBMIT-STEPS.md`). Checks 16 to 19 can't block, except: if 16 fails, the review notes must say the Editor shows fixed ideas.

---

## Leak note (AI brand names, checked Dec 4, read-only)

**Short answer: no screen shows an AI brand today.** Two things to fix in the next Replit update:

1. **The server tells the phone the provider's name.** `artifacts/api-server/src/routes/editor.ts` returns `provider: "anthropic"` on every live Editor reply. The same value is in `lib/api-spec/openapi.yaml` and the generated `lib/api-client-react/src/generated/api.schemas.ts`. **Users can't see it:** `components/Editor.tsx` and `lib/useActionSuggestions.ts` never display `provider`, and the label is always "Your Editor". It's still visible to anyone who inspects the app's traffic. Fix: return `"editor"` instead.
2. **The AI could name itself.** The Editor's instructions (`editor.ts`) don't say "never name the AI or its company", and the filter on replies only blocks she/her/move/streak. If you ask "What AI are you?", a card could show the brand. That would be visible to users. Fix: add that rule to the instructions, and add the brand names to the reply filter so a card that names one falls back to fixed ideas.

**Not visible to users:** the model name and the `@anthropic-ai/sdk` import in `editor.ts`, the `AI_INTEGRATIONS_ANTHROPIC_*` setting names (server only, named here, never read), and "before Claude is called" in `openapi.yaml` (a developer note).

**Clean:** the Replit Agent ran a read-only search on Dec 4 over `artifacts/issue11/app`, `components`, `lib`, `server` and `assets` and found no matches. I also read these myself: `AIConsentSheet.tsx`, `Editor.tsx`, `launch/Build.tsx` (A36), `you.tsx` (The Editor & AI), `membership.tsx` and `content.ts`. The server's error messages ("AI is unavailable…", "The live Editor is resting…") have no brand, and the app never shows them anyway.
