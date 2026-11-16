# Pack draft: Quality Management & Nonconformity

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: quality management as practised by quality managers and quality engineers who run nonconformity, correction, corrective action and concession processes against stated requirements in manufacturing and supply chains. The pack adopts the ISO 9000 vocabulary tradition (conformity as fulfilment of a requirement) as sharpened by the aerospace concession practice and the automotive 8D tradition; the Juran (fitness for use), Deming (operational definitions, no true value) and Six Sigma (defects per opportunity) traditions are recorded in section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A requirement comes first, and it is named.** Nothing is nonconforming in itself. Nonconformity is the non-fulfilment of a particular requirement (stated, generally implied, or obligatory) by a particular characteristic of a particular object. A record that says "nonconforming" without naming the requirement and its version is an observation, not a nonconformity.

2. **Conformity is determined, never possessed.** Somebody with a method (inspection, test, review) determines at a time that a characteristic fulfils or does not fulfil a requirement. The determination is dated, attributable and fallible; the object does not change when the determination is revised. Two determinations can disagree and both remain on file.

3. **Defect is a different relation from nonconformity.** A nonconformity relates a characteristic to a requirement; a defect relates it to an intended or specified use. An out-of-tolerance dimension that does not affect use is a nonconformity and not a defect; a product that fails its intended use while meeting every stated requirement is a defect with no nonconformity. The distinction carries liability, so the pack refuses to merge them.

4. **Correction acts on the item; corrective action acts on the cause.** Correction eliminates a detected nonconformity (rework, regrade, sorting, replacement). Corrective action eliminates the cause so the nonconformity does not recur. Neither implies the other, and a corrective action is not finished when implemented; it is finished when its effectiveness has been reviewed, and that review can fail.

5. **An authorised departure does not make the item conform.** A concession permits use or release of something that does not conform; the thing stays nonconforming and the permission is bounded by quantity, period and use. A deviation permit is the same kind of permission granted before realization. Neither is a change of requirement; regrade is.

6. **Dispositions differ by what they do to the relation, and therefore by who may choose them.** Rework restores conformity and needs only the process owner. Repair makes the item acceptable for use without restoring conformity, and use-as-is accepts it unchanged; both need the authority that owns the requirement (design authority, customer) or its written delegate. Scrap precludes use and is irreversible only if it is executed, not merely recorded.

7. **The quality record is first person.** It says what we determined, what we decided, who decided and under what authority, and what we did. It does not say what the world is. A customer's dissatisfaction is a fact about the customer and is recorded as a complaint; it becomes a nonconformity only when a requirement is named and found unfulfilled.

