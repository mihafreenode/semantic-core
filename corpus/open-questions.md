# Open questions

Unresolved classifications, contradictions between the two corpora, and places where two concepts may be manifestations of one smaller concept. Recorded rather than resolved. Each names what evidence exposed it, what depends on it, whether it blocks work, and who or what could settle it. Questions Q12 to Q20 were opened by the adversarial review of 2026-09-12 and its reconciliation; where the review proposed an answer without a witness, the question is recorded and the answer is not.

## Q1. Is expectation satisfaction stored or derived?

**What is unresolved.** Situation Room stores a clock state on the expectation and moves it to SATISFIED on one event. ledger-lab removed the stored state because an obligation settled by an accumulation (a half-paid invoice) forces a choice between two lies, and derives satisfaction from what arrived, with an authority class attached.

**Exposed by.** `ledger-lab/i1-half-paid-invoice`; confirmed cheap by `ledger-lab/i3-credit-note` (nothing on the expectation to revise).

**Depends on it.** Whether an `Expectation` concept can enter the library as code; the shape of any deadline or waiting projector; how "overdue" is computed.

**Blocks useful work?** No. Both shapes are executable in their own corpus. It blocks *extracting* expectation code into semantic-core, which is why `src/library/` has none.

**Who could settle it.** A third corpus with obligations settled by accumulation *and* by single events, or a demonstration that the stored clock is a degenerate case of the derived one (one event, full satisfaction). Modelling evidence, not a stakeholder.

## Q2. Are `Claim` (Situation Room) and `Assertion` (ledger-lab) one concept?

Situation Room's `Claim` is a proposition somebody asserted about something they do not own, with an identity so evidence can bear on it, and a derived standing. ledger-lab's `Assertion` is an attributed external statement whose truth stays open and which someone must *attribute* to one of our subjects. Same epistemic status, different mechanics (standing versus attribution). Exposed by `situation-room/failed-delivery` and `ledger-lab/i2-disputed-line`. Nothing blocks on it. A third witness that needs both standing and attribution would settle it.

## Q3. Is the source-domain rule (D-23) the same rule as "placement requires standing" (CP-1)?

D-23: a source authoritatively reports the state it owns or directly observes; asserting another party's state, intent or action is a claim. CP-1: saying *this outside thing belongs to that subject of ours* must be done by a party with standing over our subject; the outside party's own words are evidence toward it, never the placement. Both refuse `EXTERNAL_OBSERVATION` for the same reason.

**Narrowed, 2026-09-12.** I-7 is a fourth CP-1 witness and shows placement over a class, derived and stored nowhere, so CP-1 is about *standing*, not about a placement act. The review reads both as instances of one rule, "assertion or placement requires standing", whose sources of standing the corpora witnessed two of (owning, observing) and institutional domains add a third (conferred; Q16). That reading is plausible and is not adopted: no scenario has yet needed the merged statement, and merging by argument is what the corpus refuses to do. See `precedents/authority-bounded-by-source-domain.md` and `precedents/placement-requires-standing.md`.

## Q4. Is `Case` (work someone owns) a general concept or an application one?

Situation Room keeps Case (work) and Concern (attention) as two containers that never merge, proved by one incident producing three lifecycles. ledger-lab has Concern and no Case at all: nobody in an invoice story owns work. Single corpus for Case; two for Concern. Whether "work someone owns" is a general shape or an operations-and-procedure shape is open. See `precedents/case-vs-concern.md`.

## Q5. Do `Activity` and `Observation` deserve independent identity, or is `origin` enough?

Situation Room collapsed them into one event spine with an origin discriminator, provisionally, and set adversarial stories to break it. Two waves later the collapse holds and ledger-lab confirmed it in a domain with no devices. Still marked provisional in the source. The forcing case would be a query, view or retention rule that cannot be expressed with one type.

## Q6. Where does the material-change threshold live?

Per concern type, clearly. But as a code constant, configuration, or a property of the affected expectation (materiality relative to remaining margin)? Situation Room never settled it. Depends on it: whether a concern's `WORSENED` is a domain judgement or a mechanism, and therefore what `continueConcern` may carry (since 2026-09-12 WORSENED and IMPROVED refuse an unmoved snapshot, and ONGOING is allowed an immaterial movement precisely because this is open). Does not block.

## Q7. Are approvals a specialisation of decisions at the persisted level, or only at the read level?

Kept apart in Situation Room; adapted at the read model. Signals for a genuine specialisation: an approval with more than two options, a decision needing a policy version and a required mandate. Signals against: an approval lifecycle (delegation, counter-signature, expiry) a general decision would never have. One corpus.

## Q8. Which absences exist?

**Narrowed, 2026-09-12.** Situation Room represents five (`MISSING`, `UNAVAILABLE`, `PURGED`, `NOT_YET_RECEIVED`, `INACCESSIBLE`) and names two more its integration boundary needs (`not supported`, `not applicable`) that no scenario has forced. The library here carries four: INACCESSIBLE was removed because it is a fact about a viewer and carried none (see Q18). What remains open is whether the kinds are a property of the *value* or of the *question* asked of it ("unavailable" for a read differs from "unavailable" for a command), and whether a science domain's "unmeasured" is MISSING at all, given that MISSING no longer says "something is wrong". The taxonomy is now recorded as a library vocabulary a model extends, not a fixed set.

## Q9. Is the six-value authority class complete, and is the strength order universal?

**Narrowed, 2026-09-12.** The total order is gone: `outranks` is a partial order in which the established tier does not rank AUTHORITATIVE_FACT against EXTERNAL_OBSERVATION and the conjectural tier does not rank FORECAST against SIMULATION. What remains open:

- Does EXTERNAL_OBSERVATION belong on the authority axis at all? It answers "who supplied it" (a party outside our boundary), which is provenance's question; no kernel predicate distinguishes it from AUTHORITATIVE_FACT; the only consumer that treats it differently is ledger-lab refusing it as a placement authority. The review reads it as a provenance-side fact ("source outside our boundary") that some rules consult. Not acted on, because that reading presupposes a boundary (Q12) and no replacement has a witness.
- Should a third party's report about its own state always rank with an established fact? A domain where third parties are routinely unreliable about their own state (self-declared conformity, a defendant's account) would be the test. Neither corpus has one.
- Situation Room's board work concluded "the seven distinctions are enough" and refused a seventh class for estimates. Nobody has challenged that outside operations.

## Q10. Is "Situation" (the read contract) a semantic concept or machinery?

Situation Room calls its per-subject projections Situations and makes them the only public read surface. semantic-core calls a deliberately incomplete representation for an audience a *perspective*. Whether the per-subject read contract is a perspective (machinery) or a semantic concept in its own right is unresolved. It affects how the future "generated perspectives" pages are organised.

## Q11. Are the witness counts right?

They are derived from authored frontmatter, not from the running labs. Until each lab emits a witness manifest and this repository cross-checks it, every count on `INDEX.md` is an assertion by the agent that extracted it. The labs are authoritative.

**Narrowed, 2026-09-12.** The counts now also derive witness *families* (scenarios sharing a world builder) and the share of witnesses that were *designed* to exercise the kernel, from source frontmatter. That corrects the overstatement of independence the review found (two readings of one world counted as two witnesses) without making the counts readings of the labs. The manifest is still the missing step.

## Q12. Does the model have a first person?

**What is unresolved.** Both corpora are written from inside an organisation with a boundary. The source-domain rule, the event origins, expectation direction, our-deed-is-not-their-receipt, placement, and the projector's "arithmetic over records cannot establish a fact about the world" all say "ours" or "theirs". Domains with no first person (a court recording that A owes B, a public register, a marketplace, a trial database, a scientific dataset, a manuscript flow) have no corpus here.

**Exposed by.** The adversarial review, section 2.3, reading every rule that contains "ours".

**Depends on it.** Whether those precedents are sayable at all in a fork. They are not false without a first person; they are unsayable, and a fork should record which.

**Blocks useful work?** No, for any first-person model. It blocks claiming generality for the affected precedents.

**Who could settle it.** A third corpus modelled from a third-person or system-of-record standpoint, run against `src/kernel` and `src/library` with ledger-lab's method. Modelling evidence.

## Q13. Should `type` be part of a subject's identity?

**What is unresolved.** `system/type/id` puts the type inside identity. A lead converted to an account, a manuscript that becomes an article, a suspect who becomes a defendant, a patient who becomes a deceased person: the same business thing, a new type, a new identity. The precedent's own argument (actor, party and source are roles, not kinds) argues against this, and the shape does not apply it to itself.

**Exposed by.** The review, probe P11 (`CRM/Lead/L-42` and `CRM/Account/L-42` are different identities). Neither corpus reclassifies anything.

**Depends on it.** Whether the triple is library-grade (as now recorded) or wrong; whether `identity-across-vendor-migration` (a single-witness concept) is the right remedy or a workaround.

**Blocks useful work?** No, in domains where things do not change type.

**Who could settle it.** A corpus with reclassification (CRM, casework, publishing). Modelling evidence.

## Q14. How does a subject hold several canonical identities at once?

