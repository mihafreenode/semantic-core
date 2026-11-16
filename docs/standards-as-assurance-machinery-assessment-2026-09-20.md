# Standards as executable assurance machinery: design assessment

Date: 2026-09-20. Subject: whether a sufficiently modelled standard can be a source from which partially executable assurance machinery is derived, so that agents stop reasoning from raw normative prose every time. Assessed against the catalog (148 entries), the twenty pack drafts, the reconnaissance and inquiry machinery and the corpus, as they stand. Nothing was implemented. The standing rule in the agent guide, that the assurance profiles are not begun until the methodology and precedent base are stable, is taken as binding; the experiment in section 8 is designed to fit under it, and section 9 says where the perspective would breach it.

## 1. What already exists, against the proposed pipeline

The perspective's pipeline is standard, concepts, expectations, applicability, subjects, relationships, evidence expectations, inquiry procedures, checks, unresolved human judgements, derived views. The catalog's design record (`docs/standards-catalog-design.md`, section 1) already names the missing artefact: an **assurance profile**, "a later artefact that uses selected catalog entries to challenge a concrete model, not built yet". Everything upstream of it exists in some form, and everything downstream of it exists for one case at a time.

| pipeline stage | where it exists | in what form |
| --- | --- | --- |
| standard | `catalog/sources/<id>.md`, one edition each; the register for what is cited and not yet researched; the version model | frontmatter validated; 69 entries full, 79 partial; 65 paywalled, so their normative text was not read |
| concepts | each entry's `## Terminology` (this source's senses of collision-prone words); `catalog/collisions.md`, 31 terms with senses side by side and no winner | prose, per source, clause-numbered |
| expectations | each entry's `## What it asks about`: obligation families, distinctions it insists on, actors and responsibilities, expected decisions, evidence and records, lifecycle and time, review and correction, external dependencies, assurance implications | prose bullets under fixed headings; 289 entries with a distinctions bullet, 145 with an evidence-and-records bullet |
| applicability | frontmatter `applicability` lines, `VERDICT | conditions | reason`, over a closed token vocabulary; the router; `obligation_basis` per source with the condition under which each holds | machine-readable and validated; the reason must name the source's own trigger |
| subjects and relationships | "actors and responsibilities" and "distinctions" bullets; the semantic reading | prose |
| evidence expectations | "evidence and records" bullets; the assurance questions, most of which are of the form "show the record that", "can the project produce", "where is the record that shows" | prose; 379 assurance questions across the catalog |
| inquiry procedures | the inquiry's `Procedure` with a purpose that fixes its referent, and `Yield` of target evidence; the audit entry point's rule that a procedure's text names the kind of evidence it would produce | executable, per inquiry record; not derived from any entry |
| checks | the reconnaissance factory's refusals, the inquiry's refusals and groundings, the draft check's findings with counts | executable, generic: they check the record, never a standard's content |
| unresolved human judgements | `## Specialist questions`, each naming the kind of specialist and why it is theirs; 238 across the catalog; the router surfaces one on every route | prose items, validated to exist |
| derived views | `INDEX.md`, `ROUTER.md`, `CONDITIONS.md`, `QUESTIONS.md`, the site; the inquiry document | generated and stale-checked |

Two things about this table matter more than its completeness. The machine-readable part of an entry is the frontmatter and the question items; the semantic cache is prose under fixed headings, so the structure of an entry is validated and its content is not. And the one place where expectations, procedures and evidence meet as records, the inquiry, holds only what an agent writes for one question; nothing flows from an entry into it except by an agent reading and typing.

## 2. What the packs actually encode

A pack draft (`docs/packs/`) is not knowledge about a standard; it is one profession's way of reasoning, authored here, with sections whose shapes are worth naming because they are exactly the raw material the perspective asks for:

- **A. Standpoint**: the assumptions, stated as the pack's and not as truths.
- **B. Vocabulary under pressure**: term, what it means here, and *what it must not be confused with*. The third column is a list of distinctions a model must keep, one per row.
- **C. Fables**, each with a **tempting collapse** line: `outside current tolerance → nonconforming`, `implemented → closed`, `concession granted → item conforms`, `auditee acknowledged the evidence → auditee accepted the finding`. These are failure classes, written as arrows from a weaker fact to a stronger claim.
- **E. Mutation ideas**: the same arrows as candidate refusals, "conceptual only; none is implemented".
- **F. Negative space**: what the pack refuses to answer and will not fill from general knowledge.
- **G, H, I**: pressure on the core, extraction risks, provenance.

