# Profile method

How to collect and show the profile of one competitor. The rules in [Core methods](_shared/core/methods.md) apply.

## Calls for each competitor

Count these calls before the run (Step 2 of the skill):

| Data | Calls | Note |
|---|---|---|
| Pages | 0 paid calls | 4 to 8 page fetches |
| Search presence | 1 L2 | |
| Review profile | 0 or 1 search task (T1, T3 or M3) | not needed when the profile URL is on the site or known |
| Reviews | 1 review task, 40 reviews, plus the second sample (see "Reviews"); the same for a second review source | T2 and E1 charge for each 20 reviews; R1 for each 10; T4 for each 10; E3 for each 150; E4 for each 25 |
| Mentions | 1 C1 (`limit` 10), then 1 C2 when C1 is usable | see "Mentions" for the cases without calls |
| Own business | the same, also the own pages (Step 4) | use the cached L1 row for L2 when it exists |
| Publisher voice | 0 paid calls for comments (2 page fetches); 1 C1 for forums | replaces the review task for a competitor without a review profile; no second sample. A competitor with a review profile (for example a consumer association or a claims service) gets the review task and its second sample. C1: brand phrase in escaped quotes, `page_type: ["message-boards"]`, `search_mode: one_per_domain`, `limit: 20`, `content_info.group_date` within the last 3 years |

For a local business with Google reviews, add M3 when the `place_id` is not known.

## Reviews

The 40 newest reviews can give a wrong picture. Add one second sample (Miracle Core rule):
- **Google places (R1):** one task with `sort_by: lowest_rating` and `depth: 10`. In a test on 2026-12-15, the 40 newest reviews of 6 clinics had almost only 5 stars; the lowest-rated sample gave 3 complaint themes. Write the date of each review: old complaints are weaker evidence (`flag: old` for more than 3 years). Skip this task when the first task returned all reviews of the place (`reviews_count` is not more than the reviews read).
- **Other sources:** if the 40 newest reviews cover fewer than 60 days, send a second task with `depth: 100`. In a test on 2026-12-15, the 40 newest Trustpilot reviews of a software company covered 19 days. Most were invited thank-you reviews after support contacts. Mark them `flag: invited`.
- **Do not pay 2 times for the same reviews.** A deeper task returns the newest reviews again. The `depth: 100` task of T2 gave the same 40 newest first (tested on 2026-12-17). T2 and E4 have no `offset` field (documentation, checked on 2026-12-18). So send `depth: 100` as the first task, in place of 40, in 2 cases:
  - T1 `reviews_count` is 500 or more.
  - The competitor is a global brand from another home market (see "Review language" in [review recipes](_shared/dataforseo/reviews.md)).
- **T4 (Tripadvisor):** use the filter `ratings: ["poor", "terrible"]` with `depth: 10` for the second sample.
- **App stores (E3, E4):** read both stores when the app is on both. E3 returns 150 reviews; they are enough. For E4, send `depth: 50` (the API returns multiples of 25). For an app with 100,000 or more App Store ratings, send `depth: 100` at once: its first 50 items were the 50 newest (tested on 2026-12-17). Else send `depth: 100` when the 50 newest cover fewer than 60 days. If 100 reviews still cover fewer than 60 days, keep them, and write the period in "Sources and limits".
- **Chains:** read the place of each competitor in the user's service area: the place nearest to a location of the user. If it has no place in the service area, read its place with the most reviews. For the own business, first find all own places and their review counts. Use M3 with the brand name in each area, or one P1 with `title` = the brand name. Then read the 2 own places with the most reviews. Give the rating and the count of all places (Miracle Core rule).
- **Publisher:** read the reader comments of the 2 most-commented article or recipe pages (the home page, popular lists or L8 show them). On a WordPress site, read the public comment list `/wp-json/wp/v2/comments?per_page=100&_fields=post,date_gmt`. 5 pages of it (5 requests, one each second) show the posts with the most comments among the newest 500. Do not read or save author names. If the article pages show no comments, say so after 3 pages. Code at most 40 comments, newest first, with `source: site_comment`. Skip comments with only thanks. Write the `aggregateRating` of the page (value and count) in `notes`. Reader comments are not testimonials: do not use `flag: testimonial`.
- **No review source:** see "Platforms without a recipe" in the review recipes.

## Review sources

