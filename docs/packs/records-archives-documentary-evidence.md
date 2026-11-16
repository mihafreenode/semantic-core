# Pack draft: Records, Archives & Documentary Evidence

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: records management and archival science as practised by registry clerks, records managers, archivists and digital preservation officers who must keep documents as evidence of what an organisation did, through migration, copying, redaction and destruction. The pack adopts the archival-diplomatic tradition (Duranti, InterPARES: a record is a document set aside in the course of activity; authenticity is identity plus integrity and is presumed on evidence; the preserver keeps authentic copies, not originals). The records-continuum tradition, the pure records-management (ISO 15489) reading and the legal-evidence reading of "authentication" are recorded in section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A record is a by-product of action, not a description of the world.** A record is a document made or received in the course of a practical activity and set aside for action or reference. What a record proves first is that an activity took place and produced it. Whether its content is accurate is a separate question, answered by other means. A perfectly accurate account written afterwards by a bystander is a document about the act, not a record of it.

2. **Nothing is a record until it is set aside.** The relation between a document and the other documents of the same activity (the archival bond) comes into existence when the document is captured, registered or filed. Before that there is a document, possibly an important one. Two identical documents set aside in two files are two records. The pack knows that continuum theorists dispute the moment of becoming; it takes the diplomatic side and says so.

3. **Authenticity is identity plus integrity. It is presumed, never proven.** A record is authentic when it is what it purports to be (identity: who, when, in what action) and is free from tampering or corruption (integrity). Authenticity says nothing about whether the content is true. It is presumed on the strength of evidence about creation, handling and custody, and the presumption can be rebutted at any time by new evidence.

4. **Reliability is fixed at creation; accuracy is not the archivist's question.** A record is reliable to the degree that it was made by a competent author under controlled procedure with the required form complete. Reliability cannot be improved later. Accuracy (whether the content corresponds to facts) is judged by the domain that uses the record, not by the custodian.

5. **The preserver never holds the original; it holds authentic copies.** In a digital environment every act of access reproduces and every migration transforms. The custodian's duty is not to freeze bits but to document each reproduction and its effects so that the presumption of authenticity survives the copy. A copy can be authentic. An original can be unreliable.

6. **Authentication is an act; authenticity is a quality.** A person with authority declares, at a date, that a copy conforms to what is held or that a record is genuine. The declaration is itself a record with an author and a time, and it is rebuttable. Nobody's declaration turns a forgery into a genuine record, and no genuine record becomes false because nobody has certified it.

7. **Destruction is a recorded act with an author and an authority.** Disposition under a schedule leaves a record of destruction. A record that was lost leaves a gap. A record that was never captured leaves nothing. These three absences are different, and a system that cannot tell them apart has destroyed evidence a second time.

