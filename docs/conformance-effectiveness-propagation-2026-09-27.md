# Conformance and effectiveness: what the research changed in the packs, the scenarios and the guidance

Date: 2026-09-27. **AI-generated, human-directed record.** The propagation of `docs/accessibility-conformance-effectiveness-2026-09-27.md` into the places where this repository authors standards knowledge and exercises it: the packs and their guidance, the scenario methodology, the executable scenarios, and the reconnaissance, audit and inquiry guidance. Nothing in `src/` changed. No concept kind, modality, relation kind, licence ceiling, score or standing propagation was added. The blind experiment that preceded the changes is `docs/conformance-effectiveness-experiment-01-2026-09-27.md`.

## 1. What was inspected first

The four packs and their 44 cases, the pack README, the four normative fixture files (119 fixtures over one world), the reconnaissance, audit and inquiry guidance, the twenty-one pack drafts under `docs/packs/`, the corpus's precedents and sources, and the forward example, against four hypotheses the research supports and three overstatements it names:

- D1 requirement satisfied is not the purpose it supports demonstrated;
- D2 evidence demonstrates what it read, not every proposition it is drawn on;
- D3 an observed sample is not a population claim;
- D4 a relation from a requirement to an outcome (supports, contributes to, prerequisite for) carries no standing.

**Where the material was already right, and was not rewritten.** The DORA 24(6) reading takes the act ("a test was conducted") and sets "appropriate" aside (`packs/dora/pack.json`, interpretation of 24(6)); the 28(3) second-subparagraph reading keeps "documented" apart from "correctly classified"; every population case counts examined members and reads the rest as not examined, capped by the register's own completeness claim; the stage 2 fixtures say that a covered window is not a requirement that holds and that a document never covers as demonstrated; the audit skill already said a document is "written down, not done"; the reconnaissance method already said a rule beside a practice is not a conflict; the pack drafts for requirements verification, quality management, risk management, audit, statistical inference and reliability each state one of D1 to D4 in their own domain's words. The 2025/301 pack's rule that a binding only caps the requirement it binds is D4 in the one place the pack format has a relation.

**Where the material accidentally encouraged an overstatement.**

