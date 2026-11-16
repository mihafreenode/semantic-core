# Stage 2 closure: the normative evaluation, frozen

Date: 2026-09-25. Subject: the closure of the stage 2 work that the blind review (`docs/normative-sources-stage-2-blind-review-2026-09-25.md`) and its blind repeat (`docs/normative-sources-stage-2-blind-repeat-2026-09-25.md`) left open, and the freeze of `src/normative/` for stage 3 to consume. This record is written after the repeat and beside it; the repeat is kept unchanged as the evidence of the state that was reviewed. Nothing here is a redesign, and stage 3 has not begun.

## 1. Starting state

- The blind repeat, by an agent with no part in the build, the reviews or the repairs, over its own worlds: B1 to B10 repeated, nine repairs confirmed, B5 partial, 0 P0, 0 P1, verdict **SAFE_TO_FREEZE_STAGE_2** with three P2 (N1, N2, N3) and seven P3 (D1 to D7) recorded as limitations.
- `npm run check` at that state: 41 test files, 515 tests. `npm run mutate:normative`: 73 mutations, 73 dead. `CALCULATION_VERSION`: `normative-evaluation/3`.
- Open from the blind review: C1 and C2 (P3) and eight surviving candidate mutations of its section 8 (C3, C4, C5, C7, C13, C14, C16, C17).

The accepted remaining work was N1, the B5/N2 decision, N3, C1 and C2, and the disposition of the eight candidates. Everything else recorded as open (the previous review's 2.9 to 2.17, the repeat's D1 to D7, Q58) stays open and is listed in section 8.

## 2. N1: every accepted displacer is listed

**As recorded.** `priority.displacedBy` was one string, overwritten in request order when more than one accepted PREVAILS in force set another expectation over the evaluation; the summary followed it; the digest did not.

**Repair.** `displacedBy` is a sorted list of every evaluation whose expectation an accepted PREVAILS in force sets over this one. None is ranked, none is chosen, and the order of the call plays no part: rivals are read in id order, the list is sorted, and the summary reads "displaced by EV-NIS-23, EV-THIRD". The digest covered the relations applied already; the reading now covers every displacer. The B7 sentence names all of them.

**Fixture.** `tests/normative/closure.test.ts`, N1: two displacers in two request orders give one list, one summary, one digest and one canonical output; one displacer and two digest apart. **Mutation.** BR-N1: keep the last displacer met.

## 3. B5 and N2: standing and coverage are two readings, by the owner's decision

**Decision.** Temporal coverage does not inherit the requirement's CONTRADICTED standing to make the words agree. Standing asks what the evidence record licenses about the term, and a contradiction is never weighed away. Coverage asks whether a route the term allows has observation coverage over the window. A contradicted branch contributes no coverage (B5, repaired); another branch may.

**Vocabulary review.** `TimeReading` already carries `reading`, `standing`, per-leaf coverage with each leaf's standing (a contradicted leaf reads CONTRADICTED there), and the covered periods; `Evaluation.requirement.standing` carries the standing. The representation can say both readings without a new state. What it could not do was say that they are two readings; so the repair is one qualification, and no state was added.

**Repair.** Where the requirement (or the population) is CONTRADICTED and the window is not NOT_COVERED, the evaluation carries: "Two readings, not one: the requirement is CONTRADICTED and the window is COVERED at DEMONSTRATED. Standing says what the record licenses about the term, and a contradiction is never weighed away. Coverage says whether a route the term allows has observations over the window, read over its leaves the record does not contradict: here T04. COVERED does not mean the requirement holds; nothing here says that." The header's time bullet says the same. No overall status word exists or was added.

**Fixture.** N2: ALTERNATIVE(T05 contradicted, T04 demonstrated and observed over the window) reads `requirement CONTRADICTED; window COVERED at DEMONSTRATED` with the sentence naming T04; a clean requirement, and a contradicted one with nothing covering the window, carry no such sentence. **Mutation.** BR-N2: drop the sentence.

## 4. N3: a member's leaf is about no other member of the population

**As recorded.** The B3 refusal keyed on proposition identity: one proposition already read by a member was refused for another. Three statements each about all three members, one per member, passed and counted three demonstrated members from three collective claims.

