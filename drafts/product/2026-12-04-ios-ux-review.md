# iOS UX + App Review check: onboarding + paywall (Dec 4, 2026)

**By:** 🩵 Product Lead · **Approved by Megan:** Dec 4 ("ok ok yes") · **Submit by:** Sun Dec 6
**Reviewed:** `design/onboarding/final-2026-12-03/` (A01–A39, B01–B16, C01) rendered with Playwright at 390×844 @1x, plus Megan's post-design paywall decisions.
**Not reviewed:** the live Replit build itself (read-only rule: no Replit access). Every item below should be checked on the Replit build / TestFlight before submitting.
**Sources:** Notion "Skill: iOS Mobile UX Review (Apple HIG + NN/g)", `paywalls` skill, App Review Guidelines 3.1.2 / 5.1.1 / 5.1.2 / 5.2.1, HIG Privacy + Buttons, `design/APP-STATUS-2026-11-24-replit-check.md`.
**Scope:** onboarding is locked (ONBOARDING-V3). Only rejection risks, real usability problems and rule breaks are listed.

**What already passes:** Close always visible top right; billed price ($39.99/year) is larger than the per-month line; trial, auto-renew and cancel terms are in the fine print; Restore/Terms/Privacy present; photo picking uses the iOS picker (no full library permission needed); AI consent has a real "Not now" and says "an AI provider"; no em dashes; no audio or "session" copy left; progress line or page number on every question screen; Back on every screen after A01.

---

## REJECTION RISK (must fix before submitting)

| # | Screen | What's wrong | Reference | One-line fix |
|---|---|---|---|---|
| 1 | C01 Paywall | Nothing says what the subscription gives you. Only "Your issue is waiting. Keep making it." | 3.1.2(a): clearly describe what the user gets for the price | Add 2–3 short lines above the plans (e.g. every page of your Issue · your journal · the Editor). Payments copy: Megan approves. |
| 2 | C01 Paywall | Fine print and button are written for Yearly only. With Monthly selected the text still says "7 days free, then $39.99/year". | 3.1.2(a) + Schedule 2 §3.8(b): terms must match the plan being bought | Swap the fine print and button per plan: Monthly = "Subscribe for $9.99/month" + "$9.99/month. Renews automatically each month unless canceled…". |
| 3 | C01 footer + metadata | Restore / Terms (EULA) / Privacy must work. Nov 24 check found in-app "provisional" text, not real links. | 3.1.2(a) (functional links to Terms + Privacy in app AND in App Store Connect) · 5.1.1(i) | Link to the live issue11.app/terms and /privacy; add the same links in App Store Connect (EULA field + description). Restore calls StoreKit/RevenueCat restore. |
| 4 | You (after onboarding) | V3 adds sign-in after purchase. Delete account was still a placeholder on Nov 24. | 5.1.1(v): apps with account creation must offer in-app account deletion | Make Delete account real (deletes account, Issues, photos server-side) before submitting. Needs Megan's approval (account deletion). |
| 5 | A35 Reminders · B14 Page nudge | The custom screen before the iOS notification prompt has an "Allow" button. Reviewers read it as a fake system prompt. | HIG Privacy (pre-alert screens: use "Continue" or "Next", not "Allow") · 5.1.1(iv) | Rename the button "Continue". On B14, if "No nudges" is picked, the button reads "Next" and the iOS prompt is not shown. |
| 6 | A36 Meet the Editor | The consent screen is good. Missing pieces sit around it: the Privacy Policy and App Privacy labels must say what is sent to the AI provider, and "Not now" must truly send nothing. | 5.1.2(i): disclose and get explicit permission before sharing personal data with third-party AI | Name the provider + data in the Privacy Policy and App Privacy labels (in-app copy stays "an AI provider"); check that Not now = no API calls; AI on/off in You. |

## SHOULD FIX

| # | Screen | What's wrong | Reference | One-line fix |
|---|---|---|---|---|
| 7 | C01 Close · footer links · all Back buttons | Tap areas too small: Close is 36×17pt, footer links are 16pt tall, Back circle is 40×40 (A02, A28, A35, A36…), chevron Back is 22×22 (A05, A06, A09, A30, A31, A34, B12, B13). | HIG: hit targets ≥ 44×44pt | Keep the look, pad each hit area to 44×44pt. |
| 8 | You: "Become a member" row | "Unlock every page, your journal and print." Print is sold separately ($29.99 in the paywall fine print), so this promises something the subscription doesn't include. | 3.1.2 / 2.3.1: accurate description | "Unlock every page and your journal." (Megan decides) |
| 9 | C01 Paywall | "Founding member price" suggests a limited offer. If there's no real end date or rule, it reads as fake scarcity. | 3.1.2 + 5.6 (no misleading pressure) · paywall rules (no fake urgency) | Make it true and say so (e.g. this price stays as long as you stay a member, ends Dec 31), or remove it. Megan decides. |
| 10 | A35 Reminders | Sample notification says "Your Issue: the woman who shares her work". Breaks the "you, never she/her" rule. | Copy rules | "Your Issue: share one piece of your work this week." (locked screen: Megan OK needed) |
| 11 | C01 headline · A01 · A37 | Outcome-promise lines: "Gorgeous, gifted & well paid." (on a payment screen), "Turn your dreams into reality.", "proof that you're changing". | Copy rule (no outcome promises) · 2.3.1 / 3.1.2 misleading claims | Megan to judge. Highest risk is "well paid" on the paywall: e.g. "Your Issue is waiting." as the headline. |
| 12 | A09 · B08 Inspiration | Real celebrity names as picks can read as an implied endorsement. Low risk with names only and no photos. | 5.2.1 (third-party rights / publicity) | Names only, never their photos. Keep them out of App Store screenshots and metadata. |
| 13 | A28 · A29 · B10 | "Your photos stay on your phone." must be literally true. Print orders or cloud save after sign-in would upload them. | 5.1.1 + 2.3.1 (accurate data claims; must match App Privacy labels) | Check the Replit build. If photos ever upload, change the line and declare Photos in the privacy labels. |

## LATER

| # | Screen | What's wrong | Reference | One-line fix |
|---|---|---|---|---|
| 14 | Part A flow | 39 screens before the paywall, no global skip. High drop-off risk. It's locked, so we measure instead of cutting. | NN/g onboarding length; HIG onboarding "fast and optional" | Log a drop-off event per screen and review after 2 weeks of real data. |
| 15 | Limited preview + paywall cadence | Close → cover + page 1, locked taps reopen the paywall, then once a week on app open. That's fine. App Review needs to be able to reach it. | 2.1 (reviewer must reach paid features) | In the Review Notes: how to reach the paywall, that Close gives a limited preview, plus sandbox/demo account steps. |

---

## Needs Megan (only she can decide)
1. Payments copy: benefit lines on the paywall (#1), and "well paid" (#11).
2. "Founding member price": is it real (until when, for whom), or should it go (#9)?
3. Price check: `.pipeline/lessons.md` CURRENT FACTS (Nov 13) still says yearly is $69.99, while the paywall now says $39.99. Confirm $39.99 is final and set the same price in App Store Connect and RevenueCat, so the paywall and the purchase sheet match (a mismatch is a 3.1.2 rejection).
4. Part A doesn't build a page 1 in onboarding (only Part B, M11). What does the "cover + page 1" limited preview show for Part A people?