Medicine (INN, ATC, NDC), publishing (DOI, ISBN, PMID), persons (national id, passport, patient number). The triple offers one canonical identity; bindings offer many external identities with one canonical one behind them, which is a different thing (the canonical is *ours*). Exposed by the review, section 3.1, and by `subject-reference`'s own "third challenge worth running". Neither corpus has it. A corpus with regulatory identifiers would settle it.

## Q15. What is the authority class of a claim?

**What is unresolved.** The source-domain rule says an assertion beyond standing is a claim. None of the six authority classes names it. Situation Room handles it with a separate `Claim` subject with derived standing and no authority class; ledger-lab handles it with an EXTERNAL_REPORT event whose truth "stays open" in prose. The CORE vocabulary cannot name the CORE rule's own output.

**Exposed by.** The review, probe P18, and `ecosystem-lab/src/execution/claim.ts` (no authority field).

**Depends on it.** Whether the authority axis is the right place for standing at all (Q9); how a claim appears on a perspective beside established values.

**Blocks useful work?** No. Both corpora have a working arrangement; they differ.

**Who could settle it.** A third witness that needs both standing and attribution (the same one Q2 asks for), or a demonstration that a claim is a subject and never a value. Modelling evidence.

## Q16. Is conferred authority a third source of standing?

**What is unresolved.** The source-domain rule grants authority over what a source owns or observes. Courts, auditors, notaries, certification bodies, examiners and physicians are authoritative about other parties' state because a law, contract or role confers it; a data subject, a regulator or a court can compel a correction of a record they did not author. The rule's escape hatch ("unless another rule establishes stronger authority") is all the corpus says. The review proposes "own, observe or conferred". That is not written into any rule here, because no scenario forces it.

**Exposed by.** The review, sections 3.5 and 4.14.

