# The specification assurance method

Frozen 2026-10-10 with a narrower claim (`SKILL.md`, "The frozen contract"). Wherever this method says a finding **blocks** a clause or a case **waits**, read it as: the finding names an **advisory candidate wait**. An independent reviewer confirms it before work is held; it never prevents implementation by itself.

## The record

An assurance record is one JSON file (`templates/assurance.template.json`):

| part | what it holds | who writes it |
| --- | --- | --- |
| `inquiry` | an unchanged inquiry record (`src/inquiry`): parties, concepts, every clause and observation as a TARGET proposition, evidence with anchors and provenance, bearings, conflicts, questions, procedures, acceptances | you |
| `sources` | each supplied source: its role, edition, status, the anchor system its evidence uses, what it claims about its own authority, whether it declares a keyword convention, whether it marks its examples | you |
| `designations`, `grants`, `precedence` | which source governs (the asker says), which grants what to whom (a normative source says), which source prevails for a concern (the asker or a normative source says) | you, each with the evidence that says it |
| `clauses` | for each TARGET proposition that states what a source says: its source, edition, anchor, concern, form, modality as written, scope, party, condition, permitted variation, and what it asserts about the world, if anything | you |
| `discrepancies` | the disagreements you found and their kind | you; the machinery checks each kind's shape |
| `decisions` | decisions someone with standing must take, each with the question, the proposition that would record it, the clauses it holds or concerns, the findings it would settle, and your recommendation | you |
| `conformance` | optional: one implementation's version, environment and suites, its observations against the clauses, and the claims made about it | you |
| `notAssessed` | parts of the material you did not extract into clauses | you |

Everything else is derived and never written: each source's authority, each clause's classification, the derived findings, what blocks what, the preflight, the conformance outcomes and claim verdicts. If you find yourself writing a verdict into the record, record the evidence or the question that would derive it instead.

## Parties and scope

The material under assessment is the **target**: the specification and everything around it. What a source says is a TARGET proposition ("Edition 2.0 says the host MUST ..."), supported by DOCUMENTATION evidence anchored in that source. What an implementation does is a TARGET proposition supported by IMPLEMENTATION (code read), TEST or OBSERVATION (run) evidence. The implementer is the **asker**: their scope note, target edition and designations are TESTIMONY under an asker role. Semantic Core's own knowledge (what BCP 14 keywords mean when declared, what a conformance relation is) is **knowledge**, and the inquiry's boundary applies: knowledge never bears on a TARGET proposition.

## Classification of a clause (derived)

| condition | classification |
| --- | --- |
| the source holds no normative authority | NOT_NORMATIVE (an implementation, design or report choice) |
| normative source, form EXAMPLE, examples not declared normative | ILLUSTRATIVE |
| MUST / MUST_NOT / SHALL / SHALL_NOT | REQUIREMENT |
| INDICATIVE (a binding statement without a keyword: "the header is 16 bytes", "we use contract v5") | REQUIREMENT, reported once per source as INDICATIVE_READ_AS_BINDING |
| SHOULD / SHOULD_NOT | RECOMMENDATION |
| MAY | OPTION |
| DESCRIPTIVE (an overview, a name, a definition that binds nothing) | DESCRIPTIVE |
| SILENT (rests on a SEARCH that found nothing) | SILENCE |
| UNSTATED (the obligation cannot be read from the words) | AMBIGUOUS, and it blocks itself |

The modality is recorded **as written**. Choose INDICATIVE over MUST when the text has no keyword: writing MUST invents a strength the text does not state. Choose DESCRIPTIVE only when the text describes and fixes nothing. If neither the source nor a governing text declares its keyword convention, the classification still reads the keywords in their usual sense and the derived UNDECLARED_KEYWORDS warning says that this is an assumption.

## What a clause constrains

`scope` says what a check can establish, and the preflight's proposed checks follow from it:

