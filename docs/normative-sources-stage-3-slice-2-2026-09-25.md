# Stage 3, second slice: a relation across packs, a parameter bound by another source, and the proposal for a second witness

Date: 2026-09-25. Subject: the slice after the first stage 3 checkpoint (`docs/normative-sources-stage-3-checkpoint-2026-09-25.md`), by the owner's instruction of the same day: two owner decisions recorded, NIS 2 Article 23(4) read only far enough to be the other end of the relation DORA Article 1(2) sources, Regulation (EU) 2025/301 read only far enough to bind the parameter DORA Article 19(4)(a) leaves open, the cross-pack properties proved over four packs, and no further provision. Then the proposal for a second organisational witness family and for one non-normative artefact witness. Nothing in `src/` changed. Reconnaissance is unchanged. Stage 3 stops here for review.

## 1. The owner's decisions, recorded

**Decision 1, evaluation-dependent applicability.** GDPR Article 33(1), second sentence, stays classified NEW_GAP and outside the GDPR pack. Recorded as **Q59** in `corpus/open-questions.md`: no reopening of stage 2, no evaluation-to-evaluation condition, no canonical "late" proposition, no pack-local derivation; one provision is not enough evidence to promote anything; an independent witness must force the same need. The slice watched for one and found the nearest shape in Regulation 2025/301 Article 5(3) (section 4).

**Decision 2, one artefact, several epistemic uses.** Recorded as **Q60** against the reconnaissance vocabulary: reconnaissance is not modified; no artefact is duplicated to obtain two uses; evidence identity is not weakened; an independent non-normative witness is sought before any change (section 8). The Halden world keeps saying less rather than faking the representation.

## 2. Sources read

| source | provisions read on EUR-Lex, 2026-09-25 | not read |
| --- | --- | --- |
| Directive (EU) 2022/2555 (NIS 2), OJ L 333, p. 80, CELEX 32022L2555 | Articles 3(1), 4(1) to (3), 23(1), 23(3), 23(4), 41; recital 28 | the national transposing statutes; the Commission's guidelines under Article 4(3), which one EUR-Lex search did not find; Articles 21, 23(2), (5), (6); Annexes I and II |
| Commission Delegated Regulation (EU) 2025/301, OJ L 2025/301 of 20.2.2025, CELEX 32025R0301 | the title, Article 1 in part, Article 5 in full, the entry-into-force clause | Articles 2 to 4 and 6 onward; the templates |
| Regulation (EU) 2022/2554 (DORA) | Article 1(2) re-read; 19(4) and 20(a)(ii) re-read | |

The interpretation notes were written before the data: `packs/nis2/README.md`, `packs/eu-2025-301/README.md`, and the relation's `interpretation` field in `packs/dora/pack.json`.

## 3. Part A: DORA Article 1(2) over NIS 2 Article 23(4)(a)

**What the sources say.** DORA Article 1(2): for financial entities identified as essential or important under national rules transposing NIS 2 Article 3, DORA "shall be considered a sector-specific Union legal act for the purposes of Article 4 of that Directive". NIS 2 Article 4(1): where a sector-specific act requires such entities to notify significant incidents with at least equivalent effect, "the relevant provisions of this Directive, including the provisions on supervision and enforcement laid down in Chapter VII, shall not apply to such entities". Article 4(2)(b) defines equivalence for notification against Article 23(1) to (6). Recital 28 names DORA as that act for financial entities and says its major-incident reporting "should apply instead". Article 23(4)(a): an early warning within 24 hours of becoming aware of a significant incident.

