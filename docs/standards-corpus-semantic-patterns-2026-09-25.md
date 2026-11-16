# What the standards corpus teaches about semantic patterns

Date: 2026-09-25. **AI-generated, human-directed research record.** Documentation and research only. This record introduces no primitive, changes no implementation or pack, promotes no precedent and settles no registered open question. Its accompanying repository change is its registration in `AGENTS.md`.

## 1. Finding and scope

**SYNTHESIS. The corpus is strongest as a collection of limits on inference: what a record, measurement, decision, certification, procedure or observed outcome does—and does not—license someone to conclude.** This is an interpretation of the held material, not a statement made by any one source. It is supported especially by the cases where a seemingly reasonable inference is expressly restricted: necessary representations are not sufficient audit evidence; authenticity does not establish the truth of content; a confidence procedure's coverage does not supply the probability of its realized interval; conformity with a chain-of-custody framework does not itself support a product claim.

The question is what the completed standards/assurance corpus teaches about recurring semantic structures across domains. This is neither a compliance framework nor an ontology, catalog summary, primitive proposal or replacement for the cross-pack reviews. The nine names below are provisional ways to retrieve engineering knowledge. None is claimed universal.

The governing methodological distinction is:

```text
recurrence       -> potential reuse
                 != irreducibility
irreducibility   != foundational placement
```

A named composition can be a successful reusable semantic pattern. Adding no primitive is a positive result when the composition preserves the relevant distinctions. This follows the [ontology-engineering literature assessment, sections 1, 3 and 10](ontology-engineering-literature-assessment-2026-09-25.md), whose recommendations remain proposals rather than automatically adopted method.

### Corpus and selection effects

At this reading, the [catalog index, Holdings and Research depth](../catalog/INDEX.md) records 203 entries, 201 lineage identifiers, 88 full and 115 partial readings, 70 entries whose normative text could not be read, and 83 entries cited by no pack. These categories overlap: partial readings are not an additional population beside inaccessible normative texts. A full research-depth flag also does not erase a specific unread annex, supplement, edition or related document.

The [register](../catalog/register.md), including its opening explanation and Coverage section, records what was investigated and why material is absent. Completion means the planned backlog was disposed of, including explicit inability to obtain material; it does not mean every original was read. The [assurance wave, “The leftover backlog is finished” and tradition closures](assurance-corpus-wave-2026-09-18.md) records that completion. Its dated earlier findings are historical states, not automatically current totals.

The sample grew from twenty opinionated packs and their neighbours, with additional directed investigations. Audit and assurance receive unusually detailed treatment. Publicly accessible legal and professional texts are easier to examine than many commercial standards. Some entries provide full arguments; others provide only publisher scope statements. This is a purposeful, uneven engineering sample, not a representative sample of all domains. “Explains most” below means a useful qualitative compression of its dominant relationships, not a measured percentage of coded passages.

### Evidence layers and reading protocol

| Label | Meaning in this record | What it does not establish |
| --- | --- | --- |
| **SOURCE** | A retained quotation or clause-specific paraphrase of the named source, within the entry's reading limits | Truth of the source's theory, current applicability, or a universal semantic rule |
| **REPOSITORY INTERPRETATION** | A catalog semantic reading, convergence finding, precedent or assessment | Source wording or an additional independent witness |
| **EXECUTABLE WITNESS** | An identified fixture or scenario, with the behaviour its assertions or recorded run establish | Independent discovery when designed to exercise the distinction |
| **SYNTHESIS** | This record's comparison across sources and cases | An adopted model change or a proof of irreducibility |

Source entries remain the closest held evidence for source claims. A paragraph labelled SOURCE SUMMARY can still contain the catalog author's inference; where an anchor is a paraphrase rather than retained wording, this record says so. Short quotations below reproduce the entry's retained quotation, not a fresh retrieval of the external original. Source references resolve to entries, with provision and section locators supplied in the text; exact quotations additionally give entry line numbers as inspected on this date. Those line numbers are historical locators and may move; the named provision remains the semantic anchor.

The preceding corpus analysis screened all 203 entries and read selected clause-bearing passages more deeply. It reconstructed transmission before assessing recurrence, recorded a first nine-pattern map, and only then reopened the cross-pack reviews and inspected implementation for composition. It was **not blind**: part of the adversarial review had been read during the earlier literature task, and repository guidance described both reviews. The first map's names were scoped force, criteria and decisions, evidence with limited reach, allocated responsibility, records and referents, change against a retained baseline, time-relative readings, aggregation and coverage, and feedback under alternatives. The sections below refine those names without claiming a fresh independent derivation.

For this durable record, relevant source entries, precedents, literature/design records, stage records and reviews were re-read. Implementation comparisons are a second pass, after the corpus analysis; their placement beside each pattern is for the reader's convenience. No primary sources were newly acquired, no new witness was built, and no test suite was rerun. Existing test code was inspected; run outcomes quoted by other records remain **reported outcomes**, not this task's test results. The external labs behind `corpus/` were not rerun or re-extracted.

## 2. Ancestry before recurrence

```text
203 source entries != 203 independent semantic witnesses
```

**SYNTHESIS.** Most catalog lineage identifiers distinguish a publication series or work, not an intellectual origin. `related_sources` is also a neighbourhood relation, not a proof of derivation. A useful analysis asks which precise definition, rule, template or argument travelled, rather than treating an entire issuer as either independent or dependent.

| Transmission family | Closest held evidence | Consequence for this analysis |
| --- | --- | --- |
| ISO 9000 and management-system inheritance | [ISO 9000][S31], normative-reference and terminology sections; [ISO 9001][S32], Source fact and Semantic reading; the latter's limited access must be retained | Shared terms and harmonized management-system structure are inherited evidence. Similar headings are particularly weak convergence evidence |
| ISO 9001 → AS9100 / IATF | [AS9100D][S33], publisher rationale, Source fact lines 49–67; [IATF 16949][S34], Foreword as modified by sanctioned interpretation | Neither full standard was obtained. Public publisher/issuer material nevertheless establishes the ISO 9001 base; it does not license claims about every inherited clause |
| IAASB / ISA / INTOSAI | [ISSAI 200][S35], paragraph 4 and Source summary; [ISA 600][S09], cross-references and definitions | Application material over ISAs is not rediscovery of the ISA structure. Individual ISA documents remain useful for differences within that family |
| JCGM → JCGM 106 → ILAC G8 | [JCGM 106][S03], normative references and clauses 3/8; [ILAC G8][S04], clause 1, Source fact line 65 | ILAC identifies JCGM 106 as its primary reference. The matching acceptance/tolerance distinction is one transmitted account, not two discoveries |
| IEC → regional/national adoption | [IEC 62368-1][S36], edition/adoption facts; [IEC 61000-4-15][S06], regional identity and scope | Adoption supplies jurisdictional or publication relationships. Different identifiers and amendment streams do not themselves establish different semantic origins |
| Records-management and archival traditions | [ISO 23081-1][S37], borrowed definitions and ISO 15489 framework; [Duranti 1997][S10] and [Duranti diplomatics][S11] | Shared vocabulary and authorship connect some apparent corroborations. ISO metadata transmission and diplomatics are not asserted to be one historically complete lineage |
| Legislation → interpretive guidance | [EDPB 07/2020][S38], relationship to GDPR and prior guidance | Interpretation can clarify or contest a legal distinction. Repeating the legislation is not a new origin of that distinction |
| Statistical authors and frameworks | [Greenland et al.][S39], authors and argument; [Morey][S22], Neyman discussion; [Gelman and Loken][S23], own earlier work; wave's statistics closure | Count arguments and shared assumptions, not papers. Shared participation in a debate is not proof of identical conclusions either |

Two rules follow: **adoption is not rediscovery; citation is not identity.** Adoption can confer force without inventing the adopted semantics. Conversely, a borrowed definition can be modified, narrowed or used for a different purpose; an attribution is not a licence to merge meanings.

This is a bounded transmission reconstruction, not a complete genealogy. Across audit, metrology, archives, legal evidence, supply-chain specification and safety reasoning, use **“no shared derivation identified”** where that is all the held material establishes. Even different professional bodies may share an upstream source. The pattern sections do not convert lack of an identified connection into proof of historical independence.

Likely ancestry artifacts include repeated ISO management-system clauses, audit documentation and assurance formulations within IAASB and its adopters, the JCGM/ILAC acceptance vocabulary, regional repetitions of IEC scope, and repeated archival definitions within an author or standards network. These remain useful patterns **inside** their families. Their recurrence cannot alone establish cross-domain reuse.

## 3. How to read the pattern statuses

These are local research assessments, not additions to `corpus/vocabulary.md`:

- **EARNED_PATTERN:** a bounded reusable relationship supported in materially different source families, with no shared derivation identified for the particular comparison, and an explicit counterexample to the naive generalization. It need not have a general executable implementation.
- **CANDIDATE_PATTERN:** a promising structural correspondence whose shared semantics remain insufficiently tested.
- **SOURCE_FAMILY_PATTERN:** meaningful recurrence currently established only within a transmission family.
- **TOO_HETEROGENEOUS:** a useful question-generating grouping that should not yet be treated as one reusable semantic structure.

No status means primitive. A pattern's **Semantic Core composition** distinguishes faithfully expressible, expressible only in prose, expressible but not derivable, and confirmed limitation. These can coexist for different parts of one pattern. “Faithfully expressible” is bounded by the question named, not a claim that the source's entire theory is implemented.

### Dependencies and possible equivalences

