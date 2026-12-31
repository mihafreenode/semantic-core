# Choosing a check

Start with the plausible mistake and an observation that would expose it. Choose one useful discriminator before adding tools.

| Doubt | Try | Challenge the check |
| --- | --- | --- |
| A rewrite changed unchanged behaviour | Differential testing on identical inputs against the prior version or a simple reference. Isolate intentional differences first. | Both may inherit the same mistake. Compare an independently justified example. |
| A boundary or history breaks an invariant | Property-based testing with valid generators and shrinking. Record seed, generator version and minimal input. Enumerate small finite spaces directly. | Show the generator reaches the risky region and the premise actually holds in some runs. |
| Exact answers are expensive | Metamorphic testing. Transform an input and predict how the result must relate, such as permuting an unordered collection. | Justify the relation. A constant result can pass permutation tests. Add a known nonconstant pair. |
| The suite could miss a specific fault | Mutation testing in isolation. Introduce a plausible small error and see whether the intended assertion fails. | A surviving edit may be equivalent or unreachable. A compile failure tells little about detection. |
| Order, recovery or visibility matters | Replay the same commands on an executable model and the implementation. Compare effects at each observable step. Generate counterexamples by varying cut points and legal schedules. | Check which steps the model merges or excludes. Replay a minimal trace on the real boundary when safe. A simulation cannot establish storage guarantees. |
| An invariant spans many interacting paths | Consider formal methods when consequences warrant the cost. Model check a bounded state space or prove an invariant from initial states through every transition. | Record bounds, environment, fairness for progress, proof obligations and omissions. Check reachability of antecedents and try weakening a guard. Validate the abstraction against an external observation. |

Preserve the counterexample even when the expected result turns out to be wrong. Record who corrected the expectation and what needs to be rerun.
