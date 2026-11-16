/**
 * The repairs of docs/normative-sources-stage-2-review-2026-09-24.md, 2.1 to
 * 2.8, with the review's counterexamples as acceptance tests, and the
 * invariants its section 7 found stated and unobserved. Each describe names
 * the finding it closes; the mutations are in mutations/normative.json.
 */

import { describe, expect, it } from "vitest";

import type { EvaluationRequest, NormativeInput, RelationInput } from "../../src/normative/index.js";
import { buildNormative, evaluate } from "../../src/normative/index.js";
import { ARRANGEMENTS, DORA_CONDITIONS, EXPECTATIONS, MOMENT, accept, key, reading } from "./world.js";

const E = EXPECTATIONS;
const ALL: NormativeInput["expectations"] = Object.values(E);

function run(requests: readonly EvaluationRequest[], relations: readonly RelationInput[] = [], world = reading(), expectations = ALL) {
  return evaluate(world, { expectations, relations, requests });
}

function one(request: EvaluationRequest, relations: readonly RelationInput[] = [], world = reading(), expectations = ALL) {
  const [evaluation] = run([request], relations, world, expectations);
  if (evaluation === undefined) throw new Error("no evaluation");
  return evaluation;
}

const HALF_YEAR = { period: { start: "2026-01-01T00:00:00Z", end: "2026-07-01T00:00:00Z" }, rule: "stated-by-source", computedBy: "reviewer/Person/reviewer" };
const YEAR = { period: { start: "2025-09-24T12:00:00Z", end: MOMENT }, rule: "rolling-twelve-months", computedBy: "reviewer/Person/reviewer" };
const firstHalf = { start: "2026-01-01T00:00:00Z", end: "2026-04-01T00:00:00Z" };
const secondHalf = { start: "2026-04-01T00:00:00Z", end: "2026-07-01T00:00:00Z" };

const register = (requirement: EvaluationRequest["requirement"], mode: "WITHIN" | "THROUGHOUT", observations: NonNullable<EvaluationRequest["time"]>["observations"]): EvaluationRequest => ({
  id: "EV-REGISTER",
  expectation: key(E.dora283),
  subject: "w.Register",
  at: MOMENT,
  conditions: DORA_CONDITIONS,
  requirement,
  time: { mode, window: HALF_YEAR, observations },
});

const testing = (covers: { start: string; end: string }, mode: "WITHIN" | "THROUGHOUT" = "WITHIN", window = YEAR): EvaluationRequest => ({
  id: "EV-TEST-APP",
  expectation: key(E.dora246),
  subject: "w.CustomerApp",
  at: MOMENT,
  conditions: DORA_CONDITIONS,
  requirement: "T15",
  time: { mode, window, observations: [{ proposition: "T15", evidence: "E-TEST-REPORT", covers }] },
});

const reporting = (id: string, expectation: string, conditions: EvaluationRequest["conditions"] = [{ proposition: "T01" }]): EvaluationRequest => ({
  id,
  expectation,
  subject: "w.Halden",
  at: MOMENT,
  conditions,
  requirement: "T01",
});
const dora = reporting("EV-DORA-19", key(E.dora19));
const nis = reporting("EV-NIS-23", key(E.nis23));
const prevails = (proposition: string, id = "PREV", extra: Partial<Extract<RelationInput, { kind: "PREVAILS" }>> = {}): RelationInput => ({
  id,
  kind: "PREVAILS",
  prevails: key(E.dora19),
  over: key(E.nis23),
  proposition,
  source: { ref: "dora-2022-2554", edition: "OJ L 333 2022-12-27" },
  ...extra,
});

