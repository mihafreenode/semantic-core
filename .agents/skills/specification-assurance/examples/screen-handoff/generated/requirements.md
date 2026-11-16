# Requirement register

*Specification assurance*

Implementing a rental depot's web screens from a design kit and its implementation handoff (synthetic). Target edition: v3.

> Every clause the record holds, as its source states it. Derived from the assurance record; nothing in it is a decision unless the record holds a recorded acceptance, and nothing in it establishes conformance beyond the evidence it names. Candidate waits (blocked clauses and waiting cases) are advisory and need an independent reviewer's confirmation; they never prevent implementation by themselves. This is not a conformance oracle and not an implementation gate.

Classification: REQUIREMENT, RECOMMENDATION and OPTION come only from a source holding normative authority. MUST, MUST_NOT, SHALL, SHALL_NOT and INDICATIVE (a binding statement without a keyword) read as REQUIREMENT. An example is ILLUSTRATIVE unless its source declares examples normative. NOT_NORMATIVE marks what an SDK, reference, design or vendor says; SILENCE records that a searched text says nothing on a matter; AMBIGUOUS, that the obligation cannot be read from the words.

## v3 (target)

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| REQ-A11Y | screen.accessibility | requirements | PROSE | MUST | REQUIREMENT | app | STATIC | — | — | E-REQ-A11Y (requirements/Section/9 @ v3) | ASSERTED, TARGET |
| REQ-ARCHIVE | screen.archive | requirements | PROSE | MAY | OPTION | app | STATIC | — | proposed for a later release | E-REQ-ARCHIVE (requirements/Section/6.3 @ v3) | ASSERTED, TARGET |
| REQ-RETURN | screen.return-inspection | requirements | PROSE | MUST | REQUIREMENT | app | SINGLE_RUN | — | — | E-REQ-RETURN (requirements/Section/4.1 @ v3) | ASSERTED, TARGET |

- REQ-A11Y: Requirements v3 say every screen MUST pass the accessibility checks named in section 9.
- REQ-ARCHIVE: Requirements v3 say a depot MAY offer an archive screen.
- REQ-RETURN: Requirements v3 say an operator MUST be able to record a returned item's condition.

## (unversioned)

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ADR7-REFETCH | workspace.change-notice | adr-7 | DECISION | INDICATIVE | REQUIREMENT | app | SINGLE_RUN | — | — | E-ADR7 (adr-7/Decision/text @ accepted) | ASSERTED, UNRESOLVED |
| ADR9-GRID | table.component | adr-9 | DECISION | INDICATIVE | REQUIREMENT | app | STATIC | — | — | E-ADR9 (adr-9/Decision/text @ accepted) | ASSERTED, UNRESOLVED |

- ADR7-REFETCH: Accepted ADR-7 says that when another user changes the workspace, the screen refetches automatically and shows no reload prompt (stated as the decision, without a requirement keyword).
- ADR9-GRID: Accepted ADR-9 says tables use the depot's own grid component (stated as the decision, without a requirement keyword).

## 1.0

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| KIT-A11Y-PASSED | screen.accessibility | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-A11Y (kit/Doc/verification-gates:L71 @ 1.0) | ASSERTED, TARGET |
| KIT-ALL-MANDATORY | screen.archive | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-MANDATORY (kit/Doc/handoff:L120 @ 1.0) | ASSERTED, TARGET |
| KIT-ARCHIVE-NEW | screen.archive | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-ARCHIVE-NEW (kit/Doc/surface-matrix:L77 @ 1.0) | ASSERTED, TARGET |
| KIT-COUNT-HANDOFF | kit.surface-count | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-COUNT-HANDOFF (kit/Doc/handoff:L3 @ 1.0) | ASSERTED, UNRESOLVED |
| KIT-COUNT-README | kit.surface-count | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-COUNT-README (kit/Doc/README:L5 @ 1.0) | ASSERTED, UNRESOLVED |
| KIT-GRID | table.component | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-GRID (kit/Doc/handoff:L88 @ 1.0) | ASSERTED, UNRESOLVED |
| KIT-NOTICE | workspace.change-notice | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | SINGLE_RUN | — | — | E-KIT-NOTICE (kit/Screen/workspace-banner:L129-130 @ 1.0) | ASSERTED, UNRESOLVED |
| KIT-PERF | timeline.performance | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | SINGLE_RUN | — | — | E-KIT-PERF (kit/Doc/timeline-contract:L18 @ 1.0) | ASSERTED, TARGET |
| KIT-PICKER | component.tenant-picker | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-PICKER (kit/Doc/surface-matrix:L12 @ 1.0) | ASSERTED, TARGET |
| KIT-PROPOSED-GUARD | screen.archive-guard | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-GUARD (kit/Doc/surface-matrix:L80 @ 1.0) | ASSERTED, TARGET |
| KIT-QUERY | query.return-condition | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-QUERY (kit/Doc/surface-matrix:L57 @ 1.0) | ASSERTED, TARGET |
| KIT-RANK | authority.ranking | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-RANK (kit/Doc/handoff:L9-14 @ 1.0) | ASSERTED, TARGET |
| KIT-ROUTE | screen.return-inspection | kit | DESIGN | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-KIT-ROUTE (kit/Doc/surface-matrix:L42 @ 1.0) | ASSERTED, TARGET |

