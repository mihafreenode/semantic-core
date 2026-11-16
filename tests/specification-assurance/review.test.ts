/**
 * Regressions from the independent design review of the skill. Each case is a record the review built, or the
 * smallest edit of a worked example that reproduces it, and states the rule it broke: legal inputs that
 * released a block, or reported conformance, without the evidence the method requires.
 */

import { describe, expect, it } from "vitest";

import { build, finding, variant } from "./helpers.js";

const refused = (name: Parameters<typeof variant>[0], edit: Parameters<typeof variant>[1], pattern: RegExp) =>
  expect(() => build(variant(name, edit))).toThrow(pattern);

describe("conformance evidence is of this implementation, at this version", () => {
  it("a run of another artefact's suite is refused", () => refused("screen-handoff", (j) => {
    j.inquiry.parties.TARGET.push("vendor-ci");
    j.sources.push({ id: "vendor-ci", title: "Vendor CI", role: "TEST_SUITE", edition: "r412", anchorSystem: "vendor-ci" });
    j.inquiry.model.evidence.push({ id: "E-VENDOR", kind: "TEST", anchor: "vendor-ci/Run/nightly", revision: "r412", provenance: { source: "vendor-ci/System/ci", method: "OBSERVED", capturedAt: "2026-10-10T09:30:00Z" }, excerpt: "PASS" });
    j.conformance.observations.push({ clause: "REQ-RETURN", evidence: "E-VENDOR", result: "PASS" });
  }, /neither app nor a suite declared to exercise it/));

  it("a run at another revision is refused", () => refused("screen-handoff", (j) => {
    j.inquiry.model.evidence.find((e: { id: string }) => e.id === "E-T-NOTICE").revision = "r400";
  }, /at revision r400, but the conformance is about app r412/));

  it("the asker's own test run is not evidence from the material under assessment", () => refused("screen-handoff", (j) => {
    j.inquiry.model.evidence.push({ id: "E-LOCAL", kind: "TEST", anchor: "team/Run/laptop", revision: "r412", provenance: { source: "team/Person/dev", method: "OBSERVED", capturedAt: "2026-10-10T09:30:00Z" }, excerpt: "PASS" });
    j.conformance.observations.push({ clause: "REQ-RETURN", evidence: "E-LOCAL", result: "PASS" });
  }, /not evidence from the material under assessment/));

  it("a claim with no requirement in scope is not supported", () => {
    const a = build(variant("screen-handoff", (j) => { j.conformance.claims = [{ statement: "Conforms.", clauses: [] }]; }));
    expect(a.conformance!.claims[0]?.supported).toBe(false);
    expect(a.conformance!.claims[0]?.because).toMatch(/nothing was shown/);
  });
});

describe("a block is released only by what settles it", () => {
  const contradiction = (j: Parameters<Parameters<typeof variant>[1]>[0]) => {
    j.inquiry.model.conflicts.push({ id: "K-RA", between: ["REQ-RETURN", "REQ-A11Y"], note: "Suppose the two could not both hold." });
    j.discrepancies.push({ id: "X-RA", kind: "CONTRADICTION", clauses: ["REQ-RETURN", "REQ-A11Y"], conflict: "K-RA", note: "n" });
    j.decisions[0].blocks = ["REQ-ARCHIVE", "REQ-RETURN"];
    j.inquiry.model.acceptances = [{ proposition: "DEC-ARCHIVE", provenance: { source: "team/Person/product-owner", method: "CONFIRMED", capturedAt: "2026-10-11T09:00:00Z" } }];
  };

  it("an accepted decision does not release a contradiction it does not name", () => {
    const a = build(variant("screen-handoff", contradiction));
    expect(a.preflight.clarify.find((c) => c.clause === "REQ-RETURN")?.because).toEqual(["X-RA"]);
    expect(a.preflight.clarify.map((c) => c.clause)).not.toContain("REQ-ARCHIVE");
  });

  it("an accepted decision releases the findings it names as settled", () => {
    const a = build(variant("screen-handoff", (j) => { contradiction(j); j.decisions[0].settles = ["X-RA"]; }));
    expect(a.preflight.clarify.map((c) => c.clause)).not.toContain("REQ-RETURN");
  });

  it("a decision cannot settle a finding that blocks nothing", () =>
    refused("screen-handoff", (j) => { j.decisions[0].settles = ["X-GRID"]; }, /blocks nothing/));

  it("an ambiguity answered by the asker's own note stays blocked; an answer the maintainers accept releases it", () => {
    const answered = (j: Parameters<Parameters<typeof variant>[1]>[0]) => {
      j.inquiry.model.propositions.push({ id: "A-RESTORE", kind: "STATEMENT", statement: "A reconnection is a dropped transport that comes back, not a page reload.", about: ["Host"] });
      j.inquiry.scopes["A-RESTORE"] = "TARGET";
      j.inquiry.model.bearings.push({ evidence: "E-SCOPE", proposition: "A-RESTORE", stance: "SUPPORTS" });
      j.inquiry.questions.find((q: { id: string }) => q.id === "Q-RESTORE").answeredBy = "A-RESTORE";
    };
    const asker = build(variant("panel-extension", answered));
    expect(asker.preflight.clarify.map((c) => c.clause)).toEqual(["S-RESTORE"]);
    const maintainers = build(variant("panel-extension", (j) => {
      answered(j);
      j.inquiry.model.acceptances = [{ proposition: "A-RESTORE", provenance: { source: "spec-stable/Person/maintainer", method: "CONFIRMED", capturedAt: "2026-10-11T09:00:00Z" } }];
    }));
    expect(maintainers.preflight.clarify).toEqual([]);
  });

  it("an acceptance by Semantic Core's own knowledge is refused", () => refused("screen-handoff", (j) => {
    j.inquiry.model.acceptances = [{ proposition: "DEC-ARCHIVE", provenance: { source: "knowledge/Person/x", method: "CONFIRMED", capturedAt: "2026-10-11T09:00:00Z" } }];
  }, /neither the asker nor a party/));

  it("a decision linked to a clause it does not hold is printed beside that clause", () => {
    const a = build(variant("panel-extension", () => undefined));
    expect(a.preflight.safe.find((s) => s.clause === "S-RESULT")?.warnings).toContain("DEC-1");
  });
});

