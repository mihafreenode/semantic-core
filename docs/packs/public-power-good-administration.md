# Pack draft: Public Power & Good Administration

**Status:** design draft, 2026-09-12. Not begun as code. No TypeScript, tests, mutations, scenarios or skills exist for this pack, and nothing here changes a semantic-core rule, a precedent or a verdict. Sections A to F were drafted without consulting the semantic core; section G was written afterwards. Nothing in this document is CORE or EARNED_LIBRARY.

**Discipline this pack speaks for:** administrative decision-making and its review, as practised by people who issue permits, grants, licences and sanctions on behalf of the public and have had decisions annulled for reasons that had nothing to do with whether they were right. The author of this pack is assumed never to have seen the other four packs. No jurisdiction's doctrine is assumed; where a fable would need one, it says so.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed CORE rules.

1. **Competence belongs to an office and is exercised in a decision.** The power to decide a kind of matter is conferred on an office by a rule. A person exercises it by holding the office, or by a delegation from it, at the time of the decision. Having the power to decide a kind of matter and having validly decided this matter are different facts.
2. **A decision is legitimate only when the competent office reached it by the procedure the affected parties were owed.** Notice, an opportunity to be heard, an impartial decision-maker, consideration of the evidence, and reasons are not decoration on a decision; they are what makes the outcome a decision rather than an act of power.
3. **Substantive correctness and procedural legitimacy are independent.** A correct outcome reached by a defective procedure can be annulled; a defective procedure does not show the outcome was wrong; a procedurally sound decision can be wrong on the merits and stand until reviewed on them.
4. **Standing is the right to bring a question, not the right answer.** Who may challenge a decision is a rule about participation; it is correlated with being affected and it is not the same as being affected, and it says nothing about being right.
5. **Allegation, evidence, finding and decision are four acts.** An allegation opens a question; evidence bears on it; a finding is the office's determination of a fact on the evidence; a decision is what follows from the findings under the rule. Nothing earlier in that chain is anything later in it.
6. **Reasons are part of the decision.** A decision without reasons cannot be reviewed and therefore is not yet a legitimate decision, however agreeable the outcome. Reasons written afterwards are an account of the decision; they are not the reasons on which it was made.
7. **Review changes the legal status of a decision from the review's effective moment; it does not change what was decided, by whom, on what, or what happened in consequence before review.** Annulment removes legal effect. It cannot remove history. A replacement decision is a new decision with its own date, procedure and reasons.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **competence** | an office's conferred power to decide a kind of matter | the person holding the office; the correctness of any decision; the power to decide *this* matter (which also needs the procedure) |
| **office** | the institutional position that holds competence | its current holder; the organisation around it |
| **formal authority (of a signatory)** | the fact that the person who signed held the office, or a valid delegation from it, at the moment of signing | competence (the office may be competent while the signatory was not entitled) |
| **delegation** | an instrument by which an office lets a named person or subordinate office exercise part of its competence, for a period, under conditions | a transfer of competence; an informal instruction to sign |
| **decision-maker** | the person who exercised the office in a specific decision | the office; the person who drafted the decision |
| **affected party** | a person whose legal position the decision touches | a person with standing (a narrower or differently drawn set); a person who is interested; a person who is right |
| **standing** | the rule-given right to participate in or challenge a proceeding | being affected in fact; being correct; being heard |
| **applicant / addressee** | the party who sought the decision or to whom it is addressed | the only affected party |
| **allegation** | an assertion by anyone that a fact is so, made to trigger or inform a procedure | evidence; a finding; the office's own view |
| **evidence** | material admitted to the file that bears on a question of fact: documents, testimony, inspections, expert reports | an allegation; a finding; something the decision-maker privately knows |
| **the file (record)** | the set of material formally before the office when it decided | everything true; everything the decision-maker had heard |
| **finding of fact** | the office's determination, on the file, that a fact is established for the purpose of the decision | truth; the evidence; the decision |
| **reasons** | the statement, forming part of the decision, of the findings and the rules that led to the outcome | a later explanation; the file; the outcome |
| **notice** | the act of informing an affected party that a decision is contemplated and on what basis | actual knowledge by that party |
| **participation (right to be heard)** | the opportunity given to an affected party to respond before the decision | the party's use of the opportunity; a hearing in a room |
| **impartiality** | the decision-maker's freedom from interests or influences that would prejudge the matter | correctness; the absence of an opinion |
| **conflict of interest** | a relationship or interest of the decision-maker that a reasonable observer would think could affect the decision | actual bias; a wrong decision |
| **disclosure** | the decision-maker's act of putting a conflict on the record before deciding | curing the conflict; a later admission |
| **recusal** | the decision-maker's withdrawal from the matter | disclosure |
| **outside influence** | a communication to the decision-maker about the matter from someone outside the procedure, not placed on the file | evidence; instruction from a superior within a lawful hierarchy (which is itself a question the pack does not settle) |
| **procedure** | the sequence of acts the rules require between the opening of a matter and the decision | the outcome; the form of the document |
| **procedural defect** | a departure from the required procedure; may or may not affect the decision's survival on review | a wrong outcome |
| **decision (act)** | the office's dated determination of the matter, with its outcome and reasons | the document that records it; its legal effect; its correctness |
| **legal effect** | what the decision makes lawful, required or forbidden, from when | the decision itself; the facts in the world that follow |
| **review** | a proceeding, internal or external, that examines a decision's legality or merits | a second opinion; a reconsideration by the same decision-maker |
| **upheld / annulled / varied** | the review's outcomes, with an effective moment | correct / wrong / partially wrong |
| **annulment** | the removal of a decision's legal effect by review | the decision never having been made; the consequences never having happened; a finding that the outcome was wrong |
| **remittal / replacement decision** | the matter returned to the office, or a new decision made in place of the annulled one | the original decision restored or amended |
| **substantive correctness** | whether the outcome is the one the rules and the true facts require | legitimacy; survival on review |
| **procedural legitimacy** | whether the decision was reached as it was owed to be reached | correctness |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. Two Permits, One Outcome