**The NIS 2 slice.** One expectation, 23(4)(a), subject the occurrence, matter `incident-first-notification` shared with DORA 19(4)(a), conditions: identified as essential or important (the authority settles), the occurrence classified significant under 23(3) (the entity's incident manager settles); requirement the early warning; WITHIN 24 hours from awareness under the named rule. Classified CLEAN_WITH_QUALIFICATION: the Directive binds through national law and TRANSPOSES is not built, so every reading is of the Directive's text; the window's start has no standing (Q52). The pack holds Article 4(1) and 4(2)(b) as its own reading of the mechanism and no relation.

**Is PREVAILS the faithful representation?** The source says "shall not apply"; the frozen machinery reads a PREVAILS relation as one applying expectation displacing another on one matter, the displaced evaluation keeping its own applicability word with `priority.displacedBy` naming the displacer and a sentence naming the relation, its source and the source's standing. That is the same fact from the evaluation's side, with two things less than the source, both stated: the relation is read only where DORA's own expectation applies, which matches Article 4(1)'s "require essential or important entities to" and is right; and DOES_NOT_APPLY is reserved for the expectation's own conditions, so the disapplication is in the priority reading and not in the applicability word. The alternative, making identification plus DORA's coverage an UNLESS condition of the NIS 2 expectation, would duplicate the relation inside the Directive's conditions and lose the sourced-relation shape. Classified **CLEAN_WITH_QUALIFICATION**; not NEW_GAP.

**Where it lives and what sources it.** In the DORA pack, by provenance: Article 1(2) is the deeming provision. `R-DORA-1-2`, PREVAILS, DORA 19(4)(a) over NIS 2 23(4)(a), sourced by the DORA pack's reading `dora.D-1-2` (ASSERTED by DORA's text and by the Directive's recital 28, whose knowledge record the DORA pack holds so that no anchor is held twice), one condition (identification, settled by the competent authority), settlers for the source the authority, in force from 17 January 2025. The relation is doubly conditional as the catalog said: identification is a condition on the relation; equivalence is an element of the sourcing proposition and rests on the two texts, the Commission's guidelines not having been read. The NIS 2 pack does not duplicate it, and neither pack's data names the other's identifiers except the relation's other end (a test greps for it).

**Results.** `packs/nis2/conformance/23-4.json`, `packs/witness/cases/cross-nis2.json` and `tests/packs/relations.test.ts`:

| variant | reading |
| --- | --- |
| NIS 2 alone | UNDETERMINED (identification and classification unknown), the early warning UNSUPPORTED, the window NOT_COVERED; with the national register's extract, APPLIES_UNSETTLED and the early warning COVERED by the CSIRT's acknowledgement; with the authority's acceptance, APPLIES |
| DORA alone | as at the first checkpoint; the relation is withheld and named by the binder |
| both, no relation | a conflict on the matter, reported and never resolved |
| both, relation applicable | NIS 2 `displacedBy: [EV-DORA-19]`, DORA `prevailsOver: [EV-NIS-23]`, no conflict; both rest on the relation, its source and the identification |
| relation source unsupported | withheld ("UNSUPPORTED and not accepted"), conflict, `unsettled: [R-DORA-1-2]` |
| relation source contradicted | withheld ("which is contradicted"), conflict |
| relation outside its period | absent; conflict with "the PREVAILS relations between them in this record are none" |
| relation condition unsettled | the register demonstrates the identification, the authority has not settled it: NIS 2 APPLIES_UNSETTLED, the relation withheld ("depends on T-IDENTIFIED, not met"), conflict |
| pack order | one canonical output |

The relation changes the normative reading and no canonical fact: the world's standings are identical with the relation applied, withheld and absent (`tests/packs/architecture.test.ts`, property 3).

**A finding: the matter is shared vocabulary.** Two packs are rivals only where their expectations name one matter, and a matter is a string neither pack owns. DORA's initial notification and NIS 2's early warning now share `incident-first-notification`, and every matter is listed in `packs/organisation/vocabulary.json` with the packs using it, checked by a seam test. The GDPR breach notification stays its own matter, a different duty to a different authority, and no source read orders it.

## 4. Part B: Regulation 2025/301 Article 5(1)(a) over DORA Article 19(4)(a)

**That it genuinely specifies.** DORA 19(4): the initial notification "within the time limits to be laid down in accordance with Article 20, first paragraph, point (a), point (ii)"; 20(a)(ii): technical standards "determine the time limits for the initial notification". Regulation 2025/301 is adopted under Article 20 and its Article 5(1) names Article 19(4)(a): "(a) for the initial report: as early as possible, but in any case, within four hours from the classification of the ICT-related incident as a major ICT-related incident and no later than 24 hours from the moment the financial entity has become aware". The DORA pack carried `initial-notification-time-limit` open before this pack existed; nothing was invented.

**Representation.** A pack `eu-2025-301` with no expectation and one SPECIFIES relation: the DORA expectation, the parameter, the value in the source's words, the sourcing proposition (ASSERTED by the knowledge record), source and edition, in force from 12 March 2025 (the twentieth day after publication on 20 February 2025, the day boundary a recorded choice). No catalog entry exists for the act; the pack's `source.catalogNote` names the DORA entry that records it as related material, the seam test checks that, and an entry is for the catalog's owner to add. No ParameterBinding record, no calculation, no normalisation.

**Results.** `packs/eu-2025-301/conformance/5-1.json` and `tests/packs/relations.test.ts`:

| variant | reading |
| --- | --- |
| open parameter, no specifying source | UNBOUND with its closure (the first checkpoint's case) |
| one accepted specification, the notification demonstrated by the authority's acknowledgement | BOUND at ASSERTED; the requirement DEMONSTRATED on its leaf and read ASSERTED through the binding (R1); the value compared by nothing |
| specification outside its period: read as at 1 February 2025 | DORA APPLIES and the parameter UNBOUND, because the standard was not yet in force; the closure names the moment. Between 17 January and 12 March 2025 the parameter was open in law as in the record |
| unsupported specification | BOUND at UNSUPPORTED, the requirement capped at UNSUPPORTED (previous review 2.6, as designed) |
| contradicted specification | CONTESTED, not applied, the requirement read without it |
| two identical specifications | CONFLICT, "bound 2 ways" (previous review 2.11, still a limitation: the machinery compares nothing) |
| two different specifications, the standard and the subject's own policy at "24 hours" | CONFLICT; two values to the machinery, which compares literally; no normalisation performed or proposed |
| pack order | one canonical output |

The specification changes the DORA parameter reading and nothing in the target world (property 4); removing the pack leaves the DORA expectation intact and its parameter open (property 6).

**Article 5(3), examined for Q59.** "Financial entities that are unable to submit ... within the time limits ... shall inform the competent authority ... no later than the respective time limits ... and shall explain the reasons for the delay." It is the nearest shape to GDPR 33(1), second sentence, and not the same need: its trigger is the entity's inability, a fact it can know before the limit, and its deadline is that same limit; it does not condition on whether the first expectation's window was met. Held as a proposition, not built. **Q59 received no independent witness in this slice.**

## 5. The binder: what changed and why

The instruction allowed a binder change only where the generic binding contract was demonstrably insufficient, and asked for the smallest binder-specific problem otherwise. The contract was insufficient in one place: a pack that holds a relation whose other end is another pack's expectation could not be composed alone, because the frozen module refuses a relation naming an expectation it does not hold (stage 1, N10, shown by the first checkpoint's witness test). Two generic additions, no regime branch (property 10 greps for the names and for any derivation):

1. A relation a pack holds is passed to the machinery only when every expectation it names is among the composed ones, and is otherwise listed as withheld with the key it names. A pack stands alone; a relation between two packs is read only when both are read; nothing is silently dropped.
2. A PREVAILS relation's conditions are names of the pack's condition templates, bound by the case as an expectation's conditions are (`relations` on the case). A case that composes a relation with conditions and leaves one unbound is refused, even when no request reads the matter, because the frozen module builds every relation it is given.

Also: a pack's `source` may carry a `catalogNote` where no catalog entry exists under its id (section 4). The seam checks moved with it.

## 6. The cross-pack architecture, over four packs

`tests/packs/architecture.test.ts`, all held: (1) DORA, GDPR and NIS 2 read one world with one set of standings under every composition; (2) no pack holds a copy of any organisational concept, fact or evidence; (3) the relation is data, not a mutation of canonical facts; (4) the specification changes the parameter reading and not the world; (5) removing NIS 2 leaves the DORA and GDPR evaluations byte-identical; (6) removing 2025/301 leaves the DORA expectation intact and its parameter open; (7) four packs in either order give one canonical output, with the DORA reading bound and prevailing at once; (8) every evidence id and every anchor at a revision is held once; (9) no pack prefix on any world id; (10) the binder is regime-neutral and derives nothing.

## 7. Findings, limitations and gaps

- **No new gap.** Both capabilities the slice was to exercise are expressed by the frozen surface: PREVAILS works, SPECIFIES works, Halden remains one world, stage 2 remains frozen.
- **Q59** (evaluation-dependent applicability): no independent witness; Regulation 2025/301 Article 5(3) examined and set aside (section 4).
- **Q60** (one artefact, several uses): no independent witness in this slice; neither NIS 2 nor 2025/301 read an artefact for two uses. The non-normative candidate is in section 8.
- **KNOWN_LIMITATION, transposition.** NIS 2 binds through national law; TRANSPOSES is not built and no statute was read; every NIS 2 reading is of the Directive's text and says so.
- **KNOWN_LIMITATION, "shall not apply" as displacement.** The disapplication is in the priority reading, not in the applicability word (section 3).
- **KNOWN_LIMITATION, literal values.** Two identical specifications conflict; a policy's "24 hours" and the standard's sentence are two values (previous review 2.11).
- **Relation period unobservable in cases.** A mutation dropping the relation's period of force is in the manifest only if a case observes it; the only moment at which it would matter (between 18 October 2024 and 17 January 2025) is one at which DORA is not in force, so no case observes it, and the mutation was not added to chase a count.
- **The relation's equivalence element rests on the two texts.** The Commission's Article 4 guidelines were not read; `dora.D-1-2` says what DORA 1(2) and NIS 2's recital 28 say, and a case contradicting it withholds the ordering.

## 8. Validation

| check | result |
| --- | --- |
| `tests/packs/` (four corpora, 43 cases; the cross-pack properties over two and over four packs; the relation and specification variants; the seams; the witnesses) | 95 tests, all passing |
| `npm run mutate:packs` | 28 mutations: the first checkpoint's 18 and ten for this slice (a wrong NIS 2 point, the relation naming the wrong pair, the direction reversed, the relation without its identification condition, SPECIFIES on the wrong expectation and on a parameter not left open, an unsupported specification, a NIS 2 proposition about the organisation, a regime branch in the binder, a withheld relation passed anyway) |
| `npm run mutate:normative` | 86 mutations, all dead: the frozen suite as frozen |
| `npm run check` | green: 48 test files, 629 tests, corpus, catalog, recon, scenario and inquiry current |
| the freeze | `src/normative/normative.ts`, `period.ts`, `index.ts` and `mutations/normative.json` byte-identical to the first checkpoint (SHA-256 prefixes ab89dc9d721a716a, ceb482540ba39542, f31155ddc101127d, 0c7c7b68e44a2acb); the file time of `normative.ts` moved because the mutation harness rewrites and restores it in place, its content did not; `src/reconnaissance/model.ts` untouched, file time 2026-09-19 |

## 9. Proposal: the second organisational witness family

**Why not another Halden.** Halden is a regulated financial entity whose every reading turns on an authorisation, a register and a supervisory authority; its shape (one entity, one provider, one agreement, three systems, two records, one occurrence) was designed around DORA and the GDPR. A second family is worth something only where the packs and the world are composed for the first time by somebody who did not design them for each other, over an organisation whose shape the packs did not anticipate.

**The candidate: a synthetic manufacturer.** Derived from the shared vocabulary and from what the packs forced, not from the instruction's list: every concept below is a Party, an Agreement, a Service, a System, an Operation, an Occurrence or a Record, and the two candidates stage 1 proposed (a function; a policy or programme) appear only where an expectation would range over them.

- **Parties.** A manufacturer of industrial pumps in one member state (medium-sized, 420 employees: in NIS 2's manufacturing sector by Annex II and above the medium-size ceiling, so identification is the authority's question, not a payment authorisation); a maintenance-service provider that remotely monitors the plant's machines under an agreement; an ERP vendor hosting the planning system; a payroll bureau processing employee data.
- **Agreements.** The remote-monitoring agreement (an ICT service supporting production; it processes operators' identity in machine logs, so it is read as a processor relationship too); the ERP hosting agreement; the payroll agreement.
- **Systems.** The MES on the plant network; the hosted ERP; a production line's machine controllers; a monitoring gateway operated by the provider.
- **Operations on data.** Operator shift records; payroll; machine-log analytics that names operators.
- **Occurrence.** A ransomware event on the plant network that halts the line for a day and exposes the shift records: NIS 2 classifies it (significant), the GDPR classifies it (a breach), DORA does not reach it at all (no financial entity), which is the reading the first family cannot produce.
- **Records.** A maintenance log, a register of ICT suppliers kept for the NIS 2 supply-chain measure, a record of processing activities, machine logs.
- **Functions.** Production planning and line control, classified by the plant as critical for continuity: the first place an expectation would range over a function as subject, and the witness for stage 1's proposed concept.

**How it differs structurally from Halden.** No financial authorisation and no DORA: the NIS 2 pack reads a manufacturer directly and the DORA pack must read nothing (a pack that applies to nothing is the composability test Halden cannot run). Identification is by sector and size under national law, not by a licence. The provider's agreement is read as an ICT service by NIS 2 (Article 21(2)(d), not yet in the pack) and as processing by the GDPR, over machine logs rather than a customer application. The occurrence is on the operational-technology side, with a machine log as the primary artefact. Two operations on data with different controllers (payroll through a bureau; logs through the monitoring provider). The world is built by a different author, from a two-page operational story written first, and the packs are composed over it without a change to any pack: any change a pack needs is the finding.

**What it would test.** Whether the four packs compose over a world they were not designed for; whether the vocabulary's kinds suffice or a Function must enter; whether NIS 2's supply-chain measure and the GDPR's processor reading share the agreement the way DORA and the GDPR share G-2031; whether "a pack applies to nothing here" reads cleanly; and, connecting to the project's planning trajectory, whether the same world can later carry the forward machinery's stories (`src/scenario`) about production planning, so that one synthetic manufacturer serves both the normative and the forward witnesses.

**Not built here.** The instruction asks for a proposal; no file of the second family exists.

## 10. Proposal: the non-normative artefact witness for Q60

**The candidate.** One machine log of one production line, kept by the line controller, over one shift in which the line stopped twice. The reconnaissance question, with no regime: what does the log license?

- *What the log records.* "The controller's log holds 412 entries for the shift, with two STOP events at 09:41 and 13:07": a proposition about the record's content, which reading the log demonstrates.
- *What happened on the line.* "The line stopped twice during the shift": a proposition about the machine's behaviour, for which the log is evidence. Whether it demonstrates it depends on what the log is: a controller's own event log is an OBSERVATION of the machine's behaviour (demonstrates); an operator's shift notebook, which also says the line stopped twice, is a person's word (claims).
- *The test.* Record the log once, as the factory requires. Bear it on both propositions. If the record's kind is OBSERVATION, the first proposition is demonstrated and so is the second, which is right for a controller log and wrong for a notebook. Now replace the artefact by the notebook: TESTIMONY, and the first proposition ("the notebook holds an entry saying the line stopped twice") reads CLAIMED, which understates what reading a notebook shows about the notebook. Saying less (bear the notebook only on the proposition about its content, with the kind DOCUMENTATION) loses the second proposition, which is the one an engineer asks about.
- *Why it is independent.* No regime, no expectation, no settler; the first family's instance (a record of processing activities read for its content and for the roles it records) and this one share nothing but the shape: one artefact, a proposition about its content, a proposition about the world it records.
- *What would settle it.* Whether a reviewer building this world can say what they need with one record per artefact and one kind per record. If yes, Q60 closes with a documented rule (a proposition about a record is distinct from the facts the record states, and a record's kind is chosen for the world-facing use). If no, the owner chooses between a licence per bearing and a second record about the same artefact under a distinct role.

**Not built here**, and reconnaissance is not modified.

## 11. Recommendation

1. The owner reads sections 3 and 5: the PREVAILS reading of "shall not apply" and the two binder additions are the only judgement calls in this slice.
2. Build the second witness family (section 9) by another author from a story written first, and run the four packs over it unchanged; every change a pack needs is a finding.
3. Run the non-normative artefact witness (section 10) inside that world, since its machine log is already there; then decide Q60.
4. Add a catalog entry for Regulation (EU) 2025/301 when the catalog's owner is not mid-edit; the pack will need only its `catalogNote` removed.
5. No further provision in any pack until the second family has been read.

Stage 3 stops here for review.

## Appendix: the run

Run after this record's data was final, in sequence: `npx vitest run tests/packs`, 6 files, 95 tests, all passing; `npm run mutate:packs`, 28 mutations, 0 survived, 0 no-ops; `npm run mutate:normative`, 86 mutations, 0 survived, 0 no-ops; `npm run check`, 48 test files, 629 tests, green. A mutation dropping the relation's period of force was tried and survived, because no case can observe it (section 7); it was removed rather than kept for the count.
