/**
 * Regressions for the review of 2026-09-13 (docs/reconnaissance-review-2026-09-13.md),
 * reconciled in docs/reconnaissance-reconciliation-2026-09-13.md.
 *
 * Each test names the semantic failure the review found, not the code that
 * had it: a contradiction that vanished depending on id order, a strong route
 * hidden by a weak shortcut, a changed concept exempt from the confidence
 * rule, the change's own edges filed as declined candidates, a removal that
 * said nothing about the edges it severs, and a stale-evidence match that
 * over-reached by prefix.
 */

import { describe, expect, it } from "vitest";

import {
  analyseChange,
  budget,
  buildWorkingModel,
  propagate,
  renderEstimatorBrief,
  renderInvestigationBrief,
  semanticDelta,
  staleness,
  understandingOf,
  workBreakdown,
  type WorkingModelInput,
} from "../../src/reconnaissance/index.js";
import { AT, contradicts, evidence, supports } from "./helpers.js";

const base = {
  evidence: [
    evidence("E-TEST", "TEST", "orders/Test/T"),
    evidence("E-TEST-2", "TEST", "orders/Test/T2"),
    { ...evidence("E-IMPL", "IMPLEMENTATION", "orders/Symbol/Impl"), reached: { callers: ["orders/Symbol/Caller"], enumeration: { set: "references under orders/", by: "REFERENCES" as const } } },
    { ...evidence("E-IMPL-2", "IMPLEMENTATION", "orders/Symbol/Impl2"), reached: { callers: ["orders/Symbol/Caller"], enumeration: { set: "references under orders/", by: "REFERENCES" as const } } },
    evidence("E-NAME", "NAMING", "orders/File/Name.cs"),
  ],
};

