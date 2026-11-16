---
id: case-vs-concern
title: A case is work someone owns; a concern is attention a condition warrants; whether "case" is general is unresolved
shape: distinction
classification: UNCLEAR
confidence: medium
witnesses:
  - situation-room/external-signature
  - situation-room/machine-failure
  - ledger-lab/i2-disputed-line
related:
  - concern-identity-vs-evidence
  - expectation-direction
  - accountability-register-and-nobody
sources:
  - docs/design/operational-ecosystem/conceptual-reconstruction.md (B.4)
  - ecosystem-lab/src/cases/case.ts
---

## Shape

Two containers that look similar and never merge. Case: "what work is being done about this?", owned by a person or unit, created by rules, humans or routing, lifecycle open, in work, waiting, ready, decided, dispatched, closed; ends when the work is done. Concern: "does a human need to care right now?", raised by a perspective, lifecycle new, ongoing, worsened, improved, resolved; ends when the condition requiring attention is gone. Case owner and current responsibility are two fields.

## Meaning

One incident produces three lifecycles: the machine-interruption concern resolves when the machine is operational, the late-delivery concern resolves when the commitment is no longer threatened, and the maintenance case stays open until the service documentation arrives. The case borrows exactly five things from administrative procedure (assignment, owner distinct from current responsibility, waiting register, completeness of the incoming request, dependency on another party's consent) and nothing more.

## Witnesses

- `situation-room/external-signature`: a case with a completeness check, routing, an approval and a waiting on an external signer; Ana owns CASE-441 while the signer is currently responsible.
- `situation-room/machine-failure`: three lifecycles from one incident, the proof that case and concern cannot be one object.
- `ledger-lab/i2-disputed-line`: two concerns coexist on one bill and there is no case at all: nobody in an invoice dispute owns work in the model, and the story did not need one. A negative witness for the generality of Case.

## Observable consequence

A concern resolved leaves the case open; a case closed leaves a resolved concern's underlying fact untouched. "My inbox" uses current responsibility; "waiting" uses ownership.

## Invariants

- Concern lifecycle and case status advance independently.
- Case owner and current responsibility are two fields.
- An obligation is a subject and a case is context: two approvals on one case are two subjects.

## Deliberate negative space

- No `Incident` as a fourth container; an incident is a case.
- No full administrative procedure: five borrowed concepts, bureaucracy dropped.
- No generic workflow engine behind cases.

## Evidence concentration

Concern: two corpora (see `concern-identity-vs-evidence`). Case: one corpus, and one corpus that explicitly did without it. The case's routing, classification and completeness machinery is application-shaped and recorded as domain material.

## Known limitations

- Whether "work someone owns" is a general shape (present wherever obligations have insiders) or an operations-and-procedure shape is exactly what is unresolved.
- Situation Room's own trace found the case story does not trace, because its lifecycle happens by assembly rather than by recorded occurrences: the case is the least evented part of the corpus.

## Classification

UNCLEAR, medium confidence in the uncertainty. Concern is an earned library concept; Case may be one, may be an opinionated pack ("casework"), or may be domain. A third corpus in which work is owned (a repair shop, a claims department) would settle it; recorded as open question Q4.

## Sources

- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, B.4 "Register 3: Attention", D-8, D-17
- `ecosystem-lab/src/cases/*`; `ecosystem-lab/AGENTS.md`: "An obligation is a subject, and a case is context"
- `ledger-lab/AGENTS.md`, I-2 finding 10