**Depends on it.** `authority-bounded-by-source-domain`, `corrections-never-overwrite` ("only the author corrects"), `our-deed-is-not-their-receipt` (deemed service), `received-assessment-before-produced` (an accredited laboratory's result), Q3.

**Blocks useful work?** No, for the two corpora's domains. It blocks applying those precedents unexamined to any institutional domain.

**Who could settle it.** A corpus in a regulated or adjudicated domain; before that, a lawyer or auditor could say what conferred authority licenses in a specific case, and that answer would be evidence for one scenario, not a rule.

**Witness added, 2026-11-30; still open.** The neutral assembly-record scenario
(`sources/inquiry-language-and-standing.md`, `conferred-record`) separates observed
content, an assertion within it and a procedurally authoritative decision.
`tests/inquiry/conferred-standing.test.ts` demonstrates both the separate referents
and the current inability to check a conferral or an acceptor's standing.
`docs/inquiry/conferred-standing.md` assesses the semantic loss and proposes
boundaries for owner review; no new evidence kind or conferral rule is adopted.

## Q17. What is the time model beyond instants?

**What is unresolved.** `Instant` is the only time type. A civil date (a date of birth, a publication date, a term date) must be forced into an instant with a timezone or refused. An approximate or unknown occurrence ("sometime in March", "on or about") cannot be said. `days(30)` is elapsed milliseconds, so a payment term from a local 09:00 lands at 10:00 local across a clock change. `occurredAt <= capturedAt` assumes one clock, so a source stamp one second ahead of ours is refused rather than recorded as two stamps.

**Exposed by.** The review, probes P1, P9 and P17.

**Depends on it.** `record-time-vs-occurrence-time`'s refusal; every `Duration` arithmetic; the event envelope.

**Blocks useful work?** No, in domains fed by timestamped systems. It blocks healthcare, legal casework, publishing and education domains from inheriting the kernel's time unexamined.

**Who could settle it.** A corpus in such a domain. Each gap has several plausible shapes (a civil date type; an interval occurrence; a two-stamp record with a declared tolerance; civil-day arithmetic with a jurisdiction), and choosing one without a witness would be an invention.

## Q18. Do concerns respect visibility scope? (Situation Room H-11)

Restricted evidence exists that some actors may not read. A concern raised *on* restricted evidence then cannot be fully explained to every viewer: does it become invisible, visible-but-unexplained, or explained at a coarser granularity? Situation Room recorded this as its ambiguity H-11 and did not resolve it. It is the question underneath the INACCESSIBLE absence, which was removed from the library on 2026-09-12 because a value cannot carry a viewer. Depends on it: what a resolver's WITHHELD means for a derived concern, and whether a briefing may count a must-see item the viewer cannot read. Does not block. A scenario with a restricted-evidence concern and two viewers would settle it.

## Q19. How does a model extend the provenance method vocabulary?

The eight methods are closed in code because three factories branch on them. Legal work has attested and sworn statements (an affidavit is not MANUALLY_ENTERED), adjudicated findings, translations; statistics has imputed values. Nothing says how a model adds one without forking the kernel, and which methods need a version (an extractor has a version; an instrument has a calibration) is one corpus's asymmetry. Exposed by the review, section 3.2. Does not block. A corpus needing a ninth method would settle whether the vocabulary is extensible, replaceable or open.

## Q20. What is a link's confidence a confidence of?

`Link.confidence` is a bare 0..1. `received-assessment-before-produced` refuses exactly that shape and requires `{ value, of }`. The two are unreconciled, and the link was not tightened because the stricter shape rests on a low-confidence precedent that has never received a real value. Exposed by the review, probe P13. Does not block. A scenario in which a link's confidence is read by somebody who acts on it would settle what it must say.

## Q21. A consequence asserted in a differences section is a proposition nothing checks

Opened 2026-09-17 by the first real run of the reconnaissance documentation workflow, reported as a neutral scenario.

**What is unresolved.** Whether "why it matters", in the implementation-differences section of a functional draft, should be a proposition rather than prose.

**The scenario.** A workspace reconstructs an area. The model holds a settled commercial rule: an obligation arises the moment a record is created. It also holds, from a database reading, three facts about the mechanism that later acts on those records: an operator chooses a scope; selection is by the record's creation date; each record is admitted at most once however often a scope is re-selected. The writer records a difference whose consequence reads: an operator who omits a scope has silently written the obligation off, hedged correctly as unconfirmed until the mechanism is examined. The consequence is false, and the model already contained its refutation: selection by creation date with at-most-once admission means a record missed by one pass is picked up by the next over the same period. Two propositions the writer had read falsify the consequence the writer wrote.

**The sentence that becomes false.** The documentation asserts nothing the model contradicts.

**Two gaps.** A consequence is a claim about the system recorded as neither proposition nor evidence: no identifier, no bearings, no standing, nothing can contradict it, while every other claim in the method earns its standing. And a human decision point was read as a leak rather than as a control; the method had a rule that faithful code implementing an unattractive settled rule is not a defect, and no twin for a manual step.

**Depends on it.** Every differences section, the part of the documentation a reader most likely acts on.

**Blocks useful work?** No. Worse: it produces confident wrong statements in the most consequential section.

**What was done here, 2026-09-17.** Guidance in `workflows/document.md`: a consequence cites the proposition it rests on or says it is not established; a consequence worth keeping becomes a proposition, and the writer reads the area for evidence bearing against it before writing it; a manual step is a control until evidence shows the missing automation loses something. Machinery: `check-draft` refuses a "Why it matters" line that neither cites nor hedges. **Still open:** whether a consequence should be a proposition *kind* of its own, with bearings from other propositions' evidence, so that the model rather than the writer notices the refutation. Settled by a second real run in which the guidance was followed and a false consequence still got through, or did not.

## Q22. A layer's negative finding is stated unscoped, and nothing detects the contradiction

Opened 2026-09-17 by the same run.

**What is unresolved.** How a finding of absence should be scoped to the layer that could not see the thing, and whether machinery can refuse an unscoped one.

**The scenario.** A workspace traces several layers and anchors each layer's evidence under its own system segment, as the method asks. The persistence layer reads the schema, finds no history tables for the entities that matter, and records: no history of changes is kept for these entities. True of everything that layer can see. The application layer reads the code and finds a general mechanism that does keep such a history, configured against a store outside the database. Both propositions enter the model, both supported, neither contradicting the other, because contradiction is evidence bearing against one proposition and these are two. The model holds "there is no history" and "there is a history" side by side. Zero open conflicts was true and meaningless.

**The sentence that becomes false.** The model surfaces disagreement between layers. It surfaces disagreement about a shared proposition and is blind to disagreement expressed as two.

**Why existing guidance did not cover it.** The discipline existed once, in a technology note's "what this stack cannot tell you", where one stack happened to need it, and not as a property of reading any layer.

**Depends on it.** Any multi-layer reconstruction, which the method encourages by making the layer the anchor's first segment.

**Blocks useful work?** No, and that is the difficulty: the model looks healthy.

**What was done here, 2026-09-17.** Guidance in `examples/discovering-semantics.md`: a negative finding names its layer inside the proposition ("the database keeps no history"), and a technology-neutral table of what each layer can show and cannot tell you. Perspective: the page and the sketch render which layers bear on every rule and relationship (`[read at db]`), so two single-layer statements about one thing sit visibly apart. **Still open:** whether machinery can refuse an unscoped absence, which needs a way to recognise a statement of absence, or whether a mechanical thread should list statements about one concept whose evidence comes from disjoint layers. The worked example suggests the latter would be noisy; a real model decides.

## Q23. Two projections are machine-checked and the third, the one people read, is not

Opened 2026-09-17 by the same run.

**What is unresolved.** What of an authored functional draft can be validated mechanically, and what cannot.

**The scenario.** The method defines three projections of one model. The evidence pages and the sketch are generated, and machinery refuses a malformed record, a colliding identifier and an invented standing. The functional draft and its differences are authored and were checked by nothing. A draft could cite a rule that does not exist, state a consequence the model refutes, promote a claimed proposition to a fact, or resolve a conflict the model records as undecided; each forbidden by guidance, none detectable. And the rules bound the document and stopped at its edge: two careful drafts were each summarised by hand, and both summaries dropped the qualification the drafts carried.

**The sentence that becomes false.** What is delivered is held to the same standard as what is recorded.

**Depends on it.** The trustworthiness of the deliverable, as distinct from that of the model.

**Blocks useful work?** No.

**What was done here, 2026-09-17.** `src/reconnaissance/draft.ts` and `node tools/recon.mjs check-draft`: over identifiers and standings, not meaning. Every `[[id]]` resolves to a proposition, conflict or concept; a CLAIMED, SUSPECTED, UNSUPPORTED or unsettled CONTRADICTED proposition is qualified on its line; nothing is called settled without an acceptance; every open conflict in the area is cited; every settled-but-diverging or contradicted proposition is cited under the differences heading; every consequence cites or hedges. The convention is five lines in `workflows/document.md`. Summaries are bound by guidance in `SKILL.md`, since a reply has no checker. **Still open:** whether the check should read the model's concept names as well as ids, so that a draft that never cites anything is not trivially clean; and what the equivalent check is for a summary.

## Q24. The model could not say that a proposition is not about product behaviour

Opened 2026-09-17 by the second real run of the documentation workflow, reported as a neutral scenario.

**What is unresolved.** How to hold a true, contradicted proposition that is not a product difference, once a check requires every contradicted proposition to appear in the differences.

**The scenario.** A workspace records, from two documents that disagree, which version of a platform a system is built on. Both readings become propositions, both supported, one contradicted; the disagreement is the cheapest available measure of how far a stale document has drifted and is worth keeping. The draft check then requires it under the differences heading, so the writer must present a platform disagreement as a gap between what the product should do and what it does. Every workaround is bad: mislead, apologise in a subsection title, or delete.

**The sentence that becomes false.** The differences section lists gaps between intended and actual product behaviour.

**Where the gap was.** In the vocabulary, not the check: concepts and evidence had kinds; a proposition had only a shape. A statement about what the software means and one about how it was built were indistinguishable to every consumer.

**What was done here, 2026-09-17.** Propositions carry a `subject`: MEANING (the default) or CONSTRUCTION. The factory validates it; the page marks construction propositions and their contradictions; the draft check never demands a CONSTRUCTION proposition in the differences. **Still open:** whether two values suffice, or whether a third (a fact about the *documentation* itself, say) will be forced by the next run. Closed for the case that opened it.

## Q25. One structural mistake in a draft reported as many findings

Opened 2026-09-17 by the same run.

**The scenario.** A draft's differences heading read "Part 2. Current implementation differences"; the check matched only a heading beginning with the phrase, saw no section, and reported one finding per contradicted proposition: twenty-one findings, one cause, three characters to repair, each message saying the draft had no differences section, which the writer looking at it did not believe.

**What was done here.** The heading may contain the phrase anywhere; a missing section is one finding, naming the count and, where a heading contains "difference" without the phrase, the near miss. Closed.

## Q26. Dividing a reconstruction between several readers was undescribed, and the natural division is the one that collides

Opened 2026-09-17 by the same run.

**The scenario.** A workspace divides a large reading by layer, the division the anchoring convention suggests. Three collisions follow: one artefact read by two readers (refused by the factory, after the work); one edge found twice and stated as two propositions (refused by nothing; corroboration silently doubled until a composition step refused a colliding identifier); one concept named by two readers (refused by nothing; avoided only because concept ownership was partitioned by hand, an idea the method did not contain).

**The sentence that becomes false.** The method says how to do a reconstruction, once the reconstruction is larger than one reader.

**What was done here.** `examples/dividing-a-reconstruction.md`: divide by area before by layer; a concept ledger and partitioned concept creation; per-reader identifier prefixes; one owner per shared artefact; an edge found twice merges to one proposition with a bearing from each layer; the merge as a planned step where refusals fire. And one refusal: the factory now refuses two propositions that state one edge. **Still open:** a concept created twice under two names is still refused by nothing, because the machinery cannot know two names are one thing; a ledger is the guard until a case shows a mechanical one.

## Q27. The line was the wrong unit of qualification for wrapped prose

Opened 2026-09-17 by the same run; hit by three agents independently.

**The scenario.** The draft check read a document as lines and required a qualifier on the line of the claim. Drafts are hard-wrapped for review, so a sentence spans lines and the qualifier lands wherever the wrapping put it. The two ways out were both bad: reflow the paragraph and ruin the next diff, or restructure the sentence to please the parser. Qualifiers were literal substrings, so "that person's word" failed where "a person's word" passed.

**The sentence that becomes false.** The check constrains what the draft says, not how it is laid out.

**What was done here.** The unit is the paragraph, the list item with its continuation lines, or the table row; qualifiers match by stem. Closed for the case that opened it. **Still open:** whether the sentence would be a better unit than the paragraph, which needs a sentence splitter the check does not have.

## Q28. A check that cannot fire reported the same as a check that passes

Opened 2026-09-17 by the same run.

**The scenario.** A workspace wrote its differences as tables. The consequence rule matched lines beginning with a fixed phrase; every cell line began with a pipe; the rule matched nothing and reported zero findings, indistinguishable from a clean draft. The writer honoured the rule by hand, which is luck.

**The sentence that becomes false.** A clean check means the draft is consistent with the model. It means consistent as far as the rules that fired.

**What was done here.** Consequences are found in a table column named "Why it matters" and in two-column rows; and the check reports, per rule, how many candidates it examined, and the command names the rules that examined nothing. Closed; the general fix was taken, not the narrow one.

## Q29. Nothing mechanically prevented writing into the pinned tree

Opened 2026-09-17 by the same run.

**The scenario.** An agent wrote probe scripts into a pinned tree while investigating, then removed them. Guidance did not prevent the write; discipline undid it; a hash confirmed it afterwards. Three strokes of luck, any of which failing leaves a project file inside a snapshot that must be replaceable by deletion.

**What was done here.** `tools/check-pin.mjs`, which lives in the pin, hashes the tree it sits in and compares it with the `tree hash` row of the record beside it, or prints the hash to record. `docs/adoption.md` adds the row to the pin record and states both guards, read-only permission and the hash check in the project's own check, as the arrangement rather than as advice. **Still open:** a permission is applied by the workspace, and nothing here can check that it was.

## Q30. The draft check made a settled decision read as doubtful

Opened 2026-09-17 by the same run.

**The scenario.** A product owner decides how something is meant to work; the answer is testimony with an acceptance, so the proposition is settled and CLAIMED. The check exempted a settled CONTRADICTED proposition from the weak-claim rule and not a settled CLAIMED one, so a decision had to be hedged on the line telling the reader what the product does, while the workflow said to prefer settled meaning. In a domain where most commercial rules are decisions, that hedge lands on nearly every rule that matters.

**The sentence that becomes false.** The story says what the people with standing decided.

**What was done here.** A settled proposition is exempt from the weak-claim rule whatever its standing, and the standing stays visible on the page. Closed.

## Q31. A generated artefact did not say what produced it, so its staleness was invisible

Opened 2026-09-17 by the third real run.

**The scenario.** A workspace commits a page and a portal per area and publishes a folder to a wiki, all rendered from one model by a pinned snapshot. The snapshot is replaced and the renderers have changed; the model is extended by a finding. Neither the files nor the machinery could answer the question a reader has, which is whether the page in front of them corresponds to what the model says today. The only way to find out was to regenerate everything and compare, after each of five snapshots in one session; that caught two real cases, both times by remembering to look.

**The sentence that becomes false.** A perspective is disposable and regenerated, so it cannot drift. It cannot drift unnoticed only if something notices.

**Why a mechanism.** The method solved this one layer down: evidence carries the revision it was read at, and `stale` answers which propositions rest on artefacts that have since changed. Nothing answered which artefacts rest on a model that has since changed, and it is the easier question, since both sides are in the workspace.

**What was done here.** Every rendered document ends with a line naming the digest of the model it was rendered from, which the perspective stamps, and the hash of the pinned tree that rendered it, which the command stamps when the tree is a pin. `check-artefacts` reads the line back from committed files and reports which are stale against the model and the tree as they stand; an authored draft, which carries no line, is listed and not failed. Closed for committed and published files. **Still open:** a wiki that rewrites the page on import may drop the line, and a reader there has only the words.

## Q32. The upgrade procedure stopped at the pin and did not reach what the project derives from it

Opened 2026-09-17 by the same run.

**The scenario.** The adoption record described updating a pin in five steps, complete for a project whose material is a model and some code. A project that followed the documentation workflow also holds rendered pages and portals, authored drafts and a published folder, which after a replacement stand in a dependency order nobody had written: the hash row before the pin's check passes, regeneration because renderers may have changed, re-checking drafts because a rule may have been added, and only then republishing. The workspace derived the order by reasoning five separate times. Smaller and worse: the record asked for a read-only tree on the day of pinning and said nothing about lifting the guard to upgrade, so a project following the advice meets a confusing permission failure at its first upgrade.

**The sentence that becomes false.** An upgrade is an engineering change, not a background sync. It is, and it reaches further than the steps described.

**What was done here.** `docs/adoption.md`, "Updating the pin", names lifting and restoring the guard as steps and adds "What the project derives from the pin": regenerate, re-check, republish, in that order, with `check-artefacts` naming what a new snapshot made stale. The documentation workflow points there. Closed; a checklist, not a mechanism.

## Q33. "This rule examined nothing" could not tell an empty subject set from an uncited one

Opened 2026-09-17 by the same run.

**The scenario.** The per-rule examined counts from Q28 were run over five documents. Every one reported the same two rules as having examined nothing, and both times the reason was healthy: the model had no open conflict left, and every weak proposition cited had since been settled and was exempt. Neither was the case the warning exists for, a document that never cited the subjects at all. The report printed the same sentence for all three, on every run, which is how a warning stops being read.

**The sentence that becomes false.** A rule that examined nothing says so, and a reader can tell what that means.

**What was done here.** The check reports, beside the examined count, how many subjects the model holds in the area for each rule: zero of zero is an area with nothing to check, zero of eleven is a draft that ignored eleven things. The command prints a line only for the second, worded for what the rule is about. Closed.

## Q34. A declared permission was recorded as enforcement without anything establishing that it is reached

Opened 2026-09-18 by an adversarial review of five authored drafts against their source, the first such review; fourteen findings, six of which entered at evidence capture and would have been caught by one caller search.

**The scenario.** A data-layer routine declares which roles may run it; the declaration is recorded, correctly anchored, and a proposition says the operation requires those roles. The interface layer offers the operation to different roles. The matrix renders the disagreement and it is queued for a product owner. Nothing calls the routine; the operation reaches a different routine whose roles match the interface exactly. The same day, a routine with a numeric suffix beside a same-named original whose branch was commented out was recorded as unused; it was the only routine on the sign-in path.

**Why the machinery made it worse.** Layer anchoring worked as designed, and the matrix showed two layers bearing oppositely, which is what it is for. A `db` bearing from an orphan was indistinguishable from one from a hot path, so the orphan rendered as a first-class column and a non-finding became the most prominent finding in the area.

**The sentence that becomes false.** The enforcement matrix shows where the layers disagree. It shows where the recorded bearings disagree.

**What was done here.** An evidence record carries `reached`: the callers found and how they were enumerated, or callers none. The factory refuses a built artefact bearing on a REQUIRES or FORBIDS relationship without it. An unreached artefact *declares*, whatever its stance: it neither supports nor contradicts, the matrix marks it `declares (unreached)`, a proposition resting on it alone stands SUSPECTED, the page lists it under discrepancies as a difference to name, the draft check asks for it under the differences, and a conflict whose one side rests only on unreached declarations is refused. Closed for the case that opened it. **Still open:** whether the field belongs on every enforcement bearing (as now, about one search per claim) or only where a bearing would enter a conflict, which is the weaker variant a second witness may prefer; and whether STATEMENT propositions about permissions, which the factory cannot classify, need the same guard.

## Q35. A negative claim found by searching one naming convention was recorded as an absence in the world

Opened 2026-09-18 by the same review.

**The scenario.** A settled rule says a record is never modified once created. The reconstruction searched the data layer by name for a routine that modifies it, found none, and wrote that the constraint is real and not only a policy because no procedure anywhere updates one. The only writer is an upsert named for creation whose second branch updates, and a scheduled job takes that branch on every run. A second case: a retirement stamps a timestamp; nothing clears it; the draft concluded retirement cannot be undone. The read that tests existence filters retired rows out, the uniqueness constraint is filtered on the same predicate, and the synchronisation job inserts a fresh live record. Retirement is undone by going around the timestamp.

**Why the existing rule did not catch it.** The finding of absence was scoped to the layer that looked, as the method asks, and was false. Scope answers where you looked; it does not answer what you enumerated. And the consequence rule was followed: the "so" cited a true premise, and the rule does not test whether the inference from it survives.

**The sentence that becomes false.** A finding of absence scoped to its layer is safe.

**What was done here.** A search is evidence: a SEARCH record carries its `enumeration`, the set and how it was delimited (NAME, TEXT, REFERENCES), and the factory refuses one without it. By name it *suggests* and the proposition stands SUSPECTED, so the draft check asks for the hedge; by text or by references it bears as a reading of what is built. Guidance says a negative claim carries no consequence clause. Closed for the enumeration. **Still open:** whether the check should refuse a consequence clause after an absence mechanically; some consequences of absence are legitimate, and a blanket refusal would produce false positives, so this waits for a second witness.

## Q36. A hedge was used where a bounded inventory would settle the question, and nothing told them apart

Opened 2026-09-18 by the same review.

**The scenario.** A role check in the data layer passes when no principal is present; the differences say, honestly, that which role-checked procedures the background jobs reach has not been established. Establishing it took one pass over five small job projects, and the answer changed the remedy: the proposed correction would break two production paths, one of them the application's own first sign-in, and an analysis had already been costed without either in view. The same reconstruction held two demonstrated propositions in several hundred while three test projects of roughly ninety methods sat unread; one of them demonstrated a proposition the model held as inferred, and the fixture always supplied a principal, so no test exercised the missing-principal case, an absence bearing directly on the settled rule.

**Why the method rewarded it.** Preserving uncertainty is right when the uncertainty is real. Nothing distinguished an uncertainty, which needs a decision, an observation or access nobody has, from a chore, which is evidence in the target waiting to be read. Hedging is what the method rewards, so the deferral was harder to notice than a wrong claim.

**The sentence that becomes false.** Preserved uncertainty is a strength.

**What was done here.** The documentation workflow gains a step before drafting: inventory the target's tests and record which of the area's rules they demonstrate and which they conspicuously do not. The page prints how many of an area's propositions a test bears on, and a gap when none does. Guidance names the distinction: a hedge is not a chore, and a bounded inventory in the target is done, not deferred. **Still open:** a check that a consequence resting on "has not been established" names who or what would establish it, and whether it is bounded; the judgement of bounded is the weak point and one witness does not calibrate it.

## Q37. Two passages of one reconstruction contradicted each other and both passed the draft check

Opened 2026-09-18 by the same review.

**The scenario.** Within one draft, a Relationships section said an integration service holds no records of its own; its Rules section four paragraphs later gave the service's four-source resolution order, beginning with a local file. Within one draft, a summary said an operation changes state; its workflow described two calls, a read and a later report that causes the write, and the summary moved the decision from the caller to the platform. Between two drafts, one said a kind of record is changed without an audit trail; the other said it is never changed. Every passage cited the model; every draft had zero findings.

**Why the check did not catch it.** It validates a draft against the model, sentence by sentence, and has no notion of a document's other sections or of a sibling document. Three of fourteen findings were of this kind, and their author could not have seen them.

**The sentence that becomes false.** A draft that passes its check is consistent with the model. Sentence by sentence, and it can still tell two incompatible stories.

**What was done here.** The check returns a concordance: every proposition cited in more than one passage with the sentences that cite it, and the command prints them side by side on request. It detects nothing; it makes the re-reading small enough to do. **Still open:** reading the drafts of one model together and reporting two passages that cite one identifier with opposite polarity, which needs a polarity the check cannot read from prose and a second witness to size the false positives.

## Q38. Layers that agreed on permitting something rendered as unremarkable, and the composed path was never stated

Opened 2026-09-18 by the same review.

**The scenario.** An interface endpoint admits a low-privilege role to a write; the handler takes the subject of the write from the request and never compares it with the caller; the data-layer routine behind it checks neither role nor ownership. Three facts, three layers, three headings, all true and layer-scoped. The composed sentence, that this role can write this thing for any subject, appeared nowhere, and the setting reachable this way bounded a commercial control.

**Why the matrix is blind to it.** It makes layers visible disagreeing about a permission. Here they agreed, on placing no constraint, and agreement renders as a uniform row. What makes a row interesting is variance, and this row had none.

**The sentence that becomes false.** Record the permission once and let the layers bear on it. Right about disagreement, silent about unanimous permissiveness.

**What was done here.** Guidance only: for every action that writes, the draft states end to end who can reach it and for which subjects, and says plainly where no layer read places a constraint. **Still open:** a derived view over what the model already holds, for each action the layers placing no constraint and prominently the actions where that is every layer. It needs no new evidence or concept; its cost is noise on a system with many deliberately unguarded reads, so it waits for a second reconstruction to size, perhaps restricted to actions that write.

## Q39. A consequence inherited a hazard from a construct without checking it against the platform the model records

Opened 2026-09-18 by the same review.

**The scenario.** A key generator is an ordinary pseudo-random one and its uniqueness constraint is not one; both true and worth recording. The difference then wrote the consequence everybody knows about the construct, that two values created in the same tick on different threads can draw the same sequence. That is the behaviour of one generation of the runtime, fixed generations ago, and every project in the target declares the current one. The model held the version, in a resolved CONSTRUCTION conflict, and nothing connected the consequence to it. The same difference then overstated the effect of a duplicate.

**Why the consequence rule did not catch it.** The writer cited a true proposition, the premise. The rule tests whether a consequence has support, not whether the inference survives the environment.

**What was done here.** Guidance: where a consequence rests on a platform's behaviour rather than on the system's own code, cite the CONSTRUCTION proposition that records the version and check the hazard against it. Deliberately no check: nothing can tell a platform-derived consequence from a code-derived one in text, and a rule firing on the wrong sentences would cost more than the failure. Recorded because the failure mode is general, and inherited hazards are what a reconstruction produces most confidently.

## Q40. The adversarial pass was not part of the method, and a draft could not say whether it had one

Opened 2026-09-18 by the review's own conclusion: fourteen defects in five drafts by reading one repository once is not evidence the method is weak, it is evidence that the pass is not optional.

**The scenario.** Every check reads a draft against the model. Eight of the ten material errors in the first review entered upstream of the model or in the synthesis from it, where no model check can see. The pass that found them was somebody's initiative, and a draft handed over carried nothing that said whether anyone had read it against the source.

**The sentence that becomes false.** A draft that passes its check is ready to hand over.

**What was done here.** The pass is a stage in the documentation workflow with three rules the check enforces: every draft ends with a line saying it is unreviewed or naming the revision and counts of its review; given the review record, the check compares the line with the record and reads which propositions were traced with which verdict; and four classes may not be sampled (differences, settled rules, enforcement claims, diverging propositions), so an untraced one is a finding. Independence and the sampling discipline are guidance, since nothing can check who read what. Closed for the gate. **Still open:** whether the review record's verdict words are enough, or a review wants its own small structure; and how a pass scales when the drafts of a model are many.

## Q41. The reachability guard keyed on a relation's name and fired on dependencies

Opened 2026-09-18 by the first workspace to upgrade onto the guard, the same day it was built.

**The scenario.** Fifteen evidence records refused validation. Six were permissions, and one of the six overturned a finding of the workspace's own review: a routine the review had declared dead, with the search that licensed it printed in the finding, is reached, and the conflict built on it is live in both directions. Nine were dependencies, "one thing requires another thing that happens", where a caller search answers a question nobody asked.

**The sentence that becomes false.** The guard asks for what reaches an enforcement. It asked for what reaches every REQUIRES.

**What was done here.** The guard keys on what the relation is about: a REQUIRES whose target is an AUTHORITY, a GOVERNS whose source is one, or a FORBIDS. The draft check's must-trace classes use the same predicate. Closed. The six permission refusals were the rule doing its work, and the overturned finding is the strongest witness the rule has.

**Before and after, from the workspace that reported it (2026-09-18).** Sixteen caller searches were run under the guard. Under the relation-name trigger, nine of fifteen refusals were dependencies where the answer was never in doubt. Under the authority-keyed predicate, one further record was refused, and it was a genuine enforcement claim the name trigger had passed over. The narrowing removed the noise and found one thing the noise had hidden.

## Q42. A composite evidence record cannot answer one reachability question

Opened 2026-09-18 by the same upgrade.

**The scenario.** A record stands for a family of artefacts, the role declarations of several routines, and bears on their permissions together. Asked what reaches it, it has no one answer: each routine has its own callers and one of them may have none.

**What was done here.** Guidance, since the rule already exists: one artefact, one record, and reachability is the reason it is not negotiable. Split a composite before recording `reached`; the refusal is the prompt, and a plural anchor type is the tell. **Still open:** whether the factory should refuse a `reached` on an anchor whose type reads as plural, which is a heuristic over a name and the kind of check this repository has been wrong about before.

## Q43. The upstream check assumed an unpinned tree and failed inside a pin on its own worked example

Opened 2026-09-18 by the same upgrade; a defect in the release, reported by the workspace and fixed here.

**The scenario.** A pinned copy runs `npm run check` to demonstrate that the pin is intact. One test of 379 failed: the artefact check over the worked example found every rendered document stamped "by an unpinned semantic-core tree" while the released tree hashes, and called them stale. The model digest was right; only the snapshot claim was compared wrongly. The workspace did not fix it, because the pin is never written.

**The sentence that becomes false.** The upstream checks pass inside the pin.

**What was done here.** An artefact inside the tree being checked is part of the tree being hashed: the snapshot that rendered it is that tree by definition and `npm run recon` holds it current, so only the model is compared for it. The snapshot is compared for artefacts outside the tree, which is where a workspace's pages live. Closed. **Still open:** nothing here runs the suite as a pin would, with a record beside the tree, so the class of defect has one witness and no test.

## Q44. Questions and pointers crossed into an observed repository, and the method has no name for what crossed

Opened 2026-09-18 by a workspace that had completed a reconstruction and was asked, by the people who work in the observed repository, to make what it knew readable beside the code.

**What is unresolved.** The ownership rule is binary: a repository owns the semantic work and receives the records, or it is under observation and receives nothing. The request was narrower than the first and larger than the second: the reconstruction's *state of knowledge*, what is decided, unresolved and in conflict, readable at the granularity a person has open, without moving the model. What crossed, on the person directing the work's recorded decision, was one open-questions file and a pointer section in each area's existing agent guide; the model stayed where it was and stayed the source; the crossed text says it decides nothing. Whether a third mode can be named tightly enough that it does not become the weak version of the second is the question. The workspace's provisional line: questions and pointers may cross; a specification may not; guidance derived from the model is the case that needs deciding.

**Exposed by.** The workspace's report, `docs/adoption.md`, "One crossing, recorded as a case and not as a mode".

**Depends on it.** The third overriding rule of the reconnaissance skill; the ownership section of `docs/adoption.md`; the preconditions of the repository method's two workflows.

**Blocks useful work?** No. The default stays binary; the one crossing is recorded as a dated decision with an author, which is what a rule changed by decision rather than by drift looks like.

**Who could settle it.** A second reconstruction whose owners want the same thing, and the first one's longitudinal report: whether the crossed guidance stays a list of questions or starts accreting statements that should have been model corrections. The workspace has undertaken to report over weeks, not sessions.

**What the answer changes.** Either a named mode with its own refusals (what may cross, what may not, what the crossed text must say of itself, what check reads it), or a sentence that the crossing is a recorded exception and nothing more.

**Status.** Open, as a recorded case. One witness; no mode is to be designed around it.

## Q45. Anchoring evidence by layer makes guidance beside the code underivable

Opened 2026-09-18 by the same workspace, as the sharper half of Q44.

**What is unresolved.** An anchor's first segment names the layer and never the path, for two reasons that hold: the anchor survives a file moving, and the enforcement matrix is built by grouping bearings by that segment. The cost is that the model cannot say which directory a proposition belongs to. The third segment is a symbol name, so a directory can be recovered by searching for it, one search per record, each only as good as its enumeration; cheap at capture time, not the same thing over several hundred records afterwards. So per-directory guidance can only be hand-written, and a dozen hand-written files restating a model none of the checks can read against is the second source of truth the method exists to refuse.

**Exposed by.** The request in Q44, met by a model of several hundred evidence records with no location on any of them.

**Depends on it.** Whether the repository method's records can be laid out at any granularity finer than an area; whether `check-draft` can ever reach guidance placed beside code.

**Blocks useful work?** No. Three shapes are visible: a presentation-only location on the evidence record; a mapping from area to directories, authored once per area; or declaring per-directory guidance out of scope. The workspace is trying the second first, because it needs nothing upstream and answers the prior question, whether readers want directory granularity at all or area granularity after all, and will report the mapping's size and how often it changed. Meanwhile `examples/discovering-semantics.md` says to write the path into the `excerpt` at capture time where location may be wanted; it is presentation, and it is the cheap half of the first shape without a field.

**Who could settle it.** The workspace's report on the mapping; a second reconstruction with the same want.

**What the answer changes.** Nothing, or a location field on evidence that the matrix ignores and a renderer that groups by it, or a sentence in the method saying the area is the finest grain the model speaks at.

**Status.** Open. Nothing built; the cheap experiment runs downstream.

## Q46. A findings file that omitted an optional list crashed the factory instead of being refused with a sentence

Opened and closed 2026-09-18; a defect reported by the workspace.

**The scenario.** A findings file with no `concepts` key, because the investigation added no concepts, crashed the factory with a property-of-undefined error. Every other malformed input the workspace produced that week was met with a sentence naming what was wrong, several of which taught it something; this one cost twenty minutes of bisecting a file into quarters.

**The sentence that becomes false.** Every refusal names what it refuses.

**What was done here.** A findings file may omit any list it adds nothing to; the merge treats a missing list as empty. A model with a list missing is refused by a sentence naming the list and saying which of the two cases the writer is in. A mutation restores the crash and a test kills it. Closed.

## Q47. A proposition cannot say which world it is about, and an inquiry has two

Opened 2026-09-19 by the inquiry slice (`docs/inquiry-slice-2026-09-19.md`).

**What is unresolved.** The reconnaissance model describes one system, and every proposition in it is about that system. An inquiry asks a question about a target Semantic Core has never seen, using what Semantic Core knows about the domain; it holds propositions about what a term means or a source expects, and propositions about what the target says or does, and the rule that matters most (knowledge never establishes a fact about the target) cannot be enforced without saying which is which. The slice records the distinction as a `scope` on each proposition, kept in the inquiry record and never in the working model. Whether that partition belongs one layer down, as a field of the reconnaissance proposition or as a property of the concepts a proposition is about, is not settled; nor is whether two values are enough.

**Exposed by.** The two drafted skills, whose evidence-boundary rule ("the target corpus establishes facts about the target; Semantic Core establishes domain meaning") had no place to stand in the model; and the two synthetic witnesses, in which every proposition fell cleanly into one of the two scopes.

**Depends on it.** Whether a model-guided retrieval mode, in which a reconnaissance model of the target exists, can hold domain propositions beside the target's without a second record; whether a catalog entry's applicability lines, which are conditions on a target, are domain or target statements; whether the asker's statement of a domain matter is a claim about the domain or about how the asker uses a word.

**Blocks useful work?** No. The partition on the inquiry record is enough for the first real experiments in both purposes, and nothing in the reconnaissance model needs it.

**Who could settle it.** The first real retrieval and the first real review preparation: a proposition that fits neither scope, or fits both, is the witness. A model-guided mode would be the second.

**What the answer changes.** Nothing, or a scope on the reconnaissance proposition that the reconnaissance perspectives ignore, or a third value, or a scope carried by concepts rather than propositions.

**Status.** Open. Two synthetic witnesses; no real one. **Narrowed, 2026-09-24,** by the stage 1 witness of the normative-sources record (observation N15) and by both of its blind derivations: records about the target made by a third party with standing (a supervisory authority register, a regulator register, a provider status log) are neither the asker, nor knowledge, nor the target, and sit under TARGET with the subject self-description, where the answer rule cannot tell them apart. Three parties are not enough for a review of a regulated subject; whether the fourth is a party or a grounding rule over provenance is open.

## Q48. A period and a civil duration are forced by independent normative sources

Opened 2026-09-24 by `docs/normative-sources-as-semantic-models-2026-09-24.md`, sections 3 and 10. Narrows Q17.

**What is unresolved.** Whether the kernel needs a period (an interval with an explicit open end) and a civil duration (years, months, days in a named calendar) beside `Instant` and the millisecond `Duration`, and which shape.

**Exposed by.** Five legal instruments and one control catalog, read at provision level: "one month" (GDPR Article 12(3); NIS 2 Article 23(4)(d)), "at least yearly" and "at least every 3 years" (DORA Articles 24(6), 26(1)), "at least six months" (AI Act Articles 19(1), 26(6)), "at least five years" (CRA Article 13(8)), 86 of 324 SP 800-53 base controls with a frequency parameter; and the staged dates of force in AI Act Article 113 and CRA Article 71. A catalog entry is never a witness: these are forcing sentences, and the witness is the scenario that makes them unsayable.

**Depends on it.** Any expectation with a cadence, a window or a period of force; the comparison of the period an evidence record covers with the period an expectation asks about; Q1.

**Blocks useful work?** No for record-keeping; yes for any derived "due" or "covered".

**Who could settle it.** A scenario whose sentence becomes false under elapsed-time arithmetic, and a second, independent witness family.

**What the answer changes.** A period and a civil duration in the kernel as EARNED_LIBRARY candidates, or a sentence that civil time stays in domain code.

**Status.** Open. **Narrowed, 2026-09-24, by the stage 1 witness** (`semantic-core-experiments/normative-01`, observations N03 and N05, probes P03 and P04). A test report dated outside the year still demonstrated "tested within the year", and a derived next due date passed flat; a date of force that settles a proposition could only be hedged. What is forced is a period and a civil duration consumed by a derivation that compares them with the moment of a reading; a time type nobody consumes would change none of the probes. One designed family; still open. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): a closed-open period with an open end is built in `src/normative/period.ts`, used for periods of force, observation coverage and windows; no civil duration and no calendar are built, because no stage 2 derivation computes a civil deadline. A window arrives with the name of the rule that computed it. Still open for civil arithmetic.

