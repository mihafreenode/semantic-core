/**
 * Reachability and enumeration: a declaration is not enforcement until
 * something reaches it, and an absence is exactly as strong as what was
 * searched.
 *
 * What these tests guard, each a failure an adversarial review found in one
 * reconstruction: a routine nothing calls recorded as the model's sharpest
 * conflict; a routine whose name read as a leftover copy recorded as unused
 * while it ran on every sign-in; "no procedure anywhere updates one" written
 * from a search by name while an upsert took the update branch on schedule;
 * and, on the page, a dead declaration rendered as a first-class stance in
 * the enforcement matrix.
 */

import { describe, expect, it } from "vitest";

import { deliverMarkdown } from "../../src/presentation/index.js";
import { buildWorkingModel, checkDraft, layersOf, productDocument, standing } from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";
import { approvalModel, contradicts, evidence, supports } from "./helpers.js";

/** Every draft here says it is unreviewed, appended so line numbers stay. */
function checked(over: ReturnType<typeof buildWorkingModel>, draft: string, input: { roots: readonly string[] }) {
  return checkDraft(over, `${draft}\n\nUnreviewed against source.\n`, input);
}

const found = { callers: ["app/Symbol/ApproveOrderHandler"], enumeration: { set: "references to the routine under app/", by: "REFERENCES" as const } };
const none = { callers: [], enumeration: { set: "references to the routine under app/ and db/", by: "REFERENCES" as const } };

/** The approval model plus a data-layer routine declaring who may approve, reached or not. */
function withRoutine(reached: typeof found | typeof none | undefined): WorkingModelInput {
  const base = approvalModel();
  const routine = { ...evidence("E-ROUTINE", "IMPLEMENTATION", "db/Procedure/Order_Approve"), ...(reached === undefined ? {} : { reached }) };
  return { ...base, evidence: [...base.evidence, routine], bearings: [...base.bearings, supports("E-ROUTINE", "P-AUTH")] };
}