8. **Provenance and original order carry meaning that content does not.** Who made or received a record, and among which other records it lay, are part of what it is. Rearranging files by subject leaves every page intact and destroys evidence of sequence and use. Metadata that fixes context at capture is part of the record; metadata about later management is a record of the custodian's own acts and is retained as such.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **document** | Information affixed to a medium in a stable form so that it can be read again. Exists before and independently of any file. | A record. Every record is a document; most documents are not records. |
| **record** | A document made or received in the course of a practical activity and set aside for action or reference. Has an author, a date, an action and a place among other records. | Information that happens to be stored. "Data in a database" is not a record until something is set aside. |
| **archival bond** | The relation between a record and the other records of the same activity. Arises at setting aside, grows as the activity continues, and is what makes two identical documents two records. | Classification or a folder path. The bond is a property of the record; the folder is one way of expressing it. |
| **capture** | The act by which a document is set aside as a record: registered, filed, declared, with context fixed. Has its own date and its own author. | Creation of the document, saving a file, receipt in a mailbox. |
| **registration** | Capture that assigns a unique identifier in a register, in sequence, at a date. The register is itself a record. | A database primary key generated on insert. |
| **fonds / aggregation** | The whole of the records made or received by one person or body. Records of one provenance are kept apart from records of another. | A topical collection assembled afterwards. |
| **provenance** | The person or body that made or received the records in the course of its activity. | Custodial history (who held them later) and physical origin of a file. |
| **original order** | The sequence and grouping in which the creator kept the records. Evidence of how they were used. | A "sensible" order imposed later. Sorting by subject is an irreversible act. |
| **custodial history** | The succession of persons or bodies that held the records after creation, with dates and the terms of each transfer. | Provenance. A change of custodian does not change provenance. |
| **custody** | Care and control of records, with responsibility for their protection. Physical custody and legal ownership can lie with different parties. | Ownership; access rights; possession of a copy. |
| **chain of custody (legal)** | The documented succession of holders of an item offered as evidence, from acquisition to production before a tribunal. | Archival custodial history. The legal chain is item-level and forensic; the archival one is aggregate and administrative. |
| **trusted custodian** | A body that has demonstrated it has no interest in altering the records and that maintains the controls from which authenticity is presumed. | A repository that is merely secure. Trust is earned by documented procedure, not by encryption. |
| **authenticity** | The quality of a record that is what it purports to be and is free from tampering. Established by assessing identity and integrity. | Reliability, accuracy, or having been authenticated by someone. |
| **identity** | The attributes that distinguish this record from every other: author, addressee, writer, date(s), action, archival bond, identifier. | The identity of the document's content. Same text, different identity is normal. |
| **integrity** | The quality of being whole and unaltered after creation in the respects that matter to the record's purpose. Loss of a colophon may not matter; loss of a signature page does. | Bitwise identity. A bitstream can change while integrity is preserved, and match while integrity is lost (wrong file). |
| **completeness** | Having, at creation, all elements the form of that record requires. | Integrity, which concerns loss after creation. |
| **reliability** | The degree to which a record can stand for the facts it attests, determined by the competence of its author, the control of its procedure and the completeness of its form, all at creation. | Accuracy. A reliable record can be wrong. |
| **accuracy** | Correspondence between the record's content and the facts. Judged by users of the record in their domain. | Anything the custodian certifies. |
| **presumption of authenticity** | The inference, from evidence about creation, handling and custody, that a record is authentic. Rebuttable. | Verification of authenticity, which is an examination undertaken when the presumption is insufficient or challenged. |
| **authentication** | A declaration by a person entrusted with authority, at a date, that a record or copy is authentic or conforms to what is held. A record in its own right. | Authenticity (a quality). User login (a different use of the word). |
| **original** | The first complete and effective instance of a record, capable of producing its consequences. In digital systems, rarely what the preserver holds. | The oldest file, the paper one, or the "master" copy. |
| **draft** | An instance made before the record was complete and effective. May itself be set aside and so become a record of the drafting. | A version of the same record. |
| **copy** | A document produced by reproducing another, distinguished by degree: simple (content only), imitative (content and appearance, distinguishable from original), in the form of original (indistinguishable in form). | The original. A copy never becomes the original by being the only one left. |
| **authentic copy** | A copy declared by an authorised person or system to conform to the record from which it was made, with the reproduction documented. | A certified copy of a forgery, which is an authentic copy of an inauthentic record. |
| **record copy** | The single instance designated by the creator or custodian as the one that counts (authoritative copy). | Convenience copies, which may be destroyed without a disposition act. |
| **rendition** | The same record manifested in a different format or presentation, produced under control, with the transformation documented and the source retained or its retirement recorded. | A new record. A rendition inherits identity; it does not have its own archival bond. |
| **reproduction (event)** | The act of generating a copy or rendition. Has an agent, a date, a method and documented effects. | The copy itself. |
| **migration** | Moving records between systems, media or formats to keep them usable. Almost always changes the bitstream. | Backup, refreshment (same bits, new medium), or preservation as such. |
| **transformation** | A migration that changes the content bits. Reversible if the source can be regenerated exactly; otherwise non-reversible, and then information may be lost even when declared properties are unchanged. | Format conversion "with no loss", a claim that needs evidence. |
| **transformational information property** | A property of the content declared in advance as one that must survive a transformation, and checked afterwards. Necessary, not sufficient, for preserved information. | A checksum of the output. |
| **representation information** | What a reader needs, beyond the bits, to understand a record: format, structure, semantics, units. Part of what is preserved. | Descriptive metadata for finding. |
| **fixity** | Evidence that a bitstream has not changed since a stated moment, typically a checksum recorded at that moment. | Integrity. Fixity is one input to integrity. |
| **appraisal** | The judgement of which records are to be kept, for how long and why, made against business, legal and evidential needs. | Valuation; assessment of accuracy. |
| **disposition** | The authorised fate of a record when its retention ends: destruction or transfer. An act with authority, agent and date. | Deletion. Deleting a file without a disposition act is loss. |
| **destruction record** | The record of a disposition by destruction: what, under which authority, by whom, when, how. Survives the destroyed record. | Absence of the record. |
| **legal hold** | A control, entered by an authorised party, suspending disposition for named records. Exists when entered, not when requested. | A request for a hold. |
| **redaction** | Producing a new copy with parts concealed, for release to a party not entitled to see them. An act with author and authority. The source record is untouched. | Editing the record. |
| **evidential value (appraisal)** | Schellenberg's sense: the value of records as evidence of the creator's organisation and functions. | Evidential weight before a tribunal. |
| **evidential weight** | How much a tribunal is persuaded by a record once admitted. Assessed by the tribunal, never declared by the custodian. Raised by documented controls. | Admissibility (whether it may be considered at all). |
| **gap** | A documented absence: a record expected from the activity and the register that is not held, with what is known about why. | Silence (nothing recorded either way) and disposition (a recorded destruction). |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The letter that arrived twice

**Actors and things:** Dušan Perko, a resident; the municipal office of Vrhnika; Nina Košir and Bojan Lah, registry clerks; the incoming-mail register; register entries 2026-1147 and 2026-1162.

**Story:** On 3 March 2026 Perko's complaint about a blocked drain arrives by post. Košir registers it as 2026-1147, files it under road maintenance and passes it to the works department. On 4 March the same text arrives as a PDF attachment to an email, sent by Perko's daughter "in case the post is slow". Lah, not seeing the paper, registers it as 2026-1162 and passes it to the environment department. Both departments answer, differently. In May Perko writes that he sent one complaint and received two contradictory answers. The head of registry proposes deleting 2026-1162 "since it is a duplicate".

**Semantic question:** How many records are there? Two. The same content was set aside twice, in two files, in two activities, with two identifiers; each has its own archival bond. Is one of them wrong? No. The registration of 2026-1162 was correct given what Lah knew. What is the correction? A cross-reference between the two entries, dated May, with an author, and a note in the register that both remain. Deleting an entry from a register would itself be a falsification of the register.

**Tempting collapse:** *same content → same record*, *duplicate → delete one*. The pack records two records, one linking act, and the inconsistency of the two answers as a fact about the municipality, not about the register.

### 2. The scan and the shredded paper

**Actors and things:** a logistics company's accounts office; Petra Golob, scanning operator; the scanning procedure (quality check, 90-day retention of paper, then destruction); the destruction log of the shredding contractor; Maja Rutar, tax inspector; supplier invoice 7731 with a handwritten margin note.

