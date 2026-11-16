# Inquiry

*What was understood, inferred, found and left open; then the answer with its grounding*

Can a customer extend a rental that has already been invoiced?

> Groundings: ASKER, only the asker's word bears on it; KNOWLEDGE, domain meaning from Semantic Core and nothing from the target; TARGET, evidence from the corpus or the supplied material; INFERENCE, nothing bears on it; UNRESOLVED, contradicted or one side of an open conflict. Standings are the reconnaissance machinery's: DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED, CONTRADICTED.

> Nothing here is a determination. Knowledge establishes what a term means or what a source expects, never what the target does; an absence of evidence is an open question, not a finding; conclusions that need professional judgement stay with the person the inquiry was prepared for.

## What was understood

Every proposition the inquiry holds, with the standing the evidence gives it and where that evidence comes from. A standing is derived from bearings and never written; a grounding is derived from the standing and the parties of the evidence. DOMAIN is what a term means or a source expects; TARGET is what this corpus says or this organisation does.

| id | scope | proposition | standing | grounding | supported by |
| --- | --- | --- | --- | --- | --- |
| `P-ALLOWED` | TARGET | A rental may be extended after it has been invoiced. | ASSERTED | TARGET | the target |
| `P-AMENDS-INVOICE` | TARGET | A rental extended after invoicing is handled by amending the issued invoice. | CONTRADICTED | UNRESOLVED | nobody |
| `P-EXTENSION-MEANING` | DOMAIN | An extension of a rental changes the agreed return date of the same rental; it is not a new rental. | ASSERTED | KNOWLEDGE | knowledge |
| `P-INVOICED` | TARGET | The rental in question has already been invoiced. | CLAIMED | ASKER | the asker |
| `P-NEW-PERIOD` | TARGET | A rental extended after invoicing is billed as a separate charging period on the next invoice. | ASSERTED | TARGET | the target |
| `P-TERM` | TARGET | The corpus calls a rental extension a prolongation. | ASSERTED | TARGET | the target |

Concepts the propositions are about:

- Charging period (ChargingPeriod)
- Customer (Customer)
- Rental extension (Extension): the asker's word; the corpus's word is found by translation
- Invoice (Invoice)
- Rental (Rental)

## What remains uncertain

- `Q-RATE` At what rate are prolonged days priced when the rental was already invoiced?
  - about: Extension, ChargingPeriod
  - who or what could settle it: the target corpus's pricing pages, or the asker's billing team
  - exposed by: E-WIKI-BILLING

Answered, with the proposition whose evidence answers each:

- `Q-ALLOWED` Does the corpus permit extending a rental after it has been invoiced? `P-ALLOWED`
- `Q-TERM` Does the asker's word 'extend' name something the corpus calls differently? `P-TERM`

## What was done to find out

Each procedure (a retrieval query, a verification step) has a purpose and names what it is for. A procedure that found nothing yields a SEARCH record with what it searched. A procedure is superseded when the question it was for is answered or the interpretation it was to test is contradicted.

| id | purpose | for | procedure | yielded | status |
| --- | --- | --- | --- | --- | --- |
| `PR-1` | TRANSLATE | concept Extension | extend rental OR extension OR prolong OR prolongation OR change return date | E-WIKI-EXTEND | current |
| `PR-2` | LOCATE | question Q-ALLOWED | prolongation after invoice | E-WIKI-EXTEND, E-WIKI-BILLING | superseded: question Q-ALLOWED is answered by P-ALLOWED |
| `PR-3` | TEST | proposition P-AMENDS-INVOICE | amend invoice prolongation OR credit note prolongation | E-WIKI-BILLING | superseded: P-AMENDS-INVOICE is contradicted by E-WIKI-BILLING |
| `PR-4` | SETTLE | question Q-RATE | prolongation rate OR prolonged days price | E-SEARCH-PRICING | current |

## What was found

Evidence by party. What the asker supplied is a person's word; what knowledge supplies establishes domain meaning; only what the target supplied establishes a fact about the target.

### From the asker

Roles: asker.

- `E-TURN-1` TESTIMONY asker/Turn/1 -- Can a customer extend a rental that has already been invoiced?

### From knowledge

Roles: knowledge.

