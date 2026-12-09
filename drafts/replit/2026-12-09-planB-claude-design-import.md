# Plan B: Claude Design import for the 49 app screens (Dev Lead, Dec 9, 2026)

Why: Megan, Dec 9: "it's like a stranger's app". Replit rebuilt the 49 app screens from JPGs (design/app-v1-screens/). Fix round 1 is running. She also can't reach the member screens in the Replit preview.
Method: read-only. Replit docs (fetched today), repo search, `read_app_file` on ISSUE11 Final. No Replit message sent, no credits spent.

## 1. What the Replit "import Claude Design" path does

I could not load the schemas for `import-claude-design-from-url` / `get-design-import-job-status`: ToolSearch is not in this agent's toolset. The answer below comes from Replit's own docs, fetched Dec 9:
- docs.replit.com/build/claude-to-app
- docs.replit.com/design/import-claude-designs-into-replit-design

What the docs say:
- It **creates a NEW project**: "Replit creates a project from your design and opens it in the workspace." Nothing in the docs says it can import into an existing app.
- The design arrives as **"a single, self-contained `index.html` file"**, which is static HTML. Then a Replit Agent task, "Turn this Claude design into a real app", starts and **uses credits**. How many depends on how much the Agent builds.
- **Expo / React Native is not mentioned.** "The handoff carries the design, not a full application": no navigation, state, forms or data.
- Layout fidelity: "preserves the visual layout, styling, and assets". That holds for the HTML copy. It says nothing about a native port.
- The docs start the flow from Claude (Share → Send to… → Replit), not from a URL. Availability "is controlled by Claude" and may not show for every account.

**Verdict:** a direct import is **not viable** for ISSUE11 Final. It would create a second web app beside the Expo app. That app would have none of the RevenueCat, onboarding, store or Editor wiring, it would cost a new Agent build, and it would still need a port back into Expo.

## 2. Where Megan's Claude Design source for the app screens is

- **No Claude Design project or artifact URL for the 49 app screens exists in the repo.** I searched for `claude.ai/artifact` and `claude.ai/design` everywhere and found nothing for EX/JR/FC/IS/ED/YO/CP/MH2/WG1.
- The JPGs were committed Nov 20 (f0299e6, 43 screens) and Nov 21 (02d2a9e, CP1-CP5). Replit first received them as framerusercontent.com JPG links (drafts/replit/2026-11-20-final-match-design.md). Since Dec 8 it also has them as a zip.
- The URLs that do exist are older: V1 prototype https://claude.ai/artifact/3T2jdNK2ZT1J5gzKjwhyTM (Oct 3) and mockup https://claude.ai/artifact/QAbmsD9o7zGGY5qKHAQuFX. Both are superseded by the 49 screens, so don't import them.
- **Key evidence:** the onboarding went to Replit as **one HTML file per screen** (design/onboarding/final-2026-12-03/screens/, 56 files, exact CSS). Megan's "stranger's app" complaint is about the **app screens**, the only part Replit got as pictures only. Replit has been guessing sizes from pixels (rounds 2-6 on Dec 5 were all type and spacing drift).

## 3. Member screens in the Replit web preview (today's code)

`artifacts/issue11/lib/devMemberPreview.ts` reads `?memberPreview=1` once, at page load. It only works in the dev preview (`__DEV__`) and on web. It unlocks member content through `useMemberAccess()`. It does NOT skip onboarding or the paywall: `app/_layout.tsx` Gate still uses the real `membership.member`, which is always false on web.

Steps for Megan:
1. In the Replit workspace, open the web preview in its own browser tab (the "open in new tab" icon on the preview).
2. Add `?memberPreview=1` to the end of the address and press Enter. If the address already has a `?`, add `&memberPreview=1` instead.
3. Go through onboarding once. Tip: on screen 1, choose the shorter Part B answer (16 screens).
4. The paywall opens at the end. Tap **Close** (top right).
5. She is now in the tabs with member screens unlocked. The onboarding state stays in this browser, so the next visits open straight on the tabs. Always load the address with `?memberPreview=1`, or the screens lock again. The paywall comes back once a week; tap Close again.
- It never works in the published app or TestFlight (`__DEV__` is false there).

## Recommendation (one)

**Plan B' = HTML export, not import.** Megan opens the Claude Design project that holds the 49 app screens and exports or downloads it as HTML, the same way the onboarding was done. We add those files to ISSUE11 Final (attached_assets/app-screens-html/) and send ONE consolidated message (fix round 2 of 3): "port each screen from its HTML: exact CSS sizes, colors, spacing; native components, don't embed HTML; Save everything. Don't publish."
- Why: the onboarding proves HTML source gives Replit exact numbers. JPGs make it guess.
- Cost: one Replit round, which we would spend anyway. No new project.
- Risk: low. Same app, same wiring, protected files named as untouched.
- Wait for fix round 1 to finish and be graded before sending.

## Suggestions
- Ask Replit to keep a dev-only "Member preview" switch in You (`toggleDevMemberPreview` already exists) so Megan doesn't have to edit URLs. Effort: tiny. This touches the paywall gating view (dev only), so it needs Megan's OK.