**Story:** Invoice 7731 is scanned in January 2025, passes the visual quality check, and the paper is shredded in April 2025 with a batch destruction certificate. In September 2026 Rutar questions a discount that the company says was agreed by hand on the invoice margin. The scan shows the margin note cut at the edge: "agreed 8% ... 2025" and an initial. The company says the missing word was "January"; Rutar says it could be "conditional". The paper no longer exists. The company's counsel asks whether the scan "counts as the original".

**Semantic question:** Is the scan a record? Yes, a copy made in the course of business and set aside, an imitative copy of the paper. Is it the original? No, and it never will be. Was the paper's destruction a loss? No, it was a disposition under a documented procedure, with a destruction record. What carries evidential weight now? The scan, the scanning procedure, the quality-check log and the destruction certificate together. How much weight is not for the company to declare.

**Tempting collapse:** *scan accepted by the system → original*, *original destroyed → evidence destroyed*, *procedure followed → content complete*. The pack records the scan as an imitative copy, the destruction as an authorised act, and the margin as a documented incompleteness of the copy whose resolution lies outside the custodian.

### 3. The migration that removed the "less than"

**Actors and things:** a hospital laboratory; a laboratory information system being retired; the vendor's migration team; 240,000 test reports exported to an archival PDF format; Tomaž Hribar, quality manager; a migration report declaring "all files verified".

**Story:** In 2024 the laboratory exports every report to an archival format before the old system is switched off. The migration report lists file counts, checksums of the output and a sample visual check of 200 reports. In 2026 Hribar, reviewing a complaint, notices that a creatinine result shows "0.5" where the clinician's letter from 2019 quotes "<0.5". The export template had no field for the qualifier. A search finds 3,100 reports where a qualifier was present in the source database dump, which the IT department kept "unofficially" on a backup tape.

**Semantic question:** Are the exported reports authentic copies? Their identity is intact: author, patient, date, laboratory, all present. Their integrity is compromised for a definable subset, because a non-reversible transformation lost a property nobody had declared as one that must survive. Do the checksums help? They prove the outputs have not changed since export. They say nothing about the export. What is the correction? Not overwriting 3,100 files. A migration event record amended with the finding, each affected copy annotated as compromised in a named respect, and new renditions produced from the retained dump, themselves documented as reproductions from an uncontrolled source.

**Tempting collapse:** *migrated → preserved*, *checksum matches → content preserved*, *sample verified → population verified*. The pack records identity and integrity separately, the transformation as non-reversible, and the qualifier as a property that should have been declared before, not after.

### 4. The minutes nobody filed

**Actors and things:** the ethics committee of a regional hospital; Dr Irena Vidmar, chair; Samo Kranjc, committee secretary until 2024; a draft minutes file in Kranjc's former mailbox; an email from Vidmar reading "fine, thanks"; a complaint received in 2026.

**Story:** The committee meets in November 2023 and approves a protocol with a condition. Kranjc drafts the minutes, emails them to Vidmar, who replies "fine, thanks". Nobody files the minutes in the committee's records. Kranjc leaves in 2024. In 2026 a complainant asks whether the condition was ever imposed. The mailbox is recovered; the draft and the reply are found. The hospital's lawyer wants the draft "entered as the minutes of November 2023".

**Semantic question:** Were there minutes? There was a draft and an approval of the draft, neither set aside in the committee's records. Can they be captured now? Yes, as records captured in 2026 of documents that existed in 2023, with the capture date and the circumstances of recovery recorded. Does the capture make them the minutes of 2023? No. The record is what was found, when, by whom; the claim that it represents the meeting is a separate assertion the committee may now make and sign. Is the gap in the 2023 records a loss? It is a failure to capture, and it is recorded as such.

**Tempting collapse:** *found later → was a record all along*, *approved by email → minutes exist*, *capture date → meeting date*. The pack records a late capture, a documented gap, and a new committee act if the committee chooses to make one.

### 5. The registry rearranged by subject

**Actors and things:** the correspondence of a defunct textile factory, 1958 to 1971; a regional archive; Franc Zupan, volunteer; the factory's registry book; Dr Lea Šimenc, a historian; a letter from a supplier and a board decision dated the same week.

**Story:** The factory's files arrive at the archive in their original registry order, boxes numbered, with the registry book that assigned each incoming letter a number in sequence. Over a winter Zupan, meaning to help, reorganises the boxes by topic: raw materials, labour, exports. In 2026 Šimenc needs to establish whether the board decided to cancel an order before or after a supplier's warning letter arrived. Both documents are intact. Neither is dated to the day. The registry book survives.

**Semantic question:** What was destroyed? Not a page. The evidence of sequence and grouping that the creator's own filing carried. Is the loss reversible? Partly: the registry book allows reconstruction of the incoming sequence, and the reconstruction is recorded as a reconstruction, not as the original order. What is Zupan's act? An irreversible arrangement event with an agent and a date, recorded as part of the custodial history.

**Tempting collapse:** *all documents present → nothing lost*, *reconstructed order → original order*. The pack records the arrangement act, the surviving register as the evidence of order, and the reconstruction as derived.

### 6. Who may say the copy is true

**Actors and things:** Aleksandra Novak, a property owner; the archive of the municipality of Kamnik; Jure Oblak, archivist; a building permit from 1974; a certified copy issued in 2026; a neighbour's counsel; a district court.

