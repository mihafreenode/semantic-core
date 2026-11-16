---
name: specification-assurance
description: Use before an engineer or coding agent implements a specification, protocol, standard, API contract, design handoff or set of requirements, to find out what is authoritative, what is ambiguous or contradictory, what SDKs, reference implementations, examples and tests actually demonstrate, which permitted differences create interoperability risk, and which clauses may need to wait (as advisory candidates for a reviewer). Produces an authority map, a requirement register, a discrepancy and risk register, an implementation preflight and, when an implementation exists, a conformance report. Works with whatever inputs exist; never treats a source as normative because it calls itself a reference or a source of truth.
---

# Specification assurance

Before you build to a specification, find out what you can rely on. This skill reads the specification and everything around it (schemas, SDKs, reference implementations, examples, tests, vendor documents, issue reports, designs, decision records, your own code) and tells you, with a source anchor for every statement:

- which sources govern, for which edition, and which only claim to;
- what each clause requires, how strongly, of whom, under what condition, and whether it constrains one execution, several, or eventual behaviour;
- where examples, SDKs, reference hosts or designs contradict or go beyond the specification;
- which differences the specification permits and which of those will bite when your implementation meets someone else's;
- **which clauses may need to wait for a clarification or a decision**, as advisory candidates for an independent reviewer. A candidate concerns one clause, never the rest of the specification.

It prepares an implementer; it never certifies. A passing test suite is evidence about what it ran, nothing wider, and a recommendation in the report is never a decision.

