# Cross-pack disagreement matrix and pack selection

**Status:** historical design record, 2026-09-12, covering only the first five drafts. Its disagreement matrix and its ranking (Good Administration and Safety first) were superseded the same day by [the pack library analysis](../pack-library-analysis-2026-09-12.md), which was rebuilt from scratch over all pack families after the second and third drafting waves. Read this document as an observation made on a smaller evidence base, not as current authority. Written after the five pack drafts in this directory were completed independently. This document does not harmonise the packs. It records where they disagree, preserves each pack's actual position, and ranks the packs for adversarial value against the current semantic core. Nothing here proposes a CORE change, a compromise abstraction or a shared vocabulary. Nothing here is CORE or EARNED_LIBRARY.

The five drafts:

- [Zero Trust](zero-trust.md)
- [Risk Management](risk-management.md)
- [Public Power & Good Administration](public-power-good-administration.md)
- [Safety & Incident Investigation](safety-incident-investigation.md)
- [Ledger & Financial Control](ledger-financial-control.md)

## 1. How to read this document

Each pack was drafted as if by a practitioner who had never seen the others. Where two packs use one word for different things, that is recorded as a collision and left as one. Where a pack has no position on a question, it says so; a blank is evidence about the pack's negative space, not an invitation to fill it. Where a pack's position is itself ambiguous (each pack has one deliberately ambiguous hero fable), the ambiguity is the position.

The eventual test is stated in the task that produced these drafts: which semantic rules survive several genuinely different domains without changing their semantic statement. This document does not run that test. It arranges the evidence so that the test can be run once the packs are executable.

## 2. Word collisions

Six words appear in more than one pack with meanings that are not the same. An extractor that treats any of them as one concept will produce a rule that is false in at least one pack.

| word | Zero Trust | Risk Management | Good Administration | Safety | Ledger |
| --- | --- | --- | --- | --- | --- |
| **authority** | permission to act on a resource, from a bounded grant | the right to assess a consequence or accept a risk, from competence and ownership | competence of an office, plus formal authority of the signatory; neither is legitimacy | a mandate to investigate and to close | who may post, close and restate; which record wins for a class of items, by policy |
| **standing** | not a concept; nearest is being the principal a grant names | the right to judge a business consequence | the rule-given right to participate in or challenge a procedure; not being affected, not being right | the right to state a finding, from the mandate; a witness has standing only over what they perceived | the payer's right to designate which debt a payment discharges; management's over the ledger; the auditor's over the opinion |
| **evidence** | signals and audit records, each an assertion by a service with a capture time | observations informing a judgement, including non-occurrence and events elsewhere | material formally admitted to the file; true things not on the file are not evidence for the decision | physical items, instrument records, documents and every version of testimony, each with a provenance chain | documents evidencing events; a bank record evidencing money moved; an entry is not evidence of its event |
| **confidence** | strength of authentication; never attached to authority | a stated trust in a named component of an assessment | not a concept; a finding is made or not | a stated trust in a finding or a hypothesis, adjusted as evidence moves | implicit in an estimate through its true-up path; not a field |
| **review** | an after-the-fact judgement on a break-glass access that changes future grants | a reviewer's or owner's reassessment | a proceeding that changes a decision's legal status from an effective moment | reopening, or a second investigation under a second mandate | an audit producing an opinion and proposals that change the ledger only if management books them |
| **closure / resolved** | a verdict is final per request; nothing is resolved | never; risks are reassessed and acceptances have terms | a decision is final subject to review, and review is final subject to further review | a mandated decision that findings are final for a purpose; may close unresolved between hypotheses | a period close is a commitment to readers, not finality of truth |

## 3. Disagreement matrix

Seventeen questions. For each, every pack's position is given in its own terms, followed by a short note on where the packs actually disagree as opposed to merely differing in vocabulary.

### 3.1 What establishes authority?

