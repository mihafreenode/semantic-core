# Implementation preflight

*Specification assurance*

Implementing a rental depot's web screens from a design kit and its implementation handoff (synthetic). Target edition: v3.

> What you can build now, what must wait, and why. Derived from the assurance record; nothing in it is a decision unless the record holds a recorded acceptance, and nothing in it establishes conformance beyond the evidence it names. Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.

## Summary

4 extracted clause(s) of the target edition are held by no candidate wait; 1 are named as candidate waits (advisory: an independent reviewer confirms or dismisses each); 1 decision(s) await their owners; 10 item(s) are not to be copied or relied on.

## Clauses no candidate wait holds

The extracted clauses of the target edition that no finding names as a candidate wait, as their sources state them, under the condition shown. This is a register of what was extracted, not a judgement that it is complete or correct; a warning beside a clause is worth reading.

| clause | what it says | binds | condition | anchor | warnings |
| --- | --- | --- | --- | --- | --- |
| ADR7-REFETCH | Accepted ADR-7 says that when another user changes the workspace, the screen refetches automatically and shows no reload prompt (stated as the decision, without a requirement keyword). | app | — | E-ADR7 (adr-7/Decision/text @ accepted) | D-INDICATIVE-adr-7, X-NOTICE |
| ADR9-GRID | Accepted ADR-9 says tables use the depot's own grid component (stated as the decision, without a requirement keyword). | app | — | E-ADR9 (adr-9/Decision/text @ accepted) | D-COVERAGE, D-INDICATIVE-adr-9, X-GRID |
| REQ-A11Y | Requirements v3 say every screen MUST pass the accessibility checks named in section 9. | app | — | E-REQ-A11Y (requirements/Section/9 @ v3) | D-CONFORMANCE-CLAIM-1, D-COVERAGE, X-A11Y |
| REQ-RETURN | Requirements v3 say an operator MUST be able to record a returned item's condition. | app | — | E-REQ-RETURN (requirements/Section/4.1 @ v3) | D-COVERAGE, X-ROUTE |

## Candidate waits (advisory; an independent reviewer confirms each)

Nothing in this section prevents implementation by itself. Each entry names a reason a clause may need to wait: an ambiguity, a contradiction or an open decision. Before any work is held, a reviewer independent of the assessment confirms or dismisses it against the source. In the evaluation, these were the conclusions most often wrong or unnecessary.

| clause | what it says | why it may wait |
| --- | --- | --- |
| REQ-ARCHIVE | Requirements v3 say a depot MAY offer an archive screen. | DEC-1: awaiting a decision |

## Do not copy or rely on

Where an SDK, example, reference, design or report disagrees with the specification or goes beyond it, follow the specification and do not take their behaviour as required. Items marked "in the specification" are defects or doubts in the normative text itself (a stale statement, an example that disagrees with its prose): report them to the text's owners.

- D-CLAIM-kit (AUTHORITY_CLAIM_NOT_GRANTED, in another source): "Screen design kit 1.0 and its implementation handoff" says of itself that it is normative (E-KIT-RANK), but no designation or grant from a normative source gives it that authority (held: INFORMATIVE). Treat what it says as informative material, not as the specification.
- D-CONTRADICTED-KIT-ARCHIVE-NEW (CONTRADICTED_BY_EVIDENCE, in another source): "KIT-ARCHIVE-NEW" asserts "At r412 the app has no archive screen.", which E-APP-ARCHIVE contradicts: The archive page exists at r412. Do not rely on this statement.
- X-A11Y (UNVERIFIED_CLAIM, in another source): Gate G7 is marked passed with no accessibility run supplied. Requirements v3 make the checks mandatory; nothing shows they were run.
- X-COUNT (INCONSISTENT, in another source): The kit's README and its handoff disagree on how many surfaces it contains. Count from the surfaces themselves, not from either summary.
- X-GRID (DEVIATES, in another source): The handoff adopts an open-source grid; accepted ADR-9 requires the depot grid component, which the app already uses. Build to ADR-9.
- X-MANDATORY (STRENGTH_INFLATED, in another source): The handoff makes every drawn surface mandatory, the archive included; requirements v3 make the archive optional and propose it for a later release.
- X-NOTICE (DEVIATES, in another source): The kit draws a reload prompt with the other user's name; accepted ADR-7 requires an automatic refetch with no prompt. Build to ADR-7.
- X-PERF (UNVERIFIED_CLAIM, in another source): A spike benchmark is stated as a product invariant; no test or measurement of the product supports it. Treat it as a design target, not a requirement or a fact.
- X-QUERY (UNSUPPORTED_REFERENCE, in another source): The handoff lists GetReturnConditionQuery as existing; the app source has no such query. It has to be built, or the handoff is wrong about what exists.
- X-ROUTE (UNSUPPORTED_REFERENCE, in another source): The route the handoff gives for the return inspection screen does not exist in the app, and the requirements name no route. Decide the route (Q-ROUTE).

