# Ancestry-aware attribute exploration of the standards corpus

Date: 2026-09-25. **Completed bounded experiment; negative result for semantic novelty.** AI-generated, human-directed. Research only: no Semantic Core implementation, pack, canonical corpus, catalog, test or open question was changed. The experiment's scripts and data live outside the canonical corpus in [the experiment directory](experiments/attribute-exploration-2026-09-25/README.md).

## 1. Practical answer

**No useful semantic challenge, counterexample or new pattern was found that the existing manual corpus review had not already identified.** The exercise did make ancestry dependence and coding weaknesses measurable. That is a methodological benefit, not a new semantic discovery.

The initial source context had 35 scoped readings and 20 attributes. It was 91% UNKNOWN. Four nonvacuous positive-projection implications had support in two ancestry buckets; three depended on the same pair of rows. A passage-level audit withdrew those three. The remaining implication, record/content versus truth implies limited evidential reach, largely follows from the attribute definitions. The witness context supplied no implication supported by two case families.

The useful work was asking what would separate two distinctions and rereading the passage. The lattice neither selected a novel problem nor settled a disputed coding. **Do not adopt corpus-wide FCA or routine lattice generation on this evidence.** Keep small, manually adjudicated attribute comparisons as an optional instrument when there is a concrete disputed implication; the existing manual counterexample method remains the default. This is a verdict on this trial, not a theorem that FCA cannot help a differently designed inquiry.

## 2. Design, sequence and stop rule

The [protocol](experiments/attribute-exploration-2026-09-25/design.md) was written before cell coding. It follows the [literature assessment, sections 3 and 5](ontology-engineering-literature-assessment-2026-09-25.md) and the experiment proposed by the [semantic-patterns record, sections 21–22](standards-corpus-semantic-patterns-2026-09-25.md). Repository instructions, the semantic-modeling skill, intent documents, [corpus README](../corpus/README.md), [catalog index](../catalog/INDEX.md) and [register](../catalog/register.md) were consulted first. The index/register supply inventory and reading-depth constraints, not semantic support votes.

This was **not blind**. The analyst had participated in the previous synthesis, and the starting record includes conclusions of the cross-pack reviews. Those three reviews were not reopened during this run until the initial contexts, results and [first questions](experiments/attribute-exploration-2026-09-25/first-questions.md) had been recorded and hashed in the [initial manifest](experiments/attribute-exploration-2026-09-25/initial-manifest.json). The manifest was written at 19:23:44 UTC, after the protocol recorded at 19:13:28 UTC. Current implementation was freshly inspected only after [closing the corpus-analysis phase](experiments/attribute-exploration-2026-09-25/corpus-phase-closure.md). Knowledge carried from earlier work cannot be erased by this ordering.

| Design question | Fixed answer |
| --- | --- |
| Unit of observation | SOURCE: one edition and tightly scoped retained reading. WITNESS: one situated worked case or precedent-reported executable case. Neither a whole domain nor an occurrence of a word. |
| Attributes | Twenty relational distinctions, defined before coding; at most 22 allowed. No noun-frequency extraction. |
| PRESENT | The held passage explicitly supports the distinction, including a clause-specific retained source paraphrase; a witness operationally exercises it. Catalog interpretation alone is insufficient. |
| ABSENT | Positive evidence excludes/refutes the attribute within that row's scope. Not mentioned does not qualify. |
| UNKNOWN | Neither positive nor explicit negative support is adequate in the scoped reading. Includes inaccessible originals and unresolved applicability of the attribute itself. |
| Ancestry | Count complete supporting rows, then one vote per transmission bucket. Never combine partial rows to manufacture a family witness. Separate buckets are not proven independent. |
| Useful result | A source-backed separating question, counterexample or pattern not already identified manually, or a materially sharpened challenge with an identifiable new consequence. Reweighted frequency alone is not semantic novelty. |
| Failure | Only known distinctions, definitional implications or ungrounded questions; UNKNOWN overwhelms inference; coding cost outweighs discoveries. A negative result is retained. |
| Bounds | 25–35 source rows, eight local exploration questions, no more than twelve additional held-source lookups; no acquisition to rescue a result. |

The initial UNKNOWN rate triggered the stop condition for broad semantic inference. The context was **not expanded**. The eight already recorded local questions and a coding audit were completed. Formal concepts are retained as diagnostics, not meaningful universal implications extracted despite the stop. No additional source row or attribute was introduced after the first pass.

### Evidence layers

**SOURCE** means the catalog's retained quotation or explicitly labelled, provision-specific source summary. Original texts were not reacquired. Every coded cell carries the exact repository file, line range and rationale; the row carries the source file hash, access caveat and catalog reading-depth field. A full-reading flag does not mean this experiment reread the whole original. **REPOSITORY INTERPRETATION** means the catalog's inference, a precedent's account or an earlier synthesis. **WITNESS** means a worked case, or a reported executable scenario; none of the external scenarios was rerun here. **SYNTHESIS** means this experiment's coding, cross-source comparison or judgment. Machine output adds only a correlation in this selected table. It does not upgrade any of these layers.

## 3. Attribute vocabulary and coding discipline

The complete inspectable [attribute dictionary](experiments/attribute-exploration-2026-09-25/attributes.json) gives, for **every** attribute, its definition, inclusion criterion, exclusion criterion, strongest boundary and examples. The compact dictionary below is a reading aid; those operational criteria govern the cells.

