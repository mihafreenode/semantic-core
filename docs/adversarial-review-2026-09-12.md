# Adversarial review of the Situation Room extraction

Date: 2026-09-12. Subject: the classification of every CORE and EARNED LIBRARY concept in this repository, the three UNCLEAR precedents, the negative space, the open questions, and the semantic-modeling skill. Method: read the whole repository; read the two source corpora where a classification depended on them; ran `npm run check` (81 tests pass), `npm run mutate` (11 of 11 killed) and `npm run corpus` (32 precedents validate); ran ledger-lab's own tests where the extraction record made a claim about them; compiled the kernel and library into a scratch directory and ran eighteen counterexample probes against them. Nothing in `src/`, `tests/`, `tools/`, `corpus/` or the skill was changed. This document is the only addition.

The standard applied: a criticism counts only if it names an observable semantic consequence, an unsupported assumption, or a concrete counterexample. Test coverage, mutation coverage, architectural cleanliness and documentation quality were not credited; they show consistency with the design, not correctness of it.

Verdict vocabulary: SUPPORTED, DOWNGRADE, DECOMPOSE, MACHINERY, UNCLEAR, MISSING COUNTEREXAMPLE.

## 1. Summary

| concept | recorded | verdict | one-line reason |
| --- | --- | --- | --- |
| subject-reference | CORE high | DECOMPOSE | the rules (label is not identity, system is a role) hold; the fixed triple with `type` inside identity, an owning system for every referent, and ASCII-only segments do not |
| provenance-source-and-method | CORE high | DECOMPOSE | the shape and the "a derivation names its rule" refusal hold; the closed eight-method vocabulary and `isDefeasible` are Situation Room's, and half the vocabulary is single-corpus |
| authority-class-and-strength-order | CORE high | DECOMPOSE, DOWNGRADE | EXTERNAL_OBSERVATION is a provenance fact wearing an authority label; the total order fails a Monte Carlo forecast; there is no class for a claim without standing |
| record-time-vs-occurrence-time | CORE high | SUPPORTED (distinction), DECOMPOSE (rule) | the two times are the strongest thing in the kernel; "the past is read on record time" is one of three legitimate readings, and ledger-lab I-7 already proved a third time dimension |
| authority-bounded-by-source-domain | CORE high | DOWNGRADE | "owns or observes" omits conferred authority (courts, auditors, physicians, examiners); ledger-lab itself withheld the rule's grant in a scenario cited as a witness for it |
| several-facts-not-one-status | CORE medium | DOWNGRADE, DECOMPOSE | true where the model observes other systems' truth; false where the model is the system of record; both corpora store owned status words themselves |
| no-bare-predicates (type) | EARNED_LIBRARY | SUPPORTED | with one internal inconsistency: an EXTRACTED value is "defeasible" and may still be filed as an AUTHORITATIVE_FACT |
| five-absences | EARNED_LIBRARY | DECOMPOSE | four absences are facts about the world; INACCESSIBLE is a fact about the viewer and carries no viewer |
| reference-resolution-and-causation | EARNED_LIBRARY | DECOMPOSE | three resolution states and correlation-is-not-causation hold; the seven relations are Situation Room's; the CAUSED_BY guard checks method, not standing |
| projection-explains-itself | EARNED_LIBRARY high | SUPPORTED | closest to CORE; R1 rests on an honour system the harness cannot test |
| event-origin-taxonomy | EARNED_LIBRARY high | SUPPORTED, MISSING COUNTEREXAMPLE | a device that acts and a human who must stay anonymous have no cell |
| concern-identity-vs-evidence | EARNED_LIBRARY high | SUPPORTED (identity), MACHINERY gap (lifecycle) | every stated lifecycle invariant is unenforced; REOPENED exists through the back door |
| evidence-is-a-relation | EARNED_LIBRARY | DECOMPOSE | the relation shape is library; "disagreement beats weight of numbers" is a pack stance |
| claim-vs-record-of-assertion | EARNED_LIBRARY | SUPPORTED | |
| expectation-direction | EARNED_LIBRARY high | DECOMPOSE, confidence DOWNGRADE | direction presupposes a first-person organisation; a court, registry or trial has no "ours" |
| accountability-register-and-nobody | EARNED_LIBRARY | DECOMPOSE | append-only register and NOBODY are library; "no delegation, no hierarchy" is a stance |
| decision-judged-at-the-time | EARNED_LIBRARY | SUPPORTED | |
| received-assessment-before-produced | EARNED_LIBRARY low | UNCLEAR | no producer has ever existed; keep, do not promote |
| our-deed-is-not-their-receipt | EARNED_LIBRARY | SUPPORTED, MISSING COUNTEREXAMPLE | deemed service and constructive notice make our deed their receipt by law |
| corrections-never-overwrite | EARNED_LIBRARY | SUPPORTED, MISSING COUNTEREXAMPLE | "only the author corrects" fails under compelled rectification |
| identity-across-vendor-migration | EARNED_LIBRARY low | UNCLEAR, evidence understated | ledger-lab I-7 generalised the validity-window shape; the extraction did not register I-7 |
| amount-says-what-it-is-an-amount-of | EARNED_LIBRARY low | SUPPORTED | |
| expectation-satisfaction-stored-vs-derived | UNCLEAR | SUPPORTED as UNCLEAR | |
| case-vs-concern | UNCLEAR | SUPPORTED as UNCLEAR | |
| placement-requires-standing | UNCLEAR | UNCLEAR, evidence understated | I-7 is a fourth witness and shows placement need not be stored |
| perspective-declares-labels-not-values | MACHINERY | SUPPORTED | |

