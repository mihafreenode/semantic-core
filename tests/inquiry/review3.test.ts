/** Independent-review regressions: output consumers must not lose analytical origin or contrary evidence. */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildInquiry, describeGrounding, groundingOf, inquiryDocument, needsQualifier, openQuestions } from "../../src/inquiry/index.js";
import type { InquiryInput } from "../../src/inquiry/index.js";
import { requiredQualification } from "../../src/inquiry/inquiry.js";
import { qualificationLabel } from "../../src/inquiry/language.js";
import { deliverHtml, deliverMarkdown } from "../../src/presentation/index.js";

function fixture(): InquiryInput {
  return JSON.parse(readFileSync(new URL("../../docs/inquiry/example/analysis.json", import.meta.url), "utf8"));
}
function section(inquiry: ReturnType<typeof buildInquiry>, id: string) {
  return { ...inquiryDocument(inquiry), front: [], sections: inquiryDocument(inquiry).sections.filter(section => section.id === id) };
}

describe("review 3: attribution survives consumers of the answer alone", () => {
  it("keeps both generated analytical fixture formats byte-pinned", () => {
    const document = inquiryDocument(buildInquiry(fixture()));
    for (const [extension, output] of [["md", deliverMarkdown(document)], ["html", deliverHtml(document)]]) {
      expect(output).toBe(readFileSync(new URL(`../../docs/inquiry/example/analysis.${extension}`, import.meta.url), "utf8").replace(/\r\n/g, "\n"));
    }
  });
  it.each(["en", "sl"] as const)("distinguishes analyst and implementation inference in %s text and label", canonical => {
    const input = fixture();
    const analytical = buildInquiry({ ...input, language: { canonical, presentation: canonical } });
    const directInput: InquiryInput = { ...input, language: { canonical, presentation: canonical }, analyses: [], model: { ...input.model,
      evidence: input.model.evidence!.map(e => e.id === "E-OLD" ? { ...e, kind: "IMPLEMENTATION" } : e),
      bearings: [...input.model.bearings!, { evidence: "E-OLD", proposition: "SHORTER", stance: "SUPPORTS" }],
    }, answer: [{ proposition: "SHORTER", qualification: "INFERRED_FROM_EVIDENCE" }] };
    const direct = buildInquiry(directInput);
    expect(analytical.answer[0]?.text).not.toBe(direct.answer[0]?.text);
    expect(analytical.answer[0]?.text).toContain(canonical === "en" ? "analyst" : "Analitik");
    const analyticalLabel = qualificationLabel(canonical, requiredQualification(groundingOf(analytical, "SHORTER")));
    const directLabel = qualificationLabel(canonical, requiredQualification(groundingOf(direct, "SHORTER")));
    expect(analyticalLabel).not.toBe(directLabel);
    expect(analyticalLabel).toContain(canonical === "en" ? "Analyst inference" : "Analitični sklep");
    expect(groundingOf(analytical, "SHORTER").standing.summary).toBe("UNSUPPORTED");
    expect(groundingOf(direct, "SHORTER").standing.summary).toBe("INFERRED");
    expect(() => buildInquiry({ ...directInput, answer: [{ proposition: "SHORTER", qualification: "ANALYST_INFERENCE" }] })).toThrow(/must be INFERRED_FROM_EVIDENCE/);
    expect(() => buildInquiry({ ...input, answer: [{ proposition: "SHORTER", qualification: "INFERRED_FROM_EVIDENCE" }] })).toThrow(/must be ANALYST_INFERENCE/);
  });
  it("keeps the exported qualifier predicate strict even if a consumer requests acceptance exemption", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, model: { ...input.model, acceptances: [{ proposition: "SHORTER", provenance: { source: "archive/Visitor/1", method: "CONFIRMED", capturedAt: "2026-12-01T09:00:00Z" } }] } });
    expect(needsQualifier(groundingOf(built, "SHORTER"), true)).toBe(true);
  });
});

describe("review 3: every analytical block discloses the conclusion's own evidence", () => {
  it.each(["en", "sl"] as const)("shows a contradicted conclusion outside the answer in %s trace", presentation => {
    const input = fixture();
    const built = buildInquiry({ ...input, language: { canonical: "en", presentation }, answer: [], model: { ...input.model,
      evidence: [...input.model.evidence!, { id: "E-COUNTER", kind: "OBSERVATION", anchor: "archive/Record/counter", provenance: { source: "archive/Record/counter", method: "OBSERVED", capturedAt: "2026-12-01T09:00:00Z" } }],
      bearings: [...input.model.bearings!, { evidence: "E-COUNTER", proposition: "SHORTER", stance: "CONTRADICTS" }],
    } });
    for (const render of [deliverMarkdown, deliverHtml]) {
      const output = render(section(built, "trace"));
      expect(output).toContain("E-COUNTER");
      expect(output).toContain(presentation === "en" ? "CONTRADICTED" : "Z NASPROTNIMI DOKAZI");
      expect(output).toContain(presentation === "en" ? "contradicts" : "nasprotuje");
      expect(output).toContain("SHORTER");
    }
  });
});

