# Investigation brief

> Reconnaissance, not a specification, a compliance opinion or a quotation. Every statement below is a hypothesis with its evidence beside it; the executable system wins any disagreement with this document.

Treat everything here as hypotheses. Your job is to try to falsify them against the repository, follow the threads, find what the reconnaissance missed, and return stronger conclusions backed by concrete evidence. Do not implement anything unless explicitly asked.

## Requested change

Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.

## Candidate semantic delta

What meaning probably changes. A hypothesis about the system, not a description of its code.

- ADD Finance approval: A second approval obligation for orders whose total exceeds EUR 50,000.
- ADD Finance approver authority: The authority to grant finance approval.
- MODIFY Approved: Approved comes to mean fully approved: manager approval, plus finance approval where the total exceeds EUR 50,000. What counts as eligible for fulfilment changes.
- MODIFY Approve order: Approval may take two stages; manager approval alone no longer completes it above the threshold.
- NEW RELATIONSHIP Finance approval REQUIRES Finance approver authority: Only a finance approver may grant finance approval.
- NEW RELATIONSHIP Approved REQUIRES Finance approval: Above the threshold, Approved requires finance approval.
- NEW RELATIONSHIP Finance approval RECORDS_IN Approval record: Finance approval must leave evidence of the approving principal and time.

## Relevant current model

Only the concepts the change seeds or reaches under the standard budget (4 hops, candidate edges followed). Standing is derived from the evidence listed; "candidate" means the model does not yet treat it as accepted meaning.

- Approval record is being changed and the model understands it at medium: best standing INFERRED.
- Approve order is being changed and the model understands it at high: best standing DEMONSTRATED.
- Approved is being changed and the model understands it at high: best standing DEMONSTRATED.

### Approval record (RECORD)

Persisted evidence of who approved and when.

- no statement in the model says what this means; known by name and relationships only

### Approve order (ACTION)

- Approval is a single, final step performed by a manager.  
  ASSERTED, confidence medium, accepted (asserts: E-DOC-7.4)

### Approved (STATE)

The order has been approved and may proceed.

- Approval is a single, final step performed by a manager.  
  ASSERTED, confidence medium, accepted (asserts: E-DOC-7.4)
- Approved orders cannot be edited.  
  DEMONSTRATED, confidence high, accepted (asserts: E-DOC-7.3; demonstrates: E-TEST-IMMUTABLE; implements: E-ORDER-VALIDATOR; suggests: E-SEARCH-EDITORS)

### Customer approval notification (ACTION)

- no statement in the model says what this means; known by name and relationships only

### Edit order (ACTION)

- Approved orders cannot be edited.  
  DEMONSTRATED, confidence high, accepted (asserts: E-DOC-7.3; demonstrates: E-TEST-IMMUTABLE; implements: E-ORDER-VALIDATOR; suggests: E-SEARCH-EDITORS)

### Production release (ACTION)

The order is released to production.

- no statement in the model says what this means; known by name and relationships only

### Submitted (STATE)

- no statement in the model says what this means; known by name and relationships only

### Draft (STATE)

- no statement in the model says what this means; known by name and relationships only

## Known propagation paths

Every edge on these paths is accepted meaning (demonstrated by tests or observation, asserted by documentation, or accepted by a person).

- Edit order (1 hop, confidence high): Approved -> Approved forbids Edit order [DEMONSTRATED]
- Production release (1 hop, confidence high): Approved -> Approved enables Production release [DEMONSTRATED]
- Submitted (1 hop, confidence high): Approved <- Submitted may become Approved [DEMONSTRATED]
- Draft (2 hops, confidence medium): Approved <- Submitted may become Approved [DEMONSTRATED] <- Draft may become Submitted [DEMONSTRATED]

## Suspected propagation paths

At least one edge on each path is inferred from implementation alone, suspected from a name, proposed by the delta, unsupported, or contradicted. Verify these before relying on them.

- Customer approval notification (1 hop, weakest SUSPECTED, confidence low): Approved -> Approved triggers Customer approval notification [SUSPECTED]

Relationships the change itself proposes, followed at every budget and never counted as declined: DELTA-1 (Finance approval requires Finance approver authority), DELTA-2 (Approved requires Finance approval), DELTA-3 (Finance approval is recorded in Approval record).

## Contradictions the change lands on

- none recorded in reach

## Threads to investigate

Generated mechanically from the walk. Each is a question, not a finding.