The library analysis (`docs/pack-library-analysis-2026-09-12.md`, section 1.2) puts the necessary caveat on all of it: twenty drafts, one authorship lineage, one day; recurring devices are authorship, not discovery; every fable is designed; none is executable or evidence-bearing. Under the feedback lens assessed yesterday, a tempting-collapse line is a *hypothesised* failure class. It becomes a check when a real run exhibits it, and not before.

The packs and the catalog are kept apart on purpose, and the separation is enforced (`tests/catalog.test.ts`): a pack cites sources and the entries record which packs cite them and for what, and the same source can be used by two packs in opposite ways, as one entry records with the words "recorded, not adopted". That is the anti-flattening the perspective asks for, already in place at the level of whole sources.

## 3. Is there an implicit assurance intermediate representation?

Yes, in three places with three different degrees of rigour, and the gap between them is the answer to the perspective's question.

1. **Source-faithful and structure-validated**: the catalog entry. It knows what a source is, when it applies, what it asks about, what it should make us ask, and who must answer the rest. It does not know any of that as records: no expectation has an identifier, no evidence bullet has a kind, no assurance question says which expectation it tests or which evidence would answer it.
2. **Semantic and unvalidated**: the pack. It knows which distinctions must survive and which collapses are tempting. It knows them as prose about fables.
3. **Executable and per-case**: the inquiry record over the reconnaissance model. It knows DOMAIN propositions borne on by knowledge evidence, TARGET propositions borne on by the target's material, applicability as a TARGET proposition that is CLAIMED until accepted, procedures with purposes and yields, questions with settlers, standings, groundings, and the boundary between the two worlds. It knows none of it until an agent writes it.

The representation the perspective calls an intermediate representation is the second half of the inquiry record, the knowledge half, filled once per standard instead of once per question: DOMAIN propositions for the expectations, knowledge evidence anchored at the entry's clauses, questions for the applicability conditions, procedures drawn from the assurance questions with a purpose and the evidence kind that would answer each. That is what the design record calls a profile. No new type is needed to hold it; `InquiryInput` holds it today, with the target half empty. Do not introduce an `AssuranceIR`; the profile is the existing name and the inquiry record is the existing shape.

## 4. What the current machinery already derives

For an audit inquiry over a target, today, without a profile:

| the perspective wants | what derives it now |
| --- | --- |
| NEEDS_EVIDENCE before any conformity conclusion | a TARGET proposition with standing UNSUPPORTED, grounding INFERENCE; an open `Question` with its settler; a claim on it refused unless hedged |
| unresolved applicability | the "this expectation applies here" TARGET proposition CLAIMED on the reviewed party's word, settled only by an `Acceptance` from someone with standing; the router's `MAY APPLY` and `REQUIRES SPECIALIST DETERMINATION` verdicts upstream |
| missing evidence, distinguished from evidence not obtained | not distinguished: both are UNSUPPORTED. The library's kinds of absence (MISSING, UNAVAILABLE, PURGED, NOT_YET) make the distinction and nothing in the inquiry uses them |
| inconsistent evidence | CONTRADICTED; an open `Conflict`; grounding UNRESOLVED |
| documented versus performed | ASSERTED (the procedure says) against DEMONSTRATED (the register shows): the standing already refuses to merge "written down" with "done" |
| stale evidence | `staleness` over a repository revision; the catalog's own two dates for the source's currency; nothing for an evidence period against a review period |
| unexamined subjects, incomplete coverage | only qualitatively: a SEARCH record's enumeration (which set, delimited how), a built artefact's `reached` (callers found, enumerated how). No counts, no population |
| what a procedure licenses | the purpose fixes the referent; the evidence kind fixes the licence (asserts, demonstrates, implements, claims, suggests, searched); the audit entry point says a procedure's text names the evidence kind it would produce. Nothing records what stronger conclusion a procedure cannot support |
| human judgement boundary | the specialist questions; the settler on a question; the rule that the word nonconformity does not appear in an inquiry's answer |
| model once, derive views | the presentation boundary: one record, several perspectives, formats chosen at the command line; regenerate, never patch |

The last row is the perspective's "model once, derive multiple views" already built and enforced by the architecture test.

