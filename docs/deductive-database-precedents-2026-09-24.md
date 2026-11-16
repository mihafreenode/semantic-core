# Deductive databases, provenance and incremental reasoning as precedents for Stage 2: a research record

Date: 2026-09-24. Subject: before Stage 2 of `docs/normative-sources-as-semantic-models-2026-09-24.md` is designed, which of its problems the literature on Datalog, deductive databases, database provenance, incremental view maintenance, temporal databases and logic-based law has already studied; which established concepts should shape the vocabulary or the fixtures; which apparent similarities are superficial because semantic-core's semantics are epistemic rather than truth-functional; and which ideas are to be rejected. Nothing in `src/`, the corpus, the catalog or the packs was changed. No production code is proposed. This record is beside the normative-sources record and is read after it; it does not restate that record's findings except where a source changes their shape.

The question is not whether semantic-core is Datalog. It is not: its derivations are non-recursive functions over records, its facts carry kinds and licences, and its central objects (a bearing, a standing, a question with a settler, a contradiction kept as data) have no counterpart in a logic program. The question is whether Stage 2 is about to reinvent forty years of results badly, and the short answer, argued below, is: in four places the literature makes Stage 2 smaller and more precise, in six places it is deliberately not followed, and in one place (the conclusion that a state held throughout an interval) it names a mistake Stage 2 would otherwise make.

## 0. Method, sources and the evidence rule

**Rule.** No Stage 2 recommendation here rests on a summary of a paper where the paper itself was reachable. Every finding classified ADOPT or ADAPT quotes the primary text that was read, names the section, and separates what the source establishes from our interpretation and from the proposed consequence. Findings classified STUDY_LATER, NOT_APPLICABLE or REJECT cite the decisive evidence where it was reachable, and say when only an abstract or bibliographic record was read.

**What was read in full (extracted locally from the publisher's or author's PDF, 2026-09-24).** Green, Karvounarakis and Tannen, *Provenance semirings*, PODS 2007. Foster, Green and Tannen, *Annotated XML: queries and provenance*, PODS 2008. Kowalski and Sergot, *A logic-based calculus of events*, 1986 (the author-hosted reprint, whose pagination is that of *The Language of Time: A Reader*). Sergot, Sadri, Kowalski, Kriwaczek, Hammond and Cory, *The British Nationality Act as a logic program*, CACM 1986. Merigoux, Chataing and Protzenko, *Catala: a programming language for the law*, ICFP 2021 (arXiv 2103.03198). Lawsky, *A logic for statutes*, Florida Tax Review 2017. Motik, Nenov, Piro and Horrocks, *Maintenance of Datalog materialisations revisited*, Artificial Intelligence 2019 (author-hosted). Reiter, *On closed world data bases*, UBC TR 77-16 (the technical-report text of the 1978 chapter). Wałęga, Cuenca Grau, Kaminski and Kostylev, *DatalogMTL: computational complexity and expressive power*, IJCAI 2019. Razniewski and Nutt, *Completeness of queries over incomplete databases*, PVLDB 2011. Jensen, Clifford, Gadia, Segev and Snodgrass, *A glossary of temporal database concepts*, SIGMOD Record 1992. Kulkarni and Michels, *Temporal features in SQL:2011*, SIGMOD Record 2012. Regulation (EEC, Euratom) No 1182/71, Articles 1 and 3, from the EUR-Lex ELI page.

**What was verified bibliographically and read as abstract or metadata only.** Bancilhon and Ramakrishnan 1986; Bancilhon 1985/86; Bancilhon, Maier, Sagiv and Ullman 1986; Beeri and Ramakrishnan 1991; Van Gelder, Ross and Schlipf 1991; Clark 1978; Apt, Blair and Walker 1988; Gelfond and Lifschitz 1988; Belnap 1977; Doyle 1979; de Kleer 1986; Kifer and Subrahmanian 1992; Buneman, Khanna and Tan 2001; Cui, Widom and Wiener 2000; Cheney, Chiticariu and Tan 2009; Chapman and Jagadish 2009; Deutch, Milo, Roy and Tannen 2014; Bourgaux, Bourhis, Peterfreund and Thomazo 2022; Green, Ives and Tannen 2009; Gupta, Mumick and Subrahmanian 1993; Motik, Nenov, Piro and Horrocks 2015; McSherry, Murray, Isaacs and Isard 2013; Budiu, Chajed, McSherry, Ryzhyk and Tannen 2023; Green, Huang, Loo and Zhou 2013; Baudinet, Chomicki and Wolper 1993; Brandt et al. 2017; Etzioni, Golden and Weld 1997; Imieliński and Lipski 1984; Dung 1995; Gordon, Prakken and Walton 2007; Prakken and Sartor 2015; Leith 1986; Berman and Hafner 1988; Governatori and Rotolo 2010; Palmirani, Governatori and Contissa 2011; Alchourrón and Makinson 1981; Alchourrón, Gärdenfors and Makinson 1985; Konev, Walther and Wolter 2008; Shmueli 1993; Hashmi, Governatori, Lam and Wynn 2018; DeTreville 2002; Becker, Fournet and Gordon 2010; Green, Karvounarakis, Ives and Tannen 2007. Two author-list errors in search summaries were caught by checking the proceedings records (the 2014 circuits paper's fourth author is Tannen, not Tan; the 2022 KR paper's authors are Bourgaux, Bourhis, Peterfreund and Thomazo) and are recorded here so the bibliography is not trusted from a summariser.

**Attempted and failed.** ACM Digital Library and Oxford Academic pages returned 403 to the fetcher, so Governatori and Rotolo 2010, Palmirani et al. 2011 and the Orchestra TODS paper were read as abstracts only; the Stanford-hosted copy of Prakken and Sartor 2015 failed on a certificate mismatch and the Utrecht repository returned 403, so that review is cited bibliographically. Quotations are short, under twenty-five words, and exist to make the reasoning auditable, not to archive the papers.

**Three things this record keeps apart throughout,** because the literature and the repository use overlapping words for different things:

- *mathematical truth*: whether an atom is in a model of a program (the minimal model, the well-founded model, a stable model);
- *epistemic standing*: what the recorded evidence licenses one to conclude about a proposition, which is what semantic-core's `standing`, `grounding`, authority class and `Acceptance` are about;
- *implementation technique*: how a set of derived values is computed or kept current (semi-naive iteration, magic rewriting, DRed, differential dataflow).

A concept from the first column never enters semantic-core as a semantics; a concept from the third belongs to a consuming runtime unless it forces a record shape; only the second column can change what a Stage 2 record says.

## 1. Findings

Each finding uses the structure the request fixed. Findings are grouped by research area. Where a finding combines sources, the evidence block says which source supports which part.

### Area 1. Datalog fundamentals and fixed-point semantics

#### F1. Least fixed-point semantics and immediate-consequence iteration

Recommendation: NOT_APPLICABLE (as a semantics); one vocabulary note.

Primary source: F. Bancilhon and R. Ramakrishnan, *An amateur's introduction to recursive query processing strategies*, Proc. ACM SIGMOD 1986, SIGMOD Record 15(2):16–52, https://doi.org/10.1145/16894.16859. T. J. Green, S. S. Huang, B. T. Loo and W. Zhou, *Datalog and recursive query processing*, Foundations and Trends in Databases 5(2):105–195, 2013, https://doi.org/10.1561/1900000017. Both read as abstract and table of contents only.

Evidence: the 1986 abstract states the scope: strategies "for processing logic queries in relational databases", "limited to the case of Horn Clauses with evaluable predicates but without function symbols".

Source establishes: that the meaning of a Datalog program is the least fixed point of its immediate-consequence operator, computed bottom-up by iterating to closure, and that the strategies surveyed are ways to reach that closure.

It does NOT establish: anything about derivations that are deliberately not run to closure.

Semantic-core correspondence: `standing`, `groundingOf`, `understandingOf`, applicability and the proposed evaluation are non-recursive functions from a record set to a value; none iterates. The one recursive derivation is `propagate` in `src/reconnaissance/propagation.ts`, and its contract is the opposite of a fixed point: "it stops at a budget, and it reports what it stopped in front of. An incomplete walk that says nothing about its frontier reads as 'no impact'".

Proposed consequence: none for Stage 2 records. A vocabulary note for the second implementation (stage 4): the propagation's "best path" (the path whose weakest edge is strongest, then fewest hops) is a bottleneck-path computation, the standard name for the path problem over a (max, min) structure; naming it saves a .NET implementer from rediscovering it and makes the fixture's tie-break rule easier to state.

Semantic difference / risk: a fixed point would erase exactly the two things the propagation is built to keep, the budget and the frontier. The corpus precedent `dependency-explained-not-reachability` says why: "more than one hop is a derivation and never stronger than one", and "incomplete is not 'no impact'". Adopting closure semantics would be a regression, not a simplification.

### Area 2. Naive and semi-naive evaluation

#### F2. Semi-naive evaluation and delta relations

Recommendation: STUDY_LATER (runtime), NOT_APPLICABLE (semantics).

Primary source: F. Bancilhon, *Naive evaluation of recursively defined relations*, MCC Technical Report DB-004-85, 1985; reprinted in M. L. Brodie and J. Mylopoulos (eds.), *On Knowledge Base Management Systems*, Springer 1986, https://doi.org/10.1007/978-1-4612-4980-1_17. Read as abstract; the semi-naive idea is also restated in Green et al. 2013, Section 3.

Evidence: the abstract's statement of the problem and the remedy: naive evaluation "generates duplicate computations", and the remedy is "a differential calculus on relational expressions".

Source establishes: that in iterating to a least fixed point, a tuple derived at step n+1 that was not derived at step n must use at least one tuple new at step n, so each iteration can be restricted to expressions over the delta (the tuples new in the previous round) joined with the full relations, which is sound and avoids re-deriving what is already known. The correctness rests on the monotonicity of the operator.

It does NOT establish: anything for non-monotone or non-iterated derivations, nor that a delta is a semantic object.

Semantic-core correspondence: `staleness` in `src/reconnaissance/model.ts` already computes a one-step delta: given the evidence records touched by a revision, list the propositions whose bearings rest on them, with the unchanged bearings beside them. The header says the limit: "Change detection is mechanical; meaning reassessment is not."

Proposed consequence: none for Stage 2 semantics. For a consuming runtime that caches evaluations, the delta idea is the natural shape of "one source proposition changed, which evaluations are touched": propagate through the bearing relation and the `restsOn` lists (F5 answers below). This belongs where the cache is.

Semantic difference / risk: semi-naive is justified by monotonicity. Semantic-core's standing is not monotone in the recorded bearings: one added CONTRADICTS bearing flips DEMONSTRATED to CONTRADICTED, and removing evidence can strengthen a standing. A runtime may still use deltas to find *which* derivations to recompute, and must recompute them in full; it may not use the delta to compute the new value incrementally as semi-naive does for positive Datalog.

### Area 3. Magic sets and demand-driven evaluation

#### F3. Magic sets and sideways information passing

Recommendation: NOT_APPLICABLE; REJECT a demand-driven rewriting layer.

Primary source: F. Bancilhon, D. Maier, Y. Sagiv and J. D. Ullman, *Magic sets and other strange ways to implement logic programs*, Proc. PODS 1986, pp. 1–16, https://doi.org/10.1145/6012.15399. C. Beeri and R. Ramakrishnan, *On the power of magic*, Journal of Logic Programming 10(3–4):255–299, 1991, https://doi.org/10.1016/0743-1066(91)90038-Q (preliminary version PODS 1987). Both read as abstracts.

Evidence: the 1986 abstract describes "a general algorithm for rewriting logical rules so they can be implemented bottom-up in a way that cuts down on irrelevant facts that are generated"; the 1991 abstract defines "sideways information passing formally" and shows the strategies "may always be implemented by rewriting a given program and evaluating the rewritten program bottom-up".

Source establishes: that a bottom-up evaluation of a recursive program can be restricted to the facts relevant to a given query by rewriting the program with auxiliary "magic" predicates that carry the query's bindings sideways into the rules, and that this captures the class of top-down strategies while keeping bottom-up termination.

It does NOT establish: that demand-driven restriction is meaningful where there is no bottom-up materialisation to restrict.

Semantic-core correspondence: the question the request asks, "given this question or concern, derive only what is relevant", is already answered structurally. Every derivation takes its subject as an argument (`standing(model, propositionId)`, `groundingOf(inquiry, propositionId)`), so demand is built in; the inquiry's procedures carry a purpose that fixes their referent; propagation takes a budget. There is no materialised closure to prune.

Proposed consequence: none. Where a runtime one day materialises evaluations for every expectation over every subject, "evaluate only the expectations whose applicability conditions have any evidence" is the magic-set question in runtime clothing and belongs there.

Semantic difference / risk: none to semantics. The risk is the reverse: importing a rewriting layer would introduce a rules language, which `corpus/negative-space.md` refuses ("A generic rules or expression language ... Never forced. Explicit predicates.").

### Area 4. Negation and incomplete information

