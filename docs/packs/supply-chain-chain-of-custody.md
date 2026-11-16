# Pack draft: Supply Chain & Chain of Custody

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: the tracking of physical goods and materials through custody, transfer and transformation, as practised by the people who run certified chain-of-custody systems, lot traceability and recalls at processing and distribution sites. The pack adopts the standpoint of the scheme-based chain-of-custody tradition (ISO 22095 models, FSC-style certification, event-based traceability records); the forensic evidence-handling tradition and the pharmaceutical serialisation tradition are recorded in section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **The item, its identifier and its record are three different things, and any one can exist without the other two.** A pallet exists whether or not it carries a label; a serial number can be printed twice; a record of a consignment can be perfectly formed while the consignment never left the yard. The pack never lets a match between identifier and record stand in for the presence of the item.

2. **Custody, possession, ownership and responsibility are four relations to the same material, and they routinely sit with four different parties at once.** A haulier has physical control, a warehouse has possession, a trader holds title and a certificate holder answers for the claim. The pack records each relation with its own holder and its own interval and refuses to derive one from another.

3. **A transfer is a two-party act, and the chain is made of acceptances, not dispatches.** What the sender declares is the sender's record; what the receiver accepted is the receiver's. The chain of custody is a sequence of acceptances; a dispatch nobody accepted is a loose end, not a link.

4. **Identity does not survive transformation; a contribution relation does.** When inputs are milled, blended, split or repackaged, the outputs are new things. What the pack records is that any of the inputs may have contributed to each output. A lot is a claim that a set of units shares a history under parameters somebody declared in advance, not a natural kind discovered in the material.

5. **A claim attached to material is licensed by a chain-of-custody model, and the same words mean different things under different models.** "Certified" under identity preservation is a statement about what the material is; under mass balance it is a statement about what an account permits; under book and claim it is not about the material at all. The pack never records a claim without the model that licenses it.

6. **Claims travel on documents, not on material.** A consignment arriving with impeccable physical provenance but no claim on the sales document is non-certified material in this pack, and a consignment arriving with a claim on the document from a supplier whose certificate was valid is certified material even if the fibre later proves to be something else. The documentary chain and the physical chain are two chains, and reconciling them is an act with a result, not an assumption.

7. **A piece of custody evidence licenses one specific inference and no more.** An intact seal licenses "not opened through the sealed path"; a weighbridge ticket licenses "this mass at this instant on this instrument"; a signature licenses "this person accepted this document". None of them licenses "the contents are unchanged". The pack records evidence together with what it licenses.

8. **A gap in custody is a first-class interval, and what may be inferred from it depends on who is asking.** A forensic examiner, a certification auditor and a recall coordinator draw different conclusions from the same two undocumented days. The pack records the gap; it does not record a conclusion the discipline cannot supply without an external rule.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **item** | a physical thing (unit, case, pallet, tank load, reel) that can be in one place at a time | its identifier; its record; the class of things it belongs to |
| **identifier** | a code applied to an item or class so that records can refer to it; can be duplicated, reused, misprinted or applied to the wrong thing | the item; proof that the item exists or is genuine |
| **instance identifier** | an identifier meant for exactly one item (serial number, pallet SSCC) | a class identifier, which names a product type and needs a quantity |
| **class identifier with quantity** | a product code plus lot plus a quantity; says how much of a kind, not which units | a list of instances; a promise that the units are interchangeable |
| **record** | an assertion, made by a named party at a record time, about an item, event or claim | the event it describes; the item it refers to |
| **lot** | a set of units declared, under parameters fixed beforehand, to share a production history | a set of units that in fact share a history; a container; a shipment |
| **custody** | physical control of an item by a party during an interval, with the ability to move, open or alter it | possession, ownership, responsibility for a claim |
| **possession** | holding an item at a site under a party's operations (storage, processing); in the scheme tradition, transport is not possession | custody; ownership |
| **ownership** | legal title to the item | any physical relation to it; the right to make a claim about it |
| **responsibility for a claim** | the obligation of a certificate holder to answer for a claim made on its sales documents | ownership; custody; liability for damage |
| **custodian** | the party holding custody during an interval | the owner; the consignee; the carrier's client |
| **transfer** | a two-sided act: a handover offered by one custodian and an acceptance recorded by the next | dispatch alone; a change of ownership; an invoice |
| **dispatch record** | the sender's assertion of what left, when, under which identifiers and claims | proof of arrival; the receiver's acceptance |
| **acceptance** | the receiver's assertion of what it took into custody, possibly under reservation | agreement with the dispatch record; payment; conformity |
| **discrepancy** | a recorded difference between a dispatch record and an acceptance (quantity, identifier, claim, condition) | an error; a loss; something to be silently netted out |
| **reconciliation** | an act comparing the documentary chain with the physical chain or two accounts, producing a result and its unexplained remainder | agreement; a balanced account by construction |
| **aggregation** | reversible containment of items in a parent (cases on a pallet); the children keep their identity | transformation; a lot |
| **transformation** | consumption of inputs and production of outputs such that identity does not carry across | aggregation; repackaging that keeps the unit intact |
| **contribution relation** | "any of these inputs may have contributed to each of these outputs"; the only link the pack records across a transformation | a proportion; a proof that a given input is in a given output |
| **claim** | a statement about material (origin, certification, content) made on a document by a party under a named model | a property of the material; a certificate; a label |
| **claim carrier** | the sales or delivery document on which a claim is made and from which the receiver reads it | the label on the product; the material itself |
| **chain-of-custody model** | the rule that says what physical link, if any, must exist between claimed inputs and claimed outputs (identity preserved, segregated, controlled blending, mass balance, book and claim) | a traceability system; a certification scheme |
| **identity preserved** | model under which the output is traceable to one source and never mixed | segregated (several sources, still unmixed with non-claimed) |
| **mass balance** | model under which claimed and non-claimed material may mix and the claim is allocated to outputs by volume accounting within a period | a content claim; a proportion present in a given unit |
| **book and claim** | model under which the administrative record of the attribute is traded separately from the material | any model with a physical link |
| **credit** | a volume-denominated entitlement to make a claim, accrued from claim-contributing inputs and spent on outputs, often with an expiry | material; a percentage; money |
| **claim period** | the declared period over which inputs and outputs are balanced for a mass balance or credit claim | a lot; a financial period; a shipment |
| **certificate (of an organisation)** | a certification body's finding that an organisation's control system met a standard at evaluation, valid for a period, suspendable | certification of an item; a guarantee about material |
| **custody evidence** | a seal, weight, count, signature, photograph or sensor reading captured during custody, together with the inference it licenses | proof of integrity in general; a substitute for acceptance |
| **seal** | a device whose intact state licenses "not opened through this path since sealing" | proof that contents are unchanged |
| **gap** | an interval in which no party's record shows who held custody | a loss; a break that voids a claim; an error in the record |
| **shrinkage** | a reconciled shortfall between recorded and counted quantity that no event explains | substitution; theft; a rounding error |
| **substitution** | replacement of an item by another under the same identifier or record | shrinkage; mislabelling |
| **verification (of an identifier)** | checking that an identifier read from an item corresponds to an active identifier in a repository | proof that the item is genuine; proof of the item's history |
| **suspect** | a status given to material when there is reason to believe something is wrong with its identity, history or claim | a finding that it is illegitimate; a recall |
| **recall** | a search, by depth, for where material went, followed by removal or correction; its completeness is itself a finding | a withdrawal from one's own stock; a decision that the search is over |
| **consignee** | any party recorded as having received the material being recalled | the end user; the owner |
| **effectiveness check** | a sampled or complete contact of consignees to learn whether they received notice and acted; evidence about the distribution record, not about the material | proof that the material was found |
| **event time** | the time at which the recording party asserts the event occurred | record time, which is when the repository received the assertion |
| **error declaration** | a later record saying an earlier record's assertions are in error, leaving the earlier record in place and optionally pointing to corrective records | deletion; overwriting; a new event of the same kind |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The serial that verified twice

