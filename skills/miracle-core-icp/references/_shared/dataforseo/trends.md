<!-- Generated from shared/dataforseo/trends.md of the Miracle project. Do not edit this copy. -->

# DataForSEO trend and audience recipes

Read `basics.md` first. Tested on 2026-12-15. Parameters checked against the documentation on 2026-12-15.

The Miracle Core skills use these recipes for the market. They give the trend of a category, regions, age groups, the reachable ad audience and the share of each country.

| ID | Recipe | Use it for |
|---|---|---|
| D1 | DataForSEO Trends graph | Weekly interest of up to 5 terms since 2023 |
| D2 | DataForSEO Trends regions | Interest by region inside a country |
| D3 | DataForSEO Trends age and gender | Relative interest by age group |
| D4 | DataForSEO Trends, all 3 in one call | D1, D2 and D3 together |
| D5 | Google Trends | 5-year trend, regions with local names, related queries |
| A1 | Reachable ad audience | Size of a B2B or B2C audience on Microsoft Advertising |
| K2 | Global search volume by country | Share of each country in the demand |

## Common rules

- All recipes here are `live`, one task for each call.
- All values of D1 to D5 are relative (0 to 100). They are not counts of people or searches. Reports call them "interest index" and name the source.
- AI mode hides `cost`, `check_url`, `location_code` and fields with the value `null` or `false`. Send one call with `noAiMode: true` to log the real cost.
- Charges (tested on 2026-12-15): each recipe has one charge for each call, also for more terms. D1 to D5 take up to 5 terms; K2 takes up to 1,000 terms. Send all terms in one call. A1 and K2 cost much more than D1 to D5.
- Price paths in `user_data` (see `costs.md`):
  - `price.keywords_data.dataforseo_trends.<function>.live.priority_normal`
  - `price.keywords_data.explore.live.priority_normal` (D5; the key has no `google_trends` level)
  - `price.keywords_data.bing.audience_estimation.live.priority_normal`
  - `price.keywords_data.clickstream_data.global_search_volume.live.priority_normal`
- A validation error (status `40501`) is not charged (tested on 2026-12-15).

Season: the season rule of the suite is "Season" in `methods.md`. It uses the monthly searches of keyword data (K1 or Labs), not the trend index. Use D1 or D5 only to show the shape of a season in a report, and name the source. In a test on 2026-12-15, D1 and D5 gave different peaks for the same term ("running shoes", United States: D1 in November, D5 in April).

## D1. DataForSEO Trends graph

`POST /v3/keywords_data/dataforseo_trends/explore/live`

```json
[{ "keywords": ["laufschuhe", "wanderschuhe", "sandalen"], "location_code": 2276, "time_range": "past_12_months" }]
```

- `keywords`: required, maximum 5. A 6th term gives error `40501` (tested on 2026-12-15).
- `location_code` or `location_name`: optional; without it, the data is global. The data is for the country of the location.
- `type`: `web` (default), `news`, `ecommerce`. There is no language field.
- `time_range`: `past_4_hours`, `past_day`, `past_7_days`, `past_30_days`, `past_90_days`, `past_12_months`, `past_5_years`. Or `date_from` and `date_to` (`yyyy-mm-dd`).

Keep: `items[0].data[].date_from`, `values`; `items[0].averages`.

Facts (tested on 2026-12-15):
- `past_12_months` and `past_5_years` give weekly points; `past_90_days` gives daily points.
- All terms of one call share one scale: the highest point of all terms is 100.
- The useful data starts in January 2023. In the United States and Germany, all weeks of 2021 and 2022 were 0 or 1. The documentation says that data starts in 2004. Do not use D1 for a trend over more than 3 years. Use D5.
- 2 equal calls one minute apart gave slightly different values. Compare values only inside one call.
- `null` values occur. Read `null` as "no data", not 0.
- The last point is a part of a period and can cover up to 17 days. Do not use it in a comparison.
- Small markets: in Estonia, most weeks were 0, with single peaks of 100. Many 0 weeks mean "not enough data" (Miracle Core rule: more than half of the weeks at 0).

Size: approximately 60 to 80 KB for 5 years and 3 terms. Use `past_12_months` in the agent context, or give the call to a sub-agent.

## D2. DataForSEO Trends regions

`POST /v3/keywords_data/dataforseo_trends/subregion_interests/live`. The request has the same fields as D1.

Keep: `interests[].keyword`, `interests[].values[].geo_name`, `value`; `interests_comparison.items` (2 or more terms).

Facts (tested on 2026-12-15):
- `value` in `interests`: for each term, the region with the most interest is 100.
- `interests_comparison.items[].values`: the share of each term inside one region. The values add up to approximately 100. The documentation describes them as a percentage of the highest value. The data shows a share of the total.
- `geo_id` was always `null`. Match regions by `geo_name`. The names are in English (`Bavaria`), not local.
- A row with the name of the country can be in the region list. Remove it before you rank the regions.
- A small region can be first because of noise (for example Wyoming in the United States). Say so in a report.