#### F4. The closed world assumption

Recommendation: ADAPT (the distinction and the discipline of naming a closure), NOT_APPLICABLE (as a global assumption).

Primary source: R. Reiter, *On closed world data bases*, in H. Gallaire and J. Minker (eds.), *Logic and Data Bases*, Plenum 1978, pp. 55–76, https://doi.org/10.1007/978-1-4684-3384-5_3; read in the technical-report text, University of British Columbia TR 77-16, https://www.cs.ubc.ca/sites/default/files/tr/1977/TR-77-16.pdf, Sections 1 and 6.

Evidence: "everything that you don't know to be true may be assumed false" (Section 6). "it is natural to explicitly represent only positive knowledge and to assume the truth of negative facts by default" (Section 1, the airline example). And the consistency result: "consistent Horn data bases remain consistent under the closed world assumption" (Section 6), against the earlier demonstration that for non-Horn (indefinite, disjunctive) databases the assumption "can lead to inconsistencies".

Source establishes: a precise definition of the CWA (a negative ground literal is assumed when its positive is not provable), the reduction of closed-world query evaluation to open-world evaluation of atomic queries, and that the CWA is safe for Horn databases and unsafe where the database holds indefinite information.

It does NOT establish: that the CWA is appropriate for a record whose positive knowledge is known to be partial, nor anything about evidence. Reiter's own framing makes the CWA a choice about a domain in which positive knowledge is complete.

Semantic-core correspondence: semantic-core is open-world by default: UNSUPPORTED is "recorded as important; nothing bears on it", not false, and a `Question` carries a settler. Four places nevertheless conclude something from the absence of a record, and each is a local closed-world step:

1. `accepted` in `standing()`: DEMONSTRATED or ASSERTED "without contradiction", where "without" means no CONTRADICTS bearing is recorded. The world closed is the bearing relation, which is our own record, so the closure is Reiter's Horn case: what we record is what we have, and a contradiction nobody recorded is not one the walk could know. The header does not say this in those words.
2. `openConflicts`: a conflict with no `Resolution` is open. Benign, because absence is the safe direction.
3. `isUnreached` and a SEARCH's `enumeration`: "Empty callers with an enumeration is 'a search found none'". This is a closure scoped to the enumerated set and stated as such, which is the discipline F8 below formalises.
4. The normative record's Example B: the derogation "cannot be claimed on the record; the expectation of Article 30(1) therefore reads as applicable in the absence of a settled exception, which is the conservative derivation and is said in those words". That is a default rule (F12), not an observation, and it closes the world of settled exceptions.

Proposed consequence: a rule for Stage 2 derivations, cheap to state and to fixture: **a derivation that concludes anything from the absence of a record names, in its explanation, the relation it closed and the enumeration under which it closed it** (all bearings in this model; all clauses of this contract searched by TEXT; all settled exceptions in this record). Where the enumeration is not total over the world (a SEARCH by NAME; a contract repository that "cannot supply OBSERVATION"), the conclusion is licensed only as "searched" or "suggests", which `standing()` already does for SEARCH. Nothing new is stored; one sentence is added to the explanation, and a mutation that drops the sentence fails.

Semantic difference / risk: the CWA is a statement about truth in a domain; semantic-core's closures are statements about the completeness of *our record*. Reiter's consistency result does not transfer, because semantic-core records contradictions on purpose, which is his indefinite case; the safety of each closure therefore has to be argued per relation, which is what the rule above forces.

#### F5. Negation as failure and stratified negation

Recommendation: NOT_APPLICABLE (as semantics), with one structural check worth keeping.

Primary source: K. L. Clark, *Negation as failure*, in Gallaire and Minker (eds.), *Logic and Data Bases*, Plenum 1978, pp. 293–322, https://doi.org/10.1007/978-1-4684-3384-5_11. K. R. Apt, H. A. Blair and A. Walker, *Towards a theory of declarative knowledge*, in J. Minker (ed.), *Foundations of Deductive Databases and Logic Programming*, Morgan Kaufmann 1988, pp. 89–142. Both read as abstracts.

Evidence: Clark's abstract: "~P can be inferred if every possible proof of P fails", with the correctness argument that this is sound with respect to "the completed data base". Apt, Blair and Walker's abstract: stratified programs "disallow certain combinations of recursion and negation" and have "a simple declarative and procedural meaning".

Source establishes: that negation as failure has a declarative justification (Clark's completion), and that a program in which negation never passes through recursion has a unique intended model computed stratum by stratum, each stratum treating the ones below as closed.

It does NOT establish: anything about negation as a *recorded* fact. Neither treats "P is contradicted by a cited artefact" as distinct from "P is not derivable".

Semantic-core correspondence: semantic-core has no failure-based negation over the world. A CONTRADICTS bearing is a positive record about a proposition; the seven standings partition the bearing set by licence, they are not truth values (see F6). The one useful transfer is structural: stratification is the discipline that a derived word is never read as if stored by a derivation that feeds it. The normative record's four records respect it: applicability derives from condition propositions, evaluation from applicability and target standings, coverage from evaluation and population; nothing below reads anything above.

Proposed consequence: keep the layering explicit in Stage 2's fixture design: each derivation names which records and which other derivations it reads, and the list is acyclic. This is "derived, never stored" restated as an ordering, and the conformance suite can check it mechanically.

Semantic difference / risk: none if the layering holds. If a future derivation read a stored evaluation word to compute a standing, the record would have both a cycle and a stored summary, and both refusals already exist in prose.

#### F6. Well-founded semantics and three-valued interpretations

Recommendation: REJECT as a model of standing.

Primary source: A. Van Gelder, K. A. Ross and J. S. Schlipf, *The well-founded semantics for general logic programs*, Journal of the ACM 38(3):620–650, 1991, https://doi.org/10.1145/116825.116838. Read as abstract; the definitions (unfounded sets, the three-valued well-founded partial model) are standard and were not re-derived here. M. Gelfond and V. Lifschitz, *The stable model semantics for logic programming*, Proc. ICLP/SLP 1988, MIT Press, pp. 1070–1080, read as bibliographic record.

Evidence: the decisive evidence is on the semantic-core side. `src/reconnaissance/model.ts`, the standing block: "DEMONSTRATED a test or an observed behaviour supports it; ASSERTED documentation supports it, nothing executable does; ... UNSUPPORTED recorded as important; nothing bears on it; CONTRADICTED citable evidence contradicts it, whatever else supports it".

Source establishes: that a general logic program with negation through recursion has a unique three-valued model in which atoms are true, false or undefined, undefined arising where support is circular or self-defeating (unfounded).

It does NOT establish: a mapping from its third value to any epistemic state. "Undefined" is a property of a program's structure, not of what anybody knows.

Semantic-core correspondence: the apparent similarity is that both have more than two values. It ends there. UNSUPPORTED means nobody has recorded anything bearing; the well-founded "undefined" means the program's own rules cannot settle the atom. CONTRADICTED is not "false": it means a cited artefact contradicts, and the supports are returned beside it. CONFLICT is two propositions that cannot both hold as stated, kept as data until a `Resolution` "names the refined proposition and may not pick a side"; no logic-programming semantics keeps an inconsistency as a first-class record rather than resolving or refusing it. The request's list (unsupported, contradicted, missing, unavailable, not yet received, conflict, unresolved question) is seven distinctions about evidence and records; any three-valued logic collapses at least five of them.

Proposed consequence: none. Record the rejection so a later reader does not reopen it: the standings are a partition of the bearing set by licence, summarised at read time, and not a truth valuation.

Semantic difference / risk: adopting a truth model would force a choice on every contradiction, which is the one thing the reconnaissance pack exists not to do ("reconnaissance exists to surface disagreement for a later agent or person, not to weigh it away").

#### F7. Belnap's four-valued logic

Recommendation: REJECT as a replacement; the vocabulary is a useful *description* of two states.

Primary source: N. D. Belnap, *A useful four-valued logic*, in J. M. Dunn and G. Epstein (eds.), *Modern Uses of Multiple-Valued Logic*, Reidel 1977; and *How a computer should think*, in G. Ryle (ed.), *Contemporary Aspects of Philosophy*, 1977. Read as bibliographic record and secondary description only.

Evidence: from the secondary description read: the logic is "an information-based logic, designed to be used by a computer conceived as a 'question-answering system'", with the values true, false, both and neither.

Source establishes: a consequence relation for a system that has been *told* possibly inconsistent and incomplete things, with "both" and "neither" as values.

It does NOT establish: which sources told what, with which licence, or who may resolve the "both".

Semantic-core correspondence: "neither" resembles UNSUPPORTED and "both" resembles a contested proposition. The resemblance is a description, not a semantics: semantic-core's answer to "both" is the list of supporting and contradicting artefacts by licence and an open `Conflict` with a settler, and its answer to "neither" is a `Question` with what exposed it and who could settle it. Compressing either into a value discards the settler, which principle 5 of the agent guide forbids ("Preserve uncertainty rather than guess it away").

Proposed consequence: none.

Semantic difference / risk: the four values are about information told, not about evidence read or run; the licence distinction (asserts, demonstrates, implements, claims, suggests, searched, declares) has no place in them.

#### F8. Completeness statements over incomplete databases

Recommendation: ADAPT. This is the established shape of Q49 (a population with coverage) and of the SEARCH enumeration.

Primary source: S. Razniewski and W. Nutt, *Completeness of queries over incomplete databases*, Proceedings of the VLDB Endowment 4(11):749–760, 2011, https://www.vldb.org/pvldb/vol4/p749-razniewski.pdf, Section 3 (definitions). Read in full.

Evidence: "a partial database is a pair D = (D^, Ď) of two database instances D^ and Ď such that Ď ⊆ D^"; "we call D^ ... the ideal database, and Ď ... the available database". A table completeness statement "says that all tuples of the ideal relation R that satisfy condition G in the ideal database are also present in the available relation R". A query completeness statement Compl(Q) "is satisfied by a partial database D ... if Q(Ď) = Q(D^)". "TC statements are a natural way to describe completeness of available data ('These parts of the data are complete'), QC statements capture requirements for data quality".

Source establishes: that completeness of a record can be stated locally, per relation and per condition, without a global closed-world assumption; that a requirement ("for these queries we need complete answers") is a different statement from an assurance ("these parts are complete"); and that whether the assurances entail the requirement is a decidable reasoning problem for the query classes studied.

It does NOT establish: how a completeness statement is itself justified. In the paper it is given; who asserts it and on what evidence is outside the model.

Semantic-core correspondence: three shapes the normative record needs are here under other names. (1) The **population** of an expectation ("all contractual arrangements supporting a critical or important function") is the pair (R, G): a relation and a condition selecting the members. (2) The **coverage** of a record about a population is a TC statement about the target's own record: "the register is complete for all agreements satisfying G", which in semantic-core is a TARGET proposition with its own standing (DEMONSTRATED by a reconciliation against a second source, ASSERTED by the register owner, CONTRADICTED by a sample that finds one missing, as in the audit witness's P-ALL-RECORDED). (3) The **enumeration** of a SEARCH is a TC statement about *our* procedure: "our search over the clauses of G-2031 by TEXT is complete for the set S". The paper's separation of TC (what is complete) from QC (what needs to be complete) is the separation of a coverage fact from an expectation's population requirement.

Proposed consequence: Stage 2 needs no new record kind for population or coverage. A population is a selector (relation, condition) on an expectation; a coverage claim is a completeness-shaped proposition about a record, borne on like any proposition; the coverage derivation reports, for the members known to the record, how many were examined and how many match, and it rests (R1) on the standing of the completeness proposition: a count over a register whose completeness is only ASSERTED cannot be DEMONSTRATED. This makes absence 5.4 of the assurance assessment and Q49 one proposition shape plus one arithmetic, and removes the temptation to store "known, examined, matching, unresolved" as fields.

Semantic difference / risk: the paper's completeness statements are true by fiat; in semantic-core they have standing, and the coverage derivation must carry that standing rather than the count alone. The paper's entailment problem (do these TC statements guarantee that query) is not needed and should not be built; the closest useful residue is the fixture form "these completeness propositions at these standings, this population, this count, this explanation".

#### F9. Local closed-world reasoning

Recommendation: STUDY_LATER.

Primary source: O. Etzioni, K. Golden and D. S. Weld, *Sound and efficient closed-world reasoning for planning*, Artificial Intelligence 89(1–2):113–148, 1997, https://doi.org/10.1016/S0004-3702(96)00026-4. Read as abstract only.

Evidence: the abstract describes closed-world inference as "determining that a logical sentence is false based on its absence from a knowledge base" and a method for it that is "sound and efficient, but incomplete".

Source establishes: that closed-world conclusions can be scoped to parts of a knowledge base an agent has established as complete, rather than assumed globally.

Semantic-core correspondence: the same idea as F8, from planning rather than databases; F8's formulation is closer to semantic-core's records and was read in full, so F8 carries the recommendation.

Proposed consequence: none now. Read when a Stage 3 pack needs a search whose enumeration is itself derived from other records.