**Actors and things:** Ana Kovačič, pharmacist in Kranj; Dieter Haas, hospital pharmacist in Graz; a national verification repository in each country; one saleable pack of an anticoagulant with product code, serial 7K3P-1192, batch L0421, expiry 2027-03; a wholesaler, Medifarm, that supplied both.

**Story:** On 4 March Ana scans the pack; the repository reports the identifier active and she decommissions it on supply to a patient. On 11 March Dieter scans a pack carrying the same product code and serial; his repository reports it already decommissioned and raises an alert flagged as a potential incident of falsification. Medifarm's dispatch records show one pack with that serial, sent to Kranj. Dieter's pack passed visual inspection and its anti-tamper device is intact. Medifarm's quality lead, Petra Šuštar, asks the manufacturer, who replies after nine days that a printing fault duplicated 240 serials across two production runs. Nobody has yet established whether Dieter's pack is one of the 240 or a copy.

**Semantic question:** What did Ana's successful verification establish? Only that an identifier read from a pack corresponded to an active identifier in a repository. Did it establish that Ana's pack was genuine? No. Does the alert establish that Dieter's pack is falsified? No; it establishes a suspect status with a reason. When does the pack's status change from suspect to illegitimate or to cleared? When a party with the mandate makes that finding on evidence about the item, not the identifier.

**Tempting collapse:** *identifier verified → item genuine*; *alert → falsification found*; *one serial → one pack*. The pack records the verification as a relation between an identifier and a repository at an instant, and the alert as a suspect status with its reason, leaving the item's genuineness as a separate, still open question.

### 2. Who had the beans on Thursday?

**Actors and things:** Kavarna Roast, a certified coffee roaster in Maribor; Transalp, a haulier; Port Logistics Koper, a bonded warehouse; Comercial Andina, the exporter who still holds title until payment; a 19-tonne container of green coffee sold with a segregated-model certification claim; a leak discovered on Friday.

**Story:** The container is discharged at Koper on Monday and sits in Port Logistics' yard. Transalp collects it on Thursday morning and delivers to Maribor on Thursday evening, where the night shift signs the delivery note without opening the container. On Friday morning the roaster's receiving clerk, Jure Pavlin, finds twelve bags soaked and mouldy. Comercial Andina points out that title only passes on payment and that it never touched the container after Guayaquil. Port Logistics says its role was storage and it never opened it. Transalp says it was in transit for nine hours and that its tradition counts transport as neither possession nor custody in the scheme's terms. Kavarna Roast's certificate holder, Maja Kos, must decide whether the remaining bags can be sold with the claim.

**Semantic question:** Who held custody during each interval from Monday to Friday? Port Logistics, then Transalp, then Kavarna Roast, each on its own record. Who held possession in the scheme's sense? Port Logistics, then Kavarna Roast; the haulage interval is custody without possession. Who owned the beans throughout? Comercial Andina. Who is responsible for the certification claim on onward sale? Maja Kos, who owned nothing and touched nothing until Friday.

**Tempting collapse:** *ownership → custody*; *signature on delivery note → acceptance of condition*; *responsibility for the claim → whoever damaged the goods*. The pack records four relations with four holders and four intervals, and records Thursday evening's signature as acceptance of the document, with the condition of the goods accepted only on Friday under reservation.

### 3. Forty tonnes sent, 39.2 received

**Actors and things:** Lesna Družba, a sawmill; Papirnica Vevče, a pulp buyer; Lesna's dispatch note declaring 40.0 t of chips with an FSC Mix 70% claim; the buyer's weighbridge reading 39.2 t; the driver, Bojan Rus; a claim-period account at Papirnica.

**Story:** The lorry arrives at 06:40. The weighbridge ticket says 39.2 t. The receiving clerk records acceptance of 39.2 t under reservation and notes the dispatch figure. Lesna's controller says the loader's scale was calibrated last month and suggests moisture loss. Papirnica's certificate manager, Irena Babnik, has to book claim-contributing input for the claim period: 70% of what? On the following Tuesday Lesna sends a credit note for 0.8 t. In the audit in June the certification body asks why the input register shows 27.44 t of claim-contributing input rather than 28.0 t, and whether the reservation was ever lifted.

