<!-- Generated from shared/dataforseo/content.md of the Miracle project. Do not edit this copy. -->

# DataForSEO Content Analysis recipes

Read `basics.md` first. Tested on 2026-12-15. Parameters checked against the documentation on 2026-12-15.

Content Analysis searches a database of text blocks ("citations") from web pages: articles, forums, shops, organization pages and reviews. The Miracle Core skills use it for brand mentions and for the voice of customers in forums.

| ID | Recipe | Use it for |
|---|---|---|
| C1 | Citations of a word or phrase | Brand mention samples, forum voice, testimonials |
| C2 | Summary of citations | Totals, top domains, languages, page types |
| C3 | Sentiment groups | Which domains carry positive and negative mentions |
| C4 | Citations by month | Trend of mentions |

## Common rules

All Content Analysis endpoints are `live`, one task for each call (documentation, checked on 2026-12-15).

- `keyword` is required. The API changes it to lower case.
- Exact phrase: put the phrase in escaped double quotes: `"keyword": "\"switched from hubspot\""`. Tested on 2026-12-15: all returned snippets had the exact phrase.
- `page_type`: a list of `ecommerce`, `news`, `blogs`, `message-boards`, `organization`.
- There is no `location_code` or `language_code` parameter. Set the language with a filter: `["content_info.language", "=", "de"]` (tested on 2026-12-15).
- Filters: maximum 8 conditions, joined with `"and"` or `"or"`. Time values use the format `"2024-01-01 00:00:00 +00:00"` (tested on 2026-12-15).
- The documentation says that each request has one charge. Tested on 2026-12-15: C1 and C4 have a fixed part for each call and a small part for each returned row. C2 and C3 have a fixed charge only. A call with 0 results is charged. A validation error (status `40501`) is not charged. Read the prices in `user_data` (`price.content_analysis.<function>.live`), see `costs.md`.
- AI mode hides `cost`, `offset_token` and fields with the value `null` or `false`. It rounds numbers to 3 decimals. Send one call with `noAiMode: true` to log the real cost.

Facts about the data (tested on 2026-12-15):
- `country` is the country of the domain registration. It follows the domain ending (`toolify.ai` gives `AI`). It is not the country of the readers. Do not use it as a market signal.
- `content_info.language` is the language of the text block. Use it, not the top-level `language` (the main language of the domain).
- `content_info.date_published` is empty for many pages. `content_info.group_date` always has a value: the publication date, or the date of the first crawl.
- One domain can fill most of a result. In a Japanese test, 670 of 728 forum citations came from one domain. Always show the share of the top domain next to a total.

## C1. Citations of a word or phrase

`POST /v3/content_analysis/search/live`

Brand mentions:
```json
[{ "keyword": "\"example brand\"", "search_mode": "one_per_domain", "limit": 20 }]
```

Forum voice for a category (in the market language):
```json
[{ "keyword": "buchhaltungssoftware", "page_type": ["message-boards"], "search_mode": "one_per_domain", "limit": 20,
   "filters": [["content_info.language", "=", "de"], "and", ["content_info.group_date", ">", "2024-01-01 00:00:00 +00:00"]] }]
```

Reviews and testimonials: add the filter `["content_info.content_type", "=", "comment"]`.

Parameters (documentation, checked on 2026-12-15):
- `search_mode`: `as_is` (all citations, default) or `one_per_domain`. Use `one_per_domain`: `as_is` repeats the same text on many pages of one site (tested on 2026-12-15).
- `limit`: default 100, maximum 1,000. Always set it. A larger `limit` costs more.
- `offset`: up to 10,000 results. For more, use `offset_token` from the response (full mode only).
- `order_by`: maximum 3 rules, for example `["content_info.group_date,desc"]`. Without `order_by`, the results came sorted by `score` (tested on 2026-12-15). The documentation gives a different default.

Keep: `url`, `domain`, `content_info.content_type`, `content_info.main_title`, `content_info.snippet`, `content_info.language`, `content_info.group_date`, `content_info.connotation_types`, `content_info.rating`, `page_types`, `score`.

