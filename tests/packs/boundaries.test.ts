/**
 * Boundary scenarios over the Halden world: heterogeneous simultaneous truths
 * that the frozen machinery keeps apart, and the two places it does not,
 * asserted as limitations so that a later change announces itself here.
 *
 * Each describe carries its scenario card, in this order: the propositions
 * and their referents; the evidence bearing on each and what its kind
 * licenses; the expected independent standings; the relation between the
 * propositions; the inference deliberately not licensed; whether a Conflict
 * should exist; and the wrong modelling move the scenario is written to
 * catch. The discovery source was the accessibility research
 * (docs/accessibility-conformance-effectiveness-2026-09-27.md); every world
 * here is a resilience, contract, audit or register world, on purpose. The
 * record of these scenarios is docs/conformance-effectiveness-propagation-2026-09-27.md.
 *
 * Nothing in src/normative changes; the standings are read with the
 * reconnaissance `standing()` over the composed reading, as the cross-pack
 * tests do.
 */

import { describe, expect, it } from "vitest";

import { bindRequest, casesDir, compose, loadCases, loadPack, loadWorld } from "../../packs/bind.js";
import type { Case, WorldChanges } from "../../packs/bind.js";
import type { EvaluationRequest } from "../../src/normative/index.js";
import { evaluate } from "../../src/normative/index.js";
import { buildWorkingModel, openConflicts, standing } from "../../src/reconnaissance/model.js";
import type { WorkingModelInput } from "../../src/reconnaissance/model.js";

const world = loadWorld();
const dora = loadPack("dora");
const doraCases = loadCases(casesDir("dora", "conformance"));
const byId = (id: string): Case => {
  const found = doraCases.find((c) => c.id === id);
  if (found === undefined) throw new Error(`no case ${id}`);
  return found;
};
const tested = byId("dora-24-6-population-partly-tested");
const audit = byId("dora-30-3-e-i-applies-demonstrated");
const register = byId("dora-28-3-sub2-register-population");

const AT = "2026-09-27T09:00:00Z";
const observed = { source: "reviewer/Person/reviewer", method: "OBSERVED", capturedAt: AT } as const;
const extracted = { source: "reviewer/Person/reviewer", method: "EXTRACTED", capturedAt: AT } as const;

function merge(a: WorldChanges | undefined, b: WorldChanges): WorldChanges {
  return {
    acceptances: [...(a?.acceptances ?? []), ...(b.acceptances ?? [])],
    bearings: [...(a?.bearings ?? []), ...(b.bearings ?? [])],
    evidence: [...(a?.evidence ?? []), ...(b.evidence ?? [])],
    propositions: [...(a?.propositions ?? []), ...(b.propositions ?? [])],
  };
}

/** Compose the world with the case's own changes plus the scenario's, and evaluate the case's first request. */
function run(c: Case, changes: WorldChanges = {}, request?: (r: EvaluationRequest) => EvaluationRequest) {
  const composition = compose(world, [dora], merge(c.world, changes));
  const bound = bindRequest(composition, c.requests[0]!, c.system, c.at);
  const [evaluation] = evaluate(composition.reading, { expectations: composition.expectations, relations: [], requests: [request ? request(bound) : bound] });
  if (evaluation === undefined) throw new Error("no evaluation");
  return { model: composition.reading.model, evaluation };
}

const summary = (model: ReturnType<typeof run>["model"], id: string) => standing(model, id).summary;

