/**
 * Stage 2: evaluations over the section 8 world. What these tests prove, in
 * the order of docs/normative-sources-stage-2-reconciliation-2026-09-24.md:
 * an evaluation is an addressable derived reading that carries its provision
 * and edition, its moment, its unsettled conditions and every closure it rests
 * on, and no compliance word; it is reproducible and complete in what it read;
 * a condition is settled only by a declared settler; applicability derives from
 * conditions and says "does not apply" apart from "undetermined"; a requirement
 * term reads joint and alternative apart, with a contradiction dominating; a
 * population is capped by its completeness proposition; a window is supplied
 * under a named rule, an observation covers a closed period, and uncovered
 * time is never read as held; a binding is a SPECIFIES relation; two
 * applicable expectations on one matter with nothing ordering them are a
 * conflict, never a choice.
 */

import { describe, expect, it } from "vitest";

import { canonical } from "../../src/reconnaissance/digest.js";
import type { EvaluationRequest, NormativeInput, RelationInput } from "../../src/normative/index.js";
import { buildNormative, evaluate, period, uncovered } from "../../src/normative/index.js";
import { ARRANGEMENTS, DORA_CONDITIONS, EXPECTATIONS, MOMENT, accept, key, reading } from "./world.js";

const E = EXPECTATIONS;
const ALL_EXPECTATIONS = Object.values(E);

function run(requests: readonly EvaluationRequest[], relations: readonly RelationInput[] = [], world = reading()) {
  const input: NormativeInput = { expectations: ALL_EXPECTATIONS, relations, requests };
  return evaluate(world, input);
}

function one(request: EvaluationRequest, relations: readonly RelationInput[] = [], world = reading()) {
  const [evaluation] = run([request], relations, world);
  if (evaluation === undefined) throw new Error("no evaluation");
  return evaluation;
}

const exitOfG2031: EvaluationRequest = {
  id: "EV-EXIT-G2031",
  expectation: key(E.dora303f),
  subject: "w.G2031",
  at: MOMENT,
  conditions: [...DORA_CONDITIONS, { proposition: "T08", settlers: ["halden/Person/cro"] }],
  requirement: "T05",
};

describe("an evaluation is an addressable derived reading", () => {
  it("carries its identity, moment, provision and edition, applicability, requirement and qualifications", () => {
    const evaluation = one(exitOfG2031);
    expect(evaluation).toMatchObject({
      id: "EV-EXIT-G2031",
      expectation: "dora-2022-2554@OJ L 333 2022-12-27#30(3)(f)",
      provision: { source: "dora-2022-2554", edition: "OJ L 333 2022-12-27", point: "30(3)(f)" },
      subject: "w.G2031",
      at: "2026-09-24T12:00:00.000Z",
      applicability: { reading: "UNDETERMINED" },
      requirement: { standing: "CONTRADICTED" },
    });
    expect(evaluation.qualifications.some((q) => q.includes("T-NOT-EXCLUDED is not established") && q.includes("counsel/Person/*"))).toBe(true);
    expect(evaluation.qualifications.some((q) => q.includes("T26 is CLAIMED, not settled"))).toBe(true);
    expect(evaluation.explanation.summary).toContain("UNDETERMINED");
  });

  it("produces no compliance word, even where the requirement is demonstrated (probes P02 and P11 of stage 1)", () => {
    const auditRights = one({ ...exitOfG2031, id: "EV-AUDIT-G2031", expectation: key(E.dora303e), requirement: "T04" });
    expect(auditRights.requirement?.standing).toBe("DEMONSTRATED");
    expect(auditRights.applicability.reading).toBe("UNDETERMINED");
    const text = JSON.stringify(run([exitOfG2031, { ...exitOfG2031, id: "EV-AUDIT-G2031", expectation: key(E.dora303e), requirement: "T04" }]));
    expect(text).not.toMatch(/complian|complies|satisf|violat|conform/i);
  });

  it("is reproducible: the same records give the same evaluation and digest; a changed record changes the digest", () => {
    const first = one(exitOfG2031);
    const again = one(exitOfG2031);
    expect(canonical(again)).toEqual(canonical(first));
    // A second support on the requirement leaf moves no reading word (T05 stays contradicted) and still changes what was read.
    const changed = one(exitOfG2031, [], reading({ bearings: [{ evidence: "E-CO", proposition: "T05", stance: "SUPPORTS" }] }));
    expect(changed.requirement?.standing).toBe("CONTRADICTED");
    expect(changed.inputsDigest).not.toEqual(first.inputsDigest);
  });

  it("writes into nothing: the reading's model is unchanged by evaluating it", () => {
    const world = reading();
    const before = canonical(world.model);
    run([exitOfG2031], [], world);
    expect(canonical(world.model)).toEqual(before);
  });

  it("computes restsOn from every id it read, never from a supplied list (F16)", () => {
    const tested = one({
      id: "EV-TEST-APP",
      expectation: key(E.dora246),
      subject: "w.CustomerApp",
      at: MOMENT,
      conditions: DORA_CONDITIONS,
      requirement: "T15",
      time: {
        mode: "WITHIN",
        window: { period: { start: "2025-09-24T12:00:00Z", end: MOMENT }, rule: "rolling-twelve-months", computedBy: "reviewer/Person/reviewer" },
        observations: [{ proposition: "T15", evidence: "E-TEST-REPORT", covers: { start: "2025-10-02T00:00:00Z", end: "2025-10-03T00:00:00Z" } }],
      },
    });
    expect(tested.restsOn).toEqual(["D-24-6", "E-TEST-REPORT", "T-NOT-EXCLUDED", "T01", "T15", "T26", key(E.dora246)].sort());
  });
});

