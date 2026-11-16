# Pack draft: Data Protection and Purpose Limitation

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: the governance of personal data by purpose, as practised by data-protection officers and privacy engineers who must decide, record by record and operation by operation, whether a given act on a given person's data is justified. The pack adopts the fair-information-practice lineage (HEW 1973, OECD 1980/2013, Council of Europe Convention 108) with purpose limitation as its organising principle and the Article 29 Working Party's compatibility reading as one tradition's interpretation; contextual integrity, the notice-and-choice tradition and the risk-based engineering tradition are recorded in section I and not adopted.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **Purpose is a property of a processing operation, not of a datum.** The same record can be lawfully read for payroll at 09:00 and unlawfully read out of curiosity at 09:05 without the record changing. The pack therefore never asks "is this data allowed" but "is this act, on this data, for this purpose, by this party, at this time, justified". A statement about data that omits the act is incomplete.

2. **Possession, permission and legitimate use are three different facts.** Holding a copy, being technically able to open it, and having a basis to process it for a stated purpose are independent, and each can be true while the others are false. Technical access authorisation is evidence about capability, never about processing authority.

3. **Collection, use, disclosure, retention and deletion are distinct acts, each carrying its own justification.** A basis that justified collection does not by itself justify disclosure to a third party, nor retention past the point where the purpose is served. The pack records each act separately and lets each fail separately.

4. **The controller is whoever in fact determines the purpose.** Contracts, titles and organisation charts are evidence of who determined the purpose; they do not settle it. A party that starts processing for its own ends has, for that processing, become the one who determined the purpose, whatever its label says.

5. **A derivation is a new processing operation and its output is new personal data.** An inferred score inherits identifiability from its inputs but does not inherit their basis or purpose. The question "was the inference justified" is asked of the inference, not answered by the lawfulness of its inputs.

6. **Consent is one revocable basis among several, and revocation runs forward only.** Withdrawal ends the justification for future acts from the moment the controller receives it; it does not make past acts retrospectively unjustified. Other bases (a legal obligation, a contract, a legitimate interest) are not revocable by the subject but can expire or be objected to.

7. **Identifiability is relative to means, party and time.** "Anonymous" is a dated claim under a stated threat model, not a permanent state of a dataset. What was anonymous to everybody in one year can be identifiable to one journalist with one auxiliary dataset in another, and the pack records both facts without letting the later one rewrite the earlier.

8. **Rights of the data subject are conferred power over another party's record.** Exercising a right creates an obligation on the controller to act and to answer; it does not itself alter the record. Whether the controller acted, when, and how far the action reached (copies, backups, prior recipients) are separate facts from the request.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **personal data** | Information relating to a natural person who is identified or identifiable by some party using means reasonably likely to be used. | Data labelled "personal" by a schema; sensitive data; data the subject supplied. |
| **data subject** | The identifiable natural person to whom the data relate. | The customer, employee or user account; the person who supplied the data (may be a third party). |
| **controller** | The party that in fact determines the purposes and the essential means of a processing operation. | The party that holds the data; the party named "controller" in a contract; the system owner. |
| **processor** | A party that processes on the documented instructions of a controller and for the controller's purposes only. | A vendor; a party with access; a party that also has its own purposes for the same data. |
| **joint controllers** | Two or more parties whose decisions about purpose and means of one operation are inextricably linked. | Two parties who each control a separate operation on the same data. |
| **recipient** | Any party to whom data are disclosed, whether inside or outside the controller. | Third party (a party other than subject, controller, processor and those under their direct authority). |
| **processing operation** | One act or coherent set of acts on personal data: collect, record, read, derive, disclose, retain, restrict, erase. | The system that performs it; the dataset it touches; the business process it serves. |
| **purpose** | The specified, explicit and legitimate end for which a processing operation is carried out, fixed no later than collection. | A business goal; a system name; a data category; a legal basis. |
| **purpose specification** | The act, with a date and an author, by which a purpose was fixed and made explicit. | The purpose itself; a privacy notice (which is evidence of specification). |
| **basis** | The ground that justifies one processing operation for one purpose: consent, contract, legal obligation, vital interest, public task or legitimate interest. | The purpose; a permission in an access-control system; possession. |
| **consent** | A freely given, specific, informed and unambiguous indication by the subject that justifies a named operation for a named purpose, and which can be withdrawn. | A ticked box; acceptance of terms; a contract; absence of objection. |
| **withdrawal** | The subject's revocation of consent, effective when received by the controller, ending justification for future acts only. | Retroactive unlawfulness of earlier acts; an erasure request; an objection. |
| **compatible further processing** | A later operation for a purpose different from the specified one that a compatibility assessment finds close enough in relation, expectation, nature and safeguards. | Any processing the controller finds useful; processing merely disclosed in a notice. |
| **incompatible reuse** | A later operation for a purpose the assessment does not admit; requires its own basis and does not cure the departure from the original specification. | An error; a breach; a purpose change that a new consent retroactively legitimises. |
| **compatibility assessment** | A recorded judgement, by a named party at a date, applying the four factors to a specific pair of purposes. | A rule that yields the answer mechanically; a general policy. |
| **collection** | Obtaining personal data from the subject or another source; the moment at which purpose must be specified. | Receipt of a copy from another controller (a disclosure on their side, a collection on ours). |
| **use** | Any internal operation on held data: reading, matching, scoring, deciding. | Mere storage; disclosure. |
| **disclosure** | Making data available to a recipient outside the operation's controller and its processors. | Publication (a disclosure to an indefinite class); transfer of the record itself. |
| **retention** | The continued holding of data with a stated purpose and a stated end. | Backup (a copy under a separate retention justification); archiving in the public interest. |
| **erasure** | The act of rendering a specified set of copies unavailable for any further processing, with a recorded reach. | Deletion from production only; anonymisation; restriction. |
| **restriction** | Marking data so that only storage, and processing with the subject's consent or for legal claims, remains permitted. | Erasure; a hold; a soft delete. |
| **reach of an act** | The set of copies and recipients that an erasure, rectification or restriction actually affected. | The intention of the act; the set of copies known to the actor. |
| **derived data** | Personal data produced by an operation on other personal data (a score, a category, an inferred attribute). | A copy; an aggregate that no longer relates to an identifiable person. |
| **inference basis question** | Whether the derivation operation had a purpose and a basis of its own. | The lawfulness of the inputs. |
| **pseudonymisation** | Replacing direct identifiers so that attribution requires additional information kept separately; the data remain personal. | Anonymisation; encryption at rest. |
| **anonymisation claim** | A dated statement by a named party that, under a stated threat model, no party is reasonably likely to single out, link or infer an individual from the dataset. | A property of the dataset; a permanent exit from scope. |
| **re-identification** | An event in which a party attributes records of a claimed-anonymous dataset to an identifiable person. | Proof that the earlier anonymisation claim was false when made. |
| **access authorisation** | A technical grant that lets an account read or write a resource. | Processing authority; a basis; a purpose. |
| **processing authority** | The combination of a role that serves a specified purpose and a basis for that purpose, held by a party for an operation. | A technical permission; a job title; the controller's authority delegated wholesale. |
| **subject request** | A recorded demand by the data subject to access, rectify, erase, restrict, object or port. | The controller's action on it; a complaint; a consent withdrawal. |
| **rectification** | Changing inaccurate data to accurate data, with the prior value preserved in the record's history. | Overwrite; deletion; resolution of a dispute about a matter of opinion. |
| **dispute annotation** | The record, attached to a field, that the subject contests its accuracy and the controller has not accepted the correction. | Rectification; suppression of the field. |
| **purpose expiry** | The point at which the specified purpose can no longer be served or no longer exists. | The end of a retention period set by law; the end of a contract. |
| **privacy event** | An occurrence in which data were processed without a basis, outside the specified purpose, or beyond the intended reach. | A security incident (which may or may not be one); a complaint. |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The parking cameras and the missing man

