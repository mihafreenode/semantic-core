/**
 * The examination witness: supplied material about a depot, examined
 * against a fictional code and the depot's own procedure, for a reviewer
 * who will do the judging.
 *
 * What these tests prove: an expectation is knowledge and stays scoped to
 * the domain; a documented procedure is ASSERTED and an observed record is
 * DEMONSTRATED, so "written down" and "done" never merge; a claim nothing
 * bears on grounds as an inference, whether it is phrased as conformity or
 * as nonconformity, and the answer must say so; applicability resting on the
 * reviewed party's own statement is CLAIMED until someone with standing
 * settles it; and the validator refuses the source's expectation offered as
 * evidence about the depot, a question closed by fiat, and a manager's word
 * reported as established.
 */

import { describe, expect, it } from "vitest";

import { buildInquiry, groundingOf, openQuestions } from "../../src/inquiry/index.js";
import { example, withModel } from "./helpers.js";

const AT = "2026-09-20T09:00:00Z";

describe("the examination witness, end to end", () => {
  const inquiry = buildInquiry(example("audit"));

  it("keeps the expectation, the documented procedure and the observed record apart", () => {
    expect(groundingOf(inquiry, "P-EXPECT")).toMatchObject({ grounding: "KNOWLEDGE", scope: "DOMAIN", standing: { summary: "ASSERTED" } });
    expect(groundingOf(inquiry, "P-PROC")).toMatchObject({ grounding: "TARGET", standing: { summary: "ASSERTED" } });
    expect(groundingOf(inquiry, "P-RECORDED")).toMatchObject({ grounding: "TARGET", standing: { summary: "DEMONSTRATED" } });
  });

  it("grounds absence of evidence as an inference, a partial sample as unresolved, and the reviewed party's word as claimed", () => {
    expect(groundingOf(inquiry, "P-RETAINED")).toMatchObject({ grounding: "INFERENCE", standing: { summary: "UNSUPPORTED" } });
    expect(groundingOf(inquiry, "P-ALL-RECORDED")).toMatchObject({ grounding: "UNRESOLVED", standing: { summary: "CONTRADICTED" } });
    expect(groundingOf(inquiry, "P-TRAINED")).toMatchObject({ grounding: "TARGET", standing: { summary: "CLAIMED" } });
    expect(groundingOf(inquiry, "P-APPLIES")).toMatchObject({ grounding: "ASKER", standing: { summary: "CLAIMED" } });
  });

  it("leaves every question open until evidence answers it", () => {
    expect(openQuestions(inquiry).map((question) => question.id)).toEqual(["Q-APPLIES", "Q-TWO", "Q-RETENTION", "Q-TRAINED"]);
  });

  it("lets a person with standing settle applicability, after which the claim needs no hedge", () => {
    const input = example("audit");
    const settled = withModel(input, {
      acceptances: [{ proposition: "P-APPLIES", provenance: { source: "reviewer/Person/engagement-partner", method: "CONFIRMED", capturedAt: AT }, note: "Engagement letter names the care code." }],
    });
    const answer = (input.answer ?? []).map((claim) => (claim.proposition === "P-APPLIES" ? { ...claim, text: "The care code binds the depot for this review." } : claim));
    expect(() => buildInquiry({ ...settled, answer })).not.toThrow();
    expect(groundingOf(buildInquiry({ ...settled, answer }), "P-APPLIES").standing.settled).toBe(true);
  });
});

describe("the examination witness, what is refused", () => {
  it("refuses the source's expectation as evidence that the depot meets it", () => {
    const input = example("audit");
    expect(() => buildInquiry(withModel(input, { bearings: [...(input.model.bearings ?? []), { evidence: "E-CODE", proposition: "P-PROC", stance: "SUPPORTS" }] }))).toThrow(
      /Knowledge establishes what a term means or what a source expects; that the target contains, implements, supports, requires or follows it/,
    );
  });

  it("refuses absence of evidence stated as conformity, and stated as nonconformity", () => {
    const input = example("audit");
    const asConformity = (input.answer ?? []).map((claim) => (claim.proposition === "P-RETAINED" ? { ...claim, text: "Inspection records are retained as the procedure requires." } : claim));
    expect(() => buildInquiry({ ...input, answer: asConformity })).toThrow(/an inference nothing bears on/);

    const negated = withModel(input, {
      propositions: [...(input.model.propositions ?? []), { id: "P-NOT-RETAINED", kind: "STATEMENT", statement: "Inspection records are not retained.", about: ["InspectionRecord"] }],
    });
    const asNonconformity = { ...negated, scopes: { ...input.scopes, "P-NOT-RETAINED": "TARGET" as const }, answer: [...(input.answer ?? []), { proposition: "P-NOT-RETAINED", text: "The depot does not retain inspection records." }] };
    expect(() => buildInquiry(asNonconformity)).toThrow(/an inference nothing bears on/);
  });

  it("refuses a question closed by a proposition nothing bears on", () => {
    const input = example("audit");
    const closed = (input.questions ?? []).map((question) => (question.id === "Q-RETENTION" ? { ...question, answeredBy: "P-RETAINED" } : question));
    expect(() => buildInquiry({ ...input, questions: closed })).toThrow(/A question is answered by evidence, not by a proposition/);
  });

  it("refuses the manager's word reported as established, and accepts it said as claimed", () => {
    const input = example("audit");
    const flat = (input.answer ?? []).map((claim) => (claim.proposition === "P-TRAINED" ? { ...claim, text: "Inspectors are trained for the return inspection." } : claim));
    expect(() => buildInquiry({ ...input, answer: flat })).toThrow(/target evidence that only claims/);
    const hedged = (input.answer ?? []).map((claim) => (claim.proposition === "P-TRAINED" ? { ...claim, text: "Inspectors are trained for the return inspection, as claimed by the depot manager." } : claim));
    expect(() => buildInquiry({ ...input, answer: hedged })).not.toThrow();
  });
});