describe("a condition is settled only by a declared settler (stage 1, N08)", () => {
  it("reports the subject's own acceptance of a legal condition and lets it settle nothing (probe P10)", () => {
    const world = reading({ acceptances: [accept("T-NOT-EXCLUDED", "halden/Person/compliance-officer")] });
    const evaluation = one(exitOfG2031, [], world);
    const condition = evaluation.applicability.conditions.find((c) => c.proposition === "T-NOT-EXCLUDED");
    expect(condition).toMatchObject({ state: "UNKNOWN", undeclaredAcceptances: ["halden/Person/compliance-officer"] });
    expect(evaluation.applicability.reading).toBe("UNDETERMINED");
    expect(evaluation.qualifications.some((q) => q.includes("settles nothing here"))).toBe(true);
  });

  it("lets counsel settle the legal conditions, and the subject settle its own classification (probe P09's shape)", () => {
    const world = reading({
      acceptances: [accept("T-NOT-EXCLUDED", "counsel/Person/firm-a"), accept("T26", "counsel/Person/firm-a"), accept("T08", "halden/Person/cro")],
    });
    const evaluation = one(exitOfG2031, [], world);
    expect(evaluation.applicability.conditions.map((c) => [c.proposition, c.state])).toEqual([
      ["T01", "SHOWN"],
      ["T26", "SETTLED"],
      ["T-NOT-EXCLUDED", "SETTLED"],
      ["T08", "SETTLED"],
    ]);
    expect(evaluation.applicability.reading).toBe("APPLIES");
  });

  it("treats a demonstrated condition with declared settlers as unsettled: evidence shows, a settler decides", () => {
    const world = reading({ acceptances: [accept("T-NOT-EXCLUDED", "counsel/Person/firm-a"), accept("T26", "counsel/Person/firm-a")] });
    const evaluation = one({ ...exitOfG2031, conditions: [{ proposition: "T01", settlers: ["counsel/Person/*"] }, ...DORA_CONDITIONS.slice(1)] }, [], world);
    expect(evaluation.applicability.conditions[0]).toMatchObject({ standing: "DEMONSTRATED", state: "UNSETTLED" });
    expect(evaluation.applicability.reading).toBe("APPLIES_UNSETTLED");
  });
});