**Actors and things:** the municipal parking enforcement office of Kranj; its licence-plate cameras and 30-day footage store; Inspector Dolinar of the regional police; Mateja Zupan, the office's data-protection officer; a missing 74-year-old, Alojz Kern; the disclosure register.

**Story:** The cameras collect plates to enforce parking. On 4 March, Inspector Dolinar telephones asking whether Kern's car has been seen in the last two days, because Kern has dementia and has not returned home. The duty clerk searches and answers within minutes. On 6 March Zupan learns of it and asks on what basis the search and the answer were made. The clerk says "we had the footage and it was urgent". Dolinar sends a written request on 7 March citing a police power. Kern is found on 5 March, safe. Zupan records the search of 4 March and the oral disclosure as two acts, each needing a basis, and records the written request of 7 March as evidence arriving after both.

**Semantic question:** Is a search for a different purpose on footage lawfully held a new processing operation? Yes, with its own purpose (locating a person) and its own basis (vital interest, or a legal power once documented). Is the disclosure to the police the same act as the search? No; the search is a use and the answer is a disclosure, and either could be justified while the other is not. Does the written request of 7 March justify the acts of 4 March? It is evidence about the basis that may have existed on 4 March, not a basis that reaches back.

**Tempting collapse:** *we hold it → we may search it*; *the police asked → the disclosure was lawful*; *later paperwork → earlier justification*. The pack records the search and the disclosure as two operations on 4 March with a basis asserted on 4 March and documented on 7 March.

### 2. The master key and the sick note

**Actors and things:** Tovarna Vrelec, a valve manufacturer; its HR system; Rok Petrič, system administrator with global read access; Ines Vidmar, payroll clerk; her colleague Nejc Hribar's sick-leave certificate; the access log; the works council.

**Story:** Petrič's account can open every HR record because he maintains the system. Vidmar's account can open sick-leave records because payroll needs the dates. On 12 May Vidmar opens Hribar's certificate, which names a psychiatric diagnosis, and mentions it in the canteen. Hribar complains to the works council on 20 May. The HR director says Vidmar "had access, so no rule was broken". The access log, retrieved on 27 May, shows Vidmar opened the certificate twice on 12 May and once on 14 May, when no payroll run was in progress. Petrič also opened it on 13 May, during a database repair, and did not read the diagnosis field. The works council asks the data-protection officer, Katarina Bregar, who did what wrong.

**Semantic question:** Did Vidmar have access authorisation? Yes. Did she have processing authority for the act of 12 May? Only for the dates, for the purpose of payroll; reading the diagnosis for curiosity is a use without purpose, and the canteen remark is a disclosure without basis. Did Petrič process the record? He performed an operation on it for system maintenance, which is a purpose with a basis; the fact that he could have read it is not an act.

**Tempting collapse:** *access granted → processing authorised*; *administrator can read everything → administrator is a controller of everything*; *same record → same permission for every field and every purpose*. The pack records three acts by Vidmar (two justified reads, one not), one justified act by Petrič, and one disclosure without basis, and it does not infer any of them from the permission table.

### 3. Consent withdrawn between extract and postmark