describe("review 3: premise grades and parties survive prose rendering", () => {
  it("keeps different parties and grades attached to the right premise", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, parties: { ASKER: ["author"], TARGET: ["archive"] }, model: { ...input.model,
      evidence: input.model.evidence!.map(e => e.id === "E-OLD" ? { ...e, anchor: "author/Document/old", kind: "DOCUMENTATION" } : e),
    } });
    for (const id of ["understanding", "answer", "trace"]) {
      const doc = section(built, id);
      const prose = { ...doc, sections: doc.sections.map(section => ({ ...section, blocks: section.blocks.filter(block => block.kind !== "table") })) };
      for (const render of [deliverMarkdown, deliverHtml]) {
        const output = render(prose);
        expect(output).toContain("Premise OLD: The old schedule specifies twelve calendar months.; ASSERTED; the asker's word and nothing else");
        expect(output).toContain("Premise NEW: The new schedule specifies eight calendar months.; DEMONSTRATED; evidence from the target");
      }
    }
  });
  it("LIMITATION: an unrelated supported premise does not verify the authored reasoning", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, analyses: [{ proposition: "SHORTER", premises: ["OLD"], rationale: "Because." }] });
    expect(built.answer[0]?.text).toContain("analyst infers");
    expect(built.answer[0]?.text).toContain("reasoning is not mechanically verified");
    expect(groundingOf(built, "SHORTER").standing.summary).toBe("UNSUPPORTED");
  });
  it.each(["DOCUMENTATION", "IMPLEMENTATION", "SEARCH"] as const)("retains a %s premise's grade and source party in each analytical section", kind => {
    const input = fixture();
    const model = { ...input.model, evidence: input.model.evidence!.map(e => ({ ...e, kind, ...(kind === "SEARCH" ? { enumeration: { set: "Both schedule records at their recorded revisions", by: "TEXT" as const } } : {}) })) };
    for (const presentation of ["en", "sl"] as const) {
      const built = buildInquiry({ ...input, language: { canonical: "en", presentation }, parties: { ASKER: ["archive"] }, model });
      const ground = groundingOf(built, "SHORTER");
      expect(ground.analysis?.basisSupported).toBe(true);
      expect(ground.analysis?.premises[0]?.standing.summary).toBe(kind === "DOCUMENTATION" ? "ASSERTED" : "INFERRED");
      expect(ground.analysis?.premises[0]?.grounding).toBe("ASKER");
      expect(describeGrounding(ground, presentation)).toContain(presentation === "en" ? "an analyst conclusion" : "analitični sklep");
      expect(describeGrounding(ground, presentation)).toContain(presentation === "en" ? "confer no standing" : "ne prenašajo dokaznega statusa");
      for (const id of ["understanding", "answer", "trace"]) {
        // Inspect prose separately from tables: trace evidence ids alone cannot protect these lines.
        const doc = section(built, id);
        const prose = { ...doc, sections: doc.sections.map(section => ({ ...section, blocks: section.blocks.filter(block => block.kind !== "table") })) };
        for (const render of [deliverMarkdown, deliverHtml]) {
          const output = render(prose);
          expect(output).toContain(presentation === "en" ? "Premise OLD:" : "Premisa OLD:");
          expect(output).toContain(presentation === "en" ? "the asker's word and nothing else" : "zgolj navedba spraševalca");
          expect(output).toContain(presentation === "en" ? (kind === "DOCUMENTATION" ? "ASSERTED" : "INFERRED") : (kind === "DOCUMENTATION" ? "NAVEDENO V VIRU" : "IZPELJANO"));
        }
      }
      for (const render of [deliverMarkdown, deliverHtml]) expect(render(section(built, "trace"))).toContain(presentation === "en" ? "Analytical premises are not direct evidence for the conclusion." : "Premise analize niso neposredni dokazi za sklep.");
    }
  });
  it("LIMITATION: a resolution does not erase the original premise's direct support", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, scopes: { ...input.scopes, REFINED: "TARGET" }, model: { ...input.model,
      propositions: [...input.model.propositions!, { id: "REFINED", kind: "STATEMENT", statement: "The schedules concern different record classes.", about: ["Schedule"] }],
      conflicts: [{ id: "C", between: ["OLD", "NEW"], note: "Initially treated as incompatible readings of one schedule." }],
      resolutions: [{ conflict: "C", refined: "REFINED", note: "Distinguish the record classes; no bearing is deleted." }],
    } });
    expect(groundingOf(built, "SHORTER").analysis?.basisSupported).toBe(true);
    expect(groundingOf(built, "SHORTER").standing.summary).toBe("UNSUPPORTED");
  });
  it("LIMITATION: about and answeredBy are references, not an entailment check", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, questions: [{ id: "Q", text: "Does the comparison hold?", about: ["SHORTER"], settledBy: "a reviewer", answeredBy: "OLD" }] });
    expect(openQuestions(built)).toEqual([]);
    expect(groundingOf(built, "SHORTER").standing.summary).toBe("UNSUPPORTED");
  });
});