## 2. Cross-cutting findings

These apply to several classifications at once and are the most important part of the review.

### 2.1 A factual error in the extraction record suppresses a fifth ledger-lab scenario

The extraction record, `corpus/sources/ledger-lab.md` and the project memory all say ledger-lab has four tested stories and "a fifth world (changed payment terms, I-7) under construction without a test". That is wrong. `ledger-lab/tests/i7-changed-terms.test.ts` is 600 lines; running it gives 50 passing tests. `ledger-lab/mutations/i7.json` carries 29 mutations. `ledger-lab/AGENTS.md` records eight findings from it (23 to 30).

What I-7 witnesses and the corpus therefore lacks:

- A **third time dimension**. Recorded time (`provenance.capturedAt`), effective time (`effectiveFrom`) and scope are three dates that coincide only in the special case of a purely forward rule. This bears directly on the CORE precedent `record-time-vs-occurrence-time` (section 3.4).
- A **second corpus for the validity-window shape** of `identity-across-vendor-migration`: finding 29 says the binding shape "transferred, and gained a dimension" (two reading moments instead of one). The precedent is recorded as single-witness, single-corpus, low confidence.
- A **fourth witness for placement-requires-standing** that differs from the other three in the way a premature abstraction would miss: placement over a class rather than an instance, and placement that is derived at every reading and stored nowhere.
- Negative space that should have survived: no `effectiveUntil` because "outranked is not retired"; no `TermsAmendment` type; two rules starting at the same instant are refused rather than ordered; a due moment with no rule behind it is refused; `Expectation` acquires a `basis: { rule, asAt }` that provenance cannot carry because provenance answers a different question.

Consequence: every count in `corpus/INDEX.md` that says "two corpora" or "single corpus" is computed over an incomplete witness set, and the incompleteness is in the direction that flatters the record-time rule and understates two library concepts.

### 2.2 Witness counts overstate independence

The index counts scenarios. Scenarios are not independent evidence. Grouping the 121 witness citations by the world builder each scenario calls in `ecosystem-lab/src/world/*.ts`:

| family | citations | share |
| --- | --- | --- |
| `signatureWorld` (design story F.1; `external-signature` and `signature-lifecycle` are two readings of it) | 20 | 17% |
| `deliveryWorld` (F.2; `failed-delivery` and `failed-delivery-after-purge` are one builder with two flags) | 16 | 13% |
| `machineWorld` (F.3) | 15 | 12% |
| `day-in-the-world` (composes F.1, F.2, F.3 and the approval world) | 5 | 4% |
| all four ledger-lab stories together | 29 | 24% |

Forty-six percent of all witness citations come from the three vertical stories written in section F of `conceptual-reconstruction.md`, a document that lays out the kernel first and then designs three stories "so the abstractions can be compared". Those stories were authored to exercise the concepts; they cannot also be independent witnesses for them. The record's own honesty note ("two corpora only, and not independent in origin") is about ledger-lab. The larger dependence is inside Situation Room.

ledger-lab's evidence has an asymmetry the extraction does not draw out. Its stories were chosen by someone who knew the kernel. Where a story **contradicted** the kernel (stored satisfaction, `ExternalCorrection`, `reducedBy`, `effectiveUntil`) that is strong evidence, because the author was trying to make the kernel survive. Where a story left a concept **unchanged**, that is weak evidence, because a kernel-aware author picks stories the kernel can tell. Six of the twenty-two "UNCHANGED" rows in ledger-lab's table carry most of the two-corpora confidence in this repository.

Recommendation, not applied: derive family counts alongside scenario counts, and record for each scenario whether it was designed to exercise a concept or arrived independently.

### 2.3 The deepest shared assumption: a first-person organisation

Both corpora are written from inside an organisation that has a boundary, owns some subjects, and observes or is told about the rest. "Ours" and "theirs" appear in the CORE source-domain rule, in `SYSTEM_ACTION` and `EXTERNAL_REPORT`, in DEADLINE versus WAITING, in `canEvidenceExternalEffect`, in `our-deed-is-not-their-receipt`, in `placement-requires-standing` and in the projector rule "arithmetic over records cannot establish a fact about the world".

Domains with no first person: a court recording that A owes B; a public register; a marketplace; a clinical trial database; a scientific dataset; a publishing house's manuscript record between authors and reviewers. In each, the model is a third party to most of what it records, or is itself the system of record for the primary facts. Neither corpus contains such a model, and neither the negative space nor the open questions name the assumption. It is not wrong. It is a choice, and it should be recorded as one, because a fork that does not share it will find several "rules" unsayable rather than false.

### 2.4 An eventful, timestamped world

