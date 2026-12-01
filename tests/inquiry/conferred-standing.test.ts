/**
 * Neutral parliamentary-record witness, also applicable to a board or tribunal.
 * Referents: record content, a participant's assertion, a constitutive decision.
 * Licences: observation demonstrates content; documentation asserts the participant's statement.
 * Forbidden inference: reading an official-looking record proves its procedural authority.
 * No conflict: the three propositions concern different referents.
 * Nearby wrong model: bear the content observation directly on the decision.
 * The final tests assert current LIMITATIONS, not desired institutional semantics.
 */
import { describe, expect, it } from "vitest";
import { buildInquiry, groundingOf, inquiryDocument, openQuestions } from "../../src/inquiry/index.js";
import type { InquiryInput } from "../../src/inquiry/index.js";
import { deliverHtml, deliverMarkdown } from "../../src/presentation/index.js";

function record(): InquiryInput {
  return {
    question: "What does the assembly record establish?",
    parties: { TARGET: ["assembly"] },
    model: {
      concepts: [{ id: "Motion", name: "Motion", kind: "RECORD" }],
      propositions: [
        { id: "P-CONTENT", kind: "STATEMENT", statement: "The record contains the words 'motion adopted' and a participant's forecast.", about: ["Motion"] },
        { id: "P-FORECAST", kind: "STATEMENT", statement: "The motion will reduce costs.", about: ["Motion"] },
        { id: "P-DECISION", kind: "STATEMENT", statement: "The assembly adopted the motion through its authorised procedure.", about: ["Motion"] },
      ],
      evidence: [
        { id: "E-CONTENT", kind: "OBSERVATION", anchor: "assembly/Record/1", provenance: { source: "assembly/Archive/1", method: "OBSERVED", capturedAt: "2026-11-30T09:00:00Z" }, excerpt: "Motion adopted. A participant forecasts reduced costs." },
        { id: "E-ASSERTION", kind: "DOCUMENTATION", anchor: "assembly/Statement/1", provenance: { source: "assembly/Record/1", method: "EXTRACTED", capturedAt: "2026-11-30T09:00:00Z" }, excerpt: "A participant forecasts reduced costs." },
      ],
      bearings: [
        { evidence: "E-CONTENT", proposition: "P-CONTENT", stance: "SUPPORTS" },
        { evidence: "E-ASSERTION", proposition: "P-FORECAST", stance: "SUPPORTS" },
      ],
    },
    scopes: { "P-CONTENT": "TARGET", "P-FORECAST": "TARGET", "P-DECISION": "TARGET" },
    questions: [{ id: "Q-AUTHORITY", text: "Which rule confers authority, for which decision, period and conditions?", about: ["P-DECISION"], exposedBy: ["E-CONTENT"], settledBy: "the competent institutional officer, with the applicable rule and authenticated record" }],
  };
}

