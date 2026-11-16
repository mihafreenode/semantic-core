# Terminology as scoped semantics: an assessment from the corpus

Date: 2026-09-20. Subject: how terminology actually behaves across the standards catalog, the pack drafts, the collision page and the model, which relationship shapes are witnessed and how often, which the repository can already represent, and where information is lost. An assessment of recorded evidence; nothing in `src/`, the packs, the catalog schema or the collision page was changed. Counts below were taken by pattern over the catalog as it stands and are lower bounds: a pattern finds a phrase, not a shape, and every count was checked against the bullets it matched.

## 1. The evidence base

| material | size | what it holds about terms |
| --- | --- | --- |
| catalog entries, `## Terminology` | 160 entries, 157 with the section, 1,097 term bullets | this source's sense of collision-prone words, with clause numbers; absences; attributions; edition notes |
| `catalog/collisions.md` | 31 terms, 259 sense bullets | one word, senses side by side per named source, no winner; four terms watched and not yet collided |
| pack drafts, section B | 20 packs, 678 rows | term, what it means in this pack, what it must not be confused with |
| `docs/pack-library-analysis-2026-09-12.md`, section 2 | four tables | same word different question; different words one distinction; same shape different consequence; shared machinery mistaken for shared semantics |
| `docs/assurance-corpus-wave-2026-09-18.md` | nine separate observations | relations between documents are typed and dated and `related_sources` is flat; three publishing notations for the type of a borrowing |
| the model | `src/reconnaissance`, `src/inquiry`, `src/library/link.ts`, `corpus/` | label is not identity; NAMING suggests only; TRANSLATE procedures and "the target calls X a Y" propositions; seven epistemic link relations; Q2 held open on whether two named things are one concept |

## 2. Relationship shapes actually witnessed

The hypothesis list was tested against the bullets. Thirteen shapes have witnesses; three from the list do not, and are removed in section 10. Counts are bullets unless stated; "declared" means the source itself states the relation, "observed" means the catalog noticed it.

| shape | witnesses | representative evidence | declared or observed |
| --- | --- | --- | --- |
| **A. defined here** | most of 1,097 | a quoted definition with its clause number | declared |
| **B1. used, not defined here** | 94 bullets say "not defined" | ISO 9001 uses conformity and nonconformity and defines neither; ISA 706 does not define significance; IEC 60364 parts use common modification without defining it | observed |
| **B2. defined by delegation to a named vocabulary** | 8 entries name ISO 9000, 7 the IEV, 2 Guide 73, 2 ISO/IEC 17000 | ISO 9001 clause 2 references ISO 9000 for its terms; ISO/IEC 27001:2013 "defines nothing" and delegates to 27000; ISO 14224 takes failure from IEV 192-03-01; four of nine definitions in ISO 13381-1 are sourced from ISO 13372 by clause | declared |
| **B3. absent** | 13 | ISO 19011 has no assurance and ends at the audit conclusion; EPCIS has no custody, evidence or ownership as terms; NIST SP 800-207 does not use authority as a noun | observed |
| **C. two senses in one source** | 13; 3 of them declared by the source | IEV 192-01-24 and 192-05-05, reliability as an ability and as a measure, "shall be distinguished by context of use"; ISO 55000, value as numerical value and as stakeholder value, warned in the definition of measurement; ISA 450, aggregate in two senses "the standard is careful to keep apart"; observed only: DORA critical, AI Act authority, ISO 45001 control, NIS2 supply chain | mixed |
| **D. neighbouring concepts kept apart by the source** | 17 | IEV failure (event) against fault (state); ISO 14224 adds the note making it explicit; degradation (process) against degraded state; IEC 61508 verification against validation across the series; IEC 62305-3 introduced a definition specifically to distinguish two kinds of protection system | declared |
| **E. attributed unchanged** | at least 10 bullets in 7 entries | ISO 14224 3.23 "taken from IEV 192-03-01" with a note added; ISO 19011 definitions carrying source notes to ISO 9000; ISO 55000 data "sourced from ISO 9000:2015" | declared |
| **F. attributed with a declared modification** | at least 7 | ISO 55000 3.2.4 `[SOURCE: ISO 9000:2015, 3.3.3, modified — "strategies" added to Note 1 ... Notes 2, 3 and 5 added]`; ISO 22095 verification, conformity and traceability "modified"; ISO/IEC/IEEE 15288 verification and validation from ISO 9000 3.8.12 modified, traceability from a technical report with one word added | declared, itemised in the ISO convention |
| **G. attributed with an undeclared divergence** | 1 | ISO 13381-1:2025 attributes a definition to ISO 13372 clause 8.3 and alters a word without marking it; the 13372 entry records it and the 55000 entry contrasts it with the convention used correctly an hour later | observed, against a declared attribution |
| **H. identical wording, lineage undeclared** | 2 | ISO 19011 3.22 competence and ISO/IEC 17021-1 3.7 carry the same words; the entry says so and infers nothing; ISA 240 identical between revised and extant text | observed |
| **I. broader or narrower across sources** | 10 | the Cyber Resilience Act's product wider than a physical article and its incident narrower than NIS2's; eIDAS evidence as admissibility, narrower than weight; ISO 9001 nonconforming output narrower than nonconformity; ISO 45001 requirement much wider than requirements engineering's | observed, from the sources' own definitions |
| **J. same word, different question across traditions** | 31 collision terms, 259 senses; 23 words across packs | authority answers at least six questions; correction names at least five operations; finding is an observation in reliability and a conclusion in safety, audit and adjudication; failure is an event, a state, or an unsatisfactory condition relative to a user | observed, each sense a declared fact about one source |
| **K. different words, one distinction shape, different second element** | 5 shapes across up to 14 word pairs each | the record against the judgement made on it: result/conclusion, indication/statement of conformity, inference/decision, timeline fact/causal finding, evidence/finding/opinion; each pack refuses a field storing the judgement as the record, and the judgement is a different kind of thing in each | observed by analysis; the analysis records why not merged |
| **L. one object, two endpoints or positions by tradition** | 3 | end of life by extinction of obligations (ISO 55000) against end at a physical condition (EN 13306, IEV, Nowlan and Heap): the same decommissioned asset is dead to the maintenance engineer and alive to the asset manager; reliability's finding is what safety calls evidence; five names for a boundary of responsibility inside one continuous electrical path | observed; the sources declare their own endpoint, never the contrast |
| **M. edition change** | 26 bullets, in six kinds | definition identical and notes changed (ISO 31000 risk, event, stakeholder, likelihood); term dropped from the current edition (risk owner, residual risk, risk criteria, level of risk, risk treatment); a word dropped (risk source loses intrinsic); definition changed (control); term renamed (voltage test for dielectric strength); a class withdrawn and evidenced only by the record of its removal (PMD-A, Class B); a clause gone while the term survives in the vocabulary standard (preventive action) | declared in forewords and change lists; comparable only where two editions are held, which is two lineages |

