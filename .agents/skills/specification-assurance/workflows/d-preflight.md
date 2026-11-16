# D. Implementation preflight

Goal: a short report an engineer who has never seen this skill can act on today.

1. **Record the decisions that are not yours to take.** These are questions whose answer is a choice by someone with standing: a product owner on scope, a tech lead on a route, an architect on behaviour the specification leaves silent. For each, add:
   - a `Question` with `settledBy` naming the role;
   - a TARGET proposition stating the decision as it would be recorded;
   - a `decisions` entry naming both, the clauses it holds (`blocks`), the clauses it bears on without holding (`concerns`), the blocking findings it would release once accepted (`settles`), and your `recommendation`.

   Do not add an `Acceptance`. Only the person with standing does that, and only an acceptance decides. An accepted decision releases its own blocks and the findings it names, nothing else.
2. **Render** and read `preflight.md` top to bottom, as the engineer will:
   - **Summary**: how much can be built now, what waits, what awaits a decision, and what the governing sources say nothing on. When they authorize nothing positive (a design nobody has scheduled), this is where the engineer reads it.
   - **Clauses no candidate wait holds**: target-edition clauses as extracted, each with its condition, its anchor and the warnings that concern it. A register, not a safety judgement.
   - **Candidate waits (advisory)**: clauses and cases a finding names as possibly needing to wait, with the reason quoted from the finding. An independent reviewer confirms or dismisses each against the source before any work is held.
   - **Do not copy or rely on**: where an SDK, example, reference, design or report disagrees with or goes beyond the specification, and where the specification's own examples or statements are wrong; each item says which.
   - **Decisions**: open questions with your recommendation printed as a recommendation.
   - **Interoperability risks**: permitted differences and de facto requirements to design for. A blocking finding is listed once, in the waiting list.
   - **Other warnings**: keyword convention, example marking, keywordless statements read as binding, precedence, editions, coverage.
   - **Proposed conformance checks**: one row per kind of constraint, naming the safe clauses it covers and what it can and cannot establish.
   - **Evidence limitations**: how much was extracted and what was not assessed, sources not read, reports not reproduced, code read and not run, open questions.
3. **Cut what does not help.** If a warning would not change what the engineer does, remove the discrepancy that produced it, or fold it into another. If a block is not justified by a passage, it is wrong: re-read C.
4. **Hand over the preflight**, the candidate waits to an independent reviewer, and the registers to whoever resolves the clarifications and decisions.

Check:
- Every line of the preflight points at a clause or a finding, and every clause at a passage.
- A reader can say, without asking you, what to build first and what to ask whom.
