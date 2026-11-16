import { describe, expect, it } from "vitest";

import {
  analyseChange,
  budget,
  buildWorkingModel,
  compareOutcomes,
  dependentsOfAssumption,
  schedule,
  semanticDelta,
  workBreakdown,
  type WorkBreakdownInput,
  type WorkItemInput,
} from "../../src/reconnaissance/index.js";
import { FINANCE_DELTA, approvalModel } from "./helpers.js";

const model = buildWorkingModel(approvalModel());
const analysis = analyseChange(model, semanticDelta(model, FINANCE_DELTA), budget("standard"));

function item(overrides: Partial<WorkItemInput> & { id: string }): WorkItemInput {
  return {
    title: "Define multi-stage approval",
    purpose: "Approved changes meaning.",
    kind: "CHANGE",
    area: "domain",
    impacts: ["Approved"],
    evidence: ["E-TEST-IMMUTABLE", "E-VALIDATOR"],
    estimate: { low: 1, high: 2 },
    confidence: "medium",
    why: "The aggregate is well understood.",
    ...overrides,
  };
}

describe("work items must be grounded", () => {
  it("refuses an item with no purpose, or one that impacts nothing", () => {
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", purpose: " " })] })).toThrow(/explains why it exists/);
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", impacts: [] })] })).toThrow(/traces to no semantic change/);
  });

  it("refuses an item impacting a concept the change neither seeds, adds nor reaches", () => {
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", impacts: ["StockReservation"] })] })).toThrow(/neither seeds, adds nor reaches/);
  });

  it("refuses evidence the model does not have and dependencies that do not exist", () => {
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", evidence: ["E-GHOST"] })] })).toThrow(/which the model does not have/);
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", dependsOn: ["W9"] })] })).toThrow(/unknown work item/);
  });

  it("refuses a dependency cycle", () => {
    expect(() =>
      workBreakdown(analysis, {
        workItems: [item({ id: "W1", dependsOn: ["W2"] }), item({ id: "W2", dependsOn: ["W1"] })],
      }),
    ).toThrow(/cycle/);
  });

  it("refuses a confidence that outranks the weakest propagation path it rests on", () => {
    // PublishedSchedule is reached through a SUSPECTED edge: low.
    expect(() =>
      workBreakdown(analysis, { workItems: [item({ id: "W1", impacts: ["PublishedSchedule"], confidence: "medium" })] }),
    ).toThrow(/never more confident than the evidence/);
    // PlanningDemand is two hops, INFERRED: medium at most.
    expect(() =>
      workBreakdown(analysis, { workItems: [item({ id: "W1", impacts: ["PlanningDemand"], confidence: "high" })] }),
    ).toThrow(/licenses medium/);
    expect(() =>
      workBreakdown(analysis, { workItems: [item({ id: "W1", impacts: ["PlanningDemand"], confidence: "medium" })] }),
    ).not.toThrow();
  });

  it("refuses an inverted range and a negative one", () => {
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", estimate: { low: 3, high: 1 } })] })).toThrow(/high 1 below low 3/);
    expect(() => workBreakdown(analysis, { workItems: [item({ id: "W1", estimate: { low: -1, high: 1 } })] })).toThrow(/negative/);
  });
});

describe("one coherent responsibility is one work item, and overlap is flagged", () => {
  it("lets one item cite many implementation artefacts without becoming many items", () => {
    const breakdown = workBreakdown(analysis, {
      workItems: [item({ id: "W1", evidence: ["E-TEST-IMMUTABLE", "E-VALIDATOR", "E-DOC", "E-POLICY"] })],
    });
    expect(breakdown.workItems.length).toBe(1);
    expect(breakdown.overlaps).toEqual([]);
  });

  it("flags two items sharing most of their evidence for review, and does not refuse them", () => {
    const breakdown = workBreakdown(analysis, {
      workItems: [
        item({ id: "W1", evidence: ["E-TEST-IMMUTABLE", "E-VALIDATOR", "E-DOC"] }),
        item({ id: "W2", title: "Approval tests", area: "regression", evidence: ["E-TEST-IMMUTABLE", "E-VALIDATOR"] }),
      ],
    });
    expect(breakdown.overlaps.length).toBe(1);
    expect(breakdown.overlaps[0]).toMatchObject({ items: ["W1", "W2"], sharedEvidence: ["E-TEST-IMMUTABLE", "E-VALIDATOR"] });
  });

  it("does not flag a single shared artefact between items that impact different things", () => {
    const breakdown = workBreakdown(analysis, {
      workItems: [
        item({ id: "W1", evidence: ["E-TEST-IMMUTABLE", "E-VALIDATOR"] }),
        item({ id: "W2", impacts: ["ProductionRelease"], evidence: ["E-VALIDATOR", "E-DOC"] }),
      ],
    });
    expect(breakdown.overlaps).toEqual([]);
  });

  it("flags identical impacts even when neither item cites evidence: double counting hides in the optional field", () => {
    // Review finding 2.3: two items, same impacts, no evidence, were summed without a word.
    const breakdown = workBreakdown(analysis, {
      workItems: [
        item({ id: "W1", evidence: [], estimate: { low: 3, high: 5 } }),
        item({ id: "W2", title: "The same thing again", evidence: [], estimate: { low: 3, high: 5 } }),
      ],
    });
    expect(breakdown.overlaps.length).toBe(1);
    expect(breakdown.overlaps[0]).toMatchObject({ items: ["W1", "W2"], sharedEvidence: [], sharedImpacts: ["Approved"] });
    expect(breakdown.overlaps[0]?.note).toContain("impact 1 of the same concepts");
    // Still a flag, not a refusal: the aggregate is computed and shown.
    expect(breakdown.aggregate).toEqual({ low: 6, high: 10 });
  });

  it("flags a smaller impact set contained in a larger one, and not one shared concept among several", () => {
    const contained = workBreakdown(analysis, {
      workItems: [
        item({ id: "W1", impacts: ["Approved", "ProductionRelease"], evidence: [] }),
        item({ id: "W2", impacts: ["ProductionRelease"], evidence: [] }),
      ],
    });
    expect(contained.overlaps.map((overlap) => overlap.sharedImpacts)).toEqual([["ProductionRelease"]]);

    const touching = workBreakdown(analysis, {
      workItems: [
        item({ id: "W1", impacts: ["Approved", "ProductionRelease", "PlanningDemand"], evidence: [] }),
        item({ id: "W2", impacts: ["ProductionRelease", "ErpExport"], evidence: [] }),
      ],
    });
    expect(touching.overlaps).toEqual([]);
  });
});

