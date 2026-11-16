/**
 * The draft check: an authored functional draft against the model it claims
 * to be written from.
 *
 * Each test names the drafting failure it catches, all of which guidance
 * forbade and none of which was detectable before: a citation of a rule that
 * does not exist or of an artefact; a claimed proposition stated as fact; a
 * rule called settled that nobody settled; an open conflict the draft
 * resolves by omission; a settled rule's diverging implementation left out
 * of the differences; a consequence nothing in the model supports. Then what
 * the second real run taught: the unit is the paragraph, not the line; a
 * prefixed heading still counts; a missing section is one finding; a
 * consequence may live in a table; a settled decision is not hedged; and a
 * rule that examined nothing says so.
 */

import { describe, expect, it } from "vitest";

import { buildWorkingModel, checkDraft } from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";
import { AT, approvalModel, contradicts, evidence, supports } from "./helpers.js";

/** The approval model with a settled rule the administration endpoint contradicts, an open conflict, and a stakeholder's claim. */
function draftedModel(): WorkingModelInput {
  const base = approvalModel();
  return {
    ...base,
    propositions: [
      ...base.propositions,
      { id: "P-ADMIN", kind: "STATEMENT", statement: "An administrator may edit an approved order.", about: ["Approved"] },
      { id: "P-CLAIM", kind: "STATEMENT", statement: "Approval emails the customer.", about: ["Approve"] },
    ],
    evidence: [
      ...base.evidence,
      evidence("E-ADMIN", "IMPLEMENTATION", "app/Symbol/AdminOrderController.Update"),
      { id: "E-NOTE", kind: "TESTIMONY", anchor: "stakeholder/Note/approval-emails", provenance: { source: "stakeholder/Person/product-owner", method: "MANUALLY_ENTERED", capturedAt: AT } },
    ],
    bearings: [...base.bearings, supports("E-ADMIN", "P-ADMIN"), contradicts("E-ADMIN", "P-IMMUTABLE"), supports("E-NOTE", "P-CLAIM")],
    conflicts: [{ id: "C-1", between: ["P-IMMUTABLE", "P-ADMIN"], note: "Documentation and tests say immutable; the endpoint edits." }],
    acceptances: [{ proposition: "P-IMMUTABLE", provenance: { source: "stakeholder/Person/product-owner", method: "CONFIRMED", capturedAt: AT }, note: "Approved orders stay immutable." }],
  };
}

const model = buildWorkingModel(draftedModel());
const roots = ["Approved", "Approve"];

/** Every draft here says it is unreviewed, appended so line numbers stay; the review line itself is tested in review.test.ts. */
function checked(over: ReturnType<typeof buildWorkingModel>, draft: string, input: { roots: readonly string[] }) {
  return checkDraft(over, `${draft}\n\nUnreviewed against source.\n`, input);
}

const careful = [
  "# Order approval",
  "",
  "Approved orders cannot be edited [[P-IMMUTABLE]]; the product owner settled this.",
  "Whether approval emails the customer is a stakeholder's claim and not established [[P-CLAIM]].",
  "Whether an administrator may edit an approved order is disputed [[C-1]]; the endpoint appears to allow it [[P-ADMIN]].",
  "Approval requires manager authority [[P-AUTH]] and leads to production release [[P-RELEASE]].",
  "",
  "## Current implementation differences",
  "",
  "- Expected behaviour: approved orders cannot be edited [[P-IMMUTABLE]].",
  "- Observed behaviour: the administration endpoint updates approved orders [[P-ADMIN]].",
  "- Why it matters: not established; nothing in the model says what an edited approved order breaks downstream.",
  "- Likely correction: the administration endpoint refuses an approved order.",
  "- Confidence: the rule is settled and one endpoint contradicts it; the conflict [[C-1]] is recorded.",
  "",
].join("\n");

const tail = "\n\n## Current implementation differences\n\n- [[P-IMMUTABLE]] [[C-1]]\n";

