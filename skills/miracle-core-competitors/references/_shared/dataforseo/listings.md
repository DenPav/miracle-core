<!-- Generated from shared/dataforseo/listings.md of the Miracle project. Do not edit this copy. -->

# DataForSEO business listings recipes

Read `basics.md` first. Tested on 2026-12-15. Parameters checked against the documentation on 2026-12-15.

Business Listings is a database of Google Maps businesses. The Miracle Core skills use it for the density of local competitors in an area. For the live Google Maps results of one search, use M3 in `local.md`.

| ID | Recipe | Use it for |
|---|---|---|
| P1 | Businesses of a category in an area | Top local competitors, unclaimed share |
| P2 | Business count by category in an area | Local market density |

## Common rules

- The area is set only with `location_coordinate`: `"latitude,longitude,radius"`, with the radius in km. The minimum radius is 1 (documentation, checked on 2026-12-15). Use a whole number: a radius of 1.5 gave error `40501` (tested on 2026-12-18). A smaller radius gives error `40501` and no charge (tested on 2026-12-15). There is no `location_name` or `location_code`.
- Take the coordinates of the user's location from `locations` in `business.md` (full precision). Use a radius that matches the service area (Miracle Core rule). Examples: 2 km in a city centre; 10 to 30 km for a rural service area.
- `categories` take English category IDs in snake case, for example `dentist`, `pizza_restaurant`. A word of another language returns 0 results without an error, and the call is charged (tested on 2026-12-15 with `zahnarzt`). Find the ID first:
  1. Read the free list `GET /v3/business_data/business_listings/categories` (approximately 545 KB: read it with `jq` or give it to a sub-agent). The ID is in the field `category_name`.
  2. Search it for the English Maps category of the user's place. G1 with `language_code: en` gives the English `category` (for example "Indoor cycling" is `indoor_cycling`). G1 returned `category_ids: null` (tested on 2026-12-16).
  3. The Maps category name is not always the ID: "Physical therapy clinic" is `physiotherapy_center` (tested on 2026-12-15). P1 items of a known competitor have `category_ids`.
- The documentation says that each request has one charge. Tested on 2026-12-15: each call has a fixed part and a part for each returned item (P1) or group (P2). A call with 0 results is charged. Read the prices in `user_data` (`price.business_data.business_listings.<function>.live`), see `costs.md`.
- AI mode removes keys with the value `null` or `false`. An unclaimed business then has no `is_claimed` key at all (tested on 2026-12-15). For claimed and unclaimed counts, use the `is_claimed` request parameter and read `total_count`, or send the call with `noAiMode: true`.

## P1. Businesses of a category in an area

`POST /v3/business_data/business_listings/search/live`

```json
[{ "categories": ["dentist"], "location_coordinate": "52.520008,13.404954,2", "limit": 10, "order_by": ["rating.votes_count,desc"] }]
```

Parameters (documentation, checked on 2026-12-15):
- `categories`: up to 10. `title` and `description`: text, up to 200 characters each. `is_claimed`: `true` or `false`.
- `filters`: maximum 8, for example `[["rating.value", "<", 4], "and", ["rating.votes_count", ">", 50]]`. `order_by`: maximum 3 rules.
- `limit`: default 100, maximum 1,000. Always set it: each item costs more.

Keep: `title`, `category`, `category_ids`, `domain`, `rating.value`, `rating.votes_count`, `rating_distribution`, `is_claimed`, `place_id`, `place_topics`, `address_info.city`.
- `place_topics` can hold staff names, for example "dr" and a name. Replace each such key with `[name]` before you save the cache (workspace contract, rule 11). Tested on 2026-12-18 with P1: 9 such keys for dentists in 2 of 4 London areas.

Facts (tested on 2026-12-15):
- `total_count` is the number of businesses that match the categories, the area and the filters. Example: 187 dentists in a 2 km radius in central Berlin; 66 of them unclaimed.
- The `categories` filter matches the main category and the additional categories. For a count by main category, read `category_ids[0]`.
- `category`, `additional_categories` and `place_topics` come in English. `title`, `description` and `services` stay in the local language.
- The titles of unclaimed listings are often names of persons (for example a doctor's name). Do not write person names into `.marketing/`. Use counts or business brands.
- `url` can have tracking parameters. Compare domains with `domain`.

Size: approximately 4 to 6 KB for each business. 10 businesses in AI mode were approximately 88 KB, too large for the tool output (tested on 2026-12-15). Use `limit` 5 in the agent context, or give the call to a sub-agent.

## P2. Business count by category in an area

`POST /v3/business_data/business_listings/categories_aggregation/live`

```json
[{ "categories": ["dentist"], "location_coordinate": "52.520008,13.404954,2", "limit": 5, "internal_list_limit": 3 }]
```

Keep, for the item whose `categories` is your category ID: `aggregation.count`, `aggregation.websites_count`, `aggregation.top_place_topics`.

Facts (tested on 2026-12-15):
- The top-level `total_count` is the number of category groups, not of businesses.
- `aggregation.count` is the number of businesses in the group. It was the same as the P1 `total_count` for the same area and category (187). Use it as the density number.
- `websites_count` is the number of businesses with a website (113 of 187 in the test).
- With `categories`, the result also lists related groups (for example `cosmetic_dentist`), because businesses have more than one category. Use only the group whose `categories` equals your ID.
- Without `categories`, the result lists all groups in the area by count. Use it to find the main business categories of an area.
- `top_countries` misses many businesses. Do not use it as a total.

Size: approximately 1 KB for each group with `internal_list_limit: 5`.
