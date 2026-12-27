# Options method

How to choose the category and write the positioning options, the value propositions, the objections and the words.

## Category

The category is the name that buyers give to the type of solution, for example "HR software for small businesses", "indoor cycling studio", "personalised cards". It decides which alternatives buyers compare.

1. List the category names that buyers use: in `voice.csv` quotes, in search questions, in `seo/keywords.csv` (if it exists), and on the competitor sites.
2. If 2 or 3 names are possible, send recipe L10 in [Labs recipes](_shared/dataforseo/labs.md) with these names (one call, in the market language and location). Compare `search_volume`. Read the price of `keyword_overview` first (`costs.md`).
   - Compare names with the same scope: all with the city, or all without it.
   - A word with other meanings (for example "spinning") can have a high volume for other topics. Check the top results of the word before you use its volume.
3. Select the category in this order (Miracle Core rule):
   - the name that buyers use most in their own words;
   - then the name with more search demand;
   - then the name that puts the user in the strongest position against the alternatives.
4. A new category name that no buyer uses needs much marketing to explain it. Say so if an option uses one.
5. The own brand name can share a word with the brand of a main competitor. Then add both brand names to the L10 call of step 2, or send one L10 call. If the competitor brand has 10 times the volume or more, write a name risk in the options and the report (Miracle Core rule).

## Options

Write 2 or 3 options. Each option leads with a different strength. Typical options:

| Option type | Leads with | Good when |
|---|---|---|
| Outcome | the main desired outcome of the main job | the outcome is proven and competitors do not promise it |
| Difference | a differentiator against the main competitor or alternative | the difference is `better` with evidence on a hiring criterion |
| Segment | the main segment ("made for <segment>") | one segment has most of the value, and competitors serve all |
| Fear | the answer to the main anxiety or the main reason to leave | one fear stops many buyers, and the user can prove the answer |

For each option, write:
- `main_message`: one sentence, in the customers' words, maximum 12 words (Miracle Core rule).
- 3 pillars: short statements that support the main message. Each pillar links to 1 or more `job_ids` and has 1 or 2 proof points (`claim_id` with status `proven` or `weak`).
- The segments that it fits best, and the segments that it fits less.
- The strongest proof, and the main risk (a weak proof, a competitor with the same message, a `weaker` cell of the difference table).

Recommend one option. Say why in 2 sentences, with the evidence.

When the user edits the main message, check each offer or group that the new text names. Each needs a segment in `icp.md` or a job in `jtbd.md`. If one has none, tell the user.

## Value proposition

For each priority segment (priority 1 to 3) and the selected option, write one value proposition in this form, in the user's language:

"For <segment> who <situation of the main job>, <offer> <main outcome>. Unlike <main alternative>, <difference>, because <proof>."

- Take the situation and the outcome from the main job of the segment in `jtbd.md`.
- Take the alternative from `alternatives` of the job, or the main competitor.
- The proof is a `claim_id` with status `proven`, or the text "needs proof".

The value proposition is an internal tool. Other skills write the customer-facing text from it.

## Objections and answers

1. List the objections: the anxieties and habits of the main jobs, `main_reason_to_leave` of `jtbd.md`, the objections in `icp.md`, and the top complaints about competitors.
2. Keep the 3 to 6 objections with the most evidence.
2a. Count the objections inside the priority segments first. Name the objections that come mostly from outside the segments apart.
3. For each objection, write a short answer and its proof (`claim_id`, a policy, a guarantee, a review count). If no proof exists, write "needs proof", and say what the business can do (for example a guarantee, a trial, a clear policy page).

## Words

For each segment:
- `words_to_use`: 5 to 15 words or short phrases from `words` of the segment in `icp.md` and from quotes in `voice.csv`. Customer words, in the market language.
- `words_to_avoid`: internal words, jargon and words that customers use in complaints, and the words of competitors' main claims.

Compare them with `context/brand-voice.md`. Offer the new words to the user for the brand voice. If `brand-voice.md` uses a word or a phrase of a `contradicted` claim (for example "fast delivery"), offer to move it to `words_to_avoid`.

## Cards

One card for each option, in the user's language, 6 to 9 lines:

```
Option A — <type>: "<main message>"
Pillars: 1) <pillar> (j1) 2) <pillar> (j2) 3) <pillar> (j1, j3)
Best for: <segments> | Less for: <segments>
Strongest proof: <proof with source>
Risk: <main risk>
Category: <category name> (<search demand, if measured>)
```

Then the recommended option, and the claim check table.
