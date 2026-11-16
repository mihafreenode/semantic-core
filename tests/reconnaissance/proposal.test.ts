/**
 * A proposed screen checked against the working model.
 *
 * What these tests guard: a label the model does not know rendered as if it
 * did; a concept known by name only rendered as meaning; an offered state
 * treated as an action; an action with no recorded authority offered without
 * a gap; structure a layout assumes rendered where nothing is recorded; a
 * presentation claim counted as a gap; and the proposal entering the model.
 */

import { describe, expect, it } from "vitest";

import { buildWorkingModel, proposalDocument, renderProposal, resolveProposal } from "../../src/reconnaissance/index.js";
import type { ScreenProposal, WorkingModelInput } from "../../src/reconnaissance/index.js";
import { texts } from "../../src/presentation/index.js";
import { approvalModel, evidence, supports } from "./helpers.js";

function screened(): WorkingModelInput {
  const base = approvalModel();
  return {
    ...base,
    concepts: [
      ...base.concepts,
      { id: "Order", name: "Order", kind: "ENTITY" },
      { id: "Customer", name: "Customer", kind: "ENTITY" },
      { id: "Ghost", name: "Ghost", kind: "ENTITY" },
      { id: "ApprovalPage", name: "Approval screen", kind: "VIEW" },
    ],
    propositions: [
      ...base.propositions,
      { id: "P-ORDER-CUSTOMER", kind: "RELATIONSHIP", from: "Order", relation: "HAS", to: "Customer", cardinality: "1" },
      { id: "P-VIEW-ORDER", kind: "RELATIONSHIP", from: "ApprovalPage", relation: "READS", to: "Order" },
    ],
    evidence: [...base.evidence, evidence("E-FK", "SCHEMA", "db/Column/orders.customer_id"), evidence("E-PAGE", "IMPLEMENTATION", "ui/Component/ApprovalPage")],
    bearings: [...base.bearings, supports("E-FK", "P-ORDER-CUSTOMER"), supports("E-PAGE", "P-VIEW-ORDER")],
  };
}

const input = screened();
const model = buildWorkingModel(input);

const proposal: ScreenProposal = {
  name: "Approval workspace",
  proposal: "Orders left, the selected order's customer right, with Approve and Release and a Reject button.",
  source: "stakeholder/Note/workspace",
  shows: ["Order", "customer", "Ghost", "Nowhere", "Approved"],
  offers: ["Approve order", "Production release", "Reject", "Approved"],
  relates: [
    { from: "Order", to: "Customer" },
    { from: "Order", to: "Approved" },
  ],
  presentation: ["two panes"],
};

const resolution = resolveProposal(model, proposal);

describe("each label the screen claims is answered from the model", () => {
  it("resolves by id or by name, and grades what the model can vouch for", () => {
    const byLabel = new Map(resolution.shows.map((entry) => [entry.label, entry]));
    expect(byLabel.get("Order")).toMatchObject({ availability: "CANDIDATE", understood: "INFERRED, medium", shownBy: ["Approval screen"] });
    expect(byLabel.get("customer")).toMatchObject({ availability: "CANDIDATE", concept: { id: "Customer" } });
    expect(byLabel.get("Approved")).toMatchObject({ availability: "RESOLVED", understood: "DEMONSTRATED, high", shownBy: [] });
  });

  it("says when a concept is a name and nothing else, and when there is no such concept", () => {
    const byLabel = new Map(resolution.shows.map((entry) => [entry.label, entry]));
    expect(byLabel.get("Ghost")).toMatchObject({ availability: "NAMED" });
    expect(byLabel.get("Ghost")?.gap).toContain("known by name only");
    expect(byLabel.get("Nowhere")?.availability).toBe("MISSING");
    expect(byLabel.get("Nowhere")?.concept).toBeUndefined();
    expect(byLabel.get("Nowhere")?.gap).toContain('No concept named "Nowhere"');
  });

  it("counts availabilities across what is shown and offered", () => {
    expect(resolution.counts).toEqual({ RESOLVED: 3, CANDIDATE: 3, NAMED: 1, MISSING: 2 });
  });
});

