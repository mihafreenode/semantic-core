---
id: authority-bounded-by-source-domain
title: Authority is contextual to the proposition; asserting beyond one's standing is a claim, and the corpora met two sources of standing
shape: rule
classification: CORE
confidence: medium
witnesses:
  - situation-room/failed-delivery
  - situation-room/external-signature
  - situation-room/machine-failure
  - situation-room/order-change-refused
  - ledger-lab/i5-duplicate-payment
  - ledger-lab/i2-disputed-line
related:
  - claim-vs-record-of-assertion
  - placement-requires-standing
  - our-deed-is-not-their-receipt
sources:
  - ecosystem-lab/AGENTS.md (The source-domain rule, D-23)
  - ledger-lab/AGENTS.md (CP-1)
---

## Shape

Authority over a proposition is contextual to the **proposition**, not a ranking of speakers: the same source may be authoritative about one sentence and a claimant about the next. A source has standing over the state it owns and the state it directly observes; those are the two sources of standing the corpora met. An assertion beyond the source's standing (another party's state, intent or action) is a claim.

## Meaning

This is the rule underneath "no bare predicates". It decides, sentence by sentence, whether a value may be recorded as established or only as asserted, and it is symmetric: our own records are claims when they assert into somebody else's domain, and a third party's records are claims when they assert into ours.

What is CORE here is the contextuality and the symmetry. The **enumeration** of standing (own, observe) is what two corpora happened to exercise; it is not a complete theory of standing, and the first extraction stated it as one. See the known limitations.

## Witnesses

- `situation-room/failed-delivery`: a driver pressing DELIVERY_FAILED is authoritative that they pressed it and makes a claim that the customer was closed. Evidence bears on the claim, never on the record of the button.
- `situation-room/external-signature`: a signing provider reporting its own transaction establishes a fact; a provider report of what the customer *intends* would be a claim.
- `situation-room/machine-failure`: "the machine stopped" is an authoritative observation; "spindle problem" is a claim; "the bearing is failing" is a stronger claim needing different evidence. Three things, not one incident-truth field.
- `situation-room/order-change-refused`: we requested a date change; only the ERP's own report says what its record then holds. Our command carries no field for the resulting state.
- `ledger-lab/i5-duplicate-payment`: the bank established that money moved and has no standing about which of our receivables it discharges; an application may not carry EXTERNAL_OBSERVATION.
- `ledger-lab/i2-disputed-line`: the customer is authoritative that they said something; which of *our* billed items their words are about is our domain, and the lab refuses to let their words place themselves. The lab also **declined to apply the grant half of the rule**: whether the customer has standing over what arrived at its own dock "is not something this scenario settles", so the assertion is recorded as an EXTERNAL_REPORT whose truth stays open. This scenario witnesses the refusal direction and withholds judgement on the grant, which is evidence about the rule's limits as much as for it.

## Observable consequence

A field named `customerWasClosed` cannot exist; `driverReportedReason` can. An attribution constructed with EXTERNAL_OBSERVATION is refused. A view shows "Ana reported CUSTOMER_CLOSED; two sources agree, one disagrees, unresolved", never "the customer was closed".

## Invariants

- No persisted field asserts a fact about the world without naming its source.
- An assertion beyond the source's standing carries claim standing, not fact authority.
- The rule holds in both directions across the organisation's boundary.

## Deliberate negative space

- No universal trust hierarchy. Not "the ERP is more trustworthy than the driver".
- No collapsing of observation, claim and diagnosis into one status.
- No wrapping of an authoritative external report in a claim, and no treating of a report about someone else as a fact.
- No third source of standing written into the rule. Conferred standing (below) is recorded as unwitnessed, not added.

## Evidence concentration

Two unrelated corpora, six scenarios, six witness families, and the symmetry was found independently: Situation Room stated it as D-23 about third parties asserting into our world; ledger-lab derived CP-1 about our standing over our own subjects and only then noticed it was the same exclusion. Three of the four Situation Room witnesses are designed stories.

## Known limitations

- **Conferred standing is unwitnessed and, in institutional domains, the main road.** Courts, auditors, notaries, certification bodies, examiners and physicians are authoritative about other parties' state because a law, contract or role confers it. A judgment that A is liable is not A's claim and not the court's observation; a diagnosis is authoritative for the record although the patient owns the body. The rule's escape hatch ("unless another rule establishes stronger authority") is the whole of what the corpus says about this. Recorded in `corpus/negative-space.md` and as Q16. Do not write "own, observe or conferred" into a model until a scenario forces the third.
- **Self-assertion is not always authoritative.** In adversarial or regulated domains a party's report about its own state is the least trusted evidence (a defendant's account, a supplier's self-declared conformity). The rule grants authority over what a source owns; the corpora never met a domain that withholds it.
- **The rule presupposes a first person.** "Owns", "observes", "another party" and "our domain" need an organisation with a boundary. A court register or a marketplace records mostly third parties' propositions and has no "ours"; see "Assumptions the corpora share" in `corpus/negative-space.md`.
- Whether D-23 and CP-1 are one rule or two is recorded as open question Q3, narrowed by I-7 but not settled here.

## Classification

CORE, medium confidence, for "authority is contextual to the proposition and an assertion beyond standing is a claim". It decided the recorded shape in a logistics dispute, a signing workflow, a machine incident and three billing stories. EARNED LIBRARY for the two-source enumeration (own, observe) as the corpora exercised it. Confidence was high before the adversarial review of 2026-09-12; it is medium because one witness withheld the grant and because the enumeration is known to be incomplete for institutional domains. It is a rule, not a type, and belongs in the modelling principles rather than in code alone.

## Sources

- `ecosystem-lab/AGENTS.md`, "The source-domain rule (D-23)" and "Observation, claim and diagnosis are three things"
- `ecosystem-lab/src/execution/claim.ts`; `ecosystem-lab/src/atlas/pages/semantics.ts`
- `ledger-lab/AGENTS.md`, "CP-1 · Placement requires standing"; `ledger-lab/src/billing/application.ts`; `ledger-lab/src/dispute/attribution.ts`; `ledger-lab/src/dispute/events.ts` (the withheld grant)
- `docs/adversarial-review-2026-09-12.md`, section 3.5