| place | overstatement | what was done |
| --- | --- | --- |
| `tests/normative/world.ts` (E-LOG-SAMPLE, a sample of 200 decisions, supports "writes a log entry for every scoring decision"; asserted DEMONSTRATED in `repairs.test.ts` and `normative.test.ts`) | O3, in the frozen suite | Exposed here, not changed: the stage 2 suite is frozen (`docs/normative-sources-stage-2-closure-2026-09-25.md`). The correct construction is now a scenario in `tests/packs/boundaries.test.ts` (sample observed, population unknown). Whether to reword the fixture's proposition to the scope its evidence covers is the owner's; the readings would not change. |
| `.agents/skills/audit/SKILL.md`, "a sample ... demonstrates, and only then is the proposition DEMONSTRATED", with the population in a note | O3 | Reworded: demonstrates the items sampled; the population proposition is separate and stays UNSUPPORTED or CLAIMED until a procedure that licenses the step is recorded. |
| `.agents/skills/reconnaissance/method.md`, the licence table with nothing on how far a test reaches | O1 at the root | Two paragraphs added: a licence is the artefact's, what it bears on is yours; state an observation at the scope observed. The SEARCH kind is named as the one asymmetry the machinery already carries. |
| `packs/witness/halden.json` T06 (a contract extract as OBSERVATION supporting the practice "processes on Halden's behalf") | O1 of the Q60 shape | Not changed: the condition's declared settler keeps it unsettled on the extract alone, which is the machinery's answer. Recorded in the witness README and the GDPR pack notes as the construction it is. |
| `packs/witness/halden.json` T15 (a hosting failover test read as a test of the application) | O1, minor | Not changed; noted for the owner. The 24(6) note now says what the leaf reads. |
| `tests/normative/repairs.test.ts:145-149` (one test read COVERED throughout a year because the request's author listed it so) | O1 over time | Not changed (frozen). The qualification already says the coverage each observation claims is the author's, unchecked. |
| `docs/inquiry/example/audit.json` (P-RECORDED, "recorded ... during April to June", DEMONSTRATED on a sample of twenty; found by the independent review, not by the first inspection, which omitted the inquiry witnesses) | O3, in an unfrozen witness the audit skill routes to as its shape | Repaired: P-RECORDED reworded to the eighteen of twenty sampled; P-RECORDED-PERIOD added for the period, UNSUPPORTED, with an answer sentence that says the reconciliation would show it; both witnesses regenerated (`npm run inquiry:write`). |

No case in any pack folds an outcome leaf into a conformance term, and no case records a conflict between a rule and an outcome (O2 not found). No pack reads an effectiveness provision at all: DORA 11 and 25 to 27, GDPR 25, 32 and 35 and NIS 2 Article 21 are listed in each pack's "not read" section, so D1 is held by omission, and the packs' one testing provision reads an act.

## 2. What changed

### 2.1 Executable scenarios

Two files, eighteen scenarios, each with the scenario card in its describe (section 2.2). Every world is a resilience, contract, register, code-search or privacy-notice world; none is an accessibility world.

`tests/packs/boundaries.test.ts`, over the Halden world through the frozen machinery:

1. **Requirement demonstrated, outcome contradicted.** DORA 24(6) reads the test conducted (member DEMONSTRATED); the same test report contradicts the failover having met its objective (CONTRADICTED); preparedness, the purpose Article 24(1) states, is UNSUPPORTED; no conflict; the evaluation rests on neither and reads byte-identically with and without them. Motivated by the research's Case A; generalised through DORA's own purpose sentence.
2. **Requirement contradicted, practice observed.** The audit-rights clause amended away (30(3)(e)(i) CONTRADICTED) beside an audit performed (DEMONSTRATED); no conflict; and the wrong move, bearing the audit report on the clause, shown not to work because a contradiction is never weighed away. Motivated by Case D; generalised through the contract and audit world.
3. **A check whose pass is weaker than its fail.** A clean vulnerability scan (DORA Article 25(1) names scans among the tests) demonstrates the clean scan; the property it was run for is UNSUPPORTED; a later scan with a finding contradicts it whatever the clean scan supported. The wrong move, bearing the clean scan on the property, is asserted as a LIMITATION: it reads DEMONSTRATED, and the assertion will fail if a licence ceiling is ever built. Motivated by the ACT Rules Format's asymmetry (G1); the independent non-accessibility example is the scan, and the repository's own SEARCH licence is the executable precedent (section 3).
4. **Sample observed, population unknown.** Three register rows examined (DEMONSTRATED) beside "every arrangement is documented" (UNSUPPORTED); the wrong move asserted as a LIMITATION (a quantified statement on a sample's evidence reads DEMONSTRATED, the blind repeat's N3); and the construction that does not overstate: five members examined, seven not, the population UNSUPPORTED and capped by the register's own completeness claim. Motivated by G3 and by WAI's "cannot be generalized"; generalised through the register.
5. **The same fact under a binding requirement and an informative outcome.** The test conducted is a leaf of DORA 24(6) and, beside it, the subject of an informative framework reading (NIST CSF 2.0 ID.IM-02, a DOMAIN proposition with no expectation payload); the evaluation is byte-identical, the fact has one shape and one id, the framework's reading stands ASSERTED on its own evidence. Motivated by the research's finding that purpose is a role relative to a source (EN 301 549 clause 4 against Directive 2019/882 Annex I section VII); generalised through a regulation and a framework.

`tests/reconnaissance/boundaries.test.ts`, over pure reconnaissance models:

6. **A requirement supports an outcome, and no standing crosses.** The yearly plan-test requirement (ASSERTED by the article), the test performed (DEMONSTRATED), the relation between requirement and recovery outcome (DEMONSTRATED at high confidence: the article's purpose sentence and a sector exercise comparison report, which is evidence about the relation across organisations and about no one organisation's recovery), the outcome UNSUPPORTED; a change to the requirement reaches the outcome concept through the relation (impact) and lifts nothing (standing). ENABLES is used as the nearest relation and the proposition's note says the source's own word. As first written, the relation was demonstrated by an exercise log, which reads the outcome's referent and not the relation; the independent review caught the misdrawn bearing (P1-2) and it was replaced. Motivated by D4 and E4; generalised through continuity.
7. **No evidence kind is graded by pass against fail.** A search by name suggests (SUSPECTED) and by references over a delimited set is a reading of what is built (INFERRED), a grading by enumeration method that `reachability.test.ts` already states and that is restated here for the contrast; a test that reports only failures, run clean, demonstrates whatever it is drawn on (LIMITATION, G1). As first written, this record and the reconnaissance method called the search grading "the one asymmetry the machinery already carries", which was wrong: `declares` is the licence of an unreached built artefact, and a search is graded by how it enumerated, not by what it found (review P1-1; corrected in both places).
8. **An observation of a panel at the scope observed.** Twelve panel members answered correctly (DEMONSTRATED); "the notice is understood by an average member of the intended audience", in the transparency guidance's own words, UNSUPPORTED, or CLAIMED on the researcher's word; the wrong move asserted as a LIMITATION (G3). Motivated by G3; generalised through WP260's user-panel recommendation.

### 2.2 Scenario methodology

`.agents/skills/semantic-modeling/examples/scenario-design.md` gains one section, "The scenario card": for a scenario that reads evidence, the propositions and their referents; the evidence and what its kind licenses; the expected independent standings; the relation, if any; the forcing sentence; the forbidden inference; whether a `Conflict` should exist; the nearby wrong model, asserted as a LIMITATION where the machinery does not refuse it. The section says which two items carry the value and that the card is not a form. Both new files carry the card in every describe. The pack README says a case's `shows` names the inference it does not license where a nearby wrong construction exists. No field was added to the case format.

### 2.3 Guidance

- `.agents/skills/reconnaissance/method.md`: "A licence is the artefact's; what the artefact bears on is yours" and "State an observation at the scope observed", between the standing table and the paragraph on declarations. The first names the SEARCH kind as the one asymmetry already mechanical, and points at the limitation scenarios. The second names the population construction as the one to prefer when members can be enumerated.
- `.agents/skills/audit/SKILL.md`: the sample sentence reworded to the scope observed; two paragraphs added, "A test that reports only failures establishes nothing on a pass" (in the audit tradition's words: test of design against test of operating effectiveness) and "A requirement's purpose is another proposition" (in the sources' words: "for the purpose of assessing preparedness", "to demonstrate compliance").
- `.agents/skills/inquiry/method.md`: the "evidence (audit)" row now says the DEMONSTRATED standing is for the proposition that says what the artefact covered, and a wider proposition is a second one the same artefact does not lift.

### 2.4 Packs

- `packs/README.md`: a section "What a leaf reads, and what it does not", the four boundaries in the sources' words (DORA 24(1), GDPR 28(3)(h)), with the two the machinery cannot enforce named as such and the population construction named as the one to use.
- `packs/dora/README.md`, Article 24(6): "Purpose, not read", quoting Article 24(1)'s purpose and saying which world propositions the leaf does not read; the pack format has no relation from a provision to its purpose, and the note is the pack's record of it.
- `packs/gdpr/README.md`, Article 28(3)(h): "Purpose, not read", the same for "to demonstrate compliance" and "allow for and contribute to audits", and the clause-9 extract named as the Q60 construction it is.
- `packs/witness/README.md`: "What an extract demonstrates".

No pack.json, case or world file changed. The packs' readings are byte-identical; `npm run mutate:packs` was not re-run because no semantic reading changed. The purpose sentences are prose in the READMEs rather than knowledge records in the packs, and the choice is stated: a knowledge record (`K-24-1`, with its excerpt and retrieval date) is the format's native carrier and would have given the DORA 24(1) quotation the backing it lacks in the catalog and the pack (review P1-4); it was not added because no expectation reads 24(1), and adding a DOMAIN proposition to a pack that nothing reads would change the pack's composition for a sentence. The README quotation was shortened to the words the research note quotes and attributed to that reading; the next pack that reads Article 24 should add the record.

## 3. Which changes rest on independent, non-accessibility evidence

| distinction | accessibility source | independent source or precedent | where it is now exercised |
| --- | --- | --- | --- |
| a pass weaker than a fail (G1) | ACT Rules Format 1.1, 4.4.1.1 | ISA 200's evidence "persuasive rather than conclusive" (catalog reading); JCGM 106's consumer's risk on a conformity decision (catalog reading); DORA 25(1)'s scans (read 2026-09-27, research note section 14). No evidence kind in the machinery is graded by pass against fail; the SEARCH kind is graded by enumeration method, which is a different asymmetry | scenarios 3 and 7; audit skill |
| sample against population (G3) | WAI "cannot be generalized" | EDPB 05/2020 example 12 and WP260 paragraph 25 (a panel is one way to test intelligibility); the register population construction already in the packs | scenarios 4 and 8; audit skill; reconnaissance method |
| requirement against purpose (D1, D4) | EN 301 549 Annex B "support", primary or secondary | DORA 24(1) purpose sentence; GDPR 28(3)(h) "to demonstrate compliance"; ISAE 3402 design against operating effectiveness; SP 800-53A implemented, operating, producing the outcome (catalog reading already says the standings lack the third) | scenarios 1, 2 and 6; pack notes; audit skill |
| purpose as a role relative to a source | EN 301 549 clause 4 informative against Directive 2019/882 Annex I VII binding | NIST SP 800-63B (one source's outcome is another's requirement); DORA 24(6) beside NIST CSF 2.0 ID.IM-02 | scenario 5; pack README; Q61 |

Every rule written into guidance is exercised by at least one non-accessibility scenario. "Exercised", not "witnessed": all eighteen scenarios were designed on one day by one author to exercise the rules, which makes them one family and not independent evidence (principle 7), and the catalog readings in the middle column are what an institution says, never a witness. The accessibility case itself is exercised only in the experiment's evidence pack, outside the repository, and in the research note's worked cases.

## 4. What remains research-only

- The nine claim shapes and six relations of the research note's section 5 are not vocabulary anywhere; the guidance uses the sources' words and the model's existing kinds.
- The three-legged split (implemented correctly, operating as intended, producing the desired outcome) is stated in the audit skill in the audit tradition's words and is not a type.
- WCAG 3.0's assertion (a dated, attributed claim about a procedure) is not modelled; a procedural assertion is documentation that asserts, which the model already reads.
- Evaluator reliability (Brajnik's seventy to seventy-six percent) has no carrier; corroboration still counts licences.
- The presumption of conformity between a harmonised standard and a directive (PRESUMES_CONFORMITY, named and not built) stays not built.

## 5. Candidate model changes deliberately not implemented

| candidate | status | reason |
| --- | --- | --- |
| E3, a bearing-level licence ceiling | not built | the blind experiment found neither derivation drawing the automated pass onto a criterion; the current reading of the overdrawn bearing is asserted in three scenarios as a LIMITATION. As the research note designs E3 (an optional field defaulting to the kind's licence) those assertions would not change, since the overdrawn bearings carry no field; only a mandatory or inferred ceiling would change them, and that is where it would show (review P1-3). A repeat with the artefact's reading note removed is the falsification still owed |
| E4, a named DOMAIN relation for support | not built | one accessibility source names it; DORA 24(1) states a purpose but no relation; scenario 6 shows the nearest existing relation carries impact without standing; recorded as Q61 |
| E5, POPULATION, TASK, CONTEXT, OUTCOME kinds | refused | no consumer; the scope is carried by the sentence and the population construction, and scenario 5 shows the same fact needs no second shape when its role changes |
| E6, an effectiveness modality | refused | the cross-pack review's reason, and Q61's finding that purpose is a role |
| E7, a stored aggregate | refused | 2018/1523's three statuses and WCAG-EM's optional score would be derived readings naming their rule; nothing to store |
| standing propagation across a support relation | refused | scenario 6 is the executable statement that reach is impact and not standing |
| rewording the frozen fixture E-LOG-SAMPLE | not done | frozen suite; owner's decision; exposed in section 1 |

## 6. Open questions

**Q61, registered.** A provision's purpose is a role relative to a source, not a kind of proposition; what relation, if any, carries it. Exposed by the accessibility research (the same functional statement informative in one instrument and binding in another) and by the DORA and CSF pair in scenario 5. Registered in `corpus/open-questions.md` with who could settle it.

**Narrowed, not new.** Q60 (one artefact, several epistemic uses) gains its independent non-normative witness in the negative: two blind agents kept the automated run's bearing on what the run reported without any second record or licence, and the T06 construction is recorded as the shape Q60 describes, held by a settler. Q58 (who may settle what) gains a second-domain witness: both agents made a criterion reading, said so in a note, and routed it to the evaluator, which is the honest form of a move the machinery cannot see. Q49 and Q57 (population with coverage; class against instance) are exercised by scenario 4 and unchanged.

## 7. Validation and independent review

- `npx vitest run tests/packs/boundaries.test.ts tests/reconnaissance/boundaries.test.ts`: 18 passed on the first run; 19 after the review's repairs (one scenario added).
- `npm run check` after the first pass: 51 files, 666 tests, green; the packs, the corpus index and every worked example read as before. The final run after the review's repairs is recorded at the end of this section.
- Two mutations were added on the review's finding that the one guarantee the new files add was in no manifest: `R-BOUND-1` in `mutations/reconnaissance.json` (standing crosses a relation: a supporting bearing on a RELATIONSHIP counts for a STATEMENT about its end) and `N-BOUND-1` in `mutations/normative.json` (`restsOn` and the digest no longer scoped to what was read). The normative manifest now holds 87 entries against the 86 the stage 2 closure recorded; the module is unchanged.

**Independent review.** A session with no part in the changes reviewed them adversarially, ran the tests, and applied four hand mutations to a scratch copy (digest scope, an unbound member read as demonstrated, standing crossing a relation, a contradiction weighed away): each was killed by the new files alone, and the third by nothing else in the suite. Its verdict: the research result is preserved, nothing should be reverted, and four things needed correcting before the records are relied on. All four, and the P2 items, were repaired the same day:

| finding | repair |
| --- | --- |
| P1-1: the reconnaissance method called the SEARCH grading "the one asymmetry the machinery already carries"; `declares` belongs to an unreached artefact, and a search is graded by enumeration, not by what it found | sentence rewritten in the method; scenario 7 retitled and its card corrected; sections 2.1 and 3 of this record corrected |
| P1-2: scenario 6 demonstrated the support relation with an exercise log, which reads the outcome's referent, the very overreach the guidance forbids | the log replaced by a sector exercise comparison report, evidence about the relation across organisations; the outcome stays UNSUPPORTED |
| P1-3: the LIMITATION assertions were said to "announce" E3, but E3 as designed (optional, defaulting to the kind's licence) would not change them; scenario 4's limitation was mislabelled N3 | comments and section 5 reworded to "asserts the current reading; changes only under a mandatory or inferred ceiling"; relabelled G3 with the reason N3 does not reach a free-standing statement |
| P1-4: the DORA 24(1) quotation had no catalog or pack backing, exceeded what the research note quotes, and sat beside a "not read" list naming 24(1) | shortened to the note's words and attributed to the reading of 2026-09-27 in every place it appears; the not-read status stated; the prose-against-record choice recorded in section 2.4; DORA 25(1) marked as a paraphrase from the same reading |
| P1-5: the experiment's scoring missed an overstatement both derivations committed (an evaluator's pass grades lifted to DEMONSTRATED through the OBSERVATION kind), scored (ii) clean for derivation b without saying why its conflict does not count, and missed the session bearing on "every function" | a fourth scored row and three notes added to the experiment record's section 3; its result restated |
| P2-1: scenario 4's completeness cap was decoration (seven unsupported members decide the reading) | a scenario added with every member examined, where the cap is the deciding term (population ASSERTED) |
| P2-2: the audit skill's own worked example held the sample-as-period construction the reworded skill forbids | `docs/inquiry/example/audit.json` repaired and both witnesses regenerated; the first inspection's omission of the inquiry witnesses recorded in section 1 |
| P2-3: the CSF ID.IM-02 excerpt was truncated and cited to a catalog entry without the line | excerpt completed and its provenance stated |
| P2-4: the audit skill imported "test of design" and "operating effectiveness" for a split they do not name | sentence dropped |
| P2-5: the same rule stated in seven places on one load path | the DORA and GDPR pack notes shortened to point at the pack README; the skills keep one statement each |
| P2-6: no manifest entry, mutation suites not re-run | two entries added; both suites re-run (results below) |
| P2-7: "witness" used for designed scenarios and catalog readings | "exercised by" in sections 3 and 8, with the reason |
| P3-1: Q61's title asserted its conclusion and did not cite Q50 | retitled as a question; Q50 named as its neighbour |
| P3-3: the method's limitation named only by the research note's label | spelled out in the method; the note cited as source only |
| P3-4: "the binder checks the leaf's subject" | corrected to the machinery's `buildTerm` |

Not repaired, by choice: P3-2 (a few assertions restate fixture data beside the ones that test; they document the card and cost nothing); the review's Q6 notes on blindness are carried into the experiment record's section 1 as limits of the experiment.

**Final runs.** Recorded after the mutation suites completed: see the last lines of this section.

## 8. Whole-corpus questions, answered

- **Can a future agent distinguish conformance from observed effectiveness without being told about accessibility?** The two blind derivations did, before any of these changes, from the reconnaissance skill alone. The changes make the discipline explicit in the guidance and executable in eight scenarios whose worlds are continuity, contracts, registers, scans, code searches and privacy notices.
- **Do scenarios test non-propagation rather than document it?** Scenario 6 asserts that a demonstrated support relation lifts nothing and that propagation reaches without lifting; scenarios 1, 2 and 5 assert byte-identical evaluations and untouched `restsOn`.
- **Is evidence scoped to what it establishes?** The guidance now says so in three places, and scenarios 3, 4, 7 and 8 assert both the correct reading and, as limitations, the reading the machinery gives the overstated bearing.
- **Are sample and population boundaries visible?** Scenario 4 shows both constructions; the audit skill and the reconnaissance method say which to use; the frozen fixture that blurs them is exposed for the owner.
- **Can the same proposition occupy different normative roles in different sources?** Scenario 5, with one id and one shape.
- **Are heterogeneous standings preserved instead of collapsed?** Every scenario ends in two or three different standings side by side and asserts no conflict.
- **Has accessibility-specific semantics entered the core methodology?** No term from WCAG, EN 301 549, ISO 9241-11 or the research note's claim shapes appears in any skill, pack or test; the accessibility material is cited as the discovery source and nowhere else.
