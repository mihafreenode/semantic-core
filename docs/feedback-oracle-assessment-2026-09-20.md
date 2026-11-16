# Feedback machinery and a partial oracle: design assessment

Date: 2026-09-20. Subject: a design lens offered for the repository's direction: treat the agent as a capable, fallible generator and surround it with checks that recognise classes of reasoning failure, the way compilers, linters and tests surround code generation; when a failure is found, preserve it in the strongest form the repository has, so that later agents meet better feedback; and let a reverse-engineered model become maintained knowledge through ordinary engineering work rather than stay a snapshot. Assessed against what exists. Nothing was implemented; the inquiry slice stays frozen until its first real witness has run.

## 1. The lens, in the repository's own words

The lens is not new here; it names what the repository has been doing and gives the lifecycle a shape it can be held to.

- Principle 8 of the agent guide: deterministic validation replaces guidance wherever an invariant can be mechanically enforced, and an invariant that is stated and not enforced says so where it is stated.
- The mutation harness: every guarantee must fail a deliberate mutation, because a test that passes against broken code is not evidence.
- The review and reconciliation records (`docs/reconnaissance-reconciliation-2026-09-13.md`): each finding with a verdict, the correction, the regression test and the mutation, in one table row. That row is the lens's loop, generate, check, identify the class, repair, preserve, protect, already in use.
- The open questions Q21 to Q46: almost every one is a failure shape met in a real run, recorded with the evidence that exposed it, and closed, where it was closed, by a refusal, a test and a mutation. Q46 is the whole loop in six lines.
- The trial record (`docs/reconnaissance-trial-medusa-2026-09-13.md`): three findings bound to the skill as worked cases, and one check considered and declined with a reason, because it could not tell "only one door recorded" from "only one door read" and would fire on every young model.
- The draft check's two counts, examined and subjects: a rule that examined nothing reports the same zero findings as one that passed, so the check says which. That is the lens's most important property, that an unknown is a successful result, already built.

What the lens adds is a default: that every discovered bad conclusion is first asked whether it is a class, and that the answer is recorded even when it is no.

## 2. Two shapes of check exist, and the oracle is the second

**Refusals.** A factory throws on the first invalid record: thirty-nine sentences in the reconnaissance model, thirty-one in the inquiry. A refusal is the right form when the record must not exist: an inferred artefact as evidence, a resolution that picks a side, knowledge bearing on the target. It is not the right form for reasoning quality, because a claim can be perfectly well-formed and still stronger than its evidence, and because one refusal at a time is how a factory speaks, not how a reviewer does.

**Reports.** `checkDraft` returns findings by kind with a line and a message, and beside them how many candidates each rule examined and how many subjects the model held for it. `resolveProposal` returns each label's availability with the gap in words. `staleness` returns what to re-evaluate. `analyseChange` returns threads phrased as questions. The reconnaissance brief and the inquiry document render all of these without deciding anything.

The four outcomes the lens proposes map onto the report shape without a new word:

| outcome | what it already is |
| --- | --- |
| PASS | a rule that examined every subject and found nothing |
| OBJECT | a finding: a citation that does not resolve, a weak proposition stated flat, a false "settled", an open conflict omitted, a consequence nothing supports; or a refusal, at construction time |
| NEEDS_EVIDENCE | a thread (weak edge, frontier, unstated meaning), an open question with its settler, an UNSUPPORTED or SUSPECTED standing, a qualifier demanded |
| UNKNOWN | examined zero of many subjects; a label MISSING or NAMED; no proposition about the concept asked; a rule that cannot fire on this input |

The decision rule the trial already applied belongs here as the general one: a check that cannot distinguish two situations does not OBJECT; it reports NEEDS_EVIDENCE with the counts, and the agent reasons about the counts. Choosing the outcome class by what the machinery can distinguish is what keeps a false objection from becoming a rule people route around.

## 3. The listed failure classes against what detects them today

