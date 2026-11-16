# Learning a small semantic vocabulary: literature assessment

Date and retrieval date: 2026-09-25. AI-generated research and authored assessment in response to the owner's ten questions. Recommendations are proposals, not adopted method or promoted concepts. No semantic implementation or skill was changed. This is a targeted literature study, not a systematic review or a claim of bibliographic completeness.

The comparison uses `README.md`, `PHILOSOPHY.md`, the semantic-modeling skill's `core.md` and `examples/classifying-concepts.md`, and focused passages from the reference-ancestry and cross-pack adversarial reviews. External claims below are paraphrases; recommendations and worked examples are this assessment's interpretations. Sources and reading limits are recorded at the end.

The most useful finding is that **recurrence, irreducibility, and foundational placement are different questions**. The literature gives strong techniques for the first two, but no universal algorithm for the third. Semantic Core already separates much of this in principle. Its promotion procedure should require the evidence for each question separately.

## 1. Has cross-domain recurrence been used to justify foundational primitives?

**There are explicit precedents for extracting reusable semantics from recurring modelling needs. I did not find an established method that equates independent cross-domain recurrence with irreducibility or automatically promotes the result to a foundational primitive.** This is a finding about the literature examined, not a novelty claim.

Three especially relevant precedents:

- Clark, Thompson and Porter, *Knowledge Patterns* (KR 2000; expanded 2004), represent recurring knowledge as reusable theory schemata with explicit mappings into domains. The reusable unit is a small theory, not necessarily a primitive entity category. [Author-deposited chapter](https://arxiv.org/abs/2005.04306).
- Asprino, Carriero and Presutti (2021) extract conceptual components from 43 cultural-heritage and 16 conference ontologies. Their target is the kinds of facts an ontology can express, rather than its inventory of entity names. They explicitly distinguish observed modelling solutions from approved design patterns; observation alone does not establish correctness. [Paper, introduction and methodology](https://cris.unibo.it/bitstream/11585/844292/7/K_CAP2021___Extraction_of_common_conceptual_components.pdf).
- IOF Core provides a shared manufacturing layer under an already selected BFO foundation. More directly, Hodkiewicz and colleagues' Iof-maint (2024) develops a reference ontology by extracting common concepts from application ontologies. This is a close precedent for promotion into Semantic Core's library or packs, with no demonstrated test of independence equivalent to its world-builder rule. [IOF Core](https://iaoa.org/wp-content/uploads/2022/09/paper-6877.pdf), [Iof-maint](https://arxiv.org/abs/2404.05224).

Carriero's *Empirical Ontology Design Patterns* (2024) continues the extraction programme; only the publisher's description was inspected, so it supports the research direction, not claims about detailed algorithms. [Publisher](https://us.sagepub.com/en-us/nam/empirical-ontology-design-patterns/book297772).

**Technique to borrow:** collect repeated *relational structures and competency requirements*, with explicit domain mappings. Keep their provenance. A recurrent structure may deserve a reusable definition while its constituent primitives remain unchanged.

## 2. Class, relation, property, role, or derived concept?

These are not mutually exclusive choices. A role can be represented as a class; a class can be defined compositionally; a relation can be derived. Representation form, ontological character, definability and architectural placement are separate axes.

UFO supplies a disciplined analysis of identity, persistence and dependence. Its 2022 overview assembles micro-theories from formal ontology, cognitive science, linguistics and logic. Its 2021 revision explicitly responds to empirical evidence by extending the applicability of its type distinctions beyond substantial types. This is evidence of revisable foundations, not merely a fixed taxonomy imposed on examples. [UFO overview](https://journals.sagepub.com/doi/abs/10.3233/AO-210256), [2021 revision](https://iris.unitn.it/handle/11572/471574).

The practical decision questions I would borrow are:

| Proposed representation | Question that should decide it | Failure to try |
| --- | --- | --- |
| Class/type | Which instances does it classify, and what makes membership true? | A valid instance excluded, or an invalid one admitted |
| Relation | Which participants and argument positions are indispensable? | Swap arguments or vary one participant |
| Value-bearing property | Is a value enough, or does its attribution need identity, history and provenance? | Two conflicting measurements of one bearer |
| Role | Can the bearer cease playing it while remaining the same entity; what context enables it? | Role ends while bearer persists |
| Reified relationship | Must two relationships with the same participants be separately identified or qualified? | Two appointments between the same parties |
| Derived definition | Can existing facts and rules determine it without independent assertion? | Change an input while leaving the alleged derived result unchanged |

This table is a proposed engineering checklist, not a transcription of UFO. In particular, reifying a relationship for provenance need not imply adoption of UFO's theory of relators. The recent gUFO account explicitly offers different representation levels for qualities and relationships and documents what its OWL implementation leaves out. [gUFO, sections 4–7, 2026 preprint](https://arxiv.org/html/2603.20948v1).

**Technique to borrow:** require a candidate to answer these questions before choosing a TypeScript type or enum. Never infer an ontological category from its storage shape.

## 3. Formal tests for redundancy and composition

The closest formal match is **definability relative to a vocabulary**. Given theory T, existing vocabulary Σ, and proposed predicate C, seek an expression φ using only Σ such that:

```text
T entails: for every x, C(x) iff φ(x).
```

If found, C can be a defined name rather than a new semantic primitive. This is stronger than matching all currently stored examples. Beth-definability research distinguishes explicit definitions from implicit determination by the other symbols; the relationship and available algorithms depend on the logic. [ten Cate, Seylan and Franconi, 2011 conference paper; expanded journal treatment 2013](https://www.inf.unibz.it/~franconi/papers/SeylanFranconi%20IJCAI-11.pdf).

Several different tests are useful and should not be conflated:

| Test | What it establishes | What it does not establish |
| --- | --- | --- |
| Entailment of axiom a by T without a | That axiom adds no logical consequences | That every symbol in it is eliminable |
| Explicit definition of C over Σ | C is expressible in the chosen existing language | That its name is useless to people |
| Two models of T agreeing on Σ but disagreeing on C | C is not implicitly determined by Σ | That C is useful, true, or foundational |
| Conservative extension | Adding a module introduces no new consequences in the specified old language | That new symbols are merely abbreviations |
| Query inseparability | Two theories give the same answers under the specified query/data regime | Equivalence for every possible observation |
| Bounded model finding | A counterexample exists within the searched scope, or none was found there | An unbounded proof from bounded silence |

Conservative-extension and inseparability research provides the vocabulary and formal distinctions for safe module replacement. It also exposes substantial complexity and decidability limits. [Botoeva and colleagues, survey](https://arxiv.org/abs/1804.07805).

**Proposed Semantic Core test:** build the strongest honest composition using existing records; run it against the same competency cases as the proposed extension. Compare not just displayed answers but identity, time, provenance, standing, contradiction and missingness. If the only improvement is a convenient name, keep a helper or library definition. If the improvement is that an existing constraint is finally enforced, classify it as an enforcement gap before claiming an expressive gap.

Do not use arbitrary prose or an uninterpreted JSON field as proof that everything is expressible. The old vocabulary must preserve the distinctions that the consumer actually reads. Conversely, failure to invent a composition is not a proof that none exists.

## 4. What OntoClean falsifies and what can execute

OntoClean checks taxonomy against declared metaproperties. Its subsumption constraints propagate anti-rigidity, identity criteria, unity criteria and anti-unity downward. It exposes incompatible choices; it does not decide the domain's correct metaproperties for the modeller. Rigidity concerns possible existence-preserving alternatives, not just changes observed in a database. [Guarino and Welty, overview, sections 8.1–8.3](https://www.loa.istc.cnr.it/old/Papers/GuarinoWeltyOntoCleanv3.pdf).

For example, declaring Person rigid and Student anti-rigid makes `Person subClassOf Student` untenable: a person must be able to stop being a student without stopping being a person. That diagnosis depends on those stated commitments.

The implementable lesson is **declared assumptions plus checked consequences**. gUFO's 2026 preprint gives actual SHACL constraints for forbidden specializations and missing identity providers, while explaining their closed-world and OWL limitations. This is direct precedent for turning modelling advice into refusals. [gUFO, section 7](https://arxiv.org/html/2603.20948v1).

For Semantic Core, first try a small external check over one witnessed classification hierarchy. Record unknown annotations as unknown. A checker can detect incompatible declarations; it cannot infer the correct identity criterion from a class name. No new kernel taxonomy is justified by the availability of the checker.

## 5. Can FCA analyse a source × distinction matrix?

**Yes, but the matrix determines what the result means.** Formal Concept Analysis groups objects by shared attributes and derives implications over the resulting formal context. Attribute exploration turns candidate implications into questions: an expert confirms one or provides a counterexample. Ganter's 1999 treatment includes background knowledge; later work accommodates partial object descriptions. [Ganter](https://www.sciencedirect.com/science/article/pii/S0304397598002710), [Borchmann and Ganter, 2015](https://arxiv.org/abs/1511.06191).

Cimiano, Hotho and Staab (2005) demonstrate learning concept hierarchies from text using FCA over syntactic contexts. This is useful precedent for candidate discovery, but distributions in text do not by themselves settle the intended semantics. [Original research](https://arxiv.org/abs/1109.2140).

For this repository, I propose two separate contexts:

- **Document context:** rows are source editions; columns mean that a source explicitly distinguishes a specified pair or relationship. Its implications describe the selected literature.
- **Witness context:** rows are independently situated cases; columns record operationally tested distinctions. Its implications describe those cases under the declared tests.

An implication in the first context is not automatically an invariant of the second. Nor does a formal concept, which is a closed attribute/object pair, automatically deserve a semantic-core concept.

Start with three incidence states: established present, established absent, unknown. Keep contradictory source readings in their evidence records rather than coercing them into a binary cell. Use partial-context methods, or report explicitly how a chosen binary projection handles unknowns. Never read an unmentioned distinction as a demonstrated absence.

Keep source ancestry outside the implication calculation as evidence about support: duplicating a row does not change logical implications, but can inflate apparent frequency. Repeat the analysis leaving out one lineage at a time. If two columns coincide, actively seek a case separating them before merging their meanings. FCA reductions preserve a formal context's structure, not automatically its real-world semantics.

**Technique to borrow:** an implication agenda asking what would refute each candidate dependency. Do not import the whole lattice as a vocabulary.

## 6. How foundational ontologies justify their primitives

| Tradition | Main justification inspected | Comparison with Semantic Core |
| --- | --- | --- |
| DOLCE | Explicit philosophical choices informed by language, cognition and social practice; formal axioms clarify consequences | Excellent precedent for declaring standpoint; not induction from independent software corpora |
| UFO | Integrated micro-theories plus formal analysis, applications and empirical revision | Strong analysis toolkit; its categories remain proposals for our cases |
| BFO/ontological realism | Categories intended to represent the reality described by science, revised with scientific knowledge | Empirical orientation, but different objects of evidence and commitments |
| SUMO | Construction by merging and reconciling existing general-purpose theories | Reuse and synthesis, not proof that recurring terms are irreducible |
| Semantic Core | Observable necessity in scenarios, independent families, reversibility, placement by scope and stance | Engineering warrant for a reusable vocabulary; not a demonstrated universal ontology |

Sources: [DOLCE's original assumptions, section 3.1](https://www.loa.istc.cnr.it/old/Papers/D18.pdf), [UFO](https://journals.sagepub.com/doi/abs/10.3233/AO-210256), [Smith and Ceusters, 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC3104413/), [Niles and Pease, 2001](https://nlp.ontologyportal.org/FOIS.pdf). Access limits for the latter two are below.

The comparison does not justify saying foundational ontologies are unempirical. Guizzardi and colleagues explicitly report theory revision from empirical evidence. Keet's 2011 experiment tests the engineering utility of starting with foundational ontologies; that tests utility, not the truth or minimality of each primitive. Participants chose whether to use a foundation, so the reported benefits do not by themselves isolate a randomized causal effect. [Author's report of the experiment](https://keet.wordpress.com/2011/03/15/outcome-of-the-empirical-assessment-on-the-use-of-foundational-ontologies-in-ontology-development/).

**Change in wording:** say a concept is warranted for the declared family of modelling tasks. Independence strengthens that warrant. Neither two corpora nor successful adoption proves necessity in every domain.

## 7. Competency questions as executable counterexamples

There is strong precedent. Grüninger and Fox's 1995 method connects motivating scenarios, competency questions, formal terminology and axioms. Ren and colleagues (2014) test requirements presupposed by competency questions. Keet and Ławrynowicz (2016) specify 36 generic ontology tests. The published CQ-to-SPARQL-OWL dataset makes question/formalization pairs inspectable. [1995 method](https://www.eil.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf), [2014 authoring](https://knowledge-representation.org/j.z.pan/pub/RPMP%2A2014.pdf), [2016 tests](https://pubs.cs.uct.ac.za/id/eprint/1086/), [dataset](https://pmc.ncbi.nlm.nih.gov/articles/PMC6971340/).

OntoUML-to-Alloy work supplies a complementary route: generate possible instances and examine whether a model admits unintended situations or rules out intended ones. [Benevides and colleagues, 2009](https://nemo.inf.ufes.br/wp-content/papercite-data/pdf/assessing_modal_aspects_of_ontouml_conceptual_models_in_alloy_2009.pdf).

A query alone is not yet a counterexample. Add the required or forbidden result, the admissible fixture, the relevant closure assumptions and the precise semantic claim under test.

Proposed fixture contract:

```text
Question: Does evidence about record R establish the event described by R?
Case: R exists; its content asserts event E; no independent evidence of E.
Must establish: the relevant fact about R, at the licensed standing.
Must not establish: E solely because it is the content of R.
Unknown: whether E happened.
Mutation: allow evidence about a record to support every event it names.
Expected failure: the mutation changes the forbidden conclusion.
```

This is a designed regression probe motivated by the repository's Part C review. It is not an independent positive witness, and it was not executed in this literature task. Under open-world reasoning, failure to entail E differs from entailing not-E; tests must preserve that distinction.

## 8. Warnings about overfitting, bloat and premature commitment

Gruber's 1995 minimal-commitment principle is especially relevant: restrict the theory only as much as the intended knowledge sharing requires. This concerns the models admitted by the axioms, not just the count of names. A tiny vocabulary can impose a very strong worldview; adding a defined name can impose no new commitment. His separate warning about encoding bias also applies to promoting concepts because TypeScript makes them convenient. [Gruber, design criteria and tradeoffs](https://tomgruber.org/writing/onto-design.pdf).

OBO's scope and non-overlap disciplines address duplication across ontologies. Practical reuse research finds faults that automated quality checks alone miss. These are concrete precedents for keeping abstractions scoped and challenging them in different applications. [OBO Foundry](https://obofoundry.org/about-OBO-Foundry.html), [Sowiński and colleagues, 2022](https://arxiv.org/abs/2205.02892).

I would not attribute a single established meaning to “ontology overfitting” across this literature. For Semantic Core, define the failure operationally: a rule performs well on the family that generated it and fails on independently selected cases. Likewise define bloat as unsupported distinctions, unnecessary commitments or avoidable maintenance, rather than raw class count.

An inference for this project: deliberately constructed passing cases can make a proposal look necessary because both the question and the answer were designed around it. Register the competency question before implementation, preserve the old-vocabulary baseline, and evaluate on a held-out family. Two agents using the same documents provide a reproducibility check; they do not manufacture two independent domain witnesses.

## 9. What academics would call this process

The safest description is **empirical, iterative ontology engineering with competency-driven validation and counterexample-guided refinement**. That is a descriptive synthesis, not the name of one established method.

More precise labels depend on the activity:

- Extracting recurring structures: empirical ontology pattern discovery.
- Proposing axioms from data/text: ontology learning or ontology induction.
- Challenging identity, dependence and classification: ontological analysis.
- Checking consequences and generating countermodels: formal conceptual-model validation.
- Comparing repeated cases to revise abstractions: a qualitative comparative element, resembling constant comparison.

Calling the whole process “grounded theory” would overstate methodological equivalence. Calling it “counterexample-guided abstraction refinement” in the technical CEGAR sense would require a specified abstraction relation and refinement algorithm. Calling it discovery of universal primitives would overstate what the witnesses establish.

## 10. What should change in the method?

These are proposed changes to the decision procedure, not a recommendation to adopt a foundation wholesale.

### A. Add a mandatory composition attempt before promotion

Place it between finding witnesses and assigning architectural scope in `examples/classifying-concepts.md`:

> Express the forcing case using existing vocabulary. Name what the best composition preserves and loses. Distinguish a missing fact, a missing rule, a missing consumer, a missing enforcement check, and a genuinely missing expressive distinction. A defined convenience is not a new primitive.

The current adversarial review already demonstrates why: the proposed departure concept was expressible by an existing construction. Make that challenge routine before implementation, rather than leaving it to the reviewer.

### B. Separate four decisions in each candidate record

1. Is the distinction operationally needed?
2. Is it expressible with current semantics in the relevant language?
3. Does its meaning survive independent contexts?
4. Does it belong in core, library, pack, domain or machinery?

A successful answer to one never stands in for the others. A primitive is always relative to a theory, signature and expressive language. “Not yet reduced” is an honest outcome.

### C. Require a distinguishing case and its oracle

Record a positive case, a forbidden inference, an incomplete-evidence case and a boundary case where relevant. State which result the proposed concept changes and why a composition cannot change it correctly. Keep the stakeholder or evidence that licenses the expected result distinct from the agent that implemented the test. Mutation testing checks test sensitivity; it cannot validate an incorrectly chosen oracle.

### D. Strengthen the existing independence accounting

Extend the interpretation of family beyond world-builder: shared template, upstream vocabulary, issuer, ontology import, benchmark construction and design team can all explain recurrence. This need not start as a new schema. Add an ancestry paragraph to the candidate record and try a leave-one-family-out challenge. Choose an awkward family because it might break the hypothesis, not because it is easy to map.

### E. Make commitments inspectable before making them universal

For the relevant candidate, state identity/persistence, time and modality, dependence, scope, and completeness assumptions. Use OntoClean-style implication checks only where those commitments have been adopted. Unknown must remain unknown. A missing identity annotation should not become a guessed identity rule.

### F. Trial FCA as a question generator

Use a small existing distinction matrix. Preserve unknown cells and ancestry. Produce candidate implications, supporting rows, violating rows and the next separating question. Compare this against the questions the present manual review found. Its success criterion is a useful new challenge or a smaller justified implication basis, not an attractive lattice.

### G. Keep logical minimality separate from usability

Refuse redundant *primitives*, but allow named compositions with executable definitions. Measure whether they improve modelling accuracy and communication. An opaque universal record with arbitrary strings is small in syntax and large in hidden meaning; it is not the intended outcome.

### H. Evaluate the method, not just its outputs

Run a bounded comparison of current promotion review against review with the composition and counterexample requirements. Record false promotions caught, real gaps missed, unsupported assumptions introduced, review effort and later reversals. Blind review can test reproducibility; independent domain cases test transfer. Keep both.

Recent literature reinforces the need for that distinction. A 2025 comparison of manual, pattern-based and LLM-generated CQs reports model sensitivity and the need to refine generated questions. A July 2026 FCA/SLM preprint makes provenance and counterexamples inspectable but reports modest implication accuracy in a single rare-ataxia setting. Neither licenses using model agreement as truth. [CQ comparison, originally 2025, revised 2026](https://arxiv.org/abs/2507.02989), [FCA/SLM preprint v1](https://arxiv.org/abs/2607.01773).

The smallest worthwhile next experiment is therefore one rejected candidate, one unresolved candidate and one previously accepted candidate, each reconstructed both compositionally and with the proposed addition. Ask which competency answers differ and which evidence warrants that difference. This task recommends that experiment; it does not claim to have run it.

## Reading depth and limits

All URLs above were searched or opened on 2026-09-25. Publication dates were taken from bibliographic records or the papers, not the search engine's crawl-age labels. The 2020 arXiv posting of *Knowledge Patterns* is the 2004 chapter based on KR 2000; the 2011 arXiv posting of the FCA hierarchy paper is a 2005 JAIR publication.

- Relevant full-text passages inspected: OntoClean overview (metaproperties and constraints); Asprino et al. (introduction, corpus, extraction); gUFO v1 (representation choices and sections 6–7); the Beth-definability conference paper (definitions and logic-dependent scope); Ren et al. (requirements and test-before authoring); IOF Core (tiered architecture); DOLCE's original assumptions; Gruber's design criteria; OntoUML/Alloy's validation formulation. This does not claim cover-to-cover reading of every work.
- Abstract, author report, publisher or institutional record only: Knowledge Patterns, Iof-maint, Carriero's book, UFO 2022, UFO's 2021 revision, Keet's 2011 experiment, the 2016 TDD tests, the inseparability survey, partial-context FCA, the recent CQ comparison, and the reuse study. Claims were limited accordingly.
- Some sources were accessible as indexed primary-source passages but direct retrieval failed: the Toronto 1995 PDF, SUMO 2001 PDF, and Smith–Ceusters article (browser check). The 2021 UFO postprint returned 403. The old OntoClean hostname failed; the laboratory's `loa.istc.cnr.it/old/` copy worked. The IOF 202502 portal could not be fetched; the 2022 paper and Iof-maint author abstract supplied the usable evidence.
- The 2026 gUFO and FCA/SLM works are treated here as preprints, not as evidence of established consensus. The latter's abstract and available HTML were inspected, not its code or independently reproduced results.
- No FCA computation, model-checking experiment, mutation run, or empirical validation of a new Semantic Core rule was performed. Literature supports trying the techniques. It does not supply new corpus witnesses or settle the existing promotion candidates.