describe("2.1 parallel edges are recorded, never discarded", () => {
  /** A and B joined twice: one demonstrated edge and one contradicted edge, with the ids in either order. */
  function twoEdges(demonstratedId: string, contradictedId: string): WorkingModelInput {
    return {
      ...base,
      concepts: [
        { id: "A", name: "A", kind: "STATE" },
        { id: "B", name: "B", kind: "ACTION" },
      ],
      propositions: [
        { id: demonstratedId, kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "B" },
        { id: contradictedId, kind: "RELATIONSHIP", from: "A", relation: "TRIGGERS", to: "B" },
      ],
      bearings: [supports("E-TEST", demonstratedId), supports("E-IMPL", contradictedId), contradicts("E-IMPL-2", contradictedId)],
    };
  }

  it("marks a concept contested when any edge into it is contradicted, whichever route the walk records", () => {
    for (const [demonstrated, contradicted] of [
      ["P-AAA", "P-ZZZ"],
      ["P-ZZZ", "P-AAA"],
    ] as const) {
      const model = buildWorkingModel(twoEdges(demonstrated, contradicted));
      const result = propagate(model, ["A"], budget("standard"));
      const reach = result.reach.find((entry) => entry.concept === "B");
      expect(reach, `${demonstrated}/${contradicted}`).toMatchObject({ contested: true, confidence: "low" });
      // The demonstrated edge is the recorded path; the contradicted one is kept beside it.
      expect(reach?.path.map((hop) => hop.proposition)).toEqual([demonstrated]);
      expect(reach?.alternatives.map((hop) => [hop.proposition, hop.standing])).toEqual([[contradicted, "CONTRADICTED"]]);
    }
  });

  it("raises a thread for the contradicted parallel edge, so it reaches the brief", () => {
    const model = buildWorkingModel(twoEdges("P-AAA", "P-ZZZ"));
    const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    const weak = analysis.threads.filter((thread) => thread.kind === "WEAK_EDGE");
    expect(weak.map((thread) => thread.proposition)).toEqual(["P-ZZZ"]);
    expect(weak[0]?.question).toContain("contradicted");
  });

  it("threads a contradicted relationship touching the change even when the direction table never crosses it", () => {
    // A REQUIRES X propagates from X to A, never from A; a change to A still lands on the contradiction.
    const model = buildWorkingModel({
      ...base,
      concepts: [
        { id: "A", name: "A", kind: "ACTION" },
        { id: "X", name: "X", kind: "AUTHORITY" },
      ],
      propositions: [{ id: "P-REQ", kind: "RELATIONSHIP", from: "A", relation: "REQUIRES", to: "X" }],
      bearings: [supports("E-IMPL", "P-REQ"), contradicts("E-IMPL-2", "P-REQ")],
    });
    const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    expect(analysis.propagation.reach).toEqual([]);
    expect(analysis.threads.filter((thread) => thread.kind === "WEAK_EDGE").map((thread) => thread.proposition)).toEqual(["P-REQ"]);
  });

  it("records the strongest route rather than the shortest, and keeps the weak shortcut as an alternative", () => {
    const model = buildWorkingModel({
      ...base,
      concepts: [
        { id: "A", name: "A", kind: "STATE" },
        { id: "M", name: "M", kind: "ACTION" },
        { id: "Z", name: "Z", kind: "ENTITY" },
      ],
      propositions: [
        { id: "P-1", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "Z" },
        { id: "P-2", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "M" },
        { id: "P-3", kind: "RELATIONSHIP", from: "M", relation: "TRIGGERS", to: "Z" },
      ],
      bearings: [supports("E-NAME", "P-1"), supports("E-TEST", "P-2"), supports("E-TEST-2", "P-3")],
    });
    const result = propagate(model, ["A"], budget("standard"));
    const z = result.reach.find((entry) => entry.concept === "Z");
    expect(z).toMatchObject({ hops: 2, weakest: "DEMONSTRATED", confidence: "medium", contested: false });
    expect(z?.path.map((hop) => hop.proposition)).toEqual(["P-2", "P-3"]);
    expect(z?.alternatives.map((hop) => [hop.proposition, hop.standing])).toEqual([["P-1", "SUSPECTED"]]);

    // A work item touching Z may now claim medium; the accident of a short weak edge no longer caps it at low.
    const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    expect(() =>
      workBreakdown(analysis, {
        workItems: [{ id: "W1", title: "t", purpose: "p", kind: "CHANGE", area: "a", impacts: ["Z"], evidence: [], estimate: { low: 1, high: 2 }, confidence: "medium", why: "w" }],
      }),
    ).not.toThrow();
  });

  it("does not report crossing back over the edge a concept arrived by as an alternative", () => {
    const model = buildWorkingModel({
      ...base,
      concepts: [
        { id: "Draft", name: "Draft", kind: "STATE" },
        { id: "Submitted", name: "Submitted", kind: "STATE" },
        { id: "Approved", name: "Approved", kind: "STATE" },
      ],
      propositions: [
        { id: "P-1", kind: "RELATIONSHIP", from: "Draft", relation: "TRANSITIONS_TO", to: "Submitted" },
        { id: "P-2", kind: "RELATIONSHIP", from: "Submitted", relation: "TRANSITIONS_TO", to: "Approved" },
      ],
      bearings: [supports("E-TEST", "P-1"), supports("E-TEST", "P-2")],
    });
    const result = propagate(model, ["Approved"], budget("standard"));
    for (const entry of result.reach) expect(entry.alternatives, entry.concept).toEqual([]);
  });
});