| ID | Relational distinction | Important exclusion or boundary |
| --- | --- | --- |
| F | Force/permitted use conditional on subject, purpose, adoption or time | A publication, jurisdiction label or legal-basis citation alone is insufficient. |
| C | A supplied decision criterion is distinct from the observed result | Measurement method alone does not supply an acceptance criterion. |
| E | Evidence/statement has proposition- or use-specific inferential reach | Generic caution without a specified inference boundary is insufficient. |
| N | Required evidence is insufficient alone | Optional weak evidence does not qualify. N is definitionally narrower than E. |
| R | Record content/identity/authenticity is distinct from world truth | Provenance alone is insufficient; R deliberately includes several subcases. |
| D | Responsibility remains after delegated performance | Multiple functions do not establish delegation or retention. |
| S | Criterion-setting and criterion-application are distinct functions | Distinct functions need not be distinct organizations. |
| B | Original/baseline remains while specified consequences change | Retained purpose, ordinary replacement and authorized departure alone are insufficient. |
| T | Occurrence/world time differs from capture/knowledge time | Two dates in the same temporal role do not qualify. |
| L | Later information need not invalidate earlier judgment under its information set | Two timestamps alone do not establish a review policy. |
| P | Enumeration completeness differs from member condition | Naming a population is insufficient. No SOURCE cell earned PRESENT here. |
| G | Individual verdict labels do not determine the collective conclusion | Extra information may be quantities, context or interaction, not necessarily pairwise relationships. |
| O | Classification permits overlap | Several category names do not establish overlap or a partition. |
| A | Record-absence inference depends on recording/search expectations | Silence without an expected generating process is insufficient. |
| U | Procedure property differs from a realized-output property | A method name alone supplies no such distinction. |
| V | Actual trace does not determine selection under unobserved alternatives | Executed branching alone is insufficient. |
| I | Relationships partly constitute object identity | Links describing an already identified object are insufficient. |
| Q | Different handling of one history defines different questions | Merely obtaining a new answer to the same question is insufficient. |
| H | Administrative claim flow may separate from physical flow | Record-versus-object distinction alone does not authorize separation. |
| W | Prescribed/intended work differs from actual work | Permission to depart does not establish an observed departure. |

These are analyst-authored propositions about readings, not proposed Semantic Core vocabulary. No pair of columns was merged because it coincided. Some seed distinctions never became usable columns: acceptance versus standing, for example, was not given its own attribute merely because it is an existing implementation distinction. Conversely P was retained as an empty source column to make the selection failure visible.

## 4. Contexts and coverage

The [source CSV](experiments/attribute-exploration-2026-09-25/source-context.reviewed.csv) displays all 700 cells; the [source JSON](experiments/attribute-exploration-2026-09-25/source-context.reviewed.json) carries their evidence. The [witness CSV](experiments/attribute-exploration-2026-09-25/witness-context.reviewed.csv) and [witness JSON](experiments/attribute-exploration-2026-09-25/witness-context.reviewed.json) contain 160 separate cells. The appendix lists all objects and positive/negative assignments. Every remaining cell is explicitly UNKNOWN, not a hidden zero.

Selection covered anchors of all nine groupings, all ten resistant cases and several inherited families. It did **not** adequately sample every substructure of the eight earned patterns. In particular, completeness P received no source support, and responsibility D received one source family. That is insufficient testing, not evidence against those distinctions. Inclusion of many requested outliers and ancestry-only rows within the 35-row cap helped expose this cost.

Arrow's source row is entirely UNKNOWN: the catalog holds secondary treatment, not the original proof. The In re H row is actually the held **Pearce treatment**, not a claim to have read In re H. AS9100's requirements are unread, and the EN row is adoption identity only. Reading depth matters more than having a row in a matrix. ISO 22095's two model readings remain one source-family vote; its Annex A was not read. ISO/IEC 17021's selected definitions do not stand for the entire certification standard.

The six worked cases are Morey's trivial interval and conditional subset, Gelman/Loken's selection regimes, Solove's student workload, Duranti's identical documents and the authentic-copy case. They are designed arguments, not independent discoveries beside their source texts. The two precedent-reported executable cases are failed delivery and a credit note. Their code was not rerun; the latter's construction history was not reverified. Source and witness counts are never added. The witness context demonstrates no source-to-executable implication transfer.

## 5. Ancestry and uncertainty

The corpus's 203 entries and 201 catalog lineage identifiers are inventory identifiers, not 203 or 201 independent semantic votes. [Ancestry data](experiments/attribute-exploration-2026-09-25/ancestry.json) records **SAME_ANCESTRY**, **NO_SHARED_DERIVATION_IDENTIFIED**, and **UNKNOWN**, with scope and held evidence. Unexamined relationships default to UNKNOWN. No shared derivation identified is used only for bounded comparisons actually made. Separate buckets remain provisional, especially for remote transmission.

| Transmission control | Held evidence and treatment |
| --- | --- |
| ISO management-system inheritance | AS9100 and IATF explicitly use ISO 9001; [AS9100, lines 49–67](../catalog/sources/as9100d.md), [IATF, 60–69](../catalog/sources/iatf-16949-2016.md). ISO 17021 shares a conservative ISO-MGMT bucket, but derivation of its severity distinction from these other documents is UNKNOWN. |
| IAASB / ISA / INTOSAI | [ISSAI 200, 48–65](../catalog/sources/intosai-issai-200.md) identifies ISA application. Six ISA readings and ISSAI cannot inflate one framework into seven rediscoveries. |
| JCGM → JCGM 106 → ILAC G8 | [ILAC, 65–80](../catalog/sources/ilac-g8-2019.md) names the upstream decision-rule treatment. One JCGM bucket. |
| IEC → regional adoption | [IEC 61000-4-15, 92–100](../catalog/sources/iec-61000-4-15.md). The EN identity row receives no inherited semantic cells from an unread regional text. |
| Records / archives | Duranti readings share author/framework. [ISO 23081, 57–65](../catalog/sources/iso-23081-1-2017.md) names ISO 15489. Their mutual transmission is unresolved, with a further conservative collapse tested. |
| Legislation → guidance | [EDPB, 53–65](../catalog/sources/edpb-guidelines-07-2020-controller-processor.md) records Article 70 and WP29 replacement. This establishes transmission/status, not identity with enacted rules. |
| Statistical frameworks | [Morey, 51–80](../catalog/sources/morey-et-al-2016.md) and [Greenland, 98–102](../catalog/sources/greenland-et-al-2016.md) share the confidence-procedure framework. Gelman/Loken is separately bucketed; a conservative statistical collapse tests the uncertain wider relation. Citation is not identity. |

