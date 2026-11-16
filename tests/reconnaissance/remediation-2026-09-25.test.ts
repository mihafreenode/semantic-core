/**
 * Regression fixtures for the two defects the adversarial review of the
 * cross-pack record demonstrated (docs/cross-pack-semantic-review-adversarial-2026-09-25.md,
 * F-13 and F-2), as repaired in docs/cross-pack-semantic-review-remediation-2026-09-25.md:
 *
 *   1. which acceptor the model and the page name depended on the order of
 *      the acceptances in the input;
 *   2. every settled, contradicted proposition was presented as "Settled
 *      rule, implementation diverges", including one person's account of a
 *      past act accepted over a machine log and a classification a second
 *      person disputes.
 *
 * Neither repair touches standing: the summaries, `accepted` and `settled`
 * read exactly as before. No authority, departure or evidence-of-record
 * concept is introduced; Q58 and Q60 stay open.
 */

import { describe, expect, it } from "vitest";

import type { AcceptanceInput, BearingInput, EvidenceInput, EvidenceKind, WorkingModelInput } from "../../src/reconnaissance/index.js";
import { acceptancesOf, buildWorkingModel, checkDraft, isSettledRuleDivergence, licenceOf, renderProductDocumentation, standing } from "../../src/reconnaissance/index.js";
import { formatSubjectRef } from "../../src/kernel/refs.js";
import { evidence } from "./helpers.js";

const accept = (proposition: string, source: string, capturedAt: string, note?: string): AcceptanceInput => ({
  proposition,
  provenance: { source, method: "CONFIRMED", capturedAt },
  ...(note === undefined ? {} : { note }),
});
const supports = (e: string, p: string): BearingInput => ({ evidence: e, proposition: p, stance: "SUPPORTS" });
const contradicts = (e: string, p: string): BearingInput => ({ evidence: e, proposition: p, stance: "CONTRADICTS" });
const DRAFT = "# Area\n\n## Current implementation differences\n\nNone listed.\n";

function permutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [[...items]];
  return items.flatMap((item, index) => permutations([...items.slice(0, index), ...items.slice(index + 1)]).map((rest) => [item, ...rest]));
}

// -- 1. acceptances do not depend on input order --------------------------------

function classified(acceptances: readonly AcceptanceInput[]): WorkingModelInput {
  return {
    concepts: [{ id: "Arr", name: "Cloud arrangement", kind: "ENTITY" }],
    propositions: [
      { id: "P-CRIT", kind: "STATEMENT", statement: "The arrangement supports a critical function.", about: ["Arr"] },
      { id: "P-OTHER", kind: "STATEMENT", statement: "The arrangement is renewed yearly.", about: ["Arr"] },
    ],
    evidence: [evidence("E-REG", "DOCUMENTATION", "bank/Register/functions"), evidence("E-LOG", "OBSERVATION", "bank/Log/usage")],
    bearings: [supports("E-REG", "P-CRIT"), contradicts("E-LOG", "P-CRIT"), supports("E-REG", "P-OTHER")],
    acceptances,
  };
}

const CRO = accept("P-CRIT", "bank/Person/cro", "2026-03-01T09:00:00Z", "Classified in the function register.");
const ENGINEER = accept("P-CRIT", "bank/Person/engineer", "2026-03-02T09:00:00Z", "I read it the same way.");
const AUDITOR = accept("P-CRIT", "audit/Person/lead", "2026-03-03T09:00:00Z");

function readings(acceptances: readonly AcceptanceInput[]) {
  const model = buildWorkingModel(classified(acceptances));
  const grade = standing(model, "P-CRIT");
  return {
    acceptedBy: (grade.acceptedBy ?? []).map(formatSubjectRef),
    settled: grade.settled,
    accepted: grade.accepted,
    summary: grade.summary,
    ordered: acceptancesOf(model, "P-CRIT").map((a) => `${formatSubjectRef(a.provenance.source)}@${a.provenance.capturedAt}`),
    // The page's provenance line names the digest of the input as written, every list in its written
    // order (bearings as much as acceptances), so it identifies the file and presents no settler; it is
    // left order-sensitive on purpose and compared apart below.
    page: withoutDigest(renderProductDocumentation(model, { title: "Arrangements", roots: ["Arr"] })),
  };
}