describe("precedence and conflicts are checked against the record", () => {
  it("a precedence resting on evidence the record does not hold is refused", () =>
    refused("panel-extension", (j) => { j.precedence = [{ concern: "message.types", order: ["spec-stable", "sdk"], evidence: "NO-SUCH-EVIDENCE" }]; }, /does not hold/));

  it("a source cannot rank itself above the specification", () =>
    refused("panel-extension", (j) => { j.precedence = [{ concern: "message.types", order: ["sdk", "spec-stable"], evidence: "E-SDK-TYPES" }]; }, /a source cannot rank itself/));

  it("a deviation citing a conflict between other clauses is refused, so it cannot hide that conflict", () =>
    refused("panel-extension", (j) => { j.discrepancies.find((d: { id: string }) => d.id === "X-METHODS").conflict = "K-POLICY"; }, /does not classify this one/));
});

describe("coverage is per concern and per party", () => {
  it("a suite clause that tests another party does not cover a host requirement", () => {
    const a = build(variant("panel-extension", () => undefined));
    expect(finding(a, "D-COVERAGE")?.clauses).toContain("S-SANDBOX");
    const covered = build(variant("panel-extension", (j) => { j.clauses.find((c: { id: string }) => c.id === "T-SANDBOX").party = "host"; }));
    expect(finding(covered, "D-COVERAGE")?.clauses).not.toContain("S-SANDBOX");
  });

  it("a suite clause recording that no test was found covers nothing", () => {
    const a = build(variant("panel-extension", (j) => {
      const t = j.clauses.find((c: { id: string }) => c.id === "T-SANDBOX");
      t.party = "host"; t.modality = "SILENT";
      const e = j.inquiry.model.evidence.find((x: { id: string }) => x.id === "E-T-SANDBOX");
      e.kind = "SEARCH"; e.enumeration = { set: "the SDK test sources", by: "TEXT" };
    }));
    expect(finding(a, "D-COVERAGE")?.clauses).toContain("S-SANDBOX");
  });
});

describe("what a source says is not contradicted by what is so", () => {
  it("a CONTRADICTS bearing on a clause is refused; the assertion is a separate proposition", () =>
    refused("screen-handoff", (j) => { j.inquiry.model.bearings.push({ evidence: "E-APP-ARCHIVE", proposition: "KIT-ARCHIVE-NEW", stance: "CONTRADICTS" }); }, /record what it asserts as a separate TARGET proposition/i));

  it("a contradicted assertion in a normative clause warns and asks; it does not block or call the text wrong", () => {
    const a = build(variant("screen-handoff", (j) => {
      j.inquiry.model.propositions.push({ id: "A-GRID", kind: "STATEMENT", statement: "The app's tables use the depot grid component.", about: ["Grid"] });
      j.inquiry.scopes["A-GRID"] = "TARGET";
      j.inquiry.model.bearings.push({ evidence: "E-ADR9", proposition: "A-GRID", stance: "SUPPORTS" }, { evidence: "E-APP-ARCHIVE", proposition: "A-GRID", stance: "CONTRADICTS" });
      j.clauses.find((c: { id: string }) => c.id === "ADR9-GRID").asserts = "A-GRID";
    }));
    const f = finding(a, "D-CONTRADICTED-ADR9-GRID");
    expect(f?.blocks).toEqual([]);
    expect(f?.note).toMatch(/out of date or the implementation departs/);
  });
});

