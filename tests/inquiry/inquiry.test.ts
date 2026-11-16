/**
 * The inquiry module's own invariants, apart from either purpose: parties
 * and scopes are complete and disjoint, identifiers resolve, the digest is a
 * function of the whole record, the document encodes no markup, the tool
 * runs as a process, and the committed witnesses are what the machinery
 * renders today.
 */

import { execFileSync } from "node:child_process";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { buildInquiry, inquiryDigest, inquiryDocument } from "../../src/inquiry/index.js";
import { deliverHtml, deliverMarkdown, texts } from "../../src/presentation/index.js";
import { EXAMPLE, ROOT, example, rendered, withModel } from "./helpers.js";

const TOOL = path.join(ROOT, "tools", "inquiry.mjs");

function run(args: readonly string[]): { readonly code: number; readonly out: string } {
  try {
    return { code: 0, out: execFileSync(process.execPath, [TOOL, ...args], { cwd: ROOT, encoding: "utf8", stdio: "pipe" }) };
  } catch (error) {
    const failure = error as { status?: number; stdout?: string; stderr?: string };
    return { code: failure.status ?? 1, out: `${failure.stdout ?? ""}${failure.stderr ?? ""}` };
  }
}

describe("parties and scopes", () => {
  it("refuses evidence anchored under a role no party places", () => {
    const input = example("rag");
    expect(() =>
      buildInquiry(
        withModel(input, {
          evidence: [...(input.model.evidence ?? []), { id: "E-STRAY", kind: "DOCUMENTATION", anchor: "intranet/Page/faq", provenance: { source: "intranet/Repository/x", method: "EXTRACTED", capturedAt: "2026-09-19T12:00:00Z" } }],
        }),
      ),
    ).toThrow(/role "intranet", which no party places/);
  });

  it("refuses one role placed with two parties", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, parties: { ...input.parties, KNOWLEDGE: ["knowledge", "wiki"] } })).toThrow(/placed with both KNOWLEDGE and TARGET/);
  });

  it("refuses a proposition without a scope, and a scope for nothing", () => {
    const input = example("rag");
    const { "P-TERM": _dropped, ...scopes } = input.scopes;
    expect(() => buildInquiry({ ...input, scopes })).toThrow(/Proposition "P-TERM" has no scope/);
    expect(() => buildInquiry({ ...input, scopes: { ...input.scopes, "P-NOPE": "TARGET" } })).toThrow(/Scope names unknown proposition "P-NOPE"/);
    expect(() => buildInquiry({ ...input, scopes: { ...input.scopes, "P-TERM": "WORLD" as never } })).toThrow(/one of DOMAIN, TARGET/);
  });

  it("carries every reconnaissance refusal unchanged: an inferred artefact is not evidence", () => {
    const input = example("rag");
    expect(() =>
      buildInquiry(
        withModel(input, {
          evidence: [...(input.model.evidence ?? []), { id: "E-GUESS", kind: "DOCUMENTATION", anchor: "wiki/Page/guess", provenance: { source: "asker/Agent/reader", method: "INFERRED", methodVersion: "v1", capturedAt: "2026-09-19T12:00:00Z" } }],
        }),
      ),
    ).toThrow(/cannot be its own evidence/);
  });
});

describe("questions, procedures, yields and claims resolve", () => {
  it("refuses a question about nothing, about the unknown, or exposed by the unknown", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, questions: [{ id: "Q-X", text: "Anything?", about: [], settledBy: "someone" }] })).toThrow(/is about nothing/);
    expect(() => buildInquiry({ ...input, questions: [{ id: "Q-X", text: "Anything?", about: ["Nowhere"], settledBy: "someone" }] })).toThrow(/about unknown "Nowhere"/);
    expect(() => buildInquiry({ ...input, questions: [{ id: "Q-X", text: "Anything?", about: ["Extension"], settledBy: "someone", exposedBy: ["E-NOPE"] }] })).toThrow(/unknown evidence "E-NOPE"/);
    expect(() => buildInquiry({ ...input, questions: [{ id: "Q-X", text: "Anything?", about: ["Extension"], settledBy: " " }] })).toThrow(/settledBy must not be empty/);
  });

  it("refuses a procedure for the unknown, a yield of the unknown, and a claim on the unknown", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, procedures: [{ id: "PR-X", purpose: "LOCATE", for: "Q-NOPE", text: "x" }] })).toThrow(/for unknown "Q-NOPE"/);
    expect(() => buildInquiry({ ...input, yields: [{ procedure: "PR-NOPE", evidence: "E-WIKI-EXTEND" }] })).toThrow(/unknown procedure "PR-NOPE"/);
    expect(() => buildInquiry({ ...input, yields: [{ procedure: "PR-1", evidence: "E-NOPE" }] })).toThrow(/unknown evidence "E-NOPE"/);
    expect(() => buildInquiry({ ...input, answer: [{ proposition: "P-NOPE", text: "Something." }] })).toThrow(/cites unknown proposition "P-NOPE"/);
  });

  it("refuses an id that collides with another record", () => {
    const input = example("rag");
    expect(() => buildInquiry({ ...input, questions: [...(input.questions ?? []), { id: "Extension", text: "x?", about: ["Extension"], settledBy: "y" }] })).toThrow(/collides/);
    expect(() => buildInquiry({ ...input, procedures: [...(input.procedures ?? []), { id: "Q-RATE", purpose: "LOCATE", for: "Q-RATE", text: "x" }] })).toThrow(/collides/);
  });
});

describe("the document and the digest", () => {
  it("changes the digest when the answer changes and nothing else does", () => {
    const input = example("rag");
    const a = inquiryDigest(buildInquiry(input));
    const b = inquiryDigest(buildInquiry({ ...input, answer: (input.answer ?? []).slice(0, -1) }));
    expect(a).toMatch(/^sha256:[0-9a-f]{64}$/);
    expect(b).not.toBe(a);
    expect(inquiryDigest(buildInquiry(input))).toBe(a);
  });

  it("encodes no markup in either witness, and both formats deliver every section", () => {
    for (const name of ["rag", "audit"] as const) {
      const document = inquiryDocument(buildInquiry(example(name)));
      expect(texts(document).filter((entry) => /<[a-z]|\n/.test(entry))).toEqual([]);
      expect(document.sections.map((section) => section.id)).toEqual(["understanding", "questions", "plan", "evidence", "disagreements", "answer", "trace"]);
      const html = deliverHtml(document);
      for (const section of document.sections) expect(html).toContain(`id="${section.id}"`);
    }
  });

  it("renders the committed witnesses exactly", () => {
    for (const name of ["rag", "audit"] as const) {
      expect(deliverMarkdown(inquiryDocument(buildInquiry(example(name))))).toBe(rendered(name));
    }
  });
});

describe("the command", () => {
  it("validates both witnesses and summarises what each holds", () => {
    const rag = run(["validate", path.relative(ROOT, path.join(EXAMPLE, "rag.json"))]);
    expect(rag.code, rag.out).toBe(0);
    expect(rag.out).toContain("6 propositions (1 asker, 1 knowledge, 3 target, 0 inference, 1 unresolved)");
    expect(rag.out).toContain("superseded PR-3");
    const audit = run(["validate", path.relative(ROOT, path.join(EXAMPLE, "audit.json"))]);
    expect(audit.code, audit.out).toBe(0);
    expect(audit.out).toContain("4 questions, 4 open");
  });

  it("refuses with a sentence, as a process, and exits 1", () => {
    const result = run(["validate", "package.json"]);
    expect(result.code).toBe(1);
    expect(result.out).toContain("inquiry: An inquiry's question must not be empty");
  });
});
