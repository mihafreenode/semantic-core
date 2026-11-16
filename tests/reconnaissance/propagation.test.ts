import { describe, expect, it } from "vitest";

import { budget, buildWorkingModel, confidenceOfPath, propagate } from "../../src/reconnaissance/index.js";
import { approvalModel, contradicts, evidence } from "./helpers.js";

describe("semantic propagation", () => {
  const model = buildWorkingModel(approvalModel());

  it("reaches PlanningDemand from a change to Approved through two recorded relationships", () => {
    const result = propagate(model, ["Approved"], budget("standard"));
    const demand = result.reach.find((entry) => entry.concept === "PlanningDemand");
    expect(demand).toBeDefined();
    expect(demand?.hops).toBe(2);
    expect(demand?.path.map((hop) => hop.proposition)).toEqual(["P-RELEASE", "P-DEMAND"]);
  });

  it("discovers a downstream concept that never contains the changed term", () => {
    const result = propagate(model, ["Approved"], budget("standard"));
    const names = result.reach.map((entry) => entry.concept);
    expect(names).toContain("PlanningDemand");
    expect(names).toContain("ErpExport");
    for (const concept of ["PlanningDemand", "ErpExport", "PublishedSchedule"]) {
      expect(concept.toLowerCase()).not.toContain("approv");
    }
  });

  it("carries the weakest edge: a strong first hop does not launder a suspected second one", () => {
    const result = propagate(model, ["Approved"], budget("standard"));
    const release = result.reach.find((entry) => entry.concept === "ProductionRelease");
    const demand = result.reach.find((entry) => entry.concept === "PlanningDemand");
    const schedule = result.reach.find((entry) => entry.concept === "PublishedSchedule");
    expect(release).toMatchObject({ weakest: "DEMONSTRATED", confidence: "high" });
    expect(demand).toMatchObject({ weakest: "INFERRED", confidence: "medium" });
    expect(schedule).toMatchObject({ weakest: "SUSPECTED", confidence: "low" });
  });

  it("never lets a multi-hop reach be more than medium, however strong the edges", () => {
    expect(confidenceOfPath("DEMONSTRATED", 1, false)).toBe("high");
    expect(confidenceOfPath("DEMONSTRATED", 2, false)).toBe("medium");
    expect(confidenceOfPath("ASSERTED", 1, false)).toBe("medium");
    expect(confidenceOfPath("SUSPECTED", 1, false)).toBe("low");
    expect(confidenceOfPath("DEMONSTRATED", 1, true)).toBe("low");
  });

  it("follows the direction table: a change to what is read reaches the reader, not the reverse", () => {
    const fromStock = propagate(model, ["StockReservation"], budget("standard"));
    expect(fromStock.reach.map((entry) => entry.concept)).toEqual(["Warehouse"]);
    const fromWarehouse = propagate(model, ["Warehouse"], budget("standard"));
    expect(fromWarehouse.reach).toEqual([]);
  });

  it("does not reach what requires the changed thing from the thing itself, only the other way", () => {
    // Approve REQUIRES ManagerAuthority: changing the authority reaches Approve.
    expect(propagate(model, ["ManagerAuthority"], budget("standard")).reach.map((entry) => entry.concept)).toEqual(["Approve"]);
    expect(propagate(model, ["Approve"], budget("standard")).reach).toEqual([]);
  });

  it("is demand-driven: a change to approval never touches the inventory corner", () => {
    const result = propagate(model, ["Approved"], budget("deep"));
    const names = result.reach.map((entry) => entry.concept);
    expect(names).not.toContain("StockReservation");
    expect(names).not.toContain("Warehouse");
  });

  it("traverses a contradicted edge, flagged as contested with low confidence", () => {
    const input = approvalModel();
    const contested = buildWorkingModel({
      ...input,
      evidence: [...input.evidence, evidence("E-BYPASS", "IMPLEMENTATION", "orders/Symbol/ReleaseWithoutApproval")],
      bearings: [...input.bearings, contradicts("E-BYPASS", "P-RELEASE")],
    });
    const result = propagate(contested, ["Approved"], budget("quick"));
    const release = result.reach.find((entry) => entry.concept === "ProductionRelease");
    expect(release).toMatchObject({ contested: true, confidence: "low", weakest: "CONTRADICTED" });
  });

  it("is deterministic across runs", () => {
    const first = JSON.stringify(propagate(model, ["Approved", "Approve"], budget("standard")));
    const second = JSON.stringify(propagate(model, ["Approve", "Approved"], budget("standard")));
    expect(first).toBe(second);
  });
});

describe("stopping", () => {
  const model = buildWorkingModel(approvalModel());

  it("stops at the budget and reports what it stopped in front of, rather than reading as no impact", () => {
    const result = propagate(model, ["Approved"], budget("quick", { maxHops: 1 }));
    expect(result.reach.map((entry) => entry.concept)).toEqual(["ProductionRelease"]);
    expect(result.truncated).toEqual([{ concept: "ProductionRelease", onward: ["ErpExport", "PlanningDemand"] }]);
  });

  it("bounds the walk by hops even when candidate edges are followed", () => {
    // Under quick the declined candidates would hide a missing bound; standard follows them, so only the bound stops the walk.
    const result = propagate(model, ["Approved"], budget("standard", { maxHops: 1 }));
    expect(result.reach.map((entry) => entry.concept)).toEqual(["ProductionRelease"]);
    expect(result.truncated).toEqual([{ concept: "ProductionRelease", onward: ["ErpExport", "PlanningDemand"] }]);
    const wider = propagate(model, ["Approved"], budget("standard", { maxHops: 2 }));
    expect(wider.reach.map((entry) => entry.concept)).toEqual(["ProductionRelease", "ErpExport", "PlanningDemand"]);
    expect(wider.truncated).toEqual([{ concept: "PlanningDemand", onward: ["PublishedSchedule"] }]);
  });

  it("declines candidate edges under a quick budget and says which", () => {
    const result = propagate(model, ["Approved"], budget("quick"));
    expect(result.reach.map((entry) => entry.concept)).toEqual(["ProductionRelease"]);
    expect(result.declined.map((entry) => entry.proposition).sort()).toEqual(["P-DEMAND", "P-ERP"]);
  });

  it("reports the frontier: reached concepts the model knows nothing downstream of", () => {
    const result = propagate(model, ["Approved"], budget("deep"));
    expect(result.frontier).toEqual(["ErpExport", "PublishedSchedule"]);
  });

  it("respects an explicit exclusion", () => {
    const result = propagate(model, ["Approved"], budget("deep", { exclude: ["ErpExport"] }));
    expect(result.reach.map((entry) => entry.concept)).not.toContain("ErpExport");
  });

  it("refuses a budget with no hops and an unknown seed", () => {
    expect(() => budget("quick", { maxHops: 0 })).toThrow(/at least one hop/);
    expect(() => propagate(model, ["Nowhere"], budget("quick"))).toThrow(/unknown concept/);
  });
});