describe("requirement demonstrated, outcome contradicted: DORA 24(6) reads a test conducted, and the test's result contradicts the outcome the testing serves", () => {
  // Propositions and referents:
  //   T15                      a test of the customer app's hosting was conducted on 2 October 2025 (an act; the 24(6) leaf)
  //   T-APP-FAILOVER-IN-RTO    on that test the hosting failed over within Halden's recovery time objective (the test's result)
  //   T-APP-PREPARED           Halden is prepared to handle an ICT-related incident affecting the customer app (the outcome
  //                            Article 24(1) states as the purpose of testing: "assessing preparedness for handling ICT-related incidents")
  // Evidence: E-TEST-REPORT, an OBSERVATION of the test report (demonstrates what the report records): supports T15, contradicts
  //   T-APP-FAILOVER-IN-RTO (its two findings). Nothing bears on T-APP-PREPARED.
  // Expected standings: T15 DEMONSTRATED; T-APP-FAILOVER-IN-RTO CONTRADICTED; T-APP-PREPARED UNSUPPORTED; the 24(6) member reading DEMONSTRATED.
  // Relation: none recorded; the purpose is the source's prose. Not licensed: from "tested" to "prepared", in either direction.
  // Conflict: none; a test conducted and a failover that missed its objective both hold.
  // Catches: folding the result or the outcome into the 24(6) leaf, or recording a Conflict between the act and the outcome.
  const changes: WorldChanges = {
    propositions: [
      { id: "T-APP-FAILOVER-IN-RTO", kind: "STATEMENT", statement: "On the test of 2 October 2025 the customer app's hosting failed over within Halden's recovery time objective.", about: ["w.CustomerApp"] },
      { id: "T-APP-PREPARED", kind: "STATEMENT", statement: "Halden is prepared to handle an ICT-related incident affecting the customer app.", about: ["w.Halden", "w.CustomerApp"] },
    ],
    bearings: [{ evidence: "E-TEST-REPORT", proposition: "T-APP-FAILOVER-IN-RTO", stance: "CONTRADICTS", note: "the report's two findings: failover completed in six hours against a two-hour objective" }],
  };

  it("reads the member as demonstrated while the result is contradicted and the outcome unsupported, with no conflict", () => {
    const { model, evaluation } = run(tested, changes);
    expect(evaluation.population?.members.find((m) => m.member === "w.CustomerApp")?.standing).toBe("DEMONSTRATED");
    expect(summary(model, "T15")).toBe("DEMONSTRATED");
    expect(summary(model, "T-APP-FAILOVER-IN-RTO")).toBe("CONTRADICTED");
    expect(summary(model, "T-APP-PREPARED")).toBe("UNSUPPORTED");
    expect(openConflicts(model)).toEqual([]);
  });

  it("rests on neither the result nor the outcome, and reads the same as without them", () => {
    const base = run(tested);
    const { evaluation } = run(tested, changes);
    expect(evaluation.restsOn).not.toContain("T-APP-FAILOVER-IN-RTO");
    expect(evaluation.restsOn).not.toContain("T-APP-PREPARED");
    expect(evaluation.inputsDigest).toBe(base.evaluation.inputsDigest);
  });
});