Three further observations from the wave bear on shape F: three publishing traditions have independently invented a notation for the type of a borrowing. ISO tags a definition `[SOURCE: ..., modified]`; NIST marks each element *identical to* or *aligns but adapted* at subcategory granularity; CENELEC's Annex ZA tables relations at document level. The catalog can hold none of them as data.

## 3. What falsifies the global dictionary

Five things in the corpus, each with more than one witness, make a global `term → definition` table wrong rather than merely incomplete.

1. **One word answers six questions** (authority), and the collision page's rule against a house definition exists because any single entry would be one more sense wearing the catalog's name.
2. **One source uses one word in two senses**, and the better sources say so themselves (IEV reliability, ISO 55000 value). A dictionary keyed by term and source still fails here; the key would have to include the clause or the context of use.
3. **Identical definition text does not mean identical meaning across editions.** ISO 31000's risk is word for word the same in 2009 and 2018 and its notes differ in what an effect can be; event is identical and its notes drop the safety vocabulary. The note carries meaning, and a dictionary that stores the definition line stores the wrong unit.
4. **Absence is information.** Ninety-four bullets record that a source uses a word without defining it, and thirteen that a source lacks a term, and the collision page holds a queue of terms with one side only. A dictionary has no row for "this tradition does not have this word, and here is what it uses instead".
5. **Equivalence across sources is only ever established by attribution.** Not one bullet demonstrates that two sources mean the same thing by comparison alone; every equivalence in the corpus is a declared `[SOURCE:]` or source note, and the one place identical wording appears without attribution (competence) the entry infers nothing. The intuitive "same definition, same concept" has no witness; the attributed lineage has seventeen.

## 4. Source-declared against Semantic-Core-derived

The catalog keeps this apart at the section level by the six markers, and the Terminology section is defined as facts about a named source with clause numbers. Inside a bullet the two are mixed in prose: "distinct from the degraded state" may be the IEV's own note or the catalog's reading, and "narrower than the NIS2 sense" is always the catalog's comparison of two declared definitions. The strength order the investigation asked for is present in the evidence and absent from the structure:

| strength | shape | example |
| --- | --- | --- |
| the source states the relation | C declared, D, E, F | "shall be distinguished by context of use"; `[SOURCE: ..., modified — ...]` |
| the source states an attribution and the catalog finds a divergence | G | ISO 13381-1 against ISO 13372 8.3 |
| the catalog compares two declared definitions | I, J, L, M | narrower than; the same word, another question; two endpoints |
| the catalog observes without a declared side | B1, B3, C observed, H | not defined here; absent; used in two senses; same words |
| the analysis interprets across packs | K | the record against the judgement |