Both corpora are fed by systems that emit precise instants. The kernel therefore has one time type, `Instant`, refuses a civil date (probe P1: a date of birth `1985-03-04` is refused), measures a payment term as milliseconds (probe P17: "issued 09:00 Ljubljana plus `days(30)`" lands at 10:00 local across the March clock change), requires an exact occurrence moment on every event, and refuses an occurrence that its source stamped one second after our capture clock (probe P9). Healthcare records a date of birth and a symptom onset "sometime last week"; legal casework computes deadlines as civil dates at end of business in the court's jurisdiction; publishing has publication dates; education has term dates. The timezone refusal is right for instants. The absence of any other time type is a lineage assumption and is not recorded anywhere as negative space.

### 2.5 Predicates with no observable consequence

Principle 5 of the skill: if a distinction matters, make it matter. Six kernel and library predicates have no consumer in `src/` or `tools/`; only tests call them: `isDefeasible`, `describesReality`, `isCitableAsEvidence`, `introducesWorldInformation`, `isDeed`, `canEvidenceExternalEffect`. In Situation Room they have consumers (renderers, the evidence relation, the response ladder). Extracted without those consumers they are distinctions carried only by a name and a test that restates the name. A mutation flipping any of them would be "killed" only tautologically.

### 2.6 The character set contradicts the language principle

Principle 11 and the language-policy template insist the canonical model language need not be English. The kernel refuses it: `subjectRef("ERP", "Naročilo", "N-1")` is refused (probe P2a), `assertSemanticEventType("RačunIzdan")` is refused (P2b), `createIds().next("RAČUN")` is refused (P2c). A project whose language policy names Slovenian as the canonical model language cannot name a subject type or an event in it. The regexes are Situation Room's, whose design record chose English early (H-13); that choice travelled into the kernel as a constraint on every fork.

### 2.7 Where the mutation harness cannot reach

Eleven mutations, all killed. Three kinds of guarantee the harness cannot test because the code has nothing to mutate:

- The concern lifecycle invariants (section 4.6). There is no transition guard, so there is nothing to break.
- R1 through omitted `restsOn` (probe P14): a DERIVED_FACT projector consuming a FORECAST's value without declaring it produces a DERIVED_FACT. The precedent records this as a known limitation; it means the strongest kernel rule is honour-system at the one seam that matters.
- K4 ("an external observation ranks below an established fact") is listed as a guarantee. It is a stance (section 3.3). The harness treats it as a fact about knowing.

## 3. The six CORE candidates

### 3.1 subject-reference

**Evidence for.** One reference shape in both corpora, unchanged; the label excluded from identity; `system` as a role, decisively witnessed by `erp-replaced`; ledger-lab reporting it "buys nothing else". Strong.

**Strongest counterexamples attempted.**

- *CRM and legal casework: reclassification.* `type` sits inside identity. A Salesforce lead converted to an account, a manuscript that becomes an article, a suspect who becomes a defendant, a patient who becomes a deceased person: same business thing, new `type`, new identity. Probe P11: `CRM/Lead/L-42` and `CRM/Account/L-42` are different identities. The precedent's own argument ("actor, party and source are roles, not kinds") is exactly the argument against putting `type` in identity, and the kernel does not apply it to itself. The only remedy offered is bindings, a single-witness, low-confidence library concept.
- *Referents with no owning system.* A person, a physical place, a statute, a specimen, a species. `system` must be non-empty, so every referent is forced to be some system's record (`Org/Person/dana`, `EU/Regulation/2016-679`). That is the "shared layer over business systems" worldview in the shape of the type.
- *Several legitimate canonical identities at once.* The precedent names this (regulatory identifiers) and both corpora lack it. Medicine (INN, ATC, NDC), publishing (DOI, ISBN, PMID), persons (national id, passport, patient number).
- *The label is load-bearing after all.* `label` is "presentation, never identity", yet `identity-across-vendor-migration` puts the vendor name, which the reviewer's whole question is about, in the connector's label. A semantically necessary fact is stored in a field documented as decoration.
- *Character set.* Section 2.6.

**Verdict: DECOMPOSE.** CORE, with high confidence: identity is a reference, not a class; a label is never identity; a system segment names a role, not a product. EARNED LIBRARY: the fixed `system/type/id` triple, with `type` inside identity and a mandatory owning system. Record as open questions: reclassification, multiple canonical identifiers, non-ASCII segments.

### 3.2 provenance-source-and-method

**Evidence for.** Same shape in both corpora; "a derivation names its rule" reached independently and mutation-tested in both; ledger-lab said it leaned on it harder than expected. Strong for the shape.

**Strongest counterexamples attempted.**

- *Publishing and healthcare: extraction that establishes a fact.* The kernel comment on EXTRACTED reads "Establishes a reference, not a fact", and `isDefeasible("EXTRACTED")` is true. That is Situation Room's email-reference use case written into a CORE enum. An OCR of a printed laboratory report, a value transcribed from a paper chart, metadata extracted from a PDF: extracted, and the fact. Probe P6 shows the library does not believe the kernel here either: `attribute(84000, "AUTHORITATIVE_FACT", extractedProvenance)` is accepted. A CORE predicate and a library factory disagree about what EXTRACTED means.
- *Science: which methods need a version.* `methodVersion` is required for DERIVED and INFERRED and not for EXTRACTED (an extractor has a version) or OBSERVED (an instrument has a calibration). The asymmetry is Situation Room's (its extractor was a "stupid deterministic rule" and its sensors were fixtures), not a property of provenance.
- *Healthcare: provenance is a chain.* Patient tells nurse, nurse types into the EHR, we extract from the EHR. One `source` and one `method` cannot say who said it versus who recorded it; `basis` is a flat list of subjects with no structure. Standard provenance models (agent, activity, entity) separate these. Both corpora have one hop because both are fed by structured systems.
- *Legal: methods the vocabulary has no cell for.* Attested or sworn (an affidavit is not MANUALLY_ENTERED; the legal consequence differs), adjudicated, translated, imputed (statistics). The precedent's known limitation says "nothing here says how to extend it without forking". A closed vocabulary that cannot be extended is not a CORE shape; it is a pack vocabulary.