## 5. What is lost between a normative source and an executable check

Named as concrete absences, in the order a profile would meet them:

1. **Expectations are not addressable.** An entry's "obligation families" bullet lists them in a sentence; no expectation has an id, so nothing can bear on one, and an assurance question cannot say which expectation it tests. The clause number is in the prose.
2. **Modality is per source, not per expectation.** `obligation_basis` says the source is voluntary or contractual under a condition; nothing says that clause A is a shall and clause B a should, and the `shall` rule keeps the word out of our reading on purpose.
3. **Evidence expectations are untyped.** "Evidence and records" says which records a source expects; it does not say which are performance evidence (an OBSERVATION would DEMONSTRATE) and which are documentation (a policy would only ASSERT). The standing can hold that distinction; the entry does not supply it. This is the perspective's "what must be verified rather than merely documented", and it is the single most valuable typing to add, because the machinery already acts on it.
4. **Subjects and populations are absent.** "Every nonconforming output", "each audit", "all returned items": the quantifier is in the prose of the source and nowhere in a record. Without it there is no population to count against, so coverage cannot be more than an enumeration in words.
5. **Periods are absent.** "Lifecycle and time" is prose; an evidence record has a `revision` and a `capturedAt`, not a period it covers; a review has no period field to compare against.
6. **Questions are not linked.** An assurance question names no expectation, no evidence kind, no procedure purpose, no specialist question to fall back to. The four things a profile would join are four lists.
7. **Cross-source mechanism mapping is absent.** Collisions record that two sources mean different things by one word; `related_sources` records neighbours; nothing records that clause X of one source and clause Y of another expect the same organisational mechanism and can share its evidence.
8. **The tempting collapses are not attached to anything.** A pack's arrows name failure classes; nothing links an arrow to the propositions or standings that would let a check see it happening.

Two constraints shape any repair. Copyright: 65 entries are paywalled and the fetch policy allows paraphrase and quotations under twenty-five words, so a derived expectation is always *our reading* and must carry the SEMANTIC READING marker's humility, never the grammar of a requirement. Authorship: a profile is an interpretation, and its author's standing is what the audit pack's own standpoint says it is, a preparer's, not an authority's.

## 6. Which capabilities need a real witness first

All of the following are hypotheses until one review preparation over one standard has been done and its observations written:

- per-expectation records in or beside an entry (5.1, 5.2);
- evidence-kind typing of expectations (5.3);
- a population or subject field, and counts of known, examined, matching and unresolved (5.4); the checker's rule that it must demand qualification rather than object when it cannot tell exhaustive from partial is the trial's rule again, and it applies before any count exists;
- a period on evidence and on a review (5.5);
- links from assurance questions to expectations, evidence kinds and specialist questions (5.6);
- the shared-mechanism mapping across sources (5.7);
- any check derived from a tempting collapse (5.8);
- the distinction between evidence missing and evidence not obtained, using the library's absence kinds inside an inquiry.

The one that could be justified without a review is the last, because the library already carries the distinction with two corpora behind it; even so, the audit witness will show whether an inquiry needs it, and it costs nothing to wait.

## 7. Can cross-standard reuse be demonstrated today?

The anti-flattening half, yes: 31 collision terms with senses side by side, entries citing each other as `related_sources`, one source recorded by two packs in opposite ways, and the pack library analysis's disagreement matrix. The reuse half, no, but the shapes for it exist and need no new vocabulary: an expectation is a concept of kind RULE with a DOMAIN proposition stating what its source expects, supported by that source's knowledge evidence; the organisational mechanism is a concept; each expectation GOVERNS the mechanism by a relationship proposition; the target's evidence bears on TARGET propositions about the mechanism once, and the two expectations keep their own sources, applicability questions and meanings. Bearings are many-to-many, so shared evidence needs nothing added. Whether two real expectations from two real sources ever govern one mechanism cleanly, or whether the pack analysis's collision map is right that they mostly do not, is what a two-source witness would show. Until then the honest statement is that the catalog demonstrates difference well and sameness not at all, which is the safer failure.

## 8. The smallest real experiment

Take one already-modelled standard and derive the knowledge half of an audit inquiry from its entry, by hand, twice, and apply it once. In the experiments workspace beside the repository, not in the repository, and under the frozen inquiry model.

