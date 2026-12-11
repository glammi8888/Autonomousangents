Tiny text-only change for the launch build, in the MAIN workspace (not a background task). Approved by the owner.

1. New pure helper in lib/printOrder.ts: holidayShippingNote(now = new Date()) returns the note text below while the device's LOCAL date is on or before Jan 5, 2027, and null from Jan 6, 2027 on. Exact text, word for word:
   "Shipping may be delayed during the holiday rush. Your copy may not arrive before Dec 25."
2. app/(tabs)/issue.tsx, 40/40 print block: show the note directly under the "Order my print · $29.99" Pill (above the existing tax note), only when printEnabled and the helper returns text. Style: T v="small", centred, regular weight, color C.ink, same spacing as the nearby notes. testID "print-holiday-note", readable by VoiceOver (accessible text, no hidden element).
3. If app/print.tsx also shows an order button, add the same note there under it through the same helper.
4. Unit test: shown on Dec 14 2026 and Jan 5 2027 (local time), hidden on Jan 6 2027; the text matches exactly.
5. Do NOT touch: artifacts/api-server/src/print/, Stripe checkout, the order flow, pricing, Paywall, membership files, onboarding, app.json, components/StoryShareSheet.tsx, lib/winLoop.ts. No em dashes. Typecheck 0, all app tests pass. List changed files in artifacts/issue11/docs/2026-12-11-holiday-note.md.

Save everything. Don't publish.