The pack rows ("must not be confused with") are a fifth kind: declared, but by us, in an authored standpoint, and the library analysis warns that their convergences are one author's.

## 5. What the repository already represents

- **Per source, per term, with clause**: the Terminology bullet. It is the right unit and it already holds every shape above as prose.
- **Across sources, per term**: the collision page, with a validator rule that every cited entry must hold the term in its own Terminology, so a collision is never built on one side read.
- **Edition as identity**: the version model; `ISO 31000` is a lineage and `ISO 31000:2018` an entry, and the 2009 entry's local convention, "only the terms whose treatment differs from the current edition are recorded here", is a working edition-delta section without a name.
- **Absence**: recorded liberally, and the collision page's watched list is the queue for one-sided terms.
- **Label is not identity** in the model: a concept has an id and a name, NAMING evidence only suggests, and the reconnaissance skill's premature-abstraction example and core principle 7 say to keep two look-alikes apart and record the question. Q2 is that rule applied to the corpus's own two names for one epistemic status.
- **Translation as a proposition**: the inquiry's TRANSLATE purpose and the TARGET proposition "the corpus calls a rental extension a prolongation", grounded in the target, which says exactly "search for Y because this corpus uses it for X" without saying X and Y are synonyms.
- **The link relations** in the library are epistemic and causal (correlation is not causation), not terminological; they are not the place for any of this.

## 6. Where information is lost

- **L1. Declared against observed inside a bullet.** No marker says whether "distinct from" is the source's note or ours. The six markers stop at the section heading.
- **L2. Lineage is prose.** `[SOURCE: ISO 9000:2015, 3.3.3, modified — ...]` is quoted inside a bullet where the entry author chose to; nothing can ask which definitions descend from ISO 9000 3.8.12, or list every declared modification, or find the one undeclared divergence. The notation exists in the sources; the catalog does not carry it as data.
- **L3. Two senses in one source have no home but a bullet.** The collision page is built across sources; its rules would admit two bullets from one entry, and none does yet.
- **L4. The scope of a governing vocabulary is not stated.** "Delegates to ISO 9000" is recorded twenty times as a bullet and nowhere as a relation, so nothing can say "for this family, this vocabulary governs, and its coverage ends here". The wave's five interface names are the same absence on the physical side: a source can be said to apply to an activity and cannot be said to stop at a boundary.
- **L5. Edition deltas exist only where two editions are held.** Two lineages. Everywhere else an edition change is a bullet recalling a change list, and the version model records supersession without what changed in the terms.
- **L6. The consequence of a collapse is recorded unevenly.** The nonconformity collision says what turns on it (an audit finding against a maintenance event); most collision sections record the senses and leave the harm to the reader. The pack fables hold the harm as tempting-collapse arrows, unattached to the terms.
- **L7. Three absences share one phrase.** Used and undefined, defined by delegation, and lacking the term are different facts with different consequences for a reader, and the bullets say "not defined" for all three.

## 7. Is the collision machinery sufficient?

For what it was built for, yes, and its discipline is the right one: each sense a fact about a named source, both sides read before a term is admitted, no house definition, no ranking, no merge by spelling, and the explicit statement that the only error available is carrying one sense across a boundary. Nothing witnessed requires replacing it.

It does not cover, and was not meant to cover: within-source homonyms (C), lineage (E, F, G), broader and narrower as a relation rather than a sentence (I), the different-words-one-shape cases (K), the perspective-relative endpoints (L), and edition evolution (M). Of these, C could enter the page today under its own rules by allowing two bullets from one source; the rest are not collisions and should not be forced into a page whose value is that it records disagreement and nothing else.

## 8. Does terminology lineage depend on typed, dated source relations?

Partly, and the dependency should be stated rather than solved here. A definition-level attribution is a typed, dated relation at a finer grain than the document-level relations the wave found missing: `adopts-identically` and `adopts-modified` appear in both lists, the date is the edition, and the notation the sources use is already typed. Two consequences:

- the type vocabulary should be one, not two; when the document-relation model is designed, definition-level attribution is a granularity of it, not a separate machinery;
- until then, the cheapest honest record is the source's own notation, quoted verbatim in the Terminology bullet where the source uses it, which is declared by construction and loses nothing that a later structure could not parse. Seven entries already do this; the rest do it inconsistently or in paraphrase.

What lineage does not depend on: the general problem of endorsement, supersession, absorption and scope constitution between documents. A definition can be traced without any of that being modelled.