**Choose the source by criteria, not by name.** Research depth full, normative text public (so the profile can be checked against the source by a reader, and no paraphrase stands unverifiable), at least five assurance questions, cited by at least one pack (so a standpoint exists to disagree with). Sixteen entries meet all four today, across guidance, professional standards, technical standards, one law and one certifiable management-system standard; the last is the most instructive because it is the kind an organisation is audited against.

**Step 1, derive.** From the entry alone, write an inquiry record with the target half empty: parties, a DOMAIN proposition per expectation with knowledge evidence anchored at the entry's clause and an excerpt within the quotation limit, a question per applicability line with the specialist who could settle it, and a procedure per assurance question with a purpose, the referent, and in its text the evidence kind that would answer it. Validate it with the existing tool; every refusal is an observation. Record, for every expectation, which of the eight absences in section 5 forced a choice the entry did not make.

**Step 2, derive again.** A second agent, from the same entry, blind to the first record. Compare the two records: expectations that only one found, evidence kinds they typed differently, questions they attached to different expectations. The size of the difference is the measurement of how much the entry underdetermines a profile, and it is the number the perspective's compilation hypothesis stands or falls on.

**Step 3, apply.** Fill the target half against synthetic supplied material of the kind the audit witness already uses, then, if the experimenter has any, against one set of real non-confidential material. Count what the machinery derived without help (NEEDS_EVIDENCE, unresolved applicability, documented-not-performed, contradictions) and what the agent had to reason out from prose because the record could not hold it (populations, periods, what a procedure could not support).

**Step 4, record before repairing.** Observations in the workspace's form, one per absence met, with the record id and the entry section, classified by the table in section 5. Only then decide which absences become a machine-readable section of an entry, which a profile file beside it, and which stay prose.

No machinery is written for this. The inquiry tool, the catalog router and a text editor are enough, and the freeze holds.

## 9. What in the perspective is too ambitious or unsupported

- **"Compile into executable checks."** A check about a target needs facts about the target, and a standard supplies none. What a standard can yield is the knowledge half of an inquiry: expectations, applicability questions, procedures and the evidence kinds that would answer them. The checks that then run are the generic ones the machinery already has. There is no check in any of the 148 entries that could be executed against an organisation, and the design record's success criterion never promised one.
- **Consistency and completeness constraints derived from standards.** Without addressable expectations, populations and periods (section 5), there is nothing for a constraint to range over. These are downstream of the witness, not upstream of it.
- **Coverage arithmetic.** Counts of known, examined and matching subjects presuppose a population model the repository does not have; the audit pack's own negative space lists sampling plans and acceptance limits as things no fable witnesses. The qualitative enumeration that exists is the honest ceiling today.
- **Cross-standard reuse as a demonstrated capability.** Section 7: difference is demonstrated, sameness is not, and the packs' apparent convergences are one author's.
- **Standards as a source of oracle checks.** What standards supply is distinctions: three objects not one, correction not corrective action, concession not conformity. A distinction becomes a check only when a record shape exists to hold both sides and a real run shows an agent collapsing them. The packs' tempting-collapse lines are the candidate list; not one has a witness.
- **Progressive improvement from real use.** True in shape, and the repository's own loop already does it for its machinery, but the catalog has had no consumer yet other than the router's twelve worked queries. The improvement loop needs the first review to have happened.
- **The profiles rule.** The perspective, taken whole, is a request to begin the assurance profiles. The agent guide says not yet, for the reason that the methodology and precedent base are unstable, and the pack analysis gives the evidence: zero executable packs, single authorship. The experiment in section 8 stays under the rule because it produces observations in a workspace and no profile in the tree; the moment its records are proposed as a `profiles/` directory, the rule is being lifted and should be lifted explicitly.

## 10. Verdict

The long-term question, whether standards can become structured, reviewable, executable knowledge that agents use without reconstructing meaning from prose, has a partial answer already: the catalog has made the *finding* of a standard and the *asking* about it reviewable and cheap, and the inquiry has made the *use* of one executable per case. The unbuilt middle is a profile, which is the inquiry record's knowledge half filled once per standard, and the information it would need that the entries do not hold is eight named absences, of which evidence-kind typing of expectations is the one the machinery would act on immediately. Nothing should be added until one standard has been derived twice and applied once, with the differences and the refusals written down; that experiment needs no code, fits under the freeze and under the profiles rule, and is the first real consumer the catalog has had.
