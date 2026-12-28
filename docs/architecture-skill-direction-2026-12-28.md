# Architecture skill: direction and candidate backlog

Date: 2026-12-28. **Direction note and backlog.** AI-generated, human-directed. Nothing here is adopted guidance. The candidates are the owner's hypotheses and this record's own, recorded so they are not lost; none has been investigated. Incrementality is the one concern written and remains the priority.

## 1. Direction

The skill is not an architecture textbook and does not teach techniques a capable coding agent already knows. It collects **questions such an agent systematically fails to ask without prompting**, where asking would have changed its first design. The objective is a small, evidence-informed set that improves that first design at minimal cost in context and execution.

That sets what a concern is and how the skill should grow.

**A concern is a blind spot, stated as a question.** Each of the owner's candidates already has the right form: a single question that a design either answers or visibly has not.

**Admission test.** A candidate becomes a written concern when all three hold:

1. *Observed omission.* A capable agent left the question unasked in designs for at least two unrelated systems, and the omission mattered. This is evidence about agents, and none of it is recorded in this repository yet; see section 4.
2. *It changes the design.* Asking it at design time alters a decision that is expensive to alter later. A question whose answer is always "handle errors properly" does not qualify.
3. *Independent support.* Unrelated projects show the failure or the remedy, read from their own material, with counterexamples looked for.

**Shape of a concern**, taken from the first one: an opening question; a short list of review questions; the obligations kept apart from techniques; when the concern legitimately does not apply; what it rests on, by kind of evidence. Detailed evidence lives in a separate record, not in the skill.

**Cost.** The router stays one screen. If concerns are adopted, the router carries one opening question each, about ten lines in all, and a concern's file is loaded only when its question bites. A concern that needs more than roughly two hundred lines is two concerns or a textbook.

**No taxonomy is adopted.** The candidates overlap, as section 3 shows. Merging or splitting them is decided when one is written, by what its evidence turns out to be about.

## 2. Candidate backlog

Examples cite the sources of `docs/design-for-incrementality-research-2026-12-28.md` by id. They were collected for another question and are kept here because they were convincing; they are not an investigation of the candidate. "Owner observation" is the measurement in section 5 of that record.