| scope | constrains | what a finite test can show |
| --- | --- | --- |
| SINGLE_RUN | one execution's observable result | a failing run shows a violation; passing runs show conformance for what ran |
| ACROSS_RUNS | a relation between executions (determinism, consistency, isolation between sessions) | needs at least two runs per case; never establishes the property in general |
| EVENTUAL | something that must eventually happen | only behaviour within an explicit bound, which is an assumption you state |
| STATIC | structure (a schema, a configuration, a route table, a policy) | the artefact as built at a revision, not its behaviour |
| UNCLEAR | you cannot tell | nothing yet: decide what the clause constrains first |

Requirements over sets of executions (confidentiality, non-interference) cannot be expressed as a set of permitted single results; if a specification states one, record it as ACROSS_RUNS and say so in the condition.

## Findings

**Derived** (computed for you):

| kind | when | blocks |
| --- | --- | --- |
| AUTHORITY_CLAIM_NOT_GRANTED | a source claims normative, source-of-truth or reference status it does not hold | nothing |
| UNDECLARED_KEYWORDS | a normative source uses requirement keywords and no declared or imposed convention is recorded (or the search was never recorded) | nothing |
| UNMARKED_EXAMPLES | a normative source has example clauses and does not mark them, or the marking was never recorded | nothing |
| INDICATIVE_READ_AS_BINDING | a normative source's keywordless statements are read as requirements | nothing |
| EDITION_CHANGE | one concern, two versioned editions, different modality; an unversioned source is compared with no edition | nothing |
| MISSING_PRECEDENCE | two sources that hold or claim normative authority define one concern in prose or schema, and nothing orders them | the definitions, only when both are normative and a recorded conflict says they differ |
| NO_NORMATIVE_SOURCE | a self-claiming source is the only voice on some concerns | nothing |
| NO_TEST_COVERAGE | target-edition requirements with no test-suite clause on the same concern for the same party (a SILENT suite clause covers nothing) | nothing |
| CONTRADICTED_BY_EVIDENCE | what a clause `asserts` about the world is contradicted by the record's evidence | nothing; for a normative clause it says to ask whether the text is stale or the implementation departs |
| UNCLASSIFIED_CONFLICT | an open conflict no discrepancy classifies by citing both its sides | nothing |
| UNSUPPORTED_CONFORMANCE_CLAIM | a conformance claim the observations do not support | nothing |

**Recorded** (yours, shape-checked). Every kind that names a `conflict` must cite both of its sides:

| kind | cite | blocks |
| --- | --- | --- |
| CONTRADICTION | two or more normative clauses, and the inquiry conflict between them | the normative clauses, until a resolution is recorded and its refined proposition accepted by the specification's side or the asker |
| EXAMPLE_CONTRADICTS | an illustrative example of a normative source, the prose it disagrees with, and the conflict | nothing; do not copy the example. A third party's example is DEVIATES; an example the source declares normative is a CONTRADICTION |
| DEVIATES | a normative clause and a non-normative one (implementation, reference, design), with the conflict | nothing; do not copy |
| INCONSISTENT | two clauses of one non-normative source that cannot both hold, with the conflict | nothing; do not rely on that source on this point |
| RELIES_ON_UNREQUIRED | a non-normative clause that depends on something a normative clause leaves optional, conditional or open | nothing; an interoperability risk |
| PERMITTED_VARIATION | a normative clause that is an option, a recommendation, conditional, silent, or states its variation | nothing; an interoperability risk when you say it is |
| STRENGTH_INFLATED | a normative clause that is not an unconditional requirement, and the source treating it as one | nothing; do not copy |
| UNSUPPORTED_REFERENCE | the clause naming something, and the SEARCH that did not find it | nothing; do not copy |
| UNVERIFIED_CLAIM | a claim of behaviour or status no test or observation supports | nothing; do not copy |
| AMBIGUITY | the normative clause whose reading is undecided, and the question that would settle it | that clause, until the question is answered by the specification's side (an accepted answer, or an answer borne by a normative source) or a decided decision names the finding in `settles`; nothing, when the finding states a `safeReading` (the clause proceeds with it) or an `onlyWhen` case (the clause proceeds, and only that case waits) |

Each finding says where the defect lies: **in the specification** (every cited clause is normative or one of its examples) or **in another source**. Report the first to the text's owners and the second to the implementation's.

