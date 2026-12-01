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
    const caveat = canonical === "en" ? "the reasoning is not mechanically verified" : "sklepanje ni strojno preverjeno";
    expect(analytical.answer[0]?.text).toContain(caveat);
    const analyticalLabel = qualificationLabel(canonical, requiredQualification(groundingOf(analytical, "SHORTER")));
    const directLabel = qualificationLabel(canonical, requiredQualification(groundingOf(direct, "SHORTER")));
    expect(analyticalLabel).not.toBe(directLabel);
    expect(analyticalLabel).toContain(canonical === "en" ? "Analyst inference" : "Analitični sklep");
    expect(analyticalLabel).toContain(caveat);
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
    const built = buildInquiry({ ...input, language: { canonical: "en", presentation }, answer: [],
      questions: [{ id: "Q-COUNTER", text: "Does the contrary record overturn the comparison?", about: ["SHORTER"], settledBy: "A schedule reviewer" }],
      procedures: [{ id: "V-COUNTER", purpose: "SETTLE", for: "Q-COUNTER", text: "Read the contrary schedule record." }],
      yields: [{ procedure: "V-COUNTER", evidence: "E-COUNTER" }],
      model: { ...input.model,
      evidence: [...input.model.evidence!, { id: "E-COUNTER", kind: "OBSERVATION", anchor: "archive/Record/counter", provenance: { source: "archive/Record/counter", method: "OBSERVED", capturedAt: "2026-12-01T09:00:00Z" } }],
      bearings: [...input.model.bearings!, { evidence: "E-COUNTER", proposition: "SHORTER", stance: "CONTRADICTS" }],
    } });
    const trace = section(built, "trace");
    // Isolate the actual contrary-evidence row: prose and premise rows cannot mask cell loss.
    const tables = trace.sections.flatMap(section => section.blocks).filter(block => block.kind === "table");
    const counterTable = tables.find(table => JSON.stringify(table.rows).includes("E-COUNTER"))!;
    expect(counterTable).toBeDefined();
    const row = counterTable.rows.find(row => JSON.stringify(row).includes("E-COUNTER"))!;
    expect(row[0]).toEqual([{ kind: "text", text: "SHORTER" }]);
    expect(JSON.stringify(row[1])).toContain(presentation === "en" ? "the target" : "PREDMET");
    expect(JSON.stringify(row[2])).toContain("V-COUNTER");
    expect(JSON.stringify(row[3])).toContain("Q-COUNTER");
    for (const render of [deliverMarkdown, deliverHtml]) {
      const output = render(trace);
      expect(output).toContain("E-COUNTER");
      expect(output).toContain(presentation === "en" ? "CONTRADICTED" : "Z NASPROTNIMI DOKAZI");
      expect(output).toContain(presentation === "en" ? "contradicts" : "nasprotuje");
      expect(output).toContain("SHORTER");
      expect(output).toContain("V-COUNTER");
      expect(output).toContain("Q-COUNTER");
      const rowOutput = render({ ...trace, sections: trace.sections.map(section => ({ ...section, blocks: [{ ...counterTable, rows: [row] }] })) });
      expect(rowOutput).toContain(presentation === "en" ? "the target" : "PREDMET");
      expect(rowOutput).toContain("V-COUNTER");
      expect(rowOutput).toContain("Q-COUNTER");
    }
  });
  it("refuses question closure by an accepted, contradicted analytical conclusion", () => {
    const input = fixture();
    const candidate: InquiryInput = { ...input, answer: [], model: { ...input.model,
      bearings: [...input.model.bearings!, { evidence: "E-OLD", proposition: "SHORTER", stance: "CONTRADICTS" }],
      acceptances: [{ proposition: "SHORTER", provenance: { source: "archive/Reviewer/1", method: "CONFIRMED", capturedAt: "2026-12-01T09:00:00Z" } }],
    } };
    const ground = groundingOf(buildInquiry(candidate), "SHORTER");
    expect(ground.standing.summary).toBe("CONTRADICTED");
    expect(ground.standing.settled).toBe(true);
    expect(() => buildInquiry({ ...candidate, questions: [{ id: "Q", text: "Does the comparison hold?", about: ["SHORTER"], settledBy: "A reviewer", answeredBy: "SHORTER" }] })).toThrow(/An analytical conclusion cannot close a question/);
  });
  it.each(["en", "sl"] as const)("identifies each standing line and its own open conflicts in %s", presentation => {
    const input = fixture();
    const built = buildInquiry({ ...input, language: { canonical: "en", presentation }, answer: [],
      scopes: { ...input.scopes, SECOND: "TARGET", REFINED: "TARGET" },
      analyses: [...input.analyses!, { proposition: "SECOND", premises: ["OLD", "NEW"], rationale: "A separately authored reading of the same schedules." }],
      model: { ...input.model,
        propositions: [...input.model.propositions!,
          { id: "SECOND", kind: "STATEMENT", statement: "The schedules have different durations.", about: ["Schedule"] },
          { id: "REFINED", kind: "STATEMENT", statement: "The two readings concern different record classes.", about: ["Schedule"] },
        ],
        conflicts: [
          { id: "C-COMPARISON", between: ["SHORTER", "NEW"], note: "The recorded interpretation is disputed." },
          { id: "C-EVENT", between: ["SHORTER", "OLD"], note: "The starting event is disputed." },
          { id: "C-CLOSED", between: ["SHORTER", "SECOND"], note: "The readings initially appeared incompatible." },
          { id: "C-PREMISE", between: ["OLD", "NEW"], note: "A separate disagreement concerns only the premises." },
        ],
        resolutions: [{ conflict: "C-CLOSED", refined: "REFINED", note: "Distinguish the record classes." }],
      },
    });
    const trace = section(built, "trace");
    for (const render of [deliverMarkdown, deliverHtml]) {
      const blocks = trace.sections.flatMap(section => section.blocks);
      const lines = blocks.filter(block => block.kind === "paragraph").map(block => render({ ...trace, sections: trace.sections.map(section => ({ ...section, blocks: [block] })) }));
      const shorter = lines.find(line => line.includes(presentation === "en" ? "SHORTER: UNSUPPORTED; grounding" : "SHORTER: NEPODPRTO; podlaga"));
      const second = lines.find(line => line.includes(presentation === "en" ? "SECOND: UNSUPPORTED; grounding" : "SECOND: NEPODPRTO; podlaga"));
      expect(shorter).toBeDefined();
      expect(second).toBeDefined();
      expect(shorter).toContain(presentation === "en" ? "Open conflicts: C-COMPARISON, C-EVENT." : "Odprta nesoglasja: C-COMPARISON, C-EVENT.");
      expect(shorter).not.toContain("C-CLOSED");
      expect(shorter).not.toContain("C-PREMISE");
      for (const id of ["C-COMPARISON", "C-EVENT", "C-CLOSED", "C-PREMISE"]) expect(second).not.toContain(id);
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
