<!-- Generated from shared/core/jtbd-method.md of the Miracle project. Do not edit this copy. -->

# Jobs to Be Done method

`miracle-core-jtbd` writes `core/jtbd.md` with this method. Skills of other plugins read this file to understand the job fields when they write messages, content, ads or outreach.

Jobs to Be Done is a common practice framework (common practice). The idea: customers do not buy a product for itself. They "hire" it to make progress in a situation. The field names and the questions below are the wording of the Miracle suite.

## The parts of a job

| Part | Question that it answers | Example (accounting software for freelancers) |
|---|---|---|
| Situation | When does the need start? What happened? | "When my first client pays late and the tax date is near" |
| Functional job | What must get done? | "send invoices and know what I owe in tax" |
| Emotional job | How does the customer want to feel, or not feel? | "not afraid of a letter from the tax office" |
| Social job | How does the customer want others to see them? | "look like a professional business to clients" |
| Desired outcomes | Which results can the customer see or measure? | "less time for invoices each month"; "no late tax payment" |
| Alternatives | What do they use now? | spreadsheet, an accountant, the bank app, do nothing |
| Hiring criteria | Why do they select a solution? | "works on the phone", "my accountant can see it" |
| Firing reasons | Why do they leave a solution? | "too expensive after the trial", "the bank link stops" |

The job statement joins the first parts in one sentence: "When <situation>, I want to <progress>, so that <result>." Write it in the user's language. Use the customers' words.

## The 4 forces

A customer changes to a new solution only when the forces for change are stronger than the forces against it (common practice).

| Force | Direction | Question | Typical source |
|---|---|---|---|
| `push` | for change | What is wrong with the current way? | complaints about the current tool or competitors; pains |
| `pull` | for change | What attracts in the new solution? | praise in own reviews; competitor claims that customers repeat |
| `anxiety` | against change | What do they fear about the new solution? | objections; questions before purchase; "is it hard to switch" |
| `habit` | against change | What keeps them with the current way? | "we always did it in Excel"; contracts; data in the old tool |

Messages must make `push` and `pull` stronger, and make `anxiety` and `habit` weaker. Each force item is short (one line) and has evidence or the mark `assumption`.

## Main job and other jobs

1. Each priority segment of `icp.md` gets one main job (`main: true`).
2. Add up to 4 other jobs in total, for example a job of a second buyer role or a related job (Miracle Core rule).
3. Do not make a job for each feature. A feature is a means. The job is the progress.
4. Two segments can share one job. Then list both `segment_ids`.

## Agent draft

1. Read `core/voice.csv` (themes job, pain, trigger, objection, alternative and the 4 forces), `core/icp.md`, `core/competitors.csv` and the competitor files, and the own site.
2. Group the quotes by situation and progress. Each group with 3 or more independent quotes is a job candidate (Miracle Core rule).
3. Fill each part of the job from the quotes. Complaints about competitors give `firing_reasons` and `push`. Objections give `anxiety`. "We used …" gives `alternatives` and `habit`.
4. A part without evidence gets a proposal from the offer and the category, marked `assumption`.
5. Do not use the agent's general knowledge as evidence. Use it only to propose options.

## Questionnaire for the user

Ask after the agent draft. Show the draft cards next to the questions, so the user can confirm or correct instead of writing from zero. Ask only what the data does not answer. Ask in the user's language. Give one short example answer for each question. Some agent tools accept only 4 questions in one message: then ask in 2 rounds.

| # | Question | Fills |
|---|---|---|
| 1 | Think of a typical new customer. What happened in their work or life just before they contacted you? | situation, trigger |
| 2 | What did they use before you, or instead of you? What was wrong with it? | alternatives, push |
| 3 | Why did they select you and not the other options? | pull, hiring criteria |
| 4 | What almost stopped them from buying? | anxiety, habit |
| 5 | What result do customers tell you about after some weeks? | desired outcomes |
| 6 | Why do customers leave you, if they do? | firing reasons |
| 7 | Who else takes part in the decision, and what is important to them? | social job, other jobs (B2B) |
| 8 | Is there a time of year or an event when many customers come? | situation, trigger |

Rules:
- If the user does not know an answer, accept it. Keep the draft value with its confidence.
- When the user's answer and the data disagree, the user's answer wins. Show the data that disagrees in one line, so the user can decide.
- Write each answer as a source in `core/sources.csv` (`type: questionnaire`). Do not write names of customers.

## Business types

The method works for all business types. Examples of situations:

| Type | Example situation |
|---|---|
| E-commerce | "When my running shoes fall apart 3 weeks before the marathon" |
| B2B and SaaS | "When our team grows past 10 people and the shared spreadsheet breaks" |
| Local | "When my child has a toothache on a Saturday" |
| App | "When I start the gym again after a long break" |
| Publisher | "When I need to cut my monthly costs before the rent goes up" |

## How other skills use the jobs

Each plugin decides the detail in its own skills. Common uses:

| Use | How |
|---|---|
| Main message and headlines | The job statement and the main desired outcome give the headline idea. `positioning.md` gives the claim and the proof. |
| Content topics | `push` gives problem topics; `anxiety` gives "how hard is it to switch" and safety topics; `alternatives` give comparison topics; `situation` gives "what to do when…" topics. |
| Ads | One ad angle for each job; answers to `anxiety` in the ad text; the situation and the trigger for timing. |
| Outbound | The trigger and `push` give the reason to contact; answers to `anxiety` and `habit` give the replies to objections. |
| Landing pages | Desired outcomes near the top; answers to `anxiety` near the call to action. |
| Social | Situations and emotional jobs give post ideas in the customers' words. |

Rules for all uses:
- Use `confirmed` jobs. Use a `draft` job only with a warning (workspace contract, "core/ files").
- Do not show a job statement to customers as a quote. It is a summary, not a customer's words. For quotes, use `core/voice.csv`.
- Keep the customers' words. Do not replace them with marketing words.