**Semantic question:** What quantity entered Papirnica's chain? The accepted quantity, 39.2 t, on the receiver's record. Is the dispatch figure false? Not established; it is the sender's assertion on the sender's instrument. Is the difference shrinkage, measurement disagreement or loss in transit? Undetermined; the pack records a discrepancy of 0.8 t with both instruments and both times. Does the credit note settle the quantity? It settles the commercial account; the custody record already said 39.2 t before the credit note existed.

**Tempting collapse:** *dispatch quantity → received quantity*; *credit note → correction of the custody record*; *discrepancy → error by one side*. The pack records two assertions by two parties on two instruments, an acceptance under reservation, and a discrepancy that remains a first-class fact after the commercial account is settled.

### 4. Seventy per cent of nothing

**Actors and things:** Tiskarna Gorenjska, a printer; Paper reel R-2291 bought with an "FSC Mix Credit" claim; the paper mill's credit account; a buyer, Nina Zupan, procurement officer for a municipality with a "certified content" tender clause; the mill's certificate manager, Tomaž Vidmar.

**Story:** Nina's tender asks that printed matter contain at least 70% certified fibre. Tiskarna offers paper bought as FSC Mix Credit and shows the invoice. Nina asks how much certified fibre is in reel R-2291. Tomaž answers honestly: under the credit system the mill mixed certified, reclaimed and controlled inputs in the claim period, accrued credit by volume, and allocated the claim to outputs up to the credit balance; no statement about the content of any given reel is licensed, and physically R-2291 may contain no certified fibre at all. Nina's legal adviser says the tender clause is a content clause. Tiskarna's sales director says the label is authorised and the claim is true.

**Semantic question:** Is the claim on the invoice true? Yes, under the model that licenses it. Does it say the reel contains certified fibre? No. Does the tender's content requirement match any claim the mill can make? Only an identity preserved, segregated or percentage claim would; the pack records the model as part of the claim so that the mismatch is visible rather than argued.

**Tempting collapse:** *claim on document → property of the material*; *FSC Mix Credit → 100% certified content*; *valid label → tender clause satisfied*. The pack records the claim as a triple of material reference, claim text and licensing model, and records the tender clause as a requirement about content, so the two cannot be compared without the model.

### 5. The certificate suspended between dispatch and invoice

**Actors and things:** Gozdno Gospodarstvo Kočevje, a supplier whose certificate is suspended on 14 May; Mizarstvo Hren, the buyer; a consignment of oak boards dispatched 12 May, delivered 13 May, invoiced 16 May with an FSC 100% claim; the certification body's public register; Hren's certificate manager, Vesna Krajnc; an auditor in October.

**Story:** Vesna checks the register on 13 May at receipt: valid. The invoice arrives 16 May bearing the claim and the supplier's certificate code. In October the auditor notes the suspension date and asks on what basis Hren booked the boards as eligible input. The supplier says the boards were felled, sawn and dispatched under a valid certificate. The auditor says the claim was made on a sales document issued while the supplier was not entitled to make claims. Vesna points out that the standard requires her to check the supplier's status and the claim on the documents, and that on the day she checked the status was valid.

**Semantic question:** What is certified here, the boards or the supplier's system? The system, for a period. When is the claim made: at dispatch, at delivery or on the sales document? On the sales document, dated 16 May. Was Vesna's supplier verification on 13 May correct? Yes, as an act judged at its time. Are the boards eligible input? That depends on a rule about which date governs, which the pack does not own; it records the three dates, the suspension interval and the verification act, and marks eligibility as OPEN pending the scheme's ruling.

**Tempting collapse:** *certificate valid at receipt → claim valid*; *material physically from a certified forest → certified material*; *later suspension → earlier verification was wrong*. The pack records certification as a finding about an organisation with a validity interval, the claim as an act dated by its document, and the verification as correct at its time.

### 6. Five farms, one silo

**Actors and things:** Mlinarstvo Ptuj, a mill; five wheat suppliers including the Horvat farm; silo 3, into which 412 t from the five farms were tipped between 2 and 9 August; four output lots of flour milled 11 to 15 August; a laboratory report dated 22 August showing a mycotoxin exceedance in a retained sample from the Horvat delivery; a bakery chain that received lot F-0811.

**Story:** The retained sample was taken at intake on 6 August but analysed only on 22 August because the laboratory's backlog. By then all four flour lots have been dispatched. The mill's quality manager, Blaž Kranjc, can show that the Horvat wheat went into silo 3 and that silo 3 fed the mill line for all four lots, but the silo was topped up during milling and he cannot say which output lot contains how much Horvat wheat. Horvat's agronomist argues the exceedance is in one sample and the farm's own test was clean. The bakery asks whether lot F-0811 is affected.

**Semantic question:** Which outputs may contain Horvat wheat? All four; the transformation record says any input may have contributed to each output. Does that mean each lot contains Horvat wheat in proportion? No proportion is licensed. Is lot F-0811 non-conforming? Undetermined as to the flour; determined as to scope: it is within the set of outputs to which the suspect input may have contributed. Whose test is right? Two findings by two laboratories on two samples; neither is a finding about the flour.

**Tempting collapse:** *input contaminated → every output contaminated*; *no proportion known → no link*; *farm's clean test → mill's finding overturned*. The pack records the contribution relation from the intake event to the four output lots and treats "affected" as a scope determination distinct from a conformity finding about each lot.

### 7. The lot drawn after the fact

**Actors and things:** Salamerija Kras, a meat processor; production lot S-3307, defined in the plan as "line 2, 14 September, day shift"; Rok Petrič, shift supervisor; a casing supplier whose delivery changed mid-shift; a customer complaint on 3 October about foreign material; the processor's quality manager, Lea Šinkovec.