**Actors and things:** Vinoteka Marof, a wine merchant; its customer database; a printing house acting as processor; Anja Kolar, a customer; the consent record; the mailing extract of 1 October; the post date of 5 October.

**Story:** Kolar consented in 2024 to a printed quarterly catalogue. On 1 October the merchant extracts the mailing list and sends it to the printing house. On 3 October at 10:14 Kolar withdraws consent through the web form; the merchant's system marks her record at 10:14. The printing house posts the catalogues on 5 October, Kolar's included. She complains on 9 October that her withdrawal was ignored. The merchant's owner, Bojan Marolt, argues that the extract was lawful when made and that recalling one envelope from a print run of 8,000 was impossible. The printing house says it never received an updated list. The data-protection officer must state which acts were justified and by what.

**Semantic question:** Was the extract of 1 October justified? Yes, by consent valid at that time. Was the posting on 5 October justified? No; consent had been withdrawn on 3 October and the merchant remained controller of the processor's act. Does the withdrawal make the extract of 1 October unlawful? No; withdrawal runs forward from receipt. Is impracticability a basis? It is a fact about means and may bear on remedy, but it is not a basis.

**Tempting collapse:** *withdrawn now → never consented*; *lawful when extracted → lawful when used*; *the processor acted → the processor is answerable for the purpose*. The pack records consent with an interval, an extract inside the interval, a use outside it, and the merchant as controller of both.

### 4. The driver reliability score

**Actors and things:** Prevozi Sever, a haulage firm; telematics units in 140 trucks; the fleet-safety system; an analyst, Tadej Novak; a "reliability index" computed monthly; driver Samir Hadžić; the drivers' union representative; the dismissal letter of 30 June.

**Story:** Telematics were installed in 2023 with a purpose specified to drivers: vehicle safety, fuel efficiency and route planning. In April Novak is asked by operations to build a monthly index per driver from harsh-braking counts, idle time and late departures. In June Hadžić is dismissed, with the letter citing his index of 41 against a fleet median of 68. Hadžić's representative asks what the index is, how it was calculated and on what basis it was produced. The firm answers that all the inputs were lawfully collected for safety, so the index is lawful too. Novak's notebook shows the index was also correlated with sick-leave days, which were never part of the telematics purpose. A late inspection of the code shows the sick-leave column was included in a test run in May and removed in June, but the June index was still computed from the May-trained weights.

**Semantic question:** Is the index personal data? Yes; it relates to an identifiable driver. Did its production have a specified purpose? Not the telematics purpose; performance assessment leading to dismissal is a different purpose, and its compatibility with safety monitoring is a judgement, not a given. Does the index inherit the basis of its inputs? No; the derivation is an operation and needs its own. Does the removal of the sick-leave column in June purge the May contamination? Only if the weights were recomputed; otherwise the June index is derived from data that had no purpose in the derivation.

**Tempting collapse:** *lawful inputs → lawful output*; *derived → not collected*; *the column was removed → the influence was removed*; *statistical index → not about a person*. The pack records the derivation as an operation with its own purpose, basis and lineage, and records the June index as derived from the May run until evidence of retraining arrives.

### 5. Erased on Monday, restored on Thursday

**Actors and things:** Zavarovalnica Triglavska Dolina, an insurer; its customer platform; nightly backups on a 90-day rotation; former policyholder Lea Škof; her erasure request of 2 February; the platform outage of 12 February; a marketing email of 14 February.

**Story:** Škof's policy ended in 2024; on 2 February she asks for erasure of everything not needed for legal retention. On 3 February (Monday) the platform team deletes her marketing profile and contact preferences and keeps the closed policy record under a statutory retention rule. On 12 February a storage failure forces a restore from the backup of 1 February. On 14 February the marketing system, now holding her restored profile, sends her a renewal offer. She complains. The platform team says the erasure was done correctly and the restore was an emergency. The backup administrator says backups are immutable by design and are never edited. The data-protection officer, Miha Jereb, must say what the record's state was on each date and which acts lacked a basis.

**Semantic question:** Was the erasure of 3 February complete? It reached production; its recorded reach did not include the backup, which remained a retained copy under its own justification (disaster recovery). Was the restore of 12 February a processing operation? Yes; it re-created a copy of a profile that had been erased, and the controller had no purpose for that profile any more. Was the email of 14 February a use without basis? Yes. Is "the backup is immutable" a basis for retention? It is a fact about means; retention of the backup for recovery may be justified, but re-introducing the erased profile into production was not.

**Tempting collapse:** *deleted in production → deleted*; *emergency restore → not a processing operation*; *backup exists → erasure impossible → erasure not owed*; *the copy is the same record → the copy has the same basis*. The pack records erasure with a reach, a retained backup copy with its own justification and end date, and a restore as a re-collection that must either be followed by re-erasure or be justified.

### 6. Care, research and the ethics board

**Actors and things:** the clinical laboratory of a regional hospital in Maribor; its laboratory information system; Dr Vesna Rutar, head of haematology; Dr Ali Reza Farahani, a visiting researcher; the hospital ethics committee; the compatibility assessment of 15 January; 3,200 patient results from 2019 to 2024.

**Story:** Results were collected for diagnosis and treatment. Farahani proposes a retrospective study of a rare marker. Rutar says research on hospital data is "obviously compatible" with care. The data-protection officer, Petra Golob, writes a compatibility assessment on 15 January: relationship of purposes close, patient expectations moderate, data sensitive, safeguards proposed (pseudonymisation, no export). The ethics committee on 2 February refuses the study as designed because the marker, combined with the year and ward, would let a clinician recognise individual patients. Farahani resubmits with year ranges widened; the committee approves on 20 March. Rutar had already sent Farahani a pseudonymised extract on 18 January. The committee is not told until April.

