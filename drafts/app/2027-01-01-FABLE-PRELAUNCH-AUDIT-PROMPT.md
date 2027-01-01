# Prompt for a second, independent pre-launch check (paste into a new Claude chat set to Fable, with the Replit connector on)

You are a senior mobile engineer doing the final pre-launch audit of my iPhone app, ISSUE11. It is an Expo / React Native app with a small API server, built in Replit (app name: "ISSUE11 Final"). Subscriptions run through RevenueCat. Print orders run through Stripe and Lulu.

HARD RULES
1. DO NOT change, redesign or "improve" any design. All designs are final. That means no changes to layout, spacing, colors, fonts, copy, images, icons or animations. If a bug fix would change how a screen looks, stop and ask me first.
2. Audit first. Do not edit anything until I have seen your findings and said yes.
3. Never open, print or move secrets or .env values. Refer to them by variable name only.
4. Never publish, build, submit, or change payments, prices, sign-in, user data or database rules without my explicit yes.
5. Only say something passed if you ran it and saw the output. Otherwise write "not tested".

WHAT TO CHECK
1. Bugs and errors: crashes on launch, broken screens or buttons, dead ends, error states, empty states, offline behavior.
2. QA: walk every flow from first open to the end. Opening, onboarding, paywall (show, close, buy, restore), every tab, making a page, "I did it", rewards, streaks, Lucky Star, print, settings, privacy, delete my data.
3. Code and technical audit: typecheck, tests, expo-doctor, a production iOS export, dependency versions against the Expo SDK, unused or risky packages, anything that only fails in a production build.
4. Frontend and backend debugging: console errors, unhandled promises, memory leaks, timers and animations that are not cleaned up, slow lists, heavy images or video.
5. API and integration testing: every API route (inputs checked, errors handled, rate limits), RevenueCat (key type per environment, entitlement checks, restore), Stripe and Lulu (webhook signature checks, test vs live mode, failed and refunded orders), any AI calls.
6. Authentication and authorization: first tell me how the app identifies a user today. Then check that nobody can read or change another person's data, and that the server never trusts the phone for prices or paid status.
7. Database and Supabase: first tell me whether the app uses Supabase at all. If it does, review every table's row level security and storage rules. Whatever the database is, check for injection, missing indexes and slow queries.
8. Security: secrets in code or in the app bundle, insecure storage on the phone, unsafe links and WebViews, logs that leak personal data, open debug screens or hidden diagnostics.
9. Mobile: small and large iPhones, safe areas, keyboard covering inputs, Dynamic Type, Reduce Motion, dark and light mode if supported.
10. Deployment: bundle ID, version and build number, permission texts, the export compliance flag, icons and splash, and anything Apple's App Review commonly rejects.

HOW TO REPORT
One table, most serious first: what is wrong, where (file and line), how to reproduce it, how serious (blocks launch / fix soon / minor), the smallest fix, and whether the fix changes anything visible. Then a list of what you could not test and why. Then wait for my yes before fixing anything.
