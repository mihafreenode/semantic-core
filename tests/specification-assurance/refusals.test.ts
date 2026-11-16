/**
 * The refusals of specification assurance: each is a state the method forbids, and the machinery says what
 * to do instead. Every case edits a copy of a worked example by one step, so a refusal that disappeared
 * would show as a build that should have failed and did not.
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { deliverMarkdown } from "../../src/presentation/index.js";
import { preflight } from "../../.agents/skills/specification-assurance/machinery/documents.js";
import type { AssuranceInput } from "../../.agents/skills/specification-assurance/machinery/assurance.js";
import { ROOT, SKILL, build, finding, fixture, variant } from "./helpers.js";

const refused = (edit: Parameters<typeof variant>[1], pattern: RegExp, name: Parameters<typeof variant>[0] = "panel-extension") =>
  expect(() => build(variant(name, edit))).toThrow(pattern);

describe("authority is never inferred", () => {
  it("no designation is refused", () => refused((j) => { j.designations = []; }, /no designation/));
  it("a designation resting on the target's own text is refused", () => refused((j) => { j.designations[0].evidence = "E-SDK-TYPES"; }, /not the asker's record/));
  it("a source granting itself is refused", () => refused((j) => { j.grants = [{ grantor: "sdk", grantee: "sdk", as: "NORMATIVE", evidence: "E-SDK-TYPES" }]; }, /grants itself/));
  it("a grant from a source without normative authority grants nothing", () => {
    const a = build(variant("panel-extension", (j) => { j.grants.push({ grantor: "sdk", grantee: "example-host", as: "NORMATIVE", evidence: "E-SDK-TYPES" }); }));
    expect(a.sources.get("example-host")?.authority).toBe("NONE");
  });
  it("a source holding only informative status cannot grant normative authority", () => {
    // The kit is read at no edition here, so the edition rule for grants cannot be what refuses it.
    const a = build(variant("screen-handoff", (j) => { delete j.sources.find((x: { id: string }) => x.id === "kit").edition; j.grants = [{ grantor: "kit", grantee: "app", as: "NORMATIVE", evidence: "E-KIT-RANK" }]; }));
    expect(a.sources.get("kit")?.authority).toBe("INFORMATIVE");
    expect(a.sources.get("app")?.authority).toBe("NONE");
  });
  it("a claim anchored outside the claiming source is refused", () => refused((j) => { j.sources[2].claims.evidence = "E-S-TYPES"; }, /not anchored in the source itself/));
  it("the material under assessment is the target", () => refused((j) => { j.sources[0].anchorSystem = "knowledge"; }, /does not place with the TARGET/));
});

describe("examples are illustrations unless their source says otherwise", () => {
  it("an example clause is ILLUSTRATIVE by default", () => expect(build(fixture("panel-extension")).clauses.get("S-HANDSHAKE-EX")?.classification).toBe("ILLUSTRATIVE"));
  it("an example whose source declares examples normative is read with its modality, and its disagreement is a contradiction", () => {
    const normativeExamples = (j: Parameters<Parameters<typeof variant>[1]>[0]) => { j.sources[0].examples = { marked: "NORMATIVE", evidence: "E-S-TYPES" }; j.clauses.find((c: { id: string }) => c.id === "S-HANDSHAKE-EX").modality = "MUST"; };
    expect(() => build(variant("panel-extension", normativeExamples))).toThrow(/two normative statements that disagree are a CONTRADICTION/);
    const a = build(variant("panel-extension", (j) => { normativeExamples(j); for (const d of j.discrepancies) if (["X-HANDSHAKE", "X-POLICY-SAMPLE"].includes(d.id)) d.kind = "CONTRADICTION"; }));
    expect(a.clauses.get("S-HANDSHAKE-EX")?.classification).toBe("REQUIREMENT");
    expect(finding(a, "X-HANDSHAKE")?.blocks).toEqual(["S-HANDSHAKE", "S-HANDSHAKE-EX"]);
  });
  it("unmarked examples must rest on a search, not on a passage", () => refused((j) => { j.sources[0].examples.evidence = "E-S-TYPES"; }, /must rest on a SEARCH/));
  it("an undeclared keyword convention must rest on a search", () => refused((j) => { j.sources[0].keywordConvention.evidence = "E-S-TYPES"; }, /must rest on a SEARCH/));
});

describe("clauses are anchored facts about the target", () => {
  it("a clause anchored in another source is refused", () => refused((j) => { j.clauses[0].evidence = "E-SDK-TYPES"; }, /not in its source/));
  it("a clause without its supporting bearing is refused", () => refused((j) => { j.inquiry.model.bearings = j.inquiry.model.bearings.filter((b: { proposition: string }) => b.proposition !== "S-HANDSHAKE"); }, /no SUPPORTS bearing/));
  it("a clause scoped to the domain is refused", () => refused((j) => { j.inquiry.scopes["S-HANDSHAKE"] = "DOMAIN"; }, /scoped DOMAIN/));
  it("silence without a search is refused", () => refused((j) => {
    j.clauses.find((c: { id: string }) => c.id === "S-ERROR-SILENT").evidence = "E-S-RESULT";
    j.inquiry.model.bearings.push({ evidence: "E-S-RESULT", proposition: "S-ERROR-SILENT", stance: "SUPPORTS" });
  }, /records silence on "E-S-RESULT", which is not a SEARCH/));
  it("an obligation resting on a search is refused", () => refused((j) => { j.clauses.find((c: { id: string }) => c.id === "S-ERROR-SILENT").modality = "MUST"; }, /rests on a SEARCH but is not SILENT/));
  it("a clause whose edition disagrees with its source is refused", () => refused((j) => { j.clauses[0].edition = "next"; }, /one edition per source entry/));
});

describe("each discrepancy kind has the shape it names", () => {
  it("a contradiction between a requirement and an implementation is refused as a contradiction", () =>
    refused((j) => { j.discrepancies.find((d: { id: string }) => d.id === "X-POLICY").kind = "CONTRADICTION"; }, /CONTRADICTION but does not cite two normative clauses/));
  it("a difference against an unconditional requirement is not permitted variation", () =>
    refused((j) => { j.discrepancies.push({ id: "X-BAD", kind: "PERMITTED_VARIATION", clauses: ["S-SANDBOX"], note: "n" }); }, /deviation/));
  it("an absence claimed without a search is refused", () =>
    refused((j) => { delete j.discrepancies.find((d: { id: string }) => d.id === "X-ROUTE").search; }, /record the SEARCH/, "screen-handoff"));
  it("a claim a test supports cannot be called unverified", () =>
    refused((j) => { j.discrepancies.push({ id: "X-BAD", kind: "UNVERIFIED_CLAIM", clauses: ["T-NOTICE"], note: "n" }); }, /a test or observation supports it/, "screen-handoff"));
  it("inflating an already unconditional requirement is refused", () =>
    refused((j) => { j.discrepancies.find((d: { id: string }) => d.id === "X-MANDATORY").clauses = ["REQ-RETURN", "KIT-ALL-MANDATORY"]; }, /already an unconditional requirement/, "screen-handoff"));
  it("a deviation needs the conflict in the record", () => refused((j) => { delete j.discrepancies.find((d: { id: string }) => d.id === "X-POLICY").conflict; }, /needs the inquiry conflict/));
  it("a derived kind cannot be recorded", () => refused((j) => { j.discrepancies.push({ id: "X-BAD", kind: "EDITION_CHANGE", clauses: ["S-TEARDOWN"], note: "n" }); }, /kind is "EDITION_CHANGE"/));
  it("an unclassified conflict surfaces when its discrepancy is removed", () => {
    const a = build(variant("panel-extension", (j) => { j.discrepancies = j.discrepancies.filter((d: { id: string }) => d.id !== "X-POLICY"); }));
    expect(finding(a, "D-CONFLICT-K-POLICY")?.kind).toBe("UNCLASSIFIED_CONFLICT");
  });
});

describe("the record carries no verdicts", () => {
  it("a status on the record is refused", () => refused((j) => { j.status = "ready"; }, /does not carry a status/));
  it("an observation read from the requirement's own text is refused", () =>
    refused((j) => { j.conformance.observations.push({ clause: "REQ-RETURN", evidence: "E-REQ-RETURN", result: "PASS" }); }, /rests on the specification's own text/, "screen-handoff"));
});

describe("determinism and the worked examples", () => {
  it("building twice gives the same digest and the same preflight", () => {
    const a = build(fixture("panel-extension"));
    const b = build(fixture("panel-extension"));
    expect(a.digest).toBe(b.digest);
    expect(deliverMarkdown(preflight(a))).toBe(deliverMarkdown(preflight(b)));
  });

  it("the template builds, so a record started from it is valid before anything is added", () => {
    const template = JSON.parse(readFileSync(path.join(SKILL, "templates", "assurance.template.json"), "utf8")) as AssuranceInput;
    const a = build(template);
    expect(a.preflight.safe.map((s) => s.clause)).toEqual(["S-EXAMPLE-RULE"]);
    expect(finding(a, "D-COVERAGE")?.note).toMatch(/No source in the record is a test suite/);
  });

  it("the committed generated examples are current", () => {
    const out = execFileSync(process.execPath, [path.join(SKILL, "tools", "assure.mjs"), "example"], { cwd: ROOT, encoding: "utf8" });
    expect(out).toMatch(/examples are current/);
  });
});
