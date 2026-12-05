# AI cost per Issue (Product Lead, Dec 5, 2026)

Megan, Dec 5: "Work out the AI cost per magazine Issue. Benji closed an app making $10K a month because each user cost more to run than they paid."

## In plain words

**Each Issue costs about 2 cents in AI (typical). A yearly member pays $2.83 a month after Apple's cut. Margin is about 99% on AI.**

- Even the worst case, someone hitting the 30-a-day cap every single day for a month, costs about **45 cents a month**. That's still only 16% of what a yearly member pays us.
- We're not in Benji's spot. The Editor runs on the cheapest model in its family, and its answers are short.
- **Top recommendation:** keep the model and the 30/day cap. Change one thing: raise the global daily safety limit. Right now the server stops the Editor for *everyone* after 150 calls a day. That's about 5 heavy users. Set `AI_DAILY_GLOBAL_LIMIT` to about 5,000 a day. That caps the worst day at about $2.50 and the worst month at about $75, and the monthly spend limit Megan sets in the billing account backs it up.

## What I read (Replit "ISSUE11 Final", read-only, Dec 5)

- `artifacts/api-server/src/routes/editor.ts` is the only AI route. `routes/` holds editor.ts, health.ts and index.ts.
- `lib/api-spec/openapi.yaml` sets the input size limits.
- `artifacts/issue11/lib/useActionSuggestions.ts` and `editorEndpoint.ts` show how the app makes the calls.
- `drafts/replit/2026-12-05-magazine-maker-ONE-update.md` covers the new magazine maker. It hasn't been sent yet.

I didn't read every screen (issue, journal, explore). Their call counts below are estimates.

### Model and size of one call

| Item | What the code says | Tokens (rough) |
|---|---|---|
| Model | A small, fast model from our AI provider (exact id is in editor.ts; never shown to users) | — |
| Billing route | Replit AI Integrations, billed at the provider's public API price from Replit credits | — |
| System prompt | ~2,350 characters, the same on every call | ~650 |
| User context | home prompt ~450 chars (typical). Max allowed: prompt 1,200 + action 500 + topic 80 + journal 2,400 chars | 150 typical · ~1,250 max |
| Output | `max_tokens: 600`, instructed "under 170 words", 1–3 JSON cards | ~300 typical · 600 max |
| Thinking | disabled | 0 |
| Retries | `maxRetries: 0` | — |
| Caching | none (no `cache_control`) | — |

Token counts assume this model's newer tokenizer, which produces about 30% more tokens than older ones.

### What triggers a call today

- **Home action ideas:** one paid attempt per topic per period (daily, every 3 days, weekly or monthly), with no retry loop (`claimSuggestionAttempt`). Typical member: 4–30 calls a month.
- **Explore, Issue (title/layout), Journal (one gentle question):** the user taps, then one call happens. Each call needs consent, Editor AI on, and "Read my journal" for journal text.
- Crisis words are blocked **before** the model is called, so they cost $0.

### What the magazine maker adds (pending ONE update)

- **Layouts are filled on the phone with no AI.** Most of the 40 pages cost nothing.
- **Optional headline/pull-quote pick:** at most one `/editor/card` call per page, and only when Editor AI is on.
- **Page ideas from the journal:** 3 cards per call. A new call happens only after a new journal entry (no timer).
- **The 30 requests/install/day cap is in the ONE update, not in the code yet.** Today the code has 6 per minute per IP and 150 per day globally (process-local, so it resets on restart or a new instance).

## Price per call

Source: Anthropic pricing page, https://platform.claude.com/docs/en/about-claude/pricing (fetched Dec 5, 2026).
- The model in editor.ts (Haiku 5.5, prompts under 100k tokens) costs **$0.10 per million input tokens and $0.50 per million output tokens**.
- For comparison, the next model up (Sonnet 5.5) is $2 / $10.

Replit bills AI Integrations at the provider's public API price, taken from Replit credits. Sources: https://docs.replit.com/billing/ai-billing and https://docs.replit.com/references/integrations/replit-ai-integrations (fetched Dec 5, 2026).

| Call | Input | Output | Cost |
|---|---|---|---|
| Typical | 800 tok × $0.10/M = $0.00008 | 300 tok × $0.50/M = $0.00015 | **$0.00023** |
| Biggest allowed | 1,900 tok × $0.10/M = $0.00019 | 600 tok × $0.50/M = $0.00030 | **$0.0005** |