**Verdict: DECOMPOSE.** CORE: `{ source, method, capturedAt, basis? }` and "a derived or inferred value names the rule and version". EARNED LIBRARY or pack: the eight method values, with four of them single-corpus as the record already admits, and the doc comments that assert what each method licenses. MACHINERY, and without a consumer: `isDefeasible`. The kernel header's justification ("carried here because the library's consistency checks refer to them") inverts the dependency direction the architecture test enforces: the kernel's vocabulary is shaped by library needs.

### 3.3 authority-class-and-strength-order

**Evidence for.** Six classes and R1 in both corpora; ledger-lab found R1 doing work in a domain with no forecast; the subtraction that produces "outstanding" resting on a fact and an external observation is a genuine witness for "derived is not established". Strong for R1's central case.

**Strongest counterexamples attempted.**

- *EXTERNAL_OBSERVATION is not an authority class.* The kernel says authority answers "what does this license?" and provenance answers "who supplied it?". EXTERNAL_OBSERVATION answers "who": a third party. Probe P5: no kernel predicate distinguishes EXTERNAL_OBSERVATION from AUTHORITATIVE_FACT. Same rank, both citable, both describe reality. The only code that treats them differently is in ledger-lab's `Application` and `Attribution`, where the class is refused as a set-membership test enforcing the source-domain rule. So the sixth class exists to let a different CORE rule be enforced by an enum. That is machinery disguised as meaning, and it is a lineage artefact: the design document's invariant D-10 lists five classes ("authoritative, derived, forecast, simulation, approved decision") and B.5 lists six with EXTERNAL_OBSERVATION added and "approved decision" gone. The vocabulary was unstable inside its own source.
- *No class for a claim.* Probe P18: the six classes have no value for "asserted by a party with no standing". Yet the source-domain rule (CORE 3.5) says such assertions are claims. Situation Room handles it with a separate `Claim` subject and derived standing; ledger-lab handles it with an EXTERNAL_REPORT event whose truth "stays open" in prose. The CORE vocabulary cannot name the CORE rule's own output.
- *Climate science: a forecast rests on simulations.* Ensemble forecasting is a forecast computed as the mean of many simulation runs. Probe P4: a FORECAST projector resting on SIMULATION inputs is refused by R1. The total order FORECAST (2) > SIMULATION (1) is a category error: "what will happen" and "what would happen if" differ in modality, not in strength, and a scale that orders them will refuse legitimate derivations. These two classes and AI_INTERPRETATION are single-corpus, as the record admits; the order among them is a Situation Room stance frozen into `STRENGTH`.
- *R1 itself.* "Never more authoritative than its weakest input" is a conservative policy, defensible and useful. It is not a law about knowing: a derivation over many weak inputs can be stronger than any one of them (aggregation), and a derivation over strong inputs can be weaker than all of them (a bad rule). The rule survives as a default for DERIVED over established facts; its extension across FORECAST and SIMULATION is opinion.

**Verdict: DECOMPOSE and DOWNGRADE.** CORE: the distinction established / derived / interpretation, and R1 as "a derivation over records is DERIVED, never established". EARNED LIBRARY: FORECAST and SIMULATION as classes (single corpus) and R1's extension to them. Remove EXTERNAL_OBSERVATION from the authority axis or record it as what it is: a provenance-side fact ("the source is outside our boundary") that some rules consult. Record the missing claim class as an open question. The strength order as a total order over six values should not be inherited by any fork.

### 3.4 record-time-vs-occurrence-time

**Evidence for.** Occurrence time and record time on every event, `occurredAt <= capturedAt` refused at construction in both corpora, "what was known then" filtered on record time, ledger-lab proving it by replay. This is the best-evidenced thing in the kernel and the distinction survived every counterexample I tried.

**Strongest counterexamples attempted, against the rule as stated.**

- *The rule says "any question about the past filters on record time, never occurrence time".* That is one of two legitimate questions. "What happened between 1 May and 15 May" filters on occurrence time; "what did we know on 15 May" filters on record time. Legal casework asks both routinely (was the contract in force on that date; what did the defendant know on that date). Science asks the first almost exclusively. The precedent has generalised Situation Room's audit question into the only question.
- *ledger-lab I-7 (section 2.1) proves a third time.* Effective time is neither occurrence nor record time, and the three coincide only for a forward rule. A precedent that says "the minimum is occurrence and record time" was contradicted by the second corpus before the extraction ran, and the contradiction is not recorded.
- *Integration: two clocks.* Probe P9: a bank timestamp one second after our capture clock is refused. The invariant assumes one clock. The honest fix is to record both stamps as the two sources gave them, which the factory forbids; the dishonest fix is to edit one of them, which the factory forces.
- *Healthcare: unknown or approximate occurrence.* `occurredAt` is a required exact `Instant`. Symptom onset "sometime in March", an archaeological date, a legal "on or about": occurrence known only as a range or not at all. Both corpora had machine or system timestamps for everything.