**Story:** Novak needs the 1974 permit in a boundary dispute. Oblak locates the permit in the municipal fonds, produces a copy and certifies that it conforms to the document held in the archive, signing and dating the certification. In court the neighbour's counsel argues that the signature on the 1974 permit is not that of the official named, and produces two other 1974 permits with a different signature. Novak's counsel replies that the archive has "authenticated" the permit.

**Semantic question:** What did Oblak certify? That the copy conforms to what the archive holds. Did he certify that the 1974 permit is genuine? No, and he had no authority to. Is the permit presumed authentic? Yes, from fifty years of custody in the body that created it, and the presumption is now challenged with evidence. Who decides? The court, weighing the custody, the form of the permit, the comparison signatures. What does the archive record? The certification act, and later, whatever the court finds, as a record received.

**Tempting collapse:** *certified copy → authenticated original*, *held by the archive → genuine*, *challenged → forged*. The pack records certification as an act about the copy, authenticity as a rebuttable presumption about the record, and the finding as the court's.

### 7. The redacted release

**Actors and things:** an inspection report on a care home; Mateja Kos, information officer; a freedom-of-information requester; the released copy with names blacked out; a leaked unredacted version; a journalist, Andrej Pavlin.

**Story:** Kos releases the report in 2025 with the names of residents and one staff member redacted, recording the legal basis for each redaction. The requester publishes the released copy. In 2026 Pavlin obtains an unredacted version and writes that the "official version was altered to soften the conclusion", because a redacted sentence, read without the name, appears to exonerate management. The inspectorate is accused of tampering.

**Semantic question:** Was the report altered? No. The report in the inspectorate's records is unchanged. What is the released copy? A new document produced by the release act, a redacted copy, whose author is Kos and whose authority is the access decision. Can a redaction change meaning? Evidently yes, and that is a property of the copy, not a change to the record. What answers the accusation? The redaction record: which passages, on what basis, by whom, when.

**Tempting collapse:** *redacted copy → the record*, *different reading → altered record*. The pack records the report, the release act with its redaction log, and the leaked version as a document of unknown reproduction.

### 8. The hold that was requested but not entered

**Actors and things:** a bank's complaints department; complaint files with a five-year retention; the automated disposition run of 14 June 2026; Vesna Turk, in-house counsel; an email of 12 June requesting a hold on the files of one customer; the records system's hold register; the destruction report.

**Story:** Turk learns of imminent litigation and emails the records manager on 12 June asking that the customer's files be held. The records manager is on leave; the mailbox is not monitored. On 14 June the scheduled disposition destroys 1,800 complaint files whose retention ended, including the customer's, and generates a destruction report citing the schedule. On 20 June the customer's lawyer demands the files. Turk says the destruction was unauthorised. The records manager says it was authorised by the schedule.

**Semantic question:** Was the destruction authorised? Yes, under the disposition authority in force on 14 June. Was there a hold? No. There was a request for a hold, received on 12 June, never entered as a control. Both are records, and they are different records. What is the failure? Not a false destruction record but a process failure between request and control, which is itself now a finding to be recorded. Does the destruction report describe what happened? It must, including the fact that a request was pending.

**Tempting collapse:** *hold requested → hold in force*, *destroyed despite request → unauthorised destruction*, *authorised → nothing went wrong*. The pack records an authorised destruction, a request that did not become a control, and a finding of failure attributed to the process.

### 9. The supervisor's spreadsheet

**Actors and things:** a manufacturing plant's maintenance unit; Rok Bizjak, shift supervisor; a spreadsheet he kept as a lubrication log outside the plant's maintenance system; an accident on 2 April 2026; the plant's records manager; an accident investigator, Katja Rozman; file metadata showing last modification on 3 April.

**Story:** After a bearing failure injures a worker, Rozman asks for lubrication records. The maintenance system has none for the machine; Bizjak produces his spreadsheet, kept for three years on a shared drive, showing lubrication on 28 March. The records manager says it is "not a record, it was never in the system". The file's modification date is the morning after the accident. Bizjak says he entered 1 April's routine round that morning, as he always did after a shift.

**Semantic question:** Is the spreadsheet a record? Yes. It was made in the course of the activity and kept for reference; the plant's records system is one place records live, not the definition of one. Is it reliable? Weakly: one author, no procedure, no fixed form. Is it authentic? Its identity is clear; its integrity for entries before 3 April cannot be determined from the file alone, since cells were overwritten without history. What does the investigator record? A record of low reliability with integrity undetermined, and what would settle it (shared-drive snapshots, witness accounts of the round).

**Tempting collapse:** *not in the records system → not a record*, *modified after the event → fabricated*, *record exists → lubrication happened*. The pack records the spreadsheet as a record, its reliability as low by the controls at creation, and its integrity as undetermined.

### 10. Two authentic copies that disagree

**Actors and things:** a national archive; a fonds of digitally signed procurement contracts created in 2009; a migration of 2019 to format X with a signed migration report; a second migration of 2024 from the 2009 files to format Y, also documented; the disposal of the 2009 source files in 2025 under an approved decision; contract 2009/0412; annex numbering "3a" in one copy and "3b" in the other.

**Story:** In 2026 an auditor compares the two preserved renditions of contract 2009/0412 and finds the annex referenced as "3a" in the 2019 rendition and "3b" in the 2024 rendition. Both migration reports declare fixity verified and visual checks passed. The 2009 source was destroyed in 2025 because two documented renditions existed. No third rendition is known. Both copies were authenticated by the archive at the time of migration. The auditor asks which is the authoritative record.

