# Measure method

How to measure the market. The recipes are in [Labs recipes](_shared/dataforseo/labs.md), [trend recipes](_shared/dataforseo/trends.md) and [business listings recipes](_shared/dataforseo/listings.md).

## Terms

1. **Category terms:** 3 to 5 names of the category that buyers use (from `core/positioning.md`, `voice.csv` and the competitor sites). Example: "hr software", "hr system", "hr software for small business".
2. **Segment terms:** 3 to 10 terms for each segment of `core/icp.md`, from its `words`, its offers and the situations of its jobs. Example for "care homes": "care home rota software", "staff training records care home".
3. **Offer terms:** 1 to 3 terms for each offer of `business.md` that no segment covers, or that 2 or more segments share (for example gifts). Keep them in an offer group (`group: offer:<name>`). Do not count them in the segment shares.
3a. **Occasion terms** (B2C, gifts, seasonal offers): add the occasions of the market calendar that fit the offers, in the market language. Examples: Mother's Day, Valentine's Day, New Year, back to school, and the national holidays of the market.
3b. **Context terms** (optional): the name of a place or an event that brings buyers, for example a garden near a shop or a trade fair. Put them in `group: context:<name>`. Do not count them in the shares (Miracle Core rule).
4. Use the market language. For a market with 2 languages, make the terms in both.
5. Do not use brand names of competitors or of the business.
6. A term belongs to one group only. If a term fits 2 segments, put it in the segment with the most specific words.
6a. A word with other meanings needs a check of its results before you use it as the main category term. Example: "spinning" for studios and home bikes. Name the share of such a word in the total.
7. For a local business, add the city to the terms of K1 only. L10 is national.

Show the groups to the user as a short list, for example "Category: 4 terms. s1 care homes: 6 terms. s2 schools: 5 terms." Give the full list on request.

## Demand

1. **Country:** send L10 with all terms for each country of `core.markets` (empty: each market of `business.md`) (up to 100 terms in one call; L10 rules). Keep `search_volume` and the monthly searches.
2. **City or region:** for a `local` business, or when the user sells only in some regions, send K1 for each service area. Take the exact location name from the Google Ads locations list (K1 rules). Some countries have more levels, for example "Paris,Paris,Ile-de-France,France" or a département. For market size, keep the city values also for a niche category: the town-too-small rule of K1 is for keyword research. If the head terms have 10 or less, write "small numbers" and add the next larger area. This is one more K1 call: count it in the estimate, and ask the user before you send it. Send the terms with and without the city. Follow the K1 rules for the location name and for a town that is too small.
3. **Countries:** send K2 with the category and segment terms in one call. Do it when the business sells in more than one country, or the user asks where to grow. Map `country_iso_code` to `location_code` with the free locations list (K2 rules). Show the top 5 countries with their share.
   - Terms of one language measure mostly the countries of that language. For a site in more languages, add the main category term in each site language. Tested on 2026-12-18: 8 English terms of an app with 11 site languages hid all other markets.
   - One country can hold most of a term by noise (K2 rules). Compare the top country with the L10 volume of that country before you use it.
4. **Sum by group:** add the volumes of the terms of each group. Count a term only one time. Terms with the same `search_volume`, `cpc` and monthly values are one Google Ads group (K1 rules). Count them one time. Example: "hr software" and "hr management software" with 2,400 each.
5. **Share:** the share of each segment in the sum of all segment groups. Show it as "search demand share", not as a market share.
6. Terms without data: write an empty value. A term can have monthly values before a block of 0 months, and no `search_volume`. Then Google Ads gives no data for it, but buyers can still search. Write "no Google Ads data since <month>". Use D5 for the trend of such a term. Do not count it in "terms without data" (Miracle Core rule). Tested on 2026-12-18 in Poland: 3 terms had 260 to 1,000 searches a month until mid-2022, then nothing in L10 and K1. Google Trends had values in 174 of 261 weeks for one of them. If more than half of the terms of a group have no data, say "not enough search data for this segment". Keep the segment out of the share total, and say what it means: buyers of this segment do not search with these words. Recommend other sources for it (user data, the audience step, events, partners).
7. L10 and K1 data end with the last full month before today. Write the period.
8. K2 is global clickstream data. Use it only for the shares of countries. For the size in a country, use L10 or K1. Do not mix the 2 sizes in one table.