**SYNTHESIS.** In the dominant assurance cases, a conclusion depends on scoped force, criteria, a procedure, relevant evidence, and population/time coverage. Allocated responsibility determines who can establish or contest particular inputs. Records preserve their identity and history. A later change can alter one dependency without replacing all the others. This is a dependency sketch, not a universal order of work: an archive can form a record before anyone knows its evidential use, and a statistical procedure's meaning can depend on executions that never occurred.

Some separately catalogued structures are worth comparing without merging. ISA 230's unfamiliar experienced reader and OAIS's Designated Community both make adequacy reader-relative [S15] [S13], but the former concerns reconstructing audit work and the latter preserving understandable information. A military deviation and an audit departure both retain a requirement while documenting a bounded alternative [S14] [S15], but their permission and responsibility rules differ. These are **candidate correspondences**. By contrast, the MIL handbook's deliberate merger of waiver processing into deviation processing is a source-declared equivalence with a stated reason, confined to that process. Similar shape, successful composition and source-declared equivalence are three different strengths of claim.

## 4. Pattern: Scoped force

### Problem

A text's existence, publication status and authority do not tell us whether it governs this subject for this purpose. A citation that omits its adopting instrument, edition or conditions can silently turn guidance into obligation or a new publication into an applicable rule.

### Structure

```text
instrument --adopts/references--> text at edition
     |                              |
 establishes conditions         governs subject/activity
     +------------- at a reading/effective time
```

**SYNTHESIS.** Force is a contextual relationship, not an intrinsic scalar quality of the document.

### Source anchors

- **SOURCE: FAA AC 20-174, recognition and precedence passages.** The circular recognizes ARP4754A at a named edition and calls its route “an acceptable means, but not the only means” ([S01], Source fact, line 68). The catalog read the three-page circular fully, not the purchased SAE practice. The entry distinguishes the recognized edition from the publisher's later edition. This establishes a recognition relationship, not knowledge of the practice's full contents.
- **SOURCE: FAA AC 20-115D, paragraph on voluntary use.** “you must follow it in all applicable respects” ([S02], Source fact, line 61) limits the freedom after choosing this means. Partial reading; the recognized DO-178C material was not read. This is a within-family refinement, not a second independent origin.
- **SOURCE: Rome I, Articles 1–3 and 24.** The retained clause-based summary identifies an instrument selecting applicable law, including a law outside participating states, while excluding specified matters. It does not itself supply every substantive contractual obligation. [S07] is marked full; the claim here concerns those retained provisions, not advice on a live dispute.

### Repository interpretation