**Adoption is not rediscovery; citation is not identity.** Collapsing support changes frequency, not validity of a finite implication. We do not replace a family by the union of its attributes: that would fabricate a supporting object. There are 22 source buckets and six witness buckets, not 22 and six demonstrated independent lineages. Sensitivity also combines records traditions, statistical schools and IAASB/IESBA; these are conservative stress tests, not assertions of common derivation.

## 6. Computation and results

`analyse.mjs` computes formal concepts by closing the set of positive row intents under intersection, including the full intent with empty extent where applicable. It enumerates nonvacuous implications with one- or two-attribute premises and one consequent. All support objects, known violations, known-premise/consequent-UNKNOWN objects and unresolved-premise objects are retained in [initial results](experiments/attribute-exploration-2026-09-25/results.initial.json) and [reviewed results](experiments/attribute-exploration-2026-09-25/results.reviewed.json).

The binary projection has an edge exactly for PRESENT. A missing edge means **not documented PRESENT**, which includes UNKNOWN. Consequently its implications describe the positive documentation pattern, not truth under all completions of the partial context. No semantic claim treats UNKNOWN as ABSENT. In particular, a known premise with UNKNOWN consequent defeats an implication of the positive projection but is **not** a semantic counterexample. A row whose premise itself is unresolved is listed separately, even when the consequent is ABSENT.

A greedy reduction removes rules derivable from the remaining rules and verifies that the reduced set entails all enumerated positive rules. It is an irredundant equivalent for this **bounded, nonvacuous rule set**, not a Duquenne–Guigues basis of all implications. Empty-premise implications and premises longer than two are outside the trial. No lattice diagram was needed to inspect these small contexts.

| Context/version | P / A / U cells | Positive-projection formal concepts | Nonvacuous positive rules | Reduced bounded basis | Rules supported by ≥2 buckets |
| --- | --- | --- | --- | --- | --- |
| SOURCE initial | 61 / 2 / 637 | 33 | 25 | 17 | 4 |
| SOURCE reviewed | 58 / 1 / 641 | 34 | 22 | 14 | 1 |
| WITNESS, both | 13 / 0 / 147 | 10 | 5 | 5 | 0 |

Reviewed SOURCE is 91.57% UNKNOWN; WITNESS is 91.875%. The additional formal concept after withdrawing support illustrates why concept count is not progress. A formal concept is an extent/intent pair in this table, not a Semantic Core concept.

### Raw and ancestry-adjusted attribute support

| Attribute | Rows → buckets | Attribute | Rows → buckets |
| --- | --- | --- | --- |
| F | 8 → 6 | C | 5 → 4 |
| E | 11 → 7 | N | 1 → 1 |
| R | 3 → 2 | D | 1 → 1 |
| S | 5 → 3 | B | 3 → 3 |
| T | 3 → 3 | L | 2 → 2 |
| P | 0 → 0 | G | 4 → 4 |
| O | 2 → 2 | A | 1 → 1 |
| U | 2 → 1 | V | 1 → 1 |
| I | 1 → 1 | Q | 1 → 1 |
| H | 1 → 1 | W | 3 → 3 |

The most material change is U: two publications become one confidence-framework witness. S loses two votes through within-family repetition. E spans seven provisional buckets, but its definition is broad and its various limits are not one shared rule. Under the wider sensitivity grouping E falls from seven to six buckets because selection and confidence papers combine; L and O do not acquire extra support from the audit grouping. No new implication is created by any support adjustment.

## 7. Eight exploration questions, including failures

[Machine-readable exploration](experiments/attribute-exploration-2026-09-25/exploration.json) preserves both versions, full object lists and leave-one-family-out results. Counts below are supporting rows / supporting buckets; they are not denominators or confidence scores. The complete unresolved-premise lists remain in the data rather than disappearing from the prose.

### 7.1 R → E: record/truth separation implies an inference boundary

**Origin:** machine-listed, human-selected. **Raw/adjusted support:** 3 / 2, unchanged: FRE, archival bond and diplomatic copies. **Counterexample:** none established. **Unknown:** 24 other rows have unresolved R and do not already establish E; they cannot validate a universal rule. **Interpretation:** chiefly definitional. R was included only when record/content identity was separated from world truth, which is already a restricted licence under E.

**SOURCE:** FRE distinguishes a statement offered for “the fact that it was made” from its truth ([entry, 142–153](../catalog/sources/us-federal-rules-of-evidence.md)). Duranti's bond treatment says record existence does not require reliability ([entry, 81–100](../catalog/sources/duranti-guercio-1997-archival-bond.md)); that is not the same test as authentication of a copy. **Next separating question:** which of these identity/content questions can be asked without any truth evaluation? That question attacks R's broad coding, not the truth of an earned universal R→E. The manual record already separated content, identity and truth.

### 7.2 U → E: procedure/output separation implies limited reach

**Origin:** machine-listed. **Support:** 2 / 1: Morey and Greenland. WITNESS has two Morey cases in one family, not extra cross-family votes. **Counterexample:** none established. **Unknown:** 24 source rows have unresolved U with E not PRESENT. **Interpretation:** one statistical framework, and a source-declared restriction within it. Morey's decisive sentence is “A confidence procedure is a random process; a confidence interval is observed and fixed” ([entry, 51–54](../catalog/sources/morey-et-al-2016.md)).

**Next separating question:** does a different kind of procedure/output distinction have a corresponding transfer restriction, and exactly which property transfers? ILAC's global versus specific risk ([entry, 111–115](../catalog/sources/ilac-g8-2019.md)) is worth comparing, but it was not recoded as U merely to obtain another family. This relationship and the proposed statistical witness were already in the manual resistant-case analysis.

### 7.3 F & B → W: scoped retained baseline implies rule/practice difference

**Origin:** machine-listed; its reciprocal pair rules used exactly the same two rows. **Initial support:** 2 / 2, MIL and ISA 230. **Reviewed support:** 0 / 0; MIL's W is UNKNOWN, and ISA 230's B is UNKNOWN. **Counterexample:** no new source counterexample; the apparent support was withdrawn. **Interpretation:** a coding failure, preserved rather than repaired by broadening definitions.

