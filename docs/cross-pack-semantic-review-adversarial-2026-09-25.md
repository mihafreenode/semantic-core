# Cross-pack semantic review, adversarial: did the evidence earn the three changes?

Date: 2026-09-25. Subject: `docs/cross-pack-semantic-review-2026-09-25.md` (below, "the review"), its three proposed representational changes (a DEPARTURE conflict, a MAY_SETTLE declaration, `Evidence.of`), its six record rules, its rejected concepts, its Q59 claim and its claim that the frozen `src/normative` stays untouched. Review only: nothing in `src/`, `packs/`, `corpus/`, `catalog/`, `tests/` or the open-questions register was changed, and no source was acquired. The review is not rewritten; where this record and the review disagree, this record is later and the owner decides.

**AI-generated, human-directed.** Produced by one session that had no part in the review, in the stage 1 to 3 work or in the packs. It read the repository's instructions, the review in full, the reconnaissance model (`src/reconnaissance/model.ts`, `change.ts`, `document.ts`, `draft.ts`, `work.ts`), the inquiry boundary, the frozen normative module's settler and digest code, the precedents and open questions the review cites, the stage 1 to 3 records where the review relies on them, and the catalog entries behind the witnesses the promotions depend on. It ran synthetic probes against the current code (appendix). **Disclosure.** The brief asked for Part C's first phase to be built blind to the review's section 3.3. This session read the whole review, section 3.3 included, before the phases were separated. Phase 1 below is therefore not blind. It was built from the second stage 3 slice's proposal and from probes whose output is reported as the code produced it, and its conclusion is stated before section 3.3 is engaged. A blind repeat of Part C phase 1 by another agent would be the honest remedy, and section 14 asks for one.

Severity is used only for actual problems. **P0**: the promotion as proposed would make the model semantically unsound. **P1**: a material hole in a shape or a defect in existing code that makes a sentence false. **P2**: an ambiguity to decide before coding. **P3**: naming, documentation or presentation. A finding marked *executed* was reproduced against the current code. A finding marked *design* is shown by the smallest world in which the proposed shape reads wrongly, because the shape does not exist to run.

## 1. The verdicts

| promotion | verdict | the reason in one sentence |
| --- | --- | --- |
| DEPARTURE | **ALREADY_EXPRESSIBLE** | The reconnaissance model already has a departure reading (a settled proposition with contradicting evidence) that the page, the draft check and the change analysis all use, and every executable witness of rule against practice represents it as a prescriptive object plus facts plus a derived comparison, never as a stored conflict. |
| MAY_SETTLE | **BELOW_THRESHOLD** | No reconnaissance witness has a settlement by the wrong party acted on, the two corpora that meet authority handle it locally and deliberately withheld a general shape, and the proposed shape fails its own counterexample, since a self-written mandate grades exactly like an appointment. |
| `Evidence.of` | **PROMOTION_NEEDS_REVISION** | The gap is real and narrow: it appears only where an artefact's kind licenses less than *demonstrates*, which is a notebook, a document or testimony but not a controller log. The proposed licence rule is a P0, because it lifts any world fact to DEMONSTRATED once the record concept appears in the proposition's `about`. |

Two defects in existing code were found on the way. Neither needs a new concept:

- **Laundering already exists.** *Executed, P1.* The page renders any settled, contradicted proposition as "Settled rule, implementation diverges". That includes a plain contradiction between two accounts of one fact, settled by one person's acceptance, and an authority's dissenting email.
- **The first acceptance wins by input order.** *Executed, P2.* The settler the page names depends on the order of the acceptances in the input. The frozen normative module already works around this.

The laundering the brief asked us to look for in DEPARTURE is therefore not new. It is already present, it reaches the product page, and the review did not see it.

## 2. Part A: DEPARTURE

### 2.1 The proposed concept

The proposal: `Conflict` gains `kind: CONTRADICTION | DEPARTURE`. A DEPARTURE names a `rule` end and a `practice` end, and `Resolution` refuses it. It closes in one of three ways: acceptance of the rule end, which makes the practice a defect; acceptance of the practice end with a reason by a declared settler, which makes it a concession; or a new rule. A closure with no reason is refused.

### 2.2 The need, against the current model

Four fresh worlds were built against the current factory (appendix, A1 to A4).

- **Manufacturing.** *Executed.* A revision-4 work instruction (DOCUMENTATION) and a line-3 controller log (OBSERVATION) disagree about when a part is measured. We tried three constructions.
  - **One descriptive proposition, unsettled.** It reads CONTRADICTED, low confidence, not accepted. The change analysis raises a CONTRADICTION thread whose question is *"Is the rule wrong, too broad, or is the contradicting artefact a defect or a privileged exception?"* (`src/reconnaissance/change.ts:345`). That is the departure question, asked in the departure's own terms: a defect, or an exception.
  - **The same proposition, accepted by the production manager.** It reads settled and CONTRADICTED. The page prints "Settled rule, implementation diverges: ... settled by plant/Person/production-manager ... Diverging evidence: E-LOG". The draft check demands the proposition under "Current implementation differences". This is the documentation workflow's construction (`.agents/skills/reconnaissance/method.md`, "Settled is not the same as accepted"; `src/reconnaissance/document.ts:382`; `src/reconnaissance/draft.ts:440`). It answers Q24's sentence: the differences list gaps between the decided rule and what runs.
  - **The prescriptive wording.** The rule is stated as a proposition about a concept of kind RULE ("Work instruction rev 4 requires the part to be measured after operation 30"), which is ASSERTED and accepted. The practice is stated as a fact, DEMONSTRATED. Nothing contradicts anything and no `Conflict` is needed. The two stand independently, which is exactly what the review says the model cannot do.
- **Software.** *Executed.* A specification paragraph and a test support "approved orders cannot be edited", and a trace of a 200 response to a PATCH contradicts it. It reads CONTRADICTED. With the product owner's acceptance it becomes the settled divergence above. This is the construction the real reconstruction runs used, and Q30 was closed on it.
- **Planning.** *Executed.* The week-39 plan read as a statement of the plan is ASSERTED. The same plan read as a fact about the routing is CONTRADICTED by the manufacturing-execution log. The model does not lie in either construction. The wording decides which sentence is recorded, and the plan-as-plan wording keeps both true.
- **A genuine contradiction.** *Executed.* An operator's account against the log about one past act reads CONTRADICTED, with the same thread and the same question. Before anyone accepts either account, it is indistinguishable from the unsettled manufacturing construction. That is right, because the question for both is the same: which artefact is the defect.

The answers to the brief's questions, against the current model:

- **Can it represent the situation without lying?** Yes, in two ways. The descriptive proposition plus an acceptance is the construction the machinery reads. The prescriptive wording plus a separate fact is the one that is honest before anybody settles anything.
- **Does it turn prescription into weak evidence about practice?** Only under the descriptive wording, and there the licence word *asserts* is the model's stated reading of documentation: "documentation asserts intended meaning" (`src/reconnaissance/model.ts:41`). The rule's authority is carried by the acceptance, not by the licence.
- **Can two propositions and a `Conflict` preserve the meaning?** They can, but a `Conflict` says the two "cannot both hold as stated" (`model.ts:475-478`). Under the prescriptive wording they can both hold, so a `Conflict` is the wrong record, and no conflict is needed.
- **Can a `Resolution` merge rule and practice?** Yes. *Executed:* a resolution refining to "measured after operation 30 or 40" is accepted, and a resolution picking the rule end is refused. This is not specific to departures. The factory cannot judge whether any refinement is a good one, for a contradiction either.
- **Does the change analysis misclassify?** The thread kind is CONTRADICTION, but its question already offers the departure's readings. One real cost is P3: a settled divergence still raises the thread on every change that reaches it, because the thread reads `summary` and not `settled` (`change.ts:336-346`).

