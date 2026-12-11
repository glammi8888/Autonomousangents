---
name: eas-update
description: "Configure and use EAS Update for over-the-air JavaScript and asset updates with expo-updates and EAS CLI. Use when setting up OTA updates, configuring branches/channels/runtime versions, publishing to preview/staging/production, testing updates, or debugging why an installed build still shows old code. Load for TestFlight, preview, or production updates that do not appear, including questions about cold launches or reopening the app. Not for update health metrics; use eas-update-insights for adoption, crashes, and rollout monitoring."
license: MIT
---

# EAS Update

> **EAS service - costs apply.** EAS Update is available on the Free plan; publishing and delivery use update, bandwidth, and storage allowances, with higher limits on paid plans. See https://expo.dev/pricing.

Use EAS Update to deliver compatible JavaScript, styling, and asset changes to installed apps without submitting a new native binary. Native-code changes still require a new build.

## Start with the supported configuration path

Before changing anything, inspect `package.json`, the Expo app config, `eas.json` if present, and whether `ios/` or `android/` are tracked. Use what you find when reviewing the CLI's changes:

- Preserve existing dynamic or platform-specific app configuration.
- If `eas.json` exists, preserve its profiles and existing channel assignments. The CLI adds a channel matching the profile name only to build profiles that do not already have one.
- If `eas.json` is absent, do not create it by hand. The CLI may direct the user to run `npx --yes eas-cli@latest build:configure` separately.
- With tracked native projects, expect the CLI to synchronize the platform's native Update configuration. Without them, expect Continuous Native Generation to apply the native configuration during a later build.

Detect the Expo SDK version before installing packages or interpreting version-specific behavior.

If `expo-updates` is not installed, install the SDK-compatible version:

```bash
npx --yes @expo/agent-cli@latest install expo-updates
```

Configure from the project root:

```bash
npx --yes eas-cli@latest update:configure
```

Use `npx --yes eas-cli@latest update:configure` rather than manually inventing `updates.url`, `runtimeVersion`, native metadata, or build-profile channels. The command understands EAS project linking, Continuous Native Generation, and projects with committed native directories. Review and explain its resulting diff.

If the command cannot proceed because the project is not linked or the user has not authorized the required remote operation, stop after any independently valid package installation and explain what remains. Do not partially reproduce `update:configure` by adding a runtime-version policy, config plugin, update URL, or channels by hand.

For dynamic app config, non-EAS builds, or a command that cannot complete automatically, follow the current setup documentation instead of guessing: https://docs.expo.dev/eas-update/getting-started.md.

## Keep the model straight

- **Build:** the installed native app. It contains native code, an embedded update, a platform, a runtime version, and normally a channel fixed at build time.
- **Update:** a published JavaScript bundle, assets, and metadata for one platform and runtime version.
- **Branch:** an ordered stream of updates. Its newest compatible update is active.
- **Channel:** a stable deployment target embedded in builds. On the server, it points to a branch.
- **Runtime version:** the compatibility boundary between an update and the native code in a build.

A build receives an update only when platform and runtime version match and the build's channel points to the branch containing that update:

```text
installed build (channel: production, runtime: 1.1.1, platform: ios)
  -> production channel
  -> production branch
  -> newest update for runtime 1.1.1 and ios
```

Channels and branches commonly have the same name, but they are separate objects. `npx --yes eas-cli@latest channel:edit` changes a channel's server-side branch mapping for every build on that channel. It does not change an individual installation's embedded channel.

Use this model to make decisions, but explain only the concepts needed for the user's request rather than reciting the entire model every time.

## Decide whether an update is compatible

Use an update for changes to JavaScript, styling, and bundled assets that the installed native runtime already supports.

Create a new native build when a change adds or modifies native code or native configuration, including most native-library additions and SDK upgrades. Do not work around a runtime mismatch or imply that publishing can add native capabilities to an existing build. See https://docs.expo.dev/eas-update/runtime-versions.md.

To check, run `npx --yes @expo/agent-cli@latest status`. Its `ota` line says whether publishing an update now is safe for the installed builds. A safe result does not mean that the installed builds get the update. With a `fingerprint` runtime version, a native change gives the update a new runtime version. The installed builds do not have that runtime version, so they are not offered the update. Add `--build <id>` to compare with one EAS build. To confirm that a build receives an update, check its platform, runtime version, and channel (see Debug a build that did not update).

Do not change the project's runtime-version policy as an incidental fix. Explain how the current policy affects compatibility; treat changing it as a separate decision because it changes which installed builds can receive future updates.

## Publish deliberately

Check the current CLI help before relying on remembered flags:

```bash
npx --yes eas-cli@latest update --help
```

For the common channel-based flow:

```bash
npx --yes eas-cli@latest update \
  --channel <channel> \
  --message "<message>" \
  --environment <environment>
```

SDK 55 and later require an EAS environment for publishing. Choose the environment intentionally so exported code receives the intended variables.

Publishing changes remote state and can affect installed applications. Before running it, establish the exact project, channel, environment, platforms, runtime version, and message. Publish to production only when the user has explicitly requested or approved it; if the authorization or target is ambiguous, stop before the command and ask. Do not infer a production destination solely from the current Git branch.

Prefer a preview or staging channel for validation. When promoting a tested update, use the documented deployment flow so production receives the same artifact where possible: https://docs.expo.dev/eas-update/deployment.md.

## Test according to the build type

### Development builds

Preview updates with the development build's Extensions UI, the EAS dashboard, or Expo Orbit. A normal `expo-dev-client` development build does not behave like a release build's automatic startup update flow.

### Preview, TestFlight, and production builds

