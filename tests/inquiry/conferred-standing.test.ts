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
import { buildInquiry, groundingOf } from "../../src/inquiry/index.js";
import type { InquiryInput } from "../../src/inquiry/index.js";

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
});