**Semantic question:** Is the research purpose compatible with the care purpose? The assessment of 15 January said conditionally yes; the committee of 2 February said not as designed. The pack records two judgements, by two parties with different mandates, at two dates; neither converts the other into an error. Was the extract of 18 January justified? It was made after a favourable assessment by one party and before the decision of the party whose approval the safeguards depended on. Does the approval of 20 March cover the extract of 18 January? It covers the design approved, from its date.

**Tempting collapse:** *research → compatible*; *pseudonymised → no longer patient data*; *one favourable assessment → authority to proceed*; *later approval → earlier extract covered*. The pack records the assessment, the refusal and the approval as three findings and the extract as an act dated between them.

### 7. Anonymous in 2019, named in 2023

**Actors and things:** the urban transport authority of Ljubljana; its travel-card system; the open-data release of 2019 (trips by card pseudonym, stop and five-minute window); the anonymisation memo signed by Marko Debeljak; a journalist, Sara Ferlin; a 2023 event-attendance list published by a sports club.

**Story:** In 2019 the authority released trip data after Debeljak's memo concluded that, with card numbers replaced by rotating tokens and times rounded, no individual could be singled out with means reasonably likely to be used. In 2023 Ferlin joins the release with a club's public attendance list and identifies eleven regular travellers, including a city councillor whose evening trips to a clinic become a story. The councillor complains that the authority published his health-related data in 2019. The authority says the data were anonymous when published. Ferlin says they were never anonymous, only unlinked. A supervisory inquiry asks the authority what the data were on each date.

**Semantic question:** Was the 2019 release a disclosure of personal data? Under the threat model of 2019 and the auxiliary data available then, the claim of anonymity was reasoned and dated; the pack does not rewrite it. Are the data personal in 2023? For the eleven travellers, yes, to Ferlin and to anyone who repeats her join. Does the 2023 re-identification prove the 2019 claim false? It proves the claim did not hold against a 2023 adversary with 2023 auxiliary data; whether a 2019 assessor should have foreseen that is a separate judgement. Is continued publication in 2023 a current processing operation? Yes, and it now needs a current basis or withdrawal.

**Tempting collapse:** *anonymised → out of scope forever*; *re-identified later → personal data all along*; *tokenised → anonymous*; *published once → no further act*. The pack records an anonymisation claim with a date and a threat model, a re-identification event with a date and a method, and continued publication as an act that must be re-justified.

### 8. Whose purpose was the model?

**Actors and things:** Občina Ptuj (a municipality); a vendor operating its citizen-portal analytics under contract; the contract of 2022; a vendor product manager, Oliver Brandt; a ticket in the vendor's tracker dated 9 September; the municipality's data-protection officer, Jure Kos; the "cross-client engagement model".

**Story:** The vendor processes portal logs to produce usage reports for the municipality. In November Kos learns from a conference talk by Brandt that the vendor trained a cross-client engagement model on the logs of all its municipal clients and now sells it as a product feature. The contract says the vendor "may use aggregated data to improve the service". The vendor says this clause is an instruction. The municipality says it never determined that purpose. On 3 December, in disclosure, the ticket of 9 September surfaces: Brandt's team decided the training set, the features and the release, and marked the municipality's logs "in scope, no client sign-off needed".

**Semantic question:** Who determined the purpose of the training operation? On the evidence of the ticket, the vendor, by its own decision, for its own product; for that operation the vendor is a controller regardless of the contract's labels. Does the contract clause make the municipality the one who determined it? The clause is evidence of what the municipality agreed to; it is not the determination of a specific purpose, and "improve the service" is not a specified purpose for a cross-client model. Is the municipality free of responsibility? It remains controller of the reporting operation and answerable for choosing and instructing the processor.

**Tempting collapse:** *named processor → processor for every operation*; *contract clause → instruction*; *aggregated → not personal*; *the client agreed in general → the client determined this purpose*. The pack records the determination of purpose as a fact with evidence and a date, and lets one party be processor for one operation and controller for another.

### 9. The disputed address and the four prior recipients

**Actors and things:** Terjatve Plus, a debt-collection agency; a credit bureau as its data source; debtor Gregor Pavlin; the address field; four law firms to which the agency disclosed the file in 2025; Pavlin's rectification request of 8 April; the bureau's reply of 30 April.

**Story:** Pavlin's file shows an address in Celje where he says he has not lived since 2022. He asks for rectification on 8 April and supplies a tenancy contract in Novo mesto. The agency writes to the bureau, its source, which replies on 30 April that its own records, drawn from a utility company, still show Celje and that it will not change them. The agency's case manager, Nina Rozman, wants to overwrite the field with Novo mesto. The compliance lead wants to leave Celje and add a note. Pavlin asks whether the four law firms that received his file in 2025 will be told. The bureau's stance is unchanged in June.

**Semantic question:** Is rectification an overwrite? No; the prior value, the request, the evidence and the source's disagreement are all kept, and the current value is the agency's decision as controller of its own record. Is the agency bound by its source's refusal? No; the source is a controller of its own record, and the agency of its. If the agency does not accept the correction, what does the subject get? A dispute annotation that accompanies every subsequent disclosure of the field. Does rectification reach prior recipients? The act of rectifying does not; a separate act of notifying each recipient does, and each is recorded with its own date.

**Tempting collapse:** *rectify → overwrite*; *source disagrees → cannot correct*; *corrected here → corrected everywhere*; *disputed → suppressed*. The pack records the request, the evidence, the source's reply, the agency's decision, and four notification acts (or their absence) as separate facts.

