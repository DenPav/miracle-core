# Report

Write `reports/YYYY-MM-DD-core-icp.md` and `.html`, in the user's language and the brand voice of `context/brand-voice.md`.

## Content, in this order

1. **Summary.** 3 to 5 sentences. Name the segments in order of priority and the group with the most value (user data) or the most evidence. Name the main `not_icp` group.
2. **One section for each segment.** The card, then:
   - the evidence: user data numbers, review counts, forum posts, search questions, each with its source and date;
   - 2 quotes for the main pain and 1 for the main objection, from `core/voice.csv`, word for word, with the `quote_id` in the Markdown report;
   - "What this means for your marketing": 2 or 3 short actions. Examples: a page for a job, an ad message for an objection, a negative keyword for a `not_icp` word. Before you recommend a new page, check the site (menu, sitemap, one page fetch). If the page exists, recommend to improve it.
3. **Not your buyers.** The `not_icp` groups, why, and their words.
4. **Data used and limits.** The market that the run measured (country and language). User files (general names), public sources, what was not available. Say how much the result depends on assumptions.
5. **Not confirmed yet.** The draft items, and which skills use them.
6. **Next steps.** `miracle-core-jtbd` for the jobs and forces of each segment; Miracle plugins that use the ICP.

## Rules

- Each number has its source and date. Money values of segments come only from user data.
- Quotes: word for word from `core/voice.csv`, without names. Before you save the report, compare each quote with the `text` of its `quote_id` with a short script. Compare with spaces joined. A quote can be a word-for-word part of the text: put "…" where you cut words. Add a translation only when the quote language is not the report language.
- Do not show the age interest of D3 as a share of customers.
- No person names, no company names of the user's customers.
