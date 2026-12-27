---
option: ""                         # the selected option, for example "Outcome"
category: ""                       # the category name that buyers use
main_message: ""                   # one sentence in the customers' words, maximum 12 words
main_message_status: draft         # draft, confirmed, outdated
pillars:
  - text: ""
    job_ids: []
    claim_ids: []
    note: ""                       # for example "proof only from customer quotes"
    status: draft                  # draft, confirmed, outdated
proof:                             # proof bank: facts that other skills can use
  - claim_id: c001
    text: ""                       # the claim, short, original language
    pages: []                      # URLs where the site makes the claim
    type: ""                       # result, quality, speed, price, guarantee, superlative, social_proof, other
    proof: ""                      # the fact, or "needs proof"
    source: ""                     # source_id or quote_ids
    status: ""                     # proven, weak, needs proof, contradicted
    note: ""                       # for example "same as <competitor>", "site pages disagree", "not on the site yet"
segments:
  - segment_id: s1
    value_proposition: ""          # internal: For <segment> who <situation>, <offer> <outcome>. Unlike <alternative>, <difference>, because <proof>.
    job_ids: []
    claims: []                     # claim_ids
    differentiators:               # each names the competitor or the alternative
      - against: ""
        criterion: ""
        evidence: ""
    objections:
      - objection: ""
        answer: ""
        proof: ""                  # claim_id, policy or "needs proof"
    words_to_use: []
    words_to_avoid: []
    status: draft                  # draft, confirmed, outdated
    confidence: medium             # high, medium, low
updated: 2026-12-17
written_by: miracle-core-positioning
confirmed_at: ""
---

# <Positioning — heading in the user's language>

<The main message and the pillars, in the user's language, with one sentence on why.>

## <Difference table — heading in the user's language>

| Criterion | <you> | <competitor 1> | <competitor 2> | <main alternative> |
|---|---|---|---|---|

## <Other options — heading in the user's language>

<Each option that the user did not select: main message, pillars, best for, risk.>

## <Sources and limits — heading in the user's language>