**Actors and things:** two identical extension applications by two neighbours, inspector Kovač (who notifies the adjoining owners and receives no objection), inspector Zupan (who does not notify them), two identical permits, an adjoining owner who challenges both, a review body.

**Story:** Both inspectors are competent. Both grant. The applications are indistinguishable and both permits are substantively correct under the planning rules. The adjoining owner challenges both. The review body upholds Kovač's permit and annuls Zupan's for failure to notify.

**Semantic question:** What is the difference between two decisions with the same competent office, the same facts and the same outcome? Only the procedure. Is Zupan's permit "wrong"? Not on the merits. Is it a decision that stands? No. What does the owner's failure to object to Kovač's notice establish?

**Tempting collapse:** *same outcome → same legitimacy*, and *annulled → the outcome was wrong*. The pack holds correctness and legitimacy apart and makes the recording of the procedure part of the recording of the decision. This is the pack's recurring shape.

### 2. The Undisclosed Cousin

**Actors and things:** a licensing officer, an applicant company, the officer's cousin who owns 30% of it, the decision (granted, substantively unimpeachable), the officer's statement that they did not know of the cousin's shareholding, a competitor who later discovers it, the review body.

**Story:** The officer grants the licence. The decision is correct. A competitor discovers the shareholding and challenges. The officer says they did not know. The file contains no disclosure. There is no evidence that the outcome was influenced.

**Semantic question:** Is there a conflict of interest? A reasonable observer would see one. Was there influence? None is shown. Does the officer's ignorance matter, and does a later disclosure cure the absence of one at the time? Does the answer differ if the officer knew?

**Tempting collapse:** *no proven influence → no defect*, and *conflict → outcome wrong*. The pack refuses both, and refuses a third: it does not know whether an unknown, unproven conflict voids a correct decision. That depends on a rule the fable does not state. What it records is: the relationship existed; it was not disclosed; the decision-maker asserts ignorance; the outcome is correct; whether the decision survives is OPEN pending the applicable rule. This is the pack's deliberately ambiguous fable.

### 3. Right, but No Standing

**Actors and things:** a permit for a warehouse, a resident on the far side of the town who has read the plans and found an error in the flood calculation, the permit's addressee, the immediate neighbours (who do not object), the review body.