- **Zero Trust:** a grant with an issuer who had power to issue it, a principal, a scope, conditions, a validity window and a revocation path. Identity, location, rank, prior access and reputation establish nothing. The grant is evaluated per request.
- **Risk Management:** for assessment, competence and standing to judge the affected business; for acceptance, ownership within an appetite. The analyst in fable 7 has evidence and no authority.
- **Good Administration:** competence conferred on an office by a rule, exercised by the holder or a valid delegate at the moment of decision. Authority by itself does not make the exercise legitimate; procedure does.
- **Safety:** a mandate: who commissioned the investigation, what it may examine, who may close. A finding's authority is the investigation's, under its mandate, on its evidence, by its method.
- **Ledger:** policy. Management has authority over the ledger, the auditor over the opinion, the payer over designation where clear, and "authoritative" is a per-class policy statement about which record wins.

*Real disagreement:* Zero Trust and Good Administration both have conferred authority and disagree on whether having it is enough. Zero Trust's allow is complete once the grant matches; Good Administration's competence is the beginning of a question about procedure. Ledger is the only pack in which authority is a property of a *record* rather than of a party.

### 3.2 What establishes standing?

- **Zero Trust:** no such concept. Consent from a resource owner is the nearest, and it is a permission, not a standing to assert.
- **Risk Management:** role over the affected business, for judging consequence; ownership, for accepting.
- **Good Administration:** a rule that names who may participate or challenge. Fable 3: the resident is right and has none; the neighbours have it and did not use it.
- **Safety:** the mandate, for findings; perception, for testimony. Klara has standing over what she saw and none over cause.
- **Ledger:** the payer over designation; management over the ledger; the auditor over the opinion; the bank over "money moved" and nothing else.

*Real disagreement:* Good Administration separates standing from being affected and from being right; Risk Management ties it to role over the affected thing; Ledger gives it to an outside party (the payer) over an internal act (allocation). The existing corpus's ledger replication withheld exactly that grant; this pack makes it.

### 3.3 What counts as evidence?

- **Zero Trust:** a signal is a service's assertion with a capture time and can be wrong; an audit record is evidence that a verdict was issued, never that the act was proper.
- **Risk Management:** anything observed, measured or reported that informs a judgement, with source and date, including five dry years (fable 1) and a competitor's breach with a stated bridge (fable 9). Evidence is never the judgement.
- **Good Administration:** what is formally on the file. The resident's correct calculation in fable 3 is not evidence for the decision because it never entered the procedure; the phone call in fable 7 influenced the decision and is not evidence.
- **Safety:** items, records, documents, testimony, each with a chain (who observed, who told whom, who recorded); every version of a statement is kept; evidence is weighed.
- **Ledger:** documents, for events; bank records, for money; the ledger entry is a recognition and not evidence of the event it recognises; a trial balance evidences only that entries balance.

*Real disagreement:* Good Administration's evidence is defined by admission to a procedure; every other pack's is defined by bearing on a question. Under Good Administration a true, relevant fact can fail to be evidence. Under Safety a second-hand report is evidence with a weak chain. These are not the same theory with different words.

### 3.4 Can evidence itself have authority?

- **Zero Trust:** a signal carries the issuing service's authority, conditionally. A verdict has no evidential authority about propriety.
- **Risk Management:** no. Evidence informs; authority sits with the assessor's judgement and the owner's acceptance.
- **Good Administration:** weight is assigned by the office in a finding. Whether some evidence (sworn statements, official records) carries a presumption is left open in the pack's negative space.
- **Safety:** an instrument record has better provenance than a second-hand report; authority is still in the finding. No evidence authenticates itself.
- **Ledger:** yes, for specific propositions. A bank statement is authoritative that money moved. An invoice is authoritative that it was issued and not that the supply occurred (fable 10). A clear remittance advice has standing over designation.

*Real disagreement:* Ledger says yes, Risk Management says no, and the others locate authority in the act that weighs the evidence. Ledger's yes is narrow (authority over one proposition each) and is the position the existing corpus already met with the bank; the difference is that this pack extends it to the counterparty's document.

### 3.5 What does later correction change?