**Verdict: SUPPORTED for the distinction, DECOMPOSE for the rule.** CORE: occurrence time and record time are two facts, nothing is recorded before it happened (with the clock caveat recorded), and reconstruction of knowledge filters on record time. Rewrite the rule as three readings (world, knowledge, effect) and register I-7 as the witness for the third. Record unknown occurrence time and clock skew as missing counterexamples.

### 3.5 authority-bounded-by-source-domain

**Evidence for.** Stated as D-23 in Situation Room and rediscovered as CP-1 in ledger-lab pointing the other way; that symmetry is real and is the best argument in the corpus for calling something a rule rather than a habit. "Authority is contextual to the proposition, not a ranking of speakers" survived everything.

**Strongest counterexamples attempted.**

- *Conferred authority.* The rule grants authority for what a source owns or directly observes. Courts, auditors, notaries, certification bodies, examiners and physicians are authoritative about other parties' state because a law, contract or role confers it. A judgment that A is liable is not A's claim and not the court's observation. A diagnosis is authoritative for the record although the patient owns the body. An examiner's grade is authoritative about the student's work. The rule's escape hatch, "unless another domain rule establishes stronger authority", is described in the precedent as "nobody has yet had to use it". In institutional domains it is the main road, and it is unspecified.
- *Self-assertion is not always authoritative.* In adversarial or regulated domains, a party's report about its own state is the least trusted evidence (a defendant's account of their own conduct; a supplier's self-declared conformity; a patient's reported alcohol intake). The rule says a source is authoritative about what it owns. Open question Q9 gestures at this for third parties; it applies to first parties too.
- *ledger-lab withheld the rule's grant in a scenario cited for it.* `i2-disputed-line` is listed as a witness. In `ledger-lab/src/dispute/events.ts` the lab writes that whether the customer has standing over what arrived at its own dock "is not something this scenario settles", and records the assertion as an EXTERNAL_REPORT whose truth stays open. Under D-23 the customer directly observes its own dock and would be authoritative. The lab declined to apply the rule, which is evidence about its limits, and the precedent counts it as a witness for the rule.

**Verdict: DOWNGRADE.** CORE, restated: authority over a proposition is contextual to the proposition, and an assertion into a domain the source neither owns, nor observes, nor holds conferred authority over is a claim. EARNED LIBRARY: the two-source enumeration (own, observe) as the corpora exercised it. The skill's core principle 2 states the narrow form as universal and should not. Open question Q3 (is CP-1 the same rule as D-23) is probably answered by this: both are instances of "placement or assertion requires standing", and standing has at least three sources, of which the corpora witnessed two.

### 3.6 several-facts-not-one-status

**Evidence for.** Reached independently in both corpora as a standing rule; "PARTIALLY_PAID" and "AT_RISK" are real lies and the mutations that kill them are real. Strong for the case the corpora had.

**Strongest counterexamples attempted.**

- *Where the model is the system of record.* Both corpora observe other systems' truth and refuse to be a system of record for anybody else's object (Situation Room states this as its goal). Where the model owns the lifecycle, a status word is the primary fact, not a summary: a court's procedural status (filed, pending, dismissed, adjudicated); a quality release on a physical inventory lot (QC hold, released), which is a decision with legal effect; a hospital admission status; a manuscript's editorial status; an enrolment status. These are authoritative acts by the owner of the domain. Modelling them as "several separately checkable facts" would be the bare-predicate error in reverse: inventing facts behind a decision that is itself the fact.
- *The corpora store status words themselves.* Situation Room has `CASE_STATES`, `ROUTE_STATES`, `MACHINE_STATES`; ledger-lab has `TERMS_VERDICTS`; both have `CONCERN_LIFECYCLES`. Situation Room classifies these as INTERNAL vocabulary and stores them. The precedent's title ("never one status word") is contradicted by both corpora wherever they own the lifecycle. What both corpora actually refuse is a **derived** status stored as data: a word that summarises facts a projector could compute. That refusal is already `projection-explains-itself`.
- *The precedent names its own untested case* ("a regulatory category assigned by an authority") and classifies CORE anyway.

**Verdict: DOWNGRADE and DECOMPOSE.** EARNED LIBRARY, folded toward `projection-explains-itself`: a summary of independent facts is derived at read time and never stored. OPINIONATED PACK: "no status word at all", which is the Situation Room refusal to be a system of record. The skill's core principle 5 states the pack form as method.

## 4. The sixteen EARNED LIBRARY concepts

The library is allowed to hold useful precedents without promotion pressure. The question for each is whether the classification is right, whether the stated invariants are enforced, and whether the concept smuggles a stance.

### 4.1 no-bare-predicates (the `Attributed<T>` type): SUPPORTED