**Semantic question:** Are both authentic copies? Each was produced and declared under documented control; each is presumed authentic. Can both be right? Not about the annex number. Does either report show which transformation altered the numbering? No, because neither declared annex references as a property to be checked. Can the discipline pick one? Not from what is held. A preference for the earlier rendition is a rule the archive would have to adopt, not a finding. A designation by the archive would be an authentication act, dated 2026, and would not discover the truth.

**Tempting collapse:** *older rendition → closer to the original*, *both verified → both correct*, *custodian designates → question answered*. The pack records UNDETERMINED for the authoritative content of the annex reference, with two presumptions in conflict, and names what would close it: a recovered 2009 rendition or backup, an independent 2009 document citing the annex (the counterparty's copy), or an explicit rule of precedence adopted by the archive and recorded as such. This is the pack's deliberately ambiguous fable.

## D. Three hero fables

- **2. The scan and the shredded paper** carries the copy/original distinction, authorised destruction as a recorded act, and evidential weight as something a tribunal assigns and a custodian can only support. It is the everyday case that every organisation with a scanner is living.
- **3. The migration that removed the "less than"** carries identity against integrity, fixity against integrity, non-reversible transformation, and correction that annotates and re-derives instead of overwriting. It is the case where a technically successful process silently damaged evidence.
- **10. Two authentic copies that disagree** is the ambiguous hero. It carries the limit of the presumption of authenticity: two well-documented copies, a destroyed source, and a discipline that can name the closing evidence but cannot manufacture it.

Together they cover three different parts of the pack: the moment of reproduction and destruction (fable 2), the moment of transformation (fable 3), and the moment when documentation is complete and still insufficient (fable 10). None repeats the others' distinction: fable 2 is about degree of copy and the locus of weight, fable 3 about which quality of the record failed, fable 10 about what a custodian's declaration can and cannot do. The fourth to add would be **4. The minutes nobody filed**, because it is the only fable in which the record was never captured, and the distinction between late capture, gap and loss is one the other three take for granted.

## E. Mutation ideas

Conceptual only; none is implemented.

**2. The scan and the shredded paper**
- `imitative copy → original`
- `destruction under schedule → loss`
- `quality check passed → copy complete`
- `custodian's statement of controls → evidential weight`
- `paper gone → no evidence of the margin note`
- `scan is a record → scan is the record it copies`

**3. The migration that removed the "less than"**
- `output checksum verified → integrity preserved`
- `identity intact → authentic copy without qualification`
- `sample of 200 checked → 240,000 verified`
- `correction → overwrite the 3,100 files`
- `transformation declared lossless → reversible`
- `unofficial backup dump → authoritative source`

**10. Two authentic copies that disagree**
- `earlier rendition → closer to the original`
- `two authentications → two truths, pick one`
- `custodian's designation in 2026 → discovery of the 2009 content`
- `UNDETERMINED → the last authenticated copy wins`
- `both fixity checks passed → no transformation error`
- `source destroyed under approved decision → source never mattered`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of records management or archival science.

- How long any class of record should be retained, or by what criteria appraisal should decide what to keep. Fables 2 and 8 assume a schedule exists; none derives one.
- What a classification scheme should look like, or whether function-based classification is better than subject-based. Fable 5 witnesses only that rearrangement destroys evidence.
- Who owns records (legal title) as opposed to who has custody. Fable 6 witnesses custody in the creating body; ownership never comes up.
- Whether a digital signature remains valid after the certificate expires, or how long-term signature validation works. Fable 10 mentions signed contracts and says nothing about the signatures.
- Whether emulation is preferable to migration, or which archival file formats are acceptable. Fable 3 witnesses one bad export, not a preservation strategy.
- What a trustworthy digital repository must do to be certified as one. The pack uses "trusted custodian" as a status earned by documented control and does not say what the audit contains.
- The boundary between an individual's personal papers and an organisation's records. Fable 9 concerns an employee's file kept for work; private papers never appear.
- Which emails, messages or chat threads should be captured as records. Fables 1 and 4 witness single emails after the fact.
- Access rights, privacy law and the criteria for redaction. Fable 7 witnesses that redaction produces a new copy, not when redaction is justified.
- Whether a system, an algorithm or an automated process can be the author of a record. Every author in the fables is a person or a body of persons.
- How to describe records for finding (finding aids, descriptive standards). Description appears only as an input to the presumption of authenticity.
- Informational value, i.e. the value of records for research unrelated to the creator. Fable 5 has a historian and still witnesses only evidential order.
- What courts in any jurisdiction actually require for admissibility of electronic records. Fables 2 and 6 witness that weight is the tribunal's; the rules of any tribunal are outside.
- Whether the same facts recorded by two independent bodies corroborate each other. Fable 10 names a counterparty's copy as closing evidence and does not say how two records combine.
- Versioning of a record that is legitimately revised (a policy, a plan). Every revision in the fables is either a draft before completion or a copy after it.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `provenance-source-and-method`: the pack's reproduction event (agent, date, method, documented effects) and custodial history are the same split of who from how. But the core says "provenance is one hop"; fable 10 needs 2009 source, 2019 rendition, 2024 rendition and a 2025 destruction as a chain, and fable 4 needs draft, approval email, mailbox recovery, 2026 capture. The pack's methods (scan, certify, redact, migrate) have no cell in the closed vocabulary (Q19). | supports the split; pressures the one-hop shape and the closed method vocabulary |
| `record-time-vs-occurrence-time`: fable 4 (documents of 2023 captured in 2026, capture date never backdated) and fable 8 (a hold requested on 12 June is judged against controls in force on 14 June) are the knowledge reading exactly. The pack adds a time the core does not have: the date a record bears, an intrinsic element asserted by its author (the 1974 permit, the "28 March" cell), which is neither an observed occurrence nor our record time. | appears to support; the author-asserted date is superficially similar to `occurredAt` but semantically different |
| Q17 (time beyond instants): the fables run on civil dates (1974, 1958 to 1971, "the same week"), retention periods in days and years, and a document date that may be false. None is an instant with a clock. | appears to support the question; the pack cannot be said with `Instant` alone |
| `authority-bounded-by-source-domain`: fable 6 is the rule in one sentence: Oblak has standing over what his archive holds (the copy conforms) and none over the genuineness of a 1974 signature. Fable 9's records manager claims standing over what counts as a record and has none. | appears to support the contextuality and symmetry |
| Q16 and the negative-space row on conferred standing: every authentication, certification and tribunal finding in the pack (fables 2, 6, 10) is standing conferred by law or office, not owning or observing. The pack's main road is the core's unwitnessed third source. | appears to pressure; supports the question as stated |
| `authority-class-and-strength-order`: the word "authority" in the pack is a disposition authority (a mandate to destroy) or a person's conferred power to certify; in the core it is an epistemic licence on a value. The pack's nearest analogue to the core's axis is the triple reliability, authenticity, accuracy, which is not an order at all. | superficially similar but semantically different |
| R1 ("a derivation is never stronger than its weakest input"): fable 3's renditions rebuilt from an unofficial backup dump inherit the dump's uncontrolled status; the pack documents them as reproductions from an uncontrolled source. | appears to support |
| Q9 ("should a third party's report about its own state always rank with an established fact"): fable 9's spreadsheet is the author's own report of his own acts, and the pack rates its reliability low because of the controls at creation, not because of who spoke. | appears to pressure the flat established tier |
| `subject-reference`: fable 1 is "label is not identity" and more: same content, two identities, because identity is the archival bond. Fable 3 keeps the record's identity when the laboratory system is retired, which supports "system is a role". But a record's identity (author, date, action, bond) has no owning system and no fixed `type`; a draft becomes a record (fable 4) and a copy becomes the record copy (fable 2), which is Q13's reclassification. | supports the rules; pressures the triple (owning system, `type` inside identity) |
| `identity-across-vendor-migration`: a binding "refers and never copies state"; a rendition (fable 3, fable 10) is a new manifestation whose bits differ and whose transformation must be documented. The validity-window shape fits the record; the binding concept does not describe migration in the pack's sense. | superficially similar but semantically different |
| `corrections-never-overwrite`, the supersede half: register entries are never deleted (fable 1), 3,100 files are annotated rather than replaced (fable 3), a redacted copy is a new document (fable 7). | appears to support |
| `corrections-never-overwrite`, the "only the author corrects" half: in fable 3 the custodian, not the author, annotates the compromised copies; in fable 6 a court may find the record forged; in fable 5 the archive records a reconstruction. None is a claim and none is by the author. Authentication (fable 6) is a third shape: neither correction nor claim, a dated declaration with scope. | supports the relation; contradicts the stance |
| `claim-vs-record-of-assertion`: standpoint 1 is this precedent: the record proves that the activity produced it, not that its content is true. Fable 9 separates "Bizjak recorded lubrication on 28 March" from "lubrication happened"; fable 6 separates the certification record from the proposition it certifies. | appears to support |
| `evidence-is-a-relation`, the relation half: the scan, the procedure log and the destruction certificate together bear on one proposition in fable 2, and the same artefact (the registry book) bears on sequence in fable 5. The stance half ("one contradiction makes DISPUTED"): the pack says a tribunal weighs (fables 2, 6) and refuses to let the custodian declare weight. Schellenberg's "evidential value" (section B) is a third meaning of "evidence" unrelated to either. | supports the relation; contradicts the stance; "evidential value" is superficially similar but semantically different |
| `kinds-of-absence`: PURGED "under a named policy" is the pack's destruction record; MISSING is close to the pack's gap. The pack's third absence, never captured (fable 4), and its fourth, destroyed while a request was pending (fable 8), have no kind, and the pack insists the destruction record is a record in its own right rather than a kind carried on a value. | supports the distinction; pressures the vocabulary |
| `decision-judged-at-the-time`: fable 8's disposition run is decision (the schedule), validity (authorised on 14 June), effect (files gone) and a fourth sentence the core does not have, a finding of process failure between request and control. | appears to support; the finding is an addition |
| `event-origin-taxonomy`: the vendor migration team in fable 3 is a third party that changes our records and reports the change, which the precedent names as an empty cell. Capture, registration, certification and destruction are custodian acts and fit HUMAN_ACTIVITY or SYSTEM_ACTION. | appears to pressure the empty cell; otherwise appears to support |
| `several-facts-not-one-status`: "authentic" is not one status; fable 3 records identity intact and integrity compromised in a named respect, and reliability separately (fable 9). The archive is the system of record for capture, custody and disposition, and its words (registered, held, destroyed) are authoritative acts, which the corrected precedent allows. | appears to support the corrected form; pressures the "not the system of record" assumption |
| `received-assessment-before-produced`: the migration report "all files verified" (fable 3) is a third party's assessment of work on our objects and never establishes integrity; the accredited-laboratory case in its limitations is fable 6's certification, which is neither a report nor an assessment but an act of conferred standing. | supports the ordering; superficially similar but semantically different for certification |
| Q12 (first person): the pack has a first person (the custodian) whose own acts are authoritative and who is a third party to everything the records say. Fables 5, 6 and 10 are written from an archive holding another body's records. Two first persons, creator and preserver, and the rule "our deed is not their receipt" reads differently for each. | appears to pressure |
| `placement-requires-standing`: the registry's cross-reference (fable 1), the committee's choice whether to adopt the found draft as its minutes (fable 4), and the refusal to let a records manager unmake a record by saying it was never in the system (fable 9) are placements by parties with standing over the fonds. | appears to support, from a fourth domain |
| `reference-resolution-and-causation`: fable 5 needs sequence (which came first), never cause. The pack has no causal vocabulary. | no evidence yet |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for the archival-diplomatic tradition as carried by Duranti and InterPARES, with ISO 15489 vocabulary borrowed where it agrees. It silences the records-continuum school (Upward, McKemmish), for which a record is constituted by processes across time and not by a moment of setting aside; postcustodial and postmodern archival theory (Cook, Ketelaar), for which provenance is a matter of function and societal context rather than a creating body; and community and Indigenous custodianship, for which "trusted custodian" is precisely the contested term. Standpoint 2 would be rejected outright by the first and standpoint 8 reread by the second.
- **Designed fables, not evidence.** Every fable was written by an author who already held the distinction it illustrates; ten of them are one author's convictions ten times, not ten observations. Stronger evidence would be naturally occurring cases: a published court judgment turning on a scanned document, a national archive's migration incident report, an information commissioner's decision on a redaction, a registry audit finding duplicate registrations. None was consulted.
- **Jurisdiction.** The fables are set in a civil-law, registry-based administrative culture (incoming-mail registers, municipal archives, certification by the holding office). Common-law systems reach authenticity through witness foundation and rules of evidence, and their notaries certify almost nothing; BS 10008 is a British specification. The pack's "weight is the tribunal's" is generic; how a tribunal reaches it is not.
- **Implicit first person.** The pack narrates from the custodian's chair. The creator of the records, the data subject, the requester and the counterparty appear as sources of pressure, never as the party whose record it is. A pack written from the creator's or the subject's standpoint would treat the custodian's acts as somebody else's claims.
- **Technology assumptions.** Records are discrete files or papers with a bitstream, a checksum and a format. Database rows, message streams, versioned wikis, collaborative documents with no single manifestation and records that exist only as queries over a live system are not represented, and standpoint 5 ("every access reproduces") was formulated for files.
- **Vocabulary that looks universal.** "Record", "copy", "authentic" and "custody" occur in every fable and therefore look load-bearing everywhere. In a laboratory or a court the same words carry different institutional rules; an extractor should not treat the pack's rows as definitions but as the pack's usage.
- **Missing actors.** No individual creator of personal papers, no automated author, no data subject exercising a right, no community with a claim on the records, no auditor certifying a repository, no court as an actor rather than a named destination. Fable 6 ends where the court begins.
- **Quantitative assumptions.** Retention periods (90 days, five years), sample sizes (200 of 240,000) and counts (3,100) were invented for the stories. Nothing in the pack says how big a sample is enough or how long anything should be kept; an extractor should not read numbers from the fables.
- **Hindsight.** Fables 3, 5 and 8 are told after the failure is known. The migration team, the volunteer and the records manager acted reasonably on what they had; the pack's "should have declared the property" (fable 3) is a judgement with hindsight and is recorded as one.
- **Domains not represented.** Scientific and research data, audiovisual and web archives, medical records under clinical rules, financial records under audit law, born-digital art, and any domain where the record is a continuous signal rather than a document.
- **Pack's own formulations.** "A copy never becomes the original by being the only one left", "reliability cannot be improved later", the trio gap, silence and disposition, "a rendition inherits identity and has no archival bond", and the reading of authentication as a dated record with scope are the pack's sharpening of its sources. The sources are more hedged, and a future extractor should not attribute these sentences to ISO or InterPARES.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- ISO 15489-1:2016, Information and documentation, Records management, Part 1: Concepts and principles. Fetched in-session only through secondary summaries (DCC briefing paper; CASRAI guide); a preview PDF was fetched but could not be read here; definitions used from prior familiarity. Influenced: the four characteristics (authenticity, reliability, integrity, usability) in rows authenticity, reliability, integrity; the capture, disposition and destruction-record rows; standpoint 7.
- ISO 23081-1:2017, Metadata for records, Part 1: Principles. Search-result summaries in-session; prior familiarity. Influenced: standpoint 8 (point-of-capture metadata versus accruing process metadata), the registration row.
- InterPARES 1, Authenticity Task Force, "Requirements for Assessing and Maintaining the Authenticity of Electronic Records" (benchmark A.1 to A.8, baseline B.1 to B.3). PDF fetched in-session but not parseable; content from prior familiarity and from the University of London Press chapter below. Influenced: standpoints 3, 5 and 6; rows presumption of authenticity, authentic copy, reproduction event, trusted custodian; fables 3 and 10.
- InterPARES Trust terminology database, entries "record" and "authenticity" (fetched in-session; "original", "authentic copy" and "trusted custodian" returned access errors). Influenced: the record row, the identity and integrity rows, the MacNeil distinction between reliability and authenticity.
- Duranti, L., "Diplomatics: New Uses for an Old Science", Archivaria 28 to 33 (1989 to 1992), Part V on copies. PDF fetched in-session but image-only; content from prior familiarity. Influenced: rows original, draft, copy, authentic copy, completeness; fable 2's degrees of copy.
- Duranti, L., "The Archival Bond", Archives and Museum Informatics 11 (1997); Cencetti's vincolo archivistico. Via search summaries and an encyclopaedia article in-session. Influenced: standpoint 2, the archival bond row, fable 1.
- Society of American Archivists, Dictionary of Archives Terminology (online, fetched in-session): provenance, original order, chain of custody, record, copy, original, authentic copy, imitative copy, record copy, certified copy, draft, evidential value, disposition, migration, diplomatics, authentication, custody, custodial history, capture, reliability, integrity, redaction, records continuum, appraisal. Influenced most rows of section B, the Jenkinson and Schellenberg positions in H and I, fables 5 and 6.
- Mason, S. and Seng, D. (eds), Electronic Evidence and Electronic Signatures, 5th ed., University of London Press, chapter 6 on authenticity (fetched in-session). Influenced: the authentication row ("a declaration at a specific point in time by a juridical person entrusted with the authority"), the evidential weight row, fables 2 and 6.
- ISO 14721:2012 / CCSDS 650.0-M-2, Reference Model for an Open Archival Information System. The CCSDS PDF could not be fetched; search-result summaries in-session confirmed the 2012 definitions; details from prior familiarity. Influenced: rows representation information, transformation, transformational information property, fixity; fables 3 and 10.
- Digital Preservation Coalition, Digital Preservation Handbook glossary (fetched in-session). Influenced: rows migration, fixity, significant properties as background to the transformational-property row.
- The National Archives (UK), "What is digital continuity?" (fetched in-session). Influenced: the usability side of the standpoint, otherwise little.
- BS 10008-1:2020 (formerly BS 10008:2014), Evidential weight and legal admissibility of electronic information. Not fetched; one legal-press article (Pinsent Masons) fetched in-session; standard from prior familiarity. Influenced: the weight versus admissibility distinction in row evidential weight and in fable 2. Recorded as a jurisdiction-flavoured tradition, not as normative.
- Records continuum model (Upward, McKemmish), via the SAA dictionary entry and an encyclopaedia article fetched in-session. Influenced: the explicit disagreement noted in standpoint 2 and section H.
- Civil-law versus common-law notarial authentication, via search summaries in-session. Influenced: section H's jurisdiction warning and the certification row.
- MoReq2010 / ISO 16175 (rendition and component vocabulary). Not fetched; prior familiarity only. Influenced: the rendition row.

**Terminology on which sources disagree**

- "Record": ISO 15489 says information created, received and maintained as evidence and as an asset; diplomatics says a document made or received and set aside; the continuum says record-ness is conferred by recordkeeping processes across time and has no single moment. The pack takes the diplomatic definition.
- "Authenticity": InterPARES says identity plus integrity, presumed on evidence; ISO 15489 says what it purports to be, created by whom and when it claims; OAIS says the degree to which a person or system regards an object as what it purports to be, judged on evidence; evidence law treats it as what a proponent must show and a tribunal weighs.
- "Provenance": archival science means the creating body; OAIS's Provenance Information means the history of custody and processing; computing usage means source and method of a value.
- "Evidence": Schellenberg's evidential value (evidence of the creator's functions), legal evidential weight, and the InterPARES sense of evidence for a presumption are three unrelated meanings.
- "Migration": the SAA dictionary says it almost always changes the bitstream; OAIS distinguishes refreshment and replication (bits unchanged) from repackaging and transformation.
- "Capture": the SAA dictionary's first sense is digitisation; ISO 15489's sense is bringing a document into a records system with metadata. The pack uses the second.
- "Integrity": InterPARES and the SAA dictionary make it relative to purpose (a faded page may keep integrity); preservation practice often uses it as bitwise fixity. The pack keeps them apart.
- "Original": diplomatics says first complete and effective; law admits duplicates as originals in many systems; the SAA dictionary doubts the concept in digital environments.