**Story:** The resident's calculation is correct: the permit rests on a flood model that understates the risk. The rules give standing to adjoining owners and to the applicant. The resident is neither. The review body declines to hear the challenge. The error stands.

**Semantic question:** Is the resident right? Yes. Do they have standing? No. Is the permit wrong? On the merits, apparently. Is it legitimate? It was reached by the required procedure. Can the error enter the file at all, and through whom?

**Tempting collapse:** *right → standing* and *standing → right*. Also *no standing → the evidence does not exist*. The pack keeps the resident's evidence as evidence that is not before the office, and records why.

### 4. The Anonymous Allegation

**Actors and things:** an anonymous message alleging that a grant recipient falsified invoices, the grants office, an opened recovery procedure, a draft decision that says "the recipient falsified invoices", the recipient (not yet heard), an investigator.

**Story:** The office opens a procedure on the tip. The draft decision states the allegation as a finding. The recipient has not been notified. The investigator has not yet examined the invoices.

**Semantic question:** What is on the file? An allegation from an unknown source. What has been found? Nothing. What is the draft's sentence "the recipient falsified invoices"? An allegation in the office's voice. What is the recipient owed before any finding?

**Tempting collapse:** *allegation → finding*, and *procedure opened → something established*. The pack records the allegation with its (absent) source, the opening of the procedure, and the recipient's unmet right to respond, and refuses a finding with no evidence and no hearing.

### 5. Signed by the Deputy

**Actors and things:** the head of a permits office (on leave), her deputy, a delegation instrument that expired on 30 June, a permit signed by the deputy on 12 July, the applicant who built on it, an internal audit that notices the expiry in October.

**Story:** The office is competent. The permit is correct. The deputy signed under a delegation that had lapsed twelve days earlier; nobody noticed. The applicant has built.

**Semantic question:** Was the permit validly decided? The office had competence; the signatory lacked formal authority at the moment. Is that a defect that voids, a defect that can be cured by the head's later confirmation, or an irregularity with no consequence? What is the applicant's position in October?

**Tempting collapse:** *the office was competent → the decision is valid*, and *the signatory lacked authority → nothing was decided*. The pack records the office's competence, the signatory's lapsed delegation, the decision, and the question of consequence as one that needs a rule (ratification, nullity, or irregularity), without inventing one.

### 6. The Reasons Came Later

**Actors and things:** a benefits office, a refusal letter that states the outcome and cites no findings, the claimant who challenges, an officer who then writes a reasoned account that fits the file, the review body.

**Story:** The refusal is issued with no reasons. On challenge, the office files a statement of reasons dated after the challenge, consistent with the file and, as it happens, correct.

**Semantic question:** Was the decision reasoned? At the time, no. Is the later statement the decision's reasons or an account of them? Can the review body review the decision as made, or only the decision as later explained?

**Tempting collapse:** *reasons supplied → decision reasoned*, and *later account → contemporaneous reasons*. The pack dates reasons and distinguishes reasons that formed the decision from an explanation produced to defend it.

### 7. The Phone Call

**Actors and things:** a procurement officer deciding a tender, a call from the mayor's office favouring bidder A, the officer's evaluation (which ranks A first on the published criteria), bidder B, the file (which does not mention the call), the review body (which learns of the call from a leaked message).

**Story:** The officer receives the call before deciding. A wins. The officer maintains the ranking was independent and the file supports it. B challenges once the call becomes known.

**Semantic question:** Was the decision impartial? An influence from outside the procedure reached the decision-maker and was not put on the file. Is the outcome correct? Apparently. Is a correct outcome under undisclosed influence a legitimate decision?

**Tempting collapse:** *correct outcome → uninfluenced*, and *influence → outcome wrong*. The pack records the communication as an outside influence not on the file, records the officer's assertion of independence as an assertion, and keeps correctness separate.

### 8. Annulled, but the Building Stands

**Actors and things:** a building permit, the completed building, a neighbour's challenge, the review body's annulment two years after completion, the owner, the office asked to decide again.