describe("applicability derives from conditions, and 'does not apply' is not 'undetermined' (N09)", () => {
  it("reads a contradicted IF condition with no support as DOES_NOT_APPLY, naming it", () => {
    const evaluation = one({ id: "EV-CRA", expectation: key(E.dora303f), subject: "w.G2031", at: MOMENT, conditions: [{ proposition: "T-MANUFACTURES" }], requirement: "T05" });
    expect(evaluation.applicability.reading).toBe("DOES_NOT_APPLY");
    expect(evaluation.qualifications).toContain("Does not apply on the record: T-MANUFACTURES is contradicted and nothing supports it.");
  });

  it("reads a condition with supports and contradictions as CONTESTED", () => {
    const world = reading({ bearings: [{ evidence: "E-CO", proposition: "T01", stance: "CONTRADICTS" }] });
    expect(one(exitOfG2031, [], world).applicability.reading).toBe("CONTESTED");
  });

  it("reads an unestablished exception as a labelled default that names what it closed (F4)", () => {
    const record: EvaluationRequest = {
      id: "EV-ROPA",
      expectation: key(E.gdpr301),
      subject: "w.Halden",
      at: MOMENT,
      conditions: [{ proposition: "T01" }, { proposition: "T-EXEMPT-30-5", sense: "UNLESS", settlers: ["halden/Person/dpo"] }],
      requirement: "T17",
    };
    const evaluation = one(record);
    expect(evaluation.applicability.reading).toBe("APPLIES_UNSETTLED");
    expect(evaluation.qualifications.some((q) => q.startsWith("Applies unless T-EXEMPT-30-5; nothing establishes it. Closure: the bearings on T-EXEMPT-30-5"))).toBe(true);
    const exempt = one(record, [], reading({ acceptances: [accept("T-EXEMPT-30-5", "halden/Person/dpo")] }));
    expect(exempt.applicability.reading).toBe("DOES_NOT_APPLY");
  });

  it("reads an expectation outside its period of force as NOT_IN_FORCE (stage 1, N05)", () => {
    const request: EvaluationRequest = { id: "EV-CRA-13", expectation: key(E.cra133), subject: "w.Halden", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T17" };
    const now = one(request);
    expect(now.applicability.reading).toBe("NOT_IN_FORCE");
    expect(now.qualifications[0]).toContain("does not contain 2026-09-24T12:00:00.000Z");
    expect(one({ ...request, at: "2028-01-10T00:00:00Z" }).applicability.reading).toBe("APPLIES");
  });

  it("refuses an evaluation that names no condition", () => {
    expect(() => run([{ ...exitOfG2031, conditions: [] }])).toThrow(/names no condition under which/);
  });

  it("refuses a DOMAIN proposition as a condition or a leaf: a regime never restates a fact, and knowledge is never a fact", () => {
    expect(() => run([{ ...exitOfG2031, conditions: [{ proposition: "D-SECTOR-ACT" }] }])).toThrow(/scoped DOMAIN\. An evaluation reads canonical facts/);
    expect(() => run([{ ...exitOfG2031, requirement: "D-30-3-F" }])).toThrow(/scoped DOMAIN/);
  });
});

describe("a requirement term keeps joint and alternative apart (F12), and a contradiction dominates", () => {
  const withTerm = (requirement: EvaluationRequest["requirement"]) => one({ ...exitOfG2031, subject: "w.Halden", requirement }).requirement?.standing;

  it("reads a joint at its weakest leaf and an alternative at its strongest", () => {
    expect(withTerm({ joint: ["T01", "T-RETENTION-POLICY"] })).toBe("ASSERTED");
    expect(withTerm({ alternative: ["T-RETENTION-POLICY", "T01"] })).toBe("DEMONSTRATED");
    expect(withTerm({ joint: ["T01", "T-IDENTIFIED"] })).toBe("UNSUPPORTED");
    expect(withTerm({ alternative: ["T01", "T-IDENTIFIED"] })).toBe("DEMONSTRATED");
  });

  it("lets a contradicted alternative contest the term: 'a contract or other legal act' with the contract contradicted", () => {
    const subProcessing = one({ ...exitOfG2031, id: "EV-SUBPROC", expectation: key(E.gdpr283d), requirement: { alternative: ["T07A", "T-OTHER-ACT"] } });
    expect(subProcessing.requirement?.standing).toBe("CONTRADICTED");
    expect(subProcessing.requirement?.leaves).toEqual([
      { proposition: "T-OTHER-ACT", standing: "UNSUPPORTED" },
      { proposition: "T07A", standing: "CONTRADICTED" },
    ]);
  });

  it("lets a third support change nothing", () => {
    expect(withTerm({ alternative: ["T01", "T-RETENTION-POLICY"] })).toBe(withTerm("T01"));
  });

  it("refuses a node with one part", () => {
    expect(() => run([{ ...exitOfG2031, requirement: { joint: ["T04"] } }])).toThrow(/has 1 part/);
  });
});

describe("a population is read member by member and capped by its completeness proposition (F8)", () => {
  const register = (members: EvaluationRequest["population"]): EvaluationRequest => ({
    id: "EV-AUDIT-ALL",
    expectation: key(E.dora303e),
    subject: "w.Halden",
    at: MOMENT,
    conditions: DORA_CONDITIONS,
    population: members,
  });

  it("counts twelve arrangements, one examined, and names the enumeration and its completeness", () => {
    const evaluation = one(
      register({ members: ARRANGEMENTS.map((member) => (member === "w.G2031" ? { member, requirement: "T04" } : { member })), enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" }),
    );
    expect(evaluation.population?.counts.DEMONSTRATED).toBe(1);
    expect(evaluation.population?.counts.UNSUPPORTED).toBe(11);
    expect(evaluation.population?.standing).toBe("UNSUPPORTED");
    expect(evaluation.qualifications.some((q) => q.includes("12 member(s) listed as enumerated by E-RI-REG; 11 not examined") && q.includes("T-REGISTER-COMPLETE at ASSERTED"))).toBe(true);
  });

  it("caps a population whose every member is demonstrated at the standing of its completeness", () => {
    const evaluation = one(register({ members: [{ member: "w.G2031", requirement: "T04" }], enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" }));
    expect(evaluation.population?.members).toEqual([{ member: "w.G2031", standing: "DEMONSTRATED", term: { kind: "LEAF", proposition: "T04" } }]);
    expect(evaluation.population?.standing).toBe("ASSERTED");
  });
});

describe("time: a window under a named rule, observations over closed periods, no 'held throughout' (F10, F19)", () => {
  const testing = (covers: { start: string; end?: string }): EvaluationRequest => ({
    id: "EV-TEST-APP",
    expectation: key(E.dora246),
    subject: "w.CustomerApp",
    at: MOMENT,
    conditions: DORA_CONDITIONS,
    requirement: "T15",
    time: {
      mode: "WITHIN",
      window: { period: { start: "2025-09-24T12:00:00Z", end: MOMENT }, rule: "rolling-twelve-months", computedBy: "reviewer/Person/reviewer" },
      observations: [{ proposition: "T15", evidence: "E-TEST-REPORT", covers }],
    },
  });

  it("reports a test inside the window as covered, and names the rule and who computed the window", () => {
    const evaluation = one(testing({ start: "2025-10-02T00:00:00Z", end: "2025-10-03T00:00:00Z" }));
    expect(evaluation.time?.reading).toBe("COVERED");
    expect(evaluation.qualifications).toContain("The window [2025-09-24T12:00:00.000Z, 2026-09-24T12:00:00.000Z) was computed under rule rolling-twelve-months by reviewer/Person/reviewer, outside this machinery.");
  });

  it("no longer lets a test outside the window read as within it (stage 1, probe P03)", () => {
    const evaluation = one(testing({ start: "2025-08-01T00:00:00Z", end: "2025-08-02T00:00:00Z" }));
    expect(evaluation.requirement?.standing).toBe("DEMONSTRATED");
    expect(evaluation.time?.reading).toBe("NOT_COVERED");
    expect(evaluation.explanation.summary).toContain("window NOT_COVERED");
  });

  it("reports a register observed twice as partly covered, with the gaps, and never as held throughout", () => {
    const evaluation = one({
      id: "EV-REGISTER",
      expectation: key(E.dora283),
      subject: "w.Register",
      at: MOMENT,
      conditions: DORA_CONDITIONS,
      requirement: "T-REGISTER-MAINTAINED",
      time: {
        mode: "THROUGHOUT",
        window: { period: { start: "2026-01-01T00:00:00Z", end: "2026-07-01T00:00:00Z" }, rule: "stated-by-source", computedBy: "reviewer/Person/reviewer" },
        observations: [
          { proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: { start: "2026-01-15T00:00:00Z", end: "2026-01-16T00:00:00Z" } },
          { proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JUN", covers: { start: "2026-06-20T00:00:00Z", end: "2026-06-21T00:00:00Z" } },
        ],
      },
    });
    expect(evaluation.requirement?.standing).toBe("DEMONSTRATED");
    expect(evaluation.time?.reading).toBe("PARTLY_COVERED");
    expect(evaluation.time?.uncovered.map((p) => [p.start.slice(0, 10), p.end?.slice(0, 10)])).toEqual([
      ["2026-01-01", "2026-01-15"],
      ["2026-01-16", "2026-06-20"],
      ["2026-06-21", "2026-07-01"],
    ]);
    expect(evaluation.qualifications.some((q) => q.includes("What no observation covers is not read as held"))).toBe(true);
  });

  it("refuses an observation with an open end, which would read a state as held because no end was recorded", () => {
    expect(() => run([testing({ start: "2025-10-02T00:00:00Z" })])).toThrow(/open-ended period/);
  });

  it("refuses an open window, an observation whose evidence does not support it, and an observation of something the requirement does not read", () => {
    const base = testing({ start: "2025-10-02T00:00:00Z", end: "2025-10-03T00:00:00Z" });
    const time = base.time!;
    expect(() => run([{ ...base, time: { ...time, window: { ...time.window, period: { start: "2025-09-24T12:00:00Z" } } } }])).toThrow(/window is open-ended/);
    expect(() => run([{ ...base, time: { ...time, observations: [{ ...time.observations[0]!, evidence: "E-RI-REG" }] } }])).toThrow(/does not bear SUPPORTS/);
    expect(() => run([{ ...base, time: { ...time, observations: [{ ...time.observations[0]!, proposition: "T17" }] } }])).toThrow(/not a leaf of the requirement/);
  });
});

describe("a parameter binding is a SPECIFIES relation with a source, an edition and a period (F28)", () => {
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
  const standard: RelationInput = { ...policy, id: "SPEC-STANDARD", value: "six months", proposition: "T-RETENTION-STANDARD", source: { ref: "halden/Standard/logging", edition: "2025" } };

  it("reports an unbound parameter and names the closure", () => {
    const evaluation = one(retention);
    expect(evaluation.parameters).toEqual([{ name: "retention-period", state: "UNBOUND", bindings: [] }]);
    expect(evaluation.qualifications).toContain(
      `Parameter retention-period of ${key(E.au11)} is unbound. Closure: the SPECIFIES relations for retention-period in force at 2026-09-24T12:00:00.000Z in this record, which are none.`,
    );
  });

  it("carries a binding, lets its proposition join the requirement, and rests on it", () => {
    const evaluation = one(retention, [policy]);
    expect(evaluation.parameters[0]).toMatchObject({ state: "BOUND", bindings: [{ relation: "SPEC-POLICY", value: "one year", standing: "ASSERTED" }] });
    expect(evaluation.requirement?.standing).toBe("ASSERTED");
    expect(evaluation.restsOn).toEqual(expect.arrayContaining(["SPEC-POLICY", "T-RETENTION-POLICY"]));
  });

  it("reports two bindings in force as a conflict, and a binding out of force as absent", () => {
    expect(one(retention, [policy, standard]).parameters[0]?.state).toBe("CONFLICT");
    const lapsed: RelationInput = { ...standard, inForce: { start: "2025-01-01T00:00:00Z", end: "2026-01-01T00:00:00Z" } };
    expect(one(retention, [policy, lapsed]).parameters[0]).toMatchObject({ state: "BOUND", bindings: [{ relation: "SPEC-POLICY" }] });
  });

  it("refuses a binding of a parameter the expectation does not leave open, and one sourced by nothing", () => {
    expect(() => run([retention], [{ ...policy, parameter: "frequency" }])).toThrow(/does not leave open/);
    expect(() => run([retention], [{ ...policy, proposition: "NOWHERE" }])).toThrow(/sourced by unknown proposition/);
  });
});

describe("priority is explicit and sourced; two applicable and unordered is a conflict (F28)", () => {
  const reporting = (id: string, expectation: string): EvaluationRequest => ({ id, expectation, subject: "w.Halden", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T01" });
  const pair = [reporting("EV-DORA-19", key(E.dora19)), reporting("EV-NIS-23", key(E.nis23))];
  const displaces: RelationInput = {
    id: "PREV-DORA-NIS",
    kind: "PREVAILS",
    prevails: key(E.dora19),
    over: key(E.nis23),
    proposition: "D-SECTOR-ACT",
    source: { ref: "dora-2022-2554", edition: "OJ L 333 2022-12-27" },
    conditions: [{ proposition: "T-IDENTIFIED", settlers: ["authority/Person/*"] }],
  };

  it("reports DORA and NIS 2 incident reporting for Halden as a conflict when nothing orders them", () => {
    const [dora, nis] = run(pair);
    expect(dora?.priority.conflicts).toEqual(["EV-NIS-23"]);
    expect(nis?.priority.conflicts).toEqual(["EV-DORA-19"]);
    expect(dora?.qualifications.some((q) => q.includes("the PREVAILS relations between them in this record are none; the machinery does not choose"))).toBe(true);
  });

  it("rests a conflict reading on the other evaluation's conditions", () => {
    const [dora] = run([pair[0]!, { ...pair[1]!, conditions: [{ proposition: "T01" }, { proposition: "T08" }] }]);
    expect(dora?.priority.conflicts).toEqual(["EV-NIS-23"]);
    expect(dora?.restsOn).toContain("T08");
  });

  it("reports an ordering that depends on an unsettled condition, and applies none", () => {
    const [dora, nis] = run(pair, [displaces]);
    // An ordering nobody has settled suspends nothing: the pair stays a conflict (blind review, B6).
    expect(dora?.priority).toMatchObject({ conflicts: ["EV-NIS-23"], unsettled: ["PREV-DORA-NIS"] });
    expect(nis?.priority.displacedBy).toEqual([]);
    expect(nis?.qualifications.some((q) => q.includes("depends on T-IDENTIFIED, not met"))).toBe(true);
    expect(dora?.restsOn).toEqual(expect.arrayContaining(["PREV-DORA-NIS", "D-SECTOR-ACT", "T-IDENTIFIED"]));
  });

  it("applies the ordering once the authority settles the condition", () => {
    const [dora, nis] = run(pair, [displaces], reading({ acceptances: [accept("T-IDENTIFIED", "authority/Person/nca")] }));
    expect(nis?.priority.displacedBy).toEqual(["EV-DORA-19"]);
    expect(dora?.priority.prevailsOver).toEqual(["EV-NIS-23"]);
  });

  it("reports orderings both ways as a conflict", () => {
    const back: RelationInput = { ...displaces, id: "PREV-NIS-DORA", prevails: key(E.nis23), over: key(E.dora19), conditions: [] };
    const [dora] = run(pair, [{ ...displaces, conditions: [] }, back]);
    expect(dora?.priority.conflicts).toEqual(["EV-NIS-23"]);
  });

  it("does not set an undetermined expectation in competition", () => {
    const [dora, nis] = run([pair[0]!, { ...pair[1]!, conditions: [{ proposition: "T-IDENTIFIED" }] }]);
    expect(dora?.priority.conflicts).toEqual([]);
    expect(nis?.applicability.reading).toBe("UNDETERMINED");
  });

  it("refuses a priority of an expectation over itself", () => {
    expect(() => run(pair, [{ ...displaces, over: key(E.dora19) }])).toThrow(/over itself/);
  });
});

describe("an expectation is a payload on a DOMAIN proposition, keyed by its provision (N27, N28)", () => {
  const build = (expectations: NormativeInput["expectations"]) => buildNormative(reading(), { expectations, requests: [] });

  it("refuses a TARGET proposition as an expectation", () => {
    expect(() => build([{ ...E.dora303f, proposition: "T05" }])).toThrow(/An expectation is what a source expects/);
  });

  it("refuses a provision point not in the canonical spelling", () => {
    expect(() => build([{ ...E.dora303f, provision: { ...E.dora303f.provision, point: "Article 30(3)(f)" } }])).toThrow(/one canonical spelling/);
  });

  it("refuses two expectations on one provision, and two on one proposition", () => {
    expect(() => build([E.dora303f, { ...E.dora303e, provision: E.dora303f.provision }])).toThrow(/one provision at one edition is one expectation/);
    expect(() => build([E.dora303f, { ...E.dora303e, proposition: "D-30-3-F" }])).toThrow(/carries two expectations/);
  });
});

describe("the period is closed-open and computes no calendar (F19)", () => {
  it("refuses an end at or before the start, and reports uncovered parts of a window", () => {
    expect(() => period("p", { start: "2026-01-02T00:00:00Z", end: "2026-01-02T00:00:00Z" })).toThrow(/not after its start/);
    const window = { start: period("w", { start: "2026-01-01T00:00:00Z" }).start, end: period("w", { start: "2026-01-11T00:00:00Z" }).start };
    const gaps = uncovered(window, [period("a", { start: "2026-01-03T00:00:00Z", end: "2026-01-05T00:00:00Z" }), period("b", { start: "2026-01-04T00:00:00Z", end: "2026-01-06T00:00:00Z" })]);
    expect(gaps.map((g) => [g.start.slice(8, 10), g.end?.slice(8, 10)])).toEqual([
      ["01", "03"],
      ["06", "11"],
    ]);
  });
});
