# GDPR pack, first slice: interpretation notes

Regulation (EU) 2016/679, English original text of OJ L 119, 4.5.2016, read on EUR-Lex (no consolidated version differs from it, per the catalog entry `gdpr-2016-679`); edition string `OJ L 119 2016-05-04`. The provisions were extracted for stage 1 on 2026-09-24 and every sentence the pack rests on was re-read on 2026-09-25, when Articles 2(1), 3(1) and 99 were read for the first time. National law, case law and the two pending Commission proposals were not read.

These notes were written before the data. Each says what the text says, what the pack reads it as, what it exercises of the frozen machinery, and how it was classified. Nothing here is a determination about any organisation.

## Applicability, shared by every expectation

**Text.** Article 2(1): processing of personal data wholly or partly by automated means. Article 3(1): in the context of the activities of an establishment in the Union. Article 4(7): the controller determines purposes and means; 4(8): the processor processes on the controller's behalf. Article 99(2): applies from 25 May 2018.

**Reading.** Conditions: the controller is established in the Union and the processing is in that context (an authority's register shows the establishment; counsel settles the Article 3 question, which case law reads); the processing is of personal data by automated means (the record can show it; in the witness the officer's word claims it until the application is observed); the subject determines the purposes and means (a question of fact, settled by counsel or the data protection officer); for Article 28, the provider processes on the controller's behalf (the contract's data-processing clause demonstrates what the contract says; the settler decides the role). Roles are conditions with settlers, never types.

## Article 28(3)(d), sub-processor authorisation: CLEAN

**Text.** Processing by a processor "shall be governed by a contract or other legal act", which shall stipulate that the processor "(d) respects the conditions referred to in paragraphs 2 and 4 for engaging another processor"; 28(2): no other processor without the controller's prior written authorisation.

**Reading.** Subject: the agreement. Requirement: an alternative, the agreement stipulates it or another legal act binding the processor does. The witness's search over every clause finds no such term and no other act is recorded: CONTRADICTED.

**Exercises.** ALTERNATIVE with one branch contradicted and one unsupported; roles as unsettled conditions.

## Article 28(3)(g), deletion or return: CLEAN

**Text.** "(g) at the choice of the controller, deletes or returns all the personal data to the controller after the end of the provision of services".

**Reading.** As for (d). The exception for storage required by law is not read. One case adds an addendum supporting the term while the search over the contract as signed contradicts it: CONTRADICTED, the machinery weighs nothing away; which artefact governs is the contracts specialist's question and a `Conflict` in the reconnaissance model, not a reading here.

**Exercises.** Conflicting evidence on a leaf.

## Article 28(3)(h), information and audits: CLEAN

**Text.** "(h) makes available to the controller all information necessary to demonstrate compliance with the obligations laid down in this Article and allow for and contribute to audits, including inspections".

**Reading.** Two elements joined, information and audits, inside the contract branch of the alternative. The audit element reads T04, the same canonical fact DORA Article 30(3)(e)(i) reads, without restating it; the information element reads clause 9.

**Exercises.** A nested term; a leaf shared with another pack; applies and demonstrated once counsel and the officer settle the roles and the processing is observed.

**Purpose, not read.** The information is made available "to demonstrate compliance with the obligations laid down in this Article", and the contract is to "allow for and contribute to audits". Both leaves read contract content; whether an audit was performed, what it found, and whether the obligations are met are world propositions no leaf here reads (`tests/packs/boundaries.test.ts`, second scenario, over the DORA reading of the same clause; `packs/README.md`, "What a leaf reads, and what it does not"). The processor condition rests on clause 9 as an extract of the contract (`E-G2031-CL9`, an OBSERVATION): the extract demonstrates what the clause says, and the practice it names is the settler's to settle (Q60).

## Article 30(1), the record of processing activities: CLEAN_WITH_QUALIFICATION

