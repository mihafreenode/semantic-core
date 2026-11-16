/**
 * Two refusals and one distinction from the second real run.
 *
 * A proposition says what it is about: what the software means (the default)
 * or how it is built. A construction fact is graded and rendered like any
 * proposition and is never demanded as a product difference. And one edge is
 * one proposition: two readers stating the same relationship twice is
 * refused, because nothing downstream could tell the doubled corroboration
 * from two independent facts.
 */

import { describe, expect, it } from "vitest";

import { buildWorkingModel, checkDraft, renderProductDocumentation } from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";
import { approvalModel, contradicts, evidence, supports } from "./helpers.js";

function withConstruction(): WorkingModelInput {
  const base = approvalModel();
  return {
    ...base,
    concepts: [...base.concepts, { id: "Platform", name: "Platform", kind: "EXTERNAL" }],
    propositions: [
      ...base.propositions,
      { id: "P-PLATFORM", kind: "STATEMENT", statement: "The system targets platform version 8.", about: ["Platform"], subject: "CONSTRUCTION" },
    ],
    evidence: [...base.evidence, evidence("E-README", "DOCUMENTATION", "docs/Section/readme-requirements"), evidence("E-PROJECT", "IMPLEMENTATION", "app/File/project-manifest")],
    bearings: [...base.bearings, supports("E-README", "P-PLATFORM"), contradicts("E-PROJECT", "P-PLATFORM")],
  };
}

describe("a proposition says what it is about", () => {
  it("defaults to MEANING and accepts CONSTRUCTION, refusing anything else", () => {
    const model = buildWorkingModel(withConstruction());
    expect(model.propositions.get("P-IMMUTABLE")?.subject).toBe("MEANING");
    expect(model.propositions.get("P-PLATFORM")?.subject).toBe("CONSTRUCTION");
    const bad = withConstruction();
    expect(() => buildWorkingModel({ ...bad, propositions: [...bad.propositions.slice(0, -1), { ...bad.propositions[bad.propositions.length - 1]!, subject: "GOSSIP" as never }] })).toThrow(/one of MEANING, CONSTRUCTION/);
  });

  it("is graded and rendered like any proposition, marked as construction, and never demanded as a product difference", () => {
    const model = buildWorkingModel(withConstruction());
    const page = renderProductDocumentation(model, { title: "Platform", roots: ["Platform"] });
    expect(page).toContain("- P-PLATFORM: [construction] The system targets platform version 8.  ");
    expect(page).toContain("  CONTRADICTED, confidence low, candidate");
    expect(page).toContain("- Contradicted (about how the system is built, not a product difference): P-PLATFORM");
    const draft = "The system targets platform version 8 according to the readme, which the project manifest contradicts [[P-PLATFORM]].\n";
    const check = checkDraft(model, `${draft}\nUnreviewed against source.\n`, { roots: ["Platform"] });
    expect(check.findings).toEqual([]);
    expect(check.examined.DIFFERENCE_OMITTED).toBe(0);
    expect(check.examined.DIFFERENCES_SECTION_MISSING).toBe(0);
  });
});

describe("one edge is one proposition", () => {
  it("refuses two propositions stating the same relationship", () => {
    const base = approvalModel();
    const twice: WorkingModelInput = {
      ...base,
      propositions: [...base.propositions, { id: "P-RELEASE-AGAIN", kind: "RELATIONSHIP", from: "Approved", relation: "ENABLES", to: "ProductionRelease" }],
    };
    expect(() => buildWorkingModel(twice)).toThrow(/"P-RELEASE" and "P-RELEASE-AGAIN" both state Approved ENABLES ProductionRelease/);
  });

  it("lets the reverse edge, a different relation, and a different cardinality stand as their own propositions", () => {
    const base = approvalModel();
    const fine: WorkingModelInput = {
      ...base,
      propositions: [
        ...base.propositions,
        { id: "P-REVERSE", kind: "RELATIONSHIP", from: "ProductionRelease", relation: "READS", to: "Approved" },
        { id: "P-OTHER", kind: "RELATIONSHIP", from: "Approved", relation: "TRIGGERS", to: "ProductionRelease" },
        // Two claims about the shape of one edge are two claims; a conflict between them is data, not a duplicate.
        { id: "P-RELEASE-MANY", kind: "RELATIONSHIP", from: "Approved", relation: "ENABLES", to: "ProductionRelease", cardinality: "1..*" },
      ],
    };
    expect(buildWorkingModel(fine).propositions.size).toBe(base.propositions.length + 3);
  });
});
