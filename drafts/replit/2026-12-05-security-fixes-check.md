# ISSUE11 Final · Security fixes check (updated after the merge)
Dev Lead · Dec 5, 2026 · read-only

- **App:** Replit "ISSUE11 Final", replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc. Task "Fix 22 dependency vulnerabilities" is COMPLETED and merged. `timeUpdated` 2026-12-05T00:45Z.
- **How I read it:** `read_app_file` and `list_app_files`, plus ONE read-only `ask_question`. No update sent, nothing published.
- **Skills loaded:** react-native-best-practices, expo-upgrade.
- **Not read:** `pnpm-lock.yaml` (over the 100 KB limit). The new security test reads it instead (see below).
- **Replaces:** the earlier version of this file (verdict FIX FIRST: the task was still in progress and zod 4 wasn't in the files).

## Verdict: SAFE TO PUBLISH (for the dependency fixes)

The fixes landed, zod 4 is compatible, Expo and RevenueCat are untouched, and the Replit Agent reports that every test passed. The brand leak below was there before this task. It still needs fixing before the App Store, and it doesn't come from these fixes.

## Did the brief land?
| Check | Evidence | Status |
|---|---|---|
| Task merged | Coordinator: COMPLETED, timeUpdated 00:45Z | done |
| New script | root `package.json`: `"test:security-dependencies": "node --test scripts/security-dependencies.test.cjs"` | done |
| zod v3 → v4 | `pnpm-workspace.yaml` catalog: `zod: ^4.6.7` (was `^3.25.76`) | done |
| New test file | `scripts/security-dependencies.test.cjs`: 3 tests (lockfile version floors, zod Editor contracts, Expo fingerprint minimatch) | done |

## Overrides (`pnpm-workspace.yaml`)
| Override | Major change? | OK? |
|---|---|---|
| `@expo/fingerprint>minimatch: ^11.0.10` | yes, 10 → 11, scoped to Expo fingerprint only. The test checks the APIs Expo uses (`Minimatch`, `minimatch`, `escape`) | OK (tested) |
| `brace-expansion@^5: ^5.0.12`, `fast-uri@^3: ^3.1.9`, `proxy-addr@^2: ^2.0.8`, `source-map-js@^1: ^1.2.2` | no, same major | OK |
| `esbuild: 0.28.2`, `js-yaml: 4.3.2`, `@esbuild-kit/esm-loader: npm:tsx@^4.21.0` | no change in intent (esm-loader → tsx is for drizzle-kit, dev only) | OK |
| Platform `'-'` exclusions | unchanged | OK |
| `minimumReleaseAge: 1440` (one-day delay) | kept | OK |

Lockfile floors in the test: body-parser ≥2.4.0, cross-spawn ≥7.1.0, fast-uri ≥3.1.9, minimatch ≥11.0.8, node-forge ≥1.4.4, qs ≥6.16.1, terser ≥5.51.3, undici ≥7.30.1 / ≥8.12.2, zod ≥4.6.6. The test fails if any locked copy is below its floor or on an unchecked major.

## zod v4 compatibility
- **Schemas** (`lib/api-zod/src/generated/api.ts`): `GetEditorCardBody`, `GetEditorCardResponse` and `HealthCheckResponse` only use `object`, `enum`, `string().max`, `optional`, `boolean` and `array`. These behave the same in v4. The new test parses them under zod 4 and checks that bad input fails. done
- **Server** (`artifacts/api-server/src/routes/editor.ts`): only `.safeParse` with `.success` and `.data`. It doesn't read `.errors` (renamed in v4). OK
- **`lib/api-spec`**: only `orval ^8.51.0`, which generates `import * as zod from 'zod'`. That works with v4. OK
- **Generated client** (`lib/api-client-react`): depends only on react-query, no zod. OK
- **`lib/db`**: `drizzle-zod ^0.8.3` supports zod 4. The schema is empty (only a comment), so nothing to break. OK
- **App** (`artifacts/issue11/package.json`): `zod: catalog:` (v4). `zod-validation-error` went from `^3.4.0` to `^5.0.0`, the line that supports zod 4. OK

## Expo and RevenueCat
- `expo ~58.0.16` and every `expo-*` package is `~58.x`. `react-native 0.88.0`, the same as in round 1. No SDK change. OK
- `react-native-purchases ^12.0.0` unchanged. OK

## Replit Agent (one read-only question)
"Typecheck: passed across the workspace. Regression tests: 56 passed, not 38; zero failures. test:security-dependencies: all 3 passed. No source files were changed." These are the Agent's own words. I didn't run the tests myself.

## SHOULD FIX (before the App Store, not caused by this task)
1. **Brand leak, now locked in by a test.** `routes/editor.ts` still returns `provider: "anthropic"`, and `api.ts` still has `zod.enum(['anthropic','safety'])`. The new `security-dependencies.test.cjs` parses `provider: 'anthropic'` as a valid reply. So when the brand fix in `2026-12-05-magazine-maker-ONE-update.md` lands, this test has to change too, or it will fail. Add that line to the ONE update (below).

## Line to add to the ONE update (not sent; it uses Replit credits)
```
When you remove the provider field from the Editor reply and the OpenAPI spec, also update scripts/security-dependencies.test.cjs so its response sample has no provider field. Then run test:security-dependencies, the regression tests and typecheck.
```

## Needs Megan
- Nothing for this task. You publish when you're ready.

## Publish fix (Dec 5)
Megan pressed "Fix with Agent" after a failed publish. The API built fine; the mobile build stopped on a regex syntax error. Checked read-only (one ask_question, file reads, two harmless POSTs, no AI calls, no Replit messages).

| What changed | Evidence | OK? |
|---|---|---|
| Malformed regex fixed in the mobile build script | `artifacts/issue11/scripts/build.js` `startMetro()`: `/(?:replit\.dev\|repl\.co)(?:\/\|$)/i` now parses. It drops a dev-preview `EXPO_PUBLIC_DOMAIN` so a release never points the Editor at a preview | OK |
| Regression test: build script must pass `node --check` | `artifacts/issue11/tests/native-launch.test.cjs`, first test | OK |
| Build/run commands (Agent: unchanged) | API: `pnpm --filter @workspace/api-server run build` / `node --enable-source-maps artifacts/api-server/dist/index.mjs`. Mobile: `pnpm --filter @workspace/issue11 run build` / `... run serve` | sane |

Not touched: screens, copy, paywall, purchases, onboarding, AI cap or brand rules (the build script only bundles; the test file's other tests are unchanged checks of those rules).

Live checks on https://issue-11-final.replit.app:
- `GET /api/healthz` → 200 `{"status":"ok"}`
- `POST /api/editor/card` with `consent:false` → 403 "Your permission is required before using the Editor." (consent gate works, no AI call)
- `POST /api/editor/card` with a bad body → 400 (schema gate works)

Still open (from above, not caused by this fix): the Editor reply still includes `provider: "anthropic"` (brand leak, SHOULD FIX in the ONE update). Note: the app build needs `EXPO_PUBLIC_DOMAIN` set to the published API host (issue-11-final.replit.app) or the Editor stays on local suggestions in release.

**Verdict: OK.** Build-only fix, nothing product-facing changed, server live and gated.