function withoutDigest(text: string): string {
  return text
    .split("\n")
    .filter((line) => !line.startsWith("Rendered from model `sha256:"))
    .join("\n");
}

it("keeps the page's model digest as the identity of the input as written, so it alone may differ between orders", () => {
  const render = (acceptances: readonly AcceptanceInput[]) => renderProductDocumentation(buildWorkingModel(classified(acceptances)), { title: "Arrangements", roots: ["Arr"] });
  const forward = render([CRO, ENGINEER]).split("\n");
  const reversed = render([ENGINEER, CRO]).split("\n");
  const differing = forward.filter((line, index) => line !== reversed[index]);
  expect(differing).toHaveLength(1);
  expect(differing[0]).toMatch(/^Rendered from model `sha256:/);
});

describe("remediation 1: input order never selects the acceptor the model names", () => {
  it("reads A then B and B then A identically, naming both and neither as the authority", () => {
    const forward = readings([CRO, ENGINEER]);
    const reversed = readings([ENGINEER, CRO]);
    expect(reversed).toEqual(forward);
    expect(forward.acceptedBy).toEqual(["bank/Person/cro", "bank/Person/engineer"]);
    expect(forward.page).toContain(
      "settled by bank/Person/cro on 2026-03-01T09:00:00.000Z. Classified in the function register. And by bank/Person/engineer on 2026-03-02T09:00:00.000Z. I read it the same way.",
    );
  });

  it("reads one acceptance as before: one acceptor and the unchanged settled line", () => {
    const one = readings([ENGINEER]);
    expect(one.acceptedBy).toEqual(["bank/Person/engineer"]);
    expect(one.settled).toBe(true);
    expect(one.page).toContain("settled by bank/Person/engineer on 2026-03-02T09:00:00.000Z. I read it the same way. Contradicting evidence: E-LOG.");
    expect(one.page).not.toContain(" And by ");
  });

  it("reads three acceptances identically in every one of their six orders, sorted by source reference", () => {
    const all = permutations([CRO, ENGINEER, AUDITOR]).map(readings);
    expect(all).toHaveLength(6);
    for (const reading of all) expect(reading).toEqual(all[0]);
    expect(all[0]!.acceptedBy).toEqual(["audit/Person/lead", "bank/Person/cro", "bank/Person/engineer"]);
  });

  it("keeps a repeated acceptance by one source as two historical facts and names the source once", () => {
    const again = accept("P-CRIT", "bank/Person/cro", "2026-04-01T09:00:00Z", "Confirmed again after the review.");
    const all = permutations([again, ENGINEER, CRO]).map(readings);
    for (const reading of all) expect(reading).toEqual(all[0]);
    expect(all[0]!.acceptedBy).toEqual(["bank/Person/cro", "bank/Person/engineer"]);
    expect(all[0]!.ordered).toEqual(["bank/Person/cro@2026-03-01T09:00:00.000Z", "bank/Person/cro@2026-04-01T09:00:00.000Z", "bank/Person/engineer@2026-03-02T09:00:00.000Z"]);
    expect(all[0]!.page).toContain("Classified in the function register. And by bank/Person/cro on 2026-04-01T09:00:00.000Z. Confirmed again after the review.");
  });

  it("keeps two identical acceptances, which the factory permits, without depending on their order", () => {
    const twice = readings([CRO, ENGINEER, CRO]);
    expect(twice.ordered).toEqual(["bank/Person/cro@2026-03-01T09:00:00.000Z", "bank/Person/cro@2026-03-01T09:00:00.000Z", "bank/Person/engineer@2026-03-02T09:00:00.000Z"]);
    expect(twice.acceptedBy).toEqual(["bank/Person/cro", "bank/Person/engineer"]);
    expect(readings([ENGINEER, CRO, CRO])).toEqual(twice);
  });

  it("reads no acceptance as unsettled, with no acceptor and no settled line", () => {
    const model = buildWorkingModel(classified([CRO]));
    const grade = standing(model, "P-OTHER");
    expect(grade.acceptedBy).toBeUndefined();
    expect(grade.settled).toBe(false);
    expect(acceptancesOf(model, "P-OTHER")).toEqual([]);
    expect(readings([]).page).not.toContain("settled by");
  });

  it("leaves accepted and settled as they were: any acceptance settles, and accepts where nothing contradicts", () => {
    const model = buildWorkingModel({ ...classified([]), acceptances: [accept("P-OTHER", "bank/Person/engineer", "2026-03-02T09:00:00Z")] });
    expect(standing(model, "P-OTHER")).toMatchObject({ summary: "ASSERTED", accepted: true, settled: true });
    expect(readings([CRO, ENGINEER])).toMatchObject({ summary: "CONTRADICTED", accepted: false, settled: true });
  });
});

// -- 2. a settled contradiction is a rule divergence only where the model can say so --

const AT = "2026-09-25T08:00:00Z";

/** One proposition about `about`, settled, with `contradicting` contradicting it and a document supporting it. */
function settledWorld(options: {
  readonly aboutKind: "ENTITY" | "RULE" | "OBLIGATION" | "ACTION";
  readonly contradicting: readonly EvidenceInput[];
  readonly settled?: boolean;
}): WorkingModelInput {
  return {
    concepts: [
      { id: "Act", name: "Add user", kind: "ACTION" },
      { id: "Subject", name: "The subject concept", kind: options.aboutKind },
    ],
    propositions: [{ id: "P", kind: "STATEMENT", statement: "An administrator may add a user of any role.", about: ["Act", "Subject"] }],
    evidence: [evidence("E-SPEC", "DOCUMENTATION", "docs/Section/roles"), ...options.contradicting],
    bearings: [supports("E-SPEC", "P"), ...options.contradicting.map((item) => contradicts(item.id, "P"))],
    acceptances: options.settled === false ? [] : [accept("P", "stakeholder/Person/product-owner", AT, "Decided.")],
  };
}

const KIND_ANCHORS: Record<EvidenceKind, string> = {
  DOCUMENTATION: "docs/Section/other-manual",
  TEST: "repo/Test/AddUserRoleTests",
  OBSERVATION: "api/Trace/add-admin-403",
  IMPLEMENTATION: "ui/Component/AddDialog",
  SCHEMA: "db/Constraint/role-check",
  CONTRACT: "api/Operation/addUser",
  NAMING: "repo/Name/ContactOnlyDialog",
  TESTIMONY: "stakeholder/Email/support-lead",
  SEARCH: "repo/Search/role-writers",
};

function artefact(kind: EvidenceKind, by: "NAME" | "TEXT" = "TEXT"): EvidenceInput {
  const base = evidence(`E-${kind}`, kind, KIND_ANCHORS[kind]);
  return kind === "SEARCH" ? { ...base, enumeration: { set: "the role writers under app/", by } } : base;
}

function page(input: WorkingModelInput): string {
  return renderProductDocumentation(buildWorkingModel(input), { title: "Users", roots: ["Act"] });
}

function differenceMessage(input: WorkingModelInput): string | undefined {
  const model = buildWorkingModel(input);
  return checkDraft(model, DRAFT, { roots: ["Act"] }).findings.find((finding) => finding.kind === "DIFFERENCE_OMITTED")?.message;
}

describe("remediation 2: a genuine contradiction no longer reads as a settled rule the implementation departs from", () => {
  it("names one account of a past act, accepted over the controller log, as a settled proposition that is contradicted", () => {
    const input: WorkingModelInput = {
      concepts: [
        { id: "Measure", name: "Measure part", kind: "ACTION" },
        { id: "Line3", name: "Line 3", kind: "ENTITY" },
      ],
      propositions: [{ id: "F-30", kind: "STATEMENT", statement: "On line 3 in shift 2 the part was measured after operation 30.", about: ["Measure", "Line3"] }],
      evidence: [evidence("E-OPERATOR", "TESTIMONY", "plant/Interview/operator-2"), evidence("E-LOG", "OBSERVATION", "plant/ControllerLog/line3-shift2")],
      bearings: [supports("E-OPERATOR", "F-30"), contradicts("E-LOG", "F-30")],
      acceptances: [accept("F-30", "plant/Person/shift-lead", AT)],
    };
    const model = buildWorkingModel(input);
    expect(standing(model, "F-30")).toMatchObject({ summary: "CONTRADICTED", accepted: false, settled: true, contradicts: ["E-LOG"] });
    expect(isSettledRuleDivergence(model, "F-30")).toBe(false);
    const text = renderProductDocumentation(model, { title: "Measurement", roots: ["Measure"] });
    expect(text).toContain('- Settled proposition, contradicted: F-30 "On line 3 in shift 2 the part was measured after operation 30." is settled by plant/Person/shift-lead');
    expect(text).toContain("Contradicting evidence: E-LOG. Supporting: E-OPERATOR.");
    expect(text).toContain("Contradicted by E-LOG; see Known discrepancies.");
    expect(text).not.toMatch(/[Ii]mplementation diverges/);
    expect(checkDraft(model, DRAFT, { roots: ["Measure"] }).findings.find((f) => f.kind === "DIFFERENCE_OMITTED")?.message).toBe(
      'F-30 is settled and contradicted and is not cited under "Current implementation differences".',
    );
  });

  it("names a classification the DPO settled and counsel disputes as a settled proposition that is contradicted", () => {
    const input: WorkingModelInput = {
      concepts: [{ id: "Breach", name: "Occurrence 0814", kind: "ENTITY" }],
      propositions: [{ id: "P-PDB", kind: "STATEMENT", statement: "Occurrence 0814 is a personal data breach.", about: ["Breach"] }],
      evidence: [evidence("E-COUNSEL", "TESTIMONY", "bank/Email/counsel-2026-03-02")],
      bearings: [contradicts("E-COUNSEL", "P-PDB")],
      acceptances: [accept("P-PDB", "bank/Person/dpo", "2026-03-01T09:00:00Z", "Classified as a breach.")],
    };
    const text = renderProductDocumentation(buildWorkingModel(input), { title: "Breaches", roots: ["Breach"] });
    expect(text).toContain("- Settled proposition, contradicted: P-PDB");
    expect(text).toContain("Contradicting evidence: E-COUNSEL. Supporting: nothing.");
    expect(text).not.toMatch(/[Ii]mplementation diverges/);
  });

  it("still names a settled rule contradicted by what runs or was built as a divergence", () => {
    for (const kind of ["IMPLEMENTATION", "SCHEMA", "CONTRACT", "TEST", "OBSERVATION", "SEARCH"] as const) {
      const input = settledWorld({ aboutKind: "RULE", contradicting: [artefact(kind)] });
      expect(isSettledRuleDivergence(buildWorkingModel(input), "P"), kind).toBe(true);
      const text = page(input);
      expect(text, kind).toContain(`- Settled rule, implementation diverges: P "An administrator may add a user of any role." is settled by stakeholder/Person/product-owner`);
      expect(text, kind).toContain(`Implementation diverges: E-${kind}; see Known discrepancies.`);
      expect(differenceMessage(input), kind).toBe('P is settled with diverging evidence and is not cited under "Current implementation differences".');
    }
  });

  it("reads an obligation like a rule", () => {
    expect(isSettledRuleDivergence(buildWorkingModel(settledWorld({ aboutKind: "OBLIGATION", contradicting: [artefact("OBSERVATION")] })), "P")).toBe(true);
  });

  it("reads a relationship whose end is a rule concept like a statement about it", () => {
    const input: WorkingModelInput = {
      concepts: [
        { id: "RoleRule", name: "Role assignment rule", kind: "RULE" },
        { id: "AddUser", name: "Add user", kind: "ACTION" },
      ],
      propositions: [{ id: "P-GOV", kind: "RELATIONSHIP", from: "RoleRule", relation: "GOVERNS", to: "AddUser" }],
      evidence: [evidence("E-SPEC", "DOCUMENTATION", "docs/Section/roles"), evidence("E-TEST", "TEST", "repo/Test/AddUserTests")],
      bearings: [supports("E-SPEC", "P-GOV"), contradicts("E-TEST", "P-GOV")],
      acceptances: [accept("P-GOV", "stakeholder/Person/product-owner", AT)],
    };
    expect(isSettledRuleDivergence(buildWorkingModel(input), "P-GOV")).toBe(true);
  });

  it("never calls a settled rule diverging when only a document, a person's word, a name or a search by name contradicts it", () => {
    const cases: readonly [string, EvidenceInput][] = [
      ["DOCUMENTATION", artefact("DOCUMENTATION")],
      ["TESTIMONY", artefact("TESTIMONY")],
      ["NAMING", artefact("NAMING")],
      ["SEARCH by name", artefact("SEARCH", "NAME")],
    ];
    for (const [label, item] of cases) {
      const input = settledWorld({ aboutKind: "RULE", contradicting: [item] });
      expect(isSettledRuleDivergence(buildWorkingModel(input), "P"), label).toBe(false);
      const text = page(input);
      expect(text, label).toContain("- Settled proposition, contradicted: P");
      expect(text, label).toContain(`Contradicted by ${item.id}; see Known discrepancies.`);
      expect(text, label).not.toMatch(/[Ii]mplementation diverges/);
      expect(differenceMessage(input), label).toBe('P is settled and contradicted and is not cited under "Current implementation differences".');
    }
  });

  it("calls it diverging when one of several contradicting artefacts shows what runs", () => {
    const input = settledWorld({ aboutKind: "RULE", contradicting: [artefact("TESTIMONY"), artefact("OBSERVATION")] });
    expect(isSettledRuleDivergence(buildWorkingModel(input), "P")).toBe(true);
    expect(page(input)).toContain("Implementation diverges: E-OBSERVATION, E-TESTIMONY; see Known discrepancies.");
  });

  it("never infers a rule from acceptance: a settled proposition about no RULE or OBLIGATION concept is not one, whatever contradicts it", () => {
    for (const kind of ["IMPLEMENTATION", "TEST", "OBSERVATION"] as const) {
      for (const aboutKind of ["ENTITY", "ACTION"] as const) {
        const input = settledWorld({ aboutKind, contradicting: [artefact(kind)] });
        expect(isSettledRuleDivergence(buildWorkingModel(input), "P"), `${aboutKind} ${kind}`).toBe(false);
        expect(page(input), `${aboutKind} ${kind}`).not.toMatch(/[Ii]mplementation diverges/);
      }
    }
  });

  it("reads nothing as a divergence that is unsettled or uncontradicted, and leaves every standing as it was", () => {
    const unsettled = settledWorld({ aboutKind: "RULE", contradicting: [artefact("OBSERVATION")], settled: false });
    const model = buildWorkingModel(unsettled);
    expect(isSettledRuleDivergence(model, "P")).toBe(false);
    expect(standing(model, "P")).toMatchObject({ summary: "CONTRADICTED", settled: false });
    expect(page(unsettled)).toContain("- Contradicted: P");
    const agreed = buildWorkingModel(settledWorld({ aboutKind: "RULE", contradicting: [] }));
    expect(isSettledRuleDivergence(agreed, "P")).toBe(false);
    expect(standing(agreed, "P")).toMatchObject({ summary: "ASSERTED", settled: true, accepted: true });
    expect(isSettledRuleDivergence(agreed, "NOT-A-PROPOSITION")).toBe(false);
  });

  it("reads each artefact's licence exactly as standing() does, for every kind, a search by name and an unreached declaration", () => {
    const items: EvidenceInput[] = [
      ...(Object.keys(KIND_ANCHORS) as EvidenceKind[]).map((kind) => artefact(kind)),
      { ...artefact("SEARCH", "NAME"), id: "E-SEARCH-NAME", anchor: "repo/Search/role-writers-by-name" },
      { ...evidence("E-DEAD", "IMPLEMENTATION", "db/Procedure/old-role-check"), reached: { callers: [], enumeration: { set: "the procedures under db/", by: "REFERENCES" } } },
    ];
    const model = buildWorkingModel({
      concepts: [{ id: "Act", name: "Add user", kind: "ACTION" }],
      propositions: items.map((item) => ({ id: `P-${item.id}`, kind: "STATEMENT" as const, statement: `A sentence borne on by ${item.id}.`, about: ["Act"] })),
      evidence: items,
      bearings: items.map((item) => supports(item.id, `P-${item.id}`)),
    });
    for (const item of items) {
      const grade = standing(model, `P-${item.id}`);
      const licence = licenceOf(model.evidence.get(item.id)!);
      expect(grade.supports[licence], item.id).toEqual([item.id]);
    }
  });
});
