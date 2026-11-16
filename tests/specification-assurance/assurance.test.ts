/**
 * Specification assurance over its two synthetic worked examples: a protocol extension with a stable and a
 * draft edition, an SDK and an example host (panel-extension); and a design kit handed off to a web app
 * governed by requirements and accepted decision records (screen-handoff). The two share no vocabulary and
 * no detection rule; every finding below comes from the same machinery.
 *
 * What these tests prove, grouped as the evaluation asks: authority classification; edition separation;
 * requirement-to-source traceability; contradiction against permitted variation; missing precedence;
 * reference-implementation disagreement; unsupported conformance claims; evidence scope and quantifiers;
 * refusal to promote a recommendation into a decision; and explicit unknowns. The distractors in each
 * fixture must raise nothing that blocks.
 */

import { describe, expect, it } from "vitest";

import { conformanceReport, preflight, requirementRegister } from "../../.agents/skills/specification-assurance/machinery/documents.js";
import { deliverMarkdown } from "../../src/presentation/index.js";
import { build, finding, fixture, variant } from "./helpers.js";

const panel = () => build(fixture("panel-extension"));
const handoff = () => build(fixture("screen-handoff"));

describe("authority is held through designation or a normative grant, never claimed into existence", () => {
  it("the designated editions are normative; the SDK and the example host claim authority they do not hold", () => {
    const a = panel();
    expect(a.sources.get("spec-stable")?.authority).toBe("NORMATIVE");
    expect(a.sources.get("sdk")?.authority).toBe("NONE");
    expect(a.sources.get("example-host")?.authority).toBe("NONE");
    expect(finding(a, "D-CLAIM-sdk")?.kind).toBe("AUTHORITY_CLAIM_NOT_GRANTED");
    expect(finding(a, "D-CLAIM-example-host")?.kind).toBe("AUTHORITY_CLAIM_NOT_GRANTED");
  });

  it("a reference named by the specification holds reference status, and what it says is still not normative", () => {
    const a = panel();
    expect(a.sources.get("prototype")?.authority).toBe("REFERENCE");
    expect(a.clauses.get("PROTO-PATTERNS")?.classification).toBe("NOT_NORMATIVE");
  });

  it("a design kit designated as input is informative, and its claim to be the semantic authority is reported, not obeyed", () => {
    const a = handoff();
    expect(a.sources.get("kit")?.authority).toBe("INFORMATIVE");
    expect(finding(a, "D-CLAIM-kit")?.note).toMatch(/no designation or grant/);
    for (const c of a.clauses.values()) if (c.input.source === "kit") expect(c.classification).toBe("NOT_NORMATIVE");
  });

  it("accepted decision records designated by the team are normative alongside the requirements", () => {
    const a = handoff();
    expect(a.sources.get("adr-7")?.authority).toBe("NORMATIVE");
    expect(a.clauses.get("ADR7-REFETCH")?.classification).toBe("REQUIREMENT");
  });
});

describe("editions are kept apart", () => {
  it("only target-edition clauses reach the preflight; a draft-only option is not a requirement of 2.0", () => {
    const a = panel();
    const listed = [...a.preflight.safe.map((s) => s.clause), ...a.preflight.clarify.map((c) => c.clause)];
    expect(listed).not.toContain("D-DOWNLOAD");
    expect(listed).not.toContain("D-TEARDOWN");
    expect(listed).toContain("S-TEARDOWN");
  });

  it("a requirement whose strength changes between editions is reported with both clauses, without blocking the target edition", () => {
    const a = panel();
    const f = finding(a, "D-EDITION-panel.teardown-notice");
    expect(f?.kind).toBe("EDITION_CHANGE");
    expect(f?.clauses).toEqual(["D-TEARDOWN", "S-TEARDOWN"]);
    expect(f?.blocks).toEqual([]);
    expect(a.preflight.safe.find((s) => s.clause === "S-TEARDOWN")?.warnings).toContain("D-EDITION-panel.teardown-notice");
  });
});

