---
name: expo-module
description: Guide for creating and writing Expo native modules and views using the Expo Modules API (Swift, Kotlin, TypeScript). Covers module definition DSL, native views, shared objects, config plugins, lifecycle hooks, autolinking, and type system. Use when building or modifying native modules for Expo. Not for migrating an existing Swift module from the definition DSL to the Expo Modules API 2.0 macros; use expo-migrate-module (from the expo-experiments plugin) for that.
license: MIT
---

# Writing Expo Modules

Complete reference for building native modules and views using the Expo Modules API. Covers Swift (iOS), Kotlin (Android), and TypeScript.

## When to Use

- Creating a new Expo native module or native view
- Adding native functionality (camera, sensors, system APIs) to an Expo app
- Wrapping platform SDKs for React Native consumption
- Building config plugins that modify native project files
- Adding Android, Apple, or web support to an existing Expo module
- Editing `expo-module.config.json`, config plugins, or lifecycle hooks

To migrate an existing Swift module from the definition DSL to the Expo Modules API 2.0 macros (`@ExpoModule`, `@JS`, `@Event`), use the `expo-migrate-module` skill (from the `expo-experiments` plugin) instead.

## References

Consult these resources as needed:

```
references/
  create-expo-module.md      Scaffolding and add-platform-support workflow, defaults, and quirks
  native-module.md           Module definition DSL: Name, Function, AsyncFunction, Property, Constant, Events, type system, shared objects
  native-view.md             Native view components: View, Prop, EventDispatcher, view lifecycle, ref-based functions
  lifecycle.md               Lifecycle hooks: module, iOS app/AppDelegate, Android activity/application listeners
  config-plugin.md           Config plugins: modifying Info.plist, AndroidManifest.xml, reading values in native code
  module-config.md           expo-module.config.json fields, file placement, and autolinking behavior
```

## Quick Start

Prefer `create-expo-module` over manually creating native module files and directories. In practice, the best path is usually to create the scaffold first and then build on top of it. The scaffold sets up the expected layout, `expo-module.config.json`, podspec or Gradle files, TypeScript bindings, and the standalone example app flow.

If an existing Expo module only needs another platform, use `create-expo-module add-platform-support` instead of manually copying native directories.

See [references/create-expo-module.md](references/create-expo-module.md) before scaffolding or extending a module. It covers:

- local vs standalone modules
- `--platform`, `--features`, `--barrel`, `--package-manager`, and non-interactive mode
- `expo.autolinking.nativeModulesDir`
- `add-platform-support` behavior and quirks

## Recommended Workflow

1. Choose the scaffold type first:
   - **Local module** for one app
   - **Standalone module** for reuse, monorepos, or publishing
2. Determine native `expo-module` features that you will need.
   - Based on the user's instructions determine which feature scaffolding will be useful.
   - Available features: `Constant`, `Function`, `AsyncFunction`, `Event`, `View`, `ViewEvent`, `SharedObject`
3. Scaffold deliberately:
   - pass an explicit slug or path
   - choose `--platform` intentionally instead of relying on defaults
   - use `--features` to choose code samples which you will modify in the next step to match the real implementation.
4. Replace generated example code with the real implementation.
5. If you add a new platform later, prefer `add-platform-support` over manual file copying.

## Practical Scaffolding Rules

- Feature examples are **opt-in**. A newly scaffolded module may be minimal if no features were selected.
- `ViewEvent` implies `View`.
- Local modules do **not** generate an `index.ts` barrel by default. Use `--barrel` only if you want one.
- In non-interactive local scaffolding, pass the positional slug or path explicitly. `--name` changes the native class name, not the folder name.
- Local modules live in `expo.autolinking.nativeModulesDir` when configured, otherwise in `modules/`.
- Standalone modules have their own package metadata, scripts, and usually an example app. Local modules use the host app's tooling instead.

## Core File Shapes

The Swift and Kotlin DSL share the same structure. Swift is usually the clearest primary example; consult the references for feature-specific details.

## Module Structure Reference

The Swift and Kotlin DSL share the same structure. Both platforms are shown here for reference — in other reference files, Swift is shown as the primary language unless the Kotlin pattern meaningfully differs.