1. Select the review platform by the market language and the review count, not by Trustpilot first. Look at T1, the platforms that the site links, and the platforms of the market in "Platforms without a recipe" of the [review recipes](_shared/dataforseo/reviews.md).
2. A business or a competitor can have 2 review sources (Miracle Core rule). Use a second source when it has 20 or more reviews, or it is the main platform of the market or the business type. Example: Trustpilot and OMR Reviews for German B2B software.
3. Show both sources on the card and in the profile, each with its rating, count and date. Do not join the 2 ratings into one number.
4. A platform without a recipe: code at most 20 texts of its public page. Follow "Platforms without a recipe" in the review recipes.
5. A brand that sells its products through retailers: follow "Brands sold through retailers" in the review recipes.
6. A global competitor with few reviews in the market language: follow "Review language" in the review recipes.

## Pages

Read at most 8 pages of each competitor (Miracle Core rule). App Store and Google Play pages count in the 8. The sitemap files do not count. The contact page that gives the town for a review search does not count.

1. The home page. Find the links of the main menu and the footer.
2. The pricing page: a menu link with "pricing", "plans", "prices" or the same words in the market language. For a shop: one main category page.
3. 1 to 3 main offer pages: the products, services or categories that match the user's offers.
4. The about page.
5. Comparison pages: links or URLs with "vs", "alternative", "compare" or the same words in the market language. Also look for these words in the URLs of the sitemap and its sub-sitemaps: comparison posts are often in the blog. Find the sitemap in the `Sitemap:` line of `robots.txt`. Else try `/sitemap.xml`, `/sitemap_index.xml` and `/wp-sitemap.xml`. Do not write "no comparison pages" without this check. The sitemap files do not count in the 8 pages.
6. If the home page redirects to another domain, read the pages there. Send L2 for the final domain. If the old domain is in `business.md`, send L2 for it too, and show both. In Step 6, ask the user to confirm the new domain.

From the pages, read:
- **Offers**: the main products, services or plans, with their names.
- **Price model and range**: subscription, one-time, per project, per hour, quote only, free plan, free trial. The lowest and the highest public price, with currency and the billing period. If the page shows "contact us" only, write `quote only`. If prices show only after a login, write `quote only` and "prices after login" in `notes`.
  - Write if the price includes VAT, and if it is a retail or a wholesale price.
  - For an app or a subscription: write the price for one month, for one year and for life apart. Compare only the same period. The App Store list of in-app purchases often shows no period and several prices for one plan (offers). Write "period not shown", and do not compare these prices. Use a price with its period from the store text or the site.
  - Prices can change with the country of the visitor, and paid add-ons can look like included features. Read the schema.org `Offer` data and the add-on labels (for example "per month") before you write a price or an "included" point. Write the currency that the page data gives.
  - For a shop: write the pack size and the price for one unit (per kg, per litre, per piece) next to each price. When the category page shows "from" prices only, open one product page of the main offer and read the prices of all sizes.
- **Main claim**: the main promise on the home page: the first heading or sentence that promises something to the buyer. Skip headings that only name the shop or a list of categories. Skip banners about delivery, collection, opening hours or a sale. One short line, in the original language.
- **Proof**: numbers, customer logos, awards, certificates, guarantees that the page shows. Write each with its URL.
- **Target signals**: the words that name the buyer ("for small teams", "for clinics", "for families"), the industries or company sizes, the use cases.
- **Comparison targets**: the brands that its comparison pages name.
- **Links to channels**: marketplaces, app stores, social profiles, a newsletter form, a booking link.
- **Publisher**: how sponsored posts are labelled, the `rel` value of sponsored and affiliate links, and member-only or paywalled content. Google asks for `rel="sponsored"` on paid links.
- **Pages against the user**: a comparison or "alternative" page that names the user. Write the URL and the main argument.

A page that needs JavaScript can show little text to a normal fetch. Then use the text that you have, and say so. Each URL can return the same HTML shell. Then read the main JavaScript file of the page (1 fetch): it often holds the text of all pages. Say so in `notes`. For a shop, read 1 or 2 product pages of the main offer. They often have the price in the HTML or in the structured data. For an app, use the App Store page (description and in-app purchases list). Write the source next to each value. Do not use a browser login.

## Blocked sites

A site can block the fetch: HTTP 403 or 429, a bot check, or a password or "coming soon" page. Then stop the page reads for that site, also the sitemap check. Do not try to pass the check. Do not send a paid call in place of the pages. Write "pages blocked" and "comparison pages not checked: site blocked" in `notes` of the sub-agent output. Write the same in "Sources and limits" of the profile. Leave offers, prices and the main claim empty. In Step 6, ask the user to give or confirm these facts.
- For an app, read the offers, prices and main claim on its App Store and Google Play pages. They are not the blocked site. Write the store URL as the source.
- A password page of an online shop can mean that the shop is closed. Write it in `weak_points`, and ask the user.