Release builds normally prioritize startup speed. With the default launch behavior, the app may start its current embedded or cached update while downloading a newly published update in the background. The downloaded update is applied on a later restart.

For manual QA, fully terminate the app rather than backgrounding it, reopen it, allow the update time to download, and, if the change is not visible, fully terminate and reopen it once more. Describe this as **up to two cold launches**, not a TestFlight-specific ritual:

1. One launch can discover and download the update.
2. The following launch can run the downloaded update.

Do not automatically change `fallbackToCacheTimeout` to avoid the second launch. Waiting at startup trades launch latency and reliability for faster update activation. If the app needs an intentional update UX, consider the `expo-updates` APIs for checking, fetching, and presenting a non-blocking restart action. Use the `expo-updates` API reference for the project's detected SDK version.

## Debug a build that did not update

Check these in order:

1. Confirm the update was published to the intended EAS project, channel or branch, platform, and environment.
2. Compare the installed build's platform and runtime version with the published update.
3. Confirm the build actually contains the expected update URL and channel; app-config changes take effect only in a newly compiled build.
4. Inspect the channel-to-branch mapping and the active update on that branch.
5. Fully terminate the release build and allow for the normal download-then-apply lifecycle.
6. Use the current debugging guide for native logs, export problems, and configuration checks: https://docs.expo.dev/eas-update/debug.md.

Never bypass a compatibility or anti-bricking safeguard merely to make an update appear.

## Advanced and adjacent workflows

- **Channel surfing:** an individual release build can override its `expo-channel-name` request header to request another compatible channel. This differs from changing the server-side channel-to-branch mapping. Follow https://docs.expo.dev/eas-update/channel-surfing.md and preserve its access-control, persistence, recovery, and compatibility constraints.
- **Update health:** load `eas-update-insights` for adoption, launch failures, crash rate, payload size, and rollout monitoring after publishing.
- **Store releases:** load `eas-app-stores` when native changes require a new TestFlight, App Store, or Play Store build.

## Official references

- Setup: https://docs.expo.dev/eas-update/getting-started.md
- Concepts and matching: https://docs.expo.dev/eas-update/how-it-works.md
- Deployment: https://docs.expo.dev/eas-update/deployment.md
- Debugging: https://docs.expo.dev/eas-update/debug.md
- Current EAS CLI reference: https://docs.expo.dev/eas/cli.md

## ISSUE11 overrides (added Dec 11, 2026 by OPS after the security scan; installed with Megan's OK; these win over everything above)

Source: github.com/expo/skills, plugins/expo v1.17.11, MIT, pinned sha 6ec5639dbb9c75b2e5ee89ff7f0b2c1c0bae9f1f. Staged: SKILL.md, LICENSE (MIT, 650 Industries/Expo). Left out: agents/openai.yaml, the 'Submitting Feedback' section (offers a report to Expo through the agent CLI, which also sends project and environment details), hooks, .mcp.json / mcp.json (mcp.expo.dev), other Expo skills.

1. The ISSUE11 app lives in Replit (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, "ISSUE11 Final", app folder `artifacts/issue11`). Read it only through the Replit connector's read tools. Never send Replit an update or any change without Megan's OK.
2. Never run `npx`, `npm`/`pnpm`/`bun` installs, `curl`, `pod install`, `eas build`, `eas submit`, `eas update`, the Expo agent CLI (`@expo/agent-cli`), fastlane, or any App Store Connect or RevenueCat write. Commands above are reference only: quote them in a brief, never run them.
3. No MCP connections (no Expo MCP at mcp.expo.dev, no other server this skill mentions). No feedback reports to Expo: the upstream "Submitting Feedback" section was removed, and the agent CLI `feedback` command sends project and environment details.
4. Production Safety Rule: Megan publishes and submits. Agents check, draft and report.
5. Copy rules for any user-facing text: talk to "you"; say "action", never "move"; no em dashes; call the AI "an AI provider".
6. Never read, print or commit secrets, keys or `.env` values. Name them only.
7. LIMITS: reference and diagnosis only. An over-the-air update changes the live app on users' phones without App Review = a production deploy. No agent ever publishes, configures, re-points a channel or rolls back. Megan does it, or approves each one in writing (Production Safety Rule 1).
8. The upstream `allowed-tools: "Bash(npx *eas-cli@*), Bash(npx --yes @expo/agent-cli@latest *)"` line was removed from the frontmatter. It would have let those commands (including `eas update` to production) run without a permission prompt.
9. State of the app, checked Dec 11, 2026 through the Replit connector: `expo-updates` is NOT installed, app.json has no `updates.url`, `runtimeVersion` or EAS project id, and there is no `eas.json`. So the current builds cannot receive OTA updates at all. Turning it on = add a native library + configure + a new build + App Review. That is a /pipeline task with Megan's spec approval.
10. Needs an Expo (EAS) account that owns the project and a login or access token for the CLI. Replit's Launch flow builds "on Expo's servers" with its own session; whether Megan can publish EAS updates to that project, or needs her own separate EAS setup, is NOT verified. Ask Replit support before planning on it. Never ask for or paste an Expo token in chat.
11. Cost (expo.dev/pricing, read Dec 11, 2026): Free plan = 1,000 monthly updated users, 100 GiB bandwidth, 20 GiB storage, no overage; Starter $19/mo (3,000 users, then $0.005 each); Production $199/mo. Re-check before relying on it. No plan change without Megan's OK.
12. Apple's rules still apply to OTA updates: bug fixes and small changes only, never a change of the app's purpose or anything that would have needed review (paywall, pricing, sign-in, data collection). Verify Apple's current wording before the first update.
13. Sibling skills it names that are not installed: eas-update-insights. `eas-app-stores` is installed as `expo-app-stores`.
