/** Neutral archive family: language never supplies evidence or settles a conflict. */
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildInquiry, groundingOf, inquiryDigest, inquiryDocument, qualifiedClaimText } from "../../src/inquiry/index.js";
import type { ClaimInput, InquiryInput } from "../../src/inquiry/index.js";
import { inquiryPhrase } from "../../src/inquiry/language.js";
import { word } from "../../src/inquiry/messages.js";
import { deliverHtml, deliverMarkdown, readProvenance, texts, withMachinery } from "../../src/presentation/index.js";
import { CONCEPT_KINDS, EVIDENCE_KINDS, ENUMERATION_METHODS, LICENCES, STANDINGS } from "../../src/reconnaissance/model.js";
import { PROVENANCE_METHODS } from "../../src/kernel/provenance.js";
import { EXAMPLE, example, rendered } from "./helpers.js";

function sl(): InquiryInput {
  return JSON.parse(readFileSync(path.join(EXAMPLE, "slovenian.json"), "utf8"));
}
function claim(answer: ClaimInput, input = sl()): InquiryInput { return { ...input, answer: [answer] }; }

describe("canonical language and qualification", () => {
  it("keeps both existing English inputs and documents byte-identical", () => {
    for (const name of ["rag", "audit"] as const) expect(deliverMarkdown(inquiryDocument(buildInquiry(example(name))))).toBe(rendered(name));
  });
  it("qualifies unsupported Slovenian propositions without changing standing", () => {
    const built = buildInquiry(claim({ proposition: "P-HRAMBA", qualification: "NOT_ESTABLISHED" }));
    expect(built.answer[0]?.text).toBe("Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži.");
    expect(groundingOf(built, "P-HRAMBA").standing.summary).toBe("UNSUPPORTED");
    expect(groundingOf(built, "P-HRAMBA").grounding).toBe("INFERENCE");
  });
  it.each([
    "Arhiv hrani vse priloge.",
    "Ni res, da ni ugotovljeno, da arhiv hrani vse priloge.",
    "Ni sporno, da arhiv hrani vse priloge.",
    "Arhiv hrani vse priloge. Besedi »ni ugotovljeno« sta primer.",
    "Za trditev »Drug arhiv hrani priloge.« ni ugotovljeno, da drži.",
    "Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži. Vendar zagotovo drži.",
    "Arhiv hrani vse priloge (not established).",
  ])("refuses flat, negated, quoted, wrong-referent and misleading qualifications: %s", text => {
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", text }))).toThrow(/as a fact/);
  });
  it("accepts the complete canonical sentence without requiring a metadata marker", () => {
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", text: "Za trditev »Arhiv hrani vse priloge.« ni ugotovljeno, da drži." }))).not.toThrow();
  });
  it("cannot use a structural marker to launder contradictory prose", () => {
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", qualification: "NOT_ESTABLISHED", text: "Arhiv zagotovo hrani vse priloge." }))).toThrow(/complete canonical sentence/);
    // Even when support makes a qualification optional, a supplied speech act
    // cannot disagree with its text; rendering must not silently replace it.
    expect(() => buildInquiry(claim({ proposition: "P-ZAPIS", qualification: "REPORTED", text: "Pregledani zapis zagotovo ne vsebuje priloge." }))).toThrow(/complete canonical sentence/);
    expect(() => buildInquiry(claim({ proposition: "P-ZAPIS", qualification: "REPORTED", text: "Pregledani zapis vsebuje prilogo A." }))).toThrow(/complete canonical sentence/);
  });
  it("cannot downgrade a dispute to mere lack of evidence or author a new standing", () => {
    expect(() => buildInquiry(claim({ proposition: "P-IZBRIS", qualification: "NOT_ESTABLISHED" }))).toThrow(/must be DISPUTED/);
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", qualification: "ESTABLISHED" as never }))).toThrow(/must be NOT_ESTABLISHED/);
    expect(() => qualifiedClaimText("sl", "toString" as never, "P")).toThrow(/Unknown/);
  });
  it("exercises each speech act without changing the evidence", () => {
    const built = buildInquiry(sl());
    expect(groundingOf(built, "P-IZBRIS").grounding).toBe("UNRESOLVED");
    expect(groundingOf(built, "P-OHRANJENA").standing.summary).toBe("DEMONSTRATED");
    expect(groundingOf(built, "P-OHRANJENA").grounding).toBe("UNRESOLVED");
    expect(groundingOf(built, "P-IZJAVA").standing.summary).toBe("CLAIMED");
    expect(groundingOf(built, "P-IME").standing.summary).toBe("SUSPECTED");
  });
  it("applies the same strict contract to English", () => {
    const input = { ...sl(), language: { canonical: "en", presentation: "en" } };
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", qualification: "NOT_ESTABLISHED" }, input))).not.toThrow();
    for (const text of ["It is not disputed that it holds.", "The word 'unsupported' is just a label.", "It is established."])
      expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", text }, input))).toThrow(/as a fact/);
  });
  it("also rejects direct negation in the legacy English path", () => {
    const { language: _language, ...input } = sl();
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", text: "It is not disputed that it holds." }, input))).toThrow(/as a fact/);
  });
  it("uses canonical Slovenian verbs for relationship propositions", () => {
    const input = sl();
    const built = buildInquiry({ ...input, model: { ...input.model, propositions: [...(input.model.propositions ?? []), { id: "P-REL", kind: "RELATIONSHIP", from: "Arhiv", relation: "HAS", to: "Priloga" }] }, scopes: { ...input.scopes, "P-REL": "TARGET" }, answer: [{ proposition: "P-REL", qualification: "NOT_ESTABLISHED" }] });
    expect(built.answer[0]?.text).toContain("»Arhiv« — ima — »Priloga«");
    expect(inquiryPhrase(built.model, built.model.propositions.get("P-REL")!, "en")).toBe("Arhiv has Priloga");
  });
});