**Story:** The permit is annulled for a procedural defect after the building is finished. The building exists. The annulment removes the permit's legal effect. The office may now decide afresh, on a proper procedure, and may grant or refuse.

**Semantic question:** What is true about the building's history? It was built under a permit that then existed and had effect. What is true now? There is no permit in effect. Did the annulment make the construction unlawful at the time it happened? Does a replacement grant make the annulled permit "restored"?

**Tempting collapse:** *annulled → never existed* (history rewritten), *annulled → the building is unlawful ipso facto* (a consequence the fable does not state), and *replacement decision → original decision revived*. The pack keeps the permit, its period of effect, the annulment with its effective moment, and the replacement decision as four dated facts. Whether the annulment reaches back to the original date or forward from review is a matter the fable must state, not assume.

### 9. The Evidence That Arrived the Next Day

**Actors and things:** an applicant for a residence permit, a decisive certificate the applicant could not obtain in time, the refusal decided on Monday, the certificate delivered on Tuesday, a rule allowing reconsideration only for facts that arose after the decision, the applicant's representative.

**Story:** The refusal is correct on the file as it stood on Monday. The certificate proves a fact that existed on Monday but was not before the office. The rule distinguishes new facts from newly available evidence of old facts.

**Semantic question:** Was Monday's decision correct? On the file, yes. In the world, no. Which "correct" does review examine? Is the applicant's remedy reconsideration, appeal, or a fresh application, and does it matter for what is recorded about Monday?

**Tempting collapse:** *later evidence → Monday's decision was wrong* (in a sense that rewrites it), and *correct on the file → correct in the world*. The pack records both sentences and leaves the remedy to the rule. This fable is close to a second ambiguous one.

### 10. Notified, and Silent

**Actors and things:** an environmental sanction procedure, the operator (properly notified, given 30 days), no response, the decision against the operator, the operator's later claim that they were "never heard".

**Story:** The office notifies the operator correctly and waits 30 days. The operator does not respond. The office decides against them. The operator challenges for breach of the right to be heard.

**Semantic question:** Was the operator heard? No. Were they given the opportunity? Yes. Which is the right? The pack says the right is to the opportunity, and the record must show the notice, its proof of delivery, the period, and the silence.

**Tempting collapse:** *not heard → denied a hearing*, and *silent → agreed*. The pack records the opportunity given and the silence, and infers neither consent nor defect from the silence.

## D. Three hero fables

Selected: **1. Two Permits, One Outcome**, **2. The Undisclosed Cousin**, **8. Annulled, but the Building Stands**.

- **Fable 1** is the pack's thesis in the smallest possible form: two decisions differing only in procedure, one survives. It forces procedure into the record of the decision and forces "annulled" and "wrong" apart. It is the shape the pack is most often asked to explain.
- **Fable 2** is the deliberately ambiguous one. Apparent conflict, no proven influence, correct outcome, decision-maker's asserted ignorance: whether the decision survives depends on a rule the pack does not supply, and the pack's position is that a model which resolves it by default has legislated. It tests whether the model can hold a conflict as a fact and survival as open.
- **Fable 8** carries time and irreversibility. It forces a decision's period of effect, the annulment's effective moment, and the physical consequence to be three things, and it forbids annulment from rewriting either the decision or the world.

Together they cover the procedural spine (1), impartiality and the limits of what the pack can decide (2), and the temporal semantics of review (8). Fable 9 is a second ambiguous candidate and would be the fourth; fable 4 supports fable 1 by separating allegation, evidence and finding; fable 5 is fable 1's shape applied to the signatory rather than the procedure.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `authorized → legitimate` (competence of the office suffices for the decision)
- `same outcome → same validity`
- `annulled → substantively wrong`
- `upheld → substantively right`
- `notice sent → party heard` (the opportunity is read as participation), and its mirror `no objection → consent`

**Fable 2**
- `no proven influence → no conflict`
- `conflict → outcome wrong`
- `later disclosure → disclosure at the time`
- `decision-maker's ignorance → no conflict` (the observer's view is replaced by the officer's)
- `OPEN → upheld` or `OPEN → annulled` (the model resolves what the rule must)

