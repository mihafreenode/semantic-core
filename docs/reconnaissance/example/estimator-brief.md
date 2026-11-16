# Estimator brief

> Reconnaissance, not a specification, a compliance opinion or a quotation. Every statement below is a hypothesis with its evidence beside it; the executable system wins any disagreement with this document.

## Requested change

Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.

## Summary

- Mechanical aggregate over 8 work items: 7-15 engineering-days, of which changing the system 6-13 engineering-days and verifying what must not change 1-2 engineering-days.
- Planning estimate: 6-11 engineering-days. Adjustment: W1, W3 and W8 substantially overlap: the domain change, its persistence and its tests are expected to land as one vertical change, and agent-assisted test generation has been fast here.
- Confidence: low (the weakest work item; the aggregate is no better than its weakest part).
- Low-confidence work: W5 (EXTERNAL_SYSTEM), W8 (RECONSTRUCTED_MODEL).
- Scenario "ERP contract must change": 10-20 engineering-days (base + 3-5 engineering-days).
- Scenario "ERP contract must change and historical orders must migrate": 12-24 engineering-days (base + 5-9 engineering-days).

## Current behaviour

What the model says the changed concepts mean today, with how well each statement stands.

### Approval record (RECORD)

Persisted evidence of who approved and when.

- An approval record stores exactly one approver.  
  INFERRED, confidence low, candidate (implements: E-APPROVER-COLUMN)

### Approve order (ACTION)

- Approval is a single, final step performed by a manager.  
  ASSERTED, confidence medium, accepted (asserts: E-DOC-7.4)

### Approved (STATE)

The order has been approved and may proceed.

- An administrator may modify an approved order.  
  INFERRED, confidence low, candidate (implements: E-ADMIN-UPDATE)
- Approval is a single, final step performed by a manager.  
  ASSERTED, confidence medium, accepted (asserts: E-DOC-7.4)
- Approved orders cannot be edited.  
  CONTRADICTED, confidence low, candidate (asserts: E-DOC-7.3; demonstrates: E-TEST-IMMUTABLE; implements: E-ORDER-VALIDATOR; suggests: E-SEARCH-EDITORS; contradicted by: E-ADMIN-UPDATE)

## Proposed semantic change

- ADD Finance approval: A second approval obligation for orders whose total exceeds EUR 50,000.
- ADD Finance approver authority: The authority to grant finance approval.
- MODIFY Approved: Approved comes to mean fully approved: manager approval, plus finance approval where the total exceeds EUR 50,000. What counts as eligible for fulfilment changes.
- MODIFY Approve order: Approval may take two stages; manager approval alone no longer completes it above the threshold.
- NEW RELATIONSHIP Finance approval REQUIRES Finance approver authority: Only a finance approver may grant finance approval.
- NEW RELATIONSHIP Approved REQUIRES Finance approval: Above the threshold, Approved requires finance approval.
- NEW RELATIONSHIP Finance approval RECORDS_IN Approval record: Finance approval must leave evidence of the approving principal and time.

## Blast surface

Meaning the change may reach, by kind, with the weakest edge on the path and the confidence a work item touching it may claim. A changed concept licenses what the model understands about it; a reached concept the weaker of its path and that understanding; an added concept is new meaning. A concept is contested when any edge by which it was reached is contradicted; a contradicted statement about it caps it at medium.