**Story:** The lot parameters were fixed in the HACCP plan years ago. On 14 September the day shift used casings from two deliveries, switching at about 11:20 according to Rok's memory; the line log does not record the switch. When the complaint arrives, the foreign material is identified as a fragment of a casing type used only in the second delivery. Lea wants to split S-3307 into "before 11:20" and "after 11:20" so that the recall reaches only the second part. The pallets were labelled S-3307 throughout and the cartons carry no time stamp. The sales team says the first 40% went to a customer who has already sold through.

**Semantic question:** What is lot S-3307? A declaration, under pre-declared parameters, that the day's output shares a history. Can it be split after the fact? A new declaration can be made, but nothing on the cartons distinguishes the halves, so the new lot boundary has no identifier to attach to. Does the switch time exist as a fact? Yes, but the only evidence is Rok's recollection, recorded on 3 October about 14 September. What may the recall use? The lot as labelled; the sub-lot exists only in a record with no physical counterpart.

**Tempting collapse:** *lot → physically homogeneous set*; *re-lotting on paper → narrower recall*; *supervisor's recollection → line log entry*. The pack records the lot as a declared set with its parameters, records the later sub-lot as a claim with no identifier on the items, and records the switch time as testimony with its record time.

### 8. The seal was intact

**Actors and things:** Vinska Klet Brda, shipping a 24,000-litre tank of certified organic wine; a bolt seal numbered 4471-Z; a temperature logger inside the tank bay; a freight forwarder, Adria Cargo; the receiving cellar in Rotterdam; receiving cellar master Joris van der Berg; a shortfall of 310 litres.

**Story:** The tank departs Brda on 2 June with seal 4471-Z recorded on the dispatch note and photographed. Joris receives it on 6 June, finds seal 4471-Z intact and matching, signs, and then measures 23,690 litres. The logger shows an excursion to 31 degrees for four hours on 4 June. Adria Cargo says the seal proves nothing was removed. Brda's cellar master says the filling volume was measured at 15 degrees and thermal contraction explains part of it. Joris says the tank has a second drain valve that the seal does not cover.

**Semantic question:** What does the intact seal license? That the sealed path was not opened between sealing and Joris's inspection. Does it license "contents unchanged"? No; there is an unsealed path and a temperature history. What does the logger license? A temperature series at the logger's position during an interval, attributable to whichever custodian held the tank on 4 June. Is the shortfall loss, contraction or substitution? Undetermined; the pack records the reconciliation with an unexplained remainder after the contraction estimate.

**Tempting collapse:** *seal intact → integrity established*; *sensor reading → condition of the goods*; *unexplained remainder → theft*. The pack records each piece of custody evidence with the specific inference it licenses and the path or position it covers, and leaves the remainder unexplained.

### 9. Two days in the yard

**Actors and things:** Kovinoplastika Lož, a certified processor of reclaimed aluminium; a 22-tonne container of certified scrap; the haulier's drop-off record at 16:10 on Friday 21 March; the yard of a third-party depot, Depo Rakek, that has no record of the container; the processor's check-in record at 08:05 on Monday 24 March; the seal number on both records; certification auditor Franc Oblak; a police enquiry into scrap thefts in the area that month.

**Story:** The haulier dropped the container at the depot on Friday because the processor's gate was closed. The depot's gatehouse log for the weekend is missing a page. On Monday the container is checked in with the seal intact and the weight within 40 kilograms of dispatch. Franc, at the annual audit, asks who held custody from Friday afternoon to Monday morning. The haulier says its custody ended at drop-off. The depot says it never accepted the container and charges no storage fee. The processor says its custody began Monday. The police ask whether anything could have been removed and replaced.

**Semantic question:** Is there a gap in custody? Yes: an interval with no party's acceptance. Is the material still certified? The scheme tradition answers by rule (some schemes treat an unexplained break as loss of eligibility, others accept seal and weight as sufficient control), and this pack does not own the rule. Was the material tampered with? The seal and weight license only what they license; the police question is about the item and remains open. Whose fault is the gap? Three parties each define custody so that it excludes the weekend.

**Tempting collapse:** *seal intact and weight matches → no gap*; *gap → claim lost*; *gap → nothing happened*. The pack records the gap as an interval bounded by the haulier's drop-off and the processor's check-in, with the custody evidence and what it licenses, and records the eligibility of the material as UNDETERMINED: what would close it is either the scheme's explicit rule on unexplained breaks, or a record from Depo Rakek accepting custody for the weekend, or a finding by a party with the mandate that the evidence suffices. This is the pack's deliberately ambiguous fable.

### 10. Sixty cases nobody can find

**Actors and things:** Pekarna Dolenjska, recalling 1,200 cases of biscuits, lot B-2260, for undeclared allergen; three distributors; a cash-and-carry, Veletrgovina Novo Mesto, that sells to unregistered trade customers; recall coordinator Katja Mlakar; the food safety inspectorate; a decision on 19 November to terminate the recall.

**Story:** The recall opens on 5 November. Each distributor's one-step-forward record accounts for its cases within two days. The cash-and-carry received 180 cases and can show 120 sold across its tills to trade customers it does not identify, and 60 in stock, which it returns. Effectiveness checks at the retail level reach 100% of identified consignees. On 19 November Katja proposes termination: all identified consignees contacted, 1,140 cases recovered or confirmed destroyed, 60 cases sold onward by the cash-and-carry to unidentified buyers and presumed consumed. The inspectorate accepts termination. On 2 December a café in Črnomelj is found selling biscuits from B-2260.

**Semantic question:** Where did the material go? The records answer for 1,140 cases; for 60 the record ends at a till. Was the recall effective? The effectiveness checks were complete for identified consignees; that is a finding about the distribution record, not about the sixty cases. Did termination make the recall final? It closed the search as a decision judged on 19 November; it did not change where the biscuits were. Does the café's discovery make the termination wrong? Not as a decision at its time; it reopens the search as a new act that points back.