**What the current model does lose.** Two things, and neither is what the review names.

1. **The machinery sees a departure only under the descriptive wording plus an acceptance.** Under the prescriptive wording, which is the honest one, the page and the draft check are blind to it. *Executed:* the prescriptive world draws no difference finding. The recorded worlds, the real runs, all used the descriptive construction, so no held witness was harmed.
2. **The existing departure reading cannot tell a rule from a fact.** *Executed, P1:* the genuine-contradiction world, with the shift lead's acceptance of the operator's account, renders "Settled rule, implementation diverges: F-30 'On line 3 in shift 2 the part was measured after operation 30' ... Diverging evidence: E-LOG". A person's acceptance of one account of a past act is presented as a rule the implementation departs from. The same happens when the contradicting evidence is a person's word (Part B, world B4). This is exactly the laundering the brief feared from DEPARTURE, done today by the `settled` reading. It needs no mislabelling, only an acceptance.

### 2.3 Attacks on the proposed shape

Each attack assumes the proposal is implemented as written.

- **A-1. Laundering a contradiction.** *Design, P1.* Take the claim-versus-record world: the driver's account that the customer was closed, and the customer's email that it was open. Label the driver's account `rule` and the email `practice`. Then accept the driver's end with a reason. The proposal allows this as closure "by accepting one end", which is picking a winner, the thing `Resolution` refuses today ("choosing a winner deletes the other from history", `model.ts:825`). The conflict leaves `openConflicts`, and no refined proposition was ever written. Nothing in the proposal checks that the rule end is prescriptive: `rule` and `practice` are unchecked labels. Both ends can be rules, and both can be observations.
- **A-2. A confirmation read as a permission.** *Design, P1.* An `Acceptance` is "a person or team accepting a candidate proposition" (`model.ts:505-509`). Accepting the practice end, "the part is measured after operation 40", is a person confirming that it happens. Under the proposal it is also the concession that permits it. The quality engineer who confirms the log reading has conceded the departure. Two acts, confirming a fact and authorising a deviation, are one record.
- **A-3. A departure closed before it was seen.** *Design, P1.* The production manager accepted revision 4 when it was issued, months before anybody read the log. Under the proposal that acceptance closes the new departure as a defect, because the rule end is accepted. The acceptance is of the proposition, not of the departure, so nothing ties a closure to the departure it closes. The same hole defeats "a closure with no reason is refused": there is no closure record to hold the reason.
- **A-4. The "new rule" closure has nowhere to attach.** *Design, P1.* The proposal refuses `Resolution` on a DEPARTURE, yet its third closure is a new rule outranking the old. A new rule is a new proposition, and the only record that links a new proposition to a conflict is a `Resolution`. Refusing it removes the one mechanism by which an amendment could close the departure. The same refusal blocks a legitimate refinement that explains both ends: "rev 4 requires measurement after operation 30 except on line 3, where concession C-12 moves it to 40".
- **A-5. A departure can be wrong and cannot be borne on.** *Design, P1.* The reconnaissance model's own rule is that a relationship "is a proposition because it can be wrong" (`model.ts:24-26`). A departure is an agent's inference. Operation 40 on the log may be operation 30 renumbered by a controller update. A `Conflict` has no bearings, no standing and no acceptance, so the claim that a departure exists becomes the one reconnaissance assertion that no evidence can contradict.
- **A-6. It changes what `Conflict` means for every consumer.** *Design, P2.* "Two propositions that cannot both hold" becomes "two propositions that may both hold". `openConflicts` feeds the change analysis's conflict threads, the draft check's UNRESOLVED_CONFLICT_OMITTED, the inquiry's questions and the page. Each would need to branch on `kind`, and a default of CONTRADICTION means a missed branch fails silently.
- **Several departures on one proposition, a departure against a departure, a practice that becomes the new rule.** None of these is refused or specified. The last case is ledger-lab I-7's amendment, and it runs into A-4.
- **Permitted departure against unapproved deviation.** Under the proposal the difference is carried entirely by who accepted which end. A-2 shows that acceptance cannot carry it. MIL-HDBK-61A's deviation is a written authorisation for a stated number of units or a stated period (wave record, lines 4282 to 4288). That is a permission record with its own scope. Neither a conflict kind nor an acceptance holds that scope.

### 2.4 The smallest corrected shape

None is to be built now. The meaning is expressible, and nothing a held witness needs is lost. What the evidence does justify:

1. **Repair the existing reading, not a new relation.** *P1, executed.* The page's "Settled rule, implementation diverges" and the draft check's "settled with diverging evidence" should fire only on a proposition that is about a concept of kind RULE or OBLIGATION (kinds that exist today), or only when the contradicting evidence is of a kind that shows what runs (TEST, OBSERVATION or a built kind), or both. Otherwise the reading should be neutral, for example "settled; contradicted by ...". Which of the two conditions to use is the owner's choice (section 9, first question). It is a narrowing of one reading in two perspectives. No type changes.
2. **State the two constructions in the method.** The machinery reads a settled descriptive proposition. The prescriptive wording, a proposition about a RULE concept plus a fact, is the honest form before anybody settles the rule, and the machinery does not see it as a difference. The method's instruction "record not-X as its own proposition ... and a conflict" should add that a rule against a practice is not a conflict (the review's own section 6 bullet, which this record keeps).
3. **If a later held witness needs the machinery to recognise a departure under the prescriptive wording**, the smallest shape is not a conflict kind. It is a proposition, so that it can be wrong and be borne on, whose ends are checked mechanically: the rule end is about a RULE or OBLIGATION concept, and the practice end is not. It should carry no closure semantics, and a permission to depart should stay out of it. No such witness is held.

### 2.5 Verdict

**ALREADY_EXPRESSIBLE.** The review's minimal counterexample is real, but it is a guidance choice. The same sentence has a construction the machinery already reads, and a second construction that is honest where the first is not. The proposed shape has five material holes (A-1 to A-5). The review's claim that "the reconnaissance model still collapses" rule and practice holds for one wording and not for the model.

## 3. Part B: MAY_SETTLE and Q58

### 3.1 The proposed concept

The proposal: a RELATIONSHIP of kind MAY_SETTLE from a party concept to a proposition, with a free-string `purpose`. Its period and its instrument are carried as the proposition's evidence. `standing()` gains a `settledBy` distinct from `acceptedBy`. An acceptance settles when its source is the subject of a declaration whose own standing is DEMONSTRATED or ASSERTED and not contradicted. All acceptances are read.

### 3.2 What the current model loses

*Executed* (appendix, B1 to B4):