## Trend

1. Send D5 (Google Trends) with up to 5 category and segment terms, `time_range: past_5_years`, `item_types: ["google_trends_graph", "google_trends_map"]`, for the main market. One call gives the trend and the regions. Split the terms into more calls when the rules below say so.
   - Use terms with 100 or more searches a month (L10). Smaller terms give empty weeks. This limit alone is not enough. Tested on 2026-12-18: terms with 140 to 1,600 searches had 55% to 100% empty weeks in Germany, Ireland and France.
   - Put terms in one call only when their L10 volumes are within 10 times of each other (Miracle Core rule). All terms of one call share one scale. Tested on 2026-12-18 in Poland: a term with 22,200 searches was in the call. Terms with 320 and 590 searches had 254 and 261 of 261 weeks at 0.
   - Put a strongly seasonal term (for example Christmas cards) in its own call. In a shared call, it flattens the other lines to 0 to 6.
   - After the call, count the empty weeks (0 or `null`) of each term. A term with more than half empty weeks gives no trend. If it is a main term and it shared the call with a larger term, send it alone one time. Else use the Labs check of step 4 as the trend, and say that Google Trends had no data for it.
2. Drop the last point (`missing_data: true`).
3. Trend rule (Miracle Core rule), for each main term, not for the sum of terms:
   - Compare the average of the last 52 weeks with the average of the 52 weeks before.
   - Check it with the last 13 weeks against the same 13 weeks one year before.
   - `growing`: +15% or more in both checks.
   - `falling`: -15% or less in both checks.
   - `stable`: between -15% and +15% in both checks.
   - `not clear`: the 2 checks disagree (for example a short peak in the year).
   - `not enough data`: more than half of the weeks are 0 or `null`.
   - A jump of all terms at the same time can be a data error, for one week or for a block of weeks. Ask the user if an event of the market explains it. If no event explains it, leave those weeks out, and also the same weeks of the year before. Say so in the report. Tested on 2026-12-18: 5 US terms rose 3 to 10 times for 15 weeks (2026-03-22 to 2026-07-05). With the block, the change was +168%; without it, +20%.
4. When 24 months exist, check the trend with the monthly searches of L10 or K1. Compare the sum of the last 12 months with the 12 months before.
   - A month with 0 is "no data" when the term has searches in other months ("Season" in [methods](_shared/methods.md)). Leave a month out in both years when one of the 2 years has no data for it. If fewer than 6 months remain, do not use the Labs check. Write "Labs history has gaps" (Miracle Core rule).
   - Labs history can also have a block of high months that D5 does not show, for example 3 times the months before and after. Show it as a possible data error, and do not use those months (Miracle Core rule).
   - If the 2 sources disagree, show both, and say which source covers what.
5. Do not use D1 for a 5-year trend: its data starts in 2023 (trend recipes).

## Seasons

1. Use the monthly searches of the demand step and the rules of "Season" in [methods](_shared/methods.md): peak months, no season, falling trend.
2. Find the season of each segment: the months that are peak months for terms with 20% or more of the segment's volume.
3. Use only terms with 100 or more searches a month for a season (Miracle Core rule). Smaller terms give noise peaks.
4. Also name the **high months** for timing: months with 1.3 times the median or more (Miracle Core rule). They show the ramp before a peak, for example November before a December peak. They also show smaller high seasons, for example wedding cards in January and February. They are not peak months for `methods.md`.
5. Searches often come before orders. If the user's order months differ from the search months, show both.
6. If a season is in the current month, say that page work is late for it ("Season" in `methods.md`).
7. For a local business, use the K1 months of the service area: the local season can differ from the national one.
8. Show the shape of the season with D5 only as a picture, and name the source.

## Regions