describe("language policy is explicit and closed", () => {
  it.each([null, {}, { canonical: "sl" }, { presentation: "sl" }, { canonical: "xx", presentation: "sl" }, { canonical: "sl", presentation: "xx" }, { canonical: "sl-SI", presentation: "sl" }, { canonical: "sl", presentation: "sl", qualifiers: ["zagotovo"] }])("refuses missing, unsupported or injected configurations: %j", language => {
    expect(() => buildInquiry({ ...sl(), language: language as never })).toThrow(/language/);
  });
  it("omission means legacy English; it never detects language from prose", () => {
    const { language: _language, ...input } = sl();
    expect(() => buildInquiry(claim({ proposition: "P-HRAMBA", text: "Da arhiv hrani priloge, ni ugotovljeno." }, input))).toThrow();
  });
  it("arbitrary top-level qualifier words have no authority", () => {
    const input = { ...claim({ proposition: "P-HRAMBA", text: "Arhiv zagotovo hrani vse priloge." }), qualifiers: ["zagotovo"] };
    expect(() => buildInquiry(input)).toThrow(/as a fact/);
  });
});

describe("complete, independent presentation", () => {
  it.each(["en", "sl"])("can present Slovenian canonical content in %s without rewriting evidence", presentation => {
    const input = sl();
    const built = buildInquiry({ ...input, language: { canonical: "sl", presentation } });
    const document = inquiryDocument(built);
    expect(document.language).toBe(presentation);
    expect(deliverMarkdown(document)).toContain(presentation === "sl" ? "# Poizvedba" : "# Inquiry");
    expect(deliverMarkdown(document)).toContain(presentation === "sl" ? "Ni ugotovljeno, da trditev drži" : "It is not established that");
    expect([...built.model.evidence.values()].map(e => e.excerpt)).toEqual((input.model.evidence ?? []).map(e => e.excerpt));
    expect(document.sections.map(s => s.id)).toEqual(["understanding", "questions", "plan", "evidence", "disagreements", "answer", "trace"]);
  });
  it("can present English canonical content in Slovenian", () => {
    const input = example("rag");
    const built = buildInquiry({ ...input, language: { canonical: "en", presentation: "sl" }, answer: [{ proposition: "P-INVOICED", qualification: "REPORTED" }] });
    const output = deliverMarkdown(inquiryDocument(built));
    expect(output).toContain("# Poizvedba");
    expect(output).toContain("Kanonična trditev: The rental in question has already been invoiced.");
  });
  it("includes policy in the digest, with deterministic bytes and complete Slovenian output", () => {
    const input = sl();
    const built = buildInquiry(input);
    const document = inquiryDocument(built);
    const md = deliverMarkdown(document), html = deliverHtml(document);
    expect(md).toBe(deliverMarkdown(inquiryDocument(buildInquiry(sl()))));
    expect(md).toBe(readFileSync(path.join(EXAMPLE, "slovenian.md"), "utf8").replace(/\r\n/g, "\n"));
    expect(html).toBe(readFileSync(path.join(EXAMPLE, "slovenian.html"), "utf8").replace(/\r\n/g, "\n"));
    expect(html).toContain('<html lang="sl">');
    expect(html).toContain("</html>");
    expect(md).not.toMatch(/What was|The answer|From the|not established|grounding |searched:|Rendered from|refined as/);
    expect(html).not.toMatch(/What was|The answer|From the|not established|grounding |searched:|Rendered from|refined as/);
    for (const id of [...built.model.evidence.keys(), ...built.model.propositions.keys(), ...built.questions.map(q => q.id), ...built.procedures.map(p => p.id)]) {
      expect(md).toContain(id); expect(html).toContain(id);
    }
    for (const e of built.model.evidence.values()) expect(md).toContain(e.provenance.capturedAt);
    expect(texts(document).join("\n")).toContain("izvor:");
    expect(inquiryDigest(buildInquiry({ ...input, language: { canonical: "sl", presentation: "en" } }))).not.toBe(inquiryDigest(built));
    const stamped = withMachinery(document, `sha256:${"a".repeat(64)}`);
    for (const deliver of [deliverMarkdown, deliverHtml]) expect(readProvenance(deliver(stamped))).toEqual(stamped.provenance);
  });
  it("has Slovenian labels for every consumed closed vocabulary", () => {
    for (const code of [...CONCEPT_KINDS, ...EVIDENCE_KINDS, ...ENUMERATION_METHODS, ...LICENCES, ...STANDINGS, ...PROVENANCE_METHODS]) expect(word("sl", code)).toBeTruthy();
    expect(() => word("sl", "FUTURE_KIND")).toThrow(/Missing Slovenian/);
  });
  it("localizes empty sections and resolutions", () => {
    const input = sl();
    const empty = buildInquiry({ language: input.language!, question: "Kaj?", parties: {}, model: {}, scopes: {} });
    expect(deliverMarkdown(inquiryDocument(empty))).not.toMatch(/No |Nothing |Trace/);
    const built = buildInquiry({ ...input, model: { ...input.model, propositions: [...(input.model.propositions ?? []), { id: "P-REFINED", kind: "STATEMENT", statement: "Obvestili opisujeta različna trenutka.", about: ["Priloga"] }], resolutions: [{ conflict: "C-PRILOGA", refined: "P-REFINED", note: "Časovna razmejitev." }] }, scopes: { ...input.scopes, "P-REFINED": "TARGET" }, answer: [] });
    expect(deliverMarkdown(inquiryDocument(built))).toContain("natančneje opredeljeno kot");
  });
  it.each([{ callers: [] }, { callers: ["arhiv/Klic/vstop"] }])("localizes reachability with callers $callers", ({ callers }) => {
    const input = sl();
    const built = buildInquiry({ ...input, answer: [], model: { ...input.model, evidence: (input.model.evidence ?? []).map(e => e.id === "E-ZAPIS" ? { ...e, kind: "IMPLEMENTATION" as const, reached: { callers, enumeration: { set: "vsi vhodi arhiva", by: "REFERENCES" as const } } } : e) } });
    const output = deliverMarkdown(inquiryDocument(built));
    expect(output).toContain(callers.length === 0 ? "nedoseženo:" : "doseženo prek");
    expect(output).not.toMatch(/unreached:|reached by|by references/);
  });
});