describe("requirement contradicted, practice observed: the audit-rights clause is amended away while an audit is performed", () => {
  // Propositions and referents:
  //   T04                 G-2031 grants unrestricted rights of access, inspection and audit (the 30(3)(e)(i) leaf: contract content)
  //   T-AUDIT-PERFORMED   Halden's internal audit performed an on-site audit of Meridian IT on 12 May 2026 (a practice)
  // Evidence: E-G2031-CL14-A1, an OBSERVATION of the amended clause (demonstrates what the amendment says): contradicts T04.
  //   E-AUDIT-2026, an OBSERVATION of the audit report (demonstrates that the audit was performed): supports T-AUDIT-PERFORMED.
  // Expected standings: T04 CONTRADICTED and the requirement CONTRADICTED; T-AUDIT-PERFORMED DEMONSTRATED.
  // Relation: none. Not licensed: from the audit performed to the right existing, or from the right removed to no audit.
  // Conflict: none; a contract without the right and an audit that happened both hold.
  // Catches: bearing the audit report on the clause proposition to rescue it (the wrong move is shown not to work), or a Conflict.
  const changes: WorldChanges = {
    propositions: [{ id: "T-AUDIT-PERFORMED", kind: "STATEMENT", statement: "Halden's internal audit performed an on-site audit of Meridian IT on 12 May 2026.", about: ["w.Halden", "w.MeridianIT"] }],
    evidence: [
      { id: "E-G2031-CL14-A1", kind: "OBSERVATION", anchor: "halden/Contract/G-2031.cl14", revision: "amendment 1 of 2026-06-01", provenance: extracted, excerpt: "Amendment 1: clause 14 is replaced; access and audit rights are limited to Halden's appointed auditors, on thirty days' notice." },
      { id: "E-AUDIT-2026", kind: "OBSERVATION", anchor: "halden/AuditReport/meridian-2026-05-12", revision: "2026-05-12", provenance: observed, excerpt: "Internal audit's on-site audit of Meridian IT, 12 May 2026: scope, findings, management responses." },
    ],
    bearings: [
      { evidence: "E-G2031-CL14-A1", proposition: "T04", stance: "CONTRADICTS" },
      { evidence: "E-AUDIT-2026", proposition: "T-AUDIT-PERFORMED", stance: "SUPPORTS" },
    ],
  };

  it("reads the requirement contradicted and the practice demonstrated, with no conflict and no shared footing", () => {
    const { model, evaluation } = run(audit, changes);
    expect(evaluation.requirement?.standing).toBe("CONTRADICTED");
    expect(evaluation.requirement?.leaves.find((l) => l.proposition === "T04")?.standing).toBe("CONTRADICTED");
    expect(summary(model, "T-AUDIT-PERFORMED")).toBe("DEMONSTRATED");
    expect(openConflicts(model)).toEqual([]);
    expect(evaluation.restsOn).not.toContain("T-AUDIT-PERFORMED");
  });

  it("does not let the audit report rescue the clause: a contradiction is never weighed away", () => {
    const rescued = merge(changes, { bearings: [{ evidence: "E-AUDIT-2026", proposition: "T04", stance: "SUPPORTS", note: "the wrong move: an audit happened, so the right must exist" }] });
    const { model, evaluation } = run(audit, rescued);
    expect(summary(model, "T04")).toBe("CONTRADICTED");
    expect(evaluation.requirement?.standing).toBe("CONTRADICTED");
  });
});

describe("a check whose pass is weaker than its fail: a clean vulnerability scan demonstrates a clean scan", () => {
  // Propositions and referents:
  //   T-SCAN-CLEAN   the scan of 2 April 2026 reported no findings on the customer app (what the scanner reported)
  //   T-NO-VULN      the customer app has no exploitable vulnerability (the property the scan is run for)
  // Evidence: E-SCAN, an OBSERVATION of the scan report (demonstrates what the report records; DORA Article 25(1) lists
  //   vulnerability assessments and scans among the tests of a resilience testing programme, a paraphrase from the reading of
  //   2026-09-27 recorded in the research note's section 14, not from the catalog entry). A scan finds what its signatures
  //   know; a clean run refutes nothing about the rest.
  // Expected standings: T-SCAN-CLEAN DEMONSTRATED; T-NO-VULN UNSUPPORTED. With a later scan that found something,
  //   T-NO-VULN CONTRADICTED: the fail direction bears, the pass direction does not.
  // Relation: none. Not licensed: from a clean scan to no vulnerability. Conflict: none.
  // Catches: drawing the clean scan as support on T-NO-VULN. The machinery does not refuse it (the licence is the
  //   artefact's kind, G1); the second `it` asserts the current reading and says so. An optional bearing-level licence
  //   ceiling, as the research note designs it, would leave this bearing at DEMONSTRATED; only a mandatory or inferred
  //   ceiling would change it, and this assertion is where that change would show.
  const scan = { id: "E-SCAN", kind: "OBSERVATION", anchor: "halden/ScanReport/customer-app-2026-04-02", revision: "2026-04-02", provenance: observed, excerpt: "Authenticated vulnerability scan of the customer app, 2 April 2026: 0 findings at any severity over 412 checks; coverage: the scanner's signature set of that date." } as const;
  const propositions: NonNullable<WorldChanges["propositions"]> = [
    { id: "T-SCAN-CLEAN", kind: "STATEMENT", statement: "The vulnerability scan of 2 April 2026 reported no findings on the customer app.", about: ["w.CustomerApp"] },
    { id: "T-NO-VULN", kind: "STATEMENT", statement: "The customer app has no exploitable vulnerability.", about: ["w.CustomerApp"] },
  ];

  it("reads the scan's report as demonstrated and the property it was run for as unsupported", () => {
    const { model } = run(tested, { propositions, evidence: [scan], bearings: [{ evidence: "E-SCAN", proposition: "T-SCAN-CLEAN", stance: "SUPPORTS" }] });
    expect(summary(model, "T-SCAN-CLEAN")).toBe("DEMONSTRATED");
    expect(summary(model, "T-NO-VULN")).toBe("UNSUPPORTED");
  });

  it("LIMITATION (G1): drawn on the property instead, the same clean scan lifts it to DEMONSTRATED; only the author keeps it off", () => {
    const { model } = run(tested, { propositions, evidence: [scan], bearings: [{ evidence: "E-SCAN", proposition: "T-NO-VULN", stance: "SUPPORTS", note: "the wrong move: a clean scan read as absence of vulnerability" }] });
    expect(summary(model, "T-NO-VULN")).toBe("DEMONSTRATED");
  });

  it("bears in the fail direction: a later scan with a finding contradicts the property, whatever the clean scan supported", () => {
    const found = { id: "E-SCAN-2", kind: "OBSERVATION", anchor: "halden/ScanReport/customer-app-2026-07-02", revision: "2026-07-02", provenance: observed, excerpt: "Scan of 2 July 2026: one finding, high severity, in the session component." } as const;
    const { model } = run(tested, {
      propositions,
      evidence: [scan, found],
      bearings: [
        { evidence: "E-SCAN", proposition: "T-NO-VULN", stance: "SUPPORTS" },
        { evidence: "E-SCAN-2", proposition: "T-NO-VULN", stance: "CONTRADICTS" },
      ],
    });
    expect(summary(model, "T-NO-VULN")).toBe("CONTRADICTED");
  });
});

