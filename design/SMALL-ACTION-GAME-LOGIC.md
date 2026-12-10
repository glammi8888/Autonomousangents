# Small action game: logic (proposal, not approved)

Dec 10, 2026 · Dev Lead · LOGIC ONLY (rule 12). No screens drawn, no Replit message sent.

**The ask.** Megan, Dec 10, word for word: "I think I want to make the 'small action' a bit more obvious in the app.... I know we said no strikes or goal tracking but I think we should create a gamified system... Maybe intensify the habit tracker aspect but without being too cliche... So when we say 'It's like Pinterest meets a habit tracker, except your progress becomes a personalized magazine.' it makes sense...." Her test for every choice: "whichever is the most intuitive to humans". References: TikTok template, Instagram Story, a real magazine.

**History Megan is changing (exact words, from `.pipeline/lessons.md` and `design/POSITIONING.md`):**
- Oct 14: "Can you also make the app addictive in a good way though?" Rule then: never streak loss, guilt, counts or endless feeds.
- Oct 23: "No streaks. The only number is progress toward print" (rule logged), then the same day "No i want addicted" and "3. unlocks 6. endless explore / Yes streaks". Approved logic v3: a "weeks showing up" streak that never resets, no loss messages, unlocks every 5 pages, 40 = special cover.
- Nov 21: "it's a low pressure habit tracket". The manager note in POSITIONING.md then wrote "No task lists, streaks or goal trackers" (Manager words, not Megan's).
- So the newest Megan decision on streaks is Oct 23 "Yes streaks", never resetting. This proposal builds on that, not against it.

## What the app does today (read Dec 10, Replit, read-only)
| Piece | Today | File |
|---|---|---|
| Where the action sits on Home | Section "01 / Focus", below a 520 px cover. On a phone it starts below the fold. | `artifacts/issue11/app/(tabs)/index.tsx` |
| Buttons | "I did it" (success haptic, then opens Focus) and "Not yet" (once per period) | same |
| Done screen | Full-bleed "You did the thing." + "See my page" opens the maker with the action words prefilled | `artifacts/issue11/app/focus.tsx` |
| Not yet | Sheet "Not yet? That's all right." · "Make it smaller" or "Keep it for next week". Nothing resets. | same |
| Counts | `actionsDone` = all done actions ever. Pages = `issue.pages.length` of 40. No rhythm count. | `lib/store.tsx`, `lib/pace.ts` |
| Pace | daily · every 3 days · weekly (default) · monthly, one action per period | `lib/pace.ts` |
| Action to page link | Exists: `pageId` on the action, page `source: 'action'` | `lib/store.tsx` |
| Reminders | Opt-in, one calm line ("...is waiting. Choose one small action."), quiet hours. No guilt copy. | `lib/notify.ts` |

Gap: a done action only becomes a page if you build it in the maker. The reward exists but takes work, and the action itself is easy to miss.

## Core loop (5 steps)
1. **See it.** Open the app: your action is the first cover line on your cover, like a real magazine.
2. **Do it, tap once.** "I did it". Success haptic.
3. **Reveal.** Your new page turns in like a Story: the action as the headline, today's date, a photo slot (TikTok template style). One tap "Keep it in my issue".
4. **Watch it grow.** "Issue 01 · 9 actions · 14 of 40 pages". A new frame fills on your contact sheet.
5. **Next period.** Pick the next action. Every 5 pages something new opens; at 40 your issue is finished, with the Editor's letter.

## Mechanics, ranked
| # | Mechanic | Keep / cut / adapt | Why it isn't cliché | Effort |
|---|---|---|---|---|
| 1 | **Proof page reveal.** "I did it" turns the action into a page draft prefilled from a template (headline = your words, date, 1 photo slot, Editor-picked layout). Page-turn reveal, "Keep it in my issue" or "Change photo". | Keep. This is the game. | The reward is your own artifact, not points. The variable part is which layout the Editor picks, never chance tied to money. | Medium (maker + `source: 'action'` already exist) |
| 2 | **Action as cover line.** The current action sits on the Home cover under "N of 40 pages", with "I did it" right there. | Keep. Answers "more obvious". | Real magazines sell with cover lines. No badge, no popup. | Small |
| 3 | **Contact sheet rhythm.** Each period is a film frame. Done = the photo from that proof page. Skipped = a plain blank frame (never red, never an X). Under it: "Showing up · 12 weeks" (count of periods with a done action; never resets). | Adapt (calendar + rhythm merged). Replaces a streak. | A photographer's contact sheet, not a chain. Blanks are normal on film. Counts only go up. Unit follows your pace (days, weeks, months). | Medium |
| 4 | **Issue milestones as magazine moments.** Every 5 pages: one new layout, cover style or sticker opens (approved Oct 23). 20 pages: "Your cover story" (the Editor suggests a cover from your most-done topic). 40: special cover + "Editor's letter" + Download my issue (PDF, already built) + optional print. | Keep, aligned to Oct 23. | Moments a real issue has: openers, cover story, letter from the editor. Nothing to collect for its own sake. | Medium |
| 5 | **Month in review spread.** On the 1st: a 2-page spread (actions done, pages added, 4 of your photos, one line of your own words). "Add to my issue" or "Share as a Story" (9:16, only if you tap it). | Keep for v1.2. | Spotify Wrapped logic in magazine form, about your month, never compared to anyone. | Medium |

Cut: **contributor stamp** (it is a badge; instead the cover byline reads "Words and actions by [name]"). Editorial stats line ("Issue 01 · 23 actions · 9 pages"): keep, folded into #2 and #3. "Not yet" that doesn't punish: already true, keep as is.

## Logic per tab
**Home**
- Sees: cover, under "N of 40 pages" one cover line: "This week · [action]" + "I did it". When done: "Done this week · p.N →". Stats dateline: "Issue 01 · 9 actions · 14 pages".
- Does: tap "I did it" (one tap); tap the line to open Focus; "Not yet" stays in Focus, not on the cover.
- Goes: I did it → reveal (Focus). Line → Focus. p.N → Reader.
- Underneath: same `current`, `markDone`, `actionsDone`. No new storage.

**Focus (action screen)**
- Sees: today's done screen becomes the reveal: page turns in with your words as headline.
- Does: "Keep it in my issue" · "Change photo" · "Not now" (keeps the action done, no page).
- Goes: Keep → page added (existing toast with Undo) → back Home, cover line shows p.N.
- Underneath: `addPage({ source: 'action' })` + `linkActionPage`. If the issue has 40 pages, the reveal offers "Start Issue 02" instead. Reduce Motion = crossfade. Haptic `success()` once.

**Issue tab**
- Sees: new "Contact sheet" page at the back of the issue view: frames per period, "Showing up · 12 weeks", milestones marked as folios (p.5, p.10, p.20 cover story, p.40).
- Does: tap a frame → that page in Reader. Tap blank → nothing (no prompt, no guilt).
- Goes: Reader.
- Underneath: computed from `actions` (status `done` + `periodStart` + `pageId`) and `issue.startDate`. No new stored fields except, at most, a milestone-seen flag per issue.

**Milestone moment (any tab, once)**
- Sees: a full-page "section opener" after the page that crossed 5, 10, 15... "Something new in your layouts".
- Does: "See it" or close.
- Underneath: fires once per milestone per issue; never on launch, never as a push.

**You (settings)**
- No new toggles in v1.1. Reminders stay opt-in and calm. Delete all my data also clears milestone flags.

**The Editor** (EDITOR-LOGIC.md does not exist yet; stay consistent with it once written): picks the reveal layout, suggests the cover story at 20, writes the Editor's letter at 40 from your own pages, only with AI consent on. Without consent: a fixed template with your words only. Never names an AI provider.

## What you'll never see
- Flames, XP bars, levels, points, leaderboards, badges for everything.
- A count that drops to zero, "You lost your streak", red Xs, "Don't break the chain".
- Guilt pushes ("We miss you", "You're falling behind"), more than one reminder per period, countdowns.
- Comparisons with other people, public profiles.
- Random rewards tied to buying (no loot boxes), print shown as the only way to "finish".
- Task lists, deadlines beyond the current period, more than one action at a time.

## Wording change Megan would need to approve
`design/PRODUCT-ARCHITECTURE.md`, line 53. Today:
> Do NOT turn ISSUE11 into a productivity, task-management, goal-setting, or chatbot app.

Proposed:
> ISSUE11 is a low-pressure habit tracker for one small action at a time, and your progress shows up as pages of your own magazine. Do NOT turn it into a productivity, task-management, goal-setting or chatbot app: no task lists, no scores, no counts that reset, no guilt.

`design/POSITIONING.md`, line 123 (Manager note). Today: "No task lists, streaks or goal trackers". Proposed: "One gentle action per period, tracked as pages and a rhythm that never resets. No task lists, scores or guilt."

Unchanged: line 134 (no giant task lists or project plans), line 180 (never "Set a goal → make a plan → complete tasks"). The action stays one action, chosen by you.

## Tagline mapped to screens
| Tagline part | Where it lives |
|---|---|
| "Pinterest" | 03 Vision on Home + Explore: save images |
| "meets a habit tracker" | Cover line + "I did it" on Home, Focus, the contact sheet rhythm |
| "except your progress becomes a personalized magazine" | Proof page reveal, "N of 40 pages", milestones, the finished issue (PDF, print) |

## v1 (Thursday) vs v1.1
- **v1, Thursday:** no structural change before submission. Copy only, if Megan approves: the done label on Home changes from "Done this week · Actions done · 3" to "Done this week · 3 actions · 14 pages". Everything else waits.
- **v1.1:** #1 proof page reveal, #2 cover line, #3 contact sheet + "Showing up", #4 milestones (check first what of the Oct 23 unlocks already exists in the layout library).
- **v1.2:** #5 month in review spread + Share as a Story.
- Before any brief: UI/UX draws the screens, and the source check applies (HTML export per screen in `attached_assets/`).

## App Store and wellbeing risks
- 4.5.4: reminders stay opt-in and never promotional. No new push types.
- 3.1.3(e): print stays Stripe/Apple Pay, outside the game. 40/40 gives a free reward (special cover, Editor's letter, PDF), so finishing never requires buying.
- Daily pace can feel heavy: the rhythm unit follows your pace and blanks are neutral. Crisis panel in Focus stays.
- Accessibility: Reduce Motion, haptics only on your tap, counts readable by VoiceOver.
- Copy: no outcome promises ("you will become..."), "you", "action", no em dashes.
- Data: everything local, Story share only on tap, Delete all my data covers it.

## Questions for Megan (max 3, recommended answer first)
1. **Approve the architecture wording above?** Recommended: yes. It keeps "no task lists, no guilt" and says "habit tracker" out loud, like the tagline.
2. **When you tap "I did it", is the page added for you?** Recommended: a ready page appears with one tap "Keep it in my issue" (plus Undo). Fully automatic would spend your 40 pages without asking.
3. **Which numbers show on Home?** Recommended: "Issue 01 · 9 actions · 14 of 40 pages" on Home; "Showing up · 12 weeks" lives on the contact sheet only, so Home stays calm.

## Suggestions
- Recommend #2 cover line first: smallest change, biggest "more obvious" effect, and it makes the tagline visible on the first screen. Effort small.
- Track one number after v1.1: share of done actions that become a kept page. If low, the reveal needs fewer taps.