| Kind | Concept | Reached via | Weakest edge | Confidence |
| --- | --- | --- | --- | --- |
| RECORD | Approval record | changed directly | understood at best INFERRED | medium |
| ACTION | Approve order | changed directly | understood at best DEMONSTRATED | high |
| STATE | Approved | changed directly | understood at best DEMONSTRATED (part contradicted) | medium |
| OBLIGATION | Finance approval | added by the change | new meaning; nothing in the existing system constrains it | high |
| AUTHORITY | Finance approver authority | added by the change | new meaning; nothing in the existing system constrains it | high |
| ACTION | Customer approval notification | Approved -> Approved triggers Customer approval notification [INFERRED] | INFERRED | medium |
| ACTION | Edit order | Approved -> Approved forbids Edit order [CONTRADICTED] | CONTRADICTED (contested) | low |
| ACTION | Production release | Approved -> Approved enables Production release [DEMONSTRATED] | DEMONSTRATED | high |
| ACTION | ERP export | Approved -> Approved enables Production release [DEMONSTRATED] -> Production release triggers ERP export [INFERRED] | INFERRED | medium |
| ENTITY | Planning demand | Approved -> Approved enables Production release [DEMONSTRATED] -> Production release triggers Planning demand [INFERRED] | INFERRED | medium |
| EXTERNAL | ERP | Approved -> Approved enables Production release [DEMONSTRATED] -> Production release triggers ERP export [INFERRED] <- ERP reads ERP export [INFERRED] | INFERRED | medium |
| STATE | Submitted | Approved <- Submitted may become Approved [DEMONSTRATED] | DEMONSTRATED | high |
| STATE | Draft | Approved <- Submitted may become Approved [DEMONSTRATED] <- Draft may become Submitted [DEMONSTRATED] | DEMONSTRATED | medium |
| VIEW | Approval screen | Approve order <- Approval screen reads Approve order [INFERRED] | INFERRED | medium |
| VIEW | Outstanding orders report | Approved <- Outstanding orders report reads Approved [INFERRED] | INFERRED | medium |

Reached and nothing known downstream: Customer approval notification, Edit order, Draft, Planning demand.

## Work items

| Item | Title | Kind | Area | Estimate | Confidence | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| W1 | Define and implement multi-stage approval semantics | CHANGE | domain | 1.5-3 engineering-days | medium | - |
| W2 | Add finance approver authority | CHANGE | authorization | 0.5-1 engineering-days | high | - |
| W3 | Extend approval evidence to two approvers | CHANGE | persistence | 0.5-1.5 engineering-days | medium | W1 |
| W4 | Delay production release until final approval | CHANGE | fulfilment | 1-2 engineering-days | medium | W1 |
| W5 | Verify and adapt ERP export timing | CHANGE | integration | 1-3 engineering-days | low | W4 |
| W6 | Adapt reporting to the new meaning of Approved | CHANGE | reporting | 0.5-1 engineering-days | medium | W1 |
| W7 | Show and perform two-stage approval in the approval screen | CHANGE | ui | 1-1.5 engineering-days | medium | W1, W2 |
| W8 | Regression and workflow tests across approval, immutability and release | VERIFICATION | regression | 1-2 engineering-days | low | W1, W4 |
| | Changing the system | CHANGE | | 6-13 engineering-days | | |
| | Verifying what must not change | VERIFICATION | | 1-2 engineering-days | | |
| | **Mechanical aggregate** | | | **7-15 engineering-days** | low | |

Suggested order (dependencies respected): W1, W2, W3, W4, W5, W6, W7, W8.

Overlaps to review for double counting:

- W1 and W8 cite 2 of the same artefacts; one coherent change or two? Check for double counting. Shared: E-TEST-IMMUTABLE, E-TEST-LIFECYCLE.

### W1. Define and implement multi-stage approval semantics

Changes the system. Area: domain. Estimate: 1.5-3 engineering-days. Confidence: medium (evidence licenses up to medium).

Purpose: Approved changes meaning; the domain must say what fully approved is, when finance approval is owed, and preserve single-stage approval below the threshold.

Why this confidence: The aggregate and its tests are well understood; the threshold-crossing rule is undecided.
Uncertainty: REQUIREMENTS.

Impacts: Approved, Approve order, Finance approval.
Likely implementation: `E-ORDER-AGGREGATE`, `E-APPROVAL-POLICY`, `E-TEST-LIFECYCLE`, `E-TEST-IMMUTABLE`.
Rests on assumptions: A1 (Historical approved orders require no migration; they are treated as fully approved.).