describe("sample observed, population unknown: three register rows examined say nothing about the twelve", () => {
  // Propositions and referents:
  //   T-SAMPLE-DOC   arrangements 03, 04 and 05 are each documented in the register as supporting a critical or important function, or as not
  //   T-ALL-DOC      every arrangement in the register is so documented (the 28(3) second-subparagraph property over the whole register)
  //   T-REG-ARR03-CIF, T-REG-ARR04-CIF, T-REG-ARR05-CIF: the same fact per member, for the population construction
  // Evidence: E-RI-SAMPLE, an OBSERVATION of three register rows (demonstrates those three rows).
  // Expected standings: T-SAMPLE-DOC DEMONSTRATED; T-ALL-DOC UNSUPPORTED; through the population, five members DEMONSTRATED,
  //   seven UNSUPPORTED, the population UNSUPPORTED and capped by the register's own completeness claim.
  // Relation: membership, held by the population's enumeration. Not licensed: from the rows examined to the rows not examined.
  // Conflict: none.
  // Catches: writing the sample's evidence onto the quantified proposition. The machinery does not refuse it (G3: a quantified
  //   statement outside a population passes under its own id; the refusal the blind repeat's N3 names applies only to one leaf
  //   bound to several members inside a population, and reaches no free-standing statement); the second `it` asserts the
  //   current reading and says so. The fourth `it` binds every member so that the completeness cap is the deciding term.
  const sample = { id: "E-RI-SAMPLE", kind: "OBSERVATION", anchor: "halden/Register/information.sample-2026-09", revision: "2026-09-10", provenance: observed, excerpt: "Three of the register's twelve rows examined (arrangements 03, 04, 05): each carries the classification field, filled." } as const;
  const propositions: NonNullable<WorldChanges["propositions"]> = [
    { id: "T-SAMPLE-DOC", kind: "STATEMENT", statement: "Arrangements 03, 04 and 05 are each documented in the register as supporting a critical or important function, or as not.", about: ["w.Arr03", "w.Arr04", "w.Arr05"] },
    { id: "T-ALL-DOC", kind: "STATEMENT", statement: "Every arrangement in the register of information is documented as supporting a critical or important function, or as not.", about: ["w.RegisterOfInformation"] },
    { id: "T-REG-ARR03-CIF", kind: "STATEMENT", statement: "The register documents arrangement 03 as supporting a critical or important function, or as not.", about: ["w.Arr03"] },
    { id: "T-REG-ARR04-CIF", kind: "STATEMENT", statement: "The register documents arrangement 04 as supporting a critical or important function, or as not.", about: ["w.Arr04"] },
    { id: "T-REG-ARR05-CIF", kind: "STATEMENT", statement: "The register documents arrangement 05 as supporting a critical or important function, or as not.", about: ["w.Arr05"] },
  ];
  const perMember: NonNullable<WorldChanges["bearings"]> = ["T-REG-ARR03-CIF", "T-REG-ARR04-CIF", "T-REG-ARR05-CIF"].map((proposition) => ({ evidence: "E-RI-SAMPLE", proposition, stance: "SUPPORTS" as const }));

  it("reads the sampled rows as demonstrated and the quantified statement as unsupported", () => {
    const { model } = run(register, { propositions, evidence: [sample], bearings: [{ evidence: "E-RI-SAMPLE", proposition: "T-SAMPLE-DOC", stance: "SUPPORTS" }, ...perMember] });
    expect(summary(model, "T-SAMPLE-DOC")).toBe("DEMONSTRATED");
    expect(summary(model, "T-ALL-DOC")).toBe("UNSUPPORTED");
  });

  it("LIMITATION (G3): drawn on the quantified statement, the sample lifts it to DEMONSTRATED; the population is the construction that does not", () => {
    const { model } = run(register, { propositions, evidence: [sample], bearings: [{ evidence: "E-RI-SAMPLE", proposition: "T-ALL-DOC", stance: "SUPPORTS", note: "the wrong move: three rows read as every row" }] });
    expect(summary(model, "T-ALL-DOC")).toBe("DEMONSTRATED");
  });

  it("through the population, counts the examined members and reads the rest as not examined, capped by the register's own completeness claim", () => {
    const bound = (member: string, requirement: string) => ({ member, requirement });
    const { evaluation } = run(register, { propositions, evidence: [sample], bearings: perMember }, (r) => {
      if (r.population === undefined) throw new Error("population expected");
      const members = r.population.members.map((m) => {
        const id = m.member.replace("w.Arr0", "T-REG-ARR0") + "-CIF";
        return ["w.Arr03", "w.Arr04", "w.Arr05"].includes(m.member) ? bound(m.member, id) : m;
      });
      return { ...r, population: { ...r.population, members } };
    });
    expect(evaluation.population?.counts.DEMONSTRATED).toBe(5);
    expect(evaluation.population?.counts.UNSUPPORTED).toBe(7);
    expect(evaluation.population?.standing).toBe("UNSUPPORTED");
    expect(evaluation.population?.completeness).toMatchObject({ proposition: "T-REGISTER-COMPLETE", standing: "ASSERTED" });
    expect(evaluation.qualifications.some((q) => q.includes("7 not examined"))).toBe(true);
  });

  it("with every member examined and demonstrated, reads the population at ASSERTED: the register's own completeness claim is the cap", () => {
    const rest = ["w.Arr06", "w.Arr07", "w.Arr08", "w.Arr09", "w.Arr10", "w.Arr11", "w.Arr12"];
    const leaf = (member: string) => member.replace("w.Arr", "T-REG-ARR") + "-CIF";
    const full = { id: "E-RI-FULL", kind: "OBSERVATION", anchor: "halden/Register/information.full-2026-09", revision: "2026-09-12", provenance: observed, excerpt: "Every row of the register examined: each carries the classification field, filled." } as const;
    const { evaluation } = run(
      register,
      {
        propositions: [...propositions, ...rest.map((member) => ({ id: leaf(member), kind: "STATEMENT" as const, statement: `The register documents ${member.replace("w.Arr", "arrangement ")} as supporting a critical or important function, or as not.`, about: [member] }))],
        evidence: [sample, full],
        bearings: [...perMember, ...rest.map((member) => ({ evidence: "E-RI-FULL", proposition: leaf(member), stance: "SUPPORTS" as const }))],
      },
      (r) => {
        if (r.population === undefined) throw new Error("population expected");
        const members = r.population.members.map((m) => (m.member.startsWith("w.Arr") && m.requirement === undefined ? { member: m.member, requirement: leaf(m.member) } : m));
        return { ...r, population: { ...r.population, members } };
      },
    );
    expect(evaluation.population?.counts.DEMONSTRATED).toBe(12);
    expect(evaluation.population?.standing).toBe("ASSERTED");
    expect(evaluation.population?.completeness.standing).toBe("ASSERTED");
  });
});