8. **Recurrence is judged by cause, not by symptom.** The same symptom from a different cause is a new nonconformity; the same cause producing a different symptom is recurrence of the old one. This makes "did it recur" depend on a root-cause claim that is itself fallible, and the pack accepts that cost rather than counting symptoms.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **requirement** | A need or expectation that is stated, generally implied, or obligatory, identified with a source and a version at the time it is applied. | A measurement result; a customer wish nobody has agreed to; the current revision of a drawing when an older one governed the item. |
| **specified requirement** | A requirement that is stated in documented information (drawing, contract, procedure, statute). | Any requirement; an implied requirement made explicit only after the dispute. |
| **implied requirement** | A requirement that is custom or common practice for the organisation and its interested parties, so that it is understood without being stated. | Whatever one party later says it assumed; a defect claim dressed as a requirement. |
| **characteristic** | A distinguishing feature of an object whose value is determined and compared to a requirement. | The object itself; the requirement about it. |
| **determination** | An activity, with a method and a performer, that finds a characteristic value or a conformity status at a time. | The value found; a decision about what to do with it. |
| **objective evidence** | Data supporting the existence or verity of something, obtainable by observation, measurement, test or other means; for audit, records, statements of fact and other verifiable information. | An opinion; a status field; the absence of a record. |
| **conformity** | The relation "this characteristic of this object fulfils this requirement", as determined by someone at a time. | A property the object has; the word "accepted"; the word "released". |
| **nonconformity** | The relation "this characteristic of this object does not fulfil this requirement", as determined by someone at a time. | A defect; a complaint; an audit observation; an out-of-tolerance value with no governing requirement identified. |
| **defect** | Non-fulfilment of a requirement related to an intended or specified use. Carries liability. Intended use can be shaped by information the provider supplied (manuals, instructions). | Any nonconformity; a nonconformity of a characteristic that does not affect use. |
| **nonconforming output** | An output (product, service, intermediate) for which at least one nonconformity has been determined and not yet dispositioned. | A scrapped item; a conceded item awaiting shipment; a suspect item not yet determined. |
| **suspect** | An object for which a nonconformity is possible but not determined (same lot, same machine, same period as a known nonconformity). | Nonconforming; conforming by default. |
| **escape** | An output released or delivered and later determined nonconforming against a requirement that governed it at release. | A late change of requirement; a customer complaint. |
| **containment** | Interim action to stop nonconforming or suspect outputs from reaching the next stage or the customer while cause is unknown. | Correction; corrective action; a fix. |
| **correction** | Action to eliminate a detected nonconformity, on the item. Can precede, accompany or follow corrective action. | Corrective action; a record edit. |
| **corrective action** | Action to eliminate the cause of a nonconformity and prevent recurrence. There can be more than one cause. Complete only after review of effectiveness. | Correction; containment; the plan to do it; a closed ticket. |
| **preventive action** | Action to eliminate the cause of a potential nonconformity that has not occurred. | Corrective action extended to similar products (that is still corrective, against the same cause). |
| **root cause** | A cause claimed by an investigation, with method and evidence, such that eliminating it is expected to prevent recurrence. A claim, not a fact. | The first cause found; the operator; the symptom restated. |
| **disposition** | The decision, by a named authority, what is to be done with a nonconforming output: rework, repair, regrade, use-as-is, scrap, return. | Its execution; its recording. |
| **rework** | Action on a nonconforming output to make it conform to the requirements. Requires re-verification. | Repair; touching the item at all. |
| **repair** | Action on a nonconforming output to make it acceptable for the intended use; it does not necessarily make the item conform and usually needs a concession. | Rework; maintenance of a previously conforming item (also called repair, but not this pack's sense). |
| **regrade** | Alteration of the grade of a nonconforming output so that it conforms to different requirements. Changes which requirement applies; does not touch the item. | Concession; relabelling without a defined grade. |
| **scrap** | Action to preclude the originally intended use (destruction, recycling, rendering unusable). A disposition that is only complete when executed. | The disposition record; a bin. |
| **concession (use-as-is)** | Permission by an authority to use or release an output that does not conform, generally limited to specified limits, a quantity or period, and a specific use. The item remains nonconforming. | Conformity; regrade; a permanent change of the drawing; permission for a later lot. |
| **deviation permit** | Permission to depart from originally specified requirements before realization, similarly bounded. | Concession (which is after realization); a design change. |
| **release** | Permission to proceed to the next stage or process. | Conformity; delivery; a concession. |
| **verification** | Confirmation through objective evidence that specified requirements have been fulfilled. Status: verified. | Validation; an inspector's signature without evidence; a passed test that tested something else. |
| **validation** | Confirmation through objective evidence that requirements for a specific intended use have been fulfilled. | Verification; customer acceptance. |
| **review of effectiveness** | A determination whether a corrective action achieved the planned result (no recurrence under sufficient exposure). Can conclude effective, not effective, or not demonstrated. | Confirmation that the action was implemented; the passage of time. |
| **audit finding** | Result of evaluating audit evidence against audit criteria; indicates conformity or nonconformity and may identify opportunities for improvement. | A product nonconformity; an auditor's opinion; an instruction to the auditee. |
| **audit evidence** | Records, statements of fact or other information relevant to the audit criteria and verifiable. Acknowledged as accurate by the auditee separately from agreement with the finding. | The finding; the auditee's agreement. |
| **opportunity for improvement** | A finding that names no unfulfilled requirement. | A minor nonconformity. |
| **complaint** | An expression of dissatisfaction made to the organisation where a response is expected. A fact about the customer. | A nonconformity; a defect; a warranty claim upheld. |
| **recurrence** | A later nonconformity attributed to the same cause as an earlier one for which corrective action was taken. | The same symptom; the same part number. |
| **authority (for disposition)** | The party whose requirement it is (design authority, customer, regulator) or its written delegate, such as a material review board. | The person who found the nonconformity; the most senior person present; the ERP user with the approval role. |
| **quality record** | A document stating results achieved or providing evidence of activities performed, which needs no revision control and is not overwritten. | A controlled document (procedure, drawing) that is revised. |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The bracket that was in tolerance last year

**Actors and things:** Kovinar Ptuj (a machining supplier); Aerostrukture Brno (customer and design authority); drawing 447-118 revision C (hole diameter 8.0 plus or minus 0.10) and revision D (plus or minus 0.05); inspector Lea Fabjan; quality manager Tomaž Krajnc; 40 brackets in stock.

**Story:** The brackets were machined in March 2025 against a purchase order that cited revision C. Revision D was issued by Aerostrukture in September 2025. In October, Lea, newly assigned, inspects the stock against the current drawing in the document repository, measures holes between 8.06 and 8.08, and raises a nonconformity report on all 40. Tomaž asks which requirement governed the brackets. The purchase order, the works order and the certificate of conformity all say revision C. Aerostrukture's buyer, asked, says they now want revision D parts and would like the old ones "treated as nonconforming". Lea's measurements are not disputed by anyone.

**Semantic question:** Is a measurement outside the current tolerance a nonconformity? Only against a requirement that governs the object; here revision C governs, so the determination against C is "conforms" and the determination against D is "does not conform", and both are true determinations against different requirements. Does the customer's wish to have D parts change the brackets' status? No; it is a new requirement for future supply, or a negotiation about the stock, not a nonconformity.

**Tempting collapse:** *outside current tolerance → nonconforming*; *customer wants it treated as nonconforming → it is nonconforming*. The pack records two determinations, each with its requirement and version, and a commercial request, and refuses to write one status on the brackets.

### 2. Painted red, shipped green

**Actors and things:** Elektromeh Celje (a contactor maker); painter Damir Hasanović; the paint code table in the ERP; quality engineer Nika Poljanec; corrective action CA-2026-014; a customer's incoming inspector in Graz.

**Story:** In February 2026 a lot of 300 housings is painted RAL 3000 red instead of the ordered green. The lot is stripped and repainted (a correction) and re-verified. Nika investigates: the paint code table maps two article numbers to the same code. The table is fixed (corrective action) and CA-2026-014 is marked "implemented" on 20 February. In May a second lot arrives in Graz red. Damir had overridden the code by hand because the green paint line was down and he "knew" the housings were red for that customer. The customer writes: "your corrective action was ineffective, this is a recurrence."

**Semantic question:** Was the corrective action effective? The cause it addressed (the table) did not produce the May lot; a different cause did, so against its own cause the action is effective and the May event is a new nonconformity with the same symptom. Is the customer wrong? Not about their experience; they received red housings twice. Is CA-2026-014 finished on 20 February? No, it was implemented then and never reviewed; the review happens now and concludes "effective against the table cause; a second cause exists".

**Tempting collapse:** *repainted → corrected and prevented*; *implemented → closed*; *same symptom → recurrence*. The pack records the correction, the corrective action, the effectiveness review as a separate dated determination, and a second nonconformity with its own cause claim.

### 3. Use as is, but not conforming

**Actors and things:** Kovinar Ptuj; Aerostrukture Brno's material review board (design authority); concession request CR-0871 for 12 landing-gear bushings with a bore 0.05 mm under the low limit; buyer Petra Sedej at Kovinar; the ERP status field; a later lot of 30 bushings.

**Story:** In April 2026 Kovinar finds the under-size bore after final grinding. Rework is impossible (material cannot be added), so Kovinar submits CR-0871. The MRB grants use-as-is for the 12 serial numbers, this purchase order only, with the condition that the certificate of conformity references the concession identifier and the parts are labelled. In July a new lot of 30 shows the same bore condition. Petra sees "Accepted" against the article in the ERP and ships all 30 with a clean certificate. Aerostrukture's receiving inspector finds the bore, finds no concession reference, and declares an escape. Petra objects: "the deviation was accepted in April."

**Semantic question:** Did the April concession make the bushings conform? No; it permitted use of 12 named nonconforming parts and the parts remained nonconforming, which is exactly why the certificate had to reference the concession. Does a concession extend to a later lot with the same condition? Not unless it says so; it was bounded by serial numbers and order. Who may say the 30 are usable? The design authority, again, by a new concession, and nobody at Kovinar.

**Tempting collapse:** *concession → conformity*; *accepted once → accepted for the condition*; *ERP status "accepted" → the article is approved*. The pack records the concession as a bounded permission attached to named items, keeps their nonconformity in force, and records the July shipment as an escape with a false statement of conformity.

### 4. The complaint with no requirement

**Actors and things:** a logistics operator in Koper (customer); a handheld cable tester; the data sheet (battery life at least 5 hours continuous); the quick-start leaflet ("lasts all day"); complaints handler Maja Vidmar; test engineer Rok Šuštar.

**Story:** The customer complains in March 2026 that the tester "goes flat after six hours" and demands replacement under warranty. Rok measures three returned units at 6.1 to 6.4 hours. Maja records the complaint and finds no requirement unfulfilled against the data sheet. The customer's technician points to the leaflet: "all day" means a ten-hour shift. Product management says "all day" was marketing copy. Maja must decide what the file says about this event.

**Semantic question:** Is the complaint a nonconformity? Not against the specified requirement; the units fulfil it. Is it nothing? No; it is a complaint, a fact about the customer, and it stays on file whether or not any requirement is unfulfilled. Does the leaflet create a requirement or a defect? The pack records that the question is referred to the owner of the requirement, since information supplied by the provider can shape intended use, and that until answered the units are conforming and the complaint is open.

**Tempting collapse:** *complaint → nonconformity*; *no nonconformity → complaint closed*; *marketing text → requirement*. The pack records the complaint, the determination of conformity against the data sheet, and an open question about an implied requirement, each as its own dated entry.

### 5. The auditor's finding and the line's nonconformity

**Actors and things:** internal auditor Blaž Gorenc; the final inspection procedure QP-08 (inspector signs each record); inspection records for week 14 with no signatures; production manager Irena Kos; 1,900 measured and in-tolerance parts.

**Story:** Blaž finds that every final inspection record in week 14 carries measurements but no inspector signature. He raises a nonconformity against QP-08. Irena says the parts are all in tolerance, the measurements are in the system, and "nothing is nonconforming". Blaž asks her to acknowledge that the records are unsigned; she does. She refuses to agree that this is a nonconformity because "no product was affected". Two days later it emerges that the shift inspector was on leave in week 14 and the measurements were entered by the machine operator.

**Semantic question:** Against what requirement is the finding raised? The procedure's requirement for who verifies and how it is evidenced, not the product specification; it is a nonconformity of the system. Are the 1,900 parts nonconforming? Not determined; they are suspect, since the verification that would have supported "conforms" was not performed by the required person. Is auditee acknowledgement of the evidence the same as agreement with the finding? No, and the pack keeps the two separate.

**Tempting collapse:** *parts in tolerance → no nonconformity*; *system nonconformity → product nonconformity*; *auditee acknowledged the evidence → auditee accepted the finding*. The pack records a system nonconformity against QP-08, the acknowledgement of evidence, the disagreement over classification, and 1,900 suspect items pending re-verification.

### 6. Repair is not rework

**Actors and things:** foundry supervisor Jure Rebernik; a pump housing casting with surface porosity; welder Anton Pirc; design authority (the pump maker in Ljubljana); the certificate of conformity; a customer auditor, Katarina Zupan, six months later.

**Story:** Jure is authorised to approve rework. He orders Anton to weld-fill the porosity, records it as "rework", and the housing ships with a certificate stating conformity to the drawing. The drawing prohibits weld repair without design authority approval. Six months later Katarina finds the weld during a source inspection of a later batch, traces the record, and asks why a repair was recorded as rework. Jure says the housing "was made good".

**Semantic question:** Is weld-filling rework or repair? The drawing decides: welding does not restore conformity to a drawing that forbids it, so it is repair, which makes the item acceptable for use at most and needs the design authority. Does calling it rework change who may authorise it? No; the label chosen does not change the relation, so Jure's approval was outside his authority. What is the certificate? A statement of conformity that was false when made, which turns the shipment into an escape.

**Tempting collapse:** *made good → made conforming*; *the supervisor may approve rework → the supervisor approved this*; *certificate issued → conformity established*. The pack records the disposition as repair without authority, the false certificate, and the escape, and does not rewrite Jure's original record.

### 7. The deviation permit that arrived after the pour

**Actors and things:** the foundry; alloy lot 26-0412 (certified, but from a source not on the approved list); request DP-19 sent to the design authority on Monday; the approval email dated Thursday; the pour on Tuesday; quality manager Špela Rant.

**Story:** Facing a shortage, the foundry requests a deviation permit on Monday to use lot 26-0412. The design authority approves on Thursday, in a form headed "Deviation permit". The castings were poured on Tuesday because the production planner assumed the approval would come. Špela must record what the Thursday approval is.

**Semantic question:** Is the Thursday document a deviation permit? A deviation permit is permission to depart before realization; the castings were already realized, so, whatever the heading says, the approval is a concession for nonconforming castings. Does this matter? Yes: a concession attaches to the specific castings poured, while a permit would have attached to the departure itself, and the design authority may want to know it is approving a fact rather than a plan. Was the Tuesday pour authorised? No; the castings were nonconforming from the moment of pouring until the concession.

**Tempting collapse:** *approved → was permitted*; *form title → kind of authorisation*; *approval arrived → the interval before it disappears*. The pack records the request, the unauthorised realization, and a concession dated Thursday, and notifies the design authority that its permit was in fact a concession.

### 8. Scrap that came back

**Actors and things:** 400 connectors dispositioned scrap in January 2026 for a cracked latch; the scrap disposition record signed by quality engineer Vid Hočevar; the red scrap bin; a line feeder; an assembly returned by a customer in June with a cracked-latch connector whose date code matches the scrapped lot.

**Story:** The disposition was scrap; the record says so and is signed. Nobody rendered the connectors unusable; the bin sat by the line and was refilled into a feeder by a temporary worker who read the red bin as "priority". In June the customer return arrives. Vid finds his own record and is asked whether the connectors were scrapped.

**Semantic question:** Was the disposition made? Yes, in January, by an authorised person. Was it executed? No, and the record never claimed execution, only decision; the pack requires them to be separate facts. Is the June connector nonconforming? Yes, against the same requirement as in January, and it is an escape of an item that a record described as removed from use.

**Tempting collapse:** *disposition recorded → disposition executed*; *scrap → gone*; *signed → done*. The pack records the decision, the missing execution as an absence discovered in June, and the escape, and does not alter the January record.

### 9. Effective, according to whom

**Actors and things:** corrective action CA-2026-031 (a fixture change against a drilling-position nonconformity that occurred about once in 500 parts); its owner, production engineer Gregor Lah; quality engineer Nika Poljanec; 12 parts produced in the 30 days after implementation; the customer's closure deadline.

**Story:** Gregor implemented the fixture change on 3 June and, on 3 July, proposes closing the action: 30 days, zero recurrences. Nika points out that 12 parts were produced in that window against a historic rate of one in 500, so the absence of recurrence is what one would expect whether or not the action worked. Gregor says the customer requires closure within 30 days and that "no evidence of failure" is what closure means. The customer's supplier quality engineer, asked, says she wants "verified effective" on the form.

**Semantic question:** Is "no recurrence in 12 parts" evidence of effectiveness? It is compatible with effectiveness; it does not demonstrate it. What may the review conclude? "Effectiveness not demonstrated; exposure insufficient", which is distinct from "not effective" and from "effective". Can the action be closed on the customer's deadline? The record can say what the customer asked and what was determined; it cannot say "verified effective" without evidence.

**Tempting collapse:** *no recurrence → effective*; *deadline reached → review done*; *not demonstrated → failed*. The pack records the review as a determination with an explicit third outcome, EFFECTIVENESS NOT DEMONSTRATED, with the exposure that would make a conclusion possible.

### 10. Whose requirement is implied

**Actors and things:** Kovinar Ptuj; a conveyor manufacturer in Maribor (customer); a shaft made to drawing 2210-05 (all dimensions in tolerance); the customer's own bearing housing, changed by the customer in 2025 without notice; assembly failures at the customer; the purchase contract, which says "parts shall fit the customer's assembly"; a contract review record from 2023.

**Story:** In 2026 the customer reports that Kovinar's shafts no longer fit and raises a nonconformity. Kovinar shows that the shafts conform to the drawing. The customer shows the contract clause about fit. Kovinar answers that "fit" was understood by both parties in 2023 to mean fit to the 2023 housing, and the 2023 contract review record says nothing either way. The customer's engineer says everyone in the trade knows a supplier keeps up with the customer's product. Kovinar's quality manager says nobody told them the housing changed.

**Semantic question:** Is "fits the customer's assembly" a requirement in this pack's sense? It is stated, so it is a specified requirement, but its content depends on which assembly, and that is exactly what is disputed. Is the fit-to-the-new-housing requirement generally implied (custom or common practice for both parties)? The pack has no evidence either way: the contract review is silent, no prior change notice exists, and the parties disagree about trade custom. The pack records CANNOT BE STATED for the nonconformity, keeps the shafts' conformity to the drawing as a separate determination, and states what would close it: an agreed reading of the clause by the parties, a contractual ruling, or a stated requirement (a drawing change or change-notice obligation) applied to future supply. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *conforms to the drawing → conforms to the contract*; *the customer says it is implied → it is implied*; *disputed requirement → no requirement*. The pack records a typed non-answer and refuses to let either the drawing or the customer's assertion settle the content of the clause.

## D. Three hero fables

- **3. Use as is, but not conforming**: carries the pack's central claim that an authorised departure is a bounded permission attached to named items and does not change the conformity relation, together with who may grant it and what a false certificate is.
- **9. Effective, according to whom**: carries the difference between correction, corrective action and its review, and forces a third outcome (not demonstrated) between effective and not effective, which the discipline requires but rarely records.
- **10. Whose requirement is implied**: the ambiguous hero. It carries the pack's foundation, that nonconformity presupposes a named requirement, to the point where the requirement's content cannot be settled from the records, and it shows the pack recording a typed non-answer rather than a status.

Together they touch three different joints: what a permission does to a relation (3), what a review of an action can conclude and on what exposure (9), and where the requirement itself comes from (10). None repeats another's distinction; 3 is about authority and boundedness, 9 about evidence and absence, 10 about the prior existence of the requirement. The fourth to add would be **1. The bracket that was in tolerance last year**, because it makes the requirement a time-indexed and versioned thing, which the other three take for granted, and because a system that cannot hold two determinations against two versions will collapse fable 10 as well.

## E. Mutation ideas

Conceptual only; none is implemented.

**3. Use as is, but not conforming**
- `concession granted → item conforms`
- `concession for these serials → concession for this condition`
- `ERP status accepted → article approved for supply`
- `certificate issued → conformity established at delivery`
- `MRB approval → supplier may reuse the approval`
- `nonconformity dispositioned → nonconformity closed`

**9. Effective, according to whom**
- `no recurrence observed → effective`
- `implemented → closed`
- `not demonstrated → not effective`
- `customer deadline reached → review performed`
- `review by the action owner → independent review`
- `same symptom absent → same cause eliminated`

**10. Whose requirement is implied**
- `conforms to the drawing → conforms to all requirements`
- `customer asserts a requirement → requirement exists`
- `requirement disputed → no requirement`
- `contract clause exists → its content is determined`
- `CANNOT BE STATED → nonconformity absent`
- `later agreement on the clause → the 2026 shafts were nonconforming all along`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of quality management.

- Whether audit findings are graded major or minor, and what follows from the grade; fable 5 has one ungraded finding.
- How many parts constitute sufficient exposure for a review of effectiveness; fable 9 says 12 is not enough at one in 500 and says nothing about a rule.
- Sampling plans, acceptance quality limits and whether a lot may be accepted on a sample; every fable inspects the items it names.
- Measurement uncertainty and decision rules at the tolerance limit; fable 1's measurements are treated as undisputed and no fable has a value within the uncertainty band.
- Process capability, control charts and whether an in-control process makes an individual determination unnecessary.
- What a valid root-cause method is (five whys, cause-and-effect diagrams, fault trees); fables 2 and 9 accept a cause claim without judging the method.
- The composition of a material review board and how far a design authority may delegate concession authority to a supplier; fable 3 has an undelegated board.
- Whether services and software have concessions, repairs and scrap in the same sense as hardware; every fable is a hardware fable.
- Notification duties to regulators for escapes and defects (product safety, aviation, medical devices); fables 3, 6 and 8 have escapes and no regulator.
- Whether preventive action survives as a category or is absorbed into risk-based thinking; the pack defines it and no fable uses it.
- The cost of quality, and whether scrap, rework and concession are to be valued.
- How long quality records are retained and who may see them.
- Whether a customer complaint has response deadlines and escalation rules of its own.
- Whether a nonconformity of a service already delivered can be corrected at all, or only compensated.
- What the certificate of conformity legally warrants beyond the statement the pack treats as true or false at the time of issue.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `authority-bounded-by-source-domain`: the pack agrees that authority is per proposition (Jure may approve rework and not repair, fable 6; the supplier may determine the bore and not decide its use, fable 3). But the pack's decisive authority, the design authority over a supplier's item, is neither owning nor observing the item; it owns the requirement. The pack cannot be written with the two-source enumeration. | supports the relation; contradicts the enumeration |
| Q16 (conferred standing): every disposition of consequence in the pack (use-as-is, repair, concession, deviation permit; fables 3, 6, 7) is granted by a party whose standing comes from owning the requirement or from written delegation (a material review board). The core records this road as unwitnessed; this pack is nothing but that road. | appears to pressure |
| `authority-class-and-strength-order`: "authority" in the core is what a value licenses; in the pack it is who may decide a disposition (vocabulary row "authority (for disposition)"). The pack has no ranking of determinations: two determinations against two requirement versions both stand (fable 1). The pack's "verified" is closest to the core's established tier and its "root cause" to a claim, but nothing in the pack maps onto FORECAST or SIMULATION. | superficially similar but semantically different |
| `record-time-vs-occurrence-time`: fable 1 needs "which requirement governed this object", fable 7 needs the order of request, realization and approval, fable 9 dates the review separately from implementation. The effect reading fits; but in the pack a later revision does not outrank an earlier one for items realised under the earlier one unless the contract says so (fable 1), whereas I-7's later rule reaches every obligation in scope. | supports the three times; superficially similar on outranking |
| `corrections-never-overwrite`, the word: the pack's "correction" is action on a nonconforming item (rework, regrade, sorting; fable 2) and never a record amendment. A future extractor matching on the word will get the wrong concept. | superficially similar but semantically different |
| `corrections-never-overwrite`, the "only the author corrects" half: the pack never overwrites (Jure's record in fable 6 and Vid's in fable 8 stand), which supports the supersede half. But Katarina, a customer auditor, reclassifies Jure's "rework" as repair without being its author, and the pack treats that as a finding with standing, not as a claim. | supports the supersede half; appears to pressure the author-only half |
| `decision-judged-at-the-time`: a disposition records who, what, under what authority (ISO 9001 8.7.2 d asks exactly for the authority deciding the action), and the pack keeps the outcome (Jure approved) apart from the authority verdict (outside his authority; fable 6). But the effect was not nil: the housing was welded and shipped. In a physical domain an out-of-mandate decision causes things. | supports the three sentences; contradicts "effect is nil" |
| `claim-vs-record-of-assertion` and Q15: a complaint is recorded as the fact that the customer expressed dissatisfaction, with the proposition ("only six hours") separate (fable 4); "this is a recurrence" (fable 2) and "your shafts are nonconforming" (fable 10) are customer claims about our items. The pack also lacks a class for them and records them as complaints or as customer assertions. | appears to support |
| `evidence-is-a-relation`: ISO's "objective evidence" is data supporting the verity of something, and verification is confirmation through it; the pack's evidence bears on "this characteristic fulfils this requirement". The pack separates the auditee's acknowledgement that the evidence is accurate from agreement with the finding (fable 5), which the core's DISPUTED standing cannot express: the evidence is uncontested and the classification is contested. | supports the relation; superficially similar on the disagreement stance |
| `several-facts-not-one-status`: the pack refuses one status on the brackets (fable 1) and shows an article-level "Accepted" causing an escape (fable 3). But the pack stores owned status words as primary facts: a disposition, "verified", "released", a concession granted. The core names "a quality release on a lot" as the untested challenge case; this pack is that case. | appears to support; supplies the missing challenge case |
| `kinds-of-absence`: fable 8 has an execution that should exist and does not (MISSING), fable 5 a signature that is missing, and fable 9 an absence the four kinds do not name: "not observed, under exposure too small to conclude". The pack types it EFFECTIVENESS NOT DEMONSTRATED. | supports the distinction; appears to pressure the vocabulary |
| Q1 and `projection-explains-itself` ("a projector never chooses"): whether a corrective action is effective is a judgement about sufficiency of exposure made by a named reviewer at a date (fable 9), stored as a determination, not derived from what arrived. The core's own limitation ("a domain whose derived values are judgements has no projector to run") describes this pack. | appears to pressure |
| `reference-resolution-and-causation`: root cause is a claim with method and evidence; two causes can produce one symptom (fable 2); a co-occurrence (red lot, same customer) is not a cause. The pack's recurrence rests on a causal claim and says so. | appears to support |
| `concern-identity-vs-evidence`: the pack's recurrence rule (same cause, different symptom is recurrence; same symptom, different cause is new; fable 2) is the core's identity key with cause in it, arrived at from another direction. A closed corrective action is not reopened; a new nonconformity points back (fable 2), and a review that finds NOT DEMONSTRATED keeps the action open rather than reopening it (fable 9). | appears to support |
| `our-deed-is-not-their-receipt`: a concession request submitted is not a concession granted (fable 7), and our certificate of conformity is our statement, not the customer's acceptance (fables 3, 6). Fable 8 adds the same gap inside the boundary: our own disposition record is not evidence that the scrap was executed. The rule holds; the boundary framing is narrower than the phenomenon. | supports the rule; appears to pressure the boundary framing |
| `accountability-register-and-nobody`: a nonconformity record must name the authority deciding the action, and a disposition with no authority is itself a nonconformity (fable 6). The material review board exists by delegation from the engineering authority, so delegation is the ordinary case, not a refusal. The core already marks "no delegation" as a stance. | supports the register; contradicts the no-delegation stance |
| `no-bare-predicates`: "conforming" stored on an item is the bare predicate the whole pack is written against; conformity is a determination by someone, with a method, at a time, against a named requirement (standpoint 2). The ERP's "Accepted" on an article (fable 3) is the failure mode. | appears to support |
| Q12 (first person) and `event-origin-taxonomy`: one nonconformity is recorded twice, as the supplier's report and as the customer's escape (fables 3, 6), each from its own first person, and the pack switches standpoint between fables without saying so. From the design authority's side the supplier is a third party that changes the world (welds) and reports it (certificate), which is one of the grid's empty cells. | appears to pressure |
| `placement-requires-standing`: whether the July lot of 30 falls under the April concession is a placement over our items that only the design authority may make; the supplier's "same condition" is evidence toward it and never the placement (fable 3). The precedent records no witness outside finance; this is a candidate. | appears to support |
| `received-assessment-before-produced`, the refusal list: the customer's receiving inspection measured our part (fable 3) and the supplier measured the customer's requirement (fable 1). Each is an established determination by whoever observed, not an assessment, and both stand beside ours. The core's accredited-laboratory doubt is the pack's ordinary day. | appears to pressure |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks the ISO 9000 vocabulary as sharpened by aerospace concession practice and automotive 8D. It silences Deming (there is no true value; a measurement near the limit is not a fact but a procedure's output), Six Sigma (defects counted per opportunity, sigma levels), Taguchi (loss increases away from target even inside tolerance) and Juran's income side of quality (features). Standpoint 2, "conformity is determined, never possessed", is closer to Deming than to ISO, which speaks as if conformity were a state.
- **Designed fables.** Every fable was designed by an author who already held the distinction it forces, and ten designed fables are not ten witnesses. Stronger evidence would be real nonconformity registers, material review board minutes, 8D reports returned by customers as unacceptable, certification-body audit reports with auditee responses, and product liability judgments where defect and nonconformity were argued apart.
- **Jurisdiction and tradition.** The authority arrangements (design authority, MRB, written delegation, certificate referencing a concession) are aerospace and automotive supplier practice in a European manufacturing setting. Medical devices (ISO 13485 CAPA, regulator notification), pharmaceuticals (a "deviation" there is an unplanned departure after the fact, the opposite of the pack's deviation permit), construction and food safety would arrange authority differently.
- **Implicit first person.** The pack assumes an organisation that runs a quality management system and keeps the record; but fables 1, 3 and 10 are written from the supplier, fable 5 from the auditor and fable 6 partly from the customer, and the pack never says whose register a given entry is in. An extractor should not assume one register.
- **Hidden technology.** An ERP with article-level status fields, a document repository with revision control, serial and lot traceability, a signed inspection record. Batch and continuous process industries, paper-based systems and services have no serial number to attach a concession to.
- **Vocabulary that looks universal.** "Requirement", "determination", "disposition" and "escape" appear in every fable; "escape" is aerospace jargon, "disposition" is American quality-assurance English, and "requirement" carries ISO's "stated, generally implied or obligatory" which the fables mostly use in its stated form.
- **Missing actors and institutions.** No regulator, no certification body, no end user or consumer, no legal counsel, no insurer, no works council, no notified body. Every authority in the pack is contractual.
- **Quantitative assumptions.** Fable 9 assumes a historical rate and an exposure count and refuses to say what would suffice; fable 1 treats measurements as undisputed and ignores measurement uncertainty at the limit; concessions are said to be "within specified limits" without saying who sets them.
- **Hindsight.** Fables 6 and 8 are told from the moment the escape is discovered, and the judgement that a certificate was "false when made" is shaped by knowing the outcome. A record kept in real time would have had the certificate as an unremarkable deed for six months.
- **Domains not represented.** Services, software, healthcare, construction, laboratories, public administration, and any domain where the nonconforming output cannot be segregated because it has already been consumed.
- **The pack's own formulations.** "Recurrence is judged by cause", "an authorised departure does not make the item conform" as a rule rather than an inference, "a deviation permit granted after realization is a concession", "scrap is complete only when executed", "the label chosen does not change the relation", "the quality record is first person", and the typed non-answers are the pack's, not any source's.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- ISO 9000:2015, Quality management systems, Fundamentals and vocabulary, read through ISO/TC 176/SC 1, "The Terms and Definitions of ISO/TC 176 Standards, Alphabetical Listing", Version 1, 2022-09-29 (fetched in session as PDF, text extracted). Verbatim source for requirement (3.6.4), conformity (3.6.11), nonconformity (3.6.9), defect with its two notes, correction with its two notes, corrective action and preventive action with their recurrence/occurrence notes, concession (3.12.5), deviation permit, release (3.12.7), rework (3.12.8), repair with the note that a successful repair does not necessarily make the item conform, regrade (3.12.4), scrap, verification (3.8.12), validation (3.8.13), review, objective evidence (3.8.3), inspection (3.11.7), test (3.11.8), determination (3.11.1), record (3.8.10), complaint (3.9.3), customer satisfaction (3.9.2) with the note that complaints indicate low satisfaction and their absence does not imply high, audit findings (3.13.9), audit evidence (3.13.8), audit criteria (3.13.7), grade (3.6.3), quality (3.6.2). Influenced standpoints 1, 3, 4, 5, 6, most of section B, and fables 2, 4, 6, 7.
- ISO 9001:2015 clauses 8.7.1, 8.7.2, 10.2 and 8.2.4: text seen through secondary quotation on consultancy and training pages and search summaries (in session), confirmed against prior familiarity. The four ways of dealing with nonconforming outputs, verification after correction, the four items of documented information including "the authority deciding the action", and "review the effectiveness of any corrective action taken". Influenced standpoints 4 and 7, fables 3, 6, 9, and section G's decision row.
- ISO 19011:2018 clause 6.4.8 and its definitions: via a secondary page quoting it (fetched in session) and the ISO 9000 audit terms above. Findings evaluated against criteria, recorded with supporting evidence, reviewed with the auditee "to obtain acknowledgement that the audit evidence is accurate and that the nonconformities are understood". Influenced fable 5 and vocabulary rows audit finding, audit evidence, opportunity for improvement.
- Fokker Landing Gear B.V., Supplier Quality Requirements WI 8.3-1, Control of Nonconforming Product, Issue 00, 2013 (hosted by GKN Aerospace; fetched in session, text extracted). Definitions of repair, rework, use-as-is and scrap; "the supplier shall not use dispositions of Use-As-Is or Repair unless specifically authorized by a written authorization"; a material review board as a committee authorised by the engineering authority; the certificate of conformity referencing the concession identifier; any released product later found nonconforming handled as a "Product Quality Escape"; rework on a critical safety item treated as repair. Influenced fables 3 and 6, vocabulary rows escape, authority, concession.
- SAE AS9100D clause 8.7 and AS9110 on rendering scrap unusable: prior familiarity plus search summaries in session; the standard text was not fetched. Influenced fable 8 and standpoint 6.
- Eight disciplines problem solving, Wikipedia article (fetched in session), with ASQ and practitioner summaries via search: Ford 1987, the MIL-STD-1520 lineage, D3 interim containment versus D5/D6 permanent corrective action versus D7 prevention of recurrence, escape point. Influenced vocabulary rows containment, root cause, recurrence, and fables 2 and 9.
- IATF 16949:2016 clauses 10.2.3 and 10.2.6: search summaries in session and prior familiarity. Influenced the customer-required closure deadline in fable 9.
- Practitioner forum threads (fetched in session): the ISO 9000 defect Note 2 discussion; marking of aerospace parts after a use-as-is disposition (participants disagree whether such parts are conforming); nonconformance versus nonconformity. Influenced fables 3 and 4 and the disagreements below.
- J. M. Juran, Juran's Quality Handbook (fitness for use; two meanings, features and freedom from deficiencies): search summaries in session and prior familiarity. Influenced the header standpoint and section H.
- P. B. Crosby, Quality is Free (1979), conformance to requirements, zero defects: prior familiarity only.
- W. E. Deming, Out of the Crisis (1986), operational definitions, no true value of an empirical observation, "who is the judge of quality": search summaries in session and prior familiarity. Influenced standpoint 2.
- Six Sigma DPMO definitions (Motorola lineage): search summaries in session and prior familiarity. Recorded as a counter-lineage; influenced nothing in the fables.
- The removal of preventive action from ISO 9001:2015 in favour of risk-based thinking, and its retention in ISO 13485: search summaries in session. Influenced negative space.

**Terminology on which sources disagree**

- Nonconformance versus nonconformity: ISO 9000 calls "conformance" synonymous but deprecated; practitioners use nonconformance for product and nonconformity for system findings, a distinction the standards do not make.
- Quality: fitness for use (Juran), conformance to requirements (Crosby), degree to which inherent characteristics fulfil requirements (ISO), defined only by the judge (Deming).
- Whether a use-as-is part is conforming: ISO's definitions imply it is not (permission to release what does not conform); some aerospace practitioners treat conceded parts as ordinary stock once dispositioned.
- Whether correction is a corrective action: ISO says no (Note 1 to correction: it can precede, accompany or follow a corrective action); ordinary speech and many CAPA forms say yes.
- Defect: ISO ties it to intended use and warns of legal connotation; Six Sigma counts any nonconformance of a characteristic per opportunity as a defect; the Fokker instruction defines it as "a lack of something necessary for completeness, adequacy, or perfection".
- Repair: ISO includes maintenance restoration of a previously conforming item; aerospace practice restricts it to a disposition needing design-authority approval.
- Audit finding: ISO 19011 says findings indicate conformity or nonconformity; many practitioners use "finding" to mean nonconformity only.
- Deviation: ISO's deviation permit is permission in advance; pharmaceutical practice calls an unplanned departure discovered after the fact a deviation; "concession" and "waiver" are regional synonyms.
- Preventive action: dropped from ISO 9001:2015, retained in ISO 13485.

**Important traditions not represented**

Statistical process control and Deming's theory of variation (an out-of-tolerance individual from an in-control process is a different event from one from an out-of-control process); Six Sigma and its opportunity counting; Taguchi's loss function; pharmaceutical GMP deviation, out-of-specification investigation and CAPA under regulatory oversight; medical device quality systems; the Toyota tradition of stopping the line at the first defect; total quality management; service quality models; software defect management, where a defect is a bug and a requirement is a user story; reliability engineering's failure, fault and error; and product liability law, which the pack only gestures at through ISO's note.

**Deliberate choices made by this pack**

- Nonconformity is a relation to a named, versioned requirement (standpoint 1); ISO defines it as non-fulfilment and does not say the requirement must be named or versioned.
- Conformity is a determination by somebody with a method at a time, and two determinations may both stand (standpoint 2); ISO speaks of conformity as a status.
- A concession attaches to named items and does not extend to a later lot with the same condition (fable 3); ISO says "generally limited", the Fokker instruction binds it to lot and serial numbers, and the pack makes it a rule.
- A repair recorded as rework is still a repair and the approval is void for want of authority (fable 6); no source states this.
- A permission granted after realization is a concession whatever its heading (fable 7); inferred from the two ISO definitions, not stated in either.
- Scrap is a decision and its execution is a separate fact (fable 8); AS9100 and AS9110 require rendering scrap unusable, the pack generalises that into two records.
- A complaint is never itself a nonconformity (fable 4); ISO defines the two apart and does not say so explicitly.
- Recurrence is judged by cause (standpoint 8); ISO defines corrective action as preventing recurrence and never defines recurrence.
- A certificate of conformity is a statement with a truth value at the time of issue (fables 3, 6); the pack's reading.

**Executable interpretations rather than statements made by a source**

- The typed non-answers CANNOT BE STATED (fable 10, the content of a requirement cannot be settled from the records) and EFFECTIVENESS NOT DEMONSTRATED (fable 9, a third outcome of the effectiveness review), and the referral of an implied-requirement question to the requirement's owner (fable 4).
- The triple characteristic, requirement version, determination, with the rule that a nonconformity record without a named requirement version is an observation.
- Two determinations of one characteristic against two requirement versions stored side by side and never summarised into one status (fable 1).
- A concession as a bounded permission record carrying serial numbers, order, period and use, with the item's nonconformity kept in force beside it (fable 3).
- Disposition and execution as two facts, and an escape as a derived relation between a release, a later determination and the requirement that governed at release (fables 6, 8).
- Acknowledgement of evidence and agreement with a finding as two separately recorded acts of the auditee (fable 5).
- Recurrence as a link from a later nonconformity to an earlier corrective action through a shared cause claim, and "same symptom, different cause" as a new identity (fable 2).
- The effectiveness review as a dated determination by a named reviewer with an exposure figure and one of three outcomes (fable 9).
- "Suspect" as a recorded state distinct from conforming and nonconforming (fable 5).
- A certificate of conformity modelled as a statement whose truth is assessed at the time of issue and can later be found false (fables 3, 6).