describe("arithmetic is mechanical and judgement is preserved beside it", () => {
  const input: WorkBreakdownInput = {
    assumptions: [
      { id: "A-ERP", statement: "The ERP contract needs no change.", settledBy: "ERP integration owner" },
      { id: "A-HIST", statement: "Historical orders need no migration.", settledBy: "product owner" },
    ],
    workItems: [
      item({ id: "W1", estimate: { low: 1, high: 2 } }),
      item({ id: "W2", title: "Delay release", area: "fulfilment", impacts: ["ProductionRelease"], evidence: ["E-HANDLER"], estimate: { low: 2, high: 3 }, dependsOn: ["W1"] }),
      item({ id: "W3", title: "ERP timing", area: "integration", impacts: ["ErpExport"], evidence: ["E-JOB"], estimate: { low: 0.5, high: 1 }, confidence: "low", uncertainty: ["EXTERNAL_SYSTEM"], assumptions: ["A-ERP"], dependsOn: ["W2"] }),
    ],
    adjustments: [
      { assumption: "A-ERP", adds: { low: 3, high: 5 }, note: "A new release message." },
      { assumption: "A-HIST", adds: { low: 2, high: 4 }, note: "A meaning-changing migration." },
    ],
    scenarios: [
      { id: "S1", title: "ERP protocol change", failing: ["A-ERP"] },
      { id: "S2", title: "ERP and migration", failing: ["A-ERP", "A-HIST"] },
    ],
    planning: { range: { low: 3, high: 5 }, adjustment: "W1 and W2 land as one vertical change." },
  };

  it("sums the naive serial range", () => {
    const breakdown = workBreakdown(analysis, input);
    expect(breakdown.aggregate).toEqual({ low: 3.5, high: 6 });
  });

  it("computes scenario ranges as base plus the failing assumptions' adjustments", () => {
    const breakdown = workBreakdown(analysis, input);
    expect(breakdown.scenarios.map((scenario) => [scenario.id, scenario.range])).toEqual([
      ["S1", { low: 6.5, high: 11 }],
      ["S2", { low: 8.5, high: 15 }],
    ]);
  });

  it("keeps the planning estimate beside the aggregate and refuses one with no explanation", () => {
    const breakdown = workBreakdown(analysis, input);
    expect(breakdown.planning).toEqual({ range: { low: 3, high: 5 }, adjustment: "W1 and W2 land as one vertical change." });
    expect(() => workBreakdown(analysis, { ...input, planning: { range: { low: 3, high: 5 }, adjustment: "  " } })).toThrow(/must say why/);
  });

  it("refuses a scenario whose failing assumption has no arithmetic behind it", () => {
    expect(() =>
      workBreakdown(analysis, { ...input, scenarios: [{ id: "S3", title: "no numbers", failing: ["A-HIST"] }], adjustments: [input.adjustments![0]!] }),
    ).toThrow(/sentence, not an estimate/);
  });

  it("is no more confident than its weakest item", () => {
    expect(workBreakdown(analysis, input).confidence).toBe("low");
  });

  it("says which work items and scenarios an invalidated assumption reopens", () => {
    const breakdown = workBreakdown(analysis, input);
    expect(dependentsOfAssumption(breakdown, "A-ERP")).toMatchObject({ workItems: ["W3"], scenarios: ["S1", "S2"] });
    expect(dependentsOfAssumption(breakdown, "A-HIST")).toMatchObject({ workItems: [], scenarios: ["S2"] });
    expect(() => dependentsOfAssumption(breakdown, "A-NOPE")).toThrow(/Unknown assumption/);
  });

  it("orders work items so nothing starts before what it depends on", () => {
    expect(schedule(workBreakdown(analysis, input))).toEqual(["W1", "W2", "W3"]);
  });

  it("compares predicted with actual mechanically and keeps the raw figure", () => {
    const breakdown = workBreakdown(analysis, input);
    const comparisons = compareOutcomes(breakdown, [
      { workItem: "W1", actual: 0.6, environment: "agent-assisted", outcome: "completed", surprises: ["tests generated mechanically"] },
      { workItem: "W3", actual: 4, environment: "agent-assisted", outcome: "completed", surprises: ["undocumented ERP state transition"] },
      { workItem: "W2", actual: 2.5, environment: "manual", outcome: "completed" },
    ]);
    expect(comparisons.map((entry) => [entry.workItem, entry.verdict, entry.actual])).toEqual([
      ["W1", "below", 0.6],
      ["W2", "within", 2.5],
      ["W3", "above", 4],
    ]);
    expect(() => compareOutcomes(breakdown, [{ workItem: "W9", actual: 1, environment: "x", outcome: "completed" }])).toThrow(/unknown work item/);
  });
});