describe("an assertion stands until evidence contradicts it", () => {
  it("an assertion nothing contradicts raises nothing", () => {
    const a = build(variant("screen-handoff", (j) => { j.inquiry.model.bearings = j.inquiry.model.bearings.filter((b: { proposition: string; stance: string }) => !(b.proposition === "A-ARCHIVE-NEW" && b.stance === "CONTRADICTS")); }));
    expect(finding(a, "D-CONTRADICTED-KIT-ARCHIVE-NEW")).toBeUndefined();
  });

  it("two normative clauses that disagree are not an inconsistency of one source", () =>
    refused("panel-extension", (j) => {
      j.inquiry.model.conflicts.push({ id: "K-SELF", between: ["S-SANDBOX", "S-DISPLAY"], note: "Suppose these disagree." });
      j.discrepancies.push({ id: "X-SELF", kind: "INCONSISTENT", clauses: ["S-SANDBOX", "S-DISPLAY"], conflict: "K-SELF", note: "n" });
    }, /two normative statements that disagree are a CONTRADICTION/));
});

describe("blocking findings are listed once", () => {
  it("a decision awaited on a matter the specification is silent about is in the waiting list", () => {
    const a = build(variant("panel-extension", (j) => { j.decisions[0].blocks = ["S-ERROR-SILENT"]; }));
    expect(a.preflight.clarify.find((c) => c.clause === "S-ERROR-SILENT")?.because).toEqual(["DEC-1"]);
    expect(a.preflight.safe.map((s) => s.clause)).not.toContain("S-ERROR-SILENT");
  });

  it("an interoperability finding that blocks is in the waiting list, not repeated as a risk", () => {
    const a = build(variant("panel-extension", () => undefined));
    expect(a.preflight.risks.map((f) => f.id)).not.toContain("X-RESTORE");
  });
});

describe("examples, keywords and editions", () => {
  it("a third party's example cannot be read against the specification as its own example", () =>
    refused("panel-extension", (j) => {
      j.clauses.find((c: { id: string }) => c.id === "HOST-POLICY").form = "EXAMPLE";
      j.discrepancies.find((d: { id: string }) => d.id === "X-POLICY").kind = "EXAMPLE_CONTRADICTS";
    }, /holds no normative authority; a third party's example that disagrees with the text is DEVIATES/));

  it("examples whose marking was never recorded are reported", () => {
    const a = build(variant("panel-extension", (j) => { delete j.sources[0].examples; }));
    expect(finding(a, "D-EXAMPLES-spec-stable")?.note).toMatch(/does not say whether/);
  });

  it("a keyword convention that was never searched for is reported, not assumed", () => {
    const a = build(variant("panel-extension", (j) => { delete j.sources[0].keywordConvention; }));
    expect(finding(a, "D-KEYWORDS-spec-stable")?.note).toMatch(/does not say whether it, or a governing text, declares/);
  });

  it("a convention is declared by the text or imposed by a governing text, not by an SDK", () => {
    refused("panel-extension", (j) => { j.sources[0].keywordConvention = { declared: true, evidence: "E-SDK-TYPES" }; }, /neither in the source itself nor in a source holding normative authority/);
    const imposed = build(variant("panel-extension", (j) => { j.sources[0].keywordConvention = { declared: true, evidence: "E-D-TEARDOWN" }; }));
    expect(finding(imposed, "D-KEYWORDS-spec-stable")).toBeUndefined();
  });

  it("a grant made in another edition grants nothing for the target edition", () => {
    const a = build(variant("panel-extension", (j) => { j.grants.push({ grantor: "spec-draft", grantee: "sdk", as: "NORMATIVE", evidence: "E-D-TEARDOWN" }); }));
    expect(a.sources.get("sdk")?.authority).toBe("NONE");
  });
});

describe("the preflight says what it did not read", () => {
  it("the coverage of the extraction and the parts not assessed are limits", () => {
    const a = build(variant("panel-extension", () => undefined));
    expect(a.preflight.limits.join("\n")).toMatch(/clause\(s\) on \d+ concern\(s\) were extracted/);
    expect(a.preflight.limits.join("\n")).toMatch(/Not assessed: Sections 8/);
  });
});