describe("a declaration is not enforcement until something reaches it", () => {
  it("refuses a built artefact bearing on an enforcement relationship without saying what reaches it", () => {
    expect(() => buildWorkingModel(withRoutine(undefined))).toThrow(/does not say what reaches it/);
  });

  it("accepts the same bearing once the callers are recorded, and it bears as implementation", () => {
    const grade = standing(buildWorkingModel(withRoutine(found)), "P-AUTH");
    expect(grade.supports.implements).toEqual(["E-POLICY", "E-ROUTINE"]);
    expect(grade.supports.declares).toEqual([]);
  });

  it("records a search that found no caller as a declaration, which neither supports nor contradicts", () => {
    const model = buildWorkingModel(withRoutine(none));
    const grade = standing(model, "P-AUTH");
    expect(grade.supports.implements).toEqual(["E-POLICY"]);
    expect(grade.supports.declares).toEqual(["E-ROUTINE"]);
    expect(grade.summary).toBe("INFERRED");
    expect(layersOf(model, "P-AUTH").get("db")).toEqual(["declares (unreached)"]);
  });

  it("grades a proposition resting only on a dead declaration as SUSPECTED, not INFERRED", () => {
    const base = withRoutine(none);
    const model = buildWorkingModel({ ...base, bearings: base.bearings.filter((bearing) => bearing.proposition !== "P-AUTH" || bearing.evidence === "E-ROUTINE") });
    expect(standing(model, "P-AUTH")).toMatchObject({ summary: "SUSPECTED", corroboration: 0 });
  });

  it("does not let a dead declaration contradict what the running system does", () => {
    const base = withRoutine(none);
    const model = buildWorkingModel({ ...base, bearings: [...base.bearings.filter((bearing) => bearing.evidence !== "E-ROUTINE"), contradicts("E-ROUTINE", "P-AUTH")] });
    const grade = standing(model, "P-AUTH");
    expect(grade.contradicts).toEqual([]);
    expect(grade.supports.declares).toEqual(["E-ROUTINE"]);
    expect(grade.summary).toBe("INFERRED");
  });

  it("refuses a conflict whose one side rests only on declarations nothing reaches", () => {
    const base = withRoutine(none);
    const input: WorkingModelInput = {
      ...base,
      concepts: [...base.concepts, { id: "ClerkAuthority", name: "Clerk authority", kind: "AUTHORITY" }],
      propositions: [...base.propositions, { id: "P-CLERK", kind: "RELATIONSHIP", from: "Approve", relation: "REQUIRES", to: "ClerkAuthority" }],
      bearings: [...base.bearings.filter((bearing) => bearing.evidence !== "E-ROUTINE"), supports("E-ROUTINE", "P-CLERK")],
      conflicts: [{ id: "C-ROLES", between: ["P-AUTH", "P-CLERK"], note: "The routine names clerks; the policy names managers." }],
    };
    expect(() => buildWorkingModel(input)).toThrow(/rests only on declarations nothing reaches \(E-ROUTINE\)/);
    expect(() => buildWorkingModel({ ...input, evidence: input.evidence.map((item) => (item.id === "E-ROUTINE" ? { ...item, reached: found } : item)) })).not.toThrow();
  });

  it("asks only for enforcement: a REQUIRES to an authority, a GOVERNS from one, a FORBIDS; a dependency between two things that happen is not asked", () => {
    const base = approvalModel();
    // ProductionRelease requires Approved: a dependency, implemented by a handler, no caller search owed.
    const dependency: WorkingModelInput = {
      ...base,
      propositions: [...base.propositions, { id: "P-DEP", kind: "RELATIONSHIP", from: "ProductionRelease", relation: "REQUIRES", to: "Approved" }],
      bearings: [...base.bearings, supports("E-HANDLER", "P-DEP")],
    };
    expect(() => buildWorkingModel(dependency)).not.toThrow();
    // Manager authority governs Approve: an enforcement, asked.
    const governs: WorkingModelInput = {
      ...base,
      propositions: [...base.propositions, { id: "P-GOV", kind: "RELATIONSHIP", from: "ManagerAuthority", relation: "GOVERNS", to: "Approve" }],
      bearings: [...base.bearings, supports("E-HANDLER", "P-GOV")],
    };
    expect(() => buildWorkingModel(governs)).toThrow(/does not say what reaches it/);
  });

  it("refuses reachability on an artefact that is not built, and callers with no name", () => {
    const base = approvalModel();
    expect(() => buildWorkingModel({ ...base, evidence: base.evidence.map((item) => (item.id === "E-DOC" ? { ...item, reached: found } : item)) })).toThrow(/only a built artefact/);
    expect(() => buildWorkingModel({ ...base, evidence: base.evidence.map((item) => (item.id === "E-POLICY" ? { ...item, reached: { ...found, callers: [" "] } } : item)) })).toThrow(/caller must not be empty/);
  });

  it("names the dead declaration on the page as a difference, and the draft check demands it under the differences", () => {
    const model = buildWorkingModel(withRoutine(none));
    const page = deliverMarkdown(productDocument(model, { title: "Approval", roots: ["Approve"] }));
    expect(page).toContain('Declared, nothing reaches it: P-AUTH "Approve order requires Manager authority" is declared by E-ROUTINE (db/Procedure/Order_Approve; unreached: no caller found among references to the routine under app/ and db/, by references).');
    expect(page).toContain("[unreached: no caller found among references to the routine under app/ and db/, by references]");
    const draft = "Approval requires manager authority [[P-AUTH]].\n\n## Current implementation differences\n\n- nothing here\n";
    const check = checked(model, draft, { roots: ["Approve"] });
    expect(check.findings.map((finding) => [finding.kind, finding.message])).toEqual([["DIFFERENCE_OMITTED", 'P-AUTH is declared by an artefact nothing reaches (E-ROUTINE) and is not cited under "Current implementation differences".']]);
    expect(checked(model, draft.replace("nothing here", "[[P-AUTH]] is declared in the database by a routine nothing calls."), { roots: ["Approve"] }).findings).toEqual([]);
  });
});

