# Cover (front + back) and side-by-side spreads: Replit prompt (Dec 10, 2026)

Megan, Dec 10: "I want a cover section (front and back)" and "the pages should look side by side so people understand the full picture of an opened magazine when they're building every page".
Status: drafted for Megan to paste. Send it only AFTER the current screen rebuild is finished and checked.

Facts from the code (read-only, Dec 10), in `api-server/src/print/documents.ts`:
- The print PDF is 41 pages: page 0 is the front cover, then 40 inside pages.
- The back cover is printed as plain light grey (#F3F3F1) with the ISSUE11 wordmark centered.
- So a designed back cover changes the print file. The prompt keeps print working and asks Replit to show the change first.

## Prompt (paste in Replit)

> **New feature: Cover section + side-by-side spreads.** Don't start until the screen rebuild is done. If you are mid-task, finish it first.
>
> **1. Cover section (front and back)**
> - Add a "Cover" section at the start of the Issue tab, showing the front and back cover side by side, like a closed magazine laid open.
> - Front: she picks a photo (her own or a preset), chooses one of my cover templates, and edits the cover lines. The ISSUE11 masthead always stays fully visible.
> - Back: she picks a photo or a plain color and can add one short line. The ISSUE11 wordmark stays on the back, small.
> - Use my cover template files 1:1 (fonts, colors, layout). If a cover template file is missing, stop and tell me which.
>
> **2. Inside pages as spreads**
> - In the Issue tab, show the inside pages as two-page spreads (left + right), like an opened magazine: p.1 alone on the right, then 2–3, 4–5 … 38–39, then 40 alone on the left.
> - Tap a page to edit it full screen, then return to the spread view so she sees both pages together.
> - On iPhone in portrait, the spread fits the width; pinch or tap to zoom into one page.
>
> **3. Print must keep working**
> - The print file today is the front cover + 40 pages, and the back cover is printed plain grey with the wordmark (documents.ts).
> - Tell me exactly what you'd change so the designed back cover prints too, and wait for my OK before changing anything in api-server/src/print/.
> - Do not touch Paywall.tsx, lib/membership.tsx, lib/membershipAccess.ts or the onboarding.
>
> **4. Prove it.** Screenshot the cover section and 3 spreads next to my designs, and list anything that differs.
>
> Save everything. Don't publish.
