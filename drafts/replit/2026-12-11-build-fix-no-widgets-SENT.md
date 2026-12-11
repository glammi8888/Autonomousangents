Build fix for the launch build, in the MAIN workspace (not a background task). Approved by the owner: "ok no widget for v1 then". The App Store archive failed with `Signing for "Issue11Widgets" requires a development team` because Launch only provisions the main app.

1. artifacts/issue11/app.json, remove ONLY these 3 things:
   - "./plugins/withIssue11Widgets" from expo.plugins;
   - expo.extra.eas.build.experimental.ios.appExtensions (the Issue11Widgets entry). If extra.eas.build.experimental.ios is then empty, remove the empty objects up to and including "extra" only if nothing else is inside;
   - expo.ios.entitlements "com.apple.security.application-groups" (group.com.issue11.app is used only by the widget; remove the empty "entitlements" object too).
   Do NOT change anything else in app.json: not ios.bundleIdentifier, not the version, not infoPlist, not privacyManifests, not the icons plugin, not android.
2. Keep plugins/withIssue11Widgets.js, lib/widgetSnapshot.ts, lib/widgets.ts and the widget Swift sources in the repo for a later update. Add `export const WIDGETS_AVAILABLE = false;` in lib/widgets.ts and make syncWidgetSnapshot / clearWidgetSnapshot return early when it is false, so no native call and no error log happen.
3. tests/widgets.test.cjs: replace the assertions that the plugin, appExtensions and App Group are in app.json with the opposite (v1 ships without the widget: plugin not in plugins, no appExtensions, no application-groups entitlement, WIDGETS_AVAILABLE false), and keep the pure snapshot tests.
4. Do not touch Paywall, lib/membership.tsx, lib/membershipAccess.ts, react-native-purchases (stays 11.1.1), onboarding, api-server/src/print/, components/StoryShareSheet.tsx. No UI copy changes (there are no user-facing widget mentions).
5. Typecheck 0, all app tests pass. Write the changed files and the final app.json diff to artifacts/issue11/docs/2026-12-11-no-widgets.md.

Save everything. Don't publish.
