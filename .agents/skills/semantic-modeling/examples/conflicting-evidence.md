# Conflicting evidence

Load when two pieces of evidence disagree about one proposition.

## The move

Do not pick a winner silently. Do not average. Do not defer to the more official-looking source. Model the disagreement:

1. Name the **proposition** the evidence disagrees about, as something comparable (a code or a short sentence), separate from the records that assert it. "The customer was closed" is the proposition; "the driver pressed FAILED with reason CUSTOMER_CLOSED" and "the customer emailed that the warehouse was open" are records.
2. Attach each piece of evidence to the proposition with a stance: supports or contradicts. Evidence is a relation, not a type.
3. Derive a standing from the relations and never store it. **How** the standing is derived from the relations is your domain's rule, and you must write it down: the corpus's rule is that any contradiction makes the proposition disputed regardless of how many supports exist, and that corroboration is never proof. That is one epistemics. A court, a review board or a statistical process weighs evidence and would derive a different standing from the same relations. Decide which your model has; record the decision in its negative space.
4. Decide whether the disagreement **blocks useful work**. Usually it does not: a delivery can be rescheduled while the dispute stands. Record who can resolve it (see `authority-and-question-routing.md`).

## Why not the obvious alternatives

- Contradicting the *record* is nonsense: the driver did press the button; the customer is not denying that.
- Splitting into two events moves the problem down a level; nobody is contradicting that the driver spoke.
- Weighting sources ("the ERP is more trustworthy") is a universal trust hierarchy; authority is contextual to the sentence. The same driver is authoritative that she pressed the button and a claimant about why.

## What the model should then be able to show

A perspective renders "Ana reported CUSTOMER_CLOSED; two sources agree, one disagrees; unresolved" and can never render "the customer was closed". Under the corpus's rule, a scenario in which a third supporting artefact is added to a disputed claim changes nothing observable; under a weighing rule it would, and the scenario is how you show which rule your model has.

## Precedents

- `corpus/precedents/claim-vs-record-of-assertion.md`
- `corpus/precedents/evidence-is-a-relation.md` (the relation is library; "disagreement beats weight of numbers" is marked there as the assurance pack's stance)
- `corpus/precedents/authority-bounded-by-source-domain.md`
- `precedent-epistemology.md`

These come from a logistics dispute and a customer-invoice dispute. The relation shape transfers; the names (Claim, supports) need not, and the weighing rule is yours to decide.
