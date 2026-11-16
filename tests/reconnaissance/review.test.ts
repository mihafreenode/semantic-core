/**
 * The adversarial pass, as far as it is mechanical: every draft says whether
 * it was read against the source; a review record turns "reviewed" into
 * counts the check compares with the draft's line; and the classes the pass
 * traces in full cannot be left untraced without a finding.
 *
 * What these tests guard: a draft handed over without saying it is
 * unreviewed; a review line that no longer matches its record; a review
 * that sampled a settled rule, an enforcement, a difference or a diverging
 * proposition instead of tracing it; a verdict misread (held, corrected, or
 * a bare mention); the revision lost.
 */

import { describe, expect, it } from "vitest";

import { buildWorkingModel, checkDraft, readReviewStamp, reviewLine } from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";
import { AT, approvalModel, contradicts, evidence, supports } from "./helpers.js";

/** The approval model with a settled, diverging rule and a stakeholder's claim: one must-trace class of each kind. */
function reviewedModel(): WorkingModelInput {
  const base = approvalModel();
  return {
    ...base,
    propositions: [...base.propositions, { id: "P-CLAIM", kind: "STATEMENT", statement: "Approval emails the customer.", about: ["Approve"] }],
    evidence: [
      ...base.evidence,
      { ...evidence("E-ADMIN", "IMPLEMENTATION", "app/Symbol/AdminOrderController.Update"), reached: { callers: ["ui/Route/admin-orders"], enumeration: { set: "references under ui/", by: "REFERENCES" as const } } },
      { id: "E-NOTE", kind: "TESTIMONY", anchor: "stakeholder/Note/approval-emails", provenance: { source: "stakeholder/Person/product-owner", method: "MANUALLY_ENTERED", capturedAt: AT } },
    ],
    bearings: [...base.bearings, contradicts("E-ADMIN", "P-IMMUTABLE"), supports("E-NOTE", "P-CLAIM")],
    acceptances: [{ proposition: "P-IMMUTABLE", provenance: { source: "stakeholder/Person/product-owner", method: "CONFIRMED", capturedAt: AT }, note: "Approved orders stay immutable." }],
  };
}

const model = buildWorkingModel(reviewedModel());
const roots = ["Approved", "Approve"];

const body = [
  "# Order approval",
  "",
  "Approved orders cannot be edited [[P-IMMUTABLE]]; the product owner settled this.",
  "Approval requires manager authority [[P-AUTH]] and leads to production release [[P-RELEASE]].",
  "Whether approval emails the customer is a stakeholder's claim and not established [[P-CLAIM]].",
  "",
  "## Current implementation differences",
  "",
  "- Expected: approved orders cannot be edited [[P-IMMUTABLE]]. Observed: the administration endpoint edits them. Why it matters: not established.",
  "",
].join("\n");

const record = [
  "# Review of the order approval draft",
  "",
  "Target read at revision `a1b2c3d`, read-only, nothing executed.",
  "",
  "## F1. The administration endpoint",
  "",
  "### Draft claim",
  "",
  "Approved orders cannot be edited [[P-IMMUTABLE]].",
  "",
  "### Required correction",
  "",
  "The endpoint does edit them; the difference stands and the story is corrected to say so [[P-IMMUTABLE]].",
  "",
  "## Claims traced and held",
  "",
  "| claim | verdict |",
  "| --- | --- |",
  "| [[P-AUTH]] approval requires manager authority | held |",
  "| [[P-RELEASE]] approval enables release | held |",
  "",
].join("\n");

describe("every draft says whether it was read against the source", () => {
  it("reports a draft with no review line, once, and reads the line back when present", () => {
    const missing = checkDraft(model, body, { roots });
    expect(missing.findings.map((finding) => finding.kind)).toEqual(["REVIEW_LINE_MISSING"]);
    expect(missing.stamp).toBeUndefined();
    expect(missing.examined.REVIEW_LINE_MISSING).toBe(1);
    const unreviewed = checkDraft(model, `${body}\nUnreviewed against source.\n`, { roots });
    expect(unreviewed.findings).toEqual([]);
    expect(unreviewed.stamp).toEqual({ reviewed: false });
    expect(readReviewStamp("Reviewed against source at revision a1b2c3d: 4 claims traced, 2 held, 1 corrected.")).toEqual({ reviewed: true, revision: "a1b2c3d", traced: 4, held: 2, corrected: 1 });
    expect(readReviewStamp("Reviewed against source at revision `v7`: 1 claim traced, 1 held, 0 corrected.")).toMatchObject({ reviewed: true, revision: "v7", traced: 1 });
  });
});

