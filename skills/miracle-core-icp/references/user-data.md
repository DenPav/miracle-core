# User data

The user's own data is the strongest source (Core methods, "Source strength"). This file tells you how to ask for it and how to read it without personal data in `.marketing/`.

## Ask

Ask in one message, in the user's language. Example:

"Do you have data about your customers? Each one makes the segments more exact. You can give:
- a CRM export or a list of deals (won and lost),
- a customer or order list,
- survey answers or customer feedback,
- notes of sales calls or support tickets,
- a list of your best 10 customers, with what they buy,
- an app: an export of the app store console (App Store Connect, Google Play Console) with trials, conversions and cancellations,
- a publisher: the top pages (Google Analytics or Search Console), age and interest reports, or newsletter sign-ups by topic,
- a brand that sells through retailers or marketplaces: an export of the product reviews from the seller panel of the retailer.

The file stays on your computer. I read it with a local script. Only counts and shares go into the marketing folder, no names, emails or phone numbers. If you have none, write "none": I use public reviews and forums."

Rules:
- Accept CSV, TSV and XLSX files. For other formats (PDF, a pasted list), read the text, and write only counts and quotes without names.
- If the user pastes a list into the chat, do not repeat it. Count it.
- If a connected CRM or GA4 tool exists, ask the user before you read it. Read only aggregated reports (counts by field), not contact records.
- Do not ask for data that the user already gave in this project (`core/sources.csv`).

## The script

`references/_shared/core/scripts/profile-table.mjs` runs with Node.js 18 or later. It needs no other packages. It never prints values of columns that look like personal data (names, emails, phones, addresses, IDs, birth dates, company names). It refuses to group by such a column.

```bash
node <skill folder>/references/_shared/core/scripts/profile-table.mjs <file>
node <skill folder>/references/_shared/core/scripts/profile-table.mjs <file> --group-by Industry --value "Deal Value" --status Stage --won Won
node <skill folder>/references/_shared/core/scripts/profile-table.mjs <file> --group-by Industry,Employees --value Revenue
node <skill folder>/references/_shared/core/scripts/profile-table.mjs <file> --text Notes --limit 60
node <skill folder>/references/_shared/core/scripts/profile-table.mjs <file> --text "Why us?" --group-by Plan
node <skill folder>/references/_shared/core/scripts/profile-table.mjs <file.xlsx> --sheet Customers
```

- The first run shows each column with its type: `personal`, `identifier`, `category`, `number`, `date` or `text`, and the top values of category columns.
- `--group-by` gives for each group: the rows and their share, the value sum, its share and the median, and the share of each status. Groups with fewer than 3 rows join into "other (small groups)" (`--min-group` changes it).
- `--won` (with `--value` and `--status`) gives the value of the won rows and its share for each group. Give the status values of won deals or active customers, for example `--won Won` or `--won aktiv,active`.
- `--text` prints a free-text column. It masks emails, phones, links and the names of the name columns of the same file. Other names (for example of staff) are not masked. Do not copy them: write quotes without names.
- `--text` with `--group-by` prints the texts under each group. Use it to count the reasons for each offer or segment.
- The column profile shows only on the first run (no `--group-by`, no `--text`). Add `--profile` to see it again.
- `--json` gives the same data as JSON.
- If Node.js is not available, tell the user. Do not read the file with other tools that print raw rows. Ask the user for the counts instead (for example "How many customers are dental practices?").

If a column has the wrong type (for example a plan name read as `personal`), do not change the script. Tell the user, and use a column with the same meaning, or ask the user for the counts. If the script refuses a free-text column, ask the user for the 3 most common answers in their own words. Write them as `questionnaire` evidence, not as quotes.

## Map the columns

Show a short table: the column, its type, and the segment field. Ask the user to correct it.

| Segment field | Typical column names (and the same words in the market language) |
|---|---|
| industry or customer type | industry, sector, branche, sector, secteur, settore, segment, customer type |
| company size | employees, company size, mitarbeiter, empleados, effectif, dipendenti, seats, users |
| region | country, state, region, city, land, bundesland, país, pays, regione, postcode area |
| offer | plan, product, package, tarif, service, category |
| value | deal value, amount, revenue, MRR, ARR, order value, umsatz, importe, montant, fatturato |
| status | stage, status, won, lost, churned, active, cancelled, gekündigt |
| channel | lead source, source, channel, utm_source, how did you hear |
| date | created, closed, signup date, first order, seit, fecha |
| reason | lost reason, churn reason, cancellation reason |
| role (B2B) | job title, role, position, function |

A column with a job title is often personal in small files (one title can identify one person). Use it only for group counts of 3 or more.

## Group totals

Run the script with `--group-by` for each segment field that exists, with `--value` and `--status` when they exist. Then:

1. Find the groups with the largest share of value, the highest won share and the lowest churn share.
2. Use the share of won value (`--won`), not the share of all deals: lost and open deals are not customers. Compare the share of rows with the share of won value. A group with 20% of rows and 45% of value is a strong candidate for priority 1.
3. Combine 2 fields when the file has 100 or more rows (for example industry and company size). With fewer rows, keep one field: small groups are noise.
4. Read the lost reasons and the churn reasons with `--text`. They give objections and `not_icp` signals.
5. Write the numbers into `value_share` and into the evidence of the card, for example "CRM: 45% of won value, 61% won rate". Without a value column, use the share of rows, and say so.
   - A subscription file can have the months as a customer and a churn flag, but no revenue. Run `--group-by <field> --value <months column> --status <churn column>` without `--won`. Use the share of rows, the churn share (status share) and the median months for each group. Do not use the value sum or its share: a sum of months is not a value. The script adds a note when the `--value` column looks like a duration.
   - With a revenue column (for example MRR), use it as `--value`, and give the active status values to `--won`.
6. If one value has more than one form (for example "75017" and "Paris 17e"), add the counts of the groups and say so. Do not change the file.

## Free text

Survey answers, notes and tickets are voice data of strength 1 or 2 (Core methods). Read them with `--text`. Code them into `core/voice.csv` with `source: user_file`, `about: own` and an empty `source_url`. Use `questionnaire` only for answers to a questionnaire of a Miracle skill. Quote the words of the customer without names. A note that the user's team wrote is not a customer quote: use it as evidence for a field, not as a quote.

## Personal data

- Do not copy the file into `.marketing/`, `cache/` or `reports/`.
- Do not write a group whose label can identify a person (for example a company with one employee and a rare city).
- Do not keep script output with texts in files. Keep only the counts and the coded quotes without names.
- In `core/sources.csv`, name the file in general words: "CRM export, 2026-12, 1,240 deals".