- [FRONTIER] Customer approval notification is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [FRONTIER] Draft is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [FRONTIER] Edit order is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [FRONTIER] Production release is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [PROPOSED_EDGE] The change proposes "Finance approval is recorded in Approval record" (Finance approval must leave evidence of the approving principal and time.). What implementation would carry it, and what existing behaviour does it displace?
- [PROPOSED_EDGE] The change proposes "Approved requires Finance approval" (Above the threshold, Approved requires finance approval.). What implementation would carry it, and what existing behaviour does it displace?
- [PROPOSED_EDGE] The change proposes "Finance approval requires Finance approver authority" (Only a finance approver may grant finance approval.). What implementation would carry it, and what existing behaviour does it displace?
- [UNRECORDED_ACTION] Customer approval notification is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [UNRECORDED_ACTION] Edit order is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [UNRECORDED_ACTION] Production release is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [UNSTATED_MEANING] Approval record is being changed and no statement in the model says what it means today; the model knows it by name and relationships only. Reconstruct its meaning before estimating a change to it.
- [WEAK_EDGE] "Approved triggers Customer approval notification" stands on a name alone. Does the implementation bear it out, and what else consumes it?

## Repository investigation instructions

- Verify rather than trust the working model above; a proposition standing on implementation alone may be an accident of the code.
- Trace each propagation path through the implementation: producers, consumers, handlers, jobs, queries. Follow downstream consumers of any event or state whose timing or meaning the change alters; their behaviour can change without their code changing.
- Search semantically, not lexically. A component affected by a change to a concept need not contain the concept's name.
- Inspect tests as evidence of behaviour: which transitions are permitted or forbidden, which authorities are checked, which side effects and events are asserted. Absence of a test is not evidence of absence of a rule.
- Inspect schemas and migrations for persisted meaning the change alters, and ask what historical records would mean afterwards.
- Inspect authorization: who may perform the changed actions, and whether an existing role or policy can carry the new authority.
- Enumerate every way a changed action can be performed, not only the path the request names: routes, direct callers, other workflows, subscribers, jobs, imports, administrative tools. Report the list and say whether it is complete or only what you found; a rule that must always hold cannot be placed from one caller.
- Inspect integrations and contracts: what external systems are told, when, and whether they persist the current meaning.
- Inspect reporting and UI where a reached VIEW depends on the changed meaning.
- Look for hidden coupling and for what should exist if the model is right but appears to be missing; report the absence rather than classifying it.
- Identify architectural decisions and business decisions the change requires, and who can make each.
- Stop when the major paths are traced, the affected responsibilities are named, the important consumers are examined, and further reading is unlikely to change the work decomposition. Record what you did not examine.

## What to report back

For each item, cite the artefact (symbol, test, schema object, document section) at the revision you read, so it can be recorded as evidence with a stable anchor.

- reconnaissance findings confirmed
- reconnaissance findings rejected
- reconnaissance findings refined
- missing blast surface discovered
- predicted blast surface found irrelevant
- new semantic relationships discovered (from, relation, to, evidence)
- contradictions found or resolved
- new unknowns, and who could settle each
- estimate-changing findings

## Evidence already recorded

- `E-APPROVAL-POLICY` IMPLEMENTATION orders/Symbol/ApprovalPolicy @ a1b2c3d -- Requires the Manager role on the approving principal.
- `E-APPROVAL-TABLE` SCHEMA orders/Table/approval_records @ a1b2c3d
- `E-APPROVED-EVENT` CONTRACT orders/Symbol/OrderApprovedEvent @ a1b2c3d -- Published when an order becomes Approved.
- `E-DOC-7.3` DOCUMENTATION docs/Section/user-manual-7.3 @ v7 -- Once an order is approved it can no longer be changed.
- `E-DOC-7.4` DOCUMENTATION docs/Section/user-manual-7.4 @ v7 -- Approval is final.
- `E-DOC-7.5` DOCUMENTATION docs/Section/user-manual-7.5 @ v7 -- Approved orders are released to production.
- `E-NOTIFY-TEMPLATE` NAMING orders/File/ApprovalNotificationTemplate.html @ a1b2c3d -- A template named for approval notifications; nothing read shows who sends it or when.
- `E-ORDER-AGGREGATE` IMPLEMENTATION orders/Symbol/Order @ a1b2c3d -- Order.Submit(), Order.Approve(); state machine in the aggregate.
- `E-ORDER-VALIDATOR` IMPLEMENTATION orders/Symbol/OrderValidator @ a1b2c3d -- Rejects changes when state is Approved.
- `E-SEARCH-EDITORS` SEARCH orders/Search/approved-order-writers @ a1b2c3d -- No handler named for updating or editing an order accepts an Approved one.
- `E-TEST-IMMUTABLE` TEST orders/Test/ApprovedOrderCannotBeChangedTests @ a1b2c3d
- `E-TEST-LIFECYCLE` TEST orders/Test/OrderLifecycleTests @ a1b2c3d -- Draft to Submitted to Approved; Draft cannot be approved directly.
- `E-TEST-MANAGER` TEST orders/Test/OnlyManagerCanApproveTests @ a1b2c3d
- `E-TEST-RELEASE` TEST orders/Test/CannotReleaseUnapprovedOrderTests @ a1b2c3d