describe("every requirement traces to its source", () => {
  it("each clause's anchor is evidence in its own source, and the register prints it", () => {
    for (const a of [panel(), handoff()]) {
      for (const c of a.clauses.values()) {
        const e = a.inquiry.model.evidence.get(c.input.evidence);
        expect(e?.anchor.system).toBe(a.sources.get(c.input.source)?.input.anchorSystem);
      }
      const register = deliverMarkdown(requirementRegister(a));
      for (const c of a.clauses.values()) expect(register).toContain(c.input.evidence);
    }
  });

  it("the preflight names the anchor of every clause it lets through", () => {
    const a = panel();
    const md = deliverMarkdown(preflight(a));
    for (const s of a.preflight.safe) expect(md).toContain(a.clauses.get(s.clause)!.input.evidence);
  });
});

describe("contradiction, ambiguity and permitted variation are told apart", () => {
  it("an example that contradicts the prose is a do-not-copy warning in the specification; the prose proceeds", () => {
    const a = panel();
    const f = finding(a, "X-HANDSHAKE");
    expect(f?.blocks).toEqual([]);
    expect(f?.defectIn).toBe("specification");
    expect(a.preflight.doNotCopy.map((x) => x.id)).toContain("X-HANDSHAKE");
    expect(a.preflight.safe.find((s) => s.clause === "S-HANDSHAKE")?.warnings).toContain("X-HANDSHAKE");
  });

  it("an ambiguity holds only the clause it names; the clear clause beside it proceeds", () => {
    const a = panel();
    expect(a.preflight.clarify.map((c) => c.clause)).toEqual(["S-RESTORE"]);
    expect(a.preflight.safe.map((s) => s.clause)).toContain("S-TEARDOWN");
    expect(a.preflight.safe.length).toBeGreaterThan(5);
  });

  it("an example that contradicts a MUST is a warning: the keyword governs", () => {
    const a = panel();
    expect(finding(a, "X-POLICY-SAMPLE")?.blocks).toEqual([]);
    expect(a.preflight.safe.map((s) => s.clause)).toContain("S-POLICY-DEFAULT");
  });

  it("when examples are declared non-normative, a contradicting example blocks nothing", () => {
    const a = build(variant("panel-extension", (j) => { j.sources[0].examples = { marked: "NON_NORMATIVE", evidence: "E-S-HANDSHAKE" }; }));
    expect(finding(a, "X-HANDSHAKE")?.blocks).toEqual([]);
  });

  it("permitted variation is an interoperability risk, never a blocker and never a defect", () => {
    const a = panel();
    const f = finding(a, "X-ERRORS");
    expect(f?.kind).toBe("PERMITTED_VARIATION");
    expect(f?.interoperability).toBe(true);
    expect(f?.blocks).toEqual([]);
    expect(a.preflight.risks.map((r) => r.id)).toContain("X-ERRORS");
  });

  it("silence is recorded as silence and is not something to implement", () => {
    const a = panel();
    expect(a.clauses.get("S-ERROR-SILENT")?.classification).toBe("SILENCE");
    expect(a.preflight.safe.map((s) => s.clause)).not.toContain("S-ERROR-SILENT");
  });

  it("two normative clauses that contradict each other both wait, and a resolution releases them", () => {
    const contradiction = (j: Parameters<Parameters<typeof variant>[1]>[0]) => {
      j.inquiry.model.conflicts.push({ id: "K-SANDBOX", between: ["S-SANDBOX", "S-POLICY-DEFAULT"], note: "Suppose the two clauses could not both hold." });
      j.discrepancies.push({ id: "X-CONTRA", kind: "CONTRADICTION", clauses: ["S-SANDBOX", "S-POLICY-DEFAULT"], conflict: "K-SANDBOX", note: "n" });
    };
    const open = build(variant("panel-extension", contradiction));
    expect(finding(open, "X-CONTRA")?.blocks).toEqual(["S-POLICY-DEFAULT", "S-SANDBOX"]);
    expect(open.preflight.clarify.map((c) => c.clause)).toEqual(expect.arrayContaining(["S-SANDBOX", "S-POLICY-DEFAULT"]));
    const resolved = build(variant("panel-extension", (j) => {
      contradiction(j);
      j.inquiry.model.propositions.push({ id: "S-RECONCILED", kind: "STATEMENT", statement: "Both hold, read together.", about: ["FramePolicy"] });
      j.inquiry.scopes["S-RECONCILED"] = "TARGET";
      j.inquiry.model.resolutions = [{ conflict: "K-SANDBOX", refined: "S-RECONCILED", note: "Read together, the two clauses agree." }];
    }));
    // A reading the assessor proposes releases nothing until someone with standing accepts it.
    expect(finding(resolved, "X-CONTRA")?.blocks).toEqual(["S-POLICY-DEFAULT", "S-SANDBOX"]);
    const accepted = build(variant("panel-extension", (j) => {
      contradiction(j);
      j.inquiry.model.propositions.push({ id: "S-RECONCILED", kind: "STATEMENT", statement: "Both hold, read together.", about: ["FramePolicy"] });
      j.inquiry.scopes["S-RECONCILED"] = "TARGET";
      j.inquiry.model.resolutions = [{ conflict: "K-SANDBOX", refined: "S-RECONCILED", note: "Read together, the two clauses agree." }];
      j.inquiry.model.acceptances = [{ proposition: "S-RECONCILED", provenance: { source: "spec-stable/Person/maintainer", method: "CONFIRMED", capturedAt: "2026-10-11T09:00:00Z" } }];
    }));
    expect(finding(accepted, "X-CONTRA")?.blocks).toEqual([]);
  });

  it("an open conflict nobody classified still surfaces", () => {
    const a = build(variant("screen-handoff", (j) => { j.discrepancies = j.discrepancies.filter((d: { id: string }) => d.id !== "X-COUNT"); }));
    expect(finding(a, "D-CONFLICT-K-COUNT")?.kind).toBe("UNCLASSIFIED_CONFLICT");
  });

  it("a source that contradicts itself is inconsistent, and what it says on that point is not to be relied on", () => {
    const a = handoff();
    expect(finding(a, "X-COUNT")?.kind).toBe("INCONSISTENT");
    expect(finding(a, "X-COUNT")?.defectIn).toBe("other source");
    expect(a.preflight.doNotCopy.map((f) => f.id)).toContain("X-COUNT");
  });
});