## Mentions

1. Check the brand name first. Skip C1 and C2 in these cases, without a call (Miracle Core rule):
   - The brand name is one common word, also in another language, or the name of a plant, an animal or a product type. Examples: "Notion", "Monday", "Apple" for a fruit shop, "La Calathea". Tested on 2026-12-16: "episod" is a Malay word; 0 of 10 snippets were about the brand. A name of 2 or more words is skipped only when it is an article and a common word ("La Calathea"). Send C1 for other names of 2 or more words, and use the test of step 4. Tested on 2026-12-17: "Wosk i Knot" gave 9 of 10 snippets about the brand.
   - A `local` business shares its name with businesses in other towns (L3 or a web search shows them). Tested on 2026-12-15: a regional brand had 1,707 citations, but the top domain (38%) and 3 of 10 samples were about other businesses.
2. Make the phrase narrower in these cases. Then send C1 (step 3):
   - The brand name is also a first name, a surname, a place, a historical person or a well-known name. Use the brand and its category word, for example "floyd home". Tested on 2026-12-17: "floyd home" gave 10 of 10 snippets about the brand; "thuma" alone gave 4 of 10, and "plantin" 1 of 10.
   - The brand is an acronym of 2 to 4 letters, or a company in another country has the same name. Add the filter `["content_info.language", "=", "<market language>"]`. If the other company uses the same language, use the brand and its category word. Tested on 2026-12-17: "OCU" gave 2 of 10; "Consumoteca" gave 8 of 10 about a company in Brazil.
3. If step 1 does not skip the brand, send C1 first. Use the phrase in escaped double quotes, `search_mode: one_per_domain` and `limit: 10`. Add one filter `["main_domain", "<>", "<domain>"]` for each own domain of the brand (for example its `.com` and `.de`). The `<>` form works (tested on 2026-12-15 with 6 brands).
4. Read the snippets. A snippet about another business with the same name, or about another meaning of the word, is not about the brand. C1 is usable when 7 or more of the returned snippets are about the brand (Miracle Core rule). This is also true when C1 returns fewer than 10 snippets. Tested on 2026-12-17: a small brand had 9 snippets, all about it. Else skip C2, and write "mentions not usable". Tested on 2026-12-15: 0 of 10 snippets of "Happy Coffee" were about the brand.
5. Some snippets are about the brand, but they are not mentions of interest. Examples: app download copies, app and plugin directories, integration lists, and copies of the brand's own text on other sites (spun or scraped pages). Count them apart. Mentions of interest are press, blogs, forums, reviews and resellers. A reseller page that uses the brand's product text is a reseller: count it as a mention of interest. If fewer than half of the returned snippets are mentions of interest, skip C2 (Miracle Core rule). Write "few mentions of interest" with the samples. Keep each mention of interest as proof, with its URL and date.
6. Send C2 with the same phrase and `internal_list_limit: 5`. Put the own-domain conditions of C1 in `initial_dataset_filters`, for example `[["main_domain", "<>", "example.com"]]`. Tested on 2026-12-18: the own domain left the top domains, and the total fell from 1,472 to 1,393 citations. For a language filter of step 2 or a brand of common words, add `["content_info.language", "=", "<market language>"]` to the same list. Tested on 2026-12-16: a two-word brand had 756 citations in all languages and 76 with the French filter. More than half of the citations in `languages` can be in other languages together. Then send C2 again with the market-language filter. Use the total of that call, and say so.
7. Read `top_domains` of C2. Write "mentions not usable" in these cases (Miracle Core rule):
   - The top domain has more than half of the citations, and it is not in the C1 samples. Tested on 2026-12-17: one unrelated domain had 77.5% of 561 citations.
   - A top domain is a different business with the same name. Tested on 2026-12-17: the top domains of "plantnet" were a plant nursery in another country.
8. Else write the total and the share of the top domain (C2 rules).
9. For a shop or a distributor of the brand of another company, C1 and C2 measure that brand, not the shop. Write "brand mentions, not the shop" next to the total.
10. Never report a share of negative mentions without samples. The sentiment model counts many neutral pages as negative (`content.md`).

## Channels

Write a channel only from data (Miracle Core rule):

