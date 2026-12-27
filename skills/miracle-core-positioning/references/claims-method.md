# Claims method

How to check the claims of the site, find proof and compare with competitors. The rules of "Claims and proof" in [Core methods](_shared/core/methods.md) apply.

## Claim inventory

1. Read the home page, the main offer pages (1 to 3), the pricing page and the about page. Read also the comparison pages of the site, if any.
2. A claim is a promise to the customer: a result, a quality, a speed, a price promise, a guarantee, a "best" or "only". A description of a feature without a promise is not a claim.
3. Write each claim with its `claim_id` (`c001`, stable), the text (short, original language) and the page URL. Also write the type: result, quality, speed, price, guarantee, superlative, social proof or other.
4. Join claims that say the same thing on different pages. Keep the strongest wording and all URLs.
5. Keep at most 15 claims: the ones on the home page first, then the ones that match a job or a hiring criterion of `jtbd.md`.
   - Always keep these claims, also above the limit:
     - superlatives ("best", "number 1", "largest");
     - environmental, health and safety claims;
     - guarantees and claims with a number. They carry legal risk (common practice).
   - List the claims that the limit cut in the report, in one line each.
6. Compare the claims across pages. One claim can have different values on different pages, for example 2 delivery times. Write it as one claim with all values and pages. For a natural, vegan, "no synthetic" or health claim of a shop, read the ingredient or label lines of 2 product pages too.
7. Compare each claim with `own_friction`, `main_reason_to_leave` and the firing reasons of `jtbd.md`. A claim about the same topic is a candidate for `contradicted`.
8. Add outcomes that customers prove (10 or more quotes, or user data) but the site does not claim. Count the quotes as in "Count the review quotes" below. Write them as claims with `pages: []` and `type: result`. They can prove a pillar. The report recommends to put them on the site.

## Proof

### Sources of proof, in order of strength

| Strength | Proof |
|---|---|
| 1 | User data: counts and results from the user's files (for example "41% of won value from care providers"), facts that the user gives and can check |
| 1 | Facts of the business that the owner confirms: its own prices, terms, policies and offers (`type: questionnaire`) |
| 2 | Independent public sources: review platforms (rating, count, date), certificates and awards with a public register, press articles |
| 2 | A published offer, price, term or policy that a buyer can check on the site (for example a free trial, a free proof print, a contract term). It proves that the offer exists, not that it is better |
| 3 | Reviews in `core/voice.csv` that say the same as the claim: count the quotes with the same `topic` and theme `praise` or `pull` |
| 4 | The site only (the business says it about itself) |

### Count the review quotes

Count the quotes in `core/voice.csv` with the same `topic`. The competitor run can code only part of the own reviews, often one topic for each review. If `voice.csv` has fewer own reviews than the competitor run read (`core/sources.csv`), read the cached own review texts for the topic too. Code the new quotes into `voice.csv` (Core methods, "Voice coding"). Then count.

### Ask the user

Ask in one message, in the user's language, for facts that prove the main claims. Example:

"To make your messages believable, I need facts that you can show. For each claim below, do you have a number, a guarantee, a certificate or a customer result? Only facts that are true and that you can check. Write 'no' if not.
1. 'Setup in one day' — do you know the average setup time of new customers?
2. 'Loved by care homes' — how many care homes use you?"

Write each answer as a source (`type: questionnaire`) in `core/sources.csv`. Write numbers exactly as the user gives them, with the date.

### Status of a claim

| Status | Rule |
|---|---|
| `proven` | proof of strength 1 or 2, or 10 or more independent review quotes (Miracle Core rule) |
| `weak` | only the site, or fewer than 10 review quotes |
| `needs proof` | no proof found, and the user has none |
| `contradicted` | one of the cases below (Miracle Core rule) |

A claim is `contradicted` in one of these cases (Miracle Core rule):
- 3 or more reviews or user rows say the opposite of the same promise. They are one third or more of the quotes on that topic. Read each quote first: topic counts alone are not enough. Example: for "ships in 1 to 3 days", a slow delivery is the opposite, but a wrong part is not.
- An independent public source gives a different value for the same fact, for example a register, or the rating of the same review platform.
- The business's own pages give a different value: other site pages, the product label, the ingredient list, the terms or a product page.

Before you write `contradicted` from reviews, check these points (Miracle Core rule):
- **2 review platforms.** Weigh them by the count of reviews and their dates. A platform with far fewer reviews does not contradict a large platform alone. Show both, with their counts, in the note.
- **Another platform.** A rating of another platform is not the same fact as the claimed rating. Show it in the note with its count and source. It does not change the status alone.
- **Negative newest reviews.** The newest reviews of an app or a business with many reviews can be more negative than the full rating. Compare the share of 1- and 2-star reviews in the sample with the full rating of the source. The full rating can be 4.5 or more, and the opposite quotes can come only from that sample. Then write `weak` with the note "newest reviews more negative than the rating".

For `contradicted`, show both counts: the quotes that support the claim and the quotes that say the opposite. Count user data inside the priority segments (priority 1 to 3) first. Show the rows outside the segments apart.

A claim with 2 or more promises gets the status of its weakest part. Name the part without proof in the `note` (Miracle Core rule).

Write a short `note` for special cases, for example "same as <competitor>", "site pages disagree: 16,000 and 17,000" or "the register says the opposite".

A `contradicted` claim is a risk: show it first in the report. Example: "Fast delivery" on the home page, and delivery delay is the main reason to leave in `jtbd.md`.

## Difference table

1. Take the hiring criteria of the main jobs in `jtbd.md` (why customers select a solution). Add each firing reason and objection with 3 or more counts inside the priority segments, not only the main one.
2. For each criterion, compare the user with each competitor of `core/competitors.csv`. Compare also with the main alternative of `jtbd.md`, for example a spreadsheet, an agency or "do nothing".
3. Write one value for each cell: `better`, `same`, `weaker` or `unknown`. Add the evidence: a review theme with its count, a price, an offer, a policy or a rating.
4. A criterion where the user is `better` with evidence, and buyers care about it (it is a hiring criterion with evidence), is a **differentiator**.
5. A criterion where the user is `weaker` is a risk. Do not hide it. Use it in the objections, or in the options as "what not to promise".
6. A claim that 2 or more competitors also make is a **table stake**: buyers expect it. Keep it in the proof points, not in the main message.

Use only data: profiles, reviews, prices with date, the site. When the evidence for a cell is missing, write `unknown`. Do not guess.

Without competitor files, a differentiator against "do nothing" or a tool can be a standard offer of the market. Write the note "market standard not checked" on it, and recommend `miracle-core-competitors`.