**SOURCE:** MIL says a deviation “does not effect a change to a configuration document” ([entry, 55–58](../catalog/sources/mil-hdbk-61a-se-2001.md)); it defines permission, not proof of an observed act. ISA 230 requires showing how alternative procedures “achieve the aim of that requirement” ([entry, 77–82](../catalog/sources/isa-230.md)); retained aim is not explicit retained-original semantics. **Next separating question:** what exactly survives—text, identity, purpose, historical assertion or current consequence? The manual baseline section and its “what survives a permitted departure?” agenda already ask this. The matrix audit caught this analyst failing to respect that distinction.

### 7.4 C → S: supplying a criterion implies setter/application separation

**Origin:** seeded question, not a positive-projection implication. **Support:** 2 / 2, ILAC and ISA 320. **Counterexample:** none established. **Known-premise UNKNOWN:** JCGM, ISO 17021, Marx. **Interpretation:** supplying a criterion and allocating its construction/application are different relations. ILAC explicitly has recipients specify rules laboratories apply ([entry, 95–99](../catalog/sources/ilac-g8-2019.md)). ISO 22095 separates functions rather than organizations ([entry, 103–110](../catalog/sources/iso-22095-2020.md)); one organization doing both would not refute S.

**Next separating question:** can a source supply an operative criterion without a separately allocated setting function, or is setting only implicit in authorship? The held passages do not settle that. Treat the missing allocation as UNKNOWN, not an invented counterexample. The manual threshold analysis already separates who sets a boundary from who applies it.

### 7.5 R → I: record/truth separation implies constitutive identity

**Origin:** seeded question. **Support:** 1 / 1, archival bond. **Counterexample:** none established. **Known-premise UNKNOWN:** FRE and diplomatic copies. **SOURCE:** the bond account makes identical documents distinct records through their relations ([entry, 64–79](../catalog/sources/duranti-guercio-1997-archival-bond.md)). FRE 901 instead asks whether the item is what its proponent claims ([entry, 172–181](../catalog/sources/us-federal-rules-of-evidence.md)).

**Interpretation:** authentication of an identity claim and constitution of an identity answer different questions. FRE's failure to require an archival bond in this passage does not prove absence of all constitutive relationships. **Next separating question:** hold content and authenticity fixed, change only the contextual relation, and ask whether the selected domain's identity criterion changes. This is already the manual Duranti witness; no second constitutive family was earned here.

### 7.6 T → L: temporal coordinates imply preservation of earlier judgment

**Origin:** seeded question. **Support:** 1 / 1, IAS 8. **Counterexample:** none established. **Known-premise UNKNOWN:** EPCIS and ISA 560. **SOURCE:** EPCIS recordTime “does not describe anything about the real-world event” ([entry, 103–108](../catalog/sources/gs1-epcis-2-0.md)); that supplies a coordinate, not a decision-review policy. ISA 560 separately distributes duties across reporting dates ([entry, 65–80](../catalog/sources/isa-560.md)). IAS 8 defines prior error with reference to information available or reasonably obtainable then ([entry, 81–89](../catalog/sources/ias-8.md)).

**Interpretation:** bitemporal representation does not imply either finality or reopening. **Next separating question:** with identical timestamped history, vary the authorized reopening rule; which earlier conclusion remains justified? The failed-delivery witness reports a temporal filter, not a universal legal finality rule. The prior manual temporal section and research agenda already distinguish these.

### 7.7 E & S → H: evidence limits and allocated functions imply separable claim flow

**Origin:** deliberately inspected failed implication. **Initial support:** 1 / 1, book-and-claim; the identity-preserved model was coded as a violation. **Reviewed support:** still 1 / 1, but the purported violation is now UNKNOWN. **SOURCE:** the held summary contrasts maintained physical origin/characteristics with book-and-claim's administrative flow ([entry, 82–110](../catalog/sources/iso-22095-2020.md)). It does not explicitly prohibit every administrative separation in the identity-preserved model.

**Interpretation:** the initial negative was stronger than its evidence. The contrast refutes a generic equation of chain of custody with one physical-flow shape; it does not establish the exact negation of H as coded. **Next separating question:** which scheme rule ties this administrative entitlement to this physical object? Without that rule, neither an implication nor a prohibition follows. The manual record already identifies the scheme-specific evidence prerequisite. Retaining the withdrawn negative is part of the result.

### 7.8 G → W, and the stronger “aggregation requires interaction” conjecture

**Origin:** G→W was enumerated but not established; the interaction question was human-selected and already seeded by the manual analysis. **Support:** 1 / 1, Safety-II. **Known-premise UNKNOWN:** ISA 705, ISO 17021 and Solove. **Counterexample to G→W:** none explicitly established. **Separating case against the stronger conjecture:** Solove's student workload adds individually reasonable assignments into excessive total work ([entry, 73–82](../catalog/sources/solove-2013-privacy-self-management.md)). Pairwise information interaction is unnecessary for that argument. The same source separately discusses combination changing identifiability (83–92).

**Interpretation:** labels omit quantities as well as relations. “Needs more than labels” is broader than “needs interactions.” This is a worked-argument separation, not an executable dependency or an ABSENT cell for W. **Next separating question:** hold the multiset of member labels fixed; is a count/quantity sufficient, or must arrangement/context also vary? ISA 705 paragraph 10 ([entry, 64–68](../catalog/sources/isa-705.md)) and ISO 17021 systemic linkage ([entry, 67–71](../catalog/sources/iso-iec-17021-1-2015.md)) supply the other comparisons. All were already available in the manual discussion; no new aggregate operator follows.

## 8. Coding corrections and negative evidence

[The correction ledger](experiments/attribute-exploration-2026-09-25/coding-review.json) records every changed semantic cell without overwriting the initial context. In addition to ISA 230/B, MIL/W and ISO 22095/H, EDPB/F changed to UNKNOWN: legal basis, EEA reference and replacement history alone fail F's inclusion rule. Greenland/E stayed PRESENT but its locator moved to the confidence-interval passage, aligning its referent with U. Co-occurrence in one article must not silently join arguments about different objects.

