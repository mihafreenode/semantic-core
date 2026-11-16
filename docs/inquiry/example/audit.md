# Inquiry

*What was understood, inferred, found and left open; then the answer with its grounding*

Prepare a review of a rental depot's inspection of returned equipment for April to June, against the depot's own returns procedure and the care code the depot says it follows.

> Groundings: ASKER, only the asker's word bears on it; KNOWLEDGE, domain meaning from Semantic Core and nothing from the target; TARGET, evidence from the corpus or the supplied material; INFERENCE, nothing bears on it; UNRESOLVED, contradicted or one side of an open conflict. Standings are the reconnaissance machinery's: DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED, CONTRADICTED.

> Nothing here is a determination. Knowledge establishes what a term means or what a source expects, never what the target does; an absence of evidence is an open question, not a finding; conclusions that need professional judgement stay with the person the inquiry was prepared for.

## What was understood

Every proposition the inquiry holds, with the standing the evidence gives it and where that evidence comes from. A standing is derived from bearings and never written; a grounding is derived from the standing and the parties of the evidence. DOMAIN is what a term means or a source expects; TARGET is what this corpus says or this organisation does.

| id | scope | proposition | standing | grounding | supported by |
| --- | --- | --- | --- | --- | --- |
| `P-ALL-RECORDED` | TARGET | Every return in April to June has a recorded inspection. | CONTRADICTED | UNRESOLVED | nobody |
| `P-APPLIES` | TARGET | The care code applies to the depot's returned equipment. | CLAIMED | ASKER | the asker |
| `P-EXPECT` | DOMAIN | The care code expects returned equipment to be inspected before re-rental and the inspection to be recorded. | ASSERTED | KNOWLEDGE | knowledge |
| `P-PROC` | TARGET | The depot's returns procedure requires every returned item to be inspected before re-rental. | ASSERTED | TARGET | the target |
| `P-RECORDED` | TARGET | Eighteen of the twenty returns sampled from April to June have a signed inspection line in the inspection log. | DEMONSTRATED | TARGET | the target |
| `P-RECORDED-PERIOD` | TARGET | Inspections of returned items were recorded in the inspection log throughout April to June. | UNSUPPORTED | INFERENCE | nobody |
| `P-RETAINED` | TARGET | Inspection records are retained for the period the returns procedure requires. | UNSUPPORTED | INFERENCE | nobody |
| `P-TRAINED` | TARGET | Inspectors are trained for the return inspection. | CLAIMED | TARGET | the target |

Concepts the propositions are about:

- Care code, clause 4.2 (CareCode): a fictional code of practice for rented equipment
- Rental depot (Depot)
- Inspection log line (InspectionRecord)
- Inspector (Inspector)
- Inspection of returned equipment (ReturnInspection)

## What remains uncertain

- `Q-APPLIES` Is the depot bound to the care code, and by what: a contract, a licence, or its own declaration?
  - about: CareCode, Depot, P-APPLIES
  - who or what could settle it: the depot's contract or licence terms (record), or the engagement letter
  - exposed by: E-SCOPE
- `Q-TWO` Why do two sampled returns lack an inspection line: not inspected, recorded elsewhere, or not yet re-rented?
  - about: P-ALL-RECORDED, InspectionRecord
  - who or what could settle it: the depot manager (interview) and the rental history of the two items (system evidence)
  - exposed by: E-LOG-SAMPLE
- `Q-RETENTION` How long are inspection records retained, and is the oldest retained record consistent with that?
  - about: P-RETAINED, InspectionRecord
  - who or what could settle it: the retention schedule (record) and the oldest retained log (inspection)
- `Q-TRAINED` Were the inspectors who signed the sampled lines trained before signing?
  - about: P-TRAINED, Inspector
  - who or what could settle it: training records for the named inspectors (record)
  - exposed by: E-INTERVIEW

## What was done to find out

Each procedure (a retrieval query, a verification step) has a purpose and names what it is for. A procedure that found nothing yields a SEARCH record with what it searched. A procedure is superseded when the question it was for is answered or the interpretation it was to test is contradicted.

| id | purpose | for | procedure | yielded | status |
| --- | --- | --- | --- | --- | --- |
| `V-1` | SETTLE | question Q-APPLIES | Request the contract or licence clause naming the care code; failing that, record applicability as the depot's own declaration. | nothing recorded | current |
| `V-2` | EVIDENCE | proposition P-ALL-RECORDED | Reconcile the returns register against the inspection log for April to June; sample signed lines. | E-LOG-SAMPLE | current |
| `V-3` | SETTLE | question Q-TWO | Interview the depot manager about the two returns; pull the rental history of both items. | nothing recorded | current |
| `V-4` | EVIDENCE | proposition P-RETAINED | Request the retention schedule; inspect the oldest retained inspection log. | nothing recorded | current |
| `V-5` | TEST | proposition P-TRAINED | Inspect training records for the inspectors named on the sampled lines. | nothing recorded | current |

## What was found

Evidence by party. What the asker supplied is a person's word; what knowledge supplies establishes domain meaning; only what the target supplied establishes a fact about the target.

### From the asker

Roles: reviewer.

- `E-SCOPE` TESTIMONY reviewer/Note/scope -- The depot states that it follows the care code; the review covers returns from April to June.

### From knowledge

Roles: knowledge.

- `E-CODE` DOCUMENTATION knowledge/Code/care-code-4.2 @ ed2 -- Returned equipment is inspected before it is rented again, and the inspection is recorded.

### From the target

Roles: depot.