## Q49. An expectation ranges over a population, and nothing counts coverage

Opened 2026-09-24 by the same record, section 3, first and seventh rows. Restates absence 5.4 of `docs/standards-as-assurance-machinery-assessment-2026-09-20.md` as a question.

**What is unresolved.** How a proposition says it is about every member of a class ("all contractual arrangements", "all components", "every return"), and how a derivation reports known, examined, matching and unresolved members.

**Exposed by.** GDPR Article 30; DORA Article 28(3); CSF ID.AM-01 and ID.AM-02; SP 800-53 CM-8, whose assessment objective CM-08a.02 asks for an inventory that includes all components; ASVS, whose verification report lists every requirement checked. The first assurance experiment graded a sample of three DEMONSTRATED with the population in a bearing note (its O6).

**Depends on it.** Every "all" in an expectation; the difference between a sample and a population; Q12, since the corpus met placement over a class once (ledger-lab I-7).

**Blocks useful work?** No; the qualitative enumeration of a SEARCH is the honest ceiling today.

**Who could settle it.** A scenario in which a conclusion about a population is wrong because the record held only a sample, met twice in unrelated material.

**What the answer changes.** A population on a proposition and a coverage derivation, or a rule that "all" is always a question.

**Status.** Open. **Narrowed, 2026-09-24, by the stage 1 witness** (`semantic-core-experiments/normative-01`, N02, probe P13). Coverage of twelve arrangements lived in one answer sentence, and one clause of one contract was accepted as support for a proposition about every arrangement. Forced in the witness; one designed family; still open. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): represented without a new record, as F8 of the deductive-database record proposes: the population lists its members and the evidence that enumerates them, each member has its own requirement, and the reading is capped at the standing of a completeness proposition. Mutation-tested. Still open for a second witness family.

