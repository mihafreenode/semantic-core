/**
 * The retrieval witness: a question about a corpus Semantic Core has never
 * seen, answered with knowledge kept apart from what the corpus says.
 *
 * What these tests prove: the complete flow builds and grounds as the method
 * says (the asker's word CLAIMED, knowledge ASSERTED about the domain, the
 * target ASSERTED about itself, the tested interpretation UNRESOLVED once
 * contradicted); and the validator refuses the states the method forbids:
 * an interpretation stated flatly before or after the evidence turned
 * against it, a query whose purpose does not fit what it is for, knowledge
 * yielded as if retrieved, knowledge bearing on the target, and the asker's
 * word reported back as established.
 */

import { describe, expect, it } from "vitest";

import { buildInquiry, groundingOf, openQuestions, supersededProcedures, traceOf } from "../../src/inquiry/index.js";
import { example, withModel } from "./helpers.js";

describe("the retrieval witness, end to end", () => {
  const inquiry = buildInquiry(example("rag"));

  it("grounds each proposition from the parties of its evidence, never from a word the agent wrote", () => {
    expect(groundingOf(inquiry, "P-INVOICED")).toMatchObject({ grounding: "ASKER", scope: "TARGET", supportedBy: ["ASKER"], standing: { summary: "CLAIMED" } });
    expect(groundingOf(inquiry, "P-EXTENSION-MEANING")).toMatchObject({ grounding: "KNOWLEDGE", scope: "DOMAIN", standing: { summary: "ASSERTED" } });
    expect(groundingOf(inquiry, "P-ALLOWED")).toMatchObject({ grounding: "TARGET", supportedBy: ["TARGET"], standing: { summary: "ASSERTED" } });
    expect(groundingOf(inquiry, "P-AMENDS-INVOICE")).toMatchObject({ grounding: "UNRESOLVED", supportedBy: [], standing: { summary: "CONTRADICTED" } });
  });

  it("leaves the question nothing answered open, with who could settle it", () => {
    expect(openQuestions(inquiry).map((question) => question.id)).toEqual(["Q-RATE"]);
    expect(openQuestions(inquiry)[0]?.settledBy).toContain("pricing pages");
  });

  it("supersedes the query for an answered question and the test of a contradicted interpretation", () => {
    expect(supersededProcedures(inquiry).map((entry) => [entry.procedure.id, entry.because])).toEqual([
      ["PR-2", "question Q-ALLOWED is answered by P-ALLOWED"],
      ["PR-3", "P-AMENDS-INVOICE is contradicted by E-WIKI-BILLING"],
    ]);
  });

  it("traces a claim back through its evidence to the query and the question", () => {
    const claim = inquiry.answer.find((entry) => entry.proposition === "P-NEW-PERIOD");
    expect(claim).toBeDefined();
    const trace = traceOf(inquiry, claim ?? inquiry.answer[0]!);
    expect(trace.grounding.grounding).toBe("TARGET");
    expect(trace.steps.map((step) => [step.evidence.id, step.party, step.licence, step.procedures.map((procedure) => procedure.id)])).toEqual([["E-WIKI-BILLING", "TARGET", "asserts", ["PR-2", "PR-3"]]]);
    expect(trace.questions.map((question) => question.id)).toEqual(["Q-ALLOWED"]);
  });

  it("grounds a proposition the asker and the target both support in the target, not in the asker", () => {
    const input = example("rag");
    const both = buildInquiry(withModel(input, { bearings: [...(input.model.bearings ?? []), { evidence: "E-TURN-1", proposition: "P-ALLOWED", stance: "SUPPORTS" }] }));
    expect(groundingOf(both, "P-ALLOWED")).toMatchObject({ grounding: "TARGET", supportedBy: ["ASKER", "TARGET"] });
  });
});

describe("the retrieval witness, what is refused", () => {
  /** The inquiry before anything was retrieved: the asker's turn, the glossary, the interpretation, no target evidence. */
  function beforeRetrieval() {
    const input = example("rag");
    return {
      ...withModel(input, {
        evidence: (input.model.evidence ?? []).filter((item) => !item.anchor.toString().startsWith("wiki/")),
        bearings: (input.model.bearings ?? []).filter((bearing) => ["E-TURN-1", "E-GLOSSARY"].includes(bearing.evidence)),
      }),
      questions: (input.questions ?? []).map((question) => (question.id === "Q-RATE" ? question : { ...question, answeredBy: undefined })).filter((question) => question.id !== "Q-RATE"),
      procedures: (input.procedures ?? []).filter((procedure) => procedure.id !== "PR-4"),
      yields: [],
      answer: [],
    };
  }

  it("refuses an interpretation stated as a fact before anything bears on it, and accepts it said as not established", () => {
    const before = beforeRetrieval();
    expect(groundingOf(buildInquiry(before), "P-AMENDS-INVOICE").grounding).toBe("INFERENCE");
    expect(() => buildInquiry({ ...before, answer: [{ proposition: "P-AMENDS-INVOICE", text: "The corpus amends the issued invoice for an extension." }] })).toThrow(/an inference nothing bears on/);
    expect(() => buildInquiry({ ...before, answer: [{ proposition: "P-AMENDS-INVOICE", text: "Whether the corpus amends the issued invoice is not established; nothing has been retrieved yet." }] })).not.toThrow();
  });

  it("refuses the same interpretation stated as a fact after the evidence contradicted it", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, answer: [...(input.answer ?? []), { proposition: "P-AMENDS-INVOICE", text: "The corpus amends the issued invoice for an extension." }] })).toThrow(/contradicted by citable evidence/);
  });

  it("refuses a query whose purpose does not fit what it is for", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, procedures: [...(input.procedures ?? []), { id: "PR-X", purpose: "TEST", for: "Q-ALLOWED", text: "prolongation invoice" }] })).toThrow(/TEST is for a proposition/);
    expect(() => buildInquiry({ ...input, procedures: [...(input.procedures ?? []), { id: "PR-X", purpose: "TRANSLATE", for: "P-ALLOWED", text: "prolongation" }] })).toThrow(/TRANSLATE is for a concept/);
    expect(() => buildInquiry({ ...input, procedures: [...(input.procedures ?? []), { id: "PR-X", purpose: "EXPAND" as never, for: "Extension", text: "more words" }] })).toThrow(/expansion, not a plan/);
  });

  it("refuses knowledge yielded as if it had been retrieved from the corpus", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, yields: [...(input.yields ?? []), { procedure: "PR-1", evidence: "E-GLOSSARY" }] })).toThrow(/knowledge evidence.*consulted, not retrieved/);
  });

  it("refuses knowledge bearing on what the corpus says", () => {
    const input = example("rag");
    expect(() => buildInquiry(withModel(input, { bearings: [...(input.model.bearings ?? []), { evidence: "E-GLOSSARY", proposition: "P-ALLOWED", stance: "SUPPORTS" }] }))).toThrow(
      /is knowledge and bears on "P-ALLOWED", a proposition about the target/,
    );
  });

  it("refuses the asker's word reported back as established, and accepts it attributed", () => {
    const input = example("rag");
    const flat = (input.answer ?? []).map((claim) => (claim.proposition === "P-INVOICED" ? { ...claim, text: "The rental has already been invoiced." } : claim));
    expect(() => buildInquiry({ ...input, answer: flat })).toThrow(/the asker's word and nothing else/);
    const attributed = (input.answer ?? []).map((claim) => (claim.proposition === "P-INVOICED" ? { ...claim, text: "As you described it, the rental has already been invoiced." } : claim));
    expect(() => buildInquiry({ ...input, answer: attributed })).not.toThrow();
  });
});