Candidate acceptance implications (inferred unless the request stated them):

- Given an order at or below EUR 50,000, when manager approval is granted, then the order is Approved (inferred).
- Given an order above EUR 50,000, when manager approval is granted, then the order is not yet Approved (inferred).
- Given an order above EUR 50,000 with manager approval, when finance approval is granted, then the order is Approved (inferred).

Regression surface, must remain unchanged:

- Approval at or below the threshold remains single-stage.
- Draft cannot be approved directly.

Risks and unknowns:

- Unknown: what happens when an order total crosses EUR 50,000 after manager approval. A product decision; it may add a revocation path.

### W2. Add finance approver authority

Changes the system. Area: authorization. Estimate: 0.5-1 engineering-days. Confidence: high (evidence licenses up to high).

Purpose: A new authority must be enforced at the command boundary alongside the existing manager check.

Why this confidence: The existing policy and its tests show the pattern to extend.

Impacts: Finance approver authority, Finance approval.
Likely implementation: `E-APPROVAL-POLICY`, `E-TEST-MANAGER`.
Rests on assumptions: A2 (An existing Finance role can carry the finance approver authority.).

### W3. Extend approval evidence to two approvers

Changes the system. Area: persistence. Estimate: 0.5-1.5 engineering-days. Confidence: medium (evidence licenses up to medium).

Purpose: The approval record stores exactly one approver; finance approval must leave its own principal and time.

Why this confidence: The schema is known; whether an additive column or a stage table is right depends on W1.
Uncertainty: IMPLEMENTATION.

Impacts: Approval record, Finance approval.
Likely implementation: `E-APPROVAL-TABLE`, `E-APPROVER-COLUMN`.
Depends on: W1.
Rests on assumptions: A1 (Historical approved orders require no migration; they are treated as fully approved.).

Regression surface, must remain unchanged:

- Existing approval records remain readable.

### W4. Delay production release until final approval

Changes the system. Area: fulfilment. Estimate: 1-2 engineering-days. Confidence: medium (evidence licenses up to medium).

Purpose: The release handler consumes OrderApprovedEvent; if the event keeps its timing, orders above the threshold are released on manager approval alone.

Why this confidence: The event and handler are traced and tested; the planning demand creation is inferred from the handler alone.
Uncertainty: IMPLEMENTATION.

Impacts: Production release, Planning demand, Customer approval notification.
Likely implementation: `E-APPROVED-EVENT`, `E-RELEASE-HANDLER`, `E-TEST-RELEASE`, `E-NOTIFY-HANDLER`.
Depends on: W1.

Regression surface, must remain unchanged:

- Production release still occurs automatically after final approval.
- Customer notification still goes out once, on final approval.

Risks and unknowns:

- Behavioural impact without code change: every consumer of OrderApprovedEvent changes behaviour if the event moves.

### W5. Verify and adapt ERP export timing

Changes the system. Area: integration. Estimate: 1-3 engineering-days. Confidence: low (evidence licenses up to medium).

Purpose: Export follows release; if release moves, export moves. Whether the ERP tolerates that, or needs an intermediate state, is unverified.

Why this confidence: The internal path is known; the external contract has not been verified.
Uncertainty: EXTERNAL_SYSTEM.

Impacts: ERP export, ERP.
Likely implementation: `E-ERP-JOB`, `E-ERP-CONTRACT`.
Depends on: W4.
Rests on assumptions: A3 (The ERP receives only the final approval and its contract needs no change.).

Risks and unknowns:

- The ERP integration guide documents no reversal; an order exported before finance approval may be irreversible.

### W6. Adapt reporting to the new meaning of Approved

Changes the system. Area: reporting. Estimate: 0.5-1 engineering-days. Confidence: medium (evidence licenses up to medium).

Purpose: The outstanding orders report counts Approved orders awaiting release; orders awaiting finance approval need a place in it.