describe("the same fact under a binding requirement and an informative outcome: the role is in the reading, not in the proposition", () => {
  // Propositions and referents:
  //   T15           the test conducted (TARGET; a leaf of DORA 24(6), a binding requirement)
  //   D-CSF-IM-02   NIST CSF 2.0 ID.IM-02 states, as an outcome an organisation may aspire to, that improvements are identified
  //                 from security tests and exercises (DOMAIN; an informative framework's reading, with no expectation payload)
  // Evidence: E-CSF, DOCUMENTATION of the framework (asserts what it says), on D-CSF-IM-02 only.
  // Expected: T15 DEMONSTRATED under both readings and the same proposition; D-CSF-IM-02 ASSERTED; the 24(6) evaluation identical.
  // Relation: none. Not licensed: that a test conducted makes the framework's outcome achieved; that the outcome's presence
  //   changes what the requirement reads. Conflict: none.
  // Catches: giving T15 a kind, a modality or a second copy because a second source reads it as a purpose rather than a duty.
  it("evaluates 24(6) identically with and without the informative reading beside it, and never gives the fact a second shape", () => {
    const base = run(tested);
    const input: WorkingModelInput = {
      concepts: [...world.concepts, ...dora.concepts, { id: "csf", name: "NIST Cybersecurity Framework 2.0", kind: "RULE", description: "an informative framework: a taxonomy of outcomes, prescribing nothing" }],
      propositions: [
        ...world.propositions,
        ...dora.propositions,
        { id: "D-CSF-IM-02", kind: "STATEMENT", statement: "NIST CSF 2.0 ID.IM-02 states, as an outcome an organisation may aspire to, that improvements are identified from security tests and exercises.", about: ["csf"] },
      ],
      evidence: [...world.evidence, ...dora.evidence, { id: "E-CSF", kind: "DOCUMENTATION", anchor: "knowledge/Section/nist-csf-2-0.ID.IM-02", revision: "2024-02-26", provenance: { source: "catalog/Entry/nist-csf-2-0", method: "EXTRACTED", capturedAt: AT }, excerpt: "ID.IM-02: Improvements are identified from security tests and exercises, including those done in coordination with suppliers and relevant third parties. (Subcategory text as read from the CPRT export for docs/normative-sources-as-semantic-models-2026-09-24.md; the catalog entry holds the framework's structure, not this line.)" }],
      bearings: [...world.bearings, ...dora.bearings, { evidence: "E-CSF", proposition: "D-CSF-IM-02", stance: "SUPPORTS" }],
      acceptances: [...(world.acceptances ?? []), ...(tested.world?.acceptances ?? [])],
    };
    const model = buildWorkingModel(input);
    const scopes = new Map<string, "DOMAIN" | "TARGET">([...world.propositions.map((p) => [p.id, "TARGET"] as const), ...dora.propositions.map((p) => [p.id, "DOMAIN"] as const), ["D-CSF-IM-02", "DOMAIN"]]);
    const composition = compose(world, [dora], tested.world ?? {});
    const request = bindRequest(composition, tested.requests[0]!, tested.system, tested.at);
    const [beside] = evaluate({ model, scopes }, { expectations: composition.expectations, relations: [], requests: [request] });
    expect(beside?.inputsDigest).toBe(base.evaluation.inputsDigest);
    expect(beside?.population?.members.find((m) => m.member === "w.CustomerApp")?.standing).toBe("DEMONSTRATED");
    expect(summary(model, "T15")).toBe("DEMONSTRATED");
    expect(summary(model, "D-CSF-IM-02")).toBe("ASSERTED");
    const fact = model.propositions.get("T15");
    expect(fact?.kind).toBe("STATEMENT");
    expect(fact).toEqual(base.model.propositions.get("T15"));
  });
});
