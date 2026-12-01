---
name: audit
description: Use when supplied material about an organisation, a process or a system is to be examined against an applicable body of requirements, expectations, principles or assurance practices, to identify what appears supported, what remains uncertain and what deserves human verification; prepares a reviewer, never certifies. Records expectations as knowledge, the reviewed party's claims and evidence apart, applicability as unsettled until someone with standing settles it, and verification questions for what is not evidenced.
---

# Examination against expectations

The reviewed material is the target; the requirements are knowledge; the reviewer is the asker and the judge. Semantic Core helps find the questions, the gaps and the contradictions before they become surprises. Load `.agents/skills/inquiry/SKILL.md` and follow it; this file adds only what examination needs.

## When this applies

- A human is preparing for or conducting an assurance review, and material has been supplied: procedures, policies, registers, logs, samples, interview notes, contracts.
- The expectations come from sources the catalog can route to, from a body the asker names, or from the reviewed party's own procedure.
- Not for issuing an opinion, a certification or a compliance determination; not for the assurance profiles the agent guide defers (they are built from this method later, not by it now); not for understanding a system from its code (`reconnaissance`).

## Load order

1. `.agents/skills/inquiry/SKILL.md`, and through it `core.md` and `inquiry/method.md`. Always.
2. `catalog/ROUTER.md` for the sources worth investigating, and `catalog/fetch-policy.md` before reading one. `docs/packs/audit-assurance.md` section A for the standpoint this entry point borrows: the practitioner reports on information about a thing, each procedure licenses one kind of conclusion, and evidence is persuasive, never conclusive.
3. `docs/inquiry/example/audit.json` and `audit.md` once, for the shape of a complete record and its document. Synthetic; nothing in it is about any real organisation.

## What examination adds to the method

**Scope is the asker's word.** Record the engagement scope, the period, the material supplied and the limitations as TESTIMONY under a reviewer role. What the reviewed party says of itself in that scope note is CLAIMED and stays so.

**An expectation is a DOMAIN proposition.** One per materially relevant expectation, borne on by knowledge evidence that names the source's provision and the retrieval date, under the fetch policy; a quotation is marked as one. The proposition says what the source expects, never that the target meets it.

**Applicability is a TARGET proposition, and it is unsettled until settled.** "This expectation applies to this organisation" is a fact about the target. The reviewed party's declaration makes it CLAIMED; a contract clause or an engagement letter read makes it ASSERTED; the method requires an `Acceptance` by someone with standing (the engagement lead, the client's counsel) to mark it settled. The factory checks the confirmation's shape, not the affirmer's authority: `settled` is not a verified determination of applicability. Record the question of who can settle it and their basis, and do not assume applicability because the source is relevant. Acceptance does not change the evidence standing or remove required explicit-language qualifications. Without an explicit `language` policy, however, the legacy acceptance exemption can allow an unsupported applicability or institutional-act proposition to be stated flat after any affirmer's acceptance. Use an explicit policy to preserve the qualification; it still does not establish that the affirmer has authority.

**Claims and evidence are different kinds, and the standing keeps them apart.** The reviewed party's procedure, policy or written representation is DOCUMENTATION: it asserts, and a proposition resting on it alone is ASSERTED, which is "written down", not "done". An interview is TESTIMONY: it claims. A register, a log, a sample, a reconciliation or an observed performance is OBSERVATION: it demonstrates, and only then is the proposition DEMONSTRATED. It demonstrates what it covered and nothing wider: a sample demonstrates the items sampled, a log the period logged, a walkthrough the instance walked. Write the proposition at that scope (the items, the dates, the count), and write the proposition about the whole population or the whole period separately; it stays UNSUPPORTED, or CLAIMED on the reviewed party's word, until a procedure that licenses the step (a sampling rule with its name, an enumeration with its completeness) is recorded as what it is. The bearing's note still says what the evidence's period, population and provenance were; the note is for the reader, and the scope is carried by the sentence.

**A test that reports only failures establishes nothing on a pass.** A control self-assessment, a scanner, a checklist run, an automated check: where the source of the test says a clean result means "no exception noted", or that a clean run does not establish the property, the clean result demonstrates the clean result, and the property checked for is a separate proposition that the pass leaves UNSUPPORTED. Draw the bearing on what the test reported.

**A requirement's purpose is another proposition.** A source usually states why it requires what it requires (a testing programme "for the purpose of assessing preparedness", DORA Article 24(1) as read for `docs/accessibility-conformance-effectiveness-2026-09-27.md`; information made available "to demonstrate compliance", GDPR Article 28(3)(h)). The purpose is a DOMAIN proposition in the source's words, related to the requirement by whatever the source says (supports, contributes to, is a prerequisite for), and the requirement's standing never crosses that relation: "the plan was tested" DEMONSTRATED beside "the organisation can recover within its objective" UNSUPPORTED is a correct reading, and a reviewer who wants the second asks for the exercise that would show it.

**Absence is a question, never a finding.** A proposition nothing bears on grounds as INFERENCE, whether you phrase it as "records are retained" or "records are not retained"; the machinery refuses both stated flatly. Record the `Question` that would settle it, with the kind of evidence that could, and the `Procedure` to obtain it.

**Verification procedures are procedures.** EVIDENCE for a claim ("show the reconciliation for the period"), TEST for an interpretation you formed from the material, SETTLE for an open question, DISAMBIGUATE for a recorded conflict. Prefer "show evidence that this occurred during the period" over "are you compliant". Name the kind of evidence in the procedure's text: record, sample, interview, observation, system evidence, transaction history, test, reconciliation, external confirmation. What a procedure obtains is target evidence, yielded; what it fails to obtain is a SEARCH with its enumeration.

**Follow the evidence, and stop.** A claim discovered in the material may raise another question; record it and follow it while it is material. Do not broaden the review because knowledge holds related expectations; the scope note bounds it.

**The answer prepares the human.** Each sentence states one proposition with its grounding: what the source expects (KNOWLEDGE); what the reviewed party wrote or said (TARGET, asserted or claimed, said so); what the evidence showed (TARGET, demonstrated); what is contradicted and by what (UNRESOLVED); what is not evidenced and what would settle it (INFERENCE, hedged, with the question). The word "nonconformity" does not appear: a potential issue is a question for the reviewer, and the conclusion is theirs.

## Refusals you will meet, and what they mean

| refusal | it is telling you |
| --- | --- |
| knowledge evidence bears on a proposition about the target | the source said organisations do X, and you recorded that this one does; record the expectation apart and look for the target's own evidence |
| an answer claim states an unsupported proposition as a fact | absence of evidence became a conclusion; ask for the evidence, or say it is not established |
| a question is answered by a proposition nothing bears on | you settled applicability or a claim by assumption; obtain the evidence or leave it open |
| an answer claim states a person's word as a fact | an interview or a declaration became evidence of performance; say it is claimed |
| a resolution picks one side of a conflict | two documents disagree and you chose the more official one; write the refined proposition that reconciles them, or leave the conflict open |

## Success criterion

The review preparation succeeds when the reviewer finds the questions, the evidence gaps, the contradictions and the unsettled applicability before the review does. Fewer surprises, not more findings; better-prepared judgement, not an automated one.
