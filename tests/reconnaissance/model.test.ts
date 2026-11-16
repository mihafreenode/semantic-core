import { describe, expect, it } from "vitest";

import { buildWorkingModel, mergeModelInputs, openConflicts, staleness, standing } from "../../src/reconnaissance/index.js";
import { AT, approvalModel, contradicts, evidence, supports } from "./helpers.js";

describe("evidence is what was read or run", () => {
  it("refuses an inferred artefact: what was inferred is a proposition, not evidence", () => {
    const input = approvalModel();
    expect(() =>
      buildWorkingModel({
        ...input,
        evidence: [
          ...input.evidence,
          {
            id: "E-GUESS",
            kind: "IMPLEMENTATION",
            anchor: "orders/Symbol/Guess",
            provenance: { source: "lab/Agent/reader", method: "INFERRED", methodVersion: "v1", capturedAt: AT },
          },
        ],
      }),
    ).toThrow(/cannot be its own evidence/);
  });

  it("refuses a derived or simulator-generated artefact for the same reason", () => {
    for (const method of ["DERIVED", "SIMULATOR_GENERATED"] as const) {
      const input = approvalModel();
      expect(() =>
        buildWorkingModel({
          ...input,
          evidence: [
            ...input.evidence,
            { id: "E-X", kind: "TEST", anchor: "orders/Test/X", provenance: { source: "lab/Agent/a", method, methodVersion: "v1", capturedAt: AT } },
          ],
        }),
      ).toThrow(/Evidence is what was read or run/);
    }
  });

  it("refuses two evidence records for one artefact at one revision", () => {
    const input = approvalModel();
    expect(() =>
      buildWorkingModel({ ...input, evidence: [...input.evidence, evidence("E-DUP", "IMPLEMENTATION", "orders/Symbol/OrderValidator")] }),
    ).toThrow(/One artefact, one evidence record/);
  });

  it("lets the same artefact be recorded again at a new revision", () => {
    const input = approvalModel();
    expect(() =>
      buildWorkingModel({ ...input, evidence: [...input.evidence, evidence("E-V2", "IMPLEMENTATION", "orders/Symbol/OrderValidator", "r2")] }),
    ).not.toThrow();
  });

  it("refuses one artefact bearing twice on one proposition", () => {
    const input = approvalModel();
    expect(() =>
      buildWorkingModel({ ...input, bearings: [...input.bearings, contradicts("E-DOC", "P-IMMUTABLE")] }),
    ).toThrow(/bears twice/);
  });

  it("refuses references it cannot resolve", () => {
    const input = approvalModel();
    expect(() => buildWorkingModel({ ...input, bearings: [supports("E-NOPE", "P-IMMUTABLE")] })).toThrow(/unknown evidence/);
    expect(() => buildWorkingModel({ ...input, bearings: [supports("E-DOC", "P-NOPE")] })).toThrow(/unknown proposition/);
    expect(() =>
      buildWorkingModel({ ...input, propositions: [{ id: "P-X", kind: "RELATIONSHIP", from: "Approved", relation: "ENABLES", to: "Nowhere" }] }),
    ).toThrow(/unknown concept/);
    expect(() =>
      buildWorkingModel({ ...input, propositions: [{ id: "P-X", kind: "RELATIONSHIP", from: "Approved", relation: "RELATED_TO" as never, to: "Approve" }] }),
    ).toThrow(/relation nobody can phrase/);
  });
});