**Tempting collapse:** *identified consignees contacted → material found*; *termination → material recovered*; *later discovery → termination was an error*. The pack records the recall as a search with a depth, the sixty cases as an end-of-record at a specific node, termination as a decision at a time, and the December finding as a new event referencing the closed search.

## D. Three hero fables

- **4. Seventy per cent of nothing**: carries the pack's central claim that a claim attached to material is a triple with a licensing model, and that "certified" is not one predicate. It makes the documentary-versus-physical distinction observable in a single invoice and a single tender clause.
- **6. Five farms, one silo**: carries transformation, the contribution relation, the difference between scope and conformity, and late evidence arriving after dispatch. It is the fable a recall coordinator would recognise immediately.
- **9. Two days in the yard** (the ambiguous one): carries custody as an interval with a holder, the gap as first-class, custody evidence and what it licenses, and the pack's refusal to decide eligibility without the scheme's rule.

Together they cover the three layers the discipline works on: what is claimed about material and by whose licence (4), what happens to identity when material is processed and how a problem propagates (6), and who physically held the material and what the evidence of holding proves (9). None of the three repeats another's distinction. The fourth to add would be **3. Forty tonnes sent, 39.2 received**, because transfer as a two-party act with a first-class discrepancy underlies all three heroes and deserves its own executable story before the others are built on it.

## E. Mutation ideas

Conceptual only; none is implemented.

**4. Seventy per cent of nothing**
- `claim on document → property of the material`
- `FSC Mix Credit → certified content present`
- `model omitted → claim still comparable to a content requirement`
- `label authorised → any downstream claim licensed`
- `credit balance positive → every output unit certified`
- `tender clause satisfied by claim text match`

**6. Five farms, one silo**
- `contribution relation → proportional content`
- `no proportion known → no link recorded`
- `within scope of suspect input → non-conforming`
- `output lot → same identity as inputs`
- `later laboratory report → intake event retro-dated`
- `farm's clean test → mill's finding deleted`