Where you are unsure which kind applies, the safer choice is the one that blocks less and warns more: a block must be justified by the text. Before you record an ambiguity, search the text for a passage that settles it: a later section often states when a rule applies. If one does, there is no ambiguity. If the readings part only in one case, say so with `onlyWhen`: the clause proceeds, and only that case waits. If one way of implementing satisfies every reading (always send the optional field; accept both forms), say so with `safeReading`: the clause proceeds with it, and the question stays open for the text's owners. Only an ambiguity with neither holds its clause.

## Decisions

A decision is a question someone with standing answers for this implementation. It names the question, the proposition that would record the answer, the clauses it holds (`blocks`), the clauses it bears on without holding (`concerns`, printed beside them), the blocking findings its acceptance would release (`settles`), and your recommendation. Only an `Acceptance` by the asker's side or the target's side decides; an acceptance by Semantic Core's knowledge is refused. Nothing else is released by a decision.

## Conformance evidence

Run evidence (TEST, OBSERVATION) and built evidence (IMPLEMENTATION, CONTRACT, SCHEMA) count for an implementation only when they are evidence from the target, anchored in the implementation itself or in a suite named in `conformance.suites`, at the implementation's `version`. A vendor's CI, the SDK's own tests or the implementer's laptop run are evidence about something else. Documents and reports about the implementation count as claims.

## What is derived for you, and what is yours

| deterministic | interpretive |
| --- | --- |
| who holds authority; each clause's classification; every derived finding; what blocks what and what releases it; where each defect lies; the preflight lists; the checks; the conformance outcomes and claim verdicts; the documents, byte-identical across runs | which sources to read; what each passage says (the clause and its modality as written); which concern it is about; its scope, party and condition; what it asserts; which discrepancies exist and their kind; whether an observation passed; who must decide what; your recommendation |

## Limitations of this method (documented, not engineered around)

- **It judges only what was extracted.** A concern with no clause is neither safe nor blocked, and an implementation defect no clause touches is not found. The preflight states how many clauses on how many concerns were extracted and lists `notAssessed`. Read broadly before recording.
- **A clause that leaves out an alternative misleads.** If the text allows a value in two places, or two message shapes, record both; a clause naming only one will be listed as safe and steer the implementer away from the other.
- **A bearing lifts the whole proposition.** The inquiry model cannot say that evidence supports one clause of a sentence. Write one clause per proposition; split a passage that states two obligations.
- **No quantifier.** One observation of one run supports "the host forwarded the result in this run", not "the host always forwards". Write the proposition at the scope the evidence covers.
- **Conditions and claim classes live in the overlay.** The inquiry model has no condition, no proposition-to-proposition relation and no claim class; the clause fields `condition`, `variation`, `form`, `modality`, `concern` and `asserts` carry them beside the record. The machinery reads them; the inquiry does not.
- **`concern` and `party` are your judgement.** Edition changes, precedence and coverage are computed per concern, coverage also per party; two clauses about the same thing under different keys will not be compared.
- **Compatibility of contents is not computed.** The machinery cannot tell that one policy value contradicts another, that two schemas differ, or that a stale document names an old version; you record the conflict and the discrepancy, and the machinery checks its shape. Two normative definitions with no recorded conflict are read as agreeing.
- **A stale normative statement has no kind of its own.** Record what it asserts with `asserts`; when the implementation contradicts it, the preflight asks whether the text is stale or the implementation departs. Once you know, record an AMBIGUITY with the question to the text's owners, or a DEVIATES.
- **A claim is recorded for what it claims.** A file that calls itself the "source of truth" for generating something else is not claiming authority over the specification; record a `claims` entry only when the passage claims authority over the content.
- **A PASS or FAIL is your reading.** The machinery checks whose evidence an observation rests on and at which revision, not what the evidence says.
- **Anchors and ids are kernel subject references.** A segment may contain only letters, digits and `_ . : + @ -`: no `/`, no comma, no whitespace. Write a nested file path with its separators replaced (`src.host.serve.ts:L74-101`) and a set of lines as one range (`L40-55`); this is the kernel's rule, not this skill's.
- **Reports are not observations.** An issue report or a vendor statement is TESTIMONY or DOCUMENTATION: it says what someone reported. The preflight's limits list every such record.
