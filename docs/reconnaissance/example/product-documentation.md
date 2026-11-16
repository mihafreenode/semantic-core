# Order approval

> Reconstructed understanding of an existing system, rendered from a working model with its evidence beside every statement. Not a specification. A statement marked settled was decided by a person with standing; every other statement stands on the evidence listed, and the executable system wins any disagreement with this page.

> Standing: DEMONSTRATED (a test or an observation shows it), ASSERTED (documentation says so), INFERRED (implementation, schema or contract alone), CLAIMED (a person's word alone), SUSPECTED (a name alone, a search by name, or a declaration nothing reaches), UNSUPPORTED (nothing bears on it), CONTRADICTED (evidence disagrees). Accepted means the model treats it as current meaning; candidate means it does not yet.

## Purpose

- Approve order (ACTION): no description recorded; known by its relationships and the statements below
- Approved (STATE): The order has been approved and may proceed.
- Approval record (RECORD): Persisted evidence of who approved and when.

## Concepts and terminology

How well each concept is understood is the best standing among everything the model holds about it, capped at medium when part of it is contradicted.

| Concept | Kind | Understood | Description |
| --- | --- | --- | --- |
| Approve order | ACTION | DEMONSTRATED, high |  |
| Approved | STATE | DEMONSTRATED (part contradicted), medium | The order has been approved and may proceed. |
| Approval record | RECORD | INFERRED, medium | Persisted evidence of who approved and when. |
| Approval screen | VIEW | INFERRED, medium |  |
| Customer approval notification | ACTION | INFERRED, medium |  |
| Edit order | ACTION | INFERRED (part contradicted), medium |  |
| Manager approval authority | AUTHORITY | DEMONSTRATED, high |  |
| Outstanding orders report | VIEW | INFERRED, medium |  |
| Production release | ACTION | DEMONSTRATED, high | The order is released to production. |
| Submitted | STATE | DEMONSTRATED, high |  |

## Relationships

Cardinality, where the evidence states one, is how many of the second one of the first has; the reverse count is its own relationship.

- P-APPROVE-1: Approve order requires Manager approval authority  
  DEMONSTRATED, confidence high, accepted (demonstrates: E-TEST-MANAGER; implements: E-APPROVAL-POLICY) [read at orders]
- P-APPROVE-2: Approve order is recorded in Approval record  
  INFERRED, confidence low, candidate (implements: E-APPROVAL-TABLE, E-APPROVER-COLUMN) [read at orders]
- P-APPROVED-2: Approved forbids Edit order  
  CONTRADICTED, confidence low, candidate (demonstrates: E-TEST-IMMUTABLE; implements: E-ORDER-VALIDATOR; contradicted by: E-ADMIN-UPDATE) [read at orders]
- P-LIFECYCLE-2: Submitted may become Approved  
  DEMONSTRATED, confidence high, accepted (demonstrates: E-TEST-LIFECYCLE; implements: E-ORDER-AGGREGATE) [read at orders]
- P-NOTIFY-1: Approved triggers Customer approval notification  
  INFERRED, confidence low, candidate (implements: E-NOTIFY-HANDLER; suggests: E-NOTIFY-TEMPLATE) [read at orders]
  Note: Suspected from a template file name only at first read.
- P-RELEASE-1: Approved enables Production release  
  DEMONSTRATED, confidence high, accepted (asserts: E-DOC-7.5; demonstrates: E-TEST-RELEASE; implements: E-APPROVED-EVENT, E-RELEASE-HANDLER) [read at docs, orders]
- P-REPORT-1: Outstanding orders report reads Approved  
  INFERRED, confidence low, candidate (implements: E-REPORT-QUERY) [read at orders]
- P-UI-1: Approval screen reads Approve order  
  INFERRED, confidence low, candidate (implements: E-APPROVAL-PAGE) [read at orders]

## Rules

Statements the model holds about these concepts, each with what says so.

- P-ADMIN-1: An administrator may modify an approved order.  
  INFERRED, confidence low, candidate (implements: E-ADMIN-UPDATE) [read at orders]
- P-APPROVE-3: Approval is a single, final step performed by a manager.  
  ASSERTED, confidence medium, accepted (asserts: E-DOC-7.4) [read at docs]
- P-APPROVED-1: Approved orders cannot be edited.  
  CONTRADICTED, confidence low, candidate (asserts: E-DOC-7.3; demonstrates: E-TEST-IMMUTABLE; implements: E-ORDER-VALIDATOR; suggests: E-SEARCH-EDITORS; contradicted by: E-ADMIN-UPDATE) [read at docs, orders]
- P-RECORD-1: An approval record stores exactly one approver.  
  INFERRED, confidence low, candidate (implements: E-APPROVER-COLUMN) [read at orders]

## Permissions

### Manager approval authority

- P-APPROVE-1: Approve order requires Manager approval authority  
  DEMONSTRATED, confidence high, accepted (demonstrates: E-TEST-MANAGER; implements: E-APPROVAL-POLICY) [read at orders]

### Enforcement by layer

Which layer of the system bears on each permission, read from the evidence anchors. A dash is silence: nothing read at that layer bears on the permission, which may mean it is not enforced there or that it was not read.

| Permission | orders |
| --- | --- |
| P-APPROVE-1: Approve order requires Manager approval authority | supports |

## User-visible workflows

Each action in this area with what enables it, what it requires, what it triggers, where it leaves a record, and what forbids it, as far as the recorded relationships say.

- Approve order: requires Manager approval authority [DEMONSTRATED]; recorded in Approval record [INFERRED]; shown by Approval screen [INFERRED]
- Customer approval notification: triggered by Approved [INFERRED]
- Edit order: forbidden when Approved [CONTRADICTED]
- Production release: enabled by Approved [DEMONSTRATED]; triggers Planning demand [INFERRED]; triggers ERP export [INFERRED]

## Current UI behaviour

What screens show, from VIEW concepts and their reads, and what was observed on a running system.

- Approval screen shows Approve order [INFERRED]
- Outstanding orders report shows Approved [INFERRED]

## Known discrepancies and requested changes

- Open conflict C-1: "Approved orders cannot be edited." versus "An administrator may modify an approved order.". Documentation and tests say approved orders are immutable; the administration endpoint appears able to modify one.
- Contradicted: P-APPROVED-2 "Approved forbids Edit order" is supported by E-ORDER-VALIDATOR, E-TEST-IMMUTABLE and contradicted by E-ADMIN-UPDATE. Nobody with standing has settled it.
- Requested: Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.
  - ADD FinanceApproval: A second approval obligation for orders whose total exceeds EUR 50,000.
  - ADD FinanceAuthority: The authority to grant finance approval.
  - MODIFY Approved: Approved comes to mean fully approved: manager approval, plus finance approval where the total exceeds EUR 50,000. What counts as eligible for fulfilment changes.
  - MODIFY Approve order: Approval may take two stages; manager approval alone no longer completes it above the threshold.
  - NEW FinanceApproval REQUIRES FinanceAuthority: Only a finance approver may grant finance approval.
  - NEW Approved REQUIRES FinanceApproval: Above the threshold, Approved requires finance approval.
  - NEW FinanceApproval RECORDS_IN Approval record: Finance approval must leave evidence of the approving principal and time.

## Unknowns

Tests bear on 5 of 12 propositions in this area; the rest rest on documentation, implementation or a person's word.

- Approval screen: no statement says what it means; known by name and relationships only.
- Customer approval notification: no statement says what it means; known by name and relationships only.
- Manager approval authority: no statement says what it means; known by name and relationships only.
- Outstanding orders report: no statement says what it means; known by name and relationships only.
- Production release: no statement says what it means; known by name and relationships only.
- Submitted: no statement says what it means; known by name and relationships only.
- Questions people raised, and who can settle each, live in the workspace's open-questions record and are not rendered here.

## Evidence

- `E-ADMIN-UPDATE` IMPLEMENTATION orders/Symbol/AdminOrderController.Update @ a1b2c3d [reached by ui/Route/admin-orders-update (references to AdminOrderController.Update under orders/ and ui/, by references)] -- Updates order fields without consulting OrderValidator.
- `E-APPROVAL-PAGE` IMPLEMENTATION orders/Symbol/ApprovalPage @ a1b2c3d -- Single Approve button; shows approver and time from the approval record.
- `E-APPROVAL-POLICY` IMPLEMENTATION orders/Symbol/ApprovalPolicy @ a1b2c3d [reached by orders/Symbol/ApproveOrderHandler (references to ApprovalPolicy under orders/, by references)] -- Requires the Manager role on the approving principal.
- `E-APPROVAL-TABLE` SCHEMA orders/Table/approval_records @ a1b2c3d
- `E-APPROVED-EVENT` CONTRACT orders/Symbol/OrderApprovedEvent @ a1b2c3d -- Published when an order becomes Approved.
- `E-APPROVER-COLUMN` SCHEMA orders/Column/approval_records.approver_id @ a1b2c3d -- NOT NULL, single column; no approval stage or sequence.
- `E-DOC-7.3` DOCUMENTATION docs/Section/user-manual-7.3 @ v7 -- Once an order is approved it can no longer be changed.
- `E-DOC-7.4` DOCUMENTATION docs/Section/user-manual-7.4 @ v7 -- Approval is final.
- `E-DOC-7.5` DOCUMENTATION docs/Section/user-manual-7.5 @ v7 -- Approved orders are released to production.
- `E-NOTIFY-HANDLER` IMPLEMENTATION orders/Symbol/CustomerNotificationHandler @ a1b2c3d -- Handles OrderApprovedEvent; emails the customer.
- `E-NOTIFY-TEMPLATE` NAMING orders/File/ApprovalNotificationTemplate.html @ a1b2c3d -- A template named for approval notifications; nothing read shows who sends it or when.
- `E-ORDER-AGGREGATE` IMPLEMENTATION orders/Symbol/Order @ a1b2c3d -- Order.Submit(), Order.Approve(); state machine in the aggregate.
- `E-ORDER-VALIDATOR` IMPLEMENTATION orders/Symbol/OrderValidator @ a1b2c3d [reached by orders/Symbol/UpdateOrderHandler, orders/Symbol/ApproveOrderHandler (references to OrderValidator under orders/, by references)] -- Rejects changes when state is Approved.
- `E-RELEASE-HANDLER` IMPLEMENTATION orders/Symbol/ProductionReleaseHandler @ a1b2c3d -- Handles OrderApprovedEvent; creates a PlanningDemand; enqueues ErpExportJob.
- `E-REPORT-QUERY` IMPLEMENTATION orders/Symbol/OutstandingOrdersQuery @ a1b2c3d -- WHERE state = 'Approved' AND released_at IS NULL
- `E-SEARCH-EDITORS` SEARCH orders/Search/approved-order-writers @ a1b2c3d [searched: handlers under orders/ whose name contains Update or Edit, by name] -- No handler named for updating or editing an order accepts an Approved one.
- `E-TEST-IMMUTABLE` TEST orders/Test/ApprovedOrderCannotBeChangedTests @ a1b2c3d
- `E-TEST-LIFECYCLE` TEST orders/Test/OrderLifecycleTests @ a1b2c3d -- Draft to Submitted to Approved; Draft cannot be approved directly.
- `E-TEST-MANAGER` TEST orders/Test/OnlyManagerCanApproveTests @ a1b2c3d
- `E-TEST-RELEASE` TEST orders/Test/CannotReleaseUnapprovedOrderTests @ a1b2c3d

---

Rendered from model `sha256:cd59c9858b17b901d8c264337ab9bcf503835a43b0b1cde6f6e81848679a1080` by an unpinned semantic-core tree.