### 10. The warranty scheme that ended

**Actors and things:** Elektro Kovač, a manufacturer of kitchen appliances; its extended-warranty registration database of 212,000 customers; the scheme's closure on 31 December 2025; legal counsel Barbara Šuštar; marketing head Domen Turk; customer Hana Vrhovec; the data-protection officer, Andrej Lipnik.

**Story:** Customers registered appliances to obtain an extended warranty; the specified purpose was administering the warranty. The scheme closes and no warranty runs beyond 31 December 2025. On 14 February 2026 Vrhovec asks why her registration still exists. Turk says the customers "may rejoin a future scheme" and asks to keep the database. Šuštar says claims against the company could still be raised for several years and the registrations may be needed to defend them, though no such claim has ever been filed and she cannot name the applicable limitation rule without instructing outside counsel. Lipnik finds that the purpose specified in 2019 no longer exists, that "future scheme" is not a specified purpose, and that "defence of possible claims" is a purpose the company has not specified to anyone and whose duration nobody in the room can state.

**Semantic question:** Has the specified purpose expired? Yes, on 31 December 2025. Is "we might need it" a purpose? Not as stated. Is "defence of legal claims" a purpose that survives the scheme? The discipline accepts that it can be, but only with a stated limitation period from an external authority and a decision to specify it; neither exists on 14 February. Can the pack state the basis for retaining Vrhovec's record on 14 February? No. The pack records the record's status as CANNOT BE STATED, with the purpose expiry dated, the two candidate purposes named as candidates, and the closing condition: a documented limitation rule from a named authority and a dated specification by the controller, or, failing that, erasure. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *still stored → still has a purpose*; *legal caution → legal obligation*; *might rejoin → compatible further processing*; *no basis stated → erase now, without recording the gap*. The pack records the expiry, the candidates and the typed non-answer, and refuses to promote either candidate without the evidence named.

## D. Three hero fables

- **2. The master key and the sick note** carries the pack's central separation of possession, permission and legitimate use, and it does so inside one organisation with one record, so that no reader can attribute the distinction to a boundary between companies. It also shows that an act, not a capability, is what the pack judges.
- **4. The driver reliability score** carries the claim that purpose attaches to operations and that derivation is an operation. It forces lineage (which run, which weights, which columns) into the record and makes "lawful inputs" visibly insufficient.
- **10. The warranty scheme that ended** is the ambiguous hero. It carries purpose as a temporal thing that can cease to exist, shows that the discipline cannot manufacture a purpose from prudence, and forces a typed non-answer with a stated closing condition.

Together they cover the party axis (who may act, fable 2), the operation axis (what act was performed on what, fable 4) and the time axis (whether a purpose still exists, fable 10), and none of them repeats another's distinction: fable 2 does not involve derivation or expiry, fable 4 does not involve access control or expiry, and fable 10 involves neither derivation nor access. A fourth to add next would be **5. Erased on Monday, restored on Thursday**, because it introduces the reach of an act and copies under separate justification, which none of the three heroes witnesses and which every deletion story in practice turns on.

## E. Mutation ideas

Conceptual only; none is implemented.

**2. The master key and the sick note**
- `access authorisation → processing authority`
- `can read the record → may read every field of the record`
- `administrator performed an operation → administrator read the content`
- `job role → purpose for every act performed in that role`
- `no rule in the permission table → no violation`
- `disclosure in the canteen → same act as the read that preceded it`

**4. The driver reliability score**
- `lawful inputs → lawful output`
- `derived value → not personal data`
- `column removed from the code → influence removed from the output`
- `compatible with safety monitoring → usable for dismissal`
- `index computed monthly → one operation with one purpose for all months`
- `purpose stated to drivers in 2023 → purpose of every later operation on the same feed`

**10. The warranty scheme that ended**
- `record still stored → purpose still exists`
- `legal caution → legal obligation`
- `possible future scheme → compatible further processing`
- `CANNOT BE STATED → unlawful, erase silently`
- `CANNOT BE STATED → lawful until somebody objects`
- `counsel's opinion → the external limitation rule itself`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of data protection.