The [catalog applicability model, Four verdicts](../catalog/applicability-model.md#the-four-verdicts) keeps relevance, possible applicability and specialist determination apart. The [normative-sources design, sections 4–6](normative-sources-as-semantic-models-2026-09-24.md) separates source expectation, target facts, applicability and evaluation. These are repository interpretations and constructions. The source evidence supports the separation; it does not dictate those four verdict names.

### Executable witnesses

The designed shared Halden world and [cross-pack relation tests](../tests/packs/relations.test.ts) exercise displacing one regime and binding another source's open parameter. The [second Stage 3 slice, sections 3–4](normative-sources-stage-3-slice-2-2026-09-25.md) records that NIS 2 disapplication is represented in priority rather than the applicability word, with that qualification retained. These tests were designed around the machinery; they do not independently establish the source reading. No Rome I or FAA executable witness was identified.

### Boundary / counterexample

Publication is not applicability; withdrawal by a publisher does not alone decide an adoption's legal or institutional effect. Conversely, the FAA material does not establish that every voluntary route must be adopted all-or-nothing. Scope selection, permission to tailor and excluded clauses must come from the particular instrument. Choice-of-law selection is not an ordinary requirement evaluation.

### Semantic Core composition

**Faithfully expressible within the existing evaluator:** provision at edition + expectation + force period + target conditions + sourced `PREVAILS`/`SPECIFIES` relationships. **Expressible but not derivable:** whether an adoption instrument has validly conferred force. **Confirmed limitation:** national transposition and general adoption semantics are not implemented by merely recording those relationships. The narrower five limitations are catalogued in section 17.

### Status

**EARNED_PATTERN**, limited to contextual force and selection. No universal adoption algorithm is inferred.

### Questions exposed

What survives replacement of the referenced publication? Does the instrument select text, recognize equivalence, impose a duty or choose another legal system? Which edition change alters the governed subject's obligations?

## 5. Pattern: Criteria-mediated decisions

### Problem

The measured or observed state, the requirement and the decision are easily collapsed into one pass/fail field. That loses why the result follows and who supplied the decision rule.

### Structure

```text
observation + criterion + decision rule + context
                         |
                      conclusion --has--> consequences
```

**SYNTHESIS.** A conclusion is a reading under a rule, not simply the observation renamed.

### Source anchors

- **SOURCE: JCGM 106, clauses 3.3.5, 3.3.9 and 8.** The entry's clause-specific paraphrase distinguishes permissible property values, the tolerance interval, from acceptable measured values, the acceptance interval. It records guard bands and allocation of false-acceptance/false-rejection risk. [S03] is full; its stated scope assumes a single scalar property and the specified measurement framework.
- **SOURCE: ILAC G8, clauses 2 and 6–7.** The decision rule must be selected and, where applicable, agreed with the customer; mandated rules are a different case. Clause 2 quotes ISO/IEC 17025's relevant requirements. [S04] is full and explicitly derived from JCGM 106. It corroborates operational use within the family, not independent discovery.
- **SOURCE: ISA 320, paragraphs 2–6 and A4–A8.** The retained account locates materiality in the reporting framework and professional judgment. Nature and circumstances can make small amounts material; example percentages are starting points rather than fixed universal cuts. [S05] is full, from the held handbook text.

### Repository interpretation

The [collisions page, acceptance and materiality](../catalog/collisions.md) distinguishes measured-value acceptance from assent, and different materiality uses. JCGM's and ISA 320's Semantic reading sections both interpret the gap between a criterion and its application. This synthesis does not equate professional judgment with a metrological decision function.

### Executable witnesses

[Normative tests](../tests/normative/normative.test.ts) and [pack conformance tests](../tests/packs/conformance.test.ts) exercise requirement readings and parameters. They are designed fixtures and do not calculate measurement uncertainty or audit materiality. A fixture showing `UNBOUND` is evidence that the input is missing, not that the eventual value was chosen competently.

### Boundary / counterexample

**SOURCE:** IEC 61000-4-15's public scope says, “It does not give tolerance limit values of flicker severity” ([S06], line 74). No requirements text was read; this negative scope statement is available without it. A measurement procedure therefore does not necessarily supply a decision threshold. ISA materiality supplies another boundary: contextual significance need not be reducible to a numerical cut.

### Semantic Core composition

**Faithfully expressible:** criterion as a DOMAIN proposition, facts as TARGET propositions, requirements as joint/alternative terms and a derived evaluation. **Expressible but not derivable:** selection of a suitable professional criterion or metrological uncertainty model. **Expressible only in prose unless domain code supplies it:** the mathematical procedure connecting an uncertain measurement to a conformity decision. These are distinct limits, not one absent `Threshold`.

### Status

**EARNED_PATTERN**, for separation of observation, criterion, rule and conclusion. The possible decision procedures are not one semantic calculus.

### Questions exposed

Which boundary belongs to the requirement and which to the decision? Can a criterion change while the observation stays fixed? What would demonstrate that the rule was appropriate, rather than merely followed?

## 6. Pattern: Evidence with limited reach

### Problem

A record can be genuine, required, relevant or reliable without being sufficient for the proposition someone wants to establish. Evidence needs a referent and a permitted use.

### Structure

```text
item --bears on--> proposition
  |                   |
origin/method       for a specified use
  +-------- limits on admissibility and sufficiency
```

### Source anchors

- **SOURCE: ISA 580, paragraphs 3–4, 17–20.** The retained paraphrase states that written representations are necessary audit evidence but are insufficient on their own for the matters addressed. Doubt about management integrity and refusal of specified representations have further consequences. [S08] is full. This is an audit rule, not a universal ranking of written material.
- **SOURCE: US Federal Rules of Evidence, rules 801, 803(7)/(10), 901 and their notes.** The retained passages distinguish an assertion's use for its truth from its having been made, and require conditions for evidencing absence through records or search. [S16] is partial: nine specified rules and related material were read, not the complete regime. No general claim about all admissibility law follows.
- **SOURCE: Duranti's 1997 conference statement.** Its argument distinguishes record formation from a subsequent evidential relationship. [S10] is a full reading of that conference statement, not the separate journal article sometimes cited under the archival-bond heading.

### Repository interpretation

The [claim/record precedent](../corpus/precedents/claim-vs-record-of-assertion.md) and [authority-bounded-by-source-domain precedent](../corpus/precedents/authority-bounded-by-source-domain.md) separate an actor's assertion from what it establishes. Their Known limitations explicitly withhold a general conferred-authority account and flag the first-person standpoint. The [deductive-database record, F2 and F6–F8](deductive-database-precedents-2026-09-24.md) distinguishes epistemic standing from logical truth and notes that adding a contradicting bearing need not strengthen standing.

### Executable witnesses

The precedent reports `situation-room/failed-delivery` and `ledger-lab/i2-disputed-line`: contradicting a customer's closure or receipt claim is not denying that the report was made. Their mechanisms differ—standing versus attribution—and the precedent preserves Q2. Several Situation Room stories were designed around the kernel; no new independent count is asserted here. Current [coverage licence fixtures, B1](../tests/normative/blind-repairs.test.ts) show that a document can cover a window at ASSERTED rather than DEMONSTRATED. Those are designed regression cases, inspected rather than rerun.

### Boundary / counterexample

Mandatory evidence is not sufficient evidence. More items do not establish greater independence. An admissibility restriction is not the same thing as low factual reliability. Absence supports a negative only where the recording/search process and the proposition's scope justify it. No generic “evidence strength” number captures all these restrictions.

### Semantic Core composition

**Faithfully expressible:** separate propositions, evidence identities, bearings, licences, supports and contradictions. **Confirmed limitation:** one weak evidence artifact cannot obtain a content-specific stronger licence through an existing dedicated relation while preserving its weaker world-facing use. See L2. **Expressible but not derivable:** legal admissibility and ISA-specific sufficiency conditions.

### Status

**EARNED_PATTERN**, for proposition- and use-bounded evidential reach. Particular professional sufficiency rules remain source-family rules.

### Questions exposed

When must evidence be present although it can never settle the question? Can a conclusion lose entitlement without the underlying proposition becoming false? How should a finding about a source affect its other evidence?

## 7. Pattern: Allocated responsibility

### Problem

The party doing work, selecting criteria, judging results and remaining answerable need not be the same. Naming an actor does not establish their entitlement, and delegation does not necessarily remove the original responsibility.

### Structure

```text
activity/context --allocates function--> party
instrument       --authorizes---------> act/judgment
delegated work   --does not necessarily transfer--> responsibility
```

### Source anchors

- **SOURCE: ISO 22095, clause 4.2.** Its clause-specific summary identifies organizing, requirements setting, conformity assessment and implementing as four functions. [S12] is marked full, but Annex A was explicitly unread. The source does not require four separate organizations.
- **SOURCE: ISA 600, paragraphs 11 and 14.** The retained passages distinguish component work, group-auditor determination and retained responsibility; a component auditor belongs to the engagement team. [S09] is full. The component is selected for planning/performance and may be a function or activity, not just a legal entity.
- **SOURCE: ISO/IEC 17021-1, clause 3.4.** The certification-audit definition requires independence from the client and the parties relying on certification. [S17] is partial, with scope and definitions read but operative requirements outside the accessible extract. This is a multi-party constraint on assessment, not a universal organizational chart.

### Repository interpretation

The [placement precedent](../corpus/precedents/placement-requires-standing.md) is a narrower finance-local account; it explicitly has no witness outside finance. The [original cross-pack review, candidate D](cross-pack-semantic-review-2026-09-25.md) proposed a general settlement relation. The [adversarial review, Part B](cross-pack-semantic-review-adversarial-2026-09-25.md) found the promotion below threshold and exposed self-conferral. This synthesis preserves the recurring distinction without treating that proposal as established.

### Executable witnesses

The decision precedent reports `approval-outside-mandate`, where a decision, authority verdict and effect must remain separate. Its authority machinery remains domain-shaped. [Normative B4 fixtures](../tests/normative/blind-repairs.test.ts) exercise declared settlers on conditions/priority: an undeclared acceptance settles nothing in that reading. These are designed tests; they do not establish that the declaration itself was issued by an entitled party.

### Boundary / counterexample

Functions are not organizations. One party can perform several functions, while one function may require contributions from several parties. ISA component work also refutes a simple rule that responsibility follows whoever performed the task. A party's own assertion of a mandate cannot prove the mandate merely by naming itself as settler.

### Semantic Core composition

**Faithfully expressible:** actors as references, authority concepts, attributed propositions and context-specific relationships; reported acceptances remain distinct from evidence standing. **Expressible but not derivable:** allocation and delegation semantics beyond the selected domain rules. **Confirmed limitation:** general conferred entitlement to settle, L3. A declaration can be recorded without its validity being enforced.

### Status

**EARNED_PATTERN**, for separating function, performance, decision and responsibility. A generic authority system is not earned.

### Questions exposed

Which responsibility is retained after delegation? Who can establish the scope of an appointment? Independence from whom, in which engagement, for which judgment?

## 8. Pattern: Records and referents

### Problem

The carrier, its content, the record it constitutes and the world it describes are often treated as one object. The resulting shortcuts confuse authenticity, truth, identity and preservation.

### Structure

```text
carrier --represents--> record --contains--> assertion --about--> world
                         |
                 activity/context/other records
                         |
                 contributes to identity
```

The last relationship is a claim of the archival account, not a general definition adopted here.

### Source anchors

- **SOURCE: Duranti 1997, archival-bond passage.** “several identical documents become as many distinct records” ([S10], lines 77–79) anchors identity through a record's relationships, not only byte/content equality. Full conference statement; its theory is not treated as a neutral fact about every possible record system.
- **SOURCE: Duranti's diplomatics series, authentic-copy discussion.** The entry retains the distinction between authenticity of a copy and authenticity of the document copied, including a forgery. [S11] is partial; the six-article series was not read in its entirety. This is related ancestry to S10, not independent convergence.
- **SOURCE: FRE rules 801/901.** Their retained passages distinguish what an item is claimed to be from the truth of its assertions and the purpose for which a statement is offered. [S16] is a partial selected-rule reading. No shared derivation with the particular archival identity argument was identified, but the rules do not establish that identity argument themselves.
- **SOURCE: OAIS 2012, sections 2.2 and 3.1.** The held account distinguishes data objects, representation information and preservation information, with understandability relative to a Designated Community. [S13] is full via CCSDS's equivalent text; the edition is superseded. No claim is made about the replacement edition.

### Repository interpretation

The [claim/record precedent](../corpus/precedents/claim-vs-record-of-assertion.md) separates asserted content from the occurrence of assertion. The [cross-pack adversarial review, Part C](cross-pack-semantic-review-adversarial-2026-09-25.md) narrows the evidence-of-record problem to weakly licensed artifacts and rejects a proposed rule that could lift unrelated world facts. This does not resolve constitutive archival identity.

### Executable witnesses

The preceding claim scenarios are reported executable witnesses. The adversarial record reports notebook/controller-log probes and an attack on the proposed licence; these are designed probes, not a fresh blind replication. No executable witness of archival bond or OAIS understandability was identified. A file hash is not such a witness.

### Boundary / counterexample

An authentic record need not make a truthful assertion. An authentic copy can preserve an inauthentic original faithfully. Conversely, identical content need not identify the same record in the archival account. Preserving bits alone does not establish understandability to the selected community.

### Semantic Core composition

**Faithfully expressible:** separate RECORD and entity concepts, propositions about content and world, provenance and occurrence. **Confirmed limitation:** content-sensitive licensing for weak evidence, L2. **Expressible only in prose or domain code:** rules under which relationships constitute archival identity and representations remain understandable. No general claim/record class has been extracted merely because the precedent names one.

### Status

**EARNED_PATTERN** for separating record, assertion and referent; **SOURCE_FAMILY_PATTERN** for the archival-bond identity doctrine within that broader pattern.

### Questions exposed

Which relationships make this the record it is? What may change without changing that identity? What exactly does authentication establish, and for whose stated claim?

## 9. Pattern: Change against a retained baseline

### Problem

A later act may alter permission, current position, interpretation or applicability without making an earlier record false. Replacing everything with a current status loses which thing changed.

### Structure

```text
baseline/original -------- remains addressable
       ^
       | references
later act --changes specified effect--> units / period / current position
```

### Source anchors

- **SOURCE: MIL-HDBK-61A, section 6.3.** Its retained definition bounds a deviation by units or period, and says “a deviation does not effect a change to a configuration document” ([S14], Source fact, line 58). Section 6.3 was read fully; neighbouring sections only in outline, current publisher status not confirmed. The handbook itself says it is guidance, not a requirement.
- **SOURCE: ISA 230, paragraph 12.** The auditor documents departure from a relevant requirement, the reasons and how alternative procedures achieve its aim. [S15] is full, and its Source fact lines 79–83 anchor this exceptional case. This is not permission to omit any inconvenient requirement.
- **SOURCE: EPCIS 2.0, error-declaration account.** The retained clause-based summary distinguishes error declaration and corrective event references from the originally recorded event assertion. [S18] is full. It supplies a correction structure, not the military deviation's permission semantics.

### Repository interpretation

The [corrections-never-overwrite precedent](../corpus/precedents/corrections-never-overwrite.md) explicitly finds that a credit note does not fit correction: it withdraws no original claim, yet changes the current position. Its author-only correction rule also has a conferred-authority boundary. The original cross-pack review proposed DEPARTURE; the adversarial review found existing constructions sufficient. This synthesis preserves both results: a recurring retained-baseline problem, and no demonstrated need for that new relation.

### Executable witnesses

The precedent reports `supplier-eta-corrected` and `ledger-lab/i3-credit-note`; the latter is a negative witness against collapsing the two mechanisms. `i7-changed-terms` supplies another neighbour: a rule can be outranked for one obligation without being retired. [Remediation fixtures](../tests/reconnaissance/remediation-2026-09-25.test.ts) exercise the current derived rule-divergence reading. These regression fixtures were designed; the lab scenarios are reported through precedents, not rerun here.

### Boundary / counterexample

Exception, amendment, correction and deviation are not equivalent. The shared retained-reference shape does not determine what each changes. The MIL handbook deliberately merged waiver processing into deviation processing because the processing was identical; that is a source-specific equivalence, not authority to merge all departure vocabulary. A rule and a statement of nonperformance can both be true, so departure is not automatically contradiction.

### Semantic Core composition

**Faithfully expressible:** separate explicit rule and practice propositions, retained references, dated events, conditional exceptions and sourced priority. The shorthand descriptive rule can instead receive the narrowed divergence presentation where its prerequisites hold. **Expressible but not derivable:** the particular effects of a credit note, contractual amendment or authorized deviation without domain rules. No generic departure object is needed to preserve the distinction.

### Status

**EARNED_PATTERN**, as a question about what changes and what remains. The operations themselves are deliberately not unified.

### Questions exposed

Does the earlier statement remain true, applicable, enforceable or merely historically readable? Is a permission about the item, the rule or the act? Which actor can issue it and what survives its expiry?

## 10. Pattern: Time-relative readings

### Problem

A later report, effective rule or discovered fact can change today's reading without having been available to an earlier decision. One timestamp cannot answer all of occurrence, knowledge and effect.

### Structure

```text
occurrence time      capture/knowledge time      effective period
        \                    |                      /
                 reading at a named moment
```

### Source anchors

- **SOURCE: IAS 8, paragraph 5 and correction/estimate provisions.** The retained paraphrase distinguishes prior-period error from changed estimate partly by reliable information available, or reasonably obtainable, when statements were authorized. [S19] is full for the EU-endorsed text; the IFRS Foundation carrier was not read. The claim is about the held edition, not an assertion that its title or wording will remain current.
- **SOURCE: ISA 560, paragraphs 5–17.** Four dates and distinct response duties separate the period end, approval, auditor's report and issue. A fact becoming known later can trigger action without a continuing general duty to perform procedures. [S20] is full.
- **SOURCE: EPCIS, eventTime and recordTime.** The entry quotes eventTime as when the capturing application asserts the event occurred; recordTime concerns repository recording. [S18], Source summary around lines 103–110, full reading. It does not establish synchronization of every source clock.

### Repository interpretation

The [time precedent](../corpus/precedents/record-time-vs-occurrence-time.md) distinguishes world, knowledge and effect readings but explicitly records exact-time and shared-clock limitations. The [deductive-database record, temporal findings](deductive-database-precedents-2026-09-24.md) separates valid and transaction time and rejects assuming continuity merely because no end event was recorded.

### Executable witnesses

The precedent reports a later customer contradiction excluded from an earlier decision's knowledge, a later credit note excluded from an earlier ledger reading, and effective terms gated by what was then recorded. [Normative B2 and coverage tests](../tests/normative/blind-repairs.test.ts) compare rivals at one moment and preserve uncovered periods. These current tests are designed; they do not prove general bitemporal replay of every module.

### Boundary / counterexample

Later knowledge is not earlier knowledge. Nor does the presence of two timestamps provide the historical decision's full information set. The corpus's exact, synchronized instants do not cover uncertain dates or skewed clocks. IAS 8's reasonable-obtainability judgment is not computed by subtracting timestamps.

### Semantic Core composition

**Faithfully expressible:** occurrence/capture instants, provenance, event references, selected snapshots, force periods and evaluation moments. **Expressible but not generally derivable:** reconstructing all historically knowable information. **Confirmed limitation:** calendar-based civil deadlines are supplied under a named rule, not computed, L5.

### Status

**EARNED_PATTERN**, bounded by the temporal questions and clock assumptions stated. It is not a universal history engine.

### Questions exposed

Which time answers this question? Is the later information evidence of an earlier error or a genuine change? What information could reasonably have been obtained, and who decides that?

## 11. Pattern: Aggregation and coverage

### Problem

Inspecting every listed member is different from establishing that the list is complete, and both differ from understanding relationships among members. A population verdict cannot always be read from a list of member verdict labels.

### Structure

```text
enumeration --has completeness claim--> population
population --partitioned for purpose--> members
members + relationships + context --under aggregation rule--> conclusion
```

### Source anchors

- **SOURCE: ISA 705, paragraph 10.** The retained passage permits a disclaimer in extremely rare cases of interacting uncertainties despite sufficient appropriate evidence about each. [S21], Source fact lines 64–68, full reading. It concerns interaction and cumulative effect, not simply absent evidence.
- **SOURCE: ISO/IEC 17021-1, 3.12 note 1.** Several minor nonconformities on the same requirement or issue can demonstrate systemic failure and constitute a major nonconformity. [S17], Source fact lines 67–71. Definitions were accessible; the operative certification requirements were not read.
- **SOURCE: ISA 600, 14(b).** The group auditor determines components for planning and performing audit procedures. [S09], lines 56–60, full. It supplies an authored decomposition with a purpose, not a naturally given partition.

### Repository interpretation

The assurance wave's audit convergence item 2 and [S17]'s Semantic reading call this a set-level outcome “not a function of the member outcomes.” **This synthesis narrows that claim:** member verdict labels alone do not determine the conclusion. The cited cases do not show non-compositionality relative to all member facts, inter-member relationships and context. A richer composition might reproduce the conclusion exactly. The earlier wording is preserved in its own records, not silently replaced there.

### Executable witnesses

[Normative B3/B10](../tests/normative/blind-repairs.test.ts) and [closure N3](../tests/normative/closure.test.ts) refuse a member's claim standing for other members and cap population readings by completeness. They are designed tests of enumeration and evidence discipline. They do **not** execute ISA 705's interaction or infer a major finding from a pattern of minors. The [closure, sections 3–4](normative-sources-stage-2-closure-2026-09-25.md) separately preserves standing versus temporal coverage.

### Boundary / counterexample

Repeated deficiencies need not merely add severity. But the opposite extreme—every collection has an irreducible emergent status—is equally unsupported. Some requirements really are conjunctions over members; others depend on relations or aggregate quantities. The aggregation rule is part of the question, not something cardinality or the word “population” decides.

### Semantic Core composition

**Faithfully expressible:** enumerating evidence, completeness proposition, member-specific terms, joint/alternative reading and covered periods. **Expressible but not derivable:** professional interaction judgments, if recorded as their own propositions. **Expressible only in prose or domain machinery:** the additional rule connecting joint facts to that judgment. The evaluator's `weakest`/`strongest` machinery is not generic aggregation semantics.

### Status

**EARNED_PATTERN** for separating enumeration, completeness, members and collective conclusion; **CANDIDATE_PATTERN** for any proposed shared interaction mechanism.

### Questions exposed

What is the minimum extra information beyond member labels? Is the partition decision itself relevant to the result? Does a changed relationship alter the collective conclusion while every member label remains fixed?

## 12. Pattern: Procedures under alternatives and feedback

### Problem

An actual outcome or execution trace may omit the information that makes a procedure defensible: what it would have done on other observations, which question it was designed to answer, or how adaptation responds to conditions.

### Structure

```text
question + selection procedure + possible observations
                         |
                 selected actual execution -> outcome
                         ^                      |
                         +------ feedback ------+
```

This diagram collects related questions. It does not assert one common mechanism behind all three anchors.

### Source anchors

- **SOURCE: Gelman and Loken 2013, sections on testing regimes and data-dependent analysis.** The paper argues that multiple-comparison problems can occur without multiple analyses actually being performed: selection would differ for other data. [S23] is the full working paper; the related later published article was not obtained. The authors do not claim the criticized substantive hypotheses must be false.
- **SOURCE: Morey et al., confidence procedure and realized interval examples.** The paper distinguishes long-run properties of a random procedure from an observed interval and supplies four procedures in a worked problem. [S22] is full publisher text; supplement and code were not read. Its Bayesian preference is the authors' position, not this record's resolution of the inferential debate.
- **SOURCE: Safety-II white paper, comparison table and adaptation discussion.** The paper says Safety-I and Safety-II are complementary and argues that successful and failed outcomes can arise through the same adaptive processes. [S24] is full; it is not the unavailable later book. No shared derivation with the statistical arguments was identified, but that does not make the mechanisms equivalent.

### Repository interpretation

The [wave's statistics closure](assurance-corpus-wave-2026-09-18.md) identifies the unexecuted-alternatives issue. The [decision-at-the-time precedent](../corpus/precedents/decision-judged-at-the-time.md) separates choice, authority and effect, but its Known limitations do not claim statistical counterfactual semantics. Grouping these is this synthesis's question-generating move, not source-declared equivalence.

### Executable witnesses

The precedent reports a sound decision followed by a refused ERP command, and the designed [equipment-rental example](../examples/equipment-rental/) records a replacement decision separately from the changed reservation. It carries no general authority verdict. No held executed reproduction of Morey's procedures or forking-path selection was identified in the inspected Semantic Core tests. An observed-history replay would not by itself supply one.

### Boundary / counterexample

Successful outcome does not establish a sound decision process; failed outcome does not establish an unsound one. Preregistration is not a universal prohibition on exploration: Gelman and Loken explicitly discuss the need for exploratory work. Safety-II does not license all deviations. Statistical validity and organizational adaptability require different oracles.

### Semantic Core composition

**Faithfully expressible:** actual decisions, event histories, snapshots, domain actions and scenario outputs. **Expressible only in prose or domain code:** alternative selection procedures and feedback mechanisms. **Not established as derivable:** inferential properties over unobserved executions or a general causal account of adaptation. This is not a proof that a new primitive is required.

### Status

**TOO_HETEROGENEOUS** as one semantic pattern. Retained because its resistant cases expose useful omissions. Individual procedure/output and decision/outcome distinctions remain candidate reusable patterns.

### Questions exposed

Can identical actual traces warrant different readings because different procedures produced them? Which question did the procedure answer? What changes under feedback: the action, the model, the criterion or the question itself?

## 13. Thresholds and cuts are not one semantic thing

**SYNTHESIS.** A single field named threshold would hide structurally different boundaries.

| Case and closest evidence | Kind of boundary | Who or what establishes it | Consequence and limit |
| --- | --- | --- | --- |
| JCGM 106 / ILAC G8, clauses 3/8 and decision-rule guidance [S03] [S04] | Requirement interval versus decision boundary; sometimes a chosen guard band | Specification sets tolerance; prescribed or selected/agreed rule sets acceptance | A measured value can cross an acceptance boundary without that boundary being the physical requirement itself |
| ISA 320, 2–6 and A4–A8 [S05] | Contextual judgment, sometimes assisted by a chosen quantitative cut | Reporting framework and auditor judgment | A small amount can still be material; example percentages do not define a universally safe region |
| ISA 600, 14(b) [S09] | Purpose-specific partition/decomposition | Group auditor | Changes allocation and aggregation risk; components are not necessarily legal entities |
| ISO/IEC 17021-1, 3.12–3.13 [S17] | Definition applied through judgment | Source defines effect-on-capability distinction; assessment applies it | Major/minor is not simply magnitude; related minor findings can indicate systemic failure |
| Marx 2001 [S27], behavioural categories and disciplinary discussion | Overlapping categories plus a policy cut for response | Inherited social/legal categories; organizational disciplinary policy within its setting | Awareness, conduct and outcome are different axes; the categories do not partition all cases |
| IESBA 120.6 A3–A4 [S28] | Overlapping classification | Code supplies categories; professional judgment identifies threats | “one or more of the following categories” (entry lines 87–89) explicitly permits multiple memberships |
| NIST SP 800-53, selected OSCAL controls [S29] | Open parameter binding | Adopting organization, baseline or other governing instrument | An unbound frequency or retention period differs from a bound value that was not met |
| ISA 450 / ISA 600 communication relationship [S30] [S09] | Reporting filter | Source requirements and the recipient's specified scale | Clearly trivial, material and reportable are not one cut; omission from a report does not establish absence |

Reading limits matter here: Marx is a full reading of the 2001 four-category paper, not the later three-category scheme; IESBA is the held 2024 edition, marked superseded; NIST is a partial reading of twelve base controls from the OSCAL release, not all 324; S17 is definitions-only partial access. ISA 450's held reading supplies the clearly-trivial distinction, not a universal numerical filter.

**REPOSITORY INTERPRETATION.** The cross-pack review and remediation record already discuss partition versus overlap and definition versus chosen cut. This synthesis adds no generic field or type. Its narrower conclusion is the engineering question:

> What kind of boundary is this, who or what establishes it, and what consequence follows from crossing it?

## 14. Tempting generalizations the corpus does not support

These negative results are semantic knowledge even when they introduce no concept. SOURCE anchors are the cited entries; the “narrower claim” column is SYNTHESIS.

| Temptation | Why it looked plausible | Counterexample | Narrower defensible claim |
| --- | --- | --- | --- |
| More evidence → stronger conclusion | Corroboration often improves confidence | ISA 580's necessary-but-insufficient representations; doubt about the supplier of evidence [S08] | Additional evidence must be evaluated for its use, independence and possible contradiction; quantity alone is not sufficiency |
| Uncertainty → missing knowledge | Many assurance gaps are missing evidence | ISA 705 adequate evidence about interacting uncertainties [S21]; measurement uncertainty [S03] | Specify what is uncertain: outcome, model, measurement, evidence availability or interaction |
| Authenticity → truth | Authenticity checks often precede reliance | Authentic copy of an inauthentic document [S11]; FRE use/identity distinctions [S16] | Authenticity establishes the particular identity/fidelity claim tested, not every assertion's truth |
| Absence → non-occurrence | Operational records often capture expected events | FRE 803 record-absence conditions and search [S16] | Absence supports a negative only under a justified generating/searching scope |
| Repeated deficiencies → merely additive severity | Individual findings appear countable | Systemic failure from related minors, 17021-1 3.12 [S17] | Relations and capability effects may change the conclusion; counts alone may not |
| Taxonomy → partition | A UI enum encourages exactly one value | Marx overlap [S27]; IESBA 120.6 A3–A4 [S28] | Establish whether membership is exclusive, exhaustive, overlapping or independent across axes |
| Departure → contradiction | Documentation and practice appear to disagree | A retained requirement and an authorized deviation [S14]; rule/practice constructions in remediation | State the prescription separately from the actual behaviour; both sentences can be true |
| Traceability → physical continuity | Identity-preserved custody does follow material | ISO 22095 book and claim [S12] | State whether the flow is material, ownership, administrative record or entitlement |
| Official commentary → enacted rule | Official publication appears authoritative as a whole | FRE 301 note addresses a draft altered by Congress [S16] | Match the proposition to carrier, enactment state, edition and purpose |
| Member verdict labels → complete set-level conclusion | Conjunction works for many universal requirements | ISA 705 interactions [S21]; systemic classification [S17] | Determine whether additional relationships/context are needed; do not infer irreducibility from inadequate labels |

The last row corrects an overstrong reading in earlier convergence records. It does not claim all collective conclusions are computable from the facts presently recorded.

## 15. Ten resistant cases

These cases are the least well explained by the working vocabulary in a qualitative stress selection, not a numerical ranking over 203 entries. They are useful precisely because they reveal what the nine names omit. Existing source arguments and repository interpretations are distinguished below; every proposed executable witness is **future work, not built or run by this record**, and would be designed rather than independent discovery.

### R1. Arrow: collective choice

**SOURCE/access:** [S25] is partial and explicitly secondary: the monograph was not read; the retained account relies on the Stanford Encyclopedia and publisher material. It reports incompatible conditions on social-ranking aggregation with more than two alternatives. This record does not claim a checked proof from Arrow's primary text.

**What the patterns explain:** P2 locates the aggregation rule; P8 identifies rankings, population and collective conclusion. **What remains:** why the desired properties cannot all hold. **Closest machinery:** domain functions over a scenario's inputs and a derived projection, not the normative `weakest` operator. **Missing part:** counterfactual semantics and interaction effects, plus primary-proof evidence for the full theorem. **Useful witness:** enumerate a small preference-profile domain for one specified voting rule; retain profiles violating each claimed property. Passing a bounded check would not prove the theorem or its converse. A purported universal rule with no violation only inside that bound would count against the witness's adequacy, not refute the theorem.

### R2. Morey: confidence intervals

**SOURCE/access:** [S22], full main paper, unread supplement/code. Its examples separate a confidence procedure from one realized interval. The authors' critique and preference for another inferential approach remain their argument.

**What the patterns explain:** P2 separates observation, method and reading; P9 asks about alternatives. **What remains:** the sampling space, conditioning and permitted probability statement. **Closest machinery:** domain code and scenarios retaining procedure identity beside output. **Missing part:** derivation and counterfactual semantics. **Useful witness:** implement one of the paper's small procedures, compare repeated coverage with what can be said after observing its output, and refuse transfer of the percentage to an unsupported individual-case probability. The oracle must be the stated mathematical construction, not an agent's confidence label.

### R3. Gelman and Loken: forking paths

**SOURCE/access:** [S23], full 2013 working paper; related later article not obtained. The source argues that data-dependent choice can affect inference without multiple analyses actually having occurred.

**What the patterns explain:** P9 identifies procedure selection; P3 limits the resulting inference. **What remains:** what would have been selected under other observations. **Closest machinery:** two domain procedures with the same actual scenario trace. **Missing part:** counterfactual semantics. **Useful witness:** hold actual data and reported result fixed, vary the selection function over other datasets, then compare the procedures' error behaviour on a specified finite domain. If the purportedly different procedures are extensionally identical on that domain, this witness supplies no distinction there.

### R4. ICH E9(R1): estimands

**SOURCE/access:** [S26], full guideline; A.3.1–A.3.3 and glossary. The clause-specific summary distinguishes intercurrent events affecting interpretation/existence of measurements from meaningful data not collected. It enumerates five handling strategies.

**What the patterns explain:** P7 tracks events; P2 records analysis and criterion. **What remains:** which treatment-effect question the chosen strategy defines. **Closest machinery:** separate addressed propositions, question/procedure records in inquiry, domain analysis code. **Missing part:** question construction. **Useful witness:** use one trial history containing an intercurrent event and two explicitly different estimands; show different legitimate analyses without calling one missing-data repair. If both questions produce the same result in that particular history, choose a distinguishing history before claiming the representation matters.

### R5. Safety-II

**SOURCE/access:** [S24], full white paper, not the unavailable later book. The same adaptive variability is part of explaining success and failure; the paper calls the two safety perspectives complementary.

**What the patterns explain:** P6 separates prescription and actual practice; P9 identifies adaptation. **What remains:** the operational causal account of successful work. **Closest machinery:** domain actions, scenarios, observations and concerns. **Missing part:** interaction effects and causal derivation; adequacy of any shared representation remains unknown. **Useful witness:** keep the local adaptation fixed while changing surrounding conditions to produce success and failure. An oracle that simply classifies every deviation as failure would beg the question; a distinguishing case must preserve both outcomes and the source's bounded claim.

### R6. Duranti: archival bond

**SOURCE/access:** [S10], full conference statement. Its theory makes the bond a constituent of record identity. That is the theory under examination, not an adopted universal ontology.

**What the patterns explain:** P5 separates carrier, content and record. **What remains:** which relationships constitute identity rather than annotate it. **Closest machinery:** separate subject identifiers and recorded contextual relationships. **Missing part:** constitutive identity and enforcement of the chosen identity rule. **Useful witness:** identical document content enters two distinct activities and becomes two records under the archival rule; migration preserves each record's required relations. A content-hash identifier would merge them incorrectly under that rule. Another legitimate record theory need not share the oracle.

### R7. ISO 22095: book and claim

**SOURCE/access:** [S12], full flag with Annex A unread; clauses 3.3, 4.1 and 5.5. The retained summary expressly allows administrative and physical flows to be disconnected.

**What the patterns explain:** P5 distinguishes record and referent; P4 allocates functions. **What remains:** the scheme-specific accounting and entitlement rules that make a claim valid. **Closest machinery:** separate subjects and relations, attributed quantities, domain event/projection logic. **Missing part:** composition and derivation, not established primitive absence. **Useful witness:** valid administrative transfer with no corresponding physical shipment, alongside invalid double use under an explicitly selected scheme. The source framework alone cannot furnish every scheme's conservation rule; that is an evidence prerequisite.

### R8. In re H through Pearce

**SOURCE/access:** [S40] is partial: the original judgment was not obtained. The held Supreme Court treatment in Pearce explains the restrictive child-protection threshold and refuses automatic transfer to the parole setting. It is later judicial treatment, not a secondary author's reconstruction or a complete reading of In re H.

**What the patterns explain:** P1 scopes the institution and P3 bounds evidence use. **What remains:** why legal policy permits or forbids a particular inference in a particular proceeding. **Closest machinery:** separate regime propositions and context-specific requirements. **Missing part:** evidence and composition of institutional rules; enforcement requires a settled legal oracle. **Useful witness:** keep the allegation and evidential state fixed across two explicitly scoped proceedings, vary only the permitted use. A shared truth score that forces identical procedural treatment would fail; differing legal treatment would not mean the historical facts changed.

### R9. ISA 705: interacting uncertainties

**SOURCE/access:** [S21], paragraph 10, full. Adequate evidence on each uncertainty may coexist with inability to form an overall opinion in the specified rare circumstances.

**What the patterns explain:** P3 preserves evidence sufficiency and P8 names the collective question. **What remains:** the interaction judgment. **Closest machinery:** member-specific terms plus a separately supported collective proposition. **Missing part:** interaction effects and derivation. **Useful witness:** two records with identical member verdicts but different supported interaction facts yield different overall conclusions under an explicit professional rule. If a richer existing composition reproduces both, that is success, not a reason to add an aggregation primitive.

### R10. Solove: privacy self-management

**SOURCE/access:** [S41], full article, cognitive and structural problems. It argues that improved local notice/choice does not alone address scale, aggregation and temporally distributed effects. This is a critique, not a proof of one universal replacement policy.

**What the patterns explain:** P4 records parties and choices; P8 identifies aggregation. **What remains:** how locally manageable acts produce collective costs and harms. **Closest machinery:** one domain world with many acts, time-indexed propositions and projections over combined data. **Missing part:** interaction effects and question construction. **Useful witness:** hold each local disclosure/choice acceptable under a stated local criterion while the combined workload or information combination breaches a separately stated collective criterion. If the collective consequence is already implied by one local case, the witness has not isolated aggregation.

## 16. Cross-cutting omissions

### Counterfactual alternatives

Two identical actual histories may warrant different conclusions because the procedure would have behaved differently under observations that did not occur. Morey and forking paths make this concrete. Engineering consequence: a trace can identify what ran without identifying the selection function's behaviour elsewhere. A replay log is not automatically a procedure specification. **Research finding, not primitive candidate.**

### Question construction

An event can change not merely the answer but which question is being answered. ICH's estimand strategies show why “fill the missing value” can answer the wrong question. Engineering consequence: preserve the question and analysis target, and make changed targets inspectable before comparing outputs. This does not imply a universal estimand type. **Research finding, not primitive candidate.**

### Constitutive relationships

Some relationships partly establish what object it is rather than merely describing an independently identified object. The archival bond is the sharpest held account. Engineering consequence: content equality may be an invalid identity test, and a migration may have to preserve contextual relations. Whether another domain shares that rule needs its own evidence. **Research finding, not primitive candidate.**

### Interaction effects

A set-level conclusion may need relationships and context among members, not merely individual verdict labels. Engineering consequence: add the missing input to the attempted composition before claiming composition has failed. ISA 705, systemic nonconformities and privacy aggregation do not supply one generic interaction operator. **Research finding, not primitive candidate.**

## 17. Current Semantic Core: compression and confirmed limitations

### Composition is a successful result

The implementation was consulted after deriving and challenging the corpus map. Its scope is the current repository, not all code in the external labs. The principal boundaries are [reconnaissance model](../src/reconnaissance/model.ts), [normative evaluator](../src/normative/normative.ts), [periods](../src/normative/period.ts), [inquiry](../src/inquiry/) and [scenario machinery](../src/scenario/).

| Pattern | Current composition | Known limit |
| --- | --- | --- |
| Scoped force | Provision/edition + expectation + period + conditions + sourced priority/specification | Adoption/transposition validity not generally derived |
| Criteria-mediated decisions | DOMAIN criterion + TARGET propositions + terms + derived evaluation | Professional judgment and measurement mathematics supplied externally |
| Evidence with limited reach | Evidence + bearings + licences + standing + inquiry boundary | Weak artifact's content/world licence split absent |
| Allocated responsibility | Actor references + authority concepts + attributed relations + declared settlers | Declaration's entitlement not established |
| Records and referents | Separate RECORD/world subjects and propositions + provenance | Constitutive identity rules remain domain-specific |
| Retained baseline | References/events + separate rule/practice + conditional readings | Effects of different change instruments remain different rules |
| Time-relative readings | Occurrence/capture + periods + reading moments + selected snapshots | Civil arithmetic and general historical knowability absent |
| Aggregation and coverage | Enumeration + completeness + member terms + temporal coverage | No general interaction derivation from member labels |
| Alternatives and feedback | Domain actions + scenarios + decision records/projections | No generic counterfactual or causal semantics |

The following distinctions are adequately expressible for the questions actually witnessed; they are not invitations to add types:

- **Prescription versus observed practice:** two propositions can both hold. Remediation documents the explicit construction and the narrower shorthand divergence reading.
- **One occurrence under several regime classifications:** [cross-pack fixtures](../tests/packs/cross.test.ts) use one canonical subject with separate regime propositions, in one designed world.
- **Claim versus fact that the claim was made:** separate addressed propositions, illustrated by the precedent; the additional licensing limit remains L2.
- **Applicability versus satisfaction:** the evaluator separates applicability from requirement/coverage readings; it deliberately supplies no overall compliance status.
- **Standing versus temporal coverage:** [closure N2](../tests/normative/closure.test.ts) retains both even where a contradicted alternative term has coverage through another branch.
- **Enumeration completeness versus member condition:** [B10](../tests/normative/blind-repairs.test.ts) caps the population reading without erasing member readings.
- **Accepted versus uncontested:** `standing()` preserves contradictions and separately reports settlement. A human acceptance does not erase adverse evidence or establish the human's entitlement.
- **Occurrence versus recording time:** the event/provenance composition and time precedent preserve both under stated exact-clock assumptions.

These are examples of `recurring pattern -> existing composition`. They are semantic compression, not failed innovation.

### L1. Evaluation-dependent applicability

**Cannot currently do:** have an applicability condition directly consume another evaluation's derived temporal reading while retaining that derivation's dependencies. `ConditionInput` in [normative.ts](../src/normative/normative.ts) names a proposition; it has no evaluation-reading input.

**Can do:** evaluate the first window and report `NOT_COVERED`; evaluate a second requirement when its condition is an independently supported target proposition. The designed [GDPR limitation fixture](../tests/packs/limitations.test.ts), first describe block, shows why authoring a canonical “late” proposition is not an honest substitute: the resulting dependency set loses the timing basis. [Stage 3 checkpoint section 4](normative-sources-stage-3-checkpoint-2026-09-25.md) records the failure and the refusal to build the second sentence.

**Why not foundational evidence:** this is a dependency/composition boundary in a non-recursive evaluator. Q59 remains open. The second slice explicitly rejected Regulation 2025/301 Article 5(3) as the same need; prospective inability before the deadline is different. A later primitive proposal would still have to defeat a derived composition and obtain a distinct witness family.

### L2. Record-content versus world licensing for weak evidence

**Cannot currently do:** give one weakly licensed artifact a stronger dedicated content-reading licence while retaining its weaker licence on world assertions. [Model `LICENSES`, `Evidence` and `standing()`](../src/reconnaissance/model.ts) fix the relevant support licence through evidence kind, with the documented search/reachability qualifications.

**Can do:** address separate content/world propositions, attach several bearings, preserve one artifact identity, and say less where necessary. Already demonstrative observations do not exhibit the same under-licensing failure.

**Concrete witness:** the adversarial review's [Part C and appendix](cross-pack-semantic-review-adversarial-2026-09-25.md) report designed notebook/controller-log probes and the unsafe mixed-`about` promotion attack. This record inspected the report and present licence path, not a new blind run. **Why not foundational evidence:** the missing part is narrow licensing semantics. The earlier `Evidence.of` proposal was unsafe; Q60 remains open and remediation did not implement it.

### L3. Conferred entitlement to settle

**Cannot currently do:** derive and enforce that an appointment or mandate validly entitles a party to settle this proposition for this purpose and period through the general acceptance mechanism.

**Can do:** record all confirmed acceptances; distinguish settlement from standing; apply explicitly declared settlers to conditions and priority. [Acceptance/`acceptancesOf`](../src/reconnaissance/model.ts) and [normative B4 tests](../tests/normative/blind-repairs.test.ts) establish that narrower boundary. They do not verify the authority behind the declaration.

**Why not foundational evidence:** the corpora have local authority mechanisms and no demonstrated need for one general authority logic in this module. Self-conferral defeats the naive proposal. Q58 remains open; the [adversarial Part B](cross-pack-semantic-review-adversarial-2026-09-25.md) classifies promotion below threshold. Some earlier Q58 prose predates the later relation-settler repairs; the current code and closure govern the implementation claim here.

### L4. Compound applicability hiding unsupported limbs

**Cannot currently do:** inspect an internally compound prose proposition's supported and unsupported limbs through the existing atomic condition interface. Requirements have terms; conditions name propositions. Evidence bearing on the compound is read as bearing on that proposition.

**Can do:** record distinct propositions and several conditions where the available conjunction/sense matches the intended logic, or bear only a justified judgment about the whole compound. Declared settlers can leave an inadequately established exception unsettled, but do not unpack it.

**Concrete fixture:** [limitations.test.ts, “exception with several limbs”](../tests/packs/limitations.test.ts) shows one-limb evidence lifting a compound exception's standing, with settler declaration preventing it from being treated as shown in that case. **Why not foundational evidence:** atomic versus structured condition composition is a representational/enforcement boundary, not proof of an irreducible exception concept. No condition language is added here.

### L5. Civil deadlines supplied rather than computed

**Cannot currently do:** derive a deadline involving months, working days, holidays or jurisdictional calendar rules from the period type. [period.ts, header and `period`](../src/normative/period.ts) expressly limit the module to instant comparison and closed-open intervals.

**Can do:** consume a supplied interval under a named rule and compute intersection, union and uncovered portions. **Concrete boundary:** `WindowInput` in [normative.ts](../src/normative/normative.ts) and the period implementation; the reconciliation and stage fixtures use supplied windows.

**Why not foundational evidence:** this could be domain/calendar computation with explicit provenance. A missing calendar service does not establish a foundational time primitive. Nor does a named rule by itself establish the standing of the supplied start/end; that related qualification remains recorded in Stage 3.

These five are confirmed interface/behaviour limits at the inspected revision, not claims of absolute inexpressibility in TypeScript. Counterfactual, estimand and interaction work remains unimplemented research territory; it has not been shown impossible with current concepts plus domain machinery.

## 18. Relation to the ontology-engineering literature

The [literature assessment](ontology-engineering-literature-assessment-2026-09-25.md) supplies discipline for what can follow from this corpus, not additional empirical witnesses for its patterns:

- **Recurrence is not irreducibility** (sections 1 and 3). Explicit definability is relative to a language/theory; matching today's cases is weaker than a definition valid over the admitted models.
- **Attempt composition** (sections 3 and 10). Compare the same competency cases, including identity, provenance, time, contradiction and missingness. A nicer name is not evidence of additional expressive power.
- **Competency questions need oracles and counterexamples** (section 7). A query is not a test until the required/forbidden outcome and assumptions are fixed.
- **Minimal ontological commitment** (section 8). Do not infer a universal model from this assurance-heavy selection or impose one discipline's inference policy on another.
- **Ancestry-aware recurrence** (section 10). Separate shared authors, normative inheritance, copied definitions and designed examples before counting apparent agreement.
- **Named compositions are allowed** (sections 1 and 10). Human reuse does not require logical primitiveness.

Thus the standards corpus discovers candidate patterns; ontology-engineering discipline determines what kind of claim may follow. No formal definability proof was attempted here, and no bounded counterexample search is represented as such a proof.

## 19. Relation to the cross-pack reviews and stage records

The [original cross-pack review](cross-pack-semantic-review-2026-09-25.md) starts from accumulated evidence and asks which distinctions justify changes. This record starts from the corpus's relationships and retains useful patterns even when the implementation needs nothing new. They overlap on authority, evidence, thresholds, rule/practice and retained records. This record puts more weight on counterfactual procedures, question construction, constitutive identity and interacting judgments.

The decisive correction is: **rule/practice recurrence survives as a pattern; DEPARTURE did not survive as a proposed new semantic primitive/relation.** The original proposal was a relation, not literally a universal class. The [adversarial review, Part A](cross-pack-semantic-review-adversarial-2026-09-25.md) found existing constructions and holes in the proposal. No dedicated DEPARTURE object was needed to preserve both sentences.

The [remediation record](cross-pack-semantic-review-remediation-2026-09-25.md), sections 2–3 and 8, is later than both reviews for current implementation. Acceptance ordering has been repaired: all acceptances are read in canonical order. Settled-rule divergence has been narrowed to the specified prescriptive concepts and qualifying contradicting system evidence. [Regression fixtures](../tests/reconnaissance/remediation-2026-09-25.test.ts) encode the repairs. Reporting the original defects as current would be wrong. The repair did not establish conferred entitlement, add `Evidence.of`, or solve evaluation-dependent applicability.

The normative sequence supplies a separate controlled history:

| Record re-read | What it contributes here |
| --- | --- |
| [Initial normative-source design](normative-sources-as-semantic-models-2026-09-24.md), sections 4–8 | Expectation, applicability, target fact and evaluation kept apart; proposed one-world experiment |
| [Stage 1](normative-sources-stage-1-2026-09-24.md), sections 4–10 | Designed empirical forcing cases, what did/did not force a representation, limits of the experiment |
| [Deductive-database precedents](deductive-database-precedents-2026-09-24.md), F2/F4/F8 and temporal findings | Non-monotone standing, named closure, completeness and refusal of unsupported temporal persistence |
| [Stage 2 reconciliation](normative-sources-stage-2-reconciliation-2026-09-24.md) | Smaller compositions and explicit non-goals, including no generic rule engine or civil arithmetic |
| [Stage 2 closure](normative-sources-stage-2-closure-2026-09-25.md), sections 3–4 and 8 | Standing/coverage separation, member-specific claims and unresolved boundaries after repair |
| [Stage 3 checkpoint](normative-sources-stage-3-checkpoint-2026-09-25.md), sections 4–5 | Evaluation-dependent applicability and the multi-limb/content-reading limitations met by packs |
| [Stage 3 second slice](normative-sources-stage-3-slice-2-2026-09-25.md), sections 3–4 and 7–10 | Cross-pack source relations, rejected near-match for Q59, proposed but unperformed next witness |

None is another independent source family merely because a different agent wrote it. [Corpus witness discipline](../corpus/README.md#witness-discipline) still applies. The [open-question register](../corpus/open-questions.md), especially Q1/Q2/Q16/Q17/Q48/Q52/Q58–Q60, is cross-referenced, not edited or closed by this record.

## 20. Source reference and access register

This is a retrieval aid for the anchors actually used, not a new catalog. “Full” and “partial” report the entry's research-depth flag; the qualifier is binding. All external-source assertions above concern the held reading, not freshly verified current law or publication status. Each link resolves to the source entry containing the retained facts, provision locators, provenance and gaps.

| Ref | Source / decisive location | Held access limit |
| --- | --- | --- |
| [S01][S01] | FAA AC 20-174, recognition/precedence | Full circular; underlying SAE practice not read |
| [S02][S02] | FAA AC 20-115D, chosen means and recognized editions | Partial circular; DO-178C not read |
| [S03][S03] | JCGM 106, 3.3 and 8 | Full; stated scalar-measurement scope |
| [S04][S04] | ILAC G8, 1/4/7 | Full; explicitly follows JCGM 106 |
| [S05][S05] | ISA 320, 2–6/A4–A8 | Full held handbook text |
| [S06][S06] | IEC 61000-4-15, published scope | Partial; no requirement read |
| [S07][S07] | Rome I, 1–3/24 | Full flag; only named provisions used here |
| [S08][S08] | ISA 580, 3–4/17–20 | Full held text |
| [S09][S09] | ISA 600, 11/14/35 | Full held text |
| [S10][S10] | Duranti 1997, archival bond | Full conference statement; not separate journal counterpart |
| [S11][S11] | Duranti 1989–1992, copy/authenticity | Partial series |
| [S12][S12] | ISO 22095, 3.3/4.1/4.2/5.5 | Full flag; Annex A explicitly not read |
| [S13][S13] | OAIS 2012, 2.2/3.1 | Full equivalent CCSDS carrier; superseded edition |
| [S14][S14] | MIL-HDBK-61A, 6.3 | Partial document; 6.3 full, status unconfirmed |
| [S15][S15] | ISA 230, 8/11/12/A7 | Full held text |
| [S16][S16] | FRE 301/801/803/901 and notes | Partial selected rules; enacted text and notes have different histories |
| [S17][S17] | ISO/IEC 17021-1, 3.4/3.12/3.13 | Partial scope/definitions; operative requirements unread |
| [S18][S18] | EPCIS 2.0, times/error declarations | Full standard and companion CBV reading recorded |
| [S19][S19] | IAS 8, 5 and error/estimate provisions | Full EU-endorsed text; IFRS Foundation carrier unread |
| [S20][S20] | ISA 560, 5–17 | Full held text |
| [S21][S21] | ISA 705, 5–10 | Full held text |
| [S22][S22] | Morey et al., procedure/interval examples | Full main text; supplement/code unread |
| [S23][S23] | Gelman & Loken 2013, selection regimes | Full working paper; related later article unavailable |
| [S24][S24] | Safety-II white paper, comparison/adaptation | Full white paper; not the later book |
| [S25][S25] | Arrow, impossibility account | Partial, secondary account; monograph unread |
| [S26][S26] | ICH E9(R1), A.3/A.5 | Full guideline |
| [S27][S27] | Marx 2001, categories and discipline | Full 2001 paper; not later scheme |
| [S28][S28] | IESBA 2024, 120.6 | Full held edition, superseded |
| [S29][S29] | NIST SP 800-53, selected OSCAL controls | Partial, twelve base controls and associated assessment content |
| [S30][S30] | ISA 450, clearly trivial / aggregation | Full held text; original 2009 edition not obtained; no general numerical filter inferred |
| [S31][S31] | ISO 9000, references/terminology | Full flag; use here limited to retained attribution and edition evidence |
| [S32][S32] | ISO 9001, source facts | Partial; no full-text claim made here |
| [S33][S33] | AS9100D, publisher rationale | Partial; neither full standard obtained |
| [S34][S34] | IATF 16949, sanctioned interpretation | Partial; official exposed passages, not full purchased text |
| [S35][S35] | ISSAI 200, paragraph 4 | Full 2020 text; ISA application relationship stated in the source |
| [S36][S36] | IEC 62368-1, adoption identity | Partial publisher/adoption evidence; technical requirements not inferred |
| [S37][S37] | ISO 23081-1, framework/borrowed terms | Partial publisher extract, truncated terms clause |
| [S38][S38] | EDPB 07/2020, legal/interpretive ancestry | Full held guidance; not an independent origin for GDPR wording |
| [S39][S39] | Greenland et al., authors/model assumptions | Full article reading recorded; author/theory overlap is not identity |
| [S40][S40] | In re H through Pearce 2023 | Partial for original; later Supreme Court treatment read fully |
| [S41][S41] | Solove 2013, structural problems | Full article |
| [S42][S42] | UCC 2-606, conduct constituting acceptance | Partial, selected sections from LII's model-code carrier; no state enactment established |
| [S43][S43] | CPR 52.21/52.30, appeal/reopening | Selected rules read fully; practice directions not read |

## 21. Questions the corpus can now ask

This agenda is SYNTHESIS. Some questions have antecedents in the wave and open-question register; novelty is not claimed. Each is answerable only against its specified hypothesis and oracle, not by collecting more matching nouns. Every proposed witness below is unbuilt future research.

| Question | Why this corpus can ask it / compare | Small executable witness | What would count against the hypothesis |
| --- | --- | --- | --- |
| What minimum information beyond member verdicts reproduces a collective conclusion? | ISA 705 [S21], systemic minors [S17], ISA 600 partition [S09] provide different failures of label-only aggregation | Two worlds with equal member labels; add candidate relational inputs one at a time; compare with a separately justified oracle | An existing composition over the original labels already reproduces all distinguishing cases, or proposed extra information fails to distinguish them |
| When can identical actual histories justify different conclusions because alternatives differed? | Morey [S22], forking paths [S23], decision-at-the-time precedent separate trace and procedure | Same actual trace, two selection functions; exhaust a small specified input space | Functions are extensionally equivalent on the test domain, or the claimed differing conclusion has no justified oracle |
| Which relationships constitute identity rather than describe history? | Archival bond [S10], OAIS packages [S13], record-copy distinctions [S11] | Same content in two activities, then migration preserving or breaking selected relationships | The domain's identity criterion permits the merge or does not require the supposedly constitutive relationship |
| Which claims may travel independently of physical objects? | Book and claim [S12], authentic copies [S11], EPCIS activity records [S18] | Separate physical and administrative ledgers; one valid transfer without shipment and one forbidden reuse under a named scheme | The chosen scheme actually requires physical continuity, or an existing separate-ledger composition already handles every consequence |
| What survives a permitted departure? | MIL deviation [S14], ISA 230 [S15], credit-note and changed-terms precedents | Hold original rule constant; vary permission, unit/time scope and later effect; ask separately whether the original stands and whether the act is permitted | The alleged departure actually changes the baseline, or one proposed common operation loses a required distinction |
| When does silence license a negative conclusion, and when is silence an act? | FRE absence [S16], ISA 580 nonresponse [S08], UCC 2-606's failure to reject after opportunity to inspect [S42] | Same missing message under two explicit recording/response regimes; change only the rule and coverage | Without a justified recording expectation or constitutive rule, neither inference is licensed; a universal silence rule fails |
| Which decisions remain final despite unresolved truth, and which reopen when knowledge changes? | CPR 52.30's reopening conditions [S43], In re H/Pearce [S40], ISA 560 [S20], IAS 8 [S19] | New information after a named closure; two regimes with explicit reopening predicates | Both outcomes follow from an already adequate scoped-rule composition, or finality was inferred from silence rather than a held rule |
| How should a finding about one source affect other evidence from that source? | ISA 580 [S08] expressly revisits integrity/reliability; evidence precedents normally attach bearings item by item | New supported integrity finding; report affected claims and separately justified reassessments, without blindly deleting them | Some items retain independent support, or the source finding has no warrant to affect their particular methods/purposes |
| How much recurrence survives one vote per ancestry family? | Documented adoption, borrowing and shared authorship in section 2 | A small source × distinction table with present/absent/unknown and family edges; compare raw and family-collapsed support | A pattern's apparent breadth vanishes, or one coarse family hides a genuine internal divergence; either challenges naive counting |
| Which apparent distinctions result from replacing a source's question with ours? | ICH estimands [S26], JCGM measurement scope [S03], institutional evidence limits [S40] | Preserve source question and substituted question as separate targets; use one case on which answers differ | No answer or permitted consequence changes, or the supposed source question cannot be supported from held text |

For the family-adjusted table, a small FCA/attribute-exploration trial is useful as a **question generator**: code relational distinctions rather than nouns, keep unknown separate from absent, and ask for a counterexample to each candidate implication. A finite implication over the coded entries is not a universal semantic law. Do not multiply designed fixtures or acquire more standards merely to make the count larger.

## 22. Final synthesis

### A. What the corpus has earned

- Bounded reusable patterns for scoped force, criteria-mediated decisions, limited evidential reach, allocated responsibility, record/referent separation, retained baselines, time-relative readings and aggregation/coverage.
- Counterexamples that prevent those patterns from silently becoming universal rules; a deliberately heterogeneous ninth grouping that exposes further questions.
- Successful compositions using existing Semantic Core, five narrow implementation limits, and a concrete agenda for resistant cases.

### B. What it has not earned

- A universal ontology, a proved minimal vocabulary or primitive promotion by recurrence.
- A generic threshold, departure object, uncertainty scale, aggregation calculus or authority system.
- Historical independence from different titles alone, general source truth from a quotation, or empirical validation from designed fixtures alone.

### C. What to do next

- Run an ancestry-adjusted analysis and one small FCA/attribute-exploration trial, preserving absent versus unknown.
- Build a few distinguishing executable witnesses for the resistant cases, with explicit oracles and failure conditions.
- Compare the strongest existing composition with any later proposed extension on the same cases; seek blind review only when a concrete promotion is actually proposed.

[S01]: ../catalog/sources/faa-ac-20-174.md
[S02]: ../catalog/sources/faa-ac-20-115d.md
[S03]: ../catalog/sources/jcgm-106-2012.md
[S04]: ../catalog/sources/ilac-g8-2019.md
[S05]: ../catalog/sources/isa-320.md
[S06]: ../catalog/sources/iec-61000-4-15.md
[S07]: ../catalog/sources/rome-i-regulation-593-2008.md
[S08]: ../catalog/sources/isa-580.md
[S09]: ../catalog/sources/isa-600.md
[S10]: ../catalog/sources/duranti-guercio-1997-archival-bond.md
[S11]: ../catalog/sources/duranti-diplomatics-1989-1992.md
[S12]: ../catalog/sources/iso-22095-2020.md
[S13]: ../catalog/sources/iso-14721-oais-2012.md
[S14]: ../catalog/sources/mil-hdbk-61a-se-2001.md
[S15]: ../catalog/sources/isa-230.md
[S16]: ../catalog/sources/us-federal-rules-of-evidence.md
[S17]: ../catalog/sources/iso-iec-17021-1-2015.md
[S18]: ../catalog/sources/gs1-epcis-2-0.md
[S19]: ../catalog/sources/ias-8.md
[S20]: ../catalog/sources/isa-560.md
[S21]: ../catalog/sources/isa-705.md
[S22]: ../catalog/sources/morey-et-al-2016.md
[S23]: ../catalog/sources/gelman-loken-forking-paths-2013.md
[S24]: ../catalog/sources/eurocontrol-safety-i-safety-ii-2013.md
[S25]: ../catalog/sources/arrow-1951.md
[S26]: ../catalog/sources/ich-e9-r1-2019.md
[S27]: ../catalog/sources/marx-just-culture-2001.md
[S28]: ../catalog/sources/iesba-code-2024.md
[S29]: ../catalog/sources/nist-sp-800-53-r5.md
[S30]: ../catalog/sources/isa-450.md
[S31]: ../catalog/sources/iso-9000-2015.md
[S32]: ../catalog/sources/iso-9001-2015.md
[S33]: ../catalog/sources/as9100d.md
[S34]: ../catalog/sources/iatf-16949-2016.md
[S35]: ../catalog/sources/intosai-issai-200.md
[S36]: ../catalog/sources/iec-62368-1.md
[S37]: ../catalog/sources/iso-23081-1-2017.md
[S38]: ../catalog/sources/edpb-guidelines-07-2020-controller-processor.md
[S39]: ../catalog/sources/greenland-et-al-2016.md
[S40]: ../catalog/sources/in-re-h-minors-1996.md
[S41]: ../catalog/sources/solove-2013-privacy-self-management.md
[S42]: ../catalog/sources/ucc-article-2-sale-of-goods.md
[S43]: ../catalog/sources/cpr-rule-52-21.md