**Repair.** When a STATEMENT is read as one member's leaf, it may not be about another member of the same population; the refusal names the other member and says that a statement about several members is the collective claim itself. A RELATIONSHIP between two members may be read for either end and not for both, as B3 already enforced. A statement about the subject and one member, read for that member, stays accepted. No instance-to-class relation, quantifier or population logic was added; the check is one filter over `about` against the population's member set.

**Fixtures.** N3: one member-specific proposition accepted; one proposition about all the members reused for each refused; three distinct propositions each about its own member accepted, one of them also about the subject; mixed mappings refused, inside a nested term as well. The B3 fixtures now exercise the relationship case, for which a relationship was added to the fixture world. **Mutation.** BR-N3: drop the check.

## 5. C1 and C2

**C1, as recorded (blind review, section 5):** "The digest depends on the order of a request's lists and of acceptances. Condition order, joint part order, observation order, population member order and the order of acceptances in the model each change the digest for equivalent inputs (`asked`, `normative.ts:1043`; `read()` in `finish`). A runtime caching by digest misses, never misreads. Sort each list by a canonical key in `asked` and sort acceptances in `read()`." **Kind:** enforcement of the reproducibility contract, no semantics. **Repair:** the request as digested has every list whose order is not semantic in canonical order (conditions, the parts of every joint and alternative, members, observations), the condition readings likewise, and each proposition's acceptances in canonical order; the digested standing omits `acceptedBy`, which the reconnaissance model takes from the first acceptance in model order, since the acceptances themselves are digested. The returned readings keep the order given, which is presentation. **Fixture.** C1: five permutations, one digest. **Mutation.** C1: digest the lists as given.

**C2, as recorded (blind review, section 5):** "The canonical serialisation of an evaluation still differs with request order through the order of conflict qualifications (previous review 2.19, confirmed with three rivals: one digest, two canonical outputs). The 'declared settlers ()' wording (2.19). A relation condition's undeclared acceptances are ignored silently rather than reported as a request condition's are (a candidate mutation, C16 in section 8, showed nothing observes them)." **Kinds:** presentation (the order), explanation (the wording), explanation of a settled invariant (the relation condition). **Repairs:** rivals are read in id order, so the qualifications and the canonical output of one evaluation are the same in every call; a condition that declares no settler says so ("the condition declares no settler, so the record shows it and that acceptance settles nothing here"); an acceptance of a relation condition by a source its settlers do not name is named in the withheld reason and settles nothing. **Fixtures.** C2: three rivals in two orders give one canonical output; the wording; the relation condition's acceptance reported and unsettled. **Mutation.** C2: read rivals in the order of the call. The relation-condition invariant is C16's mutation.

## 6. The eight candidate mutations

Each was applied by the blind review from outside the repository and survived. The question for each was whether the invariant it violates is accepted stage 2 semantics. All eight are, each stated in the module header, the period type's header, the digest's contract or the projection contract, and each is now in the manifest with a focused fixture in `tests/normative/closure.test.ts`. None was added to raise a count.

| candidate | invariant violated | where stated | disposition |
| --- | --- | --- | --- |
| C3 | a wildcard settler is a prefix on `system/type/`, so `counsel/Personnel/z` does not settle for `counsel/Person/*` | header (settlers); previous review section 5 | added; fixture: the near miss is reported and settles nothing |
| C4 | a declaration nothing reaches is not support, so a contradicted condition beside one reads REFUTED, not CONTESTED | `readCondition`; the reconnaissance licence `declares` | added; fixture: an unreached implementation beside a contradiction reads DOES_NOT_APPLY |
| C5 | adjacent closed-open periods compose | `period.ts` header (F19) | added; fixture: two adjacent observations read as one covered period |
| C7 | at its end instant an expectation is not in force | `period.ts` header (closed-open); previous review section 5 | added; fixture: NOT_IN_FORCE at the end instant, APPLIES a millisecond before |
| C13 | the digest covers everything that can change the reading, the moment included | header (digest) | added; fixture: two moments, alike readings, different digests |
| C14 | the same, the expectation record included | header (digest) | added; fixture: a period of force containing the moment, and another matter, change the digest |
| C16 | an acceptance of a relation condition by a source its settlers do not name settles nothing | header (settlers, both for conditions and relations) | added; fixture in C2 |
| C17 | the displacement sentence names the standing the source has | the projection contract: an explanation states the answer | added; fixture: "sourced by D-SECTOR-ACT (ASSERTED)" |