Why this confidence: One query is known to read the state; other readers may exist.
Uncertainty: RECONSTRUCTED_MODEL.

Impacts: Outstanding orders report.
Likely implementation: `E-REPORT-QUERY`.
Depends on: W1.
Rests on assumptions: A1 (Historical approved orders require no migration; they are treated as fully approved.).

Regression surface, must remain unchanged:

- Historical report figures keep their meaning.

### W7. Show and perform two-stage approval in the approval screen

Changes the system. Area: ui. Estimate: 1-1.5 engineering-days. Confidence: medium (evidence licenses up to medium).

Purpose: The screen offers one Approve action and shows one approver.

Why this confidence: A single screen, read once; agent-assisted UI work has been cheap in this environment.

Impacts: Approval screen, Approve order.
Likely implementation: `E-APPROVAL-PAGE`.
Depends on: W1, W2.
Rests on assumptions: A4 (No mobile or third-party client consumes the approval API contract.).

### W8. Regression and workflow tests across approval, immutability and release

Verifies what must not change. Area: regression. Estimate: 1-2 engineering-days. Confidence: low (evidence licenses up to low).

Purpose: The change touches behaviour that is heavily reused; the regression surface is larger than the new behaviour.

Why this confidence: One of the rules this item protects is contradicted by implementation evidence.
Uncertainty: RECONSTRUCTED_MODEL.

Impacts: Approved, Edit order, Production release.
Likely implementation: `E-TEST-LIFECYCLE`, `E-TEST-IMMUTABLE`, `E-TEST-RELEASE`, `E-ADMIN-UPDATE`.
Depends on: W1, W4.

Regression surface, must remain unchanged:

- Approved-order immutability remains as documented and tested.
- Release eligibility below the threshold is unchanged.

Risks and unknowns:

- The administration endpoint contradicts the immutability rule; until that is resolved the regression surface for immutability is uncertain.

## Assumptions

- A1: Historical approved orders require no migration; they are treated as fully approved.
  - if false: A meaning-changing migration of approval_records and a reporting rule for pre-change orders.
  - adds if false: 2-4 engineering-days (Meaning-changing migration of approval records and a reporting rule for pre-change orders.)
  - settled by: product owner
  - work items resting on it: W1, W3, W6
- A2: An existing Finance role can carry the finance approver authority.
  - if false: A new role, its administration and its tests.
  - settled by: identity administrator
  - work items resting on it: W2
- A3: The ERP receives only the final approval and its contract needs no change.
  - if false: A new approval or release message and reversal handling for orders already exported.
  - adds if false: 3-5 engineering-days (A new approval or release message to the ERP and its contract tests.)
  - settled by: ERP integration owner, with the vendor's integration guide
  - work items resting on it: W5
- A4: No mobile or third-party client consumes the approval API contract.
  - if false: Contract versioning and a deprecation window.
  - settled by: senior engineer
  - work items resting on it: W7

## Scenarios

- S1 ERP contract must change: 10-20 engineering-days = base 7-15 engineering-days + 3-5 engineering-days; assumptions failing: A3
- S2 ERP contract must change and historical orders must migrate: 12-24 engineering-days = base 7-15 engineering-days + 5-9 engineering-days; assumptions failing: A3, A1

## Contradictions in reach

- C-1: "Approved orders cannot be edited." versus "An administrator may modify an approved order.". Documentation and tests say approved orders are immutable; the administration endpoint appears able to modify one. A credible estimate for work touching this may need the contradiction resolved first.
- P-APPROVED-1 "Approved orders cannot be edited." is CONTRADICTED: supported by E-DOC-7.3, E-ORDER-VALIDATOR, E-SEARCH-EDITORS, E-TEST-IMMUTABLE, contradicted by E-ADMIN-UPDATE. Work touching Approved, Edit order is capped until this is refined.
- P-APPROVED-2 "Approved forbids Edit order" is CONTRADICTED: supported by E-ORDER-VALIDATOR, E-TEST-IMMUTABLE, contradicted by E-ADMIN-UPDATE. Work touching Approved, Edit order is capped until this is refined.