1. Read the map of D5 (local region names, `geo_id`) for the main country. Or send D2 when you need the share of each term in a region. For some countries the regions are very large: the United Kingdom gives only its 4 nations. Then use K1 for the main cities, or skip regions for a national business. For France, the map gives the 22 regions of before 2016 (tested on 2026-12-18). Say so. In a small country, the map can be empty: then skip regions, or use K1 for the main cities.
2. Remove a row with the name of the country. A small region can be first by noise: say so (trend recipes).
3. For a multi-location business or regional delivery, send K1 for each main city or region. Compare the volume with the population only if the user gives it; do not estimate a population.
4. Show the top 5 regions, and the regions where the business has locations or customers (user data), next to each other.

## Audience

The audience step is optional. Offer it; do not run it by default.

1. **Check the country first.** A1 works only for some countries. Check the country in the free list `GET /v3/keywords_data/bing/locations` with `noAiMode: true`. The list is approximately 4.8 MB (20,537 rows, tested on 2026-12-18). Do not read it into your context. Read the countries with `jq '[.tasks[0].result[] | select(.location_type == "Country") | [.location_code, .location_name]]'`. On 2026-12-18 it had 6 countries: Australia, Canada, France, Germany, the United Kingdom and the United States. If the country is not supported, skip A1 and say so.
2. **B2C:** with the user's agreement, send A1 with the age groups and, if user data defines the segment by gender, the gender. Use D3 for the age interest of the segment terms (relative). Do not use the gender values of D3.
3. **B2B:** do not offer A1 for B2B segments (Miracle Core rule). The B2B values were not usable in each test: 0, values with decimals, or an empty `currency`. Tested on 2026-12-17 in the United Kingdom and on 2026-12-18 in Germany (industry Retail: 929.95, `currency` empty). Say in the report that the B2B audience was not measured. Offer A1 for B2B again only when a new test gives whole numbers with a currency.
4. Keep `est_reach_audience_size` only (A1 rules). City values of A1 cannot be compared with the values of its suburbs.
5. A1 costs much more than the other calls. Ask before more than 3 calls (Miracle Core rule).
6. Write "reachable audience on Microsoft Advertising" next to each value.

## Local density

0. Each location needs coordinates. If `locations` in `business.md` has none, send P1 with `title` = the brand name and a large radius around the city. It returns the places with `latitude`, `longitude` and `place_id`. Ask the user to confirm them, and write them to `business.md`.
1. For each service area, send P2 with the English category ID of the business (listings rules) and a radius that matches the service area. Use a whole number for the radius. Use `limit: 10` or more, and use the group whose `categories` equals your ID.
   - The trade can use 2 or more category IDs. Look at the `category_ids` of the own places and the competitors. If they use 2 or more IDs for the same trade, also send P1 with all these IDs and `limit: 1`. Use its `total_count` as the density number: P1 counts each business one time. Tested on 2026-12-18: 117 places with `dentist`, 266 with `dentist` and `dental_clinic`, in 1 km of central London.
2. Write `aggregation.count` (businesses) and `websites_count`.
3. Send P1 with `order_by: ["rating.votes_count,desc"]` and `limit: 5` for the top places.
4. Count the strong places with one P1 call with the same category IDs and the filters `[["rating.value", ">=", 4.5], "and", ["rating.votes_count", ">=", 100]]` and `limit: 1`. Read `total_count`.
5. Do not count the user's own places as competitors. Some listings have no category IDs: the category filter misses them. Check the own places with a P1 call with `title`.
6. Compare the areas: businesses per area, and the share of strong places. Do not write a "saturation" judgement without the population.

## Calls for an estimate

| Step | Calls |
|---|---|
| Demand | 1 L10 for each country of `core.markets`; 1 K1 for each service area (local), plus 1 K1 for the next larger area when the head terms have small numbers (ask); 0 or 1 K2 |
| Trend and regions | 1 D5 for each group of terms with similar volumes; 0 to 2 D5 for main terms alone; 0 or 1 D2 |
| Audience (optional, B2C only) | 0 to 3 A1, only in a supported country; 0 or 1 D3 |
| Local density | 1 P2 and 2 P1 for each service area; 1 more P1 when the trade uses 2 or more category IDs; 1 P1 to find missing coordinates |