The sole reviewed ABSENT source cell is IEC/C: the scoped publisher statement expressly supplies no flicker tolerance limits ([entry, 70–74](../catalog/sources/iec-61000-4-15.md)). This refutes **criterion supply in that reading**, not criterion/observation distinction everywhere. There are no reviewed known-premise violations among the eight selected implication questions. The tempting initial book-and-claim violation was withdrawn. That scarcity is why this table cannot support a broad semantic implication claim.

The experiment found genuine separating cases already known manually: authentic copy versus truthful original; absent record under a recording expectation; global procedure coverage versus realized interval; workload sum versus information interaction. It did not manufacture ABSENT cells for them when the exact chosen column asked a different question.

## 9. Leave-one-family-out

All 22 source buckets are individually removed for each selected question in `exploration.json`. “Survives” here means support remains in at least two buckets; “weakens materially” means removal reduces multiple buckets to one; “disappears” means no supporting row remains. “Cannot tell” applies when there was no reviewed support to begin with, or an unrelated removal leaves only the same single-family support: that cannot establish cross-family recurrence. These operational labels concern recurrence, not truth. An unresolved implication can retain support without becoming established.

| Candidate or attribute | Important removal | Result |
| --- | --- | --- |
| R→E, 3 rows / 2 buckets | ARCHIVAL, or US-FRE | Weakens materially to one bucket. Removing any other bucket leaves two. |
| U→E, 2 / 1 | Confidence framework | Disappears. No broad statistical independence established. |
| Initial F&B→W, 2 / 2 | IAASB, or DOD-CM | Initially weakens; after coding review cannot tell from support because none remains. |
| C→S, 2 / 2, unresolved | IAASB, or JCGM | Weakens to one; never an established implication. |
| R→I | ARCHIVAL | Disappears. Constitutive identity remains source-family support here. |
| T→L | IASB | Disappears; the witness temporal replay does not fill this source gap. |
| E&S→H | ISO-COC | Disappears. |
| G→W | SAFETY-II | Disappears. |
| G alone, 4 / 4 | IAASB, ISO-MGMT, Safety-II or privacy critique | Three buckets remain, but they support heterogeneous extra-input needs. |
| D alone | IAASB | Disappears. This sample cannot test cross-family delegation recurrence. |
| O alone | IESBA or Marx | Weakens to one; overlap is source-declared in both, with no shared derivation identified in the held accounts. |

Collapsing all statistical rows into one conservative family does not improve U→E and reduces broader E support. Collapsing the two records traditions does not change R→E: the ISO metadata row had no R. This matters: ancestry membership alone cannot furnish a missing semantic cell. Removing a dominant family does not falsify the pattern; it bounds what this corpus slice can claim about recurrence.

## 10. Attack on the nine pattern families

These verdicts concern the **operational grouping tested here**, not a rewrite of the earlier synthesis or revocation of an earned pattern on the basis of missing cells.

| Existing family | Verdict | Coherence, ancestry, separation and smaller structure |
| --- | --- | --- |
| Scoped force | NARROWED | F retains six buckets, but status/adoption evidence alone was too permissively coded. Smaller useful question: what condition changes this instrument's permitted force/use? No other family absorbs that relation. Pearce prevents a global evidential-use rule. |
| Criteria-mediated decisions | SPLIT | C and S do not coincide: 5 criterion rows, only 2 also show S. Separate criterion supply from its allocation. JCGM collapse reduces recurrence but does not erase the distinction. IEC's method-without-tolerance boundary remains essential. |
| Evidence with limited reach | CONFIRMED_AS_PATTERN | Seven buckets support some explicit limit, not one mechanism. N is a narrower definitional case; R→E is not new corroboration. No generic uncertainty/strength order earned. This remains a useful reusable question about inferential licence. |
| Allocated responsibility | INSUFFICIENT_DATA | D has one IAASB row; S is not a substitute for retained responsibility. Cannot assess the full manual pattern's cross-family claim from this context. Do not merge allocation into criteria merely because one source combines them. |
| Records and referents | SPLIT | Epistemic separation R and constitutive identity I answer different questions. Only archival bond has both. Identity is not absorbed by evidence reach, although R's broad definition largely is. The manual record already carried this boundary. |
| Change against retained baseline | NARROWED | B has three buckets after removing retained aim as a proxy. Permission, actual departure, unchanged document and changed financial reading must remain distinct. No common change operator established. |
| Time-relative readings | SPLIT | T has three buckets, L two, intersection one. Separate coordinate roles from judgment-review rules. Neither contains the other. The source matrix misses the executable historical-filter detail supplied by manual precedents. |
| Aggregation and coverage | SPLIT | G spans four buckets but combines quantities and interactions; P has no source support in this trial. Separate completeness, quantitative accumulation and relational/contextual judgment. No generic interaction or aggregate operator; not absorbed by procedure/output. |
| Procedures under alternatives and feedback | TOO_HETEROGENEOUS | U belongs to the confidence family, V to selection analysis, Q to ICH; Safety-II contributes W/G. Coincidence does not justify joining their mechanisms. Useful as a question-generating grouping only. |

No MERGED result was justified. Even a coincident intent can be produced by row scope and sparse coding. No new **CANDIDATE_PATTERN** met the required two materially different supporting cases, ancestry account, counterexample attempt and novelty test. Renaming “evidence with limited reach” as “licence depends on context” would not be a discovery.

## 11. The ten resistant cases as test data

The closest evidence for each row is the corresponding catalog entry linked in the context appendix, with reading limits retained. This table reports what the experiment clarified and what it could not test. It does not claim that a single coded attribute exhausts the source.