**9. Two days in the yard**
- `seal intact and weight matches → custody continuous`
- `no party claims custody → no custody interval exists`
- `gap → eligibility lost` (deciding the scheme's rule inside the pack)
- `gap → nothing happened`
- `haulier's drop-off record → depot's acceptance`
- `UNDETERMINED → default to certified` (or to non-certified)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of supply chain and chain-of-custody practice.

- What the correct chain-of-custody model is for any product or attribute; the pack records models, it does not rank them.
- Whether an unexplained gap in custody voids a certification claim; fable 9 leaves this to the scheme.
- How conversion factors are set when input mass and output mass differ across a transformation, and who audits them.
- Whether credits expire, after how long, and what happens to an account when a certificate is suspended.
- How a lot should be defined in the first place, and how large it may be; fable 7 witnesses only that the definition precedes the production.
- What "one step back, one step forward" obliges a party to record beyond the immediate supplier and customer, and whether internal traceability is required.
- The legal effect of a signature on a delivery note in any jurisdiction, including acceptance under reservation.
- When title passes and under which trade terms; fable 2 witnesses only that title, custody and possession were held apart.
- What sampling plan makes a retained sample representative of a delivery; fable 6 uses one sample without saying it was representative.
- How a recall depth or effectiveness-check level is chosen, and who classifies the hazard.
- Whether a recall coordinator or an authority owns the termination decision.
- How serial numbers should be generated, how long identifier uniqueness must be maintained, and what an alert obliges anyone to do beyond recording a suspect status.
- Whether transport counts as possession; the pack reports the scheme tradition's answer in fable 2 without adopting it as a rule.
- Anything about the sustainability, legality or quality of the attribute claimed; the pack tracks claims, not the merits of what they claim.
- Financial settlement, invoicing accuracy and pricing; the credit note in fable 3 is witnessed only as something that does not alter the custody record.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `authority-bounded-by-source-domain`: the pack's proposition 3 (a dispatch is the sender's record, an acceptance the receiver's) and fable 3 (two quantities on two instruments, neither outranking) are the contextual rule stated from the yard. But the pack's certification layer runs on standing nobody owns or observes: a certification body's finding about a supplier (fable 5), "a party with the mandate" who alone may move a pack from suspect to illegitimate (fable 1) or rule on eligibility (fable 9). | supports the contextual rule; pressures the own-or-observe enumeration |
| Q16 (conferred standing): three fables end at a mandated party the pack does not name, and the pack's central status words (certified, illegitimate, eligible, terminated) can only be uttered by such a party. In this discipline conferred standing is the main road, and the pack still declines to say who confers it (section F). | appears to pressure |
| Q12 (first person): fables 2 and 9 have no "ours"; four parties each hold one relation and an auditor asks the question. Fables 3, 4 and 10 have a receiving or recalling organisation that reads as a first person, and fable 6 sits between. The pack's rules are sayable without a first person because each record names its own author. | appears to pressure |
| `authority-class-and-strength-order`: the contribution relation (fable 6) is a derivation over authoritative transformation records that licenses scope and never proportion, which is R1 in the pack's own words. Yet the pack's "licence" (proposition 7) is attached to each piece of custody evidence and names a path or a position; it is finer than six classes and is a property of the artefact-proposition pair, not of the value. On Q9, the sender's loader scale and the receiver's weighbridge are both "own instrument" observations; the pack cannot say which is EXTERNAL because the chain has no fixed inside. | supports R1 and the established-tier equality; superficially similar but semantically different on "licenses" |
| `provenance-source-and-method`: the pack needs "this mass at this instant on this instrument" (fables 3, 8), so an instrument's calibration is a version the pack cannot omit, which the precedent lists as an unwitnessed asymmetry. Fable 7 records Rok's recollection, taken by Lea on 3 October about 14 September: two hops the one-hop shape cannot hold. | supports the shape; pressures the one-hop limit and the version asymmetry |
| `record-time-vs-occurrence-time`: the pack's event time and record time rows are the event vocabulary's own pair, and fables 5, 6 and 7 all turn on late evidence about earlier events. The effect reading arrives too: fable 5 asks which of three dates governs a claim and marks it OPEN pending the scheme's rule. Q17 is pressed from two sides: a switch time known only as "about 11:20" and a gap that is an interval bounded by two other parties' records, not an instant. | appears to support the three readings; appears to pressure Q17 |
| `subject-reference` (with Q13, Q14): proposition 1 (item, identifier and record are three things; an identifier can be duplicated or applied to the wrong thing) is the label-is-not-identity rule pushed to physical goods. But the pack's identity ends by rule at a transformation (proposition 4) and survives aggregation, so "the same subject through time" is decided by an event kind, not assumed. A class identifier with quantity (product plus lot plus 39.2 t) refers to how much of a kind and is not a reference to a subject at all. | supports the three rules; superficially similar but semantically different on identity across transformation; pressures Q14 |
| `identity-across-vendor-migration`, the invariant "one representation may not be two subjects at once (overlapping reuse refused)": fable 1 is an overlapping reuse of one serial across two packs, discovered late, that the record must hold as a suspect status with a reason. A factory refusal would refuse the world. | appears to contradict, as a refusal at construction |
| `corrections-never-overwrite`: the pack's error declaration row (a later record saying an earlier record is in error, leaving it in place, pointing to corrective records, made by the capturing party) is the rule and the author-only half together. Fable 3's credit note settles the commercial account and leaves the custody record at 39.2 t, which is the ledger-lab limit exactly: a counter-instrument is not a correction. Fable 6's mutation `farm's clean test → mill's finding deleted` is the claim-not-correction refusal. | appears to support, including the ledger-lab limit |
| `decision-judged-at-the-time`: Vesna's supplier check on 13 May is correct at its time although the certificate is later found suspended (fable 5); the recall termination on 19 November stays a valid decision after the December discovery, which is a new act pointing back (fable 10). Decision, validity and effect are three sentences in both. | appears to support |
| `claim-vs-record-of-assertion`: the word collides. The core's claim is an assertion beyond the asserter's standing; the pack's claim is a statement on a sales document made by a party with standing to make it, whose truth conditions are set by a licensing model (fable 4). A pack claim can be true and say nothing about the material. The record-of-assertion half (the invoice dated 16 May is the record; the claim is what it asserts) does carry over (fable 5). | superficially similar but semantically different |
| `evidence-is-a-relation`: proposition 7 is the relation shape with a deliberately narrow proposition: a seal supports "not opened through the sealed path" and is silent on "contents unchanged" (fable 8). The pack finds that most apparent disagreements are about different propositions (two laboratories, two samples, neither about the flour, fable 6), so "one contradiction makes it disputed" rarely gets to fire. | supports the relation; pressures the stance |
| `reference-resolution-and-causation`: "any of these inputs may have contributed to each of these outputs" (fable 6) is neither CORRELATED_WITH nor CAUSED_BY. It is a possibilistic link asserted as an authoritative fact by the party that ran the process, and it is the only link the pack allows across a transformation. The seven relations cannot phrase it. | superficially similar but semantically different; pressures the relation vocabulary |
| `several-facts-not-one-status`: "certified" refused as one predicate (fable 4), "affected" as a scope determination distinct from a conformity finding (fable 6), and suspect stored as a status a party gave for a reason (fable 1) match the restated rule: derived summaries are not stored, owned status words are. | appears to support |
| `kinds-of-absence`: the pack's gap is "no party's record shows who held custody" for an interval (fable 9), and the sixty cases are an end-of-record at a named node (fable 10). Neither is MISSING, UNAVAILABLE, PURGED or NOT_YET_RECEIVED; both carry the detail that makes them actionable. | supports the distinction; pressures the four kinds |
| `our-deed-is-not-their-receipt`: the chain is made of acceptances, not dispatches (proposition 3); a haulier's drop-off record is not the depot's acceptance (fable 9); effectiveness checks reaching every identified consignee are evidence about the distribution record, never that the material was found (fable 10). The pack states the rule symmetrically and without a first person: the receiver's acceptance is equally not proof of what was sent. | appears to support |
| `event-origin-taxonomy`: the pack lives in the grid's two empty cells. Hauliers, depots and mills are third parties that change the world and report it; a weighbridge and a logger are devices whose readings are somebody's custody evidence. Nothing in the pack changes only "our knowledge". | appears to pressure |
| `amount-says-what-it-is-an-amount-of`: a credit is denominated in volume and is not material (fable 4), a shortfall is litres at a stated temperature (fable 8), and 0.8 t is a discrepancy between two instruments (fable 3). The principle holds; the integer refusal does not survive a weighbridge that reads 39.2 t with no rounding rule anywhere but the instrument. | supports the principle; contradicts the integer refusal |
| `placement-requires-standing` (with Q3): attributing the exceedance to four flour lots is placement over a class, derived from the contribution relation and stored nowhere (fable 6), the I-7 shape. Fable 7 adds a limit: Lea has standing to declare a sub-lot and nothing on the cartons for the declaration to attach to. Standing is necessary and not sufficient; placement also needs a physical hook. | supports the rule; pressures its sufficiency |
| `received-assessment-before-produced`, the refusal list: the 22 August laboratory report (fable 6) is the accredited-laboratory case the precedent names against itself. The pack records it as the laboratory's authoritative finding about its measurement of one retained sample, licensing nothing about the lot, and would not accept "never AUTHORITATIVE_FACT" for it. | appears to pressure |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for scheme-based chain of custody (ISO 22095 models, FSC-style control systems, EPCIS-shaped event records) as practised at processing and distribution sites. It silences the forensic tradition, where the whole point of custody is admissibility and a gap is presumptively fatal, and the pharmaceutical serialisation tradition, where a transaction is defined by change of ownership and the pack's ownership-custody split would be resisted. An extractor reading "custody" here must not assume the courtroom's or the pharmacy's word.
- **Designed fables.** Every fable was written by an author who already held the distinction it forces; the duplicated serial, the topped-up silo and the unsealed drain valve were placed to make a collapse visible. Ten designed fables are one author's opinion ten times. Stronger evidence would be naturally occurring: a national verification organisation's alert statistics with root causes, a scheme's transaction-verification mismatch data, a regulator's recall status reports with effectiveness percentages, an event log from a live transformation site, a certification body's suspension cases with the arguments both sides actually made.
- **Jurisdiction and scheme.** Slovene and central-European sites, EU falsified-medicines machinery, a forest-certification scheme's rule that transport is not possession, a 24-month credit expiry the pack knows about and refuses to state, and a United States recall regulation for depth and effectiveness levels. The rules the pack "does not own" are still the rules it grew up next to; a different scheme would give fable 9 a different shape.
- **Implicit standpoint.** Most fables see the world from the certificate holder's or quality manager's desk, with auditors, recall coordinators and police as the people asking. Producers, hauliers and depots appear as parties whose records are read, rarely as the party whose record this is.
- **Hidden technology assumptions.** Machine-readable identifiers, repositories that answer verification queries in seconds, event records with two timestamps, weighbridges that print tickets, loggers with clocks. A chain that runs on paper delivery notes and a foreman's memory has fewer of the pack's records and the same distinctions; the pack has not shown that.
- **Vocabulary that looks universal.** Custody, acceptance, claim, lot and gap occur in every fable and will read as primitives. Each is scheme-flavoured: "acceptance" presupposes a receiving act that some trades do not perform, "lot" presupposes pre-declared parameters that artisanal production lacks, "claim" presupposes a document that carries it.
- **Missing actors and institutions.** No consumer, no customs authority, no insurer, no smallholder or informal trader, no regulator as a decision maker in its own right (the inspectorate in fable 10 merely accepts), no scheme owner as an actor rather than a rule source, no court.
- **Quantitative assumptions.** Mass-balance accounting, conversion factors, a retained sample standing for a delivery, thermal contraction as a partial explanation: the pack leans on arithmetic it explicitly declines to specify. An extractor may read the refusals in section F as gaps to fill rather than as boundaries.
- **Hindsight.** Fables 1, 5, 7 and 10 are told with the later evidence already in hand, and the "semantic question" paragraphs judge earlier acts with that knowledge available to the narrator. The pack argues that acts are judged at their time and then narrates from afterwards.
- **Domains not represented.** Digital goods, services, continuous flows through pipelines and grids, blood and tissue traceability, art and cultural-property provenance, evidence handling in criminal cases, financial chains of title. "Chain of custody" is used in several of these with different consequences.
- **The pack's own formulations.** "The chain is made of acceptances", "a claim is a triple with a licensing model", "identity does not survive transformation; a contribution relation does" (the relation is the event vocabulary's; the identity rule is the pack's), "a gap is a first-class interval", "custody evidence licenses one specific inference", "effectiveness checks are evidence about the record, not the material". No source states any of these as a rule; each is the pack's compression of practice, and an extractor should treat them as this author's, not the discipline's.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them. Sections A to F were drafted by an earlier session whose fetch record was lost; the sources below were re-verified for this section.

**Sources consulted**

- ISO 22095:2020, Chain of custody, General terminology and models (with Amendment 1, 2026, noted but not read). Not fetched: the standards body's pages refused the request. The five model definitions were confirmed in-session through a national standards body's summary and search excerpts of the definitions, and otherwise from prior familiarity. Influenced proposition 5; rows chain-of-custody model, identity preserved, mass balance, book and claim; fable 4; the negative-space refusal to rank models (the standard itself makes no normative statement about which model is superior).
- GS1 EPCIS 2.0 ontology (2021), fetched in-session as plain text. Supplied the definitions of eventTime ("the date and time at which the capturing application asserts the event occurred") and recordTime, of object, aggregation, transaction and transformation events, of the error declaration (prior assertions in error, corrective event identifiers, the erroneous event left in place) and of the transformation identifier. Influenced rows aggregation, transformation, contribution relation, event time, error declaration; fables 6 and 7. The standard's own PDF could not be decoded; the sentence "any of the inputs may have contributed in some way to each of the outputs" was confirmed through a search excerpt of the implementation guideline and prior familiarity.
- ISO 22005:2007, Traceability in the feed and food chain, fetched in-session from a national adoption held in a public archive. Supplied traceability (3.6), lot (3.3, "produced and/or processed or packaged under similar circumstances"), lot identification (3.4) and 5.5.1 (identify at least suppliers and customers). Influenced rows lot and recall and the negative-space bullet on one step back, one step forward. The pack's "parameters fixed beforehand" sharpens the standard's "similar circumstances" and is the pack's.
- FSC-STD-40-004 V3-1 (2021), Chain of Custody Certification. The scheme's own PDF hosts returned unreadable or missing files; the text was read in-session through a third-party mirror and search excerpts of the official PDF, supplemented by prior familiarity. Supplied the transfer, percentage and credit systems, claim periods, claim-contributing inputs, the credit account with a 24-month expiry, conversion factors, the duty to verify supplier certificate validity in the scheme's database and to check claims on sales and delivery documents, and the exclusion of transport from physical possession. Influenced propositions 2 and 6; rows possession, responsibility for a claim, claim carrier, credit, claim period, certificate; fables 2, 3, 4 and 5.
- Commission Delegated Regulation (EU) 2016/161, fetched in-session from the official legal database. Articles 4 (unique identifier elements, uniqueness for at least a year past expiry), 10 and 11 (verification: an identifier is authentic when the repositories system holds an active identifier with identical product code and serial), 12 and 25 (decommissioning), 36(b) (a failed verification is flagged as a potential incident of falsification). Influenced rows identifier, instance identifier, verification (of an identifier), suspect; fable 1.
- A national medicines verification organisation's alert-handling guideline (Finland), fetched in-session: the three-tier classification (possible suspected falsification, suspected falsification once technical causes are ruled out, confirmed) and the note that the root cause need not lie with the actor who triggered the alert. Influenced fable 1's "suspect status with a reason" and its refusal to read an alert as a finding.
- United States Drug Supply Chain Security Act, 21 USC 360eee, fetched in-session from a university legal database: transaction defined as transfer with change of ownership; suspect product ("reason to believe") against illegitimate product ("credible evidence"); verification as correspondence of the product identifier; quarantine. The regulator's overview pages were also fetched and were thin. Influenced row suspect; recorded as a tradition whose ownership-based transaction the pack does not adopt.
- 21 CFR Part 7, Subpart C, sections 7.42 and 7.55, fetched in-session from the same database: depth of recall (consumer, retail, wholesale), effectiveness-check levels A to E (100, more than 10, 10, 2 and 0 percent of consignees), termination when the agency determines all reasonable efforts have been made. The regulator's recall definitions page (classes I to III) was fetched too. Influenced rows recall, consignee, effectiveness check; fable 10.
- NIST CSRC glossary, chain of custody (SP 800-72 and SP 800-101 Rev. 1), fetched in-session: "a process that tracks the movement of evidence ... documenting each person who handled the evidence, the date/time ... and the purpose for the transfer". Influenced proposition 8 (what a gap means depends on who is asking) and the record of the forensic tradition; not adopted as standpoint.
- From prior familiarity only, not fetched: Codex Alimentarius principles for traceability (CAC/GL 60-2006); Regulation (EC) 178/2002 Article 18 (one step back, one step forward); the mass-balance rules of commodity sustainability schemes for palm oil, sugar and biofuels; a certification consultant's conference deck on chain-of-custody models and a life-cycle-assessment journal article on the same models, both attempted in-session and unreadable or paywalled.

**Terminology on which sources disagree**

- Custody and possession: the forest scheme excludes transport and some outsourcing from "physical possession"; the forensic tradition's "custody" covers every handler including transport; ISO 22095 speaks of organisations in the chain without settling the haulier. The pack keeps custody and possession as two rows and reports the scheme's answer in fable 2 without adopting it.
- Transaction: the United States statute defines it by change of ownership; the event vocabulary's transaction event associates objects with a business document; the pack's transfer is a change of custody with an acceptance. Three different things under one word.
- Verification: in the EU regime it is a query about an identifier's state in a repository; in the United States statute it is correspondence of the identifier on the package; in scheme audit it means checking a supplier's certificate and the claim on documents. None means "the item is genuine".
- Suspect and illegitimate (United States) against "potential incident of falsification" and the three-tier alert classification (EU practice): different thresholds and different mandated parties.
- Lot against batch: the pharmaceutical texts say batch, the food standard says lot; the pack uses lot for the declared set and batch only where a source's label requires it.
- Claim: ISO 22095 uses it for the statement the model licenses; the forest scheme uses it for the specific output claim on a sales document; the semantic core uses it for an assertion beyond standing (section G).
- Traceability against chain of custody: the food standard defines traceability as the ability to follow movement; ISO 22095 treats chain of custody as the controlled sequence of custodians with a claim; practitioners use them interchangeably and the pack does not.

**Important traditions not represented**

The forensic evidence-handling tradition, whose custody log exists to make an exhibit admissible and where an undocumented interval is presumptively disqualifying. Pharmaceutical serialisation as a primary standpoint rather than one fable. Commodity mass-balance schemes with their own period, credit and conversion rules. Food-law traceability as a regulatory duty rather than a scheme. Distributed-ledger provenance projects, which the pack deliberately ignores because they answer the documentary chain and not the physical one. Customs and authorised-operator regimes. Blood, tissue and organ traceability, art and cultural-property provenance, and financial chain of title, each of which uses the phrase with different consequences. Informal and smallholder supply chains without documents.

**Deliberate choices made by this pack**

- The chain is a sequence of acceptances; a dispatch nobody accepted is a loose end. No source states this; the forest scheme and the event vocabulary record both sides and let the reader infer.
- Custody, possession, ownership and responsibility for a claim are four relations with four holders; transport is custody without possession. The scheme's rule is reported, not adopted.
- Claims travel on documents, and a claim is recorded with the model that licenses it. ISO 22095 supplies the models; making the model part of the recorded claim is the pack's.
- Identity ends at a transformation and survives an aggregation. The event vocabulary distinguishes the event kinds; the identity rule is the pack's reading of them.
- A gap in custody is recorded as an interval and never given a default conclusion. The forensic tradition would conclude; the schemes differ; the pack refuses.
- Certification is a finding about an organisation's control system for a period, never a property of an item.
- An effectiveness check is evidence about the distribution record, not about the material; termination is a decision at its time.

**Executable interpretations rather than statements made by a source**

- Typed non-answers OPEN (eligibility pending the scheme's ruling on dates, fable 5) and UNDETERMINED (eligibility across an unexplained gap, fable 9), each with what would close it.
- The claim as a triple: material reference, claim text, licensing model (fable 4), so that a content requirement and a credit claim cannot be compared without the model.
- The contribution relation as the only link recorded across a transformation, refusing proportion (fable 6). The relation's wording is the event vocabulary's; making it the sole permitted link and pairing it with "scope determination is not a conformity finding" is the pack's.
- Custody evidence recorded together with the specific inference it licenses and the path or position it covers (fables 8 and 9).
- Acceptance under reservation as a recorded state on the receiver's record, and discrepancy as a first-class fact that survives commercial settlement (fable 3).
- The gap as an interval bounded by two other parties' records (fable 9), and end-of-record at a named node (fable 10), as absences with their own shape.
- A sub-lot declared after the fact recorded as a claim with no identifier on the items (fable 7), and testimony recorded with its own record time.
- Suspect as a status given by a party for a stated reason, distinct from any finding about the item (fable 1).
- Recall as a search with a depth, termination as a decision at a time, and a later discovery as a new act that points back rather than reopening the closed search (fable 10).
- The error declaration row is taken from the event vocabulary and is not the pack's invention; it is listed here because the pack uses it as a rule about all records, which the vocabulary does not claim.