describe("a careful draft passes", () => {
  it("reports no finding, every citation, and what each rule examined", () => {
    const check = checked(model, careful, { roots });
    expect(check.findings).toEqual([]);
    expect(check.citations).toEqual(["P-IMMUTABLE", "P-CLAIM", "C-1", "P-ADMIN", "P-AUTH", "P-RELEASE"]);
    expect(check.examined).toEqual({
      UNKNOWN_CITATION: 9,
      UNQUALIFIED_WEAK_CLAIM: 1,
      FALSE_SETTLEMENT: 1,
      UNRESOLVED_CONFLICT_OMITTED: 1,
      DIFFERENCES_SECTION_MISSING: 1,
      DIFFERENCE_OMITTED: 1,
      CONSEQUENCE_UNSUPPORTED: 1,
      REVIEW_LINE_MISSING: 1,
      REVIEW_LINE_STALE: 0,
      REVIEW_COVERAGE_INCOMPLETE: 0,
    });
    // What the area holds for each rule: one unsettled weak proposition (P-CLAIM; the settled
    // P-IMMUTABLE is exempt), one settled, one open conflict, one diverging rule owed a
    // section, a citation and a consequence.
    expect(check.subjects).toMatchObject({
      UNQUALIFIED_WEAK_CLAIM: 1,
      FALSE_SETTLEMENT: 1,
      UNRESOLVED_CONFLICT_OMITTED: 1,
      DIFFERENCES_SECTION_MISSING: 1,
      DIFFERENCE_OMITTED: 1,
      CONSEQUENCE_UNSUPPORTED: 1,
    });
    expect(check.subjects.UNKNOWN_CITATION).toBeGreaterThan(check.citations.length);
  });

  it("is deterministic", () => {
    expect(checked(model, careful, { roots })).toEqual(checked(model, careful, { roots }));
  });
});

describe("what the check catches", () => {
  it("a citation of a rule that does not exist, and a citation of an artefact", () => {
    const draft = `Orders are approved [[P-NOWHERE]] as the manual says [[E-DOC]].${tail}`;
    const kinds = checked(model, draft, { roots }).findings.filter((finding) => finding.kind === "UNKNOWN_CITATION");
    expect(kinds.map((finding) => finding.message)).toEqual([
      "E-DOC is an evidence id; the draft cites propositions, conflicts and concepts and leaves artefacts to the evidence pages.",
      "P-NOWHERE is not a proposition, conflict or concept in the model.",
    ]);
    expect(kinds.every((finding) => finding.line === 1)).toBe(true);
  });

  it("a claimed proposition stated as fact, and the same unit passing once it is qualified", () => {
    const bare = `Approval emails the customer [[P-CLAIM]].${tail}`;
    expect(checked(model, bare, { roots }).findings.map((finding) => finding.kind)).toEqual(["UNQUALIFIED_WEAK_CLAIM"]);
    const hedged = bare.replace("Approval emails the customer [[P-CLAIM]].", "A stakeholder claimed that approval emails the customer [[P-CLAIM]].");
    expect(checked(model, hedged, { roots }).findings).toEqual([]);
  });

  it("a contradicted, unsettled proposition stated as fact in the story, but not inside the differences", () => {
    const admin = buildWorkingModel({ ...draftedModel(), acceptances: [] });
    const story = `Approved orders cannot be edited [[P-IMMUTABLE]].${tail}`;
    expect(checked(admin, story, { roots }).findings.map((finding) => [finding.kind, finding.line])).toEqual([["UNQUALIFIED_WEAK_CLAIM", 1]]);
    const qualifiedStory = story.replace("cannot be edited [[P-IMMUTABLE]].", "cannot be edited [[P-IMMUTABLE]], though the evidence disagrees.");
    expect(checked(admin, qualifiedStory, { roots }).findings).toEqual([]);
  });

  it("a rule called settled that nobody settled", () => {
    const draft = `The administrator's edit right is settled [[P-ADMIN]].${tail}`;
    expect(checked(model, draft, { roots }).findings.map((finding) => finding.kind)).toEqual(["FALSE_SETTLEMENT"]);
    expect(checked(model, draft.replace("is settled", "is not settled"), { roots }).findings).toEqual([]);
  });

  it("an open conflict the draft never mentions", () => {
    const draft = "Approved orders cannot be edited [[P-IMMUTABLE]].\n\n## Current implementation differences\n\n- Expected: [[P-IMMUTABLE]]. Observed: [[P-ADMIN]].\n";
    const findings = checked(model, draft, { roots }).findings;
    expect(findings.map((finding) => finding.kind)).toEqual(["UNRESOLVED_CONFLICT_OMITTED"]);
    expect(findings[0]?.line).toBe(0);
    expect(findings[0]?.message).toContain("C-1");
  });

  it("a settled rule with diverging evidence left out of the differences", () => {
    const sectionWithout = "[[C-1]]\n\n## Current implementation differences\n\n- nothing here\n";
    expect(checked(model, sectionWithout, { roots }).findings.map((finding) => finding.kind)).toEqual(["DIFFERENCE_OMITTED"]);
  });

  it("a consequence nothing supports, and the same unit passing when it cites or hedges", () => {
    const base = "[[C-1]]\n\n## Current implementation differences\n\n- Expected behaviour: [[P-IMMUTABLE]].\n- Why it matters: operators lose money.\n";
    const findings = checked(model, base, { roots }).findings;
    expect(findings.map((finding) => [finding.kind, finding.line])).toEqual([["CONSEQUENCE_UNSUPPORTED", 6]]);
    expect(checked(model, base.replace("operators lose money.", "an edited approved order is released unchecked [[P-RELEASE]]."), { roots }).findings).toEqual([]);
    expect(checked(model, base.replace("operators lose money.", "not established."), { roots }).findings).toEqual([]);
  });

  it("ignores conflicts and divergences outside the area", () => {
    expect(checked(model, "Warehouses read stock reservations [[P-STOCK]].\n", { roots: ["Warehouse"] }).findings).toEqual([]);
  });

  it("refuses roots that are not concepts, like every perspective", () => {
    expect(() => checked(model, "", { roots: ["Nowhere"] })).toThrow(/is not a concept/);
  });
});

