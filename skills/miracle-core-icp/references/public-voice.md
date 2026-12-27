# Public voice

Public sources show what customers say when the business does not ask. Use them for all businesses. With weak user data, they are the main source.

## Reuse first

1. Read `core/voice.csv`. Rows from `miracle-core-competitors` (own and competitor reviews) that are less than 30 days old are valid. Do not get them again.
2. Read `seo/keywords.csv` when it exists: the words and the intent of the searches show the jobs and the buyer words.
3. Read the competitor profiles: target signals and review themes.

## Sources by business type

| Business | Sources | Calls for an estimate |
|---|---|---|
| Local or multi-location | Own Google reviews (R1, newest 40 and lowest-rated 10) if not in `voice.csv`; E2 questions of the own places (optional, low value); S1 + S5 for 3 to 5 service keywords with the town | 1 to 2 R1 tasks for each own place; 0 or 1 E2; 1 S1 batch |
| E-commerce | Own reviews (T2, E1 or the platform without a recipe); for a brand that sells through retailers, the product reviews on the retailer pages (see "Reviews" below); C1 forums for 2 or 3 product or problem words; S1 + S5 for 5 product keywords | 1 to 2 review tasks; 2 to 3 C1; 1 S1 batch |
| B2B and SaaS | Own and competitor reviews (T2, or the main software review platform of the market, for example G2, Capterra or OMR Reviews); C1 forums for 2 or 3 problem words ("<job> software", the main pain); S1 + S5 for 5 "best <category> for <buyer>" keywords | 1 to 2 review tasks; 2 to 3 C1; 1 S1 batch |
| App | Own reviews (E3, E4); C1 forums for the main job; S1 + S5 for 3 "best <category> app" keywords | 2 review tasks; 1 to 2 C1; 1 S1 batch |
| Publisher | Reader comments on the 2 most-commented pages (page fetch); C1 forums for the main topics; S1 + S5 for 5 topic questions: one or more for each topic group of `offers`, and one for the affiliate pages (reviews, "best … for" guides), if the site has them | 0 paid calls for comments; 2 to 3 C1; 1 S1 batch |

Use the market language for all words. For a market with more than one language (for example Switzerland), use the language of the site.

## C1: forums for a topic

Recipe C1 in [Content Analysis recipes](_shared/dataforseo/content.md):
- `keyword`: a problem or job phrase in the market language, without a brand. Example: "buchhaltung freelancer" in German, not the brand name. For a consumer product, start with a problem phrase, not the product name.
- Put a phrase of 2 or more words in escaped double quotes (exact phrase, C1 common rules). Without quotes, the words can match apart. Tested on 2026-12-18: "irish made gifts" without quotes gave 0 of 20 results about the topic; with quotes, 0 results.
- `page_type: ["message-boards"]`, `search_mode: one_per_domain`, `limit: 20`.
- Filters: `content_info.language` = the market language, and `content_info.group_date` within the last 3 years.
- Read the snippets. A forum thread can be up to 8,000 characters. Give 2 or 3 calls to one sub-agent.
- Some results are not forums (C1 rules). Skip them.
- Skip threads with placeholder text (for example "[Product Name]") and answers that read like one generated list. They are not customer voice. Tested on 2026-12-18: 2 of 20 results in English.
- Send the first phrase alone. If it gives fewer than 5 useful posts, do not send the other phrases without the user's agreement. Say so, and use the forum results of S1 instead (Reddit, Quora and the forums of the market). Tested on 2026-12-16: 3 C1 calls in Dutch gave 2 useful posts; 3 calls for UK B2B gave 2 useful posts of 47 results. Tested on 2026-12-18 in Polish: the product word "saszetki zapachowe" gave 0 results. The problem phrase "zapach w szafie" gave 2 results about other topics.

## S1 and S5: questions of searchers

Post 3 to 5 keywords in one S1 batch ([SERP recipes](_shared/dataforseo/serp.md)) with a `run_id` of the kind `voice`. Get each result with S5 in AI mode. A result with an AI Overview or a product block can be 25 to 61 KB: give the S5 calls to a sub-agent.

Keep:
- the `people_also_ask` item: each `items[].title` is one question. Tested on 2026-12-16 with `serp/google/organic/live/advanced`: the item had 4 `people_also_ask_element` items with the question in `title`.
- organic results from forums and communities (for example Reddit, Quora, Facebook groups and the forums of the market): `title`, `url`, `description`. They show the words of buyers. Remove user handles and the "Read more" end from the description.
- `ai_overview` text: do not code it. It is not a customer voice.

Code a question as a row of `voice.csv` with `source: serp_question` and `about: category`. Leave `source_url` and `rating` empty. Write the theme that it shows, often `objection`, `job` or `alternative`. Some questions come from people who do not buy, for example about pay, jobs, courses or free versions. Such a question is a `not_icp` signal. Write its `topic` as `not_icp: <group>`. Use it for `not_icp`, not for the segment themes. Questions are signals of strength 4 (Core methods): they show what people ask, not who buys.

## Reviews

Use the recipes and the rules of "Which recipe for which business" in [review recipes](_shared/dataforseo/reviews.md) and R1 in [local recipes](_shared/dataforseo/local.md). The own reviews are the most important public source for the ICP: they show who already buys.

A platform without a recipe can be the main review source of the market or the business type. Examples: OMR Reviews for German B2B software, G2 and Capterra for B2B software, and retailer product pages. Pick the platform by the market language and the count of reviews, not by the recipe. Code the review texts that its public page shows. Follow "Platforms without a recipe" in [review recipes](_shared/dataforseo/reviews.md): at most 20 texts for each platform and business, with `source: review_page`.

A brand that sells its own products through retailers has its product reviews on the retailer pages. First ask the user for an export from the seller panel ("Ask" in [user data](user-data.md)). Code it with `source: user_file` and `about: own`. Without an export, follow "Brands sold through retailers" in [review recipes](_shared/dataforseo/reviews.md).

Show the period of the review sample and its share of 1- and 2-star reviews next to the rating of the header. A sample of the newest reviews from a peak season can give too much weight to delivery complaints. Tested on 2026-12-16: 17 of 59 newest reviews had 1 or 2 stars, against a TrustScore of 4.3.

For each own review, look for segment signals:
- B2B: the role, the company type, the team size, the industry ("as a practice manager", "our 12-person agency").
- B2C: the life situation, the occasion, the person who uses the product ("for my daughter", "as a gift", "after my knee surgery").
- Local: where the customer comes from, and the service.

## Age interest (B2C)

For B2C segments, send recipe D3 in [trend recipes](_shared/dataforseo/trends.md) with up to 5 offer keywords of the segments, for `past_5_years` (more age groups have data). Read `demography_comparison.age`. Write the strongest 1 or 2 age groups as "search interest is highest in age 25 to 34" with the source. It is relative interest, not a share of buyers. Do not use the gender values (D3 rules). Skip D3 for B2B.