describe("a review record turns reviewed into counts", () => {
  it("reads which propositions the record traced, with the verdict each passage carries, and the revision", () => {
    const check = checkDraft(model, `${body}\nUnreviewed against source.\n`, { roots, review: record });
    expect(check.review).toMatchObject({
      revision: "a1b2c3d",
      traced: [
        { id: "P-IMMUTABLE", verdict: "CORRECTED", line: 9 },
        { id: "P-AUTH", verdict: "HELD", line: 19 },
        { id: "P-RELEASE", verdict: "HELD", line: 20 },
      ],
      untraced: ["P-CLAIM"],
      required: [],
    });
    expect(reviewLine(check.review!)).toBe("Reviewed against source at revision a1b2c3d: 3 claims traced, 2 held, 1 corrected.");
  });

  it("finds the draft's line stale when it says unreviewed or carries other counts, and clean when it is the record's line", () => {
    const stale = checkDraft(model, `${body}\nUnreviewed against source.\n`, { roots, review: record });
    expect(stale.findings.map((finding) => finding.kind)).toEqual(["REVIEW_LINE_STALE"]);
    expect(stale.findings[0]?.message).toContain('the review record says "Reviewed against source at revision a1b2c3d: 3 claims traced, 2 held, 1 corrected."');
    const wrong = checkDraft(model, `${body}\nReviewed against source at revision a1b2c3d: 2 claims traced, 2 held, 0 corrected.\n`, { roots, review: record });
    expect(wrong.findings.map((finding) => finding.kind)).toEqual(["REVIEW_LINE_STALE"]);
    const clean = checkDraft(model, `${body}\nReviewed against source at revision a1b2c3d: 3 claims traced, 2 held, 1 corrected.\n`, { roots, review: record });
    expect(clean.findings).toEqual([]);
    expect(clean.examined.REVIEW_LINE_STALE).toBe(1);
    expect(clean.subjects.REVIEW_LINE_STALE).toBe(1);
  });

  it("does not compare a line when no record is given, and counts no stale subject", () => {
    const check = checkDraft(model, `${body}\nReviewed against source at revision zzz: 99 claims traced, 99 held, 0 corrected.\n`, { roots });
    expect(check.findings).toEqual([]);
    expect(check.subjects.REVIEW_LINE_STALE).toBe(0);
    expect(check.review).toBeUndefined();
  });
});

describe("the must-trace classes cannot be sampled", () => {
  const line = "\nReviewed against source at revision a1b2c3d: 1 claims traced, 1 held, 0 corrected.\n";

  it("reports the untraced settled, enforcement, difference and diverging propositions in one finding", () => {
    const sampled = "Target read at revision a1b2c3d.\n\n| [[P-RELEASE]] | held |\n";
    const check = checkDraft(model, `${body}${line}`, { roots, review: sampled });
    expect(check.review?.untraced).toEqual(["P-IMMUTABLE", "P-AUTH", "P-CLAIM"]);
    // P-IMMUTABLE is settled, diverging and cited under the differences; P-AUTH is an enforcement; P-CLAIM is neither and may be sampled.
    expect(check.review?.required).toEqual(["P-IMMUTABLE", "P-AUTH"]);
    expect(check.findings.map((finding) => finding.kind)).toEqual(["REVIEW_COVERAGE_INCOMPLETE"]);
    expect(check.findings[0]?.message).toBe("2 of 2 must-trace proposition(s) were not traced by the review (P-IMMUTABLE, P-AUTH): a difference, a settled rule, an enforcement or a diverging proposition is traced in full, never sampled.");
    expect(check.subjects.REVIEW_COVERAGE_INCOMPLETE).toBe(2);
  });

  it("takes the strongest verdict when a proposition appears in several passages, and a bare mention counts as traced", () => {
    const mixed = "Target read at revision a1b2c3d.\n\nMentioned [[P-AUTH]] in passing.\n\nTraced and held [[P-AUTH]].\n\nHeld at first [[P-IMMUTABLE]]; later corrected [[P-IMMUTABLE]].\n\nA look at [[P-RELEASE]].\n";
    const check = checkDraft(model, `${body}${line}`, { roots, review: mixed });
    expect(check.review?.traced.map((entry) => [entry.id, entry.verdict])).toEqual([
      ["P-AUTH", "HELD"],
      ["P-IMMUTABLE", "CORRECTED"],
      ["P-RELEASE", "TRACED"],
    ]);
    expect(check.review?.required).toEqual([]);
  });

  it("ignores identifiers in the record that are not propositions, and works without a revision", () => {
    const check = checkDraft(model, `${body}\nUnreviewed against source.\n`, { roots, review: "Held: [[Approved]] [[C-9]] [[P-AUTH]] [[P-IMMUTABLE]].\n" });
    expect(check.review?.traced.map((entry) => entry.id)).toEqual(["P-AUTH", "P-IMMUTABLE"]);
    expect(check.review?.revision).toBeUndefined();
    expect(reviewLine(check.review!)).toBe("Reviewed against source at revision unknown: 2 claims traced, 2 held, 0 corrected.");
  });
});