describe("what the second real run taught", () => {
  it("reads a hard-wrapped paragraph as one unit, so a qualifier two lines down still counts", () => {
    const wrapped = ["Whether approval emails the customer is something a stakeholder", "mentioned in passing [[P-CLAIM]]; it is a claim and not", "established by anything read in the repository.", tail].join("\n");
    expect(checked(model, wrapped, { roots }).findings).toEqual([]);
    const separated = ["Approval emails the customer [[P-CLAIM]].", "", "This is not established.", tail].join("\n");
    expect(checked(model, separated, { roots }).findings.map((finding) => finding.kind)).toEqual(["UNQUALIFIED_WEAK_CLAIM"]);
  });

  it("reads a list item with its continuation lines as one unit, and a new item as a new unit", () => {
    const draft = ["- Approval emails the customer [[P-CLAIM]], which", "  a stakeholder claimed and nothing confirms.", "- Approval emails the customer [[P-CLAIM]].", tail].join("\n");
    expect(checked(model, draft, { roots }).findings.map((finding) => [finding.kind, finding.line])).toEqual([["UNQUALIFIED_WEAK_CLAIM", 3]]);
  });

  it("matches qualifiers by stem, so a natural phrasing is not a missing hedge", () => {
    for (const phrasing of ["rests on that person's word", "the evidence contradicts it", "it is unconfirmed", "the two sources disagree", "the implementation diverges from it"]) {
      const draft = `Approval emails the customer [[P-CLAIM]]; ${phrasing}.${tail}`;
      expect(checked(model, draft, { roots }).findings, phrasing).toEqual([]);
    }
  });

  it("accepts a differences heading with a prefix, and reports a missing section once with the near miss named", () => {
    const prefixed = "[[C-1]]\n\n## Part 2. Current implementation differences\n\n- [[P-IMMUTABLE]]\n";
    expect(checked(model, prefixed, { roots }).findings).toEqual([]);
    const near = "[[C-1]]\n\n## Differences\n\n- [[P-IMMUTABLE]]\n";
    const findings = checked(model, near, { roots }).findings;
    expect(findings.map((finding) => finding.kind)).toEqual(["DIFFERENCES_SECTION_MISSING"]);
    expect(findings[0]?.message).toContain('A heading reads "## Differences"');
    expect(findings[0]?.message).toContain("P-IMMUTABLE");
    const none = "Approved orders cannot be edited [[P-IMMUTABLE]]. The conflict [[C-1]] is open.\n";
    expect(checked(model, none, { roots }).findings.map((finding) => finding.kind)).toEqual(["DIFFERENCES_SECTION_MISSING"]);
  });

  it("finds a consequence in a table column, and in a two-column row whose first cell names it", () => {
    const table = [
      "[[C-1]]",
      "",
      "## Current implementation differences",
      "",
      "| Expected | Observed | Why it matters | Correction |",
      "| --- | --- | --- | --- |",
      "| cannot be edited [[P-IMMUTABLE]] | the endpoint edits [[P-ADMIN]] | operators lose money | refuse approved orders |",
      "| cannot be edited [[P-IMMUTABLE]] | the endpoint edits [[P-ADMIN]] | not established | refuse approved orders |",
      "",
      "| Why it matters | finance loses control of released orders |",
      "| Why it matters | released orders escape review [[P-RELEASE]] |",
      "",
    ].join("\n");
    const check = checked(model, table, { roots });
    expect(check.examined.CONSEQUENCE_UNSUPPORTED).toBe(4);
    expect(check.findings.map((finding) => [finding.kind, finding.line])).toEqual([
      ["CONSEQUENCE_UNSUPPORTED", 7],
      ["CONSEQUENCE_UNSUPPORTED", 10],
    ]);
  });

  it("tells a decision as decided: a settled proposition is exempt from the weak-claim rule whatever its standing", () => {
    const decided = buildWorkingModel({
      ...draftedModel(),
      acceptances: [
        ...(draftedModel().acceptances ?? []),
        { proposition: "P-CLAIM", provenance: { source: "stakeholder/Person/product-owner", method: "CONFIRMED", capturedAt: AT }, note: "Decided: approval emails the customer." },
      ],
    });
    const draft = `Approval emails the customer [[P-CLAIM]]; the product owner settled this.${tail}`;
    const check = checked(decided, draft, { roots });
    expect(check.findings).toEqual([]);
    expect(check.examined.UNQUALIFIED_WEAK_CLAIM).toBe(0);
  });

  it("reports what each rule examined, so a rule that never ran is not mistaken for one that passed", () => {
    const noConsequence = "[[C-1]]\n\n## Current implementation differences\n\n- Expected: [[P-IMMUTABLE]]. Observed: [[P-ADMIN]].\n";
    const check = checked(model, noConsequence, { roots });
    expect(check.findings).toEqual([]);
    expect(check.examined.CONSEQUENCE_UNSUPPORTED).toBe(0);
    expect(check.examined.DIFFERENCE_OMITTED).toBe(1);
  });
});