**Swift (iOS):**

```swift
import ExpoModulesCore

public class MyModule: Module {
  public func definition() -> ModuleDefinition {
    Name("MyModule")

    Function("hello") { (name: String) -> String in
      return "Hello \(name)!"
    }
  }
}
```

**Kotlin (Android):**

```kotlin
package expo.modules.mymodule

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class MyModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("MyModule")

    Function("hello") { name: String ->
      "Hello $name!"
    }
  }
}
```

**TypeScript:**

```typescript
import { requireNativeModule } from "expo";

const MyModule = requireNativeModule("MyModule");

export function hello(name: string): string {
  return MyModule.hello(name);
}
```

### expo-module.config.json

```json
{
  "platforms": ["android", "apple"],
  "apple": {
    "modules": ["MyModule"]
  },
  "android": {
    "modules": ["expo.modules.mymodule.MyModule"]
  }
}
```

Note: iOS uses just the class name; Android uses the fully-qualified class name (package + class). See `references/module-config.md` for all fields.

## ISSUE11 overrides (added Dec 11, 2026 by OPS after the security scan; installed with Megan's OK; these win over everything above)

Source: github.com/expo/skills, plugins/expo v1.17.11, MIT, pinned sha 6ec5639dbb9c75b2e5ee89ff7f0b2c1c0bae9f1f. Staged: SKILL.md, references/config-plugin.md, create-expo-module.md, lifecycle.md, module-config.md, native-module.md, native-view.md, LICENSE (MIT, 650 Industries/Expo). Left out: agents/openai.yaml, the 'Submitting Feedback' section (offers a report to Expo through the agent CLI, which also sends project and environment details), hooks, .mcp.json / mcp.json (mcp.expo.dev), other Expo skills.

1. The ISSUE11 app lives in Replit (replId 5ab9cbce-8aa9-40b5-ad7e-4bf21b96cafc, "ISSUE11 Final", app folder `artifacts/issue11`). Read it only through the Replit connector's read tools. Never send Replit an update or any change without Megan's OK.
2. Never run `npx`, `npm`/`pnpm`/`bun` installs, `curl`, `pod install`, `eas build`, `eas submit`, `eas update`, the Expo agent CLI (`@expo/agent-cli`), fastlane, or any App Store Connect or RevenueCat write. Commands above are reference only: quote them in a brief, never run them.
3. No MCP connections (no Expo MCP at mcp.expo.dev, no other server this skill mentions). No feedback reports to Expo: the upstream "Submitting Feedback" section was removed, and the agent CLI `feedback` command sends project and environment details.
4. Production Safety Rule: Megan publishes and submits. Agents check, draft and report.
5. Copy rules for any user-facing text: talk to "you"; say "action", never "move"; no em dashes; call the AI "an AI provider".
6. Never read, print or commit secrets, keys or `.env` values. Name them only.
7. LIMITS: reference only. A native module or config plugin is native code = a new build, a new App Review pass and possibly new privacy answers. Never start one without Megan's approval of the spec first (/pipeline), and check with Megan whether Replit's "Publish to App Store" (Expo Launch) can build and sign it (Dec 11 lesson: it signed only the main app, not the widget extension). Prefer an existing Expo package over a custom module.
8. Never run `npx create-expo-module@latest` (downloads an unpinned template from npm, installs dependencies, may `git init`, and sends Expo CLI telemetry unless `EXPO_NO_TELEMETRY` is set), `add-platform-support`, `prebuild` / `prebuild --clean` (regenerates and can wipe the native `ios/` and `android/` folders), `pod install` or `npm run build plugin`.
9. The config-plugin example passes an `apiKey` through app.json into Info.plist / AndroidManifest. Anything put there ships inside the app and can be read by anyone. Never put a secret key there; public keys only, named by variable, with Megan's approval (rule 4: API keys/secrets).
10. Lifecycle hooks, deep links, notifications and file access can touch user data and permissions: rule 4 approvals apply.
11. iOS only for now. Android and web parts are reference for later. `expo-migrate-module` / the `expo-experiments` plugin are not scanned and not installed.
