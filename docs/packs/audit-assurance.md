# Pack draft: Audit & Assurance

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: assurance engagements as practised by an independent external practitioner who examines subject matter information prepared by somebody else against stated criteria and expresses a graded conclusion to third parties, in the lineage of the IAASB International Framework for Assurance Engagements, the ISAs and ISAE 3000 (Revised). The management-system audit tradition (ISO 19011), the internal audit tradition (IIA) and the public-sector tradition (INTOSAI) are recorded in section I and are not what this pack speaks for.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **The practitioner reports on information about a thing, never on the thing.** There is an underlying subject matter (a company's financial position, a process, an emissions inventory), there are criteria (a reporting framework, a contract, a law), and there is subject matter information, which is what results when somebody applies the criteria to the subject matter. The opinion is about the third of these. An auditor who says "the statements present fairly" has said nothing about whether the business is sound.

2. **There are three parties and the practitioner is not one of the responsible ones.** The responsible party prepares and answers for the subject matter information; the intended users rely on it; the practitioner adds a conclusion for the users. Audit does not relieve the responsible party of anything, and it confers no authority over the thing audited. The practitioner can request a correction and can modify the opinion; the practitioner cannot correct the statements.

3. **Evidence is persuasive rather than conclusive, so the conclusion is graded assurance, never truth.** Reasonable assurance is high but not absolute and is expressed positively; limited assurance is lower and is expressed as "nothing has come to our attention". The wording is a claim about the work performed, not a stronger or weaker claim about the world. A reader who converts either into "the statements are correct" has misread the report.

4. **Each procedure licenses a specific kind of conclusion and no other.** Inspecting a share certificate evidences existence, not ownership or value. Observation evidences a process only at the moment observed. Inquiry alone is never sufficient. A written representation from management is evidence, is necessary, and on its own is sufficient for nothing. The pack records the procedure together with what it may support.

5. **Materiality is the practitioner's judgement about what would influence users as a group, not a property of a number.** A misstatement below the planning threshold can be material because of its nature (it turns a loss into a profit, it conceals a covenant breach). "Clearly trivial" is not a synonym for "not material". A threshold is documented so that the judgement can be inspected, not so that the judgement can be replaced by arithmetic.

6. **The report is dated, and the date is a claim about evidence obtained up to it.** After the date the practitioner has no duty to keep looking but has a duty to act on what becomes known. A fact learned later does not make the earlier report wrong as of its date; it makes a new or amended report necessary, and that report points back to the earlier one. Corrections to the statements and corrections to the report are different acts by different parties.

7. **Independence is a state of affairs judged by a reasonable and informed third party, not a self-declaration.** Threats (self-interest, self-review, advocacy, familiarity, intimidation) are identified, evaluated and addressed. Independence is distinct from the correctness of the opinion: an opinion that happens to be right, issued by a practitioner who was not independent, is defective as assurance.

8. **The practitioner can be wrong while the statements are right, and right while the statements are wrong.** Audit risk is the risk of an inappropriate opinion when the statements are materially misstated. Whether the statements were misstated and whether the opinion was appropriate given the evidence reasonably obtainable at the report date are two propositions, established by different people with different evidence, and the pack never lets one stand in for the other.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **underlying subject matter** | the phenomenon that is measured or evaluated (financial position, a control process, a covenant ratio) | the report about it; the entity as a whole |
| **subject matter information** | the outcome of applying criteria to the subject matter: the statements, the assertion, the compliance report | the subject matter itself; the practitioner's report |
| **criteria** | the benchmarks used to measure or evaluate; suitable when relevant, complete, reliable, neutral, understandable, and available to users | the practitioner's own expectations; a checklist invented during the engagement |
| **responsible party** | the party responsible for the subject matter information and usually the subject matter | the engaging party; the practitioner; the party who happens to be answering questions |
| **engaging party** | whoever contracts the practitioner; may differ from the responsible party | the responsible party; the addressee of the report |
| **intended users** | the persons or class for whom the report is prepared; the responsible party may be one but never the only one | the general public by default; whoever later reads the report |
| **practitioner** | the individual or firm who obtains evidence and expresses the conclusion; "auditor" when the subject matter is historical financial information | management's expert; an internal audit function; a consultant |
| **assertion** | a claim embedded in the subject matter information (existence, completeness, rights, valuation, cut-off, presentation) | a written representation; the practitioner's conclusion |
| **evidence** | information used by the practitioner in arriving at the conclusion; records, statements of fact, confirmations, observations | proof; the accounting record by itself; a document merely present in the file |
| **sufficiency** | the quantity of evidence needed, driven by assessed risk and by the quality of what is obtained | volume of paper; number of items sampled irrespective of quality |
| **appropriateness** | the quality of evidence: its relevance to the assertion and its reliability given source and nature | the persuasiveness the practitioner feels; the seniority of the person who supplied it |
| **procedure** | a named act (inspection, observation, inquiry, external confirmation, recalculation, reperformance, analytical procedure) each of which supports specific assertions and not others | a checklist step; "we looked at it" |
| **external confirmation** | a written response received by the practitioner directly from a third party | a reply routed through the entity; an internal statement of account |
| **inquiry** | seeking information from knowledgeable persons; used throughout, corroborated always | evidence in itself; a written representation |
| **written representation** | a written statement by management to the practitioner confirming matters or supporting other evidence; necessary and never sufficient on its own | a substitute for evidence that could reasonably be expected to exist; a certificate of truth |
| **misstatement** | a difference between what is reported and what the criteria require; factual (no doubt), judgemental (management's judgement the auditor considers unreasonable), or projected (best estimate from a sample) | an error the entity admits; a control deficiency; a nonconformity |
| **uncorrected misstatement** | a misstatement accumulated by the auditor that management has not corrected, with management's reason recorded | a misstatement forgotten; a misstatement deemed immaterial and therefore deleted |
| **clearly trivial** | of a wholly different, smaller order than material, not accumulated; if in doubt, not clearly trivial | "not material"; below performance materiality |
| **materiality** | the auditor's judgement of what could reasonably influence users' decisions as a group, by size or nature or both; revised as the audit progresses | a fixed percentage; a threshold the entity may negotiate |
| **performance materiality** | an amount set below materiality so that the aggregate of uncorrected and undetected misstatements is unlikely to exceed materiality | the amount below which nothing matters |
| **pervasive** | effects not confined to specific elements, or if confined a substantial proportion, or fundamental to users' understanding | large; numerous; embarrassing |
| **finding** | the auditor's recorded result of evaluating evidence against criteria for one matter, before its effect on the opinion is determined | the opinion; a misstatement (a finding may be a deficiency, a misstatement or neither) |
| **deficiency in internal control** | a control that cannot prevent or detect and correct misstatements in time, or a necessary control that is missing; significant when it merits the attention of those charged with governance | a misstatement; grounds for modifying the opinion |
| **nonconformity** | (recorded from the management-system tradition, not adopted) non-fulfilment of a requirement, found against audit criteria that are requirements | a misstatement; a deficiency; the pack's own finding |
| **scope limitation** | an inability to obtain sufficient appropriate evidence, whether imposed by management or arising from circumstances; the two have different consequences | evidence of misstatement; a reason to say the item is wrong |
| **reasonable assurance** | high but not absolute; engagement risk reduced to an acceptably low level; conclusion in positive form | certainty; a guarantee; a statement that the entity is sound |
| **limited assurance** | engagement risk reduced to a level acceptable but higher than reasonable; conclusion in negative form; meaningful to users | a weaker positive opinion; "probably fine" |
| **opinion** | the practitioner's conclusion on the subject matter information as a whole, unmodified or modified (qualified, adverse, disclaimer) | a statement about the entity; a list of findings; a verdict on management |
| **qualified opinion** | material but not pervasive misstatement, or material but not pervasive possible effect of missing evidence: "except for" | a partial pass; an opinion on the parts that were fine |
| **adverse opinion** | sufficient evidence obtained; misstatements material and pervasive | a disclaimer; a refusal to opine |
| **disclaimer of opinion** | evidence not obtainable and possible effects material and pervasive; no opinion expressed | an adverse opinion; a report that says nothing |
| **emphasis of matter** | a paragraph drawing attention to a matter properly presented in the statements that is fundamental to users' understanding; not a modification | a qualification in softer words; a warning about the entity |
| **audit risk** | the risk that the auditor expresses an inappropriate opinion when the statements are materially misstated | the risk that the statements are misstated; the risk that the entity fails |
| **independence** | of mind (able to conclude without compromising influence) and in appearance (no facts a reasonable and informed third party would see as compromising) | the practitioner's sincerity; the correctness of the opinion; not being paid by the entity |
| **threat** | a circumstance (self-interest, self-review, advocacy, familiarity, intimidation) that could compromise compliance with fundamental principles; evaluated against the third-party test, then eliminated, safeguarded, or the engagement declined | a breach; a proven bias |
| **date of the auditor's report** | the date on which sufficient appropriate evidence was obtained; not earlier than the date the statements were approved | the date of signature ceremony; the date of issue to third parties |
| **subsequent event** | an event between the date of the statements and the date of the report, or a fact becoming known to the auditor after the date of the report | any later event whatsoever; an error in the earlier report |
| **those charged with governance** | persons with responsibility for overseeing the strategic direction and accountability of the entity, to whom the auditor communicates deficiencies, uncorrected misstatements and limitations | management; the engaging party; the users |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The confirmation that came back through the client

**Actors and things:** Katarina Hribar, audit senior at Pirc in partnerji; Tovarna Vrtnin d.o.o., a horticulture manufacturer under audit; Grünhof Handels GmbH, an Austrian customer owing 412,000 EUR at 31 December; Bojan Sever, credit controller at Tovarna Vrtnin; a confirmation request and a reply.

**Story:** On 22 January Katarina sends a positive confirmation request to Grünhof at the address in the customer master file. On 4 February a signed reply arrives, confirming the balance, attached to an email from Bojan Sever: "Grünhof sent it to me by mistake, forwarding." On 6 February Katarina files it under external confirmations. The engagement manager, Rok Pavlin, asks on 11 February how the reply travelled. Katarina calls Grünhof's accounts payable directly; a Frau Leitner says she does not recall replying and asks for the request again. A second reply arrives from Grünhof on 19 February, directly to the firm, confirming 380,000 EUR; the 32,000 EUR difference is a credit note Grünhof had recorded in December and Tovarna Vrtnin in January.

**Semantic question:** Was the 4 February document an external confirmation? No: the defining property is receipt directly by the practitioner from the third party, and that property failed regardless of its content. Was the balance therefore misstated? Not by that fact alone; the misstatement is established on 19 February by the second reply and the cut-off of the credit note. Does the first reply become worthless? It becomes an internal document whose provenance is now itself a matter to record and to weigh in assessing the reliability of everything else Bojan Sever has supplied.

**Tempting collapse:** *reply received → balance confirmed*; *same signature → same evidence*; *first document wrong → first document deleted*. The pack records the first reply as a document received via the entity, the second as an external confirmation, and the 32,000 EUR as a factual cut-off misstatement communicated to management on 19 February.

### 2. Counted on the thirty-first, burnt in February

**Actors and things:** Maja Lesjak, auditor; Kovinoplastika Ribnica d.d., under audit for the year to 31 December; the Dolenja vas warehouse; a stock count on 31 December observed by Maja; a fire on 17 February; the auditor's report dated 24 March.

**Story:** Maja attends the year-end count, observes the counting teams, performs test counts in both directions and notes the count as well controlled. On 17 February a fire destroys roughly a third of the finished goods in Dolenja vas. On 3 March the finance director, Peter Mavrič, asks whether the inventory figure at 31 December must now be written down. Maja says no: the goods existed on 31 December and the fire is a condition arising after the reporting date; it is disclosed, not adjusted. The audit committee chair, Vesna Kobal, asks the opposite question on 20 March: since Maja saw the goods, can she confirm they still exist? Maja says her observation evidences the count on 31 December and nothing after it; the fire is known from the insurer's report, which she inspected on 18 March.

**Semantic question:** What did observation on 31 December support? Existence and the operation of the count procedure on that day. Does an event after the reporting date change what was true at the reporting date? Not here; it changes what must be disclosed. What evidence supports the fire? Inspection of the insurer's report and inquiry of management, in March, about a February event, for a December balance sheet.

**Tempting collapse:** *observed at count → exists at report date*; *destroyed in February → misstated at December*; *observed process → process operates all year*. The pack records observation as bound to its date, the fire as a non-adjusting subsequent event with a disclosure requirement, and the two pieces of evidence as answering different questions.

### 3. The representation letter and the lease nobody mentioned

**Actors and things:** Andrej Turk, engagement partner; Mestni pekarna Jesenice d.o.o., a bakery chain; Irena Zupanc, managing director, who signs the representation letter; a lease for a distribution depot in Radovljica signed in October; a bank statement line "najemnina RAD" in November and December; the audit file.

**Story:** The representation letter dated 27 March states that all lease agreements have been disclosed to the auditor. On 26 March, one day earlier, a junior had queried two payments labelled "najemnina RAD" and been told by the bookkeeper they were "storage, month to month". On 9 April, after the report was signed but before the statements were issued, the company's lawyer sends the auditor, by mistake, a bundle including a five-year depot lease from October. Andrej confronts the inconsistency: the signed letter said complete; the bank statement said otherwise before the letter was signed; the lease says otherwise now. Irena says she had forgotten the depot; the lawyer says she signed it personally.

**Semantic question:** Was the letter evidence? Yes, and it was never sufficient on its own for completeness of leases. When did the inconsistency exist? From 26 March, when the bank line contradicted the oral explanation; the letter of 27 March did not resolve it, it papered over it. What does the inconsistency now reach? Not only the lease: the reliability of every representation from Irena, and the auditor's assessment of management integrity, must be reconsidered, and the report is not yet issued.

**Tempting collapse:** *signed letter → matter closed*; *management says complete → complete*; *one late lease → one late adjustment*. The pack records the representation as evidence of last resort that was contradicted by earlier evidence, the contradiction as a fact about the file dated 26 March, and the reassessment of reliability as reaching all representations, not one.

### 4. Two million and the bonus line

**Actors and things:** Nika Oblak, engagement partner; Elektro Montaža Celje d.d.; Damjan Pirnat, chief financial officer; an overall materiality of 2.4 million EUR; a projected misstatement of 900,000 EUR from a sample of construction contracts; a factual misstatement of 310,000 EUR in accrued bonuses; the reported result of a 260,000 EUR profit.

**Story:** By 10 March the audit has accumulated a factual overstatement of 310,000 EUR and a projected overstatement of 900,000 EUR from contract revenue. Damjan corrects the 310,000 EUR and refuses the projection: "show me the invoices that are wrong". Nika points out that the corrected statements still show a profit of 260,000 EUR, that the projection would turn it into a loss, and that the management bonus scheme and a bank covenant both hinge on a positive result. Damjan replies that 900,000 EUR is well under 2.4 million EUR. Nika asks for an extended sample; management provides it on 21 March; the projection falls to 640,000 EUR, still enough to turn the result negative. On 28 March Nika communicates the uncorrected misstatement and its effect to the audit committee and asks again for correction.

**Semantic question:** Is a misstatement below overall materiality immaterial? Not when its nature (sign of the result, covenant, bonus) could reasonably influence users. Is a projected misstatement a misstatement? Yes, of a different kind from a factual one: the auditor's best estimate, which extended procedures can narrow but which management cannot dismiss by demanding an invoice. Who decides? The auditor decides materiality and the opinion; management decides whether to correct; those charged with governance are told both.

**Tempting collapse:** *below threshold → immaterial*; *cannot point to invoice → not a misstatement*; *management refuses → auditor's finding withdrawn*. The pack records the threshold, the projected amount and its revision, management's stated reason for refusal, the qualitative factors, and the auditor's separate judgement of materiality dated 28 March.

### 5. Nothing came to our attention

**Actors and things:** Kranjska hranilnica d.d., a lender and the engaging party; Lesna industrija Sava d.o.o., a borrower and the responsible party; a covenant compliance certificate for net debt to EBITDA; Tina Golob, practitioner; a limited assurance report; Miran Hafner, credit officer at the bank.

**Story:** The loan agreement requires an annual limited assurance report on the borrower's covenant certificate, commissioned and paid for by the bank. Tina performs inquiry and analytical procedures, agrees the certificate to the audited statements, and on 30 April issues a conclusion that nothing has come to her attention causing her to believe the certificate is not prepared in accordance with the agreement. On 12 May Miran writes to the borrower's owner: "your auditor confirms the ratio is 2.7". In June the borrower's own auditor restates EBITDA for a lease classification issue; the ratio becomes 3.2, above the covenant of 3.0. Miran asks Tina why she "confirmed" a wrong number. Tina replies that she did not confirm anything, that limited assurance describes procedures that would not be expected to detect a classification error of that kind, and that the report said so.

**Semantic question:** Who was the responsible party and who the engaging party? Different parties, and the borrower's management must still acknowledge responsibility and provide representations, or the engagement cannot be an assurance engagement at all. What did the negative conclusion assert? That the described procedures surfaced nothing; not that the ratio was 2.7. Is Tina's report now wrong? It reported truthfully what procedures found at 30 April; whether the procedures were adequate for limited assurance is a separate question about her work.

**Tempting collapse:** *nothing came to attention → ratio confirmed*; *bank paid → bank is the responsible party*; *later restatement → earlier limited conclusion false*. The pack records the level of assurance as part of the conclusion, the three parties by role, and the June restatement as a fact about the statements, not a fact about the April report.

### 6. The subsidiary behind the sealed door

**Actors and things:** Gorazd Fister, group engagement partner; Adria Pumps Group d.d.; its Serbian subsidiary Pumpe Niš d.o.o., 18 percent of group assets and 31 percent of group revenue; a market-regulator seizure of the subsidiary's servers and ledgers on 9 January; the group finance director, Alenka Praprotnik; a decision due by 15 April.

**Story:** After the seizure the subsidiary's records are unavailable to anyone, management included, until at least June. Alenka proposes consolidating the subsidiary from management accounts prepared in December. Gorazd attempts alternative procedures: bank confirmations directly from the subsidiary's banks succeed; customer confirmations partly succeed; inventory and payables cannot be evidenced. On 2 April the group audit committee asks whether the opinion will be qualified or disclaimed, and whether the auditor is "accusing" the subsidiary of anything. Gorazd says he has no evidence of misstatement, that the question is the possible effect of what he cannot see, and that the answer turns on whether that possible effect is pervasive to the group statements. He also notes that if management, rather than the regulator, had withheld the records, he would be required to consider withdrawing.

**Semantic question:** Is missing evidence a misstatement? No; it is an inability to conclude, and the modification is about possible effects, not actual ones. What distinguishes qualified from disclaimer here? The auditor's judgement of pervasiveness: whether the unseen portion could affect a substantial proportion of the statements. Does the source of the limitation matter? Yes: management-imposed limitations carry an additional path (request removal, communicate to governance, consider withdrawal) that a circumstantial limitation does not.

**Tempting collapse:** *no evidence → misstated*; *31 percent of revenue → pervasive by arithmetic*; *regulator seizure → management-imposed limitation*. The pack records the limitation with its origin, the alternative procedures with what each did and did not evidence, and the pervasiveness judgement as the auditor's, dated and reasoned.

### 7. One weakness, three vocabularies

**Actors and things:** Livarna Štore d.o.o., a foundry; Saša Krajnc, financial auditor; Helmut Brandner, third-party certification auditor for a quality management system; Jure Potočnik, head of internal audit; the supplier master file, which one purchasing clerk can both create and approve; the year under audit, in which no fictitious supplier was found.

**Story:** In February Saša identifies that supplier master data changes are made and approved by the same clerk. She tests payments to all suppliers created in the year and finds every one genuine. In March Helmut, auditing against the quality standard for recertification, records the same fact as a major nonconformity against the requirement for controlled documented information, giving the foundry ninety days to close it. In April Jure's internal audit report calls it a high-rated finding with a root cause (a vacancy since 2024) and an agreed action plan owned by the purchasing director. Saša's report to the audit committee lists it as a significant deficiency in internal control; her opinion on the statements is unmodified. The managing director, Bogdan Rus, asks why three auditors reached "three different verdicts" on one fact.

**Semantic question:** Did the deficiency cause a misstatement? No misstatement was found, and the opinion is on the statements, not on the controls. Are the three results contradictory? No: each is an evaluation against different criteria for a different user, and the same condition legitimately yields a deficiency, a nonconformity and an internal finding with an action plan. Does the unmodified opinion say the controls are adequate? It says nothing about controls at all.

**Tempting collapse:** *deficiency → misstatement*; *nonconformity → misstatement*; *unmodified opinion → controls acceptable*; *three findings → one truth with two errors*. The pack records one condition, three criteria, three findings each typed by its tradition, and the financial-statement opinion as unaffected.

### 8. Dated the fourteenth, learned on the twentieth

**Actors and things:** Barbara Zajc, engagement partner; Termoplast Krško d.o.o.; its largest customer, Fluvia Tubi S.p.A., owing 1.9 million EUR at 31 December; the auditor's report dated 14 April; the annual general meeting scheduled for 28 April; an insolvency filing by Fluvia Tubi on 18 April, learned by Barbara on 20 April from a newspaper; Klemen Vidmar, managing director.

**Story:** Barbara obtained sufficient evidence by 14 April and dated her report that day; the receivable was assessed as recoverable on the basis of post-year-end cash receipts through March and a clean payment history. On 20 April she reads that Fluvia Tubi filed for insolvency on 18 April. She has no obligation to have looked, but now that she knows, she must act: she asks Klemen whether Fluvia's difficulties existed at 31 December (an adjusting condition) or arose after (a disclosure matter). Klemen produces correspondence from November about "temporary" payment delays that he had not shown her. On 24 April management amends the statements to impair the receivable and adds a note. Barbara extends her subsequent-events procedures to the new date and issues a new report dated 25 April, referring to the note and to the earlier report.

**Semantic question:** Was the report of 14 April wrong? As of 14 April it rested on the evidence obtained by that date; the November correspondence, had it been obtained, might have changed it, and that is a question about completeness of information provided, not about the date. What is the 25 April document? A new report on amended statements that points back, not an edit of the earlier one. Who changed the statements? Management; the auditor changed only her report.

**Tempting collapse:** *new fact → old report retroactively false*; *auditor must keep monitoring after signing*; *amended report → same report with a new date*. The pack records two reports with two dates, the fact and the date it became known to the auditor, management's amendment as a separate act, and the withheld November correspondence as a matter for the representation letter and the integrity assessment.

### 9. Nine years and a sister-in-law

**Actors and things:** Tomaž Kralj, engagement partner for the ninth consecutive year on Mlekarna Bohinj d.d.; his sister-in-law Špela Kralj, appointed financial controller of the company on 1 February; the firm's ethics partner, Nadia Ferreira; the audit committee; an opinion issued 30 March that, so far as anybody later established, was correct.

**Story:** Tomaž tells Nadia on 5 February that he sees no problem: he barely speaks to Špela, he has always been tough on the client, and the audit is nearly done. Nadia applies the test the other way round: would a reasonable and informed third party, knowing nine years of association and a close family member now preparing the numbers, conclude that objectivity might be compromised? She concludes yes for the familiarity threat and yes for the self-interest threat, that no safeguard short of replacing the partner reduces them to an acceptable level, and that a review by a second partner is not enough because Špela's work now sits inside the subject matter information. Tomaž is replaced on 12 February by Lucija Bregar, who issues the report on 30 March. A year later a regulatory inspection finds no fault with the opinion. Tomaž says this proves he was independent.

**Semantic question:** What is independence a property of? Facts and circumstances as seen by a third party, not of the partner's self-assessment. Does the later correctness of the opinion establish independence? No; independence in appearance is about circumstances at the time, and a correct opinion from a compromised practitioner is still not assurance. Who evaluates? The firm, applying the conceptual framework, with a documented conclusion.

**Tempting collapse:** *partner feels objective → independent*; *opinion turned out right → threat was acceptable*; *second-partner review → any threat safeguarded*. The pack records the threats by type, the third-party evaluation and its date, the safeguard chosen (replacement), and the later inspection result as evidence about the opinion, not about independence.

### 10. The unmodified opinion and the restated year

**Actors and things:** Revizijska hiša Kos in Vrhovnik; Plastform Sežana d.d.; Igor Sušnik, its sales director; Dorotea Mancini of a customer in Trieste; forged frame contracts and matching customer confirmations covering 4.1 million EUR of revenue in year one; an unmodified opinion dated 11 April of year two; a restatement in year four after a whistleblower letter; the audit oversight authority; the audit committee chair, Franc Jakopič.

**Story:** In year one Igor Sušnik and Dorotea Mancini fabricate contracts and return confirmations from a genuine customer address that Dorotea controls. The auditors confirm the balances directly, inspect the contracts, and see cash received in January of year two (round-tripped through a related party nobody had identified). The opinion is unmodified. In year four the fraud surfaces; the statements for years one to three are restated. Franc asks the firm a single question: was your opinion wrong? The firm answers that the statements were misstated, that the audit was planned to obtain reasonable, not absolute, assurance, that auditors are not expected to authenticate documents, and that collusion with a third party is a recognised inherent limitation. Franc replies that a related-party cash flow of that size in January should have been visible. The oversight authority opens an inspection of the year-one file. Its conclusion is not available.

**Semantic question:** Were the statements misstated? Yes, established by the restatement in year four. Was the opinion inappropriate? That depends on whether the evidence reasonably obtainable at 11 April of year two, evaluated with the skepticism the standards require, should have led to a different opinion, and the discipline assigns that judgement to an inspection or a court applying the standard of a reasonable auditor at the time, on the file as it stood. Neither the restatement nor the firm's own account can settle it. The pack records the misstatement as ESTABLISHED, the appropriateness of the opinion as UNDETERMINED, and the relation between them as OPEN, to be closed only by a finding of the oversight authority or a court on the year-one file, and it refuses to derive the second from the first. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *statements restated → opinion was wrong*; *procedures documented → opinion was right*; *fraud by collusion → auditor blameless by definition*. The pack records two propositions with two separate evidence chains and one typed non-answer between them.

## D. Three hero fables

- **4. Two million and the bonus line** carries materiality as the auditor's judgement rather than a threshold, the three kinds of misstatement (factual, judgemental, projected), management's power to refuse and the auditor's power to evaluate, and the audit committee as the third addressee. It is the fable in which authority over the statements and authority over the opinion are most visibly held by different people.
- **8. Dated the fourteenth, learned on the twentieth** carries the time model: the date of the statements, the date of the report, the date of issue, the date a fact became known, and the difference between amending statements (management's act) and issuing a new report that points back (the auditor's act). It also carries the "no duty to look, duty to act" asymmetry.
- **10. The unmodified opinion and the restated year** is the ambiguous hero. It carries the separation between "the statements were misstated" and "the opinion was inappropriate", and it forces the pack to hold a typed non-answer that only an outside adjudicator can close.

Together they cover three different parts of the pack: judgement about the subject matter information (4), the temporal structure of the practitioner's own artefact (8), and the evaluation of the practitioner rather than of the statements (10). None of them repeats the central distinction of another. The fourth to add would be **7. One weakness, three vocabularies**, because it is the only fable that puts the adopted lineage side by side with the two traditions the pack records but does not speak for, and it would be the natural place to test whether a finding can carry its tradition as a type.

## E. Mutation ideas

Conceptual only; none is implemented.

**4. Two million and the bonus line**
- `below overall materiality → immaterial`
- `projected misstatement → not a misstatement until an invoice is found`
- `management refuses correction → auditor's misstatement withdrawn`
- `materiality threshold → property of the entity negotiable with the CFO`
- `communicated to the audit committee → corrected`
- `revised projection (640k) → original projection (900k) overwritten without trace`

**8. Dated the fourteenth, learned on the twentieth**
- `date of report → date of signature ceremony`
- `fact learned after the report date → earlier report retroactively false`
- `no obligation to perform procedures after the date → no obligation to act on facts learned`
- `new report on amended statements → same report re-dated`
- `management amends statements → auditor amended statements`
- `adjusting event → any event after year end that changes a number`

**10. The unmodified opinion and the restated year**
- `statements restated → opinion inappropriate`
- `procedures documented → opinion appropriate`
- `collusion with third party → auditor blameless`
- `UNDETERMINED → pending, to be resolved by the firm itself`
- `reasonable assurance → guarantee that material fraud is absent`
- `oversight finding on the auditor → finding on the statements`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of audit and assurance.

- How a sample size or a statistical confidence level is chosen, and what "projected misstatement" means numerically; fable 4 uses a projection without deriving it.
- How group auditors and component auditors divide responsibility; fable 6 has a subsidiary but only one auditor's judgement.
- What the auditor must do when fraud is suspected, beyond noting that the auditor does not make legal determinations; fable 10 is about the opinion, not about a fraud response.
- Going concern: what evidence supports the assumption and how a material uncertainty is reported.
- Key audit matters and the content of an extended auditor's report; the fables stop at the opinion and its modifications.
- Engagement quality review, audit documentation retention, and the assembly of the final file.
- How suitable criteria come into existence, who sets them, and what happens when two suitable frameworks conflict; fable 7 shows three criteria in use but not their origin.
- Using the work of internal audit or of a management's expert as evidence; fable 7 has an internal audit function beside, not inside, the external audit.
- Agreed-upon procedures, compilation and consulting: the non-assurance engagements the Framework excludes.
- Legal liability of the practitioner to intended users or to third parties, and what "restricted use" achieves in law.
- Appointment, rotation, fee dependence and non-assurance services to audit clients, beyond the single threat evaluation in fable 9.
- Accounting estimates: how a range of reasonable outcomes is audited and when a point within it becomes a judgemental misstatement.
- The certification decision in the management-system tradition and the corrective-action cycle after a nonconformity.
- What the responsible party must do after receiving a deficiency communication; the pack records the communication and stops.
- Communication with regulators and reporting obligations outside the engagement.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `authority-bounded-by-source-domain`: the core grants authority over what a source owns or observes. The practitioner owns nothing in the subject matter and observes only a count on one day (fable 2), yet the opinion is authoritative for intended users because an engagement, a law and a professional framework confer it (fables 4, 6, 10). The contextuality survives intact: the opinion is authoritative about the statements and says nothing about the entity or its controls (fable 7). | supports the relation (authority is contextual to the proposition); contradicts the two-source enumeration |
| Q16 (conferred standing as a third source): every fable runs on it, and the pack adds a twist the question does not anticipate: conferred standing here is graded (reasonable, limited) and never reaches "true". Fable 5 shows a user converting a conferred, limited conclusion into a fact ("your auditor confirms 2.7"), which is exactly the collapse the source-domain rule exists to refuse. | appears to support the suspicion; appears to pressure any answer of the form "conferred = AUTHORITATIVE_FACT" |
| Q9, second bullet ("should a third party's report about its own state always rank with an established fact?"): the responsible party's written representation about its own statements is necessary and never sufficient on its own (Standpoint 4, fable 3), and inquiry of management is corroborated always. The core's established tier treats a party's report about its own domain as established. | appears to contradict the established tier for self-reports in an examined domain; supports the core's own recorded limitation |
| `authority-class-and-strength-order`, R1 (a derivation is never stronger than its weakest input): sufficiency in this pack is the accumulation of individually persuasive, individually insufficient pieces into a conclusion stronger than any of them (Standpoint 3, fables 1, 3, 4). The precedent's known limitation already says aggregation can beat R1; the pack is a whole discipline built on that exception. The three tiers themselves are untouched. | supports the three-tier distinction; appears to pressure R1 beyond arithmetic over established inputs |
| The word "authority": in the core it is what a value licenses; in the pack it is who may act on what (management corrects, the auditor opines, those charged with governance are told, "those with recognized authority" approve the statements, fables 4 and 8). A reader who maps the pack's authority onto the core's enum will find no cell for any of them. | superficially similar but semantically different |
| Q15 (no class for a claim) and the pack's central output: management's statements are claims by the responsible party; the opinion is neither an AUTHORITATIVE_FACT, a DERIVED_FACT, a FORECAST nor an AI_INTERPRETATION. It is a graded conclusion with a stated level, a date and a scope (fables 5, 6, 10). The six classes cannot name the pack's one product. | appears to pressure |
| `evidence-is-a-relation`: Standpoint 4 is the relation stated as a licence table (inspection supports existence, not ownership; observation supports the moment observed; a representation supports nothing on its own). The stance "one CONTRADICTS makes the standing DISPUTED regardless of supports" is rejected by the pack: an inconsistency triggers further procedures and a reassessment of reliability across all representations (fable 3), and the practitioner weighs sufficiency and appropriateness rather than counting (fable 4). | supports the relation; contradicts the stance |
| `claim-vs-record-of-assertion`: the representation letter of 27 March is the record that Irena asserted completeness; "all leases are disclosed" is the proposition, and the bank line of 26 March bears on the proposition, not on the letter (fable 3). The pack's word "assertion", however, means management's claim embedded in the statements, and the core's word "claim" is what the pack would call an assertion. | appears to support; the words assertion and claim have swapped roles |
| `record-time-vs-occurrence-time`: fable 8 carries five dated moments (statements, report, fact, learning of the fact, new report) and fable 2 carries an event after the reporting date that changes disclosure but not the December figure (the effect reading). The pack adds a moment the core has no name for: the date of the report is a declared cut-off of the knowledge reading, after which the practitioner has no duty to look and a duty to act (Standpoint 6). | appears to support all three readings; adds a declared knowledge cut-off with an asymmetric duty attached |
| Q17 (time beyond instants): every date in this pack is a civil date (31 December, 14 April, "ninety days"), no fable has an instant, and "subsequent event" is an interval bounded by two civil dates. The pack cannot be written in `Instant`. | appears to pressure |
| `corrections-never-overwrite`, both halves: the auditor cannot correct the statements and management cannot amend the report (Standpoint 2, fable 8); the new report of 25 April points back to the report of 14 April rather than replacing it; the restatement in fable 10 is management's act. Q16 predicted conferred authority would break "only the author corrects"; this institutional pack keeps it, because the conferred authority is to opine, not to correct. | appears to support both halves, against the prediction recorded in Q16 |
| `decision-judged-at-the-time`: Standpoint 8 and fable 10 separate "the statements were misstated" from "the opinion was inappropriate", and fable 8 judges the 14 April report on evidence obtained by that date. But the pack's standard is what a reasonable auditor should have obtained, not what this auditor saw: the withheld November correspondence counts against the file although it was never in the snapshot (fables 8, 10). | supports the separation of validity from outcome; appears to pressure the visible-snapshot standard |
| `several-facts-not-one-status`: fable 7 holds one condition, three criteria and three findings without ranking them; fable 10 holds ESTABLISHED, UNDETERMINED and OPEN as three records. The opinion itself (unmodified, qualified, adverse, disclaimer) is a stored status word that is the authoritative act of the lifecycle's owner, which is the half of the precedent the reconciliation restored. | appears to support both halves |
| `kinds-of-absence`: fable 6 has evidence that could not be obtained, typed by origin (regulator seizure versus management refusal) because the two origins carry different obligations, and typed by possible effect (pervasive or not). "Nothing has come to our attention" (fable 5) and a disclaimer (fable 6) are opposite silences, which is `silence-is-the-product` stated in this discipline's words. The pack's kinds are not the library's four. | appears to support the distinction; the kinds differ and carry consequences the library's do not |
| `provenance-source-and-method`: the definition of an external confirmation is a fact about the route of receipt (directly from the third party to the practitioner), and fable 1 turns on a three-hop chain (Grünhof to Bojan Sever to Katarina). The core's provenance is one hop and cannot say "received via the entity". | supports the shape and the version rule; appears to pressure the one-hop limitation |
| `received-assessment-before-produced`, the refusal "an outside judgement establishes no fact about a domain it does not own": the opinion is exactly such a judgement, and the pack agrees it establishes no fact (Standpoint 3, fable 5). The `confidence: { value in 0..1, of }` shape, and Q20, find no counterpart: reasonable and limited assurance are two named levels, not a number, and the discipline refuses to quantify them. | supports the refusal; superficially similar but semantically different on confidence |
| `our-deed-is-not-their-receipt`: a confirmation request sent is not a confirmation received (fable 1); communicating an uncorrected misstatement to the audit committee is not its correction (fable 4, mutation `communicated → corrected`); issuing a report is not the user reading it correctly (fable 5). | appears to support |
| `reference-resolution-and-causation`, "correlation is not causation": a deficiency did not cause a misstatement (fable 7); a restatement does not by itself establish that the opinion was inappropriate (fable 10). The pack adds that the relation between two established facts can itself be recorded as OPEN with a named closer. | appears to support; adds a typed open relation |
| `placement-requires-standing`: management decides whether to correct, the auditor decides materiality and the opinion, and neither may perform the other's act (fable 4); the auditor may not place a correction into the statements (Standpoint 2). The standing behind each act is a role in a three-party structure, not ownership of a subject. | supports the rule; the source of standing is conferred by role |
| Q12 (first person) and the shared assumption "not the system of record": the pack has a first person (the practitioner and the audit file) that is by design a third party to everything it examines, and is the system of record only for its own conclusion and its own evidence. The core's "ours/theirs" is sayable, but "ours" is a file about "theirs". | superficially similar but semantically different; no evidence yet for a first person that owns no primary fact |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for the IAASB tradition (Framework, ISAs, ISAE 3000) as practised under an EU statutory-audit regime. It silences the management-system certification tradition (ISO 19011 with ISO/IEC 17021), internal audit (IIA) and public-sector audit (INTOSAI) by recording them in one fable and a vocabulary row, and it silences the United States tradition (PCAOB and AICPA standards, integrated audits of internal control, "present fairly" litigation) entirely. An extractor who reads "audit" here has read one of at least five audits.
- **Designed fables, not evidence.** Every fable was written by an author who already held the distinction it forces; ten of them are not ten witnesses. Naturally occurring evidence would be stronger: published inspection reports of audit oversight bodies, court judgments on auditor liability, restatement databases matched to the preceding opinion, and the corpus of actually issued modified opinions. None was consulted; the fables are illustrations of what the standards say should happen.
- **Jurisdiction.** The fables assume a company law with an annual general meeting that receives the statements, an audit committee, an oversight authority that inspects files, partner rotation, and IFRS-style adjusting and non-adjusting events. Slovene names do not make the setting Slovene; the setting is generic EU. A US, Japanese or Indian practitioner would recognise the concepts and dispute several consequences (fable 9's rotation logic, fable 10's adjudicator).
- **Implicit first person.** Every fable is told from the practitioner's file. The responsible party's own record of the same events (management's view of fable 4, the borrower's view of fable 5) and the intended user's record (the bank's, the shareholder's) are never the model. A pack written from the audit committee's chair would place authority differently.
- **Hidden technology.** Confirmations are letters and emails; a reply that "came back through the client" (fable 1) presupposes a world in which a document's route is observable and forgeable. Electronic confirmation platforms, direct bank feeds, full-population data analytics and continuous auditing change what "sufficiency" and "sample" mean, and the pack has none of them.
- **Vocabulary that looks universal.** Misstatement, materiality, pervasive, sufficient appropriate evidence, those charged with governance: every fable uses them because every fable is an IAASB fable. They are glossary terms of one standard-setter, not properties of the world. "Criteria" in particular looks like a neutral word and is a defined term with five required characteristics.
- **Missing actors and institutions.** No component auditor, no management's expert, no engagement quality reviewer, no regulator acting during the engagement, no employee, no whistleblower before year four, no small owner-managed entity, no not-for-profit, no sustainability report preparer. Fable 7's internal auditor and certification auditor stand beside the external audit and never inside it.
- **Quantitative assumptions.** Overall materiality of 2.4 million EUR, a projected misstatement of 900,000 EUR falling to 640,000 EUR after an extended sample, 18 and 31 percent of a group: the numbers are chosen to make judgements bite and rest on no sampling theory, no benchmark percentage and no population. An extractor must not read a materiality calculation out of fable 4.
- **Hindsight.** Fables 3, 8 and 10 are written by someone who knows the lease existed, the customer filed for insolvency and the confirmations were forged. The discipline's own device against hindsight (the reasonable auditor on the file as it stood) is stated, not exercised: no fable shows an inspector working forward from the file without the ending.
- **Domains not represented.** Sustainability and greenhouse-gas assurance, service-organisation controls reporting, review engagements on interim statements, agreed-upon procedures, compilation, forensic examination, tax opinions, and audits of very small entities where the practitioner also advises. The pack's third-party, historical-financial-information shape would misfit several of these.
- **The pack's own formulations.** "The practitioner reports on information about a thing, never on the thing" is a compression of the Framework's three elements, not a quotation. "No duty to look, duty to act" is the pack's phrase for ISA 560 paragraph 10. "Each procedure licenses a specific kind of conclusion" turns application material into a rule. "Finding typed by its tradition" and the ESTABLISHED / UNDETERMINED / OPEN triple exist nowhere in the standards. An extractor should treat these as the pack's stance and check each against section I before citing a standard for it.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them. Sections A to F were drafted by an earlier session whose fetch record was lost; the sources below were re-verified for this section. The IAASB and IFAC publication landing pages, the ISO catalogue page and several professional-body mirrors refused automated retrieval in this session; the standard texts were obtained as PDFs from IFAC file storage and from conformed reproductions published by national institutes (Belgian, Malaysian, Spanish) and text-extracted locally. Where the edition obtained is older than the current one, this is stated.

**Sources consulted**

- IAASB, International Framework for Assurance Engagements, amended edition issued with ISAE 3000 (Revised) in December 2013, effective for assurance reports dated on or after 15 December 2015. Fetched in-session (IFAC PDF, text extracted). Influenced Standpoints 1 to 3; vocabulary rows underlying subject matter, subject matter information, criteria, responsible party, engaging party, intended users, practitioner, reasonable and limited assurance; fables 5 and 7.
- IAASB, ISAE 3000 (Revised), Assurance Engagements Other than Audits or Reviews of Historical Financial Information, final pronouncement December 2013. Fetched in-session (same PDF): paragraph 24 preconditions, the representation requirement that the responsible party acknowledge responsibility when it differs from the measurer or evaluator, paragraph A138 (representations cannot replace other evidence), and the form of the limited assurance conclusion. Influenced Standpoint 3 and fable 5.
- IAASB, ISA 200, Overall Objectives of the Independent Auditor, 2012 handbook edition text. Fetched in-session (IFAC PDF): paragraph 13 definitions of audit risk, misstatement, professional skepticism, reasonable assurance; paragraph 5 and A28 to A52 (evidence persuasive rather than conclusive, collusion, the auditor not an expert in authentication of documents). Influenced Standpoints 3 and 8; rows evidence, audit risk, misstatement; fable 10.
- IAASB, ISA 320, Materiality in Planning and Performing an Audit. Fetched in-session (Belgian institute reproduction): paragraphs 2, 4, 6, 9, 12 to 13 and A1 (materiality below which misstatements may still be material). Influenced Standpoint 5, rows materiality and performance materiality, fable 4.
- IAASB, ISA 450, Evaluation of Misstatements Identified during the Audit. Not fetched; prior familiarity. Influenced rows misstatement (factual, judgemental, projected), uncorrected misstatement, clearly trivial; fable 4.
- IAASB, ISA 500, Audit Evidence, 2009 clarified edition text. Fetched in-session (Spanish institute reproduction): paragraph 5 definitions; application material on inspection (existence, not necessarily rights or value), observation (limited to the point in time), inquiry (alone ordinarily not sufficient). Influenced Standpoint 4, rows procedure, inquiry, sufficiency, appropriateness; fables 1 and 2. The current status of a revised ISA 500 could not be confirmed in-session: prior familiarity holds that a revision was approved in 2024 with an effective date for periods beginning on or after 15 December 2026; IAASB project pages retrieved in-session show further audit-evidence projects in exposure (ISA 330, 500 and 520, comments due 15 December 2026; ISA 501 and 505 in exposure-draft development). The pack's procedure list is the older text's.
- IAASB, ISA 505, External Confirmations. Not fetched; prior familiarity (a written response received directly by the auditor from a confirming party; a response received indirectly does not meet the definition). Influenced row external confirmation and fable 1.
- IAASB, ISA 560, Subsequent Events, 2012 handbook edition. Fetched in-session (IFAC PDF): paragraph 5 definitions, paragraph 10 (no obligation to perform procedures after the report date), paragraphs 12 and A-material on a new report or dual dating, paragraphs 14 to 17. Influenced Standpoint 6, rows date of the auditor's report and subsequent event, fables 2 and 8.
- IAASB, ISA 580, Written Representations, conformed edition referencing ISA 705 (Revised). Fetched in-session (Malaysian institute reproduction): paragraph 4 and A-material (necessary evidence, not sufficient on their own), paragraph 14 (dated as near as practicable to but not after the report), paragraphs 17 to 20 (inconsistency, integrity of management, disclaimer). Influenced Standpoint 4, row written representation, fable 3.
- IAASB, ISA 700 (Revised), Forming an Opinion and Reporting on Financial Statements, effective for periods ending on or after 15 December 2016. Fetched in-session (Belgian institute reproduction): paragraph 49 dating requirement including that those with recognized authority have asserted responsibility. Influenced row date of the auditor's report and fable 8.
- IAASB, ISA 705 (Revised), Modifications to the Opinion. Fetched in-session (IFAC PDF): paragraph 5(a) pervasive, paragraphs 7 to 10 on the three modifications, paragraphs 11 to 14 on limitations imposed by management including withdrawal where practicable. Influenced rows pervasive, qualified, adverse, disclaimer, scope limitation; fable 6.
- IAASB, ISA 706, Emphasis of Matter Paragraphs. Fetched in-session only in the 2009 Revised and Redrafted edition (Spanish institute reproduction); the 2016 ISA 706 (Revised) was not retrievable. The definition used in the row emphasis of matter is unchanged in substance between the two, from prior familiarity.
- IAASB, ISA 240, 260, 265, 570, 600 and 230. Not fetched; prior familiarity. Influenced rows deficiency in internal control and those charged with governance, the fraud and group aspects of fables 6 and 10, and several negative-space bullets.
- IESBA, Handbook of the International Code of Ethics for Professional Accountants (including International Independence Standards), 2024 edition, Parts 1 to 3 revisions effective 15 December 2024. Fetched in-session (IFAC PDF, text extracted): R120.5 and 120.5 A9 (reasonable and informed third party test), 120.6 A3 (five threat categories), 400.7 (independence of mind and in appearance), Section 521 (family and personal relationships), Section 540 (long association and rotation). Influenced Standpoint 7, rows independence and threat, fable 9.
- ISO 19011:2018, Guidelines for auditing management systems, third edition. Fetched in-session from an unofficial mirror copy (text extracted): clause 3 definitions including 3.10 audit findings (indicating conformity or nonconformity), 3.21 nonconformity (sourced from ISO 9000:2015), the introduction's statement that third-party certification audit requirements sit in ISO/IEC 17021-1. Influenced the header, row nonconformity and fable 7. Recorded, not adopted.
- The IIA, Global Internal Audit Standards, 2024, effective 9 January 2025. The IIA's own pages were fetched in-session (five domains, fifteen principles, effective date); the standards text was not retrieved; the purpose statement and the finding, root cause and action plan vocabulary come from a secondary search summary and prior familiarity. Influenced fable 7 (the internal audit report). Recorded, not adopted.
- INTOSAI, ISSAI 200, Financial Audit Principles, 2020 reformulation. Fetched in-session (INTOSAI PDF, text extracted): paragraphs 21 to 23 (three parties, the legislature as primary intended user), the statement that ISSAIs 2000 to 2899 are the financial audit standards built on the ISAs. Influenced the header only. Recorded, not adopted.
- IAASB, ISSA 5000 (sustainability assurance); EU Regulation 537/2014 and Directive 2006/43/EC (statutory audit, rotation, oversight). Not fetched; prior familiarity. Influenced the assumed regulatory setting of fables 9 and 10 and section H.

**Terminology on which sources disagree**

- "Finding": ISO 19011 defines it as the result of evaluating evidence against criteria, indicating conformity or nonconformity; the IIA builds findings from condition, criteria, cause and effect; the ISAs have no defined term and speak of misstatements, deficiencies and the opinion. The pack's row finding is its own bridge and is flagged as such.
- "Evidence": ISA 500 says information used by the auditor; ISO 19011 says records, statements of fact or other information relevant to the criteria and verifiable; the IIA asks for sufficient, reliable, relevant and useful information. The three agree on nothing about routing or self-reports.
- "Assurance": graded (reasonable, limited) in the Framework; an internal service to the board in the IIA; absent from ISO 19011, which ends in an audit conclusion.
- "Independence": of mind and in appearance with a third-party test (IESBA); organisational independence of the function plus individual objectivity (IIA); a principle applied "where practicable" for first-party audits (ISO 19011).
- "Nonconformity", "misstatement" and "deficiency" name overlapping conditions against different criteria; fable 7 exists because no source reconciles them. "Major" and "minor" nonconformity are certification-body practice, not ISO 19011.
- "Review": a limited assurance engagement on historical financial information (ISRE 2400), an engagement quality review, or the IIA's supervisory review. The pack avoids the word as a term of art.
- "Observation": a procedure bound to a moment (ISA 500); in ISO and IIA practice often a minor finding or opportunity for improvement.
- "Auditee" (ISO 19011), "responsible party" (Framework), "management" (IIA), "audited entity" (ISSAI) are not synonyms: only the Framework separates the responsible party from the engaging party.

**Important traditions not represented**

Management-system certification (ISO 19011 with ISO/IEC 17021-1), where the third party issues a certificate and the audit cycle continues through corrective action; internal audit (IIA), a first-party function with an advisory mandate and root-cause vocabulary; public-sector audit (INTOSAI), with a legislative mandate, compliance and performance audit alongside financial audit; the United States tradition (PCAOB and AICPA), with integrated audits of internal control and a litigation-shaped concept of the opinion; sustainability and greenhouse-gas assurance (ISSA 5000, ISO 14064-3); service-organisation controls reporting (ISAE 3402); agreed-upon procedures and compilation (ISRS 4400, 4410); forensic examination; and the academic theory of audit evidence and the expectation gap. Statistical sampling theory, which underlies "projected misstatement", is not represented at all.

**Deliberate choices made by this pack**

- To speak for the external practitioner under the IAASB framework and to record the other three traditions without ranking them (fable 7 refuses to call any of the three findings wrong).
- To treat "the statements were misstated" and "the opinion was inappropriate" as two propositions with separate evidence chains and to assign closure of their relation to an outside adjudicator (Standpoint 8, fable 10). ISA 200 says subsequent discovery of a misstatement does not by itself indicate a failure; the pack refuses derivation in both directions, which the standard does not say.
- To make materiality a judgement that no threshold can replace (Standpoint 5). ISA 320 A1 says misstatements below materiality may be material by nature; the pack sharpens this into a standpoint.
- To make the date of the report a claim about evidence obtained up to it with an asymmetric duty after it (Standpoint 6). ISA 700.49 and ISA 560.10 imply this; neither states it as a principle.
- To have the firm's ethics partner, not the engagement partner, evaluate independence with a documented dated conclusion (fable 9). The Code requires the firm to apply the framework; the identity of the evaluator is the pack's.
- To treat a later finding that the opinion was correct as evidence about the opinion and not about independence (fable 9). The Code's third-party test concerns circumstances; the temporal point is the pack's.
- To carry the three-party structure by role even when the engaging party is not the responsible party, and to insist the responsible party must still acknowledge responsibility (fable 5), following ISAE 3000 paragraph 24.

**Executable interpretations rather than statements made by a source**

- The typed non-answers ESTABLISHED, UNDETERMINED and OPEN in fable 10, and the named condition that closes OPEN (a finding by the oversight authority or a court on the year-one file). No standard types anything.
- The three-record shape (misstated; opinion appropriate; relation between them) as separately stored propositions.
- "Finding typed by its tradition" (fable 7): one condition, three criteria, three typed records.
- The per-procedure licence table behind Standpoint 4 ("the pack records the procedure together with what it may support"). ISA 500 gives application guidance, not a table.
- "Observation bound to its date" as a recorded attribute of the evidence (fable 2).
- "Document received via the entity" as a provenance kind distinct from external confirmation, with the route recorded (fable 1). ISA 505 says such a response fails the definition and calls for alternative procedures; the typing is the pack's.
- Scope limitation carrying its origin (management-imposed or circumstantial) as a typed field with different downstream obligations (fable 6).
- Two reports with two dates and a pointer back (fable 8). ISA 560 offers a new report or dual dating; the record shape is the pack's.
- Level of assurance recorded as part of the conclusion rather than as report wording (fable 5).
- Threats by type with a dated third-party evaluation and the safeguard chosen (fable 9). The Code requires documentation, not this shape.
- The contradiction between the bank line and the oral explanation recorded as a dated fact about the file (26 March) whose reach is "all representations" (fable 3). ISA 580 requires reconsideration; the dating and the reach are the pack's.
- A projected misstatement kept with its revision history (900,000 EUR to 640,000 EUR) and a materiality judgement dated separately from management's refusal (fable 4).