## 9. What would materially help each use

**Reverse engineering.** The failure the collision evidence predicts is the one yesterday's assessment listed: two concepts collapsed because legacy code uses one label, or one concept split because two labels exist. The model's answer exists in shape and is under-used: a TARGET proposition "this repository uses label L for concept C", borne on by the artefact that shows it, INFERRED until a test or a document bears on it; two concepts under one label are two such propositions on one label, and an alias is a proposition "L1 and L2 name one concept" that needs evidence like any other. What would help is a skill example, not machinery; the collision page's sharpest terms (finding, status, correction, acceptance, control) are the labels most likely to hide two concepts in a schema.

**Forward engineering.** The proposal check resolves a label to a concept by id or name. Label propositions would let it say "you proposed X; this model calls it Y, on the evidence of Z" instead of MISSING. A small extension of an existing perspective, after a witness shows a real proposal met a real alias.

**Retrieval.** Already the strongest case: TRANSLATE plus the term proposition does exactly what the investigation asks, and the collision page is the knowledge that tells an agent which words in a question are traps. What would help is nothing new: an agent that, for a question containing a collision term, records one DOMAIN proposition per sense it consulted and a question about which sense the asker meant. That is method, and it can be tried in the retrieval experiment now.

**Assurance.** The one place a check is derivable from existing data: a DOMAIN proposition about a term on the collision page, supported by knowledge evidence from more than one source, is two senses merged into one sentence, and the machinery would report it as corroboration. A report finding, "collision term; one proposition per sense", needs only the collision page's sections and the evidence anchors, and would be NEEDS_EVIDENCE rather than OBJECT because the machinery cannot see whether the two sources happen to agree. It waits for the audit witness to show it firing.

## 10. What has no witness and should not be built

- **Demonstrated equivalence across sources.** No case; equivalence arrives only by attribution. Remove "same term, same concept" and "equivalent definition" from the hypothesis list as cross-source shapes; keep them as what E asserts.
- **"Overlaps with" as its own shape.** Every case found is I, K or L. Merge it.
- **"Unresolved relationship" as a shape.** It is a status; the collision page's watched list is the record for it.
- **Synonym rings, sense identifiers on propositions, a concept identity across sources, an ontology.** The corpus shows meaning living in notes, in context of use and in the question being asked; none of these carriers survives a sense id.
- **Lineage inferred from wording similarity.** Shape H is the warning, and the one undeclared divergence (G) shows what a similarity inference would have missed.
- **A house definition or a ranking of senses.** The collision page's closing rules, which stand.

## 11. The smallest experiments

Two, in order, neither touching the model.

**Classify the raw material.** Hand-classify a bounded sample of the 1,097 bullets into the thirteen shapes: every bullet in the seven entries that carry explicit attributions, every bullet in the two lineages held in two editions, and every sense bullet of five collision terms chosen for sharpness (finding, correction, failure, nonconformity, acceptance). For each, record whether the relation is declared or observed (section 4) and whether it fits one shape, two, or none. The bullets that fit none are the finding; the ratio of declared to observed is the measurement; the shapes never met are the ones section 10 would remove. This costs a day and produces a table, not code.

**Make the trap live in a real inquiry.** In the retrieval and audit experiments already prepared, choose at least one question whose central word is on the collision page. Record the DOMAIN propositions per sense, the question about which sense the asker meant, and the TARGET proposition about which word the corpus uses. Observe whether the agent merges senses, whether the record can hold what it needed to say, and whether a reader of the answer could tell which sense governed it. Every place the record could not hold a distinction the bullets already record is an observation, in the experiments' form, before any field is proposed.

Only after both: decide whether L1 (a declared marker inside bullets), L2 (lineage as data, in the source's own notation), or L7 (three absences named apart) is worth a schema change, and which the document-relation model should absorb.

## 12. Verdict

The corpus already holds the evidence that terminology is scoped, layered and lineaged rather than global: thirteen witnessed relationship shapes, five of them declared by the sources themselves, and five independent ways in which a term-to-definition table would give a wrong answer. The repository's structures carry nearly all of it as prose in the right unit, the per-source clause-numbered bullet, and its collision page carries the cross-source half with a discipline that should not be weakened. What is lost is queryability, not knowledge: declared against observed inside a bullet, lineage as data, the scope of a governing vocabulary, edition deltas beyond two lineages. None of that justifies terminology machinery yet. The long-term question, whether agents can move between bodies of knowledge without silently changing what words mean, is answered today by method (one proposition per sense, translation as a grounded proposition, a question about which sense was meant) and can be answered better by a small amount of structure once one real inquiry has shown an agent tripping on a term the collision page already warned about.
