Mode A: Pre-submission audit (scoped to the security fixes)

# ISSUE11 Final · Security fixes check
Dev Lead · Dec 5, 2026 · read-only

- **App:** Replit "ISSUE11 Final", replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc. `timeUpdated` 2026-12-05T00:45:19Z (search_apps). Everything below is the state at that time.
- **How I read it:** `search_apps`, `list_app_files`, `read_app_file`, plus ONE `ask_question`. No update sent, nothing published.
- **Skills loaded:** app-store-review, revenuecat-purchase-flow (entitlements-gate and react-native-best-practices not needed: no app code changed, see below).
- **Not run:** the deterministic scanner (not installed). `pnpm-lock.yaml` is over the 100 KB read limit, so lockfile-only changes are **MANUAL CHECK**.
- **Compared to:** `drafts/replit/2026-12-04-round1-check.md` and `drafts/replit/2026-12-05-magazine-maker-ONE-update.md`. There is no separate round-2 file in the repo.

## Verdict: FIX FIRST (finish the task, then re-check)

Nothing is broken. But the security fixes are **not confirmed saved**, and the zod major upgrade is **not in the files**.

## What the Replit Agent said (one read-only question)
- "Fix 22 dependency vulnerabilities" task: **"Still marked In progress."** It couldn't find the findings report or a list of what it changed for each issue.
- The other run was only a deployment-readiness check (typecheck, production build, health endpoint). It changed no files.
- I spent my one question before the coordinator asked about typecheck and the 38 tests, so **test and typecheck results after the upgrades are unknown**.

## Per issue (from Megan's screenshot)

| Issue | What the files show | OK? | Broke anything? |
|---|---|---|---|
| zod major upgrade (v3 → v4) | **Not there.** `pnpm-workspace.yaml` catalog still says `zod: ^3.25.76`. `lib/api-zod`, `lib/db` and `artifacts/issue11` all use `catalog:`. No zod 4 anywhere in a package.json | missing | No |
| Expo glob-matching override | The only fitting override is `"brace-expansion@^5": "^5.0.12"` in `pnpm-workspace.yaml`. It stays in the same major, so it's safe for Expo SDK 58. I can't tell if it's new | OK | No |
| cross-spawn 7.0.6, body-parser 2.3.0, undici 7.29.1 | There's no override and no direct dependency for them. They may only be in the lockfile | MANUAL CHECK | Not visible |
| Expo SDK alignment | `artifacts/issue11/package.json`: `expo ~58.0.16`, and every `expo-*` is `~58.x`. Same as round 1 | OK | No |
| RevenueCat | `react-native-purchases ^12.0.0`, same as round 1. No change | OK | No |
| api-server deps | `artifacts/api-server/package.json`: express ^5.3.0, cors ^2.8.6, esbuild pinned 0.28.2 (overrides `esbuild: "0.28.2"`, `js-yaml: '4.3.2'`) | OK | No |

## If zod 4 does land: compatibility (read ahead)
- **Server schemas** (`lib/api-zod/src/generated/api.ts`): `GetEditorCardBody`, `GetEditorCardResponse` and `HealthCheckResponse` only use `object`, `enum`, `string().max`, `optional`, `boolean` and `array`. These are the same in v4. Evidence: INFERENCE.
- **Server code** uses `.safeParse` with `.success`/`.data` (`routes/editor.ts`) and `.parse` (`routes/health.ts`). Neither reads the error shape. Requests and replies will still validate.
- **The app** doesn't import zod for the Editor. `components/Editor.tsx` uses `useGetEditorCard` from `@workspace/api-client-react`, which depends only on react-query.
- **To watch:** `drizzle-zod ^0.8.3` (`lib/db`) and `zod-validation-error ^3.4.0` (issue11 devDeps) must resolve to versions that support zod 4. If they don't, run typecheck and fix.

## Release areas (re-read, nothing changed)
- **Editor API:** `app.ts` keeps CORS, the 12 kb body limit and `/api`. `routes/health.ts` serves `/healthz`. `routes/editor.ts` keeps the limits: 6 per minute per IP, 3 at a time and 150 a day. It also keeps the crisis gate, the consent check (403) and `Cache-Control: no-store`. The app has no auth header, as designed (v1 has no accounts). OK.
- **Release domain:** `lib/editorEndpoint.ts` is unchanged and still refuses dev domains in release. OK.
- **Paywall, purchases, onboarding, Delete all my data, app.json, icons:** no dependency or code change touches them. Round-1 results still stand.
- **Secrets:** env vars are only named (`AI_INTEGRATIONS_ANTHROPIC_API_KEY`, `AI_INTEGRATIONS_ANTHROPIC_BASE_URL`). No values are in the files I read. OK.

## SHOULD FIX (known before, not caused by the fixes)
1. **Brand leak:** `routes/editor.ts` returns `provider: "anthropic"`, and `api.ts` has the enum `['anthropic','safety']`. The system prompt has no "never name the model" line, and the reply filter doesn't block brand names. No screen shows the field (`Editor.tsx` labels everything "Your Editor"). It still breaks Megan's rule. This is already in `2026-12-05-magazine-maker-ONE-update.md`, so keep it there.
2. **Timing:** Megan's queued message ("Fix only the issues from the security review…") may still run. If it runs after 00:45Z, re-check `pnpm-workspace.yaml` and the package.json files.

## Replit fix message (not sent; about 900 characters)
```
Please finish the "Fix 22 dependency vulnerabilities" task in ISSUE11 Final, save, and don't publish.
1. Apply the upgrades (cross-spawn, body-parser, undici, zod and the rest). If zod goes to v4, update the catalog in pnpm-workspace.yaml and make sure drizzle-zod and zod-validation-error resolve to versions that support zod 4.
2. Don't change expo, any expo-* package or react-native-purchases outside SDK 58. Any override must stay in the same major version.
3. Then run pnpm run typecheck, the 38 tests and the api-server build, and call GET /api/healthz plus one POST /api/editor/card.
4. Reply with a table: each vulnerability, old version → new version, and the file and line changed (package.json, pnpm-workspace.yaml or the lockfile). Then list the typecheck and test results, and anything you couldn't fix.
Don't change anything else.
```

## Needs Megan
- OK to send the message above (it uses Replit credits), or let her queued message run and I re-check after.
