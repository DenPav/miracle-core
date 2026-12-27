---
name: miracle-core-market
description: Use when the user wants to know their market - how many people search for the offers of each segment, which countries and regions have the most demand, whether the category grows or falls, which months are the season, how large the reachable audience is, and how many local competitors an area has. Writes the market data that all Miracle plugins read. For buyer segments, use miracle-core-icp. For competitor profiles, use miracle-core-competitors.
metadata:
  version: 0.1.1
  suite: miracle
---

# Core market

## Purpose

This skill measures the market of the business with search and audience data. It measures the demand for each segment and region, the trend, the seasons and the reachable audience. For local businesses, it also counts the competitors in each area. It writes `.marketing/core/market.md` and `core/market.csv`. Other plugins use them to plan budgets, regions and timing.

## Before you start

1. Read `.marketing/context/business.md`, `context/brand-voice.md`, `preferences.md`, `research-log.jsonl` and the files in `core/` and `seo/`.
2. If `business.md` does not exist, follow [profile setup](references/_shared/setup/profile-setup.md). Then continue.
3. Check the main items in `core/` (section "core/ files" of the [workspace contract](references/_shared/workspace-contract.md)). If a main item is `draft`, follow the reminder rules 4 to 6 there. Show one short list first, and offer the short confirmation step. If `core.confirm_reminder.snoozed_until` in `preferences.md` is in the future, or `enabled` is `false`, show one line only.
4. Read [Core methods](references/_shared/core/methods.md), [DataForSEO basics](references/_shared/dataforseo/basics.md), [costs](references/_shared/dataforseo/costs.md) and [trend recipes](references/_shared/dataforseo/trends.md).
5. Read the profile of each type in `business_types` (`references/_shared/profiles/<type>.md`).
6. If `core/icp.md` does not exist, the skill measures the full category only, without segments. Tell the user that `miracle-core-icp` gives demand for each segment.
7. If `core/market.md` exists, this is an update. Compare the new values with the old ones in the report.
8. Use the countries of `core.markets` in `preferences.md`. If it is empty and `markets` in `business.md` has more than 2 countries, ask the user to select 1 to 3 countries. Each country adds calls. Write the choice to `core.markets`, and the measured countries to `markets` in `core/market.md`.

## Procedure

### Step 1. Make the term list

Follow "Terms" in [measure method](references/measure-method.md):

1. Take the category name of `core/positioning.md`, the offers of `business.md`, the `words` of each segment of `core/icp.md`, and the situations of `core/jtbd.md`.
2. Reuse `seo/keywords.csv` when it exists and is less than 30 days old.
3. Write 3 to 10 terms for each segment and 3 to 5 category terms, in the market language.
4. Show the term groups to the user in a short list. The user can add or remove terms.

### Step 2. Estimate the cost

1. Read the current prices and the balance from `user_data` (see [costs](references/_shared/dataforseo/costs.md)). One time in each run.
2. Count the calls of [measure method](references/measure-method.md) for this business: demand, trend, regions, audience, local density.
3. Show the estimate and the balance. Name the 3 calls that cost the most from the current prices: usually A1, K2 and K1. Say that A1 and K2 are optional. Do not offer A1 for B2B segments ("Audience" in [measure method](references/measure-method.md)). Follow "Spend approval" in [costs](references/_shared/dataforseo/costs.md).

### Step 3. Measure the demand

Follow "Demand" in [measure method](references/measure-method.md):
- L10 for each country of `core.markets` in `preferences.md` (empty: each market of `business.md`);
- K1 for a city or a region;
- K2 for the share of each country, when the business sells in more than one country or wants new markets.

### Step 4. Measure the trend and the seasons

Follow "Trend" and "Seasons" in [measure method](references/measure-method.md): D5 (Google Trends) for 5 years, and the monthly searches of the demand step with "Season" in [methods](references/_shared/methods.md).

### Step 5. Find the regions

Follow "Regions" in [measure method](references/measure-method.md): D2 or the map of D5 inside the main country. Add K1 for the main cities of a local or multi-location business, or regional delivery.

### Step 6. Estimate the audience

This step is optional, and only for B2C segments. Follow "Audience" in [measure method](references/measure-method.md): check that A1 supports the country, then A1 with the user's agreement. D3 for the age interest of B2C segments.

### Step 7. Measure local density

Only for a `local` business, or a business with `locations` in `business.md`. If the site shows stores but `locations` is empty, ask the user one time if the store areas matter. Follow "Local density" in [measure method](references/measure-method.md): P2 for the count of businesses of the category in each service area, and P1 for the top places.

### Step 8. Show the conclusions

Follow "Conclusions first" in [Core methods](references/_shared/core/methods.md):

1. Show 5 to 8 short findings, each with its number, source and date. Examples: "Segment s2 has 60% of the search demand", "The category grows: +18% in 12 months (Google Trends)", "The season peaks in November and December".
2. Say what each finding means for marketing in one line.
   - If the demand share of a segment disagrees strongly with its `priority` in `core/icp.md`, say so. Example: priority 1 with less than 10% of the segment search demand. Search demand is not the number of buyers, so recommend a priority check with `miracle-core-icp`. Do not change the priority (Miracle Core rule).
3. Ask the user to confirm or correct the findings. Market data has no main items, so the files need no `confirmed_at`.

### Step 9. Write the files

1. Write `core/market.csv`: one row for each value (group, term, location, region, period, metric). The format is in "core/market.csv" of the workspace contract.
2. Write `core/market.md` with [the market template](templates/market.md).
3. Log each API call in `research-log.jsonl`. Save the responses in `cache/`.

### Step 10. Write the report

Write `reports/YYYY-MM-DD-core-market.html` and `.md` in the user's language and brand voice. Follow [report](references/report.md).

## Data recipes

| Need | Recipe |
|---|---|
| Search volume and monthly searches in a country | L10 in `labs.md` |
| Search volume in a city or a region | K1 in `labs.md` |
| Share of each country | K2 in `trends.md` |
| Trend over 5 years, regions with local names | D5 in `trends.md` |
| Regions, age interest | D2, D3 in `trends.md` |
| Reachable ad audience | A1 in `trends.md` |
| Business count and top places in an area | P1, P2 in `listings.md` |

## Output

| File | Content |
|---|---|
| `.marketing/core/market.csv` | One row for each measured value |
| `.marketing/core/market.md` | Summary: demand, trend, seasons, regions, audience, local density, limits |
| `.marketing/reports/YYYY-MM-DD-core-market.html` and `.md` | The report |

## Rules

- At the end of each run, if a main item in `core/` is still `draft`, show one line with the draft items. Ask no question (workspace contract, "Main items and confirmation", rule 4).
- Each value has its source, its date and its scope (country, region, city).
- Search volume is not the number of buyers. Interest indexes (D1 to D5) are relative, not counts. The audience of A1 is the reachable audience on Microsoft Advertising, not the size of the market. Say it in each report.
- Do not show a money value of the market. If the user wants one, use only "Estimated search value" in `methods.md`, with that name.
- Compare values only inside one source and one call (trend indexes) or one scope (volumes).
- A small market or a small city can have no data. Say so. Do not fill the gap with an estimate.

## Related skills

- `miracle-core-icp`: segments and their words; run it first.
- `miracle-core-positioning`: the category name.
- `seo-keywords` (Miracle SEO): the full keyword research; it can reuse the terms and the seasons.
- Paid search and paid social plugins: they use the regions, the seasons and the audience.
