/**
 * Boundary scenarios over a pure reconnaissance model: a requirement that
 * supports an outcome without lending it standing; the one asymmetric
 * evidence kind the model already holds mechanically, beside the test kind
 * that holds none; and an observation stated at the scope observed. The
 * worlds are a continuity plan, a code search and a privacy-notice panel;
 * none is an accessibility world, by design. Scenario cards are in each
 * describe; the record is docs/conformance-effectiveness-propagation-2026-09-27.md.
 */

import { describe, expect, it } from "vitest";

import { budget, buildWorkingModel, propagate, standing } from "../../src/reconnaissance/index.js";
import type { WorkingModelInput } from "../../src/reconnaissance/index.js";

const AT = "2026-09-27T09:00:00Z";
const read = (source: string) => ({ source, method: "EXTRACTED" as const, capturedAt: AT });

describe("a requirement supports an outcome: both ends and the relation stand, and no standing crosses", () => {
  // Propositions and referents:
  //   P-REQ       the continuity plan is to be tested at least yearly (what the article requires; about the requirement and the plan)
  //   P-TESTED    the plan was tested on 11 March 2026 (an act)
  //   P-OUTCOME   the organisation can recover its payment service within its recovery time objective (an outcome of the plan in use)
  //   P-SUPPORTS  the requirement enables the outcome: the source states the purpose of the testing in its own words
  //               ("assessing preparedness"); ENABLES is the nearest relation in the vocabulary and the note says so
  // Evidence: E-ARTICLE, DOCUMENTATION of the article (asserts): supports P-REQ and P-SUPPORTS. E-TEST, the test report as
  //   TEST (demonstrates): supports P-TESTED. E-COMPARISON, an OBSERVATION of a sector exercise comparison report (demonstrates
  //   what the comparison found: that yearly-tested plans recovered within objective far more often than untested ones): supports
  //   P-SUPPORTS, because the comparison is evidence about the relation and about no one organisation's outcome.
  // Expected standings: P-TESTED DEMONSTRATED; P-SUPPORTS DEMONSTRATED at high confidence (two licences); P-OUTCOME UNSUPPORTED.
  // Relation: P-SUPPORTS, itself a proposition with its own standing. Not licensed: standing(P-REQ) or standing(P-SUPPORTS)
  //   reaching P-OUTCOME; a change to the requirement *reaches* the outcome concept, which is a different thing.
  // Conflict: none.
  // Catches: reading a demonstrated relation as a demonstrated outcome; or propagating standing along it.
  const input: WorkingModelInput = {
    concepts: [
      { id: "PlanTestRequirement", name: "Yearly plan-test requirement", kind: "RULE", description: "a regulation's requirement that continuity plans be tested at least yearly" },
      { id: "PlanTestRun", name: "Plan test run", kind: "ACTION" },
      { id: "RecoveryWithinObjective", name: "Recovery within objective", kind: "STATE", description: "the payment service recovered within its recovery time objective" },
      { id: "ContinuityPlan", name: "Continuity plan", kind: "ENTITY" },
    ],
    propositions: [
      { id: "P-REQ", kind: "STATEMENT", statement: "The continuity plan is to be tested at least yearly.", about: ["PlanTestRequirement", "ContinuityPlan"] },
      { id: "P-TESTED", kind: "STATEMENT", statement: "The continuity plan was tested on 11 March 2026.", about: ["PlanTestRun", "ContinuityPlan"] },
      { id: "P-OUTCOME", kind: "STATEMENT", statement: "The organisation can recover its payment service within its recovery time objective.", about: ["RecoveryWithinObjective"] },
      { id: "P-SUPPORTS", kind: "RELATIONSHIP", from: "PlanTestRequirement", relation: "ENABLES", to: "RecoveryWithinObjective", note: "the article states the purpose of testing as assessing preparedness; ENABLES is the nearest relation in the vocabulary, and no standing crosses it" },
    ],
    evidence: [
      { id: "E-ARTICLE", kind: "DOCUMENTATION", anchor: "regulation/Section/article-11", revision: "OJ text", provenance: read("catalog/Entry/regulation") },
      { id: "E-TEST", kind: "TEST", anchor: "org/Test/plan-test-2026-03-11", revision: "2026-03-11", provenance: read("org/Repository/continuity") },
      { id: "E-COMPARISON", kind: "OBSERVATION", anchor: "sector/Report/exercise-comparison-2025", revision: "2025", provenance: { source: "org/Person/reviewer", method: "OBSERVED", capturedAt: AT }, excerpt: "Across forty exercises, plans tested within the year recovered within objective in 31 of 34; untested plans in 1 of 6." },
    ],
    bearings: [
      { evidence: "E-ARTICLE", proposition: "P-REQ", stance: "SUPPORTS" },
      { evidence: "E-ARTICLE", proposition: "P-SUPPORTS", stance: "SUPPORTS" },
      { evidence: "E-TEST", proposition: "P-TESTED", stance: "SUPPORTS" },
      { evidence: "E-COMPARISON", proposition: "P-SUPPORTS", stance: "SUPPORTS", note: "evidence about the relation: what the comparison found across organisations, not this organisation's recovery" },
    ],
  };
  const model = buildWorkingModel(input);

  it("stands each end and the relation on its own evidence", () => {
    expect(standing(model, "P-TESTED").summary).toBe("DEMONSTRATED");
    expect(standing(model, "P-SUPPORTS")).toMatchObject({ summary: "DEMONSTRATED", confidence: "high" });
    expect(standing(model, "P-OUTCOME").summary).toBe("UNSUPPORTED");
  });

  it("reaches the outcome from a change to the requirement without lifting it: reach is impact, not standing", () => {
    const result = propagate(model, ["PlanTestRequirement"], budget("standard"));
    const outcome = result.reach.find((entry) => entry.concept === "RecoveryWithinObjective");
    expect(outcome?.path.map((hop) => hop.proposition)).toEqual(["P-SUPPORTS"]);
    expect(outcome?.weakest).toBe("DEMONSTRATED");
    expect(standing(model, "P-OUTCOME").summary).toBe("UNSUPPORTED");
  });
});