#### F10. The event calculus: periods started and ended by events, additive updates, and the incompleteness of ends

Recommendation: ADAPT, in three parts, with one warning that changes a Stage 2 derivation.

Primary source: R. Kowalski and M. Sergot, *A logic-based calculus of events*, New Generation Computing 4(1):67–95, 1986, https://doi.org/10.1007/BF03037383; read in the author-hosted reprint https://www.doc.ic.ac.uk/~rak/papers/event%20calculus.pdf (pagination of *The Language of Time: A Reader*, pp. 217–240), Sections 1, 2 and 5.

Evidence: (a) "Updates are additive in that they add but do not delete information about events. That a relationship no longer holds is represented by adding information which implies the end of the time period" (Section 2, characteristic 1). (b) "Past and future are treated symmetrically. Therefore event descriptions can be assimilated in any order, independently of the order in which the events themselves actually take place" (characteristic 3). (c) "A typical event causes the start of several (zero or more) periods of time and the end of several" (Section 2). (d) The warning, Section 5: "Negation by failure is a form of the closed world assumption, that the 'knowledge base' is complete"; "If the characterization of p is incomplete then not p may be judged to hold even though it does not"; and of their own rules, "The rules we have for 'End' are incomplete therefore; by symmetry, so are the ones for 'Start'".

Source establishes: (a) that a record of what holds over time can be kept as an append-only record of events from which periods are derived; (b) that the order of learning about events is independent of the order of the events; (c) that a period is the derived span between an initiating and a terminating event; (d) that deriving "still holds" by failing to find an end is unsafe when the record of events may be incomplete, and the authors demonstrate the error with two hirings and no reported leaving.

It does NOT establish: anything about who reported an event or how well it stands; every event description in the calculus is taken as true once assimilated. Nor does it model when an event was recorded as distinct from when it happened, although (b) is what makes that distinction representable.

Semantic-core correspondence: (a) is `corrections-never-overwrite` and the library's event log; (b) is `record-time-vs-occurrence-time`; (c) is the shape the normative record needs for "a state must hold over an interval" and for a period of force with staged dates; (d) is the mistake Stage 2 would make if an interval expectation ("the register is maintained and updated"; "storage no longer than necessary"; "the risk assessment is updated during the support period") were evaluated as "no terminating event recorded, therefore held throughout".

Proposed consequence: three, all of them constraints on derivations rather than new records. (1) A period is derived from its bounding events, or declared with an author where a source declares it (the CRA support period); it is not stored as a state. (2) A period of force on an expectation and a period covered by an evidence record are the same type used twice; the declared one carries the standing of its declaration, the derived one rests on its bounding events' authority (R1). (3) **An evaluation of an interval expectation reports the sub-intervals that observations cover and never concludes "held throughout" from the absence of an end event.** "Held throughout" is at most INFERRED from a declaration nobody observed operating, and the coverage-in-time is reported the way coverage over a population is (F8): covered, uncovered, with the enumeration of observations. This rules out one class of false SATISFIED readings in advance.

Semantic difference / risk: the calculus assumes every assimilated event is true; semantic-core gives each event a provenance and the clock-starting judgement a standing (Q52). The transfer is of the shape of periods and of the warning, not of the truth model. Sergot and Kowalski's proposed repairs (completing the Start and End predicates) are not the repair here; the repair here is to report what is covered.

### Area 5. Provenance for relational queries and Datalog

#### F11. Why-provenance, where-provenance and lineage

Recommendation: ADAPT (as vocabulary for what semantic-core already records).

Primary source: P. Buneman, S. Khanna and W.-C. Tan, *Why and where: a characterization of data provenance*, Proc. ICDT 2001, LNCS 1973, pp. 316–330, https://doi.org/10.1007/3-540-44503-X_20, read as abstract. Y. Cui, J. Widom and J. L. Wiener, *Tracing the lineage of view data in a warehousing environment*, ACM TODS 25(2):179–227, 2000, https://doi.org/10.1145/357775.357777, read as abstract. J. Cheney, L. Chiticariu and W.-C. Tan, *Provenance in databases: why, how, and where*, Foundations and Trends in Databases 1(4):379–474, 2009, https://doi.org/10.1561/1900000006, read as abstract. The definition used here is quoted from Green, Karvounarakis and Tannen 2007 (F12), read in full, Section 4.

Evidence: "The why-provenance of a tuple t in a query output is in fact the set of all contributing input tuples" (Green et al. 2007, Section 4). Cheney et al.'s abstract lists the three notions and their applications "in confidence computation, view maintenance and update, debugging, and annotation propagation".

Source establishes: three distinct questions with distinct answers: *why* is this output here (which input tuples witness it), *where* did this value come from (which input location was copied), and *how* was it computed (F12). The survey establishes that view maintenance and confidence computation are applications of the same provenance.

It does NOT establish: anything about the kind or standing of an input; a witness is a tuple, not an artefact with a licence.

Semantic-core correspondence: a projection's `restsOn` and `because` terms are its why-provenance (the inputs the answer rests on, each with "what to open in order to check it"); an evidence record's anchor and revision (`system/type/id` at a revision) are its where-provenance (the location the reading was taken from); the `calculationVersion` is part of the how. The corpus precedent `projection-explains-itself` says the explanation is "assembly, not inference: every reason was written by the projector that produced the value", which is exactly a why-provenance recorded at derivation time rather than reconstructed afterwards.

Proposed consequence: use the words. Stage 2's evaluation explanation should be specified as carrying why-provenance (the ids it rests on) and, per input, the where (the anchor) and the licence. No new field: the three exist. The gain is that the conformance suite (stage 4) can state "the explanation's why-provenance is exactly the set of records the derivation read" as a testable property, and that a second implementation reads a known term.

Semantic difference / risk: none if the vocabulary is used descriptively. The risk is the reverse identification: semantic-core's *Provenance* type (source, method, capturedAt) is closer to where-provenance of an *evidence record* than to any of the three, and must not be renamed.

#### F12. Provenance semirings and provenance polynomials

Recommendation: ADAPT (the joint-versus-alternative structure of an explanation; the factorisation principle). NOT_APPLICABLE for the recursive (formal power series) part.

Primary source: T. J. Green, G. Karvounarakis and V. Tannen, *Provenance semirings*, Proc. PODS 2007, pp. 31–40, https://doi.org/10.1145/1265530.1265535, https://web.cs.ucdavis.edu/~green/papers/pods07.pdf, Sections 3, 4 (Theorem 4.3) and 6 (Theorem 6.5). Read in full.

Evidence: (a) The limitation of why-provenance: "It seems that we need to know not just which input tuples contribute but also how they contribute" (Section 4, after the example in which two outputs share a witness set but one can be computed from either input alone and the other cannot). (b) The universality of polynomials: "the semantics of RA+ on K-relations for any semiring K factors through the semantics of the same in provenance semirings" (Theorem 4.3, stated informally in the text). (c) The Datalog part: "The semantics of datalog on K-relations for any commutative ω-continuous semiring K factors through the semantics of the same in provenance semirings (of formal power series)" (Theorem 6.4), with the finiteness condition of Theorem 6.5 that the provenance is a polynomial "if and only if the instantiation of q has no cycle of unit rules" through the tuple. (d) Scope: the abstract says the approach covers "incomplete databases, probabilistic databases, bag semantics and why-provenance" as "particular cases of the same general algorithms involving semirings", for the positive relational algebra and Datalog.

Source establishes: that for positive queries, annotating inputs and propagating annotations with + for alternative derivations and × for joint use is the one structure that respects the algebra's identities; that recording the symbolic polynomial once lets any specific annotation (a count, a probability, a confidence, a set of witnesses) be obtained by evaluating the polynomial in the chosen semiring; and that recursion needs infinite sums and is finite only in the absence of unit-rule cycles.

It does NOT establish: anything for difference or negation (the paper is explicit that it treats RA+; the extension to difference is the authors' later work, F33); anything about annotations that do not form a semiring (a partial order without joins); or any notion of contradiction, which is not an annotation on a tuple but a second, opposing tuple.

Semantic-core correspondence: two things. (1) Semantic-core's explanations today list terms; they do not say whether two supporting artefacts are *alternatives* (either alone would license the conclusion) or *joint* (both are needed). The normative record's evaluation needs the distinction: an applicability derivation over conditions is joint (all conditions must hold), a target proposition supported by a register observation and by a reconciliation is alternative, and the SP 800-53A decomposition into atomic determination statements is the source's own insistence that a conjunction cannot be borne on partially. (2) The factorisation principle is "derived, never stored" stated algebraically: record the structure of the derivation once, and compute each summary word (standing, R1 authority, corroboration count, lineage-discounted independence) by evaluating that structure under the rule for that word. The reference-ancestry analysis's discount for shared upstream is such an evaluation: two alternatives that share an ancestor count once.

Proposed consequence: specify the Stage 2 evaluation explanation as a term with two connectives, joint and alternative, over leaf ids (records or other derivations), rather than a flat list. Nothing else changes: standing is one reading of the term (any CONTRADICTS leaf makes the whole contested; otherwise the strongest licence among alternatives, weakest among joints), R1 authority another (F13), corroboration a third (distinct licences among the alternatives, names and testimony excluded, exactly as `corroboration` is computed today), independence a fourth (alternatives with a shared upstream count as one). This is smaller than four separate explanation formats and makes the fixtures of stage 4 one canonical term per derivation.

Semantic difference / risk: three, each a reason not to adopt the semiring itself. (1) A semiring's + is where alternatives can *strengthen*: in N two derivations count two. Semantic-core's stance is that they do not: "Adding a third supporting artefact to a disputed claim changes nothing" (`evidence-is-a-relation`), and corroboration is counted by distinct licence, not by artefact; this is an idempotent, absorptive reading (PosBool-like), and it must be the stated choice, not an accident of the term structure. (2) CONTRADICTS is not a semiring element: it is not an annotation that combines with supports but a separate relation that overrides the reading; keeping it outside the term is what preserves "a contradiction is never weighed away". (3) Recursion, and so formal power series, are not needed: no semantic-core derivation is recursive except propagation, whose paths are bounded (F1).

#### F13. The clearance semiring: R1 as the joint-necessity half of a lattice semiring

Recommendation: ADAPT (as the precise statement of R1 for the conformance suite); REJECT the alternative-suffices half.

Primary source: J. N. Foster, T. J. Green and V. Tannen, *Annotated XML: queries and provenance*, Proc. PODS 2008, pp. 271–280, https://doi.org/10.1145/1376916.1376954, https://www.cs.cornell.edu/~jnfoster/papers/xml-provenance.pdf, Section 4, "A security application", p. 275. Read in full.

Evidence: "the total order C : P < C < S < T < 0 describes the following levels of 'clearance': P = public, C = confidential, S = secret, and T = top-secret. It is easy to see that (C, min, max, 0, P) is a commutative semiring." "The two operations of the clearance semiring correspond to alternatives in obtaining the view data, in which case the minimum clearance among them suffices, and to joint necessities, in which case the maximum clearance among them is needed." "this can be generalized to non-total orderings, provided they form a distributive lattice."

Source establishes: that a label from an ordered set propagates through a positive query with meet for joint use and join for alternatives, that the result of a view is then computable from its inputs' labels, and that the construction needs a distributive lattice.

It does NOT establish: anything about labels that do not form a lattice, nor about a policy that refuses to let alternatives lower the required level.

Semantic-core correspondence: R1, "a derivation is never more authoritative than its weakest input", is the joint-necessity half of this semiring read in the authority order: the derived authority is bounded by the meet of the inputs' authorities. Semantic-core deliberately does not implement the other half: two FORECAST inputs offered as alternatives do not yield a DERIVED_FACT, and `outranks` is "a *partial* order over epistemic commitment, not a ranking of trustworthiness" in which FORECAST and SIMULATION are "incomparable", so the order is not a lattice and has no join for that pair. That is not a defect to fix; Q9 records it as a deliberate refusal after the adversarial review showed a total order "refuses a legitimate derivation".

Proposed consequence: for stage 4's language-neutral statement of R1: "the declared authority of a derivation does not outrank any input it rests on", equivalently "it is at or below the meet of the inputs where a meet exists, and at or below each input where none does". No change to the kernel. The gain is a one-line specification a second implementation can be tested against, and a name (the clearance semiring's joint half) for reviewers who know the literature.

Semantic difference / risk: adopting the full semiring would import the rule that an alternative route with a stronger input raises the derived authority, which is the ensemble-forecast case the review already argued through and settled by incomparability rather than by a join. The lattice requirement is unmet by design.

#### F14. Provenance for recursive Datalog: circuits and revisited semirings

Recommendation: NOT_APPLICABLE.

Primary source: D. Deutch, T. Milo, S. Roy and V. Tannen, *Circuits for Datalog provenance*, Proc. ICDT 2014, pp. 201–212, https://openproceedings.org/ICDT/2014/paper_36.pdf, read as abstract. C. Bourgaux, P. Bourhis, L. Peterfreund and M. Thomazo, *Revisiting semiring provenance for Datalog*, Proc. KR 2022, https://proceedings.kr.org/2022/10/kr2022-0010-bourgaux-et-al.pdf, read as abstract.

