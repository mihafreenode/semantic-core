/**
 * A small fixture builder for the reconnaissance tests: the order-approval
 * shape from the worked example, reduced to what each test needs. Everything
 * goes through `buildWorkingModel`, so a test that wants a malformed model
 * must construct the input by hand.
 */

import type { BearingInput, EvidenceInput, EvidenceKind, WorkingModelInput } from "../../src/reconnaissance/index.js";

export const AT = "2026-09-13T09:00:00Z";

export function evidence(id: string, kind: EvidenceKind, anchor: string, revision = "r1"): EvidenceInput {
  return {
    id,
    kind,
    anchor,
    revision,
    provenance: { source: "orders/Repository/orders", method: "EXTRACTED", capturedAt: AT },
  };
}

export function supports(evidenceId: string, proposition: string): BearingInput {
  return { evidence: evidenceId, proposition, stance: "SUPPORTS" };
}

export function contradicts(evidenceId: string, proposition: string): BearingInput {
  return { evidence: evidenceId, proposition, stance: "CONTRADICTS" };
}

/**
 * Approved enables ProductionRelease (demonstrated), ProductionRelease
 * triggers PlanningDemand (inferred), PlanningDemand recorded in a schedule
 * (suspected), plus an unrelated inventory corner nothing connects to.
 */
export function approvalModel(): WorkingModelInput {
  return {
    concepts: [
      { id: "Approved", name: "Approved", kind: "STATE" },
      { id: "Approve", name: "Approve order", kind: "ACTION" },
      { id: "ProductionRelease", name: "Production release", kind: "ACTION" },
      { id: "PlanningDemand", name: "Planning demand", kind: "ENTITY" },
      { id: "PublishedSchedule", name: "Published schedule", kind: "RECORD" },
      { id: "ErpExport", name: "ERP export", kind: "ACTION" },
      { id: "ManagerAuthority", name: "Manager authority", kind: "AUTHORITY" },
      { id: "StockReservation", name: "Stock reservation", kind: "ENTITY" },
      { id: "Warehouse", name: "Warehouse", kind: "EXTERNAL" },
    ],
    propositions: [
      { id: "P-RELEASE", kind: "RELATIONSHIP", from: "Approved", relation: "ENABLES", to: "ProductionRelease" },
      { id: "P-DEMAND", kind: "RELATIONSHIP", from: "ProductionRelease", relation: "TRIGGERS", to: "PlanningDemand" },
      { id: "P-SCHEDULE", kind: "RELATIONSHIP", from: "PlanningDemand", relation: "RECORDS_IN", to: "PublishedSchedule" },
      { id: "P-ERP", kind: "RELATIONSHIP", from: "ProductionRelease", relation: "TRIGGERS", to: "ErpExport" },
      { id: "P-AUTH", kind: "RELATIONSHIP", from: "Approve", relation: "REQUIRES", to: "ManagerAuthority" },
      { id: "P-IMMUTABLE", kind: "STATEMENT", statement: "Approved orders cannot be edited.", about: ["Approved"] },
      { id: "P-STOCK", kind: "RELATIONSHIP", from: "Warehouse", relation: "READS", to: "StockReservation" },
    ],
    evidence: [
      evidence("E-DOC", "DOCUMENTATION", "docs/Section/manual-7.3"),
      evidence("E-TEST-RELEASE", "TEST", "orders/Test/CannotReleaseUnapprovedOrderTests"),
      evidence("E-TEST-IMMUTABLE", "TEST", "orders/Test/ApprovedOrderCannotBeChangedTests"),
      evidence("E-VALIDATOR", "IMPLEMENTATION", "orders/Symbol/OrderValidator"),
      evidence("E-HANDLER", "IMPLEMENTATION", "orders/Symbol/ProductionReleaseHandler"),
      evidence("E-JOB", "IMPLEMENTATION", "orders/Symbol/ErpExportJob"),
      evidence("E-NAME", "NAMING", "orders/File/SchedulePublisher.cs"),
      { ...evidence("E-POLICY", "IMPLEMENTATION", "orders/Symbol/ApprovalPolicy"), reached: { callers: ["orders/Symbol/ApproveOrderHandler"], enumeration: { set: "references to ApprovalPolicy under orders/", by: "REFERENCES" as const } } },
      evidence("E-STOCK", "IMPLEMENTATION", "orders/Symbol/StockReservationService"),
    ],
    bearings: [
      supports("E-TEST-RELEASE", "P-RELEASE"),
      supports("E-HANDLER", "P-RELEASE"),
      supports("E-HANDLER", "P-DEMAND"),
      supports("E-NAME", "P-SCHEDULE"),
      supports("E-JOB", "P-ERP"),
      supports("E-POLICY", "P-AUTH"),
      supports("E-DOC", "P-IMMUTABLE"),
      supports("E-TEST-IMMUTABLE", "P-IMMUTABLE"),
      supports("E-VALIDATOR", "P-IMMUTABLE"),
      supports("E-STOCK", "P-STOCK"),
    ],
  };
}

export const FINANCE_DELTA = {
  request: "Orders above EUR 50,000 require finance approval before they may proceed to fulfilment.",
  changes: [
    { kind: "ADD" as const, concept: "FinanceApproval", statement: "A second approval obligation above the threshold.", definition: { name: "Finance approval", kind: "OBLIGATION" as const } },
    { kind: "MODIFY" as const, concept: "Approved", statement: "Approved comes to mean fully approved." },
  ],
  relationships: [{ from: "Approved", relation: "REQUIRES" as const, to: "FinanceApproval", statement: "Above the threshold, Approved requires finance approval." }],
};