- `E-INTERVIEW` TESTIMONY depot/Interview/depot-manager -- All inspectors completed the internal training before they were allowed to sign the log.
- `E-LOG-SAMPLE` OBSERVATION depot/Register/inspection-log-2026-Q2 @ 2026-06-30 -- Sample of 20 returns drawn from the returns register: 18 have a signed inspection line; 2 have none.
- `E-PROC` DOCUMENTATION depot/Procedure/returns-inspection-3 @ v3 -- Every returned item is inspected and the inspection signed in the log before the item is released for re-rental.

## Where the evidence disagrees

- No disagreement is recorded.

## The answer, grounded

Each sentence states one proposition; beneath it, the standing the evidence gives that proposition, its grounding, what bears on it by licence, and the roles it was read at. The reconnaissance stance on which standings propagate as accepted meaning is not used here: an inquiry propagates nothing.

- `P-EXPECT` The care code expects returned equipment to be inspected before re-rental and the inspection recorded.
  - ASSERTED; grounding KNOWLEDGE: knowledge about the domain, nothing from the target.
  - asserts: E-CODE
  - read at knowledge
- `P-APPLIES` That the care code binds the depot rests on the depot's own statement as relayed by the reviewer; it is not settled.
  - CLAIMED; grounding ASKER: the asker's word and nothing else.
  - claims: E-SCOPE
  - read at reviewer
- `P-PROC` The depot's returns procedure, as written, requires every returned item to be inspected before re-rental.
  - ASSERTED; grounding TARGET: evidence from the target.
  - asserts: E-PROC
  - read at depot
- `P-RECORDED` A sample of twenty returns showed signed inspection lines for eighteen.
  - DEMONSTRATED; grounding TARGET: evidence from the target.
  - demonstrates: E-LOG-SAMPLE
  - read at depot
- `P-RECORDED-PERIOD` That inspections were recorded throughout April to June is not established by a sample of twenty; the reconciliation of the returns register against the log would show it.
  - UNSUPPORTED; grounding INFERENCE: an inference nothing bears on.
  - nothing bears on it
- `P-ALL-RECORDED` That every return was inspected is contradicted by the sample: two returns have no inspection line, and the reason is unresolved.
  - CONTRADICTED; grounding UNRESOLVED: contradicted by citable evidence.
  - contradicted by: E-LOG-SAMPLE
  - read at depot
- `P-RETAINED` Retention of inspection records is not established; nothing supplied bears on it.
  - UNSUPPORTED; grounding INFERENCE: an inference nothing bears on.
  - nothing bears on it
- `P-TRAINED` Inspector training is claimed by the depot manager and not yet evidenced by a record.
  - CLAIMED; grounding TARGET: target evidence that only claims (a person's word).
  - claims: E-INTERVIEW
  - read at depot

Not established, and said so:

- Is the depot bound to the care code, and by what: a contract, a licence, or its own declaration? (the depot's contract or licence terms (record), or the engagement letter)
- Why do two sampled returns lack an inspection line: not inspected, recorded elsewhere, or not yet re-rented? (the depot manager (interview) and the rental history of the two items (system evidence))
- How long are inspection records retained, and is the oldest retained record consistent with that? (the retention schedule (record) and the oldest retained log (inspection))
- Were the inspectors who signed the sampled lines trained before signing? (training records for the named inspectors (record))

## Trace

Claim, the proposition it states, its grounding, the evidence that bears on it with whose it is and what it licenses, the procedure that yielded the evidence, and the question the procedure was for. Read backwards from any sentence of the answer.

| claim | proposition | grounding | evidence | via | for question |
| --- | --- | --- | --- | --- | --- |
| The care code expects returned equipment to be inspected before re-rental and the inspection recorded. | `P-EXPECT` | KNOWLEDGE | E-CODE (knowledge, DOCUMENTATION, asserts) |  |  |
| That the care code binds the depot rests on the depot's own statement as relayed by the reviewer; it is not settled. | `P-APPLIES` | ASKER | E-SCOPE (the asker, TESTIMONY, claims) |  |  |
| The depot's returns procedure, as written, requires every returned item to be inspected before re-rental. | `P-PROC` | TARGET | E-PROC (the target, DOCUMENTATION, asserts) |  |  |
| A sample of twenty returns showed signed inspection lines for eighteen. | `P-RECORDED` | TARGET | E-LOG-SAMPLE (the target, OBSERVATION, demonstrates) | V-2 EVIDENCE |  |
| That inspections were recorded throughout April to June is not established by a sample of twenty; the reconciliation of the returns register against the log would show it. | `P-RECORDED-PERIOD` | INFERENCE | nothing bears |  |  |
| That every return was inspected is contradicted by the sample: two returns have no inspection line, and the reason is unresolved. | `P-ALL-RECORDED` | UNRESOLVED | E-LOG-SAMPLE (the target, OBSERVATION, contradicts) | V-2 EVIDENCE |  |
| Retention of inspection records is not established; nothing supplied bears on it. | `P-RETAINED` | INFERENCE | nothing bears |  |  |
| Inspector training is claimed by the depot manager and not yet evidenced by a record. | `P-TRAINED` | TARGET | E-INTERVIEW (the target, TESTIMONY, claims) |  |  |

---

Generated from the inquiry record by semantic-core. Where this page and the record disagree, the record wins; regenerate the page rather than editing it.

Rendered from model `sha256:58247c1017a168e486db67f7d3f9a20d37daae8317c3f4d43ae4ecaf9a29726b` by an unpinned semantic-core tree.