## Decisions or assumptions that need approval

| decision | question | who settles it | status | recommendation (not a decision) | candidate wait for | concerns |
| --- | --- | --- | --- | --- | --- | --- |
| DEC-1 | Is the archive screen in scope for release 1, given that the requirements make it optional and propose it for later? | the product owner (a scope decision) | awaiting decision | Leave the archive out of release 1, as the requirements propose; the app already has an archive page that may be enough. | REQ-ARCHIVE | — |

## Interoperability risks

None recorded.

## Other warnings

- D-CONFORMANCE-CLAIM-1 (UNSUPPORTED_CONFORMANCE_CLAIM): "The depot screens meet the accessibility requirement." is not supported: not observed for REQ-A11Y.
- D-COVERAGE (NO_TEST_COVERAGE): 3 mandatory requirement(s) in the target edition have no test in the supplied suites (app-tests) on the same concern for the same party. A recorded test says a test exists, not that it passes.
- D-INDICATIVE-adr-7 (INDICATIVE_READ_AS_BINDING): 1 statement(s) in "ADR-7 Workspace change notices" carry no requirement keyword and are read as binding because the source is normative and states them as fact (ADR7-REFETCH). Whether each is mandatory or only a description is the assessor's reading.
- D-INDICATIVE-adr-9 (INDICATIVE_READ_AS_BINDING): 1 statement(s) in "ADR-9 Table component" carry no requirement keyword and are read as binding because the source is normative and states them as fact (ADR9-GRID). Whether each is mandatory or only a description is the assessor's reading.
- D-NONORM-kit (NO_NORMATIVE_SOURCE): "Screen design kit 1.0 and its implementation handoff" is the only source on 6 concern(s) (authority.ranking, component.tenant-picker, kit.surface-count, query.return-condition, screen.archive-guard, timeline.performance). What it says there is its own choice, not a requirement, until a normative source or a recorded decision adopts it.

## Proposed conformance checks

What evidence would establish bounded conformance for the clauses that are safe to implement, grouped by what they constrain. A passing suite establishes conformance for what it ran, in the environment it ran in; it does not establish universal correctness without a stated completeness assumption.

| clauses | check | what it can establish |
| --- | --- | --- |
| ADR7-REFETCH, REQ-RETURN | A test that drives one execution (under each clause's condition) and inspects the observable result. | A failing run shows a violation; passing runs show conformance for the inputs and environment run, nothing wider. |
| ADR9-GRID, REQ-A11Y | Inspect the artefact (schema validation, configuration or code review) (under each clause's condition). | Shows the artefact as built at that revision; not its behaviour at run time. |

## Evidence limitations

- Coverage: 5 clause(s) on 5 concern(s) were extracted from the target edition's normative sources. Anything those sources say that is not in the register was not assessed, and is neither safe nor blocked here.
- Not assessed: The kit's printed component sheets were not extracted; only its handoff, surface matrix, contracts and gates were read.
- A PASS or FAIL in an observation is the assessor's reading of the evidence it cites; the machinery checks whose evidence it is and at which revision, not what it says.
- 1 record(s) are reports or statements (TESTIMONY): they say what someone reported, not what was observed here: E-SCOPE.
- 4 record(s) are code or contracts that were read, not run: what they implement is inferred, not observed: E-APP-ARCHIVE, E-APP-GRID, E-APP-PICKER, E-APP-REFETCH.
- Open: Is the archive screen in scope for release 1, given that the requirements make it optional and propose it for later? (settled by: the product owner (a scope decision)).
- Open: Where does the return inspection screen live, since the route in the handoff does not exist? (settled by: the tech lead (a routing decision; requirements v3 name no route)).

---

Generated by .agents/skills/specification-assurance from a record with digest 6f1af2130353e70f. Where this document and the sources disagree, the sources win.

Rendered from model `6f1af2130353e70f9f56d6fb8455677bd8f4791cd5a2857fd9cd1de02fa696e5` by an unpinned semantic-core tree.
