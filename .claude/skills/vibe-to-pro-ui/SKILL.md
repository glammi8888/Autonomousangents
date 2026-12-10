---
name: vibe-to-pro-ui
description: >-
  Turns a "vibe-coded" (AI-built) app or design into pro, premium UI/UX. Load it before reviewing,
  fixing or briefing any ISSUE11 app screen, Claude Design export or Replit build, and for "does this
  look AI-made?", "make it feel premium", "review this design" or "before/after feedback". It holds the
  38 AI tells (design, dev, content) with fixes, the irresistible-but-ethical habit playbook, Megan's
  rules ("most intuitive to humans", 1:1 to her designs, magazine is the hero) and the exact review
  method that worked on Dec 10: render, number every fix, before | after boards, v2 copy, one Replit
  message. Pairs with ui-ux-pro-max, expo-native-ui, react-native-best-practices and app-store-review,
  which it overrides where they differ for ISSUE11.
---

# Vibe code → pro UI/UX (ISSUE11)

Built Dec 10, 2026 from Megan's request, word for word: "I think we should create a skill that is Vibe code to pro UI UX".
Source of truth for the lists: `references/ai-tells-checklist.md` (38 tells + sources) and `references/irresistible-playbook.md` (32 principles + the never-do list). Read the parts you need; don't paste them whole into briefs.
General, app-agnostic web research (Dec 10): `references/general-web-research.md` (40 principles, 14 builder prompt patterns, a 20-item pre-ship audit, community quotes, 23 sources).
Worked examples (Dec 10): `references/maker-ux-review.md` (magazine-building flow), `references/cover-pages-review-example.md` (22 fixes), `references/weekly-action-review-example.md` (23 fixes), `references/grok-review-triage.md` (44-item outside review triaged against code). Megan's own sources go in `references/megan-transcripts.md` and outrank generic advice.

## Megan's rules (they win over any generic advice)
1. **"whichever is the most intuitive to humans"** decides every open call. Familiar iPhone patterns (Photos, Instagram, TikTok), the main action always visible, no hidden gesture as the only way.
2. **Feel:** "Pick a page like a TikTok template, edit it like an Instagram Story, flip through your issue like a real magazine."
3. **1:1 to her designs.** Fonts, colors, spacing come from her HTML files. Change only what a numbered fix she approved says. Her font (Inter Tight) and her approved visuals stay unless she says otherwise.
4. **Magazine is the hero, AI invisible until useful.** The Editor suggests, she decides; it never rewrites her words.
5. **Irresistible, never manipulative.** *(Dec 10: guilt / streak-loss / urgency mechanics are now decided by Megan **case by case**, see addictive-apps SKILL.md; until she approves a specific case, the rule below stands.)* The reward IS the magazine. No guilt, streak shame, counts that reset, fake urgency or hard-to-cancel flows.
6. **Logic first, then screens, then ONE Replit message.** Never describe a screen in words to Replit: it needs her design file (HTML) in attached_assets/.
7. **No em dashes** in any copy. Onboarding copy is locked.

## The review method (what worked)
1. **Render** the design/build at iPhone width with Playwright (chromium preinstalled). Screens + states (empty, done, error, delete/undo).
2. **Check against:** the brief · her other screens · `references/ai-tells-checklist.md` · print rules (cover + 40 pages, p.1 alone on the right, spreads 2|3 … 38|39, p.40 alone on the left; Lulu 0.5 in safety margin) · App Store (5.1.2(i) AI disclosure, 4.5.4 notifications, 3.1.2 pricing literally true, 44 pt tap targets) · buildability in the existing code (read-only).
3. **Number every fix**, no cap, no filler. Rank High / Medium / Polish. Name the calls only Megan can make, recommendation first, with one line of why.
4. **Show, don't tell:** annotated "before" (red mark + short label) and an "after" mockup (edit a COPY of the HTML) for High and Medium. Boards of 4–6 pairs, 2x, readable on a phone, under ~8000 px tall. Look at every board yourself (design/VISUAL-QA.md).
5. **On her "yes":** apply all fixes to a v2 copy (original untouched, check the checksum), re-render, make one v1 | v2 board.
6. **Brief Replit once:** point at the v2 file in attached_assets/, reuse existing components, keep protected files untouched (Paywall purchase logic, membership files, onboarding, api-server/src/print/ without her OK), typecheck + tests, end with "Save everything. Don't publish."
7. **Verify in code** after Replit says done. Never take its summary on trust. Write a -check.md.

## Top tells to hunt first (from the checklist)
- Missing VoiceOver labels / roles / selected states; tap targets under 44 pt; low-contrast grey text (aim 4.5:1).
- Sheets that fade instead of slide, can't swipe down, or close while scrolling.
- Fake waits, endless pulses, no Reduce Motion; spinners where a skeleton fits.
- Unvirtualized lists and full-size images in small tiles (lag).
- Generic icons and emoji, stacked equal buttons (one primary per screen), system alert pop-ups for errors.
- AI copy: triplets, "it's not X, it's Y", "elevate / seamless / journey / unlock your", mixed "..." and "…", claims the code doesn't do.

## From Megan's transcripts (Dec 10; full notes in references/megan-transcripts.md #1–#10)
Hunt these AI tells and apply these fixes (her sources outrank generic advice; her rules above still win where they differ):
- **AI tells:** emojis as icons · AI-picked bright colors / default purple · borders on everything · repeated stat cards · gradient initials avatar · ALL-CAPS labels · icons misaligned or too big (icon size = line height) · elements that do nothing · inconsistent type scale · default shadcn look · 10 effects on one page.
- **Fixes:** one font, a consistent type scale (16 px body; big headings −2/−3% letter spacing, 110–120% line height) · color only for meaning, content carries the color · calmer cards (no strong borders) · one standout moment per page · real app visuals (animated mockups) instead of icons on landing pages · proven components named in the brief, not hand-built toasts/drawers · every button/input state (pressed, disabled, loading, focus, error) · micro-interactions, motion and haptics, one sub-animation per prompt · text over photos via gradient or progressive blur.
- **Premium = evidence:** design every state (what happened / undo / what next), keep 80 screens consistent, break the product on purpose (offline, failed payment, empty lists).
- **Method:** pattern research on real apps first (Mobbin), widget by widget, v1 | v2 comparisons, refine by hand (AI does 80%, you do the last 20%).
- **Security (#6):** keys server-side, auth + authorization on every screen/endpoint, input validation, rate limits, private uploads; verify in code.
