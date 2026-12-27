---
segments:
  - segment_id: s1
    name: ""                       # short name in the user's language
    who: {}                        # B2B: industry, company_size, buyer_role, user_role; B2C: life_situation, age_interest; local: area, visit_type
    jobs: []                       # short jobs; job IDs from jtbd.md when it exists
    pains: []                      # put an item in double quotes when it has : ? ( ) # or a quote mark; check that the YAML parses
    triggers: []
    objections: []
    alternatives: []
    words: []                      # exact customer words, in the market language
    offers: []                     # names from offers in business.md
    markets: []                    # location codes
    channels: []                   # where the segment talks or searches; from data only
    value_share: ""                # only from user data, for example "41% of won value (CRM, 2026-12)"; without a value column, the share of rows, for example "33% of survey answers"; else empty
    priority: 1
    status: draft                  # draft, confirmed, outdated
    confidence: medium             # high, medium, low
    sources: []                    # source_id from sources.csv and quote_id from voice.csv
    assumptions: []                # fields without evidence
not_icp:
  - group: ""
    reason: ""
    words: []
    status: draft
updated: 2026-12-16
written_by: miracle-core-icp
confirmed_at: ""
---

# Ideal customers

<3 to 5 sentences in the user's language: the segments in order, and the main group that is not a buyer.>

## s1 — <name>

<The card text, and the evidence in short lines.>

## Not our buyers

<Each group, the reason and its words.>

## Sources and limits

- <source, date>
- <limit>