**Important traditions not represented**

The records continuum and its Australian standards lineage; postcustodial and postmodern archival theory; community archives and Indigenous data sovereignty; the rules of evidence of any particular jurisdiction (federal rules on authentication and self-authenticating documents, civil evidence acts, notarial codes); digital forensics, where chain of custody is item-level and hash-based; research data curation and its principles; audiovisual and web archiving; the German and French registry traditions in their own terms; macro-appraisal and appraisal theory generally; trustworthy digital repository audit (ISO 16363); and long-term validation of electronic signatures.

**Deliberate choices made by this pack**

- A record exists from setting aside, not from creation and not only after a records system accepts it (fable 9 refuses the narrower view, fable 4 the broader).
- Reliability is fixed at creation and cannot be improved by later custody.
- The preserver holds authentic copies, never originals, in digital environments.
- Authentication is an act with author, date and scope; it never settles a disputed truth (fable 10 refuses designation as discovery).
- Destruction is a record; loss is a gap; non-capture is neither.
- A rendition inherits identity; a redacted copy is a new document.
- Evidential weight belongs to the tribunal; the custodian supports it and never declares it.
- Accuracy is outside the custodian's competence.

**Executable interpretations rather than statements made by a source**

- The typed non-answer UNDETERMINED for the authoritative content of fable 10, and "integrity undetermined" for fable 9, each with a named list of what would close it.
- The trio of recorded absences (gap, silence, disposition) and the fourth case, a request received but not entered as a control (fable 8), as distinct recorded shapes.
- The reproduction event as a record with agent, date, method and documented effects, required for every copy or rendition.
- The rule that a transformational information property must be declared before a transformation and checked after, as a precondition for calling the output an authentic copy.
- Annotation of a compromised copy "in a named respect" as the correction shape, instead of replacement.
- Late capture carrying its own capture date and the circumstances of recovery, never the document's date.
- The register cross-reference as a linking act with author and date (fable 1), and certification as a record whose scope is the copy, not the record copied (fable 6).
- The rule that a rendition has no archival bond of its own.