- Which bases exist, how many there are and how they rank; the fables use consent, legal obligation, vital interest and legitimate interest by name but never adjudicate between two available bases.
- What "legitimate interest" requires and how a balancing test is performed; no fable performs one.
- What makes consent valid at the moment it is given (freely given, informed, granular); fable 3 starts from a consent already accepted as valid.
- The special-category question: whether health, union membership or similar data change the rules; fables 2, 6 and 7 touch health data but the pack draws no consequence from the category itself.
- The legal consequences of any act found to lack a basis: fines, liability, compensation, orders; the pack records the lack, not the sanction.
- The identity and powers of any supervisory authority; fable 7 names an inquiry and says nothing about what it may do.
- Cross-border transfer and what changes when a recipient is in another jurisdiction.
- What a data subject access request entitles the subject to when the record contains another person's data.
- How long any retention period is, for any category; fable 10 refuses to state one and fable 5 keeps a statutory period without saying its length.
- Whether a deceased person's data are personal data.
- Whether and when a child can consent, and who consents for them.
- Automated decision-making and the right to human intervention; fable 4 stops at the derivation and the dismissal letter and does not ask whether the decision was solely automated.
- Security safeguards as such: encryption, access-control design, breach notification deadlines; fable 5 treats immutable backups as a fact, not as a required or forbidden design.
- The compatibility assessment's four factors are named but not weighted; the pack does not say how the factors combine or who may perform the assessment.
- What a joint-controller arrangement must contain and how responsibility is apportioned between joint controllers.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `authority-bounded-by-source-domain`: the core's "authority" is what a source may assert about a proposition (own, observe). The pack's "processing authority" is permission to perform an act on a record for a purpose, granted by a basis; it says nothing about who may assert what. In fable 2 the administrator has full assertive standing over the system's state and no processing authority over the diagnosis field. Same word, different axis. | superficially similar but semantically different |
| Q16 (conferred standing) and the "two sources of standing" assumption in `negative-space.md`: every basis in the pack except vital interest is conferred (a law, a contract, the subject's consent, a police power, an ethics committee's approval). Fables 1, 6 and 9 run entirely on conferred power; fable 9 has a subject with no ownership and no observation compelling a change to a record. | appears to pressure |
| `corrections-never-overwrite`, supersede-never-overwrite half: fable 9 keeps the prior value, the request, the evidence and the source's refusal, and derives the current value beside them. | appears to support |
| `corrections-never-overwrite`, "only the author corrects" half: in fable 9 the agency corrects its own record on the demand of a party who is neither author nor observer, and refuses to be bound by its source's refusal. A subject-compelled rectification is neither a claim nor an author's correction. Also the pack's dispute annotation must be stored and travel with every disclosure, where the core says standing is derived and never stored. | contradicts the stance; pressures Q15 |
| `record-time-vs-occurrence-time`: fable 1 (written request of 7 March arriving after the acts of 4 March), fable 3 (extract inside the consent interval, posting outside it), fable 7 (a 2019 anonymisation claim not rewritten by a 2023 event) all filter on record time and refuse hindsight. Fable 3 adds an effect reading: withdrawal takes effect at receipt by the controller, not at the subject's click. | appears to support |
| Q17 (time beyond instants): fable 10 turns on a civil date (31 December 2025) and a limitation period in years from an unnamed authority; fable 7 turns on years; fable 3 needs 10:14 on 3 October. The pack needs instants, civil dates and open-ended periods in one story set. | appears to pressure |
| `decision-judged-at-the-time`: the compatibility assessment of 15 January (fable 6) and the anonymisation memo of 2019 (fable 7) are judged on what their authors saw; "decision, validity and effect are three sentences" matches the clerk's act in fable 1 (act done, basis contested, person found anyway). | appears to support |
| `claim-vs-record-of-assertion`: Pavlin's assertion that the address is wrong (fable 9) and the vendor's assertion that a clause was an instruction (fable 8) are claims with identity on which evidence bears; the record that they were made is separate. | appears to support |
| `evidence-is-a-relation`: the ticket of 9 September supports "the vendor determined the purpose"; the contract clause is offered against it (fable 8). The pack adopts the relation and not the assurance stance: the data-protection officer weighs factual influence over contractual wording rather than declaring the question DISPUTED. | supports the relation; does not adopt the stance |
| `provenance-source-and-method`: DERIVED and INFERRED requiring `methodVersion` is exactly what fable 4 needs (May-trained weights behind a June index). But the core's `basis` is a list of inputs, and the pack's "basis" is a legal ground for an act; and provenance is one hop where fable 4 needs lineage through a retrained run. | supports the version rule; "basis" is superficially similar but semantically different |
| `authority-class-and-strength-order` R1 ("a derivation is never stronger than its weakest input"): fable 4 states the deontic mirror: a derivation is never *more justified* than its own purpose, and can be unjustified over lawful inputs. R1 is about epistemic commitment; the pack's inheritance rule is about permission and runs the other way (the derivation inherits identifiability, not basis). The dismissal letter treating a learned index as fact is the R1 collapse the core already kills. | superficially similar but semantically different; supports R1 in its own domain |
| `projection-explains-itself`: fable 4's index must name its inputs and version, as the projector contract requires. The pack additionally requires the operation that produced it to carry a purpose and a basis, for which the contract has no field; a projector that "never chooses" has still performed a processing operation somebody must answer for. | supports the mechanism; appears to pressure its silence about purpose |
| `subject-reference` and its limitation "every referent must have an owning system": the data subject is a natural person identified relative to a party and its means (fables 7 and 9), not a `system/type/id`. Identifiability is a dated relation, not a reference. Rotating tokens in fable 7 are several identities for one person over time (Q14). | appears to pressure |
| `kinds-of-absence`: fable 5 needs an erased-with-reach kind (gone here, held there under a named justification) and a restricted kind (present, storable, otherwise unusable); neither is MISSING, UNAVAILABLE, PURGED or NOT_YET_RECEIVED. The removal of viewer-relative INACCESSIBLE is consistent with the pack: in fable 2 access is relative to a party, a purpose and a field, and is a rule, not a property of the value. | supports the removal of INACCESSIBLE; pressures the vocabulary of kinds |
| `several-facts-not-one-status`: the pack refuses "lawful" or "unlawful" as a status of a record; fable 5 reads the record's state per date and per copy, and fable 10 records CANNOT BE STATED about one property (basis), not about the record. The compatibility assessment (fable 6) is an owner's authoritative act stored as a finding, which the precedent's second half admits. | appears to support |
| `our-deed-is-not-their-receipt`: withdrawal takes effect on receipt by the controller (fable 3), and notifying four prior recipients (fable 9) is our deed and not their rectification. The merchant's failure to tell the printing house is an undischarged obligation. | appears to support |
| `placement-requires-standing` and Q3: the pack's controller test says standing itself (who determines purpose) is a fact established by evidence, not by declaration (fable 8). The core treats standing as derivable from ownership and observation; the pack makes it contestable and dated. | appears to pressure |
| Q12 (first person) and the "not the system of record" assumption: the pack's first person is the controller, and the controller is the system of record for its own processing register. In fable 8 one party is first person for the reporting operation and a third party for the training operation; the first person is per operation, not per model. | appears to pressure |
| `event-origin-taxonomy` and the "eventful, timestamped world" assumption: retention (fable 10) and backup holding (fable 5) are continuing states the pack treats as acts needing justification at every moment; a restore from backup is a SYSTEM_ACTION that re-creates personal data. The grid classifies occurrences and has no cell for a persisting state. | appears to pressure |
| `accountability-register-and-nobody`: the controller is always accountable, so NOBODY never appears; what can be absent is the basis, not the accountable party (fable 10). "Accountable" and "has a purpose" are two facts the pack keeps apart. | superficially similar but semantically different |
| `reference-resolution-and-causation`: re-identification in fable 7 is a linkage event with a date and a method, which matches the REFERENCED, RESOLVED, CONFIRMED ladder; the pack adds that the resolving party may be an adversary outside the record. | appears to support |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for the fair-information-practice and purpose-limitation tradition (HEW 1973, OECD, Convention 108, Article 29 Working Party). It silences contextual integrity (which would ask whether a flow fits a context's norms and has no use for "purpose" as a stored property), the notice-and-choice tradition (which would make fable 3 the whole discipline and fable 10 a non-problem), and the risk-based engineering tradition (which would ask what harm the restore in fable 5 caused before asking whether it had a basis).
- **Designed fables.** Every fable was designed by an author who already held the distinction it forces. Natural evidence that would be stronger: supervisory-authority decisions and their fact patterns; data-protection-officer registers of processing kept over years; incident reports where a restore or a re-identification actually happened; the record of an ethics committee refusing and then approving a study.
- **Jurisdiction.** The fables are set in one small European country with a data-protection officer role and an ethics committee culture. Sectoral regimes with no general controller concept, and jurisdictions where consent is the default basis, would recognise fewer of the distinctions and would draw the controller line elsewhere.
- **First person.** The pack's first person is the controller, and it usually speaks as the controller's data-protection officer. A pack written from the data subject's standpoint, or from a supervisory authority's, would treat the same facts as a record of grievances or of findings, and fable 10 would not be ambiguous to a subject who simply wants deletion.
- **Technology assumptions.** The fables assume databases with fields, extracts, logs, backups on rotation and trainable models. Paper files, oral disclosure (only fable 2 touches it) and data that lives in people's memory are not represented, and "reach of an act" quietly assumes copies are enumerable.
- **Vocabulary that looks universal.** "Purpose", "basis" and "operation" appear in every fable and could be extracted as universal nouns. They are the pack's chosen unit of analysis, and contextual integrity would replace all three with "flow" and "transmission principle".
- **Missing actors and institutions.** No supervisory authority acts in any fable (fable 7 names an inquiry and stops). No court, no joint-controller pair with an actual arrangement, no data subject who is a child or deceased, no processor sub-chain, no cross-border recipient.
- **Quantitative assumptions.** The pack never quantifies re-identification risk, retention periods or compatibility; "means reasonably likely to be used" is treated as a judgement with a date. An extractor should not infer that the discipline lacks quantitative methods; it has them, and the pack chose not to witness them.
- **Hindsight.** Fables 4, 5 and 7 are told with the outcome known (the contaminated weights, the renewal email, the journalist's join). The distinctions were chosen to make those outcomes legible, which is not the same as a practitioner detecting them in advance.
- **Pack's own formulations.** "Purpose is a property of a processing operation, not of a datum", "reach of an act", "anonymisation claim" as a dated statement under a threat model, "purpose expiry" as a date, and the typed non-answer CANNOT BE STATED are the pack's formulations. The sources say related things (a processing operation has a purpose; anonymisation carries residual risk; data are kept no longer than necessary) without stating them as executable propositions.
- **Domains not represented.** Law enforcement and intelligence processing, employment monitoring beyond fable 4, children's data, journalism's own exemptions, and household or personal use are absent; several of them would reject the pack's assumption that a basis is always required.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**
- U.S. Department of Health, Education and Welfare, *Records, Computers and the Rights of Citizens* (1973), Code of Fair Information Practice. Summary page fetched in-session (archive copy); the five principles were quoted verbatim there. Influenced A.3, A.8, the "purpose limitation" and "correction" rows of B, and fable 9 (the requirement that a disputed claim be noted and included in subsequent disclosure is this report's).
- OECD, *Guidelines on the Protection of Privacy and Transborder Flows of Personal Data* (1980, revised 2013). Direct fetch of the OECD text failed in-session; the principles were confirmed from a secondary source that quotes them (Privacy Rights Clearinghouse page, fetched) and from prior familiarity. Influenced the purpose specification, use limitation and collection limitation rows of B and A.3.
- Council of Europe, Convention 108 (1981) and the amending Protocol CETS 223 (Convention 108+, 2018). Fetches failed in-session (403); used from prior familiarity. Influenced the "basis" row (consent or another legitimate basis laid down by law), the controller and processor definitions, and A.6.
- Article 29 Working Party, Opinion 03/2013 on purpose limitation (WP 203). Fetched in-session (PDF, summarised by the fetch tool; a second targeted pass failed to parse). Influenced A.1, the compatibility assessment and incompatible reuse rows, fable 6 and the negative-space bullet on unweighted factors. Its reading that a new basis does not cure an incompatible reuse is adopted as one tradition's reading, not as law.
- Article 29 Working Party, Opinion 05/2014 on anonymisation techniques (WP 216). Fetched in-session. Influenced A.7, the anonymisation claim, pseudonymisation and re-identification rows, and fable 7 (singling out, linkability, inference; means reasonably likely; residual risk over time).
- Article 29 Working Party, Opinion 1/2010 on controller and processor, and European Data Protection Board Guidelines 07/2020 on the same concepts (consultation version). The 2010 opinion via search summaries; the 2020 guidelines fetched in-session. Influenced A.4, the controller, processor and joint controllers rows, and fable 8 (factual influence over formal designation; a processor exceeding instructions becomes a controller for that processing).
- NIST Privacy Framework 1.0 (January 2020). Fetched in-session (PDF). Influenced the "privacy event" and "processing operation" rows (data action, data processing) and is the source of the risk-based alternative recorded in H; its vocabulary of "individuals" rather than "data subjects" was not adopted.
- ISO/IEC 29100 (2011; second edition 2024), privacy framework. Fetches failed in-session; the eleven principles and the actor vocabulary (PII principal, controller, processor, third party) confirmed from search summaries and prior familiarity. Influenced the third party and recipient rows; the term PII was not adopted.
- Helen Nissenbaum, *Privacy as Contextual Integrity* (Washington Law Review, 2004) and *Privacy in Context* (2010). Direct fetch failed; the Stanford Encyclopedia of Philosophy entry on privacy (fetched in-session) and search summaries supplied the framework (actors, attributes, transmission principles, context-relative informational norms). Recorded as the competing tradition in H and below; it influenced no row of B.
- Fred Cate, *The Failure of Fair Information Practice Principles* (2006), and Daniel Solove, *Privacy Self-Management and the Consent Dilemma* (Harvard Law Review, 2013). Search summaries only; direct fetches failed. Influenced A.6 (consent as one basis among several, not the primary one) and the negative-space bullet on consent validity.
- Sandra Wachter and Brent Mittelstadt, *A Right to Reasonable Inferences* (Columbia Business Law Review, 2019). Oxford Business Law Blog summary fetched in-session. Influenced A.5, the derived data and inference basis question rows, and fable 4.
- Supervisory-authority guidance on erasure and backups (search summaries of several authorities' positions, including a 2026 coordinated enforcement report on the right to erasure). Not primary; influenced fable 5's premise that backups are a recognised difficulty, nothing normative.

**Terminology on which sources disagree**
- Whether purpose attaches to data or to processing: WP 203 treats purpose as belonging to the processing operation; much operational practice labels datasets with purposes. The pack adopts the operation reading.
- Whether consent is the primary basis: the HEW code and the notice-and-choice tradition make it central; Convention 108+ and the OECD Guidelines place it beside "another legitimate basis laid down by law"; Cate and Solove argue it fails as a primary mechanism. The pack treats it as one revocable basis.
- Whether anonymised data are out of scope: WP 216 says yes once the claim holds under means reasonably likely, with residual risk; critics of that opinion argue the standard is unattainable and the exit illusory. The pack keeps the exit but dates the claim.
- "Data subject" (Convention 108, the EU tradition), "PII principal" (ISO/IEC 29100), "individual" (NIST, US usage). The pack uses data subject.
- "Controller" as a functional concept (Article 29 WP, EDPB) versus a contractual designation in commercial practice. The pack adopts the functional reading.
- "Secondary use" (ISO 29100:2011) versus "secondary purpose" (ISO 29100:2024) versus "further processing" (WP 203). The pack says compatible further processing and incompatible reuse.

**Important traditions not represented**
Contextual integrity (Nissenbaum) would replace purpose and basis with context-relative informational norms and would judge fable 1 by whether a flow from parking enforcement to police fits the norms of a municipal context, without a specification event. The notice-and-choice sectoral tradition would treat most fables as questions of what the notice said. The risk-based engineering tradition (NIST) would treat the pack's binary "justified or not" as a missing likelihood-and-impact assessment. Property and control theories of privacy (Westin) are absent. The confidentiality tradition of the professions (medical, legal) is touched by fable 6 and not represented on its own terms.

**Deliberate choices made by this pack**
- Purpose is a property of a processing operation, and an operation is the unit at which justification is recorded.
- Possession, technical access and processing authority are three facts, none inferable from another.
- A derivation is an operation with its own purpose and basis; inheritance of basis is refused by default.
- Consent withdrawal takes effect at receipt by the controller and runs forward only.
- An anonymisation claim is dated and relative to a threat model; a later re-identification does not rewrite it.
- The controller is determined by fact and evidence, not by contract.
- Rectification never overwrites; an unaccepted correction produces a dispute annotation that travels with disclosures.
- A purpose can expire, and prudence does not manufacture a replacement.

**Executable interpretations rather than statements made by a source**
- The typed non-answer CANNOT BE STATED for a record's basis, with a named closing condition (fable 10).
- The "reach of an act" as a recorded set of copies and recipients affected (fable 5, fable 9).
- The anonymisation claim as a record with author, date and threat model, and re-identification as a dated event with a method (fable 7).
- The compatibility assessment as a stored finding by a named party at a date, coexisting with a contrary finding by another party (fable 6).
- The rule that a restore from backup is a re-collection requiring re-erasure or justification (fable 5).
- Consent as an interval on the record, with acts placed inside or outside it (fable 3).
- The per-operation determination of controller status, letting one party be processor and controller for different operations on the same data (fable 8).
- The dispute annotation as a stored field that must accompany every subsequent disclosure of the disputed value (fable 9; the HEW report states the requirement, the field is the pack's).