describe("what the screen would offer", () => {
  const byLabel = new Map(resolution.offers.map((entry) => [entry.label, entry]));

  it("renders an action's recorded authority and conditions with their standings", () => {
    const approve = byLabel.get("Approve order");
    expect(approve?.isAction).toBe(true);
    expect(approve?.requires.map((entry) => [entry.clause, entry.standing.summary])).toEqual([["requires Manager authority", "INFERRED"]]);
    // Its authority is recorded, so no authority gap; but the action itself is only inferred, and that gap stays.
    expect(approve?.availability).toBe("CANDIDATE");
    expect(approve?.gap).toContain("nothing accepted says what it means");
  });

  it("exposes an action nothing guards, and a command the model does not know", () => {
    expect(byLabel.get("Production release")?.gap).toContain("requires no recorded authority");
    expect(byLabel.get("Production release")?.conditions.map((entry) => entry.clause)).toEqual(["enabled by Approved"]);
    expect(byLabel.get("Reject")).toMatchObject({ availability: "MISSING", isAction: false });
  });

  it("refuses to offer a state as if it were an action", () => {
    expect(byLabel.get("Approved")?.isAction).toBe(false);
    expect(byLabel.get("Approved")?.gap).toContain("is a STATE, not an action");
  });
});

describe("structure the layout assumes", () => {
  it("finds what is recorded between two concepts, with cardinality", () => {
    expect(resolution.relates[0]?.relationships.map((entry) => [entry.id, entry.cardinality])).toEqual([["P-ORDER-CUSTOMER", "1"]]);
    expect(resolution.relates[0]?.gap).toBeUndefined();
  });

  it("exposes structure nothing records", () => {
    expect(resolution.relates[1]?.relationships).toEqual([]);
    expect(resolution.relates[1]?.gap).toContain("No relationship is recorded between Order and Approved");
  });
});

describe("the check is a perspective, not a change", () => {
  it("lists presentation claims apart from gaps", () => {
    expect(resolution.presentation).toEqual(["two panes"]);
    expect(resolution.gaps.some((entry) => entry.includes("two panes"))).toBe(false);
    // Four shown labels with gaps, the three offered ones (candidate action, unguarded action, state, missing command), one assumed relationship.
    expect(resolution.gaps.length).toBe(9);
  });

  it("changes nothing in the model", () => {
    const before = JSON.stringify(input);
    resolveProposal(model, proposal);
    renderProposal(model, proposal);
    expect(JSON.stringify(input)).toBe(before);
    expect(model.propositions.has("Reject")).toBe(false);
    expect(model.concepts.has("Nowhere")).toBe(false);
  });

  it("renders the proposal verbatim, every gap in words, and no markup in the document", () => {
    const document = proposalDocument(model, proposal);
    const strings = texts(document);
    expect(strings).toContain(proposal.proposal);
    for (const value of strings) expect(value, value).not.toMatch(/<[a-z/!]|class=/i);
    const markdown = renderProposal(model, proposal);
    expect(markdown).toContain("# Proposed screen: Approval workspace");
    expect(markdown).toContain('- No concept named "Nowhere" is in the model.');
    expect(markdown).toContain("- P-ORDER-CUSTOMER: Order has Customer (1)  ");
    expect(markdown).toContain("- MISSING: 2");
    expect(markdown).toContain("9 gaps.");
    expect(renderProposal(model, proposal)).toBe(markdown);
  });

  it("refuses a proposal without a name or without the proposer's words", () => {
    expect(() => resolveProposal(model, { ...proposal, name: " " })).toThrow(/needs a name/);
    expect(() => resolveProposal(model, { ...proposal, proposal: "" })).toThrow(/verbatim/);
  });

  it("says when the model can answer everything, so a clean check is not silence", () => {
    const clean = renderProposal(model, { name: "Approved list", proposal: "A list of approved orders.", shows: ["Approved"] });
    expect(clean).toContain("The model can answer every label the screen claims.");
    expect(clean).toContain("- RESOLVED: 1");
  });
});