describe("standing is derived from bearings, never stored", () => {
  it("grades documentation plus enforcement plus a test as demonstrated, accepted and highly corroborated", () => {
    const grade = standing(buildWorkingModel(approvalModel()), "P-IMMUTABLE");
    expect(grade.summary).toBe("DEMONSTRATED");
    expect(grade.accepted).toBe(true);
    expect(grade.corroboration).toBe(3);
    expect(grade.confidence).toBe("high");
    expect(grade.supports).toEqual({
      asserts: ["E-DOC"],
      demonstrates: ["E-TEST-IMMUTABLE"],
      implements: ["E-VALIDATOR"],
      searched: [],
      declares: [],
      suggests: [],
      claims: [],
    });
  });

  it("strengthens as independent kinds of evidence arrive", () => {
    const base = approvalModel();
    const docOnly = buildWorkingModel({ ...base, bearings: base.bearings.filter((b) => b.proposition !== "P-IMMUTABLE" || b.evidence === "E-DOC") });
    const docAndCode = buildWorkingModel({ ...base, bearings: base.bearings.filter((b) => b.proposition !== "P-IMMUTABLE" || b.evidence !== "E-TEST-IMMUTABLE") });
    const all = buildWorkingModel(base);

    expect(standing(docOnly, "P-IMMUTABLE")).toMatchObject({ summary: "ASSERTED", confidence: "medium", corroboration: 1 });
    expect(standing(docAndCode, "P-IMMUTABLE")).toMatchObject({ summary: "ASSERTED", confidence: "high", corroboration: 2 });
    expect(standing(all, "P-IMMUTABLE")).toMatchObject({ summary: "DEMONSTRATED", confidence: "high", corroboration: 3 });
  });

  it("treats implementation alone as inferred and a candidate, not accepted meaning", () => {
    const grade = standing(buildWorkingModel(approvalModel()), "P-DEMAND");
    expect(grade.summary).toBe("INFERRED");
    expect(grade.accepted).toBe(false);
    expect(grade.confidence).toBe("low");
  });

  it("treats naming similarity alone as suspected, and a name does not corroborate", () => {
    const model = buildWorkingModel(approvalModel());
    expect(standing(model, "P-SCHEDULE")).toMatchObject({ summary: "SUSPECTED", accepted: false, confidence: "low", corroboration: 0 });

    const input = approvalModel();
    const nameAndCode = buildWorkingModel({ ...input, bearings: [...input.bearings, supports("E-HANDLER", "P-SCHEDULE")] });
    expect(standing(nameAndCode, "P-SCHEDULE")).toMatchObject({ summary: "INFERRED", corroboration: 1, confidence: "low" });
  });

  it("preserves a contradiction rather than choosing a side, whatever the count of supports", () => {
    const input = approvalModel();
    const model = buildWorkingModel({
      ...input,
      evidence: [...input.evidence, evidence("E-ADMIN", "IMPLEMENTATION", "orders/Symbol/AdminOrderController.Update")],
      bearings: [...input.bearings, contradicts("E-ADMIN", "P-IMMUTABLE")],
    });
    const grade = standing(model, "P-IMMUTABLE");
    expect(grade.summary).toBe("CONTRADICTED");
    expect(grade.accepted).toBe(false);
    expect(grade.confidence).toBe("low");
    // The three supports are still there to be read; nothing was deleted.
    expect(grade.supports.asserts).toEqual(["E-DOC"]);
    expect(grade.supports.demonstrates).toEqual(["E-TEST-IMMUTABLE"]);
    expect(grade.contradicts).toEqual(["E-ADMIN"]);
  });

  it("records nothing bearing on a proposition as unsupported, not as false", () => {
    const input = approvalModel();
    const model = buildWorkingModel({
      ...input,
      propositions: [...input.propositions, { id: "P-AUDIT", kind: "STATEMENT", statement: "Approval decisions are retained after account deletion.", about: ["Approve"] }],
    });
    expect(standing(model, "P-AUDIT")).toMatchObject({ summary: "UNSUPPORTED", accepted: false, confidence: "low" });
  });
});