- **Zero Trust:** revocation changes the future from an instant, per issuer, and is learned per enforcement point later. Review changes future grants. Neither changes a verdict that was issued.
- **Risk Management:** a reassessment supersedes. The earlier assessment remains what was judged then. "We were wrong then" and "things changed since" are different sentences and the register must be able to say either.
- **Good Administration:** annulment removes legal effect from an effective moment the pack refuses to fix by default (fable 8). It never removes the decision's existence or its period of effect. Reasons supplied later are an account, not the reasons.
- **Safety:** a reopened finding supersedes; the earlier closure stands as a decision on its evidence; corrective actions taken remain taken; a confidence moves.
- **Ledger:** a correction entry adds; a closed period is unchanged; a restatement is a new report; the original report remains what readers received.

*Real disagreement:* none on "never overwrite". A real difference on what the correction *is*: in Zero Trust and Good Administration it is an act by someone other than the author with conferred power (an issuer, a review body); in Risk Management and Safety it is a superseding judgement that may come from a different assessor or investigation; in Ledger it is an entry by whoever has authority over the ledger. No pack has the existing corpus's "only the author corrects".

### 3.6 What remains historically true?

- **Zero Trust:** the act occurred; the verdict was issued on those signals under that policy version; the grant was valid or revoked at those instants at that issuer.
- **Risk Management:** the assessment made on that date under those assumptions by that person; the acceptance by that owner.
- **Good Administration:** the decision was made by that holder on that file with those reasons, and had effect during its period; the building was built.
- **Safety:** the timeline; every observation and report with its author and time; every finding with its closure date; every corrective action taken.
- **Ledger:** every entry; every report as issued; every balance as derivable for any reading date.

*Real disagreement:* none. Every pack keeps acts, records and judgements as dated facts that later knowledge cannot reach. The packs differ on what *else* is historically true: Good Administration adds a period of legal effect; Ledger adds "what was reported" as an object distinct from the ledger.

### 3.7 What does review change?

- **Zero Trust:** future grants (break-glass withdrawn for three months). The finding "not necessary" is recorded beside "authorized" and does not replace it.
- **Risk Management:** a reviewer's reassessment supersedes an assessment; the owner's choice between two assessments (fable 4) is a decision on the register.
- **Good Administration:** the legal status of the decision (upheld, annulled, varied) from an effective moment; possibly remittal and a replacement decision. Never the correctness of what happened.
- **Safety:** reopening yields a superseding finding; a second investigation under a second mandate yields a second finding that stands beside the first (fable 5).
- **Ledger:** an audit yields an opinion and proposed adjustments; the ledger changes only if management books; a restatement is a new report.

*Real disagreement:* Good Administration's review changes something (legal status) that exists in no other pack. Safety's review can produce two standing findings with no ranking; Ledger's review produces a proposal that the reviewed party may decline. Zero Trust's review has no power over the past at all.

### 3.8 What does revocation change?

- **Zero Trust:** authority ends from an instant at the issuer. Each enforcement point learns later. Nothing earlier becomes unauthorized. Whether a delegation falls with its delegator (fable 8) is UNDETERMINED when the instrument is silent.
- **Risk Management:** an acceptance ends by its term or, ambiguously, with its owner's departure (fable 5). Ending an acceptance moves responsibility, not exposure.
- **Good Administration:** a lapsed delegation (fable 5) leaves the consequence for acts done under it unsettled: nullity, curable defect or irregularity, depending on a rule the pack does not supply. Annulment is not revocation.
- **Safety:** no concept. A defeated control is a failure, not a revocation.
- **Ledger:** no concept. A period close is the nearest, and it ends ordinary posting rather than authority.

*Real disagreement:* Zero Trust and Good Administration both have an authority that ends and both refuse to say by default what happens to acts done after the end and before anyone noticed. Their ambiguities are different: Zero Trust's is about whether delegation is derivative; Good Administration's is about what kind of defect a lapsed delegation produces. Neither can be resolved from the other.

### 3.9 Is uncertainty first-class?

- **Zero Trust:** no. Verdicts are allow or deny. The only uncertainties are staleness of knowledge and one UNDETERMINED authority.
- **Risk Management:** yes; it is the subject. Uncertainty is a property of the assessment and confidence is per component.
- **Good Administration:** mostly no. Standards of proof are negative space. The pack's ambiguities are about which rule applies, not about facts.
- **Safety:** yes. Competing hypotheses, confidence per finding, a closure that may be unresolved.
- **Ledger:** yes for estimates and unexplained reconciling items; no for entries, which are posted or not.