Single corpus, correctly recorded; ledger-lab did without it. One inconsistency with the kernel: probe P6, `attribute(value, "AUTHORITATIVE_FACT", EXTRACTED)` is accepted while `isDefeasible("EXTRACTED")` is true. Either extraction is defeasible and the pairing should be refused like INFERRED, or `isDefeasible` is wrong about extraction (section 3.2). The WeakSet identity is machinery, as the precedent says.

### 4.2 five-absences: DECOMPOSE

Four absences are facts about the world (MISSING, UNAVAILABLE, PURGED, NOT_YET_RECEIVED). INACCESSIBLE is a fact about a viewer, and probe P8 shows it carries no viewer: the same value is inaccessible to everyone or to no one. Stored at rest, INACCESSIBLE is wrong for every reader who may see it; computed at read time, it is Atlas's WITHHELD availability, already classified MACHINERY. Situation Room's own ambiguity H-11 (do concerns respect visibility scope) is the unresolved question underneath and is not in the open questions. Two further stances: MISSING is defined as "something is wrong", a normative judgement that needs a rule (in science, unmeasured is not wrong), and UNAVAILABLE is defined as "try again later", an integration posture. The distinction "not every absence is the same absence" is library-worthy; the fixed five values are a pack vocabulary, as Q8 half-admits.

### 4.3 reference-resolution-and-causation: DECOMPOSE

Three resolution states and correlation-is-not-causation hold. The seven relations (ABOUT, REFERENCES, RESPONDS_TO, UPDATES, DERIVED_FROM, CORRELATED_WITH, CAUSED_BY) are Situation Room's vocabulary, single-corpus, and the precedent says so. Two inconsistencies with CORE: probe P12, CAUSED_BY typed by a clerk about a machine they neither own nor observe is accepted because the factory checks the method (MANUALLY_ENTERED is allowed) and not the source's standing, which is the source-domain rule's whole point; probe P13, a bare `confidence: 0.92` is accepted on a link while `received-assessment` forbids a confidence that does not say what it is a confidence of. Library for the distinction, pack for the vocabulary.

### 4.4 projection-explains-itself: SUPPORTED

The closest concept to CORE and correctly kept out of it. Two notes. Probe P14 confirms the known limitation: R1 is defeated by omitting `restsOn`, and no test or mutation can catch it. "A projector never chooses and never interprets" excludes optimisers and language-model summaries by construction; that is a stance about what a derived value may be, useful and non-universal.

### 4.5 event-origin-taxonomy: SUPPORTED, MISSING COUNTEREXAMPLE

Two corpora, load-bearing in both. Counterexamples the two-by-four grid cannot place: a device that acts (a lab-automation robot performing a step, a warehouse robot moving a pallet, a thermostat) is a deed by something that is neither a person nor our system; a third party that changes the world and reports it (a carrier moving goods) is filed as "changed only our knowledge" because the grid assumes third parties only report. Probe P3: a human act whose actor must not be recorded (a secret ballot, a whistleblower, a de-identified patient) is refused, because "someone is accountable" has been implemented as "the record names them". Both are consequences of the information-system standpoint of section 2.3. Two of five cells are single-corpus, as recorded.

### 4.6 concern-identity-vs-evidence: SUPPORTED for identity; MACHINERY gap for lifecycle

The identity-versus-snapshot split held in both corpora and is the best library witness set. The lifecycle is another matter. The precedent states as invariants: "Lifecycle moves only by evaluation against the condition", "Only evidence that the condition no longer holds resolves a concern", "REOPENED does not exist". None is enforced. Probes P7a, P7b, P7c: a RESOLVED concern can be worsened (result: lifecycle WORSENED with `resolvedAt` still set, which is REOPENED through the back door), a concern can be marked IMPROVED with an identical snapshot, and a resolved concern can be resolved again. The transition functions are unguarded setters. The negative space says REOPENED is absent "until a condition comes back after resolution"; the code permits exactly that today, unnamed. Also overstated: the precedent says the shape was "unchanged between Situation Room and ledger-lab"; ledger-lab's `ConcernIdentity` has no `affects` and its key has three segments, not four.

### 4.7 evidence-is-a-relation: DECOMPOSE

The relation shape (an artefact supports or contradicts a proposition; standing derived, never stored) is a good single-corpus library concept. "One CONTRADICTS makes the standing DISPUTED whatever the count of SUPPORTS" is an epistemic stance the precedent itself flags ("a court weighs evidence"). It belongs with the assurance pack, not in the library entry, and the skill's `conflicting-evidence.md` should not present it as the move.

### 4.8 claim-vs-record-of-assertion: SUPPORTED

The distinction forced by `failed-delivery` and echoed by ledger-lab's `Assertion` is general (testimony versus the record of testimony). Q2 is correctly left open.

### 4.9 expectation-direction: DECOMPOSE, confidence DOWNGRADE

DEADLINE ("ours to meet") and WAITING ("somebody else's act we await") build a first-person organisation into the kind (section 2.3). A court recording "A shall pay B by the 30th", a registry, a trial protocol ("the site shall report adverse events within 24 hours") have no "ours". "Nothing is owed by nobody" fails for obligations on a role not yet filled (the on-call surgeon), on a class (every invoice in scope, which is exactly what I-7 does with terms), and joint or several obligations (one `responsibleParty`). Direction is a relation between the obligation and a declared perspective party, not a property of the kind. The precedent survives as library with medium confidence: the direction rule transferred to a second first-person domain, which is what the two corpora can show.