**Fable 8**
- `annulled → never decided` (the permit's period of effect is erased)
- `annulled → the construction was unlawful when done`
- `replacement decision → original decision revived or amended`
- `review's effective moment → decision's date` (the annulment is dated back by construction)
- `legal effect removed → the building removed` (a legal status is confused with a physical fact)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from any jurisdiction's doctrine.

- Whether annulment operates from the beginning or from the review's date, and whether that differs by kind of defect. Fable 8 requires the fable to state it and does not choose.
- Whether a lapsed delegation (fable 5) produces nullity, a curable defect or a mere irregularity, and whether later confirmation cures it.
- Whether an apparent conflict with no proven influence (fable 2) voids, and whether the decision-maker's knowledge matters.
- What remedies follow annulment: damages, restitution, a duty to decide again within a period. Only remittal appears, and only as a possibility.
- Time limits for challenge, and whether a decision becomes unchallengeable by lapse of time.
- The difference between a discretionary and a bound decision, and how discretion is reviewed.
- Proportionality, legitimate expectation, and any other substantive doctrine.
- Collective decision-makers: voting, quorum, dissent, whether one conflicted member taints a board's decision. Every fable has a single decision-maker.
- Whether an instruction from a lawful superior is "outside influence" (fable 7 uses a mayor's office, which is deliberately outside the procurement procedure, and does not settle a superior inside the hierarchy).
- Public-interest standing, standing of associations, and standing conferred by a regulator's own initiative. Fable 3 uses only the addressee and adjoining owners.
- The evidentiary weight of different kinds of evidence, and any standard of proof. Fable 4 says only that an allegation is not a finding.
- Whether the office's own records (the file) are themselves subject to correction by the parties.
- Electronic signature, form, and service rules. Fable 10 assumes proof of delivery exists and does not say what counts.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md` and `corpus/negative-space.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `authority-bounded-by-source-domain` enumerates two sources of standing, owning and observing, and records conferred standing as unwitnessed (Q16). Every fable in this pack runs on conferred standing: the office is authoritative about the applicant's entitlement (which it neither owns nor observed), the review body is authoritative about the office's decision, and a finding of fact is authoritative for the record although the fact belongs to a third party. This pack is the corpus Q16 asks for. | appears to contradict the enumeration; supports the contextuality (the office is authoritative about the permit and a claimant about the neighbour's intentions) |
| The word "standing" in the core means "standing to assert a proposition as established". In this pack "standing" means the right to bring a question to a procedure (fable 3). The resident has no standing and is right; the neighbour has standing and may be wrong. These are different concepts wearing one word, and an extractor that merges them will produce a rule that is false in one domain. | superficially similar but semantically different |
| `decision-judged-at-the-time` gives three sentences: decision, authority verdict, effect. This pack needs at least six for one decision: competence of the office, formal authority of the signatory, procedure followed, reasons stated, substantive correctness, legal effect over time. Fable 1 has two decisions identical on the core's three sentences and different on the fourth. Fable 5 splits the core's "authority verdict" in two. | appears to pressure |
| `decision-judged-at-the-time`'s "judged against what was visible" and "evidenceVisible dated at decidedAt": fable 9 (correct on the file, wrong in the world) and fable 6 (reasons dated after) are this principle in a domain that has a formal notion of "the file". The pack supports the principle and adds that the file is a legal construct, not just a snapshot of identifiers. | appears to support |
| `corrections-never-overwrite`: annulment (fable 8) and replacement never edit the original decision; fable 6's later reasons never become the decision's reasons. The precedent's author-only half ("only the author corrects; others make claims") is contradicted: a review body annuls another office's decision and it is neither a correction by the author nor a claim. The precedent's own known limitation already names this. | supports the supersede half; appears to contradict the author-only half |
| `record-time-vs-occurrence-time` and the effect reading: a decision has a date, a legal effect from a date, an annulment recorded later with an effective moment that may precede its record (fable 8). The core's "a rule's effective time is gated by its record time" was witnessed for terms amendments and holds here in the same shape: no reading before the annulment's record may apply it. | appears to support; extends to legal effect |
| Q12 (first person): the office is the system of record for its own decisions and a third party to most of the facts it finds. There is no "ours" and "theirs" in the source-domain sense; the office's file is authoritative for the procedure and a set of *findings* about others. This is a third-person corpus, which the negative space says none exists. | appears to pressure (the precedents that say "ours" become unsayable here rather than false) |
| `claim-vs-record-of-assertion`: fable 4's allegation is a claim with its own identity; the record that an anonymous message arrived is another fact; the finding is a third. The precedent's split holds and the pack adds a fourth stage (finding) that the corpora did not have because nobody there adjudicated. | appears to support; adds a stage |
| `evidence-is-a-relation`'s relation shape holds (documents, testimony and inspections bear on questions). Its assurance-pack stance "one contradiction makes DISPUTED" is contradicted: an office weighs evidence and makes findings, and a finding is not DISPUTED because one party contradicts it. Already recorded as a stance. | supports the relation; contradicts the stance |
| Q13 (type inside identity): applicant becomes addressee becomes appellant; a person under investigation (fable 4) may become a sanctioned party. One thing, several procedural roles over time. The precedent's argument that roles are not kinds applies, and its triple does not. | appears to pressure |
| `subject-reference`'s "every referent has an owning system": an office, a rule, a delegation instrument and a review body are referents whose "system" is the legal order, not a business system. | appears to pressure |
| Q17 (time beyond instants): fable 10's "30 days" is a civil period ending at end of business in a place; fable 5's delegation expires on a civil date. Neither is an instant. | appears to pressure |
| Q19 (provenance methods): a sworn statement, an inspection report and an expert opinion are methods the closed vocabulary cannot name; the precedent's own limitation lists them. | appears to pressure |
| `several-facts-not-one-status`: a decision's status (in force, annulled, replaced) is a lifecycle the office owns, and the pack stores it. Consistent with the precedent's boundary that owned lifecycles may carry status words. | appears to support |
| `kinds-of-absence`: "not on the file" (fable 3's evidence, fable 7's phone call) is an absence with legal meaning that differs from "unknown" and from "not yet received". | superficially similar but semantically different |
| `accountability-register-and-nobody`: an office always has a holder or a delegate; NOBODY is not a possible answer for competence, though it is for a delegation that lapsed (fable 5). | no evidence yet |

## H. Extraction risks

Ways this pack could mislead extraction if it is later turned into a corpus.

- **Jurisdiction leaking in through the fables.** The fables were written to avoid doctrine, but their shapes (notice to adjoining owners, standing limited to adjoining owners, reconsideration only for new facts) resemble particular systems. An extractor could read a shape as a rule. Each fable's negative space says which rule it would need; those must stay unfilled.
- **Civil-law and common-law readings differ** on whether an annulled act is void from the start or voidable from review, on what standing is, and on whether reasons are constitutive. The pack takes the position that reasons are part of the decision; that is one tradition's stance stated as the pack's standpoint, and a fork from a different tradition would reject principle 6.
- **Single decision-maker in every fable.** Boards, councils and tribunals decide most consequential public matters, and their semantics (votes, quorum, dissent, a tainted member) are absent. A model built from this pack alone would be wrong about collective decisions.
- **Permits dominate.** Six of ten fables are permits or licences. Sanctions (fable 10), benefits (fable 6) and procurement (fable 7) are thinner. Extraction could inherit the permit's shape (one applicant, some neighbours) as the shape of administrative decisions generally.
- **Every fable is designed.** Each was written to force a distinction the author already held. Natural precedents (real review decisions, anonymised) would be stronger evidence, and this is the one pack where such precedents are abundantly published.
- **Legitimacy could be read as a score.** The pack has five or six independent sentences about one decision; an extractor might collapse them into a "legitimacy status". The pack's whole point is that they do not collapse.
- **The review body is assumed to exist and to be impartial.** Nothing in the pack examines review of the reviewer, or a system where the office reviews itself. Fable 7's outside influence is the nearest, and it is about the first instance.
- **Hindsight.** Fables 2, 7 and 8 are told from after the discovery. A natural precedent would show the file as it looked before anyone knew about the cousin, the call or the defect.