*Real disagreement:* two packs make uncertainty a structural feature, two treat facts as established or not, and Ledger splits by kind of proposition. Risk Management and Safety, the two "yes" packs, attach uncertainty to different things (an assessment's components; a finding).

### 3.10 Is confidence attached to evidence, claims, assessments or relationships?

- **Zero Trust:** to identity (authentication strength) and to signals. Never to authority.
- **Risk Management:** to named components of an assessment (likelihood, consequence, an assumption, a control's effectiveness). A confidence without an object is a mood (fable 10).
- **Good Administration:** not a concept.
- **Safety:** to findings and hypotheses; lowered when a statement is revised (fable 9); one per hypothesis in fable 3.
- **Ledger:** not a field. An estimate's uncertainty is expressed by its true-up path.

*Real disagreement:* the two packs that have confidence agree it needs an object and disagree on what objects exist. Neither attaches confidence to a relationship between things; Safety attaches it to a causal finding, which is a subject in that pack rather than a link.

### 3.11 What does causation mean?

- **Zero Trust:** no causal concept. An audit record has sequence; "because policy allowed it" is a verdict, not a cause.
- **Risk Management:** a source "could cause" a consequence; causal chains live in scenarios and are conditional; nothing is found to have caused anything.
- **Good Administration:** causation appears only as "did the influence affect the decision", and fable 2's position is that an apparent conflict raises the question without proof of effect.
- **Safety:** a finding of an investigation, under a mandate, on named evidence, by a stated method, at a confidence, distinguishing contributing from causing, with a stopping rule chosen rather than found, and reopenable.
- **Ledger:** none. Entries reference documents; nothing causes anything.

*Real disagreement:* only one pack has a theory of causation, and it is a theory of a *finding* rather than of a relation. Good Administration's use is notable because it refuses to require causal proof for a procedural defect, which is the opposite direction from Safety's insistence on evidence for every causal sentence. They are not in conflict, because they are about different things (a defect in a procedure; a cause of an event), but an extractor that gives "caused" one meaning would make one of them wrong.

### 3.12 Can one proposition rest on another?

- **Zero Trust:** a verdict rests on signals and a grant; a delegation rests on the delegator's authority, either at issue or continuously, and the pack does not say which.
- **Risk Management:** a residual assessment rests on control effectiveness and assumptions; a reassessment rests on evidence and a stated bridge. The resting is explicit and the fables break when it is not.
- **Good Administration:** a decision rests on findings, which rest on evidence on the file; reasons make the chain visible. A decision under a lapsed delegation is a chain with a broken link (fable 5).
- **Safety:** a finding rests on evidence and method; a corrective action rests on a finding; an action's later effectiveness does not flow back into the finding (fable 1). The chain is one-way.
- **Ledger:** a balance rests on entries; an entry rests on documents; a correction names what it corrects; a restatement rests on a discovery.

*Real disagreement:* Safety's insistence that the chain is one-way (outcome after cannot support finding before) is the sharpest position and is not contradicted elsewhere, but only Safety states it. Zero Trust's fable 8 is the only place where the question "does the resting continue over time" is raised, and it is left open.

### 3.13 What does absence mean?

- **Zero Trust:** no grant means deny; a missing revocation list means stale; a missing human in the log (fable 4) means the wrong actor is recorded. Whether a decision point fails open or closed on missing signals is negative space.
- **Risk Management:** absence of the event over a period is evidence with a bearing and does not lower a likelihood (fable 1); absence of an owner or an assessment is a state (UNOWNED, UNASSESSED).
- **Good Administration:** not on the file means not evidence for the decision; no objection is not consent; silence after proper notice means the opportunity was given (fable 10).
- **Safety:** no incident recorded, no incident occurred, and occurred but unreported are three things (fable 2); a hazard unnamed still existed (fable 7).
- **Ledger:** no document does not mean no event (fable 10); no counterpart entry is a reconciling item; no entry for a March service in March is an accrual question.

*Real disagreement:* every pack refuses to let silence mean "nothing", and they disagree on what silence *is*. In Risk Management and Safety it is evidence (with a bearing) or a fact about reporting; in Good Administration it is a legally defined state (opportunity given, not on the file); in Ledger it is a question for a policy. The existing library's kinds of absence name none of these.

### 3.14 When can something be considered resolved?

- **Zero Trust:** per request, immediately, by verdict. Nothing else resolves.
- **Risk Management:** never. A risk is reassessed; an acceptance has a term; a realised risk becomes an issue and what happens to the risk row is negative space.
- **Good Administration:** a decision is final subject to review; review is final subject to further review; time limits that would end that are negative space.
- **Safety:** closure is a decision by a mandate holder, not a discovery; an investigation may close unresolved between hypotheses (fable 3).
- **Ledger:** a period close is a commitment to readers, not finality; a reconciling item is resolved when explained; a restatement shows a closed year is not a final truth.

*Real disagreement:* Safety's "closure is a decision" and Ledger's "close is a commitment" are different accounts of the same move (an authorised act that ends ordinary change without claiming truth). Risk Management denies the move exists for its subject. Zero Trust has no subject that could be resolved.

### 3.15 Can a resolved thing reopen?

- **Zero Trust:** not applicable. A revoked grant is not reopened; a new grant is issued.
- **Risk Management:** not witnessed; recorded as negative space.
- **Good Administration:** an annulled decision is remitted and replaced; reconsideration on new facts versus newly available evidence of old facts (fable 9) is left unsettled.
- **Safety:** yes, on new evidence, by mandate; the earlier closure stands as a fact (fable 6).
- **Ledger:** a closed period does not reopen; its effect reopens in an open period with a trail; a restatement is the reporting-level form of the same rule.

*Real disagreement:* Safety reopens the same thing; Ledger refuses to reopen the same thing and opens a new one that points back; Good Administration does both, with an annulment (status change on the old) and a replacement (new thing). The existing library's refusal of REOPENED is consistent with Ledger and inconsistent with Safety.

### 3.16 Who may make a consequential judgement?

- **Zero Trust:** the policy decision point issues verdicts; an issuer grants; a review board judges justification; a resource owner consents. No one of these may do another's job.
- **Risk Management:** an assessor with competence assesses; an owner accepts; anyone identifies. Fable 7 refuses to let identification with a score count as assessment.
- **Good Administration:** the competent office, through its holder or delegate, by the procedure owed; a review body over the office. Nobody else, however right (fable 3).
- **Safety:** an investigation under its mandate finds; the mandate holder closes; those with authority to act decide on corrective actions, which recommendations are not.
- **Ledger:** management posts, closes and restates; an auditor opines; a payer designates; a clerk executes.

*Real disagreement:* every pack separates the person who may judge from the person who knows. Good Administration is the strictest (the correct outsider is excluded); Zero Trust the most mechanical (a component judges); Safety the only one where two judges with different mandates may both be right.

### 3.17 Does being permitted to act imply responsibility for the outcome?

- **Zero Trust:** no. Authorization is a verdict. Responsibility for what Ajda did with break-glass access (fable 5) or for the false delivery record (fable 10) is a question the pack does not model.
- **Risk Management:** acceptance *is* taking responsibility for the outcome and is separate from any permission. It changes who answers, not what happens.
- **Good Administration:** the office answers for its decision's legitimacy. Whether it answers for a wrong outcome on a correct file (fable 9) is unsettled.
- **Safety:** the pack refuses to model blame. The operator who exceeded the rated load on a display that read low (fable 6) acted correctly on what was shown; the disciplinary decision in fable 9 is a fact the investigation lives with, not a finding it makes.
- **Ledger:** management is responsible for the ledger regardless of who posted; the auditor for the opinion; the bonus decided on 12.0 million was decided on the figure available and clawback is a fresh decision (fable 7).

*Real disagreement:* Risk Management is the only pack in which responsibility is an explicit act (acceptance). Zero Trust and Safety deliberately exclude it. Good Administration and Ledger attach responsibility to a role for a *kind* of thing (legitimacy; the ledger) rather than for outcomes.

## 4. Where the packs disagree with each other, and not only with the core

Beyond the collisions in section 2, four direct disagreements are worth naming because an extraction that resolves them by argument would be inventing evidence.

1. **Whether a counterparty's document places anything.** Ledger's fable 3 says a payer's clear designation has standing over allocation. The existing ledger replication withheld that grant. Good Administration would call the designation an assertion by a party that the office (here, the payee) weighs. Zero Trust would call it consent with a scope.
2. **Whether authority is enough.** Zero Trust: yes, a matching grant is the whole answer to "may this act be done". Good Administration: no, and a decision made by a competent office can be annulled. These are different questions (an act; a decision that binds others) and both packs would say so; an extractor that does not notice will make one pack wrong.
3. **Whether the same thing can reopen.** Safety: yes. Ledger: no, a new thing points back. Both keep history; they disagree on identity.
4. **Whether a correct outcome under undisclosed influence is legitimate.** Good Administration says the question is open pending a rule and refuses a default. Zero Trust's fable 5 (authorized, found unjustified) is the nearest neighbour and treats the after-the-fact finding as changing only future grants. Risk Management's fable 4 (two assessors, owner decides) treats the choice as a recorded decision with no legitimacy question at all.

## 5. Ranking for semantic-core adversarial value

Scored 1 (low) to 5 (high) on each criterion. For the last criterion a high score means a *low* risk of reproducing concepts the corpus already has. The scores are judgements made for this ranking and are not measurements; the totals are a reading aid and the recommendation in section 6 rests on the argument, not on the sum.

| criterion | Zero Trust | Risk Management | Good Administration | Safety | Ledger & FC |
| --- | --- | --- | --- | --- | --- |
| 1. distance from the existing corpus lineage | 5 | 4 | 5 | 3 | 2 |
| 2. likelihood of breaking an existing CORE assumption | 4 | 3 | 5 | 5 | 3 |
| 3. quality of temporal pressure | 4 | 3 | 4 | 4 | 5 |
| 4. quality of authority and standing pressure | 5 | 3 | 5 | 3 | 3 |
| 5. quality of evidence and provenance pressure | 3 | 3 | 4 | 5 | 4 |
| 6. quality of uncertainty pressure | 2 | 5 | 2 | 4 | 3 |
| 7. quality of causal pressure | 1 | 2 | 2 | 5 | 1 |
| 8. low risk of merely reproducing existing concepts | 4 | 3 | 5 | 3 | 1 |
| **sum** | **28** | **26** | **32** | **32** | **22** |

Justification per pack, against the current evidence base (two first-person corpora fed by timestamped systems, standing from owning and observing, a total-then-partial authority order, a link-shaped causation, a concern lifecycle that never reopens, time as instants):

- **Public Power & Good Administration.** The furthest from the lineage on the axes the adversarial review found weakest: it is a third-person corpus (Q12), runs entirely on conferred standing (Q16), splits the core's three-sentence decision into six, contradicts "only the author corrects", uses civil periods (Q17) and sworn evidence (Q19), and reclassifies parties (Q13). Its weakness is uncertainty and causation, which it barely touches. Low risk of reproduction: nothing in the corpus adjudicates.
- **Safety & Incident Investigation.** The strongest causal and evidential pressure by a distance: a causal finding as a subject rather than a link, MANUALLY_ENTERED as a hypothesis rather than a demonstrating method, a REOPENED lifecycle the library refuses, R1 confronted with weighed evidence, approximate occurrence and standing conditions (Q17, Q5), and a provenance chain (Q19). Its distance score is lower because the corpus already has a machine incident story that separates observation, claim and diagnosis, so the risk of reproducing that split is real; the causal, closure and reopening material is new.
- **Zero Trust.** The best authority pressure of a different kind: it forces the word "authority" apart into permission and epistemic standing, shows an act with two parties (actor and principal), shows a refused-authority act with a real effect against the core's "effect nil", and gives a principal several identities (Q14). It is weak on uncertainty and empty on causation, and a third of its section G rows are "no evidence yet". Its architecture risk (tokens, decision points, revocation lists) is the highest of the five.
- **Risk Management.** The best uncertainty pressure and the direct challenge to "no seventh class" (Q9) and to bare confidence (Q20). It shares the corpora's first person and its owner-always-exists assumption, and much of what it would witness (confidence with an object, identity stable while assessments move, decisions judged at the time) already has a precedent. Its marginal information falls if Safety is implemented first, because Safety also supplies a finding class outside the six and a confidence with an object.
- **Ledger & Financial Control.** The best temporal pressure (effective date, posting date, period status, restatement) and one sharp contradiction (the payer's designation against the ledger replication's withheld grant). But the corpus already has a financial replication, so most of what this pack confirms it confirms from a related domain, which the corpus's own rule counts as one domain's view. Highest risk of reproduction.

## 6. Recommended implementation order

1. **Public Power & Good Administration**
2. **Safety & Incident Investigation**
3. **Zero Trust**
4. **Risk Management**
5. **Ledger & Financial Control**

The order given in the task (Zero Trust first) is not recommended. Zero Trust's most valuable pressure, that authority-to-act and epistemic authority are different things, is best tested *after* Good Administration has forced the enumeration of standing open; implemented first, Zero Trust would push on a rule (owning and observing) that Good Administration breaks more radically, and its own novelty would be harder to see. Risk Management drops below Zero Trust because Safety delivers part of its payload. Ledger is last because it is the least independent, and its unique contributions (period close, restatement, the payer's designation) can be taken up when the financial precedents are next revisited rather than as a fresh corpus.

This ranking is against the evidence base as it stands. After the first two packs are executable, the information gain of the remaining three should be reassessed against what they broke, not read from this table.

## 7. Recommended first two packs to implement

**Public Power & Good Administration** and **Safety & Incident Investigation.**

They provide the highest information gain against the current evidence base for three reasons.

**They attack different weaknesses.** The adversarial review of 2026-09-12 left the core with two clusters of unexamined assumptions. One cluster is about *who may say what*: a first-person organisation, two sources of standing, a decision in three sentences, corrections only by the author. The other is about *how conclusions are formed and revised*: a link-shaped causation guarded by method rather than standing, a derivation never stronger than its inputs, a lifecycle that never reopens, exact instants, one-hop provenance. Good Administration is the strongest available attack on the first cluster (Q12, Q13, Q16, Q17, Q19; the decision precedent; the author-only half of corrections). Safety is the strongest available attack on the second (the causation precedent; R1 as policy; REOPENED; Q5, Q17, Q19, Q20; the finding as a seventh kind of proposition). Their section G tables overlap on only three rows (Q17, Q19 and the author-only half of corrections), and on those rows they pressure from different directions (civil periods versus approximate occurrence; sworn evidence versus a testimony chain; a review body versus a reopened investigation).

**They disagree with each other where it matters.** Section 3 shows them on opposite sides of what evidence is (admission to a file versus bearing with a chain), what review does (a status change on the old decision versus a superseding finding beside the old), whether the same thing reopens, and whether causal proof is needed for a defect. A rule that survives both without changing its statement has survived a genuine disagreement, which is the test the task set. A rule that survives Zero Trust and Good Administration together has mostly survived two views of conferred authority.

**They are the least likely to reproduce what the corpus already has.** Neither adjudicates anything the existing corpora adjudicate. The one overlap, Safety's observation/claim/diagnosis split with the existing machine incident story, is a known point and is worth having as a deliberate check on whether that split was operations-shaped; everything else in Safety's causal and closure material is absent from the corpus. Good Administration has no neighbour in the corpus at all.

The cost of this choice is that uncertainty as a first-class structure (Risk Management's contribution) and permission-versus-epistemic authority (Zero Trust's) are deferred. Safety carries enough uncertainty (competing hypotheses, confidence per finding) to open that front, and Good Administration's fable 5 (a lapsed delegation under a competent office) opens the permission-versus-competence front narrowly. Both deferred packs will be more informative once the first two have shown which core statements bend.