### 4.10 accountability-register-and-nobody: DECOMPOSE

An append-only register with no default owner and NOBODY as a reportable answer is a good library shape. "No hierarchy, no delegation, no escalation, no inheritance" is a stance that hospitals (attending and resident), law firms (power of attorney, delegated signing authority) and any regulated organisation with a mandatory escalation path would reject. The precedent says "resist the framework that usually follows". That is advice from one product, and it belongs in a pack next to the attention register.

### 4.11 decision-judged-at-the-time: SUPPORTED

Single corpus, medium, and general beyond it (legal, medical and audit review all judge a decision against what was knowable). The three-sentence rule (decision, validity, effect) is a precedent worth keeping as recorded.

### 4.12 received-assessment-before-produced: UNCLEAR

No estimator has ever produced anything into this shape; it was designed against a board sentence. Its refusal list ("never AUTHORITATIVE_FACT or EXTERNAL_OBSERVATION") depends on the assessment-versus-report line, which a certified laboratory result from an accredited lab tests hard (they measured our sample; is that a report of their domain or an assessment of ours?). Keep at low; do not treat its refusals as earned.

### 4.13 our-deed-is-not-their-receipt: SUPPORTED, MISSING COUNTEREXAMPLE

The rule is general and the response ladder is correctly a pack. Legal counterexample: service of process by post is deemed served after a statutory period; constructive notice makes a filing "known" to parties who never read it. In those domains our deed legally constitutes their receipt, by conferred effect. The rule's "never" should read "never by itself".

### 4.14 corrections-never-overwrite: SUPPORTED, MISSING COUNTEREXAMPLE

Two corpora, and the ledger-lab boundary (a counter-instrument is not a correction) is the more valuable half. "Only the author may correct" meets conferred authority again: a data subject compels rectification of our record (GDPR Article 16), a regulator orders a restatement, a court corrects a clerical error in a party's filing. In each, the corrector is not the author and it is not a claim. The supersede-never-overwrite half survives all of these.

### 4.15 identity-across-vendor-migration: UNCLEAR, evidence understated

Recorded as one witness, one corpus, low. ledger-lab I-7 finding 29 says the validity-window shape transferred to payment terms and gained a second reading moment. A second corpus exists for the shape and is not registered (section 2.1). The concept is still library, but "low" undersells it and the precedent should cite I-7.

### 4.16 amount-says-what-it-is-an-amount-of: SUPPORTED

Correctly classified low, correctly described as a concept that should arrive with the first sentence that needs a currency. The known inconsistency with Situation Room's bare `deltaCost` is recorded.

## 5. UNCLEAR, MACHINERY and the packs

The three UNCLEAR classifications are the best-judged part of the extraction. `expectation-satisfaction-stored-vs-derived` is the model case of refusing to extract on a live contradiction. `case-vs-concern` is right to wait for a corpus where work is owned. `placement-requires-standing` is more evidenced than recorded: I-7 is a fourth witness and shows placement can be derived at every reading and stored nowhere; with section 3.5, Q3 probably resolves as one rule about standing with three sources.

`perspective-declares-labels-not-values` is correctly MACHINERY.

The six pack precedents (attention, awareness and briefing, assurance, options and simulation, integration, dependency) are correctly kept out of code and correctly described as stances. Three of them are the source of stances that leaked into library and CORE entries (sections 3.6, 4.7, 4.10) and into the skill (section 6).

## 6. The semantic-modeling skill

Does it teach a reusable method or Situation Room's worldview? Both, and it does not separate them.

**Reusable method, cleanly stated.** Evidence is not truth; scenarios first and a concept enters when a sentence becomes unsayable; make a distinction observable or drop it; prefer UNCLEAR over promotion; record open questions with the party who can settle them; ask rather than guess what belongs to someone else's authority; establish a language policy before the first concept; deterministic validation over guidance; the perspective-gap procedure. These would survive a fork into any domain.

**Worldview presented as method.**

- `core.md` principle 2 states the source-domain rule in its narrow form ("owns or observes") as a universal, and "there are no bare predicates" as method. Section 3.5 shows the rule is incomplete.
- `core.md` principle 5 states "several separately checkable facts over one status word" as method. Section 3.6 shows it is a system-of-record stance.
- `examples/starting-a-model.md` prescribes the Situation Room kernel as the "typical first arrivals" (a reference, provenance, authority, events) and then, in the worked repair-shop miniature, reaches for three Situation Room precedents (expectation direction, corrections never overwrite, claim versus record) within one paragraph. An agent following it will pattern-match a new domain onto the precedent corpus. The example says "Not forced: accountability registers, attention, options, briefings", which is correct, and then forces three others by analogy.
- `examples/missing-information.md` presents the five absences as the taxonomy to choose from before writing null.
- `examples/conflicting-evidence.md` prescribes "Do not pick a winner. Do not average." and "any contradiction makes it disputed regardless of how many supports exist" as the move. That is the assurance pack's epistemics.
- `examples/preserving-provenance.md` presents Situation Room's three axes (provenance, authority, origin) as "three separate questions" every model has.
- `examples/scenario-design.md`: "Crosses a boundary when it can. Our deed versus their receipt; our request versus their record" assumes the first-person organisation of section 2.3.
- `SKILL.md` instructs agents not to load the source corpora when a precedent suffices. Operationally the precedent corpus becomes the authority for agents, while every document says the labs win. Nothing in the loading order makes an agent see a lab contradict a precedent.

