# Normative sources, stages 0 and 1: record and review

**Status, 2026-09-24.** The owner lifted the profiles rule for the smallest stage 2 this record justifies after reconciliation with the deductive-database research. That reconciliation, `docs/normative-sources-stage-2-reconciliation-2026-09-24.md`, narrows section 9 here in four places (no civil arithmetic and no next-due; the settler as a reading, not a factory refusal; the population without an instance-to-class relation; a binding as a SPECIFIES relation), and stage 2 was built to it. This record is kept as written.

Date: 2026-09-24. Stages 0 and 1 of the plan in `docs/normative-sources-as-semantic-models-2026-09-24.md`, section 15, under the owner's decisions in its section 16. Stage 2 was not begun. No file in `src/`, `tests/`, `mutations/`, `tools/`, the packs or the skills was changed; the catalog and the corpus were changed as stage 0 specifies. The stage 1 artefacts are in the experiments workspace beside this repository, `semantic-core-experiments/normative-01/`: the provisions as retrieved, the vocabulary, three derivations, the shared target half, seven readings, the composed records and their documents, fourteen probes, 28 observations, the comparison and the scripts that produced them. This record says what was run, what it showed, how the design record fares against it, and what the owner's gate decision on stage 2 would have to decide.

## 1. Stage 0, as done

- **Three catalog entries**, each with its provenance section recording what was read on 2026-09-24, from where and by what method, and what could not be read: `catalog/sources/owasp-asvs-5-0-0.md` (partial: four of twenty-seven chapter files; CC BY-SA 4.0, held by reference and by our reading, with the owner's decision on wording recorded in its provenance), `catalog/sources/nist-sp-800-53-r5.md` (partial: twelve of 324 base controls from the OSCAL catalog, release 5.2.0, with their SP 800-53A objectives), and `catalog/sources/nist-sp-800-218-ssdf-1-1.md` (partial: structure and twelve of forty-two tasks from NIST's CPRT export; the PDF could not be read as text and nothing rests on it).
- **Three register rows** in the security section of `catalog/register.md`, and the register's totals recounted. The recount found the previous "80 cited by no pack" to be 79 by a parse of the column; the register now says so rather than silently correcting it.
- **Eight open questions**, Q48 to Q55, in `corpus/open-questions.md`. The design record's stage 0 list named seven; it omitted the population gap that its own section 3 names, and Q49 was added for it. Each question was written before stage 1 and narrowed afterwards with what stage 1 showed.
- `npm run catalog` and `npm run corpus` pass; the catalog's generated pages were regenerated.

Nothing ISO, CIS or PCI was read. Primary sources only: EUR-Lex article anchors extracted in a browser (a plain HTTP client receives an empty body), NIST's OSCAL catalog and CPRT exports, and the ASVS repository's own Markdown.

## 2. Stage 1, as run

**The protocol** was written into the workspace README before any record existed.

1. The DORA and GDPR provisions in scope were extracted from EUR-Lex and fixed: DORA Articles 1(2), 2, 3(19) and (22), 16(1), 18(1), 19(1) to (4), 20(a), 24, 28(1) to (3), 30(1) to (3); GDPR Articles 4(7), (8) and (12), 5, 28(1) to (3), 30 and 33.
2. The design record's organisational vocabulary was written as nine class-level concepts, because the current model has no other place for it.
3. **Derivation A** of the DORA and GDPR knowledge halves was written by the experimenter, who wrote the design record, under the same task as the blind ones. **Derivations B and C** were written by two agent sessions, in parallel, blind to the design record, to A and to each other.
4. The section 8 world was recorded once as a **shared target half**: 16 concepts, 32 propositions, 24 evidence records, 26 bearings about two fictional organisations and one agreement.
5. **Seven readings** (DORA, GDPR, NIS 2, the CRA, the AI Act, CSF 2.0, SP 800-53) each added a knowledge half and an application: bearings from the shared evidence onto the regime's own target propositions, questions, procedures and an answer. A composition script concatenates the vocabulary, the target half and one reading, or all of them, into one `InquiryInput`, because `tools/inquiry.mjs` reads one file; it de-duplicates identical concepts and computes nothing.
6. All eight composed records validate under the unchanged `tools/inquiry.mjs` and render. **Fourteen probes** then applied one tempting change each and recorded whether the machinery refused it.
7. Observations were written as they occurred, each against a row of the design record's section 3 matrix.

