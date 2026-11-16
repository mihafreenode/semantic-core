---
name: inquiry
description: The shared method behind the rag and audit entry points. Use when a question is asked about a target Semantic Core has never seen (an independent corpus, supplied material about an organisation) and the answer must keep apart what the asker said, what Semantic Core knows about the domain, what the target's own material establishes, what was inferred, and what remains open; loaded by an entry point, not on its own.
---

# Semantic inquiry

Semantic Core knows the domain and has never seen the target. The asker supplies a question and some facts; knowledge supplies what the terms mean and what the sources expect; the target's own material is the only thing that establishes a fact about the target. The inquiry keeps those three apart from the first sentence to the last, and says which of them each sentence of the answer rests on.

This skill is loaded progressively: an entry point (`.agents/skills/rag/SKILL.md` or `.agents/skills/audit/SKILL.md`) sends you here; read `.agents/skills/semantic-modeling/core.md`, then `method.md`, then return to the entry point for what its purpose adds. The reconnaissance skill's `method.md` is not required, but its epistemics section is where the standings come from and is worth one reading.

## When this applies

- An entry point loaded it. The two so far: retrieval over an independent corpus (`rag`); examination of supplied material against an applicable body of expectations (`audit`).
- Not on its own for modelling meaning (`semantic-modeling`), for understanding an existing system from its own code and documentation (`reconnaissance`), or for laying out a repository's records (`repository-method`).

## Load order

1. `.agents/skills/semantic-modeling/core.md`: the principles. Always.
2. `method.md`: the loop, the two worlds and the boundary, the working model and how the drafted vocabularies map onto it, procedures, questions, the answer, correction, and what machinery does. Always.
3. The entry point's `SKILL.md` again, for what its purpose adds and nothing more.
4. `src/inquiry/inquiry.ts` when you need a field; `docs/inquiry/example/` for a complete worked input and output of each purpose.

## Four rules that override everything else in this skill

**Knowledge never establishes a fact about the target.** A catalog entry, a pack, a glossary or a precedent says what a term means or what a source expects. That the target contains, implements, supports, requires or follows any of it is established by the target's own material or by the asker, or it is your inference and is recorded as one. The machinery refuses knowledge evidence bearing on a proposition about the target; do not route around the refusal by anchoring knowledge under a target role.

**No third vocabulary.** The working model is the reconnaissance model: evidence anchored and dated, propositions, bearings, conflicts, resolutions, acceptances, standing derived and never written. The states the two purposes were first drafted with (stated, inferred, unknown, conflict, supported; expectation, claim, evidence, verify; supported, partially supported, not evidenced, needs verification, applicability unresolved) are read off standing, scope and grounding by the table in `method.md`. Do not write any of them as a field.

**A procedure has a purpose, and a claim has a grounding.** Every query or verification step names what it is for and why (`PURPOSES`), and the machinery refuses one whose purpose does not fit its referent. Every sentence of the answer cites one proposition; its grounding is derived, and a sentence resting on an inference, on a contradiction, on a person's word or on a name says so in its own words or is refused. More queries is not a plan; more knowledge is not an answer.

**The skill is portable and reveals nothing about where it was used.** It operates from the semantic-core tree it ships with and the evidence in the workspace where it is invoked, and from nothing else. Nothing about a target corpus or a reviewed organisation is written back into the skill, its examples or semantic-core's records; a finding about the method travels upstream as a neutral scenario and an open question. The material examined by an `audit` inquiry is confidential by default; a corpus retrieved over by a `rag` inquiry is too.

## Commands

```bash
node tools/inquiry.mjs validate <inquiry.json>                    # builds the record; every refusal is a sentence; prints groundings, open questions, superseded procedures
node tools/inquiry.mjs render <inquiry.json> [--as markdown|html]  # the inquiry document: understood, uncertain, done, found, disagreements, answer with grounding, trace
npm run inquiry                                                   # the two worked witnesses are current
```

**The rendered document is the deliverable for the engineer; the answer section is the deliverable for the asker.** The document carries the trace, the evidence by party, the open questions with who could settle them, and the plan with what each procedure yielded; hand it over whole to whoever will judge the work. To the asker, give the answer section's sentences and the open questions, and nothing the record does not support: a qualification that dies between the record and the reply is a claim the model does not make, made where the asker will act on it.
