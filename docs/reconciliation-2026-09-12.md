# Reconciliation with the adversarial review

Date: 2026-09-12. Subject: `docs/adversarial-review-2026-09-12.md`. Method: every material finding was checked against the executable sources before a verdict was given. Where the review's claim depended on ledger-lab or Situation Room, the relevant file was read or run in the source repository's worktree; where it depended on this repository's kernel or library, the probe was reproduced by reading the factory that decides it. Nothing in the source corpora was modified.

Executable source is authority. The review is strong evidence whose claims were verified where they affect implementation. Where the review identifies a problem but not a unique replacement, this reconciliation prefers UNCLEAR, an open question, or weaker semantics over a new universal abstraction.

Verdict vocabulary: **ACCEPT** (implemented as the review proposes), **PARTIAL** (the problem is accepted; the remedy is narrower or different from the one proposed, with the reason), **REJECT** (the evidence does not support the change; the reason is given), **DEFER** (accepted as a problem, no unique remedy established; recorded as an open question or known limitation).

## 1. Verification of the review's factual claims

| claim | checked against | result |
| --- | --- | --- |
| ledger-lab I-7 is executable: a 600-line test, 29 mutations, findings 23 to 30 | `ledger-lab/tests/i7-changed-terms.test.ts` (600 lines), `mutations/i7.json` (29 entries), `AGENTS.md` findings 23 to 30; `npx vitest run` in ledger-lab: 5 files, 217 tests | **confirmed**. The extraction record's "four stories with 217 tests and a fifth without a test" was wrong: the 217 already included I-7. |
| I-7 carries a third time dimension (effective time) distinct from record and occurrence time | `ledger-lab/src/terms/terms.ts` header and `judgeTerms`; `src/terms/due.ts` (`told` versus `nowDue`) | confirmed |
| I-7 generalised the validity-window shape of `identity-across-vendor-migration` | `ledger-lab/AGENTS.md` finding 29; `src/terms/due.ts` ("that is `identityTrace(bindings, subject, then, now)` exactly") | confirmed |
| I-7 is a fourth witness for placement-requires-standing, over a class, derived and stored nowhere | `ledger-lab/AGENTS.md`, "Fourth witness — I-7" | confirmed |
| I-7 negative space: no `effectiveUntil`, no `TermsAmendment`, two rules at one instant refused, due moment with no rule refused, `Expectation.basis` | `terms.ts` header and `judgeTerms`; `due.ts` `answer`; `expectations/expectation.ts` line 102 | confirmed |
| ledger-lab withheld the source-domain grant in `i2-disputed-line` | `ledger-lab/src/dispute/events.ts` lines 16 to 20 | confirmed |
| ledger-lab's `ConcernIdentity` has no `affects` and a three-segment key | `ledger-lab/src/assurance/concern.ts` lines 43 to 62 | confirmed |
| D-10 lists five classes with "approved decision"; B.5 lists six with EXTERNAL_OBSERVATION | `conceptual-reconstruction.md` lines 188 and 339 | confirmed |
| H-11 (concerns and visibility scope) and H-13 (terminology language) exist as recorded | `conceptual-reconstruction.md` lines 645 and 651 | confirmed |
| Situation Room's `Claim` has no authority class | `ecosystem-lab/src/execution/claim.ts` lines 35 to 50 | confirmed |
| Both corpora store owned status words | `CASE_STATES`, `MACHINE_STATES`, `ROUTE_STATES` in `ecosystem-lab/src`; `TERMS_VERDICTS` and `CONCERN_LIFECYCLES` in ledger-lab | confirmed |
| 46% of witness citations come from three designed stories (section F) | `conceptual-reconstruction.md` section F ("so the abstractions can be compared"); `ecosystem-lab/src/world/scenarios.ts`: `signatureWorld` serves `external-signature` and `signature-lifecycle`, `deliveryWorld` serves both delivery scenarios, `machineWorld` serves `machine-failure`, and `day-in-the-world` composes all three plus `approvalWorld` | confirmed as to structure; the percentage is now derived mechanically (section 3) |
| Probes P2 to P18 | the deciding factory in `src/` for each | all reproduced by reading: `SEGMENT`, `PASCAL_CASE`, `PREFIX` are ASCII; `assertConsistent` checks only INFERRED; the concern transitions are unguarded setters; `isAfter` is strict so one second of clock skew is refused; `CAUSATION_METHODS` checks method not standing; `confidence` is a bare number; `restsOn` is optional; `STRENGTH` is total; no predicate separates EXTERNAL_OBSERVATION from AUTHORITATIVE_FACT |

