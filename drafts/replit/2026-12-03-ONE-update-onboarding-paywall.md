Please build this as ONE update to ISSUE11. Attached: ISSUE11-onboarding-paywall-final.zip (the design), icon-wordmark-black-1024.png and print-spread-megan.webp.

1. ONBOARDING + PAYWALL (the zip)
Open index.html and README.md in the zip. Build all 56 screens as real native screens that match the HTML mockups pixel for pixel: layout, type, colours, images and copy, exactly as written. Don't embed the HTML. Use the images in the zip's assets folder.
- Two paths split on screen 1: Part A (screens A01 to A39) and Part B, the magazine maker (B01 to B16). Both end on the paywall C01. Follow the branching notes in README.md: the cover star name and the chosen topics carry through to every cover; up to 10 own photos, one picked as the cover; photos stay on the phone.
- Screen 33 / B13 asks for notifications. Screen 34 asks for AI consent and must say "an AI provider" (never a brand name).
- Replace the current onboarding with this one.

2. PAYWALL (C01) RULES
- Use the RevenueCat "default" offering. Show the prices the App Store returns, never hardcoded numbers. Today that is: Yearly with a 7-day free trial, $39.99/year, with the line "$3.33/month after the free trial · Founding member price"; Monthly $9.99, no trial.
- Keep the fine print under the button, Restore purchases, Terms (EULA) and Privacy links exactly as designed.
- "Close" must work.

3. NO AUDIO IN THIS VERSION
Hide (don't delete) everything audio: Audio/Listen screens, the Home "now playing" player and session cards, the "Sessions" tab in Explore (keep Images and Saved), any session suggestion after an action. In app.json turn off ios.infoPlist.UIBackgroundModes "audio" and expo-audio enableBackgroundPlayback.

4. FOCUS TAB STARTER IDEAS
Replace "Go to the gym twice this week" and "Limit social media scrolling to 1 hour per day" with "Wear the red lipstick to dinner." and "Take yourself on a solo coffee date." Keep "Book yourself a facial." and the "Write my own action" row.

5. PRINT SCREEN (Issue complete, 40 of 40)
Pale pink paper background, ink wavy ISSUE11 masthead, "ISSUE 01 · COMPLETE / YOUR PERSONAL MAGAZINE" with a thin rule, the attached print-spread-megan.webp as the hero image, "40 of 40." and "Your issue is ready to print.", ink pill button "Order my print · $29.99" (opens the issue11.app order page), grey line "Printed and shipped to you. Issue 02 starts after your order."

6. APP ICON
Use the attached icon-wordmark-black-1024.png as the app icon (1024×1024, square corners). Keep the icon picker: unhide You → App icon and the onboarding "Your icon" screen (A34 / B13) with Wordmark preselected. Use the 8 attached icons (ISSUE11-app-icons-1024.zip: Glitter, Glow, Blur, Tinsel, Plastic wrap, Shimmer, Wordmark, Wordmark white) as iOS alternate icons, matching the "Your icon" screen.

Copy rules everywhere: "you" (never "she/her"), "action" (never "move"), no em dashes, no AI brand names.

When you're done, tell me in plain words: what you built, anything you couldn't match exactly, and anything I need to test on my iPhone.
