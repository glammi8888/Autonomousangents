# ISSUE11 onboarding + paywall: build brief for Replit

ISSUE11 is a personal-magazine manifestation app for iOS. This folder holds the final onboarding design (55 screens) and the paywall (1 screen). Each screen is a static HTML mockup at iPhone size (390 × 844), plus every image it uses.

Open `index.html` to see the whole flow in order.

## What to build

Build the onboarding as real, working app screens that match these mockups pixel for pixel: layout, type, colors, imagery and copy. The HTML files are the visual source of truth. Rebuild them as native components; don't embed the HTML.

## Flow

There are two paths. They split on screen 1.

- **Part A, the full onboarding (screens 1 to 36):** for anyone who taps a manifesting answer on screen 1 ("Just curious", "Tried it, nothing changed yet", "Sometimes", "It's part of my life").
- **Part B, the magazine maker (M1 to M14):** for anyone who taps "I just want to make my magazine 💗" on screen 1. They skip the manifesting questions and go straight to building the magazine.

- **Paywall (`C01_Paywall.html`):** both paths end here. It appears after the Started screen (36 in Part A, M14 in Part B), when they tap "See my sneak peek".

Screen numbers jump from 28 to 30 on purpose. Screen 29 was removed.

### Branching and state notes

- The cover star name typed on screen 2 / M2 ("Mia" in the mockups) appears on every cover after that.
- The topics picked on screen 5 (Part A) or M5 (Part B) become the cover lines and the table of contents. Up to 3 can be picked.
- Pain cards 12 to 17: a "That's me" answer shows the short reply under the card before Next.
- Screen 25 is one long scroll. `A26_Future-you.html` shows the first view. `A27_Future-you-full-scroll...` shows the full screen: 27 images that can be saved with a heart, plus 50 word pills.
- Screen 26 / M9 (cover; files A28/A29, B10): people add up to 10 of their own photos and tap one to use as the cover. `26b` shows the iOS photo picker sheet. Photos stay on the phone.
- M11 (first page): pick 3 photos from Recents or upload new ones. Page 1 lays itself out.
- The loading screens (36, M14) step through the lines shown, then move to the Started screen.
- Screen 33 and M13 ask for notification permission. Screen 34 asks for AI consent; the AI provider name is a placeholder.

## Paywall

The paywall follows Apple's App Store rules.

- **Plans** (auto-renewing subscriptions, set up in App Store Connect):
  - Yearly: $39.99/year with a 7-day free trial. Show "$3.33/month after the free trial · Founding member price".
  - Monthly: $9.99/month with no free trial.
- **Default:** Yearly is selected. The button reads "Start 7 days free", and changes to match the plan when Monthly is selected.
- **Close:** always visible at the top right. Closing it never blocks the app.
- **Fine print:** must stay word for word. It covers the trial, auto-renewal, how to cancel, and that printed copies are $29.99 each, sold separately (a separate purchase, not part of the subscription).
- **Footer links:** Restore purchases (restores through StoreKit), Terms (EULA), Privacy. All three must work.
- **Cover:** shows the person's own cover from onboarding, with their name and photo.

## Rules

- **Audio:** none in v1. Done: screen 23 step 2 is "Your journal", screen 34 says "page ideas" and "an AI provider", the screen 36 loader says "Laying out page 1…". Never add audio, sessions, a player or a Sessions tab in v1.
- **Copy:**
  - Use "action", never "move".
  - Use "future you"; never "she/her".
  - No em dashes.
  - Keep the copy exactly as written in the mockups.
- **Imagery:**
  - Every image matches the copy on its screen.
  - Full-bleed photos use a text shadow for readability, not black fades.
  - Brand logos are cropped out of photos.
- **Brand:**
  - Reference: issue11.app.
  - Font: Inter Tight (Google Fonts). The mockups also load Archivo and IBM Plex Mono.
  - Off-white background: #F3F3F1
  - Ink: #0d0d0d
  - Pink accent glow: rgba(246,170,198)
  - Editor halo ring: 2px.
- **Celebrities:** screens 8 and M7 name the inspiration celebrities in the app. Never name them in ads.

## Files

- `index.html`: the flow viewer, with every screen in order.
- `screens/`: one HTML file per screen. `A01…A39` are Part A and `B01…B16` are Part B. `C01` is the paywall.
- `assets/`: all images. The screens reference them as `../assets/<id>.jpg|png`.