**No machinery was added to make the witness fit.** Where the record could not hold something it needed, the reading said so in prose, in a note or in a question, and the observation records where.

## 3. What happened

**The target half was shared.** One contract, read once as three clause records and two bounded searches, was read by DORA (Article 30 elements), GDPR (the Article 28(3) stipulations), NIS 2 (whether Article 21(2)(d) reaches it) and CSF (whether a Profile covers it). One occurrence, recorded as three propositions (the outage, the acknowledgement of the alert, the claimed moment of awareness), was read by five regimes. Nothing about the world was recorded twice, except where a regime's reading had to restate a canonical fact in its own terms, which is the first new gap below.

**The blind derivations determined which expectations exist.** B and C cited 59 and 58 of the 59 DORA provision points any derivation cited, and 52 of the 53 GDPR points, and stated the same granularity rule independently. A cited 33 and 24. Every point A lacks, both blind derivations have. The author of the design record recorded what the witness would need; the blind agents recorded what the provisions say.

**Evidence kind was not determined, for one reason.** B and C both recorded an executed contract read by the reviewer as OBSERVATION (it demonstrates what it contains); A, and the shared world as first written, recorded it as CONTRACT, which the reconnaissance vocabulary defines as an integration contract licensing "implements". The world was corrected to the blind reading. B named the problem directly: three readers could choose three kinds, and three standings, for one page.

**Twelve of fourteen tempting changes were accepted.** The two refusals were right: knowledge evidence bearing on a target proposition (the dates of force contradicting "Article 13 binds Meridian today"), and a deadline stated flat on nothing. The twelve acceptances are the evidence for most of section 4.

**Reproduced defects.** The rendered document says no disagreement is recorded beside five contradicted propositions; the qualifier check refused "claims" where it accepts "claimed", twice; proposition and bearing notes are not rendered, which both blind derivations reported. All three are on record from the first assurance experiment.

## 4. Which proposed gaps were forced

The design record named five general gaps and a matrix of thirteen rows. Verdicts, each with the observation numbers of the workspace's `observations.md` and the probe numbers of `probes/results.md`.

