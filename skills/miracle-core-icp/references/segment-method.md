# Segment method

How to build the segments and show them. The rules of "Segments", "Confidence" and "Weak data" in [Core methods](_shared/core/methods.md) apply.

## Build

1. **Start from the strongest source.** With user data, start from the groups with the largest value share or won share (user data, "Group totals"). Without user data, start from the segment signals of the own reviews.
2. **Group by job and buying situation.** Put signals together when the buyers want the same result in the same situation. Examples:
   - B2B: "small practices that move from paper to software" and "multi-site groups that need central reports" are 2 segments, also when both are dental practices.
   - B2C: "parents who buy a first bike for a child" and "commuters who replace a stolen bike" are 2 segments.
   - Local: "emergency patients on weekends" and "families who plan check-ups" are 2 segments.
   - Publisher: "parents who need quick weeknight meals" and "parents of babies who start solid food" are 2 reader segments.
3. **Check the size.** A segment needs evidence from 2 or more sources, or 10% or more of the won value in user data. This is a Miracle Core rule. Without a status column, use the share of rows. A smaller group joins the nearest segment, or goes to the open points of the report.
4. **Keep 2 to 5 segments.** More than 5 split the work of other plugins too much.
5. **Fill the fields.** Each field has evidence (`quote_id`, `source_id`) or the mark `assumption`.
   - `who`: B2B: industry, company size, buyer role, user role. B2C: life situation first; age range only from D3 or user data. Local: the area and the type of visit.
   - `jobs`: 1 to 3 short jobs. `miracle-core-jtbd` adds the detail and writes the job IDs.
   - `pains`, `triggers`, `objections`, `alternatives`: short items from the voice themes.
   - `words`: 5 to 15 exact words or short phrases of customers, in the market language. Take them from quotes and search questions, not from the site.
   - `offers`: the offers of `business.md` that this segment buys.
   - `markets`: location codes, from user data or `business.md`.
   - `channels`: where the segment talks or searches, from data only (forums, search, marketplaces, a social network that the sources show).
6. **Write `not_icp`.** Each group with a reason and its words, in the market language. Each group needs 2 or more signals (quotes, search questions or user data), or the user's confirmation. Write the words as short phrases, not as one word that also names an own offer or the brand. Example: "free e-card", not "free", for a shop that offers a free proof. Other skills use these words as filters. Examples:
   - people who want a free version (words: "free", "gratis", "kostenlos");
   - students and job seekers ("jobs", "salary");
   - do-it-yourself buyers for a service business;
   - businesses outside the service area, and other businesses of the same trade.
7. **Propose the priority.** Order by value share (user data), then by won share, then by review and search evidence. The user decides.

## Cards

One card for each segment, 6 to 8 lines, in the user's language:

```
s1 — <name> (<confidence>)
Who: <short description>
Want: <main job> | Trigger: <main trigger>
Pains: <2 or 3 short items>
Doubts before buying: <1 or 2 objections>
Their words: "<word>", "<word>", "<word>"
Evidence: <for example "CRM: 41% of won value; 23 reviews; 6 forum posts"> | Open point: <one item, if any>
```

One card for `not_icp`: each group, the reason and 3 to 5 words.

With weak data, show the options inside the card:

```
Open point: who decides the purchase?
  a) the owner of the practice (12 reviews mention "as the owner")
  b) the practice manager (4 reviews)
  c) both — the owner pays, the manager uses
```

## Questions

Ask at most 4 questions after the cards. Ask only what data cannot answer. Good questions:
- "Which of these groups brings you the most money?" (no user data)
- "Which group do you want more of next year?"
- "Is there a group that buys from you but is not here?"
- "Which group costs you the most time for little money?"

Write the answers as sources (`type: questionnaire` in `sources.csv`).

## Confidence

Use "Confidence" in Core methods. It is the only rule. Own reviews and the comments of own readers (publisher) count as own voice. The user's confirmation in Step 7 changes `status` and can raise `confidence` by that rule.

## How other plugins use the segments

Each plugin decides the detail. Common uses, to say in the report:
- SEO: `words` as keyword seeds; `not_icp` words as filters that the user confirms; pages for the jobs of priority segments.
- Paid search and social: one campaign or audience for each priority segment; `not_icp` words as negative keywords.
- Content: topics from pains, triggers and objections; customer words in titles.
- Outbound and RevOps: segment fields as CRM fields and lead-list filters.