## Q50. Normative sources relate to each other by typed, conditional, dated relations that are themselves propositions

Opened 2026-09-24 by the same record, sections 3 and 11.

**What is unresolved.** Whether a relation between two provisions (displaces, deems satisfied by, defers to, specifies, transposes, presumes conformity) is a proposition with standing, a catalog field, or prose in a pack.

**Exposed by.** DORA Article 1(2) with NIS 2 Article 4(1) and (2), conditional on national identification and on an equivalence that Commission guidelines clarify; AI Act Articles 19(2), 26(5), 26(6) and 73(9) for financial institutions; CRA Article 12 deeming compliance with AI Act Article 15; AI Act Article 19(1) deferring to data-protection law; DORA Article 20 handing deadlines to a technical standard; national transposition of a directive; presumption of conformity through harmonised standards (CRA Article 27, AI Act Article 40). The reference-ancestry analysis found `related_sources` untyped and supersession nearly empty.

**Depends on it.** Any reading of one subject by two regimes; which expectation governs; whether shared evidence is double-counted.

**Blocks useful work?** No, while one regime is read at a time.

**Who could settle it.** A scenario in which one subject is read by two regimes and the relation decides the answer, run in two witness families.

**What the answer changes.** A relation vocabulary between provisions, or a sentence that such relations stay in prose.