describe("2.2 a changed concept is grounded on what the model understands about it", () => {
  const nameOnly: WorkingModelInput = {
    ...base,
    concepts: [
      { id: "A", name: "A", kind: "STATE" },
      { id: "B", name: "B", kind: "ACTION" },
    ],
    propositions: [{ id: "P-1", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "B" }],
    bearings: [supports("E-NAME", "P-1")],
  };

  it("understands a concept the model knows by a name-suggested relationship only at low", () => {
    const model = buildWorkingModel(nameOnly);
    expect(understandingOf(model, "A")).toMatchObject({ best: "SUSPECTED", contradicted: false, confidence: "low" });
  });

  it("refuses a high-confidence work item on a changed concept the model barely understands", () => {
    const model = buildWorkingModel(nameOnly);
    const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    expect(analysis.threads.some((thread) => thread.kind === "UNSTATED_MEANING" && thread.concept === "A")).toBe(true);
    expect(analysis.seeds).toEqual([expect.objectContaining({ concept: "A", confidence: "low" })]);
    const item = { id: "W1", title: "t", purpose: "p", kind: "CHANGE" as const, area: "a", impacts: ["A"], evidence: [], estimate: { low: 1, high: 2 }, why: "w" };
    expect(() => workBreakdown(analysis, { workItems: [{ ...item, confidence: "high" }] })).toThrow(/licenses low/);
    expect(() => workBreakdown(analysis, { workItems: [{ ...item, confidence: "low" }] })).not.toThrow();
  });

  it("caps a demonstrated concept at medium when part of what is believed about it is contradicted", () => {
    const model = buildWorkingModel({
      ...base,
      concepts: [
        { id: "A", name: "A", kind: "STATE" },
        { id: "B", name: "B", kind: "ACTION" },
      ],
      propositions: [
        { id: "P-1", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "B" },
        { id: "P-2", kind: "STATEMENT", statement: "A cannot be edited.", about: ["A"] },
      ],
      bearings: [supports("E-TEST", "P-1"), supports("E-TEST-2", "P-2"), contradicts("E-IMPL", "P-2")],
    });
    expect(understandingOf(model, "A")).toMatchObject({ best: "DEMONSTRATED", contradicted: true, confidence: "medium" });
  });

  it("leaves an added concept at high: nothing in the existing system constrains new meaning", () => {
    const model = buildWorkingModel(nameOnly);
    const analysis = analyseChange(
      model,
      semanticDelta(model, {
        request: "x",
        changes: [{ kind: "ADD", concept: "N", statement: "s", definition: { name: "N", kind: "OBLIGATION" } }],
      }),
      budget("standard"),
    );
    expect(() =>
      workBreakdown(analysis, {
        workItems: [{ id: "W1", title: "t", purpose: "p", kind: "CHANGE", area: "a", impacts: ["N"], evidence: [], estimate: { low: 1, high: 2 }, confidence: "high", why: "w" }],
      }),
    ).not.toThrow();
  });
});

describe("2.6 the change's own edges are the hypothesis under test", () => {
  const model = buildWorkingModel({
    ...base,
    concepts: [
      { id: "A", name: "A", kind: "STATE" },
      { id: "B", name: "B", kind: "ACTION" },
      { id: "R", name: "R", kind: "VIEW" },
    ],
    propositions: [
      { id: "P-1", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "B" },
      { id: "P-2", kind: "RELATIONSHIP", from: "R", relation: "READS", to: "B" },
    ],
    bearings: [supports("E-TEST", "P-1"), supports("E-IMPL", "P-2")],
  });
  const delta = semanticDelta(model, {
    request: "x",
    changes: [{ kind: "ADD", concept: "X", statement: "s", definition: { name: "X", kind: "OBLIGATION" } }],
    relationships: [{ from: "X", relation: "TRIGGERS", to: "B", statement: "why" }],
  });

  it("follows a proposed edge under the quick budget and lists it apart from declined candidates", () => {
    const analysis = analyseChange(model, delta, budget("quick"));
    expect(analysis.propagation.proposed).toEqual(["DELTA-1"]);
    expect(analysis.propagation.declined.map((entry) => entry.proposition)).toEqual(["P-2"]);
    expect(analysis.propagation.declined.some((entry) => entry.proposition.startsWith("DELTA-"))).toBe(false);
  });

  it("labels the hop PROPOSED rather than UNSUPPORTED, and keeps its confidence low", () => {
    // B is a seed here because it is an existing endpoint of the proposed edge; reach it from X through
    // the proposed edge by seeding X alone.
    const result = propagate(analysis(model, delta).model, ["X"], budget("quick"), new Set(["DELTA-1"]));
    const b = result.reach.find((entry) => entry.concept === "B");
    expect(b?.path[0]).toMatchObject({ proposition: "DELTA-1", proposed: true, standing: "UNSUPPORTED" });
    expect(b?.confidence).toBe("low");
  });

  function analysis(m: typeof model, d: typeof delta) {
    return analyseChange(m, d, budget("quick"));
  }
});