describe("what the third real run taught", () => {
  it("tells zero of zero from zero of many: a draft that cites no weak proposition, over an area that holds one", () => {
    const silent = "Approved orders cannot be edited [[P-IMMUTABLE]]; the product owner settled this. The conflict [[C-1]] is open.\n\n## Current implementation differences\n\n- Expected: [[P-IMMUTABLE]]. Observed: [[P-ADMIN]]. Why it matters: not established.\n";
    const check = checked(model, silent, { roots });
    expect(check.findings).toEqual([]);
    expect(check.examined.UNQUALIFIED_WEAK_CLAIM).toBe(0);
    expect(check.subjects.UNQUALIFIED_WEAK_CLAIM).toBe(1);
  });

  it("counts zero subjects once every weak proposition in the area is settled, so the same silence is healthy", () => {
    const decided = buildWorkingModel({
      ...draftedModel(),
      acceptances: [
        ...(draftedModel().acceptances ?? []),
        { proposition: "P-CLAIM", provenance: { source: "stakeholder/Person/product-owner", method: "CONFIRMED", capturedAt: AT }, note: "Decided." },
      ],
    });
    const check = checked(decided, `Approved orders cannot be edited [[P-IMMUTABLE]].${tail}`, { roots });
    expect(check.examined.UNQUALIFIED_WEAK_CLAIM).toBe(0);
    expect(check.subjects.UNQUALIFIED_WEAK_CLAIM).toBe(0);
    expect(check.subjects.FALSE_SETTLEMENT).toBe(2);
  });

  it("counts no open conflict and no difference as subjects once the model has none, and the consequence rule is owed nothing", () => {
    const quiet = buildWorkingModel({ ...draftedModel(), propositions: draftedModel().propositions.filter((entry) => entry.id !== "P-ADMIN"), evidence: draftedModel().evidence.filter((entry) => entry.id !== "E-ADMIN"), bearings: [], conflicts: [], acceptances: [] });
    const check = checked(quiet, "Approved orders cannot be edited [[P-IMMUTABLE]], the documentation claims.\n", { roots });
    expect(check.subjects.UNRESOLVED_CONFLICT_OMITTED).toBe(0);
    expect(check.subjects.DIFFERENCE_OMITTED).toBe(0);
    expect(check.subjects.CONSEQUENCE_UNSUPPORTED).toBe(0);
    expect(check.subjects.DIFFERENCES_SECTION_MISSING).toBe(0);
  });
});