| candidate | opening question | convincing examples met so far | status |
| --- | --- | --- | --- |
| **Incrementality** | What happens after an operation succeeds ten million times? | the whole research record | written |
| **Evidence completeness** | Does the evidence actually establish the reported conclusion? | a default check that does not read the data it reports on (S38); a connectivity check under which blob corruption "will not be detected at all" (S45); chain validity checked by one tool and intactness by another (S23); tests that pass at small history sizes (owner observation) | hypothesis |
| **Temporal identity** | Is this still the same entity, incarnation, revision, execution or ownership context? | operator state keyed by generated position, unusable after a reordering (S30); a reused column name un-deleting a column (S35); persisted state from another compiler version (S3); a proof result about "an earlier version of that task" (S54); a stream applicable only if the receiver's latest snapshot is the one it was cut from (S44) | hypothesis |
| **Recoverability** | Can the system recover using only what survives the failure? | deduplication state lost with the trimmed log (S28); a view restored without what maintains it (S21); an upgrade that keeps data and drops slots (S25); an incremental chain unusable once its full backup is gone (S43); a pruned node that cannot recompute locally (S48) | hypothesis; best supported after incrementality |
| **Liveness and convergence** | Can a safe system nevertheless become permanently stalled, or oscillate? | every retry restarting reconstruction from zero under a fixed deadline (owner observation) | hypothesis; almost no independent evidence collected |
| **Uncertainty** | What may the system conclude when evidence is incomplete or an outcome is unknown? | "Resetting the sequence number is fundamentally unsafe" when state is unknown (S28); a consumer that resets to the latest position when its offset is gone (S29); a file "assumed unchanged" (S40); a snapshot usable now and validated in the background (S49) | hypothesis |
| **Resource bounds** | What happens when individually reasonable operations compete for shared resources? | one oversized unit stopping a host from serving any unit (owner observation); retained state that must hold "all emitted rows" (S31) | hypothesis; little independent evidence collected |
| **Actual usability** | (owner's; partly addressed by an existing trial) | none here | not assessed in this record |

## 3. Overlaps and distinctions

- **Incrementality and recoverability** share the finding that *a verified result is not a verified basis for continuing*. It was met while researching incrementality and is carried there as the continuation invariant. It is about what survives and can be resumed, so its natural home is recoverability; if that concern is written, the invariant should move or be shared, not duplicated.
- **Incrementality and temporal identity.** The preconditions of reuse (same source, same rule version) are identity over time. Temporal identity is wider: ownership, fencing and incarnation matter where nothing is reused.
- **Incrementality, liveness and resource bounds** meet in the owner observation: a history-proportional start-up (incrementality), a retry that cannot make progress (liveness), one unit starving the rest (bounds). One incident, three questions; that argues for keeping them as separate questions and against reading the incident as evidence for all three.
- **Evidence completeness and uncertainty** are two halves. The first asks what a conclusion rests on; the second asks what may be done when it rests on too little. They may be one concern. Both restate, for a running system, what Semantic Core already requires of a model: evidence is not truth, and uncertainty is preserved. A concern is worth writing only for what the architecture adds: what the system's own checks, health reports and "verified" marks establish, and what it does on a timeout, where the outcome is unknown and neither success nor failure.
- **Liveness and resource bounds** are both about a system that is correct and does not serve. They differ in cause: a liveness failure needs no contention.

## 4. Blind spots this record adds, as hypotheses

Proposed independently, on the strength of what the incrementality research ran into. None investigated.

- **One-way doors.** *Which decisions cannot be undone, and are they being made knowingly?* The review question added to incrementality, "which decisions made today would make this impossible later", is not specific to incrementality: pruning that can only be reversed by a full re-download (S48), one kind of receive that forecloses another (S44), a language feature removed to make a later capability tractable (S12).
- **The rule changes while old data and old participants remain.** *What happens to everything established under the previous rule, format or version?* A later rule turning accepted records into "garbage or an attack" (S41); a schema change that backfills nothing (S33); a type change that rewrites the table (S26). It may belong inside temporal identity or migration; it recurred often enough to list.
- **Silent defaults.** *What does the system do, by default, when it cannot do what was asked?* A reset to latest (S29), a column left out (S33), a slot "silently ignored" (S25). Probably a part of uncertainty; listed because the failure is in the default, not the design.
- **Blast radius.** *Whose failure decides whose availability?* The owner observation; a poisoned shared cache that cannot be repaired selectively (S9). Probably a part of resource bounds.
- **A copy becoming the record.** *Which state is the authority, and can a derived store overrule it?* An accelerator switched off when it cannot be trusted (S45); a view that knowingly diverges from its source (S34). Currently one obligation inside incrementality; a Semantic Core principle already, for models.
- **Evidence at the wrong scale.** *At what size, age and concurrency was this shown to work?* Possibly the form evidence completeness takes for a design's own tests.

## 5. What is missing, and a suggested order

**The central claim is unmeasured here.** That capable agents systematically fail to ask these questions is the owner's observation across projects. This repository holds no record of it. Before a second concern is written, the cheapest useful experiment is the one this repository already runs for other questions: give the same design brief to blind agents with and without a short card of opening questions, and record which questions each design answers, which it never raises, and whether the card changed a decision. That measures the blind spot and the cost of the remedy together, and would show which candidates are worth a module.

**Suggested order after incrementality**, if the experiment supports it: recoverability, because the research already holds its strongest finding and several independent examples; then temporal identity, for the same reason. Liveness and resource bounds have almost no independent evidence collected and would need their own research first.

**Not to do:** write the remaining modules, adopt the list as a taxonomy, or grow the router before a concern is admitted.