## Screen list and copy

### Part A: full onboarding

| Screen | File | Copy |
|---|---|---|
| 1 · Welcome | `screens/A01_Welcome.html` | Welcome to ISSUE11 / Turn your dreams / into reality. / Step one: your own magazine. / Where are you with manifesting? / Just curious / Tried it, nothing changed yet / Sometimes / It’s part of my life / I just want to make my magazine 💗 |
| 2 · Name | `screens/A02_Name.html` | Your cover star / What should we call / our cover star? / It goes on the cover of your Issue. / First name |
| 3 · Reward | `screens/A03_Reward.html` | Hi Mia. Your cover’s waiting. / Issue 01 · Your cover / Your cover’s / waiting. |
| 4 · Age | `screens/A04_Age.html` | About you / How old are you? / So your Issue speaks your language. / 18–24 / 25–34 / 35–44 / 45+ |
| 4b · How did you hear about us? | `screens/A05_How-did-you-hear-about-us.html` | Part 1 · Hello / p.05 / How did you / hear about us? / TikTok / Instagram / Pinterest / A friend / App Store / Other |
| 5 · Topic | `screens/A06_Topic.html` | Part 2 · Desire / p.06 / What’s your first Issue about? / Pick up to 3. / Love / Money & freedom / My own thing / A home I love / Glow-up / Peace / Travel / ? / Help me choose / Next · 2 picked |
| 6 · Payoff | `screens/A07_Payoff.html` | Money & freedom / Travel / Insidep.4 Your vision / p.8 Your first action / p.12 Your proof / Your Issue is already / taking shape. |
| 7 · Feel | `screens/A08_Feel.html` | How you want to feel / What do you want / to feel more of? / Pick any. / Like I’m moving forward / Unstuck / In control / Confident / Calm / Proud of myself / Excited about my life / Like myself again |
| 8 · Inspiration | `screens/A09_Inspiration.html` | Money & freedom / Travel / Part 2 · Desire / p.09 / Whose life inspires your Issue? / Pick any. / Zara Larsson / Hailey Bieber / Zendaya / Bella Hadid / Alix Earle / Sabrina Carpenter / Simone Biles / Selena Gomez / Next · 2 picked |
| 9 · Dreamer or doer | `screens/A10_Dreamer-or-doer.html` | Be honest / Are you a dreamer / or a doer? / A dreamer / A doer / A bit of both |
| 10 · Reply | `screens/A11_Reply.html` | You picked: a bit of both / The best / of both. / You see it and you act. Your Issue keeps them together. |
| 11 · Clear vision? | `screens/A12_Clear-vision.html` | Your vision / Do you have a clear picture of the life you want? / Yes / Working on it / One day at a time / Not really |
| 12 · Pain card 1 | `screens/A13_Pain-card-1.html` | Sound familiar? / 01 / 06 / “I get obsessed with changing my life, then go back to my old habits.” / That’s me / Not really |
| 13 · Pain card 2 | `screens/A14_Pain-card-2.html` | Sound familiar? / 02 / 06 / “My vision board inspired me for a week. Now I don’t even see it. I forgot about it.” / That’s me ✓ / A board you forget isn’t a vision. An Issue you open every day is. |
| 14 · Pain card 3 | `screens/A15_Pain-card-3.html` | Sound familiar? / 03 / 06 / “I say ‘I’m a millionaire’ and feel a little delulu.” / That’s me / Not really |
| 15 · Pain card 4 | `screens/A16_Pain-card-4.html` | Sound familiar? / 04 / 06 / “I watch manifestation content but nothing in my life changes.” / That’s me ✓ / Watching isn’t doing. ISSUE11 gives you one small action at your pace. |
| 16 · Pain card 5 | `screens/A17_Pain-card-5.html` | Sound familiar? / 05 / 06 / “I keep waiting for my life to start while I watch others living theirs fully.” / That’s me / Not really |
| 17 · Pain card 6 | `screens/A18_Pain-card-6.html` | Sound familiar? / 06 / 06 / “I know exactly who I want to be. I just don’t know how to get there.” / That’s me ✓ / Then you’re in the right place. |
| 18 · What’s stopping you? | `screens/A19_What-s-stopping-you.html` | No judgement / What’s stopping you? / I have big dreams but no idea where to start / I start strong but never stick with it. / I’m trying, but nothing seems to change. / Honestly? All three. |
| 19 · Mirror | `screens/A20_Mirror.html` | The in-between / You know the life you want. / The hard part is the in-between. That’s what ISSUE11 is for. |
| 20 · Desired outcome | `screens/A21_Desired-outcome.html` | A year from now / What would make you say “I actually did it”? / I stuck with it / I finally feel clear / I took real steps / I can see how far I’ve come / I’m proud of who I am |
| 21 · Goals feel | `screens/A22_Goals-feel.html` | Your goals / How do you want your goals to feel? / Exciting, not stressful / Simple, not overwhelming / Achievable, not out of reach / Motivating, not pressuring / Calm, not anxious |
| 22 · Before / after | `screens/A23_Before-after.html` | Money & freedom / Travel / Part 3 · The way out / p.23 / Here’s what / changes. / Your Issue + your actions in the app solve this: / Going back to old habits / A practice you actually stick to / Feeling delulu / Real steps, no fake affirmations / Waiting for life to start / One action at your pace |
| 23 · How it works | `screens/A24_How-it-works.html` | Money & freedom / Travel / Part 3 · The way out / p.24 / You can’t control the outcome. You are in control of the / process. / Your Issue / See exactly what you’re working toward. / Your journal / Write a few lines, they become pages. / One small action at your pace / Act on it in real life. / Proof / See that it’s working. / Your Issue + your actions = your way there / Build my Issue |
| 24 · First step | `screens/A25_First-step.html` | Part 4 · Build your Issue / Your magazine is your first step. / You can’t get to a life you can’t see. Let’s make it clear, then make it happen. / Build my Issue |
| 25 · Future you | `screens/A26_Future-you.html` | Beauty / ♡ saved / Financial freedom / Love / ♡ saved / Travel / Fit body / Luxury / ♡ saved / Dream home / Self-love / Recognition / Glowing skin / Entrepreneurship / Romance / Inner peace / Style / Success / Friendships / Freedom / Wealth / Discipline / Soulmate / Confidence / Experiences / Reinvention / Dream career / Creativity / Femininity / Abundance / Pick what feels like future you. / Tap 3 or more to pin them to your wall. / All / Physical / Career & money / Relationships / Lifestyle / Growth / Next · 3 pinned |
| 25 · Future you (full scroll: 27 images + 50 words) | `screens/A27_Future-you-full-scroll-27-images-50-words.html` | Beauty / ♡ saved / Financial freedom / Love / ♡ saved / Travel / Fit body / Luxury / ♡ saved / Dream home / Self-love / Recognition / Glowing skin / Entrepreneurship / Romance / Inner peace / Style / Success / Friendships / Freedom / Wealth / Discipline / Soulmate / Confidence / Experiences / Reinvention / Dream career / Creativity / Femininity / Abundance / Or pick the words / What else should future you have? / Physical / Beauty / Fit body / Health / Style / Femininity / Confidence / Glowing skin / Elegance / Glamour / Career & money / Wealth / Success / ♡ Financial freedom / Dream career / Entrepreneurship / Luxury / Independence / Recognition / Abundance / Legacy / Relationships / Love / Romance / Marriage / Soulmate / Friendships / Family / Belonging / Motherhood / Sisterhood / Lifestyle / Travel / Dream home / Adventure / Freedom / Experiences / Creativity / Happiness / Balance / ♡ Soft life / Ease / Growth / Discipline / ♡ Self-love / Inner peace / Purpose / Intelligence / Charisma / Self-respect / Healing / Reinvention / Fulfillment / Self-trust / Spirituality / Pick what feels like future you. / Tap 3 or more to pin them to your wall. / All / Physical / Career & money / Relationships / Lifestyle / Growth / Next · 3 pinned |
| 26 · Your cover (own photos) | `screens/A28_Your-cover-own-photos.html` | Your cover / Make it your cover. / Money & freedom / Travel / Your photos / Add up to 10 · tap one for the cover / +Add / Cover / Style / Over a photo / Cream on Red / Noir / Your photos stay on your phone. Change your cover anytime. |
| 26b · Add your photos (iOS picker) | `screens/A29_Add-your-photos-iOS-picker.html` | Your cover / Make it your cover. / Money & freedom / Travel / Your photos / Add up to 10 · tap one for the cover / +Add / Cover / Style / Over a photo / Cream on Red / Noir / Your photos stay on your phone. Change your cover anytime. / Cancel / Photos / Add (3) / Photos / Collections / Pick up to 10 photos for your Issue. The first one becomes your cover. |
| 27 · Dream sentence | `screens/A30_Dream-sentence.html` | Money & freedom / Travel / Part 4 · Build your Issue / p.28 / Describe your dream life in one sentence. / This becomes your cover story. / Your dream life / I wake up somewhere new every month and my money works while I travel. / Or tap one to start: / I run my own thing, on my hours. / A home that feels like me. / Calm mornings, full days. |
| 28 · Past proof | `screens/A31_Past-proof.html` | Money & freedom / Travel / Part 4 · Build your Issue / p.29 / Name one thing you already made happen. / Your first proof. It opens your Issue. / Proof 01 / I moved to a new city on my own. / Skip for now |
| 30 · First action + your pace | `screens/A32_First-action-your-pace.html` | Your first action / One small action / this week? / Something small the future you would do. / Put $20 into a travel fund. / Look up one flight you’d love to take. / Write down your money goal for the year. / Write my own / Your pace / Daily / Every 3 days / Weekly / Monthly / This is my action |
| 31 · Day 1 | `screens/A33_Day-1.html` | Day 01 / Your Issue starts / Your Issue / starts today. / Today is page one. Every action you take this week becomes part of your story. / Mon / Tue / Wed / Thu / Fri / Sat / Sun |
| 32 · Your icon | `screens/A34_Your-icon.html` | Money & freedom / Travel / Part 4 · Build your Issue / p.32 / Pick your icon. / It lives on your home screen. / Glitter / Glow / Blur / Tinsel / Plastic wrap / Shimmer / Wordmark / Wordmark white |
| 33 · Reminders | `screens/A35_Reminders.html` | Monday, December 7 / 9:00 / ISSUE11 / now / Your Issue: the woman who shares her work / Weekly · follows your pace / Your Issue, on / your pace. / From / 8:00 AM / To / 9:00 PM / Allow |
| 34 · Meet the Editor | `screens/A36_Meet-the-Editor.html` | Meet the Editor / Meet the Editor. / Your Editor is AI. It reads what you write in ISSUE11 to suggest cover lines, sessions and your next action. / What you share is sent to [AI provider] to write a reply. It isn’t used to train AI models. You can turn this off anytime in You. / Allow / Not now |
| 35 · Bridge | `screens/A37_Bridge.html` | You told us / You said you start strong, then stop. / This time you’ll have one small action at your pace and proof that you’re changing. / Start my Issue |
| 36 · Started (loading) | `screens/A38_Started-loading.html` | Money & freedom / Travel / Printing your first Issue / Putting your name on the cover… / Setting your first action… / Choosing tonight’s session for you… |
| 36 · Started | `screens/A39_Started.html` | Mia’s first Issue / We’ve started your / first Issue. / Money & freedom / Travel / Today / Your cover / This week / Your first action / In 30 days / Your first proof / A year from now / Your 4th Issue / See my sneak peek |

