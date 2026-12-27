# Monthly run

The monthly run finds what changed at the confirmed competitors: offers, main claims and new reviews. It does not read prices (owner decision).

## Set up the schedule

1. Tell the user what the monthly run does, in 3 lines.
2. Estimate the cost of one run. For each competitor, count 1 review task for each review source, with the depth of step 3 of the procedure. Add 1 C2 when the brand has usable mentions. Page fetches have no API cost. If no competitor has a review source or mentions, say that the run reads only pages and has no API cost.
3. Show the estimate and the balance. Ask for the approval of this scope and this estimate.
4. After the approval, write to `preferences.md`:
   ```yaml
   core:
     schedule:
       enabled: true
       day: <day of the month>
       scope: [competitors, reviews]
       approved_estimate_usd: <the estimate>
   ```
5. Make the scheduled task in the agent tool. The task text: "Run miracle-core-competitors in monthly mode for this project."
6. If the agent tool has no scheduled tasks, tell the user to write "check my competitors" one time each month.
7. If the user says no, write `core.schedule.enabled: false` and `core.schedule.declined_at` with the date. Do not offer it again before 90 days. Tell the user that "check my competitors" starts one run.

## Procedure of one run

1. Read `core/competitors.csv`, the profiles and `preferences.md`.
2. Estimate the cost of this run. When the user started the run by hand, show the estimate, and ask only for a large spend (`costs.md`). For a scheduled run: if the estimate is larger than `approved_estimate_usd` (for example more competitors), do not send it. Write the reason in the update file and ask the user at the next session (rule 8 of "Spend approval" in `costs.md`).
3. For each competitor with `status: confirmed`:
   - Read the home page and the main offer pages again. Read the pricing page only for the names of plans and offers. Compare the offers and the main claim with the profile. Do not write or compare prices.
   - Give the review check to a sub-agent with the rules of Step 3 of the skill. Do not use cached reviews in this run. Use the newest sort. Set `depth` to the number of reviews in 30 days: reviews read ÷ days between the oldest and the newest × 30. Round it up to the charge unit of the source (minimum one unit). Do this for each review source of the profile. A review is new when its date is after `newest_review_timestamp` of its source. On the same date, it is new only when its ID is not in the ID list of the last run (`cache/core-voice/<run_id>-<slug>-ids.txt`). App Store dates have no time: compare dates only. A review without text counts for the rating only.
   - If `review_source` has no recipe (the user corrected it to another platform), use the `source` of the coded rows of this competitor in `voice.csv`. If none, read the public profile page for the rating and the count only.
   - If the source has no newest sort (E1), use R1 for a Google place. Else skip reviews for this competitor and say so.
   - If the competitor has no review source and no coded rows, skip reviews and say so in the update file.
   - Send C2 for the brand when the last C2 is older than 30 days ("Cache reuse" in the workspace contract). Send it only when the profile has usable mentions: not "mentions not usable", "few mentions of interest" or skipped.
4. Code the new reviews into `core/voice.csv` (see Core methods).
5. Write `core/updates/YYYY-MM-DD.md`:
   - First, the main items of `core/` that are still `draft` (workspace contract, "core/ files").
   - New or removed offers, and a changed main claim, with the URL.
   - New reviews: count, average rating, new complaint themes.
   - Mentions: the change of the total, and the top domain.
   - What the user can do with the change, in 1 to 3 lines. Example: "Competitor X has a new free plan. Check your entry offer."
6. Update the profiles only with facts. Write `updated` with the date. A change of a confirmed value (for example the main claim) is a new value with `status: draft` until the user confirms it.
7. If nothing changed, write one short update file that says so.

## Rules

- Never read or compare prices in the monthly run. The user asks for a full run when prices matter.
- Do not add or remove competitors in the monthly run. Show a new strong competitor as a proposal only, if the user's own data shows one.
- The same rules for personal data and untrusted text apply.
