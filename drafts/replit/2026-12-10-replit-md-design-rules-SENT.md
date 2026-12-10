# replit.md "Design rules (Megan)": message to Replit (Dev Lead, Dec 10, 2026)

Why: Megan, Dec 10, word for word: "Ok let's apply all of that" (the general pro-UI research, `.claude/skills/vibe-to-pro-ui/references/general-web-research.md` principle 36: "The fix is a file, not a prompt", 7 sources; Replit reads `replit.md` at the root as its standing instructions).
Round: 1 of 1 (docs only, no code). Values taken from `artifacts/issue11/constants/colors.ts` and `components/ui.tsx` as read Dec 10.
Before send: ask_question said no task running; task #40 still awaiting Megan's merge (not on main).

---

Docs-only task. Edit `replit.md` at the project root only. Change no code.

1. Add this section right above "## Design tokens", word for word:

## Design rules (Megan)
Every task follows these. If a rule and a request conflict, stop and ask the owner.

Source
- Build every screen 1:1 to the owner's HTML design files in `attached_assets/`. Never invent, restyle or "improve" a screen. No design file for a screen or state: stop and ask for it. Never work from a written description of a screen.
- Never rewrite the owner's words. Onboarding screens and copy are locked.

Tokens (use only these; add nothing new without the owner)
- Font: Inter Tight only (`F` in `constants/colors.ts`). Text styles: `T` variants in `components/ui.tsx` (display, h1, h2, h3, quote, body, small, label).
- Colors: `C` (app), `L` (onboarding), `PAGE_COLORS` (magazine pages), `X` in `constants/colors.ts`. No raw hex values in screens. Ink `#0D0D0D` is the only action color.
- Spacing: 24 pt side margins, 40 pt between Home sections, inner gaps from the values already in `components/ui.tsx` (4, 8, 12, 16, 20, 24).
- Radius: `R` = thumb 4, tile 6, card 14, sheet 22, pill 54. Full-bleed heroes stay square.
- Icons: SF Symbols through `AppIcon` (Feather fallback off iOS). One icon family. No emoji in controls or headings outside locked onboarding.
- Motion: calm. Only to show a state change, 150 to 300 ms, ease-out, transform and opacity only. No fake waits, no endless loops except the floating 11 pulse. Respect Reduce Motion (`AccessibilityInfo.isReduceMotionEnabled`): crossfade or no animation.
- Haptics: one per tap, by meaning (`tap` for a press, `success` for a kept page or a done action).

Behaviour
- One primary (ink) button per screen. Others are outline or text.
- Every list that can grow is virtualized (FlatList, SectionList or FlashList), never a long ScrollView map. Images in small tiles use expo-image with `placeholder`, `cachePolicy="memory-disk"` and `recyclingKey`.
- Every screen has loading, empty, error and offline states, each with one next step. Never show the empty state while the first load is still running. Never lose typed words or picked photos.
- Optimistic UI only for low-stakes actions (heart, save). Never for payments, print or delete.
- Accessibility: tap targets at least 44 x 44 pt (hitSlop or minHeight, look unchanged); every control has an `accessibilityLabel`, a role and its selected or disabled state; toasts are announced; text in buttons and chips uses `minHeight`, not fixed `height`, so Dynamic Type never clips.
- Errors: say what happened and what to do next, in the app's voice. No raw error text.

Copy
- No em dashes. No hype words (elevate, seamless, journey, unlock your, transform, empower). No "it's not X, it's Y". One ellipsis style: "…". Say "you", never "she/her". Say "action", never "move". Name only "an AI provider", never a brand. No outcome promises.

Print (never change without the owner)
- An Issue prints as the cover + 40 pages. p.1 sits alone on the right, then spreads 2|3, 4|5 … 38|39, p.40 alone on the left, then the back cover. Lulu 0.5 in safety margin. A deleted page becomes an empty slot; nothing shifts. Print and download need all 40 pages filled.

Protected (never touch without the owner's written OK)
- `components/Paywall.tsx` purchase logic, `lib/membership.tsx`, `lib/membershipAccess.ts`, `lib/billingTerms.ts`, onboarding (`components/launch/`, `components/LaunchOnboarding.tsx`), `artifacts/api-server/src/print/`.
- Never publish, deploy or submit. Finish every task with typecheck + tests and a short built / skipped / owner-decisions list.

2. In "### Issue", change "Next runs local layout work with “Laying out page...” visible for at least one second." to "Next runs local layout work with “Laying out page…” shown only while the work runs (no minimum wait)." This matches the code since the AI-tells round.

Reply with the new section's line count. Save everything. Don't publish.
