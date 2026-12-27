# Draft method

How to write the agent draft of the jobs. The parts of a job and the forces are in [JTBD method](_shared/core/jtbd-method.md). The evidence rules are in [Core methods](_shared/core/methods.md).

## User files

The lost reasons, churn reasons and objections of the user's files are the strongest evidence for check 1. `core/icp.md` has only a summary.

1. Find the user files in `core/sources.csv` (`type: user_file`). Ask the user where the file is, if you need it again.
2. Run the table script `references/_shared/core/scripts/profile-table.mjs` on the reason columns: `--text <reason column> --group-by <status column>`, and `--text <reason column> --group-by <segment field>` (the field of the ICP segments, for example the industry).
3. Read also the free-text columns that the ICP run did not use, for example "What nearly stopped you?". Code new rows into `core/voice.csv` with `source: user_file` (Core methods, "Voice coding").
4. Do not write names, and do not print raw rows. The script masks the names of the file's name columns.
5. If the user cannot give the file, ask for the 3 most common reasons to lose a deal or a customer.

## Make job candidates

1. Take the coded rows of `core/voice.csv` with the themes job, trigger, pain, push, pull, anxiety, habit and alternative.
2. Group them by **situation and progress**, not by product feature. Ask of each row: "In which moment did this start, and what did the customer want to be different after it?"
3. A group with 3 or more independent quotes, or with user data behind it, is a job candidate (Miracle Core rule).
4. Name each candidate with a short working name in the user's language, for example "First bike for a child" or "Payroll before the first employee".

## Fill the parts

For each candidate, fill the parts of the job from the evidence:

| Part | Where to look |
|---|---|
| Situation and trigger | `trigger` rows; dates and occasions in reviews ("before the wedding", "after the move"); user data dates (season); search questions ("what to do when …") |
| Functional job | `job` rows; the offer that the customer bought |
| Emotional job | words of feeling in reviews: afraid, relieved, stressed, proud, calm, and the same words in the market language |
| Social job | words about other people: the boss, the client, the family, the guests |
| Push | complaints about the old way or about competitors (`pain`, `push`); lost reasons where the customer came from a competitor |
| Pull | praise of the own business (`praise`, `pull`); what customers repeat from the site |
| Anxiety | objections, questions before purchase, low-star reviews about the first experience, lost reasons |
| Habit | "we always …", contracts, data in the old tool, "I did it myself" |
| Alternatives | competitors, tools, a person (an accountant, a friend), "do nothing" |
| Hiring criteria | the reasons in "why did you choose us" answers and in 5-star reviews |
| Firing reasons | the reasons in lost and churn data, cancellations, 1- and 2-star reviews of the own business and of competitors |
| Desired outcomes | results that customers report: time saved, fewer errors, a result on a date, a feeling after the service |

Write each part in short items. Add the `quote_id` or `source_id` of the evidence. Mark a part without evidence `assumption`.

## The 3 checks

Do these checks before you show the draft. Tests of the ICP skill on 2026-12-16 missed each of these points.

### 1. The main reason not to buy or to leave

First, join the different wordings of the same reason into one reason. Example: "they have an advice line", "chose a provider with HR advice" and "wanted phone support for HR". Count each joined reason one time for each row.

Count 2 bases apart, and write both:
- **Not buy:** lost deals, objections in user files (for example "what nearly stopped you"), objections in reviews and questions.
- **Leave:** churn and cancellation data, and 1- and 2-star reviews of the own business. Without churn data, use the low reviews, and say so.
- **Publisher:** readers do not buy or churn. Not buy: doubts and objections in reader comments and search questions. Leave: complaints about the site in comments (for example no answer, an old article, too many ads), and the owner's answer.

Without user files and with many low reviews, count the reasons with a short keyword script over the cached review texts. Use the words of each review language. Say that it is a keyword count.

Count the lost reasons, churn reasons, objections and firing reasons across all segments. A reason is a main reason when it is the top reason in 2 or more segments (Miracle Core rule). It is also a main reason with 20% or more of the lost or churn rows. Write it as an `anxiety` or a `firing_reasons` item of each job that it affects. Write it in `main_reason_to_leave` with its share and its base, for example "21% of 195 lost or churned deals (CRM)". Show it in the report summary.
- If the rows have no segment (for example survey answers), use the 20% rule only, and say so.
- Count rows outside the ICP segments apart. Name them in the report, but do not let them decide the main reason of the segments.
- If the owner's answer disagrees, keep both in `main_reason_to_leave`: the owner's answer and the share in the data. Example: "the free advice line of a competitor" was the top lost reason in all segments of a software business.

### 2. Friction that the business makes itself

Read the 1- to 3-star reviews of the own business and the complaints in user data. Look for causes inside the business: a rule, a policy, a process, a price step, a bug, a delivery promise. Compare them with the own site (terms, booking rules, delivery and return pages). If a complaint matches a rule or a process of the business, write it in `own_friction` of the job, with the evidence and the page. A pattern needs 3 or more quotes, or a count of 3 or more in user data (Miracle Core rule). Read all pages with rules (terms, FAQ, help, booking, delivery, pricing). If 2 pages give different values for the same rule (for example 2 arrival times), write it as a pattern too. Example: bad first-visit reviews of a studio matched its own rule that late newcomers lose their place.

Say it carefully in the report: it is a pattern in the reviews, not a judgement of the rule. The owner decides.

### 3. Situations that no segment covers

Group the quotes by situation, not by `segment_id`: the ICP run can code a quote to the nearest segment. List the situations of all job candidates. Compare them with the segments of `core/icp.md`. Compare also the offers of `business.md` and the main menu of the site with the segments. An offer or a menu section without a segment is a sign. Skip situations of confirmed `not_icp` groups. A situation without a matching segment is a gap when it has 5 or more quotes (Miracle Core rule). It is also a gap with 10% or more of the reviews that name an occasion. Example: gift buyers in the reviews of a card shop, when the segments were couples, parents and senders of sympathy cards.

Write the job with `segment_ids: []` and a note. In Step 6 of the skill, propose a new segment or a change to the ICP.

## Main job and other jobs

1. For each priority segment, select the job with the most evidence and the most value (user data) as the main job (`main: true`).
2. Keep up to 4 other jobs in total. Join jobs that differ only in the product feature.
3. Order the jobs by `priority`: the main jobs of the priority segments first.

## Thin voice data

The voice data is thin when `core/voice.csv` has fewer than 30 rows about the own business or its category.

1. Tell the user that the draft has little evidence, and that their answers are now the main source.
2. Offer 2 small sources, and ask before the calls (follow "Spend approval" in `costs.md` for a group of calls):
   - the newest and the lowest-rated own reviews (the recipe for the business type in `reviews.md`, or R1 in `local.md`). Offer it only when the own business has a review source (`core/sources.csv`). Also, `voice.csv` must have fewer own reviews than the review count of the profile. The source can be a platform without a recipe (`reviews.md`). For a brand that sells through retailers, first ask the user for an export of the product reviews from the seller panel of the retailer. Code it with `source: user_file` and `about: own`;
   - S1 and S5 for 3 "how to" or "best <offer> for" questions in the market language (`serp.md`), for the People Also Ask questions. Check the meaning of each phrase in the market first: the same words can name a different need. Tested on 2026-12-18: "jak odświeżyć szafę" ("how to refresh a wardrobe") gave results about furniture renovation in Polish, not about smell.
3. Code the new rows into `core/voice.csv` (Core methods, "Voice coding").
4. If the user says no, write the draft from the site, the competitor profiles and the questionnaire. Mark the jobs `confidence: low`.
