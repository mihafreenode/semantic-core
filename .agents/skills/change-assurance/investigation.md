# Pre-review investigation

Use authorised, isolated checks. Start with the intended change and existing evidence at the relevant revision. Keep a runnable trace of what bears on the review decision.

The implementing agent does this before handing off. Focus on the strongest reason the patch might still be wrong. A useful observation can fit in one sentence.

## Start with the candidate

Identify the diff and relevant revision or working state. Read the actual assertions and run the relevant checks when feasible. Ask what could be wrong even if they pass. Reuse an adequate check when it answers that question. A copy edit can end here. For a material risk, run the smallest additional experiment likely to expose it. If blocked, say what prevented execution and how to settle it.

## Find the claim worth challenging

Write one sentence a stakeholder could dispute. Under which starting conditions and inputs must what observable result follow? What must stay unchanged (the frame), for whom, and at which moments? Name the basis for the expectation. If two readings imply different results, give the smallest example separating them and identify who can decide. Keep checking what they share.

If the risk is a requirement nobody thought to write, [compare how another implementation handles the same task](../reconnaissance/examples/comparing-implementations.md) when useful. Bring back the smallest scenario and the question it raises. Justify any proposed requirement separately.

If a change relies on a rule inferred from existing behaviour, [choose an observation that could overturn it](../reconnaissance/examples/choosing-an-observation.md). Replay earlier cases after each revision and report any lost coverage. Reserve a fresh case for a claim about unseen inputs.

Spend effort where an error would matter or be hard to undo or see. For a local reversible edit, an existing focused check and a sentence about its reach may suffice. A change to a shared invariant, durable effect or poorly understood boundary deserves a deliberate attempt to break it. Choose the cheapest observation that would change the decision. Stop when the residual risk is clear and the next check would add little, or record what prevents the next useful check.

## Try to defeat your own account

Pick a stated premise and look for the unspoken one doing the work. What does the fixture make impossible? What would someone outside the model see? Negate a premise with a legal input or history. Keep speculative inputs out of the handoff unless there is evidence callers can supply them or the boundary itself is disputed. Label an out-of-contract stress probe separately. Check that the observation would actually distinguish the behaviours. Save the smallest failing case with a runnable command or exact replay steps, including any inline probe. Challenge a proposed fix with the opposite failure. After repair, rerun it alongside a nearby valid control.

Follow effects across boundaries where relevant. Observe intermediate states, allowed and refused lifecycle transitions, overlapping operations, retries, interrupted writes, restart and eventual progress. Include unintended effects such as a changed neighbour, a duplicate notification or a stalled reader. A clean final snapshot can hide all three.

Use [Choosing a check](checks.md) when the technique or stopping point is unclear. Prefer a repeatable check for a precise claim. Seek an independent investigation for ambiguous intent, omitted observers or high-consequence modelling choices. Give the investigator raw inputs before your diagnosis. Compare assumptions and evidence paths. Two reviewers using the same fixture, specification or generated oracle can miss the same defect. Find a differently grounded observation or leave that premise open. A proof still relies on the model, assumptions and mapping to running code.


## Make the observation credible

Match the probe to the doubt. For a rewrite, compare with a simpler independent calculation at the points a caller observes. For a suspiciously green suite, perturb one meaningful boundary in a disposable copy and see whether the intended assertion fails. For a short protocol, enumerate legal transitions or failure cuts against a small invariant. State the bounds, check that the risky state was reached and tie any model result back to a real trace. Use [the technique guide](checks.md) for alternatives. No quota of techniques, mutants or runs.

Separate an implementation defect from a bad expectation or harness. Where authorised, show the failure on the old candidate, fix it, then repeat the decisive check on the final candidate. Recheck affected claims after any further edit. Leave unresolved intent to its owner. Never mutate the user's checkout for an experiment or exercise live side effects without authority.

## Decide what to keep

Work inline or in isolated scratch space outside the tracked tree. Do not add a dependency, permanent model, log directory or assurance report by default. Keep a small deterministic regression in the existing suite when it would catch a real recurrence at reasonable cost.

Before dropping a probe, ask which plausible future regression the remaining suite would miss. For a meaningful gap, try one targeted mutation or boundary example. Keep the smallest check that distinguishes it, even when the current patch is correct. If a compact property test protects a family of failures better, keep it. File count alone is a poor measure of clutter. A reference implementation earns a permanent home with an ongoing consumer and a maintenance case.

Make important findings reproducible from the PR. Prefer an existing test path and command, a minimal input with expected and observed results, or a compact generator recipe with domain, oracle and seed if relevant. If that is insufficient, use an authorised durable evidence location or narrow the claim. A local scratch path is useless to another reviewer.

Inspect the final diff and untracked files. Remove only your own disposable outputs. Return to the PR with the most consequential result, its limits and any remaining decision. Do not attach the investigation diary.