| Case | What the context captures | What remains; useful discriminating witness |
| --- | --- | --- |
| Arrow | No SOURCE-PRESENT cells: original proof unavailable | Secondary account can suggest collective-rule questions, not establish the theorem. A finite profile/rule enumeration could find a violation of a specified property, not prove the unrestricted impossibility result. This is an evidence boundary before a semantic gap. |
| Morey | U/E; two designed worked cases, one family | Long-run coverage versus fixed realization. Execute the trivial all-real/empty procedure with its exact probability model. The matrix cannot compute coverage or conditional probabilities. |
| Gelman/Loken | V/E; selection-regime worked comparison | Same actual analysis can come from different selection functions on unobserved data. Hold actual output fixed and vary the function elsewhere. This differs from Morey's procedure/output property, though both need alternatives. |
| ICH E9(R1) | Q only | A strategy changes the target question; missing measurements for a fixed estimand are another problem. One trial history and two targets could distinguish answers. No inference from Q to statistical V was earned. |
| Safety-II | W/G | Success/failure can arise from adaptive variability in context. Hold adaptation fixed and vary its surroundings. No causal equation or feedback rule was extracted from the matrix. |
| Duranti | I and broad R/E | Identical content can be distinct records under the archival-bond theory. Hold content fixed, change its constitutive relations; use that theory's identity oracle. Authentication is a different test. |
| ISO 22095 | E/S plus H in book-and-claim | A framework is not the particular scheme's entitlement/conservation rule. Compare administrative transfers with physical shipments only after specifying the scheme. The initial negative overreach demonstrates this evidence limit. |
| In re H / Pearce | F/E in the actual held carrier | Permitted use varies by proceeding. Hold allegation and evidence fixed, change the legal context. No general truth score captures institutional permission; original In re H is not newly read. |
| ISA 705 | G/E | Individual sufficiency need not settle an overall opinion when uncertainties interact. Hold member labels fixed and vary supported interaction facts. The matrix supplies no professional decision rule. |
| Solove | G; workload worked case | Count/quantity and information combination are distinct reasons local adequacy does not settle the whole. Compare an additive workload world with a combination-dependent identification world. Both were already distinguished in the retained text and manual discussion. |

The four earlier omissions remain **research findings, not primitive candidates**. Counterfactual alternatives separates procedure performance across samples from a selection function across possible datasets. Question construction separates changing an estimand from missing an answer to a fixed estimand. Constitutive relationships separates establishing object identity from authenticating a claim about it. Interaction effects must not swallow additive overload. These are useful formulations, but each has a predecessor in the manual source discussion, resistant cases or proposed witnesses; the experiment supplies no novelty claim for them.

## 12. Correlation, dependency and Semantic Core comparison—last

The [corpus-phase closure](experiments/attribute-exploration-2026-09-25/corpus-phase-closure.md) was written before fresh implementation inspection. The comparison uses the literature assessment's composition discipline: try separate propositions, references, relations, evidence and domain computations before alleging an inexpressible distinction. Recurrence establishes possible reuse, not irreducibility; irreducibility would not settle foundational placement.

Five statements must stay separate:

1. **Observed correlation:** the table contains these PRESENT cells together.
2. **Source-declared dependency:** a provision/argument expressly links them, such as ISA 580's required-yet-insufficient representation.
3. **Repository interpretation:** the analyst codes that linkage as N/E or compares it with another source.
4. **Executable dependency:** a particular procedure or fixture computes/refuses something. The matrix calculation executes counting, not the source's legal, statistical or professional rule.
5. **Proposed semantic invariant:** a generalized rule that would need its own oracle and counterexamples. None is earned automatically here.

| Explored structure | Existing composition and inspected boundary | Mismatch classification |
| --- | --- | --- |
| R/E and N/E | Separate record/content and world propositions with bearings and provenance. `standing()` consumes bearings proposition by proposition ([model, 1028–1085](../src/reconnaissance/model.ts)); licences remain kind-based ([368–387](../src/reconnaissance/model.ts)). | **MISSING_RULE** for any proposed universal transfer. The earlier weak-record content/world licensing limitation remains a known **DERIVATION_GAP** in that reading; this trial supplied no new forcing fixture or representational gap. |
| U/E and V/E | Domain procedure identity, scenarios and projections can retain procedure and result separately; arbitrary domain computation can compare alternatives. | **MISSING_RULE** for a chosen statistical oracle and **DERIVATION_GAP** if expecting the generic machinery itself to calculate sampling/selection behaviour. Not demonstrated REPRESENTATIONAL_GAP. |
| F/B/W | Separate prescriptions, permissions, observed facts and retained originals. Current divergence requires a settled prescriptive proposition and contradicting evidence of what runs ([model, 1135–1144](../src/reconnaissance/model.ts)). | **MISSING_EVIDENCE** for withdrawn cells; **MISSING_CONSUMER** where a particular domain comparison of two separate propositions is desired. No new departure object required. |
| C/S and D | Referenced parties and separately supported setting, application and delegation relations; normative settlers are declared inputs ([normative, 162–186, 425–441](../src/normative/normative.ts)). | **MISSING_EVIDENCE** for unresolved source allocations; **MISSING_RULE** / **MISSING_ENFORCEMENT** for a domain's entitlement or delegation constraints. Existing general conferred-entitlement limit is not solved by an ancestry count. |
| R/I | Separate identifiers plus contextual relationships faithfully record the archival account. | **MISSING_ENFORCEMENT** for a selected identity rule; **UNKNOWN** whether a future concrete composition fails. No content-hash identity rule is forced by current references. |
| T/L | Event occurrence and provenance capture are separate ([events, 155–156, 212–215](../src/library/events.ts); [provenance, 8–12](../src/kernel/provenance.ts)). A replay filter and a decision-review policy remain different computations. | **MISSING_RULE** for reopening/finality; **MISSING_CONSUMER** for a requested historical judgment view. Existing time fields do not imply either policy. |
| E/S/H | Separate physical and administrative objects/flows, attributed claims and a named scheme's domain projection. | **MISSING_EVIDENCE** for scheme rules; **DERIVATION_GAP** for entitlement/conservation if expecting generic evaluation to compute it. |
| G, quantities and interactions | Member terms and completeness are already separate ([normative, 241, 321–349](../src/normative/normative.ts)); `weakest`/`strongest` at 696–703 are specific readings, not collective-choice or privacy operators. Add a separately supported collective proposition and the actual domain rule. | **MISSING_RULE** and **DERIVATION_GAP**, not evidence of irreducible aggregation. P's empty source column is **MISSING_EVIDENCE in this experiment**, not a software omission. |
| Q and A | Inquiry questions and purpose-bound procedures ([inquiry, 112–182](../src/inquiry/inquiry.ts)); search evidence with scope/coverage, a negative proposition and its licence. | **MISSING_RULE** for an estimand transformation or an absence oracle. Neither a question record nor a search alone entails the answer. |