- `total_count` with `one_per_domain` is the number of domains, not of citations (tested on 2026-12-15).
- `content_type` is `page_content` or `comment`. Forum posts come as `page_content`. The snippet of a forum thread is often the full thread, up to approximately 8,000 characters (tested on 2026-12-15).
- `page_type: ["message-boards"]` also returns pages that are not forums, for example tool directories (tested on 2026-12-15). Check `page_types` and the domain.
- Forum results include old threads (2008 in a test). Add a date filter for the current voice. Filter on `group_date`: a filter on `date_published` removes all pages without a date.
- `group_date` can be the date of a new crawl of an old thread. Tested on 2026-12-18: 5 of 19 forum posts in Spanish were from 2008 to 2019. Check the date of each item again. Read the text for dates too: join dates, edit notes, old products or laws. Write `flag: old` when the text is older than 3 years.
- `comment` items on a vendor site are often marketing testimonials, not independent voice. Mark them.
- Snippets contain user names and handles. Do not copy them into `.marketing/` (workspace contract, rule 11).

Size: approximately 2.5 to 4 KB for each citation, up to 10 KB for a forum thread. Use `limit` 10 to 20 in the agent context, or give the call to a sub-agent.

## C2. Summary of citations

`POST /v3/content_analysis/summary/live`

```json
[{ "keyword": "\"example brand\"", "internal_list_limit": 5 }]
```

- `internal_list_limit` sets the length of the lists `top_domains`, `countries`, `languages`, `text_categories`, `page_categories`. Default 1, maximum 20.
- `page_type` and `initial_dataset_filters` (maximum 8) narrow the data. `initial_dataset_filters` takes the fields of C1, for example `[["main_domain", "<>", "example.com"]]` to remove the own site. Tested on 2026-12-18: the own domain left `top_domains`, and `total_count` fell from 1,472 to 1,393.
- No `search_mode`: the counts are citations.

Keep: `total_count`, `top_domains`, `connotation_types`, `page_types`, `languages`.

Rules for the counts (tested on 2026-12-15):
- `total_count` is the number of citations (text blocks), not of pages or domains.
- The sentiment and connotation counts overlap. A citation counts in each group with a probability of 0.4 or more (`positive_connotation_threshold` and `sentiments_connotation_threshold`, default 0.4). The groups do not add up to `total_count`.
- The model counts many neutral pages (lists of tools, price lines) as negative. In a test, 20,496 of 30,938 brand citations were "negative". Never report a share of negative mentions without reading samples from C1.
- A page type outside the top list comes back as `null`, not 0. To count one page type, send `page_type` with that one value.

Size: approximately 2 to 3 KB with `internal_list_limit: 5`.

## C3. Sentiment groups

`POST /v3/content_analysis/sentiment_analysis/live`

```json
[{ "keyword": "\"example brand\"", "internal_list_limit": 3 }]
```

The response has one summary object (as in C2) for each connotation (`positive`, `negative`, `neutral`) and for each emotion (`anger`, `happiness`, `love`, `sadness`, `share`, `fun`). Use it to find the domains that carry most negative or positive mentions. Then read samples of those domains with C1. The rules for the counts of C2 apply.

Size: approximately 9 KB with `internal_list_limit: 1`. The size grows with the limit.

## C4. Citations by month

`POST /v3/content_analysis/phrase_trends/live`

```json
[{ "keyword": "\"example brand\"", "search_mode": "one_per_domain", "date_from": "2025-12-01", "date_to": "2026-11-30", "date_group": "month", "internal_list_limit": 1 }]
```

- `date_from` is required. The data starts on 2022-10-31 (documentation, checked on 2026-12-15).
- `date_group`: `day`, `week` or `month` (default). Use `month`: each period is one row, and rows cost more.
- Each item has `date` (the first day of the period), `total_count` and `top_domains`.

Rules (tested on 2026-12-15):
- The sum of the months was larger than the `total_count` of C2. Do not add months to get a total. Do not compare a month with the C2 total.
- One domain can make a peak. Show the top domain of each period, or use `search_mode: one_per_domain` for a trend of different sources.

Size: approximately 1 KB for each period with `internal_list_limit: 1`.
