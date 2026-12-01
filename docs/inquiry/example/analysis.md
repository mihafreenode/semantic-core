# Inquiry

*What was understood, inferred, found and left open; then the answer with its grounding*

What changed between the two retention schedules?

> Groundings: ASKER, only the asker's word bears on it; KNOWLEDGE, domain meaning from Semantic Core and nothing from the target; TARGET, evidence from the corpus or the supplied material; INFERENCE, nothing bears on it; UNRESOLVED, contradicted or one side of an open conflict. Standings are the reconnaissance machinery's: DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED, CONTRADICTED.

> Nothing here is a determination. Knowledge establishes what a term means or what a source expects, never what the target does; an absence of evidence is an open question, not a finding; conclusions that need professional judgement stay with the person the inquiry was prepared for.

## What was understood

Every proposition the inquiry holds, with the standing the evidence gives it and where that evidence comes from. A standing is derived from bearings and never written; a grounding is derived from the standing and the parties of the evidence. DOMAIN is what a term means or a source expects; TARGET is what this corpus says or this organisation does.

| id | scope | proposition | standing | grounding | supported by |
| --- | --- | --- | --- | --- | --- |
| `NEW` | TARGET | The new schedule specifies eight calendar months. | DEMONSTRATED | TARGET | the target |
| `OLD` | TARGET | The old schedule specifies twelve calendar months. | DEMONSTRATED | TARGET | the target |
| `SHORTER` | TARGET | The specified retention period is shorter in the new schedule. | UNSUPPORTED | INFERENCE | nobody |

Concepts the propositions are about:

- Retention schedule (Schedule)

Analyst conclusion SHORTER. Rationale (authored, not verified): Compare the stated durations: eight is less than twelve. This assumes the schedules concern the same record class and starting event; it does not establish their legal force or actual retention practice.

The recorded premises have support; the reasoning is not mechanically verified.

Premise OLD: The old schedule specifies twelve calendar months.; DEMONSTRATED; evidence from the target

Premise NEW: The new schedule specifies eight calendar months.; DEMONSTRATED; evidence from the target

## What remains uncertain

- No open question is recorded. Either everything material is established, or nothing was asked; the answer below says which.

## What was done to find out

Each procedure (a retrieval query, a verification step) has a purpose and names what it is for. A procedure that found nothing yields a SEARCH record with what it searched. A procedure is superseded when the question it was for is answered or the interpretation it was to test is contradicted.

- No procedure is recorded: nothing has been retrieved or verified yet.

## What was found

Evidence by party. What the asker supplied is a person's word; what knowledge supplies establishes domain meaning; only what the target supplied establishes a fact about the target.

### From the asker

No system role is placed with the asker.

- Nothing from the asker is recorded.

### From knowledge

No system role is placed with knowledge.

- Nothing from knowledge is recorded.

### From the target

Roles: archive.

- `E-NEW` OBSERVATION archive/Schedule/new @ 2 -- Retain for eight calendar months.
  - provenance: archive/Record/new; method OBSERVED; captured 2026-11-30T09:00:00.000Z
- `E-OLD` OBSERVATION archive/Schedule/old @ 1 -- Retain for twelve calendar months.
  - provenance: archive/Record/old; method OBSERVED; captured 2026-11-30T09:00:00.000Z

## Where the evidence disagrees

- No disagreement is recorded.

## The answer, grounded

Answers reproduce canonical propositions with separate derived qualifications. This checks reference and wording, not truth, entailment or causal validity.

- `SHORTER` Canonical proposition: The specified retention period is shorter in the new schedule.
  - Qualification: Analyst inference from recorded premises; the reasoning is not mechanically verified.
  - UNSUPPORTED; grounding INFERENCE: an analyst conclusion; premises are traced separately and confer no standing.
  - nothing bears on it
  - Analyst conclusion SHORTER. Rationale (authored, not verified): Compare the stated durations: eight is less than twelve. This assumes the schedules concern the same record class and starting event; it does not establish their legal force or actual retention practice.
  - The recorded premises have support; the reasoning is not mechanically verified.
  - Premise OLD: The old schedule specifies twelve calendar months.; DEMONSTRATED; evidence from the target
  - Premise NEW: The new schedule specifies eight calendar months.; DEMONSTRATED; evidence from the target

## Trace

Claim, the proposition it states, its grounding, the evidence that bears on it with whose it is and what it licenses, the procedure that yielded the evidence, and the question the procedure was for. Read backwards from any sentence of the answer.

| claim | qualification | proposition | grounding | evidence | via | for question |
| --- | --- | --- | --- | --- | --- | --- |
| Canonical proposition: The specified retention period is shorter in the new schedule. | Analyst inference from recorded premises; the reasoning is not mechanically verified. | `SHORTER` | INFERENCE | nothing bears |  |  |

Analyst conclusion SHORTER. Rationale (authored, not verified): Compare the stated durations: eight is less than twelve. This assumes the schedules concern the same record class and starting event; it does not establish their legal force or actual retention practice.

The recorded premises have support; the reasoning is not mechanically verified.

Premise OLD: The old schedule specifies twelve calendar months.; DEMONSTRATED; evidence from the target

Premise NEW: The new schedule specifies eight calendar months.; DEMONSTRATED; evidence from the target

Analytical premises are not direct evidence for the conclusion.

SHORTER: UNSUPPORTED; grounding INFERENCE: an analyst conclusion; premises are traced separately and confer no standing.

| id | proposition | standing | grounding | evidence | via | for question |
| --- | --- | --- | --- | --- | --- | --- |
| OLD | The old schedule specifies twelve calendar months. | DEMONSTRATED | TARGET | E-OLD (the target, OBSERVATION, demonstrates) |  |  |
| NEW | The new schedule specifies eight calendar months. | DEMONSTRATED | TARGET | E-NEW (the target, OBSERVATION, demonstrates) |  |  |

---

Generated from the inquiry record by semantic-core. Where this page and the record disagree, the record wins; regenerate the page rather than editing it.

Rendered from model `sha256:8403a816ccc2868d6449ee5107627852523089c6ccbc432e1d4c6182c25f0359` by an unpinned semantic-core tree.