Size: approximately 55 KB for 3 terms in the United States.

## D3. DataForSEO Trends age and gender

`POST /v3/keywords_data/dataforseo_trends/demography/live`. The request has the same fields as D1.

Keep: `demography.age[].values[]` (`type`, `value`); `demography_comparison.age` (2 or more terms).

Facts (tested on 2026-12-15, and documentation):
- Age groups: `18-24`, `25-34`, `35-44`, `45-54`, `55-64`. There is no group for 65 and older, and none under 18.
- In `demography`, the strongest group of each term is 100. It is relative interest, not a share of people.
- In `demography_comparison`, the values of one group add up to approximately 100: the share of each term in that group.
- A group without enough data is often not in the response. It can also come back with the value 0 (tested on 2026-12-16 in the Netherlands and France). Read 0 as "no data". Germany, 12 months: 4 groups only. Estonia: 2 groups. `past_5_years` gave all 5 groups for Germany. Do not expect 5 groups.
- Gender: `female` was 100 for all 6 tested terms, also for "running shoes". The gender data is weak. Do not write a gender claim from D3 (Miracle Core rule).

## D4. DataForSEO Trends, all 3 in one call

`POST /v3/keywords_data/dataforseo_trends/merged_data/live`. The request has the same fields as D1.

The response has 3 items in this order: the D1 graph, the D2 regions, the D3 age and gender (tested on 2026-12-15). The cost is the same as D1, D2 and D3 together. Use D4 when you need all 3. Use D1 alone for the graph: it costs much less.

Size: approximately 76 KB (12 months) to 99 KB (5 years). The 5-year response went to a file.

## D5. Google Trends

`POST /v3/keywords_data/google_trends/explore/live`

```json
[{ "keywords": ["laufschuhe"], "location_code": 2276, "language_code": "de", "time_range": "past_5_years",
   "item_types": ["google_trends_graph", "google_trends_map", "google_trends_queries_list"] }]
```

Parameters (documentation, checked on 2026-12-15):
- `keywords`: maximum 5, each up to 100 characters. Some characters are not allowed: `< > | " - + = ~ ! : * ( ) [ ] { }`.
- `location_code` or `location_name`: optional. `language_code`: default `en`.
- `type`: `web` (default), `news`, `youtube`, `images`, `froogle` (Shopping).
- `time_range`: also `2004_present` for `web`.
- `item_types`: `google_trends_graph` (default), `google_trends_map`, `google_trends_topics_list`, `google_trends_queries_list`. The topics and queries lists need exactly 1 term. 2 terms gave error `40501` (tested on 2026-12-15).
- `category_code`: from `GET /v3/keywords_data/google_trends/categories`. Not tested.

Keep: graph `data[].date_from`, `values`, `missing_data`; map `data[].geo_id`, `geo_name`, `values`; queries `top[]` and `rising[]` (`query`, `value`); `check_url`.

Facts (tested on 2026-12-15):
- One charge for each call. More `item_types` do not cost more. Ask for all item types that you need in one call.
- `past_5_years` gives weekly values from the first week. D5 is the recipe for a trend over 5 years.
- The last point has `missing_data: true`. Do not use it.
- The map has `geo_id` (for example `DE-BE`) and local region names (`Bayern`).
- `rising` values are growth in percent (for example 18300).
- Related queries and topics can be unrelated to the term (US test: "best pizza recipe" for "running shoes"). Check each one before you use it.
- `check_url` opens the same view on Google Trends. Give it in the report as the source.
- All terms of one call share one scale. A small term next to a large term can have 0 in all weeks. Tested on 2026-12-18 in Poland: a term with 22,200 searches was in the call. Terms with 320 and 590 searches had 254 and 261 of 261 weeks at 0. Send a term in one call only with terms of similar volume, or alone.
- Small terms give empty weeks also alone. Tested on 2026-12-18: terms with 140 to 1,600 searches a month (Labs) had 55% to 100% empty weeks in Germany, Ireland and France. In Poland, 5 terms with 210 to 720 searches had 1 to 4 non-empty weeks of 261 in their own call (tested on 2026-12-18). Count the empty weeks (0 or `null`) of each term. In AI mode, a week without a `values` key is an empty week. `values` can be an object of term index to value (tested on 2026-12-18). A term with more than half empty weeks gives no trend (Miracle Core rule).
- The map uses the regions that Google Trends has for the country. Some are old: France gives the 22 regions of before 2016, for example `FR-L` Limousin (tested on 2026-12-18). In a small country, the map can be empty (Ireland, tested on 2026-12-18).

Size: approximately 138 KB for 3 terms, 5 years, with maps. Give the call to a sub-agent, or ask only for the item types that you need.