That's about 4,300 typical calls (or 2,000 maximum-size calls) per $1.

## Cost per Issue (40 pages)

| Scenario | Calls per Issue | Cost per Issue |
|---|---|---|
| Light (Editor AI off or rare) | 0–5 | $0.00–$0.003 |
| Typical: 40 headline picks + ~13 page-idea batches + ~10 "try another" + ~15 Home/Journal/Explore | ~80 | **~$0.02** (max-size calls: $0.04) |
| Heavy: at the cap every day for a month (30 × 30) | 900 | **~$0.45 a month** (max-size calls; ~$0.21 typical size) |

The heavy row is a ceiling per install per month, whatever the number of Issues.

## Cost vs revenue (per member, per month)

Hosting assumes Replit Autoscale: $2/month base + $0.60 per million compute units + $0.40 per million requests (https://docs.replit.com/billing/deployment-pricing, fetched Dec 5, 2026). For a small API server that's roughly $5–20 a month **in total**. That's about $0.05–0.20 per member at 100 members and less as we grow. I used $0.20 per member to be safe.

| Plan | Pays/month | After Apple 15% (Small Business) | After Apple 30% | AI typical | AI worst (cap) | Margin typical (15%) | Margin worst (15% / 30%) |
|---|---|---|---|---|---|---|---|
| Yearly founding $39.99 | $3.33 | $2.83 | $2.33 | $0.02 | $0.45 | **$2.61 (92%)** | **$2.18 / $1.68** |
| Yearly after Jan 11, $69.99 | $5.83 | $4.96 | $4.08 | $0.02 | $0.45 | $4.74 (96%) | $4.31 / $3.43 |
| Monthly $9.99 | $9.99 | $8.49 | $6.99 | $0.02 | $0.45 | **$8.27 (97%)** | **$7.84 / $6.34** |

Margins subtract AI plus $0.20 hosting. On AI alone, the typical margin is about 99%.

- **Free trial (7 days):** worst case is 7 × 30 calls × $0.0005 = **$0.11 per trial user**, even if they never pay.
- **Reinstall abuse:** a new install ID resets the per-install cap. The global daily limit is what protects the bill.

Not counted here:
- Supabase Pro, ~$25 a month, which still needs Megan's OK.
- RevenueCat fees. I didn't re-check its current free tier today.

Both are fixed costs, not costs per Issue.

## Recommendations (only what's needed)

1. **Raise the global daily limit before launch.** Set `AI_DAILY_GLOBAL_LIMIT` to about 5,000 calls a day (worst ~$2.50/day, ~$75/month). The hard-coded `dailyCalls >= 150` would make the Editor "rest" for everyone on launch day.
   - Also note the counters live in server memory. Autoscale can run several copies, and a restart resets them. The global limit is a soft guard, so keep Megan's monthly spend limit in the billing account as the real ceiling. Suggested start: $50.
2. **Keep the model.** It's already the cheapest model in its family. A smaller one doesn't exist, and a bigger one would cost about 20× more for small card jobs.
3. **Keep the 30/day cap.** It stops a runaway user, and lowering it wouldn't save real money.
4. **No prompt caching.** The fixed prompt is ~650 tokens. That's below the minimum size the provider caches for small models, and it would save under $0.0001 a call anyway.
5. **Fewer calls per page isn't needed for cost.** It may still help speed: the headline pick can stay local by default, with AI only on "Try another".

## Brand-privacy notes (Megan's rule: the AI never reveals what's under the hood)

I saw two leftovers. Neither is in this doc's numbers, and no model name appears in user-facing copy here.

- The response still sends `provider: "anthropic"` (and the OpenAPI enum allows it). The ONE update already removes it.
- The OpenAPI description says "before Claude is called". The phone never shows it, but add it to the same fix so no brand name ships in the generated client.

## Verified / not verified

- **Verified:** model, max_tokens, prompt sizes, limits and the home trigger, read in the Replit code today. Prices fetched today from official pages.
- **Estimated:**
  - call counts per Issue, because the magazine maker isn't built yet and I didn't read every screen;
  - token counts (characters ÷ ~3.6, plus the tokenizer note);
  - hosting, because I don't have Replit's usage dashboard.
- **To confirm after launch:** check the Replit usage page (AI Integrations, broken down by app) after week 1 and compare it with this estimate.
