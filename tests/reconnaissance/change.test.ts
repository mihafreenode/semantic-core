import { describe, expect, it } from "vitest";

import { analyseChange, budget, buildWorkingModel, semanticDelta } from "../../src/reconnaissance/index.js";
import { FINANCE_DELTA, approvalModel, contradicts, evidence } from "./helpers.js";

describe("a semantic delta is checked for coherence against the model", () => {
  const model = buildWorkingModel(approvalModel());

  it("derives seeds from modified concepts and existing endpoints of new relationships", () => {
    const delta = semanticDelta(model, FINANCE_DELTA);
    expect(delta.seeds).toEqual(["Approved"]);
    expect(delta.added).toEqual(["FinanceApproval"]);
    expect(delta.request).toBe(FINANCE_DELTA.request);
  });

  it("refuses to modify what the model does not have, or add what it has", () => {
    expect(() =>
      semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "Nowhere", statement: "s" }] }),
    ).toThrow(/A new concept is an ADD/);
    expect(() =>
      semanticDelta(model, { request: "x", changes: [{ kind: "ADD", concept: "Approved", statement: "s", definition: { name: "A", kind: "STATE" } }] }),
    ).toThrow(/the kind is MODIFY/);
    expect(() =>
      semanticDelta(model, { request: "x", changes: [{ kind: "ADD", concept: "New", statement: "s" }] }),
    ).toThrow(/without defining it/);
  });

  it("refuses a relationship to a concept neither the model nor the delta defines", () => {
    expect(() =>
      semanticDelta(model, {
        request: "x",
        changes: [{ kind: "MODIFY", concept: "Approved", statement: "s" }],
        relationships: [{ from: "Approved", relation: "REQUIRES", to: "Ghost", statement: "why" }],
      }),
    ).toThrow(/neither the model nor the delta defines/);
  });

  it("preserves the request and refuses an empty one", () => {
    expect(() => semanticDelta(model, { request: "  ", changes: [{ kind: "MODIFY", concept: "Approved", statement: "s" }] })).toThrow(/preserves the request/);
  });
});

describe("change analysis asks the questions the walk exposes", () => {
  const model = buildWorkingModel(approvalModel());
  const analysis = analyseChange(model, semanticDelta(model, FINANCE_DELTA), budget("standard"));

  it("puts PlanningDemand in the candidate blast surface of an approval change", () => {
    expect(analysis.propagation.reach.map((entry) => entry.concept)).toContain("PlanningDemand");
  });

  it("raises a weak-edge thread for every non-accepted edge on a path, once", () => {
    const weak = analysis.threads.filter((thread) => thread.kind === "WEAK_EDGE").map((thread) => thread.proposition);
    expect([...weak].sort()).toEqual(["P-DEMAND", "P-ERP", "P-SCHEDULE"]);
    expect(new Set(weak).size).toBe(weak.length);
  });

  it("raises a proposed-edge thread for each relationship the delta introduces", () => {
    const proposed = analysis.threads.filter((thread) => thread.kind === "PROPOSED_EDGE");
    expect(proposed.length).toBe(1);
    expect(proposed[0]?.question).toContain("Approved requires Finance approval");
  });

  it("asks about actions in reach that leave no recorded evidence, as a question", () => {
    const unrecorded = analysis.threads.filter((thread) => thread.kind === "UNRECORDED_ACTION").map((thread) => thread.concept);
    expect(unrecorded).toEqual(["ErpExport", "ProductionRelease"]);
    for (const thread of analysis.threads) expect(thread.question.endsWith("?") || thread.question.includes("?")).toBe(true);
  });

  it("asks about the frontier so an incomplete walk never reads as no impact", () => {
    expect(analysis.threads.filter((thread) => thread.kind === "FRONTIER").map((thread) => thread.concept)).toEqual(["ErpExport", "PublishedSchedule"]);
  });

  it("surfaces a contradiction the change lands on and makes it a thread", () => {
    const input = approvalModel();
    const contested = buildWorkingModel({
      ...input,
      propositions: [...input.propositions, { id: "P-ADMIN", kind: "STATEMENT", statement: "An administrator may modify an approved order.", about: ["Approved"] }],
      evidence: [...input.evidence, evidence("E-ADMIN", "IMPLEMENTATION", "orders/Symbol/AdminOrderController.Update")],
      bearings: [...input.bearings, contradicts("E-ADMIN", "P-IMMUTABLE")],
      conflicts: [{ id: "C-1", between: ["P-IMMUTABLE", "P-ADMIN"], note: "The endpoint bypasses the validator." }],
    });
    const result = analyseChange(contested, semanticDelta(contested, FINANCE_DELTA), budget("standard"));
    expect(result.conflicts.map((conflict) => conflict.id)).toEqual(["C-1"]);
    expect(result.threads.some((thread) => thread.kind === "CONTRADICTION" && thread.proposition === "C-1")).toBe(true);
  });

  it("does not require the unrelated inventory corner to be reconstructed to produce useful output", () => {
    const concepts = new Set([...analysis.delta.seeds, ...analysis.propagation.reach.map((entry) => entry.concept)]);
    expect(concepts.has("StockReservation")).toBe(false);
    expect(concepts.has("Warehouse")).toBe(false);
    expect(analysis.threads.some((thread) => thread.concept === "StockReservation")).toBe(false);
  });

  it("leaves the real model untouched: the hypothetical edges live only in the analysis", () => {
    expect(model.propositions.has("DELTA-1")).toBe(false);
    expect(analysis.model.propositions.has("DELTA-1")).toBe(true);
  });
});