| failure class | detected by | shape | what is missing |
| --- | --- | --- | --- |
| evidence supports a narrower claim than made | standing and licence (asserts, demonstrates, implements, claims, suggests, searched, declares); the qualifier rule on weak standings; the layer matrix showing which layers were read | refusal for the record, report for the draft; rendering for layers | the *width* of a claim (all orders, every entry point) is prose, and nothing compares it with what was inspected. A SEARCH's enumeration and a built artefact's `reached` are the carriers of "what set was inspected"; comparing them with a claim's scope needs the claim to say its scope, which it does not |
| intent or a plan promoted to implemented reality | nothing; a plan recorded as DOCUMENTATION grades ASSERTED | none | G1 of `docs/product-qa-assessment-2026-09-19.md`: the model has no tense |
| one observed interface promoted to a system-wide rule | the reachability guard (a declaration is not enforcement until something reaches it); the enforcement-layer matrix showing silence per layer; the workflow's "compose the path" | refusal and rendering | the check the trial declined: "only one door recorded" against "only one door read". As NEEDS_EVIDENCE with the count of entry points recorded, it is buildable; as OBJECT it is not |
| failure to find treated as evidence of absence | SEARCH requires its enumeration; by NAME suggests only; the draft check demands the hedge; a negative claim carries no consequence clause | refusal and report | none for the record; the consequence clause is guidance, and the draft check sees only the "Why it matters" form |
| a sample generalised to a population | nothing mechanical; the audit pack's standpoint (a procedure licenses one kind of conclusion; a conclusion is about a population, a period and a method) is prose | none | an evidence record has no population or period. The audit witness is where this will show; do not add the field before it does |
| current implementation presented as historical intent | INFERRED (implements) kept apart from ASSERTED (asserts); the CONSTRUCTION subject | derivation | INFERRED is not hedged by the qualifier rule (G2); an audience that hears "designed to" for "the code does" is not protected |
| two distinct concepts collapsed by similar terminology | label is not identity; NAMING suggests only; one edge is one proposition; the modelling skill's premature-abstraction example; the corpus's rule to keep two look-alikes apart and record the question | refusal for the edge, guidance for the concept | UNKNOWN by design: the machinery cannot see that two concepts should be one or two; it can only refuse to let a name count as evidence |
| an inference reappears as an observation | an evidence record with INFERRED or DERIVED provenance is refused; `isCitableAsEvidence`; grounding INFERENCE for a proposition nothing bears on | refusal and derivation | the laundering path: an inference written as DOCUMENTATION or TESTIMONY with an anchor nothing resolves. The draft check resolves `[[ID]]` citations in the model; nothing resolves an anchor in the target. That check belongs to the workspace that has the target, as `check-artefacts` belongs to the one that has the pages |

The oracle questions the lens lists fall the same way. Licensed by the recorded evidence: yes, standing and grounding. Exceeds inspected scope: partly, by layer and by enumeration, never by the prose of the claim. Inference promoted: yes. Intent as implemented: no. Conflicts with something established: yes, once the bearing is recorded, and only then; the machinery detects recorded contradictions and never discovers one between two sentences, which the draft check's concordance says plainly by listing passages for a person to re-read. Independent evidence from one upstream: no, and `method.md` says so; the bearing's note is the carrier. Absence claimed for not found: yes. Falsified knowledge still presented as true: yes, `staleness` for the evidence, `check-artefacts` for the pages, and a settled rule with diverging evidence rendered as such. Applicability unresolved: yes, in the inquiry and in the catalog's verdicts. Evidence not yet acquired: yes, threads and open questions.

## 4. The reverse-engineering lifecycle, mapped

The four situations the lens distinguishes have homes, and the vocabulary is the existing one.

| situation | in the repository |
| --- | --- |
| discovery: the system does something the model did not capture | a findings file: evidence, a bearing, where needed a concept or a proposition, merged through the same factory (`examples/recording-findings.md`) |
| correction: a claim is falsified or must be narrowed | a CONTRADICTS bearing; the opposite as its own proposition; a `Conflict`; a `Resolution` naming the refined proposition; the old bearing stays. Never an edit, never a deletion |
| decision: the desired behaviour is changed on purpose | an `Acceptance` with CONFIRMED provenance from someone with standing; the decision register; a request that arrives as a semantic delta, never as a proposition |
| implementation convergence: surfaces brought to an established rule | a settled rule with diverging evidence rendered under Known discrepancies until the layer moves; each row of the differences becoming the request of a change analysis; a new evidence record at the new revision bearing SUPPORTS |

