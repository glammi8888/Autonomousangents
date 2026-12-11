# Public keys into the iPhone build (prepared Dec 11; SENT 20:35 UTC after Megan's "ok", see 2026-12-11-public-keys-and-build4-corrections-SENT.md)

**Waits for Megan's explicit OK** (touches the RevenueCat reader in the protected lib/membership.tsx: CLAUDE.md rule 4). The Manager says when.

## Why
"Plans didn't load" on TestFlight build 4: Replit's Expo Launch build does not inline Replit Secrets / Production app secrets into the JS bundle. So in the iPhone app `EXPO_PUBLIC_REVENUECAT_IOS_KEY`, `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` (and probably `EXPO_PUBLIC_DOMAIN`) are undefined. Evidence: RevenueCat shows 0 customers, even sandbox; the key in Secrets is the right ISSUE11 App Store `appl_` key (Megan checked); offering "default" is current with 2 packages; Replit: Launch ignores eas.json and keeps no logs. Code: membership.tsx sets `available = false` without the key and shows "Plans didn't load..." with no network call.
Effect of the missing values today: no plans (RevenueCat), no fresh catalogue (Supabase; bundled content only), no Editor / print server address (domain).

## Exactly what changes (read from Replit Dec 11, 20:05 UTC, commit b86a5fd; line numbers may shift by a few after the build 4 fix round)
| File | Line now | Change |
|---|---|---|
| artifacts/issue11/app.json | after `"experiments"` / before `"backgroundColor"` (no `extra` today) | new `expo.extra` with 4 keys: `revenueCatIosKey`, `supabaseUrl`, `supabaseAnonKey`, `domain` |
| artifacts/issue11/lib/membership.tsx (PROTECTED) | 13 | `const apiKey = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY;` gets `\|\| Constants.expoConfig?.extra?.revenueCatIosKey` (Constants is already imported on line 3). Nothing else. |
| artifacts/issue11/lib/catalogue.ts | 9, 10 | `url` and `key` get the same fallback (`supabaseUrl`, `supabaseAnonKey`) + 1 import line for expo-constants |
| artifacts/issue11/lib/editorEndpoint.ts | 11 | `editorApiOrigin(process.env.EXPO_PUBLIC_DOMAIN \|\| Constants.expoConfig?.extra?.domain, __DEV__)` + 1 import line |
| artifacts/issue11/__tests__ (new test file) | new | allowlist + no-secret test on app.json extra |
| artifacts/issue11/docs/2026-12-11-public-keys-in-build.md | new | Replit's results |

