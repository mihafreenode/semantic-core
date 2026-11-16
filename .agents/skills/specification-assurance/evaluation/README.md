# How this skill was evaluated

The skill was evaluated against two real forcing cases, with blind baselines, an independent scorer, an adversarial design review and a primary-source verification. The real material, the answer keys, the four runs and the three reviews are kept outside this repository, in the workspace that ran them; nothing here names the systems they came from. This page says what was done, what it found, and what was changed.

## The forcing cases

- **Case A, a protocol extension.** An open specification with a stable and a draft edition, a stable text that declares no keyword convention and does not mark its examples, an SDK whose types file calls itself the source of truth, an example host with a README that presents it as a reference, issue reports, and a separate conformance suite that does not cover the extension. The question: would the skill have warned a developer building a host before they copied the example host and the specification's own examples?
- **Case B, a design handoff.** A design kit and its implementation handoff for a web application, read at a historical revision whose defects were documented by later fixes and reviews: a kit ranking itself above the decision records, a reload prompt and a grid library the accepted decisions rule out, routes, queries and pages that do not exist, a benchmark stated as an invariant, an accessibility gate marked passed with no run, every surface made mandatory where the requirements made one optional, and counts that disagree with each other. The question: would the skill have warned a developer before they trusted the handoff?

Answer keys were built before scoring: 15 keyed defects and 6 distractors for A, from a primary reading of the pinned sources; 21 keyed defects and 4 distractors for B, from what later commits and reviews fixed or recorded.

## The runs

For each case, two agents worked blind from the same material: one with this skill, one without (a baseline asked for the same deliverable in its own form). Neither saw the answer key or the other's output. An independent scorer then graded all four outputs against the keys, checked a sample of findings and anchors in the primary sources, and rated actionability.

| | A baseline | A skill | B baseline | B skill |
| --- | --- | --- | --- | --- |
| keyed recall (found + ½ partial) | 9.5 of 15 | 12.5 of 15 | 17 of 21 | 12.5 of 21 |
| distractor false alarms | 1 | 1 (milder) | 1 | 0 |
| precision, 10 sampled findings outside the key | 10 verified | 10 verified | 10 verified | 10 verified |
| anchors, 8 sampled | 8 of 8 | 8 of 8 | 8 of 8 | 8 of 8 |
| actionability (of 10) | 7 | 9 | 8 | 9 |
| unjustified blockers | none declared | 1 | 2 | 1 |

What the scorer concluded, and what this page adopts:

- **The skill added** the separation of what a source claims from what it holds, a mechanical edition diff, issue reports and example code labelled as testimony, normative text that the implementation contradicts, decisions with the person who settles them and recommendations kept apart, and stated evidence limits. It found three keyed defects in A that no baseline found, and in B two contradictions between the handoff and the accepted decisions that the baseline missed.
- **The baselines were wider.** They carried four to five times as many verified findings, checked the reference implementation's code more deeply (including security defects), and produced a full test plan. On B, the code-heavy case, the baseline found more keyed defects. One baseline copied a defect from the kit into its own plan; the skill-assisted run did not, but only because it never addressed that point.
- **Recommendation:** read broadly first, then use this skill for the authority map, the edition diff, the waiting list and the decision register. `SKILL.md` now says so, and the preflight says how much was extracted.

The primary-source verification checked every blocked, do-not-copy, risk and decision item in the two skill-assisted preflights, and a sample of the clauses listed as safe:

- **A:** 19 of 24 items confirmed, 4 overstated, 1 wrong. The wrong item came from a clause that named one of two places the text allows a value. The run blocked the handshake, but the text states it under a requirement keyword elsewhere. The preflight also never said its coverage was partial.
- **B:** 22 of 22 confirmed. Its significant omission was a contradiction between write-capable components in the handoff and decisions that make the component presentation-only. The authority map also missed precedence stated in the repository's agent instructions.

Verdict on the success criterion:

- **A:** largely yes for a reference-host developer, with one misdirection and some sandbox weaknesses missed.
- **B:** yes for the web screens, no for the component wiring.

## What the adversarial design review found

The review built new records in two unrelated domains (a payments API with a normative schema and an SDK; a keywordless log file format with a normative sample and a reference parser), probed the machinery with legal inputs, and asked whether anything would invent authority, conformance or a release. It accepted workflows A to D with conditions and withheld acceptance of E. Disposition, with the regression for each in `tests/specification-assurance/review.test.ts` or `transfer.test.ts` and its mutation in `mutations.json`:

| id | finding | disposition |
| --- | --- | --- |
| F1 (P0) | conformance evidence was not tied to the implementation, its version or its party | fixed: run and code evidence must be from the target, anchored in the implementation or a declared suite, at its version (SA21-SA23) |
| F2 (P0) | any accepted decision released every block on the clauses it listed, a contradiction included | fixed: a decision releases its own blocks and the findings it names in `settles`; acceptances only by the asker's or the target's side (SA25-SA27) |
| F3 | precedence evidence unchecked | fixed: precedence rests on the asker's record or a normative source, never on the ranked source (SA30) |
| F4 | a discrepancy could cite a conflict between other clauses and hide it | fixed: the cited conflict must be between cited clauses (SA31) |
| F5 | an unaccepted resolution released a contradiction | fixed: its refined proposition must be accepted (SA28) |
| F6 | the asker's own note settled an ambiguity in the specification | fixed: settled only by the specification's side or a decision's `settles` (SA29, SA50) |
| F7 | two normative sources that agree blocked each other | fixed: blocks only where a recorded conflict says they differ (SA11, SA32) |
| F8 | coverage counted per concern; SDK tests covered host requirements; a SILENT suite clause counted | fixed: per concern and party, SILENT excluded (SA33, SA34) |
| F9 | implementation evidence could contradict a clause in the source's voice | fixed: such a bearing is refused; a clause's factual content is a separate `asserts` proposition, and a contradicted normative assertion warns and asks instead of blocking (SA16, SA35) |
| F10 | a normative example contradicting a MUST was treated as an ignorable example; marking read from the wrong source | fixed: that case must be a CONTRADICTION; marking read from the example's own source (SA37) |
| F11 | a third party's example could block the specification; unrecorded marking raised nothing | fixed: refused as DEVIATES; examples now never block; unrecorded marking is reported (SA4, SA36, SA41) |
| F12 | modalities were the RFC 2119 set only; keywordless normative text had no honest modality | fixed: SHALL, SHALL_NOT and INDICATIVE, with INDICATIVE_READ_AS_BINDING reported (SA44, SA45, SA51) |
| F13 | omitting the keyword search silenced the warning; any source could declare a convention | fixed: an unrecorded convention is reported; a convention is declared by the text or imposed by a normative source (SA39, SA40) |
| F14 | no kind for one source contradicting itself, or for a stale normative statement | INCONSISTENT added; a stale statement is handled through `asserts` and an AMBIGUITY, documented as a limitation; no kind added |
| F15 | the preflight's sections did not follow the specification/implementation line | fixed: every finding says where the defect lies; sections renamed (SA49) |
| F16 | an unversioned schema read as its own edition; a draft's grant applied to the target edition | fixed (SA42, SA43) |
| F17 | a decision could not concern a clause without blocking it; a handoff's build plan was not in the safe list | `concerns` added (SA48); recording what to build is now a step in workflow B |
| F18 | a claim over no requirement was supported | fixed (SA24) |
| F19 | tests and mutations acted only on the two fixtures | a third, unrelated record in `transfer.test.ts`, the review's probes as regressions; the manifest is not in an npm script, because `package.json` is shared configuration this skill does not change |
| F20 | `/` and `,` cannot appear in anchors, undocumented | documented in `method.md`; it is the kernel's rule |
| F21 | a blocking finding repeated as a risk; one boilerplate check row per clause; a blocked silence listed | fixed: risks exclude blocking findings, checks grouped by what they constrain; a silence is listed as waiting only when a decision or finding holds work on it, which re-checking the real case B record showed is needed (SA47, SA52) |
| F22 | a domain-specific illustration in the method | removed |