| Channel | Signal |
|---|---|
| `seo` | L2 `metrics.organic.count` of 100 or more ranked keywords |
| `ads` | L2 `metrics.paid.count` of 1 or more paid keywords (AI mode hides a 0: a missing `paid` block means 0). Tested on 2026-12-15: `metrics.paid` has `count` and `etv` |
| `local` | a Google Maps place with reviews (M3, R1) |
| `marketplaces` | links on the site to a marketplace store (for example Amazon, eBay, Etsy, Allegro, Mercado Libre) |
| `social` | links on the site to social profiles. Write which networks. This skill does not measure them |
| `email` | a newsletter or lead-magnet form on the site |
| `apps` | links to an app store |

For a competitor with `path`, L2 measures the full domain. Do not write `seo` or `ads` from it, and do not compare its numbers with the user. Write "not measurable for the section" in the card and the table.

Write the L2 values too: ranked keywords, estimated visits from search, paid keywords. Call them "estimated visits from search", not traffic.

## Sub-agent output

Each sub-agent returns this block for one competitor. Nothing else.

```
domain:
name:
summary: <one line: what they sell, to whom>
pages_read: <URL list>
offers: <list>
price_model:
price_range: <lowest-highest currency/period, or empty>
price_date:
price_source: <URL>
main_claim: <one line, original language>
main_claim_url:
proof: <list of "fact | URL">
target_signals: <list>
comparison_targets: <list of brands>
channels: <list>
labs: organic_count=, organic_etv=, paid_count=, is_new=, is_up=, is_lost=
review_source:
review_profile_url:
rating:
review_count:
reviews_fetched:
newest_review_timestamp: <UTC timestamp of the newest review read, one for each review source>
second_sample: <lowest_rating, depth_100, ratings_filter or none>
second_review_source: <source, profile URL, rating, review count, reviews coded, date; or none>
voice_rows: <path of the CSV file that the sub-agent wrote, with the columns of core/voice.csv>
ids_file: <path of the file with the IDs of all reviews read; a source without IDs gets date + rating + the first 40 characters of the text>
mentions: total=, top_domain=, top_domain_share=, samples_checked=, status=<usable, not usable, few mentions of interest, skipped>
pages_against_user: <list of "URL | main argument", or none>
weak_points: <list, each with evidence>
notes: <limits, for example "pricing page needs JavaScript">
calls: <list of endpoint, cost if seen>
```

Name cache files as in "Cache file names" of the workspace contract.

The sub-agent writes the voice rows to a work file in `.marketing/cache/core-voice/<run_id>-<slug>.csv`. It also writes the IDs of all reviews read (coded or not), one on each line, to `.marketing/cache/core-voice/<run_id>-<slug>-ids.txt`. The main agent checks them and adds them to `core/voice.csv` with new `quote_id` values.

## Card

Show one card for each competitor in Step 6. 5 to 8 lines:

```
<Name> (<domain>) — <one line: what they sell, to whom>
Price: <model, range, date> | Rating: <value> from <count> reviews on <source>
Main claim: "<claim>"
Customers like: <theme 1> (<n> reviews), <theme 2> (<n>)
Customers complain: <theme 1> (<n> reviews), <theme 2> (<n>)
Channels: <list> | Confidence: <high, medium, low> — <the weak point, if any>
Pages against you: <URL> — <main argument>      (only when such a page exists)
```

With 2 review sources, the Rating line shows both: "<value> from <count> reviews on <source 1>; <value> from <count> on <source 2>".

For a `publisher`, the Price line shows the income model (ads, affiliate, sponsored, subscription, books) and the price of a paid product, if any. The Rating line shows the reader votes of one page (`aggregateRating`), with the URL, and says that it is one page.

Write the card in the user's language. Keep the main claim in its original language.

## Strong and weak points

Compare the competitor with the user's own business, from data only:
- **Stronger**: a higher rating with many reviews; more ranked keywords; a lower entry price. Also a channel or an offer that the user does not have. Also a comparison or "alternative" page that names the user: give the URL and the main argument.
- **Weaker**: a complaint theme with 3 or more reviews that the user does not have. Also: no public price when the user has one; few reviews; no comparison pages.

Before a weak point "no <offer>" for a competitor, search its sitemap URLs. Look for the offer words, their plurals and other words for the same thing. One URL that returns 404 is not evidence.

Each point names its evidence ("rating 3.9 from 1,240 Trustpilot reviews against your 4.6 from 85").