const retention: EvaluationRequest = { id: "EV-AU11", expectation: key(E.au11), subject: "w.FraudLogs", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T-LOGS-WRITTEN" };
const policy: RelationInput = {
  id: "SPEC-POLICY",
  kind: "SPECIFIES",
  expectation: key(E.au11),
  parameter: "retention-period",
  value: "one year",
  proposition: "T-RETENTION-POLICY",
  source: { ref: "halden/Policy/security-logging", edition: "v3" },
};

const auditAll = (members: NonNullable<EvaluationRequest["population"]>["members"], extra: Partial<EvaluationRequest> = {}): EvaluationRequest => ({
  id: "EV-AUDIT-ALL",
  expectation: key(E.dora303e),
  subject: "w.Halden",
  at: MOMENT,
  conditions: DORA_CONDITIONS,
  population: { members, enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" },
  ...extra,
});

describe("2.1: covered time is read along the term and member by member, never pooled (F10, F12)", () => {
  it("reads a joint whose two parts were each observed over half the window as covered nowhere", () => {
    const evaluation = one(register({ joint: ["T-REGISTER-MAINTAINED", "T17"] }, "THROUGHOUT", [
      { proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: firstHalf },
      { proposition: "T17", evidence: "E-RI-REG", covers: secondHalf },
    ]));
    expect(evaluation.time?.reading).toBe("NOT_COVERED");
    expect(evaluation.time?.covered).toEqual([]);
    expect(evaluation.time?.uncovered.map((p) => [p.start.slice(0, 10), p.end?.slice(0, 10)])).toEqual([["2026-01-01", "2026-07-01"]]);
    expect(evaluation.time?.leaves.map((l) => [l.proposition, l.uncovered.length])).toEqual([
      ["T-REGISTER-MAINTAINED", 1],
      ["T17", 1],
    ]);
  });

  it("reads the same observations under an alternative as covered throughout", () => {
    const evaluation = one(register({ alternative: ["T-REGISTER-MAINTAINED", "T17"] }, "THROUGHOUT", [
      { proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: firstHalf },
      { proposition: "T17", evidence: "E-RI-REG", covers: secondHalf },
    ]));
    expect(evaluation.time?.reading).toBe("COVERED");
    expect(evaluation.time?.uncovered).toEqual([]);
  });

  it("does not read a joint as observed within the window when only one of its parts was", () => {
    const evaluation = one(register({ joint: ["T-REGISTER-MAINTAINED", "T17"] }, "WITHIN", [
      { proposition: "T17", evidence: "E-RI-REG", covers: { start: "2026-06-20T00:00:00Z", end: "2026-06-21T00:00:00Z" } },
    ]));
    expect(evaluation.time?.reading).toBe("NOT_COVERED");
    expect(evaluation.qualifications.some((q) => q.startsWith("The requirement is not observed within the window by its term"))).toBe(true);
  });

  it("reads a joint as observed within the window when each part was observed at some instant of it, not necessarily one", () => {
    const evaluation = one(register({ joint: ["T-REGISTER-MAINTAINED", "T17"] }, "WITHIN", [
      { proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: { start: "2026-01-15T00:00:00Z", end: "2026-01-16T00:00:00Z" } },
      { proposition: "T17", evidence: "E-RI-REG", covers: { start: "2026-06-20T00:00:00Z", end: "2026-06-21T00:00:00Z" } },
    ]));
    expect(evaluation.time?.reading).toBe("COVERED");
  });

  it("reads a population of twelve with one member observed throughout as not covered, member by member", () => {
    const evaluation = one(
      auditAll(ARRANGEMENTS.map((member) => (member === "w.G2031" ? { member, requirement: "T04" } : { member })), {
        time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [{ proposition: "T04", evidence: "E-CL14", covers: HALF_YEAR.period }] },
      }),
    );
    expect(evaluation.time?.reading).toBe("NOT_COVERED");
    expect(evaluation.time?.members?.filter((m) => m.reading === "NOT_COVERED")).toHaveLength(11);
    expect(evaluation.time?.members?.find((m) => m.member === "w.G2031")?.reading).toBe("COVERED");
    expect(evaluation.qualifications.some((q) => q.includes("Members covered: 1 of 12."))).toBe(true);
  });

  it("reads a window one observation covers entirely as covered throughout (review, section 7)", () => {
    const evaluation = one(testing({ start: "2025-09-24T12:00:00Z", end: MOMENT }, "THROUGHOUT"));
    expect(evaluation.time?.reading).toBe("COVERED");
    expect(evaluation.time?.uncovered).toEqual([]);
  });
});

describe("2.2: the inputs digest covers the request, the relations applied and the evaluations read against", () => {
  it("digests a joint and an alternative over the same leaves apart", () => {
    const base: EvaluationRequest = { ...reporting("EV-TERM", key(E.dora303f), DORA_CONDITIONS), requirement: { joint: ["T01", "T-RETENTION-POLICY"] } };
    const joint = one(base);
    const alternative = one({ ...base, requirement: { alternative: ["T01", "T-RETENTION-POLICY"] } });
    expect([joint.requirement?.standing, alternative.requirement?.standing]).toEqual(["ASSERTED", "DEMONSTRATED"]);
    expect(joint.inputsDigest).not.toEqual(alternative.inputsDigest);
  });

  it("digests an observation inside the window and one outside it apart", () => {
    const inside = one(testing({ start: "2025-10-02T00:00:00Z", end: "2025-10-03T00:00:00Z" }));
    const outside = one(testing({ start: "2025-08-01T00:00:00Z", end: "2025-08-02T00:00:00Z" }));
    expect([inside.time?.reading, outside.time?.reading]).toEqual(["COVERED", "NOT_COVERED"]);
    expect(inside.inputsDigest).not.toEqual(outside.inputsDigest);
  });

  it("digests a rival not in force and one in force apart", () => {
    const lapsedNis = ALL.map((e) => (e === E.nis23 ? { ...e, inForce: { start: "2030-01-01T00:00:00Z" } } : e));
    const [alone] = run([dora, nis], [], reading(), lapsedNis);
    const [inConflict] = run([dora, nis]);
    expect([alone?.priority.conflicts, inConflict?.priority.conflicts]).toEqual([[], ["EV-NIS-23"]]);
    expect(alone?.inputsDigest).not.toEqual(inConflict?.inputsDigest);
  });

  it("digests an ordering one way and the other way apart", () => {
    const [doraWins] = run([dora, nis], [prevails("D-SECTOR-ACT")]);
    const [nisWins] = run([dora, nis], [prevails("D-SECTOR-ACT", "PREV", { prevails: key(E.nis23), over: key(E.dora19) })]);
    expect([doraWins?.priority.prevailsOver, nisWins?.priority.displacedBy]).toEqual([["EV-NIS-23"], ["EV-NIS-23"]]);
    expect(doraWins?.inputsDigest).not.toEqual(nisWins?.inputsDigest);
  });

  it("digests two bound values apart (review, section 7)", () => {
    const oneYear = one(retention, [policy]);
    const twoYears = one(retention, [{ ...policy, value: "two years" }]);
    expect(oneYear.inputsDigest).not.toEqual(twoYears.inputsDigest);
  });

  it("digests the enumeration read at two revisions apart (review, section 7)", () => {
    const request = auditAll([{ member: "w.G2031", requirement: "T04" }]);
    const june = one(request);
    const july = one(request, [], reading({ revise: { "E-RI-REG": { revision: "2026-07" } } }));
    expect(june.population?.standing).toEqual(july.population?.standing);
    expect(june.inputsDigest).not.toEqual(july.inputsDigest);
  });

  it("gives one digest whatever the order of the requests and the relations", () => {
    const relations = [prevails("D-SECTOR-ACT", "PREV-A"), prevails("D-SECTOR-ACT", "PREV-B")];
    const [first] = run([dora, nis], relations);
    const second = run([nis, dora], [...relations].reverse()).find((e) => e.id === "EV-DORA-19");
    expect(second?.inputsDigest).toEqual(first?.inputsDigest);
  });
});

describe("2.3: the priority reading names what it was read against, and rests on every rival", () => {
  it("rests on an undetermined rival's conditions, although the rival does not compete now", () => {
    const [doraReading] = run([dora, reporting("EV-NIS-23", key(E.nis23), [{ proposition: "T-IDENTIFIED" }])]);
    expect(doraReading?.priority).toMatchObject({ conflicts: [], readAgainst: ["EV-NIS-23"] });
    expect(doraReading?.restsOn).toEqual(expect.arrayContaining(["T-IDENTIFIED", "N-23", key(E.nis23)]));
  });

  it("rests on a rival out of force", () => {
    const lapsedNis = ALL.map((e) => (e === E.nis23 ? { ...e, inForce: { start: "2030-01-01T00:00:00Z" } } : e));
    const [doraReading] = run([dora, nis], [], reading(), lapsedNis);
    expect(doraReading?.restsOn).toContain(key(E.nis23));
  });

  it("names the enumeration it closed when it is read alone", () => {
    const alone = one(dora);
    expect(alone.priority.readAgainst).toEqual([]);
    expect(alone.qualifications).toContain(
      "Priority: read against the evaluation(s) on matter incident-reporting for w.Halden as at 2026-09-24T12:00:00.000Z in this call: none. Closure: an expectation on incident-reporting not evaluated in this call as at 2026-09-24T12:00:00.000Z was not read.",
    );
  });
});

describe("2.4: evidence alone does not refute a condition whose settlers are declared", () => {
  it("reads a refuted IF condition with declared settlers as does-not-apply, unsettled, naming the settler", () => {
    const evaluation = one({ ...reporting("EV-CRA", key(E.dora303f)), conditions: [{ proposition: "T-MANUFACTURES", settlers: ["counsel/Person/*"] }] });
    expect(evaluation.applicability.reading).toBe("DOES_NOT_APPLY_UNSETTLED");
    expect(evaluation.qualifications.some((q) => q.startsWith("Does not apply on the record, unsettled: T-MANUFACTURES") && q.includes("counsel/Person/*"))).toBe(true);
  });

  it("reads a refuted exception with declared settlers as applies, unsettled, not as applies", () => {
    const evaluation = one({ ...reporting("EV-CRA", key(E.dora303f)), conditions: [{ proposition: "T01" }, { proposition: "T-MANUFACTURES", sense: "UNLESS", settlers: ["counsel/Person/*"] }] });
    expect(evaluation.applicability.reading).toBe("APPLIES_UNSETTLED");
  });

  it("does not let the subject's own memo turn a legal condition off", () => {
    const memo = { id: "E-RISK-MEMO", kind: "DOCUMENTATION" as const, anchor: "halden/Memo/scope", provenance: { source: "halden/Person/risk-officer", method: "SUPPLIED" as const, capturedAt: "2026-09-10T09:00:00Z" }, excerpt: "An exclusion applies to us." };
    const world = reading({ evidence: [memo], bearings: [{ evidence: "E-RISK-MEMO", proposition: "T-NOT-EXCLUDED", stance: "CONTRADICTS" }] });
    const evaluation = one({ id: "EV-EXIT", expectation: key(E.dora303f), subject: "w.G2031", at: MOMENT, conditions: DORA_CONDITIONS, requirement: "T05" }, [], world);
    expect(evaluation.applicability.conditions.find((c) => c.proposition === "T-NOT-EXCLUDED")?.state).toBe("REFUTED");
    expect(evaluation.applicability.reading).toBe("DOES_NOT_APPLY_UNSETTLED");
  });

  it("lets a declared settler's acceptance stand over a contradiction, showing both (review, section 7)", () => {
    const world = reading({
      bearings: [{ evidence: "E-SEARCH-PRODUCTS", proposition: "T26", stance: "CONTRADICTS" }],
      acceptances: [accept("T26", "counsel/Person/firm-a"), accept("T-NOT-EXCLUDED", "counsel/Person/firm-a")],
    });
    const evaluation = one({ id: "EV-EXIT", expectation: key(E.dora303f), subject: "w.G2031", at: MOMENT, conditions: DORA_CONDITIONS, requirement: "T05" }, [], world);
    expect(evaluation.applicability.conditions.find((c) => c.proposition === "T26")).toMatchObject({ standing: "CONTRADICTED", state: "SETTLED", settledBy: "counsel/Person/firm-a" });
    expect(evaluation.applicability.reading).toBe("APPLIES");
  });
});

describe("2.5: the expectation's own reading of its provision keeps its standing", () => {
  it("says so when knowledge evidence contradicts the reading applied", () => {
    const world = reading({ bearings: [{ evidence: "K-24-6", proposition: "D-30-3-F", stance: "CONTRADICTS" }] });
    const evaluation = one({ id: "EV-EXIT", expectation: key(E.dora303f), subject: "w.G2031", at: MOMENT, conditions: DORA_CONDITIONS, requirement: "T04" }, [], world);
    expect(evaluation.expectationReading).toEqual({ proposition: "D-30-3-F", standing: "CONTRADICTED" });
    expect(evaluation.qualifications.some((q) => q.includes("is contradicted by knowledge evidence; this evaluation applies a reading of the provision the record disputes"))).toBe(true);
  });

  it("says nothing of a reading knowledge documents", () => {
    const evaluation = one({ id: "EV-EXIT", expectation: key(E.dora303f), subject: "w.G2031", at: MOMENT, conditions: DORA_CONDITIONS, requirement: "T04" });
    expect(evaluation.expectationReading.standing).toBe("ASSERTED");
    expect(evaluation.qualifications.some((q) => q.startsWith("The reading of"))).toBe(false);
  });
});

describe("2.6: a contradicted binding or completeness statement is reported, not folded into the requirement's word (F12)", () => {
  it("reads a binding whose source is contradicted as contested, and the requirement without it", () => {
    const world = reading({ bearings: [{ evidence: "E-STD-2025", proposition: "T-RETENTION-POLICY", stance: "CONTRADICTS" }] });
    const evaluation = one(retention, [policy], world);
    expect(evaluation.parameters[0]?.state).toBe("CONTESTED");
    expect(evaluation.requirement?.standing).toBe("DEMONSTRATED");
    expect(evaluation.qualifications.some((q) => q.includes("the binding is contested, not applied"))).toBe(true);
  });

  it("reads a population whose completeness is contradicted as unsupported, not contradicted, and says why", () => {
    const world = reading({ bearings: [{ evidence: "E-RI-REG-JAN", proposition: "T-REGISTER-COMPLETE", stance: "CONTRADICTS" }] });
    const evaluation = one(auditAll([{ member: "w.G2031", requirement: "T04" }]), [], world);
    expect(evaluation.population?.members).toEqual([{ member: "w.G2031", standing: "DEMONSTRATED", term: { kind: "LEAF", proposition: "T04" } }]);
    expect(evaluation.population?.standing).toBe("UNSUPPORTED");
    expect(evaluation.qualifications.some((q) => q.includes("is contradicted: the enumeration may omit members"))).toBe(true);
  });

  it("caps a population by a bound parameter's standing (review, section 7)", () => {
    const world = reading({ bearings: [{ evidence: "E-RI-REG-JUN", proposition: "T-REGISTER-COMPLETE", stance: "SUPPORTS" }] });
    const population: EvaluationRequest = {
      ...retention,
      requirement: undefined,
      population: { members: [{ member: "w.FraudLogs", requirement: "T-LOGS-WRITTEN" }], enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" },
    };
    expect(one(population, [], world).population?.standing).toBe("DEMONSTRATED");
    expect(one(population, [policy], world).population?.standing).toBe("ASSERTED");
  });
});

describe("2.7: the request does not author what the record cannot check", () => {
  it("refuses a population whose members all read one proposition about one of them (stage 1, P13)", () => {
    expect(() => one(auditAll(ARRANGEMENTS.map((member) => ({ member, requirement: "T04" }))))).toThrow(/leaf "T04" is about w\.G2031, not "w\.Arr02"/);
  });

  it("refuses a requirement leaf about another concept than the subject", () => {
    expect(() => one({ ...retention, requirement: "T04" })).toThrow(/leaf "T04" is about w\.G2031, not "w\.FraudLogs"/);
  });

  it("says that the periods an observation covers are as its author listed them", () => {
    const evaluation = one(testing({ start: "2025-01-01T00:00:00Z", end: "2027-01-01T00:00:00Z" }, "THROUGHOUT"));
    expect(evaluation.qualifications.some((q) => q.includes("each over the period its author listed, which no record here checks"))).toBe(true);
  });
});

describe("2.8: a PREVAILS relation orders only when its source is accepted and its conditions are met (F28)", () => {
  it("does not let an unsupported proposition displace a regime", () => {
    const [doraReading, nisReading] = run([dora, nis], [prevails("T-IDENTIFIED")]);
    expect(nisReading?.priority.displacedBy).toEqual([]);
    expect(doraReading?.priority.unsettled).toEqual(["PREV"]);
    expect(nisReading?.qualifications.some((q) => q.includes("depends on T-IDENTIFIED, which is UNSUPPORTED and not accepted"))).toBe(true);
  });

  it("does not let a claim displace a regime", () => {
    const [, nisReading] = run([dora, nis], [prevails("T26")]);
    expect(nisReading?.priority.displacedBy).toEqual([]);
  });

  it("does not let a contradicted relation order, and reports it beside an accepted one", () => {
    const [, alone] = run([dora, nis], [prevails("T-MANUFACTURES", "PREV-BAD")]);
    expect(alone?.priority.displacedBy).toEqual([]);
    const [, beside] = run([dora, nis], [prevails("T-MANUFACTURES", "PREV-BAD"), prevails("D-SECTOR-ACT", "PREV-OK")]);
    expect(beside?.priority).toMatchObject({ displacedBy: ["EV-DORA-19"], unsettled: ["PREV-BAD"] });
    expect(beside?.qualifications.some((q) => q.includes("by PREV-BAD depends on T-MANUFACTURES, which is contradicted"))).toBe(true);
  });

  it("does not let a relation out of force order (review, section 7)", () => {
    const [doraReading] = run([dora, nis], [prevails("D-SECTOR-ACT", "PREV-OLD", { inForce: { start: "2020-01-01T00:00:00Z", end: "2021-01-01T00:00:00Z" } })]);
    expect(doraReading?.priority.conflicts).toEqual(["EV-NIS-23"]);
  });
});

describe("invariants the review found stated and unobserved (section 7)", () => {
  it("reads a refuted condition beside a contested one as does-not-apply", () => {
    const world = reading({ bearings: [{ evidence: "E-CO", proposition: "T01", stance: "CONTRADICTS" }] });
    const evaluation = one({ ...reporting("EV-CRA", key(E.dora303f)), conditions: [{ proposition: "T01" }, { proposition: "T-MANUFACTURES" }] }, [], world);
    expect(evaluation.applicability.conditions.map((c) => c.state)).toEqual(["CONTESTED", "REFUTED"]);
    expect(evaluation.applicability.reading).toBe("DOES_NOT_APPLY");
  });

  it("reads an exception documented but not settled as undetermined, not as the default", () => {
    const evaluation = one({ ...reporting("EV-EXC", key(E.gdpr301)), conditions: [{ proposition: "T01" }, { proposition: "T-RETENTION-POLICY", sense: "UNLESS", settlers: ["halden/Person/dpo"] }] });
    expect(evaluation.applicability.reading).toBe("UNDETERMINED");
  });

  it("does not set two evaluations of one expectation for one subject in conflict", () => {
    const [a, b] = run([dora, { ...dora, id: "EV-DORA-19-AGAIN" }]);
    expect([a?.priority.conflicts, b?.priority.conflicts]).toEqual([[], []]);
  });

  it("rests a population on its enumeration, its completeness, its members and their leaves", () => {
    const evaluation = one(auditAll([{ member: "w.G2031", requirement: "T04" }]));
    expect(evaluation.restsOn).toEqual(["D-30-3-E", "E-RI-REG", "T-NOT-EXCLUDED", "T-REGISTER-COMPLETE", "T01", "T04", "T26", key(E.dora303e), "w.G2031"].sort());
  });

  it("refuses a member listed twice, a duplicate relation id, an unknown subject, and a request with both or neither a requirement and a population", () => {
    expect(() => one(auditAll([{ member: "w.G2031", requirement: "T04" }, { member: "w.G2031" }]))).toThrow(/lists "w\.G2031" twice/);
    expect(() => run([retention], [policy, { ...policy, value: "two years" }])).toThrow(/Duplicate relation id "SPEC-POLICY"/);
    expect(() => one({ ...retention, subject: "w.Nowhere" })).toThrow(/about unknown concept "w\.Nowhere"/);
    expect(() => one({ ...retention, population: { members: [{ member: "w.FraudLogs" }], enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" } })).toThrow(/has both a requirement and a population/);
    expect(() => one({ ...retention, requirement: undefined })).toThrow(/has neither a requirement and a population/);
  });

  it("refuses an UNLESS condition on a PREVAILS relation", () => {
    expect(() => buildNormative(reading(), { expectations: ALL, relations: [prevails("D-SECTOR-ACT", "PREV", { conditions: [{ proposition: "T-IDENTIFIED", sense: "UNLESS" }] })], requests: [] })).toThrow(
      /a relation's conditions say when it holds, so they are IF/,
    );
  });

  it("refuses an observation whose evidence contradicts the leaf it is said to cover", () => {
    const request: EvaluationRequest = {
      id: "EV-LOGS",
      expectation: key(E.au11),
      subject: "w.FraudLogs",
      at: MOMENT,
      conditions: [{ proposition: "T01" }],
      requirement: "T-LOGS-1Y",
      time: { mode: "WITHIN", window: YEAR, observations: [{ proposition: "T-LOGS-1Y", evidence: "E-LOGCFG", covers: { start: "2025-10-01T00:00:00Z", end: "2025-10-02T00:00:00Z" } }] },
    };
    expect(() => one(request)).toThrow(/does not bear SUPPORTS on "T-LOGS-1Y"/);
  });
});