## 2. Verdicts

### Cross-cutting

| finding | verdict | evidence and action |
| --- | --- | --- |
| 2.1 I-7 suppressed by a factual error | **ACCEPT** | Register `ledger-lab/i7-changed-terms`; correct the source record, the extraction record and project memory; add I-7 as witness to `record-time-vs-occurrence-time` (effective time), `identity-across-vendor-migration` (second corpus for the validity window; confidence low to medium), `placement-requires-standing` (fourth witness, derived and stored nowhere); add the I-7 refusals to negative space. |
| 2.2 Witness counts overstate independence | **ACCEPT** (machinery) | Sources may now declare `families` (scenarios built by one world builder) and `designed` (scenarios authored to exercise the kernel). `tools/corpus.mjs` derives family count, family concentration and the designed share per precedent; the index and the site show them beside scenario counts. The witness manifest from the labs remains deferred (Q11). |
| 2.3 First-person organisation as an unrecorded assumption | **ACCEPT** (recorded, not redesigned) | Recorded as a shared assumption in negative space and as open question Q12; every precedent whose rule contains "ours" or "theirs" names the assumption in its known limitations; the skill tells an agent to decide whether the model has a first person before borrowing those rules. No rule was rewritten to remove the first person: no corpus without one exists. |
| 2.4 One time type, millisecond durations, one clock | **DEFER** (recorded) | `Instant` stays the only time type. The lineage assumption, the civil-date and approximate-occurrence gaps, the clock-change behaviour of `days()` and the one-clock assumption behind `occurredAt <= capturedAt` are recorded in the kernel header, the precedent and negative space, and as open question Q17. A civil date type or a skew tolerance would be an invention with no witness. |
| 2.5 Predicates with no consumer | **PARTIAL** | Removed: `isDefeasible` (contradicted by the library, see 4.1), `describesReality` (a renderer concern for a single-corpus class), `isDeed` and `introducesWorldInformation` (the grid's axes, carried by the doc comment). Kept with their consumer named as living in the source corpora: `isCitableAsEvidence` (the evidence relation) and `canEvidenceExternalEffect` (the response ladder), because each states a rule a precedent's invariant depends on and neither has a counterexample that would change its value; the latter is now documented as "never by itself" (4.13). |
| 2.6 ASCII-only identifiers contradict the language principle | **ACCEPT** | Segment, event-type and id-prefix patterns admit letters and digits of any script (Unicode property escapes). The shape rules (no `/`, no whitespace, PascalCase, upper-case prefix) are kept; only the ASCII restriction is lifted. Tests name Slovenian subjects, events and prefixes; a mutation re-narrowing to ASCII is killed. |
| 2.7 Where the harness cannot reach | **PARTIAL** | Concern lifecycle: guards added and mutated (see 4.6). R1 through omitted `restsOn`: **DEFER**, recorded as the known honour-system seam. K4 rewritten: the mutation now flattens the established tier into the derived tier, which is a witnessed refusal in both corpora, not the stance the old wording asserted. |

### The six CORE candidates

| finding | verdict | evidence and action |
| --- | --- | --- |
| 3.1 subject-reference: DECOMPOSE | **PARTIAL** | The three rules (identity is a reference, label is not identity, system is a role) stay CORE. The fixed triple with `type` inside identity and a mandatory owning system is recorded as library-grade in the precedent and the kernel header; confidence lowered to medium because the counterexamples (reclassification, referents with no owning system, several canonical identifiers) are concrete and unanswered. Open questions Q13 and Q14. The code shape is unchanged: both executable corpora have exactly this triple and no replacement was established. |
| 3.2 provenance: DECOMPOSE | **PARTIAL** | Shape and version rule stay CORE. The EXTRACTED doc comment ("establishes a reference, not a fact") was Situation Room's use case and is removed; `isDefeasible` is removed. The eight-value vocabulary stays closed in code because three factories branch on it and an open string would remove witnessed refusals; the header now says the vocabulary is library-grade, why it is in the kernel, and that extension is unspecified (Q19). |
| 3.3 authority class: DECOMPOSE, DOWNGRADE | **PARTIAL** | The total order is replaced by a partial order: established (AUTHORITATIVE_FACT, EXTERNAL_OBSERVATION) above DERIVED_FACT above the conjectural tier, where FORECAST and SIMULATION are incomparable modalities, above AI_INTERPRETATION. R1 refuses only an input the declared class strictly outranks, so a forecast may rest on simulations (P4 now constructs) while a derived fact resting on a forecast is still refused. `isAtLeastAsStrong` is replaced by `outranks`. EXTERNAL_OBSERVATION stays on the axis: **REJECT** its removal, because both executable corpora carry it and ledger-lab consumes it as a refusal, and the review names no replacement; its provenance-like character is recorded in the header and Q9. The missing claim class is Q15. Precedent confidence high to medium. |
| 3.4 record time: SUPPORTED, DECOMPOSE the rule | **ACCEPT** | The precedent is rewritten as three readings (world, knowledge, effect) with I-7 as the witness for the third; "the past is read on record time" becomes "reconstruction of knowledge filters on record time". The distinction and the refusal `occurredAt <= capturedAt` stay CORE; unknown occurrence time and clock skew are recorded as untested (Q17). |
| 3.5 source-domain rule: DOWNGRADE | **PARTIAL** | Restated: authority is contextual to the proposition; the corpora witnessed two sources of standing (owning, observing); asserting beyond one's standing is a claim. Conferred standing is recorded as an unwitnessed third source (negative space, Q16) rather than written into the rule, because no scenario forces it. The `i2-disputed-line` witness is reworded to say the lab withheld the grant. The skill's principle 2 no longer states the narrow form as universal. Stays CORE, confidence medium. |
| 3.6 several facts, not one status: DOWNGRADE, DECOMPOSE | **ACCEPT** | Reclassified EARNED_LIBRARY and restated: a summary of independent facts is derived at read time and never stored. "No status word at all" is recorded as the system-of-record refusal of one product (pack stance), contradicted by both corpora wherever they own a lifecycle. Skill principle 5 rewritten. |

### The library

| finding | verdict | evidence and action |
| --- | --- | --- |
| 4.1 no-bare-predicates: EXTRACTED inconsistency | **ACCEPT** | `isDefeasible` removed from the kernel; the library's two refusals (INFERRED as fact or derivation) stand as the witnessed pairings. |
| 4.2 five absences: DECOMPOSE | **ACCEPT** | INACCESSIBLE removed from the value-level `Absence`: it is a fact about a viewer, carries no viewer, and is wrong at rest for every other reader. The viewer-relative answer belongs to a read-time resolver for a declared viewer (the WITHHELD availability, already MACHINERY). The remaining kinds are a library vocabulary, not a fixed taxonomy; the normative glosses ("something is wrong", "try again later") are removed from the code. Precedent renamed `kinds-of-absence`; H-11 recorded as Q18. |
| 4.3 reference resolution: DECOMPOSE | **PARTIAL** | The seven relations are recorded as Situation Room's vocabulary in the header. CAUSED_BY checking method rather than standing: **DEFER**, no standing model exists in code (recorded). Bare `confidence`: **DEFER**, the stricter shape comes from a low-confidence precedent the review itself says not to treat as earned (Q20). |
| 4.4 projection: SUPPORTED | **ACCEPT** (text) | "A projector never chooses" recorded as a stance about derived values; the `restsOn` honour system recorded as the untestable seam. |
| 4.5 event origin: MISSING COUNTEREXAMPLE | **ACCEPT** (text) | A device that acts, a third party that changes the world and reports it, and an actor who must stay anonymous are recorded as cells the grid cannot place and as consequences of the first-person standpoint. |
| 4.6 concern lifecycle unenforced | **ACCEPT** | Transition guards: a RESOLVED concern accepts no further transition (REOPENED stays absent and is now refused rather than reachable through the back door); WORSENED and IMPROVED require a snapshot that moved. Two mutations added. The "unchanged between corpora" claim corrected: ledger-lab's identity has no `affects`. |
| 4.7 evidence relation: DECOMPOSE | **ACCEPT** (text) | "Disagreement beats weight of numbers" is marked as the assurance pack's stance inside the precedent and removed from the skill's prescribed move. |
| 4.9 expectation direction: DECOMPOSE, DOWNGRADE | **ACCEPT** | Confidence high to medium; the first-person presupposition and the "nothing owed by nobody" counterexamples (unfilled role, obligation on a class as in I-7, joint obligation) recorded. |
| 4.10 accountability: DECOMPOSE | **ACCEPT** (text) | The register and NOBODY stay library; "no hierarchy, no delegation, no escalation" is marked as a stance next to the attention pack. |
| 4.12 received assessment | **ACCEPT** (text) | Kept low; the accredited-laboratory case recorded against its refusal list. |
| 4.13 our deed is not their receipt | **ACCEPT** (text) | "Never" becomes "never by itself"; deemed service and constructive notice recorded. |
| 4.14 corrections | **ACCEPT** (text) | "Only the author corrects" qualified by compelled rectification (a data subject, a regulator, a court); the supersede-never-overwrite half is unchanged. |
| 4.15 identity across migration | **ACCEPT** | I-7 registered as second witness and second corpus; confidence low to medium; the label carrying the vendor name recorded as a known inconsistency with "label is never identity". |
| 5 placement requires standing | **ACCEPT** (stays UNCLEAR) | I-7 added as fourth witness; Q3 narrowed, not resolved: resolving it by argument is what the corpus refuses to do. |

### Skill, negative space, inheritance

| finding | verdict | evidence and action |
| --- | --- | --- |
| 6 skill teaches worldview as method | **ACCEPT** | Principles 2 and 5 rewritten to the reusable form; a new example `precedent-epistemology.md` collects the corpus stances and marks them as one lineage's; `starting-a-model.md` no longer pattern-matches a repair shop onto three precedents and adds a sketch of a system-of-record domain where the precedents do not apply; `missing-information.md`, `conflicting-evidence.md`, `preserving-provenance.md`, `scenario-design.md`, `classifying-concepts.md`, `authority-and-question-routing.md` corrected; `SKILL.md` tells an agent to read a precedent's known limitations before applying it. |
| 7 negative space that should have survived | **ACCEPT** | A new section records the shared assumptions (first person, one time type, one clock, the former ASCII constraint, the design record's authority instability, H-11, the absent claim class) and the I-7 refusals. |
| 8 what a fork should least trust | **ACCEPT** | Each item is addressed above; `AGENTS.md` carries the list with pointers so a fork sees it before the kernel. |

### Out of scope, on instruction

Zero Trust and Risk Management profiles are not begun. The source corpora are not modified. The witness manifest (Q11) is not built.

## 3. What changed

### Code

| file | change |
| --- | --- |
| `src/kernel/authority.ts` | `STRENGTH` (total) replaced by `TIER` (partial): established 3, derived 2, conjectural 1, interpretation 0; `isAtLeastAsStrong` replaced by `outranks` (strict); `describesReality` removed; header states what is CORE, what is library-grade, and the EXTERNAL_OBSERVATION and claim-class questions |
| `src/kernel/provenance.ts` | `isDefeasible` removed; EXTRACTED no longer says what it licenses; header says the vocabulary is library-grade and closed for machinery reasons |
| `src/kernel/refs.ts`, `ids.ts` | segments `[\p{L}\p{N}\p{M}_.:+@-]+`, prefixes `\p{Lu}[\p{Lu}\p{N}]*(-…)*`, both with the `u` flag; headers record the lifted ASCII constraint and the decomposition of the triple |
| `src/kernel/time.ts` | header records the one-time-type, millisecond-duration and one-clock assumptions as lineage, with the open question |
| `src/library/projection.ts` | R1 refuses only when the declared class `outranks` an input; header records the honour-system seam and the "never chooses" stance |
| `src/library/knowledge.ts` | INACCESSIBLE removed from `Absence`; normative glosses removed; header explains the move to WITHHELD |
| `src/library/concern.ts` | `refuseIfResolved` on every transition; `refuseIfUnmoved` on worsen and improve; header corrects the "unchanged between corpora" claim |
| `src/library/events.ts` | `isDeed` and `introducesWorldInformation` removed; PascalCase in any script; the grid's empty cells, `requiresActor`'s limit and `canEvidenceExternalEffect`'s "by itself" documented |
| `src/library/link.ts`, `attributed.ts` | headers record the method-not-standing guard, the bare confidence, and why EXTRACTED is accepted as a fact |
| `src/kernel/index.ts`, `src/library/index.ts` | exports follow; the library header names the first-person presupposition |

### Machinery

| file | change |
| --- | --- |
| `mutations/kernel.json` | 11 became 16: K4 reworded to a witnessed refusal; K5 and L10 (ASCII narrowing), K6 (total order restored), L8 (worsen a resolved concern), L9 (improve on an unmoved snapshot) |
| `tools/corpus.mjs` | sources may declare `families` and `designed`; per-precedent `familyCount`, `familyConcentration`, `designedShare`; corpus-level family load; the index gains a witness-families table, a single-family list, and family and designed columns |
| `tools/validate-corpus.mjs`, `tools/build-site.mjs` | report and render the same |
| `tests/` | 81 became 85: Slovenian subjects, events and prefixes; the partial order and the ensemble forecast; the lifecycle guards; four kinds of absence and no viewer-relative one |

### Corpus

- Sources: `ledger-lab/i7-changed-terms` registered; both sources declare families; Situation Room declares its six designed scenarios; both sources say how to weigh them.
- Precedents rewritten: `subject-reference` (CORE, medium; decomposed), `provenance-source-and-method` (decomposed), `authority-class-and-strength-order` (CORE, medium; partial order), `record-time-vs-occurrence-time` (three readings; I-7), `authority-bounded-by-source-domain` (CORE, medium; restated; withheld witness), `several-facts-not-one-status` (EARNED_LIBRARY; restated), `five-absences` renamed `kinds-of-absence` (four kinds), `concern-identity-vs-evidence` (guards; corrected claim), `identity-across-vendor-migration` (I-7; medium), `placement-requires-standing` (I-7; still UNCLEAR).
- Precedents amended in their limitations and classifications: `expectation-direction` (medium), `evidence-is-a-relation` (stance separated), `our-deed-is-not-their-receipt` ("by itself"), `corrections-never-overwrite` (compelled rectification), `accountability-register-and-nobody` (stance separated), `event-origin-taxonomy` (empty cells), `reference-resolution-and-causation` (method not standing; bare confidence), `projection-explains-itself` (honour system; stance), `no-bare-predicates`, `received-assessment-before-produced`, `perspective-declares-labels-not-values`.
- `negative-space.md`: a new section "Assumptions the corpora share", a section "Not built because the vocabulary could not say it", the I-7 refusals, and corrected rows for status words, absences, REOPENED and accountability.
- `open-questions.md`: Q3, Q6, Q8, Q9, Q11 narrowed; Q12 to Q20 added.
- `vocabulary.md`, `README.md`: witness accounting terms; the known-limitations reading rule.

### Skill

`core.md` principles 2, 5, 7, 8, 10 and 11 rewritten to the reusable form; `SKILL.md` adds the standpoint rule and the known-limitations reading order; new `examples/precedent-epistemology.md`; `starting-a-model.md` reaches its concepts from scenarios and adds a sketch of a system-of-record domain; `missing-information.md`, `conflicting-evidence.md`, `preserving-provenance.md` rewritten; `scenario-design.md`, `classifying-concepts.md`, `authority-and-question-routing.md`, `making-distinctions-observable.md` corrected.

### Documents

`AGENTS.md` carries the corrected principles, the "what a fork should earn" list and the new working rule that a predicate needs a consumer. The extraction record is corrected in place where it was factually wrong and annotated where the reconciliation supersedes it. `README.md`, `docs/inspection-site.md` and `docs/situation-room-consumption.md` reflect the changes.

## 4. Validation

Run after all changes in this repository:

| check | result |
| --- | --- |
| `npm run typecheck` | passes |
| `npm test` | 11 files, 85 tests pass |
| `npm run corpus` | 32 precedents over 2 source corpora; 1 single-witness, 1 single-family, 17 single-corpus, 3 unclear, 0 scenarios witnessing nothing; 124 citations over 17 families, 45% from designed scenarios; `INDEX.md` current |
| `npm run mutate` | 16 mutations, 0 survived, 0 no-ops |
| `npm run site` | 37 pages; family and designed columns present |

The source corpora were not modified. Zero Trust and Risk Management were not begun.

## 5. What is still open

The witness manifest from the labs (Q11) remains the step that would make "the lab wins" mechanical. R1 through an omitted `restsOn` remains an honour system. The nine new open questions each name the corpus that would settle them; none can be settled from here.

