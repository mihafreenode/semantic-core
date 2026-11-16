---
id: ledger-lab
title: ledger-lab (independent replication experiment)
location: the source repository, directory ledger-lab/ (untracked worktree files at extraction time, 2026-09-12)
domains: [invoicing, payments, disputes, credit-notes, payment-terms]
scenarios:
  - i1-half-paid-invoice
  - i2-disputed-line
  - i3-credit-note
  - i5-duplicate-payment
  - i7-changed-terms
families:
  - half-paid-invoice: i1-half-paid-invoice
  - disputed-line: i2-disputed-line
  - credit-note: i3-credit-note
  - duplicate-payment: i5-duplicate-payment
  - changed-terms: i7-changed-terms
---

# ledger-lab

A hypothesis-testing instrument with one hypothesis: that the Situation Room kernel (subject references, provenance, authority class and R1, the event envelope, expectations, concerns) is **business-general** rather than operational-planning-general. It fails if invoice stories cannot be told without importing an application concept or contradicting a kernel rule.

Its method is the reason it counts as an *independent* corpus here. Nothing in it imports from Situation Room; every bootstrap concept was hand-copied and re-justified against invoice stories, with the justification in the file header. Two copies that drift tell us which parts of the kernel were planning shapes wearing general names. A shared package would have hidden exactly that.

At extraction time it held **five** executable stories with 217 test cases and a mutation manifest per story (I-7 alone carries 29 mutations). The first extraction record said four stories and "a fifth world under construction without a test"; that was wrong, and the adversarial review of 2026-09-12 caught it. Each story is its own world builder, so each is its own witness family.

## Commands, in the source repository

```
cd ledger-lab
npm install
npm run check
npm run mutate mutations/i3.json
npm run lab -- i3 paid
```

## Scenarios

| id | title | what it is about |
| --- | --- | --- |
| `i1-half-paid-invoice` | EUR 48000 invoiced, EUR 20000 arrives inside terms, the date passes | expectation direction survives; **stored satisfaction contradicted**; no derived status word; R1 in a domain with no forecast |
| `i5-duplicate-payment` | a second payment quoting the same invoice | quoting is not belonging; placement requires standing; consequence is not arithmetic |
| `i2-disputed-line` | the customer contests one of three items | two concerns coexist on one subject; asserted is not established; prose naming an item is not an attribution; the lab **declines to decide** whether the customer has standing over its own dock |
| `i3-credit-note` | an agreed reduction that withdraws nothing | a counter-instrument is not a correction; historical truth vs current position; a derived summary of "the ways X can move" breaks when a way is added |
| `i7-changed-terms` | payment terms change after an invoice is issued; a relief amendment agreed on 20 March is recorded on 2 April | **three time dimensions** (recorded, effective, scope) that coincide only for a forward rule; `told` versus `nowDue`, both carried; outranked is not retired; placement over a class, derived at every reading and stored nowhere; a rule with no reason, a counterparty amending alone, two rules starting together, and a due moment with no rule behind it are all refused |

## What ledger-lab established about the copied kernel

Recorded as findings, not propagated as changes:

- Subject references, provenance, authority class with R1, the event envelope with its five origins, the identity/snapshot split of concerns and the projector contract survived five unrelated stories without contradiction. The concern *identity* is not identical: ledger-lab's has no `affects` and its key has three segments.
- The expectation's direction rule (a DEADLINE is ours to meet, a WAITING is somebody else's act we await) transferred without adjustment. Its **stored satisfaction did not survive**: an obligation settled by an accumulation forces a choice between two lies, so satisfaction is derived there.
- I-7 added a third time dimension the kernel already half-carried (`provenance.capturedAt` is recorded time) and one it did not (effective time), and gave `Expectation` a `basis: { rule, asAt }` because provenance answers a different question from "which rule made this the due date".
- `Attributed<T>`, `Knowledge<T>`, `Link`, `Claim`/`supports`, `Accountability` and the evaluation/observation pair were **not copied**, because no sentence in the stories became dishonest without them. That is evidence about their generality, in the negative direction.
- `ExternalCorrection` does not fit a credit note on three separate counts, and a terms amendment fits neither a correction nor a supersession. A shape that looked general was a shape for third parties withdrawing their own reports.
- Four stories arrived independently at one shape (an outside thing, our subject, an author with standing, a reason) and the lab deliberately left the four copies unmerged. They agree on the rule and disagree on nearly everything else.

## How to weigh this corpus

Its stories were chosen by an author who knew the kernel. Where a story **contradicted** the kernel (stored satisfaction, `ExternalCorrection`, `reducedBy`, `effectiveUntil`) that is strong evidence, because the author was trying to make the kernel survive. Where a story left a concept **unchanged**, that is weaker evidence, because a kernel-aware author picks stories the kernel can tell. It is independent in code and domain, not in authorship or intent.

ledger-lab remains authoritative for its own stories; Situation Room remains authoritative for what its concepts mean there.