## Unknowns

- [CONTRADICTION] "Approved orders cannot be edited." and "An administrator may modify an approved order." cannot both hold as stated (Documentation and tests say approved orders are immutable; the administration endpoint appears able to modify one.). Is this a privileged exception, a defect, or a reconstruction that is too broad? The change reaches it.
- [FRONTIER] Customer approval notification is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [FRONTIER] Draft is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [FRONTIER] Edit order is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [FRONTIER] Planning demand is reached and the model records nothing downstream of it. What consumes it: events, jobs, reports, exports, notifications?
- [PROPOSED_EDGE] The change proposes "Finance approval is recorded in Approval record" (Finance approval must leave evidence of the approving principal and time.). What implementation would carry it, and what existing behaviour does it displace?
- [PROPOSED_EDGE] The change proposes "Approved requires Finance approval" (Above the threshold, Approved requires finance approval.). What implementation would carry it, and what existing behaviour does it displace?
- [PROPOSED_EDGE] The change proposes "Finance approval requires Finance approver authority" (Only a finance approver may grant finance approval.). What implementation would carry it, and what existing behaviour does it displace?
- [UNRECORDED_ACTION] Customer approval notification is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [UNRECORDED_ACTION] Edit order is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [UNRECORDED_ACTION] ERP export is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [UNRECORDED_ACTION] Production release is an action in reach and the model shows nothing recording it. Incomplete investigation, no audit evidence, or intentional?
- [WEAK_EDGE] "Approval screen reads Approve order" stands on implementation artefacts alone; nothing states or tests it. Does the implementation bear it out, and what else consumes it?
- [WEAK_EDGE] "Outstanding orders report reads Approved" stands on implementation artefacts alone; nothing states or tests it. Does the implementation bear it out, and what else consumes it?
- [WEAK_EDGE] "Approved triggers Customer approval notification" stands on implementation artefacts alone; nothing states or tests it. Does the implementation bear it out, and what else consumes it?
- [WEAK_EDGE] "Approved forbids Edit order" stands contradicted. Does the implementation bear it out, and what else consumes it?
- [WEAK_EDGE] "ERP reads ERP export" stands on implementation artefacts alone; nothing states or tests it. Does the implementation bear it out, and what else consumes it?
- [WEAK_EDGE] "Production release triggers ERP export" stands on implementation artefacts alone; nothing states or tests it. Does the implementation bear it out, and what else consumes it?
- [WEAK_EDGE] "Production release triggers Planning demand" stands on implementation artefacts alone; nothing states or tests it. Does the implementation bear it out, and what else consumes it?

## Why each work item exists

The chain from estimate to request. A number without this chain is a number.

### Why W1 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Semantic delta: MODIFY Approved: Approved comes to mean fully approved: manager approval, plus finance approval where the total exceeds EUR 50,000. What counts as eligible for fulfilment changes. The model understands it at medium (best standing DEMONSTRATED, part of it contradicted).
- Semantic delta: MODIFY Approve order: Approval may take two stages; manager approval alone no longer completes it above the threshold. The model understands it at high (best standing DEMONSTRATED).
- Semantic delta: ADD Finance approval: A second approval obligation for orders whose total exceeds EUR 50,000.
- Work item: Define and implement multi-stage approval semantics
- Estimate: 1.5-3 engineering-days, confidence medium. The aggregate and its tests are well understood; the threshold-crossing rule is undecided.

### Why W2 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Semantic delta: ADD Finance approver authority: The authority to grant finance approval.
- Semantic delta: ADD Finance approval: A second approval obligation for orders whose total exceeds EUR 50,000.
- Work item: Add finance approver authority
- Estimate: 0.5-1 engineering-days, confidence high. The existing policy and its tests show the pattern to extend.