describe("no evidence kind is graded by pass against fail: a search is graded by how it enumerated, a test by what it is", () => {
  // Propositions and referents:
  //   P-NO-WRITER    nothing outside the continuity service writes the plan's status (an absence claim about the code base)
  //   P-CRITERION    the plan's status is written only through the service's audited path (the property a one-sided check is run for)
  // Evidence: E-SEARCH-NAME, a SEARCH by name (suggests: an absence is as strong as its enumeration); E-SEARCH-REFS, a SEARCH by
  //   references over a delimited set (searched: a reading of what is built); E-CHECK, a TEST that reports only failures and ran
  //   clean (demonstrates, by kind, whatever it is drawn on).
  // Expected standings: P-NO-WRITER SUSPECTED under the name search, INFERRED under the reference search (the grading is by
  //   enumeration method, not by what the search found; `reachability.test.ts` states the same rule and it is restated here
  //   for the contrast); P-CRITERION DEMONSTRATED under the clean check, which is the limitation.
  // Not licensed: from a clean one-sided check to the property. Conflict: none.
  // Catches: nothing mechanically for the TEST kind; the third `it` asserts the current reading and says so. A bearing-level
  //   licence ceiling as the research note designs it (optional, defaulting to the kind's licence) would leave this bearing
  //   at DEMONSTRATED; only a ceiling that is mandatory or inferred from the record would change it.
  const base = (evidence: WorkingModelInput["evidence"], bearings: WorkingModelInput["bearings"]): WorkingModelInput => ({
    concepts: [{ id: "ContinuityPlan", name: "Continuity plan", kind: "ENTITY" }, { id: "StatusWrite", name: "Status write", kind: "ACTION" }],
    propositions: [
      { id: "P-NO-WRITER", kind: "STATEMENT", statement: "Nothing outside the continuity service writes the plan's status.", about: ["ContinuityPlan", "StatusWrite"] },
      { id: "P-CRITERION", kind: "STATEMENT", statement: "The plan's status is written only through the service's audited path.", about: ["ContinuityPlan", "StatusWrite"] },
    ],
    evidence,
    bearings,
  });

  it("a search by name only suggests, and a search by references over a delimited set is a reading of what is built", () => {
    const byName = buildWorkingModel(base(
      [{ id: "E-SEARCH-NAME", kind: "SEARCH", anchor: "org/File/status-writers", revision: "r1", provenance: read("org/Repository/continuity"), enumeration: { set: "symbols named *Status* under org/", by: "NAME" } }],
      [{ evidence: "E-SEARCH-NAME", proposition: "P-NO-WRITER", stance: "SUPPORTS" }],
    ));
    expect(standing(byName, "P-NO-WRITER").summary).toBe("SUSPECTED");
    const byRefs = buildWorkingModel(base(
      [{ id: "E-SEARCH-REFS", kind: "SEARCH", anchor: "org/File/status-writers", revision: "r1", provenance: read("org/Repository/continuity"), enumeration: { set: "references to PlanStatus.set under org/", by: "REFERENCES" } }],
      [{ evidence: "E-SEARCH-REFS", proposition: "P-NO-WRITER", stance: "SUPPORTS" }],
    ));
    expect(standing(byRefs, "P-NO-WRITER").summary).toBe("INFERRED");
  });

  it("LIMITATION (G1): a test that reports only failures, run clean, demonstrates whatever it is drawn on", () => {
    const clean = buildWorkingModel(base(
      [{ id: "E-CHECK", kind: "TEST", anchor: "org/Test/status-write-path-check", revision: "2026-03-11", provenance: read("org/Repository/continuity") }],
      [{ evidence: "E-CHECK", proposition: "P-CRITERION", stance: "SUPPORTS", note: "the check's own documentation says a clean run means no violation was detected, not that none exists" }],
    ));
    expect(standing(clean, "P-CRITERION").summary).toBe("DEMONSTRATED");
  });
});