No mismatch was demonstrated to be a new **REPRESENTATIONAL_GAP**. No TypeScript shape was designed. Generic domain expressibility is not the same as an implemented consumer or a proved faithful derivation; the table does not claim that an arbitrary prose statement makes its semantics executable.

The cross-pack comparison, performed after initial questions, reinforces this restraint. The [original review](cross-pack-semantic-review-2026-09-25.md) proposed changes; the [adversarial review, sections 1–4](cross-pack-semantic-review-adversarial-2026-09-25.md) challenged expressibility and unsafe licensing. Rule/practice recurrence survives; **DEPARTURE did not survive as a primitive**. [Remediation, sections 2–3](cross-pack-semantic-review-remediation-2026-09-25.md) repaired acceptance ordering and narrowed divergence. Current `acceptancesOf` and divergence code and the [remediation fixtures](../tests/reconnaissance/remediation-2026-09-25.test.ts) were inspected, not rerun. Repaired defects are not current findings. The existing five narrow limitations in the manual record are neither reopened nor enlarged by this experiment.

## 13. What this method added—and missed

**Added:** explicit numerical ancestry discount; complete UNKNOWN accounting; a reproducible small context; an audit trail for three withdrawn positive cells and one withdrawn negative; a clear demonstration that a source-level conjunction can join unrelated passages unless referents are checked. These are useful controls on the analyst's work. They did not yield a previously unknown semantic challenge. The loss of the F/B/W triangle is an experiment-local correction, not a discovery that permission, purpose and practice differ.

**Manual analysis already had:** the eight separating questions' substantive distinctions; the ten outlier mechanisms; overlap rather than partition; permitted use by institution; authentic record versus truth; temporal coordinates versus historical judgment; and the need for more than member labels. In particular, the [manual record, sections 15–16 and 21](standards-corpus-semantic-patterns-2026-09-25.md) already names changed estimands, constitutive identity, counterfactual procedures, cumulative workload and interaction. The refined wording in this record does not count as novelty.

**Manual analysis supplied things FCA missed:** the actual clause conditions and exceptions, who decides and under what mandate, mathematical probability spaces, exact witness oracles, retained-source reading limits, and current code boundaries. A flat source×attribute table loses the binding between actor, object, purpose and time. It cannot tell whether two attributes concern the same referent, whether a dependency is causal or normative, or whether an apparent counterexample violates a scope assumption. The initial coding errors show those losses in practice.

There is no controlled comparison with another analyst and no inter-coder reliability estimate. The attribute vocabulary was deliberately informed by earlier work; therefore the trial is biased toward rediscovery and is not a clean test of unsupervised discovery. That limits a general negative conclusion but does not alter the practical answer for this requested next experiment.

## 14. Cost, verification and recommendation

One analyst authored 860 cells across 43 objects. Most UNKNOWN cells were materialized by rule, not the result of 860 exhaustive searches. Initially there were 76 non-UNKNOWN source/witness cells to justify; review changed four source states and tightened one locator. Repeated source paragraphs sometimes support several cells; that is not independent evidence. Thirty-five source objects correspond to fewer distinct files because two ISO models and an adoption identity are scoped separately. There was no second coder, primary-source acquisition or external scenario execution.

The computation is small: dependency-free Node scripts, intersection closure over 20 attributes and bounded implication enumeration. The substantive cost was defining attributes, checking their scope and genealogy, and resisting stronger negatives than the held text warrants. The observed interval from protocol recording at 19:13:28 UTC to the first completed document/data verification at approximately 19:35 UTC was about 22 minutes of agent wall time, excluding earlier instruction/background reading and the final editorial pass. This is not human effort or a controlled speed comparison. Reproduction commands and verification are in the experiment README. Checks cover ternary handling, duplicate-row invariance of formal intents, refusal to union family cells, bounded-basis equivalence, data regeneration, retained-evidence hashes and document references. These are experiment checks, not new Semantic Core tests.

**Recommendation:** drop broad FCA/lattice generation as the next routine research step for this corpus. Do not buy more standards or expand the table to rescue it. Optional attribute exploration may be kept as a short review technique for a specific disputed implication, provided its rival coding, UNKNOWNs, ancestry and counterexample question are explicit. This experiment did not establish that the formal computation adds value over such manual comparison.

If a future concrete promotion warrants another trial, first specify the competing compositions and one discriminating oracle. A small blind comparison could then ask whether formal assistance produces a separating case manual comparison misses. That is a conditional evaluation design, not a recommendation to repeat this sparse corpus-wide exercise now.

The earned result is **no new semantic pattern or challenge beyond the manual review; useful audit controls, but no case for adopting the lattice as a standing instrument**.

## Appendix: inspectable context inventory

The following tables are generated from the reviewed contexts by `inventory.mjs`. PRESENT and ABSENT are listed explicitly; all other dictionary attributes are UNKNOWN. Exact cell locators, source hashes, reading-depth fields and reasons are in the linked JSON, not inferred from the short labels here.

<!-- CONTEXT-INVENTORY -->

### SOURCE context