### Why W3 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Semantic delta: ADD Finance approval: A second approval obligation for orders whose total exceeds EUR 50,000.
- Work item: Extend approval evidence to two approvers
- Estimate: 0.5-1.5 engineering-days, confidence medium. The schema is known; whether an additive column or a stage table is right depends on W1.

### Why W4 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Propagation to Production release (confidence high):
  - Approved enables Production release [DEMONSTRATED, accepted] evidence: E-APPROVED-EVENT, E-DOC-7.5, E-RELEASE-HANDLER, E-TEST-RELEASE
- Propagation to Planning demand (confidence medium):
  - Approved enables Production release [DEMONSTRATED, accepted] evidence: E-APPROVED-EVENT, E-DOC-7.5, E-RELEASE-HANDLER, E-TEST-RELEASE
  - Production release triggers Planning demand [INFERRED, candidate] evidence: E-RELEASE-HANDLER
- Propagation to Customer approval notification (confidence medium):
  - Approved triggers Customer approval notification [INFERRED, candidate] evidence: E-NOTIFY-HANDLER, E-NOTIFY-TEMPLATE
- Work item: Delay production release until final approval
- Estimate: 1-2 engineering-days, confidence medium. The event and handler are traced and tested; the planning demand creation is inferred from the handler alone.

### Why W5 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Propagation to ERP export (confidence medium):
  - Approved enables Production release [DEMONSTRATED, accepted] evidence: E-APPROVED-EVENT, E-DOC-7.5, E-RELEASE-HANDLER, E-TEST-RELEASE
  - Production release triggers ERP export [INFERRED, candidate] evidence: E-ERP-JOB, E-RELEASE-HANDLER
- Propagation to ERP (confidence medium):
  - Approved enables Production release [DEMONSTRATED, accepted] evidence: E-APPROVED-EVENT, E-DOC-7.5, E-RELEASE-HANDLER, E-TEST-RELEASE
  - Production release triggers ERP export [INFERRED, candidate] evidence: E-ERP-JOB, E-RELEASE-HANDLER
  - ERP reads ERP export [INFERRED, candidate] evidence: E-ERP-CONTRACT
- Work item: Verify and adapt ERP export timing
- Estimate: 1-3 engineering-days, confidence low. The internal path is known; the external contract has not been verified.

### Why W6 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Propagation to Outstanding orders report (confidence medium):
  - Outstanding orders report reads Approved [INFERRED, candidate] evidence: E-REPORT-QUERY
- Work item: Adapt reporting to the new meaning of Approved
- Estimate: 0.5-1 engineering-days, confidence medium. One query is known to read the state; other readers may exist.

### Why W7 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Propagation to Approval screen (confidence medium):
  - Approval screen reads Approve order [INFERRED, candidate] evidence: E-APPROVAL-PAGE
- Semantic delta: MODIFY Approve order: Approval may take two stages; manager approval alone no longer completes it above the threshold. The model understands it at high (best standing DEMONSTRATED).
- Work item: Show and perform two-stage approval in the approval screen
- Estimate: 1-1.5 engineering-days, confidence medium. A single screen, read once; agent-assisted UI work has been cheap in this environment.

### Why W8 exists

- Requested change: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
- Semantic delta: MODIFY Approved: Approved comes to mean fully approved: manager approval, plus finance approval where the total exceeds EUR 50,000. What counts as eligible for fulfilment changes. The model understands it at medium (best standing DEMONSTRATED, part of it contradicted).
- Propagation to Edit order (confidence low, contested):
  - Approved forbids Edit order [CONTRADICTED, candidate] evidence: E-ADMIN-UPDATE, E-ORDER-VALIDATOR, E-TEST-IMMUTABLE
- Propagation to Production release (confidence high):
  - Approved enables Production release [DEMONSTRATED, accepted] evidence: E-APPROVED-EVENT, E-DOC-7.5, E-RELEASE-HANDLER, E-TEST-RELEASE