describe("final review P1: a contradicted statement about a reached concept stays visible and caps confidence", () => {
  /** A ENABLES B by a test; "B always notifies the customer" supported by a test, contradicted by an artefact; no Conflict record. */
  const counterexample: WorkingModelInput = {
    ...base,
    concepts: [
      { id: "A", name: "A", kind: "STATE" },
      { id: "B", name: "B", kind: "ACTION" },
    ],
    propositions: [
      { id: "P-EDGE", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "B" },
      { id: "P-RULE", kind: "STATEMENT", statement: "B always notifies the customer.", about: ["B"] },
    ],
    bearings: [supports("E-TEST", "P-EDGE"), supports("E-TEST-2", "P-RULE"), contradicts("E-IMPL", "P-RULE")],
  };
  const model = buildWorkingModel(counterexample);
  const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
  const item = { id: "W1", title: "t", purpose: "p", kind: "CHANGE" as const, area: "a", impacts: ["B"], evidence: [], estimate: { low: 1, high: 2 }, why: "w" };

  it("threads the contradicted statement without needing a Conflict record", () => {
    const threads = analysis.threads.filter((thread) => thread.kind === "CONTRADICTION");
    expect(threads.map((thread) => [thread.concept, thread.proposition])).toEqual([["B", "P-RULE"]]);
    expect(threads[0]?.question).toContain("contradicted by E-IMPL");
    expect(analysis.contradicted).toEqual(["P-RULE"]);
  });

  it("caps what work touching the reached concept may claim at what the model understands about it", () => {
    // The reach itself is uncontested and high: the edge is demonstrated and undisputed.
    expect(analysis.propagation.reach.find((entry) => entry.concept === "B")).toMatchObject({ contested: false, confidence: "high" });
    // The grounding is not: part of what B means is disputed.
    expect(analysis.grounding.find((entry) => entry.concept === "B")).toMatchObject({ role: "reached", path: "high", confidence: "medium" });
    expect(() => workBreakdown(analysis, { workItems: [{ ...item, confidence: "high" }] })).toThrow(/licenses medium/);
    expect(() => workBreakdown(analysis, { workItems: [{ ...item, confidence: "medium" }] })).not.toThrow();
  });

  it("renders the contradiction in both briefs, and the estimator's blast surface shows the capped confidence", () => {
    const breakdown = workBreakdown(analysis, { workItems: [{ ...item, confidence: "medium" }] });
    const estimator = renderEstimatorBrief(analysis, breakdown);
    const investigation = renderInvestigationBrief(analysis);
    for (const brief of [estimator, investigation]) {
      expect(brief).toContain('P-RULE "B always notifies the customer." is CONTRADICTED: supported by E-TEST-2, contradicted by E-IMPL');
      expect(brief).toContain("[CONTRADICTION]");
    }
    expect(estimator).toContain("| ACTION | B | A -> A enables B [DEMONSTRATED] | DEMONSTRATED; understood at best DEMONSTRATED (part contradicted) | medium |");
    expect(estimator).toContain("Propagation to B (confidence high, licenses medium: understood at best DEMONSTRATED, part of it contradicted)");
  });

  it("does not thread the statement twice when a Conflict record already names it", () => {
    const withConflict = buildWorkingModel({
      ...counterexample,
      propositions: [...counterexample.propositions, { id: "P-OPPOSITE", kind: "STATEMENT", statement: "B notifies nobody.", about: ["B"] }],
      bearings: [...counterexample.bearings, supports("E-IMPL", "P-OPPOSITE")],
      conflicts: [{ id: "C-1", between: ["P-RULE", "P-OPPOSITE"], note: "The handler sends nothing." }],
    });
    const result = analyseChange(withConflict, semanticDelta(withConflict, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    const threads = result.threads.filter((thread) => thread.kind === "CONTRADICTION");
    expect(threads.map((thread) => thread.proposition)).toEqual(["C-1"]);
    // The contradicted statement is still listed, and the ceiling is still medium.
    expect(result.contradicted).toEqual(["P-RULE"]);
    expect(result.grounding.find((entry) => entry.concept === "B")?.confidence).toBe("medium");
  });

  it("keeps a contradicted edge at low: disputing the reach is worse than disputing part of the meaning", () => {
    const edgeContradicted = buildWorkingModel({
      ...counterexample,
      bearings: [supports("E-TEST", "P-EDGE"), contradicts("E-IMPL-2", "P-EDGE"), supports("E-TEST-2", "P-RULE")],
    });
    const result = analyseChange(edgeContradicted, semanticDelta(edgeContradicted, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    expect(result.grounding.find((entry) => entry.concept === "B")).toMatchObject({ path: "low", confidence: "low" });
  });
});

describe("2.7 smaller findings", () => {
  it("says which relationships a REMOVE severs, as threads for the investigator", () => {
    const model = buildWorkingModel({
      ...base,
      concepts: [
        { id: "A", name: "A", kind: "STATE" },
        { id: "B", name: "B", kind: "ACTION" },
        { id: "C", name: "C", kind: "VIEW" },
      ],
      propositions: [
        { id: "P-1", kind: "RELATIONSHIP", from: "A", relation: "ENABLES", to: "B" },
        { id: "P-2", kind: "RELATIONSHIP", from: "C", relation: "READS", to: "A" },
      ],
      bearings: [supports("E-TEST", "P-1"), supports("E-IMPL", "P-2")],
    });
    const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "REMOVE", concept: "A", statement: "gone" }] }), budget("standard"));
    const severed = analysis.threads.filter((thread) => thread.kind === "SEVERED_EDGE");
    expect(severed.map((thread) => [thread.proposition, thread.concept])).toEqual([
      ["P-1", "B"],
      ["P-2", "C"],
    ]);
    expect(severed[0]?.question).toContain("severs");
  });

  it("matches a changed path to anchors only at a segment boundary", () => {
    const model = buildWorkingModel({
      concepts: [{ id: "A", name: "A", kind: "STATE" }],
      propositions: [{ id: "P-1", kind: "STATEMENT", statement: "s", about: ["A"] }],
      evidence: [
        evidence("E-1", "IMPLEMENTATION", "orders/Symbol/Order.Approve"),
        evidence("E-2", "IMPLEMENTATION", "orders/Symbol/OrderValidator"),
        evidence("E-3", "IMPLEMENTATION", "orders/Symbol/Order"),
      ],
      bearings: [supports("E-1", "P-1"), supports("E-2", "P-1"), supports("E-3", "P-1")],
    });
    const report = staleness(model, { system: "orders", revision: "r2", changed: ["Order"] });
    expect(report.stale.map((entry) => entry.evidence)).toEqual(["E-1", "E-3"]);
  });

  it("tells the truth about a planning estimate equal to the aggregate", () => {
    const model = buildWorkingModel({
      concepts: [{ id: "A", name: "A", kind: "STATE" }],
      propositions: [{ id: "P-1", kind: "STATEMENT", statement: "s", about: ["A"] }],
      evidence: [{ id: "E-D", kind: "DOCUMENTATION", anchor: "docs/Section/1", provenance: { source: "docs/Document/manual", method: "EXTRACTED", capturedAt: AT } }],
      bearings: [supports("E-D", "P-1")],
    });
    const analysis = analyseChange(model, semanticDelta(model, { request: "x", changes: [{ kind: "MODIFY", concept: "A", statement: "s" }] }), budget("standard"));
    const item = { id: "W1", title: "t", purpose: "p", kind: "CHANGE" as const, area: "a", impacts: ["A"], evidence: [], estimate: { low: 3, high: 5 }, confidence: "medium" as const, why: "w" };
    expect(() => workBreakdown(analysis, { workItems: [item], planning: { range: { low: 3, high: 5 }, adjustment: " " } })).toThrow(/equal to the mechanical aggregate/);
    expect(() => workBreakdown(analysis, { workItems: [item], planning: { range: { low: 2, high: 5 }, adjustment: " " } })).toThrow(/departs from the mechanical aggregate/);
  });
});