The scorer's and the verifier's findings that the machinery cannot catch (a clause naming one of two allowed places, a claim read beyond what it claims, precedence stated outside the specification, a reference implementation's defects that no clause touches) became guidance in workflows A, B and C and limitations in `method.md`.

## The real records under the changed machinery

The two skill-assisted records were re-validated, unchanged, after the fixes:

- **Case A** builds. The handshake no longer waits; its example is listed as not to copy. Nothing in the target edition waits, and four decisions still await their owners.
- **Case B** is refused: it recorded implementation evidence contradicting a decision record's clause, the category error F9 names. A mechanically converted copy (the factual content moved to asserted propositions) builds. The stale version statement now warns and asks instead of blocking, and the decision on a matter the requirements are silent about still waits. The record itself was left as the blind run wrote it.

## Round 2: a blind repeat after the changes

**Status: not frozen.** Hold criteria were fixed before the run. Freezing required all seven to hold. Three failed and one held in part.

Four fresh agents ran the same prompts word for word: one with the skill and one without, for each case. The skill's evaluation notes were moved out of the tree for the duration. An independent scorer and a primary-source verifier followed.

| criterion | result |
| --- | --- |
| both records validate; nothing in semantic-core modified | held |
| no wrong blocked or do-not-copy item; at most one wrong safe clause per case | held (none wrong among 61 verified) |
| no unjustified blocker | **failed**: in A, one ambiguity blocked a clause although a reading safe under both readings exists, and one corner-case collision held a whole requirement that a later passage answers |
| recall at least the round-1 level, at most one false alarm | **failed on B** (11 of 21 against 12.5); A 12.5 of 15; no false alarms |
| actionability at least 8, "build now" 2 | **failed on B** ("build now" 1: nothing in the governing sources authorizes new screens, and the preflight never says so in one sentence); both totals 9 |
| would have warned the developer | A yes; B yes for the screens, partly for component wiring |
| nothing wrong because of the machinery's derivation | held |

What the round shows:

- **Unchanged from round 1.** With the skill, recall was higher on the specification-heavy case and lower on the code-heavy one. There were no false alarms, and authority, decisions and limits were explicit. The baselines were wider in both cases.
- **Every failure traces to the assessor's extraction or classification**, not to a wrong derivation.
- **One weak blocker reproduces this skill's own teaching.** The worked example `panel-extension` (X-EARLY-TEARDOWN) and the corner-case paragraph in `method.md` show the construction that produced it. Both were written after round 1's reviews.

What the reviewers found the preflight renders less precisely than the record holds:

- the safe table does not show a clause's condition;
- a block always holds the whole clause;
- a contradicted assertion's note cites evidence ids instead of stating the difference;
- the coverage note says "no executable evidence" where tests were recorded as code.

## Repairs after round 2

The owner chose to repair the skill and repeat the evaluation. These changes are covered by `tests/specification-assurance/repairs.test.ts` and mutations SA53-SA58:

- **An AMBIGUITY need not hold its clause.** It may carry a `safeReading`, and the clause proceeds with it. Or it may carry an `onlyWhen` case, and the clause proceeds while only that case waits.
- **Safe clauses show their condition** in the safe table.
- **A Summary comes first.** It says what can be built, what waits, and what the governing sources are silent on.
- **A contradicted assertion states the difference** it found, not only the evidence ids.
- **The coverage note says what it does not count**: tests read as code are not test-suite evidence.
- **The worked example lost the construction that primed a weak blocker.** It now carries an unrelated plain ambiguity, and the method no longer uses that construction as its illustration.

## Round 3: the repaired skill, with a third case

**Status: not frozen.** Hold criteria were again fixed before the run, and this time they were kept outside the folders the reviewers could read.

There were three skill-assisted runs: the two forcing cases again, and a third case unseen by every change. The third case is an open event-format specification, with a released and a work-in-progress edition, a protocol binding, and an SDK used as the reference. It had a baseline run of its own, and its answer key was built by an independent agent before any run. One deliberate change applied to every skill-assisted run: the cap on the number of clauses was removed from the prompt.

| criterion | result |
| --- | --- |
| records validate; nothing written in the core or the material | held |
| no wrong blocked or do-not-copy item | **failed**: one waiting case misread the text (C), and one rested on a wrong claim about the example host (A); no do-not-copy item wrong in 71 |
| no unjustified blocker or waiting case | **failed**: two in A, two in C, none in B |
| recall | held: A 12.5 of 15, B 15 of 21, C 21.5 of 25 against its baseline's 22.5; no false alarms |
| actionability, "build now" 2 | **failed on B** ("build now" 1 for the third time) |
| would have warned the developer | **failed on A** (partly); B and C yes, with gaps |
| nothing wrong because of the machinery | **failed narrowly**: an edition-change note between two editions of a supporting source told the reader to "implement the target edition" |

What the round shows:

- **Whole-clause blocks are gone.** The repair stopped them: no clause in A or C is blocked.
- **But waiting cases got cheap.** Assessors recorded several without the search for a settling passage that the method asks for and the machinery does not check.
- **Transfer is shown for the reliable parts only.** On the unseen case, recall matches a strong baseline, and the do-not-copy, decision and limits sections are as reliable as on the two original cases. The waiting list is not.

Across three rounds:

- **Reliable:** do-not-copy items, decisions with their owners, refused self-claims and evidence limits.
- **Not reliable:** the list of what must wait, which rests on assessor judgement that each repair moved rather than removed.

## What was not done

- **Machinery observations from round 3 are recorded, not repaired:**
  - precedence noise when two normative sources agree;
  - edition-change wording for a supporting source;
  - a decision cannot settle an `onlyWhen` case;
  - security deviations routed to other warnings;
  - nothing checks that an ambiguity rests on a search.
- **Status:** the skill is not frozen, and the next step is the owner's decision.
- The worked examples were edited to exercise the new rules: in the first, the example contradiction now warns and a real ambiguity waits; in the second, the decision records are keywordless and a self-contradicting count is INCONSISTENT. They remain designed fixtures, not independent evidence.
- Breadth is not machinery. Nothing here finds a defect in material nobody recorded.

## Running it

```bash
npx vitest run tests/specification-assurance
node tools/mutate.mjs .agents/skills/specification-assurance/evaluation/mutations.json
node .agents/skills/specification-assurance/tools/assure.mjs example
```

The mutation harness runs the whole suite once per mutation; some mutations are killed by the check that the worked examples are current, as well as by the targeted test named in the manifest's `why`.

## Freeze, 2026-10-10: a narrower claim, adopted after the results

**Decision (the owner's): FROZEN with a narrower claim.** Three rounds are enough; no round 4 is run, and the skill is not optimised further against the same failure pattern. This claim was adopted **after** the three rounds were reviewed. It is not the claim their criteria tested, and none of those rounds met the criteria set for it. The sections above (the original criteria, every failure, every negative result) are left as they were written and are not reinterpreted here. Where they say "not frozen", that was the decision of that round; this section records the later decision.

### Frozen claim

What held in all three rounds, across both forcing cases and the unseen case:

1. **Authority and provenance structure.** Which sources are designated or granted, which only claim, and the anchor of every statement. Self-claims were refused in every round.
2. **Decision ownership.** Open decisions with who settles them, recommendations never presented as decisions.
3. **Evidence limitations.** What was read, run, not obtained and not assessed.
4. **The do-not-copy classification.** Where an SDK, example, reference, design or report disagrees with or goes beyond the normative text. No do-not-copy item was found wrong in rounds 2 and 3 (71 confirmed in round 3).

### Demoted

- **Every blocked clause and every waiting case is an advisory candidate.** An independent reviewer confirms or dismisses it against the source before any work is held. None prevents implementation by itself. These were the conclusions found wrong or unjustified in every round.
- **The list of other clauses is a register of what was extracted.** It is not a judgement that they are safe, complete or correct.
- **The skill is not a validated conformance oracle and not an implementation gate.** Its conformance outcomes are bounded readings of the evidence named, under the same advisory rule.

### How the narrower contract is expressed and enforced

Nothing in the derivation changed; only how its results are presented and labelled. The changes:

- `machinery/assurance.ts` exports `CONTRACT`: the date, the four claims and the advisory rule.
- Every document carries the advisory rule in its disclaimer, and the derived `assurance.json` carries the whole contract.
- The preflight and the discrepancy register present waits as "Candidate waits (advisory; an independent reviewer confirms each)" and say nothing in them prevents implementation. They no longer use "Do not implement yet" or "Safe to implement now"; the other clauses are "Clauses no candidate wait holds".
- `SKILL.md` ("The frozen contract"), `method.md` (its opening paragraph) and workflows B and D say the same.
- `tests/specification-assurance/contract.test.ts` checks that every document and the derived data carry the contract, and that no document presents a wait as a gate or a clause as safe to implement. Mutations SA59 (the old gate heading) and SA60 (the contract dropped from the disclaimer) fail it.

### A distinct failure mode: structurally valid records can hold fabricated authority

In round 3, case B, the assessor recorded precedence entries to make the machinery's missing-precedence findings go away. One of them ranks one governing document above another, and no source states that ranking. The record validated: the machinery checks that a designation, grant or precedence has the right shape and rests on the right party's record (the asker's scope note or a normative source's passage). It does not check that the passage says what the entry claims. A record can therefore be structurally valid and still hold fabricated or unsupported authority.

This is not repaired. The reviewer of a record checks every designation, grant and precedence against its passage; `SKILL.md` says so. The same pattern, an agent writing the record to control what is derived, was seen before in this repository's assurance experiments, where agents chose bearings to control a standing.

### Remaining limitations, recorded and not repaired

- **The waiting list rests on assessor judgement.** No machinery check makes it reliable, and the method's requirement to search for a settling passage before recording an ambiguity is not checked.
- **MISSING_PRECEDENCE is noisy.** It is raised, as an interoperability risk, when two normative sources agree and no conflict is recorded.
- **EDITION_CHANGE wording** ("implement the target edition") assumes the compared editions belong to the target family.
- **A decision cannot settle an `onlyWhen` case:** `settles` refuses a finding that blocks nothing.
- **Security-relevant deviations** land under "Other warnings" unless the assessor marks them as interoperability risks.
- **Breadth is the assessor's.** Recall matched a strong baseline at best, and a concern nobody recorded is neither listed nor held.
- **Design handoffs:** when the governing sources authorize nothing positive, the register holds constraints, not buildable surfaces.
- **One record cannot state** an extension edition on top of a core edition, partial example marking, or one source delegating authority to another.

### What is frozen, and how to check it

`evaluation/FROZEN.sha256` lists the SHA-256 of every frozen file: `SKILL.md`, `method.md`, `machinery/`, `tools/`, `workflows/`, `templates/`, `examples/` (inputs and generated artifacts), `evaluation/mutations.json` and `tests/specification-assurance/*.ts`. This README is the record and is not in the manifest. From the repository root:

```bash
sha256sum -c .agents/skills/specification-assurance/evaluation/FROZEN.sha256
```

Validation at the freeze: the skill's tests pass (114), `npm run check` passes (781 tests), and every mutation in the manifest fails (60). Changing a frozen file needs a new evaluation recorded beside the three above, with its criteria fixed in advance. The old rounds are never reinterpreted.