## 7. Validation

- `tests/normative/`: 119 fixtures (40, 39, 21 and 19 in the four files). Every stage 2 fixture passes.
- `npm run mutate:normative`: 86 mutations, all dead, no no-ops; the three entries the closure edits moved (B2, B7, N17) were re-anchored with their invariants unchanged.
- `npm run check`: green, 42 test files, 534 tests, every worked example current.
- The N1, N2 and N3 counterexamples were re-run from the review's scratch harness, outside the repository and independent of the fixtures: two displacers in either order give one list and one digest; the contradicted alternative reads CONTRADICTED and COVERED with the two-readings sentence; the three collective statements are refused.
- Determinism: three rivals in three request orders give one digest and one canonical output per evaluation; request, relation, condition, joint part, observation, member, evidence, bearing and acceptance order give one digest.
- Imports: the kernel's time and refs, the library's projection, the reconnaissance digest and model, and the module's own period; nothing in `src/` or `tools/` imports the module; no inquiry, scenario, presentation or example import.
- Vocabulary: no compliance, satisfaction or violation word, no regime name, no clock, no random source, no engine word in the module's code lines; the regime words are in `tests/normative/world.ts`.
- `CALCULATION_VERSION` is `normative-evaluation/4`: the reading (`displacedBy` as a list, two sentences, one refusal) and the digest's content (canonical order, the standing without `acceptedBy`) changed.
- The scratch harness, probes and logs live in the session scratchpad outside the repository; the mutation runner restored every file and the tree was hash-checked.
- Stage 3 is untouched: no pack, no regime, no `profiles/`, no consumer of the module.

## 8. What stays open

**P2 and P3 limitations, recorded and not repaired here.** The previous review's 2.9 (`at` governs periods only), 2.10 (a relation excluded by its period is not in `restsOn`), 2.11 (identical bindings conflict), 2.12 (edition has no canonical spelling), 2.13 (a relation's source is not scope-checked), 2.14 and 2.15 (header wording on the party boundary and on `restsOn`'s depth), 2.17 (a window has no standing). The repeat's D1 (an empty coverage carries a standing), D2 (a contradicted leaf reads CONTRADICTED in `time.leaves` only when an observation of it is listed), D3 (PARTLY_COVERED under WITHIN through the completeness cap), D4 (the summary's priority word shows a displacement and not a conflict beside it), D5 (a WITHIN standing lowered by a document that changed nothing), D6 (the displacement sentence under a settler-lifted contradiction names the contradiction and not the settler), D7 (JOINT(L1, L1) accepted). The blind review's design note that conditions are authored per request and two requests of one provision are not read against each other.

**Open questions.** Q58 is not solved and was not needed: an `Acceptance` records that somebody accepted a proposition and does not generally establish that the actor has standing to settle it for the purpose. Conditions and PREVAILS relations read declared settlers; a relation that declares none is ordered by its source's standing alone; SPECIFIES reads no acceptance; whether a settler's acceptance should lift a contradicted priority claim (the repeat's I3) is the same owner's question. No rejection, negative acceptance, decision record, delegation graph, authorisation logic or standing policy was introduced. Q57 (an instance-to-class relation) stays open; N3 needed none.

## 9. Decision

**STAGE_2_FROZEN**, 2026-09-25.

**Scope of the freeze.** `src/normative/normative.ts`, `src/normative/period.ts` and `src/normative/index.ts` at `CALCULATION_VERSION` `normative-evaluation/4`, with `tests/normative/` (119 fixtures) and the 86 entries of `mutations/normative.json` as the observed invariants, and the kernel, library and reconnaissance seams the architecture test states.

**What the freeze means.** The machinery is stable enough for stage 3 to consume; every P0 and P1 adversarial finding has been repaired and independently repeated; the recorded P2 and P3 items and the open questions above are known limitations; new evidence from stage 3 or from another independent witness may reopen stage 2.

**What it does not mean.** That normative semantics are complete; that Q58 is solved; that any standard is supported; that a pack may invent missing semantics silently; that future evidence cannot reopen the model.

Stage 3 has not begun.