**Status.** Open. **Narrowed, 2026-09-24, by the stage 1 witness** (`semantic-core-experiments/normative-01`, N10, probe P12). Five relations between instruments held as statements about two rule concepts and validated; nothing consumed them, one was cited for a conclusion about the target and passed, and a relation recorded in one reading could not be named by the other when composed alone. Forced as something a derivation of applicability reads; still open. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): PREVAILS is built as a relation sourced by a proposition with standing, with conditions and a period of force, read by the evaluation's priority step; two applicable expectations with nothing ordering them are a conflict. DEEMS_SATISFIED_BY, TRANSPOSES and PRESUMES_CONFORMITY are not built. Still open for those.

## Q51. A normative source leaves a parameter open and a second source binds it

Opened 2026-09-24 by the same record, section 3, last row.

**What is unresolved.** How an expectation with an open parameter is held, how a binding (which source, edition, value, subject, from when) is held, and how "unbound" differs from "bound and unmet".

**Exposed by.** SP 800-53 organisation-defined parameters, for instance `au-11_odp` and `ca-02_odp.01`; DORA Article 26(1), where the competent authority may adjust the three-year frequency; DORA Article 20, deadlines set by a technical standard; ASVS documentation requirements, whose documented decisions the implementation requirement is then checked against; SSDF task PW.4.4, requirements for acquired components as the organisation defines them.

**Depends on it.** Internal policy entering as a normative source; any evaluation of a parametrised expectation.

**Blocks useful work?** No.

**Who could settle it.** A scenario where an expectation cannot be read at all until a parameter is bound, and one where two sources bind it differently.

**What the answer changes.** A binding record, or a rule that a parametrised expectation is two propositions.

**Status.** Open. **Narrowed toward "two propositions", 2026-09-24, by the stage 1 witness** (`semantic-core-experiments/normative-01`, N11). An open parameter, its binding and the configured value were three propositions and kept unbound apart from bound and unmet without a new record. What was missing was only a derivation that reads them. Open until a case where two sources bind one parameter differently. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): a binding is a SPECIFIES relation with a source, an edition and a period, sourced by a proposition whose standing joins the requirement; unbound is reported with its closure; two bindings in force are a conflict. No binding record. Open only for ordering between bindings, which is not built.