Negative knowledge has homes too: a FORBIDS relationship; a precedent's deliberate negative space; a withdrawn difference that keeps its reasoning; the corpus's negative-space record. "This subsystem is deliberately outside the rule" is a proposition like any other, and the one most worth recording before an agent makes the over-broad consistent change.

What is missing is the trigger, not the shapes. Nothing in the repository method's definition of done asks a closed defect what it taught the model. The routing table in its section 9.4 is one row short: *a bug whose investigation strengthened, weakened or falsified a proposition* goes to a findings file and a bearing, and a defect closed without that row, or without the sentence "nothing durable learned, because", is incomplete under the method's own falsifiable-status rule. This is one sentence in `method.md`, and it should be written when a real project adopts the method, with that project's first bug as its witness; `stale` already supplies the mechanical list of what to re-read after the code moved.

## 5. How much oracle the existing machinery yields

Enough to be worth using, and not more than the two witnesses will justify. The honest inventory:

- **Already an oracle**, in the four-outcome sense, for a well-formed record: standing, grounding, the qualifier rule, the reachability guard, SEARCH enumeration, staleness, open conflicts, the proposal check's availabilities, the draft check with its counts.
- **Buildable as a report over an inquiry record in a small step**, once the retrieval and product-Q&A witnesses have produced real failures to shape it: one command that, for each answer claim, returns PASS, OBJECT (unhedged weak, unknown citation), NEEDS_EVIDENCE (UNSUPPORTED, an open question about its concepts, INFERRED for an audience that acts on the answer) or UNKNOWN (no proposition about the concept asked; examined zero of many), with examined and subject counts beside each rule. It reuses `groundingOf`, `standing`, `openQuestions` and the draft check's counting discipline, and it adds no vocabulary: the four words are outcome names of a report, and each is a finding, a thread, a gap or a clean count underneath.
- **Not buildable from what exists, and to be held**: scope width from prose; sample against population; independence of upstream sources; tense. Each waits for the witness that shows its shape, and each is recorded here so that it is met as a known class rather than a surprise.
- **Not to be built at all**: a truth oracle; natural-language detection of negation, quantifiers or contradiction; a trustworthiness score; a general contradiction discoverer. The repository's stance that a contradiction is data once recorded, and that discovering one is reading, holds.

## 6. The lifecycle for a discovered bad conclusion

The form already in use, stated once so it can be followed rather than rediscovered:

1. the reviewer's finding, with the evidence that shows the conclusion was wrong;
2. a reconciliation verdict, ACCEPT, PARTIAL, REJECT or DEFER, with the reason;
3. the question whether it is a class: does the failure recur across agents, models or vendors? The trial's second run is the model for answering this honestly, and it answered "the enforcement gap, three for three, is the method's; the other two are one agent's";
4. the correction, in the strongest form the class allows: a factory refusal where the record must not exist; a report finding where the claim may exist and be objected to; a NEEDS_EVIDENCE with counts where the machinery cannot distinguish; a skill example where only reading can catch it; a precedent where a scenario forces a distinction;
5. a regression test and a mutation, so that the correction is itself protected;
6. an open question where the class is seen but its shape is not settled, with what would settle it;
7. nothing about the case that produced it: the failure travels as a neutral scenario.

Step 3 has a corollary the lens states and the trial record confirmed: a corrected answer fixes one run, and the decision not to add a check is also a decision worth recording with its reason.

## 7. Recommendation

Adopt the lens as the stated lifecycle, which costs one paragraph in the agent guide once the two pending witnesses have been run and can be cited, and no code now. Then, in this order and each on the evidence of a real failure:

1. the observations from the retrieval and product-Q&A witnesses, classified by the table in section 3;
2. the claims report over an inquiry record with the four outcomes and the two counts;
3. plan evidence and tense (G1), in whatever shape the product-Q&A witness shows;
4. the definition-of-done row in the repository method, with a real project's first bug as its witness.

The property the lens asks for, that each significant investigation leaves the repository easier and safer for the next agent, is the property the reconciliation records already have for this repository's own machinery. The work is to give a project that pins semantic-core the same loop over its own model, and the trigger for that is a bug, not a framework.