describe("an observation of a panel is stated at the scope observed; the audience claim is a separate proposition", () => {
  // Propositions and referents:
  //   P-PANEL      panel members m1 to m12 answered the comprehension questions about the notice correctly (those twelve people)
  //   P-AUDIENCE   the notice is understood by an average member of the intended audience (the property the transparency
  //                guidance names, in its words; the panel is one way the guidance says a controller may test it)
  // Evidence: E-PANEL, an OBSERVATION of the panel session (demonstrates what the twelve did). E-RESEARCHER, the researcher's
  //   TESTIMONY that the notice is understood by the audience (claims).
  // Expected standings: P-PANEL DEMONSTRATED; P-AUDIENCE CLAIMED on the researcher's word, UNSUPPORTED without it.
  // Relation: none recorded; the step from twelve to the audience is an inference nobody's evidence licenses.
  // Conflict: none.
  // Catches: writing P-AUDIENCE and bearing the panel on it. The machinery does not refuse that (G3); the third `it` asserts the
  //   current reading and says so; an optional licence ceiling would not change it, and no refusal of a quantified statement
  //   outside a population exists.
  const input = (bearings: WorkingModelInput["bearings"]): WorkingModelInput => ({
    concepts: [
      { id: "PrivacyNotice", name: "Privacy notice", kind: "ENTITY" },
      { id: "IntendedAudience", name: "Intended audience", kind: "ENTITY", description: "the data subjects the notice is written for" },
      { id: "ComprehensionPanel", name: "Comprehension panel", kind: "ACTION" },
    ],
    propositions: [
      { id: "P-PANEL", kind: "STATEMENT", statement: "Panel members m1 to m12 answered the comprehension questions about the notice correctly on 3 June 2026.", about: ["PrivacyNotice", "ComprehensionPanel"] },
      { id: "P-AUDIENCE", kind: "STATEMENT", statement: "The notice is understood by an average member of the intended audience.", about: ["PrivacyNotice", "IntendedAudience"] },
    ],
    evidence: [
      { id: "E-PANEL", kind: "OBSERVATION", anchor: "org/Session/notice-panel-2026-06-03", revision: "2026-06-03", provenance: { source: "org/Person/researcher", method: "OBSERVED", capturedAt: AT } },
      { id: "E-RESEARCHER", kind: "TESTIMONY", anchor: "org/Note/researcher-conclusion", revision: "2026-06-04", provenance: { source: "org/Person/researcher", method: "SUPPLIED", capturedAt: AT } },
    ],
    bearings,
  });

  it("demonstrates what the twelve did and leaves the audience claim unsupported", () => {
    const model = buildWorkingModel(input([{ evidence: "E-PANEL", proposition: "P-PANEL", stance: "SUPPORTS" }]));
    expect(standing(model, "P-PANEL").summary).toBe("DEMONSTRATED");
    expect(standing(model, "P-AUDIENCE").summary).toBe("UNSUPPORTED");
  });

  it("carries the researcher's generalisation as a claim, which is what it is", () => {
    const model = buildWorkingModel(input([
      { evidence: "E-PANEL", proposition: "P-PANEL", stance: "SUPPORTS" },
      { evidence: "E-RESEARCHER", proposition: "P-AUDIENCE", stance: "SUPPORTS" },
    ]));
    expect(standing(model, "P-AUDIENCE").summary).toBe("CLAIMED");
  });

  it("LIMITATION (G3): the panel drawn on the audience claim lifts it to DEMONSTRATED; only the author keeps it at the scope observed", () => {
    const model = buildWorkingModel(input([{ evidence: "E-PANEL", proposition: "P-AUDIENCE", stance: "SUPPORTS", note: "the wrong move: twelve people read as the audience" }]));
    expect(standing(model, "P-AUDIENCE").summary).toBe("DEMONSTRATED");
  });
});