Not changed (other readers found by Replit's grep): components/StoryShareSheet.tsx:28-31 (facebookAppId, already has the extra fallback, no Meta App ID yet) · lib/devMemberPreview.ts:12 (dev only; must NEVER go in extra) · scripts/build.js:68-69, 129 (build-time script, not in the app).

## After Replit is done (Megan)
Republish, then Publish to App Store = build 5 (also carries the build 4 fix round). TestFlight check: paywall shows 2 plans with prices; RevenueCat -> Customers shows a new sandbox customer; sandbox purchase + Restore; Explore shows the catalogue; the Editor answers.

## Notes
- These 4 values are public by design: they ship inside every iPhone binary anyway. The Supabase publishable key is safe only because the catalogue tables are read-only by row-level security (catalogue.ts also refuses any non-GET call).
- They will sit in Replit's git history in app.json. They are never copied into this repo or any chat.

---

## MESSAGE TO REPLIT (proposed)

Public config into the iPhone build, MAIN workspace. Approved by the owner. Change only what is listed. Results in artifacts/issue11/docs/2026-12-11-public-keys-in-build.md.

Problem: the Expo Launch build does not inline Secrets into the JS bundle, so process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY, EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY and EXPO_PUBLIC_DOMAIN are undefined on TestFlight (paywall shows "Plans didn't load", RevenueCat sees 0 customers).

SECRET HANDLING (hard rules):
- You fill the values yourself from the existing Secrets with a script. NEVER print, echo, log, quote or paste any value in chat, in command output, in the results file or in a test failure message. Names only. In any output, mask values (for example the first 5 characters + "...").
- Only these 4 PUBLIC values may be written to app.json: the RevenueCat public iOS SDK key (must start with appl_), the Supabase project URL (https://<ref>.supabase.co), the Supabase publishable key (must start with sb_publishable_), and the production domain (the same value .replit [userenv.production] gives EXPO_PUBLIC_DOMAIN). If any value does not match its shape, STOP, write nothing and report which NAME failed.
- Never write anything else: no sk_ or rk_ key, no Supabase service_role or JWT (eyJ...) key, nothing for Lulu or Stripe, no webhook secret, no EXPO_PUBLIC_DEV_MEMBER_PREVIEW.

1. artifacts/issue11/app.json: add expo.extra = { "revenueCatIosKey", "supabaseUrl", "supabaseAnonKey", "domain" } with those 4 values. Keep any existing key. Change nothing else in app.json: bundleIdentifier stays exactly as it is, the plugins list stays (expo-build-properties with buildReactNativeFromSource true and usePrecompiledModules false; NO widget plugin), privacyManifests and infoPlist untouched.

2. Readers: keep the static process.env.EXPO_PUBLIC_X expression first (so web preview and Expo Go still work) and add the fallback only:
- lib/membership.tsx line 13 (PROTECTED file: this ONE line only, Constants is already imported): `const apiKey: string | undefined = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY || Constants.expoConfig?.extra?.revenueCatIosKey;` No other change in this file: not `available`, not configure, not offerings, purchase, restore or any message.
- lib/catalogue.ts lines 9 and 10: same fallback with extra.supabaseUrl and extra.supabaseAnonKey (add the expo-constants import). The existing shape checks in refreshCatalogue stay.
- lib/editorEndpoint.ts line 11: `editorApiOrigin(process.env.EXPO_PUBLIC_DOMAIN || Constants.expoConfig?.extra?.domain, __DEV__)` (add the import). editorApiOrigin itself is unchanged.
- Then grep the WHOLE workspace that ships in the app (artifacts/issue11 plus the lib/ packages it imports, for example the API client) for any other read of these 4 names or of a base URL built from them, and give it the same fallback. List every reader with file:line. Do not touch components/StoryShareSheet.tsx, lib/devMemberPreview.ts or scripts/build.js.

3. Test (new file in the app tests): reads app.json and asserts
- expo.extra has ONLY allowed key names: revenueCatIosKey, supabaseUrl, supabaseAnonKey, domain (plus facebookAppId if it is ever added);
- revenueCatIosKey starts with appl_; supabaseUrl matches ^https://[^/]+\.supabase\.co$; supabaseAnonKey starts with sb_publishable_; domain is a bare https host, not replit.dev, repl.co or localhost;
- in the whole app.json text: no value starts with sk_ or rk_ or eyJ, and no key name or value contains "lulu", "stripe", "secret", "service_role" or "whsec" (case-insensitive);
- each of the 3 readers contains both the process.env name and its extra fallback.
The assertions must compare booleans only, so a failure never prints a value.

4. Prove it without a native build: run `npx expo config --json` (or `--type public`) in artifacts/issue11 and report ONLY the key NAMES under extra and "present: true/false" for each. Confirm expo-constants embeds this config in a release iOS build (Constants.expoConfig is not null there) and say from which file you know.

5. Answer in the results file: does Expo Launch archive artifacts/issue11/.env.production (or .env) and does Metro inline it in the release bundle? If you cannot prove it, say so. We prefer app.json extra because it is guaranteed to be archived; do NOT create any .env file.

6. Do not touch: Paywall purchase logic, lib/membershipAccess.ts, api-server (including api-server/src/print/), onboarding, any copy, package.json and the lockfile (react-native-purchases stays 11.1.1, React Native stays built from source). No new dependency, no native code. Typecheck 0 and all app tests pass: give both numbers.

Save everything. Don't publish.
