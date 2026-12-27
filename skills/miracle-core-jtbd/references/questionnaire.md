# Questionnaire and cards

How to ask the owner and show the jobs. The question list is in [JTBD method](_shared/core/jtbd-method.md), "Questionnaire for the user".

## Before the questions

Show the draft first, in short form: one line for each job candidate, with its situation and its evidence count. Example:

"I found 3 jobs in your reviews and data:
1. First bike for a child — 18 reviews, mostly before birthdays.
2. Replace a stolen commuter bike fast — 9 reviews, 4 forum posts.
3. Service before the summer season — 11 reviews; no segment covers it yet.
Now some short questions. You can correct my draft or write 'I do not know'."

## Select the questions

1. For each question of the method, check if the draft already answers it with `medium` or `high` confidence. Skip it if yes.
2. Always ask question 4 (what almost stopped them) and question 6 (why customers leave): owners often know reasons that reviews do not show.
3. Ask question 7 (who else decides) only for B2B and for high-price offers. Also ask it when buyers buy for another person, for example a gift or a child.
4. Ask question 8 (time of year) only when the data shows no season, or the user data has no dates.
5. Ask at most 8 questions. Some agent tools accept only 4 questions in one message: then ask in 2 rounds, the most important first.
6. If the answer can differ between segments, name the segment in the question, or ask the question one time for each priority segment.
7. Put the draft answer next to each question as the example: "What almost stopped them from buying? (The reviews say: fear of the wrong size. Is that right?)"

Use the user's language. Use simple words. Do not use the words "job", "force" or "JTBD" in the questions.

## The answers

- The user's answer wins over the draft. Show the evidence that disagrees in one line, so the user can decide. For check 1, keep both in `main_reason_to_leave`.
- An answer of the owner is evidence of strength 1 (Core methods). It is not a customer quote. Do not write it into `voice.csv` as a quote. Write it into `sources.csv` (`type: questionnaire`) and into the `evidence` of the job as `source_id`.
- If the owner names a customer or a staff member, do not write the name.

## Card

One card for each job, in the user's language, 6 to 9 lines:

```
j1 — <working name> (main job of s1, <confidence>)
"When <situation>, I want to <progress>, so that <result>."
Push: <1 or 2 items> | Pull: <1 or 2 items>
Fear: <1 or 2 items> | Habit: <1 item>
Instead of you: <top 2 alternatives>
They choose by: <top 2 hiring criteria> | They leave because: <top firing reason>
Results they want: <2 or 3 outcomes>
Evidence: <for example "14 reviews, 3 forum posts, your answer to question 4"> | Assumptions: <parts without evidence>
```

After the cards, show the results of the 3 checks of the draft method in 3 short lines:
- the main reason to leave or not buy;
- friction that the business makes itself (if any);
- situations without a segment (if any).