- **Two acceptors.** The chief risk officer and an engineer both accept "the arrangement supports a critical function". The model reads settled, accepted, and `acceptedBy` is whichever acceptance comes first in the input. Reversing the order names the engineer. Deleting the officer's acceptance leaves the engineer settling it. The loss is genuine: nothing says whose acceptance counts. The order dependence is a defect in its own right (P2): the page's settled line (`document.ts:199-206`) and `acceptedBy` (`model.ts:973`) take the first entry. The frozen normative module already omits `acceptedBy` from its digest for this reason (`src/normative/normative.ts:1318-1320`).
- **An acceptance by anybody accepts.** An UNSUPPORTED proposition with any acceptance reads `accepted: true` and propagates as current meaning (`model.ts:984`). This is by design, and it is where acceptance already functions as authority over a fact for propagation.
- **Authority as an existing composition.** A concept of kind AUTHORITY, a RELATIONSHIP with GOVERNS to the classification rule, and the appointment letter as DOCUMENTATION: this is expressible today and reads ASSERTED. What cannot be said is that the acceptance's source is that authority. The source is a `SubjectRef`, the authority is a concept id, and nothing joins them. The target of GOVERNS is a concept, not a proposition.
- **Self-declared authority.** *Executed.* The engineer's own memo declaring the engineer's mandate, recorded as DOCUMENTATION, reads ASSERTED, exactly like the officer's appointment letter.
- **A dissenting authority.** *Executed, P1:* the data protection officer settles "occurrence 0814 is a personal data breach", and counsel's email contradicts it. The page renders "Settled rule, implementation diverges ... Diverging evidence: E-COUNSEL". A disagreement between two people is presented as an implementation defect. This is the section 2.2 defect met from the authority side.
- **Authority that starts after an acceptance, expires before one, or is limited to one purpose.** Not sayable. Reconnaissance standing takes no moment, evidence carries only a capture time, and there is no purpose anywhere. These are the losses the proposal targets. Section 3.3 shows it does not reach them.

### 3.3 Attacks on the proposed shape