**It judges only what you extract.** The machinery classifies, compares and blocks the clauses in the record; a concern you never recorded is neither safe nor blocked, and a defect in a reference implementation that no clause touches goes unseen. Its evaluation (`evaluation/README.md`) found a plain broad investigation of the same material wider, and the skill sharper on authority, editions, decisions and evidence limits. So: read broadly first (the whole target edition at heading level, the reference implementation's handling of every normative concern, its security-relevant defaults), then record. The preflight states how much was extracted and lists what you name in `notAssessed`.

## The frozen contract (2026-10-10)

The skill is frozen with a narrower claim than it was built to make. The claim was adopted **after** three blind evaluation rounds whose pre-registered criteria it did not meet; the criteria, the failures and the negative results are kept as they were in `evaluation/README.md`. The machinery carries the contract as `CONTRACT` and prints it on every document.

What it claims, because it held in all three rounds:

- **authority and provenance structure**: which sources are designated or granted, which only claim, and the anchor of every statement;
- **decision ownership**: open decisions with who settles them, recommendations kept apart from decisions;
- **evidence limitations**: what was read, run, not obtained and not assessed;
- **the do-not-copy classification**: where an SDK, example, reference, design or report disagrees with or goes beyond the normative text.

What it does not claim:

- **Waiting conclusions are not established.** Every blocked clause and every waiting case is an **advisory candidate**: an independent reviewer confirms or dismisses it against the source before any work is held, and none of them prevents implementation by itself. These were the conclusions most often wrong or unnecessary.
- **The register of other clauses is not a safety judgement.** The clauses no candidate names are listed as extracted, not as complete or correct.
- **It is not a conformance oracle and not an implementation gate.**
- **A structurally valid record can still hold fabricated authority.** The machinery checks that a designation, grant or precedence has the right shape and rests on the right party's record, not that any source actually states it. In the evaluation, an assessor recorded a precedence no source states in order to silence findings. The reviewer checks every designation, grant and precedence against its passage.

Changing anything frozen (`machinery/`, `method.md`, `workflows/`, the template, the worked examples, the tests and mutations) needs a new evaluation recorded beside the old ones. Never reinterpret the old ones.

## When this applies

- You are about to implement, port or integrate against a specification, an RFC, a standard, a vendor contract, an OpenAPI or schema definition, a design handoff, or written requirements, and there is more than one source to reconcile (text and SDK, stable and draft, design and decision records, spec and reference implementation).
- You have an implementation and want to know which requirements it is observed to meet, which it violates, and which nothing has tested.
- Not for understanding an existing system from its own code (`reconnaissance`), for modelling a new domain (`semantic-modeling`), or for preparing an assurance review of an organisation (`audit`).

## Load order

1. This file.
2. `method.md`: the rules, the vocabulary of the record, what is derived for you and what is yours to judge.
3. One workflow at a time, in order: `workflows/a-authority.md`, `workflows/b-requirements.md`, `workflows/c-discrepancies.md`, `workflows/d-preflight.md`, and `workflows/e-conformance.md` only when an implementation exists.
4. `templates/assurance.template.json` to start a record; `examples/panel-extension/` and `examples/screen-handoff/` once each for a complete record and its generated artifacts. Both are synthetic. `evaluation/README.md` says how the skill was evaluated and where it is weak.
5. `.agents/skills/inquiry/method.md` when you need the underlying inquiry rules (parties, scopes, standings, questions). The assurance record *is* an inquiry record plus an overlay; nothing here replaces the inquiry.

## Five rules that override everything else in this skill

**Authority is designated or granted, never claimed.** The implementer designates which source governs (an asker-party record: the team's scope note, a contract, a ticket). A designated normative source can grant authority to another (a standard naming its normative schema; a specification naming a reference implementation, which grants reference status, not normative status). A repository README that says "reference implementation", or a types file that says "source of truth", is a claim: recorded, reported, never obeyed.

**An example is not a requirement.** Examples, samples, tutorials and screenshots are illustrations unless their source says examples are normative. An illustration that disagrees with the prose is listed under "do not copy", as a defect in the specification to report to its owners; the prose proceeds. Where the prose itself cannot be read, record an AMBIGUITY with the question. Where the source declares its examples normative, a disagreeing example is a CONTRADICTION and both wait.

**Do not assume keyword semantics nobody declared.** If a specification uses MUST and SHOULD and neither it nor a governing text states how they are to be read, the skill reads them in their usual sense and says that this is an assumption. Record the absence as a search, never as a guess. Normative text that binds without keywords (a decision record, a file format: "the header is 16 bytes") is recorded as INDICATIVE, read as a requirement, and reported as read that way.

**Proceed with what is clear; a wait is a candidate.** Every clause is judged on its own. A finding that names a clause in its `blocks`, or a waiting case, makes that clause a candidate wait for a reviewer to confirm. Everything else in the target edition is listed in the register with the warnings that concern it. Never present part of a specification, let alone all of it, as blocked.

**Never promote a recommendation into a decision.** Decisions that someone with standing must take are recorded as questions with a proposition that would record the decision. Only a recorded `Acceptance` (method CONFIRMED) by the asker's side or the target's side decides, and a decided decision releases only its own blocks and the findings it names as `settles`. A resolution of a contradiction, or an answer to an ambiguity, releases nothing until the specification's side accepts or states it. Your recommendation is printed beside it as a recommendation.

## Commands

```bash
node .agents/skills/specification-assurance/tools/assure.mjs validate <assurance.json>
node .agents/skills/specification-assurance/tools/assure.mjs render <assurance.json> --out <dir> [--as markdown|html]
node .agents/skills/specification-assurance/tools/assure.mjs example        # the worked examples' generated artifacts are current
```

`render` writes `authority.md`, `requirements.md`, `discrepancies.md`, `preflight.md`, `conformance.md` (when the record has an implementation) and `assurance.json` (every derived value, as data). In a project that pins semantic-core as a subdirectory, prefix the paths with `semantic-core/`; paths are resolved from where you run the command. Every refusal is a sentence that says what to record instead.

## What to hand to whom

The **preflight** is the deliverable for the engineer: the clauses as extracted, the candidate waits and their reasons, what not to copy, what to decide and who decides it, the interoperability risks, the checks that would give bounded conformance evidence, and the limits of what was read. Hand the candidate waits, with the registers, to an independent reviewer who did not make the assessment. Hand the record (`assurance.json` input) to whoever reviews the assessment, with its designations, grants and precedence to check against their passages. Keep the material confidential where it is: this skill writes nothing about the specification it was used on back into semantic-core.

## Success criterion

The assessment succeeds when an implementer, before writing code, knows which sources govern and which only claim to, which example or reference behaviour they must not copy, which questions to ask whom, what the assessment did not read, and which candidate waits a reviewer must look at, and every one of those statements points at the passage it rests on. Fewer, grounded warnings beat many; a finding with no anchor is not a finding.