Evidence: F12's Theorem 6.5 (read in full): a Datalog tuple's provenance is finite "if and only if the instantiation of q has no cycle of unit rules" through it. The two later papers exist to represent or re-found the infinite case.

Source establishes: compact and well-founded representations of provenance where derivations are recursive.

Semantic-core correspondence: no derivation is recursive except the bounded propagation, and the bounded walk's explanation is the path itself.

Proposed consequence: none. Recorded so that a later reader who meets "Datalog provenance" does not assume it is needed.

#### F15. Why-not provenance

Recommendation: STUDY_LATER.

Primary source: A. Chapman and H. V. Jagadish, *Why not?*, Proc. ACM SIGMOD 2009, pp. 523–534, https://doi.org/10.1145/1559845.1559901. Read as abstract.

Evidence: the paper addresses "the explanation of missing query results" (secondary description of the abstract).

Source establishes: that "why is this tuple absent from the result" is a distinct provenance question with its own techniques (which operator removed it, or which input would have to change).

Semantic-core correspondence: the catalog's applicability rule that a negative verdict names "the fact that would reverse it", and the normative record's "not applicable on the facts recorded, with the fact that would reverse it named" (Examples A and C), are why-not explanations written by hand.

Proposed consequence: none now. When Stage 2's applicability derivation is specified, the reversing fact should be a derived part of the explanation (the first UNSUPPORTED or CONTRADICTED condition on each binding path) rather than authored prose, and this literature is where the shape of that answer has been worked out. Read then.

### Area 6. Incremental view maintenance and incremental Datalog

#### F16. Counting, Delete-and-Rederive, and Backward/Forward maintenance

