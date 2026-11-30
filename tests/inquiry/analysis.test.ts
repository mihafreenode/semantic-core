/** Neutral comparison witness; authored reasoning is not an observed fact or a proof. */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildInquiry, groundingOf, inquiryDigest, inquiryDocument, traceOf } from "../../src/inquiry/index.js";
import type { Analysis, InquiryInput } from "../../src/inquiry/index.js";
import { deliverHtml, deliverMarkdown } from "../../src/presentation/index.js";

function fixture(): InquiryInput {
  return JSON.parse(readFileSync(new URL("../../docs/inquiry/example/analysis.json", import.meta.url), "utf8"));
}
function withoutAnswer(input = fixture()): InquiryInput { return { ...input, answer: [] }; }

describe("analytical conclusions are separate from evidence", () => {
  it("qualifies the comparison without propagating premise standing or closing a question", () => {
    const built = buildInquiry(fixture());
    const ground = groundingOf(built, "SHORTER");
    expect(ground.standing.summary).toBe("UNSUPPORTED");
    expect(ground.supportedBy).toEqual([]);
    expect(ground.analysis?.basisSupported).toBe(true);
    expect(ground.analysis?.premises.map(p => p.standing.summary)).toEqual(["DEMONSTRATED", "DEMONSTRATED"]);
    expect(built.answer[0]?.text).toContain("inferred from the recorded evidence");
    expect(() => buildInquiry({ ...fixture(), questions: [{ id: "Q", text: "Is the period shorter?", about: ["SHORTER"], settledBy: "an independent reviewer", answeredBy: "SHORTER" }] })).toThrow();
  });
  it("traces premises through their evidence and procedures without inventing direct support", () => {
    const built = buildInquiry({ ...fixture(), procedures: [{ id: "READ", purpose: "EVIDENCE", for: "OLD", text: "Read the old schedule." }], yields: [{ procedure: "READ", evidence: "E-OLD" }] });
    const trace = traceOf(built, built.answer[0]!);
    expect(trace.steps).toEqual([]);
    expect(trace.premises?.map(p => p.claim.proposition)).toEqual(["OLD", "NEW"]);
    expect(trace.premises?.[0]?.steps[0]?.evidence.id).toBe("E-OLD");
    expect(trace.premises?.[0]?.steps[0]?.procedures[0]?.id).toBe("READ");
  });
  it.each(["SUPPORTS"] as const)("refuses an observation borne directly on the analyst conclusion (%s)", stance => {
    const input = fixture();
    expect(() => buildInquiry({ ...input, model: { ...input.model, bearings: [...input.model.bearings!, { evidence: "E-OLD", proposition: "SHORTER", stance }] } })).toThrow(/direct SUPPORTS/);
  });
  it("requires the qualification even after acceptance, and rejects flat or unrelated prose", () => {
    const input = fixture();
    const model = { ...input.model, acceptances: [{ proposition: "SHORTER", provenance: { source: "archive/Reviewer/1", method: "CONFIRMED" as const, capturedAt: "2026-11-30T10:00:00Z" } }] };
    for (const text of [input.model.propositions![2]!.kind === "STATEMENT" ? input.model.propositions![2]!.statement : "", "The conclusion is proved."]) {
      expect(() => buildInquiry({ ...input, model, answer: [{ proposition: "SHORTER", text }] })).toThrow(/as a fact/);
    }
    expect(() => buildInquiry({ ...input, model })).not.toThrow();
    expect(() => buildInquiry({ ...input, answer: [{ proposition: "SHORTER", qualification: "REPORTED" }] })).toThrow(/must be INFERRED_FROM_EVIDENCE/);
  });
  it.each(["missing", "contradicted", "claimed", "named", "open conflict"])("does not hide a %s premise", condition => {
    const input = fixture();
    let model = input.model;
    if (condition === "missing") model = { ...model, bearings: model.bearings!.filter(b => b.proposition !== "NEW") };
    if (condition === "contradicted") model = { ...model, bearings: [...model.bearings!, { evidence: "E-OLD", proposition: "NEW", stance: "CONTRADICTS" }] };
    if (condition === "claimed" || condition === "named") model = { ...model, evidence: model.evidence!.map(e => e.id === "E-NEW" ? { ...e, kind: condition === "claimed" ? "TESTIMONY" : "NAMING" } : e) };
    if (condition === "open conflict") model = { ...model, conflicts: [{ id: "C", between: ["OLD", "NEW"], note: "These readings cannot both hold in this deliberately conflicting variant." }] };
    expect(() => buildInquiry({ ...input, model })).toThrow(/must be NOT_ESTABLISHED/);
    const built = buildInquiry({ ...input, model, answer: [{ proposition: "SHORTER", qualification: "NOT_ESTABLISHED" }] });
    expect(groundingOf(built, "SHORTER").analysis?.basisSupported).toBe(false);
    expect(groundingOf(built, "SHORTER").standing.summary).toBe("UNSUPPORTED");
    expect(deliverMarkdown(inquiryDocument(built))).toContain("analytical basis is incomplete or disputed");
  });
  it("keeps a contradiction of the conclusion distinct from a disputed premise", () => {
    const input = fixture();
    const model = { ...input.model, bearings: [...input.model.bearings!, { evidence: "E-OLD", proposition: "SHORTER", stance: "CONTRADICTS" as const }] };
    expect(() => buildInquiry({ ...input, model })).toThrow(/must be DISPUTED/);
    const built = buildInquiry({ ...input, model, answer: [{ proposition: "SHORTER", qualification: "DISPUTED" }] });
    expect(groundingOf(built, "SHORTER").standing.summary).toBe("CONTRADICTED");
    expect(() => buildInquiry({ ...input, model, answer: [], questions: [{ id: "Q", text: "Is the period shorter?", about: ["SHORTER"], settledBy: "an independent reviewer", answeredBy: "SHORTER" }] })).toThrow(/analytical conclusion cannot close/);
  });
  it("does not let acceptance repair an unsupported premise", () => {
    const input = fixture();
    const model = { ...input.model, bearings: input.model.bearings!.filter(b => b.proposition !== "NEW"), acceptances: [{ proposition: "NEW", provenance: { source: "archive/Visitor/1", method: "CONFIRMED" as const, capturedAt: "2026-11-30T10:00:00Z" } }] };
    expect(() => buildInquiry({ ...input, model })).toThrow(/must be NOT_ESTABLISHED/);
  });
  it("cannot launder domain knowledge through a premise into a target fact", () => {
    const input = fixture();
    expect(() => buildInquiry({ ...input, scopes: { ...input.scopes, OLD: "DOMAIN" } })).toThrow(/same scope/);
    expect(() => buildInquiry({ ...input, parties: { KNOWLEDGE: ["archive"] } })).toThrow(/knowledge/);
  });
  it("can record a domain comparison without calling it a target fact", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, parties: { KNOWLEDGE: ["archive"] }, scopes: { OLD: "DOMAIN", NEW: "DOMAIN", SHORTER: "DOMAIN" } });
    expect(groundingOf(built, "SHORTER").analysis?.premises[0]?.grounding).toBe("KNOWLEDGE");
  });
  it.each([
    { analyses: [{ proposition: "SHORTER", premises: [], rationale: "Compare." }], error: /nonempty list/ },
    { analyses: [{ proposition: "SHORTER", premises: ["OLD", "OLD"], rationale: "Compare." }], error: /distinct premises/ },
    { analyses: [{ proposition: "SHORTER", premises: ["UNKNOWN"], rationale: "Compare." }], error: /unknown premise/ },
    { analyses: [{ proposition: "UNKNOWN", premises: ["OLD"], rationale: "Compare." }], error: /unknown proposition/ },
    { analyses: [{ proposition: "SHORTER", premises: ["SHORTER"], rationale: "Compare." }], error: /chained analyses/ },
    { analyses: [{ proposition: "SHORTER", premises: ["OLD"], rationale: " " }], error: /rationale.*empty/ },
    { analyses: [{ proposition: "SHORTER", premises: ["OLD"], rationale: "Compare.", standing: "DEMONSTRATED" }], error: /cannot author standing/ },
    { analyses: [null], error: /names only/ },
  ])("refuses malformed analytical records $analyses", ({ analyses, error }) => {
    expect(() => buildInquiry({ ...withoutAnswer(), analyses: analyses as unknown as Analysis[] })).toThrow(error);
  });
  it("refuses duplicate conclusions, cycles and chains rather than silently propagating standings", () => {
    const input = withoutAnswer();
    expect(() => buildInquiry({ ...input, analyses: [...input.analyses!, ...input.analyses!] })).toThrow(/Duplicate/);
    const model = { ...input.model, bearings: [] };
    for (const premise of ["SHORTER", "NEW"]) expect(() => buildInquiry({ ...input, model, analyses: [...input.analyses!, { proposition: "OLD", premises: [premise], rationale: "A second analysis." }] })).toThrow(/chained/);
  });
  it("requires explicit language for the new feature without changing old inquiries", () => {
    const { language: _language, ...input } = fixture();
    expect(() => buildInquiry(input)).toThrow(/explicit inquiry language/);
    const { analyses: _analyses, ...old } = withoutAnswer();
    const a = buildInquiry(old);
    const b = buildInquiry({ ...old, analyses: [] });
    expect(inquiryDigest(a)).toBe(inquiryDigest(b));
    expect(deliverMarkdown(inquiryDocument(a))).toBe(deliverMarkdown(inquiryDocument(b)));
  });
  it("binds rationale, premise membership and source revision into the digest", () => {
    const input = fixture();
    const digest = inquiryDigest(buildInquiry(input));
    const variants: InquiryInput[] = [
      { ...input, analyses: [{ ...input.analyses![0]!, rationale: "A changed explanation." }] },
      { ...input, analyses: [{ ...input.analyses![0]!, premises: ["OLD"] }] },
      { ...input, model: { ...input.model, evidence: input.model.evidence!.map(e => ({ ...e, revision: "changed" })) } },
    ];
    for (const variant of variants) expect(inquiryDigest(buildInquiry(variant))).not.toBe(digest);
  });
  it.each(["en", "sl"] as const)("preserves analytical attribution in %s presentation in both formats", presentation => {
    for (const canonical of ["en", "sl"]) {
      const input = fixture();
      const built = buildInquiry({ ...input, language: { canonical, presentation } });
      const document = inquiryDocument(built);
      for (const id of ["understanding", "answer", "trace"]) {
        const section = JSON.stringify(document.sections.find(section => section.id === id));
        expect(section).toContain(presentation === "en" ? "Analyst conclusion SHORTER" : "Analitični sklep SHORTER");
        expect(section).toContain(input.analyses![0]!.rationale);
      }
      const trace = JSON.stringify(document.sections.find(section => section.id === "trace"));
      expect(trace).toContain("E-OLD");
      expect(trace).toContain("E-NEW");
      for (const output of [deliverMarkdown(inquiryDocument(built)), deliverHtml(inquiryDocument(built))]) {
        expect(output).toContain(presentation === "en" ? "Analyst conclusion SHORTER" : "Analitični sklep SHORTER");
        expect(output).toContain(presentation === "en" ? "not mechanically verified" : "ni strojno preverjeno");
        expect(output).toContain("E-OLD");
        expect(output).toContain("E-NEW");
        expect(output).toContain(input.analyses![0]!.rationale);
      }
    }
  });
  it("reports an authored false comparison as unverified, documenting the entailment limit", () => {
    const input = fixture();
    const built = buildInquiry({ ...input, analyses: [{ ...input.analyses![0]!, rationale: "Eight is larger than twelve, therefore shorter." }] });
    expect(groundingOf(built, "SHORTER").standing.summary).toBe("UNSUPPORTED");
    expect(deliverMarkdown(inquiryDocument(built))).toContain("not mechanically verified");
  });
});