## A1. Reachable ad audience

`POST /v3/keywords_data/bing/audience_estimation/live`

B2B:
```json
[{ "location_code": 2840, "job_function": [806298607], "industry": [806298835] }]
```

B2C:
```json
[{ "location_name": "London,England,United Kingdom", "age": ["twenty_five_to_thirty_four", "thirty_five_to_forty_nine"], "gender": ["female"] }]
```

Parameters (documentation, checked on 2026-12-15):
- A location is required: `location_code`, `location_name` or `location_coordinate`. A city name gives city data (tested on 2026-12-15: London 599,600, United Kingdom 1,640,000).
- A1 does not work in all countries. Find the country in the free list `GET /v3/keywords_data/bing/locations` first. Send it with `noAiMode: true`. The list is approximately 4.8 MB (20,537 rows, tested on 2026-12-18): read it with `jq '[.tasks[0].result[] | select(.location_type == "Country")]'`. On 2026-12-18 it had 6 countries: Australia, Canada, France, Germany, the United Kingdom and the United States. Tested on 2026-12-17: the Netherlands gave error 40501 with `location_code`, `location_name` and `location_coordinate`; an error has no charge.
- `job_function` and `industry`: lists of IDs. Get the IDs from the free lists `GET /v3/keywords_data/bing/audience_estimation/job_functions` (26 items) and `GET /v3/keywords_data/bing/audience_estimation/industries` (147 items). The names are LinkedIn categories in English (tested on 2026-12-15). Send these lists with `noAiMode: true`: in AI mode they returned `items: []` (tested on 2026-12-17).
- `age`: `zero_to_twelve`, `thirteen_to_seventeen`, `eighteen_to_twenty_four`, `twenty_five_to_thirty_four`, `thirty_five_to_forty_nine`, `fifty_to_sixty_four`, `sixty_five_and_above`, `unknown`. `gender`: `male`, `female`, `unknown`.
- `bid` and `daily_budget` are optional. Do not send them.

Keep: `est_reach_audience_size`.

Facts (tested on 2026-12-15):
- `est_reach_audience_size` did not change with `bid` and `daily_budget`. It is the size of the audience that ads can reach. Use this field.
- `est_audience_size`, `est_impressions`, `est_clicks` and `est_spend` changed with `bid` and `daily_budget`. They are a forecast for one campaign, not the size of the audience. Do not report them as the market size.
- `suggested_bid`, `suggested_budget` and `est_cost_per_event` were always `null`.
- Money values are in USD for all markets (`currency: USDollar`).
- B2B values can be unusable. Tested on 2026-12-17 in the United Kingdom: values of 0, values with decimals (the documentation says integer) and an empty `currency`. Tested on 2026-12-18 in Germany (industry Retail): 929.95 with an empty `currency`. Write such a value as "not enough audience data", not as a size. The Miracle Core skills do not offer A1 for B2B segments (Miracle Core rule).
- The numbers are the audience of Microsoft Advertising (Bing, the Microsoft network and LinkedIn profile data for B2B). They are not population numbers. Reports call them "reachable audience on Microsoft Advertising".
- One call gives one audience. Count the calls (one for each segment and market) before a run: A1 costs much more than D1.

## K2. Global search volume by country

`POST /v3/keywords_data/clickstream_data/global_search_volume/live`

```json
[{ "keywords": ["running shoes", "laufschuhe", "chaussures de running"] }]
```

- `keywords`: required, up to 1,000, each 3 characters or more. There is no location or language field (documentation, checked on 2026-12-15).
- One charge for each call, for 1 or 5 terms (tested on 2026-12-15). Send all terms in one call.

Keep: `keyword`, `search_volume` (global, monthly average from clickstream data), `country_distribution[]` (`country_iso_code`, `search_volume`, `percentage`).

Facts (tested on 2026-12-15):
- AI mode did not cut the list: 30 terms in, 30 out, with full country lists.
- The result order is not the order of the request. Match by `keyword`.
- Countries come as ISO codes (`DE`), not as `location_code`. Map them with the free list `GET /v3/keywords_data/clickstream_data/locations_and_languages` (94 locations, field `country_iso_code`).
- Each term has one row with `country_iso_code: null`. Skip it.
- Small values repeat for different terms in one country. Country values below a few hundred are rough. Do not rank countries by them.
- One country can hold most of a term by noise. Tested on 2026-12-18: "email marketing software" had 89.7% of its volume in Vietnam. Compare the top country with the L10 volume of that country before you use it.
- Terms of one language measure mostly the countries of that language. For a business with sites in more languages, add the main term in each site language.
- The country list can have countries outside the 94 supported locations.
- K2 has no monthly history. For monthly data and seasons, use K1 or Labs.

Size: approximately 8 KB for each term (long country lists). 30 terms were approximately 235 KB and went to a file. Give large calls to a sub-agent.