Recommendation: STUDY_LATER (for a consuming runtime); NOT_APPLICABLE (for semantic-core's semantics), with one consequence for what a derivation must record.

Primary source: A. Gupta, I. S. Mumick and V. S. Subrahmanian, *Maintaining views incrementally*, Proc. ACM SIGMOD 1993, pp. 157–166, https://doi.org/10.1145/170035.170066, read as abstract. B. Motik, Y. Nenov, R. Piro and I. Horrocks, *Maintenance of Datalog materialisations revisited*, Artificial Intelligence 269:76–136, 2019, https://doi.org/10.1016/j.artint.2018.12.004, author-hosted at http://www.cs.ox.ac.uk/people/boris.motik/pubs/mnph19maintenance-revisited.pdf, Section 1. Read in full. Their earlier B/F paper: *Incremental update of Datalog materialisation: the Backward/Forward algorithm*, Proc. AAAI 2015, pp. 1560–1568, read as abstract.

Evidence: from the 1993 abstract: DRed "works by first deleting a superset of the tuples that need to be deleted, and then rederiving some of them", and the counting algorithm "tracks the number of alternative derivations (counts) for each derived tuple". From Motik et al. 2019, Section 1: "The key problem these algorithms must address is to identify facts from the materialisation that have no 'surviving' derivations and should thus be deleted." On the trade-off: their experiments investigate "at which point incremental update becomes less efficient than rematerialisation 'from scratch'", and "the FBF algorithm seems effective in most, but not all cases on small updates, whereas the counting algorithm and sometimes DRed seem to be better at handling large updates."

Source establishes: that maintaining a materialised set of derived facts under insertions and deletions is a solved problem with several algorithms, each with a known regime; that the hard part is deletion (a derived fact may survive through another derivation); and that incremental maintenance is not always cheaper than recomputation.

It does NOT establish: anything about a system that stores no derived facts.

Semantic-core correspondence: semantic-core materialises nothing: "standing, grounding, settled, accepted, availability are all computed when asked". There is therefore no maintenance problem *in* semantic-core. There is one the moment a runtime caches evaluations, and it is exactly Motik et al.'s: after one source proposition changes, which cached evaluations have no surviving derivation. The information those algorithms need is the derivation's inputs, which is `restsOn`. `staleness` is already the "overdelete" half of DRed over the bearing relation (mark every proposition touching changed evidence for re-evaluation) with the "rederive" half left to a person, and its header says why: meaning reassessment is not mechanical.

Proposed consequence: one, for Stage 2's projectors rather than for its records. The library's projection contract lets `restsOn` be omitted, and the header calls this "an honour system at this seam". Every maintenance algorithm above needs the complete input list of each derivation; a runtime cannot repair an omission later. Stage 2's evaluation, applicability, coverage and next-due projectors should treat `restsOn` as required by their own factories (a refusal, mutation-tested), so that the dependency graph a runtime needs exists by construction. This is a constraint on new code, not a change to the library.

Semantic difference / risk: these algorithms assume monotone rules (deletion is hard, insertion is easy). Semantic-core's derivations are not monotone in the record (F2), so a runtime may use the dependency graph to find affected evaluations and must recompute each in full. Whether that beats recomputing everything is, per Motik et al., an empirical question about update size, and it is Situation Room's question, not this repository's.

#### F17. Differential dataflow and DBSP

Recommendation: STUDY_LATER (runtime only).

Primary source: F. McSherry, D. G. Murray, R. Isaacs and M. Isard, *Differential dataflow*, Proc. CIDR 2013, https://www.cidrdb.org/cidr2013/Papers/CIDR13_Paper111.pdf. M. Budiu, T. Chajed, F. McSherry, L. Ryzhyk and V. Tannen, *DBSP: automatic incremental view maintenance for rich query languages*, Proceedings of the VLDB Endowment 16(7):1601–1614, 2023, https://doi.org/10.14778/3587136.3587137. Both read as abstracts.

Evidence: DBSP's abstract: "a general algorithm for converting any DBSP program into an incremental program", applicable to "SQL and Datalog".

Source establishes: that incrementalisation of a wide class of computations over streams of changes can be mechanical, given the computation is expressed in the calculus.

Semantic-core correspondence: a future runtime consuming a stream of evidence records and re-evaluating expectations is the intended application. Nothing here touches records.

Proposed consequence: none for Stage 2. The one thing semantic-core can do for such a runtime is what F16 already asks: complete `restsOn` lists and pure, deterministic derivations, both of which the repository requires already ("Determinism is not optional").

#### F18. Truth maintenance systems

Recommendation: STUDY_LATER.

Primary source: J. Doyle, *A truth maintenance system*, Artificial Intelligence 12(3):231–272, 1979, https://doi.org/10.1016/0004-3702(79)90008-0. J. de Kleer, *An assumption-based TMS*, Artificial Intelligence 28(2):127–162, 1986, https://doi.org/10.1016/0004-3702(86)90080-9. Both read as abstracts and secondary descriptions.

Evidence: from the secondary description read of the ATMS: a node's label is "the minimal sets of assumptions (environments) under which it is true", and the label is "sound ... consistent ... and minimal".

Source establishes: a dependency network in which each belief carries its justifications, so that retracting a premise identifies the beliefs that lose support (Doyle), or in which each conclusion carries every minimal assumption set that yields it (de Kleer), which is a why-provenance computed for all contexts at once.

Semantic-core correspondence: a bearing is a justification; an `Acceptance` is an assumption a person made; `staleness` is the retraction walk over one hop. The ATMS label is the why-provenance of F11 with assumptions as leaves.

Proposed consequence: none now. If a runtime wants "which evaluations rest on this acceptance", the ATMS is the reference design for indexing derivations by the assumptions they rest on. Read then, from the primary texts.

Semantic difference / risk: a TMS labels beliefs IN or OUT; semantic-core's standings are not two-valued and a contradiction does not put anything OUT.

### Area 7. Temporal deductive databases and temporal models

#### F19. Valid time, transaction time and the closed-open period

Recommendation: ADOPT (the vocabulary as a cross-reference; the closed-open period convention for the Stage 2 `Period`).

Primary source: C. S. Jensen, J. Clifford, S. K. Gadia, A. Segev and R. T. Snodgrass, *A glossary of temporal database concepts*, ACM SIGMOD Record 21(3):35–43, 1992, https://doi.org/10.1145/140979.140996, https://sigmodrecord.org/publications/sigmodRecord/9209/pdfs/140979.140996.pdf, Sections 3.1, 3.2 and 3.7; superseded by the 1998 consensus glossary (C. S. Jensen and C. E. Dyreson (eds.), in *Temporal Databases: Research and Practice*, LNCS 1399, Springer 1998, pp. 367–405, https://doi.org/10.1007/BFb0053710, read as bibliographic record). K. Kulkarni and J.-E. Michels, *Temporal features in SQL:2011*, ACM SIGMOD Record 41(3):34–43, 2012, https://doi.org/10.1145/2380776.2380786, https://sigmodrecord.org/publications/sigmodRecord/1209/pdfs/07.industry.kulkarni.pdf, Section 2. Both read in full.

Evidence: Glossary 3.1: "The valid time of a fact is the time when the fact is true in the modeled reality." Glossary 3.2: "The transaction time of a database fact is the time when the fact is stored in the database." "Also, as it is impossible to change the past, transaction times cannot be changed." Glossary 3.7: "A bitemporal relation is a relation with exactly one system supported valid time and exactly one system-supported transaction time." SQL:2011 note, Section 2: "SQL:2011 has adopted a closed-open period model, i.e., a period represents all times starting from and including the start time, continuing to but excluding the end time." And on application time: "the user be put in charge of setting the start and end times of the validity period of rows, and the user be free to assign any time values, either in the past, current or in the future".

Source establishes: two orthogonal time dimensions with settled names; that transaction time is immutable and system-assigned while valid time is user-asserted and may lie in the past or future; and, in the standard, a closed-open convention for periods.

It does NOT establish: civil-calendar arithmetic (both are timestamp models), any notion of a period's own standing, or of an approximate occurrence.

Semantic-core correspondence: `record-time-vs-occurrence-time` is bitemporality under other names: `capturedAt` is transaction time ("when we learned it, never when it became true"), `occurredAt` is valid time. The catalog's `status_checked` and `researched` are two transaction times for two facts about an edition. The normative record's "period of force" is the valid time of an expectation; the "period covered" by an observation is the valid time of the evidence record. That the two dates on a catalog entry decay at different rates is the glossary's distinction doing work.

Proposed consequence: (1) Stage 2's `Period` is closed-open, start inclusive and end exclusive, with an explicitly open end (the SQL:2011 convention; it makes adjacent periods composable and "until further notice" sayable without a sentinel). (2) The kernel's header and the Stage 2 design cite valid time and transaction time as the established names for the distinction the precedent already carries, so that a reader from that literature recognises it and a second implementation has a reference. (3) "Period of force" and "period covered" are one type used in two roles, which removes a candidate second type from Stage 2.

Semantic difference / risk: valid time in a temporal database is asserted by the user and true by assertion; in semantic-core a declared period has a standing (the CRA support period is ASSERTED by the manufacturer's sheet) and a derived period rests on its bounding events (F10). The vocabulary transfers; the truth-by-assertion does not.

#### F20. Civil periods, dates and time limits: Regulation (EEC, Euratom) No 1182/71

Recommendation: ADOPT, as the named rule set for civil durations in expectations drawn from acts of the Union, and as the demonstration that civil arithmetic is jurisdictional data rather than a kernel constant.

Primary source: Regulation (EEC, Euratom) No 1182/71 of the Council of 3 June 1971 determining the rules applicable to periods, dates and time limits, OJ L 124, 8.6.1971, p. 1, CELEX 31971R1182, https://eur-lex.europa.eu/eli/reg/1971/1182/oj/eng, Articles 1 and 3. Read from the ELI page. Licence: EUR-Lex legal texts may be reused under Commission Decision 2011/833/EU, as the normative record's section 0 already records.

Evidence: Article 1: "Save as otherwise provided, this Regulation shall apply to acts of the Council or Commission which have been or will be passed pursuant to" the founding Treaties. Article 3(1): the hour or day "during which that event occurs or that action takes place shall not be considered as falling within the period". Article 3(2): "a period expressed in weeks, months or years shall start at the beginning of the first hour of the first day of the period, and shall end with the expiry of the last hour of whichever day in the last week, month or year is the same day of the week, or falls on the same date, as the day from which the period runs"; and where "the day on which it should expire does not occur in the last month, the period shall end with the expiry of the last hour of the last day of that month". Article 3(3): "The periods concerned shall include public holidays, Sundays and Saturdays, save where these are expressly excepted or where the periods are expressed in working days." Article 3(4): "Where the last day of a period expressed otherwise than in hours is a public holiday, Sunday or Saturday, the period shall end with the expiry of the last hour of the following working day." Article 3(5): "Any period of two days or more shall include at least two working days."

Source establishes: for acts of the Union, a complete and binding rule for turning "72 hours", "one month" or "three years" after an event into a civil end moment, including the exclusion of the event's own hour or day, the month-end rule, the weekend and holiday extension and the two-working-days floor. It is exactly the arithmetic the kernel's header says it does not perform ("a payment term or a court deadline computed as civil days is a different arithmetic that nothing here performs").

It does NOT establish: the rule for national law (transposing statutes carry their own computation rules), for contracts (which may define their own), or for NIST and OWASP sources (which define "annually" and "frequency" only loosely). Nor does it fix the calendar of public holidays, which is national.

Semantic-core correspondence: Q48 asks for "a civil duration in years, months or days, applied in a named calendar with a stated rule for month ends". Article 3 is that stated rule for one jurisdiction, and it decides cases the normative record's Example D left to "which arithmetic it used": under Article 3(1) a 72-hour clock from awareness at 07:40Z excludes the hour of awareness; under Article 3(4) a deadline falling on a Saturday runs to Monday; under Article 3(2) "one month" from 31 January ends at the end of 28 or 29 February.

Proposed consequence: three, and together they make Stage 2's temporal work smaller. (1) A civil duration carries a **rule identifier** naming the computation rule it is applied under (this regulation for Union acts; a transposing statute's rule for national law; a contract's clause; "unspecified" for a framework), and the next-due or deadline projector names that rule in its explanation and its `calculationVersion`. (2) The kernel does **not** acquire a general calendar engine. It acquires one civil-duration type and one arithmetic per named rule, written as the rule reads, with the fixtures carrying the cases above; a rule the repository has not implemented yields an explanation that says the period is "specified by a rule not held", the same sentence the normative record uses for DORA Article 20. (3) The holiday calendar is a parameter bound by a second source (Q51 again), never a constant.

Semantic difference / risk: the regulation is itself a normative source and, under the repository's rules, a catalog entry is never a witness. What it licenses here is narrower than a witness: it is the *text of the arithmetic* for a class of expectations, and the scenario that makes the arithmetic's absence unsayable is still the section 8 world of the normative record. The risk to avoid is treating Article 3 as the universal civil arithmetic; it is one rule set, and the rule identifier exists so that a second one can sit beside it.

#### F21. Temporal Datalog and DatalogMTL

Recommendation: NOT_APPLICABLE, with one vocabulary borrowing.

Primary source: P. A. Wałęga, B. Cuenca Grau, M. Kaminski and E. V. Kostylev, *DatalogMTL: computational complexity and expressive power*, Proc. IJCAI 2019, paper 261, https://doi.org/10.24963/ijcai.2019/261, https://www.ijcai.org/proceedings/2019/0261.pdf, Sections 1 and 2. Read in full. S. Brandt, E. G. Kalaycı, R. Kontchakov, V. Ryzhikov, G. Xiao and M. Zakharyaschev, *Ontology-based data access with a Horn fragment of metric temporal logic*, Proc. AAAI 2017, read as abstract. M. Baudinet, J. Chomicki and P. Wolper, *Temporal deductive databases*, in Tansel et al. (eds.), *Temporal Databases: Theory, Design, and Implementation*, Benjamin/Cummings 1993, read as bibliographic record.

Evidence: "DatalogMTL is an extension of Datalog with metric temporal operators that has been studied in the context of querying temporal data ... and reasoning over data streams". The operators are indexed by intervals "with k1 and k2 rational numbers"; "We consider intervals over Q". The motivating example is a sensor that "continuously exceeded 40 Celsius for a period of 10 seconds". A fact holding over an interval is a "generalised fact" of the form A@ρ.

Source establishes: a decidable, PSPACE-complete (in data) rule language over a dense rational timeline, with operators for "within the last k seconds" and "throughout the last k seconds", intended for logs and streams.

It does NOT establish: anything about calendar time. The timeline is the rationals; "one month" has no meaning in it, and there are no weekends.

Semantic-core correspondence: the requirement patterns that would fit DatalogMTL are the exact-duration ones (24 hours, 72 hours), which the kernel's millisecond `Duration` already covers. The civil ones (F20) do not fit. The "generalised fact" A@ρ is the same shape as an observation that covers a period, and the phrase is a convenient name for it.

Proposed consequence: none, beyond noting that "a fact holding over an interval" has an established name and that the metric-temporal literature is the wrong tool for the recurring and civil cases Stage 2 needs.

Semantic difference / risk: none if not adopted. Adopting it would reintroduce "one clock, exact occurrence" (Q17) as a formal commitment.

#### F22. Temporal models of legal rules and the evolution of legal systems

Recommendation: STUDY_LATER.

Primary source: M. Palmirani, G. Governatori and G. Contissa, *Modelling temporal legal rules*, Proc. ICAIL 2011, pp. 131–135, https://doi.org/10.1145/2018358.2018378. G. Governatori and A. Rotolo, *Changing legal systems: legal abrogations and annulments in Defeasible Logic*, Logic Journal of the IGPL 18(1):157–194, 2010, https://doi.org/10.1093/jigpal/jzp075. Both read as abstracts; the full texts were behind 403 responses.

Evidence: the 2010 abstract "distinguishes between two main timelines, one internal to a given temporal version of the legal system, and another relative to how the legal system evolves over time".

Source establishes: that legal temporal modelling separates the time inside one version of a rule set (when a norm is in force, effective, applicable to an event) from the time at which the rule set itself changes (editions, abrogations, annulments), and that abrogation and annulment differ.

Semantic-core correspondence: the catalog's version model (edition, `status_checked`, `researched`, supersession) is the second timeline; the normative record's "period of force" with staged dates is the first. That the two are kept apart already is confirmed; whether the finer distinctions (in force against efficacious against applicable; abrogation against annulment) are forced by a scenario is not.

Proposed consequence: none until Stage 3 meets an amended source in force. Then read both papers in full before adding any relation kind to Q50's list, because the vocabulary exists and has known limitations.

### Area 8. Logic programming with provenance, uncertainty, authority or labelled facts

#### F23. Generalized annotated logic programming

Recommendation: NOT_APPLICABLE.

Primary source: M. Kifer and V. S. Subrahmanian, *Theory of generalized annotated logic programming and its applications*, Journal of Logic Programming 12(4):335–367, 1992, https://doi.org/10.1016/0743-1066(92)90007-P. Read as abstract.

Evidence: the abstract: "a new semantics for annotated programs based on ideals of lattices", into which "various proposals for multivalued logic programming and formalisms for temporal reasoning fit".

Source establishes: that atoms annotated with elements of a lattice (a truth degree, a time interval, a confidence) can be given a fixed-point semantics in which annotations combine along rules.

Semantic-core correspondence: a standing is not a lattice element attached to a proposition; it is a summary of a set of typed relations, returned with the set. The corpus refuses the lattice reading directly: "authority is contextual to the proposition, never a ranking of speakers"; "a compliance score or a trustworthiness ranking of sources" is a rejected alternative of the normative record.

Proposed consequence: none. Recorded because "annotate facts with a confidence and propagate" is the first design a newcomer proposes for evidence, and this is the literature that has done it properly; semantic-core's reason for not doing it is that the annotation would be a stored summary of the very relations it keeps as data.

#### F24. Abstract argumentation, defeasible priorities and burden of proof

Recommendation: STUDY_LATER, with the boundary stated now.

Primary source: P. M. Dung, *On the acceptability of arguments and its fundamental role in nonmonotonic reasoning, logic programming and n-person games*, Artificial Intelligence 77(2):321–357, 1995, https://doi.org/10.1016/0004-3702(94)00041-X. T. F. Gordon, H. Prakken and D. Walton, *The Carneades model of argument and burden of proof*, Artificial Intelligence 171(10–15):875–896, 2007, https://doi.org/10.1016/j.artint.2007.04.010. H. Prakken and G. Sartor, *Law and logic: a review from an argumentation perspective*, Artificial Intelligence 227:214–245, 2015, https://doi.org/10.1016/j.artint.2015.06.005. All read as abstracts.

Evidence: Carneades' abstract: the model "applies proof standards to determine the acceptability of statements on an issue-by-issue basis" and allocates "the burden of proof to the proponent or the respondent for each premise separately"; "the burden of proof for a premise can be assigned to a different party than the one who has the burden of proving the conclusion".

Source establishes: (Dung) a semantics for which arguments survive given an attack relation; (Carneades) that acceptability can depend on a proof standard per issue and that the burden of establishing each premise can lie with a different party.

It does NOT establish: anything about evidence kinds or about a record that refuses to compute acceptability at all.

Semantic-core correspondence: two things. (1) Carneades' per-premise burden is the formal counterpart of a `Question`'s `settledBy` and of the normative record's rule that each applicability condition names its settler ("a condition whose settler is a role (specialist determination)"), and of its authority-kind table ("who may settle applicability", "who may settle satisfaction") which varies per expectation. (2) Dung-style evaluation is what the reconnaissance pack refuses: the standing rule "any contradiction makes a proposition contested regardless of how many supports it has" declines to compute which side wins, and a `Resolution` "may not pick a side". Semantic-core is not an argumentation system; it is the record an argumentation step would read.

Proposed consequence: none now. When Stage 2 specifies the settler on an applicability condition, Carneades is the reference for saying that a settler is per premise, not per conclusion, and for the distinction between a proof standard and a settling party. Read the primary text then.

#### F25. Logic-based authorization languages

Recommendation: STUDY_LATER.

Primary source: J. DeTreville, *Binder, a logic-based security language*, Proc. IEEE Symposium on Security and Privacy 2002, pp. 105–113, https://doi.org/10.1109/SECPRI.2002.1004365. M. Y. Becker, C. Fournet and A. D. Gordon, *SecPAL: design and semantics of a decentralized authorization language*, Journal of Computer Security 18(4):619–665, 2010, https://doi.org/10.3233/JCS-2009-0364. Both read as abstracts.

Evidence: Binder "encodes security statements as components of communicating distributed logic programs"; SecPAL's abstract: policies and credentials are "predicates defined by logical clauses, in the style of constraint logic programming".

Source establishes: that authority to act can be derived from attributed statements and delegation clauses in a Datalog-like language with a decidable semantics.

Semantic-core correspondence: the attribution of a statement to its speaker (Binder's quoting of imported statements) is the same move as "a claim is not the record of its assertion" and CLAIMED standing from TESTIMONY. The derivation of *permission* is what these languages do and semantic-core does not: an AUTHORITY concept, an enforcement claim with reachability and an `Acceptance` requiring standing are records about who may act, not a decision procedure.

Proposed consequence: none. Q16 and Q55 (conferred standing) will need a shape for "A confers standing on B over X from date D by instrument I"; delegation logics have thought about the chain and its revocation, and should be read then, not before a scenario forces the chain.

#### F26. Provenance-based trust in collaborative data sharing

Recommendation: STUDY_LATER.

Primary source: T. J. Green, G. Karvounarakis, Z. G. Ives and V. Tannen, *Update exchange with mappings and provenance*, Proc. VLDB 2007; and the extended version, Z. G. Ives et al., *Collaborative data sharing via update exchange and provenance*, ACM TODS 38(3), 2013, https://doi.org/10.1145/2500127. Read as bibliographic records only (403 on the full text).

Evidence: not available at the required standard.

Semantic-core correspondence: the design in which a participant's trust conditions are evaluated over the provenance of an incoming update, so that the same derivation is accepted by one party and refused by another, is the multi-viewer question underneath Q18 and the inquiry's parties.

Proposed consequence: none. Recorded as the place to look when a runtime has several parties with different acceptance rules over one record.

### Area 9. Deductive representations of legislation, contracts, policy and compliance

#### F27. The British Nationality Act as a logic program

Recommendation: ADAPT (two practices), with the source's own limitations and its critics recorded.

Primary source: M. J. Sergot, F. Sadri, R. A. Kowalski, F. Kriwaczek, P. Hammond and H. T. Cory, *The British Nationality Act as a logic program*, Communications of the ACM 29(5):370–386, 1986, https://doi.org/10.1145/5689.5920, https://www.doc.ic.ac.uk/~rak/papers/British%20Nationality%20Act.pdf, pp. 370–371 and the section "Some difficulties with the formalization of negation". Read in full. P. Leith, *Fundamental errors in legal logic programming*, The Computer Journal 29(6):545–552, 1986, https://doi.org/10.1093/comjnl/29.6.545, read as abstract.

Evidence: (a) On vagueness: "The simplest way to handle vagueness is to assume that the vague concepts always apply and to use this assumption to generate qualified answers. For example, Peter is a citizen, if he is of good character." (b) On why the section matters: "It is insufficient to conclude only that an individual is a British citizen; it is also necessary to determine the section under which citizenship is acquired". (c) On negation: "The treatment of negation in the last two conditions above, however, is problematic", and the condition "not[x is prevented by 11.2 from acquiring British citizenship at commencement]" is "interpreted as negation as failure". (d) On scope: "It was never our intention to develop the implementation of the act into a fully functional system." Leith's abstract charges the authors with "a muddled view of the legal process and the usefulness of logic programming in that field".

Source establishes: that a statute's definitional structure can be transcribed into rules that resemble its text; that vague predicates are best left as conditions in a qualified answer rather than decided; that a conclusion must carry the provision it was reached under; and that negation as failure over a legal condition is a known weak point the authors flagged themselves.

It does NOT establish: that the approach scales to open-textured law or to evidence; the authors say the act was chosen because it was "free of the complicating influence of case law", and Leith's critique (read as abstract) stands as the recorded objection.

Semantic-core correspondence: (a) is the inquiry's qualifier rule and the `Question` with a settler: an answer whose grounding is weak "must carry a qualifier in its own sentence". The normative record's evaluations are written that way ("applicability unsettled; one element inferred present, one absent by search"). (b) is the binding path: "why does this apply to us is answered by the explanation the derivation carries", and the requirement that an evaluation name the provision at the edition. (c) is F4's closure rule applied to an exception clause.

Proposed consequence: two practices to keep, now with a forty-year-old precedent. (1) An evaluation is a qualified sentence: the conclusion plus the list of conditions assumed rather than settled, each with its settler; never an unqualified verdict. (2) Every conclusion carries the provision and edition it was reached under (the binding path), and a conclusion without one is refused. Both are already in the normative record; this finding makes them cite a precedent rather than stand alone.

Semantic difference / risk: the logic program decides; semantic-core records what would have to be settled and by whom. The difference is the whole of Leith's objection, and it is why the transfer is of practices (qualified answers, provision-carrying conclusions), not of the program shape.

#### F28. Statutes as prioritised default rules: Lawsky and Catala

Recommendation: ADAPT (the description of exceptions as defaults with explicit priority, and "two applicable, no priority" as a conflict); REJECT the engine.

Primary source: S. B. Lawsky, *A logic for statutes*, Florida Tax Review 21(1):60–, 2017, https://gwern.net/doc/law/2017-lawsky.pdf, Parts II and IV.A. D. Merigoux, N. Chataing and J. Protzenko, *Catala: a programming language for the law*, Proceedings of the ACM on Programming Languages 5(ICFP), article 77, 2021, https://doi.org/10.1145/3473582, https://arxiv.org/abs/2103.03198, Sections 1, 2.7, 3.4 and 4.1. Both read in full.

Evidence: Lawsky: "simply on the statute's face, deductive logic is not sufficient to represent the rules" (Part IV.A, the general-against-specific example); and "the relative strength of these authorities is not contained in the statute one attempts to interpret". Catala, Section 1, on scope: computational law "concerns itself with situations where entities are well-defined, and where human appreciation, judgement or interpretation are not generally expected". Section 2.7: "we ... adopt prioritized default logic as a foundation for Catala"; defaults "are guarded by justifications, and defaults can be ordered according to their relative precedence". Section 3.4 on conflicts: "if, at run-time, more than a single applicable definition for any context variable applies, program execution aborts with a fatal error"; and the rule of thumb: "only one single definition should be applicable at a time, and any violation of that rule indicates either" a drafting error or a missing priority (the sentence continues on the next page of the source).

Source establishes: that statutes are drafted as general rules with exceptions, and exceptions to exceptions; that the priority among them is part of the meaning and is often supplied from outside the text (canons, courts, agencies); that a faithful executable representation must make the priority explicit; and that two applicable rules with no stated priority are an error to be surfaced, not resolved by the machine.

It does NOT establish: anything about applicability conditions that are judgements, about evidence, or about who settles a question; Catala's own scope statement excludes those, and Lawsky treats the authorities that supply priorities as outside the logic.

Semantic-core correspondence: the normative record already treats an exception as "a condition of the same kind attached to the expectation with the opposite sense", and relations between provisions as typed propositions (Q50). What the two sources add is (1) that the *priority* between a rule and its exception, or between two regimes, is a distinct claim with a source (a canon, a guideline, an authority), which is exactly why Q50's relations must be propositions with standing and not fields; and (2) a refusal: where two exceptions apply and no relation orders them, the evaluation reports a `Conflict` with a settler, and never picks. Semantic-core has the `Conflict` record already; Catala's "fatal error" is the same event in a system that must return a value.

Proposed consequence: for the expectation payload designed in stage 1: an exception or a derogation is a condition with the opposite sense **plus** an explicit priority claim (which provision yields to which, under what condition, on whose authority), and the priority claim is one of Q50's typed relations rather than a new record. For the evaluation projector: two applicable expectations or exceptions with no ordering relation between them yield a `Conflict` in the explanation, with the settler named; the derivation does not choose. Both make the design smaller: no priority engine, no default-logic solver, and the "conservative derivation" of Example B becomes a labelled default ("applies unless an exception is settled; none is") rather than an unstated one.

Semantic difference / risk: Catala computes an outcome from settled inputs and is right to; its domain is where "human appreciation, judgement or interpretation are not generally expected". Semantic-core's evaluations sit on the other side of that line: their inputs include propositions whose settlement is a person's. Adopting the engine would move the line. Lawsky's observation that the priorities come from authorities outside the statute is the reason the priority must be a proposition with standing here.

#### F29. Business process compliance

Recommendation: STUDY_LATER.

Primary source: M. Hashmi, G. Governatori, H.-P. Lam and M. T. Wynn, *Are we done with business process compliance: state of the art and challenges ahead*, Knowledge and Information Systems 57(1):79–133, 2018, https://doi.org/10.1007/s10115-017-1142-1. Read as abstract.

Evidence: the survey "reviewed 79 papers ... published between 2000 and 2015" and finds approaches "centre around three distinct categories: design-time, run-time and auditing".

Source establishes: a map of the compliance-checking literature and its open problems.

Semantic-core correspondence: the normative record's refusal to produce a compliance conclusion places it in the "auditing" preparation category at most, and the profiles rule keeps it there for now.

Proposed consequence: none before Stage 3. Read before the first pack, to learn which failures that literature reports (formalisation drift between norm and check, evidence gaps) and check them against the pack's observations file.

### Area 10. Semantic diff and rule-set change

#### F30. Undecidability of Datalog equivalence

Recommendation: REJECT (an intensional diff of two rule sets); ADOPT the consequence (diff extensionally, over fixed facts).

Primary source: O. Shmueli, *Equivalence of Datalog queries is undecidable*, Journal of Logic Programming 15(3):231–241, 1993, https://doi.org/10.1016/0743-1066(93)90040-N. Read as abstract; the result's statement is its title.

Evidence: the title, and the abstract's note that the result "follows from the undecidability of equivalence in context-free languages".

Source establishes: that whether two recursive rule sets derive the same facts on every database cannot be decided in general.

It does NOT establish: anything about comparing the derivations of two rule sets on *one* given database, which is decidable trivially by running both.

Semantic-core correspondence: the request's case, "same facts + rule set version A; same facts + rule set version B; explain changed derivations", is the extensional case. Two editions of a source, read through two packs, evaluated over one target record, yield two evaluations, each with a why-provenance term (F12); the diff of the terms is the explanation, and it is computable.

Proposed consequence: do not attempt to say what changed between two editions of a standard in general; say what changed in the evaluations of this subject, and let the difference in explanations name the provisions responsible. This is the shape the catalog's `still_relevant_for` and the reference-ancestry analysis already point at.

#### F31. Provenance for view adaptation; logical difference of terminologies

Recommendation: STUDY_LATER.

Primary source: T. J. Green, Z. G. Ives and V. Tannen, *Reconcilable differences*, Proc. ICDT 2009, https://web.cs.ucdavis.edu/~green/papers/icdt2009_differences.pdf (journal version: Theory of Computing Systems 49(2), 2011). B. Konev, D. Walther and F. Wolter, *The logical difference problem for description logic terminologies*, Proc. IJCAR 2008, LNCS 5195, pp. 259–274, https://doi.org/10.1007/978-3-540-71070-7_21. Both read as abstracts.

Evidence: the 2009 abstract lists "view adaptation (updating a materialized view in response to a modified view definition)" among the problems addressed with provenance semirings extended to difference.

Source establishes: (Green et al.) that a change to a view's *definition* can be propagated with provenance for a language with difference; (Konev et al.) that for restricted ontology languages the difference between two versions can be characterised logically, in a given signature.

Semantic-core correspondence: the first is the runtime question for "a pack's expectation changed; which cached evaluations move"; the second is the intensional question F30 declines for Datalog and which is decidable for weaker languages.

Proposed consequence: none now. Both are the reference points when a pack is versioned in Stage 3.

## 2. The matrix: semantic-core concepts against the literature

| semantic-core concept | related literature | relationship |
| --- | --- | --- |
| derived standing (`standing`) | three-valued and well-founded semantics (F6); Belnap (F7); annotated logic programs (F23) | superficial. A standing partitions a bearing set by licence and is returned with the set; it is not a truth value nor a lattice annotation. REJECT |
| evaluation projector (proposed) | fixed-point semantics (F1); Catala's default calculus (F28); the qualified answer (F27) | a non-recursive derivation over settled and unsettled inputs; writes a qualified sentence; reports a `Conflict` where two applicable rules are unordered. ADAPT the practices, not the engine |
| provenance (`Provenance`, anchor, revision) | where-provenance (F11); transaction time (F19) | `capturedAt` is transaction time; the anchor at a revision is where-provenance. ADOPT as vocabulary |
| explanation (`restsOn`, `because`) | why-provenance (F11); provenance polynomials (F12); ATMS labels (F18) | the why-provenance recorded at derivation time. ADAPT the joint/alternative structure; keep CONTRADICTS outside the term |
| authority class and R1 | the clearance semiring (F13) | R1 is the joint-necessity half (meet); the alternative half is refused by precedent; the order is not a lattice by design. ADAPT as the precise statement for conformance |
| UNSUPPORTED | open-world absence (F4); well-founded "undefined" (F6) | open-world: nothing bears. Not "undefined" (a structural property) and not "false". NOT_APPLICABLE |
| CONTRADICTED and `Conflict` | argumentation (F24); Catala's conflict error (F28); paraconsistent readings (F7) | a contradiction is data and is never weighed; Dung-style evaluation is refused; Catala's fatal error on two applicable definitions is the same event returned as a `Conflict`. STUDY_LATER (F24), ADAPT (F28) |
| SEARCH with enumeration | table completeness statements (F8); local closed world (F9); CWA (F4) | a completeness statement about our procedure over an enumerated set. ADAPT F8 |
| coverage (proposed) | table completeness statements (F8) | a completeness-shaped proposition about the target's record, with standing, plus arithmetic; no new record kind. ADAPT |
| population (proposed) | the (relation, condition) selector of a TC statement (F8) | a selector on an expectation, not a record. ADAPT |
| applicability (derived) | Carneades' per-premise burden (F24); why-not provenance (F15); Catala's guarded defaults (F28) | derived from condition propositions; each condition names its settler; the reversing fact is a why-not explanation. STUDY_LATER (F15, F24), ADAPT (F28) |
| expectation (proposition with payload) | Catala's default terms (F28); legal temporal rules (F22) | a rule with conditions, exceptions with priority, a period of force; the priority is a proposition with standing (Lawsky). ADAPT the description |
| typed relations between provisions (Q50) | prioritised defaults (F28); abrogation and annulment (F22) | DISPLACES, DEFERS_TO and the rest are priority claims with a source; F22 has the vocabulary for change of the rule set. ADAPT (F28), STUDY_LATER (F22) |
| parameters and bindings (Q51) | Catala's out-of-order definitions and defaults (F28) | a binding is a SPECIFIES relation with a period and a source, not a new record. ADAPT |
| period, period of force, period covered | valid time and closed-open periods (F19); event calculus periods (F10) | one closed-open `Period` type in two roles; derived periods rest on bounding events; declared ones carry their declaration's standing. ADOPT (F19), ADAPT (F10) |
| civil duration and recurrence (Q48) | Regulation 1182/71 (F20); DatalogMTL (F21) | a civil duration with a named rule identifier; the arithmetic of one named rule at a time; metric-temporal logic is the wrong tool. ADOPT (F20), NOT_APPLICABLE (F21) |
| clock-starting judgement (Q52) | event calculus initiating events (F10) | an initiating event whose report has standing; the deadline rests on it (R1). ADAPT |
| provisional statement vs correction (Q53) | additive updates (F10); transaction time immutability (F19) | both support "never overwrite"; neither distinguishes the two kinds of supersession. Open |
| dependency and re-evaluation (`staleness`) | semi-naive deltas (F2); DRed and B/F (F16); differential dataflow (F17); TMS (F18) | `staleness` is a one-hop DRed overdeletion with human rederivation; a runtime's maintenance problem needs complete `restsOn` lists. STUDY_LATER for the runtime; one constraint on Stage 2 projectors |
| propagation with budget | least fixed point (F1) | deliberately not a fixed point; the best path is a bottleneck path. NOT_APPLICABLE |
| conferred standing (Q16, Q55) | delegation and authorization logics (F25) | the chain of conferral has a literature; read when a scenario forces the chain. STUDY_LATER |
| edition and rule-set change | Datalog equivalence (F30); view adaptation and logical difference (F31); legal system dynamics (F22) | diff extensionally over one record; intensional diff is undecidable in general and decidable only for weaker languages. REJECT intensional, ADOPT extensional |

## 3. The ten questions, answered

**1. Would a Datalog-like fixed-point model improve any current derivation?** No. Every derivation in `src/` except propagation is a non-recursive function over records, and propagation's contract (a budget, a reported frontier, "incomplete is not 'no impact'") is the deliberate refusal of closure semantics (F1). The one vocabulary gain is to call the best-path rule what it is, a bottleneck path, in the stage 4 fixtures.

**2. Are any proposed Stage 2 records unnecessary because an established representation handles the problem more cleanly?** Three of the five general gaps compress. *Population and coverage* need no record: a population is a (relation, condition) selector on the expectation and coverage is a completeness-shaped proposition about the target's record, with standing, plus arithmetic (F8). *Parameters and bindings* need no binding record: a binding is a SPECIFIES relation carrying a source, an edition, a period and, where the source leaves it open, a priority claim (F28); "unbound" is the absence of that relation and is reported, not stored. *Period of force and period covered* are one `Period` type in two roles (F19, F10). What remains genuinely new is: the closed-open `Period` with an open end; a civil duration with a rule identifier and the arithmetic of one named rule (F20); the expectation payload already decided as a proposition with a payload; and the typed relations of Q50, now understood as priority claims with standing (F28). The "evaluation" was never a record and stays a derivation.

**3. Is semantic-core relying on an accidental closed-world assumption anywhere?** Yes, in four places, none of them wrong and none of them stated as a closure (F4): `accepted` closes the bearing relation ("without contradiction" means none recorded); `openConflicts` closes the resolution relation, safely; a SEARCH closes its enumerated set, and says so; and the normative record's Example B closes the set of settled exceptions with a labelled "conservative derivation". A fifth would arise in Stage 2 if an interval expectation were read as "held throughout" because no terminating event is recorded, which is the exact error Kowalski and Sergot demonstrate (F10). The remedy is one sentence in each explanation naming the relation closed and its enumeration, and a fixture that fails when it is missing.

**4. Can provenance theory improve the "derivation explains its inputs" model without losing the evidence and standing distinctions?** Yes, in one specific way: give the explanation a joint/alternative structure over leaf ids (F12), keep CONTRADICTS outside that structure as an overriding relation, and compute each summary word (standing, R1 authority, corroboration, independence after lineage discount) as a reading of the one term. The distinctions are preserved because the term's leaves are evidence records with their licences and the readings are semantic-core's existing rules; the semiring is not adopted, only the shape of the term and the factorisation principle. The alternative-strengthens rule of a numeric semiring is explicitly not taken (a third artefact changes nothing), and R1 is the meet half of the clearance semiring only (F13).

**5. What is the smallest useful dependency representation that could later support incremental re-evaluation?** The one that exists: a bearing (evidence id to proposition id), a relationship proposition (concept to concept), and a derivation's `restsOn` list (derivation to the ids it read). A runtime inverts these into "for this id, which derivations rest on it" and walks (F16, F18). The one thing Stage 2 must do is make `restsOn` mandatory for its own projectors, closing the honour-system gap for them (F16); nothing is added to the kernel.

**6. Should incremental evaluation be part of semantic-core semantics, an implementation optimisation, or a Situation Room concern?** A Situation Room concern, with two semantic preconditions semantic-core already meets or can meet cheaply: deterministic, pure derivations with complete input lists. The literature's own verdict is that incremental maintenance is not always cheaper than recomputation (Motik et al., F16) and that the choice depends on update size, which is a runtime's fact.

**7. Could standards and laws be represented as a deductive program while preserving applicability settlement, authority and unresolved questions?** Only the part Catala names computational law (arithmetic over settled inputs: deadlines, thresholds, parameter application) fits a deductive program, and that part can be written as projectors over settled propositions without a rules language. The rest, applicability conditions that are judgements, priorities that come from authorities outside the text (Lawsky), vague predicates left to a qualified answer (Sergot et al.), and the settler of each condition (Carneades), is what the normative record's four records keep as propositions with standing. A deductive representation of the whole would have to take the settled inputs as facts, and then it would be the pack's fixture suite, not its semantics. The design already draws the line where the literature draws it (F27, F28, F24).

**8. What would be lost if semantic-core were naively represented as Datalog?** Evidence kinds and licences (a fact has no kind); standing as a summary of a bearing set (an atom is in or out); contradiction as data (a program holding P and its negation is inconsistent or stratified into a choice); record time apart from occurrence time (facts are timeless unless every predicate carries both); authority and R1 (unless a clearance semiring is added, and then its join half would be wrong); the settler of a question (no burden of proof); the budget and frontier of propagation (closure); refusals at construction (a factory throws; a program has no ill-formed fact); civil time; the difference between a provisional statement and a correction; and, if a Datalog engine materialised as engines do, "derived, never stored" itself.

**9. Which ideas are mature enough to influence Stage 2 now, and which should be postponed?** Now: the bitemporal vocabulary and the closed-open period (F19); Regulation 1182/71 as the named rule for Union-act civil durations and the rule-identifier design (F20); the completeness-statement shape for population, coverage and search enumeration (F8); the joint/alternative explanation term and the factorisation principle (F12), with R1 stated as the meet half (F13); the closure-naming discipline (F4); the event-calculus shape of periods and its warning against "held throughout" (F10); exceptions as defaults with explicit priority and two-applicable-unordered as a `Conflict` (F28); qualified answers and provision-carrying conclusions (F27); extensional diff only (F30); mandatory `restsOn` on Stage 2 projectors (F16). Postponed: maintenance algorithms and dataflow (F16, F17); truth maintenance (F18); argumentation semantics and burden-of-proof models beyond the per-premise settler (F24); annotated logic programming (F23); authorization logics (F25); provenance-based trust (F26); why-not provenance as a derived reversing fact (F15); legal temporal models and rule-set change (F22, F31); business-process compliance (F29); metric temporal Datalog (F21).

**10. Does this research falsify or materially change anything in the normative-sources record?** It falsifies nothing. It changes the shape of five things and adds one caution. (a) Section 10's period is closed-open with an open end, and the civil duration carries a rule identifier with the arithmetic of one named rule at a time; the kernel does not acquire a calendar engine (F19, F20). (b) Section 3's "parameter binding" is a SPECIFIES relation with a period and a source, not a record (F28). (c) Section 9's "value known and satisfies" over an interval must be read as "covered by observations over these sub-intervals", never as "no end recorded" (F10). (d) Section 6's exceptions carry an explicit priority claim, itself one of section 11's typed relations, and an evaluation that meets two applicable unordered exceptions reports a `Conflict` (F28). (e) Section 13's conformance suite can state R1 as "at or below the meet of the inputs' authorities where one exists" and coverage as a completeness-shaped fixture (F13, F8). The caution: Example B's "conservative derivation" is a default rule and must be labelled as a closure over settled exceptions in its explanation (F4). The five general gaps stand; two of them (population with coverage; parameters with bindings) are smaller than the record supposed, and one (a period with civil durations) now has a primary text for its hardest case.

## 4. Candidate open questions

Not written to `corpus/open-questions.md` by this record, because the record was asked to research and not to change the corpus; each is stated here in the corpus's form so that stage 0 can copy it if the owner agrees.

- **A closure names its relation.** Whether every derivation that concludes from the absence of a record must name the relation it closed and its enumeration in the explanation, and whether `accepted` should say so today. Exposed by F4 and F10. Settled by a scenario in which an unnamed closure produces a false "accepted" or "held throughout". Changes: one sentence per explanation and one mutation per derivation.
- **Coverage in time is coverage.** Whether an interval expectation's evaluation is the same derivation as coverage over a population, with sub-intervals as members. Exposed by F10 and F8. Settled by a scenario in which one register observation in June and one in September are read for "maintained and updated" over a year.
- **Joint and alternative in the explanation.** Whether `ExplanationTerm` needs a connective, and whether standing, R1, corroboration and independence should be specified as readings of one term. Exposed by F12 and F13. Settled by the first evaluation fixture that cannot state which supports were alternatives.
- **A binding is a relation with a period.** Whether Q51's binding is a SPECIFIES relation with source, edition, period and priority, and nothing more. Exposed by F28. Settled by a scenario in which two sources bind one parameter differently and the priority decides.
- **A civil duration names its rule.** Whether the civil duration carries a rule identifier, which rules the repository implements, and what a duration under an unimplemented rule reports. Exposed by F20. Settled by the section 8 examples run under Regulation 1182/71 and under an "unspecified" rule side by side.

## 5. Claims-to-sources table

Every recommendation above that could affect Stage 2, with the source that carries it, the location read, and the kind of reading. "Full" means the text was read from a primary copy and the quotation was taken from it; "abstract" means only the abstract or bibliographic record was read, and the claim is correspondingly weaker.

| claim affecting Stage 2 | finding | source and location | reading | what the source carries and what is ours |
| --- | --- | --- | --- | --- |
| `Period` is closed-open with an explicit open end | F19 | Kulkarni and Michels 2012, Section 2 ("closed-open period model") | full | the convention is theirs; using it for a period of force is ours |
| `capturedAt` is transaction time; `occurredAt` and a period covered are valid time | F19 | Jensen et al. 1992, Sections 3.1, 3.2, 3.7 | full | the definitions are theirs; the identification with the precedent is ours |
| a civil duration carries a rule identifier; the arithmetic of one named rule; no calendar engine | F20 | Regulation 1182/71, Articles 1 and 3, EUR-Lex ELI page | full | the rule is the Union's; the rule-identifier design and the refusal of a general engine are ours |
| the 72-hour clock excludes the hour of the event; month-end and weekend rules | F20 | Regulation 1182/71, Article 3(1), 3(2), 3(4) | full | the rule is the source's; its application to GDPR Article 33 timing is ours and holds only for acts within Article 1's scope |
| population is a (relation, condition) selector; coverage is a completeness-shaped proposition with standing; no new record | F8 | Razniewski and Nutt 2011, Section 3 (definitions of partial database, TC and QC statements) | full | the statements are theirs; giving them standing and reading a SEARCH enumeration as one is ours |
| the explanation term has joint and alternative connectives; summary words are readings of one term | F12 | Green et al. 2007, Section 4 (the why-provenance limitation), Theorem 4.3 | full | the structure and the factorisation are theirs; the four readings and the exclusion of CONTRADICTS from the term are ours |
| alternatives do not strengthen; a third artefact changes nothing | F12 | `corpus/precedents/evidence-is-a-relation.md` | repository | the stance is the corpus's; the observation that it selects an idempotent reading is ours |
| R1 is the meet half of the clearance semiring; the join half is refused; the order is not a lattice | F13 | Foster, Green and Tannen 2008, Section 4, p. 275; `src/kernel/authority.ts` header; Q9 | full | the semiring and its lattice condition are theirs; the identification of R1 with the meet half and the refusal are ours and the kernel's |
| a derivation that concludes from absence names the relation closed and its enumeration | F4 | Reiter 1977/78, Sections 1 and 6 ("everything that you don't know to be true may be assumed false") | full | the definition and the Horn safety result are his; the four local closures in the code and the rule are ours |
| never conclude "held throughout" from the absence of an end event; report covered sub-intervals | F10 | Kowalski and Sergot 1986, Section 5 ("If the characterization of p is incomplete then not p may be judged to hold even though it does not") | full | the demonstration is theirs; the consequence for interval expectations is ours |
| periods are derived from bounding events or declared with an author; updates are additive and order-independent | F10 | Kowalski and Sergot 1986, Section 2, characteristics 1 and 3 | full | theirs; the mapping onto `corrections-never-overwrite` and `record-time-vs-occurrence-time` is ours |
| an exception is a condition with the opposite sense plus an explicit priority claim; the priority is a proposition with standing | F28 | Catala, Section 2.7 (prioritized default logic); Lawsky 2017, Part IV.A ("the relative strength of these authorities is not contained in the statute") | full | the default-with-priority structure is theirs; making the priority one of Q50's relations is ours |
| two applicable, unordered exceptions yield a `Conflict` with a settler; the derivation never picks | F28 | Catala, Section 3.4 ("more than a single applicable definition ... aborts with a fatal error") | full | the refusal to resolve is theirs; returning it as a `Conflict` record is ours |
| an evaluation is a qualified sentence listing unsettled conditions with settlers | F27 | Sergot et al. 1986, p. 371 ("generate qualified answers") | full | the practice is theirs; the settler is the inquiry's |
| every conclusion carries the provision and edition it was reached under | F27 | Sergot et al. 1986, section on Section 1(3) ("necessary to determine the section under which citizenship is acquired") | full | theirs; the binding path is the normative record's |
| `restsOn` is mandatory on Stage 2 projectors | F16 | Motik et al. 2019, Section 1 ("facts ... that have no 'surviving' derivations"); `src/library/projection.ts` header ("an honour system at this seam") | full | the need for complete derivation inputs is theirs; the factory refusal is ours |
| incremental re-evaluation is a runtime concern; recomputation may win | F16 | Motik et al. 2019, Section 1 ("at which point incremental update becomes less efficient than rematerialisation") | full | theirs |
| rule-set diff is extensional over one record; intensional diff is not attempted | F30 | Shmueli 1993 (title and abstract) | abstract | the undecidability is his; the extensional design is ours |
| the settler is per condition, not per conclusion | F24 | Gordon, Prakken and Walton 2007 (abstract: burden "for each premise separately") | abstract | theirs; STUDY_LATER, so the claim is a pointer and not a design input until the paper is read |
| the reversing fact is a derived why-not explanation | F15 | Chapman and Jagadish 2009 (abstract) | abstract | STUDY_LATER; not a design input yet |
| no fixed point, no magic rewriting, no three-valued standing, no annotation lattice, no metric-temporal timeline | F1, F3, F6, F7, F21, F23 | Bancilhon and Ramakrishnan 1986; Beeri and Ramakrishnan 1991; Van Gelder et al. 1991; Belnap 1977; Wałęga et al. 2019 (full); Kifer and Subrahmanian 1992; and the repository's own definitions in `src/reconnaissance/model.ts`, `src/reconnaissance/propagation.ts`, `corpus/negative-space.md` | abstracts, one full | the rejections rest on the repository's stated semantics, which were read in full; the literature is cited to name what is being declined |

## 6. Bibliography, verified

Entries are as verified on 2026-09-24 against the publisher's, the author's or the proceedings' record; a search summariser's author list was not trusted where a record was reachable.

- Alchourrón, C. E. and Makinson, D. (1981). Hierarchies of regulations and their logic. In R. Hilpinen (ed.), *New Studies in Deontic Logic*, Synthese Library 152, Reidel. https://doi.org/10.1007/978-94-009-8484-4_5
- Alchourrón, C. E., Gärdenfors, P. and Makinson, D. (1985). On the logic of theory change: partial meet contraction and revision functions. *Journal of Symbolic Logic* 50(2):510–530.
- Apt, K. R., Blair, H. A. and Walker, A. (1988). Towards a theory of declarative knowledge. In J. Minker (ed.), *Foundations of Deductive Databases and Logic Programming*, Morgan Kaufmann, pp. 89–142.
- Bancilhon, F. (1985/1986). Naive evaluation of recursively defined relations. MCC TR DB-004-85; in Brodie and Mylopoulos (eds.), *On Knowledge Base Management Systems*, Springer. https://doi.org/10.1007/978-1-4612-4980-1_17
- Bancilhon, F. and Ramakrishnan, R. (1986). An amateur's introduction to recursive query processing strategies. *SIGMOD Record* 15(2):16–52. https://doi.org/10.1145/16894.16859
- Bancilhon, F., Maier, D., Sagiv, Y. and Ullman, J. D. (1986). Magic sets and other strange ways to implement logic programs. *Proc. PODS 1986*, pp. 1–16. https://doi.org/10.1145/6012.15399
- Baudinet, M., Chomicki, J. and Wolper, P. (1993). Temporal deductive databases. In Tansel et al. (eds.), *Temporal Databases: Theory, Design, and Implementation*, Benjamin/Cummings.
- Becker, M. Y., Fournet, C. and Gordon, A. D. (2010). SecPAL: design and semantics of a decentralized authorization language. *Journal of Computer Security* 18(4):619–665. https://doi.org/10.3233/JCS-2009-0364
- Beeri, C. and Ramakrishnan, R. (1991). On the power of magic. *Journal of Logic Programming* 10(3–4):255–299. https://doi.org/10.1016/0743-1066(91)90038-Q
- Belnap, N. D. (1977). A useful four-valued logic. In Dunn and Epstein (eds.), *Modern Uses of Multiple-Valued Logic*, Reidel. And: How a computer should think. In Ryle (ed.), *Contemporary Aspects of Philosophy*.
- Berman, D. H. and Hafner, C. D. (1988). Obstacles to the development of logic-based models of legal reasoning. In C. Walter (ed.), *Computer Power and Legal Language*, Quorum.
- Bourgaux, C., Bourhis, P., Peterfreund, L. and Thomazo, M. (2022). Revisiting semiring provenance for Datalog. *Proc. KR 2022*. https://proceedings.kr.org/2022/10/kr2022-0010-bourgaux-et-al.pdf
- Brandt, S., Kalaycı, E. G., Kontchakov, R., Ryzhikov, V., Xiao, G. and Zakharyaschev, M. (2017). Ontology-based data access with a Horn fragment of metric temporal logic. *Proc. AAAI 2017*.
- Budiu, M., Chajed, T., McSherry, F., Ryzhyk, L. and Tannen, V. (2023). DBSP: automatic incremental view maintenance for rich query languages. *PVLDB* 16(7):1601–1614. https://doi.org/10.14778/3587136.3587137
- Buneman, P., Khanna, S. and Tan, W.-C. (2001). Why and where: a characterization of data provenance. *Proc. ICDT 2001*, LNCS 1973, pp. 316–330. https://doi.org/10.1007/3-540-44503-X_20
- Chapman, A. and Jagadish, H. V. (2009). Why not? *Proc. ACM SIGMOD 2009*, pp. 523–534. https://doi.org/10.1145/1559845.1559901
- Cheney, J., Chiticariu, L. and Tan, W.-C. (2009). Provenance in databases: why, how, and where. *Foundations and Trends in Databases* 1(4):379–474. https://doi.org/10.1561/1900000006
- Clark, K. L. (1978). Negation as failure. In Gallaire and Minker (eds.), *Logic and Data Bases*, Plenum, pp. 293–322. https://doi.org/10.1007/978-1-4684-3384-5_11
- Cui, Y., Widom, J. and Wiener, J. L. (2000). Tracing the lineage of view data in a warehousing environment. *ACM TODS* 25(2):179–227. https://doi.org/10.1145/357775.357777
- de Kleer, J. (1986). An assumption-based TMS. *Artificial Intelligence* 28(2):127–162.
- DeTreville, J. (2002). Binder, a logic-based security language. *Proc. IEEE S&P 2002*, pp. 105–113.
- Deutch, D., Milo, T., Roy, S. and Tannen, V. (2014). Circuits for Datalog provenance. *Proc. ICDT 2014*, pp. 201–212. https://openproceedings.org/ICDT/2014/paper_36.pdf
- Doyle, J. (1979). A truth maintenance system. *Artificial Intelligence* 12(3):231–272.
- Dung, P. M. (1995). On the acceptability of arguments and its fundamental role in nonmonotonic reasoning, logic programming and n-person games. *Artificial Intelligence* 77(2):321–357.
- Etzioni, O., Golden, K. and Weld, D. S. (1997). Sound and efficient closed-world reasoning for planning. *Artificial Intelligence* 89(1–2):113–148.
- Foster, J. N., Green, T. J. and Tannen, V. (2008). Annotated XML: queries and provenance. *Proc. PODS 2008*, pp. 271–280. https://doi.org/10.1145/1376916.1376954
- Gelfond, M. and Lifschitz, V. (1988). The stable model semantics for logic programming. *Proc. ICLP/SLP 1988*, MIT Press, pp. 1070–1080.
- Gordon, T. F., Prakken, H. and Walton, D. (2007). The Carneades model of argument and burden of proof. *Artificial Intelligence* 171(10–15):875–896. https://doi.org/10.1016/j.artint.2007.04.010
- Governatori, G. and Rotolo, A. (2010). Changing legal systems: legal abrogations and annulments in Defeasible Logic. *Logic Journal of the IGPL* 18(1):157–194. https://doi.org/10.1093/jigpal/jzp075
- Green, T. J., Huang, S. S., Loo, B. T. and Zhou, W. (2013). Datalog and recursive query processing. *Foundations and Trends in Databases* 5(2):105–195. https://doi.org/10.1561/1900000017
- Green, T. J., Ives, Z. G. and Tannen, V. (2009). Reconcilable differences. *Proc. ICDT 2009*; journal version *Theory of Computing Systems* 49(2), 2011.
- Green, T. J., Karvounarakis, G., Ives, Z. G. and Tannen, V. (2007). Update exchange with mappings and provenance. *Proc. VLDB 2007*.
- Green, T. J., Karvounarakis, G. and Tannen, V. (2007). Provenance semirings. *Proc. PODS 2007*, pp. 31–40. https://doi.org/10.1145/1265530.1265535
- Gupta, A., Mumick, I. S. and Subrahmanian, V. S. (1993). Maintaining views incrementally. *Proc. ACM SIGMOD 1993*, pp. 157–166. https://doi.org/10.1145/170035.170066
- Hashmi, M., Governatori, G., Lam, H.-P. and Wynn, M. T. (2018). Are we done with business process compliance: state of the art and challenges ahead. *Knowledge and Information Systems* 57(1):79–133. https://doi.org/10.1007/s10115-017-1142-1
- Imieliński, T. and Lipski, W. (1984). Incomplete information in relational databases. *Journal of the ACM* 31(4):761–791.
- Jensen, C. S., Clifford, J., Gadia, S. K., Segev, A. and Snodgrass, R. T. (1992). A glossary of temporal database concepts. *SIGMOD Record* 21(3):35–43. https://doi.org/10.1145/140979.140996
- Jensen, C. S. and Dyreson, C. E. (eds.) (1998). The consensus glossary of temporal database concepts, February 1998 version. In *Temporal Databases: Research and Practice*, LNCS 1399, Springer, pp. 367–405.
- Kifer, M. and Subrahmanian, V. S. (1992). Theory of generalized annotated logic programming and its applications. *Journal of Logic Programming* 12(4):335–367.
- Konev, B., Walther, D. and Wolter, F. (2008). The logical difference problem for description logic terminologies. *Proc. IJCAR 2008*, LNCS 5195, pp. 259–274.
- Kowalski, R. and Sergot, M. (1986). A logic-based calculus of events. *New Generation Computing* 4(1):67–95. https://doi.org/10.1007/BF03037383
- Kulkarni, K. and Michels, J.-E. (2012). Temporal features in SQL:2011. *SIGMOD Record* 41(3):34–43. https://doi.org/10.1145/2380776.2380786
- Lawsky, S. B. (2017). A logic for statutes. *Florida Tax Review* 21(1):60–.
- Leith, P. (1986). Fundamental errors in legal logic programming. *The Computer Journal* 29(6):545–552.
- McSherry, F., Murray, D. G., Isaacs, R. and Isard, M. (2013). Differential dataflow. *Proc. CIDR 2013*.
- Merigoux, D., Chataing, N. and Protzenko, J. (2021). Catala: a programming language for the law. *Proc. ACM Program. Lang.* 5(ICFP), article 77. https://doi.org/10.1145/3473582
- Motik, B., Nenov, Y., Piro, R. and Horrocks, I. (2015). Incremental update of Datalog materialisation: the Backward/Forward algorithm. *Proc. AAAI 2015*, pp. 1560–1568.
- Motik, B., Nenov, Y., Piro, R. and Horrocks, I. (2019). Maintenance of Datalog materialisations revisited. *Artificial Intelligence* 269:76–136. https://doi.org/10.1016/j.artint.2018.12.004
- Palmirani, M., Governatori, G. and Contissa, G. (2011). Modelling temporal legal rules. *Proc. ICAIL 2011*, pp. 131–135. https://doi.org/10.1145/2018358.2018378
- Prakken, H. and Sartor, G. (2015). Law and logic: a review from an argumentation perspective. *Artificial Intelligence* 227:214–245. https://doi.org/10.1016/j.artint.2015.06.005
- Razniewski, S. and Nutt, W. (2011). Completeness of queries over incomplete databases. *PVLDB* 4(11):749–760.
- Regulation (EEC, Euratom) No 1182/71 of the Council of 3 June 1971 determining the rules applicable to periods, dates and time limits. OJ L 124, 8.6.1971, p. 1. CELEX 31971R1182.
- Reiter, R. (1978). On closed world data bases. In Gallaire and Minker (eds.), *Logic and Data Bases*, Plenum, pp. 55–76. Technical-report text: UBC TR 77-16.
- Sergot, M. J., Sadri, F., Kowalski, R. A., Kriwaczek, F., Hammond, P. and Cory, H. T. (1986). The British Nationality Act as a logic program. *Communications of the ACM* 29(5):370–386. https://doi.org/10.1145/5689.5920
- Shmueli, O. (1993). Equivalence of Datalog queries is undecidable. *Journal of Logic Programming* 15(3):231–241.
- Van Gelder, A., Ross, K. A. and Schlipf, J. S. (1991). The well-founded semantics for general logic programs. *Journal of the ACM* 38(3):620–650. https://doi.org/10.1145/116825.116838
- Wałęga, P. A., Cuenca Grau, B., Kaminski, M. and Kostylev, E. V. (2019). DatalogMTL: computational complexity and expressive power. *Proc. IJCAI 2019*, paper 261. https://doi.org/10.24963/ijcai.2019/261