## Q52. A deadline starts at a judgement, not at an occurrence

Opened 2026-09-24 by the same record, section 2.

**What is unresolved.** Whether a deadline projector should rest on a proposition ("aware at T", "causal link established at T") and inherit its standing, rather than read an instant.

**Exposed by.** GDPR Article 33(1), counted from becoming aware; NIS 2 Article 23(4); CRA Article 14; AI Act Article 73(2), counted from establishing a causal link or from awareness. The occurrence, the acknowledgement of an alert and the moment of awareness are three facts with three standings.

**Depends on it.** Every event-started window; R1 applied to a due moment.

**Blocks useful work?** No.

**Who could settle it.** A scenario whose due moment is wrong because the start was read off an instant nobody vouched for.

**What the answer changes.** A deadline whose explanation names the standing of its start, or nothing new.

**Status.** Open. **Narrowed, 2026-09-24, by the stage 1 witness** (`semantic-core-experiments/normative-01`, N04, probes P07 and P08). Occurrence, acknowledgement and awareness separated as three propositions with what exists; a flat deadline on nothing was refused. A deadline proposition borne on by the acknowledgement graded demonstrated and passed flat. The answer is the question's first branch: the due moment must rest on the awareness proposition and nothing else may bear on it. Still open. **Stage 2, 2026-09-24:** not built. No deadline is derived; a window is supplied under a named rule, so the question of a due moment resting on the awareness proposition is deferred with next-due.

## Q53. A statement expected to be superseded is not a correction

Opened 2026-09-24 by the same record, section 2. The semantic reading of the NIS 2 catalog entry, now met in four regimes.

**What is unresolved.** Whether a provisional statement made to be replaced (an early warning, an initial report that is incomplete, an estimate that a final report replaces with actual figures) needs a relation distinct from the correction of an error.

**Exposed by.** NIS 2 Article 23(4); CRA Article 14; AI Act Article 73(5); DORA Article 19 as the catalog read it. `corrections-never-overwrite` treats supersession as correction.

**Depends on it.** How a reader tells "the first report was wrong" from "the first report was the first report".

**Blocks useful work?** No.

**Who could settle it.** A scenario whose rendering would mislead if the two were one.

**What the answer changes.** A supersession relation with a reason, or a note that the existing one suffices.

**Status.** Open. **Unexercised, 2026-09-24.** The stage 1 world records no sequence of reports, so no provisional statement was superseded in it. Still open.

## Q54. A self-chosen scope is a settling decision by the subject

Opened 2026-09-24 by the same record, section 6.

**What is unresolved.** Whether the subject's own decision to adopt a framework, scope a profile or choose a level is an `Acceptance` like any other, and whether a derivation must tell it apart from a settlement by a party with legal standing.

**Exposed by.** CSF 2.0 Section 3.1, where the organisation scopes its Profile; ASVS 5.0.0, which declines to prescribe a level and asks the organisation to decide; SP 800-53 selection and tailoring.

**Depends on it.** Applicability for any adopted framework; the difference between "we decided" and "it binds us".

**Blocks useful work?** No.

**Who could settle it.** A scenario in which the two settlers disagree about one subject.

**What the answer changes.** A settler kind on an acceptance, or nothing.

**Status.** Open. **Narrowed, 2026-09-24, by the stage 1 witness** (`semantic-core-experiments/normative-01`, N08, probes P09 and P10). An acceptance by the subject settled its own adopted scope, which is right, and in the same shape settled its own legal applicability, which is not; nothing in an acceptance says which sources have standing over which propositions. Still open, and wider than a settler kind. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): a condition names its settlers, and the subject's own acceptance settles a condition only where the subject is a declared settler, as for an adopted framework's scope. Built as a reading in the evaluation, not as a refusal in the shared model.

## Q55. Conferred standing, met from outside

Opened 2026-09-24 by the same record, sections 3 and 6. A narrowing of Q16, not a new concept.

**What is unresolved.** The question of Q16, now with forcing sentences from outside the corpora: an authority designates (DORA Article 31, a critical provider; NIS 2 national registers), a rule assigns (AI Act Article 26(2), oversight to natural persons with the necessary competence, training and authority), an office confers (NIS 2 Article 20, the management body).

**Exposed by.** The provisions named. None of these is owning or observing, which are the two sources of standing the corpora met.

**Depends on it.** Every applicability condition that is a designation; every expectation about who may act.

**Blocks useful work?** No.

**Who could settle it.** As for Q16: a corpus in a regulated domain. Provisions are not witnesses.

**What the answer changes.** As for Q16.

**Status.** Open. **Unexercised, 2026-09-24.** The stage 1 world holds two authority registers, which grade as observations and are right to, and no designation that constitutes a fact by being made. As for Q16.

## Q56. An evaluation has nowhere to live but the answer

Opened 2026-09-24 by the stage 1 witness of the normative-sources record (`docs/normative-sources-stage-1-2026-09-24.md`, sections 4 and 5; workspace `semantic-core-experiments/normative-01`, observations N06, N07, N18 and N19, probes P02, P11 and P12).

**What is unresolved.** Where the reading of an expectation against a subject lives: as answer prose, as a proposition, or as a derived record with an identity, the reading it belongs to, a moment and an explanation that rests on other propositions.

**The scenario.** A shared record of one organisation is read by seven regimes. Every sentence of the form "this agreement meets that provision" or "this entity complies" can be written only as an answer claim citing one proposition, and each passes when the cited proposition is strong enough: a canonical fact about a clause, the subject's own register, or a knowledge proposition about what a regulation displaces. A regime's own proposition restating a canonical fact is borne on separately, and when the canonical fact gains support the restatement does not, so a sentence in the answer becomes false and nothing notices.

**The sentence that becomes false.** The answer says what its sentences rest on.

**Depends on it.** Any standards pack; the conformance fixtures of the design record's section 13; Q1, since an evaluation settled by many events resists a stored state.

**Blocks useful work?** Not for an inquiry that answers one question; yes for any reading of an expectation against a subject.

**Who could settle it.** A second witness family, and the owner's gate decision on stage 2.

**What the answer changes.** A derived evaluation record in a new module, or a rule that evaluations stay prose and a report checks them.

**Status.** Open. One designed family; the forcing is consistent across fourteen probes and two blind derivations. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): built as an addressable derived reading in `src/normative/`: identity, moment, provision and edition, applicability, requirement, qualifications, computed `restsOn` and a digest of what it read; never stored, no compliance word. Open for a second witness family and for whether a perspective should render it.

## Q57. A class-level vocabulary cannot meet the instances a record is about

Opened 2026-09-24 by the same witness (observations N16 and N26, probe P13).

**What is unresolved.** How a concept that names a kind of subject (an agreement, a system) relates to the concepts a target record is about (this agreement, this system), when the relation vocabulary has no instance-to-class relation and HAS is the only structural one.

**The scenario.** A pack writes what it expects of every agreement supporting a critical function, about the class. The shared record is about one agreement. Nothing connects them; a bearing from the one agreement's clause onto the class-level proposition is accepted and means nothing, and a class-level proposition renders as an agent's inference.

**Depends on it.** The organisational vocabulary the owner decided on; the expectation payload's subject class; coverage over a population.

**Blocks useful work?** No for a single reading written against instances; yes for a pack reused over a new subject.

**Who could settle it.** The owner, choosing between a relation in a new module and a relation in the reconnaissance vocabulary; a second witness family.

**What the answer changes.** An instance-to-class relation, and where it lives.

**Status.** Open. **Stage 2, 2026-09-24:** not built. The population lists its members explicitly, which serves stage 2 without an instance-to-class relation.

## Q58. Nothing says who may settle what

Opened 2026-09-24 by the same witness (observation N08, probes P09 and P10). Wider than Q54; related to Q16.

**What is unresolved.** Whether an acceptance should be refused when its source has no standing over the proposition it settles, and where standing over a proposition would be declared.

**The scenario.** A subject's own board settles the scope of the framework it adopted, which is its decision to make. In the same shape, the subject's own compliance officer settles that a regulation binds the subject, which is not. Both acceptances are accepted, and both flat sentences pass.

**Depends on it.** Every settled proposition in a reconnaissance or an inquiry; applicability in any pack.

**Blocks useful work?** No where acceptances are made carefully; the machinery does not help.

**Who could settle it.** The owner; a witness in which a settlement by the wrong party is acted on.

**What the answer changes.** A settler declared per proposition or per condition, and a refusal; or a sentence that standing over a settlement stays judgement.

**Status.** Open. **Stage 2, 2026-09-24** (`docs/normative-sources-stage-2-reconciliation-2026-09-24.md`): answered inside evaluations only: an acceptance from a source that is not a condition's declared settler is reported and settles nothing. The reconnaissance factory still accepts any confirmed acceptance; the factory-level question stays open. **Stage 2 review repairs, 2026-09-24** (`docs/normative-sources-stage-2-review-2026-09-24.md`, section 9): evidence alone no longer refutes a condition whose settlers are declared (it reads "does not apply, unsettled"). That exposes the other half of this question: an acceptance affirms and nothing rejects, so a declared settler can settle a condition as holding and never as not holding. A PREVAILS relation orders only on an accepted source, and any acceptance counts, because relations name no settlers.

