---
id: capability-required-vs-enhances
title: A scenario declares what it requires and what merely enriches it; not claimed, unavailable and not supported are different answers
shape: mechanism
classification: OPINIONATED_PACK
confidence: medium
witnesses:
  - situation-room/agent-cannot-finish
  - situation-room/order-change-refused
  - situation-room/supplier-eta-corrected
  - situation-room/machine-reverse-impact
related:
  - kinds-of-absence
  - silence-is-the-product
sources:
  - ecosystem-lab/src/integration/fit.ts
  - ecosystem-lab/src/integration/capability.ts
---

## Shape

A capability is a business question, not an endpoint (`crm.account.tier`, never `GET /v7/accounts/{id}`). A connector profile claims names at a contract version; meaning lives in the registry once. A scenario declares needs at two levels: REQUIRED (without it the story is impossible or dishonest) and ENHANCES (without it the story is still true, with a thinner picture). `fitOf(scenario, profiles)` yields FULLY_SUPPORTED, REDUCED_CONTEXT or UNSUPPORTED and lists missing-required, missing-optional and *unavailable* separately. Conformance is per claimed capability, never a percentage.

## Meaning

The test for REQUIRED is one question: if this capability disappears, does the scenario stop being truthful, or merely know less? Marking something REQUIRED because the fixture contains its value is the failure mode. "Nothing here can tell you" sends somebody to buy an integration; "not right now" sends them to try again after lunch; and the two look identical to a caller who gets nothing back. Every published vocabulary needs a defined reading for a value an old reader has never seen, and unknown never means the reassuring thing.

## Witnesses

- `situation-room/agent-cannot-finish`: requires nothing at all, because it is *about* not finding out; an outage is reported by the connector with a reason and a start and is kept apart from a missing capability.
- `situation-room/order-change-refused`: requires `erp.order.requestDeliveryDateChange`; a connector that cannot ask gives us nothing to be refused, and the scenario does not exist without it.
- `situation-room/supplier-eta-corrected`: requires `supply.material.eta`, the fact the whole story is about.
- `situation-room/machine-reverse-impact`: requires the first planning edge; without it the chain cannot start and the only honest output is that the analysis could not be done.

## Observable consequence

A scenario's fit against a thin estate reads "reduced context" with the enriching capabilities named, not "unsupported". An outage counts against running now and is reported so nobody raises a purchase order to fix a restarting service. A conformance harness would generate tests per claimed capability, never a percentage.

## Invariants

- Capabilities are semantic names; no vendor appears anywhere in the chain.
- A profile claims names, not meanings.
- Unknown values in PUBLIC vocabularies read the conservative way: not available, not claimable, no authority, REQUIRED.

## Deliberate negative space

- No ALTERNATIVE need level until a scenario offers two routes to one knowledge.
- No capability `kind` (read, command, feed) until a harness or an allowance needs it.
- No health checking or probing: an outage is something the connector tells us.
- No canonical field schema; promote meaning, not fields.

## Evidence concentration

One corpus, four scenarios, all about integrating with business systems. ledger-lab has no connectors. This is the heart of Situation Room's integration worldview.

## Known limitations

- The registry conflates reads, commands and feeds under one shape, and the source records this as a standing finding rather than a defect.
- Version compatibility versus capability compatibility is stated as two axes and exercised thinly.

## Classification

OPINIONATED PACK ("integration"), medium confidence. Coherent, tested against four scenarios, and clearly a stance about how to integrate (progressive, truthfully partial, per-capability conformance) that a different product would encode differently. Relevant to semantic-core's own "capability fit" pages, where the REQUIRED/ENHANCES question transfers directly to "which perspectives can this model honestly produce".

## Sources

- `ecosystem-lab/src/integration/fit.ts`, `capability.ts`, `registry.ts` headers
- `ecosystem-lab/AGENTS.md`: "Partial integration is a first-class condition"; "Published vocabularies, and what an old reader does with a new value"; "Conformance is per capability, never a percentage"
