# Paste this in the Replit Agent chat, with issue11-app-screens-49.zip attached (Dec 8)

Why: Megan, Dec 8: "replit didn't receive any app screens outside of the onboarding". Correct. Her 49 app screen designs (design/app-v1-screens/) were never uploaded to Replit. Since Dec 5, the fidelity rounds described them in words and numbers instead.

---

Attached: issue11-app-screens-49.zip. It holds my 49 final app screen designs, as JPGs at 2x of 390pt.
Unzip it to attached_assets/app-screens/. These images are the source of truth for every screen after onboarding. Rebuild each screen 1:1 to its image: layout, spacing, type sizes, colours, photo crops, icons and copy.

Screen codes:
- MH2/WG1: Home
- IS1–IS8: Issue, Reader, Pick, Layout, Added, Edit, Print, Name
- EX1, EX2, EX5–EX7: Explore, Close-up, Saved, Search, Missing
- JR1–JR6: Journal
- FC1–FC6: Focus
- YO1–YO7: You
- ED0–ED5: the Editor
- CP5: Consent

Do NOT build or change:
- EX3 Sessions and EX4 Player: no audio in v1.
- CP1 Sign in: no accounts in v1.
- CP2 Paywall: keep the current paywall. Don't touch Paywall.tsx, lib/membership.tsx or lib/membershipAccess.ts.
- The print, Stripe or Lulu logic. IS7 is visual only.
- Onboarding: it is already done.

Keep all of today's onboarding fixes.

Rules:
- Where an image shows a stock photo on a cover, use the user's own photo, or the blank cream cover when there is none.
- Dark screens are solid #0B0B0B.
- Text must stay readable: 4.5:1 contrast.

When done:
1. Screenshot every screen at 390x844 and save it next to its design image as attached_assets/testing_screenshot/2026-12-08-app/<CODE>-app.png.
2. List any screen you could not match and why.
3. Restart the expo workflow so the Expo Go QR serves the new code.

Save everything. Don't publish.
