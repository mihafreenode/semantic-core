# Discrepancy and interoperability-risk register

*Specification assurance*

Implementing a rental depot's web screens from a design kit and its implementation handoff (synthetic). Target edition: v3.

> What disagrees, what is missing and what may differ between conforming implementations. Derived from the assurance record; nothing in it is a decision unless the record holds a recorded acceptance, and nothing in it establishes conformance beyond the evidence it names. Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.

Derived findings are computed from the record (authority claims, keyword conventions, unmarked examples, edition changes, precedence, normative coverage, test coverage, conformance claims). Recorded findings were entered by the assessor and checked for the shape their kind requires.

## Candidate waits (advisory): a reviewer confirms each before it holds work

No candidate wait.

## Interoperability risks

None recorded.

## Warnings

| id | kind | defect in | origin | clauses | sources | interop risk | blocks | what it is |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D-CLAIM-kit | AUTHORITY_CLAIM_NOT_GRANTED | other source | derived | — | kit | no | — | "Screen design kit 1.0 and its implementation handoff" says of itself that it is normative (E-KIT-RANK), but no designation or grant from a normative source gives it that authority (held: INFORMATIVE). Treat what it says as informative material, not as the specification. |
| D-CONFORMANCE-CLAIM-1 | UNSUPPORTED_CONFORMANCE_CLAIM | specification | derived | REQ-A11Y | app | no | — | "The depot screens meet the accessibility requirement." is not supported: not observed for REQ-A11Y. |
| D-CONTRADICTED-KIT-ARCHIVE-NEW | CONTRADICTED_BY_EVIDENCE | other source | derived | KIT-ARCHIVE-NEW | kit | no | — | "KIT-ARCHIVE-NEW" asserts "At r412 the app has no archive screen.", which E-APP-ARCHIVE contradicts: The archive page exists at r412. Do not rely on this statement. |
| D-COVERAGE | NO_TEST_COVERAGE | specification | derived | ADR9-GRID, REQ-A11Y, REQ-RETURN | app-tests | no | — | 3 mandatory requirement(s) in the target edition have no test in the supplied suites (app-tests) on the same concern for the same party. A recorded test says a test exists, not that it passes. |
| D-INDICATIVE-adr-7 | INDICATIVE_READ_AS_BINDING | specification | derived | ADR7-REFETCH | adr-7 | no | — | 1 statement(s) in "ADR-7 Workspace change notices" carry no requirement keyword and are read as binding because the source is normative and states them as fact (ADR7-REFETCH). Whether each is mandatory or only a description is the assessor's reading. |
| D-INDICATIVE-adr-9 | INDICATIVE_READ_AS_BINDING | specification | derived | ADR9-GRID | adr-9 | no | — | 1 statement(s) in "ADR-9 Table component" carry no requirement keyword and are read as binding because the source is normative and states them as fact (ADR9-GRID). Whether each is mandatory or only a description is the assessor's reading. |
| D-NONORM-kit | NO_NORMATIVE_SOURCE | other source | derived | KIT-COUNT-HANDOFF, KIT-COUNT-README, KIT-PERF, KIT-PICKER, KIT-PROPOSED-GUARD, KIT-QUERY, KIT-RANK | kit | no | — | "Screen design kit 1.0 and its implementation handoff" is the only source on 6 concern(s) (authority.ranking, component.tenant-picker, kit.surface-count, query.return-condition, screen.archive-guard, timeline.performance). What it says there is its own choice, not a requirement, until a normative source or a recorded decision adopts it. |
| X-A11Y | UNVERIFIED_CLAIM | other source | recorded | KIT-A11Y-PASSED | kit | no | — | Gate G7 is marked passed with no accessibility run supplied. Requirements v3 make the checks mandatory; nothing shows they were run. |
| X-COUNT | INCONSISTENT | other source | recorded | KIT-COUNT-HANDOFF, KIT-COUNT-README | kit | no | — | The kit's README and its handoff disagree on how many surfaces it contains. Count from the surfaces themselves, not from either summary. |
| X-GRID | DEVIATES | other source | recorded | ADR9-GRID, KIT-GRID | adr-9, kit | no | — | The handoff adopts an open-source grid; accepted ADR-9 requires the depot grid component, which the app already uses. Build to ADR-9. |
| X-MANDATORY | STRENGTH_INFLATED | other source | recorded | KIT-ALL-MANDATORY, REQ-ARCHIVE | kit, requirements | no | — | The handoff makes every drawn surface mandatory, the archive included; requirements v3 make the archive optional and propose it for a later release. |
| X-NOTICE | DEVIATES | other source | recorded | ADR7-REFETCH, KIT-NOTICE | adr-7, kit | no | — | The kit draws a reload prompt with the other user's name; accepted ADR-7 requires an automatic refetch with no prompt. Build to ADR-7. |
| X-PERF | UNVERIFIED_CLAIM | other source | recorded | KIT-PERF | kit | no | — | A spike benchmark is stated as a product invariant; no test or measurement of the product supports it. Treat it as a design target, not a requirement or a fact. |
| X-QUERY | UNSUPPORTED_REFERENCE | other source | recorded | KIT-QUERY | kit | no | — | The handoff lists GetReturnConditionQuery as existing; the app source has no such query. It has to be built, or the handoff is wrong about what exists. |
| X-ROUTE | UNSUPPORTED_REFERENCE | other source | recorded | KIT-ROUTE | kit | no | — | The route the handoff gives for the return inspection screen does not exist in the app, and the requirements name no route. Decide the route (Q-ROUTE). |

---

Generated by .agents/skills/specification-assurance from a record with digest 6f1af2130353e70f. Where this document and the sources disagree, the sources win.

Rendered from model `6f1af2130353e70f9f56d6fb8455677bd8f4791cd5a2857fd9cd1de02fa696e5` by an unpinned semantic-core tree.
