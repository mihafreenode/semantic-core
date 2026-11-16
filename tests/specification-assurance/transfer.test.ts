/**
 * Transfer to a third, unrelated shape: a sensor log file format written without requirement keywords except
 * one "shall", with a normative sample file, an unversioned normative schema the format text grants, a
 * reference parser and its tests. Built after the two worked examples and the design review, to check that
 * nothing in the machinery depends on keyworded prose, on one normative source per concern, or on tests of the
 * party they cover. Synthetic; the format is invented.
 */

import { describe, expect, it } from "vitest";

import type { AssuranceInput } from "../../.agents/skills/specification-assurance/machinery/assurance.js";
import { build, finding } from "./helpers.js";

const at = "2026-10-12T10:00:00Z";
const read = (id: string, anchor: string, revision: string | undefined, excerpt: string, kind = "DOCUMENTATION") =>
  ({ id, kind, anchor, ...(revision ? { revision } : {}), provenance: { source: "reader/Person/assessor", method: "EXTRACTED", capturedAt: at }, excerpt });
const statement = (id: string, text: string) => ({ id, kind: "STATEMENT", statement: text, about: ["LogFile"] });

function logFormat(): AssuranceInput {
  const clauses = [
    { id: "F-HEADER", source: "format", evidence: "E-F-HEADER", concern: "header.length", form: "PROSE", modality: "INDICATIVE", scope: "STATIC", party: "writer" },
    { id: "F-HEADER-SCHEMA", source: "schema", evidence: "E-SCHEMA-HEADER", concern: "header.length", form: "SCHEMA", modality: "INDICATIVE", scope: "STATIC", party: "writer" },
    { id: "F-TIME", source: "format", evidence: "E-F-TIME", concern: "record.timestamp", form: "PROSE", modality: "SHALL", scope: "STATIC", party: "writer" },
    { id: "F-SAMPLE-TIME", source: "format", evidence: "E-F-SAMPLE", concern: "record.timestamp", form: "EXAMPLE", modality: "INDICATIVE", scope: "STATIC", party: "writer" },
    { id: "F-END", source: "format", evidence: "E-F-END", concern: "file.end", form: "PROSE", modality: "INDICATIVE", scope: "SINGLE_RUN", party: "reader" },
    { id: "P-TRAILER", source: "parser", evidence: "E-P-TRAILER", concern: "file.end", form: "CODE", modality: "DESCRIPTIVE", scope: "SINGLE_RUN", party: "reader" },
    { id: "T-HEADER", source: "parser-tests", evidence: "E-T-HEADER", concern: "header.length", form: "TEST", modality: "DESCRIPTIVE", scope: "STATIC", party: "reader" },
  ];
  return {
    format: "specification-assurance/1",
    subject: "A writer and a reader of a sensor log file format (synthetic)",
    targetEdition: "1.2",
    inquiry: {
      question: "Before we write files in format 1.2, what is authoritative, what is ambiguous, and what can we build now?",
      parties: { ASKER: ["reader"], KNOWLEDGE: ["knowledge"], TARGET: ["format", "schema", "parser", "parser-tests"] },
      model: {
        concepts: [{ id: "LogFile", name: "Sensor log file", kind: "ENTITY" }],
        propositions: [
          statement("F-HEADER", "Format 1.2 says the header is 16 bytes long."),
          statement("F-HEADER-SCHEMA", "The format schema says the header is 16 bytes long."),
          statement("F-TIME", "Format 1.2 says record timestamps shall be in UTC."),
          statement("F-SAMPLE-TIME", "The normative sample file in format 1.2 writes timestamps with a local offset."),
          statement("F-END", "Format 1.2 says a file ends after its last record."),
          statement("P-TRAILER", "The reference parser accepts bytes after the last record and ignores them."),
          statement("T-HEADER", "The parser's tests check that a 16-byte header is read."),
        ],
        evidence: [
          { id: "E-SCOPE", kind: "TESTIMONY", anchor: "reader/Note/scope", provenance: { source: "reader/Person/lead", method: "SUPPLIED", capturedAt: at }, excerpt: "We implement format 1.2; the format text governs." },
          { ...read("E-F-KEYWORDS", "format/Document/1.2", "1.2", "no keyword convention in the format text", "SEARCH"), enumeration: { set: "the whole format 1.2 text", by: "TEXT" } },
          read("E-F-EXAMPLES", "format/Section/1.3", "1.2", "The sample file in Annex A is normative."),
          read("E-F-SCHEMA", "format/Section/2", "1.2", "The schema in the repository defines the binary layout normatively."),
          read("E-F-REF", "format/Section/9", "1.2", "The reference parser is the reference implementation."),
          read("E-F-HEADER", "format/Section/3.1", "1.2", "The header is 16 bytes long."),
          read("E-SCHEMA-HEADER", "schema/Definition/header", undefined, "header: bytes[16]"),
          read("E-F-TIME", "format/Section/4.2", "1.2", "Timestamps shall be in UTC."),
          read("E-F-SAMPLE", "format/Annex/A:L12", "1.2", "2026-03-01T10:00:00+02:00 temp=21.4"),
          read("E-F-END", "format/Section/5", "1.2", "A file ends after its last record."),
          read("E-P-TRAILER", "parser/Source/reader.c:L210", "4.0", "/* ignore anything after the last record */", "IMPLEMENTATION"),
          read("E-T-HEADER", "parser-tests/TestSource/header_test.c:L8", "4.0", "assert(read_header(buf) == 16)", "IMPLEMENTATION"),
        ],
        bearings: clauses.map((c) => ({ evidence: c.evidence, proposition: c.id, stance: "SUPPORTS" })),
        conflicts: [
          { id: "K-TIME", between: ["F-TIME", "F-SAMPLE-TIME"], note: "The normative sample writes a local offset where the text requires UTC." },
          { id: "K-END", between: ["F-END", "P-TRAILER"], note: "The parser accepts files the format says have ended." },
        ],
      },
      scopes: Object.fromEntries(clauses.map((c) => [c.id, "TARGET"])),
    } as unknown as AssuranceInput["inquiry"],
    sources: [
      { id: "format", title: "Sensor log format 1.2", role: "NORMATIVE_TEXT", edition: "1.2", status: "published", anchorSystem: "format", keywordConvention: { declared: false, evidence: "E-F-KEYWORDS" }, examples: { marked: "NORMATIVE", evidence: "E-F-EXAMPLES" } },
      { id: "schema", title: "Format schema", role: "SCHEMA", anchorSystem: "schema" },
      { id: "parser", title: "Reference parser", role: "REFERENCE_IMPLEMENTATION", edition: "4.0", anchorSystem: "parser" },
      { id: "parser-tests", title: "Reference parser tests", role: "TEST_SUITE", edition: "4.0", anchorSystem: "parser-tests" },
    ],
    designations: [{ source: "format", as: "NORMATIVE", evidence: "E-SCOPE" }],
    grants: [
      { grantor: "format", grantee: "schema", as: "NORMATIVE", evidence: "E-F-SCHEMA" },
      { grantor: "format", grantee: "parser", as: "REFERENCE", evidence: "E-F-REF" },
    ],
    clauses: clauses as unknown as AssuranceInput["clauses"],
    discrepancies: [
      { id: "X-TIME", kind: "CONTRADICTION", clauses: ["F-TIME", "F-SAMPLE-TIME"], conflict: "K-TIME", interoperability: true, note: "The text and its normative sample disagree on the time zone of a timestamp." },
      { id: "X-END", kind: "DEVIATES", clauses: ["F-END", "P-TRAILER"], conflict: "K-END", note: "The reference parser accepts trailing bytes; a strict reader will reject files the parser accepts." },
    ],
  };
}

