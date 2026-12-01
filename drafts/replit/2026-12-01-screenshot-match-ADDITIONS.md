# Add to the ONE Replit update (after Megan's onboarding designs) · Dec 1, 2026
Status: APPROVED by Megan Dec 1 ("1. Yes"). Goes into the ONE consolidated Replit update after her onboarding + paywall designs; never on its own.
Why: App Store screenshots v4 (design/app-store/screenshots-v4/) scored 9/10; the last point needs the app to match them (Apple guideline 2.3.3).

1. **Focus tab, Editor's 3 suggestions:** the first suggestions a new member sees must feel like a magazine, not a habit tracker. Replace "Go to the gym twice this week" and "Limit social media scrolling to 1 hour per day" in the starter suggestions with ideas like "Book yourself a facial." (keep), "Wear the red lipstick to dinner.", "Take yourself on a solo coffee date." Keep the "Write my own action" row.
2. **Print screen (Issue complete, "40 of 40"):** match design/app-store/screenshots-v4/screens/6-print-magazine.jpg: pale pink paper background, ink wavy ISSUE11 masthead, "ISSUE 01 · COMPLETE / YOUR PERSONAL MAGAZINE" row with a thin rule, the printed-magazine photo (design/app-store/screenshots-v4/assets/print-spread-megan.webp) as the hero, "40 of 40." + "Your issue is ready to print.", ink pill "Order my print · $29.99", grey line "Printed and shipped to you. Issue 02 starts after your order."

After it lands: Megan takes 2 TestFlight screenshots (Focus, Print) → OPS drops them into screenshots-v4 and regenerates.

3. **No audio at launch (Megan, Dec 1: "remove audio sessions from our first launch"):** hide everything audio for v1, don't delete the code: the Audio/Listen screens, the Home "now playing" player and session cards, the "Sessions" tab in Explore (keep "Images" and "Saved"), any session suggestion after an action, and the onboarding "How do you want to practice?" screen. Audio comes back in v1.1. After it lands, recapture Explore (screenshot 2 + video) without the "Sessions" tab.

4. **Remove background audio for v1 (found Dec 1 in artifacts/issue11/app.json):** `ios.infoPlist.UIBackgroundModes: ["audio"]` and the expo-audio plugin's `enableBackgroundPlayback: true`. With audio hidden, Apple can reject an app that declares background audio it doesn't use (guideline 2.5.4). Turn both off for v1; add back with audio in v1.1.

5. **App icon = Wordmark on black (Megan, Dec 1: "I like the wordmark on black background").** Replace artifacts/issue11/assets/images/icon.png with design/app-icon/icon-wordmark-black-1024.png (1024×1024, no transparency, square corners; iOS rounds them). Keep it as the only icon in v1.