## Q59. An expectation applies where another evaluation read the window as not met

Opened 2026-09-25 by the first stage 3 checkpoint (`docs/normative-sources-stage-3-checkpoint-2026-09-25.md`, section 4). Owner decision of 2026-09-25: recorded as a question; stage 2 stays frozen; no evaluation-to-evaluation condition, no canonical "late" proposition and no pack-local derivation is built for it.

**What is unresolved.** Whether an expectation may have, as an applicability condition, the derived reading of another expectation's evaluation, and if so how that reading is carried without becoming a stored status.

**The scenario.** GDPR Article 33(1), second sentence: where the notification to the supervisory authority is not made within 72 hours, it shall be accompanied by reasons for the delay. The first sentence's evaluation reads the notification WITHIN a 72-hour window from awareness; the second sentence applies exactly where that reading is NOT_COVERED. The frozen machinery has conditions that are TARGET propositions and nothing that lets one expectation read another's reading.

**The sentence that becomes false.** An evaluation is derived and never stored, and no derivation reads another (the reconciliation's acyclic layering, F5).

**The workaround refused.** Authoring "notified later than 72 hours after awareness" as a canonical fact and bearing the receipt on it: the second expectation then reads APPLIES on a DEMONSTRATED condition and rests on neither the awareness proposition nor the notification's timing, a derived reading written as a fact (`tests/packs/limitations.test.ts`).

**Depends on it.** Every provision of the form "where the time limit was not met, then". Regulation (EU) 2025/301 Article 5(3) is the nearest shape read in the second stage 3 slice and is not the same need: its trigger is the entity's inability to submit in time, a fact it can know before the limit, and its own deadline is that same limit; it does not read the first expectation's outcome.

**Blocks useful work?** No. The second sentence stays out of the GDPR pack, classified NEW_GAP, and the first sentence's NOT_COVERED reading is where a person starts.

**Who could settle it.** A second independent source whose provision conditions on another evaluation's reading; then the owner, choosing between a condition of a new kind read in the same call as rivals are, and a qualification of the first expectation that loses the second sentence's identity as a provision.

**What the answer changes.** Either a condition kind on the request, or nothing and a documented reading rule.

**Status.** Open. One witness, one provision, one designed world.

## Q60. One artefact, several epistemic uses

Opened 2026-09-25 by the first stage 3 checkpoint (section 5, F1), against the reconnaissance vocabulary. Owner decision of 2026-09-25: recorded as a representational question; reconnaissance is not modified; no artefact is duplicated to obtain two uses; evidence identity is not weakened; an independent non-normative witness is sought before any change.

**What is unresolved.** Whether one artefact at one revision should be able to license differently for what it says of itself and for what it says of the world, when the factory holds one evidence record per artefact and revision and the record's kind fixes its licence.

**The scenario.** A controller's record of processing activities, supplied by its data protection officer, asserts facts about the processing (that a named provider is its processor); the same record read by the reviewer demonstrates what the record contains (that row 12 states the purposes). The factory refuses the second record: one artefact, one evidence record, add a bearing instead. A bearing from the one record onto both propositions gives both the record's one licence, which overstates one reading or understates the other. The same shape without any regime: a contract demonstrates what text it contains and supports propositions about a relationship; a machine log demonstrates its recorded content and supports propositions about the machine's behaviour.

**What the witness did.** Said less: the reviewer's observation bears only on propositions about the record's content, and the world facts rest on other artefacts and on the settlers.

**Depends on it.** Stage 1's N23 (the kind of an executed agreement); every record about a population read both for its content and for the facts it records; the evidence-capability declaration of the design record's section 7.

**Blocks useful work?** No, while a world can say less.

**Who could settle it.** An independent non-normative witness in which one artefact must serve two uses and saying less loses something a person needs (a candidate is proposed in `docs/normative-sources-stage-3-slice-2-2026-09-25.md`); then the owner, between a licence per bearing, a second record about the same artefact under a distinct role, and the rule that a proposition about a record is distinct from the facts the record states.

**What the answer changes.** The reconnaissance evidence model, or a documented rule and nothing else.

**Status.** Open. One witness, normative, one designed world.

## Q61. Is a provision's purpose a role relative to a source rather than a kind of proposition, and what relation, if any, carries it?

Opened 2026-09-27 by `docs/accessibility-conformance-effectiveness-2026-09-27.md` (sections 1, 5.2 and 10) and `docs/conformance-effectiveness-propagation-2026-09-27.md` (section 6). Neighbour: Q50 (typed relations between provisions as propositions); Q61 asks about a relation from a provision to a purpose or outcome, within or across sources, which Q50's relations between provisions do not cover.

**What is unresolved.** Whether the link a source states between a requirement and the outcome it serves ("supports", primary or secondary, in a harmonised standard's annex; "for the purpose of assessing preparedness" in a regulation; "prerequisite for" in a quality model) should be a relation kind between a DOMAIN proposition and another, with the source's own word and no standing across it, or should stay prose in a pack's interpretation notes. And whether any kind for the purpose end is ever warranted, given that the same statement is informative in one instrument and binding in another.

**The scenario.** Eleven functional statements are informative in one standard's clause 4 and binding requirements in a directive's annex, without changing a word. A regulation states that its testing programme is "for the purpose of assessing preparedness", and reads the act of testing; a framework states the same outcome as one an organisation may aspire to and prescribes nothing. A model that types the purpose end (PURPOSE, OUTCOME) misclassifies one of the two sources by construction; a model with no relation cannot say which users a failed requirement costs, which the standard's annex is written to say. Witnessed in the negative by `tests/packs/boundaries.test.ts` (the same fact under a binding requirement and an informative outcome, one shape, one id) and `tests/reconnaissance/boundaries.test.ts` (a demonstrated support relation, carried by the nearest existing relation with a note, lifts nothing and reaches).

**Depends on it.** The pack format (no relation from a provision to its purpose; `packs/README.md`, "What a leaf reads, and what it does not"); the reconnaissance relation vocabulary; change analysis, which would propagate a delta on a requirement to the outcome as impact; the research note's candidates E4 and E5.

**Blocks useful work?** No. A pack records the purpose in prose in the source's words, and a working model carries the relation as ENABLES with a note; both say less than the source and lose the primary-or-secondary grading.

**Who could settle it.** Modelling evidence: a third pair of sources in which one document's outcome is another's requirement (NIST CSF 2.0 over SP 800-53 is the candidate), and a witness in which the failure-direction reading of the relation (which users, which functions a failed requirement costs) is needed by a person and cannot be given from prose; then the owner, between a relation kind carrying the source's word, prose, and nothing.

**What the answer changes.** One relation kind in the pack format or the reconnaissance vocabulary, read by impact analysis and by nothing that derives standing; or a documented rule and nothing else.

**Status.** Open. Two designed scenarios in one family; the accessibility research as the discovery source; no primitive.

## Q62. What, if anything, should carry chained or mixed-scope analytical reasoning?

Opened 2026-12-01 while correcting the independent review of the bounded inquiry
analysis feature (`docs/inquiry/analytical-conclusions.md`,
`docs/inquiry/example/analysis.json`, `tests/inquiry/analysis.test.ts`).

**What is unresolved.** Whether an analyst conclusion should ever be a premise
of another analysis, or DOMAIN and TARGET premises should participate in one
analysis, and what would preserve their different provenance and uncertainty
without allowing knowledge or an earlier inference to establish a target fact.
The present one-level, same-scope record deliberately refuses both shapes.

**The scenario and its limit.** The neutral retention-schedule fixture needs only
a comparison of two TARGET propositions. The tests refuse chains, cycles and
mixed scope; they demonstrate the boundary, not a need to cross it. Reusing the
comparison to explain an operational effect, or combining a DOMAIN counting rule
with TARGET dates, are possible extensions to investigate, not witnessed
requirements or permission to build a generic inference mechanism.

**Depends on it.** Any future analysis that cannot state its material reasoning
in the existing one-level record. Neither the schedule comparison nor its
analyst-attribution fix depends on resolving this question.

**Blocks useful work?** No for the current witness. Keep source propositions and
analyst conclusions separate, preserve assumptions and open questions, and do
not fabricate a direct evidence bearing to bypass either refusal.

**Who could settle it.** An independent witness that needs one of these shapes
and exposes what a reader loses under the current restriction, followed by the
method owner reviewing the provenance boundary and counterexamples. A synthetic
extension of the present fixture alone is not independent evidence of generality.

**What the answer changes.** Possibly a separately bounded record and its trace
and qualification rules, or continued refusal with documented manual reasoning.
No standing propagation, proof calculus or automatic question settlement is
implied by recording the question.

**Status.** Open. One designed witness family supports only the implemented
one-level comparison; chained and mixed-scope semantics remain unimplemented.

## How to add a question

State what is unknown or conflicting, which evidence exposed it, which parts of the model depend on it, whether it blocks useful work, and who or what has the authority or expertise to resolve it. Do not resolve it by plausible inference; work out what needs to be asked, why it matters, and what the answer would change.