describe("precedence", () => {
  it("a non-normative source that claims to be the source of truth for a definition is a precedence risk, not a blocker", () => {
    const f = finding(panel(), "D-PRECEDENCE-message.types");
    expect(f?.kind).toBe("MISSING_PRECEDENCE");
    expect(f?.blocks).toEqual([]);
  });

  it("two normative sources defining one concern with no stated precedence block it only where a conflict says they differ", () => {
    // Once the SDK is normative, the discrepancies that called it an implementation no longer have their shape.
    const normativeSdk = (j: Parameters<Parameters<typeof variant>[1]>[0]) => {
      j.designations.push({ source: "sdk", as: "NORMATIVE", evidence: "E-SCOPE" });
      j.discrepancies = j.discrepancies.filter((d: { id: string }) => !["X-METHODS", "X-STRUCT"].includes(d.id));
      j.inquiry.model.conflicts = j.inquiry.model.conflicts.filter((k: { id: string }) => k.id !== "K-METHODS");
    };
    const agree = build(variant("panel-extension", normativeSdk));
    expect(finding(agree, "D-PRECEDENCE-message.types")?.blocks).toEqual([]);
    expect(finding(agree, "D-PRECEDENCE-message.types")?.note).toMatch(/read as agreeing/);
    const differ = build(variant("panel-extension", (j) => {
      normativeSdk(j);
      j.inquiry.model.conflicts.push({ id: "K-TYPES", between: ["S-TYPES", "SDK-TYPES"], note: "The two type definitions differ." });
      j.discrepancies.push({ id: "X-TYPES", kind: "CONTRADICTION", clauses: ["S-TYPES", "SDK-TYPES"], conflict: "K-TYPES", note: "n" });
    }));
    expect(finding(differ, "D-PRECEDENCE-message.types")?.blocks).toEqual(["S-TYPES", "SDK-TYPES"]);
  });

  it("a stated precedence removes the finding", () => {
    const a = build(variant("panel-extension", (j) => { j.precedence = [{ concern: "message.types", order: ["spec-stable", "sdk"], evidence: "E-S-TYPES" }]; }));
    expect(finding(a, "D-PRECEDENCE-message.types")).toBeUndefined();
  });
});

