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

## 6. A second batch of hypotheses

Added 2026-12-28, from the owner: ten further blind spots observed across projects, and one overarching question. Assessed in a brief pass against evidence already held. **No new source was fetched.** Examples cite the incrementality research record by id (only sources whose quotation was checked on the raw page) or name a record of this repository. Everything not so cited is conjecture and is marked. The admission test of section 1 is unchanged, and none of these passes it yet: criterion 1, an observed omission by an agent, is recorded nowhere here.

| hypothesis | disposition | evidence at hand | what is conjecture |
| --- | --- | --- | --- |
| **Compositional correctness.** Which guarantees survive when individually correct components are combined? | **retained** as its own candidate | a maintained view and a dump tool, each correct, together lose what maintains the view (S21); an upgrade tool and replication (S25); an accelerator and history rewriting, resolved by switching the accelerator off (S45); declared inputs and a shared cache (S9) | that agents miss it; every example was collected for another question |
| **Semantic drift across boundaries.** Does information keep its meaning across languages, representations, protocols and implementations? | **retained, probably not here** | one term, two behaviours: a "materialized view" that is fully recomputed (S20) and one that is an insert trigger (S34); a column whose identity is its name in one format and an id in another (S35); this repository's terminology assessment (thirty-one collision terms) | that it is an architectural concern at all; it is close to what the modelling skill exists for, and may belong there as a question about perspectives |
| **Negative knowledge.** What entitles the system to conclude that something does not exist or did not happen? | **consolidated** into evidence completeness, as its sharpest question | a cache that cannot tell that a new file now exists (S8); a reader that can miss deletions (S27); this repository already requires every conclusion from absence to name what it closed | nothing new; the rule exists here for models and evaluations, not yet for running systems |
| **Decision reproducibility.** Could today's decision be explained and reproduced years later? | **retained**, thin | state refused when its producing version differs (S3); a verify mode whose own comment says reproducibility "may be unrealistic in some cases" (S5); history whose removal ends recomputation (S48, S27); this repository's rule that a decision is judged against what was visible | most of it; the examples show that reproduction can become impossible, not that designs forget to ask |
| **Cost of assurance.** Can the promised guarantees be economically established and maintained? | **consolidated**: it is the economic side of evidence completeness, and already part of the incrementality guidance | a compiler that "can't currently afford to verify every hash" (S2); a full verification "very time consuming" and so not the default (S40, S38); verification several times slower (S19) | whether it stands apart from the two places it already lives |
| **Human intervention and exceptional paths.** How are legitimate overrides, corrections and exceptions represented, authorised and evidenced? | **retained**, thin | an explicit opt-in to dropping state on restore (S30); a rule change that needed a one-off authorised upgrade pass (S41); this repository's corrections that supersede and never overwrite | nearly all; the sources show that override switches exist, and say nothing of how their use is authorised or evidenced |
| **Observability of correctness.** How would a running system be detected becoming semantically wrong while operationally healthy? | **retained; the best supported of the ten** | a type checker wrong for about five years with every run succeeding (S51); a compiler bug that predated the check which exposed it (S1); maintained results said to drift (S33, S52); a consistency check that exists and is off by default (S18); a view that knowingly diverges (S34) | that it is separate from evidence completeness; the distinction offered is that this one is about detection while running |
| **Independence of verification.** Could the verification mechanism share the mistake it is meant to detect? | **consolidated** into evidence completeness, kept as a named question | a differential harness whose oracle is a different mode of the same tool (S53); this repository's records: agreement discounted for shared upstream, issuer and template, model judges measured not to be independent, and two scenarios of one builder counted as one family | nothing essential; it is a rule here already and the candidate is its application to a system's own checks |
| **Design for disappearance.** Can users retain, interpret, verify and migrate their information after the software, vendor or infrastructure is gone? | **consolidated** as the limiting case of recoverability: the failure is the provider | a node that can no longer recompute what it holds (S48); a restore that needs a tool-specific step the data does not carry (S21) | almost all; no source here was read for it. It is the candidate most in need of its own evidence |
| **Change amplification.** How much must change when one business assumption changes? | **not retained as a concern** | a type change that rewrites a table (S26); identity by id making evolution a metadata change (S35); a language feature removed to make a capability tractable (S12) | that it is a blind spot. As stated it is modifiability, which is textbook material and what agents already reason about; the narrower part that recurred is covered by "the rule changes while old data remains" and by one-way doors |

**The overarching question.** *What assumptions make this architecture correct, and what happens when those assumptions cease to hold?* Evidence that good designs state theirs: an incremental stream applies only if the receiver's latest snapshot matches (S44); a selector "requires a static dependency graph" (S55); a file is "assumed unchanged" (S40); only version N+1 is accepted (S50). Each written concern would be this question made specific. Recorded as a candidate opening line for the router, **not adopted**: on its own it is general enough to be answered without changing a design, which is what criterion 2 guards against.

**After consolidation**, the candidates fall into four groups. This is an observation about the list, not a taxonomy, and is not to be built on:

- *time and change*: incrementality, temporal identity, the rule changing while old data remains, one-way doors, decision reproducibility;
- *failure and continuation*: recoverability (with design for disappearance), liveness and convergence, resource bounds (with blast radius);
- *knowing*: evidence completeness (with negative knowledge, independence of verification, cost of assurance, evidence at the wrong scale), uncertainty (with silent defaults), observability of correctness;
- *combination and boundary*: compositional correctness, semantic drift, human intervention.

One thing the grouping shows: the *knowing* group restates, for a running system, rules Semantic Core already holds for models. If a second concern is ever written from that group, it should begin from those rules and add only what a running system changes.

**Status.** Further work on any of this waits for a real project that meets the problem; it will be researched then.

## 7. Continuity, residency and convergence

Added 2026-12-28. Further owner-supplied observations from an in-development system were handled **inside the incrementality concern**, not as new concerns; the evidence is in section 10 of the research record. They touch four candidates above, and are the first project need recorded for any of them:

- **temporal identity**: "is this the same source, the same incarnation of it" turned out to be the first of five facts that make up continuity. An epoch or timeline mark is the clearest independent example of the candidate's question.
- **liveness and convergence**: recovery that keeps its progress and never catches up is a convergence failure with no safety violation. This candidate now has independent examples where it had almost none.
- **resource bounds**: resident state growing with history is a bound on one component, without contention. The candidate's own question, about competition for shared resources, is still unexamined, except that recovery throughput must be measured under shared load.
- **recoverability**: unchanged; the continuation invariant still lives in incrementality.

If any of these is later written as its own concern, the material in incrementality sections 3 and 7 is where it would start from, and should move, not be copied.

Later the same day, two further observations, on kinds of ordering and on what a frontier asserts, were also placed inside incrementality (research record, 10.8). They are the strongest material so far for **temporal identity**, since they turn on incarnation and on the identity of an operation as distinct from its position, and the kinds of order touch **compositional correctness**. No candidate was added.

A further round (research record, 10.9) adds project evidence to three candidates, still without writing any of them:

- **uncertainty**: an operation whose outcome cannot be established must be answered as unknown, neither applied nor refused, and a retry with the same identity must converge. This is the first project need recorded for the candidate.
- **evidence completeness**, in a form not listed before: *when may evidence be retired or superseded?* A record that overwrites itself can erase the trace of the fault it existed to detect. It could equally sit under recoverability.
- **compositional correctness**: one logical writer built from several producers has the authority of one and the ordering of many. Each part is correct and the inference across them is not.
