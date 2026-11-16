# E. Conformance follow-up (optional)

Goal: for one implementation, which requirements are observed to hold, which are observed to fail, which are only implemented or only claimed, and which nothing has tested. Bounded to the version, environment and runs you have.

1. **Name the implementation**: a `sources` entry of role APPLICATION_CODE (or SDK, or a third-party host), and a `conformance` block with its `version`, its `environment` (browser, platform, configuration) and the `suites` whose runs exercise it.
2. **Map evidence to clauses.** For each requirement you can check, add an observation `{ clause, evidence, result, runs }`. The evidence's kind decides what it counts as:
   - **TEST or OBSERVATION** (a run, a log, a trace): observed. PASS is OBSERVED_CONFORMANCE; FAIL is OBSERVED_VIOLATION.
   - **IMPLEMENTATION, CONTRACT or SCHEMA** (code read): IMPLEMENTED_NOT_OBSERVED.
   - **DOCUMENTATION or TESTIMONY** (a claim, a report): CLAIMED_ONLY.
   - **No observation**: UNTESTED.
   - **A blocked requirement**: AMBIGUOUS_REQUIREMENT, whatever the evidence.
   - **A requirement that changes between editions**: EDITION_DEPENDENT.

   An ACROSS_RUNS requirement needs `runs` of at least 2.

   Evidence anchored in the specification's own text is refused: conformance is observed in the implementation. Run and code evidence must be from the target, anchored in the implementation or a named suite, at the implementation's version: a vendor's CI, the SDK's own tests or a run on your own machine are evidence about something else. PASS and FAIL are your reading of the evidence; quote the line that shows it in the evidence excerpt.
3. **Record conformance claims as claims**, with the clauses they cover. A claim with no requirement in its scope is not supported. A claim over "ALL" requirements needs a stated `completeness` assumption (why the evidence would cover everything). A claim covering an EVENTUAL requirement needs a stated bound. Without them the claim is refused or reported unsupported. A finite suite does not establish universal conformance.
4. **Render** `conformance.md` and read the claim verdicts. A supported claim is supported for that implementation, version and environment, and nothing wider.

Check:
- No requirement is reported as conforming on the strength of code read or a document.
- Every unsupported claim is in the discrepancy register.
- UNTESTED is as visible as OBSERVED_CONFORMANCE.