describe("Q16 witness: content, assertion and conferred decision", () => {
  it("can keep the three referents apart, with no promotion across them", () => {
    const inquiry = buildInquiry(record());
    expect(groundingOf(inquiry, "P-CONTENT").standing.summary).toBe("DEMONSTRATED");
    expect(groundingOf(inquiry, "P-FORECAST").standing.summary).toBe("ASSERTED");
    expect(groundingOf(inquiry, "P-DECISION").standing.summary).toBe("UNSUPPORTED");
  });
  it("LIMITATION: bearing the observation one referent too far promotes the decision", () => {
    const input = record();
    const inquiry = buildInquiry({ ...input, model: { ...input.model, bearings: [...(input.model.bearings ?? []), { evidence: "E-CONTENT", proposition: "P-DECISION", stance: "SUPPORTS", note: "Assumes procedural authority without modelling its conferral." }] } });
    expect(groundingOf(inquiry, "P-DECISION").standing.summary).toBe("DEMONSTRATED");
  });
  it("LIMITATION: an acceptance records an affirmer, but cannot verify their institutional standing", () => {
    const input = record();
    const inquiry = buildInquiry({ ...input, model: { ...input.model, acceptances: [{ proposition: "P-DECISION", provenance: { source: "assembly/Visitor/1", method: "CONFIRMED", capturedAt: "2026-11-30T09:01:00Z" } }] } });
    expect(groundingOf(inquiry, "P-DECISION").standing.summary).toBe("UNSUPPORTED");
    expect(groundingOf(inquiry, "P-DECISION").standing.settled).toBe(true);
  });
  it("LIMITATION: omitted language permits a flat unsupported act after an unverified acceptance", () => {
    const input = record();
    const legacy = buildInquiry({ ...input, model: { ...input.model, acceptances: [{ proposition: "P-DECISION", provenance: { source: "assembly/Visitor/1", method: "CONFIRMED", capturedAt: "2026-11-30T09:01:00Z" } }] }, answer: [{ proposition: "P-DECISION", text: "The assembly adopted the motion through its authorised procedure." }] });
    expect(groundingOf(legacy, "P-DECISION").standing.summary).toBe("UNSUPPORTED");
    expect(legacy.answer[0]?.text).toBe("The assembly adopted the motion through its authorised procedure.");
  });
  it.each(["en", "sl"] as const)("preserves the unsupported decision and open authority question after acceptance in %s", (language) => {
    const input = record();
    const accepted: InquiryInput = {
      ...input,
      language: { canonical: language, presentation: language },
      model: {
        ...input.model,
        acceptances: [{ proposition: "P-DECISION", provenance: { source: "assembly/Visitor/1", method: "CONFIRMED", capturedAt: "2026-11-30T09:01:00Z" } }],
      },
      answer: [{ proposition: "P-DECISION", qualification: "NOT_ESTABLISHED" }],
    };
    const inquiry = buildInquiry(accepted);
    const grade = groundingOf(inquiry, "P-DECISION");
    expect(grade.standing.summary).toBe("UNSUPPORTED");
    expect(grade.standing.settled).toBe(true);
    expect(openQuestions(inquiry).map((question) => question.id)).toContain("Q-AUTHORITY");
    const qualification = language === "en" ? "It is not established that the proposition holds." : "Ni ugotovljeno, da trditev drži.";
    for (const render of [deliverMarkdown, deliverHtml]) {
      expect(render(inquiryDocument(inquiry))).toContain(qualification);
    }
    expect(() => buildInquiry({ ...accepted, answer: [{ proposition: "P-DECISION", text: "The assembly adopted the motion through its authorised procedure." }] })).toThrow(/states .* as a fact/);
  });
  it("does not let an acceptance silence contrary evidence about the decision", () => {
    const input = record();
    const contested: InquiryInput = {
      ...input,
      language: { canonical: "en", presentation: "en" },
      model: {
        ...input.model,
        evidence: [...(input.model.evidence ?? []), { id: "E-CORRECTION", kind: "DOCUMENTATION", anchor: "assembly/Correction/1", provenance: { source: "assembly/Archive/1", method: "EXTRACTED", capturedAt: "2026-11-30T09:02:00Z" }, excerpt: "The earlier record is disputed: the motion was deferred." }],
        bearings: [...(input.model.bearings ?? []), { evidence: "E-CORRECTION", proposition: "P-DECISION", stance: "CONTRADICTS" }],
        acceptances: [{ proposition: "P-DECISION", provenance: { source: "assembly/Visitor/1", method: "CONFIRMED", capturedAt: "2026-11-30T09:03:00Z" } }],
      },
      answer: [{ proposition: "P-DECISION", qualification: "DISPUTED" }],
    };
    const inquiry = buildInquiry(contested);
    expect(groundingOf(inquiry, "P-DECISION").grounding).toBe("UNRESOLVED");
    expect(groundingOf(inquiry, "P-CONTENT").standing.summary).toBe("DEMONSTRATED");
    expect(deliverMarkdown(inquiryDocument(inquiry))).toContain("The proposition is disputed; the evidence does not settle it.");
    expect(() => buildInquiry({ ...contested, answer: [{ proposition: "P-DECISION", qualification: "REPORTED" }] })).toThrow(/must be DISPUTED/);
  });
  it("does not infer present effect or ineffectiveness from the observed adoption record", () => {
    const input = record();
    const inquiry = buildInquiry({
      ...input,
      model: {
        ...input.model,
        propositions: [...(input.model.propositions ?? []), { id: "P-EFFECT", kind: "STATEMENT", statement: "The motion has effect at the time of this inquiry.", about: ["Motion"] }],
      },
      scopes: { ...input.scopes, "P-EFFECT": "TARGET" },
      questions: [...(input.questions ?? []), { id: "Q-EFFECT", text: "What establishes commencement and any suspension or reversal at the relevant time?", about: ["P-EFFECT"], exposedBy: ["E-CONTENT"], settledBy: "the competent officer with the applicable rule and dated records" }],
    });
    expect(groundingOf(inquiry, "P-CONTENT").standing.summary).toBe("DEMONSTRATED");
    expect(groundingOf(inquiry, "P-EFFECT").standing.summary).toBe("UNSUPPORTED");
    expect(groundingOf(inquiry, "P-EFFECT").standing.contradicts).toEqual([]);
    expect(openQuestions(inquiry).map((question) => question.id)).toContain("Q-EFFECT");
  });
});