**Text.** Each controller "shall maintain a record of processing activities under its responsibility. That record shall contain all of the following information:" (a) to (g). Article 30(5): the obligation does not apply to an organisation employing fewer than 250 persons unless the processing is likely to result in a risk, is not occasional, or includes special categories or criminal-conviction data.

**Reading.** A record about a population: every processing activity under the controller's responsibility, enumerated by the record itself, capped by the officer's claim that it lists every activity. Each member's requirement: purposes (b), categories of data subjects and data (c), categories of recipients (d), joined. Point (a) is about the record as a whole; (e) to (g) apply where applicable or possible; none is read in this slice. The derogation is UNLESS one proposition with four limbs, settled by the officer.

**Exercises.** A population with a contradicted member; the labelled default on an exception; an exception settled; an exception asserted and unsettled.

**Qualifications.** The derogation's four limbs are one proposition, and a headcount bearing on it would lift the whole claim from one limb; the world bears only a judgement over all four on it, and `tests/packs/limitations.test.ts` shows what a limb's evidence would do. Points (a) and (e) to (g) are not read.

**A finding on the way.** The reconnaissance factory refuses two evidence records of one artefact at one revision. The controller's record cannot therefore be both a document its officer supplied, asserting facts about the processing, and an observation the reviewer made, demonstrating what the record contains. The pack keeps the reviewer's observation and bears it only on propositions about the record's content; the world facts about roles rest on the contract and on the officer's word. Recorded in the checkpoint as a reconnaissance-vocabulary question, beside stage 1's N23.

## Article 33(1), first sentence, breach notification: KNOWN_LIMITATION

**Text.** The controller "shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach" to the supervisory authority, "unless the personal data breach is unlikely to result in a risk to the rights and freedoms of natural persons".

**Reading.** Subject: the occurrence. Conditions: the shared ones; the occurrence was a personal data breach (the officer's classification; settled by the officer); UNLESS unlikely to result in a risk (the officer's judgement; the authority may review). Requirement: the controller notified the authority; the authority's receipt demonstrates it at an instant. Time: WITHIN a window from awareness to the expiry of the 72nd hour, the hour of awareness excluded under Regulation (EEC, Euratom) No 1182/71 Article 3(1), computed outside the machinery by the officer under the named rule `eu-1182-71-art3`.

**Exercises.** An event-started window supplied from outside; a labelled default on the risk exception; a target unknown, a notification within, a notification late.

**Why KNOWN_LIMITATION.** The window's start is the awareness moment, a proposition whose standing is CLAIMED (the incident manager's word) and which the machinery cannot carry into the window: the evaluation rests on the window as supplied and not on the awareness proposition (Q52; previous review 2.17). `tests/packs/limitations.test.ts` shows the awareness proposition absent from what the evaluation rests on. A notification is an act at an instant and is listed as an observation covering one minute, a convention nothing checks.

## Article 33(1), second sentence, reasons for delay: NEW_GAP, not in the pack

**Text.** "Where the notification to the supervisory authority is not made within 72 hours, it shall be accompanied by reasons for the delay."

**Why it cannot be expressed.** The second sentence applies exactly where the first sentence's window was not met: its applicability condition is another evaluation's temporal reading. The frozen surface has conditions that are TARGET propositions and nothing that lets one expectation's applicability read another's reading. The tempting workaround, authoring "notified later than 72 hours" as a canonical fact and bearing the receipt on it, hides the arithmetic and the standing of the awareness moment inside one bearing; `tests/packs/limitations.test.ts` shows it and the checkpoint rejects it. Recorded in the checkpoint with its witness.

## Not read in this slice

Article 5 (the principles, including storage limitation), 6 (lawful basis), 7, 9, 12 to 22 (data subject rights), 24, 26, 28(1), 28(2) as an expectation of its own, 28(3)(a) to (c), (e) and (f), 28(4) and (10), 30(1)(a) and (e) to (g), 30(2) to (4), 32, 33(2) to (5), 34 and 35. The blind stage 1 derivations anchored 52 GDPR provision points; this slice anchors five, chosen to differ in shape from DORA's and from each other.