### Paywall

| Screen | File | Copy |
|---|---|---|
| Paywall | `screens/C01_Paywall.html` | Close / Gorgeous, gifted & well paid. / Your issue is waiting. Keep making it. / Yearly · 7 days free / $3.33/month after the free trial · Founding member price / $39.99/year / Monthly / No free trial / $9.99/month / Start 7 days free / 7 days free, then $39.99/year. Renews automatically each year unless canceled at least 24 hours before the end of the period. Cancel anytime in Settings › Apple ID › Subscriptions. Printed copies $29.99 each, sold separately. / Restore purchases / Terms (EULA) / Privacy |

### Part B: magazine maker

| Screen | File | Copy |
|---|---|---|
| M1 · Welcome (picked 💗) | `screens/B01_Welcome-picked.html` | Welcome to ISSUE11 / Turn your dreams / into reality. / Step one: your own magazine. / Where are you with manifesting? / Just curious / Tried it, nothing changed yet / Sometimes / It’s part of my life / I just want to make my magazine 💗 |
| M2 · Name | `screens/B02_Name.html` | Your cover star / What should we call / our cover star? / It goes on the cover of your Issue. / First name |
| M3 · Reward | `screens/B03_Reward.html` | Hi Mia. Your cover’s waiting. / Issue 01 · Your cover / Your cover’s / waiting. |
| M4 · Age | `screens/B04_Age.html` | About you / How old are you? / So your Issue speaks your language. / 18–24 / 25–34 / 35–44 / 45+ |
| M4b · How did you hear about us? | `screens/B05_How-did-you-hear-about-us.html` | Your magazine / p.04 / How did you / hear about us? / TikTok / Instagram / Pinterest / A friend / App Store / Other |
| M5 · What’s your magazine about? 🆕 | `screens/B06_What-s-your-magazine-about.html` | Your magazine / p.05 / What’s your magazine about? / Pick up to 3. It becomes your table of contents. / My dream life / My life / Birthday / Friendship / Love & anniversary / Graduation / Travel / Fashion & beauty / Fitness & wellness / Wedding / Year in review / + / Something else / Next · 3 picked |
| M6 · Payoff | `screens/B07_Payoff.html` | My life / Fashion & beauty / Travel / Insidep.1 My life / p.9 Fashion & beauty / p.17 Travel / Your Issue is already / taking shape. |
| M7 · Inspiration | `screens/B08_Inspiration.html` | My life / Fashion & beauty / Travel / Your magazine / p.07 / Whose life inspires your Issue? / Pick any. / Zara Larsson / Hailey Bieber / Zendaya / Bella Hadid / Alix Earle / Sabrina Carpenter / Simone Biles / Selena Gomez / Next · 2 picked |
| M8 · Future you | `screens/B09_Future-you.html` | Beauty / ♡ saved / Financial freedom / Love / ♡ saved / Travel / Fit body / Luxury / ♡ saved / Dream home / Self-love / Recognition / Glowing skin / Entrepreneurship / Romance / Inner peace / Style / Success / Friendships / Freedom / Wealth / Discipline / Soulmate / Confidence / Experiences / Reinvention / Dream career / Creativity / Femininity / Abundance / Pick what feels like future you. / Tap 3 or more to pin them to your wall. / All / Physical / Career & money / Relationships / Lifestyle / Growth / Next · 3 pinned |
| M9 · Your cover | `screens/B10_Your-cover.html` | Your cover / Make it your cover. / My life / Fashion & beauty / Travel / Your photos / Add up to 10 · tap one for the cover / +Add / Cover / Style / Over a photo / Cream on Red / Noir / Your photos stay on your phone. Change your cover anytime. |
| M10 · The year I… 🆕 | `screens/B11_The-year-I.html` | Your cover line / Finish your cover line: / The year I… / My life / Fashion & beauty / Travel / The year I said yes. / The year I… / said yes. / moved cities / started over / went everywhere / Skip |
| M11 · Your first page 🆕 | `screens/B12_Your-first-page.html` | My life / Fashion & beauty / Travel / Your magazine / p.11 / Your first page. / Pick or upload 3 photos. Page 1 lays itself out. / P.01 · MY YEAR / Recents · 3 picked / Upload from your phone / +Upload / Make page 1 |
| M12 · Your icon | `screens/B13_Your-icon.html` | My life / Fashion & beauty / Travel / Your magazine / p.12 / Pick your icon. / It lives on your home screen. / Glitter / Glow / Blur / Tinsel / Plastic wrap / Shimmer / Wordmark / Wordmark white |
| M13 · Page nudge 🆕 | `screens/B14_Page-nudge.html` | Monday, December 7 / 9:00 / ISSUE11 / now / Page 2 is waiting. Add 3 photos from your week? / Page nudges / When should page 2 / find you? / Every week / Every 3 days / Monthly / No nudges / Allow |
| M14 · Started (loading) | `screens/B15_Started-loading.html` | My life / Fashion & beauty / Travel / Printing your magazine / Putting your name on the cover… / Laying out page 1… |
| M14 · Started | `screens/B16_Started.html` | Mia’s first Issue / We’ve started / your magazine. / My life / Fashion & beauty / Travel / Done / Your cover / Done / Page 1 / Ahead / Pages 2–40 / See my sneak peek |