- KIT-A11Y-PASSED: The handoff marks accessibility gate G7 as passed.
- KIT-ALL-MANDATORY: The handoff says every drawn surface, the archive included, is mandatory for the release.
- KIT-ARCHIVE-NEW: The handoff says the archive screen is a new surface with no existing implementation.
- KIT-COUNT-HANDOFF: The handoff says the kit has 60 surfaces.
- KIT-COUNT-README: The kit's README says the kit has 71 surfaces.
- KIT-GRID: The handoff says tables use an open-source grid library.
- KIT-NOTICE: The kit draws the workspace change as a banner with a Reload button and the other user's name.
- KIT-PERF: The handoff states that the timeline renders 5,000 rows in under 3 ms, as a product invariant.
- KIT-PICKER: The handoff says the screens use the existing TenantPicker component.
- KIT-PROPOSED-GUARD: The handoff proposes an archive guard component, labelled Proposed.
- KIT-QUERY: The handoff lists a query GetReturnConditionQuery as existing.
- KIT-RANK: The handoff ranks the design kit first, as the semantic authority above the requirements and the ADRs.
- KIT-ROUTE: The handoff says the return inspection screen lives at /rentals/{id}/inspection.

## r412

| id | concern | source | form | as written | classification | binds | scope | condition | variation | anchor | standing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| APP-ARCHIVE | screen.archive | app | CODE | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-APP-ARCHIVE (app/Source/pages.archive.tsx:L1 @ r412) | INFERRED, TARGET |
| APP-GRID | table.component | app | CODE | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-APP-GRID (app/Source/tables.tsx:L10 @ r412) | INFERRED, TARGET |
| APP-PICKER | component.tenant-picker | app | CODE | DESCRIPTIVE | NOT_NORMATIVE | — | STATIC | — | — | E-APP-PICKER (app/Source/tenant-picker.tsx:L1 @ r412) | INFERRED, TARGET |
| APP-REFETCH | workspace.change-notice | app | CODE | DESCRIPTIVE | NOT_NORMATIVE | — | SINGLE_RUN | — | — | E-APP-REFETCH (app/Source/workspace-hub.ts:L40-55 @ r412) | INFERRED, TARGET |
| T-NOTICE | workspace.change-notice | app-tests | TEST | DESCRIPTIVE | NOT_NORMATIVE | app | SINGLE_RUN | — | — | E-T-NOTICE (app-tests/Run/ci-r412:workspace-refetch @ r412) | DEMONSTRATED, TARGET |

- APP-ARCHIVE: The app at r412 already has an archive page.
- APP-GRID: The app at r412 renders its tables with the depot grid component.
- APP-PICKER: The app at r412 has a TenantPicker component.
- APP-REFETCH: The app at r412 refetches the workspace when another user changes it.
- T-NOTICE: The app's CI run at r412 passed a test that changes the workspace as another user and checks the screen refetched without a prompt.

---

Generated by .agents/skills/specification-assurance from a record with digest 6f1af2130353e70f. Where this document and the sources disagree, the sources win.

Rendered from model `6f1af2130353e70f9f56d6fb8455677bd8f4791cd5a2857fd9cd1de02fa696e5` by an unpinned semantic-core tree.