| Object / held entry | Scope | Family bucket | PRESENT | ABSENT |
| --- | --- | --- | --- | --- |
| [faa](../catalog/sources/faa-ac-20-174.md) | Recognition of ARP4754A and limits on the recognized route | FAA | F | — |
| [jcgm](../catalog/sources/jcgm-106-2012.md) | Clauses 1, 3.3 and 8 | JCGM | C | — |
| [ilac](../catalog/sources/ilac-g8-2019.md) | Purpose and decision-rule clauses 2/4/6/7 | JCGM | C, S | — |
| [isa320](../catalog/sources/isa-320.md) | Materiality planning/evaluation, paragraphs 2–6 | IAASB | C, S | — |
| [isa580](../catalog/sources/isa-580.md) | Written representations, paragraphs 3–4 | IAASB | E, N | — |
| [fre](../catalog/sources/us-federal-rules-of-evidence.md) | Selected rules 801/803/901 | US-FRE | E, R, A | — |
| [coc-book](../catalog/sources/iso-22095-2020.md) | Clause 4 common functions/claim limit and 3.3 book-and-claim model | ISO-COC | E, S, H | — |
| [coc-identity](../catalog/sources/iso-22095-2020.md) | Clause 4 common functions/claim limit and 3.3 identity-preserved model | ISO-COC | E, S | — |
| [isa600](../catalog/sources/isa-600.md) | Paragraphs 11, 14 and 53 | IAASB | D, S | — |
| [bond](../catalog/sources/duranti-guercio-1997-archival-bond.md) | 1997 conference archival-bond argument | ARCHIVAL | E, R, I | — |
| [copies](../catalog/sources/duranti-diplomatics-1989-1992.md) | Authentic copies and false originals | ARCHIVAL | E, R | — |
| [mil](../catalog/sources/mil-hdbk-61a-se-2001.md) | Section 6.3 deviation | DOD-CM | F, B | — |
| [isa230](../catalog/sources/isa-230.md) | Paragraph 12 and A19 | IAASB | F, W | — |
| [ias8](../catalog/sources/ias-8.md) | Paragraph 5 and estimate-change rule | IASB | B, T, L | — |
| [epcis](../catalog/sources/gs1-epcis-2-0.md) | Event times and ErrorDeclaration | GS1 | B, T | — |
| [isa560](../catalog/sources/isa-560.md) | Paragraphs 2, 5 and 10–17 | IAASB | F, T | — |
| [isa705](../catalog/sources/isa-705.md) | Paragraph 10 interacting uncertainties | IAASB | E, G | — |
| [iso17021](../catalog/sources/iso-iec-17021-1-2015.md) | Definitions 3.12–3.13 | ISO-MGMT | C, G | — |
| [morey](../catalog/sources/morey-et-al-2016.md) | Procedure/realized interval distinction | NEyman-CI | E, U | — |
| [gelman](../catalog/sources/gelman-loken-forking-paths-2013.md) | Sections 1.2 and data-dependent analysis | SELECTION | E, V | — |
| [ich](../catalog/sources/ich-e9-r1-2019.md) | A.3.1–A.3.3 | ICH | Q | — |
| [safety](../catalog/sources/eurocontrol-safety-i-safety-ii-2013.md) | Work/adaptation table and discussion | SAFETY-II | G, W | — |
| [arrow](../catalog/sources/arrow-1951.md) | Secondary account of social-choice theorem | ARROW | — | — |
| [pearce](../catalog/sources/in-re-h-minors-1996.md) | Pearce 2023 treatment of In re H | UK-COURTS | F, E | — |
| [solove](../catalog/sources/solove-2013-privacy-self-management.md) | Scale and information aggregation | PRIVACY-CRITIQUE | G | — |
| [marx](../catalog/sources/marx-just-culture-2001.md) | Categories, standards of behaviour and hospital policy | JUST-CULTURE | C, O, W | — |
| [iesba](../catalog/sources/iesba-code-2024.md) | R120.5 and 120.6 | IESBA | L, O | — |
| [iec](../catalog/sources/iec-61000-4-15.md) | International publisher scope | IEC-FLICKER | — | C |
| [en](../catalog/sources/iec-61000-4-15.md) | Regional adoption identity only | IEC-FLICKER | — | — |
| [as9100](../catalog/sources/as9100d.md) | Publisher inheritance rationale only | ISO-MGMT | — | — |
| [iatf](../catalog/sources/iatf-16949-2016.md) | Foreword sanctioned interpretation | ISO-MGMT | F | — |
| [issai](../catalog/sources/intosai-issai-200.md) | Paragraphs 2/4/6 | IAASB | F | — |
| [metadata](../catalog/sources/iso-23081-1-2017.md) | Scope and reference only | RECORDS-ISO | F | — |
| [edpb](../catalog/sources/edpb-guidelines-07-2020-controller-processor.md) | Legal basis and replacement history | GDPR | — | — |
| [greenland](../catalog/sources/greenland-et-al-2016.md) | Model selection assumptions and CI item | NEyman-CI | E, U | — |

### WITNESS context

| Object / held entry | Scope | Family bucket | PRESENT | ABSENT |
| --- | --- | --- | --- | --- |
| [w-ci-trivial](../catalog/sources/morey-et-al-2016.md) | All-real versus empty interval example | W-CI | E, U | — |
| [w-ci-subset](../catalog/sources/morey-et-al-2016.md) | Submersible conditional subset example | W-CI | E, U | — |
| [w-fork](../catalog/sources/gelman-loken-forking-paths-2013.md) | Testing regimes 2/3/4 | W-SELECTION | E, V | — |
| [w-load](../catalog/sources/solove-2013-privacy-self-management.md) | Student with several professors | W-SOLOVE | G | — |
| [w-records](../catalog/sources/duranti-guercio-1997-archival-bond.md) | Identical documents, different archival bonds | W-ARCHIVAL | I | — |
| [w-copy](../catalog/sources/duranti-diplomatics-1989-1992.md) | Authentic copy of a false document | W-ARCHIVAL | E, R | — |
| [w-delivery](../corpus/precedents/record-time-vs-occurrence-time.md) | failed-delivery temporal replay | W-SITUATION | T, L | — |
| [w-credit](../corpus/precedents/corrections-never-overwrite.md) | i3-credit-note | W-LEDGER | B | — |