describe("reference and example implementations are not the specification", () => {
  it("the example host's looser default is a do-not-copy warning on the requirement, not a change to it", () => {
    const a = panel();
    expect(a.preflight.doNotCopy.map((f) => f.id)).toContain("X-POLICY");
    expect(a.preflight.safe.find((s) => s.clause === "S-POLICY-DEFAULT")?.warnings).toContain("X-POLICY");
    expect(a.clauses.get("S-POLICY-DEFAULT")?.classification).toBe("REQUIREMENT");
  });

  it("an SDK relying on an optional field is reported as a de facto requirement risk", () => {
    const f = finding(panel(), "X-STRUCT");
    expect(f?.kind).toBe("RELIES_ON_UNREQUIRED");
    expect(f?.interoperability).toBe(true);
  });

  it("the design kit's departures from accepted decisions are do-not-copy warnings and the decisions stay safe to build", () => {
    const a = handoff();
    expect(a.preflight.doNotCopy.map((f) => f.id)).toEqual(expect.arrayContaining(["X-NOTICE", "X-GRID", "X-ROUTE", "X-QUERY", "X-PERF", "X-A11Y", "X-MANDATORY", "X-COUNT", "D-CONTRADICTED-KIT-ARCHIVE-NEW"]));
    expect(a.preflight.safe.map((s) => s.clause)).toEqual(expect.arrayContaining(["ADR7-REFETCH", "ADR9-GRID"]));
  });
});

describe("conformance claims need observed evidence, bounded by what ran", () => {
  it("a passing test is observed conformance; code read is not; a claim in a document is only claimed; nothing is untested", () => {
    const rows = new Map(handoff().conformance!.rows.map((r) => [r.clause, r.outcome]));
    expect(rows.get("ADR7-REFETCH")).toBe("OBSERVED_CONFORMANCE");
    expect(rows.get("ADR9-GRID")).toBe("IMPLEMENTED_NOT_OBSERVED");
    expect(rows.get("REQ-A11Y")).toBe("CLAIMED_ONLY");
    expect(rows.get("REQ-RETURN")).toBe("UNTESTED");
  });

  it("a claim over unobserved requirements is unsupported and reported; one over observed requirements is supported and bounded", () => {
    const a = handoff();
    const [a11y, adr7] = a.conformance!.claims;
    expect(a11y?.supported).toBe(false);
    expect(adr7?.supported).toBe(true);
    expect(adr7?.because).toMatch(/one Chromium run/);
    expect(a.findings.some((f) => f.kind === "UNSUPPORTED_CONFORMANCE_CLAIM")).toBe(true);
  });

  it("a claim over ALL requirements without a completeness assumption is refused", () => {
    expect(() => build(variant("screen-handoff", (j) => { j.conformance.claims = [{ statement: "Fully conformant.", clauses: "ALL" }]; }))).toThrow(/completeness assumption/);
  });

  it("a requirement over several runs is not established by one run", () => {
    const a = build(variant("screen-handoff", (j) => { j.clauses.find((c: { id: string }) => c.id === "ADR7-REFETCH").scope = "ACROSS_RUNS"; }));
    expect(a.conformance!.rows.find((r) => r.clause === "ADR7-REFETCH")?.outcome).toBe("INSUFFICIENT_RUNS");
  });

  it("an eventual requirement is not established without a stated bound", () => {
    const a = build(variant("screen-handoff", (j) => { j.clauses.find((c: { id: string }) => c.id === "ADR7-REFETCH").scope = "EVENTUAL"; }));
    expect(a.conformance!.claims[1]?.supported).toBe(false);
    expect(a.conformance!.claims[1]?.because).toMatch(/eventual behaviour/);
  });

  it("the conformance report says what each outcome needs", () => {
    expect(deliverMarkdown(conformanceReport(handoff())!)).toMatch(/OBSERVED_CONFORMANCE needs a test or an observation that ran/);
  });
});

