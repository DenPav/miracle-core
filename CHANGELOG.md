# Changelog

## 0.2.0 (2026-12-31)

- Add `miracle-core-style`, an optional brand style guide. It reads the real colors, fonts, logo and buttons from the site or from brand files. Without a clear style, it offers 2 or 3 directions.
- The skill makes 14 landing page blocks in the brand style as plain HTML and CSS. A preview page shows all of them, and a start page helps users who build alone. A script checks the contrast of the colors.
- A list shows which block of your own CMS does the same job.
- Workspace contract 1.24.0: `core/style.md`, the folder `core/style/` and `core.style_guide` in `preferences.md`.
- One source for each use: new pages and images use the brand style first. Reports use `reports.style` first.
- Shared text from Miracle SEO: new Google sources, a factor for AI Overviews in the search value, and rules for Google updates.

## 0.1.2 (2026-12-30)

- Workspace contract 1.21.0, the same as in Miracle SEO 0.3.1 and Miracle GEO 0.1.0. The `core/` files do not change.
- `gaps.csv` and `content-plan.csv` have the market of each row. These are files of Miracle SEO. The 5 core skills do not write them.
- "Estimated search value" has clear rules for 2 or more markets and for files from older versions. `miracle-core-market` uses this section only when you ask for a money value.

## 0.1.1 (2026-12-27)

- Workspace contract 1.20.0. The `core/` files do not change.
- New click rates in "Estimated search value". It has 3 values now: the value now, the value at the target position, and what the work can add. `miracle-core-market` uses this section only when you ask for a money value.
- The B2B and SaaS profile uses the correct path of the customer profile, `core/icp.md`.

## 0.1.0 (2026-12-27)

### Skills

- Add `miracle-core-competitors`: business profiles of competitors from their public pages, reviews, mentions and search data. An optional monthly check shows the changes.
- Add `miracle-core-icp`: buyer segments with pains, triggers, objections and customer words, and the groups that are not buyers. It reads CRM exports, customer lists and survey answers with a local script that never prints personal data.
- Add `miracle-core-jtbd`: the jobs that customers hire the business for, with the switching forces, alternatives, criteria and outcomes. The agent writes a draft from the data first, then asks a short questionnaire that skips what the data answers.
- Add `miracle-core-positioning`: the category, the main message, 3 pillars, value propositions and claims with proof from the site. Also the differences from each competitor and answers to objections, in 2 or 3 options.
- Add `miracle-core-market`: search demand for each segment, countries and regions, trend, seasons, optional audience size and local competitor density.

### Shared parts

- Workspace contract 1.19.0: the `core/` folder and its files, and the statuses `draft`, `confirmed` and `outdated`. Also the reminder for draft main items, and the rule against personal data in `.marketing/`.
- One way for all Miracle plugins to read the Core files: statuses, claim strength, one reminder in each run and a 7-day snooze. A customer quote never becomes a testimonial.
- A shared profile setup and brand-voice method, so each Core skill can start in an empty project.
- DataForSEO recipes for reviews: Trustpilot, Tripadvisor, Google and app stores. Also for Google questions and answers, Content Analysis and Business Listings. Also for DataForSEO Trends, Google Trends, audience estimation and global search volume. Each recipe was tested with live calls.
- Install manifests for Claude Code, Codex, Cursor and Gemini CLI.

### Fixes from the live tests

- Competitors: a second review sample of the lowest-rated reviews, and word-for-word quotes with a quote ID. Also an own-page check before each "you do not have" finding, and prices for the same pack size.
- ICP: groups that are not buyers are written as short phrases, so they do not match the own offers.
- Market: the audience step is optional and checks the country first. A trend needs a 52-week and a 13-week check, so a short peak is not "growing". Season months use 1.3 times the median, with a minimum of 100 searches.
- Local market: own places are left out of the competitor density, and strong places need a filtered search.
- Reminders: one reminder at the start of each run and one line at the end. "Later" works in the market language and in the conclusions step.
- Review texts from public pages of platforms without a recipe, for example OMR Reviews, G2, Capterra and retailer product pages. Up to 2 review sources for each business.
- Global competitors: reviews in English or the home-market language when the market language has too few.
- Claims are "contradicted" only after the agent reads the quotes. Two platforms are weighed by count and date.
- One confidence rule for all skills.
- Mentions: rules for brand names that are also names, places or acronyms, and the own domain is left out of the totals.
- Staff and reviewer names become `[name]`. The text of owner answers is not kept.
- Many markets: the user selects 1 to 3 countries for the Core runs. Each report names the countries that it measured.
- Search history: months with 0 searches between months with searches count as missing data. Google Trends terms with more than half empty weeks give no trend.
- The audience step is not offered for B2B segments.
- Public review pages can show only their best reviews. The skills compare the ratings first, and do not build complaint themes from such a selection.
- Terms without Google Ads data can still have searches. The market skill then uses Google Trends.
- Local rivals: a search in each area with locations, ordered by review count. A place in 2 areas counts one time.
- Customer files with months as a customer: the script does not read months as money.