**Net.** The method is real and separable. The examples and two core principles currently teach an agent to reproduce Situation Room's epistemology as if it were the method. Remedy, not applied: move principles 2 and 5 into a "precedent epistemology" example marked as one product's stance; add one worked start in a third-person or system-of-record domain (a court register, a trial database, a journal's manuscript flow) that shows where the precedents do not apply; make `starting-a-model.md` show a first concept that no Situation Room precedent covers.

## 7. Negative space that should have survived and did not

- The I-7 refusals (section 2.1).
- The first-person organisation as a modelling choice (section 2.3).
- One time type only, no civil date, durations in milliseconds (section 2.4).
- ASCII-only identifiers and event names (section 2.6).
- The design document's own instability about the authority vocabulary (D-10's five classes with "approved decision" versus B.5's six with EXTERNAL_OBSERVATION).
- H-11 (do concerns respect visibility scope) as the question behind INACCESSIBLE.
- The `Claim` in Situation Room has no authority class; the kernel vocabulary cannot name a claim (section 3.3).

## 8. What an unrelated fork should least trust

If a completely unrelated project forked this repository tomorrow, these are the parts it would be least safe to inherit without earning them independently, in order.

1. **The six-value authority class and its total strength order.** EXTERNAL_OBSERVATION is a provenance fact, FORECAST above SIMULATION is a stance that refuses ensemble forecasting, three classes are single-corpus, and there is no class for a claim. A fork should inherit "established, derived, interpretation" and R1 for derivations over established facts, and earn everything else.
2. **"Several facts, never one status word" as CORE.** A fork that is a system of record for its own lifecycle (a court, a lab, a journal, a warehouse) will find this rule contradicts its primary facts on day one.
3. **The source-domain rule in its "owns or observes" form.** Any institutional domain runs on conferred authority. A fork should state standing as own, observe or conferred, and treat the corpus's two as the two it happened to meet.
4. **Every rule with "ours" or "theirs" in it.** DEADLINE versus WAITING, SYSTEM_ACTION versus EXTERNAL_REPORT, our deed versus their receipt, placement into our domain. A fork should first decide whether it has a first person at all.
5. **The five absences as a fixed taxonomy**, and INACCESSIBLE as a property of a value.
6. **The kernel's machinery constraints**: `Instant` as the only time type, millisecond durations for civil terms, ASCII-only segments and event names, one clock for occurrence and capture.
7. **`core.md` principles 2 and 5, and the worked start in `starting-a-model.md`**, which will steer a fork's agent toward the precedent corpus before its own scenarios have spoken.

Safest to inherit: the record-time versus occurrence-time distinction and the "nothing recorded before it happened" refusal; label is not identity and system is a role; a derived value names its rule, its version and its explanation; a claim is not the record of its assertion; a decision is judged against what was visible; corrections supersede and never overwrite; and above all the discipline itself: a witness is a sentence that becomes unsayable, UNCLEAR beats promotion, every guarantee must fail a mutation, and negative space is recorded. The discipline is the part of this repository that is not Situation Room's.

## Appendix: probes

Run against the compiled kernel and library (`tsc` to a scratch directory, plain Node). REFUSED means a factory threw; ALLOWED means it constructed.

| id | domain | probe | outcome |
| --- | --- | --- | --- |
| P1 | healthcare | a date of birth as a civil date | REFUSED (timezone required) |
| P2a | language policy | subject type `Naročilo` | REFUSED |
| P2b | language policy | event type `RačunIzdan` | REFUSED (PascalCase ASCII) |
| P2c | language policy | id prefix `RAČUN` | REFUSED |
| P3 | elections | HUMAN_ACTIVITY with the actor deliberately absent | REFUSED |
| P4 | climate science | FORECAST projector resting on SIMULATION inputs | REFUSED by R1 |
| P5 | kernel | any predicate separating EXTERNAL_OBSERVATION from AUTHORITATIVE_FACT | none |
| P6 | publishing | EXTRACTED (defeasible) filed as AUTHORITATIVE_FACT | ALLOWED |
| P7a | library | worsen a RESOLVED concern | ALLOWED: WORSENED with `resolvedAt` set |
| P7b | library | IMPROVED with an identical snapshot | ALLOWED |
| P7c | library | resolve a RESOLVED concern | ALLOWED |
| P8 | healthcare | fields on INACCESSIBLE | `kind, reason`; no viewer |
| P9 | integration | source clock one second ahead of ours | REFUSED |
| P11 | CRM, legal | Lead L-42 versus Account L-42 | different identities |
| P12 | manufacturing | CAUSED_BY typed by a party without standing | ALLOWED |
| P13 | library | bare `confidence: 0.92` on a link | ALLOWED |
| P14 | library | DERIVED_FACT over a FORECAST value, `restsOn` omitted | ALLOWED as DERIVED_FACT |
| P17 | receivables | 09:00 Ljubljana plus `days(30)` across the clock change | 10:00 local |
| P18 | kernel | a class for a customer's claim about our item | none of six |