| proposed gap | verdict | what forced it, or why not |
| --- | --- | --- |
| **an evaluation as a derived record** (section 4's fourth record) | **forced, and the largest** | every evaluation sentence had nowhere to live but the answer, and each passed when attached to a strong enough proposition: a canonical fact cited for "G-2031 meets Article 30(3)(e)" (P02), the subject's own register cited for "Halden complies" (P11), a knowledge proposition cited for "DORA displaces NIS 2 for Halden" (P12). N06 |
| **a period with civil durations** | **forced, as consumed by a derivation** | a test report dated outside the year still demonstrated "tested within the year" (P03); a derived next due date passed flat (P04); a date of force that settles a proposition could only be hedged (N05). A time type nobody consumes would have changed none of these. N03, N05 |
| **a population with coverage** | **forced** | coverage of twelve arrangements lived in one answer sentence; one clause of one contract was accepted as support for a proposition about every arrangement (P13). Both blind derivations reported that a sample bears like a census. N02, N25 |
| **typed conditional relations between provisions** | **forced, as read by applicability** | five relations held as statements about two rule concepts and validated; nothing consumed them, one was cited for a target conclusion and passed (P12), and a relation in one reading could not be named from another composed alone. N10 |
| **conferred standing** | **not exercised** | the world held two authority registers, which grade correctly as observations, and no designation that constitutes a fact by being made. What stage 1 did show is wider and is in section 5. N13 |
| **a parameter binding as its own record** | **not forced** | an open parameter, its binding and the configured value were three propositions and kept "unbound" apart from "bound and unmet" with nothing new. N11 |
| **a clock started by a judgement** | **half forced** | the occurrence, the acknowledgement and the awareness separated as three propositions with what exists. What is missing is a deadline that rests on the awareness proposition and admits nothing else: a deadline borne on by the acknowledgement graded demonstrated and passed flat (P08). N04 |
| **modality** | **not forced here** | a permission and a prohibition held their modality in words, and nothing consumed it, because nothing derives an evaluation. All three derivations wanted it. N12 |
| **a provisional statement expected to be superseded** | **not exercised** | the world holds no sequence of reports. Q53 |
| **evidence-kind typing of expectations** (the assurance assessment's absence 5.3) | **insufficient** | typing what an expectation needs does not decide what kind a given artefact is; the contract divergence is about the artefact. N23 |
| **legal basis** | **not exercised**; roles held | the controller and processor roles were a regime proposition asserted by the controller's own record, with the settling question to the DPO. N14 |

## 5. New gaps

1. **A regime proposition cannot rest on a canonical one** (N07). "Article 16(1) does not replace Articles 5 to 15 for Halden" restates "Halden is not an exempted payment institution" in DORA's terms, and both were borne on by the same testimony. Adding the authority register as support for the canonical fact made it demonstrated, left the DORA restatement claimed, and made the DORA answer's sentence false, with nothing to notice. The only link between two propositions is a shared evidence record. This is the evaluation gap seen from the target half: the thing that should connect a regime's reading to canonical facts is a derivation over propositions, and it has no home.
2. **An evaluation has no identity and no moment** (N18, N19). Fifty answer sentences from seven readings render as one list; nothing says which reading a sentence belongs to, and "as at 24 September 2026" exists only in the question's words. Dates of force, cadences and deadlines are comparisons with that moment.
3. **Anyone can settle anything** (N08). An acceptance from the subject's own compliance officer settled "DORA binds Halden" (P10) exactly as an acceptance from Meridian's board settled the scope of its own CSF Profile (P09), which is right in the second case and wrong in the first. An acceptance names its source; nothing says which sources have standing over which propositions. This is wider than Q54's settler kind and is a limit the reconnaissance model's header already records.
4. **Applicability cannot be derived, and "not applicable" cannot be said** (N09). Conditions held as propositions with their own standings; the applicability proposition stayed unsupported whatever they were, and one condition's evidence bearing on it lifted it to demonstrated with an exclusion unchecked (P01). The design record's section 8 wrote "not applicable on the facts recorded, with the reversing fact named"; the records could only write "not established".
5. **Third parties about the target ground like the target** (N15, and both blind derivations). A supervisory authority's register, an energy regulator's register and a provider's status log are neither the asker, nor knowledge, nor the subject; the inquiry has three parties, so they sit under TARGET with the subject's own self-description, and the answer rule consults neither the kind nor the role that tells them apart.
6. **The vocabulary's classes never meet the world's instances** (N16). The organisational vocabulary is class-level; the world's concepts are instances; the model has no relation from an instance to its class. The knowledge halves' target templates are about classes, and a bearing onto one is accepted and means nothing (P13). Both blind derivations reported the neighbouring symptom: a template renders as an inference, indistinguishable from a guess, and nothing links a target proposition to the expectation it answers.
7. **An exception cannot attach to the duty it modifies** (N25, C explicitly). DORA's microenterprise derogation, GDPR Article 33(4)'s phased information and DORA 28(1)(b)'s proportionality each modify another proposition, and relations join concepts, not propositions. Same shape as a condition.
8. **Expectation identity is the derivation's own** (N27). The blind knowledge halves compose over the shared world and validate unchanged, so the target half is independent of the pack. The readings, written against A's identifiers, do not move to B's or C's. B and C both anchored knowledge per provision point without being asked: the provision at its edition is the identity two independent derivations agreed on. The task's own anchor pattern was refused for an Official Journal citation with parentheses, and three derivations produced three spellings of one provision (N28).
9. **The kind of an executed agreement** (N23). CONTRACT means an integration contract; a signed agreement between two parties is neither a subject's self-description nor a system interface, and the vocabulary has no word for it. This is a reconnaissance-vocabulary question, not a normative one.

## 6. Does "Proposition with an Expectation payload" survive?

**Yes, amended.** All three derivations represented every expectation as a DOMAIN proposition borne on by knowledge evidence, standing derived as for any proposition, and the boundary held it apart from the target (P06). Nobody needed an expectation to be a concept. Every item both blind derivations said the record could not hold is a field such a payload would carry: modality, addressee or subject class, conditions, period of force, cadence or window, population, the open parameter, the relation to another instrument, the kind of evidence that would demonstrate it.

Three amendments, each forced:

- **Identity.** The payload's key is the source edition and the provision point (N27), canonically spelled (N28), not an identifier an agent chooses.
- **Target templates are part of the payload, not free propositions.** A template about a class is inert (N16, P13) and renders as a guess (B). The payload names the subject class and the shape of the target proposition; instance propositions are matched to it through an instance-to-class relation, and the evaluation ranges over them.
- **Conditions and exceptions are references to other propositions**, not prose in a note (N09, N25).

## 7. Does the independent organisational vocabulary survive?

**Yes, as the owner decided, with additions and one missing relation.** The blind derivations used eight of the nine concepts, copies merged identically, and DOMAIN propositions from different regimes and different derivations became comparable because they were about the same concepts. The target half needed no regime words except where the subject's own document used them (its function register, its register of information), and the proposition then says what the document says.

- **A function** was added by all three derivations, independently; **an adopted framework, programme, policy or plan** by both blind ones. Both are regime-free and belong in the vocabulary.
- Named as missing by both blind derivations: personal data and its categories, a data subject, a designation by an authority, the instrument itself. The first two may belong to a data-protection reading rather than to the shared vocabulary; that is a question, not a decision this record takes.
- A test is either an action (B) or an occurrence (C); the vocabulary's occurrence is described by outages and breaches, and no occurrence concept kind exists.
- **Product** was used only by the CRA reading; the DORA and GDPR provisions in scope never needed it.
- **Without an instance-to-class relation the vocabulary is naming** (N16). It is what connects a pack's subject class to the world's instances, and it is the first thing stage 2 would have to supply for the vocabulary to do its job.

## 8. Is stage 2 justified?

**Partly, and not in the form section 15 proposed.** The case for it: the forced gaps are consistent across the shared-world encoding, fourteen probes and two blind derivations that never saw the matrix, and the most consequential one, an evaluation that is derived rather than written, is the one that would change twelve probe verdicts. The case against beginning it as proposed: the witness is one designed family by the design record's author; the blind agents derived knowledge halves and never touched target material; and several parts of the proposed stage 2 were not forced (a kernel time type, a parameter-binding record) while several forced things were not in it (identity and moment of an evaluation, acceptance standing, an instance-to-class relation, a party for third-party records).

What the owner decides at the gate is therefore not only yes or no, but which of the following it lifts the profiles rule for, and the record of the decision should name this document.

## 9. Exactly what would change in stage 2

Against the stage 2 of `docs/normative-sources-as-semantic-models-2026-09-24.md`, section 15:

**Kept.**
- An expectation record, as a payload on a DOMAIN proposition: modality, subject class, conditions, period of force, cadence or window, population, open parameters, relations to other expectations, and the kinds of evidence that would demonstrate it.
- A derivation of applicability from condition propositions, with an explanation naming each condition's standing and the settling acceptance.
- An evaluation projector with R1 over the propositions it rests on, and coverage over a declared population, and next-due over settling events.
- A separate module that imports the kernel, the library, the reconnaissance model and presentation, and that nothing imports; every refusal fails a mutation; every derivation has a fixture.

**Changed.**
- **The period and civil duration do not go into the kernel.** They live in the new module, consumed by the evaluation, as EARNED_LIBRARY candidates with one designed family. No probe would change from a kernel time type alone (section 4); promotion waits for the second family.
- **The expectation's identity is the provision at its edition**, canonically spelled, and the conformance fixtures key on it (N27, N28).
- **Target templates move into the payload** and instance propositions are matched to them, which needs an **instance-to-class relation**. Where it lives is the decision: a relation in the new module (the smaller change), or a relation added to the reconnaissance vocabulary (which changes a pack every perspective reads).
- **The evaluation is a record with an identity, the reading it belongs to, a moment and an explanation** (N18, N19). It is also the only link from a regime's reading to canonical facts: a regime proposition that restates a canonical one is replaced by an evaluation that rests on it (N07).
- **Evidence-kind typing is kept as guidance, not as the fix for standing** (N23).

**Dropped.**
- A parameter-binding record (N11): an open parameter is marked in the payload, and its binding is a proposition.

**Added**, each forced by stage 1:
- **A settler on every condition and applicability proposition**, and a refusal of an acceptance from a source the settler does not name (N08): the subject settles an adopted framework's scope, and never a law's applicability to it.
- **Relations between provisions consumed by the applicability derivation**, with a home both endpoints can see when two packs are composed (N10).
- **Exceptions and derogations as conditions with the opposite sense**, referring to the proposition they modify (N25).

**Needs a decision outside stage 2**, because it changes frozen or shared machinery:
- a **party, or a grounding rule, for third-party records about the target** (N15): the inquiry's three parties are part of the frozen slice;
- a **word for an executed agreement between parties** in the reconnaissance evidence vocabulary (N23);
- the three **reproduced defects** (notes not rendered, disagreements section blind to contradictions, qualifier matched by word form), which are cheap and independent of stage 2.

**Still not built, and why.** Modality consumption beyond carrying it, supersession of provisional statements, and conferred designation as its own record: none was exercised, so none has a witness.

## 10. The design record, reviewed

The design record is kept as written; this section is the correction a later reader should read beside it.

- **Section 3's matrix.** The parameter row's missing concept is not needed. The "evidence must support a claim" row understated the gap: what is missing is the evaluation, not the typing. Missing rows: an evaluation's identity and moment; a regime proposition resting on a canonical one; who may settle; a party for third-party records; an instance-to-class relation; an exception attached to a duty.
- **Section 4.** Survives. Its fourth record, the evaluation, is also the only possible link from a regime's reading to canonical facts, and it needs an identity and a moment, which the section did not say.
- **Section 5.** The vocabulary needs a function and an adopted policy or programme, and it needs an instance-to-class relation to be more than naming.
- **Section 7.** A connector's declared evidence kind is not enough: the same artefact received three kinds from three derivations, and CONTRACT was misused by the record's own author.
- **Section 8.** Six errors, recorded in N22 and N23: an evidence kind that is not a standing (T5); a conjunction graded as one (T7); "one CONTRACT evidence record" where there are three; one proposition with two standings where there are two propositions (T13); facts used by the examples and missing from the table; and evaluations the model cannot produce, "not applicable on the facts recorded" and "due within eight days", written as if it could.
- **Section 10.** A civil time type alone changes nothing; the derivation that consumes it is the forced part.
- **Section 12.** A pack's expectation identity is the provision at its edition; its target templates are part of the payload.
- **Section 13.** The swap in N27 is a ready conformance test: two independently derived knowledge halves over one target half must both validate, and an application must bind to provision identities, not to one derivation's identifiers.
- **Section 15.** Stage 2 as revised in section 9 here.

## 11. What this does not show

The witness is one synthetic world written by the design record's author, and one designed family. The blind derivations measured the knowledge half only; target material was never derived blind, and the application of each reading was written by the author. Three regimes (NIS 2, the CRA, the AI Act) and two frameworks (CSF 2.0, SP 800-53) were read from catalog entries and a few provisions, not derived. Conferred standing, legal basis, supersession of provisional reports and modality were not exercised. The corpus's rule applies to every forced gap above: a designed witness that confirms a concept is weak evidence for it. The next witness family is a maintained project's real material, the owner's fifth decision.