- Work item: Regression and workflow tests across approval, immutability and release
- Estimate: 1-2 engineering-days, confidence low. One of the rules this item protects is contradicted by implementation evidence.

## Evidence

- `E-ADMIN-UPDATE` IMPLEMENTATION orders/Symbol/AdminOrderController.Update @ a1b2c3d -- Updates order fields without consulting OrderValidator.
- `E-APPROVAL-PAGE` IMPLEMENTATION orders/Symbol/ApprovalPage @ a1b2c3d -- Single Approve button; shows approver and time from the approval record.
- `E-APPROVAL-POLICY` IMPLEMENTATION orders/Symbol/ApprovalPolicy @ a1b2c3d -- Requires the Manager role on the approving principal.
- `E-APPROVAL-TABLE` SCHEMA orders/Table/approval_records @ a1b2c3d
- `E-APPROVED-EVENT` CONTRACT orders/Symbol/OrderApprovedEvent @ a1b2c3d -- Published when an order becomes Approved.
- `E-APPROVER-COLUMN` SCHEMA orders/Column/approval_records.approver_id @ a1b2c3d -- NOT NULL, single column; no approval stage or sequence.
- `E-DOC-7.3` DOCUMENTATION docs/Section/user-manual-7.3 @ v7 -- Once an order is approved it can no longer be changed.
- `E-DOC-7.4` DOCUMENTATION docs/Section/user-manual-7.4 @ v7 -- Approval is final.
- `E-DOC-7.5` DOCUMENTATION docs/Section/user-manual-7.5 @ v7 -- Approved orders are released to production.
- `E-ERP-CONTRACT` CONTRACT erp/Operation/PostSalesOrder @ 2024-11 -- Accepts a sales order with status; reversal semantics not documented.
- `E-ERP-JOB` IMPLEMENTATION orders/Symbol/ErpExportJob @ a1b2c3d -- Posts the sales order to the ERP after release.
- `E-NOTIFY-HANDLER` IMPLEMENTATION orders/Symbol/CustomerNotificationHandler @ a1b2c3d -- Handles OrderApprovedEvent; emails the customer.
- `E-NOTIFY-TEMPLATE` NAMING orders/File/ApprovalNotificationTemplate.html @ a1b2c3d -- A template named for approval notifications; nothing read shows who sends it or when.
- `E-ORDER-AGGREGATE` IMPLEMENTATION orders/Symbol/Order @ a1b2c3d -- Order.Submit(), Order.Approve(); state machine in the aggregate.
- `E-ORDER-VALIDATOR` IMPLEMENTATION orders/Symbol/OrderValidator @ a1b2c3d -- Rejects changes when state is Approved.
- `E-RELEASE-HANDLER` IMPLEMENTATION orders/Symbol/ProductionReleaseHandler @ a1b2c3d -- Handles OrderApprovedEvent; creates a PlanningDemand; enqueues ErpExportJob.
- `E-REPORT-QUERY` IMPLEMENTATION orders/Symbol/OutstandingOrdersQuery @ a1b2c3d -- WHERE state = 'Approved' AND released_at IS NULL
- `E-SEARCH-EDITORS` SEARCH orders/Search/approved-order-writers @ a1b2c3d -- No handler named for updating or editing an order accepts an Approved one.
- `E-TEST-IMMUTABLE` TEST orders/Test/ApprovedOrderCannotBeChangedTests @ a1b2c3d
- `E-TEST-LIFECYCLE` TEST orders/Test/OrderLifecycleTests @ a1b2c3d -- Draft to Submitted to Approved; Draft cannot be approved directly.
- `E-TEST-MANAGER` TEST orders/Test/OnlyManagerCanApproveTests @ a1b2c3d
- `E-TEST-RELEASE` TEST orders/Test/CannotReleaseUnapprovedOrderTests @ a1b2c3d