- `E-GLOSSARY` DOCUMENTATION knowledge/Glossary/rental-terms @ 2026-09 -- Extension: a change to the agreed return date of an existing rental. Distinct from a new rental of the same equipment.

### From the target

Roles: wiki.

- `E-SEARCH-PRICING` SEARCH wiki/Search/prolongation-rate @ r14 [searched: the billing section of the corpus, by text] -- No page in the billing section states the rate applied to prolonged days.
- `E-WIKI-BILLING` DOCUMENTATION wiki/Page/billing-of-prolongations @ r14 -- Prolonged days form a separate charging period and appear on the next invoice. Issued invoices are not amended.
- `E-WIKI-EXTEND` DOCUMENTATION wiki/Page/prolongations @ r14 -- A prolongation may be requested at any time before the equipment is returned, including after the rental has been invoiced.

## Where the evidence disagrees

- No disagreement is recorded.

## The answer, grounded

Each sentence states one proposition; beneath it, the standing the evidence gives that proposition, its grounding, what bears on it by licence, and the roles it was read at. The reconnaissance stance on which standings propagate as accepted meaning is not used here: an inquiry propagates nothing.

- `P-INVOICED` You said the rental has already been invoiced.
  - CLAIMED; grounding ASKER: the asker's word and nothing else.
  - claims: E-TURN-1
  - read at asker
- `P-EXTENSION-MEANING` An extension changes the return date of the same rental; it is not a new rental.
  - ASSERTED; grounding KNOWLEDGE: knowledge about the domain, nothing from the target.
  - asserts: E-GLOSSARY
  - read at knowledge
- `P-TERM` The corpus calls this a prolongation.
  - ASSERTED; grounding TARGET: evidence from the target.
  - asserts: E-WIKI-EXTEND
  - read at wiki
- `P-ALLOWED` A prolongation may be requested at any time before the equipment is returned, including after invoicing.
  - ASSERTED; grounding TARGET: evidence from the target.
  - asserts: E-WIKI-EXTEND
  - read at wiki
- `P-NEW-PERIOD` The prolonged days form a separate charging period on the next invoice; the issued invoice is not amended.
  - ASSERTED; grounding TARGET: evidence from the target.
  - asserts: E-WIKI-BILLING
  - read at wiki

Not established, and said so:

- At what rate are prolonged days priced when the rental was already invoiced? (the target corpus's pricing pages, or the asker's billing team)

## Trace

Claim, the proposition it states, its grounding, the evidence that bears on it with whose it is and what it licenses, the procedure that yielded the evidence, and the question the procedure was for. Read backwards from any sentence of the answer.

| claim | proposition | grounding | evidence | via | for question |
| --- | --- | --- | --- | --- | --- |
| You said the rental has already been invoiced. | `P-INVOICED` | ASKER | E-TURN-1 (the asker, TESTIMONY, claims) |  |  |
| An extension changes the return date of the same rental; it is not a new rental. | `P-EXTENSION-MEANING` | KNOWLEDGE | E-GLOSSARY (knowledge, DOCUMENTATION, asserts) |  |  |
| The corpus calls this a prolongation. | `P-TERM` | TARGET | E-WIKI-EXTEND (the target, DOCUMENTATION, asserts) | PR-1 TRANSLATE, PR-2 LOCATE | Q-ALLOWED, Q-TERM |
| A prolongation may be requested at any time before the equipment is returned, including after invoicing. | `P-ALLOWED` | TARGET | E-WIKI-EXTEND (the target, DOCUMENTATION, asserts) | PR-1 TRANSLATE, PR-2 LOCATE | Q-ALLOWED |
| The prolonged days form a separate charging period on the next invoice; the issued invoice is not amended. | `P-NEW-PERIOD` | TARGET | E-WIKI-BILLING (the target, DOCUMENTATION, asserts) | PR-2 LOCATE, PR-3 TEST | Q-ALLOWED |

---

Generated from the inquiry record by semantic-core. Where this page and the record disagree, the record wins; regenerate the page rather than editing it.

Rendered from model `sha256:1585de9dec2e817640417a4fa5533eea8a0b54d58d4e882ecd002b3ecc50810d` by an unpinned semantic-core tree.