describe("evidence scope", () => {
  it("each proposed check says what it can establish for the kind of clause it covers, once per kind", () => {
    const checks = panel().preflight.checks;
    const of = (id: string) => checks.find((c) => c.clause.split(", ").includes(id))?.establishes;
    expect(of("S-RESULT")).toMatch(/for the inputs and environment run/);
    expect(of("S-SANDBOX")).toMatch(/as built at that revision/);
    expect(new Set(checks.map((c) => c.check)).size).toBe(checks.length);
  });

  it("the limits name reports that were not reproduced and code that was read, not run", () => {
    const limits = panel().preflight.limits.join("\n");
    expect(limits).toMatch(/TESTIMONY/);
    expect(limits).toMatch(/read, not run/);
    expect(limits).toMatch(/No test or observation was run/);
  });
});

describe("a recommendation is never a decision", () => {
  it("a decision with a recommendation awaits the person with standing", () => {
    const d = handoff().decisions[0];
    expect(d?.status).toBe("AWAITING_DECISION");
    expect(d?.input.recommendation).toBeDefined();
    expect(handoff().preflight.clarify.map((c) => c.clause)).toContain("REQ-ARCHIVE");
  });

  it("only a recorded acceptance decides, and then the blocked clause proceeds", () => {
    const a = build(variant("screen-handoff", (j) => {
      j.inquiry.model.acceptances = [{ proposition: "DEC-ARCHIVE", provenance: { source: "team/Person/product-owner", method: "CONFIRMED", capturedAt: "2026-10-11T09:00:00Z" } }];
    }));
    expect(a.decisions[0]?.status).toBe("DECIDED");
    expect(a.preflight.clarify.map((c) => c.clause)).not.toContain("REQ-ARCHIVE");
  });

  it("a decision that carries its own status is refused", () => {
    expect(() => build(variant("screen-handoff", (j) => { j.decisions[0].status = "DECIDED"; }))).toThrow(/decided only by a recorded Acceptance/);
  });
});

describe("unknowns stay explicit and distractors raise nothing", () => {
  it("an option the specification grants is safe to implement and carries no warning", () => {
    const s = panel().preflight.safe.find((x) => x.clause === "S-DISPLAY");
    expect(s?.warnings).toEqual([]);
  });

  it("a component the handoff names that does exist, and an item labelled proposed, are not flagged as defects", () => {
    const a = handoff();
    for (const f of a.findings) {
      if (f.kind === "NO_NORMATIVE_SOURCE") continue; // the one summary that lists the kit's own choices
      expect(f.clauses).not.toContain("KIT-PICKER");
      expect(f.clauses).not.toContain("KIT-PROPOSED-GUARD");
    }
  });

  it("a clause nothing tested is reported untested, not assumed to conform", () => {
    expect(finding(handoff(), "D-COVERAGE")?.clauses).toEqual(expect.arrayContaining(["REQ-RETURN", "REQ-A11Y", "ADR9-GRID"]));
  });
});