describe("acceptance and conflicts", () => {
  it("lets a person accept a candidate, and only with CONFIRMED provenance", () => {
    const input = approvalModel();
    const accepted = buildWorkingModel({
      ...input,
      acceptances: [{ proposition: "P-DEMAND", provenance: { source: "team/Person/lead-engineer", method: "CONFIRMED", capturedAt: AT } }],
    });
    expect(standing(accepted, "P-DEMAND")).toMatchObject({ summary: "INFERRED", accepted: true });
    expect(standing(accepted, "P-DEMAND").acceptedBy).toMatchObject([{ id: "lead-engineer" }]);

    expect(() =>
      buildWorkingModel({
        ...input,
        acceptances: [{ proposition: "P-DEMAND", provenance: { source: "lab/Agent/a", method: "EXTRACTED", capturedAt: AT } }],
      }),
    ).toThrow(/not a further inference/);
  });

  it("does not let acceptance override a contradiction", () => {
    const input = approvalModel();
    const model = buildWorkingModel({
      ...input,
      evidence: [...input.evidence, evidence("E-ADMIN", "IMPLEMENTATION", "orders/Symbol/AdminOrderController.Update")],
      bearings: [...input.bearings, contradicts("E-ADMIN", "P-IMMUTABLE")],
      acceptances: [{ proposition: "P-IMMUTABLE", provenance: { source: "team/Person/lead", method: "CONFIRMED", capturedAt: AT } }],
    });
    expect(standing(model, "P-IMMUTABLE").accepted).toBe(false);
  });

  it("keeps a conflict open until a resolution names a refined proposition, and never a winner", () => {
    const input = approvalModel();
    const withConflict = {
      ...input,
      propositions: [
        ...input.propositions,
        { id: "P-ADMIN", kind: "STATEMENT" as const, statement: "An administrator may modify an approved order.", about: ["Approved"] },
        { id: "P-REFINED", kind: "STATEMENT" as const, statement: "Approved orders are immutable except under OverrideApprovedOrder authority.", about: ["Approved"] },
      ],
      conflicts: [{ id: "C-1", between: ["P-IMMUTABLE", "P-ADMIN"] as const, note: "Tests say immutable; the admin endpoint bypasses the validator." }],
    };
    expect(openConflicts(buildWorkingModel(withConflict)).map((c) => c.id)).toEqual(["C-1"]);

    const resolved = buildWorkingModel({
      ...withConflict,
      resolutions: [{ conflict: "C-1", refined: "P-REFINED", note: "The endpoint is a privileged exception; the rule was too broad." }],
    });
    expect(openConflicts(resolved)).toEqual([]);
    expect(resolved.conflicts.length).toBe(1);

    expect(() =>
      buildWorkingModel({ ...withConflict, resolutions: [{ conflict: "C-1", refined: "P-IMMUTABLE", note: "docs win" }] }),
    ).toThrow(/choosing a winner deletes the other/);
  });
});

describe("staleness is mechanical; meaning reassessment is not", () => {
  it("names the evidence a new revision touched and the propositions resting on it, without judging them", () => {
    const model = buildWorkingModel(approvalModel());
    const report = staleness(model, { system: "orders", revision: "r2", changed: ["orders/Symbol/ProductionReleaseHandler", "ApprovalPolicy"] });
    expect(report.stale.map((entry) => entry.evidence)).toEqual(["E-HANDLER", "E-POLICY"]);
    expect(report.reevaluate.map((entry) => [entry.proposition, entry.summary])).toEqual([
      ["P-AUTH", "INFERRED"],
      ["P-DEMAND", "INFERRED"],
      ["P-RELEASE", "DEMONSTRATED"],
    ]);
    const release = report.reevaluate.find((entry) => entry.proposition === "P-RELEASE");
    expect(release?.changedEvidence).toEqual(["E-HANDLER"]);
    expect(release?.unchangedEvidence).toEqual(["E-TEST-RELEASE"]);
  });

  it("does not call evidence read at the current revision stale", () => {
    const model = buildWorkingModel(approvalModel());
    expect(staleness(model, { system: "orders", revision: "r1", changed: ["OrderValidator"] }).stale).toEqual([]);
  });

  it("ignores changes in another repository role", () => {
    const model = buildWorkingModel(approvalModel());
    expect(staleness(model, { system: "docs", revision: "v8", changed: ["OrderValidator"] }).stale).toEqual([]);
  });
});

describe("merging findings", () => {
  it("checks findings by the same rules as the model they extend", () => {
    const findings = { concepts: [], propositions: [], evidence: [], bearings: [supports("E-DOC", "P-NOWHERE")] };
    expect(() => buildWorkingModel(mergeModelInputs(approvalModel(), findings))).toThrow(/unknown proposition/);
  });

  it("lets a findings file omit any list it adds nothing to", () => {
    // An investigation that found only that an existing artefact bears on an
    // existing proposition has no concepts, propositions or evidence to
    // declare. A missing list is not a malformed one.
    const findings = { bearings: [supports("E-DOC", "P-RELEASE")] };
    const model = buildWorkingModel(mergeModelInputs(approvalModel(), findings));
    expect(model.bearings.some((bearing) => bearing.evidence === "E-DOC" && bearing.proposition === "P-RELEASE")).toBe(true);
  });

  it("refuses a model with a list missing, naming the list", () => {
    const { concepts: _omitted, ...withoutConcepts } = approvalModel();
    expect(() => buildWorkingModel(withoutConcepts as unknown as ReturnType<typeof approvalModel>)).toThrow(/no "concepts" list/);
  });
});
