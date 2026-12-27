# Report

Write `reports/YYYY-MM-DD-core-competitors.md` and `.html`. Use the brand voice of `context/brand-voice.md` and the user's language. Use the report style of `preferences.md` (`reports.style`) if it exists.

## Content, in this order

1. **5 findings.** The most important things that the user can act on. Each finding has one sentence of evidence and one sentence "what you can do". Good findings name a fact and a choice:
   - an offer or a channel that 2 or more competitors have and the user does not have;
   - a complaint theme of competitors that is an opportunity for the user;
   - the price position of the user (lower, same, higher) and what the competitors include in that price. Compare only the same pack size or the price of one unit;
   - a competitor that grows fast in search (L2 `is_new` and `is_up` against `is_lost`) or uses paid search;
   - a strong claim with proof that the user cannot answer yet.
2. **Comparison table.** One column for the user and one for each competitor. Rows: offer, price model, entry price (with date), main claim, rating and review count (source). Also ranked keywords, paid search, local and the top complaint.
3. **One section for each competitor.** The card, the strong and weak points against the user, and the sources.
4. **What customers say.** The top praise and complaint themes across all competitors, with counts. Quotes: maximum 2 for each theme, short, without names, in the original language. Add a translation only when the quote language is not the report language.
5. **Confidence and limits.** The market (country and language) that the run measured. Which values are assumptions or have weak sources. Which pages could not be read. Which competitors have few reviews.
6. **Not confirmed yet.** The cards that the user did not confirm, and what they change in other skills.
7. **Next steps.** `miracle-core-icp`; `seo-competitors` if Miracle SEO is installed; the monthly check.

## Rules

- Each number has its source and date.
- A finding that says the user lacks something (a page, an offer, a channel) needs the check of the own site first (sitemap, menu, pages).
- A finding that says only the user has something needs the check of the offers of each competitor first. Name the competitors that also have it.
- Compare prices only at the same pack size or unit and the same subscription period. Also compare only the same price level: retail or wholesale, with or without VAT.
- Copy quotes from `core/voice.csv` word for word, with the `quote_id` in the Markdown report.
- Call Labs values "estimated visits from search".
- Do not show a share of negative mentions without samples.
- Do not copy competitor text. One short quote of a main claim is allowed, with its URL.
- No person names.