1. **Regress.** *Design.* The proposal grades a declaration by its own evidence standing and asks nobody to settle it, so there is no infinite regress: the chain terminates at a bearing. It terminates at *ASSERTED*, though, which is reached by any DOCUMENTATION, and so the termination is empty for conferred authority. Who may issue an appointment that confers standing over a legal question is Q16, conferred standing, and grading the declaration by evidence answers Q16 silently: whatever a document asserts. The review states that it answers Q16 "without deciding" it. The grading rule decides it. *P1.*
2. **Self-conferred authority.** *Executed for the grading, design for the settling, P1.* Under the proposal the engineer's memo is a declaration with ASSERTED standing, not contradicted, so the engineer's acceptance reads settled-by-declared. The review's own stated failure ("a declaration by the subject's own officer that the officer may settle the law's applicability reads exactly like counsel's appointment", review section 3.2) is reproduced by the repair. A reading that separated them would need the issuer of the declaring document and the issuer's standing to confer. The evidence record has no issuer: `anchor.system` is a role and `provenance.source` is who read it. So this is correctly an epistemic reading rather than a factory refusal. It is a reading the proposed shape cannot make, however.
3. **Purpose.** *Design, P2.* With a free string, "GDPR applicability" and "gdpr/applicability" are two scopes, silently. The only executable family that needs a purpose, the normative stages, already has one by position: a settler is declared on a condition inside a request for one expectation. If a purpose is ever needed in the shared model it should be an existing identity (the expectation's DOMAIN proposition id), not a string. No reconnaissance witness needs one.
4. **Subject of authority.** *Design, P1.* The witnessed targets differ. The normative family targets a condition proposition within one evaluation, a proposition-level target with an implicit purpose. Stage 1's N08 targets a proposition. Situation Room's mandate targets a class of decision, "case-shaped", and was deliberately not modelled. Ledger-lab's placement targets a class of our subjects, derived at every reading. The proposal names "a proposition or ... a condition template's proposition", but a RELATIONSHIP's `to` is a concept (`model.ts:201-205`). Pointing it at a proposition changes the relationship shape, propagation's concept graph and `conceptsOf`. The smallest target the executable witnesses force is the normative one, and the normative module already represents it.
5. **Period.** *Design, P1.* The proposal's own fixture (review section 10.2, "the appointment with a period": accepted-by-undeclared as at 2023-12-20 and settled as at 2024-02-01) is unsayable in the proposed shape. `standing()` takes no moment. Evidence has `capturedAt`, which is transaction time, and no valid time. The period "carried as the proposition's evidence" would live in an excerpt. Situation Room verifies a grant "as it stood at the act", which is valid time for the grant and for the act. Reconnaissance has neither. Adding them is kernel time, Q17, and not a small relation.
6. **Disagreeing settlers.** Two declared settlers, one accepting and one dissenting: with no rejection, the dissenter can only contradict through evidence. The result is settled and contradicted, which renders as implementation divergence (B4). "All acceptances are read" does not fix this, because a reading of affirmations cannot report a refusal. No executable witness forces rejection. The normative closure kept it out, and it stays out. The misrendering is a presentation defect (section 2.4, item 1), not a missing concept.
7. **Facts against settlement.** The proposal keeps `summary` from bearings, which is right, and it is silent on `accepted`. Two possibilities, both unspecified (P2):
   - *An undeclared acceptance still makes a proposition accepted.* Then the new reading changes nothing for propagation, and an undeclared acceptance keeps functioning as authority over a fact.
   - *It no longer does.* Then the frozen normative module's readings change on unchanged records (section 10).

   Standing to settle must not become evidence that P is true. The German ZPO's section 418(3), cited by the review, bounds the full-proof rule by what the certifying authority perceived itself (`catalog/sources/german-zpo-evidence-sections.md:102-104`). That supports keeping settlement and truth apart. It does not show that the proposed shape keeps them apart.

### 3.4 Has Q58 crossed its own threshold?

The register says who could settle Q58: "the owner; a witness in which a settlement by the wrong party is acted on" (`corpus/open-questions.md`, Q58). No reconnaissance witness holds that. Situation Room's `approval-outside-mandate` does, but Situation Room handles it in its own grants, verdict and effect, and records that "authority scope is case-shaped and was deliberately not broadened". Ledger-lab's CP-1 does, in four shapes that the precedent says were "deliberately left unmerged" and "the least ready to become a type". The normative family is designed, and it was repaired inside the normative module (B4). Every executable witness is handled where it arose. Two of them are explicit negative space against the general shape the proposal would introduce. The review counts that withholding as strong direction. The corpus's own records say it was deliberate.

### 3.5 The smallest safe answer

- **Now, as a defect fix and not a concept.** Read every acceptance, in canonical order, and report every acceptor. `acceptedBy` becomes a sorted list, or the page names all of them. This removes the order dependence (P2). The frozen module does not read `acceptedBy`, so it is unaffected.
- **Now, documentation.** The `Acceptance` header says "a person with standing" while the type carries who and not whether. Say so, and point at Q58. The review's section 6 is right on this.
- **Not now.** A declaration relation. When a held reconnaissance witness has a settlement by the wrong party acted on, the smallest shape is a reading function kept outside `Standing` (section 10), over declarations targeting a proposition, with a purpose that is an existing proposition id. It waits on a valid-time decision for the period. Q16 must be recorded as answered or explicitly bypassed.

### 3.6 Verdict

**BELOW_THRESHOLD.** The distinction is real and witnessed, but not in the module the proposal changes. The proposed shape has four material holes: self-conferral (item 2), the target type (item 4), a period its own fixture needs and cannot hold (item 5), and a silent answer to Q16 (item 1).

## 4. Part C: `Evidence.of` and Q60

### 4.1 Phase 1: the machine-log and notebook witness (not blind; see the disclosure)

*Executed* (appendix, C1 to C5). Concepts: line 3 (ENTITY), the controller log (RECORD), the operator's notebook (RECORD). For each artefact, one proposition about its content and one about the world.

| artefact and kind | "the artefact holds two stops" | "line 3 stopped twice" | right? |
| --- | --- | --- | --- |
| controller log, OBSERVATION, one record | DEMONSTRATED | DEMONSTRATED | yes, both |
| notebook, TESTIMONY, one record | CLAIMED | CLAIMED | the world reading yes; the content reading understated |
| notebook plus a second record of the same anchor and revision | refused: "one artefact, one evidence record" | | the rule holds |
| notebook plus a second record anchored to its page (`NotebookPage` instead of `Notebook`), OBSERVATION | DEMONSTRATED | DEMONSTRATED, if also borne on the world | accepted by the factory, and it over-licenses the world fact |

Conclusions, written before engaging section 3.3:

- **The machine log does not show the gap.** One OBSERVATION record licenses both propositions correctly. The gap appears only where an artefact's kind licenses less than *demonstrates*: TESTIMONY, DOCUMENTATION, and the built kinds, which read INFERRED on content. For a notebook, what the entry says is CLAIMED, and a reader can verify it by opening the notebook.
- **The corpus has already earned the distinction.** The precedent `claim-vs-record-of-assertion` (EARNED_LIBRARY) says the record of an assertion is indisputable and the claim disputable. The reconnaissance licence table cannot say that for TESTIMONY. The gap is a divergence between an earned library precedent and reconnaissance's licensing, not a new concept.
- **Two records per artefact would duplicate.** Same anchor and revision is refused, and rightly: evidence identity is what reachability and staleness key on (Q42).
- **The current "one artefact" rule is keyed on an anchor string and is evadable.** *Executed, P2.* Anchoring the page instead of the notebook passes. Nothing then stops the page record bearing on the world fact, which reads DEMONSTRATED. The current workaround is not saying less: it is gaming the anchor, and it lies. That is the strongest argument this record found *for* a sanctioned, narrow route.
- **A note or a bearing cannot hold the distinction.** A bearing's note is unread by `standing()`, and a licence per bearing would put standing on the relation, which the corpus refuses.
- **A RECORD concept already provides the anchor for the content proposition**, through `about`. What is missing is only the link from the evidence record to the concept it *is*.
- **One artefact, one record, one kind is enough where the kind is OBSERVATION or TEST.** Where it is weaker, the content proposition is understated, and today's only escape is the anchor game.

### 4.2 Phase 2: comparing with section 3.3 and attacking it

The proposal: `Evidence.of?: string` names the RECORD concept the artefact "is a reading of". A bearing from such evidence on a STATEMENT whose `about` *includes* that concept is licensed *demonstrates*, whatever the kind. It agrees with phase 1 on the need, the anchor and the refusal of a second record. It differs on the licence rule, and the rule fails.

- **C-1. Smuggling through `about`.** *Simulated against the current model, P0.* "Line 3 stopped twice in shift 2", with `about: [Line3, Notebook]`, borne on by the TESTIMONY notebook, is CLAIMED today. Under the proposal it is DEMONSTRATED, because its `about` includes the record concept. Every world fact can be lifted to the strongest standing by adding one concept id. `about` is authored and multi-valued, and the rule keys on membership.
- **C-2. Smuggling through wording.** *Simulated, P1 residual.* "The notebook truthfully records that line 3 stopped twice", with `about: [Notebook]` only, is lifted too. No mechanical check of wording is possible. The same is true of every proposition today, but today the licence caps the damage at the kind's strength, and the proposal removes the cap. This residual must be stated where the rule is stated (principle 8), and it limits the lift to what reading shows.
- **C-3. "A reading of" invites nested escalation.** *Design, P1.* A shift clerk's transcript of the controller display is literally "a reading of" the controller log. Set `of` on the transcript (TESTIMONY) to the log concept, and "the log holds two STOP records" reads DEMONSTRATED from a person's copy. `of` must mean that the artefact *is* this record, as an identity like `anchor`, not that it reports another record.
- **C-4. The inquiry boundary rests on an authored scope.** *Executed, P1.* A knowledge document that quotes the target's retention policy is refused against a proposition scoped TARGET, as it should be. The same proposition scoped DOMAIN ("The target's retention policy states seven years", about the target's policy, a RECORD) is accepted with knowledge evidence bearing on it. The proposal's claim that "a knowledge record with `of` ... still may not bear on a TARGET proposition" holds only while scopes are labelled honestly. With `of` naming the target's policy, that knowledge record would *demonstrate* the target's content. The hole exists today (scopes are not checked against concepts), and the proposal would raise its ceiling to DEMONSTRATED.
- **C-5. Field or relation.** A field is right. An ordinary proposition cannot say "E is the notebook", because propositions are about concepts and an evidence id is not a concept. `of` is identity-like and belongs beside `anchor`. A relation with its own standing would make identity disputable, which nothing forces. The shape does preserve one evidence identity and one artefact revision.
- **C-6. RECORD's definition does not cover the proposal's own examples.** *P2.* RECORD is "persisted evidence of something having happened: an audit record" (`model.ts:100-101`). A notebook and a log fit. A source file, a work instruction and a plan do not, and a signed agreement is arguable. The refusal "the concept is not of kind RECORD" would exclude the software example. The alternative, widening RECORD, is a decision about a concept kind.
- **C-7. Documents that constitute rather than report.** *P2.* The signed agreement: "the agreement contains clause 14" is content, and demonstrated by reading. "The parties owe audit rights" is not a fact the agreement *reports*. The agreement is part of what makes it so, with validity settled by counsel. That is stage 1's N23, where three readers chose three kinds. `of` separates content from report and says nothing about constitution. The review lists the agreement as covered, and it is not.
- **C-8. The source file.** "The file contains validation code" against "the running system validates input": the content proposition would be DEMONSTRATED under `of`, if a source file may be a RECORD. The world proposition stays INFERRED, which is right. No reconnaissance run recorded a code-content proposition. The evidence record itself, with anchor, revision and excerpt, *is* the demonstration of content, and the review's own rule 4.4 says not to restate it. A content proposition is warranted only where something must cite it: a normative leaf (the stage 3 F1 case), or an inquiry answer.

### 4.3 The smallest corrected shape

This is proposed as corrected. It is not what the review proposed.

1. `Evidence.of?: conceptId` names the RECORD concept this artefact *is*, never one it reports. It is refused if the concept is not RECORD. Whether RECORD widens to documents and source files is the owner's decision (C-6).
2. The content licence applies only to a STATEMENT whose `about` is exactly `[of]`. A proposition about the record and anything else keeps the kind's licence. That closes C-1.
3. The header states the unenforced residual: wording can still smuggle a world claim into a content proposition (C-2).
4. The inquiry boundary is not relaxed. Either a knowledge record's `of` must name a concept that no TARGET-party evidence also names, or scope is checked against concepts first, which is section 9's fourth question (C-4).
5. The anchor game (section 4.1) stays possible. Whether "one artefact" should be keyed on more than an anchor string is section 9's third question.

Mutations to write first:

- `about` with two concepts lifted;
- `of` on a non-RECORD concept accepted;
- a transcript's `of` naming the record it copies;
- a knowledge record lifting a TARGET or mislabelled DOMAIN proposition about a target record;
- the world proposition lifted by `of`.

### 4.4 Verdict

**PROMOTION_NEEDS_REVISION.**

- **The need.** It is real and narrow, and it is anchored in an earned precedent. The owner's precondition, a non-normative witness, now exists in form as this record's probe. That probe was designed by this reviewer to exercise the concept, so under `corpus/README.md` it is not independent evidence. The owner decides whether a designed non-normative probe meets the condition the owner set.
- **The shape.** As proposed it is a P0 (C-1), with three P1s (C-2 residual, C-3, C-4) and two P2s (C-6, C-7).

## 5. Part D: witnesses and independence, recounted

The review's counts were not trusted. "Executable" means a scenario in a registered corpus or a fixture in this repository. "Source" means a catalog entry, which is never a witness. Designed status is from `corpus/sources/*.md`.

### 5.1 DEPARTURE

| witness | domain | issuer or world builder | lineage | kind | independent? | reason |
| --- | --- | --- | --- | --- | --- | --- |
| Situation Room expectation settled by an event | operations | Situation Room | the corpus | executable | yes, for the distinction | represents rule against practice as an expectation plus facts plus a derived reading, *against* the proposed shape |
| ledger-lab `i1-half-paid-invoice` | billing | ledger-lab | the corpus's replication, one directing effort | executable, not designed | partly (one director) | the same: derived satisfaction, not a conflict |
| `src/normative`, stages 1 to 3 | regulation | this repository | one designed family, several agents | executable, designed | no | a DOMAIN expectation, a TARGET fact and a derived evaluation, again not a conflict |
| reconnaissance real runs (Q24, Q30, the reconstruction runs) | software | real systems, neutralised | one workflow, one directing effort | executable | not established | the runs used the settled-divergence construction successfully. Q24 was a CONSTRUCTION case and Q30 a hedging case, neither a failure of rule against practice |
| reconstruction assessment's guard | software | this repository | design record | forcing sentence | no | a desire against the current rule is a delta, which the change analysis already holds |
| assurance experiment, charter clause read as an act | audit | this repository | synthetic | designed | no | a guidance conflict between prose and worked example, repaired by guidance |
| ledger-lab `i7-changed-terms`, `i3-credit-note` | billing | ledger-lab | the corpus | executable | not a witness | one rule outranking another rule, and an instrument moving a position; neither is a rule against a practice |
| Situation Room deferral | attention | Situation Room | the corpus | executable | not a witness | a reasoned deferral of attention, not a practice departing from a rule |
| EUROCONTROL, ISO/IEC 17021-1, ISA 230 and 450, IATF 16949, ASVS, ISO/IEC/IEEE 15288, MIL-HDBK-61A, EIA-748 | safety, certification, audit, quality, software, systems, configuration, planning | eight issuers | IATF derives from ISO 9001; the rest are unrelated | source | n/a | source-declared; not witnesses |
| NAS reproducibility report, "actual practice rather than your policy" | science | this repository | catalog assurance question | our words | no | the phrase is the catalog's ASSURANCE QUESTION (`catalog/sources/nasem-reproducibility-2019.md:169-170`), not the report's |
| ISO/IEC/IEEE 15288, "the record of what was tailored and who approved it" | systems | this repository | catalog assurance question | our words | no | the same (`catalog/sources/iso-iec-ieee-15288-2023.md:105`) |

**Bar.** Two corpora witness the distinction, with one director and a designed third, and every executable witness represents it without a conflict record. The reconnaissance-side failure has no executable witness. The proposed representation does not clear the bar.

### 5.2 MAY_SETTLE

| witness | domain | issuer or world builder | lineage | kind | independent? | reason |
| --- | --- | --- | --- | --- | --- | --- |
| Situation Room `approval-outside-mandate` | operations | Situation Room | the corpus | executable, not designed | yes | handled by grants; the general scope is deliberate negative space |
| ledger-lab CP-1, four scenarios | billing | ledger-lab | one directing effort with Situation Room | executable, not designed | partly | four unmerged shapes, "least ready to become a type" |
| stage 1 N08, stage 2 B4 | regulation | this repository | one designed family | executable, designed | no | repaired inside `src/normative` |
| the tool's prose settler fields, product-QA G3 | tooling | this repository | self | forcing sentence | no | G3 asks for a witness before deciding |
| ISA 240, 320, 600 | audit | IAASB | one tradition | source | n/a | not witnesses |
| Marx | safety | Marx | one author | source | n/a | not a witness |
| FAA AC 20-115D, "conferred by the regulator" | aviation | this repository | catalog semantic reading | our words | no | the source says "recognized as being equivalent". "Conferred" is labelled "Our reading" (`catalog/sources/faa-ac-20-115d.md:232-240`) |
| EDPB guidelines, "conferred, scoped and exceedable" | data protection | this repository | catalog semantic reading | our words | no | in the entry's semantic reading section (`catalog/sources/edpb-guidelines-07-2020-controller-processor.md:178`) |
| COSO ERM, "whose authority does it express" | risk | this repository | catalog semantic reading | our words | no | `catalog/sources/coso-erm-2017.md:96` |
| ILAC-G8, "who bears the error" | accreditation | this repository | catalog semantic reading | our words | no | `catalog/sources/ilac-g8-2019.md:177-181` |
| EU statutory audit directive, "a status conferred by an authority" | audit law | this repository | wave record prose | our words | no | the phrase is in the wave record, not in the entry |
| ISO 9001, "an act by a person with standing to make it" | quality | unknown | not found | none | no | the phrase occurs only in the review |
| OIML V 1, "permitted by specifications or regulations" | legal metrology | OIML | source fact | source | n/a | a genuine source phrase; not a witness |
| InterPARES through Mason and Seng; ZPO 418(3) | archives, civil procedure | two issuers | source | source | n/a | genuine source phrases; not witnesses |

**Bar.** Of the "seven further lineages" of forcing sentences the review lists for Q58, five rest partly or wholly on this repository's own readings: FAA, EDPB, COSO, ILAC and the audit directive. A sixth, ISO 9001, could not be traced to any file but the review. Forcing sentences do not count toward the bar anyway. The executable witnesses sit outside reconnaissance and are handled locally. Q58 does not clear the bar.

### 5.3 `Evidence.of`

| witness | domain | issuer or world builder | lineage | kind | independent? | reason |
| --- | --- | --- | --- | --- | --- | --- |
| ledger-lab `i2-disputed-line` | billing | ledger-lab | the corpus | executable, not designed | yes, for the distinction | claim against record of assertion |
| Situation Room `failed-delivery`, `machine-failure` | operations | Situation Room | the corpus | executable, **designed** | no (designed) | the review counts them as a second corpus. Both are on Situation Room's designed list |
| reconnaissance Q24 | software | real run | one workflow | executable | not a witness | it left the third subject value open; nothing was forced |
| assurance experiment | audit | this repository | synthetic | designed | no | agents graded file content DEMONSTRATED with an OBSERVATION kind, the permissive direction; neither for nor against the licence gap |
| stage 3 F1 | regulation | this repository | the normative designed family | executable, designed | no | the world "said less" |
| this record's probe, C1 to C4 | manufacturing | this reviewer | none shared with the normative family | executable here, designed to exercise Q60 | not independent by the corpus rule; non-normative, as the owner required | shows the gap for TESTIMONY only |
| ISA 230 and 505, the Federal Rules of Evidence, Mason and Seng, Duranti | audit, evidence law, archives | four issuers | unrelated | source | n/a | not witnesses |

**Bar.** The distinction is earned, as EARNED_LIBRARY, but thin: the precedent's own concentration note calls ledger-lab a near-match. The reconnaissance licensing gap has only designed witnesses. It clears the bar only on the owner's own framing of the precondition, and section 4.4 says so.

## 6. Part E: the record rules

| rule | verdict | narrowing |
| --- | --- | --- |
| 4.1 sufficient for a competent reader with no previous connection | **ADOPT_AS_METHOD_RULE, narrowed** (TOO_BROAD as written) | Apply it to records another party will act on without re-deriving them: decisions, reviews, closures, freezes. Inputs go by reference, never by copy, and that is how the rule sits with 4.4. Drop "what was not read" as an open-ended duty and keep "what was not read *that bears on the conclusion*". Otherwise the record grows with everything the session did not open. |
| 4.2 contradicted evidence has its handling on the record | **ADOPT_AS_METHOD_RULE, narrowed** | Only contradictions that bear on a conclusion the record draws. The working model holds contradictions as data by design, and a handling item per contradiction would duplicate the model. The code half, `Resolution.provenance` required as CONFIRMED, is a type change with a migration of every existing resolution and no witness of an unattributed resolution misleading anyone. Keep it apart from the rule, and below threshold. The `resolveConcern` header sentence (unenforced invariant, principle 8) is right and costs nothing. |
| 4.3 a departure from method with its reason and how the aim was met | **ALREADY_PRACTISED_DOCUMENT_ONLY** for the rule, the reason and the decider; **DOMAIN_SPECIFIC** for "how the aim was met" | The reconciliation records and the B6 decision already do the first half. "How the original aim was met" is ISA 230 paragraph 12's form for exceptional departures. Where a rule offers an unconditional option, taking the option is not a departure, and demanding an aim argument would invent one. Require the aim only where the rule states one and an alternative is claimed to meet it. |
| 4.4 do not restate what an artefact demonstrates | **ALREADY_PRACTISED_DOCUMENT_ONLY** | The checkpoints and closures already cite fixtures and case ids. The rule bears on section 4.2's C-8: it is the argument against content propositions nothing cites. |
| 4.5 every scale says partition or overlap, definition or cut, and who set it | **TOO_BROAD**, narrowed | Apply "who set it and by what instrument" only to cuts, meaning thresholds whose placement is a choice. The review found three: `Confidence`, the catalog's LIKELY RELEVANT against MAY APPLY, and the packs' CLEAN against CLEAN_WITH_QUALIFICATION. A definition such as an absence kind or a stance needs no setter. "Partition or overlap" is worth stating only where a consumer assumes exactly one. Sixteen headers edited for the rest is ceremony. |
| 4.6 a closing moment | **ALREADY_PRACTISED_DOCUMENT_ONLY**, narrowed | It makes sense for frozen modules, released tags and closed review records, all practised: STAGE_2_FROZEN with its seam test, pins, the dated sections appended to reviews. It makes no sense for mutable operational records (the working model, the register, the catalog, open questions), whose whole point is to change, and the rule should say so. |

## 7. Part F: the rejected concepts

Each rejection was checked for a held witness that cannot be represented without the concept. None was found, and each is confirmed.

- **Outcome against behaviour.** A leaf's statement names a state or an act, and `time.mode` reads it. Stage 3's F4 convention, an instant act as a one-minute observation, is declared and not hidden. Marx is a source. ledger-lab's i1 and Situation Room's settling act sit in different machinery and need no modality there. Confirmed.
- **Work-As-Imagined and Work-As-Done types.** Section 2 shows the ends are already sayable. The safety words are a standpoint. Confirmed.
- **A generic model of rules, goals and means.** No held witness relates even three of the five. Confirmed.
- **Rejection, or negative acceptance.** No executable case needs a declared settler to settle a condition as not holding. No pack case expects DOES_NOT_APPLY_UNSETTLED, the reading a refuted condition with declared settlers produces, as a search of `packs/` and `tests/packs/` shows. The composition exists: state the negation as its own proposition with its own settler, in the UNLESS sense. The one visible symptom, a dissent rendered as implementation divergence (B4), is a presentation defect. Confirmed.
- **A parameter-binding record.** SPECIFIES holds bindings. What the second slice lacked was a preference between two bindings, which is Q58's territory and below threshold with it. Confirmed.
- **A generic multi-class representation.** Classifications are propositions per regime, many at once, proved by `tests/packs/cross.test.ts` property 5. Confirmed.

## 8. Part G: Q59 and the sales-law witness

The claim is that UCC 2-607(3)(a) and CISG Articles 39 and 40 are the second forcing source for GDPR 33(1)'s second sentence. They share one structure: something follows from a failure to notify in time. The semantic shape differs in four ways.

1. **The window.** GDPR's 72 hours is a computable civil period, and the first sentence's evaluation reads it as NOT_COVERED. UCC 2-607(3)(a) and CISG 39(1) set "a reasonable time", a standard that a tribunal settles (the UCC entry's own applicability hint: it "reaches a tribunal"). A reasonable-time notice is naturally a TARGET condition with a declared settler, which the frozen module already reads. It is not another evaluation's derived reading.
2. **The start.** "After he discovers or should have discovered" includes a constructive, counterfactual discovery. It is a settled proposition, not an observation. That is Q52 and F3 again, not Q59.
3. **The consequence.** GDPR's second sentence makes an obligation apply: reasons are expected. The sales rules extinguish a right ("barred from any remedy"; "loses the right to rely"). Read normatively, it is the seller's liability expectation that *ceases* to apply. The sense is inverted, and the burdened party is different.
4. **The neutraliser.** CISG Article 40 turns the seller's own knowledge into an UNLESS condition. That is an ordinary TARGET condition.

**One limb has the GDPR shape: CISG Article 39(2).** The right is lost in any event if notice is not given within two years of actual handover. That window is computable, and so the seller's liability would apply only where the buyer's notice evaluation over a fixed window reads as met, with Article 40 as an UNLESS. That is an evaluation-dependent applicability condition, the Q59 shape, with the opposite sense.

**Classification.** **RELATED_BUT_DIFFERENT** for UCC 2-607(3)(a) and CISG 39(1). They can be represented with a settled condition and so would not force Q59. A sales world built on them would show Q59 unforced, which is informative but not a promotion. CISG 39(2) with Article 40 would be a **GOOD_SECOND_WITNESS** only if the world is built on the fixed long-stop, and only if the author records whether the settled-condition route (a tribunal settles "notice given in time") was available and why it was not taken. A world built to test Q59 is designed. By `corpus/README.md` it counts as strong only where it contradicts the machinery, and its author should not be the author of Halden.

The review's section 7.2 merges two shapes the wave record kept apart. The first is the report-or-forfeit structure the wave named, "the failure to report outranks the thing reported" (wave record, lines 6938 to 6944). The second is the evaluation-to-evaluation condition. Only the second is Q59.

## 9. New open questions forced by the attacks

These are proposed for the owner to record. The register is not edited here.

1. **The settled-divergence reading cannot tell a rule from a fact.** *Executed.* "Settled rule, implementation diverges" fires on any settled, contradicted proposition, including one account of a past act accepted over an observation, and an authority's dissent. Should it require a proposition about a RULE or OBLIGATION concept, contradicting evidence of a kind that shows what runs, or both? Who settles it: the owner. What it changes: two perspectives' conditions, no type.
2. **Acceptances are read by input order.** *Executed.* This is a defect with an obvious repair (section 3.5). It is recorded so that the fix is traced.
3. **What identifies "one artefact"?** *Executed.* The rule keys on an anchor string and revision. A page anchor for a notebook passes and can over-license the world fact. Who settles it: a reconstruction that meets the anchor game, or the owner.
4. **An inquiry scope is authored and not checked against what it is about.** *Executed.* Knowledge evidence can bear on a proposition about a target record once it is scoped DOMAIN. Is a DOMAIN proposition about a target concept a mislabel the factory should refuse? That needs concepts to carry a party, which they do not. Who settles it: the first real inquiry, or the owner.
5. **Is a departure an assertion that can be wrong, or a record?** Section 2.3, A-5. It is recorded so that a later promotion, if one comes, starts from a proposition and not from a conflict kind. Who settles it: a held witness in which the prescriptive wording is used and the machinery must list the departure.

## 10. Part H: the frozen normative boundary

The review claims that no promotion requires reopening `src/normative` now. The code confirms this for code: none of the three touches `src/normative/normative.ts` or `CALCULATION_VERSION` (`tests/packs/seams.test.ts:105-107`). The frozen module's *behaviour*, though, depends on reconnaissance's `standing()`, and it reads `accepted` (`normative.ts:984`, `:1060`), the supports buckets through `LICENCE_STANDING` (`:846-860`), and whole `Standing` objects and evidence records into its digest (`:1318-1335`).

- **DEPARTURE.** The module reads no conflicts. Untouched in code and behaviour. Confirmed.
- **`Evidence.of`.** Code is untouched. Readings change for any record that sets `of`: a content leaf's coverage would read DEMONSTRATED, and the digest changes because the evidence record changed. That is coherent, the inputs changed, and it is not a reopening. The Halden world "saying more" is a separate, deliberate change to pack cases, as the review says.
- **MAY_SETTLE.** *Design tension.* Two consequences reach the frozen module:
  - **`settledBy` in `Standing`.** Adding it as a field enters the frozen digest through the spread at `normative.ts:1320`. Every evaluation's digest changes wherever the field is present, even on unchanged records, under an unchanged `normative-evaluation/4`.
  - **Changing `accepted`.** If undeclared acceptances stop making a proposition accepted, the frozen module's expectation and rival readings change on unchanged records under an unchanged version. That would be a reopening in effect, without a record.

  The safe form keeps both `accepted` and the `Standing` shape unchanged, and puts any declared-settler reading in a separate function. This matters only if Q58 is later promoted.

The claim holds for DEPARTURE and `Evidence.of`. For MAY_SETTLE it holds only under a constraint the review did not state.

## 11. Findings by severity

| # | severity | status | finding |
| --- | --- | --- | --- |
| F-1 | P0 | simulated against current code | `Evidence.of`'s licence rule, keyed on `about` *including* the record concept, lifts any world fact to DEMONSTRATED (C-1). |
| F-2 | P1 | executed | The page and draft check read any settled, contradicted proposition as a rule the implementation departs from, including a genuine contradiction and an authority's dissent. Laundering exists without DEPARTURE (sections 2.2, 3.2). |
| F-3 | P1 | design | DEPARTURE: unchecked `rule` and `practice` labels, and closure by acceptance, let a contradiction be closed by picking a winner (A-1). |
| F-4 | P1 | design | DEPARTURE: acceptance as closure overloads confirming a fact with permitting a deviation, and lets an acceptance made at issue close a later departure (A-2, A-3). |
| F-5 | P1 | design | DEPARTURE: refusing `Resolution` removes the only link for its own "new rule" closure (A-4). |
| F-6 | P1 | design | DEPARTURE: a conflict record cannot be wrong or borne on, and a departure is an inference (A-5). |
| F-7 | P1 | executed and design | MAY_SETTLE: a self-written mandate grades exactly like an appointment, the review's own counterexample (3.3, item 2). |
| F-8 | P1 | design | MAY_SETTLE: grading declarations by evidence answers Q16 silently (3.3, item 1). |
| F-9 | P1 | design | MAY_SETTLE: a RELATIONSHIP targets concepts and the proposal targets propositions (3.3, item 4). |
| F-10 | P1 | design | MAY_SETTLE: the proposal's own period fixture is unsayable, because standing takes no moment and evidence has no valid time (3.3, item 5). |
| F-11 | P1 | design | `Evidence.of`: "a reading of" lets a copy demonstrate its original's content (C-3). |
| F-12 | P1 | executed | Inquiry: the boundary rests on an authored scope, so knowledge bears on a DOMAIN-labelled proposition about a target record, and `of` would raise it to DEMONSTRATED (C-4). |
| F-13 | P2 | executed | Acceptances are read by input order (B1). |
| F-14 | P2 | executed | "One artefact" is evadable by anchor, and the evasion over-licenses (section 4.1). |
| F-15 | P2 | design | MAY_SETTLE's purpose is a free string, and its effect on `accepted` is unspecified (3.3, items 3 and 7). |
| F-16 | P2 | design | MAY_SETTLE as a `Standing` field changes every frozen digest (section 10). |
| F-17 | P2 | design | RECORD's definition excludes the proposal's software and contract examples, and constitutive documents are not addressed (C-6, C-7). |
| F-18 | P2 | read | Several of the review's forcing sentences are this repository's own semantic readings, assurance questions or wave prose. Two Situation Room witnesses are designed. ledger-lab I-7 and I-3 and the deferral do not witness rule against practice (section 5). |
| F-19 | P2 | read | Q59: the sales-law sources are a report-or-forfeit shape settled by a tribunal. Only CISG 39(2) has the evaluation-dependent shape (section 8). |
| F-20 | P3 | read | A settled divergence still raises a CONTRADICTION thread on every change that reaches it (section 2.2). |
| F-21 | P3 | read | "Departure" means an *authorised* departure in ISA 230 paragraph 12 and a *deviation* in MIL-HDBK-61A. The review uses one word for an unauthorised practice divergence and for a permitted one. |

## 12. The minimal implementation order, for what survives

Nothing here is authorised by this record. If the owner accepts it:

1. **Defect fixes, not promotions**, each with a fixture from the appendix and a mutation:
   - read all acceptances in canonical order (F-13);
   - after the owner answers section 9's first question, narrow the settled-divergence reading in `document.ts` and `draft.ts` (F-2).

   Neither touches the frozen module's inputs: it omits `acceptedBy` and reads acceptances itself.
2. **The record rules as narrowed** in section 6: documentation only.
3. **Headers.** The `Acceptance` header says it carries who and not whether. The `Conflict` header says a rule against a practice is not a conflict, and names the two constructions. The `resolveConcern` header states its invariant is unenforced. The method gets the two constructions.
4. **`Evidence.of` in its corrected shape** (section 4.3), after the owner has read the probe and decided whether it meets the precondition, and after the RECORD question (C-6). Mutations first.
5. **DEPARTURE and MAY_SETTLE: nothing.**

## 13. Explicitly not to implement

- `Conflict.kind`, DEPARTURE, `rule` and `practice` ends, or a refusal of `Resolution` on a departure.
- Closure of anything by an `Acceptance`.
- A MAY_SETTLE relationship, a free-string purpose, a `settledBy` field on `Standing`, or any change to what `accepted` means.
- A content licence keyed on `about` *including* a concept, or `of` meaning "a reading of".
- Rejection, negative acceptance, a decision object, a delegation graph, a period on a declaration, valid time in reconnaissance.
- `Resolution.provenance` as a required field, until a witness shows an unattributed resolution misleading someone.
- A Q59 condition kind, or a sales-contract world built on reasonable-time notice presented as Q59's second witness.
- Any change to `src/normative`.

## 14. Another review before code

- **For the defect fixes:** no. Fixtures and mutations suffice, and the repair is local.
- **For `Evidence.of`: yes, a narrow one.** The corrected shape in section 4.3 was produced by this record, and the discipline says its author should not confirm it. A blind agent should repeat Part C phase 1, the machine log and the notebook, without this record or section 3.3. That would also cure this record's disclosed non-blindness. The agent should then attack the corrected shape with C-1 to C-4.
- **For DEPARTURE and MAY_SETTLE:** no review is needed before code, because no code is proposed. The next evidence that could change either verdict is a held reconnaissance witness: the prescriptive wording needing to be listed as a difference, or a settlement by the wrong party acted on.

## Appendix: the probes

They were run with Node 24 from a scratch directory outside the repository, by one script that imports `src/reconnaissance/index.ts` and `src/inquiry/inquiry.ts` through `tools/ts-resolve-hook.mjs`. The script is not part of the repository. Each world is given so that a reader can rebuild it. Every evidence record has revision `r1` and capture time 2026-09-25T08:00:00Z. Acceptances are CONFIRMED.

**A1, manufacturing.**
- Concepts: Measure (ACTION), WI4 (RULE), Line3 (ENTITY).
- Evidence: E-WI4, DOCUMENTATION, `plant/WorkInstruction/wi-4`; E-LOG, OBSERVATION, `plant/ControllerLog/line3-shift2`.
- Proposition P-30: "The part is measured after operation 30." E-WI4 supports it and E-LOG contradicts it.
- Output: CONTRADICTED, low, not accepted, not settled. One CONTRADICTION thread, with the question quoted in section 2.2.

**A1s, the same with an acceptance.** The production manager (`plant/Person/production-manager`) accepts P-30, noting "Rev 4 is the issued method."
- Output: CONTRADICTED, settled.
- The page prints "Settled rule, implementation diverges: P-30 ... settled by plant/Person/production-manager ... Diverging evidence: E-LOG. Supporting: E-WI4."
- The draft check reports DIFFERENCES_SECTION_MISSING.

**A1r, two propositions and a conflict.**
- P-30 as above, and P-40, "measured after operation 40", which E-LOG supports.
- Conflict C-1 between P-30 and P-40.
- A resolution refining to P-MERGE, "after operation 30 or 40": **accepted**. A resolution naming P-30: **refused**, "picks one side".

**A1p, the prescriptive wording.**
- P-RULE, "Work instruction rev 4 requires the part to be measured after operation 30", about WI4 and Measure; E-WI4 supports it, and the production manager accepts it.
- P-PRACTICE, "On line 3 in shift 2 the part was measured after operation 40"; E-LOG supports it.
- P-DEPART, "Measurement on line 3 departs from work instruction rev 4"; both records support it.
- Output: ASSERTED and settled; DEMONSTRATED; DEMONSTRATED at high confidence.
- No thread. The draft check reports no difference finding.

**A2, software.**
- S-IMMUT, "Approved orders cannot be edited."
- A specification (DOCUMENTATION) and a test (TEST) support it. A trace (OBSERVATION) of a 200 response to a PATCH contradicts it.
- Output: CONTRADICTED.

**A3, planning.**
- PL-PLAN, "The week 39 plan routes order 88 through cell B"; the plan (DOCUMENTATION) supports it. Output: ASSERTED.
- PL-ROUTE, "Order 88 is routed through cell B"; the plan supports it and the execution log (OBSERVATION) contradicts it. Output: CONTRADICTED.

**A4, a genuine contradiction.**
- F-30, "On line 3 in shift 2 the part was measured after operation 30."
- The operator's interview (TESTIMONY) supports it; E-LOG contradicts it.
- Output: CONTRADICTED, with the same thread.
- A4s: the shift lead accepts F-30. The page prints "Settled rule, implementation diverges: F-30 ... Diverging evidence: E-LOG. Supporting: E-OPERATOR."

**B1, two acceptors.**
- P-CRIT, "The arrangement supports a critical function", with nothing bearing on it.
- Acceptances by `bank/Person/cro` and `bank/Person/engineer`.
- Output: UNSUPPORTED, accepted, settled. `acceptedBy` is the CRO in the first order and the engineer in the reversed order. With the CRO's acceptance deleted, it is still accepted and settled, by the engineer.

**B2, authority as an existing composition.**
- Concepts: Cro (AUTHORITY), FnClass (RULE).
- P-GOV: Cro GOVERNS FnClass. The appointment letter (DOCUMENTATION) supports it.
- Output: ASSERTED.

**B3, a self-written mandate.**
- P-GOV-ENG: Eng GOVERNS FnClass, supported by the engineer's own memo (DOCUMENTATION).
- Output: ASSERTED, the same as P-GOV.

**B4, a dissenting authority.**
- P-PDB, "Occurrence 0814 is a personal data breach."
- Counsel's email (TESTIMONY) contradicts it; the DPO accepts it.
- The page prints "Settled rule, implementation diverges: P-PDB ... settled by bank/Person/dpo ... Diverging evidence: E-COUNSEL. Supporting: nothing."

**C1, the controller log.**
- Concepts: Line3 (ENTITY), Log (RECORD), Notebook (RECORD).
- C-LOG, "The controller log holds two STOP records for shift 2", and W-STOP, "Line 3 stopped twice in shift 2", both supported by the log (OBSERVATION).
- Output: both DEMONSTRATED.

**C2, the notebook.**
- C-NB, "The notebook's shift 2 entry says line 3 stopped twice", and W-STOP, both supported by the notebook (TESTIMONY, supplied by the operator).
- Output: both CLAIMED.

**C3, the notebook workarounds.**
- A second OBSERVATION record at the same anchor and revision: refused.
- A second OBSERVATION record anchored `plant/NotebookPage/line3-2026-09-p14`: accepted. Borne on C-NB and W-STOP, both read DEMONSTRATED.

**C4, the proposal simulated.** The proposal's rule was applied by hand to the C2 world plus two more propositions, both supported by the notebook:
- W-SMUGGLE-ABOUT, "Line 3 stopped twice in shift 2", about Line3 and Notebook.
- W-SMUGGLE-WORD, "The notebook truthfully records that line 3 stopped twice", about Notebook.

Under the rule, C-NB, W-SMUGGLE-ABOUT and W-SMUGGLE-WORD would all read DEMONSTRATED. W-STOP stays CLAIMED.

**C5, the inquiry boundary.**
- Parties: ASKER `asker`, KNOWLEDGE `guide`, TARGET `target`.
- Q-POL, "The target's retention policy states seven years", about Policy (RECORD).
- A knowledge document (`guide/Section/retention-examples`, DOCUMENTATION) supports it.
- Scoped TARGET: refused by the boundary. Scoped DOMAIN: accepted.