describe("a keywordless format with a normative sample and schema", () => {
  const a = build(logFormat());

  it("statements of fact in a normative format are read as binding, and the reading is reported", () => {
    expect(a.clauses.get("F-HEADER")?.classification).toBe("REQUIREMENT");
    expect(a.clauses.get("F-TIME")?.classification).toBe("REQUIREMENT");
    expect(finding(a, "D-INDICATIVE-format")?.clauses).toEqual(["F-END", "F-HEADER", "F-SAMPLE-TIME"]);
  });

  it("the one keyword the text uses is reported as undeclared", () => {
    expect(finding(a, "D-KEYWORDS-format")?.kind).toBe("UNDECLARED_KEYWORDS");
  });

  it("a granted, unversioned schema that agrees with the text neither blocks nor reads as an edition change", () => {
    expect(a.sources.get("schema")?.authority).toBe("NORMATIVE");
    expect(finding(a, "D-PRECEDENCE-header.length")?.blocks).toEqual([]);
    expect(a.findings.some((f) => f.kind === "EDITION_CHANGE")).toBe(false);
    expect(a.preflight.safe.map((s) => s.clause)).toEqual(expect.arrayContaining(["F-HEADER", "F-HEADER-SCHEMA"]));
  });

  it("an unversioned source is compared with no edition, even where its modality differs", () => {
    const input = logFormat() as unknown as { clauses: { id: string; modality: string }[] };
    input.clauses.find((c) => c.id === "F-HEADER-SCHEMA")!.modality = "DESCRIPTIVE";
    expect(build(input as unknown as AssuranceInput).findings.some((f) => f.kind === "EDITION_CHANGE")).toBe(false);
  });

  it("a normative sample that disagrees with the text is a contradiction: both wait, the rest proceeds", () => {
    expect(a.preflight.clarify.map((c) => c.clause).sort()).toEqual(["F-SAMPLE-TIME", "F-TIME"]);
    expect(finding(a, "X-TIME")?.defectIn).toBe("specification");
  });

  it("the reference parser's leniency is not copied, and the defect is placed in the parser", () => {
    const f = a.preflight.doNotCopy.find((x) => x.id === "X-END");
    expect(f?.defectIn).toBe("other source");
    expect(a.preflight.safe.map((s) => s.clause)).toContain("F-END");
  });

  it("a test of the reader does not cover a requirement on the writer", () => {
    expect(finding(a, "D-COVERAGE")?.clauses).toContain("F-HEADER");
  });
});