describe("an absence is exactly as strong as what was searched", () => {
  const search = (by: "NAME" | "TEXT" | "REFERENCES") => ({
    ...evidence("E-SEARCH", "SEARCH", "db/Search/order-writers"),
    enumeration: { set: "the routines under db/procedures", by },
  });

  /** A statement of absence supported by one search, with the manual's support removed so the search stands alone. */
  function absence(by: "NAME" | "TEXT" | "REFERENCES"): WorkingModelInput {
    const base = approvalModel();
    return {
      ...base,
      propositions: [...base.propositions, { id: "P-NO-WRITER", kind: "STATEMENT", statement: "No routine updates an approved order.", about: ["Approved"] }],
      evidence: [...base.evidence, search(by)],
      bearings: [...base.bearings, supports("E-SEARCH", "P-NO-WRITER")],
    };
  }

  it("refuses a search with no enumeration, and an enumeration on anything but a search", () => {
    const base = approvalModel();
    expect(() => buildWorkingModel({ ...base, evidence: [...base.evidence, evidence("E-SEARCH", "SEARCH", "db/Search/x")] })).toThrow(/SEARCH with no enumeration/);
    expect(() => buildWorkingModel({ ...base, evidence: base.evidence.map((item) => (item.id === "E-DOC" ? { ...item, enumeration: { set: "s", by: "TEXT" as const } } : item)) })).toThrow(/belongs to a SEARCH/);
    expect(() => buildWorkingModel({ ...base, evidence: [...base.evidence, { ...search("TEXT"), enumeration: { set: "s", by: "GUESS" as unknown as "TEXT" } }] })).toThrow(/one of NAME, TEXT, REFERENCES/);
  });

  it("lets a search by name suggest only, so the weak-claim rule catches the sentence written from it", () => {
    const model = buildWorkingModel(absence("NAME"));
    expect(standing(model, "P-NO-WRITER")).toMatchObject({ summary: "SUSPECTED", supports: expect.objectContaining({ suggests: ["E-SEARCH"], searched: [] }) });
    const draft = "The constraint is real: no routine updates an approved order [[P-NO-WRITER]].\n";
    expect(checked(model, draft, { roots: ["Approved"] }).findings.map((finding) => finding.kind)).toEqual(["UNQUALIFIED_WEAK_CLAIM"]);
  });

  it("lets a search by text or by references bear as a reading of what is built", () => {
    for (const by of ["TEXT", "REFERENCES"] as const) {
      const grade = standing(buildWorkingModel(absence(by)), "P-NO-WRITER");
      expect(grade, by).toMatchObject({ summary: "INFERRED", corroboration: 1 });
      expect(grade.supports.searched).toEqual(["E-SEARCH"]);
    }
  });

  it("lists what was searched beside the evidence, so a reader can judge the absence", () => {
    const page = deliverMarkdown(productDocument(buildWorkingModel(absence("TEXT")), { title: "Approval", roots: ["Approved"] }));
    expect(page).toContain("`E-SEARCH` SEARCH db/Search/order-writers @ r1 [searched: the routines under db/procedures, by text]");
  });
});

describe("tests on the page", () => {
  it("counts the propositions a test bears on, and says so as a gap when none does", () => {
    const base = approvalModel();
    const page = deliverMarkdown(productDocument(buildWorkingModel(base), { title: "Approval", roots: ["Approved", "Approve"] }));
    expect(page).toMatch(/Tests bear on \d+ of \d+ propositions in this area/);
    const untested = buildWorkingModel({ ...base, evidence: base.evidence.filter((item) => item.kind !== "TEST"), bearings: base.bearings.filter((bearing) => !bearing.evidence.startsWith("E-TEST")) });
    const gapPage = deliverMarkdown(productDocument(untested, { title: "Approval", roots: ["Approved", "Approve"] }));
    expect(gapPage).toContain("No test bears on any proposition in this area: either the tests were not inventoried, or none covers these rules.");
  });
});

describe("the concordance", () => {
  it("lists every proposition cited in more than one passage with the sentences that cite it", () => {
    const model = buildWorkingModel(approvalModel());
    const draft = ["Approved orders cannot be edited [[P-IMMUTABLE]]. Release needs approval [[P-RELEASE]].", "", "Later: an approved order may still be edited by the desk [[P-IMMUTABLE]]."].join("\n");
    const check = checked(model, draft, { roots: ["Approved"] });
    expect(check.concordance).toEqual([
      {
        id: "P-IMMUTABLE",
        passages: [
          { line: 1, text: "Approved orders cannot be edited [[P-IMMUTABLE]]." },
          { line: 3, text: "Later: an approved order may still be edited by the desk [[P-IMMUTABLE]]." },
        ],
      },
    ]);
  });

  it("is empty when nothing is cited twice, and ignores identifiers that are not propositions", () => {
    const model = buildWorkingModel(approvalModel());
    expect(checked(model, "Once [[P-IMMUTABLE]]. Twice [[Approved]] and [[Approved]].\n", { roots: ["Approved"] }).concordance).toEqual([]);
  });
});

